#!/usr/bin/env python3
"""Create FCS preview copies using CD45/SSC-A tail filters and random sampling.

For each file: remove events below the 5th-percentile CD45 value, then remove
events above the 95th-percentile SSC-A value among survivors, then uniformly
sample at most 30,000 survivors. Inputs are never modified. This can remove
rare cell populations; it is intended for preview/training copies, not analysis.
"""
from __future__ import annotations

import argparse
import math
import os
import random
import shutil
import struct
import sys
import tempfile
from pathlib import Path

from deidentify_fcs import HEADER_SIZE, encode_text, read_layout

BLOCK_BYTES = 4 * 1024 * 1024


def percentile(values: list[float], q: float) -> float:
    if not values:
        raise ValueError("Cannot compute percentile from no events")
    values.sort()
    position = (len(values) - 1) * q
    low = int(position)
    high = min(low + 1, len(values) - 1)
    fraction = position - low
    return values[low] * (1.0 - fraction) + values[high] * fraction


def layout(path: Path):
    header, delimiter, pairs, data_start, data_end = read_layout(path)
    metadata = {k.upper(): v.strip() for k, v in pairs}
    if metadata.get("$MODE", "").upper() != "L" or metadata.get("$DATATYPE", "").upper() != "F":
        raise ValueError(f"Expected list-mode float FCS: {path.name}")
    total = int(metadata["$TOT"])
    parameters = int(metadata["$PAR"])
    bits = [int(metadata[f"$P{i}B"]) for i in range(1, parameters + 1)]
    if any(b != 32 for b in bits):
        raise ValueError(f"Expected 32-bit channels: {path.name}")
    record_bytes = sum(bits) // 8
    if data_end - data_start + 1 != total * record_bytes:
        raise ValueError(f"Event size mismatch: {path.name}")
    byte_order = metadata.get("$BYTEORD", "")
    if byte_order in {"1,2,3,4", "1,2", "1,2,3,4,5,6,7,8"}:
        endian = "<"
    elif byte_order in {"4,3,2,1", "2,1", "8,7,6,5,4,3,2,1"}:
        endian = ">"
    else:
        raise ValueError(f"Unsupported $BYTEORD in {path.name}")
    labels = []
    for i in range(1, parameters + 1):
        n = metadata.get(f"$P{i}N", "").strip().upper()
        s = metadata.get(f"$P{i}S", "").strip().upper()
        labels.append((i - 1, n, s))
    cd_matches = [i for i, n, s in labels if n == "CD45" or s == "CD45"]
    ssc_matches = [i for i, n, s in labels if n == "SSC-A" or s == "SSC-A"]
    if len(cd_matches) > 1 or len(ssc_matches) != 1:
        raise ValueError(f"Ambiguous or missing channel label in {path.name}")
    return (header, delimiter, pairs, data_start, data_end, total, record_bytes,
            endian, cd_matches[0] if cd_matches else None, ssc_matches[0])


def each_record(path: Path, start: int, total: int, record_bytes: int):
    block_events = max(1, BLOCK_BYTES // record_bytes)
    with path.open("rb") as f:
        f.seek(start)
        offset = 0
        while offset < total:
            count = min(block_events, total - offset)
            block = f.read(count * record_bytes)
            if len(block) != count * record_bytes:
                raise ValueError(f"Truncated data segment: {path.name}")
            yield offset, count, block
            offset += count


def get_value(block: bytes, row: int, record_bytes: int, channel: int, endian: str) -> float:
    return struct.unpack_from(endian + "f", block, row * record_bytes + channel * 4)[0]


def collect_channel(path: Path, layout_info, channel: int, cd_channel: int | None,
                    cd_cutoff: float | None) -> list[float]:
    _, _, _, start, _, total, record_bytes, endian, _, _ = layout_info
    out: list[float] = []
    for _, count, block in each_record(path, start, total, record_bytes):
        for row in range(count):
            if cd_channel is not None and cd_cutoff is not None:
                cd_value = get_value(block, row, record_bytes, cd_channel, endian)
                if not math.isfinite(cd_value):
                    raise ValueError(f"Non-finite CD45 value: {path.name}")
                if cd_value < cd_cutoff:
                    continue
            value = get_value(block, row, record_bytes, channel, endian)
            if not math.isfinite(value):
                raise ValueError(f"Non-finite SSC-A value: {path.name}")
            out.append(value)
    return out


def offsets_text(pairs, delimiter, total, data_bytes):
    rows = [(k, str(total) if k.upper() == "$TOT" else
             "0" if k.upper() in {"$BEGINDATA", "$ENDDATA"} else v)
            for k, v in pairs]
    for _ in range(16):
        text = encode_text(delimiter, rows)
        data_start = HEADER_SIZE + len(text)
        data_end = data_start + data_bytes - 1
        updated = [(k, str(total) if k.upper() == "$TOT" else
                    str(data_start) if k.upper() == "$BEGINDATA" else
                    str(data_end) if k.upper() == "$ENDDATA" else v)
                   for k, v in rows]
        new_text = encode_text(delimiter, updated)
        if new_text == text:
            return text, data_start, data_end
        rows = updated
    raise ValueError("FCS TEXT offsets did not stabilize")


def make_copy(source: Path, destination: Path, cap: int, seed: int):
    info = layout(source)
    header, delimiter, pairs, data_start, _, total, record_bytes, endian, cd_channel, ssc_channel = info
    cd_cutoff = None
    if cd_channel is not None:
        cd_values = collect_channel(source, info, cd_channel, None, None)
        cd_cutoff = percentile(cd_values, 0.05)
        del cd_values
    ssc_values = collect_channel(source, info, ssc_channel, cd_channel, cd_cutoff)
    ssc_cutoff = percentile(ssc_values, 0.95)
    del ssc_values

    seed_text = f"{seed}:{source.as_posix()}"
    rng = random.Random(seed_text)
    reservoir: list[tuple[int, bytes]] = []
    eligible = 0
    for base, count, block in each_record(source, data_start, total, record_bytes):
        for row in range(count):
            if cd_channel is not None and cd_cutoff is not None:
                cd_value = get_value(block, row, record_bytes, cd_channel, endian)
                if cd_value < cd_cutoff:
                    continue
            ssc_value = get_value(block, row, record_bytes, ssc_channel, endian)
            if ssc_value > ssc_cutoff:
                continue
            eligible += 1
            item = (base + row, block[row * record_bytes:(row + 1) * record_bytes])
            if len(reservoir) < cap:
                reservoir.append(item)
            else:
                replacement = rng.randrange(eligible)
                if replacement < cap:
                    reservoir[replacement] = item

    reservoir.sort(key=lambda item: item[0])
    final_count = len(reservoir)
    data_bytes = final_count * record_bytes
    text, out_start, out_end = offsets_text(pairs, delimiter, final_count, data_bytes)
    out_header = bytearray(header)
    out_header[10:18] = f"{HEADER_SIZE:>8}".encode("ascii")
    out_header[18:26] = f"{HEADER_SIZE + len(text) - 1:>8}".encode("ascii")
    out_header[26:42] = b" " * 16
    out_header[42:50] = f"{out_start:>8}".encode("ascii") if out_start <= 99_999_999 else b"       0"
    out_header[50:58] = f"{out_end:>8}".encode("ascii") if out_end <= 99_999_999 else b"       0"
    destination.parent.mkdir(parents=True, exist_ok=True)
    with destination.open("wb") as f:
        f.write(out_header)
        f.write(text)
        for _, record in reservoir:
            f.write(record)
    # Verify structural count and byte length after writing.
    _, _, check_pairs, check_start, check_end = read_layout(destination)
    check = {k.upper(): v.strip() for k, v in check_pairs}
    if int(check["$TOT"]) != final_count or check_end - check_start + 1 != data_bytes:
        destination.unlink(missing_ok=True)
        raise ValueError(f"Output validation failed: {destination.name}")
    return total, eligible, final_count, cd_channel is None


def process(input_root: Path, output_root: Path, cap: int, seed: int):
    input_root, output_root = input_root.resolve(), output_root.resolve()
    if not input_root.is_dir():
        raise ValueError(f"Input folder not found: {input_root}")
    if output_root.exists():
        raise ValueError(f"Output already exists: {output_root}")
    sources = sorted(p for p in input_root.rglob("*.fcs") if p.is_file())
    if not sources:
        raise ValueError("No FCS files found")
    output_root.mkdir(parents=False, exist_ok=False)
    stage = Path(tempfile.mkdtemp(prefix=".stage-", dir=output_root))
    totals = [0, 0, 0]
    skipped_cd = 0
    try:
        for source in sources:
            rel = source.relative_to(input_root)
            before, eligible, final, no_cd = make_copy(source, stage / rel, cap, seed)
            totals[0] += before
            totals[1] += eligible
            totals[2] += final
            skipped_cd += no_cd
        if len(list(stage.rglob("*.fcs"))) != len(sources):
            raise ValueError("Output file count does not match input")
        for child in list(stage.iterdir()):
            os.replace(child, output_root / child.name)
        stage.rmdir()
    except Exception:
        shutil.rmtree(stage, ignore_errors=True)
        shutil.rmtree(output_root, ignore_errors=True)
        raise
    return len(sources), *totals, skipped_cd


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("input", type=Path)
    parser.add_argument("output", type=Path)
    parser.add_argument("--max-events", type=int, default=30_000)
    parser.add_argument("--seed", type=int, default=20261209)
    args = parser.parse_args()
    if args.max_events < 1:
        parser.error("--max-events must be positive")
    try:
        files, before, eligible, final, skipped_cd = process(
            args.input, args.output, args.max_events, args.seed)
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1
    print(f"Created {files} preview copies; events: {before:,} -> {eligible:,} after filters -> {final:,} after sampling.")
    print(f"Output: {args.output.resolve()}")
    if skipped_cd:
        print(f"CD45 filter skipped for {skipped_cd} file(s) without a CD45 channel.")
    print("Inputs remain unchanged. Tail filtering and random sampling may remove rare populations.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
