# the whole cut: picture, the game's own sound, mix. usage: SNAP=/tmp/snap4 sh make.sh
set -e
OUT=/tmp/r8/silent.mp4 python3 cut.py
node sound.js /tmp/r8/film /tmp/r8/cut.json /tmp/r8/snd | cut -c1-80
python3 mix.py /tmp/r8/snd /tmp/r8/silent.mp4 animations.mp4
