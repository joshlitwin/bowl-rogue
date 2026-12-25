#!/usr/bin/env python3
"""Two warm pictures of the mechanic made from her own drawings (Josh, 25 December: "make sure she's a positive presence").
pose-16: pencil up (00) with the open eyes of 10 and the smile of 04. pose-17: notebook (10) with the grin of 12. The heads line up exactly."""
import os
from PIL import Image
D=os.path.dirname(os.path.abspath(__file__))+'/../poses/reduced/pose-%s.png';o=lambda k:Image.open(D%k).convert('RGBA')
for out,body,mouth in(('16','00','04'),('17','10','12')):
    m=o(body);m.paste(o(mouth).crop((24,23,44,39)),(24,23));m.paste(o('10').crop((24,23,44,31)),(24,23));m.save(D%out)
