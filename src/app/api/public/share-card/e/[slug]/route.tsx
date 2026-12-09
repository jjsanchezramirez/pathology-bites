// The picture a link to /e/<slug> shows when it is shared (iMessage, Slack, X, LinkedIn…):
// the diagnosis name, the group it belongs to and, for a reviewed page, who reviewed it.
// /e/[slug]/page.tsx points og:image and twitter:image here through sharePreview's `image`.
// A route rather than an opengraph-image.tsx: that file convention gave this dynamic segment
// no route at all (Next 15.5), and its URL carries a hash besides.
import { ImageResponse } from "next/og";

import { KNOWLEDGE_PAGES_ENABLED } from "@/features/public/knowledge/lib/enabled";
import { entityPage, entityReview } from "@/features/public/knowledge/lib/queries";
import { reviewedLine } from "@/features/public/knowledge/review/markdown";

const size = { width: 1200, height: 630 };

export async function GET(_req: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [d, review] = await Promise.all([
    KNOWLEDGE_PAGES_ENABLED ? entityPage(slug) : null,
    KNOWLEDGE_PAGES_ENABLED ? entityReview(slug) : null,
  ]);
  const name = d?.concept.name ?? "Pathology Bites";
  const group = d?.parents[0]?.parent.name ?? null;
  const by = review ? `Reviewed by ${reviewedLine(review)}` : null;
  const titleSize = name.length > 60 ? 54 : name.length > 36 ? 66 : 78;

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#ffffff",
        borderLeft: "18px solid #0284c7",
        padding: "64px 80px 56px 72px",
        color: "#0f172a",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
        <div style={{ fontSize: 30, fontWeight: 700, letterSpacing: 1, color: "#0369a1" }}>
          Pathology Bites
        </div>
      </div>
      <div style={{ display: "flex", flexDirection: "column" }}>
        {group && (
          <div
            style={{
              fontSize: 26,
              letterSpacing: 3,
              textTransform: "uppercase",
              color: "#64748b",
              marginBottom: 18,
            }}
          >
            {group}
          </div>
        )}
        <div style={{ fontSize: titleSize, fontWeight: 700, lineHeight: 1.08 }}>{name}</div>
      </div>
      <div
        style={{ display: "flex", justifyContent: "space-between", fontSize: 24, color: "#475569" }}
      >
        <span>{by ?? "Diagnosis, immunohistochemistry and molecular findings"}</span>
        <span>pathologybites.com</span>
      </div>
    </div>,
    {
      ...size,
      // A day at the CDN, like the page itself (revalidate = 86400).
      headers: { "Cache-Control": "public, max-age=3600, s-maxage=86400, stale-while-revalidate=86400" },
    }
  );
}
