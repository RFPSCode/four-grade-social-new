import json,struct,glob,numpy as np,collections
def load(path):
    b=open(path,'rb').read(); jl=struct.unpack('<I',b[12:16])[0]; J=json.loads(b[20:20+jl]); bin_=b[20+jl+8:]
    def acc(i):
        a=J['accessors'][i]; bv=J['bufferViews'][a['bufferView']]; dt={5126:np.float32,5125:np.uint32,5123:np.uint16,5121:np.uint8}[a['componentType']]
        n={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}[a['type']]
        return np.frombuffer(bin_,dt,a['count']*n,bv.get('byteOffset',0)+a.get('byteOffset',0)).reshape(a['count'],n)
    pr=J['meshes'][0]['primitives'][0]
    P=acc(pr['attributes']['POSITION']).astype(float); F=acc(pr['indices']).reshape(-1,3).astype(int)
    return J,P,F,pr
bad=[]
for f in sorted(glob.glob((__import__('sys').argv[1] if len(__import__('sys').argv) > 1 else 'models') + '/*/*.glb')):
    J,P,F,pr=load(f)
    v0,v1,v2=P[F[:,0]],P[F[:,1]],P[F[:,2]]
    vol=np.einsum('ij,ij->i',v0,np.cross(v1,v2)).sum()/6
    e=np.sort(np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]]),1)
    # 合併相同位置的頂點（UV 接縫會複製頂點）
    key=np.round(P,5); _,inv=np.unique(key,axis=0,return_inverse=True); inv=inv.ravel()
    e2=np.sort(inv[np.concatenate([F[:,[0,1]],F[:,[1,2]],F[:,[2,0]]])],1)
    cnt=collections.Counter(map(tuple,e2)); boundary=sum(1 for c in cnt.values() if c==1)
    area=np.linalg.norm(np.cross(v1-v0,v2-v0),axis=1)/2; degen=(area<1e-10).sum()
    m=J['materials'][0]; alpha=m.get('alphaMode','OPAQUE'); ds=m.get('doubleSided',False)
    flag = vol<=0 or boundary>0 or alpha!='OPAQUE'
    if flag: bad.append(f)
    print(f"{f:36s} vol={vol:+.4f} boundary={boundary:4d} degen={degen:3d} alpha={alpha} double={ds} uvsets={sum(k.startswith('TEXCOORD') for k in pr['attributes'])}")
print('FLAGGED',len(bad),bad[:20])
