cd /home/claude/wt-breaking
for plan in strike harvest mixed; do
 for v in base rental loaner wear; do
  if [ $v = base ]; then Q=''; A=''; else Q="&breaking=$v"; A=1; fi
  QUIET=1 QS="$Q" BRKANY=$A OUT=/tmp/brk/$plan-$v.jsonl nice node tools/mult-balance-bot.js $plan 12 1 > /tmp/brk/$plan-$v.txt 2>&1
 done
done
echo done > /tmp/brk/ALLDONE
