#!/usr/bin/env python3
"""Arma docs/index.html a partir de src/. Uso: python3 src/build.py"""
import json, re, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
from parts import *
body = open('contenido.html', encoding='utf-8').read()
nav = re.findall(r'<h2 id="([^"]+)">([^<]+)', body)
for cid, w in W.items():
    m = re.search(r'<h2 id="%s">' % cid, body)
    if not m: continue
    n = re.search(r'<h2 id=', body[m.end():])
    pos = m.end() + (n.start() if n else len(body) - m.end())
    body = body[:pos] + w + '\n' + body[pos:]
for key, (anchor, html) in INS.items():
    i = body.find(anchor); assert i >= 0, key
    j = body.find('</p>', i) + 4
    body = body[:j] + html + body[j:]
opts = ''.join(f'<option value="{i}">{t}</option>' for i, t in nav)
caps = sum(1 for i, _ in nav if i != 'inicio')
hero = f'''<header class="hero"><h1>Curso de antenas: de la corriente alterna al PCB</h1>
<p>Cada número trae su origen: calculado paso a paso, simulado en NEC2 o medido por ti. Mueve las calculadoras y simulaciones para ver cada idea funcionando.</p>
<div class="tags"><span>{caps} capítulos</span><span>Simulaciones NEC2</span><span>Calculadoras en vivo</span><span><a href="editor.html" style="color:inherit">Editor de antenas en PCB</a></span><span><a href="https://github.com/wero1414/antenas" style="color:inherit">Código en GitHub</a></span></div></header>
<nav class="bar"><select id="nav" aria-label="Ir al capítulo"><option value="">Ir a un capítulo…</option>{opts}</select><button id="up" type="button" aria-label="Subir">↑</button></nav>'''
anim = ANIM_JS.replace('__NEC_VDIP__', open('vdip.json').read()).replace('__NEC_REFL__', open('refl.json').read())
nec = open('necdata.json').read()
lab2 = '<script>' + open('editor/mom.js').read() + '</script><script>' + open('sistema/model.js').read() + '</script>' + LAB2_JS.replace('__IFA2__', open('ifa2.json').read())
out = HEAD + TOP + LAB + ANIM_CSS + hero + '<main>' + body + '</main>' + f'<script>const NEC={nec};</script>' + JS + anim + lab2 + '<script>' + open('sistema/chain.js').read() + '</script></body></html>'
os.makedirs('../docs', exist_ok=True)
open('../docs/index.html', 'w', encoding='utf-8').write(out)
print('docs/index.html', len(out), 'bytes')
ed = (HEAD.replace('<title>Curso de antenas', '<title>Editor de antenas en PCB') + TOP + LAB + ANIM_CSS
      + open('editor/editor_body.html', encoding='utf-8').read()
      + '<script>' + open('editor/mom.js').read() + '</script><script>' + open('editor/geom.js').read() + '</script><script>const WORKER_SRC=' + json.dumps(open('editor/mom.js').read() + '\n' + open('editor/geom.js').read() + '\n' + open('editor/worker.js').read()) + ';</script><script>' + open('editor/editor_app.js').read() + '</script></body></html>')
open('../docs/editor.html', 'w', encoding='utf-8').write(ed)
# copia en la raíz: funciona con Pages desde / o desde /docs
for n, t in (('index.html', out), ('editor.html', ed)):
    open('../' + n, 'w', encoding='utf-8').write(t)
print('docs/editor.html', len(ed), 'bytes')
