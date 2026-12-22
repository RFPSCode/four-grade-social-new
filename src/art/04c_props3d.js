// 場景道具 3D 化：把原本的 2D 紙片道具（樹、田、圍籬、路燈、招牌、廟宇…）換成有手繪紙感貼圖的 3D 模型。
// 原本的紙片仍保留當備援（Props3D.has(kind) 為 false 就照舊畫紙片）。
// 座標：底部中心在原點、正面朝 +z（鏡頭方向）。build(kind) 回傳 {parts:[{geo,mat}], w, h}，w/h 是參考大小，
// 擺放時依呼叫的 w/h 等比縮放。
const Props3D = (() => {
 const T = () => window.THREE;
 const texCache = {},
  matCache = {},
  protoCache = {};

 // ---------- 貼圖：紙纖維手繪感 ----------
 function rnd(seed) {
  let s = seed >>> 0 || 1;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
 }
 function fibers(c, w, h, r, a) {
  c.save();
  c.globalAlpha = a || 0.16;
  for (let i = 0; i < (w * h) / 90; i++) {
   const x = r() * w,
    y = r() * h,
    l = 2 + r() * 6,
    an = r() * Math.PI;
   c.strokeStyle = r() < 0.5 ? "#ffffff" : "#000000";
   c.lineWidth = 0.6;
   c.beginPath();
   c.moveTo(x, y);
   c.lineTo(x + Math.cos(an) * l, y + Math.sin(an) * l);
   c.stroke();
  }
  c.restore();
 }
 function dabs(c, w, h, r, cols, n, rmin, rmax, sy) {
  for (let i = 0; i < n; i++) {
   c.fillStyle = cols[(r() * cols.length) | 0];
   const x = r() * w,
    y = r() * h,
    rr = rmin + r() * (rmax - rmin);
   c.beginPath();
   c.ellipse(x, y, rr, rr * (sy || 0.6), r() * Math.PI, 0, 7);
   c.fill();
  }
 }
 const TEX = {
  wood: (c, w, h, r) => {
   c.fillStyle = "#8d5c36";
   c.fillRect(0, 0, w, h);
   for (let i = 0; i < 40; i++) {
    c.strokeStyle = ["#6e4426", "#a06c42", "#7a4d2c", "#b07b4e"][i % 4];
    c.lineWidth = 1 + r() * 2;
    const y = r() * h;
    c.beginPath();
    c.moveTo(0, y);
    for (let x = 0; x <= w; x += 16) c.lineTo(x, y + Math.sin(x * 0.05 + i) * 2);
    c.stroke();
   }
  },
  woodLight: (c, w, h, r) => {
   c.fillStyle = "#c08a55";
   c.fillRect(0, 0, w, h);
   for (let i = 0; i < 30; i++) {
    c.strokeStyle = ["#a87444", "#d2a06a", "#b07c4a"][i % 3];
    c.lineWidth = 1 + r() * 2;
    const y = r() * h;
    c.beginPath();
    c.moveTo(0, y);
    c.lineTo(w, y + (r() - 0.5) * 6);
    c.stroke();
   }
  },
  bark: (c, w, h, r) => {
   c.fillStyle = "#6f4a2c";
   c.fillRect(0, 0, w, h);
   for (let i = 0; i < 60; i++) {
    c.strokeStyle = ["#553722", "#86603a", "#4a301c"][i % 3];
    c.lineWidth = 1 + r() * 2.5;
    const x = r() * w;
    c.beginPath();
    c.moveTo(x, 0);
    c.lineTo(x + (r() - 0.5) * 8, h);
    c.stroke();
   }
  },
  leaf: (c, w, h, r) => {
   c.fillStyle = "#4c9638";
   c.fillRect(0, 0, w, h);
   dabs(c, w, h, r, ["#3b7a2c", "#5aa843", "#6dbb4c", "#2f6a26", "#80c95a"], 260, 4, 10, 0.55);
   dabs(c, w, h, r, ["#a6dc72", "#c4ec8a"], 40, 2, 5, 0.5);
  },
  pine: (c, w, h, r) => {
   c.fillStyle = "#2e6a46";
   c.fillRect(0, 0, w, h);
   for (let i = 0; i < 300; i++) {
    c.strokeStyle = ["#3f8a5a", "#24563a", "#4f9d68", "#1d4730"][i % 4];
    c.lineWidth = 1.5;
    const x = r() * w,
     y = r() * h;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x + (r() - 0.5) * 6, y + 6 + r() * 6);
    c.stroke();
   }
  },
  stone: (c, w, h, r) => {
   c.fillStyle = "#a49d91";
   c.fillRect(0, 0, w, h);
   dabs(c, w, h, r, ["#b8b1a5", "#8f887c", "#c6bfb2", "#968f83"], 120, 6, 16, 0.8);
   c.strokeStyle = "rgba(70,60,50,.35)";
   for (let i = 0; i < 8; i++) {
    c.beginPath();
    let x = r() * w,
     y = r() * h;
    c.moveTo(x, y);
    for (let k = 0; k < 4; k++) c.lineTo((x += (r() - 0.5) * 20), (y += r() * 10));
    c.stroke();
   }
  },
  rockPurple: (c, w, h, r) => {
   c.fillStyle = "#5e4b6e";
   c.fillRect(0, 0, w, h);
   dabs(c, w, h, r, ["#6f5a80", "#4d3c5c", "#7d6990", "#433453"], 120, 6, 16, 0.8);
  },
  brick: (c, w, h, r) => {
   c.fillStyle = "#e0cfb0";
   c.fillRect(0, 0, w, h);
   const bh = h / 8,
    bw = w / 3;
   for (let j = 0; j < 8; j++)
    for (let i = -1; i < 4; i++) {
     c.fillStyle = ["#a84a34", "#b9573c", "#963f2c"][(i + j * 2 + 9) % 3];
     c.fillRect(i * bw + (j % 2 ? bw / 2 : 0) + 2, j * bh + 2, bw - 4, bh - 4);
    }
  },
  plaster: (c, w, h, r) => {
   c.fillStyle = "#efe3c8";
   c.fillRect(0, 0, w, h);
   dabs(c, w, h, r, ["#e6d7b9", "#f6ecd6", "#e2d2b2"], 80, 6, 14, 0.7);
  },
  roofRed: (c, w, h, r) => {
   c.fillStyle = "#d35a3a";
   c.fillRect(0, 0, w, h);
   for (let j = 0; j < 10; j++) {
    c.fillStyle = j % 2 ? "#bf4a2e" : "#e06a44";
    c.fillRect(0, (j * h) / 10, w, h / 22);
   }
   for (let i = 0; i < 16; i++) {
    c.fillStyle = "rgba(120,30,20,.25)";
    c.fillRect((i * w) / 16, 0, 2, h);
   }
  },
  roofSlate: (c, w, h, r) => {
   c.fillStyle = "#5f5c58";
   c.fillRect(0, 0, w, h);
   for (let j = 0; j < 10; j++) {
    c.fillStyle = j % 2 ? "#4f4c49" : "#6c6964";
    c.fillRect(0, (j * h) / 10, w, h / 24);
   }
  },
  roofBrown: (c, w, h, r) => {
   c.fillStyle = "#7d4a30";
   c.fillRect(0, 0, w, h);
   for (let j = 0; j < 10; j++) {
    c.fillStyle = j % 2 ? "#6a3d26" : "#8e5739";
    c.fillRect(0, (j * h) / 10, w, h / 24);
   }
  },
  roofBlue: (c, w, h, r) => {
   c.fillStyle = "#4f6a9e";
   c.fillRect(0, 0, w, h);
   for (let j = 0; j < 10; j++) {
    c.fillStyle = j % 2 ? "#405a8a" : "#5f7cb0";
    c.fillRect(0, (j * h) / 10, w, h / 24);
   }
  },
  wheat: (c, w, h, r) => {
   c.fillStyle = "#d9b24c";
   c.fillRect(0, 0, w, h);
   dabs(c, w, h, r, ["#c79a34", "#e9c868", "#b8872a"], 90, 3, 7, 0.5);
  },
  grass: (c, w, h, r) => {
   const g = c.createLinearGradient(0, h, 0, 0);
   g.addColorStop(0, "#3c7d2e");
   g.addColorStop(1, "#8fd062");
   c.fillStyle = g;
   c.fillRect(0, 0, w, h);
   for (let i = 0; i < 20; i++) {
    c.strokeStyle = "rgba(40,90,30,.4)";
    c.beginPath();
    c.moveTo(w / 2, 0);
    c.lineTo(w / 2 + (r() - 0.5) * 4, h);
    c.stroke();
   }
  },
  paint: (c, w, h, r) => {
   c.fillStyle = "#ffffff";
   c.fillRect(0, 0, w, h);
   dabs(c, w, h, r, ["#f2f2f2", "#e8e8e8", "#fafafa"], 60, 6, 14, 0.7);
  },
  lanternPaper: (c, w, h, r) => {
   const g = c.createLinearGradient(0, 0, w, 0);
   g.addColorStop(0, "#a8261c");
   g.addColorStop(0.5, "#ff7a4a");
   g.addColorStop(1, "#a8261c");
   c.fillStyle = g;
   c.fillRect(0, 0, w, h);
   for (let i = 0; i < 8; i++) {
    c.fillStyle = "rgba(110,20,10,.45)";
    c.fillRect((i * w) / 8, 0, 2, h);
   }
  },
  cloth: (c, w, h, r) => {
   c.fillStyle = "#f6efe2";
   c.fillRect(0, 0, w, h);
   c.fillStyle = "#c8323a";
   for (let j = 0; j < 4; j++)
    for (let i = 0; i < 4; i++) {
     const x = (i + 0.5 + (j % 2) * 0.5) * (w / 4),
      y = (j + 0.5) * (h / 4),
      s = w / 12;
     c.beginPath();
     c.moveTo(x, y - s);
     c.lineTo(x + s, y);
     c.lineTo(x, y + s);
     c.lineTo(x - s, y);
     c.fill();
    }
  },
 };
 function tex(key) {
  if (texCache[key]) return texCache[key];
  const s = 128,
   cv = document.createElement("canvas");
  cv.width = cv.height = s;
  const c = cv.getContext("2d"),
   r = rnd(key.length * 977 + key.charCodeAt(0) * 13);
  (TEX[key] || TEX.paint)(c, s, s, r);
  fibers(c, s, s, r, 0.14);
  const t = new (T().CanvasTexture)(cv);
  t.wrapS = t.wrapT = T().RepeatWrapping;
  t.encoding = T().sRGBEncoding;
  t.anisotropy = 4;
  return (texCache[key] = t);
 }
 // 材質：key = 貼圖名；opt.color 調色、opt.emi 自發光、opt.basic 不受光、opt.ds 雙面
 function mat(key, opt) {
  opt = opt || {};
  const ck = key + "|" + JSON.stringify(opt);
  if (matCache[ck]) return matCache[ck];
  const THREE = T();
  const p = { map: key === "none" ? null : tex(key), vertexColors: !0 };
  if (opt.color != null) p.color = new THREE.Color(opt.color);
  if (opt.ds) p.side = THREE.DoubleSide;
  let m;
  if (opt.basic) m = new THREE.MeshBasicMaterial(p);
  else {
   if (opt.emi != null) ((p.emissive = new THREE.Color(opt.emi)), (p.emissiveIntensity = opt.ei || 1));
   m = new THREE.MeshLambertMaterial(p);
  }
  return (matCache[ck] = m);
 }
 // 原圖裁切貼片（保留原設計的文字、圖案）
 function cropCanvas(kind, box) {
  const ck = "crop_" + kind + box.join(",");
  if (texCache[ck]) return texCache[ck];
  const src = Tiles.PROPS[kind](),
   W = src.width,
   H = src.height,
   x0 = Math.round(box[0] * W),
   y0 = Math.round(box[1] * H),
   w = Math.max(1, Math.round((box[2] - box[0]) * W)),
   h = Math.max(1, Math.round((box[3] - box[1]) * H)),
   cv = document.createElement("canvas");
  cv.width = w;
  cv.height = h;
  cv.getContext("2d").drawImage(src, x0, y0, w, h, 0, 0, w, h);
  const t = new (T().CanvasTexture)(cv);
  t.encoding = T().sRGBEncoding;
  t.anisotropy = 4;
  return (texCache[ck] = t);
 }
 // 自動找出招牌板子的範圍（不透明寬度 > 60% 的列）
 function boardBox(kind) {
  const src = Tiles.PROPS[kind](),
   W = src.width,
   H = src.height,
   d = src.getContext("2d").getImageData(0, 0, W, H).data;
  let y0 = -1,
   y1 = -1,
   x0 = W,
   x1 = 0;
  for (let y = 0; y < H; y++) {
   let n = 0,
    a = W,
    b = 0;
   for (let x = 0; x < W; x++)
    if (d[(y * W + x) * 4 + 3] > 128) (n++, (a = Math.min(a, x)), (b = Math.max(b, x)));
   if (n > W * 0.45) {
    if (y0 < 0) y0 = y;
    y1 = y;
    x0 = Math.min(x0, a);
    x1 = Math.max(x1, b);
   }
  }
  if (y0 < 0) return [0, 0, 1, 1];
  return [x0 / W, y0 / H, (x1 + 1) / W, (y1 + 1) / H];
 }
 function decalMat(kind, box) {
  const ck = "decal|" + kind + box.join(",");
  if (matCache[ck]) return matCache[ck];
  return (matCache[ck] = new (T().MeshLambertMaterial)({ map: cropCanvas(kind, box), alphaTest: 0.5, vertexColors: !0 }));
 }

 // ---------- 幾何小工具 ----------
 function X(geo, o) {
  const THREE = T();
  o = o || {};
  const m = new THREE.Matrix4(),
   q = new THREE.Quaternion().setFromEuler(new THREE.Euler(...(o.r || [0, 0, 0]), "YXZ"));
  m.compose(new THREE.Vector3(...(o.p || [0, 0, 0])), q, new THREE.Vector3(...(o.s || [1, 1, 1])));
  geo.applyMatrix4(m);
  if (o.uv) {
   const uv = geo.attributes.uv;
   for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * o.uv[0], uv.getY(i) * o.uv[1]);
  }
  return geo;
 }
 function noisy(geo, amp, seed) {
  const p = geo.attributes.position,
   v = new (T().Vector3)();
  for (let i = 0; i < p.count; i++) {
   v.fromBufferAttribute(p, i);
   const n = Math.sin(v.x * 7.1 + seed) * Math.cos(v.y * 6.3 + seed * 2) + Math.sin(v.z * 8.7 - seed) * 0.6;
   v.multiplyScalar(1 + amp * n);
   p.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  return geo;
 }
 function shade(geo, lo, hi, y0, y1) {
  const p = geo.attributes.position,
   n = p.count,
   col = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
   const t = y1 > y0 ? Math.min(1, Math.max(0, (p.getY(i) - y0) / (y1 - y0))) : 1,
    k = lo + (hi - lo) * t;
   col[i * 3] = col[i * 3 + 1] = col[i * 3 + 2] = k;
  }
  geo.setAttribute("color", new (T().BufferAttribute)(col, 3));
  return geo;
 }
 const G = {
  box: (w, h, d) => new (T().BoxGeometry)(w, h, d),
  cyl: (rt, rb, h, s) => new (T().CylinderGeometry)(rt, rb, h, s || 8),
  cone: (r, h, s) => new (T().ConeGeometry)(r, h, s || 8),
  ball: (r, d) => new (T().IcosahedronGeometry)(r, d == null ? 1 : d),
  sph: (r, ws, hs) => new (T().SphereGeometry)(r, ws || 10, hs || 8),
  plane: (w, h, sx, sy) => new (T().PlaneGeometry)(w, h, sx || 1, sy || 1),
  torus: (r, t, rs, ts, arc) => new (T().TorusGeometry)(r, t, rs || 6, ts || 16, arc || Math.PI * 2),
  lathe: (pts, s) => new (T().LatheGeometry)(pts.map(([x, y]) => new (T().Vector2)(x, y)), s || 12),
  dodec: (r) => new (T().DodecahedronGeometry)(r, 0),
 };
 // 四角錐台屋頂（寬 w、深 d、底高 y、高 h、頂部比例 k）
 function hipRoof(w, d, y, h, k) {
  const g = G.cyl(0.7071 * k, 0.7071, h, 4);
  g.rotateY(Math.PI / 4);
  return X(g, { p: [0, y + h / 2, 0], s: [w, 1, d], uv: [3, 1] });
 }
 // 人字屋頂：屋脊沿 axis（"x" 或 "z"）
 function gable(w, d, y, h, axis) {
  const g = G.cyl(1, 1, 1, 3);
  g.rotateX(-Math.PI / 2);
  if (axis === "z") return X(g, { p: [0, y + h / 3, 0], s: [w / 1.732, h / 1.5, d], uv: [3, 2] });
  X(g, { s: [d / 1.732, h / 1.5, w], uv: [3, 2] });
  g.rotateY(Math.PI / 2);
  return X(g, { p: [0, y + h / 3, 0] });
 }

 // ---------- 合併 ----------
 function toStd(g) {
  const THREE = T();
  g = g.index ? g.toNonIndexed() : g;
  if (!g.attributes.normal) g.computeVertexNormals();
  if (!g.attributes.uv) g.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
  if (!g.attributes.color) shade(g, 1, 1, 0, 0);
  return g;
 }
 function merge(list) {
  const THREE = T(),
   gs = list.map(toStd),
   out = new THREE.BufferGeometry();
  ["position", "normal", "uv", "color"].forEach((k) => {
   const sz = gs[0].attributes[k].itemSize,
    tot = gs.reduce((a, g) => a + g.attributes[k].count, 0),
    arr = new Float32Array(tot * sz);
   let o = 0;
   gs.forEach((g) => (arr.set(g.attributes[k].array, o), (o += g.attributes[k].array.length)));
   out.setAttribute(k, new THREE.BufferAttribute(arr, sz));
  });
  out.computeBoundingSphere();
  return out;
 }
 // B：收集零件 add(matObj, geo)，最後依材質合併
 function B() {
  const m = new Map();
  return {
   add(mt, g) {
    (m.get(mt) || m.set(mt, []).get(mt)).push(g);
    return this;
   },
   done(w, h) {
    return { parts: [...m.entries()].map(([mt, gs]) => ({ mat: mt, geo: merge(gs) })), w, h };
   },
  };
 }

 // ---------- 各種道具 ----------
 const wood = () => mat("wood"),
  woodL = () => mat("woodLight"),
  stone = () => mat("stone"),
  plaster = () => mat("plaster"),
  metal = () => mat("paint", { color: "#3e3b46" }),
  gold = () => mat("paint", { color: "#e2b444" });
 function treeCrown(b, specs, key, lo, hi) {
  const y0 = Math.min(...specs.map((s) => s[1] - s[3])),
   y1 = Math.max(...specs.map((s) => s[1] + s[3]));
  specs.forEach(([x, y, z, r], i) => {
   const g = noisy(G.ball(r, 2), 0.09, i * 3.1 + x * 5);
   X(g, { p: [x, y, z], s: [1, 0.92, 1], uv: [2, 2] });
   b.add(mat(key), shade(g, lo, hi, y0, y1));
  });
 }
 function lanternParts(b, x, y, on, sc) {
  sc = sc || 1;
  const body = G.lathe(
   [
    [0.0, -0.22],
    [0.12, -0.2],
    [0.2, -0.1],
    [0.22, 0],
    [0.2, 0.1],
    [0.12, 0.2],
    [0.0, 0.22],
   ],
   14,
  );
  X(body, { p: [x, y, 0], s: [sc, sc, sc] });
  b.add(mat("lanternPaper", on ? { emi: "#ff5a2a", ei: 0.55 } : { color: "#6e4a46" }), body);
  b.add(mat("paint", { color: "#2c2226" }), X(G.cyl(0.1, 0.1, 0.05, 10), { p: [x, y + 0.22 * sc, 0], s: [sc, sc, sc] }));
  b.add(mat("paint", { color: "#2c2226" }), X(G.cyl(0.1, 0.1, 0.05, 10), { p: [x, y - 0.22 * sc, 0], s: [sc, sc, sc] }));
  b.add(gold(), X(G.cone(0.04, 0.14, 6), { p: [x, y - 0.32 * sc, 0], r: [Math.PI, 0, 0], s: [sc, sc, sc] }));
 }
 function signBoard(b, kind, w, y, d, color) {
  const bx = boardBox(kind),
   src = Tiles.PROPS[kind](),
   asp = ((bx[3] - bx[1]) * src.height) / ((bx[2] - bx[0]) * src.width),
   h = w * asp;
  b.add(mat("paint", { color }), X(G.box(w * 0.98, h * 0.96, d), { p: [0, y, 0] }));
  b.add(decalMat(kind, bx), X(G.plane(w, h), { p: [0, y, d / 2 + 0.004] }));
  return h;
 }
 function facade(b, kind, box, w, h, y, z) {
  b.add(decalMat(kind, box), X(G.plane(w, h), { p: [0, y, z + 0.004] }));
 }
 const BUILD = {
  tree() {
   const b = B();
   b.add(mat("bark"), shade(X(G.cyl(0.08, 0.15, 1.25, 7), { p: [0, 0.62, 0], uv: [2, 1] }), 0.7, 1, 0, 1.2));
   b.add(mat("bark"), X(G.cyl(0.03, 0.06, 0.5, 5), { p: [-0.18, 1.05, 0.02], r: [0, 0, 0.8] }));
   treeCrown(
    b,
    [
     [0, 1.55, 0, 0.6],
     [-0.38, 1.32, 0.1, 0.44],
     [0.4, 1.36, -0.05, 0.45],
     [0.05, 1.98, -0.02, 0.42],
     [0.1, 1.3, 0.36, 0.4],
     [-0.12, 1.4, -0.35, 0.4],
    ],
    "leaf",
    0.62,
    1.12,
   );
   return b.done(1.6, 2.4);
  },
  dtree() {
   const b = B();
   b.add(mat("bark"), shade(X(G.cyl(0.08, 0.13, 0.8, 7), { p: [0, 0.4, 0] }), 0.7, 1, 0, 0.8));
   [
    [0.78, 1.0, 0.95],
    [0.6, 0.9, 1.5],
    [0.42, 0.8, 2.0],
   ].forEach(([r, h, y], i) => {
    const g = noisy(G.cone(r, h, 10), 0.05, i * 2.3);
    X(g, { p: [0, y, 0], r: [0, i * 0.4, 0], uv: [3, 1] });
    b.add(mat("pine"), shade(g, 0.6, 1.1, y - h / 2, y + h / 2));
   });
   [
    [0.35, 0.75, 0.45],
    [-0.3, 1.25, 0.35],
    [0.2, 1.75, 0.25],
    [-0.15, 0.7, 0.55],
   ].forEach(([x, y, z]) => b.add(gold(), X(G.sph(0.045, 6, 5), { p: [x, y, z] })));
   return b.done(1.6, 2.4);
  },
  bush() {
   const b = B();
   treeCrown(
    b,
    [
     [0, 0.22, 0, 0.26],
     [-0.2, 0.16, 0.05, 0.19],
     [0.21, 0.17, -0.02, 0.2],
     [0.04, 0.15, 0.17, 0.17],
    ],
    "leaf",
    0.65,
    1.1,
   );
   return b.done(0.7, 0.5);
  },
  fence() {
   const b = B();
   [-0.42, 0.42].forEach((x) => {
    b.add(wood(), X(G.box(0.1, 0.68, 0.1), { p: [x, 0.34, 0] }));
    b.add(wood(), X(G.cone(0.075, 0.1, 4), { p: [x, 0.73, 0], r: [0, Math.PI / 4, 0] }));
   });
   [0.24, 0.5].forEach((y) => b.add(woodL(), X(G.box(1.02, 0.08, 0.05), { p: [0, y, 0.06], uv: [3, 0.4] })));
   return b.done(1, 0.85);
  },
  wcrop() {
   const b = B(),
    r = rnd(7);
   for (let i = 0; i < 9; i++) {
    const x = (r() - 0.5) * 0.7,
     z = (r() - 0.5) * 0.6,
     h = 0.5 + r() * 0.18,
     lx = (r() - 0.5) * 0.25,
     lz = (r() - 0.5) * 0.25;
    b.add(mat("paint", { color: "#b99a46" }), X(G.cyl(0.012, 0.016, h, 4), { p: [x, h / 2, z], r: [lz, 0, -lx] }));
    b.add(
     mat("wheat"),
     X(G.sph(0.04, 6, 5), { p: [x + Math.sin(lx) * h, h + 0.08, z + Math.sin(lz) * h], s: [0.8, 2.4, 0.8], r: [lz, 0, -lx] }),
    );
   }
   return b.done(0.95, 0.9);
  },
  gcrop() {
   const b = B(),
    r = rnd(11);
   for (let i = 0; i < 6; i++) {
    const cx = ((i % 3) - 1) * 0.28 + (r() - 0.5) * 0.06,
     cz = (i < 3 ? -0.15 : 0.17) + (r() - 0.5) * 0.06;
    for (let k = 0; k < 5; k++) {
     const h = 0.45 + r() * 0.3,
      g = G.plane(0.05, h, 1, 4);
     g.translate(0, h / 2, 0);
     const p = g.attributes.position;
     for (let j = 0; j < p.count; j++) {
      const t = p.getY(j) / h;
      p.setZ(j, t * t * 0.22);
      p.setX(j, p.getX(j) * (1 - t * 0.85));
     }
     g.computeVertexNormals();
     X(g, { p: [cx, 0, cz], r: [0, (k / 5) * Math.PI * 2 + r(), 0] });
     b.add(mat("grass", { ds: 1 }), g);
    }
   }
   return b.done(0.95, 1);
  },
  lampOn() {
   return lamp(!0);
  },
  lampOff() {
   return lamp(!1);
  },
  sign() {
   const b = B();
   b.add(wood(), X(G.box(0.08, 0.7, 0.08), { p: [0, 0.35, -0.02] }));
   signBoard(b, "sign", 0.62, 0.68, 0.06, "#c49a62");
   return b.done(0.8, 0.95);
  },
  signpost() {
   const b = B();
   b.add(wood(), X(G.box(0.09, 1.1, 0.09), { p: [-0.1, 0.55, -0.03] }));
   b.add(wood(), X(G.cone(0.065, 0.08, 4), { p: [-0.1, 1.14, -0.03], r: [0, Math.PI / 4, 0] }));
   const THREE = T(),
    sh = new THREE.Shape();
   sh.moveTo(-0.32, -0.11);
   sh.lineTo(0.18, -0.11);
   sh.lineTo(0.32, 0);
   sh.lineTo(0.18, 0.11);
   sh.lineTo(-0.32, 0.11);
   sh.lineTo(-0.32, -0.11);
   const g = new THREE.ExtrudeGeometry(sh, { depth: 0.05, bevelEnabled: !1 });
   X(g, { p: [0.02, 0.86, -0.0], uv: [3, 3] });
   b.add(woodL(), g);
   b.add(decalMat("signpost", [0.08, 0.16, 0.92, 0.43]), X(G.plane(0.66, 0.24), { p: [0.02, 0.86, 0.054] }));
   return b.done(0.75, 1.2);
  },
  shopSign() {
   return bigSign("shopSign", "#b07a44");
  },
  healSign() {
   return bigSign("healSign", "#5a78c0");
  },
  recycleSign() {
   return bigSign("recycleSign", "#4d9a5a");
  },
  gate() {
   const b = B();
   b.add(metal(), X(G.box(0.86, 1.78, 0.2), { p: [0, 0.89, 0] }));
   b.add(stone(), X(G.box(0.98, 0.12, 0.28), { p: [0, 1.84, 0] }));
   facade(b, "gate", [0, 0, 1, 1], 0.86, 1.78, 0.89, 0.1);
   return b.done(1, 1.9);
  },
  chimney() {
   const b = B();
   b.add(mat("brick"), X(G.box(0.3, 0.85, 0.3), { p: [0, 0.425, 0], uv: [1, 2] }));
   b.add(mat("paint", { color: "#5a3a2c" }), X(G.box(0.36, 0.07, 0.36), { p: [0, 0.87, 0] }));
   return b.done(0.35, 0.9);
  },
  recycle() {
   const b = B();
   b.add(mat("paint", { color: "#4f9e58" }), X(G.box(0.6, 0.72, 0.5), { p: [0, 0.36, 0] }));
   b.add(mat("paint", { color: "#357a3e" }), X(G.box(0.66, 0.08, 0.56), { p: [0, 0.76, 0] }));
   facade(b, "recycle", [0.1, 0.1, 0.9, 0.9], 0.54, 0.64, 0.38, 0.25);
   return b.done(0.8, 0.95);
  },
  mirror() {
   const b = B();
   b.add(wood(), X(G.torus(0.3, 0.05, 6, 24), { p: [0, 1.05, 0], s: [1, 1.55, 1] }));
   b.add(mat("paint", { color: "#bfe4f4", emi: "#5a8aa0", ei: 0.5 }), X(new (T().CircleGeometry)(0.3, 24), { p: [0, 1.05, 0.01], s: [1, 1.55, 1] }));
   b.add(mat("paint", { color: "#ffffff", basic: 1 }), X(G.box(0.03, 0.4, 0.01), { p: [0.08, 1.15, 0.02], r: [0, 0, -0.3] }));
   b.add(wood(), X(G.box(0.5, 0.08, 0.3), { p: [0, 0.04, 0] }));
   b.add(wood(), X(G.box(0.06, 0.62, 0.06), { p: [0, 0.32, -0.04] }));
   return b.done(0.95, 1.8);
  },
  mill() {
   const b = B();
   b.add(plaster(), shade(X(G.cyl(0.17, 0.33, 1.55, 10), { p: [0, 0.775, 0], uv: [2, 2] }), 0.8, 1.05, 0, 1.5));
   b.add(mat("roofBrown"), X(G.cone(0.26, 0.38, 10), { p: [0, 1.74, 0] }));
   b.add(mat("paint", { color: "#6a4630" }), X(G.box(0.2, 0.36, 0.02), { p: [0, 0.18, 0.31], r: [-0.1, 0, 0] }));
   return b.done(0.8, 1.9);
  },
  blades() {
   const b = B();
   b.add(metal(), X(G.cyl(0.07, 0.07, 0.12, 10), { r: [Math.PI / 2, 0, 0] }));
   for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2,
     g = G.box(0.13, 0.62, 0.025);
    g.translate(0, 0.36, 0);
    g.rotateY(0.25);
    g.rotateZ(a);
    b.add(mat("paint", { color: "#f4efe4" }), g);
   }
   return b.done(1.4, 1.4);
  },
  pileOn() {
   return pile(!0);
  },
  pileOff() {
   return pile(!1);
  },
  temple() {
   const b = B();
   b.add(stone(), X(G.box(3.1, 0.16, 1.7), { p: [0, 0.08, 0], uv: [3, 1] }));
   b.add(plaster(), X(G.box(2.4, 1.05, 1.2), { p: [0, 0.68, 0] }));
   facade(b, "temple", [0.17, 0.48, 0.85, 0.72], 2.36, 0.98, 0.69, 0.6);
   b.add(mat("paint", { color: "#8a3a2a" }), X(G.box(2.5, 0.1, 1.3), { p: [0, 1.24, 0] }));
   b.add(mat("roofRed"), hipRoof(3.25, 1.9, 1.24, 0.45, 0.62));
   b.add(plaster(), X(G.box(1.6, 0.26, 0.9), { p: [0, 1.82, 0] }));
   b.add(mat("roofRed"), hipRoof(2.3, 1.3, 1.93, 0.36, 0.42));
   b.add(gold(), X(G.box(1.1, 0.12, 0.14), { p: [0, 2.33, 0] }));
   b.add(gold(), X(G.sph(0.14, 10, 8), { p: [0, 2.5, 0] }));
   [-1, 1].forEach((s) => {
    b.add(mat("roofRed"), X(G.cone(0.12, 0.42, 6), { p: [s * 1.55, 1.78, 0.75], r: [0, 0, -s * 0.9] }));
    b.add(mat("roofRed"), X(G.cone(0.1, 0.34, 6), { p: [s * 1.1, 2.3, 0.0], r: [0, 0, -s * 0.9] }));
   });
   b.add(decalMat("temple", [0.44, 0.33, 0.56, 0.4]), X(G.plane(0.4, 0.17), { p: [0, 1.82, 0.454] }));
   return b.done(3.4, 2.6);
  },
  church() {
   const b = B();
   b.add(plaster(), X(G.box(2.0, 1.55, 1.4), { p: [0, 0.775, 0] }));
   facade(b, "church", [0.12, 0.47, 0.88, 0.92], 2.0, 1.48, 0.76, 0.7);
   b.add(mat("roofBrown"), gable(2.3, 1.6, 1.55, 0.75, "z"));
   b.add(plaster(), X(G.box(0.42, 0.85, 0.42), { p: [0, 2.15, 0.4] }));
   b.add(mat("roofBrown"), hipRoof(0.6, 0.6, 2.56, 0.34, 0.05));
   b.add(gold(), X(G.box(0.05, 0.32, 0.05), { p: [0, 3.05, 0.4] }));
   b.add(gold(), X(G.box(0.2, 0.05, 0.05), { p: [0, 3.1, 0.4] }));
   b.add(mat("paint", { color: "#5a3a30" }), X(G.box(0.2, 0.26, 0.02), { p: [0, 2.25, 0.62] }));
   return b.done(2.8, 3.2);
  },
  shrine() {
   const b = B();
   b.add(stone(), X(G.box(1.3, 0.14, 1.0), { p: [0, 0.07, 0] }));
   b.add(plaster(), X(G.box(0.95, 0.68, 0.75), { p: [0, 0.48, 0] }));
   facade(b, "shrine", [0.22, 0.53, 0.78, 0.86], 0.92, 0.66, 0.48, 0.375);
   b.add(mat("roofRed"), hipRoof(1.45, 1.15, 0.82, 0.38, 0.4));
   [-1, 1].forEach((s) => b.add(mat("roofRed"), X(G.cone(0.08, 0.36, 6), { p: [s * 0.62, 1.16, 0], r: [0, 0, -s * 0.85] })));
   return b.done(1.5, 1.5);
  },
  slate() {
   const b = B();
   b.add(mat("paint", { color: "#8e8c88" }), X(G.box(1.5, 0.82, 1.1), { p: [0, 0.41, 0] }));
   facade(b, "slate", [0.12, 0.44, 0.87, 0.85], 1.48, 0.8, 0.41, 0.55);
   b.add(mat("roofSlate"), gable(1.72, 1.36, 0.82, 0.5, "x"));
   b.add(gold(), X(G.box(1.62, 0.06, 0.08), { p: [0, 1.33, 0] }));
   return b.done(1.7, 1.4);
  },
  clock() {
   const b = B();
   b.add(mat("paint", { color: "#d8cfb8" }), X(G.box(0.48, 1.95, 0.48), { p: [0, 0.975, 0] }));
   facade(b, "clock", [0.34, 0.3, 0.66, 1.0], 0.46, 1.93, 0.97, 0.24);
   b.add(mat("roofBlue"), X(G.cone(0.45, 0.68, 4), { p: [0, 2.29, 0], r: [0, Math.PI / 4, 0] }));
   return b.done(1.3, 2.6);
  },
  statue() {
   const b = B();
   b.add(stone(), X(G.box(0.72, 0.2, 0.55), { p: [0, 0.1, 0] }));
   const g = G.lathe(
    [
     [0.0, 0],
     [0.27, 0],
     [0.26, 1.0],
     [0.22, 1.3],
     [0.12, 1.55],
     [0.0, 1.62],
    ],
    14,
   );
   b.add(stone(), shade(X(g, { p: [0, 0.2, 0], s: [1, 1, 0.55], uv: [2, 2] }), 0.75, 1.05, 0.2, 1.8));
   b.add(mat("paint", { color: "#7a6a58" }), X(G.box(0.1, 0.4, 0.02), { p: [0, 0.6, 0.15] }));
   return b.done(1.1, 1.9);
  },
  loom() {
   const b = B();
   [-0.5, 0.5].forEach((x) => b.add(wood(), X(G.box(0.08, 0.95, 0.08), { p: [x, 0.475, 0] })));
   [0.12, 0.9].forEach((y) => b.add(wood(), X(G.box(1.1, 0.08, 0.1), { p: [0, y, 0], uv: [3, 0.5] })));
   b.add(mat("cloth", { ds: 1 }), X(G.plane(0.9, 0.7), { p: [0, 0.51, 0.01] }));
   return b.done(1.2, 1.05);
  },
  bookshelf() {
   const b = B();
   b.add(wood(), X(G.box(1.0, 1.7, 0.4), { p: [0, 0.85, 0] }));
   facade(b, "bookshelf", [0, 0, 1, 1], 1.0, 1.7, 0.85, 0.2);
   return b.done(1.05, 1.75);
  },
  boat() {
   const b = B(),
    THREE = T(),
    sh = new THREE.Shape();
   sh.moveTo(-1.15, 0.75);
   sh.quadraticCurveTo(-0.7, 0.05, 0, 0.05);
   sh.quadraticCurveTo(0.7, 0.05, 1.15, 0.75);
   sh.quadraticCurveTo(0.65, 0.18, 0, 0.17);
   sh.quadraticCurveTo(-0.65, 0.18, -1.15, 0.75);
   const g = new THREE.ExtrudeGeometry(sh, { depth: 0.08, bevelEnabled: !1, curveSegments: 12 });
   [-0.35, 0.27].forEach((z) => b.add(mat("paint", { color: "#f3ece0" }), X(g.clone(), { p: [0, 0, z] })));
   b.add(wood(), X(new (T().CylinderGeometry)(1, 1, 0.62, 18, 1, !0, Math.PI / 2, Math.PI), { p: [0, 0.75, 0], r: [-Math.PI / 2, 0, 0], s: [1.08, 1, 0.66] }));
   b.add(wood(), X(G.box(1.3, 0.04, 0.6), { p: [0, 0.2, 0] }));
   b.add(decalMat("boat", [0, 0, 1, 0.62]), X(G.plane(2.4, 0.76), { p: [0, 0.4, 0.356] }));
   return b.done(2.4, 1.05);
  },
  dock() {
   const b = B();
   [-1.1, 0, 1.1].forEach((x) => b.add(wood(), X(G.box(0.13, 1.0, 0.13), { p: [x, 0.5, 0] })));
   b.add(woodL(), X(G.box(2.5, 0.14, 0.16), { p: [0, 0.42, 0.04], uv: [4, 0.5] }));
   b.add(woodL(), X(G.box(2.5, 0.08, 0.12), { p: [0, 0.98, 0.02], uv: [4, 0.5] }));
   const THREE = T();
   [-1, 1].forEach((s) => {
    const c = new THREE.QuadraticBezierCurve3(new THREE.Vector3(s * 1.1, 0.85, 0.08), new THREE.Vector3(s * 0.55, 0.55, 0.12), new THREE.Vector3(0, 0.85, 0.08));
    b.add(mat("paint", { color: "#efe2c2" }), new THREE.TubeGeometry(c, 10, 0.025, 5));
   });
   b.add(mat("paint", { color: "#d8463a" }), X(G.torus(0.17, 0.06, 8, 18), { p: [-0.65, 1.25, 0.1] }));
   b.add(mat("paint", { color: "#ffffff" }), X(G.torus(0.17, 0.062, 8, 4, Math.PI / 6), { p: [-0.65, 1.25, 0.1] }));
   b.add(mat("paint", { color: "#3f5a90" }), X(G.box(0.7, 0.3, 0.06), { p: [0.55, 1.22, 0.02] }));
   b.add(decalMat("dock", [0.6, 0.0, 0.93, 0.2]), X(G.plane(0.72, 0.3), { p: [0.55, 1.22, 0.054] }));
   return b.done(2.6, 1.5);
  },
  lanternR() {
   const b = B();
   b.add(metal(), X(G.cyl(0.012, 0.012, 0.4, 4), { p: [0, 0.98, 0] }));
   lanternParts(b, 0, 0.55, !0, 1.15);
   return b.done(0.55, 1.2);
  },
  lanternRoff() {
   const b = B();
   b.add(metal(), X(G.cyl(0.012, 0.012, 0.4, 4), { p: [0, 0.98, 0] }));
   lanternParts(b, 0, 0.55, !1, 1.15);
   return b.done(0.55, 1.2);
  },
  woodGate() {
   const b = B();
   [-1.15, 1.15].forEach((x) => {
    b.add(wood(), shade(X(G.cyl(0.11, 0.13, 2.6, 10), { p: [x, 1.3, 0], uv: [1, 3] }), 0.75, 1, 0, 2.6));
    b.add(stone(), X(G.cyl(0.17, 0.2, 0.16, 10), { p: [x, 0.08, 0] }));
   });
   b.add(wood(), X(G.box(3.0, 0.22, 0.28), { p: [0, 2.5, 0], uv: [4, 0.5] }));
   b.add(wood(), X(G.box(2.55, 0.12, 0.18), { p: [0, 2.12, 0], uv: [4, 0.5] }));
   b.add(woodL(), X(G.box(0.8, 0.36, 0.06), { p: [0, 2.78, 0.05] }));
   b.add(decalMat("woodGate", [0.3, 0.02, 0.7, 0.17]), X(G.plane(0.8, 0.36), { p: [0, 2.78, 0.084] }));
   [-0.85, 0.85].forEach((x) => {
    b.add(metal(), X(G.cyl(0.01, 0.01, 0.25, 4), { p: [x, 1.95, 0] }));
    lanternParts(b, x, 1.6, !0, 0.9);
   });
   return b.done(2.9, 2.9);
  },
  stoneGate() {
   const b = B(),
    r = rnd(5);
   [-1.18, 1.18].forEach((x) => {
    for (let i = 0; i < 8; i++)
     b.add(stone(), X(G.box(0.42 + r() * 0.06, 0.24, 0.36), { p: [x + (r() - 0.5) * 0.04, 0.13 + i * 0.25, 0] }));
   });
   const arc = G.torus(1.18, 0.2, 6, 18, Math.PI);
   b.add(stone(), X(arc, { p: [0, 2.05, 0], s: [1, 0.55, 1.1] }));
   b.add(gold(), X(G.dodec(0.16), { p: [0, 2.72, 0.12] }));
   [
    [-0.62, "#d0453a"],
    [0.62, "#3f6ab0"],
   ].forEach(([x, c]) => {
    const THREE = T(),
     sh = new THREE.Shape();
    sh.moveTo(-0.16, 0);
    sh.lineTo(0.16, 0);
    sh.lineTo(0.16, -0.68);
    sh.lineTo(0, -0.56);
    sh.lineTo(-0.16, -0.68);
    sh.lineTo(-0.16, 0);
    b.add(mat("paint", { color: c, ds: 1 }), X(new THREE.ShapeGeometry(sh), { p: [x, 1.95, 0.02] }));
    b.add(gold(), X(new THREE.CircleGeometry(0.07, 12), { p: [x, 1.72, 0.03] }));
    b.add(mat("paint", { color: "#3a2a20" }), X(G.cyl(0.015, 0.015, 0.42, 4), { p: [x, 1.96, 0.02], r: [0, 0, Math.PI / 2] }));
   });
   return b.done(2.9, 2.9);
  },
  caveMouth() {
   return mound("stone", "#2a1f30", !1);
  },
  lairGate() {
   return mound("rockPurple", "#1c1020", !0);
  },
 };
 function lamp(on) {
  const b = B();
  b.add(metal(), X(G.cyl(0.1, 0.13, 0.12, 8), { p: [0, 0.06, 0] }));
  b.add(metal(), X(G.cyl(0.032, 0.04, 1.2, 6), { p: [0, 0.66, 0] }));
  b.add(
   on ? mat("paint", { color: "#fff2b0", emi: "#ffd060", ei: 1.1 }) : mat("paint", { color: "#8d96a8" }),
   X(G.box(0.17, 0.2, 0.17), { p: [0, 1.36, 0] }),
  );
  [
   [-1, -1],
   [1, -1],
   [-1, 1],
   [1, 1],
  ].forEach(([x, z]) => b.add(metal(), X(G.box(0.025, 0.22, 0.025), { p: [x * 0.09, 1.36, z * 0.09] })));
  b.add(metal(), X(G.box(0.21, 0.03, 0.21), { p: [0, 1.25, 0] }));
  b.add(metal(), X(G.cone(0.17, 0.14, 4), { p: [0, 1.53, 0], r: [0, Math.PI / 4, 0] }));
  b.add(metal(), X(G.sph(0.03, 6, 5), { p: [0, 1.62, 0] }));
  return b.done(0.5, 1.6);
 }
 function pile(on) {
  const b = B();
  for (let i = 0; i < 9; i++) {
   const a = (i / 9) * Math.PI * 2;
   b.add(stone(), X(G.dodec(0.09), { p: [Math.cos(a) * 0.32, 0.06, Math.sin(a) * 0.26], r: [a, a * 2, 0] }));
  }
  for (let i = 0; i < 3; i++) {
   const a = (i / 3) * Math.PI * 2 + 0.3;
   b.add(mat("bark"), X(G.cyl(0.04, 0.05, 0.5, 6), { p: [Math.cos(a) * 0.1, 0.18, Math.sin(a) * 0.1], r: [0, -a, 0.9] }));
  }
  if (on) {
   b.add(mat("paint", { color: "#ff7a2a", basic: 1 }), X(G.cone(0.2, 0.55, 7), { p: [0, 0.4, 0] }));
   b.add(mat("paint", { color: "#ffd860", basic: 1 }), X(G.cone(0.11, 0.34, 7), { p: [0, 0.32, 0.06] }));
  } else b.add(mat("paint", { color: "#3a3232" }), X(G.cyl(0.18, 0.2, 0.05, 8), { p: [0, 0.03, 0] }));
  return b.done(1, 1.05);
 }
 function bigSign(kind, color) {
  const b = B();
  b.add(wood(), X(G.box(0.1, 0.8, 0.1), { p: [0, 0.4, -0.02] }));
  const h = signBoard(b, kind, 1.45, 0.92, 0.1, color);
  b.add(gold(), X(G.cone(0.1, 0.12, 4), { p: [0, 0.92 + h / 2 + 0.06, 0], r: [0, Math.PI / 4, 0] }));
  return b.done(1.7, 1.5);
 }
 function mound(rk, dark, lair) {
  const b = B(),
   THREE = T(),
   r = rnd(lair ? 9 : 4);
  for (let i = 0; i < 11; i++) {
   const a = (i / 10) * Math.PI,
    rr = 0.42 + r() * 0.18;
   b.add(mat(rk), shade(noisy(X(G.dodec(rr), { p: [Math.cos(a) * 1.2, Math.sin(a) * 1.5 + 0.1, -0.35 + (r() - 0.5) * 0.2], r: [r() * 3, r() * 3, 0] }), 0.02, i), 0.75, 1.05, 0, 2));
  }
  b.add(mat(rk), X(G.sph(1.25, 12, 8), { p: [0, 0, -1.0], s: [1.15, 1.6, 0.55] }));
  const sh = new THREE.Shape();
  sh.moveTo(-0.78, 0);
  sh.lineTo(-0.78, 0.9);
  sh.absarc(0, 0.9, 0.78, Math.PI, 0, !0);
  sh.lineTo(0.78, 0);
  b.add(mat("paint", { color: dark, basic: 1 }), X(new THREE.ShapeGeometry(sh, 16), { p: [0, 0, 0.3] }));
  if (lair) {
   b.add(mat("paint", { color: "#b02a2a" }), X(G.torus(0.8, 0.08, 6, 20, Math.PI), { p: [0, 0.9, 0.32] }));
   [-1, 1].forEach((s) => b.add(mat("paint", { color: "#f2ead8" }), X(G.cone(0.12, 0.6, 6), { p: [s * 1.25, 2.0, 0.1], r: [0, 0, -s * 0.6] })));
   b.add(gold(), X(G.cone(0.25, 0.3, 5), { p: [0, 2.0, 0.05] }));
  } else {
   for (let i = 0; i < 5; i++) b.add(mat("paint", { color: "#c8c0b4" }), X(G.cone(0.07, 0.22, 4), { p: [-0.45 + i * 0.22, 1.55 - Math.abs(i - 2) * 0.08, 0.32], r: [Math.PI, 0, 0] }));
   [-1, 1].forEach((s) => {
    b.add(metal(), X(G.cyl(0.025, 0.03, 0.5, 5), { p: [s * 1.0, 1.05, 0.4] }));
    b.add(mat("paint", { color: "#ffb030", basic: 1 }), X(G.cone(0.07, 0.2, 6), { p: [s * 1.0, 1.4, 0.4] }));
   });
  }
  return b.done(3.2, 2.7);
 }

 function proto(kind) {
  if (protoCache[kind]) return protoCache[kind];
  let p = null;
  try {
   p = BUILD[kind] ? BUILD[kind]() : null;
  } catch (e) {
   console.warn("[Props3D]", kind, e);
  }
  return (protoCache[kind] = p);
 }
 const NATURAL = new Set(["tree", "dtree", "bush", "wcrop", "gcrop", "pileOn", "pileOff"]);
 function hash(x, y) {
  const s = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
  return s - Math.floor(s);
 }
 // 多個同種道具 → InstancedMesh（每種材質一個）。list: [[x, z, w, h, base], ...]（x,z 為中心）
 function instanced(kind, list) {
  const THREE = T(),
   p = proto(kind),
   grp = new THREE.Group();
  if (!p || !list.length) return grp;
  const m = new THREE.Matrix4(),
   q = new THREE.Quaternion(),
   e = new THREE.Euler(),
   col = new THREE.Color();
  p.parts.forEach((pt) => {
   const im = new THREE.InstancedMesh(pt.geo, pt.mat, list.length);
   list.forEach(([x, z, w, h, y], i) => {
    const r = hash(x, z),
     nat = NATURAL.has(kind),
     sx = (w / p.w) * (nat ? 0.9 + 0.2 * r : 1),
     sy = (h / p.h) * (nat ? 0.9 + 0.22 * hash(z, x) : 1);
    e.set(0, nat ? r * Math.PI * 2 : 0, 0);
    q.setFromEuler(e);
    m.compose(new THREE.Vector3(x, y || 0, z), q, new THREE.Vector3(sx, sy, sx));
    im.setMatrixAt(i, m);
    if (nat) {
     const k = 0.88 + 0.2 * hash(x * 3.1, z * 1.7);
     im.setColorAt(i, col.setRGB(k, k * (0.97 + 0.06 * r), k));
    }
   });
   im.instanceMatrix.needsUpdate = !0;
   if (im.instanceColor) im.instanceColor.needsUpdate = !0;
   im.castShadow = !0;
   im.receiveShadow = !0;
   im.userData.prop3d = kind;
   grp.add(im);
  });
  return grp;
 }
 // 單一道具（戰鬥背景等）
 function make(kind, w, h) {
  const THREE = T(),
   p = proto(kind),
   g = new THREE.Group();
  if (!p) return g;
  p.parts.forEach((pt) => {
   const me = new THREE.Mesh(pt.geo, pt.mat);
   me.castShadow = me.receiveShadow = !0;
   g.add(me);
  });
  g.scale.set((w || p.w) / p.w, (h || p.h) / p.h, (w || p.w) / p.w);
  return g;
 }
 const KINDS = new Set(Object.keys(BUILD));
 return {
  has: (k) => KINDS.has(k) && !window.YG_NO_PROPS3D,
  instanced,
  make,
  proto,
  kinds: () => [...KINDS],
 };
})();
window.Props3D = Props3D;
