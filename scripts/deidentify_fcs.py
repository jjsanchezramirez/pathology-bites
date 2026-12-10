#!/usr/bin/env python3
"""Strip identifying FCS metadata and export neutrally named training files.

This keeps event data unchanged and retains only FCS structure, channel metadata,
and compensation matrix fields. It does not certify that event data is anonymous.
"""
from __future__ import annotations

import argparse
import hashlib
import os
import re
import secrets
import shutil
import sys
import tempfile
from pathlib import Path

HEADER_SIZE = 58
CORE_KEYS = {
    "$MODE", "$DATATYPE", "$BYTEORD", "$TOT", "$PAR", "$NEXTDATA",
    "$BEGINDATA", "$ENDDATA", "$FIL", "$SPILLOVER", "SPILL", "$COMP", "$COMPN",
}
CHANNEL_KEY = re.compile(r"^\$?P\d+(?:N|S|R|B|E|V|G|D|L|DISPLAY|BS|MS)$", re.I)


def header_int(data: bytes, start: int, end: int) -> int:
    raw = data[start:end].decode("ascii", "strict").strip()
    return int(raw) if raw else 0


def parse_text(raw: bytes) -> tuple[str, list[tuple[str, str]]]:
    if not raw:
        raise ValueError("Missing primary TEXT segment")
    delimiter = chr(raw[0])
    # FCS represents a delimiter inside a value as a doubled delimiter.
    parts: list[str] = []
    current: list[str] = []
    i = 1
    while i < len(raw):
        ch = chr(raw[i])
        if ch == delimiter:
            if i + 1 < len(raw) and chr(raw[i + 1]) == delimiter:
                current.append(delimiter)
                i += 2
                continue
            parts.append("".join(current))
            current = []
        else:
            current.append(ch)
        i += 1
    if current:
        parts.append("".join(current))
    if parts and parts[-1] == "":
        parts.pop()
    if len(parts) % 2:
        raise ValueError("Malformed FCS TEXT key/value pairs")
    pairs = [(parts[i], parts[i + 1]) for i in range(0, len(parts), 2)]
    return delimiter, pairs


def encode_text(delimiter: str, pairs: list[tuple[str, str]]) -> bytes:
    chunks = [delimiter]
    for key, value in pairs:
        chunks.extend((key.replace(delimiter, delimiter * 2), delimiter,
                       value.replace(delimiter, delimiter * 2), delimiter))
    return "".join(chunks).encode("latin1")


def digest_range(path: Path, start: int, end: int) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        f.seek(start)
        remaining = end - start + 1
        while remaining:
            block = f.read(min(1024 * 1024, remaining))
            if not block:
                raise ValueError(f"Truncated event data in {path.name}")
            h.update(block)
            remaining -= len(block)
    return h.hexdigest()


def read_layout(path: Path) -> tuple[bytes, str, list[tuple[str, str]], int, int]:
    with path.open("rb") as f:
        header = f.read(HEADER_SIZE)
        if len(header) != HEADER_SIZE or not header[:6].decode("ascii", "replace").startswith("FCS"):
            raise ValueError(f"Not a supported FCS file: {path.name}")
        text_start = header_int(header, 10, 18)
        text_end = header_int(header, 18, 26)
        if text_end < text_start or text_end >= path.stat().st_size:
            raise ValueError(f"Invalid primary TEXT offsets: {path.name}")
        f.seek(text_start)
        text = f.read(text_end - text_start + 1)
    delimiter, pairs = parse_text(text)
    values = {key.upper(): value for key, value in pairs}
    try:
        data_start = int(values["$BEGINDATA"].strip())
        data_end = int(values["$ENDDATA"].strip())
    except (KeyError, ValueError) as exc:
        # Fallback to header DATA offsets when TEXT offsets are absent.
        try:
            data_start = header_int(header, 42, 50)
            data_end = header_int(header, 50, 58)
        except ValueError:
            raise ValueError(f"Missing valid DATA offsets: {path.name}") from exc
    if data_start <= 0 or data_end < data_start or data_end >= path.stat().st_size:
        raise ValueError(f"Invalid DATA offsets: {path.name}")
    return header, delimiter, pairs, data_start, data_end


def sanitized_pairs(pairs: list[tuple[str, str]], case_id: str,
                    tube_id: str) -> list[tuple[str, str]]:
    kept: list[tuple[str, str]] = []
    for key, value in pairs:
        normalized = key.upper()
        if normalized in CORE_KEYS or CHANNEL_KEY.fullmatch(key):
            kept.append((key, value.strip()))
    # Preserve only technical identity for the output file; omit names, dates,
    # operator, instrument serials, acquisition details, GUIDs, and unknown keys.
    kept.extend((("$FIL", f"{case_id}_{tube_id}.fcs"), ("$NEXTDATA", "0")))
    return kept


def write_sanitized(source: Path, destination: Path, case_id: str,
                    tube_id: str) -> tuple[str, str]:
    header, delimiter, pairs, data_start, data_end = read_layout(source)
    data_hash = digest_range(source, data_start, data_end)
    filtered = sanitized_pairs(pairs, case_id, tube_id)

    # Offsets have fixed eight-digit fields in the FCS header. Iterate the
    # TEXT offsets until the embedded DATA offsets stabilize.
    text_start = HEADER_SIZE
    text_end = 0
    data_out_start = 0
    for _ in range(8):
        data_out_start = text_start + len(encode_text(delimiter, filtered))
        data_out_end = data_out_start + (data_end - data_start)
        updated = []
        for key, value in filtered:
            if key.upper() == "$BEGINDATA":
                value = str(data_out_start)
            elif key.upper() == "$ENDDATA":
                value = str(data_out_end)
            updated.append((key, value))
        filtered = updated
        text = encode_text(delimiter, filtered)
        new_text_end = text_start + len(text) - 1
        if new_text_end == text_end:
            break
        text_end = new_text_end
    else:
        raise ValueError("FCS offset calculation did not stabilize")

    data_out_start = text_start + len(text)
    data_out_end = data_out_start + (data_end - data_start)
    # Rebuild once with final offsets; digit width is stable after iteration.
    filtered = [(k, str(data_out_start) if k.upper() == "$BEGINDATA" else
                    str(data_out_end) if k.upper() == "$ENDDATA" else v)
                for k, v in filtered]
    text = encode_text(delimiter, filtered)
    data_out_start = text_start + len(text)
    data_out_end = data_out_start + (data_end - data_start)
    filtered = [(k, str(data_out_start) if k.upper() == "$BEGINDATA" else
                    str(data_out_end) if k.upper() == "$ENDDATA" else v)
                for k, v in filtered]
    text = encode_text(delimiter, filtered)
    if text_start + len(text) != data_out_start:
        data_out_start = text_start + len(text)
        data_out_end = data_out_start + (data_end - data_start)
        filtered = [(k, str(data_out_start) if k.upper() == "$BEGINDATA" else
                        str(data_out_end) if k.upper() == "$ENDDATA" else v)
                    for k, v in filtered]
        text = encode_text(delimiter, filtered)

    out_header = bytearray(header)
    out_header[10:18] = f"{text_start:>8}".encode("ascii")
    out_header[18:26] = f"{text_start + len(text) - 1:>8}".encode("ascii")
    out_header[26:42] = b" " * 16  # No ANALYSIS segment retained.
    out_header[42:50] = (f"{data_out_start:>8}".encode("ascii")
                         if data_out_start <= 99_999_999 else b"       0")
    out_header[50:58] = (f"{data_out_end:>8}".encode("ascii")
                         if data_out_end <= 99_999_999 else b"       0")

    destination.parent.mkdir(parents=True, exist_ok=True)
    with destination.open("wb") as out, source.open("rb") as inp:
        out.write(out_header)
        out.write(text)
        inp.seek(data_start)
        remaining = data_end - data_start + 1
        while remaining:
            block = inp.read(min(1024 * 1024, remaining))
            if not block:
                raise ValueError(f"Truncated event data in {source.name}")
            out.write(block)
            remaining -= len(block)

    # Confirm that rewritten files contain the same event data bytes.
    _, _, _, check_start, check_end = read_layout(destination)
    if digest_range(destination, check_start, check_end) != data_hash:
        destination.unlink(missing_ok=True)
        raise ValueError(f"Event data verification failed: {destination.name}")
    return data_hash, "verified"


def process_collection(input_root: Path, output_root: Path) -> int:
    input_root = input_root.resolve()
    output_root = output_root.resolve()
    if not input_root.is_dir():
        raise ValueError(f"Input folder does not exist: {input_root}")
    if output_root.exists():
        raise ValueError(f"Output already exists; choose a new folder: {output_root}")
    sources = sorted(p for p in input_root.rglob("*")
                     if p.is_file() and p.suffix.lower() == ".fcs")
    if not sources:
        raise ValueError("No FCS files found")

    groups = sorted({p.parent for p in sources}, key=lambda p: p.as_posix().casefold())
    case_ids = {group: f"CASE-{secrets.token_hex(6).upper()}" for group in groups}
    panel_roots = sorted({p.relative_to(input_root).parts[0] for p in sources})
    panel_ids = {name: f"SET-{secrets.token_hex(4).upper()}" for name in panel_roots}
    by_group: dict[Path, list[Path]] = {}
    for p in sources:
        by_group.setdefault(p.parent, []).append(p)

    output_root.parent.mkdir(parents=True, exist_ok=True)
    stage = Path(tempfile.mkdtemp(prefix=f".{output_root.name}-", dir=output_root.parent))
    try:
        count = 0
        for group, group_files in sorted(by_group.items(), key=lambda item: case_ids[item[0]]):
            case_id = case_ids[group]
            panel_name = group.relative_to(input_root).parts[0]
            for index, source in enumerate(sorted(group_files, key=lambda p: p.name.casefold()), 1):
                tube_id = f"TUBE-{index:02d}"
                destination = stage / panel_ids[panel_name] / case_id / f"{case_id}_{tube_id}.fcs"
                _, _ = write_sanitized(source, destination, case_id, tube_id)
                count += 1
        # Independent structural and privacy-surface audit before publication.
        outputs = sorted(stage.rglob("*.fcs"))
        if len(outputs) != len(sources):
            raise ValueError("Output count does not match input count")
        forbidden = ("EXPORT USER NAME", "EXPERIMENT NAME", "TUBE NAME", "$DATE",
                     "$BTIM", "$ETIM", "$SRC", "GUID", "$OP", "ACCESSION",
                     "PATIENT", "PAT NAME", "DOB")
        for path in outputs:
            _, _, pairs, data_start, data_end = read_layout(path)
            keys = [k.upper() for k, _ in pairs]
            if any(term in key for term in forbidden for key in keys):
                raise ValueError(f"Sensitive metadata key remains in {path.name}")
            if not any(k.upper() == "$TOT" for k, _ in pairs):
                raise ValueError(f"Required event count missing in {path.name}")
            if data_end < data_start:
                raise ValueError(f"Invalid event data range in {path.name}")
            if not re.fullmatch(r"CASE-[A-F0-9]{12}_TUBE-\d{2}\.fcs", path.name):
                raise ValueError(f"Non-neutral output name: {path.name}")
        os.replace(stage, output_root)
        return count
    except Exception:
        shutil.rmtree(stage, ignore_errors=True)
        raise


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("input", type=Path, help="Folder containing source FCS files")
    parser.add_argument("output", type=Path, help="New folder for de-identified FCS files")
    args = parser.parse_args()
    try:
        count = process_collection(args.input, args.output)
    except Exception as exc:
        print(f"ERROR: {exc}", file=sys.stderr)
        return 1
    print(f"Created {count} de-identified FCS files at {args.output.resolve()}")
    print("Event data bytes were preserved; only metadata and paths were changed.")
    print("Review clinical event data and downstream linkage risk before any sharing.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
