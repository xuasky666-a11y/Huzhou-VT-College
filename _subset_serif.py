# -*- coding: utf-8 -*-
"""v7 思源宋体子集化：Regular/Bold/Heavy 三档，用字表与普惠体一致。"""
import os
from fontTools.ttLib import TTFont
from fontTools.subset import Subsetter, Options

BASE = os.path.dirname(os.path.abspath(__file__))
with open(os.path.join(BASE, '_tmp_fonts', 'chars.txt'), encoding='utf-8') as fp:
    text = fp.read()
out_dir = os.path.join(BASE, 'assets', 'fonts')
for name, w in [('Regular', 400), ('Bold', 700), ('Heavy', 900)]:
    font = TTFont(os.path.join(BASE, '_tmp_fonts', 'package', 'SourceHanSerifSC-%s.otf' % name))
    opts = Options()
    opts.layout_features = ['*']
    opts.name_IDs = ['*']
    opts.name_legacy = True
    opts.name_languages = ['*']
    opts.notdef_outline = True
    opts.desubroutinize = True
    sub = Subsetter(options=opts)
    sub.populate(text=text)
    sub.subset(font)
    font.flavor = 'woff2'
    out = os.path.join(out_dir, 'source-han-serif-sc-%d.woff2' % w)
    font.save(out)
    print('%s -> %d KB' % (name, os.path.getsize(out) // 1024))