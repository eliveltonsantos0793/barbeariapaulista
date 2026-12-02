#!/usr/bin/env python3
"""Development-only image optimizer for the Barbearia demo.

Creates responsive WebP variants from the four original PNG files and updates
js/data.js with their real paths, widths, and intrinsic dimensions.
"""
from pathlib import Path
import re
from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
IMAGE_DIR = ROOT / "assets" / "images"
DATA_FILE = ROOT / "js" / "data.js"
HTML_FILE = ROOT / "index.html"

SOURCES = {
    "hero": "hero.png",
    "experienceMain": "corte.png",
    "experienceDetail": "barba.png",
    "gallery_ambiente": "ambiente.png",
    "gallery_corte": "corte.png",
    "gallery_barba": "barba.png",
}

def make_variants(filename):
    source = IMAGE_DIR / filename
    if not source.is_file():
        raise FileNotFoundError(f"Imagem original não encontrada: {source}")

    with Image.open(source) as opened:
        image = ImageOps.exif_transpose(opened)
        image.load()
        width, height = image.size
        if width < 1 or height < 1:
            raise ValueError(f"Dimensões inválidas em {filename}")

        targets = sorted({min(width, size) for size in (480, 960, width)})
        generated = []
        for target_width in targets:
            target_height = round(height * target_width / width)
            resized = image.copy()
            if target_width != width:
                resized = resized.resize((target_width, target_height), Image.Resampling.LANCZOS)

            output_image = resized.convert("RGBA" if "A" in resized.getbands() else "RGB")
            output = IMAGE_DIR / f"{Path(filename).stem}-{target_width}.webp"
            save_options = {"format": "WEBP", "quality": 82, "method": 6}
            if "icc_profile" in image.info:
                save_options["icc_profile"] = image.info["icc_profile"]
            output_image.save(output, **save_options)
            generated.append({"src": f"assets/images/{output.name}", "width": target_width})

        return {"width": width, "height": height, "sources": generated}

def js_sources(items):
    return "[" + ", ".join(
        '{ src: "' + item["src"] + '", width: ' + str(item["width"]) + " }"
        for item in items
    ) + "]"

def update_object(text, key, filename, result):
    pattern = (
        rf'({re.escape(key)}:\s*\{{\s*src:\s*"{re.escape("assets/images/" + filename)}",'
        rf'\s*width:\s*)\d+(,\s*height:\s*)\d+'
        rf'([\s\S]*?\bsources:\s*)\[[^\]]*\]'
    )
    replacement = (
        rf'\g<1>{result["width"]}\g<2>{result["height"]}\g<3>'
        + js_sources(result["sources"])
    )
    updated, count = re.subn(pattern, replacement, text, count=1)
    if count != 1:
        raise RuntimeError(f"Não foi possível atualizar a configuração {key} em js/data.js")
    return updated

def update_gallery_item(text, filename, result):
    pattern = (
        rf'(image:\s*"{re.escape("assets/images/" + filename)}",'
        rf'\s*width:\s*)\d+(,\s*height:\s*)\d+'
        rf'([^}}]*?\bsources:\s*)\[[^\]]*\]'
    )
    replacement = (
        rf'\g<1>{result["width"]}\g<2>{result["height"]}\g<3>'
        + js_sources(result["sources"])
    )
    updated, count = re.subn(pattern, replacement, text, count=1)
    if count != 1:
        raise RuntimeError(f"Não foi possível atualizar a imagem da galeria {filename}")
    return updated

def main():
    results = {}
    for key, filename in SOURCES.items():
        if key.startswith("gallery_") and filename in results:
            continue
        results[filename] = make_variants(filename)

    data = DATA_FILE.read_text(encoding="utf-8")
    data = update_object(data, "hero", "hero.png", results["hero.png"])
    data = update_object(data, "experienceMain", "corte.png", results["corte.png"])
    data = update_object(data, "experienceDetail", "barba.png", results["barba.png"])
    data = update_gallery_item(data, "ambiente.png", results["ambiente.png"])
    data = update_gallery_item(data, "corte.png", results["corte.png"])
    data = update_gallery_item(data, "barba.png", results["barba.png"])
    DATA_FILE.write_text(data, encoding="utf-8")

    html = HTML_FILE.read_text(encoding="utf-8")
    static_images = {
        "hero": results["hero.png"],
        "experienceMain": results["corte.png"],
        "experienceDetail": results["barba.png"],
    }
    for key, result in static_images.items():
        marker = f'data-responsive-image="{key}"'
        srcset = ", ".join(
            f'{item["src"]} {item["width"]}w' for item in result["sources"]
        )
        lines = html.splitlines()
        matches = 0
        for index, line in enumerate(lines):
            if marker not in line:
                continue
            indent = line[:len(line) - len(line.lstrip())]
            sizes_match = re.search(r'\bsizes="([^"]+)"', line)
            sizes = sizes_match.group(1) if sizes_match else "100vw"
            image_line = re.sub(r'\s+srcset="[^"]*"', "", line)
            source_line = (
                indent + '  <source type="image/webp" '
                + f'srcset="{srcset}" sizes="{sizes}">'
            )
            if (
                index >= 2
                and lines[index - 2].strip().startswith("<picture")
                and lines[index - 1].strip().startswith("<source")
            ):
                lines[index - 1] = source_line
                lines[index] = image_line
            else:
                lines[index:index + 1] = [
                    indent + '<picture class="responsive-image">',
                    source_line,
                    image_line,
                    indent + "</picture>",
                ]
            matches += 1
        if matches != 1:
            raise RuntimeError(f"Esperada uma imagem estática para {key}, encontradas: {matches}")
        html = "\n".join(lines) + "\n"
    HTML_FILE.write_text(html, encoding="utf-8")

    for filename, result in results.items():
        widths = ", ".join(f'{item["width"]}w' for item in result["sources"])
        print(f'{filename}: {result["width"]}x{result["height"]} -> {widths}')

if __name__ == "__main__":
    main()
