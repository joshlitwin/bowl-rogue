# picture, then the band (swing), then the mix. usage: SNAP=/tmp/snap4 sh make.sh
set -e
OUT=/tmp/r8/silent10.mp4 python3 cut.py
for f in swing; do FEEL=$f node sound.js /tmp/r8/film /tmp/r8/cut10.json /tmp/r8/s10-$f; python3 mix.py /tmp/r8/s10-$f /tmp/r8/silent10.mp4 trailer.mp4; done
