#!/usr/bin/env python3
"""守鐘人：組建工具

把 src/ 底下依類別分資料夾的原始碼，組成 GitHub Pages 直接能用的檔案：
  game/game.js          所有程式（依檔名前面的編號排序串接）
  game/game.css         畫面樣式
  game/lib/three.min.js 3D 函式庫
  game/data/bank.js     題庫（1178 題）
  index.html            學生版入口（有填 config.js 的後端網址＝連線版；沒填＝單機版）
  teacher.html          教師測試台（單機，所有章節地點一覽）
  act1.html             第一幕測試版（單機）

用法：
  python3 tools/build.py          一般組建
  python3 tools/build.py --min    壓縮程式（上線用，需要 Node.js：npx terser）
  python3 tools/build.py --release "版本名稱"   推送更新前用：版本號 +1、日期填今天，顯示在登入畫面
"""
import datetime, glob, hashlib, json, os, re, subprocess, sys, tempfile

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = os.path.join(ROOT, 'src')
GAME = os.path.join(ROOT, 'game')


def read(p):
    return open(p, encoding='utf8').read()


def write(p, s):
    os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, 'w', encoding='utf8').write(s)


# 1) 程式：src/<類別>/<編號>_<名稱>.js，依檔名排序（編號決定載入順序）
mods = sorted(glob.glob(os.path.join(SRC, '*', '[0-9][0-9]*.js')), key=os.path.basename)
code = 'window.YG_MPX=window.YG_MPX||{};\n'
for m in mods:
    code += f'\n// ==== {os.path.relpath(m, SRC)} ====\n' + read(m) + '\n'
if '--min' in sys.argv:
    tmp = os.path.join(tempfile.gettempdir(), '_ygame.js')
    write(tmp, code)
    npx = 'npx.cmd' if os.name == 'nt' else 'npx'
    subprocess.run([npx, '--yes', 'terser', tmp, '-c', '-m', '-o', tmp + '.min'], check=True)
    code = read(tmp + '.min')
_h = hashlib.sha1()
for _f in sorted(glob.glob(os.path.join(os.path.dirname(SRC), 'assets', 'models', '*.glb'))): _h.update(open(_f, 'rb').read())
code = code.replace('__MODELVER__', _h.hexdigest()[:8])      # 模型有改，網址就變，瀏覽器不會用到舊檔
write(os.path.join(GAME, 'game.js'), code)
write(os.path.join(GAME, 'game.css'), read(os.path.join(SRC, 'shell', 'style.css')))
write(os.path.join(GAME, 'lib', 'three.min.js'), read(os.path.join(SRC, 'shell', 'three.min.js')))
write(os.path.join(GAME, 'data', 'bank.js'), read(os.path.join(SRC, 'data', 'bank.js')))

# 版本名稱與修正日期：寫在 version.json，顯示在登入畫面最下面。
# 每次要推送更新前：python3 tools/build.py --release "這次改了什麼"（版本號自動 +0.01，日期自動填今天）
VP = os.path.join(ROOT, 'version.json')
info = json.load(open(VP, encoding='utf8'))
if '--release' in sys.argv:
    a, b = info['no'].split('.')
    tw = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=8)))
    info = {'no': f'{a}.{int(b) + 1}', 'name': sys.argv[sys.argv.index('--release') + 1], 'date': tw.strftime('%Y/%m/%d')}
    write(VP, json.dumps(info, ensure_ascii=False, indent=1) + '\n')

# 2) 入口頁：同一份程式，用不同旗標開啟不同版本
# 題庫也算進去：只改題庫時網址也會變，瀏覽器才不會用到舊題庫
ver = hashlib.sha1((code + read(os.path.join(SRC, 'shell', 'style.css')) + read(os.path.join(SRC, 'data', 'bank.js'))).encode()).hexdigest()[:8]
head = read(os.path.join(SRC, 'shell', 'head.html')).strip()
body = read(os.path.join(SRC, 'shell', 'body.html')).replace('</body>', '').replace('</html>', '').strip()
body = body.replace('__APPVER__', f"{info['no']}「{info['name']}」　{info['date']} 修正")
if '<body' not in body:
    body = '<body>\n' + body


def page(name, flags, title_suffix=''):
    h = head.replace('</title>', title_suffix + '</title>') if title_suffix else head
    html = (h + f'\n<link rel="stylesheet" href="game/game.css?v={ver}">\n</head>\n' + body +
            '\n<script src="config.js"></script>'
            f'\n<script>window.YG_PACKED=1;{flags}</script>'
            f'\n<script src="game/lib/three.min.js"></script>'
            f'\n<script src="game/data/bank.js?v={ver}"></script>'
            f'\n<script src="game/game.js?v={ver}"></script>\n</body>\n</html>\n')
    write(os.path.join(ROOT, name), html)
    print(f'{name:14s} {len(html):>8d} bytes')


page('index.html', 'window.YG_BUILD=(window.CLOUD_API_URL||/[?&]api=/.test(location.search))?"cloud":"offline";')
page('teacher.html', 'window.YG_BUILD="offline";window.YG_TEACHER=1;', '・教師測試台')
page('act1.html', 'window.YG_BUILD="offline";window.YG_TEACHER=1;window.YG_ACT1=1;', '・第一幕測試版')
print(f'game/game.js   {len(code):>8d} bytes  （{len(mods)} 個程式檔，版本 {ver}）')
