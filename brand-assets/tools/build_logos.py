"""Builds the NeuraUX logo SVGs with text converted to outlines.

Satoshi (display) comes from Fontshare and Inter from the system/Google Fonts.
Font files are cached outside the repo (see FONT_DIR); they are not committed.
Run:  python3 brand-assets/tools/build_logos.py
"""
import math, os, re, urllib.request
import uharfbuzz as hb
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, 'logo')
FONT_DIR = os.environ.get('NX_FONT_DIR', os.path.expanduser('~/.cache/neuraux-fonts'))
INK, WHITE, MUTED_D, MUTED_L = '#0A0A0A', '#FFFFFF', '#999999', '#5C5C5C'


def satoshi(weight):
    os.makedirs(FONT_DIR, exist_ok=True)
    path = os.path.join(FONT_DIR, f'satoshi-{weight}.woff2')
    if not os.path.exists(path):
        css = urllib.request.urlopen(f'https://api.fontshare.com/v2/css?f[]=satoshi@{weight}&display=swap').read().decode()
        url = 'https:' + re.search(r"url\('([^']+\.woff2)'\)", css).group(1)
        open(path, 'wb').write(urllib.request.urlopen(url).read())
    return path


INTER = '/usr/share/fonts/opentype/inter/Inter-Regular.otf'


class Face:
    def __init__(self, path):
        self.tt = TTFont(path)
        data = open(path, 'rb').read() if not path.endswith('woff2') else None
        if data is None:  # harfbuzz needs an sfnt: decompress woff2 once
            import io
            buf = io.BytesIO(); t = TTFont(path); t.flavor = None; t.save(buf); data = buf.getvalue()
        self.hbfont = hb.Font(hb.Face(hb.Blob(data)))
        self.upem = self.tt['head'].unitsPerEm
        self.gs = self.tt.getGlyphSet()
        self.order = self.tt.getGlyphOrder()
        self.cap = self.tt['OS/2'].sCapHeight

    def path(self, text, size, x, baseline, tracking_em=0.0):
        """SVG path data for text at font size `size`, left edge x, baseline y."""
        buf = hb.Buffer(); buf.add_str(text); buf.guess_segment_properties()
        hb.shape(self.hbfont, buf, {'kern': True, 'liga': True})
        s = size / self.upem
        pen = SVGPathPen(self.gs, ntos=lambda v: ('%.2f' % v).rstrip('0').rstrip('.'))
        bpen = BoundsPen(self.gs)
        cx = 0
        for info, pos in zip(buf.glyph_infos, buf.glyph_positions):
            name = self.order[info.codepoint]
            tx = x + (cx + pos.x_offset) * s
            tf = (s, 0, 0, -s, tx, baseline - pos.y_offset * s)
            self.gs[name].draw(TransformPen(pen, tf))
            self.gs[name].draw(TransformPen(bpen, tf))
            cx += pos.x_advance + tracking_em * self.upem
        width = (cx - tracking_em * self.upem) * s
        return pen.getCommands(), width, bpen.bounds


def crescent(cx, cy, size):
    """The eclipse mark: a white disc partly covered by a dark disc, as one path.
    Same geometry as .brand__mark in css/site.css (18px box)."""
    k = size / 18.0
    x1, y1, r1 = cx + (9 - 9) * k, cy, 7.38 * k
    x2, r2 = cx + (11.16 - 9) * k, 7.46 * k
    d = x2 - x1
    a = (d * d + r1 * r1 - r2 * r2) / (2 * d)
    h = math.sqrt(r1 * r1 - a * a)
    px = x1 + a
    f = lambda v: ('%.3f' % v).rstrip('0').rstrip('.')
    return (f'M{f(px)} {f(cy - h)}A{f(r1)} {f(r1)} 0 1 0 {f(px)} {f(cy + h)}'
            f'A{f(r2)} {f(r2)} 0 0 1 {f(px)} {f(cy - h)}Z')


def ring(cx, cy, size, col, opacity=0.4):
    """The faint corona around the disc, as the glow draws it on the site."""
    k = size / 18.0
    return (f'<circle cx="{cx:g}" cy="{cy:g}" r="{7.38 * k:.3f}" fill="none" stroke="{col}" '
            f'stroke-width="{0.7 * k:.3f}" stroke-opacity="{opacity}"/>')


def eclipse(cx, cy, size, col, opacity=0.4):
    return f'<path fill="{col}" d="{crescent(cx, cy, size)}"/>' + ring(cx, cy, size, col, opacity)


def svg(w, h, body, title):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" width="{w:g}" height="{h:g}" viewBox="0 0 {w:g} {h:g}" '
            f'role="img" aria-label="{title}"><title>{title}</title>{body}</svg>\n')


def main():
    os.makedirs(OUT, exist_ok=True)
    for w in (400, 700):  # render.js uses these weights too
        satoshi(w)
    disp = Face(satoshi(500))
    body = Face(INTER)
    FS = 100.0                       # wordmark font size
    MARK = FS                        # mark box = 1em, as on the site
    GAP = FS * 10 / 18               # 10px gap at 18px
    PAD = 0                          # tight artboards; clear space is in the guidelines

    # vertical frame: from cap top to baseline, mark centred on the cap height
    H = disp.cap / disp.upem * FS
    word, ww, wb = disp.path('NeuraUX', FS, MARK + GAP, H, tracking_em=-0.04)
    W = MARK + GAP + ww
    mark_y = H / 2
    # The mark box is taller than the cap height, so the artboard grows to fit it
    ext = max(0, (MARK * (7.38 + 0.35) / 9 - H) / 2)  # mark height vs cap height
    Hh = H + 2 * ext
    files = {}
    for name, col in (('white', WHITE), ('black', INK)):
        g = (f'<g transform="translate(0 {ext:.3f})" fill="{col}">'
             f'{eclipse(MARK / 2, mark_y, MARK, col)}<path d="{word}"/></g>')
        files[f'neuraux-logo-{name}.svg'] = svg(round(W, 2), round(Hh, 2), g, 'NeuraUX')

        # mark only (square artboard, the 18px box)
        files[f'neuraux-mark-{name}.svg'] = svg(18, 18, eclipse(9, 9, 18, col), 'NeuraUX')

        # wordmark + tagline lockup
        tag_fs = FS * 0.34
        tag_base = Hh + tag_fs * 1.25
        tag, tw, _ = body.path('AI experiences people actually trust.', tag_fs, MARK + GAP, tag_base)
        muted = MUTED_D if name == 'white' else MUTED_L
        Ht = tag_base + tag_fs * 0.28
        files[f'neuraux-lockup-tagline-{name}.svg'] = svg(
            round(max(W, MARK + GAP + tw), 2), round(Ht, 2),
            g + f'<path fill="{muted}" d="{tag}"/>', 'NeuraUX. AI experiences people actually trust.')

    # App icon: white crescent on the black canvas, rounded square (LinkedIn, favicon, social avatars)
    icon = ('<rect width="512" height="512" rx="112" fill="#0A0A0A"/>'
            + eclipse(256, 256, 300, '#FFFFFF', 0.45))
    files['neuraux-app-icon.svg'] = svg(512, 512, icon, 'NeuraUX')
    files['neuraux-app-icon-square.svg'] = svg(512, 512, icon.replace(' rx="112"', ''), 'NeuraUX')
    # Small sizes (16 to 48px): no corona ring, larger crescent, so it stays crisp
    files['neuraux-favicon.svg'] = svg(64, 64, '<rect width="64" height="64" rx="14" fill="#0A0A0A"/>'
                                       f'<path fill="#FFFFFF" d="{crescent(32, 32, 50)}"/>', 'NeuraUX')
    for fn, s in files.items():
        open(os.path.join(OUT, fn), 'w').write(s)
        print('wrote', fn, len(s), 'bytes')


if __name__ == '__main__':
    main()
