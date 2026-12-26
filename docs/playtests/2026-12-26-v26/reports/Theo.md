# Theo: round v26, 26 December (condensed by the main session from his report)

Driven by script in one steady headless Chrome page, 390x700, both builds. Nothing tested real touch or a real phone.

**Fix first (both in v25.1 too):** 1. Undo at the prize machine after a reload leaves the booth up, so the prize can't be placed and Skip loses it. 2. Place, Pair and Replace float over Your rack, Menu and New run and still work.

**Minor:** 3. films.js failing around the god fight stops the game on a dead lane (new in v26). 4. The lane is frozen while films.js downloads (new in v26). 5. Leaving twice just after the league win loses it. 6. Prizes in the old pin art after a reload. 7. Pair's touch area is 172x64 on a 152x40 button and covers the pins beside it. 8. The buttons don't follow a window resize.

**Sound:** the machine's painting against a forced redraw (0 pixels different in every state); reloads while a prize falls, shakes, is grabbed or lands; Skip; 24 Undo cases at the machine; every Undo in the shop; a run moved v25.1 to v26 and back at seven points; the god fight with films loading normally.

**Not checked:** real touch, iOS, moving a pin by drag then Undo, a whole run by hand.

All eight were fixed the same evening.
