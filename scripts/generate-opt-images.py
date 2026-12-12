"""Generate fast WebP preview assets under public/images/opt/ while leaving original high-res files untouched."""

from pathlib import Path
from PIL import Image, ImageOps

SRC_DIR = Path("public/images")
OUT_DIR = SRC_DIR / "opt"
OUT_DIR.mkdir(parents=True, exist_ok=True)

TECHNICAL_TOKENS = ("site-plan", "area-table", "area-details", "metro-values-site-map")


def get_profile(name: str) -> tuple[int, int]:
    lower = name.lower()
    if any(tok in lower for tok in TECHNICAL_TOKENS):
        return 1600, 86
    if lower.startswith("bg-"):
        return 1280, 74
    return 1400, 80


def main() -> None:
    total_src = 0
    total_opt = 0
    count = 0

    for src_path in sorted(SRC_DIR.iterdir()):
        if not src_path.is_file():
            continue
        if src_path.suffix.lower() not in {".jpg", ".jpeg", ".png"}:
            continue
        if src_path.name == "Metro-Values-Logistics-Hub-Review.png":
            continue

        max_edge, quality = get_profile(src_path.name)
        out_path = OUT_DIR / f"{src_path.stem}.webp"

        with Image.open(src_path) as raw:
            img = ImageOps.exif_transpose(raw)
            if img.mode in ("RGBA", "LA", "P"):
                img = img.convert("RGBA")
            else:
                img = img.convert("RGB")

            w, h = img.size
            longest = max(w, h)
            if longest > max_edge:
                scale = max_edge / longest
                img = img.resize((round(w * scale), round(h * scale)), Image.Resampling.LANCZOS)

            img.save(out_path, format="WEBP", quality=quality, method=6)

        src_kb = src_path.stat().st_size / 1024
        opt_kb = out_path.stat().st_size / 1024
        total_src += src_kb
        total_opt += opt_kb
        count += 1
        print(f"{src_path.name:58s} {src_kb:6.1f} KB -> {opt_kb:6.1f} KB")

    pct = (1 - (total_opt / total_src)) * 100 if total_src else 0
    print(f"\nGenerated {count} WebP previews: {total_src/1024:.2f} MB -> {total_opt/1024:.2f} MB (-{pct:.1f}%)")


if __name__ == "__main__":
    main()
