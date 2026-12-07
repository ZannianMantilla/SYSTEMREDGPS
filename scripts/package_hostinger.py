"""Empaqueta out/ (incluido .htaccess) en un ZIP listo para subir a public_html de Hostinger."""
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "out"
ZIP = ROOT / "systemredgps-hostinger.zip"

assert (OUT / "index.html").exists(), "Primero ejecuta: npm run build"
with zipfile.ZipFile(ZIP, "w", zipfile.ZIP_DEFLATED) as z:
    for f in sorted(OUT.rglob("*")):
        if f.is_file():
            z.write(f, f.relative_to(OUT).as_posix())
names = zipfile.ZipFile(ZIP).namelist()
assert ".htaccess" in names and "index.html" in names
print(f"{ZIP.name}: {len(names)} archivos, {ZIP.stat().st_size // 1024} KB")
