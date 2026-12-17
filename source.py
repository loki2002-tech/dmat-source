from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
root = Path(__file__).resolve().parent
with ZipFile(root/'dist/dmat-source.zip', 'w', compression=ZIP_DEFLATED) as archive:
    for folder, extensions in [('dist', {'.js','.html','.css','.svg'}), ('tests',{'.js','.cjs'})]:
        for path in sorted((root/folder).iterdir()):
            if path.is_file() and path.suffix in extensions:
                archive.write(path, path.relative_to(root))
    for name in ('source.py','README.md'):
        archive.write(root/name, name)
