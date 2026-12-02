"""Nityavali brand files from the 2026-11 logo (raster source in source/nityavali-2026-11).

    python brand/nityavali.py

The new logo exists as PNGs only (icon 632 px, full logo 1727x630), so nothing here is drawn:
files are resized from the source. Icons stop at 632 px; a larger or vector version needs the
logo redrawn as SVG.
"""
import os
from PIL import Image

HERE = os.path.dirname(os.path.abspath(__file__))
SRC = os.path.join(HERE, 'source', 'nityavali-2026-11')
CANVAS, WHITE = (250, 249, 246, 255), (255, 255, 255, 255)


def src(name):
    return Image.open(os.path.join(SRC, name)).convert('RGBA')


def save_resized(img, size, path):
    img.resize((size, size), Image.LANCZOS).save(path, optimize=True)


def on_background(img, box, bg, out_size, path, rgb=True):
    """Place `img` scaled to fit `box` (w, h) in the centre of a canvas of `out_size`."""
    w, h = img.size
    k = min(box[0] / w, box[1] / h)
    fitted = img.resize((round(w * k), round(h * k)), Image.LANCZOS)
    canvas = Image.new('RGBA', out_size, bg)
    canvas.alpha_composite(fitted, ((out_size[0] - fitted.width) // 2, (out_size[1] - fitted.height) // 2))
    (canvas.convert('RGB') if rgb else canvas).save(path, optimize=True)


def main():
    png, social, email = (os.path.join(HERE, d) for d in ('png', 'social', 'email'))
    icon_l, icon_d = src('nityavali-icon-light.png'), src('nityavali-icon-dark.png')
    for size in (16, 32, 48, 64, 128, 180, 192, 256, 512, 632):
        save_resized(icon_l, size, os.path.join(png, f'nityavali-mark-{size}.png'))
    for size in (64, 192, 512, 632):
        save_resized(icon_d, size, os.path.join(png, f'nityavali-mark-dark-{size}.png'))
    # full logo with tagline and "by KNORD Technologies", transparent background
    for tone in ('light', 'dark'):
        logo = src(f'nityavali-logo-{tone}.png')
        sfx = '' if tone == 'light' else '-dark'
        logo.save(os.path.join(png, f'nityavali-lockup{sfx}@2x.png'), optimize=True)
        logo.resize((logo.width // 2, logo.height // 2), Image.LANCZOS).save(os.path.join(png, f'nityavali-lockup{sfx}.png'), optimize=True)
    # profile picture: the icon on the warm canvas, 70% of the square
    on_background(icon_l, (560, 560), CANVAS, (800, 800), os.path.join(social, 'nityavali-avatar-800.png'))
    # email signature: full logo on white, 480 px wide (insert at about 240 px)
    on_background(src('nityavali-logo-light.png'), (464, 170), WHITE, (480, 182), os.path.join(email, 'nityavali-email-signature.png'), rgb=False)
    print('Nityavali brand files written.')


if __name__ == '__main__':
    main()
