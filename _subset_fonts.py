# -*- coding: utf-8 -*-
"""v7 字体子集化：从项目源文件提取全部用字，把 Alibaba PuHuiTi 3.0 五档 TTF 子集为 woff2 自托管。"""
import os, sys
from fontTools.ttLib import TTFont
from fontTools.subset import Subsetter, Options

BASE = os.path.dirname(os.path.abspath(__file__))
SRC = ['index.html', 'data.js', 'app.js', 'app-pages.js', 'app.css', 'd2d.css', 'd2d-pages.js']
chars = set()
for f in SRC:
    with open(os.path.join(BASE, f), encoding='utf-8') as fp:
        chars |= set(fp.read())
# 基础 ASCII + 常用标点 + 全角区，保证动态输入的基本覆盖
chars |= set(chr(c) for c in range(0x20, 0x7F))
chars |= set('·—–…“”‘’「」『』《》〈〉【】〔〕（）％‰℃①②③④⑤⑥⑦⑧⑨⑩±×÷√≈≠≤≥∞')
chars |= set(chr(c) for c in range(0x3000, 0x3040))
chars |= set(chr(c) for c in range(0xFF00, 0xFFF0))
chars = {c for c in chars if ord(c) >= 0x20 and not (0xD800 <= ord(c) <= 0xDFFF)}
text = ''.join(sorted(chars))
with open(os.path.join(BASE, '_tmp_fonts', 'chars.txt'), 'w', encoding='utf-8') as fp:
    fp.write(text)
print('unique chars:', len(chars))

WEIGHTS = [('45-Light', 300), ('55-Regular', 400), ('65-Medium', 500), ('75-SemiBold', 600), ('85-Bold', 700), ('105-Heavy', 900)]
out_dir = os.path.join(BASE, 'assets', 'fonts')
os.makedirs(out_dir, exist_ok=True)
for name, w in WEIGHTS:
    src = os.path.join(BASE, '_tmp_fonts', name + '.ttf')
    font = TTFont(src)
    cmap = font.getBestCmap()
    have = sum(1 for c in chars if ord(c) in cmap)
    opts = Options()
    opts.layout_features = ['*']
    opts.name_IDs = ['*']
    opts.name_legacy = True
    opts.name_languages = ['*']
    opts.notdef_outline = True
    opts.recalc_bounds = True
    opts.drop_tables = []
    sub = Subsetter(options=opts)
    sub.populate(text=text)
    sub.subset(font)
    font.flavor = 'woff2'
    out = os.path.join(out_dir, 'puhuiti3-%d.woff2' % w)
    font.save(out)
    print('%s -> %d KB (覆盖 %d/%d 字)' % (name, os.path.getsize(out) // 1024, have, len(chars)))