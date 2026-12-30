import re
import os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
src = open('fc_src.html').read()
css = re.search(r'<style>(.*?)</style>', src, re.S).group(1)
body = re.search(r'<body>(.*?)<script>', src, re.S).group(1)
js = re.search(r'<script>\s*\{(.*)\}\s*</script>', src, re.S).group(1)

# --- css: scope to the shadow root ---
css = css.replace(':root{', ':host{display:block;')
css = re.sub(r'\nhtml\{[^}]*\}', '\n', css)
css = css.replace('\nbody{', '\n.root{')
css = css.replace('.only{min-height:100vh;min-height:100dvh;display:flex;align-items:center;padding:clamp(40px,6vw,80px) 0}',
                  '.only{display:flex;align-items:center;padding:clamp(72px,9vw,120px) 0}')
css = css.replace('--bg:#0a0a0c;--s1:#131317;--s2:#1a1a20;--line:#26262e', '--bg:#2a0650;--s1:#36105f;--s2:#41186e;--line:#53297f')
css += '\n.root{background:var(--bg);color:var(--ink)}\n'

# --- markup ---
body = body.replace('<main class="only">', '<div class="only">').replace('</main>', '</div>')

# --- script: work inside the shadow root ---
js = js.replace("const $ = s => document.querySelector(s);", "const $ = s => R.querySelector(s);")
js = js.replace("document.addEventListener('click'", "R.addEventListener('click'")
js = js.replace("lastFocus = document.activeElement;", "lastFocus = R.activeElement || document.activeElement;")
js = js.replace("document.activeElement===", "R.activeElement===")
js = js.replace("document.querySelector('img.src')", "R.querySelector('img.src')").replace("document.querySelectorAll('[data-witch]')", "R.querySelectorAll('[data-witch]')")

out = f'''<section id="free-class-section"><div id="fc-host"></div></section>
<template id="fc-tpl"><style>{css}</style><div class="root">{body}</div></template>'''
open('fc.js','w').write(js)
open('free_section.html', 'w').write(out)
print(len(out), 'SCRIPT_URL' in js)
