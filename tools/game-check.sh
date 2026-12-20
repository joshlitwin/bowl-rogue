#!/bin/sh
# The cleanup's check (20 December): the game's fingerprint (tools/game-trace.js) against a saved one. usage: sh tools/game-check.sh BASEDIR
B=${1:-/tmp/base}; N=/tmp/now; mkdir -p $N
node tools/game-trace.js 4 $N/trA.txt | tail -1 &
QS='&diff=4' node tools/game-trace.js 2 $N/trB.txt | tail -1
wait
for f in trA trB; do if cmp -s $B/$f.txt $N/$f.txt; then echo "$f SAME"; else echo "$f DIFFERS"; diff $B/$f.txt $N/$f.txt | head -6; fi; done
