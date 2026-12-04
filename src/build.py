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
body = re.sub(r'(<math[^>]*display="block"[^>]*>.*?</math>)', r'<div class="mx">\1</div>', body, flags=re.S)
opts = ''.join(f'<option value="{i}">{t}</option>' for i, t in nav)
caps = sum(1 for i, _ in nav if i != 'inicio')
hero = f'''<header class="hero"><h1>Curso de antenas: de la corriente alterna al PCB</h1>
<p>Cada número trae su origen: calculado paso a paso, simulado en NEC2 o medido por ti. Mueve las calculadoras y simulaciones para ver cada idea funcionando.</p>
<div class="tags"><span>{caps} capítulos</span><span>Simulaciones NEC2</span><span>Calculadoras en vivo</span><span><a href="editor.html" style="color:inherit">Editor de antenas en PCB</a></span><span><a href="https://github.com/wero1414/antenas" style="color:inherit">Código en GitHub</a></span></div></header>
<nav class="bar"><select id="nav" aria-label="Ir al capítulo"><option value="">Ir a un capítulo…</option>{opts}</select><button id="up" type="button" aria-label="Subir">↑</button></nav>'''
anim = ANIM_JS.replace('__NEC_VDIP__', open('vdip.json').read()).replace('__NEC_REFL__', open('refl.json').read())
nec = open('necdata.json').read()
lab2 = '<script>' + open('editor/mom.js').read() + '</script><script>' + open('sistema/model.js').read() + '</script>' + LAB2_JS.replace('__IFA2__', open('ifa2.json').read())
toc = '<aside class="toc" aria-label="Capítulos"><b>Capítulos</b>' + ''.join(f'<a href="#{i}">{t}</a>' for i, t in nav) + '</aside>'
wide = '''<style>
@media (min-width:1000px){
.wrap{display:grid;grid-template-columns:230px minmax(0,1fr);gap:32px;max-width:1500px;margin:0 auto;padding:0 24px}
.wrap>main{max-width:none;margin:0;padding:8px 0 64px}
.wrap>main>*:not(.lab):not(.sim):not(.tw):not(table):not(figure):not(svg){max-width:820px}
.wrap>main .lab{max-width:1180px}
nav.bar{display:none}
.toc{display:flex!important;flex-direction:column;gap:2px;position:sticky;top:12px;align-self:start;max-height:calc(100vh - 24px);overflow:auto;padding:18px 0;font-size:14px;line-height:1.35}
.toc b{font-size:13px;text-transform:uppercase;letter-spacing:.06em;color:var(--mut);margin:0 0 8px 10px}
.toc a{color:var(--ink);text-decoration:none;padding:5px 10px;border-radius:8px;border-left:3px solid transparent}
.toc a:hover{background:var(--pan)}.toc a.on{border-left-color:var(--acc);background:var(--pan);font-weight:600}
}
.toc{display:none}
main table{display:block;overflow-x:auto;max-width:100%}
main .mx{max-width:100%;overflow-x:auto;overflow-y:hidden}
canvas{max-width:100%}
</style>'''
tocjs = '''<script>{const L=[...document.querySelectorAll('.toc a')],H=L.map(a=>document.getElementById(a.getAttribute('href').slice(1)));let t=0;
const upd=()=>{let k=0;H.forEach((h,i)=>{if(h&&h.getBoundingClientRect().top<120)k=i});L.forEach((a,i)=>a.classList.toggle('on',i===k));const a=L[k];if(a){const tc=a.parentElement,r=a.offsetTop-tc.scrollTop;if(r<0||r>tc.clientHeight-30)tc.scrollTop=a.offsetTop-tc.clientHeight/3}};
addEventListener('scroll',()=>{if(!t)t=requestAnimationFrame(()=>{t=0;upd()})},{passive:true});upd()}</script>'''
out = HEAD + TOP + LAB + ANIM_CSS + wide + hero + '<div class="wrap">' + toc + '<main>' + body + '</main></div>' + f'<script>const NEC={nec};</script>' + JS + anim + lab2 + '<script>' + open('sistema/chain.js').read() + '</script>' + tocjs + '</body></html>'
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
