"""Check the profile and search descriptions against the published biography."""
import json
from html import unescape
from pathlib import Path
import re


ROOT = Path(__file__).resolve().parents[1]


def test_biography_descriptions():
    about = (ROOT / 'about/index.html').read_text(encoding='utf-8')
    card = about.split('about-bio-card">', 1)[1].split('</article>', 1)[0]
    opening = re.findall(r'<p>(.*?)</p>', card, re.S)[1]
    bio = unescape(re.sub(r'<[^>]+>', '', opening)).strip()

    for page in [ROOT / 'index.html', ROOT / 'about/index.html']:
        head = page.read_text(encoding='utf-8').split('</head>', 1)[0]
        descriptions = re.findall(
            r'<meta (?:name|property)="(?:og:|twitter:)?description" content="([^"]*)"', head
        )
        assert descriptions and all(unescape(d) == bio for d in descriptions), page
        data = json.loads(head.split('type="application/ld+json">', 1)[1].split('</script>', 1)[0])
        assert data.get('mainEntity', data)['description'] == bio, page


if __name__ == '__main__':
    test_biography_descriptions()
