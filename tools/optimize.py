"""public/ 안의 큰 PNG를 webp로 바꾸고 index.html 참조를 고친다. 여러 번 실행해도 안전."""
import os, re
from PIL import Image
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'public'))
h = open('index.html').read()
for f in os.listdir('img'):
    p = 'img/' + f
    if f.endswith('.png') and os.path.getsize(p) > 200_000:
        im = Image.open(p); w, hh = im.size
        if w > 1600: im = im.resize((1600, int(hh * 1600 / w)), Image.LANCZOS)
        im.save(p[:-4] + '.webp', 'WEBP', quality=85, method=6); os.remove(p)
def fix(m):
    p = m.group(0)
    return p if os.path.exists(p) or not os.path.exists(p[:-4] + '.webp') else p[:-4] + '.webp'
h = re.sub(r'img/[\w.-]+\.png', fix, h)
open('index.html', 'w').write(h)
missing = sorted(set(x for x in re.findall(r'img/[\w.-]+\.(?:png|jpe?g|webp|svg)', h) if not os.path.exists(x)))
print('missing images:', missing or 'none')
