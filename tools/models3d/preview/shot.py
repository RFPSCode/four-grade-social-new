"""離線預覽：把幾個 .glb 從多個角度（可加動畫時間點）拍成一張對照圖，用來檢查臉、疊影、遮擋、動作。

用法：
  python3 shot.py <models 資料夾> <輸出.png> <id1,id2,...> [--kind chars] [--views 0:0.5,0.6:0.5,1.5708:0.5,2.6:0.5,3.1416:0.5]
                  [--anim Walk] [--t 0.17] [--normals]
  views：方位角(弧度，0＝正面、1.5708＝側面、3.1416＝背面):鏡頭仰角比例
  --normals：改用法線材質，檢查多邊形、階梯紋、破面
需要：pip install playwright；Chrome（或 playwright install chromium）。view.html 從 jsdelivr 載入 three.js；
在有 node_modules/three 的資料夾執行就自動改用本機 three.js（npm i three@0.160.0）。
"""
import argparse, asyncio, os, shutil, threading, http.server, socketserver, functools, tempfile
from playwright.async_api import async_playwright

ap = argparse.ArgumentParser()
ap.add_argument('models'); ap.add_argument('out'); ap.add_argument('ids')
ap.add_argument('--kind', default='chars'); ap.add_argument('--views', default='0:0.5,0.6:0.5,1.5708:0.5,2.6:0.5,3.1416:0.5')
ap.add_argument('--anim', default=''); ap.add_argument('--t', default='0.17'); ap.add_argument('--normals', action='store_true')
a = ap.parse_args()

root = tempfile.mkdtemp()
shutil.copy(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'view.html'), root)
os.symlink(os.path.abspath(a.models), os.path.join(root, 'm'))
if os.path.isdir('node_modules/three'):   # 有本機 three.js 就用本機（離線、網路受限時）
    os.symlink(os.path.abspath('node_modules'), os.path.join(root, 'node_modules'))
    vp = os.path.join(root, 'view.html'); t = open(vp, encoding='utf-8').read()
    t = t.replace('https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js', './node_modules/three/build/three.module.js')
    t = t.replace('https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/', './node_modules/three/examples/jsm/')
    open(vp, 'w', encoding='utf-8').write(t)
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *x): pass
H = functools.partial(Q, directory=root)
srv = socketserver.TCPServer(('127.0.0.1', 0), H); port = srv.server_address[1]
threading.Thread(target=srv.serve_forever, daemon=True).start()

files = ','.join(f'm/{a.kind}/{i}.glb' for i in a.ids.split(','))
n, k = len(a.ids.split(',')), len(a.views.split(','))
q = f'f={files}&v={a.views}' + (f'&a={a.anim}&t={a.t}' if a.anim else '') + ('&n=1' if a.normals else '')

async def main():
    async with async_playwright() as p:
        exe = shutil.which('google-chrome') or shutil.which('chromium')
        b = await p.chromium.launch(executable_path=exe, args=['--no-sandbox', '--use-gl=swiftshader', '--enable-unsafe-swiftshader'])
        pg = await b.new_page(viewport={'width': 260 * k, 'height': 300 * n})
        await pg.goto(f'http://127.0.0.1:{port}/view.html?{q}')
        await pg.wait_for_function('window.done===true', timeout=180000)
        await pg.screenshot(path=a.out); await b.close()
asyncio.run(main()); srv.shutdown(); print('saved', a.out)
