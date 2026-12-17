"""Package the runnable project for offline study. Do not include account or host data."""
from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
root = Path(__file__).resolve().parent
assets = {'.js', '.html', '.css', '.svg', '.pdf', '.mp3', '.txt', '.ttf', '.jpg'}
with ZipFile(root / 'dist/dmat-source.zip', 'w', compression=ZIP_DEFLATED) as archive:
    for folder, extensions in [('dist', assets), ('tests', {'.js', '.cjs'})]:
        for path in sorted((root / folder).rglob('*')):
            if path.is_file() and path.suffix in extensions and not path.is_symlink():
                archive.write(path, path.relative_to(root))
    for name in ('source.py', 'README.md', 'revision.py', 'START.html', 'package.json',
                 'package-lock.json', '.gitignore', 'LOCAL-SETUP.txt'):
        archive.write(root / name, name)
