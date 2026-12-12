# Playtesting Temperance Lanes (11 December 2026): how you play

Temperance Lanes is a bowling roguelike for phones. You play it through one tool. A real browser stays open between your calls, so things keep moving in real time (a timing needle swings, the ball rolls, pins move) while you think, just as on a phone.

    node /home/claude/bowl-rogue/tools/grown-play.js <YOUR_NAME> start              # once, at the very beginning: opens the Tutorial (a guided first run)
    node /home/claude/bowl-rogue/tools/grown-play.js <YOUR_NAME> look               # screenshot now
    node /home/claude/bowl-rogue/tools/grown-play.js <YOUR_NAME> tap X Y [X Y ...]  # tap, then screenshot
    node /home/claude/bowl-rogue/tools/grown-play.js <YOUR_NAME> drag X1 Y1 X2 Y2   # press, slide, let go (a screenshot while still held, then one after)
    node /home/claude/bowl-rogue/tools/grown-play.js <YOUR_NAME> hold X Y [MS]      # press and hold; the screenshot is taken while held
    node /home/claude/bowl-rogue/tools/grown-play.js <YOUR_NAME> throw X Y          # tap THROW at X Y (see below)
    node /home/claude/bowl-rogue/tools/grown-play.js <YOUR_NAME> wait MS            # let time pass, then screenshot
    node /home/claude/bowl-rogue/tools/grown-play.js <YOUR_NAME> newrun             # start a new run (after a run ends, if you want another)
    node /home/claude/bowl-rogue/tools/grown-play.js <YOUR_NAME> stop               # at the very end: closes your browser

- Every command prints a screenshot path. LOOK at each one with the Read tool before deciding anything: the screenshot is your eyes.
- The phone screen is 390 wide x 700 tall. Screenshots are saved at double size (780 x 1400), so a point at pixel (x, y) in the image is tapped as x/2, y/2.
- A thumb can tap, press and slide, or press and hold. Try whatever your person would try. One `tap` with several points taps them all 0.5 s apart without looking in between, so tap one thing at a time unless you mean it.
- **On the lane:** you aim by dragging the things on the lane (try it). Then tap READY, and use `throw X Y` at the same spot (READY becomes THROW). You can't watch a moving needle between calls, so `throw` stands in for your thumb: it taps THROW the way a real player's tap lands, usually in the green, sometimes early or late. After a throw, `wait 1500` once or twice to see what happens, the way you'd keep watching.
- The game may dim the screen and point at something with a short line. Do what it asks, or tap Next, or Skip if your person really would.
- Run `start` only once. If something goes badly wrong, say so in your notes rather than restarting.

Work in /tmp/grownplay/<YOUR_NAME>/ for notes. Keep a running note as you go (notes.md): **before** each thing you try, write what you expect to happen; **after**, what did happen and what you now think. Write it straight away, so your report shows what you understood at that moment, not later. Note every time you were confused, surprised, bored, or pleased, with the screenshot number.

Calls are slow (a few seconds each) and several players share the machine: be patient, don't fire many calls in parallel, and don't retry a call just because it was slow.
