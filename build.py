"""Genera index.html (català) i es/index.html (castellà) a partir de src/pagina.html.

Marques de la plantilla:
  [[text en català||texto en castellano]]   (pot ocupar diverses línies)
  {{R}}      prefix de ruta cap a l'arrel ('' a la pàgina CA, '../' a la ES)
  {{LANG}}   'ca' o 'es'
  {{ALT}}    enllaç a l'altra llengua
  {{ICONS}}  sprite SVG amb les icones d'assets/icons (Phosphor, MIT)
Ús: python build.py   (des de la carpeta de la web)
"""
import re
from pathlib import Path

ARREL = Path(__file__).resolve().parent
src = (ARREL / 'src' / 'pagina.html').read_text(encoding='utf-8')
PAR = re.compile(r'\[\[(.*?)\|\|(.*?)\]\]', re.S)

simbols = []
for f in sorted((ARREL / 'assets' / 'icons').glob('*.svg')):
    svg = f.read_text(encoding='utf-8')
    vb = re.search(r'viewBox="([^"]+)"', svg).group(1)
    cos = re.sub(r'^.*?<svg[^>]*>|</svg>\s*$', '', svg, flags=re.S)
    simbols.append(f'<symbol id="i-{f.stem}" viewBox="{vb}">{cos}</symbol>')
sprite = '<svg width="0" height="0" style="position:absolute" aria-hidden="true">' + ''.join(simbols) + '</svg>'

for lang, desti, r, alt in (('ca', ARREL / 'index.html', '', 'es/'), ('es', ARREL / 'es' / 'index.html', '../', '../')):
    html = PAR.sub(lambda m: m.group(1) if lang == 'ca' else m.group(2), src)
    html = html.replace('{{R}}', r).replace('{{LANG}}', lang).replace('{{ALT}}', alt).replace('{{ICONS}}', sprite)
    if '[[' in html or '||]]' in html or '{{' in html:
        raise SystemExit(f'Marca sense tancar a la versió {lang}')
    if '—' in html or '–' in html:
        raise SystemExit(f'Hi ha un guió llarg a la versió {lang}')
    desti.parent.mkdir(exist_ok=True)
    desti.write_text(html, encoding='utf-8', newline='\n')
    print('ok', desti.relative_to(ARREL))
