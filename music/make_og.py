#!/usr/bin/env python3
"""Generate assets/og-image.png — 1200x630, direction 04: black + neon trio + ASCII."""
from PIL import Image, ImageDraw, ImageFont
import os

OUT = os.path.expanduser("~/workspace/vercel-apps/music/assets/og-image.png")
W, H = 1200, 630
BG = (5, 5, 5)
GREEN = (0, 255, 102)
PINK = (255, 0, 200)
CYAN = (0, 229, 208)
DIM = (90, 110, 100)
FAINT = (40, 48, 44)

img = Image.new("RGB", (W, H), BG)
d = ImageDraw.Draw(img)

mono_b = "/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf"
mono = "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf"

def font(path, size):
    return ImageFont.truetype(path, size)

# halftone dot grid, top-left corner
for y in range(30, 190, 22):
    for x in range(30, 260, 22):
        r = 3 if (x + y) % 44 == 0 else 2
        d.ellipse([x - r, y - r, x + r, y + r], fill=FAINT)

# scanlines
for y in range(0, H, 6):
    d.line([(0, y), (W, y)], fill=(8, 8, 8))

# ascii glyph scatter, right edge
glyphs = ["#", "%", "@", "*", "+", "=", "~", ":", ".", "/", "\\", "|"]
import random
random.seed(343)
gf = font(mono, 26)
for _ in range(90):
    x = random.randint(1020, 1160)
    y = random.randint(20, 600)
    c = random.choice([GREEN, PINK, CYAN, DIM])
    d.text((x, y), random.choice(glyphs), font=gf, fill=c)

# pink frame accents
d.rectangle([24, 24, W - 24, H - 24], outline=PINK, width=3)
d.rectangle([36, 36, W - 36, H - 36], outline=(30, 30, 30), width=1)

# main word
d.text((80, 150), "MUSIC", font=font(mono_b, 190), fill=GREEN)
# glitch offset echo
d.text((84, 154), "MUSIC", font=font(mono_b, 190), fill=(0, 60, 25))
d.text((80, 150), "MUSIC", font=font(mono_b, 190), fill=GREEN)

d.text((84, 370), "every track oz actually made,", font=font(mono, 44), fill=CYAN)
d.text((84, 425), "one at a time.", font=font(mono, 44), fill=CYAN)
d.text((84, 510), "626 tracks // 28 accounts", font=font(mono_b, 36), fill=PINK)
d.text((84, 560), "music.casuconsulto.click", font=font(mono, 30), fill=DIM)

img.save(OUT)
print("saved", OUT, img.size)
