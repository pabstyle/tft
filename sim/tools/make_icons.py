"""Download champion and item icons from Riot's Data Dragon and pack them into two sheets.

    python3 tools/make_icons.py 19.2b 16.24.1      # TFT patch, League client version

Needs Pillow. Writes assets/champions.webp, assets/items.webp and assets/icons.json.
"""
import concurrent.futures as cf, io, json, sys, urllib.request
from pathlib import Path
from PIL import Image

root = Path(__file__).resolve().parent.parent
patch, version = sys.argv[1], sys.argv[2]
cdn = f'https://ddragon.leagueoflegends.com/cdn/{version}'
get = lambda url: urllib.request.urlopen(url, timeout=30).read()
data = json.loads((root / 'patches' / f'{patch}.json').read_text())
out = {'version': version}
for kind, size, cols in (('champions', 72, 12), ('items', 48, 14)):
    dd = 'tft-champion' if kind == 'champions' else 'tft-item'
    images = {v['id']: v['image'] for v in json.loads(get(f'{cdn}/data/en_US/{dd}.json'))['data'].values()}
    want = [x['id'] for x in data[kind] if x['id'] in images and (kind == 'champions' or x['stats'] or x['group'] in ('Artifacts', 'Completed items', 'Emblems') or x['id'].startswith('DA_Component'))]
    def load(i):
        try:
            im = Image.open(io.BytesIO(get(f"{cdn}/img/{dd}/{images[i].get('icon') or images[i]['full']}"))).convert('RGB')
        except Exception as e:
            return i, None, str(e)
        side = min(im.size); left = (im.width - side) // 2
        return i, im.crop((left, 0, left + side, side)).resize((size, size), Image.LANCZOS), None
    with cf.ThreadPoolExecutor(12) as ex:
        got = list(ex.map(load, want))
    for i, im, err in got:
        if im is None: print('missing', i, err)
    ok = [(i, im) for i, im, _ in got if im]
    sheet = Image.new('RGB', (cols * size, -(-len(ok) // cols) * size))
    for k, (_, im) in enumerate(ok): sheet.paste(im, (k % cols * size, k // cols * size))
    sheet.save(root / 'assets' / f'{kind}.webp', quality=80)
    out[kind] = {'size': size, 'cols': cols, 'rows': -(-len(ok) // cols), 'ids': [i for i, _ in ok]}
    print(kind, len(ok), 'of', len(want), (root / 'assets' / f'{kind}.webp').stat().st_size, 'bytes')
(root / 'assets' / 'icons.json').write_text(json.dumps(out))
