# The Sleeper in PixelLab (24 December 2026)

Josh, 09:57: "Sleeper is better but it needs a proper PixelLab run". Made in his Chrome on pixellab.ai: Pro, 1 direction, 48 px, sidescroller, `../new-pins/ref/bell-48.png` as the style image. One sheet, 16 frames, 10 generations. The balance wasn't read. The sheet is still in review there: nothing kept or dismissed.

| Frames | Idea | On the picks page |
|---|---|---|
| `cap-blue-*`, `cap-striped-*` | a nightcap, warm body with open eyes awake, midnight blue with shut eyes asleep | yes |
| `sun-awake`, `moon-asleep`; `sunface-awake`, `moonface-asleep` | a sun awake, a moon asleep | yes |
| `mask-*` | pyjamas, a sleep mask pushed up or pulled down | yes |
| `owl-*`, `owl-carved-*`, `watchman-*` | an owl, a night watchman | no, they lost the pin's shape |

`raw/` was read pixel for pixel from the review window; `reduced/` is 16 colours. `python3 tools/new-pins/sleeper_takes.py` makes the sprites (the 9x18 lane ones touched up by hand, `LANE`) and builds `labs/sleeper-designs/`.
