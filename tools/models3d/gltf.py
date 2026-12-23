"""極簡 glTF 2.0 二進位（.glb）寫出器：網格、貼圖、蒙皮、節點動畫。"""
import json, struct, numpy as np

class GLB:
    def __init__(self):
        self.bin = bytearray()
        self.j = {"asset": {"version": "2.0", "generator": "campus-safety tools/models3d"}, "scene": 0,
                  "scenes": [{"nodes": []}], "nodes": [], "meshes": [], "accessors": [], "bufferViews": [],
                  "buffers": [], "materials": [], "textures": [], "images": [], "samplers": [], "skins": [], "animations": []}

    def _view(self, data, target=None):
        while len(self.bin) % 4: self.bin.append(0)
        off = len(self.bin); self.bin += data
        bv = {"buffer": 0, "byteOffset": off, "byteLength": len(data)}
        if target: bv["target"] = target
        self.j["bufferViews"].append(bv); return len(self.j["bufferViews"]) - 1

    def acc(self, arr, kind, target=None, minmax=False, normalized=False):
        arr = np.ascontiguousarray(arr)
        ct = {np.dtype('float32'): 5126, np.dtype('uint32'): 5125, np.dtype('uint16'): 5123, np.dtype('uint8'): 5121}[arr.dtype]
        bv = self._view(arr.tobytes(), target)
        a = {"bufferView": bv, "componentType": ct, "count": int(arr.shape[0]), "type": kind}
        if normalized: a["normalized"] = True
        if minmax:
            a["min"] = [float(v) for v in np.atleast_1d(arr.min(0))]; a["max"] = [float(v) for v in np.atleast_1d(arr.max(0))]
        self.j["accessors"].append(a); return len(self.j["accessors"]) - 1

    def image(self, jpg_bytes, mime="image/jpeg"):
        bv = self._view(jpg_bytes)
        self.j["images"].append({"bufferView": bv, "mimeType": mime})
        if not self.j["samplers"]:
            self.j["samplers"].append({"magFilter": 9729, "minFilter": 9987, "wrapS": 33071, "wrapT": 33071})
        self.j["textures"].append({"sampler": 0, "source": len(self.j["images"]) - 1})
        return len(self.j["textures"]) - 1

    def material(self, tex, name="mat", double=False):
        m = {"name": name, "pbrMetallicRoughness": {"baseColorTexture": {"index": tex}, "metallicFactor": 0.0, "roughnessFactor": 0.92}}
        if double: m["doubleSided"] = True
        self.j["materials"].append(m); return len(self.j["materials"]) - 1

    def node(self, **kw):
        self.j["nodes"].append({k: v for k, v in kw.items() if v is not None}); return len(self.j["nodes"]) - 1

    def mesh(self, P, N, UV, F, mat, joints=None, weights=None, name="mesh", extra_uv=(), extra_attrs=None, extra_float=None):
        attrs = {"POSITION": self.acc(P.astype(np.float32), "VEC3", 34962, True),
                 "NORMAL": self.acc(N.astype(np.float32), "VEC3", 34962),
                 "TEXCOORD_0": self.acc(UV.astype(np.float32), "VEC2", 34962)}
        for i, uv in enumerate(extra_uv):
            attrs["TEXCOORD_%d" % (i + 1)] = self.acc(uv.astype(np.float32), "VEC2", 34962)
        for nm, arr in (extra_attrs or {}).items():   # 自訂屬性（名稱以 _ 開頭），uint8 正規化
            attrs[nm] = self.acc(arr.astype(np.uint8), "VEC4", 34962, normalized=True)
        for nm, arr in (extra_float or {}).items():   # 自訂屬性（VEC4，0～1）：五視圖的八組 UV，存成 uint16 正規化省一半大小
            attrs[nm] = self.acc(np.round(np.clip(arr, 0, 1) * 65535).astype(np.uint16), "VEC4", 34962, normalized=True)
        if joints is not None:
            attrs["JOINTS_0"] = self.acc(joints.astype(np.uint8), "VEC4", 34962)
            w8 = np.round(weights / np.maximum(weights.sum(1, keepdims=True), 1e-9) * 255).astype(np.int32)
            w8[:, 0] += 255 - w8.sum(1)  # 總和剛好 255
            attrs["WEIGHTS_0"] = self.acc(np.clip(w8, 0, 255).astype(np.uint8), "VEC4", 34962, normalized=True)
        idx = F.astype(np.uint16 if P.shape[0] < 65536 else np.uint32).ravel()
        prim = {"attributes": attrs, "indices": self.acc(idx, "SCALAR", 34963), "material": mat}
        self.j["meshes"].append({"name": name, "primitives": [prim]}); return len(self.j["meshes"]) - 1

    def skin(self, joints, ibm, skeleton=None):
        s = {"joints": joints, "inverseBindMatrices": self.acc(ibm.astype(np.float32).reshape(-1, 16), "MAT4")}
        if skeleton is not None: s["skeleton"] = skeleton
        self.j["skins"].append(s); return len(self.j["skins"]) - 1

    def animation(self, name, tracks):
        """tracks: [(node, 'rotation'|'translation'|'scale', times(n,), values(n,k))]"""
        samplers, channels = [], []
        for node, path, t, v in tracks:
            ti = self.acc(np.asarray(t, np.float32), "SCALAR", minmax=True)
            vi = self.acc(np.asarray(v, np.float32), {3: "VEC3", 4: "VEC4"}[np.asarray(v).shape[1]])
            samplers.append({"input": ti, "output": vi, "interpolation": "LINEAR"})
            channels.append({"sampler": len(samplers) - 1, "target": {"node": node, "path": path}})
        self.j["animations"].append({"name": name, "samplers": samplers, "channels": channels})

    def write(self, path):
        for k in ("skins", "animations", "textures", "images", "samplers", "materials"):
            if not self.j[k]: del self.j[k]
        while len(self.bin) % 4: self.bin.append(0)
        self.j["buffers"] = [{"byteLength": len(self.bin)}]
        js = json.dumps(self.j, separators=(",", ":"), ensure_ascii=False).encode()
        while len(js) % 4: js += b" "
        out = struct.pack("<III", 0x46546C67, 2, 12 + 8 + len(js) + 8 + len(self.bin))
        out += struct.pack("<II", len(js), 0x4E4F534A) + js + struct.pack("<II", len(self.bin), 0x004E4942) + bytes(self.bin)
        open(path, "wb").write(out)
        return len(out)
