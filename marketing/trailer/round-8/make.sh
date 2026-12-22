# picture, then the band in both feels, then the mixes. usage: SNAP=/tmp/snap4 sh make.sh
set -e
OUT=/tmp/r8/silent8.mp4 python3 cut.py
for f in swing straight; do FEEL=$f node sound.js /tmp/r8/film /tmp/r8/cut.json /tmp/r8/snd-$f; python3 mix.py /tmp/r8/snd-$f /tmp/r8/silent8.mp4 trailer-$f.mp4; done
