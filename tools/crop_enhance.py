"""Surgical cropping and studio enhancement for Pastry Brasilia (@pastrybrasilia) photos."""
import os
from PIL import Image, ImageDraw, ImageEnhance, ImageFilter

UP = "/home/antigravity/upload/08c49aa1-34cd-4649-9369-296b8e0f457f"
OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "assets", "img")
os.makedirs(OUT, exist_ok=True)

# (screenshot_num, output_name, (x0, y0, x1, y1))
CROPS = [
    ("43", "catalogo-natal", (133, 105, 316, 350)),
    ("43", "brownie-kinder", (320, 217, 503, 350)),
    ("43", "cheesecake-frutas", (507, 127, 690, 350)),
    ("43", "bolo-espiral-rosa", (694, 127, 878, 350)),
    ("43", "torta-chocolate-calda", (133, 377, 316, 537)),
    ("44", "croque-monsieur", (320, 177, 503, 324)),
    ("44", "torta-marmorizada", (507, 102, 690, 324)),
    ("44", "bolo-athos-bulcao", (133, 418, 316, 537)),
    ("44", "bolo-floral", (320, 350, 503, 537)),
    ("44", "bolo-camadas-choc", (507, 392, 690, 537)),
    ("44", "cordon-bleu", (694, 348, 829, 537)),
    ("45", "torta-maca", (133, 70, 316, 297)),
    ("45", "waffle-chocolate", (507, 70, 690, 297)),
    ("45", "milkshakes-trio", (694, 70, 878, 297)),
    ("45", "brownie-calda", (133, 323, 316, 537)),
    ("45", "cookie-recheado", (507, 323, 690, 537)),
    ("46", "espresso-laranja", (133, 92, 316, 316)),
    ("46", "brownie-ganache", (507, 179, 690, 316)),
    ("46", "torta-choc-sofa", (694, 166, 878, 316)),
    ("46", "brownie-doce-leite", (133, 342, 316, 537)),
    ("46", "chocolate-quente", (320, 342, 503, 537)),
    ("46", "quiche-salada", (694, 342, 878, 478)),
]


def patch_pin_icon(tile: Image.Image) -> Image.Image:
    """Cleanly inpaint the top-right Instagram pin icon on catalogo-natal using smooth local gradient."""
    out = tile.copy()
    px = out.load()
    w, h = out.size
    # Pin icon sits strictly inside local x=166..182, y=4..20
    x0, y0, x1, y1 = max(1, w - 18), 3, min(w - 1, w - 2), 21
    for y in range(y0, y1):
        # Sample clean background just left of the pin (avoiding bright white snow dots)
        left_samples = [px[xx, y] for xx in range(x0 - 8, x0) if xx >= 0 and px[xx, y][0] < 236]
        bot_samples = [px[xx, y1 + 2] for xx in range(x0, x1 + 1) if xx < w and y1 + 2 < h and px[xx, y1 + 2][0] < 236]
        pool = left_samples or bot_samples or [(225, 192, 161)]
        r = sum(c[0] for c in pool) // len(pool)
        g = sum(c[1] for c in pool) // len(pool)
        b = sum(c[2] for c in pool) // len(pool)
        for x in range(x0, w):
            px[x, y] = (r, g, b)
    return out


def enhance_photo(crop_im: Image.Image) -> Image.Image:
    """Two-stage 4x Lanczos upscale and studio food-photography finishing."""
    im = crop_im.resize((crop_im.width * 2, crop_im.height * 2), Image.LANCZOS)
    im = im.filter(ImageFilter.GaussianBlur(radius=0.35))
    im = im.resize((im.width * 2, im.height * 2), Image.LANCZOS)
    im = im.filter(ImageFilter.UnsharpMask(radius=1.5, percent=95, threshold=2))
    im = ImageEnhance.Color(im).enhance(1.10)
    im = ImageEnhance.Contrast(im).enhance(1.06)
    im = ImageEnhance.Brightness(im).enhance(1.02)
    im = ImageEnhance.Sharpness(im).enhance(1.08)
    return im


def build_logo(shot42: Image.Image) -> Image.Image:
    """Extract and upscale circular Pastry brand emblem with zero white edge halo."""
    # Exact solid brown circle sits inside (289, 128, 383, 222) -> 94x94
    crop = shot42.crop((289, 128, 383, 222))
    im = crop.resize((crop.width * 2, crop.height * 2), Image.LANCZOS)
    im = im.filter(ImageFilter.GaussianBlur(radius=0.3))
    im = im.resize((im.width * 2, im.height * 2), Image.LANCZOS)
    im = im.filter(ImageFilter.UnsharpMask(radius=1.3, percent=90, threshold=2))
    im = ImageEnhance.Sharpness(im).enhance(1.12)
    im = im.convert("RGBA")

    w, h = im.size
    side = min(w, h)
    im = im.crop(((w - side) // 2, (h - side) // 2, (w - side) // 2 + side, (h - side) // 2 + side))
    mask = Image.new("L", (side * 2, side * 2), 0)
    inset = 10  # crisp inset strictly inside #B69176 background
    ImageDraw.Draw(mask).ellipse((inset, inset, side * 2 - inset - 1, side * 2 - inset - 1), fill=255)
    mask = mask.resize((side, side), Image.LANCZOS)
    im.putalpha(mask)
    return im


def main():
    shots = {}
    for num in ["42", "43", "44", "45", "46"]:
        shots[num] = Image.open(os.path.join(UP, f"Captura_de_Tela_({num}).png")).convert("RGB")

    logo = build_logo(shots["42"])
    logo_path = os.path.join(OUT, "logo-pastry.png")
    logo.save(logo_path, optimize=True)
    print(f"logo-pastry.png -> {logo.size}")

    for shot_num, name, box in CROPS:
        tile = shots[shot_num].crop(box)
        if name == "catalogo-natal":
            tile = patch_pin_icon(tile)
        out = enhance_photo(tile)
        dest = os.path.join(OUT, f"{name}.jpg")
        out.save(dest, quality=92, optimize=True, progressive=True)
        print(f"{name}.jpg -> {out.size}")


if __name__ == "__main__":
    main()
