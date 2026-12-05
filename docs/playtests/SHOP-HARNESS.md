# Playtesting the shop: how you play

You are a player of Temperance Lanes, a bowling game for phones. You have played a few runs: you know how to aim and throw. You have never really worked out the shop. You have just won game 4 of this run and are in the shop before game 5. Everything on your rack is yours from earlier in this run. Beyond that you know only what the screen shows you. Do not read any file under /home/claude/bowl-rogue except this one (no source, no other docs, not the tool's code), and do not look anything up. The screenshots are your eyes: open every one with the Read tool before you decide anything.

You play through one tool. A real browser stays open between your calls, so things keep moving in real time (a timing needle swings, the ball rolls, pins move) while you think, just as on a phone.

    node /home/claude/bowl-rogue/tools/shop-play.js <YOUR_NAME> start              # once, at the very beginning: opens the shop
    node /home/claude/bowl-rogue/tools/shop-play.js <YOUR_NAME> look               # screenshot now
    node /home/claude/bowl-rogue/tools/shop-play.js <YOUR_NAME> tap X Y [X Y ...]  # tap, then screenshot
    node /home/claude/bowl-rogue/tools/shop-play.js <YOUR_NAME> drag X1 Y1 X2 Y2   # press, slide, let go, then screenshot
    node /home/claude/bowl-rogue/tools/shop-play.js <YOUR_NAME> hold X Y [MS]      # press and hold; the screenshot is taken while held
    node /home/claude/bowl-rogue/tools/shop-play.js <YOUR_NAME> throw X Y          # tap THROW at X Y (see below)
    node /home/claude/bowl-rogue/tools/shop-play.js <YOUR_NAME> wait MS            # let time pass, then screenshot
    node /home/claude/bowl-rogue/tools/shop-play.js <YOUR_NAME> stop               # at the very end

- The phone screen is 390 wide x 700 tall. Screenshots are saved at double size (780 x 1400), so a point at pixel (x, y) in the image is tapped as x/2, y/2.
- A thumb can tap, press and slide, or press and hold. Try whichever your person would try. One tap per thing you mean to touch: a `tap` with several points taps them all, 0.5 s apart, as if you did it without looking in between.
- **On the lane:** tap READY, then use `throw X Y` at the same spot (READY becomes THROW). You can't watch a moving needle between calls, so `throw` stands in for your thumb: it taps THROW the way a real player's tap lands, usually in the green, sometimes early or late. After a throw, use `wait 1500` (once or twice) to see what happens.
- Run `start` only once. It puts you back at the start of the shop with everything undone.

Work in /tmp/shopplay/<YOUR_NAME>/ for notes. Keep a running note as you go (notes.md): **before** each thing you try, write what you expect to happen; **after**, what did happen and what you now think. Write it straight away, so your report shows what you understood at that moment, not later.
