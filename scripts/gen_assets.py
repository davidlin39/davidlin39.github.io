"""Generate placeholder artwork for the portfolio (run from repo root).

Covers use the site palette: #F0EEE7 ground, #181818 line art, #B31B1B accent.
Replace the generated files in public/images/ with real photos/screenshots.
"""
import os

INK = "#181818"
BG = "#F0EEE7"
ACCENT = "#B31B1B"
MUTED = "#8A8578"
W, H = 1200, 900

def svg(body, w=W, h=H, bg=BG):
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" '
        f'font-family="ui-monospace, Menlo, monospace">'
        f'<rect width="{w}" height="{h}" fill="{bg}"/>{body}</svg>'
    )

def label(num, name, w=W):
    return (
        f'<text x="64" y="110" font-size="30" letter-spacing="6" fill="{MUTED}">{num}</text>'
        f'<text x="64" y="{H-64}" font-size="30" letter-spacing="6" fill="{INK}">{name}</text>'
        f'<circle cx="{w-80}" cy="95" r="9" fill="{ACCENT}"/>'
    )

def frame(w=W, h=H):
    return f'<rect x="40" y="40" width="{w-80}" height="{h-80}" fill="none" stroke="{INK}" stroke-opacity="0.25" stroke-width="2"/>'

def fridge():
    # phone outline + grocery list rows + check
    b = frame() + label("01", "FRIDGE CHECK")
    b += (f'<rect x="470" y="220" width="260" height="480" rx="28" fill="none" stroke="{INK}" stroke-width="4"/>'
          f'<rect x="510" y="280" width="180" height="14" fill="{INK}" opacity="0.8"/>')
    for i, w_ in enumerate((150, 120, 170, 100)):
        y = 340 + i * 70
        b += (f'<rect x="510" y="{y}" width="22" height="22" fill="none" stroke="{INK}" stroke-width="3"/>'
              f'<rect x="548" y="{y+4}" width="{w_}" height="12" fill="{INK}" opacity="0.35"/>')
    b += (f'<circle cx="600" cy="620" r="34" fill="{ACCENT}"/>'
          f'<path d="M585 620 l12 12 l22 -24" stroke="{BG}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')
    return svg(b)

def vla():
    # NPU tile array + dataflow arrows
    b = frame() + label("02", "VLA → NPU")
    x0, y0, s, g = 400, 240, 90, 26
    for r in range(3):
        for c in range(4):
            fill = ACCENT if (r, c) in ((0, 3), (1, 1)) else "none"
            b += f'<rect x="{x0+c*(s+g)}" y="{y0+r*(s+g)}" width="{s}" height="{s}" fill="{fill}" stroke="{INK}" stroke-width="3"/>'
            if c < 3:
                y = y0 + r*(s+g) + s/2
                b += f'<line x1="{x0+c*(s+g)+s}" y1="{y}" x2="{x0+(c+1)*(s+g)}" y2="{y}" stroke="{INK}" stroke-width="2.5" opacity="0.6"/>'
    for y, w_ in ((600, 400), (660, 300), (720, 350)):
        b += f'<line x1="400" y1="{y}" x2="{400+w_}" y2="{y}" stroke="{INK}" stroke-width="3" opacity="0.35"/>'
    return svg(b)

def pico():
    # slingshot + trajectory + blocks
    b = frame() + label("03", "PICO ANGRY BIRDS")
    b += (f'<path d="M300 700 L300 520 M300 520 Q280 460 240 430 M300 520 Q320 460 360 430" '
          f'stroke="{INK}" stroke-width="10" fill="none" stroke-linecap="round"/>'
          f'<line x1="240" y1="430" x2="330" y2="480" stroke="{ACCENT}" stroke-width="6"/>'
          f'<line x1="360" y1="430" x2="330" y2="480" stroke="{ACCENT}" stroke-width="6"/>'
          f'<circle cx="330" cy="480" r="26" fill="{ACCENT}"/>'
          f'<path d="M356 470 Q600 240 830 560" stroke="{INK}" stroke-width="4" fill="none" stroke-dasharray="4 14" stroke-linecap="round"/>')
    for i, hgt in enumerate((140, 200, 120)):
        x = 800 + i * 80
        b += f'<rect x="{x}" y="{700-hgt}" width="60" height="{hgt}" fill="none" stroke="{INK}" stroke-width="4"/>'
    b += f'<circle cx="1010" cy="560" r="30" fill="none" stroke="{INK}" stroke-width="4"/>'
    return svg(b)

def riscv_mc():
    # 4 cores + interconnect
    b = frame() + label("04", "RISC-V MULTICORE")
    for r in range(2):
        for c in range(2):
            x, y = 420 + c * 240, 270 + r * 200
            b += (f'<rect x="{x}" y="{y}" width="160" height="130" fill="none" stroke="{INK}" stroke-width="4"/>'
                  f'<text x="{x+80}" y="{y+78}" font-size="30" text-anchor="middle" letter-spacing="4" fill="{INK}">CORE {r*2+c}</text>')
    b += (f'<line x1="500" y1="400" x2="500" y2="470" stroke="{ACCENT}" stroke-width="4"/>'
          f'<line x1="740" y1="400" x2="740" y2="470" stroke="{ACCENT}" stroke-width="4"/>'
          f'<line x1="500" y1="335" x2="740" y2="335" stroke="{INK}" stroke-width="3" opacity="0.6"/>'
          f'<line x1="500" y1="535" x2="740" y2="535" stroke="{INK}" stroke-width="3" opacity="0.6"/>'
          f'<rect x="430" y="470" width="380" height="64" fill="none" stroke="{ACCENT}" stroke-width="4"/>'
          f'<text x="620" y="512" font-size="24" text-anchor="middle" letter-spacing="4" fill="{ACCENT}">SHARED MEMORY</text>')
    return svg(b)

def cmos():
    # differential pair abstraction + output waveform
    import math
    b = frame() + label("05", "CLASS AB DRIVER")
    b += (f'<line x1="420" y1="420" x2="560" y2="420" stroke="{INK}" stroke-width="4"/>'
          f'<line x1="560" y1="350" x2="560" y2="490" stroke="{INK}" stroke-width="4"/>'
          f'<line x1="560" y1="380" x2="640" y2="340" stroke="{INK}" stroke-width="4"/>'
          f'<line x1="560" y1="460" x2="640" y2="500" stroke="{INK}" stroke-width="4"/>'
          f'<path d="M660 330 l24 20 l-24 20 z" fill="{ACCENT}"/>'
          f'<circle cx="740" cy="420" r="70" fill="none" stroke="{INK}" stroke-width="4"/>'
          f'<text x="740" y="432" font-size="34" text-anchor="middle" fill="{INK}">AB</text>')
    pts = " ".join(f"{330+i*9},{640-60*math.sin(i/14)}" for i in range(90))
    b += f'<polyline points="{pts}" fill="none" stroke="{ACCENT}" stroke-width="4"/>'
    b += f'<line x1="330" y1="640" x2="1140" y2="640" stroke="{INK}" stroke-width="2.5" opacity="0.4"/>'
    return svg(b)

def bench():
    # parallel thread lanes with staggered work segments
    b = frame() + label("06", "MT BENCHMARKS")
    for r in range(4):
        y = 300 + r * 90
        b += f'<line x1="200" y1="{y}" x2="1000" y2="{y}" stroke="{INK}" stroke-width="2.5" opacity="0.3"/>'
        x = 200 + (r % 3) * 60
        while x < 980:
            seg = 90 + ((r * 37 + x) % 80)
            seg = min(seg, 1000 - x)
            col = ACCENT if (r + x // 100) % 4 == 0 else INK
            b += f'<rect x="{x}" y="{y-16}" width="{seg}" height="32" fill="{col}" opacity="{0.9 if col==ACCENT else 0.75}"/>'
            x += seg + 46
    b += (f'<line x1="200" y1="250" x2="200" y2="680" stroke="{INK}" stroke-width="3"/>'
          f'<line x1="1000" y1="250" x2="1000" y2="680" stroke="{INK}" stroke-width="3"/>')
    return svg(b)

def heli():
    # pivot arm + rotor + step-response curve
    import math
    b = frame() + label("07", "PID HELICOPTER")
    b += (f'<line x1="350" y1="700" x2="350" y2="400" stroke="{INK}" stroke-width="6"/>'
          f'<circle cx="350" cy="400" r="14" fill="{INK}"/>'
          f'<line x1="350" y1="400" x2="880" y2="330" stroke="{INK}" stroke-width="8"/>'
          f'<ellipse cx="880" cy="316" rx="120" ry="16" fill="none" stroke="{ACCENT}" stroke-width="5"/>'
          f'<path d="M350 700 L950 700" stroke="{INK}" stroke-width="4"/>'
          f'<path d="M350 700 L300 760 M350 700 L400 760" stroke="{INK}" stroke-width="4"/>')
    pts = " ".join(f"{520+i*7},{700-140*(1-math.exp(-i/16)*math.cos(i/9))}" for i in range(60))
    b += f'<polyline points="{pts}" fill="none" stroke="{ACCENT}" stroke-width="4" opacity="0.85"/>'
    return svg(b)

def portrait():
    w, h = 800, 1000
    b = (f'<rect x="24" y="24" width="{w-48}" height="{h-48}" fill="none" stroke="{INK}" stroke-width="3"/>'
         f'<rect x="44" y="44" width="{w-88}" height="{h-88}" fill="none" stroke="{INK}" stroke-opacity="0.3" stroke-width="2"/>'
         f'<circle cx="400" cy="400" r="190" fill="{ACCENT}" opacity="0.08"/>'
         f'<text x="400" y="480" font-family="Georgia, serif" font-size="280" text-anchor="middle" fill="{INK}">DL</text>'
         f'<circle cx="560" cy="520" r="14" fill="{ACCENT}"/>'
         f'<text x="400" y="800" font-size="26" letter-spacing="8" text-anchor="middle" fill="{MUTED}">PORTRAIT</text>')
    return svg(b, w, h)

def favicon():
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">'
        f'<rect width="64" height="64" rx="10" fill="{INK}"/>'
        f'<text x="30" y="47" font-family="Georgia, serif" font-size="44" text-anchor="middle" fill="{BG}">D</text>'
        f'<circle cx="47" cy="44" r="5" fill="{ACCENT}"/>'
        '</svg>'
    )

out = "public/images"
os.makedirs(f"{out}/projects", exist_ok=True)
files = {
    f"{out}/portrait.svg": portrait(),
    "public/favicon.svg": favicon(),
    f"{out}/projects/fridge-check.svg": fridge(),
    f"{out}/projects/vla-to-npu.svg": vla(),
    f"{out}/projects/pico-angry-birds.svg": pico(),
    f"{out}/projects/riscv-multicore.svg": riscv_mc(),
    f"{out}/projects/cmos-audio-driver.svg": cmos(),
    f"{out}/projects/riscv-benchmarks.svg": bench(),
    f"{out}/projects/pid-helicopter.svg": heli(),
}
for path, content in files.items():
    with open(path, "w") as f:
        f.write(content)
    print("wrote", path)
