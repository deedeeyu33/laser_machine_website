from pathlib import Path

from pypdf import PdfReader


SOURCE = Path("激光清洗机产品手册-Polybonda.pdf")
OUT = Path("source-extract")
OUT.mkdir(exist_ok=True)

reader = PdfReader(SOURCE)
for page_no, page in enumerate(reader.pages, 1):
    (OUT / f"page-{page_no}.txt").write_text(page.extract_text() or "", encoding="utf-8")
    for image_no, image in enumerate(page.images, 1):
        suffix = Path(image.name).suffix or ".bin"
        (OUT / f"page-{page_no}-image-{image_no}{suffix}").write_bytes(image.data)

print(f"Extracted text and images from {len(reader.pages)} pages to {OUT}")
