#!/usr/bin/env python3
"""Validate a glTF 2.0 GLB container without third-party dependencies."""

from __future__ import annotations

import argparse
import json
import struct
import sys
from pathlib import Path

GLB_MAGIC = 0x46546C67
GL_VERSION = 2


def read_glb(path: Path) -> dict:
    data = path.read_bytes()
    if len(data) < 12:
        raise ValueError("File is too small to be a GLB")
    magic, version, length = struct.unpack_from("<4sII", data, 0)
    if magic != b"glTF":
        raise ValueError("Bad GLB magic")
    if version != GL_VERSION:
        raise ValueError(f"Unsupported GLB version: {version}")
    if length != len(data):
        raise ValueError(f"GLB length mismatch: header={length} file={len(data)}")

    offset = 12
    chunks: list[tuple[str, bytes]] = []
    while offset < len(data):
        chunk_length, chunk_type = struct.unpack_from("<I4s", data, offset)
        offset += 8
        payload = data[offset : offset + chunk_length]
        if len(payload) != chunk_length:
            raise ValueError("Truncated GLB chunk")
        chunks.append((chunk_type.decode("ascii", "replace"), payload))
        offset += chunk_length

    json_chunks = [payload for kind, payload in chunks if kind == "JSON"]
    if not json_chunks:
        raise ValueError("Missing GLB JSON chunk")
    document = json.loads(json_chunks[0].decode("utf-8"))

    buffer_views = document.get("bufferViews", [])
    buffers = document.get("buffers", [])
    if not buffers:
        raise ValueError("GLB has no buffers")
    buffer_lengths = [buffer.get("byteLength", 0) for buffer in buffers]
    if sum(buffer_lengths) > len(data) - 12:
        raise ValueError("Buffer declarations exceed the GLB file size")

    return {
        "asset": document.get("asset", {}),
        "scenes": document.get("scenes", []),
        "nodes": len(document.get("nodes", [])),
        "meshes": len(document.get("meshes", [])),
        "animations": len(document.get("animations", [])),
        "accessors": len(document.get("accessors", [])),
        "bufferViews": len(buffer_views),
        "bufferBytes": sum(buffer_lengths),
        "chunkTypes": [kind for kind, _ in chunks],
    }


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("glb", type=Path)
    parser.add_argument("--max-mb", type=float, default=0, help="Optional maximum file size in megabytes")
    args = parser.parse_args()

    try:
        summary = read_glb(args.glb)
    except (OSError, ValueError, json.JSONDecodeError) as error:
        print(f"INVALID: {error}", file=sys.stderr)
        return 1

    size_mb = args.glb.stat().st_size / (1024 * 1024)
    print(json.dumps({"file": args.glb.name, "sizeMB": round(size_mb, 3), **summary}, indent=2))

    if args.max_mb and size_mb > args.max_mb:
        print(f"ERROR: {size_mb:.2f} MB exceeds budget {args.max_mb} MB", file=sys.stderr)
        return 1
    if summary["animations"] == 0:
        print("WARNING: no animation clips present", file=sys.stderr)
    return 0


if __name__ == "__main__":
    raise SystemExit(main())