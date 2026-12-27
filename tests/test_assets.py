"""Run python tests/test_assets.py --update after editing site CSS or JS."""
import hashlib
from pathlib import Path
import re
import sys

ROOT = Path(__file__).resolve().parents[1]
ASSET = re.compile(r'((?:href|src)="/(?!/)([^"?]+\.(?:css|js)))(?:\?v=[0-9a-f]+)?"')


def versioned(match):
    path = ROOT / match[2]
    version = hashlib.sha256(path.read_bytes()).hexdigest()[:12]
    return f'{match[1]}?v={version}"'


def pending_updates():
    for path in ROOT.rglob('index.html'):
        html = path.read_text(encoding='utf-8')
        updated = ASSET.sub(versioned, html)
        if updated != html:
            yield path, updated


def test_asset_versions():
    stale = [str(path.relative_to(ROOT)) for path, _ in pending_updates()]
    assert not stale, f'Run python tests/test_assets.py --update for {stale}'


if __name__ == '__main__':
    if sys.argv[1:] == ['--update']:
        for path, updated in pending_updates():
            path.write_text(updated, encoding='utf-8')
    test_asset_versions()
