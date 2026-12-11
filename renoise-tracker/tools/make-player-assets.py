#!/usr/bin/env python3
"""Generate Trackist Player og image + home-screen icons.

Distinct from editor identity so the two home-screen icons read
differently (oz, Dec 11 2026): player = waveform + channel
meters + play triangle on black with halftone dots; editor keeps
its existing og-image.png / icons. No external fonts: DejaVu
system font at generation time only, output is plain PNG.
Outputs: assets/og-image-player.png (1200x630),
assets/apple-touch-icon-player.png (180),
assets/icon-player-192.png, assets/icon-player-512.png.
"""
import math, os, random
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.join(os.path.dirname(__file__), '..')
ASSETS = os.path.join(ROOT, 'assets')
FONT = '/usr/share/fonts/truetype/dejavu/DejaVuSansMono-Bold.ttf'
GREEN, PINK, CYAN, AMBER, BG = (57,255,140),(255,45,149),(0,229,255),(255,176,0),(8,10,12)

def halftone(d, w, h, step=26):
    for y in range(step//2, h, step):
        for x in range(step//2, w, step):
            r = 1.5 + 2.5 * (x / w) * (1 - y / h)
            d.ellipse([x-r, y-r, x+r, y+r], fill=(28, 44, 40))

def waveform(d, x0, y0, w, h, color=GREEN, seed=7):
    rnd = random.Random(seed)
    mid = y0 + h/2
    pts = []
    for i in range(161):
        x = x0 + w * i / 160
        v = (math.sin(i/9.0)*0.55 + math.sin(i/3.7)*0.3 + rnd.uniform(-0.25,0.25))
        pts.append((x, mid - v*h/2))
    d.line([(x0,mid),(x0+w,mid)], fill=(60,70,66), width=2)
    d.line(pts, fill=color, width=5, joint='curve')

def meters(d, x0, y0, w, h, n=12, seed=3):
    rnd = random.Random(seed)
    bw = w / n
    cols = [CYAN, GREEN, AMBER, PINK]
    for i in range(n):
        level = 0.25 + 0.7*abs(math.sin(i*1.7)) * rnd.uniform(0.6,1.0)
        bh = h*level
        d.rectangle([x0+i*bw+3, y0+h-bh, x0+(i+1)*bw-3, y0+h], fill=cols[i%4])

def og():
    W,H = 1200,630
    img = Image.new('RGB',(W,H),BG); d = ImageDraw.Draw(img)
    halftone(d,W,H)
    d.rectangle([36,36,W-36,H-36], outline=PINK, width=4)
    d.rectangle([48,48,W-48,H-48], outline=(40,60,56), width=2)
    big = ImageFont.truetype(FONT, 92)
    small = ImageFont.truetype(FONT, 34)
    d.polygon([(92,96),(92,196),(178,146)], fill=AMBER)
    d.text((208,92), 'TRACKIST', font=big, fill=(240,248,244))
    d.text((212,192), 'PLAYER', font=big, fill=GREEN)
    d.text((96,300), 'module music, multitrack exposed', font=small, fill=CYAN)
    waveform(d, 96, 356, 1008, 120)
    meters(d, 96, 496, 1008, 72)
    img.save(os.path.join(ASSETS,'og-image-player.png'))

def icon(size, name):
    img = Image.new('RGB',(size,size),BG); d = ImageDraw.Draw(img)
    halftone(d,size,size,step=max(14,size//16))
    d.rectangle([size*0.05,size*0.05,size*0.95,size*0.95], outline=PINK, width=max(3,size//64))
    # play triangle
    d.polygon([(size*0.30,size*0.22),(size*0.30,size*0.58),(size*0.62,size*0.40)], fill=AMBER)
    waveform(d, size*0.16, size*0.60, size*0.68, size*0.16)
    meters(d, size*0.16, size*0.80, size*0.68, size*0.12, n=8)
    img.save(os.path.join(ASSETS,name))

if __name__ == '__main__':
    og(); icon(180,'apple-touch-icon-player.png')
    icon(192,'icon-player-192.png'); icon(512,'icon-player-512.png')
    print('player assets written')
