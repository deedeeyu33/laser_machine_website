from pathlib import Path

from PIL import Image, ImageEnhance, ImageFilter


ROOT = Path("polybonda-brochure/assets")
for folder in ("logo", "products", "applications", "supporting-products"):
    (ROOT / folder).mkdir(parents=True, exist_ok=True)

# The source brochure contains the product and sample gallery as flattened page images.
product_page = Image.open("source-extract/page-4-image-1.jpg").convert("RGB")
product = product_page.crop((180, 1580, 1930, 4090))
product = ImageEnhance.Contrast(product).enhance(1.04)
product.save(ROOT / "products/qx-series-source.jpg", quality=92)

samples = Image.open("source-extract/page-2-image-1.png").convert("RGB")
crops = {
    "sculpture-source.jpg": (50, 158, 210, 286),
    "metal-shaft-source.jpg": (228, 158, 394, 286),
    "tooling-source.jpg": (406, 158, 574, 286),
    "perforated-metal-source.jpg": (580, 158, 754, 286),
    "coated-part-source.jpg": (50, 310, 210, 440),
    "mold-source.jpg": (228, 310, 394, 440),
    "tire-mold-source.jpg": (406, 310, 574, 440),
    "tube-sheet-source.jpg": (580, 310, 754, 440),
}
for name, box in crops.items():
    image = samples.crop(box).resize((640, 480), Image.Resampling.LANCZOS)
    image = image.filter(ImageFilter.UnsharpMask(radius=1, percent=80, threshold=3))
    image.save(ROOT / "applications" / name, quality=90)

print("Prepared source-derived brochure assets")
