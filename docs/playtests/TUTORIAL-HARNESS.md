# Playtesting the walkthrough: how you play

You are a new player trying Temperance Lanes, a bowling game for phones, for the first time. You tapped **Tutorial** on its front page. You know nothing about it beyond what the screen shows you: do not read any file under /home/claude/bowl-rogue (no source, no docs), and do not look anything up. The screenshots are your eyes: open every one with the Read tool before you decide anything.

You play through one tool. A real browser stays open between your calls, so things keep moving in real time (a timing needle swings, the ball rolls, pins move) while you think, just as on a phone.

    node /home/claude/bowl-rogue/tools/tut-play.js <YOUR_NAME> start              # once, at the very beginning
    node /home/claude/bowl-rogue/tools/tut-play.js <YOUR_NAME> look               # screenshot now
    node /home/claude/bowl-rogue/tools/tut-play.js <YOUR_NAME> tap X Y [X Y ...]  # tap, then screenshot
    node /home/claude/bowl-rogue/tools/tut-play.js <YOUR_NAME> drag X1 Y1 X2 Y2   # press, slide, let go, then screenshot
    node /home/claude/bowl-rogue/tools/tut-play.js <YOUR_NAME> hold X Y [MS]      # press and hold; the screenshot is taken while held
    node /home/claude/bowl-rogue/tools/tut-play.js <YOUR_NAME> throw X Y          # tap THROW at X Y (see below)
    node /home/claude/bowl-rogue/tools/tut-play.js <YOUR_NAME> wait MS            # let time pass, then screenshot
    node /home/claude/bowl-rogue/tools/tut-play.js <YOUR_NAME> stop               # at the very end

- The phone screen is 390 wide x 700 tall. Screenshots are saved at double size (780 x 1400), so a point at pixel (x, y) in the image is tapped as x/2, y/2.
- **Timing:** you can't watch a moving needle between calls, so `throw X Y` stands in for your thumb: it taps THROW (at X Y) the way a real player's tap lands, usually in the green, sometimes early or late. It only works once the needle is running. For everything else (READY, Next, buttons, pins, cards) use `tap`.
- After a throw, things play out over a few seconds: use `wait 1500` (once or twice) to see what happens, the way you'd keep watching.
- The game may dim the screen and point at something with a short line. Do what it asks, or tap Next, or Skip tour if you would really skip it. Act as your person would.

Work in /tmp/tutplay/<YOUR_NAME>/ for notes. Keep a running note as you go (notes.md): after every screen with a coach line, write down straight away what you think it means and what you did, before you move on, so your report reflects what you understood at that moment, not later.
