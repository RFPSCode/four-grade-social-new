"""守鐘人：依 docs/turnarounds 的 93 張三視圖重建 assets/models/*.glb。

用法（在專案根目錄）：
  python3 tools/models3d/build93.py                 # 全部 93 個
  python3 tools/models3d/build93.py --only me,giant # 只重做幾個
  python3 tools/models3d/audit.py assets/models     # 檢查：必須 FLAGGED 0

對照表是 docs/turnarounds/MANIFEST.csv（圖片 → .glb 檔名）。依資料夾分類：
  人物（01～03）→ 有骨架（Hips/Spine/Head/LegL/LegR/ArmL/ArmR），遊戲的紙偶動作直接轉骨頭
  魔王（04）    → 有骨架，動作用位移＋伸縮（不大角度旋轉）
  建築（05）    → 靜態，不綁骨架
  小怪（06～08）→ 有骨架（同魔王）
遊戲會依 bbox 自動縮放，所以這裡的身高只影響比例與骨架。
"""
import os, sys, csv, time, argparse
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from sheet import split_thirds
from recon import build, side_faces_left
from rig import export, export_static

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
SRC = os.path.join(ROOT, 'docs', 'turnarounds')
DST = os.path.join(ROOT, 'assets', 'models')

# 類別 → (glb 名稱前綴：決定骨架與動作規則, 身高, 體素解析度, 三角形, 貼圖)
KIND = {
    '01_core_characters':                 ('', 1.4, 200, 8000, 768),
    '02_tribal_folk_npcs':                ('', 1.4, 200, 8000, 768),
    '03_town_community_npcs':             ('', 1.4, 200, 8000, 768),
    '04_bosses':                          ('boss_', 2.6, 240, 10000, 1024),
    '05_buildings':                       (None, 3.0, 170, 3500, 768),
    '06_myth_monsters_ch1_ch3':           ('mob_', 1.0, 200, 6000, 768),
    '07_myth_monsters_ch3_ch5':           ('mob_', 1.0, 200, 6000, 768),
    '08_existing_general_elite_monsters': ('mob_', 1.0, 200, 6000, 768),
}
# 側視圖臉朝哪邊（True＝朝左）。自動判斷常常錯（白衣服、對稱的臉），錯了前後就會顛倒：
# 手上拿在前面的東西跑到背後、多長出鬼影。所以逐張看過後寫死：
#  - 01～07（新繪製 77 張）一律是「右側側面」（臉朝右）
#  - 08（專案既有 16 張）依實際圖片
SIDE_NEW = False
SIDE_OVERRIDE = {
    'blamefog': False, 'wallfog': False, 'crane': False,
    'ashcrow': True, 'muteowl': True, 'dozer': True, 'noonfog': True, 'glaremoth': True, 'sundial': True,
    'samefog': True, 'dimlantern': True, 'greymoon': True, 'forgetfog': True, 'stopgear': True,
    'pendulum': True, 'residue': True,
}
# 漂浮的怪（霧、蛾等）：模型離地多少（身高比例）；遊戲本身也會上下浮動，這裡維持 0
FLOAT = {}
# 幾乎全白、輪廓有缺口的物體：去背時把輪廓內全部補滿
SOLID = {'sundial', 'forgetfog'}
# 去背門檻（預設 10）：背景很乾淨的舊 3D 渲染圖可以更低
THR = {'sundial': 4, 'dozer': 6}
# 舊 3D 渲染截圖（底面灰色陰影會被誤判成地面陰影）：不做地面陰影排除
NOSHADOW = {'sundial', 'dozer'}
# 四足動物：用舊版雕刻（前視兩隻腳、側視四隻腳，新的配對規則會把腳弄丟）
LEGACY = {'dozer'}
# 盤繞／彎曲身體的怪（蛇、龍）：純視覺外殼＋開運算（見 recon.carve_hull）
HULL = {'beast': dict(open_r=4, round_r=2, blur=2.2)}
# 骨架覆寫：自動偵測會誤判的（蛇的盤圈被當成手腳）
RIG = {'beast': dict(legs=False, arms=False), 'yan': dict(arms=False, legsplit=False), 'tao': dict(legsplit=False), 'm1d': dict(legsplit=False), 'noonfog': dict(arms=False),
       'pendulum': dict(arms=False), 'residue': dict(legs=False, arms=False, head=False),
       'statue': dict(head=False), 'greymoon': dict(head=False, arms=False), 'stopgear': dict(arms=False), 'm2d': dict(arms=False)}


# 截面形狀（超橢圓指數）：人物、怪物用 2.0（接近橢圓，臉前面比較窄，側面圖的臉才不會貼到臉頰上）；建築用 2.4（方一點）

# 人物（01～03 類）：分部位建模（parts.py）。怪物、魔王：creature 模式（臉畫在身體上的不分頭、只有和身體分開的才算手）。
# 簷簷、小曆、燈燈、建築、純外殼（永晝鐘獸）、舊版雕刻（推土犬）維持整塊
PARTS_ON = os.environ.get('PARTS', '1') != '0'
NOPARTS = {'yan', 'li', 'deng'}

def main(only=None):
    only = set(only.split(',')) if only else None
    rows = list(csv.DictReader(open(os.path.join(SRC, 'MANIFEST.csv'), encoding='utf-8-sig')))
    t0 = time.time(); n = 0
    for r in rows:
        gid = r['GLB_File'][:-4]
        if only and gid not in only: continue
        pre, H, ny, tris, tex = KIND[r['Category']]
        _, V = split_thirds(os.path.join(SRC, r['Image_Path']), solid=gid in SOLID, thr=THR.get(gid, 10), shadow=gid not in NOSHADOW)
        nm = ('bldg_' if pre is None else pre) + gid
        M = build(V, H, name=nm, ny=ny, p=(2.4 if pre is None else 2.0), target_tris=tris, tex=tex, float_up=FLOAT.get(gid, 0),
                  side_left=SIDE_OVERRIDE.get(gid, None if r['Category'].startswith('08') else SIDE_NEW), legacy=gid in LEGACY, hull=HULL.get(gid),
                  legsplit=(RIG.get(gid) or {}).get('legsplit', True),
                  parts=(False if not PARTS_ON or gid in NOPARTS or pre is None or gid in HULL or gid in LEGACY else
                         (True if r['Category'][:2] in ('01', '02', '03') else 'creature')), rig_opt=RIG.get(gid))
        M['rig_opt'] = RIG.get(gid)
        out = os.path.join(DST, gid + '.glb')
        rep = export_static(M, out) if pre is None else export(M, out)
        n += 1
        print(f'{gid:18s} {r["Name_ZH"]:12s} side={SIDE_OVERRIDE.get(gid, "auto" if r["Category"].startswith("08") else "R")} {rep}', flush=True)
    print('done', n, 'models', round(time.time() - t0), 's')


if __name__ == '__main__':
    ap = argparse.ArgumentParser(); ap.add_argument('--only'); a = ap.parse_args()
    main(a.only)
