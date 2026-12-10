# -*- coding: utf-8 -*-
"""Перевод so2/index.html с inline base64 (IMG2) на файловые карты (WIMG/KIMG/CIMG).
Изображения — относительные файлы img/<name>.jpg: работают и file://, и gh-pages.
art(weap,kind,color) -> файл по ИМЕНИ оружия (тип совпадает), откат по kind, откат svg.
artC(id,accent) -> файл кейса по id, откат svgCase().
Удаляет const IMG2={...} (base64-блоб).
"""
import re

P = r"C:\p\so2\index.html"
html = open(P, encoding="utf-8").read()

# 1) удалить base64-карту IMG2 (одна строка от 'const IMG2={' до первого '};')
i = html.find("const IMG2={")
assert i != -1, "const IMG2 не найден"
j = html.find("};", i)
assert j != -1, "конец IMG2 не найден"
html = html[:i] + html[j + 2:]
print("IMG2-блоб удалён, файл теперь", len(html))

# 2) заменить определение art() на файловые карты + art/artC (svg() уже есть выше)
anchor = "function svg(kind,color){const t=SVG2[kind]||SVG2.gun;return color?t.replace(/currentColor/g,color):t;}"
assert html.count(anchor) == 1
maps_js = '''const WIMG={"AKR":"img/akr.jpg","M4":"img/m4.jpg","M16":"img/m16.jpg","P90":"img/p90.jpg","FabM":"img/fabm.jpg","MP5":"img/mp5.jpg","SM1014":"img/sm1014.jpg","USP":"img/usp.jpg","Deagle":"img/deagle.jpg","AWM":"img/awm.jpg","Керамбит":"img/kerambit.jpg","Бабочка":"img/babochka.jpg","Штык-нож":"img/shtyk.jpg","Танто":"img/tanto.jpg","Кукри":"img/kukri.jpg","Перчатки":"img/gloves.jpg"};
const KIMG={gun:"img/akr.jpg",awm:"img/awm.jpg",usp:"img/usp.jpg",deagle:"img/deagle.jpg",knife:"img/kerambit.jpg",gloves:"img/gloves.jpg"};
const CIMG={s1a:"img/s1a.jpg",s1b:"img/s1b.jpg",s2a:"img/s2a.jpg",s2b:"img/s2b.jpg",s3a:"img/s3a.jpg",s3b:"img/s3b.jpg",free:"img/free.jpg"};
function art(weap,kind,color){const f=WIMG[weap]||KIMG[kind];return f?`<img class="wimg" src="${f}">`:svg(kind,color);}
function artC(id,a){const f=CIMG[id];return f?`<img class="wimg" src="${f}">`:svgCase(a||"#29e0ff");}'''
html = html.replace(anchor, anchor + "\n" + maps_js, 1)

repls = [
 ('<div class="art">${art(c.items[c.items.length-1].kind)}</div>', '<div class="art">${artC(c.id,s.acc)}</div>'),
 ('<div class="art">${art(FREE_CASE.items[FREE_CASE.items.length-1].kind)}</div>', '<div class="art">${artC("free","#ffd700")}</div>'),
 ('<span class="avatar">${art(i.kind,i.c)}</span>', '<span class="avatar">${art(i.weap,i.kind,i.c)}</span>'),
 ('<div class="v">${art(it.kind,it.c)}</div>', '<div class="v">${art(it.weap,it.kind,it.c)}</div>'),
 ('<div class="av">${art(d.item.kind,d.item.c)}</div>', '<div class="av">${art(d.item.weap,d.item.kind,d.item.c)}</div>'),
 ('<div class="avatar">${art(x.kind,x.c||rTint(x.r))}</div>', '<div class="avatar">${art(x.weap,x.kind,x.c||rTint(x.r))}</div>'),
 ('${art(i.kind,i.c)}', '${art(i.weap,i.kind,i.c)}'),
]
for old, new in repls:
    c = html.count(old)
    assert c == 1, f"bad count {c} for {old[:45]!r}"
    html = html.replace(old, new, 1)

leftover_art_call_with_2_args = len(re.findall(r'\$\{art\([^,)]+,[^,)]+\)\}', html))
print("осталось art( x , y ) с 2 аргументами:", leftover_art_call_with_2_args)
assert not leftover_art_call_with_2_args

# проверка: базовые сущности на месте
for token in ["const WIMG={", 'const KIMG={', 'const CIMG={', "function art(", "function artC("]:
    assert token in html, token

open(P, "w", encoding="utf-8").write(html)
print("patched:", len(html))