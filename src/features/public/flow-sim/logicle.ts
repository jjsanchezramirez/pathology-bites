// Logicle (biexponential) transform — Parks/Roederer/Moore.
//
// This is the real thing, not arcsinh-in-disguise: a biexponential
//   B(y) = a·e^(b·y) − c·e^(−d·y) + f
// with coefficients chosen so B(x1)=0 (the zero point), B(1)=T (top of scale), and a
// quasi-linear region of width W decades around zero. The data→scale direction has no
// closed form and is found by Newton iteration; a Taylor series is used near the zero
// point to avoid catastrophic cancellation. Correctness is asserted by the transform tests
// (anchor points + inverse round-trip), so the implementation is validated, not assumed.

const TAYLOR_LEN = 16;

export class Logicle {
  readonly T: number;
  readonly W: number;
  readonly M: number;
  readonly A: number;

  private a = 0;
  private b = 0;
  private c = 0;
  private d = 0;
  private f = 0;
  private w = 0;
  private x0 = 0;
  private x1 = 0;
  private x2 = 0;
  private xTaylor = 0;
  private taylor: number[] = [];

  constructor(T = 262144, W = 1.0, M = 4.5, A = 0) {
    if (T <= 0) throw new Error("Logicle: T (top of scale) must be > 0");
    if (W < 0) throw new Error("Logicle: W (width) must be >= 0");
    if (M <= 0) throw new Error("Logicle: M (decades) must be > 0");
    if (2 * W > M) throw new Error("Logicle: width W cannot exceed half of M");
    this.T = T;
    this.W = W;
    this.M = M;
    this.A = A;

    this.w = W / (M + A);
    this.x2 = A / (M + A);
    this.x1 = this.x2 + this.w;
    this.x0 = this.x2 + 2 * this.w;
    this.b = (M + A) * Math.LN10;
    this.d = solveD(this.b, this.w);
    const { a, b, d, x0, x1 } = this;
    const ca = Math.exp(x0 * (b + d));
    const fa = Math.exp(b * x1) - ca / Math.exp(d * x1);
    this.a = T / (Math.exp(b) - fa - ca / Math.exp(d));
    this.c = ca * this.a;
    this.f = -fa * this.a;

    // Taylor series of B about x1 (n>=1 terms only; the n=0 term cancels f exactly).
    this.xTaylor = this.x1 + this.w / 4;
    const taylor: number[] = [];
    let pos = this.a * Math.exp(b * x1);
    let neg = -this.c * Math.exp(-d * x1);
    for (let i = 0; i < TAYLOR_LEN; i++) {
      pos *= b / (i + 1);
      neg *= -d / (i + 1);
      taylor[i] = pos + neg;
    }
    this.taylor = taylor;
    void a;
  }

  /** scale (display coordinate, ~[0,1]) -> data value. Smooth and exact. */
  inverse(scale: number): number {
    const neg = scale < this.x1;
    if (neg) scale = 2 * this.x1 - scale;
    let value: number;
    if (scale < this.xTaylor) {
      // Taylor series about x1 for numerical stability near zero.
      const t = scale - this.x1;
      let sum = this.taylor[TAYLOR_LEN - 1] * t;
      for (let i = TAYLOR_LEN - 2; i >= 0; i--) sum = (sum + this.taylor[i]) * t;
      value = sum;
    } else {
      value = this.a * Math.exp(this.b * scale) + this.f - this.c * Math.exp(-this.d * scale);
    }
    return neg ? -value : value;
  }

  private slope(scale: number): number {
    const neg = scale < this.x1;
    if (neg) scale = 2 * this.x1 - scale;
    return this.a * this.b * Math.exp(this.b * scale) + this.c * this.d * Math.exp(-this.d * scale);
  }

  /**
   * A fast forward transform (data -> scale) backed by a precomputed lookup table + binary
   * search, for hot loops (rendering, gate membership) over millions of events. Avoids the
   * per-point Newton iteration of scale(). Accuracy is set by the table resolution.
   */
  fastForward(bins = 4096): (v: number) => number {
    const N = bins;
    const bp = new Float64Array(N + 1);
    for (let k = 0; k <= N; k++) bp[k] = this.inverse(k / N); // data value at scale k/N, monotonic
    const lo0 = bp[0];
    const hi0 = bp[N];
    return (v: number) => {
      if (v <= lo0) return 0;
      if (v >= hi0) return 1;
      let lo = 0;
      let hi = N;
      while (hi - lo > 1) {
        const mid = (lo + hi) >> 1;
        if (bp[mid] <= v) lo = mid;
        else hi = mid;
      }
      const span = bp[lo + 1] - bp[lo] || 1;
      return (lo + (v - bp[lo]) / span) / N;
    };
  }

  /** data value -> scale (display coordinate, ~[0,1]). Newton with bracketed safety. */
  scale(value: number): number {
    // Bracket the root in scale space; B is monotonic so this always converges.
    let lo = -0.5;
    let hi = 1.5;
    // Expand the bracket if the value lies outside the default [0,1] display window.
    let guardHi = 0;
    while (this.inverse(hi) < value && guardHi++ < 64) hi += 0.5;
    let guardLo = 0;
    while (this.inverse(lo) > value && guardLo++ < 64) lo -= 0.5;

    let x = this.x1 + (value === 0 ? 0 : (value > 0 ? 0.5 : -0.5));
    for (let iter = 0; iter < 60; iter++) {
      const y = this.inverse(x) - value;
      if (Math.abs(y) < 1e-9 * (Math.abs(value) + 1e-9)) break;
      if (y > 0) hi = x;
      else lo = x;
      const dydx = this.slope(x);
      let next = x - y / dydx;
      if (!(next > lo && next < hi)) next = 0.5 * (lo + hi); // bisection fallback
      if (Math.abs(next - x) < 1e-12) {
        x = next;
        break;
      }
      x = next;
    }
    return x;
  }
}

/** Solve 2·ln(d/b) + w·(b+d) = 0 for d in (0, b). Bisection (guaranteed) + Newton. */
function solveD(b: number, w: number): number {
  if (w === 0) return b;
  const g = (d: number) => 2 * Math.log(d) - 2 * Math.log(b) + w * (b + d);
  let lo = 1e-12 * b;
  let hi = b;
  // g(lo) -> -inf, g(hi) = 2wb > 0, so a root exists in (0, b).
  let d = 0.5 * (lo + hi);
  for (let i = 0; i < 100; i++) {
    const gv = g(d);
    if (Math.abs(gv) < 1e-12) break;
    if (gv > 0) hi = d;
    else lo = d;
    const gp = 2 / d + w; // g'(d)
    let next = d - gv / gp;
    if (!(next > lo && next < hi)) next = 0.5 * (lo + hi);
    d = next;
  }
  return d;
}
