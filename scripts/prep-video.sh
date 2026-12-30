#!/usr/bin/env bash
set -euo pipefail

SRC="${1:-WhatsApp Video 2026-12-30 at 12.28.46.mp4}"
OUT="public/assets"
mkdir -p "$OUT"

# Clean looping waterjet cutting clip.
ffmpeg -y -ss 00:14.8 -t 00:02.95 -i "$SRC" \
  -an -vf "scale=1280:-2,fps=24" \
  -c:v libx264 -profile:v main -crf 23 -pix_fmt yuv420p -movflags +faststart \
  "$OUT/waterjet-loop.mp4"

# Optional subtle CAD/UI reference loop.
ffmpeg -y -ss 00:13.0 -t 00:01.8 -i "$SRC" \
  -an -vf "scale=960:-2,fps=15" \
  -c:v libx264 -profile:v main -crf 26 -pix_fmt yuv420p -movflags +faststart \
  "$OUT/cad-screen.mp4"

# Reference stills for geometry and color matching.
ffmpeg -y -ss 00:02.0 -i "$SRC" -frames:v 1 "$OUT/ref-mono-tiles.jpg"
ffmpeg -y -ss 00:06.0 -i "$SRC" -frames:v 1 "$OUT/ref-swatches.jpg"
ffmpeg -y -ss 00:10.5 -i "$SRC" -frames:v 1 "$OUT/ref-assembly.jpg"
ffmpeg -y -ss 00:14.0 -i "$SRC" -frames:v 1 "$OUT/ref-cad.jpg"
ffmpeg -y -ss 00:16.0 -i "$SRC" -frames:v 1 "$OUT/ref-waterjet.jpg"

# Poster image for fallback and no-WebGL states.
cp "$OUT/ref-mono-tiles.jpg" "$OUT/poster.jpg"

echo "Prepared assets in $OUT"
