"""用五視圖（docs/turnarounds5）重建全部 93 個模型：python3 tools/models3d/build_five.py [id,id,...]
每個模型印出：哪幾張圖被判定為沒鏡像而翻回、五個角度的剪影吻合度（IoU）。"""
import sys,os,csv,time
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
import build93 as B
from five import build5
from skeletons import SK as SKEL  # bonemesh.py 的人物
from creatures import CR as CREA  # creaturemesh.py 的魔王、小怪
from rig import export, export_static
SRC5=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','..','docs','turnarounds5')
rows=list(csv.DictReader(open(os.path.join(SRC5,'MANIFEST.csv'),encoding='utf-8-sig')))
only=set(sys.argv[1].split(',')) if len(sys.argv)>1 else None
for r in rows:
    gid=r['GLB_File'][:-4]
    if only and gid not in only: continue
    if gid in SKEL or gid in CREA: continue   # 人形人物改由 bonemesh.py（先骨架再多邊形）建立
    pre,H,ny,tris,tex=[v for k,v in B.KIND.items() if k[:2]==r['Category'][:2]][0]
    nm=('bldg_' if pre is None else pre)+gid
    parts=None if pre is None else ('human' if r['Category'][:2] in ('01','02','03') and gid not in B.NOPARTS else 'creature')
    t=time.time()
    M=build5(os.path.join(SRC5,r['Image_Path']),H,nm,ny=ny,target_tris=tris,tex=tex,float_up=B.FLOAT.get(gid,0),parts=parts,rig_opt=B.RIG.get(gid),
             thr=B.THR.get(gid,10),solid=gid in B.SOLID,shadow=gid not in B.NOSHADOW)
    M['rig_opt']=B.RIG.get(gid)
    out=os.path.join(B.DST,gid+'.glb')
    rep=export_static(M,out) if pre is None else export(M,out)
    print(gid,'flipped',M['flipped'],'iou',' '.join('%.3f'%x for x in M['sil_iou']),'atlas',M['atlas'].shape,'%.1fs'%(time.time()-t),rep,flush=True)
