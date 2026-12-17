"""Generate placeholder artwork for the portfolio (run from repo root).

Software projects get screenshot-style mockups (app UI, terminal).
Hardware projects get engineering-sheet art (schematics, die layouts,
scope waveforms) with drawing title blocks.
Replace files in public/images/ with real photos/screenshots.
"""
import math, os

INK = "#181818"
BG = "#F0EEE7"
ACCENT = "#B31B1B"
MUTED = "#8A8578"
GREEN = "#185C45"
GREEN_LT = "#DDF2E3"
APP_BG = "#F8FAF7"
W, H = 1200, 900

def svg(body, w=W, h=H, bg=BG):
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" '
        f'font-family="ui-monospace, Menlo, monospace">'
        f'<rect width="{w}" height="{h}" fill="{bg}"/>{body}</svg>'
    )

def frame(w=W, h=H):
    return f'<rect x="40" y="40" width="{w-80}" height="{h-80}" fill="none" stroke="{INK}" stroke-opacity="0.22" stroke-width="2"/>'

def label(num, name, w=W):
    return (
        f'<text x="64" y="104" font-size="28" letter-spacing="6" fill="{MUTED}">{num}</text>'
        f'<text x="64" y="{H-62}" font-size="28" letter-spacing="6" fill="{INK}">{name}</text>'
        f'<circle cx="{w-80}" cy="92" r="9" fill="{ACCENT}"/>'
    )

def titleblock(dwg, name):
    """Schematic title block, bottom-right."""
    x, y, w_, h_ = W-40-340, H-40-96, 340, 96
    return (
        f'<rect x="{x}" y="{y}" width="{w_}" height="{h_}" fill="none" stroke="{INK}" stroke-width="2"/>'
        f'<line x1="{x}" y1="{y+32}" x2="{x+w_}" y2="{y+32}" stroke="{INK}" stroke-width="1.5"/>'
        f'<line x1="{x}" y1="{y+64}" x2="{x+w_}" y2="{y+64}" stroke="{INK}" stroke-width="1.5"/>'
        f'<line x1="{x+96}" y1="{y}" x2="{x+96}" y2="{y+h_}" stroke="{INK}" stroke-width="1.5"/>'
        f'<text x="{x+12}" y="{y+24}" font-size="17" letter-spacing="2" fill="{MUTED}">DWG</text>'
        f'<text x="{x+108}" y="{y+24}" font-size="17" letter-spacing="2" fill="{INK}">{dwg}</text>'
        f'<text x="{x+12}" y="{y+56}" font-size="17" letter-spacing="2" fill="{MUTED}">TITLE</text>'
        f'<text x="{x+108}" y="{y+56}" font-size="17" letter-spacing="1" fill="{INK}">{name}</text>'
        f'<text x="{x+12}" y="{y+88}" font-size="17" letter-spacing="2" fill="{MUTED}">REV</text>'
        f'<text x="{x+108}" y="{y+88}" font-size="17" letter-spacing="2" fill="{INK}">A · SHEET 1/1</text>'
    )

# ── SOFTWARE: app screenshot mockup ──────────────────────────────────────────
def fridge():
    b = frame()
    # phone body
    px, py, pw, ph = 460, 160, 280, 600
    b += (f'<rect x="{px}" y="{py}" width="{pw}" height="{ph}" rx="34" fill="{APP_BG}" stroke="{INK}" stroke-width="4"/>'
          f'<rect x="{px+90}" y="{py+16}" width="100" height="16" rx="8" fill="{INK}" opacity="0.85"/>')
    # status bar
    b += (f'<text x="{px+28}" y="{py+58}" font-size="18" fill="{INK}">9:41</text>'
          f'<circle cx="{px+206}" cy="{py+53}" r="4" fill="{INK}"/><rect x="{px+216}" y="{py+46}" width="26" height="13" rx="3" fill="none" stroke="{INK}" stroke-width="2"/><rect x="{px+219}" y="{py+49}" width="14" height="7" fill="{INK}"/>')
    # app header (green)
    b += (f'<rect x="{px+16}" y="{py+80}" width="{pw-32}" height="72" rx="14" fill="{GREEN}"/>'
          f'<text x="{px+36}" y="{py+124}" font-size="26" font-family="Georgia,serif" fill="#fff">My Fridge</text>')
    # inventory rows
    items = [("EGGS","×12","26"),("MILK","×1","2D"),("TOFU","×2","5D"),("KALE","×1","")]
    for i,(nm,qty,days) in enumerate(items):
        y = py+176+i*76
        b += (f'<rect x="{px+16}" y="{y}" width="{pw-32}" height="62" rx="12" fill="#fff" stroke="{INK}" stroke-opacity="0.15" stroke-width="1.5"/>'
              f'<rect x="{px+30}" y="{y+13}" width="36" height="36" rx="9" fill="{GREEN_LT}"/>'
              f'<text x="{px+80}" y="{y+38}" font-size="19" letter-spacing="1" fill="{INK}">{nm}</text>'
              f'<text x="{px+pw-52}" y="{y+38}" font-size="18" text-anchor="end" fill="{MUTED}">{qty}</text>')
        if days:
            w_ = 18+len(days)*11
            b += (f'<rect x="{px+80}" y="{y+42}" width="{w_}" height="18" rx="9" fill="{ACCENT}" opacity="0.12"/>'
                  f'<text x="{px+80+w_/2}" y="{y+56}" font-size="12" text-anchor="middle" fill="{ACCENT}">{days} LEFT</text>')
    # tab bar w/ raised scan button
    ty = py+ph-92
    b += f'<rect x="{px+16}" y="{ty}" width="{pw-32}" height="64" rx="18" fill="#fff" stroke="{INK}" stroke-opacity="0.15" stroke-width="1.5"/>'
    for i in range(5):
        x = px+16+ (i+0.5)*(pw-32)/5
        if i==2:
            b += (f'<circle cx="{x}" cy="{ty+18}" r="26" fill="{GREEN}"/>'
                  f'<rect x="{x-9}" y="{ty+13}" width="18" height="10" rx="2" fill="none" stroke="#fff" stroke-width="2.5"/>'
                  f'<circle cx="{x}" cy="{ty+18}" r="3.5" fill="#fff"/>')
        else:
            b += f'<circle cx="{x}" cy="{ty+32}" r="6" fill="{INK}" opacity="0.3"/>'
    return svg(b)

# ── SOFTWARE: terminal screenshot mockup ─────────────────────────────────────
def bench():
    b = frame()
    wx, wy, ww, wh = 250, 230, 700, 470
    b += (f'<rect x="{wx}" y="{wy}" width="{ww}" height="{wh}" rx="12" fill="#1B1A17"/>'
          f'<rect x="{wx}" y="{wy}" width="{ww}" height="44" rx="12" fill="#2A2823"/>'
          f'<rect x="{wx}" y="{wy+32}" width="{ww}" height="12" fill="#2A2823"/>')
    for i,c in enumerate(("#B31B1B","#8A8578","#5f5b53")):
        b += f'<circle cx="{wx+30+i*28}" cy="{wy+22}" r="7" fill="{c}"/>'
    b += f'<text x="{wx+ww/2}" y="{wy+28}" font-size="17" text-anchor="middle" fill="{MUTED}" letter-spacing="3">riscv-bench — 80×24</text>'
    lines = [
        ("$ ./run_benchmarks --cores 4", "#F0EEE7"),
        ("", None),
        ("KERNEL        THR   CYCLES      SPEEDUP", "#8A8578"),
        ("matmul         1   19,204,088   1.00x", "#F0EEE7"),
        ("matmul         4    5,311,742   3.62x", "#F0EEE7"),
        ("strstr         1    8,116,540   1.00x", "#F0EEE7"),
        ("strstr         4    2,402,118   3.38x", "#F0EEE7"),
        ("rsort          1   14,900,221   1.00x", "#F0EEE7"),
        ("rsort          4    4,774,309   3.12x", "#F0EEE7"),
        ("", None),
        ("$ ", "#F0EEE7"),
    ]
    for i,(t,col) in enumerate(lines):
        y = wy+92+i*36
        if t:
            b += f'<text x="{wx+34}" y="{y}" font-size="19" fill="{col}" letter-spacing="1">{t}</text>'
        if t.startswith("matmul         4"):
            b += f'<rect x="{wx+470}" y="{y-16}" width="150" height="16" fill="{ACCENT}" opacity="0.85"/>'
        elif t.startswith("strstr         4"):
            b += f'<rect x="{wx+470}" y="{y-16}" width="126" height="16" fill="{ACCENT}" opacity="0.65"/>'
        elif t.startswith("rsort          4"):
            b += f'<rect x="{wx+470}" y="{y-16}" width="112" height="16" fill="{ACCENT}" opacity="0.5"/>'
    b += f'<rect x="{wx+34}" y="{wy+92+10*36-16}" width="12" height="20" fill="{ACCENT}"/>'
    b += label("", "MT BENCHMARKS")
    return svg(b)

# ── HARDWARE: die/floorplan ──────────────────────────────────────────────────
def vla():
    b = frame()
    x0, y0, s, g = 330, 200, 120, 30
    names = [["SHIM","AIE","AIE","SHIM"],["AIE","MEM","AIE","AIE"],["AIE","AIE","MEM","AIE"]]
    for r in range(3):
        for c in range(4):
            x,y = x0+c*(s+g), y0+r*(s+g)
            hot = names[r][c] in ("MEM","SHIM")
            b += (f'<rect x="{x}" y="{y}" width="{s}" height="{s}" fill="{ACCENT if names[r][c]=="SHIM" else "none"}" fill-opacity="{0.85 if names[r][c]=="SHIM" else 0}" stroke="{INK}" stroke-width="3"/>'
                  f'<text x="{x+s/2}" y="{y+s/2+8}" font-size="22" text-anchor="middle" letter-spacing="3" fill="{"#F0EEE7" if names[r][c]=="SHIM" else INK}">{names[r][c]}</text>')
            if c < 3:
                yy = y+s/2
                b += f'<line x1="{x+s}" y1="{yy}" x2="{x+s+g}" y2="{yy}" stroke="{INK}" stroke-width="2.5" opacity="0.55"/><circle cx="{x+s+g/2}" cy="{yy}" r="4" fill="{INK}" opacity="0.55"/>'
    # pin stubs
    for i in range(8):
        x = x0+20+i*62
        b += f'<line x1="{x}" y1="{y0-34}" x2="{x}" y2="{y0}" stroke="{INK}" stroke-width="3" opacity="0.5"/>'
    b += f'<text x="{x0}" y="{y0+3*(s+g)+54}" font-size="20" letter-spacing="5" fill="{MUTED}">PHOENIX AIE ARRAY · BF16 KERNELS</text>'
    b += titleblock("DL-02","VLA-NPU")
    return svg(b)

# ── HARDWARE: SoC block diagram ──────────────────────────────────────────────
def riscv_mc():
    b = frame()
    y0 = 250
    for i in range(4):
        x = 260 + i*180
        b += (f'<rect x="{x}" y="{y0}" width="130" height="80" fill="none" stroke="{INK}" stroke-width="3.5"/>'
              f'<text x="{x+65}" y="{y0+50}" font-size="21" text-anchor="middle" letter-spacing="3" fill="{INK}">CORE {i}</text>'
              f'<rect x="{x}" y="{y0+118}" width="130" height="52" fill="none" stroke="{INK}" stroke-width="2.5" opacity="0.75"/>'
              f'<text x="{x+65}" y="{y0+152}" font-size="17" text-anchor="middle" letter-spacing="2" fill="{MUTED}">I$ / D$</text>'
              f'<line x1="{x+65}" y1="{y0+170}" x2="{x+65}" y2="{y0+230}" stroke="{INK}" stroke-width="2.5" opacity="0.6"/>'
              f'<circle cx="{x+65}" cy="{y0+230}" r="5" fill="{INK}"/>')
    b += (f'<rect x="240" y="{y0+230}" width="770" height="54" fill="none" stroke="{ACCENT}" stroke-width="4"/>'
          f'<text x="625" y="{y0+266}" font-size="20" text-anchor="middle" letter-spacing="5" fill="{ACCENT}">INTERCONNECT</text>'
          f'<line x1="625" y1="{y0+284}" x2="625" y2="{y0+344}" stroke="{INK}" stroke-width="2.5" opacity="0.6"/>'
          f'<rect x="475" y="{y0+344}" width="300" height="70" fill="none" stroke="{INK}" stroke-width="3.5"/>'
          f'<text x="625" y="{y0+388}" font-size="21" text-anchor="middle" letter-spacing="4" fill="{INK}">MEM</text>')
    b += titleblock("DL-04","RV32 MULTICORE")
    return svg(b)

# ── HARDWARE: schematic sheet ────────────────────────────────────────────────
def cmos():
    b = frame()
    def mosfet(x, y, kind):
        # simplified MOS symbol: gate line | channel | leads
        g = (f'<line x1="{x-40}" y1="{y}" x2="{x-10}" y2="{y}" stroke="{INK}" stroke-width="3"/>'
             f'<line x1="{x-10}" y1="{y-26}" x2="{x-10}" y2="{y+26}" stroke="{INK}" stroke-width="3"/>'
             f'<line x1="{x}" y1="{y-30}" x2="{x}" y2="{y-10}" stroke="{INK}" stroke-width="3.5"/>'
             f'<line x1="{x}" y1="{y-10}" x2="{x}" y2="{y+10}" stroke="{INK}" stroke-width="3.5" stroke-dasharray="0"/>'
             f'<line x1="{x}" y1="{y+10}" x2="{x}" y2="{y+30}" stroke="{INK}" stroke-width="3.5"/>'
             f'<line x1="{x}" y1="{y-30}" x2="{x+36}" y2="{y-30}" stroke="{INK}" stroke-width="3"/>'
             f'<line x1="{x}" y1="{y+30}" x2="{x+36}" y2="{y+30}" stroke="{INK}" stroke-width="3"/>'
             f'<line x1="{x+36}" y1="{y-30}" x2="{x+36}" y2="{y-56}" stroke="{INK}" stroke-width="3"/>'
             f'<line x1="{x+36}" y1="{y+30}" x2="{x+36}" y2="{y+56}" stroke="{INK}" stroke-width="3"/>')
        if kind == "n":
            g += f'<path d="M{x+6} {y-7} L{x+6} {y+7} L{x-2} {y} Z" fill="{INK}"/>'
        else:
            g += f'<circle cx="{x+4}" cy="{y}" r="4" fill="none" stroke="{INK}" stroke-width="2.5"/>'
        return g
    def gnd(x,y):
        return (f'<line x1="{x}" y1="{y}" x2="{x}" y2="{y+12}" stroke="{INK}" stroke-width="3"/>'
                f'<line x1="{x-16}" y1="{y+12}" x2="{x+16}" y2="{y+12}" stroke="{INK}" stroke-width="3"/>'
                f'<line x1="{x-10}" y1="{y+19}" x2="{x+10}" y2="{y+19}" stroke="{INK}" stroke-width="3"/>'
                f'<line x1="{x-4}" y1="{y+26}" x2="{x+4}" y2="{y+26}" stroke="{INK}" stroke-width="3"/>')
    cx = 560
    # VDD rail
    b += (f'<line x1="300" y1="170" x2="820" y2="170" stroke="{INK}" stroke-width="3"/>'
          f'<text x="300" y="156" font-size="19" letter-spacing="3" fill="{MUTED}">VDD</text>')
    # PMOS top, NMOS bottom stacked → class AB output
    b += mosfet(cx, 320, "p") + mosfet(cx, 470, "n")
    b += (f'<line x1="{cx+36}" y1="264" x2="{cx+36}" y2="170" stroke="{INK}" stroke-width="3"/>'
          f'<circle cx="{cx+36}" cy="170" r="5" fill="{INK}"/>'
          f'<line x1="{cx+36}" y1="350" x2="{cx+36}" y2="414" stroke="{INK}" stroke-width="3"/>'
          f'<line x1="{cx+36}" y1="500" x2="{cx+36}" y2="590" stroke="{INK}" stroke-width="3"/>')
    b += gnd(cx+36, 590)
    # output node
    b += (f'<circle cx="{cx+36}" cy="414" r="5" fill="{ACCENT}"/>'
          f'<line x1="{cx+36}" y1="414" x2="700" y2="414" stroke="{INK}" stroke-width="3"/>'
          f'<path d="M700 414 l-16 -8 v16 Z" fill="{INK}"/>'
          f'<text x="712" y="408" font-size="20" letter-spacing="3" fill="{ACCENT}">VOUT</text>')
    # bias diodes between gates
    b += (f'<line x1="{cx-80}" y1="320" x2="{cx-80}" y2="470" stroke="{INK}" stroke-width="2.5" opacity="0.7"/>'
          f'<path d="M{cx-88} 362 h16 l-8 18 Z" fill="none" stroke="{INK}" stroke-width="2.5"/>'
          f'<line x1="{cx-88}" y1="380" x2="{cx-72}" y2="380" stroke="{INK}" stroke-width="2.5"/>'
          f'<path d="M{cx-88} 420 h16 l-8 18 Z" fill="none" stroke="{INK}" stroke-width="2.5"/>'
          f'<line x1="{cx-88}" y1="438" x2="{cx-72}" y2="438" stroke="{INK}" stroke-width="2.5"/>'
          f'<text x="{cx-160}" y="400" font-size="18" letter-spacing="2" fill="{MUTED}">BIAS</text>')
    # input
    b += (f'<line x1="330" y1="395" x2="{cx-80}" y2="395" stroke="{INK}" stroke-width="3"/>'
          f'<circle cx="330" cy="395" r="5" fill="{INK}"/>'
          f'<text x="300" y="382" font-size="19" letter-spacing="3" fill="{MUTED}">IN</text>')
    # speaker load
    b += (f'<rect x="740" y="392" width="14" height="44" fill="none" stroke="{INK}" stroke-width="2.5"/>'
          f'<path d="M754 392 L800 372 L800 456 L754 436 Z" fill="none" stroke="{INK}" stroke-width="2.5"/>'
          f'<path d="M806 396 q14 18 0 36" stroke="{ACCENT}" stroke-width="3" fill="none"/>'
          f'<path d="M816 386 q22 28 0 56" stroke="{ACCENT}" stroke-width="3" fill="none" opacity="0.5"/>'
          f'<line x1="730" y1="414" x2="740" y2="414" stroke="{INK}" stroke-width="3"/>')
    b += titleblock("DL-05","CLASS AB OUT")
    return svg(b)

# ── HARDWARE: oscilloscope waveform ──────────────────────────────────────────
def heli():
    b = frame()
    sx, sy, sw, sh = 220, 200, 760, 470
    b += f'<rect x="{sx}" y="{sy}" width="{sw}" height="{sh}" fill="#1B1A17" rx="10"/>'
    for i in range(1,10):
        x = sx+i*sw/10
        w_ = 2 if i==5 else 1
        b += f'<line x1="{x}" y1="{sy}" x2="{x}" y2="{sy+sh}" stroke="#3A382F" stroke-width="{w_}"/>'
    for i in range(1,6):
        y = sy+i*sh/6
        w_ = 2 if i==3 else 1
        b += f'<line x1="{sx}" y1="{y}" x2="{sx+sw}" y2="{y}" stroke="#3A382F" stroke-width="{w_}"/>'
    # setpoint step
    sp = sy+sh*0.28
    b += (f'<polyline points="{sx+60},{sy+sh*0.75} {sx+220},{sy+sh*0.75} {sx+220},{sp} {sx+sw-40},{sp}" '
          f'fill="none" stroke="#8A8578" stroke-width="3" stroke-dasharray="10 8"/>')
    # PID response: underdamped rise w/ overshoot → settle
    pts=[]
    for i in range(430):
        t=i/430
        v = 0.75 - 0.47*(1-math.exp(-t*7)*math.cos(t*22))
        pts.append(f"{sx+60+t*(sw-100)},{sy+sh*v}")
    b += f'<polyline points="{" ".join(pts)}" fill="none" stroke="{ACCENT}" stroke-width="3.5"/>'
    b += (f'<text x="{sx+24}" y="{sy+sh*0.75+22}" font-size="17" letter-spacing="2" fill="#8A8578">PV</text>'
          f'<text x="{sx+24}" y="{sp+22}" font-size="17" letter-spacing="2" fill="#8A8578">SP</text>'
          f'<text x="{sx+24}" y="{sy+sh+40}" font-size="16" letter-spacing="2" fill="{MUTED}">CH1 · STEP RESPONSE · θ(t)</text>')
    b += titleblock("DL-07","PID HELI")
    return svg(b)

files = {
    f"public/images/projects/fridge-check.svg": fridge(),
    f"public/images/projects/vla-to-npu.svg": vla(),
    f"public/images/projects/riscv-multicore.svg": riscv_mc(),
    f"public/images/projects/cmos-audio-driver.svg": cmos(),
    f"public/images/projects/riscv-benchmarks.svg": bench(),
    f"public/images/projects/pid-helicopter.svg": heli(),
}
for path, content in files.items():
    open(path,"w").write(content)
    print("wrote", path)
