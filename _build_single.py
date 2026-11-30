#!/usr/bin/env python3
# 把 index.html + app.css + data.js + app.js + assets 打包成可双击离线演示的单文件
import base64, pathlib, re

ROOT = pathlib.Path(__file__).resolve().parent
html = (ROOT / 'index.html').read_text(encoding='utf-8')
css = (ROOT / 'app.css').read_text(encoding='utf-8')
data = (ROOT / 'data.js').read_text(encoding='utf-8')
app = (ROOT / 'app.js').read_text(encoding='utf-8')
pages = (ROOT / 'app-pages.js').read_text(encoding='utf-8')

def b64(p):
    return 'data:image/png;base64,' + base64.b64encode((ROOT / p).read_bytes()).decode()

egret = b64('assets/egret.png')
logo = b64('assets/product-logo.png')
taihu = 'data:image/jpeg;base64,' + base64.b64encode((ROOT / 'assets/taihu.jpg').read_bytes()).decode()

# v7 字体内联：本地子集 woff2 → data URI，单文件离线也是 Figma 同款字体
for f in sorted((ROOT / 'assets/fonts').glob('*.woff2')):
    uri = 'data:font/woff2;base64,' + base64.b64encode(f.read_bytes()).decode()
    css = css.replace('assets/fonts/' + f.name, uri)

html = html.replace('<link rel="stylesheet" href="app.css">', '<style>\n' + css + '\n</style>')
html = html.replace('<script src="data.js"></script>', '<script>\n' + data + '\n</script>')
html = html.replace('<script src="app.js"></script>', '<script>\n' + app + '\n</script>')
html = html.replace('<script src="app-pages.js"></script>', '<script>\n' + pages + '\n</script>')
html = html.replace('assets/egret.png', egret).replace('assets/product-logo.png', logo).replace('assets/taihu.jpg', taihu)

assert '</script>' not in data and '</script>' not in app and '</script>' not in pages, 'JS 内含 </script>，需转义'
out = ROOT / '湖职一鹭同行_PC汇报优化版_单文件.html'
out.write_text(html, encoding='utf-8')
print('OK', out.name, round(out.stat().st_size / 1024), 'KB')