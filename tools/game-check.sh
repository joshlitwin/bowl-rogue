#!/bin/sh
# The game's fingerprint (tools/game-trace.js) against one saved before a change (20 December cleanup). Save one first:
#   node tools/game-trace.js 4 BASEDIR/trA.txt; QS='&diff=4' node tools/game-trace.js 2 BASEDIR/trB.txt
# then, after the change: sh tools/game-check.sh BASEDIR  (SAME means every ball, shop and dollar came out the same)
B=${1:-/tmp/base}; N=/tmp/now; mkdir -p $N
node tools/game-trace.js 4 $N/trA.txt | tail -1 &
QS='&diff=4' node tools/game-trace.js 2 $N/trB.txt | tail -1
wait
for f in trA trB; do if cmp -s $B/$f.txt $N/$f.txt; then echo "$f SAME"; else echo "$f DIFFERS"; diff $B/$f.txt $N/$f.txt | head -6; fi; done
