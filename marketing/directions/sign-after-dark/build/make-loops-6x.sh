#!/bin/sh
# 6x copies of the loops for 3x phone screens (exact pixels there); the 4x files serve 2x screens. Run after make-loops.py.
cd "$(dirname "$0")/.."
for n in advance knock redline; do
  ffmpeg -y -loglevel error -framerate 30 -i /tmp/mkt-dir/loopframes/$n/%04d.png -vf scale=iw*6:ih*6:flags=neighbor \
    -c:v libx264 -profile:v high -crf 20 -preset veryslow -pix_fmt yuv420p -movflags +faststart -an loops/$n-6x.mp4
done
