// 戰鬥中怪物的實際高度（依三視圖重建的 3D 模型，寬胖的怪比較矮；狂暴時會放大）。
// 招式命中點、粒子、頭頂標籤都用它，不再用「預設大小 sz」猜高度。
let RAGE_TEX = null;
function FOE_H(f) {
  if (!f) return 1.6;
  const mh = f.m && f.m.userData && f.m.userData.mon && f.m.userData.mon.h;
  return (mh || 0.82 * (f.sz || 2)) * (f.g ? f.g.scale.y : 1);
}
const Post = (() => {
  let t,
   e,
   a,
   s,
   o,
   n,
   i,
   r,
   l = null,
   c = {};
  const d = {
    bloom: 0.8,
    tint: [1, 1, 1],
    sat: 1,
    focusY: 0.47,
    focusW: 0.13,
    blur: 1,
    vign: 0.42,
    flash: 0,
    flashColor: [1, 1, 1],
   },
   f = (t, e) =>
    new THREE.ShaderMaterial({
     vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",
     fragmentShader: t,
     uniforms: e,
     depthTest: !1,
     depthWrite: !1,
    });
  function p(t, e, a) {
   return new THREE.WebGLRenderTarget(Math.max(1, t), Math.max(1, e), {
    depthBuffer: !!a,
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
   });
  }
  function h(t, e) {
   ((r.material = t), l.setRenderTarget(e), l.render(n, i));
  }
  return {
   init: function (t) {
    ((l = t),
     (n = new THREE.Scene()),
     (i = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)),
     (r = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), null)),
     (r.frustumCulled = !1),
     n.add(r),
     (c.copy = f("uniform sampler2D t; varying vec2 vUv; void main(){ gl_FragColor = texture2D(t, vUv); }", {
      t: { value: null },
     })),
     (c.blur = f(
      "uniform sampler2D t; uniform vec2 d; varying vec2 vUv;\n      void main(){ vec4 c = texture2D(t, vUv) * 0.227027;\n        c += (texture2D(t, vUv + d * 1.3846) + texture2D(t, vUv - d * 1.3846)) * 0.3162162;\n        c += (texture2D(t, vUv + d * 3.2308) + texture2D(t, vUv - d * 3.2308)) * 0.0702703; gl_FragColor = c; }",
      { t: { value: null }, d: { value: new THREE.Vector2() } },
     )),
     (c.thresh = f(
      "uniform sampler2D t; uniform float thr; varying vec2 vUv;\n      void main(){ vec3 c = texture2D(t, vUv).rgb; float l = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c * smoothstep(thr, thr + 0.25, l), 1.0); }",
      { t: { value: null }, thr: { value: 0.62 } },
     )),
     (c.comp = f(
      "uniform sampler2D tS; uniform sampler2D tB; uniform sampler2D tG; uniform float fy; uniform float fw; uniform float blurAmt; uniform float bloom;\n      uniform vec3 tint; uniform float sat; uniform float vign; uniform float time; uniform float flash; uniform vec3 flashC; varying vec2 vUv;\n      void main(){\n        vec3 s = texture2D(tS, vUv).rgb; vec3 b = texture2D(tB, vUv).rgb;\n        float k = smoothstep(fw, fw + 0.28, abs(vUv.y - fy)); k = k * k * blurAmt;\n        vec3 c = mix(s, b, k);\n        c += texture2D(tG, vUv).rgb * bloom;\n        c *= tint;\n        float l = dot(c, vec3(0.299, 0.587, 0.114)); c = mix(vec3(l), c, sat);\n        c = pow(max(c, 0.0), vec3(1.0 / 2.2));\n        c = (c - 0.5) * 1.06 + 0.5;\n        vec2 v = vUv - 0.5; c *= 1.0 - dot(v, v) * vign * 1.6;\n        float n = fract(sin(dot(vUv * (time + 1.0), vec2(12.9898, 78.233))) * 43758.5453); c += (n - 0.5) * 0.025;\n        c = mix(c, flashC, flash);\n        gl_FragColor = vec4(c, 1.0); }",
      {
       tS: { value: null },
       tB: { value: null },
       tG: { value: null },
       fy: { value: 0.47 },
       fw: { value: 0.13 },
       blurAmt: { value: 1 },
       bloom: { value: 0.8 },
       tint: { value: new THREE.Vector3(1, 1, 1) },
       sat: { value: 1 },
       vign: { value: 0.4 },
       time: { value: 0 },
       flash: { value: 0 },
       flashC: { value: new THREE.Vector3(1, 1, 1) },
      },
     )));
   },
   resize: function (n, i) {
    l &&
     ([t, e, a, s, o].forEach((t) => t && t.dispose()),
     (n = Math.round(n)),
     (i = Math.round(i)),
     (t = p(n, i, !0)),
     (e = p(n >> 1, i >> 1)),
     (a = p(n >> 1, i >> 1)),
     (s = p(n >> 2, i >> 2)),
     (o = p(n >> 2, i >> 2)));
   },
   render: function (n, i) {
    if (!1 === Settings.fx || !t) return (l.setRenderTarget(null), void l.render(n, i));
    (l.setRenderTarget(t), l.render(n, i), (c.copy.uniforms.t.value = t.texture), h(c.copy, e));
    const r = e.width,
     f = e.height;
    ((c.blur.uniforms.t.value = e.texture),
     c.blur.uniforms.d.value.set(1.4 / r, 0),
     h(c.blur, a),
     (c.blur.uniforms.t.value = a.texture),
     c.blur.uniforms.d.value.set(0, 1.4 / f),
     h(c.blur, e),
     (c.thresh.uniforms.t.value = e.texture),
     h(c.thresh, s));
    const p = s.width,
     m = s.height;
    for (let t = 0; t < 2; t++)
     ((c.blur.uniforms.t.value = s.texture),
      c.blur.uniforms.d.value.set((1 + 1.5 * t) / p, 0),
      h(c.blur, o),
      (c.blur.uniforms.t.value = o.texture),
      c.blur.uniforms.d.value.set(0, (1 + 1.5 * t) / m),
      h(c.blur, s));
    const u = c.comp.uniforms;
    ((u.tS.value = t.texture),
     (u.tB.value = e.texture),
     (u.tG.value = s.texture),
     (u.fy.value = d.focusY),
     (u.fw.value = d.focusW),
     (u.blurAmt.value = d.blur),
     (u.bloom.value = d.bloom),
     u.tint.value.set(...d.tint),
     (u.sat.value = d.sat),
     (u.vign.value = d.vign),
     (u.time.value = (performance.now() / 1e3) % 100),
     (u.flash.value = d.flash),
     u.flashC.value.set(...d.flashColor),
     h(c.comp, null));
   },
   params: d,
  };
 })();
const Engine = (() => {
  let t,
   e,
   a,
   s,
   o,
   n = null,
   i = null,
   r = 0,
   l = 0,
   c = 1,
   d = [],
   f = null,
   p = [],
   h = null,
   m = null,
   u = [],
   g = null,
   y = [],
   b = [],
   w = 0,
   k = !1,
   M = !0,
   x = 0,
   v = 0,
   L = 0,
   E = 0,
   T = null,
   S = { x: 0, z: 0 },
   C = 0,
   R = 0,
   H = 0;
  const P = {},
   j = { down: 0, right: 2, up: 4, left: 6 },
   O = [
    [0, 1],
    [1, 1],
    [1, 0],
    [1, -1],
    [0, -1],
    [-1, -1],
    [-1, 0],
    [-1, 1],
   ],
   I = (t, e) => (m && m[e] && void 0 !== m[e][t] ? m[e][t] : " "),
   q = {
    school: {
     dark: 1,
     sky: "#3a3e5c",
     hemi: ["#b9c0e8", "#3a3460", 0.62],
     sun: ["#c8d0ff", 0.55],
     fog: ["#3a3e5c", 15, 40],
     bloom: 0.35,
     tint: [0.98, 0.98, 1.06],
     sat: 1,
    },
    forest: {
     dark: 1,
     sky: "#2e4240",
     hemi: ["#b6d8d0", "#263a46", 0.7],
     sun: ["#c8dcff", 0.5],
     fog: ["#2e4240", 15, 40],
     bloom: 0.4,
     tint: [0.97, 1, 1.05],
     sat: 1,
     fireflies: 1,
    },
    village: {
     sky: "#8c7a76",
     hemi: ["#ffd2a8", "#6a4a5a", 0.72],
     sun: ["#ffb77e", 1.15],
     fog: ["#8c7a76", 20, 46],
     bloom: 0.3,
     tint: [1.06, 0.99, 0.93],
     sat: 1.05,
     fireflies: 1,
    },
    cave: {
     dark: 1,
     sky: "#3a3046",
     hemi: ["#c4b6e0", "#3a2a44", 0.62],
     sun: ["#b4acd8", 0.45],
     fog: ["#3a3046", 14, 36],
     bloom: 0.4,
     tint: [1, 0.97, 1.04],
     sat: 0.98,
     dust: 1,
    },
    plain: {
     sky: "#b4b0a0",
     hemi: ["#e6e2d4", "#7a6a58", 0.85],
     sun: ["#fff0da", 0.8],
     fog: ["#b4b0a0", 22, 50],
     bloom: 0.15,
     tint: [1, 0.99, 0.98],
     sat: 0.85,
    },
    city: {
     sky: "#cfd2b8",
     hemi: ["#f4f0e0", "#8a6a48", 0.85],
     sun: ["#fff0d6", 1.2],
     fog: ["#cfd2b8", 26, 56],
     bloom: 0.12,
     tint: [1.03, 1, 0.96],
     sat: 1.05,
    },
    mine: {
     dark: 1,
     sky: "#3e2e24",
     hemi: ["#e0c0a0", "#3e2a20", 0.6],
     sun: ["#e0b080", 0.45],
     fog: ["#3e2e24", 14, 36],
     bloom: 0.4,
     tint: [1.05, 0.98, 0.92],
     sat: 0.98,
     dust: 1,
    },
    port: {
     sky: "#9a9aa0",
     hemi: ["#d4d0d4", "#5a5260", 0.8],
     sun: ["#e8dcd0", 0.75],
     fog: ["#9a9aa0", 14, 40],
     bloom: 0.15,
     tint: [1, 0.98, 0.97],
     sat: 0.82,
     smoke: 1,
    },
    library: { sky: "#6b5a4a", hemi: ["#ffe6c4", "#5a4636", 0.78], sun: ["#ffd6a0", 0.75], fog: ["#6b5a4a", 18, 44], bloom: 0.35, tint: [1.06, 1, 0.92], sat: 1.02, dust: 1 },
    mountain: { sky: "#a9d3e8", hemi: ["#f2fbff", "#6e8a5a", 0.95], sun: ["#fff2d2", 1.15], fog: ["#cfe7f0", 24, 56], bloom: 0.22, tint: [1.02, 1.02, 0.98], sat: 1.12 },
    meadow: { sky: "#b5dcf0", hemi: ["#fffaf0", "#7a8a58", 0.95], sun: ["#fff0cc", 1.2], fog: ["#d6ecf4", 24, 56], bloom: 0.2, tint: [1.04, 1.01, 0.96], sat: 1.12 },
    altar: { dark: 1, sky: "#4a4a5a", hemi: ["#dcd6ee", "#3a3846", 0.7], sun: ["#c8c4e0", 0.5], fog: ["#4a4a5a", 14, 36], bloom: 0.4, tint: [1, 0.98, 1.04], sat: 0.95, dust: 1 },
    oldtown: { sky: "#f0d6a8", hemi: ["#fff1d8", "#8a5a40", 0.9], sun: ["#ffd9a0", 1.2], fog: ["#f4e2c2", 24, 56], bloom: 0.22, tint: [1.07, 1, 0.92], sat: 1.1 },
    harbor: { sky: "#a8d0e0", hemi: ["#f4fbff", "#6a7a7a", 0.9], sun: ["#fff4dc", 1.1], fog: ["#cfe4ec", 22, 54], bloom: 0.2, tint: [1, 1.01, 1.02], sat: 1.06 },
    noon: { sky: "#f4ecc0", hemi: ["#fffbe6", "#9a8a50", 1.05], sun: ["#fff6d0", 1.45], fog: ["#f6f0d0", 22, 54], bloom: 0.45, tint: [1.08, 1.04, 0.9], sat: 1.05 },
    seaside: { sky: "#9ed0ec", hemi: ["#f2fbff", "#6a8a6a", 0.95], sun: ["#fff2d6", 1.2], fog: ["#cce6f2", 24, 56], bloom: 0.22, tint: [1.01, 1.02, 1.01], sat: 1.12 },
    night: { dark: 1, sky: "#1e2846", hemi: ["#9fb0e0", "#2a2040", 0.6], sun: ["#aab8ff", 0.45], fog: ["#1e2846", 16, 42], bloom: 0.55, tint: [0.98, 0.98, 1.08], sat: 1.05, fireflies: 1 },
    hall: { sky: "#5a4a42", hemi: ["#ffe2c0", "#4a3a30", 0.8], sun: ["#ffd8a8", 0.8], fog: ["#5a4a42", 18, 44], bloom: 0.35, tint: [1.05, 1, 0.94], sat: 1.02 },
    harborcity: { sky: "#b8d8ea", hemi: ["#fbfdff", "#7a7a6a", 0.92], sun: ["#fff0d8", 1.15], fog: ["#d8e8f0", 26, 58], bloom: 0.18, tint: [1.02, 1.01, 0.99], sat: 1.04 },
    tower: { sky: "#cfc6e0", hemi: ["#f6f0ff", "#5a5070", 0.85], sun: ["#ffe8d0", 1], fog: ["#d8d0e8", 20, 50], bloom: 0.35, tint: [1.02, 1, 1.04], sat: 1 },
    pier: {
     sky: "#9a9aa0",
     hemi: ["#d4d0d4", "#5a5260", 0.8],
     sun: ["#e8dcd0", 0.75],
     fog: ["#9a9aa0", 14, 40],
     bloom: 0.15,
     tint: [1, 0.98, 0.97],
     sat: 0.82,
     smoke: 1,
    },
   };
  function _() {
   n &&
    ((c = Math.min(window.devicePixelRatio || 1, !1 === Settings.fx ? 1 : 1.5)),
    (r = window.innerWidth),
    (l = window.innerHeight),
    n.setPixelRatio(c),
    n.setSize(r, l, !1),
    (i.style.width = r + "px"),
    (i.style.height = l + "px"),
    (e.aspect = r / l),
    (e.fov = r / l < 1 ? 40 : 28),
    e.updateProjectionMatrix(),
    Post.resize(r * c, l * c));
  }
  const D = {};
  function B(t) {
   if (!t) return;
   const e = new Set();
   t.traverse((t) => {
    (t.geometry && !t.geometry.userData.keep && !e.has(t.geometry) && (e.add(t.geometry), t.geometry.dispose()),
     t.shadow && t.shadow.map && (t.shadow.map.dispose(), (t.shadow.map = null)),
     [].concat(t.material || [], t.customDepthMaterial || []).forEach((t) => {
      e.has(t) ||
       (e.add(t),
       ["map", "emissiveMap", "alphaMap"].forEach((a) => {
        const s = t[a];
        !s || s.userData.keep || e.has(s) || (e.add(s), s.dispose());
       }),
       t.userData.keep || t.dispose());
     }));
   });
  }
  function z(t, e) {
   if (e && D[e]) return D[e];
   const a = new THREE.CanvasTexture(t);
   return (
    (a.magFilter = THREE.LinearFilter),
    (a.minFilter = THREE.LinearMipmapLinearFilter),
    (a.generateMipmaps = !0),
    (a.anisotropy = n ? Math.min(8, n.capabilities.getMaxAnisotropy()) : 1),
    (a.encoding = THREE.sRGBEncoding),
    e && ((D[e] = a), (a.userData.keep = 1)),
    a
   );
  }
  let A = null;
  function Z() {
   return (A || ((A = new THREE.MeshLambertMaterial({ map: z(Tiles.atlas, "atlas") })), (A.userData.keep = 1)), A);
  }
  const N = {};
  function Q(t, e) {
   const a = t + JSON.stringify(e || {});
   if (N[a]) return N[a];
   const s = z(Tiles.PROPS[t](), "p_" + t),
    o =
     e && e.add
      ? new THREE.MeshBasicMaterial({
         map: s,
         transparent: !0,
         depthWrite: !1,
         blending: THREE.AdditiveBlending,
         color: e.color || 16777215,
         fog: !1,
        })
      : e && e.basic
        ? new THREE.MeshBasicMaterial({ map: s, transparent: !0, depthWrite: !1, opacity: e.opacity || 1 })
        : new THREE.MeshLambertMaterial({
           map: s,
           alphaTest: 0.5,
           side: THREE.DoubleSide,
           emissive: e && e.emissive ? new THREE.Color(e.emissive) : new THREE.Color(0),
           emissiveMap: e && e.emissive ? s : null,
          });
   return ((o.userData.keep = 1), (N[a] = o), o);
  }
  function V(t) {
   return new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: t, alphaTest: 0.5 });
  }
  function F() {
   ((this.p = []), (this.n = []), (this.u = []));
  }
  function W(t, e, a, s, o, n, i, r) {
   const l = e,
    c = e + 1,
    d = a,
    f = a + 1,
    p = (r = r || 0) + s;
   t.quad([l, p, f], [c, p, f], [c, p, d], [l, p, d], Tiles.uv(o), [0, 1, 0]);
   const h = Tiles.uv(i || n),
    m = Tiles.uv(n);
   if (
    (t.quad(
     [l, r, f],
     [c, r, f],
     [c, p, f],
     [l, p, f],
     s <= 1
      ? ((t) => {
         const [e, a, s, o] = h;
         return [e, a + 0 * (o - a), s, a + (o - a) * Math.min(1, t)];
        })(s)
      : h,
     [0, 0, 1],
    ),
    s > 1)
   )
    for (let e = 1; e < Math.ceil(s); e++) {
     const a = r + e,
      s = Math.min(p, a + 1);
     t.quad([l, a, f + 5e-4], [c, a, f + 5e-4], [c, s, f + 5e-4], [l, s, f + 5e-4], Tiles.uv(n), [0, 0, 1]);
    }
   (t.quad([c, r, f], [c, r, d], [c, p, d], [c, p, f], m, [1, 0, 0]),
    t.quad([l, r, d], [l, r, f], [l, p, f], [l, p, d], m, [-1, 0, 0]),
    t.quad([c, r, d], [l, r, d], [l, p, d], [c, p, d], m, [0, 0, -1]));
  }
  function K(t, e, a, s, o, n, i) {
   const r = e,
    l = e + 1,
    c = a,
    d = a + 1;
   t.quad([r, s, d], [l, s, d], [l, o, c], [r, o, c], Tiles.uv(n), [0, 0.8, 0.6]);
   const f = Tiles.uv(i);
   (t.quad([l, 0, d], [l, 0, c], [l, o, c], [l, s, d], f, [1, 0, 0]),
    t.quad([r, 0, c], [r, 0, d], [r, s, d], [r, o, c], f, [-1, 0, 0]),
    t.quad([r, 0, d], [l, 0, d], [l, s, d], [r, s, d], f, [0, 0, 1]));
  }
  ((F.prototype.quad = function (t, e, a, s, o, n) {
   const [i, r, l, c] = o,
    d = this.p,
    f = this.n,
    p = this.u;
   [
    [t, i, r],
    [e, l, r],
    [a, l, c],
    [t, i, r],
    [a, l, c],
    [s, i, c],
   ].forEach(([t, e, a]) => {
    (d.push(t[0], t[1], t[2]), f.push(n[0], n[1], n[2]), p.push(e, a));
   });
  }),
   (F.prototype.mesh = function (t) {
    const e = new THREE.BufferGeometry();
    return (
     e.setAttribute("position", new THREE.Float32BufferAttribute(this.p, 3)),
     e.setAttribute("normal", new THREE.Float32BufferAttribute(this.n, 3)),
     e.setAttribute("uv", new THREE.Float32BufferAttribute(this.u, 2)),
     new THREE.Mesh(e, t)
    );
   }));
  const Y = new Set(["tree", "dtree"]);
  U.p3 = {};
  function U(t, e, a, s, o, n, i) {
   if (window.Props3D && Props3D.has(e)) {
    (U.p3[e] || (U.p3[e] = [])).push([a + 0.5, s + 0.5, o, n, i || 0]);
    return;
   }
   const r = t[e] || (t[e] = new F()),
    l = a + 0.5,
    c = i || 0;
   if (Y.has(e)) {
    const t = 0.48 * o,
     e = s + 0.5;
    return void [
     [1, 1],
     [1, -1],
    ].forEach(([a, s]) => {
     const o = 0.7071 * t * a,
      i = 0.7071 * t * s;
     r.quad(
      [l - o, c, e - i],
      [l + o, c, e + i],
      [l + o, c + n, e + i],
      [l - o, c + n, e - i],
      [0, 0, 1, 1],
      [0, 0.3, 1],
     );
    });
   }
   const d = 0.18 * n;
   r.quad(
    [l - o / 2, c, s + 0.5],
    [l + o / 2, c, s + 0.5],
    [l + o / 2, c + n, s + 0.5 - d],
    [l - o / 2, c + n, s + 0.5 - d],
    [0, 0, 1, 1],
    [0, 0.3, 1],
   );
  }
  const THEME_BASE = { library: "school", hall: "school", tower: "school", altar: "cave", mountain: "village", meadow: "village", oldtown: "city", harbor: "port", harborcity: "city", noon: "plain", seaside: "plain", night: "village" };
  const X = () => { const t = (MAPS[G.state.map] || {}).theme || G.state.map; return THEME_BASE[t] || t; };
  function J(t, e, a) {
   const s = X();
   return "." === t || (BLOCK.has(t) && !"~".includes(t))
    ? "school" === s
      ? "stonef"
      : "cave" === s || "mine" === s
        ? "cave"
        : "pier" === s
          ? "pier"
          : "forest" === s
            ? "dgrass" + ((7 * e + 3 * a) % 2)
            : "w" === t || "v" === t
              ? "soil"
              : "grass" + ((13 * e + 7 * a) % 4)
    : { ",": "dirt", "=": "road", h: "shgrass", f: "flowers", F: "wood", G: "stonef", c: "cave", k: "pier", _: "sand" }[t] ||
       "grass0";
  }
  function tt(t, e) {
   let a = (function (t) {
    t = t || [55, 33, 12];
    const e = Math.random() * (t[0] + t[1] + t[2]);
    return e < t[0] ? 0 : e < t[0] + t[1] ? 1 : 2;
   })(e);
   const s = MONSTERS[t];
   return (s && G.partyLevel && G.partyLevel() >= s.lv + 4 && a < 2 && Math.random() < 0.5 && a++, a);
  }
  function et(t, e, a, s) {
   return Object.assign({ kind: "mon", id: t, x: e, y: a, px: e, pz: a, dir: 0, solid: 1, cd: 0, mv: 1 }, s || {});
  }
  function at() {
   const t = G.dueResidues ? G.dueResidues() : [];
   (u
    .filter((t) => t.residue)
    .forEach((t) => {
     ((t.gone = 1), ft(t));
    }),
    h &&
     !h.town &&
     t.length &&
     t.slice(0, 2).forEach((t) => {
      for (let e = 0; e < 60; e++) {
       const e = g.x + rnd(9) - 4,
        a = g.y + rnd(9) - 4;
       if (kt(e, a) && Math.abs(e - g.x) + Math.abs(a - g.y) > 2) {
        const s = et("residue", e, a, { residue: 1, qid: t, home: [e, a] });
        (u.push(s), n && mt(s));
        break;
       }
      }
     }));
  }
  function st() {
   (f && (t.remove(f), B(f)), (f = new THREE.Group()), (p = []));
   const mapGrp = f;
   const e = $("#warpTags");
   e && (e.innerHTML = "");
   const s = new F(),
    o = new F(),
    n = {},
    seenS = new Set(),
    seenA = new Set(),
    i = m.length,
    r = m[0].length,
    l = X(),
    c = "school" === l ? 1.5 : 1.3,
    d = (h.warps || []).map((t) => {
     const e = 0 === t.y ? -1 : t.y === i - 1 ? 1 : 0,
      a = e ? 0 : 0 === t.x ? -1 : t.x === r - 1 ? 1 : 0,
      s =
       t.kind ||
       {
        cave: "caveMouth",
        mine: "caveMouth",
        city: "stoneGate",
        port: "stoneGate",
        pier: "dock",
        cavedeep: "caveMouth",
        minedeep: "caveMouth",
        fogpier: "dock",
       }[t.to] ||
       "woodGate";
     return Object.assign({}, t, { nx: a, nz: a || e ? e : 1, kind: s, locked: !(!t.need || G.state.flags[t.need]) });
    }),
    u = (t, e) => d.some((a) => Math.abs(t - (a.x + a.nx)) <= 2 && Math.abs(e - (a.y + a.nz)) <= 2);
   for (let t = -3; t < i + 3; t++)
    for (let e = -4; e < r + 4; e++) {
     const a = t >= 0 && e >= 0 && t < i && e < r,
      d = a ? m[t][e] : "OUT";
     if (!a) {
      const a =
       "school" === l
        ? "walltop"
        : "cave" === l || "mine" === l
          ? "rock"
          : "pier" === l || "port" === l
            ? "water"
            : "forest" === l
              ? "dgrass0"
              : "grass1";
      if ((s.quad([e, 0, t + 1], [e + 1, 0, t + 1], [e + 1, 0, t], [e, 0, t], Tiles.uv(a), [0, 1, 0]), u(e, t)))
       continue;
      "forest" === l || "plain" === l || "village" === l
       ? (31 * e + 17 * t) % 3 == 0 && U(n, "forest" === l ? "dtree" : "tree", e, t, 1.8, 2.6)
       : "cave" === l || "mine" === l
         ? W(o, e, t, 1.4, "rock", "rock")
         : "school" === l && W(o, e, t, c, "walltop", "wall");
      continue;
     }
     "~" === d
      ? p.push({ water: 1, x: e, y: t })
      : s.quad([e, 0, t + 1], [e + 1, 0, t + 1], [e + 1, 0, t], [e, 0, t], Tiles.uv(J(d, e, t)), [0, 1, 0]);
     const f = t === i - 1;
     switch (d) {
      case "T":
       U(n, "forest" === l || "cave" === l ? "dtree" : "tree", e, t, 1.5, 2.15);
       break;
      case "W":
       W(o, e, t, f ? 0.35 : c, "school" === l ? "walltop" : "stone", "school" === l ? "wall" : "stone");
       break;
      case "R":
       W(o, e, t, f ? 0.4 : h.lowWall || 1.1, "rock", "rock");
       break;
      case "H":
       W(o, e, t, 1.4, h.warm ? "roof2" : "roof", "hwall", (5 * e + t) % 3 == 0 ? "hdoor" : "hwin");
       break;
      case "^":
       (K(o, e, t, 1.4, 2.3, h.warm ? "roof2" : "roof", "hwall"),
        (7 * e) % 5 == 0 && U(n, "chimney", e, t, 0.35, 0.9, 1.9));
       break;
      case "D":
       "library" === h.theme ? U(n, "bookshelf", e, t, 1.05, 1.75) : W(o, e, t, 0.55, "desk", "desk");
       break;
      case "X":
       W(o, e, t, 0.8, "counter", "counter");
       break;
      case "P":
       W(o, e, t, c, "walltop", "wall", "mural");
       break;
      case "p":
       (W(o, e, t, 1.8, "plant", "plant"),
        (e + t) % 3 == 0 && (U(n, "chimney", e, t, 0.4, 1.4, 1.8), p.push({ smokeStack: 1, x: e, y: t })));
       break;
      case "o":
       W(o, e, t, 0.45, "coal", "coal");
       break;
      case "g":
       U(n, "gate", e, t, 1, 1.9);
       break;
      case "n":
       U(n, "fence", e, t, 1, 0.85);
       break;
      case "w":
       U(n, "wcrop", e, t, 0.95, 0.9);
       break;
      case "v":
       U(n, "gcrop", e, t, 0.95, 1);
       break;
      case "s":
       U(n, "sign", e, t, 0.8, 0.95);
       break;
      case "r":
       U(n, "recycle", e, t, 0.8, 0.95);
       break;
      case "M":
       (U(n, "mirror", e, t, 0.95, 1.8), p.push({ light: 1, x: e, y: t, color: 12576511, i: 0.6, d: 3 }));
       break;
      case "Q":
       (U(n, "mill", e, t, 0.8, 1.9), p.push({ mill: 1, x: e, y: t }));
       break;
      case "C":
       p.push({ crystal: 1, x: e, y: t });
       break;
      case "L":
       (U(n, "lampOn", e, t, 0.5, 1.6),
        p.push({ light: 1, x: e, y: t, color: 16773280, i: 1.4, d: 5, h: 1.45, glow: 1 }));
       break;
      case "l":
       U(n, "lampOff", e, t, 0.5, 1.6);
       break;
      case "B":
       (U(n, "pileOn", e, t, 1, 1.05), p.push({ fire: 1, x: e, y: t }));
       break;
      case "b":
       U(n, "pileOff", e, t, 1, 1.05);
       break;
      case "Y":
       if (window.Models3D && Models3D.hasBldg("temple")) {
        const b = Models3D.buildBldg("temple", 2.7);
        b && (b.position.set(e + 0.5, 0, t + 0.5), mapGrp.add(b));
       } else {
        U(n, "temple", e, t, 3.4, 2.6);
       }
       break;
      case "K":
       if (window.Models3D && Models3D.hasBldg("church")) {
        const b = Models3D.buildBldg("church", 2.5);
        b && (b.position.set(e + 0.5, 0, t + 0.5), mapGrp.add(b));
       } else {
        U(n, "church", e, t, 2.8, 3.2);
       }
       break;
      case "U":
       U(n, "shrine", e, t, 1.5, 1.5);
       break;
      case "O":
       U(n, "loom", e, t, 1.2, 1.05);
       break;
      case "J":
       U(n, "boat", e, t, 2.4, 1.05);
       break;
      case "A":
       if (window.Models3D && Models3D.hasBldg("qilou")) {
        if (!seenA.has(e + "," + t)) {
         let x1 = e;
         for (; x1 + 1 < r && "A" === m[t][x1 + 1] && !seenA.has(x1 + 1 + "," + t);) x1++;
         for (let x = e; x <= x1; x++) seenA.add(x + "," + t);
         let cur = e;
         for (; cur <= x1;) {
          const rem = x1 - cur + 1,
           seg = 3 === rem ? 3 : Math.min(2, rem),
           b = Models3D.buildBldg("qilou", seg - 0.06);
          if (b) {
           const bx = new THREE.Box3().setFromObject(b),
            bz = Math.max(0.2, bx.max.z - bx.min.z);
           if (bz > 1.35) b.scale.z *= 1.35 / bz;
           b.position.set(cur + seg / 2, 0, t + 0.45);
           mapGrp.add(b);
          }
          cur += seg;
         }
        }
       } else {
        W(o, e, t, f ? 0.4 : 2.1, h.warm ? "roof" : "roof2", "hwall", (5 * e + t) % 2 == 0 ? "hdoor" : "hwin");
       }
       break;
      case "E":
       (U(n, "lanternR", e, t, 0.55, 1.2, 0.5), p.push({ light: 1, x: e, y: t, color: 16752762, i: 1.3, d: 4.5, h: 1.2, glow: 1 }));
       break;
      case "e":
       U(n, "lanternRoff", e, t, 0.55, 1.2, 0.5);
       break;
      case "Z":
       if (window.Models3D && Models3D.hasBldg("clock")) {
        const b = Models3D.buildBldg("clock", 2.4);
        b && (b.position.set(e + 0.5, 0, t + 0.5), mapGrp.add(b));
       } else {
        U(n, "clock", e, t, 1.3, 2.6);
       }
       break;
      case "S":
       if (window.Models3D && Models3D.hasBldg("atayal")) {
        if (!seenS.has(e + "," + t)) {
         const qS = [[e, t]];
         seenS.add(e + "," + t);
         let minX = e, maxX = e, minY = t, maxY = t;
         for (; qS.length;) {
          const [cx, cy] = qS.shift();
          minX = Math.min(minX, cx); maxX = Math.max(maxX, cx);
          minY = Math.min(minY, cy); maxY = Math.max(maxY, cy);
          [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dy]) => {
           const nx = cx + dx, ny = cy + dy;
           nx >= 0 && nx < r && ny >= 0 && ny < i && "S" === m[ny][nx] && !seenS.has(nx + "," + ny) &&
            (seenS.add(nx + "," + ny), qS.push([nx, ny]));
          });
         }
         const cw = maxX - minX + 1,
          b = Models3D.buildBldg("atayal", cw + 0.25);
         b && (b.position.set((minX + maxX + 1) / 2, 0, (minY + maxY + 1) / 2), mapGrp.add(b));
        }
       } else {
        U(n, "slate", e, t, 1.7, 1.4);
       }
       break;
      case "q":
       if ("plaza" === G.state.map && window.Models3D && Models3D.hasMon("statue")) {
        const b = MonModel.build("statue", 2.1);
        b && (b.position.set(e + 0.5, 0, t + 0.5), mapGrp.add(b));
       } else {
        U(n, "statue", e, t, 1.1, 1.9);
       }
       break;
      default:
       ("." !== d && "f" !== d) ||
        h.town ||
        "plain" === l ||
        (37 * e + 11 * t) % 23 != 0 ||
        U(n, "bush", e, t, 0.7, 0.5);
     }
    }
   (d.forEach((t) => {
    const e = t.x + t.nx,
     a = t.y + t.nz;
    if (1 === t.nz) "dock" === t.kind ? U(n, "dock", e, a, 2.6, 1.5) : U(n, "signpost", t.x + 1, t.y, 0.75, 1.2);
    else {
     const s = "caveMouth" === t.kind ? [3.2, 2.7] : "dock" === t.kind ? [2.6, 1.8] : [2.9, 2.9];
     (U(n, t.kind, e, a, s[0], s[1]), U(n, "signpost", t.x + (t.nx ? 0 : 1.4), t.y + (t.nx ? 1.2 : 0), 0.7, 1.1));
    }
    const s = t.locked ? 16747114 : 16769658,
     o = new THREE.Mesh(
      new THREE.RingGeometry(0.26, 0.44, 28),
      new THREE.MeshBasicMaterial({
       color: s,
       transparent: !0,
       opacity: 0.85,
       depthWrite: !1,
       blending: THREE.AdditiveBlending,
       fog: !1,
      }),
     );
    ((o.rotation.x = -Math.PI / 2), o.position.set(t.x + 0.5, 0.04, t.y + 0.5), f.add(o));
    const i = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 2.4), Q("ray", { add: 1, color: s }));
    (i.position.set(t.x + 0.5, 1.2, t.y + 0.5), f.add(i));
    const r = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.46), Q("arrow", { basic: 1 }));
    (r.position.set(t.x + 0.5, 1.55, t.y + 0.55),
     (r.rotation.z = -1 === t.nz ? 0 : 1 === t.nz ? Math.PI : 1 === t.nx ? -Math.PI / 2 : Math.PI / 2),
     f.add(r));
    const l = (t) => ((MAPS[t] || {}).objs || []).find((t) => ut[t.scene] && !G.state.flags["done_" + t.scene]),
     c = l(t.to) || ((MAPS[t.to] || {}).warps || []).map((t) => (t.to !== G.state.map ? l(t.to) : null)).find(Boolean),
     d = document.createElement("div");
    ((d.className = "warptag" + (t.locked ? " locked" : "") + (c ? " bosswarp" : "")),
     (d.innerHTML =
      `<span class="wa">➜</span>${t.locked ? "🔒 " : ""}前往 ${esc((MAPS[t.to] || {}).name || "")}` +
      (c
       ? `<span class="wboss"><span class="mico">${Art.monster(MONSTERS[ut[c.scene]].art)}</span>首領在這裡</span>`
       : "")),
     $("#warpTags").appendChild(d),
     p.push({
      warpFx: 1,
      ring: o,
      pillar: i,
      arrow: r,
      tag: d,
      x: t.x,
      y: t.y,
      light: 1,
      color: s,
      i: 0.8,
      d: 3.2,
      h: 1.2,
     }));
   }),
    (h.npcs || []).forEach((t) => {
     t.talk &&
      t.talk.startsWith("shop:") &&
      (!t.flag || G.flagOk(t.flag)) &&
      U(n, "shopSign", t.x + 1.1, t.y - 0.2, 1.7, 1.5);
    }));
   for (let t = 0; t < i; t++)
    for (let e = 0; e < r; e++)
     ("C" === m[t][e] && U(n, "healSign", e + 1.1, t - 0.1, 1.5, 1.3),
      "r" === m[t][e] && U(n, "recycleSign", e + 0.9, t - 0.3, 1.3, 1.15));
   const g = s.mesh(Z());
   ((g.receiveShadow = !0), f.add(g));
   const y = o.mesh(Z());
   ((y.castShadow = !0),
    (y.receiveShadow = !0),
    f.add(y),
    Object.keys(n).forEach((t) => {
     const e = n[t].mesh(Q(t));
     ((e.castShadow = !0), (e.receiveShadow = !0), (e.customDepthMaterial = V(Q(t).map)), f.add(e));
    }),
    Object.keys(U.p3).forEach((t) => f.add(Props3D.instanced(t, U.p3[t]))),
    (U.p3 = {}));
   const b = p.filter((t) => t.water);
   if (b.length) {
    const t = new F();
    b.forEach((e) =>
     t.quad(
      [e.x, -0.12, e.y + 1],
      [e.x + 1, -0.12, e.y + 1],
      [e.x + 1, -0.12, e.y],
      [e.x, -0.12, e.y],
      [0, 0, 1, 1],
      [0, 1, 0],
     ),
    );
    const e = z(Tiles.PROPS.glow(), null),
     a = document.createElement("canvas");
    a.width = a.height = 32;
    const s = a.getContext("2d");
    ((s.fillStyle = "#2f6fb0"), s.fillRect(0, 0, 32, 32));
    for (let t = 0; t < 14; t++)
     ((s.fillStyle = t % 3 ? "#4f8fd0" : "#9fd0ff"), s.fillRect((11 * t) % 32, (7 * t) % 32, 5, 1));
    const o = z(a, "waterTex");
    ((o.wrapS = o.wrapT = THREE.RepeatWrapping), e.dispose());
    const n = t.mesh(
     new THREE.MeshLambertMaterial({ map: o, transparent: !0, opacity: 0.92, emissive: new THREE.Color(666186) }),
    );
    ((n.receiveShadow = !0), (n.userData.water = o), f.add(n), p.push({ waterMesh: n }));
   }
   (p.forEach((t) => {
    if (t.crystal) {
     const e = new THREE.OctahedronGeometry(0.32, 0),
      a = new THREE.Mesh(
       e,
       new THREE.MeshLambertMaterial({ color: 12578815, emissive: 4897023, emissiveIntensity: 0.9, flatShading: !0 }),
      );
     (a.position.set(t.x + 0.5, 0.9, t.y + 0.5), (a.scale.y = 1.5), (a.castShadow = !0), f.add(a), (t.mesh = a));
     const s = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.42, 0.3, 8), Z());
     (s.position.set(t.x + 0.5, 0.15, t.y + 0.5),
      f.add(s),
      (t.light = 1),
      (t.color = 9427199),
      (t.i = 1.6),
      (t.d = 4.5),
      (t.h = 0.9),
      (t.glow = 1));
    }
    if (t.mill) {
     const e = window.Props3D && Props3D.has("mill") ? Props3D.make("blades") : new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.4), Q("blades"));
     (window.Props3D && Props3D.has("mill") ? e.position.set(t.x + 0.5, 1.38, t.y + 0.82) : e.position.set(t.x + 0.5, 1.75, t.y + 0.35), f.add(e), (t.mesh = e));
    }
    if (
     (t.fire &&
      ((t.light = 1), (t.color = 16747066), (t.i = 1.8), (t.d = 4), (t.h = 0.6), (t.flicker = 1), (t.emit = "fire")),
     t.smokeStack && (t.emit = "smoke"),
     t.glow)
    ) {
     const e = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.4), Q("glow", { add: 1, color: t.color }));
     (e.position.set(t.x + 0.5, t.h || 1, t.y + 0.6), f.add(e), (t.glowMesh = e));
    }
   }),
    Particles.reset(f, T, m, h),
    (() => {
     if (!window.Models3D) return;
     const mp = G.state.map;
     if (("tower" === mp || "city" === mp) && Models3D.hasBldg("clock")) {
      const b = Models3D.buildBldg("clock", "tower" === mp ? 4.2 : 3.6);
      b && (b.position.set("tower" === mp ? r / 2 : 12.5, 0, -2.2), f.add(b));
     }
     if ("lantern" === mp && Models3D.hasBldg("hall")) {
      const b = Models3D.buildBldg("hall", 5.0);
      b && (b.position.set(11.5, 0, -2.1), f.add(b));
     }
    })(),
    t.add(f));
   const w = a.shadow.camera,
    k = 0.75 * Math.max(r, i) + 4;
   ((w.left = -k), (w.right = k), (w.top = k), (w.bottom = -k), (w.near = 1), (w.far = 80), w.updateProjectionMatrix());
  }
  function ot() {
   const e = T;
   ((t.background = new THREE.Color(e.sky)),
    (t.fog = new THREE.Fog(new THREE.Color(e.fog[0]), e.fog[1], e.fog[2])),
    s.color.set(e.hemi[0]),
    s.groundColor.set(e.hemi[1]),
    (s.intensity = e.hemi[2]),
    a.color.set(e.sun[0]),
    (a.intensity = e.sun[1]),
    (Post.params.bloom = e.bloom),
    (Post.params.tint = e.tint),
    (Post.params.sat = e.sat));
  }
  const nt = 1.62,
   it = 51.84 / 44;
  function rt(t, e, a) {
   const s = t.userData.sheet;
   if (t.userData.f === e + "," + a) return;
   t.userData.f = e + "," + a;
   const o = s.COLS.length,
    n = e / o,
    i = (e + 1) / o,
    r = 1 - a / 8,
    l = 1 - (a + 1) / 8,
    c = t.geometry.attributes.uv;
   (c.setXY(0, n, r), c.setXY(1, i, r), c.setXY(2, n, l), c.setXY(3, i, l), (c.needsUpdate = !0));
  }
  function lt(t) {
   const e = new THREE.Mesh(
    new THREE.PlaneGeometry(t || 0.9, 0.55 * (t || 0.9)),
    Q("shadow", { basic: 1, opacity: 0.85 }),
   );
   return ((e.rotation.x = -Math.PI / 2), (e.position.y = 0.01), e);
  }
  function ct(t, e, a) {
   const s = Puppet.build(t, e, a);
   return (s.add(lt(0.95)), s);
  }
  function dt(t, e, a, s, o, n) {
   t.userData.puppet
    ? Puppet.pose(t, e, s, a, E, o, n)
    : rt(
       t.userData.spr,
       (function (t, e, a) {
        return a ? Pixel.COLS.indexOf(a) : t ? Math.floor(8 * e) % 4 : 4 + (Math.floor(1.2 * E) % 2);
       })(a, s, o),
       e,
      );
  }
  function ft(t) {
   (t.obj && (o.remove(t.obj), B(t.obj), (t.obj = null)), t.tag && (t.tag.remove(), (t.tag = null)));
  }
  function pt() {
   return Object.assign({}, G.state.look, { suit: G.state.equip.suit, head: G.state.equip.head });
  }
  function ht() {
   (o.children.slice().forEach((t) => B(t)),
    o.clear(),
    u.forEach((t) => {
     ((t.obj = null), t.tag && (t.tag.remove(), (t.tag = null)));
    }),
    (g.obj = ct("me", pt())),
    (g.lookKey = JSON.stringify(pt())),
    Puppet.xray(g.obj),
    o.add(g.obj),
    (b = G.state.party
     .filter((t) => "me" !== t)
     .slice(0, 3)
     .map((t, e) => {
      const a = ct("ying" === t && !1 === G.state.flags.yingLit ? "ying_dim" : t);
      o.add(a);
      const s = y[Math.min(y.length - 1, 2 * (e + 1))] || [g.x, g.y];
      return { id: t, obj: a, px: s[0], pz: s[1], dir: g.dir, walkT: 0 };
     })),
    u.forEach(mt));
  }
  function mt(t) {
   if (!t.gone) {
    if ("npc" === t.kind) t.obj = ct(t.art || "npc", null, t.seed);
    else if ("mon" === t.kind) {
     const e = MONSTERS[t.id],
      a = (e.elite ? 1.6 : e.myth ? 1.4 : 1.25) * [1, 1.14, 1.3][t.rank || 0],
      s = MonModel.build(e.art, a, {
       ghost: !!t.residue,
       emissive: t.residue ? 3811978 : 2 === t.rank ? 5902344 : 1 === t.rank ? 3811848 : T && T.dark ? 2763306 : 0,
      }),
      o = s.userData.mon.card,
      n = t.residue ? 11049727 : 2 === t.rank ? 16738896 : 1 === t.rank ? 16765024 : t.myth ? 13148415 : 16773312;
     (MonModel.silhouette(s, n),
      (t.obj = new THREE.Group()),
      t.obj.add(s),
      t.obj.add(lt(0.8 * a)),
      (t.obj.userData.spr = o),
      (t.obj.userData.model = s),
      (t.tagH = 1.1 * s.userData.mon.h + 0.3),
      (t.tag = (function (t) {
       const e = MONSTERS[t.id],
        a = e.art || t.id;
       bt[a] = bt[a] || Art.monster(a);
       const s = document.createElement("div"),
        o = t.residue ? "residue" : t.elite ? "elite" : t.myth ? "myth" : "mob",
        n = G.state.dex[t.id],
        i = t.rank || 0,
        r = t.residue
         ? "迷思殘影"
         : t.elite
           ? "精英・" + e.name
           : t.myth
             ? n
               ? "迷思・" + e.name
               : "迷思怪"
             : i
               ? RANKS[i].pre + e.name
               : "";
       ((s.className = "montag " + o + (i ? " rank" + i : "")),
        (s.innerHTML = `<span class="mico">${bt[a]}</span>${r ? `<span class="mtx">${esc(r)}</span>` : ""}${t.myth || t.residue ? "" : `<span class="mlv">${i ? "★".repeat(i) + " " : ""}Lv${e.lv + RANKS[i].lv}</span>`}`));
       const l = $("#monTags");
       l && l.appendChild(s);
       return s;
      })(t)));
    } else if ("station" === t.kind || "pickup" === t.kind) {
     const e = t.kind,
      a = new THREE.Mesh(
       new THREE.PlaneGeometry("station" === t.kind ? 0.85 : t.w || 0.6, "station" === t.kind ? 1.08 : t.h || 0.6),
       Q(t.prop || e, { emissive: "#665522" }),
      );
     (a.geometry.translate(0, "station" === t.kind ? 0.54 : (t.lift || 0) + (t.h || 0.6) / 2, -(t.back || 0)),
      (a.rotation.x = -0.22),
      (t.obj = new THREE.Group()),
      t.obj.add(a),
      t.obj.add(lt(0.7)),
      (t.obj.userData.spr = a));
     const s = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.2), Q("glow", { add: 1, color: 16770442 }));
     (s.position.set(0, "station" === t.kind ? 0.75 : (t.lift || 0) + 0.3, 0.05 - (t.back || 0)), t.obj.add(s), (t.obj.userData.glow = s));
    } else if ("trigger" === t.kind) {
     const e = ut[t.scene];
     if (e) {
      const a = MONSTERS[e],
       s = new THREE.Group(),
       o = window.Props3D && Props3D.has("lairGate") ? Props3D.make("lairGate", 3.2, 2.9) : new THREE.Mesh(new THREE.PlaneGeometry(3.2, 3.2), Q("lairGate", { emissive: "#552222" }));
      (o.isMesh ? (o.geometry.translate(0, 1.6, 0), o.position.set(0, 0, -1.4), (o.rotation.x = -0.15)) : o.position.set(0, 0, -1.6), s.add(o));
      const n = MonModel.build(a.art, 2.4, { emissive: 2756624 });
      (n.position.set(0, 0, -0.9), s.add(n));
      const i = n;
      s.userData.spr = n.userData.mon.card;
      const r = new THREE.Mesh(
       new THREE.RingGeometry(0.3, 0.5, 28),
       new THREE.MeshBasicMaterial({
        color: 16730682,
        transparent: !0,
        opacity: 0.85,
        depthWrite: !1,
        blending: THREE.AdditiveBlending,
        fog: !1,
       }),
      );
      ((r.rotation.x = -Math.PI / 2), (r.position.y = 0.04), s.add(r));
      const l = new THREE.Mesh(new THREE.PlaneGeometry(1, 3), Q("ray", { add: 1, color: 16734778 }));
      ((l.position.y = 1.5),
       s.add(l),
       (t.obj = s),
       (t.bossFx = { ring: r, pil: l, bs: i }),
       (t.tagH = 1.1 * n.userData.mon.h + 0.5),
       (t.tag = gt(
        "boss",
        `<span class="mico">${Art.monster(a.art)}</span><span class="mtx">👑 首領・${esc(a.name)}</span>`,
       )));
     } else {
      if (t.silent) return;
      {
       const e = new THREE.Mesh(
        new THREE.RingGeometry(0.22, 0.38, 24),
        new THREE.MeshBasicMaterial({
         color: 16773754,
         transparent: !0,
         opacity: 0.8,
         depthWrite: !1,
         blending: THREE.AdditiveBlending,
         fog: !1,
        }),
       );
       ((e.rotation.x = -Math.PI / 2),
        (e.position.y = 0.04),
        (t.obj = new THREE.Group()),
        t.obj.add(e),
        (t.bossFx = { ring: e }),
        (t.tagH = 1.2),
        (t.tag = gt("event", '<span class="mtx">！劇情</span>')));
      }
     }
    }
    t.obj && (t.obj.position.set(t.x + 0.5, 0, t.y + 0.5), o.add(t.obj));
   }
  }
  const ut = { boss1: "statue", boss2: "giant", boss3: "beast", boss4: "shadow", boss5: "ji" };
  function gt(t, e) {
   const a = document.createElement("div");
   ((a.className = "montag " + t), (a.innerHTML = e));
   const s = $("#monTags");
   return (s && s.appendChild(a), a);
  }
  function yt(t, a, s, o, n) {
   const i = new THREE.Vector3(a, s, o).project(e);
   let c = ((i.x + 1) / 2) * r,
    d = ((1 - i.y) / 2) * l;
   const f = i.z > 1 || c < 40 || c > r - 40 || d < 70 || d > l - 50;
   if (!f || n) {
    if (((t.style.display = "flex"), t.classList.toggle("edge", f), f)) {
     const e = r / 2,
      a = l / 2;
     let s = c - e,
      o = d - a;
     i.z > 1 && ((s = -s), (o = -o));
     const n = Math.min((r / 2 - 70) / Math.abs(s || 0.001), (l / 2 - 80) / Math.abs(o || 0.001));
     ((c = e + s * n), (d = a + o * n), t.style.setProperty("--ang", Math.atan2(o, s) + "rad"));
    }
    ((t.style.left = c + "px"), (t.style.top = d + "px"));
   } else t.style.display = "none";
  }
  const bt = {};
  function wt(t, e) {
   return u.find((a) => a.x === t && a.y === e && !a.gone && a.solid);
  }
  function kt(t, e, a) {
   const s = I(t, e);
   if (BLOCK.has(s)) return !1;
   const o = wt(t, e);
   return !(o && (!a || "trigger" !== o.kind));
  }
  function $t(t, e, a, s) {
   return !!kt(t + a, e + s) && (!a || !s || (kt(t + a, e) && kt(t, e + s)));
  }
  function Mt(t, e, a, s, o) {
   const n = m[0].length,
    i = m.length,
    r = new Map(),
    l = [[t, e]],
    c = (t, e) => e * n + t;
   for (r.set(c(t, e), null); l.length;) {
    const [d, f] = l.shift();
    if ((o && 1 === Math.max(Math.abs(d - a), Math.abs(f - s))) || (!o && d === a && f === s)) {
     const a = [];
     let s = c(d, f);
     for (; s !== c(t, e);) (a.unshift([s % n, Math.floor(s / n)]), (s = r.get(s)));
     return a;
    }
    for (const [t, e] of [
     [1, 0],
     [-1, 0],
     [0, 1],
     [0, -1],
     [1, 1],
     [1, -1],
     [-1, 1],
     [-1, -1],
    ]) {
     const p = d + t,
      h = f + e;
     if (p < 0 || h < 0 || p >= n || h >= i || r.has(c(p, h))) continue;
     const m = p === a && h === s,
      u = wt(p, h);
     ($t(d, f, t, e) || (m && !o && u && "mon" === u.kind)) && (r.set(c(p, h), c(d, f)), l.push([p, h]));
    }
   }
   return null;
  }
  let xt = null,
   vt = null;
  function Lt(t, a) {
   const s = new THREE.Vector2((t / r) * 2 - 1, (-a / l) * 2 + 1),
    o = new THREE.Raycaster();
   o.setFromCamera(s, e);
   const n = u
     .filter((t) => t.obj && !t.gone)
     .map((t) => t.obj.userData.spr)
     .filter(Boolean),
    i = o.intersectObjects(n, !1)[0];
   if (i) {
    const t = u.find((t) => t.obj && t.obj.userData.spr === i.object);
    if (t) return [t.x, t.y];
   }
   const c = o.ray.origin,
    d = o.ray.direction;
   if (Math.abs(d.y) < 1e-4) return null;
   for (let t = 1.6; t > 0.05; t -= 0.1) {
    const e = (t - c.y) / d.y;
    if (e <= 0) continue;
    const a = Math.floor(c.x + d.x * e),
     s = Math.floor(c.z + d.z * e),
     o = I(a, s);
    if (o && "LlgBrsCX".includes(o) && " " !== o && t <= ("g" === o ? 1.9 : "s" === o || "r" === o ? 1 : 1.5))
     return [a, s];
   }
   const f = -c.y / d.y;
   return [Math.floor(c.x + d.x * f), Math.floor(c.z + d.z * f)];
  }
  function Et(t) {
   !M &&
    h &&
    (Music.init(), (vt = { id: t.pointerId, x: t.clientX, y: t.clientY, t: Date.now(), moved: !1, dx: 0, dy: 0 }));
  }
  function Tt(t) {
   if (!vt || t.pointerId !== vt.id) return;
   const e = t.clientX - vt.x,
    a = t.clientY - vt.y;
   (Math.hypot(e, a) > 18 && ((vt.moved = !0), (g.path = []), (xt = null)), (vt.dx = e), (vt.dy = a));
   const s = $("#stick");
   if (s && vt.moved) {
    ((s.style.display = "block"), (s.style.left = vt.x + "px"), (s.style.top = vt.y + "px"));
    const t = Math.min(1, Math.hypot(e, a) / 50),
     o = Math.atan2(a, e);
    s.firstElementChild.style.transform = `translate(${Math.cos(o) * t * 34}px,${Math.sin(o) * t * 34}px)`;
   }
  }
  function Gt(t) {
   if (!vt || t.pointerId !== vt.id) return;
   const e = vt;
   vt = null;
   const a = $("#stick");
   if ((a && (a.style.display = "none"), e.moved || M)) return;
   const s = Lt(t.clientX, t.clientY);
   if (!s) return;
   const [o, n] = s,
    i = u.find((t) => !t.gone && t.x === o && t.y === n && "trigger" !== t.kind),
    r = I(o, n);
   if (i || ("LlgBrsCX".includes(r) && " " !== r)) {
    if (Math.max(Math.abs(g.x - o), Math.abs(g.y - n)) <= 1 && (!i || "mon" !== i.kind))
     return (Rt(o, n), void Ht(o, n));
    const t = Mt(g.x, g.y, o, n, !(i && ("mon" === i.kind || "pickup" === i.kind)));
    return void (t && ((g.path = t), (xt = i && "mon" === i.kind ? null : [o, n]), Ct(o, n)));
   }
   const l = Mt(g.x, g.y, o, n, !1);
   l && ((g.path = l), (xt = null), Ct(o, n));
  }
  let St = null;
  function Ct(e, a) {
   (St ||
    ((St = new THREE.Mesh(
     new THREE.RingGeometry(0.25, 0.36, 16),
     new THREE.MeshBasicMaterial({ color: 16774048, transparent: !0, depthWrite: !1 }),
    )),
    (St.rotation.x = -Math.PI / 2),
    t.add(St)),
    St.position.set(e + 0.5, 0.03, a + 0.5),
    (St.userData.t = 0.6),
    (St.visible = !0));
  }
  function Rt(t, e) {
   const a = Pixel.dirOf(t - g.x, e - g.y);
   null != a && (g.dir = a);
  }
  function Ht(t, e) {
   if (G.locked || Dialog.open || Battle.active) return;
   const a = u.find((a) => !a.gone && a.x === t && a.y === e);
   if (a && "npc" === a.kind) return ((a.dir = (g.dir + 4) % 8), Music.sfx("cursor"), void G.onInteract(a));
   if (a && "mon" === a.kind) return void jt(a, !1);
   if (a) return void G.onInteract(a);
   const s = I(t, e);
   "LlgBrsCX".includes(s) && G.onTile(s, t, e);
  }
  function Pt(t) {
   if (((E += t), !M && h)) {
    if (!g.moving) {
     const t = (function () {
      let t = 0,
       e = 0;
      if (
       ((P.ArrowUp || P.w) && (e -= 1),
       (P.ArrowDown || P.s) && (e += 1),
       (P.ArrowLeft || P.a) && (t -= 1),
       (P.ArrowRight || P.d) && (t += 1),
       vt && vt.moved)
      ) {
       const a = Math.atan2(vt.dy, vt.dx),
        s = [
         [1, 0],
         [1, 1],
         [0, 1],
         [-1, 1],
         [-1, 0],
         [-1, -1],
         [0, -1],
         [1, -1],
        ][(Math.round(a / (Math.PI / 4)) + 8) % 8];
       ((t = s[0]), (e = s[1]));
      }
      return t || e ? [t, e] : null;
     })();
     if (t) {
      let [e, a] = t;
      ((g.dir = Pixel.dirOf(e, a)),
       e && a && !$t(g.x, g.y, e, a) && ($t(g.x, g.y, e, 0) ? (a = 0) : $t(g.x, g.y, 0, a) && (e = 0)),
       (g.path = [[g.x + e, g.y + a]]),
       (xt = null));
     }
     if (g.path.length) {
      const [t, e] = g.path.shift();
      (function (t, e) {
       const a = u.find((a) => !a.gone && "mon" === a.kind && a.x === t && a.y === e);
       if (a) return (jt(a, Math.abs((a.dir - g.dir + 8) % 8) <= 1), (g.path = []), !1);
       const s = t - g.x,
        o = e - g.y;
       return $t(g.x, g.y, s, o)
        ? (y.unshift([g.x, g.y]),
          (y = y.slice(0, 10)),
          (g.fx = g.x),
          (g.fz = g.y),
          (g.x = t),
          (g.y = e),
          (g.t = 0),
          (g.moving = !0),
          (g.dir = Pixel.dirOf(s, o)),
          !0)
        : ((g.path = []), !1);
      })(t, e) || (xt = null);
     }
    }
    if (g.moving) {
     const e = Math.hypot(g.x - g.fx, g.y - g.fz) || 1;
     if (
      ((g.t = Math.min(1, g.t + (4.6 * t) / e)),
      (g.px = g.fx + (g.x - g.fx) * g.t),
      (g.pz = g.fz + (g.y - g.fz) * g.t),
      (g.walkT += t),
      g.t >= 1)
     ) {
      ((g.moving = !1), Music.sfx("step"));
      const t = (h.warps || []).find((t) => t.x === g.x && t.y === g.y);
      if (t) ((g.path = []), G.onWarp(t));
      else {
       const t = u.find((t) => !t.gone && "trigger" === t.kind && t.x === g.x && t.y === g.y);
       if (t) ((g.path = []), G.onInteract(t));
       else {
        const t = u.find((t) => !t.gone && "pickup" === t.kind && t.x === g.x && t.y === g.y);
        if ((t && G.onInteract(t), !g.path.length && xt)) {
         const [t, e] = xt;
         ((xt = null), Rt(t, e), Ht(t, e));
        }
       }
      }
     }
    } else g.walkT = 0;
    !(function (t) {
     (u.forEach((e) => {
      if ("mon" !== e.kind || e.gone) return;
      const a = 3.2 * t;
      ((e.px += clamp(e.x - e.px, -a, a)), (e.pz += clamp(e.y - e.pz, -a, a)));
     }),
      (L += t),
      L > 6 &&
       ((L = 0),
       (function () {
        if (!h || !g || G.locked || Battle.active) return;
        (h.spawns || []).forEach((t) => {
         if (!(u.filter((e) => "mon" === e.kind && !e.gone && e.rect === t.rect).length >= t.n))
          for (let e = 0; e < 40; e++) {
           const e = t.rect,
            a = e[0] + rnd(e[2] - e[0]),
            s = e[1] + rnd(e[3] - e[1]);
           if (
            kt(a, s) &&
            !u.some((t) => !t.gone && t.x === a && t.y === s) &&
            Math.abs(a - g.x) + Math.abs(s - g.y) > 7
           ) {
            const o = pick(t.ids),
             i = et(o, a, s, { rect: e, rank: tt(o, t.ranks || h.ranks) });
            (u.push(i), n && mt(i));
            break;
           }
          }
        });
       })()));
     if (((v += t), v < 0.55)) return;
     ((v = 0),
      u.forEach((t) => {
       if ("mon" !== t.kind || t.gone || t.myth || t.elite) return;
       const e = Math.abs(t.x - g.x) + Math.abs(t.y - g.y),
        a = MONSTERS[t.id],
        s = G.partyLevel() >= a.lv + 5,
        o = !T.dark || e <= Ot() + 1;
       let n = 0,
        i = 0;
       if (e <= 4 && o && !t.residue && !s)
        Math.abs(g.x - t.x) > Math.abs(g.y - t.y) ? (n = Math.sign(g.x - t.x)) : (i = Math.sign(g.y - t.y));
       else if (s && e <= 3) ((n = 0), (i = 0));
       else if (Math.random() < 0.5) {
        const t = pick([
         [1, 0],
         [-1, 0],
         [0, 1],
         [0, -1],
        ]);
        ((n = t[0]), (i = t[1]));
       }
       const r = t.x + n,
        l = t.y + i;
       if ((n || i) && r === g.x && l === g.y && !s) return ((t.dir = Pixel.dirOf(n, i)), void jt(t, !1, !0));
       const c = !t.rect || (r >= t.rect[0] && l >= t.rect[1] && r <= t.rect[2] && l <= t.rect[3]);
       (n || i) &&
        c &&
        kt(r, l, !0) &&
        !u.some((e) => e !== t && !e.gone && e.x === r && e.y === l) &&
        ((t.x = r), (t.y = l), (t.dir = Pixel.dirOf(n, i)));
      }));
    })(t);
   }
   b.forEach((e, a) => {
    const s = y[Math.min(y.length - 1, 1 * a + 1)] || [g.x, g.y],
     o = s[0],
     n = s[1],
     i = o - e.px,
     r = n - e.pz,
     l = Math.hypot(i, r);
    if (l > 0.02) {
     const a = Math.min(l, 4.6 * t * (l > 1.5 ? 1.6 : 1));
     ((e.px += (i / l) * a), (e.pz += (r / l) * a), (e.walkT += t));
     const s = Pixel.dirOf(Math.round(2 * i), Math.round(2 * r));
     null != s && (e.dir = s);
    } else e.walkT = 0;
   });
  }
  function jt(t, e, a) {
   M ||
    G.locked ||
    Dialog.open ||
    Battle.active ||
    (a && performance.now() < w) ||
    ((g.path = []), (xt = null), G.onEncounter(t, e, a));
  }
  function Ot() {
   let t = 0.7;
   return (
    G.state.party.forEach((e) => {
     const a = ITEMS[G.eqOf(e).weapon];
     a && a.light && (t = Math.max(t, !a.batt || G.state.batt > 0 ? ("me" === e ? a.light : 0.85 * a.light) : 0.9));
    }),
    t
   );
  }
  let It = null,
   qt = 0,
   _t = "";
  function Dt(a) {
   if (
    (It ||
     (function () {
      const e = 16767050,
       a = new THREE.Mesh(
        new THREE.RingGeometry(0.32, 0.52, 28),
        new THREE.MeshBasicMaterial({
         color: e,
         transparent: !0,
         opacity: 0.9,
         depthWrite: !1,
         blending: THREE.AdditiveBlending,
         fog: !1,
        }),
       );
      a.rotation.x = -Math.PI / 2;
      const s = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 3.4), Q("ray", { add: 1, color: e }));
      s.position.y = 1.7;
      const o = new THREE.Group();
      (o.add(a), o.add(s), t.add(o));
      const n = [];
      for (let e = 0; e < 14; e++) {
       const e = new THREE.Mesh(
        new THREE.CircleGeometry(0.2, 16),
        new THREE.MeshBasicMaterial({
         color: 16770698,
         transparent: !0,
         opacity: 0,
         depthWrite: !1,
         blending: THREE.AdditiveBlending,
         fog: !1,
        }),
       );
       ((e.rotation.x = -Math.PI / 2), (e.position.y = 0.05), t.add(e), n.push(e));
      }
      It = { g: o, ring: a, pil: s, dots: n, path: [], tgt: null, tag: $("#goalTag") };
     })(),
    (qt -= a),
    qt <= 0)
   ) {
    qt = 0.4;
    const t = G.objective();
    G.showGoal(t);
    const e =
     G.state.settings && G.state.settings.noGuide
      ? null
      : (function (t) {
         if (!t || null == t.x || !MAPS[t.map]) return null;
         if (t.map === G.state.map) return { x: t.x, y: t.y };
         const e = {},
          a = [G.state.map];
         for (e[G.state.map] = null; a.length;) {
          const s = a.shift();
          if (s === t.map) break;
          ((MAPS[s] || {}).warps || []).forEach((t) => {
           MAPS[t.to] && !(t.to in e) && ((e[t.to] = { m: s, w: t }), a.push(t.to));
          });
         }
         if (!(t.map in e)) return null;
         let s = t.map;
         for (; e[s].m !== G.state.map;) s = e[s].m;
         const o = e[s].w;
         return { x: o.x, y: o.y, via: o.to };
        })(t);
    It.tgt = e;
    const a = e ? [e.x, e.y, g.x, g.y, G.state.map].join() : "";
    if (a !== _t) {
     if (((_t = a), (It.path = []), e)) {
      const t = Mt(g.x, g.y, e.x, e.y, !kt(e.x, e.y)) || [];
      It.path = t
       .slice(0, -1)
       .filter((t, e) => e % 2 == 0)
       .slice(0, It.dots.length);
     }
     It.tag &&
      (It.tag.innerHTML = e
       ? e.via
         ? `<span class="wa">📍</span>目標：往 ${esc((MAPS[e.via] || {}).name || "")}`
         : '<span class="wa">📍</span>目標'
       : "");
    }
   }
   const s = It.tgt,
    o = !!s && !M;
   if (((It.g.visible = o), It.tag && (It.tag.style.display = o ? "flex" : "none"), !o))
    return void It.dots.forEach((t) => {
     t.material.opacity = 0;
    });
   It.g.position.set(s.x + 0.5, 0, s.y + 0.5);
   const n = (0.6 * E) % 1;
   (It.ring.scale.setScalar(0.8 + 0.9 * n),
    (It.ring.material.opacity = 0.95 * (1 - n)),
    (It.pil.material.opacity = 0.5 + 0.2 * Math.sin(3 * E)),
    (It.pil.rotation.y = Math.atan2(e.position.x - (s.x + 0.5), e.position.z - (s.y + 0.5))),
    It.dots.forEach((t, e) => {
     const a = It.path[e];
     a
      ? ((t.position.x = a[0] + 0.5),
        (t.position.z = a[1] + 0.5),
        (t.material.opacity = 0.45 + 0.55 * Math.max(0, Math.sin(4 * E - 0.7 * e))),
        t.scale.setScalar(0.85 + 0.3 * Math.max(0, Math.sin(4 * E - 0.7 * e))))
      : (t.material.opacity = 0);
    }),
    It.tag && yt(It.tag, s.x + 0.5, 3, s.y + 0.5, !0));
  }
  function Bt() {
   n &&
    h &&
    ((Post.params.focusY = 0.47 + 0.04 * H),
    (Post.params.focusW = 0.13 - 0.06 * H),
    (Post.params.blur = 1 + 0.6 * H),
    (Post.params.bloom = T.bloom * (1 + 0.3 * H)),
    Post.render(t, e));
  }
  function zt(t) {
   const s = Math.min(0.05, (t - x) / 1e3 || 0);
   ((x = t),
    n && h && !Battle3D.active
     ? (Pt(s),
       (function (t) {
        if ((Dt(t), !g || !g.obj)) return;
        (JSON.stringify(pt()) !== g.lookKey && ht(),
         g.obj.position.set(g.px + 0.5, 0, g.pz + 0.5),
         dt(g.obj, g.dir, g.moving || g.walkT > 0, g.walkT, null, t),
         b.forEach((e) => {
          (e.obj.position.set(e.px + 0.5, "ying" === e.id ? 0.25 + 0.08 * Math.sin(2.4 * E) : 0, e.pz + 0.5),
           dt(e.obj, e.dir, e.walkT > 0, e.walkT, null, t));
         }),
         u.forEach((a) => {
          if (a.obj)
           if (a.gone) ft(a);
           else {
            if (
             "npc" === a.kind &&
             (dt(a.obj, a.dir, !1, 0, null, t), Math.max(Math.abs(a.x - g.x), Math.abs(a.y - g.y)) <= 2 && !M)
            ) {
             const t = Pixel.dirOf(g.x - a.x, g.y - a.y);
             null != t && (a.dir = t);
            }
            if ("trigger" === a.kind && a.bossFx) {
             const t = (0.7 * E) % 1;
             (a.bossFx.ring.scale.setScalar(0.8 + 0.8 * t),
              (a.bossFx.ring.material.opacity = 0.9 * (1 - t)),
              a.bossFx.pil && (a.bossFx.pil.material.opacity = 0.45 + 0.2 * Math.sin(2.5 * E)),
              a.bossFx.bs && (a.bossFx.bs.position.y = 0.08 * Math.sin(1.5 * E)));
            }
            if (
             ("trigger" === a.kind && a.tag && yt(a.tag, a.x + 0.5, a.tagH, a.y + 0.5, ut[a.scene]),
             "mon" === a.kind && a.tag)
            ) {
             const t = new THREE.Vector3(a.px + 0.5, a.tagH || 1.4, a.pz + 0.5).project(e),
              s = t.z < 1 && Math.abs(t.x) < 1.05 && Math.abs(t.y) < 1.05;
             ((a.tag.style.display = s ? "flex" : "none"),
              s && ((a.tag.style.left = ((t.x + 1) / 2) * r + "px"), (a.tag.style.top = ((1 - t.y) / 2) * l + "px")));
            }
            if ("mon" === a.kind) {
             a.obj.position.set(a.px + 0.5, 0.02, a.pz + 0.5);
             const t = O[a.dir || 0][0];
             MonModel.idle(a.obj.userData.model, E, 0.45 * t, 0.06);
            }
            ("station" !== a.kind && "pickup" !== a.kind) ||
             ((a.obj.userData.spr.position.y = 0.05 * Math.sin(3 * E)),
             (a.obj.userData.glow.material.opacity = 0.5 + 0.3 * Math.sin(4 * E)));
           }
         }));
        const a = $("#talkMark");
        if (a) {
         let t =
          !M &&
          u.find(
           (t) =>
            !t.gone &&
            ("npc" === t.kind || "station" === t.kind) &&
            1 === Math.max(Math.abs(t.x - g.x), Math.abs(t.y - g.y)),
          );
         const s = h && h.seals;
         if (!t && !M && s) {
          const e = s.at.find(([t, e]) => 1 === Math.max(Math.abs(t - g.x), Math.abs(e - g.y)) && I(t, e) === s.from);
          e &&
           ((t = { x: e[0], y: e[1] }),
           G.state.flags.sealTapHint ||
            ((G.state.flags.sealTapHint = 1),
            toast("👆 點一下旁邊的機關（或面向它按空白鍵／Enter），就能啟動它。", 4200)));
         }
         if (t) {
          const s = new THREE.Vector3(t.x + 0.5, 2, t.y + 0.5).project(e);
          ((a.style.display = "block"),
           (a.style.left = ((s.x + 1) / 2) * r + "px"),
           (a.style.top = ((1 - s.y) / 2) * l + "px"));
         } else a.style.display = "none";
        }
        const s = [];
        T.dark &&
         s.push({
          x: g.px + 0.5,
          y: 1.4,
          z: g.pz + 0.7,
          c: 16769712,
          i: 1.7,
          d: 4 + 3 * Ot() + 0.08 * Math.sin(7 * E),
         });
        const o = b.find((t) => "ying" === t.id);
        (o &&
         !1 !== G.state.flags.yingLit &&
         s.push({ x: o.px + 0.5, y: 1.2, z: o.pz + 0.5, c: 13172656, i: T.dark ? 1.4 : 0.6, d: 4 }),
         p.forEach((e) => {
          if (
           (e.mesh && e.crystal && ((e.mesh.rotation.y += t), (e.mesh.position.y = 0.95 + 0.1 * Math.sin(2 * E + e.x))),
           e.mill && (e.mesh.rotation.z -= 1.8 * t),
           e.waterMesh && e.waterMesh.userData.water.offset.set(0.03 * E, 0.02 * Math.sin(0.7 * E)),
           e.glowMesh && (e.glowMesh.material.opacity = 0.55 + 0.15 * Math.sin(3 * E + e.x)),
           e.warpFx && e.tag && yt(e.tag, e.x + 0.5, 2.1, e.y + 0.5, !0),
           e.warpFx)
          ) {
           const t = (0.8 * E) % 1;
           (e.ring.scale.setScalar(0.8 + 0.6 * t),
            (e.ring.material.opacity = 0.9 * (1 - t)),
            (e.arrow.position.y = 1.5 + 0.12 * Math.sin(3 * E)),
            (e.pillar.material.opacity = 0.5 + 0.2 * Math.sin(2 * E)));
          }
          e.light &&
           s.push({
            x: e.x + 0.5,
            y: e.h || 1,
            z: e.y + 0.6,
            c: e.color,
            i: e.i * (e.flicker ? 0.8 + 0.35 * Math.random() : 1),
            d: e.d,
           });
         }),
         u.forEach((t) => {
          t.gone ||
           (("station" !== t.kind && "pickup" !== t.kind) ||
            s.push({ x: t.x + 0.5, y: 0.9, z: t.y + 0.6, c: 16770442, i: 0.9, d: 2.6 }),
           !T.dark ||
            "npc" !== t.kind ||
            ("kid" !== t.art && "ying" !== t.art) ||
            s.push({ x: t.x + 0.5, y: 1, z: t.y + 0.6, c: 16773296, i: 1, d: 3 }),
           t.residue && s.push({ x: t.px + 0.5, y: 0.8, z: t.pz + 0.5, c: 10128127, i: 0.8, d: 2.5 }));
         }));
        const n = g.px,
         i = g.pz;
        (s.sort((t, e) => Math.hypot(t.x - n, t.z - i) - Math.hypot(e.x - n, e.z - i)),
         d.forEach((t, e) => {
          const a = s[e];
          a
           ? (t.position.set(a.x, a.y, a.z), t.color.setHex(a.c), (t.intensity = a.i), (t.distance = a.d))
           : (t.intensity = 0);
         }),
         Particles.update(t, p, g, G.smokeLevel ? G.smokeLevel() : 0),
         St &&
          St.visible &&
          ((St.userData.t -= t),
          (St.material.opacity = Math.max(0, St.userData.t / 0.6)),
          St.scale.setScalar(0.6 - St.userData.t + 1),
          St.userData.t <= 0 && (St.visible = !1)));
       })(s),
       (function (t) {
        const s = m[0].length,
         o = m.length,
         n = clamp(g.px + 0.5, Math.min(s / 2, 3.5), Math.max(s / 2, s - 3.5)),
         i = clamp(g.pz + 0.5, Math.min(o / 2, 1.2), Math.max(o / 2, o - 2.5));
        ((S.x += (n - S.x) * Math.min(1, 5 * t)),
         (S.z += (i - S.z) * Math.min(1, 5 * t)),
         (H += ((R ? 1 : 0) - H) * Math.min(1, 2.5 * t)));
        const c = (r / l < 1 ? 1.25 : 1) * (1 - 0.28 * H),
         d = C > 0 ? (Math.random() - 0.5) * C : 0;
        ((C = Math.max(0, C - 2 * t)),
         e.position.set(S.x + d, 10.2 * c - 1.2 * H, S.z + 12.2 * c),
         e.lookAt(S.x + d, 0.6 + 0.5 * H, S.z),
         a.position.set(S.x + 7, 14, S.z + 9),
         a.target.position.set(S.x, 0, S.z));
       })(s),
       Bt())
     : n && Battle3D.active && Battle3D.frame(s),
    requestAnimationFrame(zt));
  }
  return {
   init: function () {
    if (((i = $("#map")), window.THREE)) {
     try {
      ((n = new THREE.WebGLRenderer({
       canvas: i,
       antialias: !1,
       powerPreference: "high-performance",
       preserveDrawingBuffer: !0,
      })),
       i.addEventListener(
        "webglcontextlost",
        (t) => {
         (t.preventDefault(), console.warn("WebGL context lost"));
        },
        !1,
       ),
       i.addEventListener(
        "webglcontextrestored",
        () => {
         try {
          (Object.values(D).forEach((t) => {
           t.needsUpdate = !0;
          }),
           h && (st(), ht(), ot()));
         } catch (t) {
          console.warn(t);
         }
        },
        !1,
       ));
     } catch (t) {
      return ((n = null), console.error("WebGL", t), void toast("這台裝置不支援 3D 畫面，請改用較新的瀏覽器。", 6e3));
     }
     ((n.shadowMap.enabled = !0),
      (n.shadowMap.type = THREE.PCFSoftShadowMap),
      (n.outputEncoding = THREE.sRGBEncoding),
      Tiles.build(),
      (t = new THREE.Scene()),
      (e = new THREE.PerspectiveCamera(28, 1, 0.5, 120)),
      (s = new THREE.HemisphereLight(16777215, 2236962, 0.6)),
      t.add(s),
      (a = new THREE.DirectionalLight(16777215, 1)),
      (a.castShadow = !0),
      a.shadow.mapSize.set(1024, 1024),
      (a.shadow.bias = -0.0015),
      (a.shadow.normalBias = 0.02),
      t.add(a),
      t.add(a.target));
     for (let e = 0; e < 8; e++) {
      const e = new THREE.PointLight(16777215, 0, 6, 1.6);
      (t.add(e), d.push(e));
     }
     ((o = new THREE.Group()),
      t.add(o),
      Post.init(n),
      window.addEventListener("resize", _),
      _(),
      i.addEventListener("pointerdown", Et),
      window.addEventListener("pointermove", Tt),
      window.addEventListener("pointerup", Gt),
      window.addEventListener("pointercancel", Gt),
      window.addEventListener("keydown", (t) => {
       ((P[t.key] = !0),
        (" " !== t.key && "Enter" !== t.key && "z" !== t.key) ||
         M ||
         (function () {
          const [t, e] = O[g.dir];
          Ht(g.x + t, g.y + e);
         })());
      }),
      window.addEventListener("keyup", (t) => {
       P[t.key] = !1;
      }));
    } else toast("3D 引擎載入失敗，請檢查網路後重新整理。", 8e3);
   },
   load: function (t, e, a, s) {
    ((h = MAPS[t]), (G.state.map = t), (T = q[h.theme || t] || q.city), (m = h.rows.map((t) => t.split(""))));
    const o = G.state.tiles[t] || {};
    (Object.keys(o).forEach((t) => {
     const [e, a] = t.split(",").map(Number);
     m[a] && (m[a][e] = o[t]);
    }),
     u.forEach((t) => ft(t)),
     (u = []));
    const i = $("#monTags");
    i && (i.innerHTML = "");
    const r = h.theme || t,
     l = (t, e) => {
      const a = m[e][t];
      BLOCK.has(a) &&
       !"CXrs".includes(a) &&
       (m[e][t] = "cave" === (THEME_BASE[r] || r) || "mine" === r ? (h.floorCh || "c") : "school" === (THEME_BASE[r] || r) ? "G" : "pier" === r ? "k" : ".");
     };
    ((h.npcs || []).forEach((t, e) => {
     (t.flag && !G.flagOk(t.flag)) ||
      (l(t.x, t.y),
      u.push({ kind: "npc", ...t, solid: 1, dir: "number" == typeof t.dir ? t.dir : j[t.dir] || 0, seed: e + 3 }));
    }),
     (h.objs || []).forEach((t) => {
      ("trigger" === t.type && G.state.flags["done_" + t.scene]) ||
       ("pickup" === t.type && G.state.flags["got_" + t.id]) ||
       ("station" === t.type && "mirrorMaze" === t.scene && G.state.flags.mazeOpen
        ? (m[t.y][t.x] = "c")
        : u.push({ kind: t.type, ...t, solid: "trigger" !== t.type && "pickup" !== t.type }));
     }),
     (h.myths || []).forEach((t) => {
      "beaten" !== G.state.dex[t.id] &&
       "recruited" !== G.state.dex[t.id] &&
       (l(t.x, t.y), u.push(et(t.id, t.x, t.y, { myth: 1, home: [t.x, t.y] })));
     }),
     (h.elites || []).forEach((t) => {
      (l(t.x, t.y), u.push(et(t.id, t.x, t.y, { elite: 1, home: [t.x, t.y], rematch: !!G.state.flags["elite_" + t.id] })));
     }),
     (h.spawns || []).forEach((t) => {
      for (let s = 0; s < t.n; s++)
       for (let s = 0; s < 40; s++) {
        const s = t.rect,
         o = s[0] + rnd(s[2] - s[0]),
         n = s[1] + rnd(s[3] - s[1]);
        if (kt(o, n) && Math.abs(o - e) + Math.abs(n - a) > 5) {
         {
          const e = pick(t.ids);
          u.push(et(e, o, n, { rect: s, rank: tt(e, t.ranks || h.ranks) }));
         }
         break;
        }
       }
     }),
     (g = {
      x: e,
      y: a,
      px: e,
      pz: a,
      fx: e,
      fz: a,
      tx: e,
      tz: a,
      t: 1,
      dir: "number" == typeof s ? s : j[s] || 0,
      path: [],
      moving: !1,
      walkT: 0,
     }),
     (y = Array.from({ length: 10 }, (t, s) => {
      for (const [t, o] of [
       [-1, 0],
       [1, 0],
       [0, -1],
       [0, 1],
      ]) {
       const n = e + t * Math.ceil(s / 2),
        i = a + o * Math.ceil(s / 2);
       if (s && m[i] && !BLOCK.has(m[i][n] || " ")) return [n, i];
      }
      return [e, a];
     })),
     n && (st(), ht(), ot()),
     at(),
     (S.x = e + 0.5),
     (S.z = a + 0.5),
     ($("#hudPlace").textContent = h.name),
     (function (t) {
      const e = $("#placeBanner");
      if (!e) return;
      ((e.querySelector("b").textContent = t), e.classList.remove("show"), e.offsetWidth, e.classList.add("show"));
     })(h.name),
     Music.play(h.music, "explore"),
     h.smokeMap && Music.setFog(G.smokeLevel()));
   },
   start: function () {
    k || ((k = !0), requestAnimationFrame(zt));
   },
   setTile: function (t, e, a) {
    ((m[e][t] = a),
     (G.state.tiles[G.state.map] = G.state.tiles[G.state.map] || {}),
     (G.state.tiles[G.state.map][t + "," + e] = a),
     n && st());
   },
   pickTile: Lt,
   removeEnt: function (t) {
    t.gone = 1;
   },
   findEnt: function (t) {
    return u.find((e) => !e.gone && t(e));
   },
   spawnResidues: at,
   buildStatic: () => n && st(),
   refreshParty: () => n && g && ht(),
   pause() {
    ((M = !0), g && (g.path = []));
   },
   resume() {
    G.locked || Dialog.open || Battle.active || (M = !1);
   },
   grace(t) {
    w = performance.now() + (t || 1200);
   },
   get paused() {
    return M;
   },
   get player() {
    return g;
   },
   get map() {
    return h;
   },
   get ents() {
    return u;
   },
   tileAt: I,
   T: 1,
   get renderer() {
    return n;
   },
   get camera() {
    return e;
   },
   get theme() {
    return T;
   },
   countTiles(t) {
    let e = 0;
    return (
     m.forEach((a) =>
      a.forEach((a) => {
       a === t && e++;
      }),
     ),
     e
    );
   },
   teleport(t, e) {
    ((g.x = t), (g.y = e), (g.px = g.fx = t), (g.pz = g.fz = e), (g.path = []), (g.moving = !1));
   },
   snapshot: function () {
    const t = document.createElement("canvas");
    return ((t.width = i.width), (t.height = i.height), n && h && (Bt(), t.getContext("2d").drawImage(i, 0, 0)), t);
   },
   shake(t) {
    C = t || 0.3;
   },
   cine(t) {
    R = t ? 1 : 0;
   },
   canvasTex: z,
   freeObj: B,
   propMat: Q,
   spriteMesh: function (t, e, a) {
    const s = new THREE.PlaneGeometry(it * (e || 1), nt * (a || 1));
    s.translate(0, (nt * (a || 1)) / 2, 0);
    const o = z(t.canvas),
     n = new THREE.MeshLambertMaterial({
      map: o,
      alphaTest: 0.5,
      side: THREE.DoubleSide,
      emissive: new THREE.Color(3815994),
      emissiveMap: o,
     }),
     i = new THREE.Mesh(s, n);
    return (
     (i.rotation.x = -0.22),
     (i.castShadow = !0),
     (i.customDepthMaterial = V(o)),
     (i.userData.sheet = t),
     (i.userData.tex = o),
     i
    );
   },
   setFrame: rt,
   shadowBlob: lt,
   depthMat: V,
   THEMES: q,
   GeoBuf: F,
   Tiles: Tiles,
  };
 })();
const Particles = (() => {
  let t = null,
   e = [],
   a = null,
   s = [];
  const o = [];
  return {
   reset: function (o, n, i, r) {
    ((a = o), (e = []), (s = []));
    const l = i[0].length,
     c = i.length,
     d = n.fireflies ? 60 : n.dust ? 70 : 30,
     f = new Float32Array(3 * d),
     p = new Float32Array(3 * d);
    for (let t = 0; t < d; t++) {
     const a = {
      x: Math.random() * l,
      y: 0.3 + 2 * Math.random(),
      z: Math.random() * c,
      ph: 6 * Math.random(),
      sp: 0.2 + 0.4 * Math.random(),
     };
     e.push(a);
     const s = new THREE.Color(n.fireflies ? 14221194 : n.dust ? 16769200 : 16777215);
     p.set([s.r, s.g, s.b], 3 * t);
    }
    const h = new THREE.BufferGeometry();
    (h.setAttribute("position", new THREE.BufferAttribute(f, 3)),
     h.setAttribute("color", new THREE.BufferAttribute(p, 3)));
    const m = Engine.canvasTex(Tiles.PROPS.glow(), "p_glow_pts");
    if (
     ((t = new THREE.Points(
      h,
      new THREE.PointsMaterial({
       size: n.fireflies ? 0.22 : 0.12,
       map: m,
       vertexColors: !0,
       transparent: !0,
       depthWrite: !1,
       blending: THREE.AdditiveBlending,
       opacity: n.fireflies || n.dust ? 0.9 : 0.35,
      }),
     )),
     o.add(t),
     n.smoke || r.smoke)
    )
     for (let t = 0; t < 14; t++) {
      const t = new THREE.Mesh(new THREE.PlaneGeometry(5, 3), Engine.propMat("smoke", { basic: 1, opacity: 0.6 }));
      (t.position.set(Math.random() * l, 0.8 + 1.5 * Math.random(), Math.random() * c),
       (t.rotation.x = -0.6),
       (t.userData.v = 0.2 + 0.3 * Math.random()),
       o.add(t),
       s.push(t));
     }
   },
   update: function (n, i, r, l) {
    if (!t) return;
    const c = t.geometry.attributes.position,
     d = performance.now() / 1e3;
    (e.forEach((t, e) => {
     ((t.x += Math.sin(d * t.sp + t.ph) * n * 0.3),
      (t.z += Math.cos(d * t.sp * 0.7 + t.ph) * n * 0.3),
      c.setXYZ(e, t.x, t.y + 0.2 * Math.sin(1.3 * d + t.ph), t.z));
    }),
     (c.needsUpdate = !0),
     (t.material.opacity = 0.35 + 0.1 * Math.sin(2 * d) + (t.material.size > 0.15 ? 0.4 : 0.3)),
     s.forEach((t) => {
      ((t.position.x += t.userData.v * n),
       t.position.x > 30 && (t.position.x = -6),
       (t.material.opacity = Math.min(0.75, 0.15 + 0.8 * l)));
     }),
     i.forEach((t) => {
      if (!t.emit) return;
      t.acc = (t.acc || 0) + n;
      const e = "fire" === t.emit ? 0.06 : 0.25;
      for (; t.acc > e;) {
       t.acc -= e;
       const s = new THREE.Mesh(
        new THREE.PlaneGeometry("fire" === t.emit ? 0.12 : 0.9, "fire" === t.emit ? 0.12 : 0.9),
        "fire" === t.emit
         ? Engine.propMat("spark", { add: 1, color: 16751162 })
         : Engine.propMat("smoke", { basic: 1, opacity: 0.55 }),
       );
       (s.position.set(t.x + 0.3 + 0.4 * Math.random(), "fire" === t.emit ? 0.4 : 2.9, t.y + 0.5),
        (s.userData = {
         life: "fire" === t.emit ? 0.9 : 3,
         v: "fire" === t.emit ? 1.2 : 0.5,
         max: "fire" === t.emit ? 0.9 : 3,
        }),
        a.add(s),
        o.push(s));
      }
     }));
    for (let t = o.length - 1; t >= 0; t--) {
     const e = o[t];
     ((e.userData.life -= n), (e.position.y += e.userData.v * n), (e.position.x += Math.sin(3 * d + t) * n * 0.2));
     const s = e.userData.life / e.userData.max;
     (e.scale.setScalar(e.userData.max > 1 ? 1 + 1.5 * (1 - s) : s),
      (e.userData.life <= 0 || e.parent !== a) &&
       (e.parent && e.parent.remove(e), e.geometry.dispose(), o.splice(t, 1)));
    }
   },
  };
 })();
const Battle3D = (() => {
  let t,
   e,
   a = !1,
   s = 0,
   o = null,
   n = null,
   i = null,
   r = !1,
   l = [],
   c = {},
   d = [],
   f = 0,
   p = [],
   h = null,
   m = 0;
  const u = {
    school: "stonef",
    forest: "dgrass0",
    village: "grass1",
    cave: "cave",
    plain: "shgrass",
    city: "road",
    mine: "cave",
    port: "road",
    pier: "pier",
    volt: "road",
    wilds: "shgrass",
    cradle: "cave",
    twin: "shgrass",
    tower: "cave",
    home: "road",
    pylon: "shgrass",
    summit: "cave",
    library: "wood",
    tribe: "grass1",
    plaza: "grass2",
    altar: "stonef",
    harbor: "sand",
    street: "road",
    demolish: "road",
    field: "shgrass",
    mount: "grass0",
    noontower: "dirt",
    lantern: "road",
    museum: "stonef",
    nightmaze: "stonef",
    city: "road",
   },
   g = {
    school: ["wall"],
    forest: ["dtree"],
    village: ["tree", "house"],
    cave: ["rock"],
    plain: ["wcrop", "tree"],
    city: ["house", "tree"],
    mine: ["rock"],
    port: ["house", "lampOn"],
    pier: ["lampOn"],
    volt: ["house", "lampOn"],
    wilds: ["wcrop", "tree"],
    cradle: ["rock"],
    twin: ["tree", "wcrop"],
    tower: ["rock"],
    home: ["house", "lampOn"],
    pylon: ["tree", "wcrop"],
    summit: ["rock"],
    library: ["wall"],
    tribe: ["slate", "tree"],
    plaza: ["tree", "shrine"],
    altar: ["statue", "rock"],
    harbor: ["boat", "house"],
    street: ["arcade", "lanternR"],
    demolish: ["house", "arcade"],
    field: ["gcrop", "tree"],
    mount: ["tree", "boat"],
    noontower: ["wcrop", "rock"],
    lantern: ["house", "lanternR"],
    museum: ["wall"],
    nightmaze: ["lanternRoff", "wall"],
   };
  function y() {
   if (!e) return;
   const a = window.innerWidth / window.innerHeight,
    s = a < 1,
    o = s ? -0.3 : 0.4;
   if (
    ((e.aspect = a),
    e.position.set(o, s ? 6.8 : 3.9, s ? 15.5 / Math.max(0.5, a) : 11),
    e.lookAt(o, 0.55, 0.3),
    e.updateProjectionMatrix(),
    (e.userData.base = e.position.clone()),
    (e.userData.look = new THREE.Vector3(o, 0.55, 0.3)),
    (e.userData.portrait = s),
    t && t.fog)
   ) {
    const a = Math.max(0, e.position.z - 11);
    ((t.fog.near = 9 + a), (t.fog.far = 26 + a));
   }
  }
  function b(t, e) {
   return new Promise((a) => {
    p.push({ dur: G.fastText ? 0.02 : t, t: 0, fn: e, res: a });
   });
  }
  window.addEventListener("resize", () => {
   r && y();
  });
  const w = (t) => 1 - Math.pow(1 - t, 3);
  function k(t) {
   const a = t.clone().project(e);
   return { x: ((a.x + 1) / 2) * window.innerWidth, y: ((1 - a.y) / 2) * window.innerHeight };
  }
  function $(a, s) {
   const o = Math.random() < 0.35,
    n = new THREE.Mesh(
     new THREE.CircleGeometry(o ? 0.22 + 0.2 * Math.random() : 0.07 + 0.05 * Math.random(), 10),
     new THREE.MeshBasicMaterial({
      color: o ? 1705490 : Math.random() < 0.65 ? 16718362 : 16742944,
      transparent: !0,
      opacity: o ? 0.55 : 1,
      depthWrite: !1,
      fog: !1,
     }),
    ),
    i = a.g.position,
    r = a.sz || 2;
   (n.position.set(
    i.x + (Math.random() - 0.5) * r,
    i.y + Math.random() * FOE_H(a) * 1.05,
    i.z + (Math.random() - 0.5) * r * 0.6,
   ),
    t.add(n));
   const l = (0.6 + 1.1 * Math.random()) * (s || 1),
    c = 6 * Math.random();
   d.push({
    obj: n,
    life: 1.3,
    update: (t) => {
     ((n.position.y += 0.016 * l * 1.2),
      (n.position.x += 0.004 * Math.sin(3 * f + c)),
      n.lookAt(e.position),
      (n.material.opacity = Math.min(o ? 0.55 : 1, t.life / 0.8)),
      o && n.scale.multiplyScalar(1.012));
    },
   });
  }
  function M(e, a) {
   const s = l[e];
   if (!s) return;
   const o = document.createElement("canvas");
   ((o.width = 64), (o.height = 64));
   const n = o.getContext("2d");
   ((n.strokeStyle = a || "#ffffff"),
    (n.lineWidth = 6),
    (n.lineCap = "round"),
    n.beginPath(),
    n.arc(10, 54, 48, -1.4, -0.1),
    n.stroke(),
    (n.strokeStyle = "#ffffff"),
    (n.lineWidth = 2),
    n.stroke());
   const i = new THREE.Mesh(
    new THREE.PlaneGeometry(0.9 * s.sz, 0.9 * s.sz),
    new THREE.MeshBasicMaterial({
     map: Engine.canvasTex(o),
     transparent: !0,
     blending: THREE.AdditiveBlending,
     depthWrite: !1,
     fog: !1,
    }),
   );
   (i.position.copy(s.g.position).add(new THREE.Vector3(0, 0.55 * FOE_H(s), 0.3)),
    t.add(i),
    d.push({
     obj: i,
     life: 0.3,
     update: (t) => {
      ((t.obj.material.opacity = t.life / 0.3), (t.obj.rotation.z -= 0.08));
     },
    }));
  }
  function x(e, a, s, o, n) {
   for (let i = 0; i < (s || 14); i++) {
    const s = new THREE.Mesh(
     new THREE.PlaneGeometry(0.16, 0.16),
     Engine.propMat("spark", { add: 1, color: a || 16777215 }),
    );
    (s.position.copy(e), t.add(s));
    const i = new THREE.Vector3(
     (Math.random() - 0.5) * (o || 3),
     Math.random() * (n || 3),
     1.5 * (Math.random() - 0.5),
    );
    d.push({
     obj: s,
     life: 0.6 + 0.3 * Math.random(),
     update: (t, e) => {
      (t.obj.position.addScaledVector(i, e), (i.y -= 4 * e), t.obj.scale.setScalar(Math.max(0.1, 1.5 * t.life)));
     },
    });
   }
  }
  async function v(e, a, s, o, n, foeId) {
   n = n || 1;
   const i = e && "object" == typeof e ? e : null,
    r = i ? null : c[e],
    f = l[a];
   if (!f) return;
   const p =
     i && i.pos
      ? i.pos.clone().add(new THREE.Vector3(-0.3, 0.9, 0))
      : r
        ? r.g.position.clone().add(new THREE.Vector3(-0.3, 1.1, 0))
        : f.g.position.clone().add(new THREE.Vector3(0, 0.55 * FOE_H(f), 0)),
    h = f.g.position.clone().add(new THREE.Vector3(0, 0.55 * FOE_H(f), 0.2)),
    [m, u] = o ? [h, p] : [p, h],
    colHex = foeId === "statue" ? 0xb49cff : foeId === "shadow" ? 0x9a4dff : foeId === "ji" ? 0xf5cc5a : s || 16774048,
    g = m.distanceTo(u),
    dir = u.clone().sub(m).normalize(),
    quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir),
    beamGrp = new THREE.Group();
   beamGrp.position.copy(m).lerp(u, 0.5);
   beamGrp.quaternion.copy(quat);
   const core = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11 * n, 0.16 * n, g, 12, 1, !0),
    new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: !0, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: !1, side: THREE.DoubleSide, fog: !1 }),
   );
   const outer = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28 * n, 0.36 * n, g, 12, 1, !0),
    new THREE.MeshBasicMaterial({ color: colHex, transparent: !0, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: !1, side: THREE.DoubleSide, fog: !1 }),
   );
   beamGrp.add(outer, core);
   for (let k = 0; k < 4; k++) {
    const ring = new THREE.Mesh(
     new THREE.TorusGeometry((0.28 + 0.08 * k) * n, 0.03 * n, 8, 20),
     new THREE.MeshBasicMaterial({ color: colHex, transparent: !0, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: !1, fog: !1 }),
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = (k / 3 - 0.5) * g * 0.72;
    ring.userData.k = k;
    beamGrp.add(ring);
   }
   t.add(beamGrp);
   // Spiral 3D light particles along the beam path
   const pCnt = Math.round(34 * Math.min(2, n));
   const pPos = new Float32Array(pCnt * 3), pCol = new Float32Array(pCnt * 3);
   const c1 = new THREE.Color(colHex), c2 = new THREE.Color(0xffffff);
   for (let k = 0; k < pCnt; k++) {
    const f0 = k / pCnt, ang = k * 0.95, rad = (0.18 + 0.22 * Math.sin(f0 * Math.PI)) * n;
    const pt = m.clone().lerp(u, f0).add(new THREE.Vector3(Math.cos(ang) * rad, Math.sin(ang) * rad, Math.sin(ang * 0.7) * rad));
    pPos.set([pt.x, pt.y, pt.z], k * 3);
    const mc = k % 2 ? c1 : c2;
    pCol.set([mc.r, mc.g, mc.b], k * 3);
   }
   const pGeo = new THREE.BufferGeometry();
   pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
   pGeo.setAttribute("color", new THREE.BufferAttribute(pCol, 3));
   const pts = new THREE.Points(pGeo, new THREE.PointsMaterial({ size: 0.34 * n, map: softGlowTex(), vertexColors: !0, transparent: !0, depthWrite: !1, blending: THREE.AdditiveBlending, fog: !1 }));
   t.add(pts);
   r && (r.act = "cast");
   d.push({
    obj: beamGrp,
    life: 0.52,
    update: (st) => {
     const k = 1 - st.life / 0.52;
     core.material.opacity = 1 - k;
     outer.material.opacity = 0.65 * (1 - k);
     beamGrp.scale.set(1 + 0.35 * k, 1, 1 + 0.35 * k);
     beamGrp.children.forEach((ch) => {
      if (ch.userData.k != null) {
       ch.scale.setScalar(1 + 1.1 * k);
       ch.material.opacity = 0.85 * (1 - k);
      }
     });
    },
   });
   d.push({
    obj: pts,
    life: 0.55,
    update: (st) => {
     pts.material.opacity = Math.max(0, st.life / 0.55);
     pts.rotation.z += 0.04;
    },
   });
   O(u, "#" + new THREE.Color(colHex).getHexString(), 1.15 * n);
   x(u, colHex, 24, 3.2, 2.8);
   await b(0.45, () => {});
   r && (r.act = null);
  }
  const L = {};
  function E(t, e, a, s) {
   if (L[t]) return L[t];
   const o = document.createElement("canvas");
   ((o.width = e), (o.height = a), s(o.getContext("2d"), e, a));
   const n = new THREE.CanvasTexture(o);
   return ((n.encoding = THREE.sRGBEncoding), (n.userData.keep = 1), (L[t] = n), n);
  }
  const T = "#4a2e1c",
   softGlowTex = () =>
    E("softglow3d", 128, 128, (c) => {
     const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
     g.addColorStop(0, "rgba(255,255,255,1)");
     g.addColorStop(0.22, "rgba(255,255,255,0.85)");
     g.addColorStop(0.55, "rgba(255,255,255,0.28)");
     g.addColorStop(1, "rgba(255,255,255,0)");
     c.fillStyle = g;
     c.fillRect(0, 0, 128, 128);
    }),
   sparkStarTex = () =>
    E("sparkflare3d", 128, 128, (c) => {
     const g = c.createRadialGradient(64, 64, 0, 64, 64, 58);
     g.addColorStop(0, "rgba(255,255,255,1)");
     g.addColorStop(0.25, "rgba(255,255,255,0.55)");
     g.addColorStop(1, "rgba(255,255,255,0)");
     c.fillStyle = g;
     c.fillRect(0, 0, 128, 128);
     c.save();
     c.translate(64, 64);
     for (let a = 0; a < 2; a++) {
      const lg = c.createLinearGradient(-60, 0, 60, 0);
      lg.addColorStop(0, "rgba(255,255,255,0)");
      lg.addColorStop(0.5, "rgba(255,255,255,0.92)");
      lg.addColorStop(1, "rgba(255,255,255,0)");
      c.fillStyle = lg;
      c.fillRect(-60, -3.5, 120, 7);
      c.rotate(Math.PI / 2);
     }
     c.restore();
    }),
   C = () =>
    E("leaf", 64, 64, (t) => {
     (t.beginPath(),
      t.moveTo(6, 58),
      t.quadraticCurveTo(4, 12, 58, 6),
      t.quadraticCurveTo(54, 54, 6, 58),
      (t.fillStyle = "#7fc66a"),
      t.fill(),
      (t.lineWidth = 4),
      (t.strokeStyle = T),
      t.stroke(),
      t.beginPath(),
      t.moveTo(8, 56),
      t.lineTo(50, 14),
      (t.strokeStyle = "#3f7a3a"),
      (t.lineWidth = 3),
      t.stroke());
    }),
   R = () =>
    E("mirrorfx", 96, 128, (t) => {
     ((t.fillStyle = "#b07a45"),
      t.fillRect(4, 4, 88, 120),
      (t.fillStyle = "#dff4ff"),
      t.fillRect(14, 14, 68, 100),
      (t.fillStyle = "#ffffff"),
      t.beginPath(),
      t.moveTo(22, 40),
      t.lineTo(44, 20),
      t.lineTo(50, 20),
      t.lineTo(26, 46),
      t.fill(),
      (t.lineWidth = 5),
      (t.strokeStyle = T),
      t.strokeRect(4, 4, 88, 120));
    }),
   H = () =>
    E("ring", 128, 128, (t) => {
     ((t.lineWidth = 12),
      (t.strokeStyle = "#ffffff"),
      t.beginPath(),
      t.arc(64, 64, 52, 0, 7),
      t.stroke(),
      (t.lineWidth = 3),
      (t.strokeStyle = "rgba(74,46,28,.7)"),
      t.beginPath(),
      t.arc(64, 64, 59, 0, 7),
      t.stroke(),
      t.beginPath(),
      t.arc(64, 64, 45, 0, 7),
      t.stroke());
    });
  function P(t, e, a, s) {
   s = s || {};
   const o = new THREE.Mesh(
    new THREE.PlaneGeometry(e, a),
    new THREE.MeshBasicMaterial({
     map: t,
     color: s.color || 16777215,
     transparent: !0,
     depthWrite: !1,
     depthTest: !1 !== s.depthTest,
     blending: s.add ? THREE.AdditiveBlending : THREE.NormalBlending,
     side: THREE.DoubleSide,
     fog: !1,
    }),
   );
   return ((o.renderOrder = s.order || 12), o);
  }
  const j = (e, a, s) => {
   (t.add(e), d.push({ obj: e, life: a, max: a, update: s }));
  };
  function spawnParticles3D(origin, opts) {
   opts = opts || {};
   const cnt = opts.count || 32,
    cols = opts.colors || [opts.color || "#ffe88a", "#ffffff"],
    spd = opts.speed || 3.4,
    grav = opts.gravity != null ? opts.gravity : -2.5,
    swirl = opts.swirl || 0,
    life = opts.life || 0.75,
    sz = opts.size || 0.28,
    spread = opts.spread || 0.35,
    pos = new Float32Array(cnt * 3),
    col = new Float32Array(cnt * 3),
    vel = [];
   for (let i = 0; i < cnt; i++) {
    const ox = (Math.random() - 0.5) * spread,
     oy = (Math.random() - 0.5) * spread,
     oz = (Math.random() - 0.5) * spread;
    pos[i * 3] = origin.x + ox;
    pos[i * 3 + 1] = origin.y + oy;
    pos[i * 3 + 2] = origin.z + oz;
    const c = new THREE.Color(cols[i % cols.length]);
    col[i * 3] = c.r;
    col[i * 3 + 1] = c.g;
    col[i * 3 + 2] = c.b;
    const th = Math.random() * Math.PI * 2,
     ph = Math.acos(2 * Math.random() - 1),
     v = spd * (0.45 + 0.75 * Math.random());
    vel.push(
     new THREE.Vector3(
      opts.vx != null ? opts.vx + (Math.random() - 0.5) * spd : Math.sin(ph) * Math.cos(th) * v,
      opts.vy != null ? opts.vy + Math.random() * spd * 0.6 : Math.abs(Math.cos(ph)) * v * 0.85 + 0.4,
      opts.vz != null ? opts.vz + (Math.random() - 0.5) * spd : Math.sin(ph) * Math.sin(th) * v,
     ),
    );
   }
   const geo = new THREE.BufferGeometry();
   geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
   geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
   const mat = new THREE.PointsMaterial({
    size: sz,
    map: opts.flare ? sparkStarTex() : softGlowTex(),
    vertexColors: !0,
    transparent: !0,
    opacity: 1,
    depthWrite: !1,
    blending: THREE.AdditiveBlending,
    fog: !1,
   });
   const pts = new THREE.Points(geo, mat);
   pts.renderOrder = 14;
   j(pts, life, (st, dt) => {
    const p = geo.attributes.position,
     k = 1 - st.life / st.max;
    for (let i = 0; i < cnt; i++) {
     const v = vel[i];
     v.y += grav * dt;
     if (swirl) {
      const dx = p.getX(i) - origin.x,
       dz = p.getZ(i) - origin.z;
      p.setX(i, p.getX(i) + (v.x - dz * swirl) * dt);
      p.setZ(i, p.getZ(i) + (v.z + dx * swirl) * dt);
     } else {
      p.setX(i, p.getX(i) + v.x * dt);
      p.setZ(i, p.getZ(i) + v.z * dt);
     }
     p.setY(i, Math.max(0.03, p.getY(i) + v.y * dt));
     v.multiplyScalar(0.975);
    }
    p.needsUpdate = !0;
    mat.opacity = k < 0.2 ? k / 0.2 : Math.max(0, 1 - (k - 0.2) / 0.8);
   });
   return pts;
  }
  function O(pos, col, sc) {
   const sz = sc || 1,
    cStr = col || "#ffd84a",
    cHex = new THREE.Color(cStr).getHex();
   // 1) Volumetric soft radial additive glow flash
   const glow = P(softGlowTex(), 1.9 * sz, 1.9 * sz, { add: 1, color: cHex, order: 14 });
   glow.position.copy(pos).add(new THREE.Vector3(0, 0, 0.25));
   j(glow, 0.42, (st) => {
    const k = 1 - st.life / st.max;
    glow.scale.setScalar(0.45 + 1.35 * k);
    glow.material.opacity = (1 - k) * 0.95;
   });
   // 2) Crisp 4-point lens-flare glint (no spiky sun polygon)
   const flare = P(sparkStarTex(), 1.5 * sz, 1.5 * sz, { add: 1, color: 0xffffff, order: 15 });
   flare.position.copy(pos).add(new THREE.Vector3(0, 0, 0.3));
   flare.rotation.z = Math.random() * 0.8;
   j(flare, 0.36, (st) => {
    const k = 1 - st.life / st.max;
    flare.scale.setScalar(k < 0.25 ? 0.4 + 3.2 * k : 1.2 - 0.5 * k);
    flare.rotation.z += 0.06;
    flare.material.opacity = 1 - k;
   });
   // 3) 3D tilted expanding luminous torus shockwave
   const ring = new THREE.Mesh(
    new THREE.TorusGeometry(0.48 * sz, 0.045 * sz, 8, 28),
    new THREE.MeshBasicMaterial({ color: cHex, transparent: !0, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: !1, fog: !1 }),
   );
   ring.position.copy(pos);
   ring.rotation.set(Math.PI * (0.25 + 0.3 * Math.random()), (Math.random() - 0.5) * 0.6, 0);
   j(ring, 0.45, (st) => {
    const k = 1 - st.life / st.max;
    ring.scale.setScalar(0.5 + 1.8 * k);
    ring.material.opacity = 0.9 * (1 - k);
   });
   // 4) 3D glittering particle motes burst
   spawnParticles3D(pos, {
    count: Math.round(18 + 14 * Math.min(2, sz)),
    colors: [cStr, "#ffffff", "#fff5c8"],
    speed: 2.6 * Math.min(1.8, sz),
    gravity: -2.0,
    life: 0.58,
    size: 0.24 * Math.min(1.5, Math.max(0.85, sz)),
    flare: sz >= 1.4,
   });
  }
  const I = {};
  function q(t, e, a, s) {
   for (let o = 0; o < (a || 12); o++) {
    const a = e[o % e.length],
     n =
      I[a] ||
      (I[a] = Object.assign(
       new THREE.MeshLambertMaterial({ color: new THREE.Color(a).convertSRGBToLinear(), side: THREE.DoubleSide }),
       { userData: { keep: 1 } },
      )),
     i = new THREE.Mesh(new THREE.PlaneGeometry(0.12 + 0.1 * Math.random(), 0.07 + 0.06 * Math.random()), n);
    i.position.copy(t);
    const r = s || 3,
     l = new THREE.Vector3((Math.random() - 0.5) * r, Math.random() * r * 0.9 + 0.6, (Math.random() - 0.2) * r * 0.6),
     c = new THREE.Vector3(12 * Math.random(), 12 * Math.random(), 12 * Math.random());
    j(i, 0.9 + 0.4 * Math.random(), (t, e) => {
     (t.obj.position.addScaledVector(l, e),
      (l.y -= 6 * e),
      l.multiplyScalar(0.985),
      t.obj.position.y < 0.03 && ((t.obj.position.y = 0.03), l.set(0, 0, 0), c.multiplyScalar(0.8)),
      (t.obj.rotation.x += c.x * e),
      (t.obj.rotation.y += c.y * e),
      (t.obj.rotation.z += c.z * e));
    });
   }
  }
  function _(t, e, a, s) {
   const o = P(H(), 1, 1, { color: e || 16777215, order: 11 });
   ((o.rotation.x = -Math.PI / 2),
    o.position.set(t.x, 0.05, t.z),
    j(o, s || 0.55, (t) => {
     const e = 1 - t.life / t.max;
     (t.obj.scale.setScalar(0.3 + e * (a || 2.4)), (t.obj.material.opacity = 1 - e));
    }));
  }
  const D = {
   elec: ["#fff04a", ["#fff04a", "#ffffff", "#8ad8ff"]],
   phys: ["#fff3a0", ["#f6e7c8", "#e8c07a", "#ffffff"]],
   light: ["#ffe27a", ["#fff3a0", "#ffd84a", "#fffaf0"]],
   refl: ["#bfe6ff", ["#dff4ff", "#9fd0f0", "#ffffff"]],
   renew: ["#8fe08a", ["#7fc66a", "#b8e8a0", "#f6efdc"]],
   eco: ["#9ad8ff", ["#9ad8ff", "#f6efdc", "#ffe27a"]],
   truth: ["#ffe88a", ["#fff7cc", "#ffd24a", "#8ad8ff"]],
   faith: ["#c4a6ff", ["#e6d8ff", "#ffd27a", "#8ad8ff"]],
   street: ["#e8784a", ["#d85a3a", "#f4c88a", "#c87a52"]],
   nature: ["#7ce07a", ["#a8f08a", "#ffd86a", "#7ad8f0"]],
   fest: ["#ff8844", ["#ff5a4a", "#ffd24a", "#fff2a8"]],
   heal: ["#88f0a8", ["#c8ffd8", "#88f0a8", "#fff6b0"]],
   dark: ["#9a5aff", ["#4a3a6a", "#7a5aaa", "#2a2236"]],
   fire: ["#ff8a3a", ["#2a2228", "#ff8a3a", "#ffd84a"]],
   smoke: ["#a8a4b0", ["#7e7a84", "#a8a4b0", "#5a5660"]],
  };
  function B(t, e, a) {
   const [s, o] = D[a] || D.phys;
   if ("miss" === e) return void q(t, ["#c8c2b4"], 5, 1.5);
   if ("resist" === e) return (O(t, "#b8c0cc", 0.7), void q(t, ["#b8c0cc", "#8a92a0"], 6, 1.6));
   const n = "crit" === e,
    i = "weak" === e || n;
   (O(t, n ? "#fff6c0" : i ? "#ffd84a" : s, n ? 2.3 : i ? 1.5 : 1),
    q(t, o, n ? 36 : i ? 22 : 12, n ? 5.5 : i ? 4 : 3),
    _(t, new THREE.Color(s), n ? 3.8 : i ? 3.2 : 2),
    x(t, new THREE.Color(s).getHex(), n ? 30 : i ? 18 : 8, n ? 3.5 : 2.5, 2.5),
    (m = Math.max(m, n ? 0.75 : i ? 0.4 : 0.18)));
  }
  const z = (t) =>
   t.f
    ? t.f.g.position.clone().add(new THREE.Vector3(0, 0.55 * FOE_H(t.f), 0.2))
    : t.p.g.position.clone().add(new THREE.Vector3(0, 0.9, 0.2));
  function A(e, a, s, o, sk) {
   o = o || 0.45;
   const [n, cols] = D[s] || D.light,
    i = new THREE.Group();
   t.add(i);
   i.position.copy(e);
   const dirVec = a.clone().sub(e).normalize();
   if ("arrow" === sk) {
    const shaft = new THREE.Mesh(
     new THREE.CylinderGeometry(0.035, 0.035, 1.05, 6),
     new THREE.MeshBasicMaterial({ color: 0xb8ff9a, fog: !1 }),
    );
    shaft.rotation.z = Math.PI / 2;
    const tip = new THREE.Mesh(
     new THREE.ConeGeometry(0.11, 0.28, 6),
     new THREE.MeshBasicMaterial({ color: 0xfff3a0, fog: !1 }),
    );
    tip.rotation.z = -Math.PI / 2;
    tip.position.x = 0.58;
    const halo = P(softGlowTex(), 0.9, 0.9, { add: 1, color: 0x7ce07a });
    i.add(shaft, tip, halo);
    i.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), dirVec);
   } else if ("tile" === sk) {
    const tile = new THREE.Mesh(
     new THREE.CylinderGeometry(0.32, 0.32, 0.06, 8, 1, !1, 0, Math.PI * 0.8),
     new THREE.MeshLambertMaterial({ color: 0xc9583e, side: THREE.DoubleSide }),
    );
    tile.rotation.x = Math.PI / 2;
    const glow = P(softGlowTex(), 0.85, 0.85, { add: 1, color: 0xff9a5a });
    i.add(tile, glow);
   } else if ("ink" === sk) {
    const pen = new THREE.Mesh(
     new THREE.ConeGeometry(0.14, 0.72, 6),
     new THREE.MeshBasicMaterial({ color: 0xffdf70, fog: !1 }),
    );
    pen.rotation.z = -Math.PI / 2;
    const aura = P(softGlowTex(), 1.15, 1.15, { add: 1, color: 0xffe88a });
    i.add(pen, aura);
    i.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), dirVec);
   } else if ("riddle" === sk) {
    const orb = new THREE.Mesh(
     new THREE.SphereGeometry(0.16, 10, 8),
     new THREE.MeshBasicMaterial({ color: 0xff8a3a, fog: !1 }),
    );
    const tail = P(sparkStarTex(), 1.0, 1.0, { add: 1, color: 0xffd24a });
    i.add(orb, tail);
   } else if ("giant_rubble" === sk) {
    const rock = new THREE.Mesh(
     new THREE.DodecahedronGeometry(0.3, 0),
     new THREE.MeshLambertMaterial({ color: 0x8a8680, flatShading: !0 }),
    );
    const notice = new THREE.Mesh(
     new THREE.BoxGeometry(0.32, 0.42, 0.05),
     new THREE.MeshBasicMaterial({ color: 0xf4ece0 }),
    );
    notice.position.set(0, 0.16, 0.22);
    i.add(rock, notice);
   } else if ("beast_fire" === sk) {
    const gear = new THREE.Mesh(
     new THREE.TorusGeometry(0.28, 0.06, 6, 10),
     new THREE.MeshBasicMaterial({ color: 0xffb830, fog: !1 }),
    );
    const core = new THREE.Mesh(
     new THREE.IcosahedronGeometry(0.2, 0),
     new THREE.MeshBasicMaterial({ color: 0xfff2a0, fog: !1 }),
    );
    const glow = P(softGlowTex(), 1.25, 1.25, { add: 1, color: 0xff8822 });
    i.add(gear, core, glow);
   } else if ("ji_gear" === sk) {
    const ring = new THREE.Mesh(
     new THREE.TorusGeometry(0.3, 0.05, 6, 12),
     new THREE.MeshBasicMaterial({ color: 0xf0c24e, fog: !1 }),
    );
    const core = new THREE.Mesh(
     new THREE.OctahedronGeometry(0.18, 0),
     new THREE.MeshBasicMaterial({ color: 0x9ae8ff, fog: !1 }),
    );
    const glow = P(softGlowTex(), 1.15, 1.15, { add: 1, color: 0xffe07a });
    i.add(ring, core, glow);
   } else if ("renew" === s || "nature" === s) {
    for (let k = 0; k < 4; k++) {
     const lf = P(C(), 0.34, 0.34, { order: 13 });
     lf.userData.ph = 1.57 * k;
     i.add(lf);
    }
   } else if ("dark" === s || "fire" === s || "smoke" === s) {
    const msh = new THREE.Mesh(
     new THREE.IcosahedronGeometry(0.28, 0),
     new THREE.MeshLambertMaterial({
      color: new THREE.Color(cols[0]).convertSRGBToLinear(),
      flatShading: !0,
      emissive: new THREE.Color(n).multiplyScalar(0.35),
     }),
    );
    const glow = P(softGlowTex(), 1.0, 1.0, { add: 1, color: new THREE.Color(n).getHex() });
    i.add(msh, glow);
   } else if ("eco" === s) {
    const rg = P(H(), 0.7, 0.7, { color: new THREE.Color(n), order: 13 });
    i.add(rg);
   } else {
    const orb = new THREE.Mesh(
     new THREE.IcosahedronGeometry(0.2, 0),
     new THREE.MeshBasicMaterial({ color: new THREE.Color(n), fog: !1 }),
    );
    const glow = P(softGlowTex(), 1.1, 1.1, { add: 1, color: new THREE.Color(n).getHex() });
    i.add(orb, glow);
   }
   const pColHex = new THREE.Color(n).getHex();
   return b(o, (k) => {
    i.position.lerpVectors(e, a, k);
    i.position.y += Math.sin(k * Math.PI) * ("renew" === s || "riddle" === sk || "tile" === sk ? 0.65 : 0.22);
    i.children.forEach((ch) => {
     if (null != ch.userData.ph) {
      const ph = ch.userData.ph + 14 * k;
      ch.position.set(0.35 * Math.cos(ph), 0.35 * Math.sin(ph), 0);
      ch.rotation.z = ph;
     } else if ("arrow" !== sk && "ink" !== sk) {
      ch.rotation.set(9 * k, 7 * k, 5 * k);
     }
    });
    Math.random() < 0.75 &&
     spawnParticles3D(i.position.clone(), {
      count: 3,
      colors: cols || [n, "#ffffff"],
      speed: 0.7,
      gravity: -0.5,
      life: 0.35,
      size: 0.2,
     });
    if (k >= 1) {
     if ("riddle" === sk) {
      spawnParticles3D(a, {
       count: 48,
       colors: ["#ff5a4a", "#ffd24a", "#7ad8ff", "#d88aff", "#ffffff"],
       speed: 4.5,
       gravity: -3.2,
       life: 0.85,
       size: 0.28,
       flare: !0,
      });
     } else if ("tile" === sk) {
      q(a, ["#c9583e", "#e8a87a", "#8a4a34"], 14, 3.6);
      x(a, pColHex, 14, 2.5, 2.5);
     }
     t.remove(i);
     Engine.freeObj(i);
    }
   });
  }
  function Z(t, e) {
   for (let a = 0; a < 14; a++) {
    const a = new THREE.Mesh(
      new THREE.PlaneGeometry(0.14, 0.14),
      Engine.propMat("spark", { add: 1, color: new THREE.Color(e).getHex() }),
     ),
     s = 6.28 * Math.random(),
     o = 1 + 0.8 * Math.random(),
     n = t.clone().add(new THREE.Vector3(Math.cos(s) * o, Math.sin(s) * o, 0.3));
    (a.position.copy(n),
     j(a, 0.35, (e) => {
      const a = 1 - e.life / e.max;
      e.obj.position.lerpVectors(n, t, a);
     }));
   }
   return b(0.35, () => {});
  }
  function N(t, a, s, n) {
   if (!e || G.fastText) return;
   const i = (function () {
     const t = e.userData.base || e.position,
      a = e.userData.look || new THREE.Vector3();
     return t.clone().sub(a).normalize();
    })(),
    r = e.userData.portrait ? 1.7 : 1,
    l = t.clone(),
    c = l.clone().addScaledVector(i, a * r);
   ((c.x += n || 0), (c.y += 1.1 + 0.12 * a), (o = { pos: c, look: l, speed: s || 4 }));
  }
  const Q = (t) => (c[t] ? c[t].g.position.clone().add(new THREE.Vector3(0, 0.9, 0)) : null),
   V = (t) => (l[t] ? l[t].g.position.clone().add(new THREE.Vector3(0, 0.5 * FOE_H(l[t]), 0)) : null);
  function F(t, e, a) {
   const s = "number" == typeof t ? V(t) : t && t.g ? t.g.position.clone().add(new THREE.Vector3(0, 0.8, 0)) : Q(t);
   s && N(s, 1.1 * (e || 4.2), a || 3.5, "number" == typeof t ? 1.2 : 0.6);
  }
  function W(t, a) {
   const s = "number" == typeof t ? V(t) : t && t.g ? t.g.position.clone() : Q(t),
    o = "number" == typeof a ? V(a) : Q(a);
   if (!s || !o) return;
   N(s.clone().lerp(o, 0.5), Math.max(5, s.distanceTo(o) * (e && e.userData.portrait ? 1.6 : 1.15) + 2.5), 3.2);
  }
  function K(t) {
   if (!e || G.fastText) return;
   const a = new THREE.Vector3();
   (t.forEach((t) => a.add(t)), a.multiplyScalar(1 / Math.max(1, t.length)));
   const s = e.userData.base,
    n = e.userData.look,
    i = s.clone().sub(n).multiplyScalar(1.12).add(a);
   o = { pos: i, look: a, speed: 3 };
  }
  function Y() {
   o = null;
  }
  const U = (t) => b(t, () => {});
  function X(t, e, a) {
   if (a < 1) return;
   const s = new THREE.Color(e);
   _(new THREE.Vector3(t.x, 0, t.z), s, 1.2 + 0.5 * a, 0.5 + 0.15 * a);
   const o = new THREE.Mesh(
    new THREE.PlaneGeometry(1.8 + 0.4 * a, 2.6 + 0.4 * a),
    Engine.propMat("glow", { add: 1, color: s.getHex() }),
   );
   (o.position.set(t.x, 1, t.z - 0.3),
    j(o, 0.6 + 0.15 * a, (t) => {
     const e = 1 - t.life / t.max;
     t.obj.material.opacity = Math.sin(e * Math.PI) * (0.5 + 0.15 * a);
    }));
   for (let e = 0; e < 6 + 6 * a; e++) {
    const e = new THREE.Mesh(
      new THREE.PlaneGeometry(0.13, 0.13),
      Engine.propMat("spark", { add: 1, color: s.getHex() }),
     ),
     a = 6.28 * Math.random(),
     o = 0.4 + 0.5 * Math.random();
    e.position.set(t.x + Math.cos(a) * o, 0.1, t.z + Math.sin(a) * o * 0.5);
    const n = 1.5 + 2 * Math.random();
    j(e, 0.7, (t, e) => {
     t.obj.position.y += n * e;
    });
   }
  }
  function J(t) {
   const e = document.createElement("div");
   ((e.className = "b-flash"),
    (e.style.opacity = t || 0.7),
    document.body.appendChild(e),
    setTimeout(() => e.remove(), 450));
  }
  function tt(t, e, a, s) {
   const o = P(
    ((t) =>
     E("mc" + t, 256, 256, (e) => {
      (e.translate(128, 128),
       (e.strokeStyle = t),
       (e.lineWidth = 7),
       e.beginPath(),
       e.arc(0, 0, 118, 0, 7),
       e.stroke(),
       (e.lineWidth = 4),
       e.beginPath(),
       e.arc(0, 0, 96, 0, 7),
       e.stroke(),
       e.beginPath());
      for (let t = 0; t <= 6; t++) {
       const a = ((2 * t) / 6) * Math.PI * 2 - Math.PI / 2;
       e[t ? "lineTo" : "moveTo"](94 * Math.cos(a), 94 * Math.sin(a));
      }
      ((e.lineWidth = 5), e.stroke());
      for (let a = 0; a < 12; a++) {
       const s = (a / 12) * Math.PI * 2;
       (e.save(), e.rotate(s), (e.fillStyle = t), e.fillRect(-4, -116, 8, 14), e.restore());
      }
     }))(e),
    a,
    a,
    { add: 1, order: 11 },
   );
   ((o.rotation.x = -Math.PI / 2),
    o.position.set(t.x, 0.06, t.z),
    j(o, s || 1.2, (t) => {
     const e = 1 - t.life / t.max;
     ((t.obj.rotation.z += 0.04),
      t.obj.scale.setScalar(Math.min(1, 5 * e)),
      (t.obj.material.opacity = e < 0.8 ? 0.95 : (1 - e) / 0.2));
    }));
  }
  function et(t, e, a, s) {
   const o = new THREE.Mesh(
    new THREE.PlaneGeometry(1.4, a || 5),
    new THREE.MeshBasicMaterial({
     map: Engine.canvasTex(Tiles.PROPS.ray(), "p_ray_b"),
     color: new THREE.Color(e),
     transparent: !0,
     blending: THREE.AdditiveBlending,
     depthWrite: !1,
     fog: !1,
    }),
   );
   (o.position.set(t.x, (a || 5) / 2, t.z + 0.2),
    j(o, s || 1, (t) => {
     const e = 1 - t.life / t.max;
     ((t.obj.material.opacity = Math.sin(e * Math.PI)), (t.obj.scale.x = 0.6 + 0.8 * e));
    }));
  }
  function at(pos, el, sk) {
   const [cStr, cols] = D[el] || D.light;
   const cHex = new THREE.Color(cStr).getHex();
   const grp = new THREE.Group();
   grp.position.copy(pos);
   const core = P(softGlowTex(), 2.4, 2.4, { add: 1, color: cHex, order: 14 });
   const flare = P(sparkStarTex(), 2.0, 2.0, { add: 1, color: 0xffffff, order: 15 });
   const r1 = new THREE.Mesh(
    new THREE.TorusGeometry(0.95, 0.045, 8, 32),
    new THREE.MeshBasicMaterial({ color: cHex, transparent: !0, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: !1, fog: !1 }),
   );
   const r2 = new THREE.Mesh(
    new THREE.TorusGeometry(0.68, 0.035, 8, 28),
    new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: !0, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: !1, fog: !1 }),
   );
   r1.rotation.x = 0.55;
   r2.rotation.y = 0.7;
   grp.add(core, flare, r1, r2);
   j(grp, 1.05, (st) => {
    const k = 1 - st.life / st.max;
    const sc = k < 0.25 ? (k / 0.25) * 1.2 : 1.2 - 0.3 * (k - 0.25);
    grp.scale.setScalar(Math.max(0.05, sc));
    r1.rotation.z += 0.07;
    r1.rotation.y += 0.04;
    r2.rotation.z -= 0.09;
    r2.rotation.x += 0.05;
    flare.rotation.z += 0.04;
    const op = k < 0.75 ? 1 : (1 - k) / 0.25;
    core.material.opacity = 0.85 * op;
    flare.material.opacity = 0.95 * op;
    r1.material.opacity = 0.9 * op;
    r2.material.opacity = 0.85 * op;
   });
   spawnParticles3D(pos, {
    count: 34,
    colors: cols || [cStr, "#ffffff"],
    speed: 1.8,
    gravity: 2.2,
    swirl: 4.5,
    life: 0.95,
    size: 0.26,
    spread: 0.9,
    flare: !0,
   });
  }
  let st = [];
  return {
   enrage: async function (e) {
    const a = l[e];
    if (!a) return;
    MonModel.act(a.m, "roar", 1.4);
    // 狂暴化外觀（3D 模型有貼圖，所以要對有貼圖的材質也上色）：
    //  1. 模型整體染紅、發出一明一暗的紅光（像心跳）
    //  2. 身後兩層紅色光暈、腳下紅色法陣、紅色點光源照亮周圍
    //  3. 從腳邊不斷往上竄的火焰與火星
    const s = [];
    a.m.traverse((t) => {
     t.isMesh &&
      t.material &&
      t.material.emissive &&
      !1 !== t.material.visible &&
      (t.material.userData.c0 || ((t.material.userData.c0 = t.material.color.clone()), (t.material.userData.e0 = t.material.emissive.clone())),
      (t.material.userData.mapped = !!t.material.map),
      s.push(t.material));
    });
    const o = new THREE.Mesh(
     new THREE.RingGeometry(0.5, 1, 40),
     new THREE.MeshBasicMaterial({
      color: 11534360,
      transparent: !0,
      opacity: 0,
      depthWrite: !1,
      side: THREE.DoubleSide,
      fog: !1,
     }),
    );
    ((o.rotation.x = -Math.PI / 2), o.position.set(a.g.position.x, 0.05, a.g.position.z), t.add(o));
    // 身後光暈（徑向漸層，疊加混色；模型本身會擋住中間，只露出外圍一圈紅光）
    if (!RAGE_TEX) {
     const cv = document.createElement("canvas");
     cv.width = cv.height = 128;
     const cx = cv.getContext("2d"),
      gr = cx.createRadialGradient(64, 64, 4, 64, 64, 64);
     (gr.addColorStop(0, "rgba(255,255,255,1)"), gr.addColorStop(0.35, "rgba(255,255,255,0.55)"), gr.addColorStop(1, "rgba(255,255,255,0)"),
      (cx.fillStyle = gr), cx.fillRect(0, 0, 128, 128));
     ((RAGE_TEX = new THREE.CanvasTexture(cv)), (RAGE_TEX.userData.keep = 1));
    }
    const H = FOE_H(a) / a.g.scale.y,
     halo = [0xff2a10, 0xff7a20].map((col, i) => {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: RAGE_TEX, color: col, transparent: !0, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: !1, fog: !1 }));
      (sp.position.set(0, 0.55 * H, -0.35), sp.scale.setScalar((i ? 1.5 : 2.3) * H), a.g.add(sp));
      return sp;
     }),
     light = new THREE.PointLight(0xff2a10, 0, 7, 1.6);
    (light.position.set(0, 0.6 * H, 1), a.g.add(light));
    const n = new THREE.Color(2752520),
     nm = new THREE.Color(1, 0.5, 0.45),
     i = new THREE.Color(12851718);
    ((a.rage = { mats: s, ring: o, k: 0, emb: 0, fl: 0, halo, light, H }), F(e, 3.4), (m = 0.7));
    const r = a.g.scale.x;
    await b(1.1, (t) => {
     ((a.rage.k = t),
      a.g.scale.setScalar(r * (1 + 0.14 * Math.sin((Math.min(1, 1.4 * t) * Math.PI) / 2))),
      s.forEach((e) => e.color.copy(e.userData.c0).lerp(e.userData.mapped ? nm : n, (e.userData.mapped ? 0.55 : 0.72) * t)),
      (m = Math.max(m, 0.35 * (1 - t))));
    });
    a.rage.s0 = a.g.scale.x;
    for (let t = 0; t < 24; t++) $(a, 1.6);
    var c;
    ((m = 0.8), await ((c = 500), new Promise((t) => setTimeout(t, c))), Y && Y(), (a.rage.glow = i));
   },
   magicCircle: (t, e) => 0,
   actView(t) {
    a = !!t;
   },
   camReset: Y,
   focus: F,
   twoShot: W,
   heroAttack: async function (t, e, a, s, o, el) {
    const n = c[t],
     i = l[e];
    if (!n || !i) return void (await o());
    const [elCol, elCols] = D[el || "phys"] || D.phys;
    (F(t, 3.6, 4), await U(0.4), X(n.g.position, s, a), (n.act = "cast"), await U(0.25 + 0.08 * a), W(t, e));
    const r = n.g.position.clone(),
     d = i.g.position.clone().add(new THREE.Vector3(0.55 * i.sz + 0.6, 0, 0.15));
    (Music.sfx("dash"),
     a >= 3
      ? (await b(0.3, (k) => {
         n.g.position.lerpVectors(r, r.clone().lerp(d, 0.35), k);
         n.g.position.y = 3.2 * k;
         n.g.rotation.y = 12.57 * k;
         Math.random() < 0.7 && spawnParticles3D(n.g.position.clone().add(new THREE.Vector3(0, 0.7, 0)), { count: 3, colors: elCols || [s, "#ffffff"], speed: 0.9, gravity: -0.4, life: 0.35, size: 0.22 });
        }),
        await b(0.18, (k) => {
         n.g.position.lerpVectors(r.clone().lerp(d, 0.35), d, k);
         n.g.position.y = 3.2 * (1 - k);
         n.g.rotation.z = 0.5 * (1 - k);
         spawnParticles3D(n.g.position.clone().add(new THREE.Vector3(0, 0.8, 0)), { count: 4, colors: elCols || [s, "#ffffff"], speed: 1.4, gravity: -0.8, life: 0.35, size: 0.24 });
        }),
        (n.g.rotation.y = 0),
        J(0.6))
      : await b(0.28, (k) => {
         n.g.position.lerpVectors(r, d, w(k));
         n.g.position.y = Math.sin(k * Math.PI) * (a >= 2 ? 1.4 : 0.3);
         a >= 2 && (n.g.rotation.y = 6.28 * k);
         Math.random() < 0.55 && spawnParticles3D(n.g.position.clone().add(new THREE.Vector3(0, 0.7, 0)), { count: 2, colors: elCols || [s, "#ffffff"], speed: 0.8, gravity: -0.4, life: 0.3, size: 0.2 });
        }),
     (n.g.rotation.y = 0),
     (n.act = "attack"));
    const f = a + 1,
     p = V(e);
    for (let k = 0; k < f; k++) {
     M(e, k % 2 ? "#ffffff" : s);
     if ("yan" === t) q(p, ["#c9583e", "#e8a87a"], 4, 2.2);
     else if ("li" === t) q(p, ["#fffaf0", "#c43c3c"], 4, 2.2);
     else if ("wadan" === t) spawnParticles3D(p, { count: 8, colors: ["#bfe7a0", "#7ce07a", "#ffffff"], speed: 2.2, life: 0.4, size: 0.22 });
     else if ("deng" === t) spawnParticles3D(p, { count: 10, colors: ["#ffc070", "#ff6a4a", "#fff6a8"], speed: 2.5, life: 0.45, size: 0.24, flare: !0 });
     else spawnParticles3D(p, { count: 8, colors: elCols || [s, "#ffffff"], speed: 2.0, life: 0.4, size: 0.22 });
     k < f - 1 &&
      (O(
       p.clone().add(new THREE.Vector3(0.6 * (Math.random() - 0.5), 0.6 * (Math.random() - 0.5), 0.3)),
       s,
       0.6 + 0.1 * a,
      ),
      Music.sfx("hit"),
      await U(0.12),
      (n.act = k % 2 ? "attack" : "cast"));
    }
    ((n.act = "attack"),
     await o(),
     a >= 2 && _(i.g.position, new THREE.Color(s), 3 + a, 0.6),
     await U(0.15),
     (n.act = null),
     await b(0.26, (k) => {
      (n.g.position.lerpVectors(d, n.home, w(k)), (n.g.position.y = 0.25 * Math.sin(k * Math.PI)));
     }),
     Y());
   },
   aura: X,
   setup: function (a) {
    const s = G.state.map,
     o = Engine.theme || Engine.THEMES.city;
    ((t = new THREE.Scene()),
     (t.background = new THREE.Color(o.sky)),
     (t.fog = new THREE.Fog(new THREE.Color(o.fog[0]), 9, 26)));
    // 戰鬥場地光線調柔：避免中央過曝看不清
    const n = new THREE.HemisphereLight(o.hemi[0], o.hemi[1], Math.min(0.85, Math.max(0.45, 0.82 * o.hemi[2])));
    t.add(n);
    const i = new THREE.DirectionalLight(o.dark ? 13160703 : o.sun[0], o.dark ? 0.55 : Math.min(0.95, Math.max(0.7, 0.78 * o.sun[1])));
    (i.position.set(4, 8, 6), (i.castShadow = !0), i.shadow.mapSize.set(1024, 1024));
    const h = i.shadow.camera;
    ((h.left = -8), (h.right = 8), (h.top = 8), (h.bottom = -8), (h.near = 1), (h.far = 30), t.add(i));
    const m = new THREE.PointLight(a.boss ? 16734794 : 9091327, a.boss ? 0.6 : 0.55, 10, 1.8);
    (m.position.set(-4, 3, -3), t.add(m));
    const b = new THREE.PointLight(16767136, 0.45, 8, 1.8);
    (b.position.set(3.5, 2.5, 3), t.add(b));
    const w = new Engine.GeoBuf(),
     k = u[s] || "grass0";
    for (let t = -8; t < 36; t++)
     for (let e = -16; e < 16; e++)
      w.quad(
       [e, 0, t + 1],
       [e + 1, 0, t + 1],
       [e + 1, 0, t],
       [e, 0, t],
       Tiles.uv((e + t) % 5 == 0 && k.startsWith("grass") ? "flowers" : k),
       [0, 1, 0],
      );
    const $ = w.mesh(new THREE.MeshLambertMaterial({ map: Engine.canvasTex(Tiles.atlas, "atlas") }));
    (($.receiveShadow = !0), t.add($));
    const M =
     {
      school: "fence",
      forest: "bush",
      village: "bush",
      cave: "pileOff",
      plain: "wcrop",
      city: "bush",
      mine: "pileOff",
      port: "fence",
      pier: "fence",
      volt: "fence",
      home: "fence",
      cradle: "pileOff",
      tower: "pileOff",
      summit: "pileOff",
      wilds: "wcrop",
      twin: "bush",
      pylon: "wcrop",
      tribe: "bush",
      plaza: "gcrop",
      harbor: "fence",
      street: "fence",
      field: "gcrop",
      mount: "bush",
      lantern: "fence",
      altar: "pileOff",
      noontower: "wcrop",
      nightmaze: "pileOff",
      tower: "pileOff",
     }[s] || "bush";
    [
     [-5.5, 7.5],
     [-2.8, 9.2],
     [1.5, 8.4],
     [4.6, 7.2],
     [6.8, 9.6],
     [-7.2, 10.5],
     [3.2, 11.5],
    ].forEach(([e, a], s) => {
     const o = 1.6 + (s % 3) * 0.4,
      n = 0.75 * o,
      i = window.Props3D && Props3D.has(M) ? Props3D.make(M, o, n) : new THREE.Mesh(new THREE.PlaneGeometry(o, n), Engine.propMat(M));
     (i.position.set(e, i.isMesh ? n / 2 : 0, a), i.isMesh || (i.rotation.y = "fence" === M ? 0 : 0.7 * s), t.add(i));
    });
    const x = g[s] || ["tree"];
    for (let e = 0; e < 16; e++) {
     const a = x[e % x.length],
      s = 1.2 * e - 9 + (e % 2) * 0.3,
      o = -4.5 - (e % 3) * 1.2;
     if ("house" === a || "wall" === a || "rock" === a) {
      const n = "house" === a ? 2.2 : "wall" === a ? 2.6 : 1.2 + (e % 3) * 0.4,
       i = new Engine.GeoBuf(),
       r = "house" === a ? (e % 2 ? "hwin" : "hdoor") : "wall" === a ? "wall" : "rock",
       l = "house" === a ? "roof" : "wall" === a ? "walltop" : "rock";
      for (let t = 0; t < Math.ceil(n); t++)
       i.quad(
        [s, t, o + 1],
        [s + 1.2, t, o + 1],
        [s + 1.2, Math.min(n, t + 1), o + 1],
        [s, Math.min(n, t + 1), o + 1],
        Tiles.uv(0 === t || "house" !== a ? r : "hwall"),
        [0, 0, 1],
       );
      i.quad([s, n, o + 1], [s + 1.2, n, o + 1], [s + 1.2, n, o], [s, n, o], Tiles.uv(l), [0, 1, 0]);
      const c = i.mesh(new THREE.MeshLambertMaterial({ map: Engine.canvasTex(Tiles.atlas, "atlas") }));
      ((c.castShadow = !0), t.add(c));
     } else {
      const e = "tree" === a || "dtree" === a,
       n = e ? 2.2 : "lampOn" === a ? 0.6 : 1.1,
       i = e ? 3.2 : "lampOn" === a ? 2 : 1.1,
       r = window.Props3D && Props3D.has(a) ? Props3D.make(a, n, i) : new THREE.Mesh(new THREE.PlaneGeometry(n, i), Engine.propMat(a));
      r.isMesh
       ? (r.position.set(s, i / 2, o),
         (r.castShadow = !0),
         (r.customDepthMaterial = Engine.depthMat(Engine.propMat(a).map)),
         t.add(r))
       : (r.position.set(s + 0.6, 0, o + 0.5), (r.rotation.y = e * 1.3), t.add(r));
     }
    }
    if (o.dark)
     for (let e = 0; e < 2; e++) {
      const a = new THREE.PointLight(16769712, 1.1, 10, 1.5);
      (a.position.set(e ? 3 : -3, 2.4, 1.5), t.add(a));
     }
    const v = a.foes.length;
    const BOSS_AURA = { statue: 0x9ad8ff, giant: 0xff9838, beast: 0xffd24a, shadow: 0xa855ff, ji: 0xf0c458 };
    ((l = a.foes.map((e, a) => {
     const s = e.md,
      o = s.boss ? 3.2 : s.elite ? 2.4 : s.myth ? 2 : 1.7,
      n = MonModel.build(s.art || e.id, o),
      i = n.userData.mon.proxy,
      r = [
       [[-2, 0.3]],
       [
        [-1.4, 0.9],
        [-3.3, -0.5],
       ],
       [
        [-1.2, 1.1],
        [-3.5, 0.7],
        [-2.3, -1],
       ],
       [
        [-1.1, 1.2],
        [-3.4, 1.1],
        [-1.9, -0.9],
        [-4, -0.7],
       ],
      ],
      [l, c] = (r[v - 1] || r[3])[a % 4],
      d = l - (s.boss ? 0.85 : 0),
      f = new THREE.Group();
     f.add(n);
     const p = Engine.shadowBlob((s.boss ? 0.95 : 0.8) * o);
     f.add(p);
     let bossAura = null;
     if (s.boss) {
      const aCol = BOSS_AURA[e.id] || BOSS_AURA[s.art] || 0xffd24a;
      const ring = new THREE.Mesh(
       new THREE.TorusGeometry(0.42 * o, 0.025 * o * 0.4, 8, 40),
       new THREE.MeshBasicMaterial({ color: aCol, transparent: !0, opacity: 0.72, blending: THREE.AdditiveBlending, depthWrite: !1, fog: !1 }),
      );
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.06;
      f.add(ring);
      const innerRing = new THREE.Mesh(
       new THREE.RingGeometry(0.28 * o, 0.34 * o, 32),
       new THREE.MeshBasicMaterial({ color: aCol, transparent: !0, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: !1, side: THREE.DoubleSide, fog: !1 }),
      );
      innerRing.rotation.x = -Math.PI / 2;
      innerRing.position.y = 0.05;
      f.add(innerRing);
      const bLight = new THREE.PointLight(aCol, 0.45, 6, 1.5);
      bLight.position.set(0.6, 0.65 * o, 1.2);
      f.add(bLight);
      bossAura = { ring, innerRing, col: "#" + new THREE.Color(aCol).getHexString(), acc: 0 };
     }
     return (
      f.position.set(d, 0, c),
      t.add(f),
      { g: f, m: n, mat: i, sz: o, home: new THREE.Vector3(d, 0, c), dead: !1, ph: 6 * Math.random(), bossAura }
     );
    })),
     (c = {}));
    const L = [
     [1.9, 0.9],
     [2.7, -0.3],
     [2.9, 1.9],
     [3.6, 0.6],
    ];
    (G.state.party.forEach((e, a) => {
     const s = "ying" === e && !1 === G.state.flags.yingLit ? "ying_dim" : e,
      o = "me" === e ? Object.assign({}, G.state.look, { suit: G.state.equip.suit, head: G.state.equip.head }) : null,
      n = ("me" === e && G.state.equip.weapon, Puppet.build(s, o, 0));
     n.scale.setScalar(1.25);
     const i = new THREE.Group();
     (i.add(n), i.add(Engine.shadowBlob(1.1)));
     const [r, l] = L[a] || [3, 0];
     (i.position.set(r, 0, l),
      t.add(i),
      (c[e] = { g: i, m: n, home: new THREE.Vector3(r, 0, l), act: null, hurtT: 0 }),
      Puppet.pose(n, 7, 0, !1, 0, null, 1));
    }),
     (e = new THREE.PerspectiveCamera(34, window.innerWidth / window.innerHeight, 0.5, 60)),
     y(),
     (d = []),
     (p = []),
     (f = 0),
     (r = !0));
   },
   end: function () {
    ((o = null),
     (n = null),
     (r = !1),
     t && Engine.freeObj(t),
     (t = null),
     (l = []),
     (c = {}),
     (d = []),
     (p = []),
     (st = []));
   },
   frame: function (u) {
    if (!r) return;
    f += u;
    for (let t = p.length - 1; t >= 0; t--) {
     const e = p[t];
     e.t += u;
     const a = Math.min(1, e.t / e.dur);
     (e.fn(a), a >= 1 && (p.splice(t, 1), e.res()));
    }
    (l.forEach((fo) => {
     if (fo.dead) {
      fo.bossAura && (fo.bossAura.ring.visible = fo.bossAura.innerRing.visible = !1);
      return;
     }
     MonModel.idle(fo.m, fo.rage ? 1.8 * f : f, 0.55, fo.rage ? 0.14 : 0.08);
     if (fo.bossAura) {
      fo.bossAura.ring.rotation.z = 0.7 * f;
      fo.bossAura.innerRing.material.opacity = 0.25 + 0.15 * Math.sin(3 * f);
      fo.bossAura.acc += u;
      if (fo.bossAura.acc > 0.22) {
       fo.bossAura.acc = 0;
       const bp = fo.g.position.clone().add(new THREE.Vector3((Math.random() - 0.5) * 0.7 * fo.sz, 0.15 * FOE_H(fo) + Math.random() * 0.6 * FOE_H(fo), (Math.random() - 0.5) * 0.5 * fo.sz));
       spawnParticles3D(bp, { count: 3, colors: [fo.bossAura.col, "#ffffff"], speed: 0.45, gravity: 1.4, life: 0.9, size: 0.22, flare: !0 });
      }
     }
    }),
     (function (e) {
      l.forEach((a) => {
       const s = a.rage;
       if (!s || !s.mats) return;
       if (a.dead) return void (s.ring && (t.remove(s.ring), (s.ring = null)), s.halo && (s.halo.forEach((sp) => sp.parent && sp.parent.remove(sp)), (s.halo = null)), s.light && (s.light.intensity = 0));
       const o = 0.5 + 0.5 * Math.sin(6 * f);
       if (
        (s.mats.forEach((t) => {
         t.emissive.copy(t.userData.e0).lerp(s.glow || new THREE.Color(12851718), (0.12 + 0.3 * o) * s.k);
        }),
        s.ring)
       ) {
        ((s.ring.position.x = a.g.position.x), (s.ring.position.z = a.g.position.z));
        const t = (a.sz || 2) * (0.9 + 0.25 * o);
        (s.ring.scale.set(t, t, t), (s.ring.material.opacity = (0.3 + 0.35 * o) * s.k));
       }
       for (s.emb += e; s.emb > 0.07;) ((s.emb -= 0.07), $(a, 1));
       // 狂暴：心跳般的脈動、光暈與紅光閃爍、腳邊竄起的火焰
       const hb = Math.pow(Math.max(0, Math.sin(f * 2 * Math.PI * 1.3)), 6);
       s.s0 && a.g.scale.setScalar(s.s0 * (1 + 0.035 * hb));
       s.halo &&
        s.halo.forEach((sp, i) => {
         ((sp.material.opacity = s.k * (i ? 0.35 + 0.3 * o : 0.28 + 0.22 * hb)), sp.scale.setScalar(s.H * (i ? 1.5 + 0.12 * o : 2.3 + 0.25 * hb)));
        });
       s.light && (s.light.intensity = s.k * (1.6 + 1.2 * o + 0.6 * Math.random()));
       for (s.fl += e; s.fl > 0.11;) {
        s.fl -= 0.11;
        const ang = Math.random() * Math.PI * 2,
         rr = (0.25 + 0.2 * Math.random()) * (a.sz || 2);
        spawnParticles3D(a.g.position.clone().add(new THREE.Vector3(Math.cos(ang) * rr, 0.1 + Math.random() * 0.3 * s.H, Math.sin(ang) * rr * 0.6)), {
         count: 3,
         colors: ["#ff2a12", "#ff7a22", "#ffd37a"],
         speed: 0.5,
         gravity: -2.6,
         life: 0.75,
         size: 0.32,
         flare: !0,
        });
       }
      });
     })(u),
     st.forEach((t) => {
      t.m.userData.live && MonModel.idle(t.m, 1.3 * f, -0.75, 0.15);
     }),
     Object.keys(c).forEach((t) => {
      const e = c[t],
       a = G.state.members[t],
       s = a && a.hp <= 0;
      let o = e.act || null;
      (s ? (o = "ko") : !e.act && a && a.hp < 0.25 * G.stats(t).hp && (o = "guard"),
       Puppet.pose(e.m, 7, f, !1, f, o, u),
       "ying" !== t || s || (e.m.position.y = 0.2 + 0.08 * Math.sin(2.6 * f)));
     }));
    for (let e = d.length - 1; e >= 0; e--) {
     const a = d[e];
     ((a.life -= u),
      a.update && a.update(a, u),
      a.life <= 0 && (t.remove(a.obj), Engine.freeObj(a.obj), d.splice(e, 1)));
    }
    const g = m > 0 ? (Math.random() - 0.5) * m : 0;
    m = Math.max(0, m - 1.6 * u);
    const y = e.userData.base || (e.userData.base = e.position.clone());
    s += ((a && e.userData.portrait ? 1 : 0) - s) * Math.min(1, 5 * u);
    const b = e.userData.look || new THREE.Vector3(0, 0.55, 0.3),
     w = o ? o.pos : y.clone().lerp(b, 0.3 * s),
     k = o ? o.look : b.clone().add(new THREE.Vector3(0, 0.25 * s, 0));
    n || ((n = w.clone()), (i = k.clone()));
    const M = Math.min(1, u * (o ? o.speed : 3.2));
    (n.lerp(w, M),
     i.lerp(k, M),
     e.position.set(n.x + g, n.y + 0.5 * g, n.z),
     e.lookAt(i),
     (Post.params.focusY = 0.42),
     (Post.params.focusW = 0.2),
     (Post.params.bloom = Math.min(0.18, 0.55 * ((Engine.theme || {}).bloom || 0.3))),
     Post.render(t, e),
     h && h());
   },
   summon: async function (e, big) {
    const a = new THREE.Vector3(0.6, 0, 2.3);
    (N(a.clone().add(new THREE.Vector3(0, 0.8, 0)), 2.8, 4, 0.4),
     await U(0.35),
     tt(a, "#d8b8ff", 3.2, 1.8),
     tt(a, "#ffffff", 2, 1.8),
     et(a, "#e8d0ff", 7, 1.4),
     Music.sfx("summon"),
     await U(0.35));
    big && (tt(a, "#ffd25a", 4.2, 2.2), et(a, "#fff0a0", 10, 1.8), q(a.clone().add(new THREE.Vector3(0, 1.2, 0)), ["#ffd25a", "#fff6cf", "#ffb347"], 28, 3.2));
    const s = MonModel.build(e, big ? 2.4 : 1.6),
     o = new THREE.Group();
    o.add(s);
    const n = Engine.shadowBlob(1.3);
    (o.add(n), o.position.copy(a), (s.rotation.x = -Math.PI / 2), (s.userData.mon.pivot.rotation.y = -0.75), t.add(o));
    const i = { g: o, m: s };
    return (
     st.push(i),
     x(a.clone().add(new THREE.Vector3(0, 0.6, 0)), 14203135, 26, 1.6, 3.5),
     q(a.clone().add(new THREE.Vector3(0, 0.8, 0)), ["#e6dbf4", "#fff6cf", "#d8b8ff"], 16, 2.5),
     await b(0.55, (t) => {
      const e = t < 1 ? 1 - Math.pow(1 - t, 3) : 1,
       a = 0.18 * Math.sin(t * Math.PI);
      s.rotation.x = (-Math.PI / 2) * (1 - e) + a * (t > 0.6 ? 1 : 0);
     }),
     await b(0.35, (t) => {
      s.rotation.x = 0.08 * Math.sin((1 - t) * Math.PI * 2) * (1 - t);
     }),
     (s.rotation.x = 0),
     (s.userData.live = 1),
     (i.pos = a),
     O(a.clone().add(new THREE.Vector3(0.5, 1.5, 0.3)), "#fff6cf", 0.6),
     await U(0.6),
     i
    );
   },
   dismiss: async function (e) {
    e &&
     e.m &&
     ((e.m.userData.live = 0),
     await b(0.4, (t) => {
      e.m.rotation.x = (-Math.PI / 2) * t * t;
     }),
     t.remove(e.g),
     Engine.freeObj(e.g),
     (st = st.filter((t) => t !== e)));
   },
   cast: async function (e, a, s, o, n, i, sk) {
    n = n || 0;
    const r = e && "object" == typeof e ? e : null,
     d = r ? null : c[e],
     f = r
      ? r.g.position.clone().add(new THREE.Vector3(0, 0.9, 0.2))
      : d
        ? d.g.position.clone().add(new THREE.Vector3(-0.3, 1.1, 0.2))
        : new THREE.Vector3(2, 1, 1),
     [p, pCols] = D[s] || D.light,
     h = a.map((t) => l[t]).filter(Boolean);
    if (!h.length) return;
    const m = i || p,
     u = r ? r.g.position.clone() : d ? d.g.position.clone() : f;
    (F(r || e, 3.6 + 0.5 * n, 4),
     await U(0.4),
     X(u, m, n + 1),
     await (async function (t, e, a, s, o) {
      if (s <= 0) t && (t.act = "cast");
      else if ((tt(e, o, 2.2 + 0.8 * s, 1.2 + 0.2 * s), 1 !== s)) {
       if ((s >= 2 && (tt(e, "#ffffff", 1.4 + 0.4 * s, 1.4), et(e, o, 6, 1.1)), t)) {
        (N(e.clone().add(new THREE.Vector3(0, s >= 3 ? 2.6 : 1.6, 0)), s >= 3 ? 6.2 : 4.6, 3.5, 0.4), (t.act = "cast"));
        const a = t.g.position.y;
        (await b(0.4, (e) => {
         t.g.position.y = a + w(e) * (s >= 3 ? 1.6 : 0.9);
        }),
         (t.lifted = a));
       }
       s >= 3
        ? (at(e.clone().add(new THREE.Vector3(0, t ? 1.2 : 0.6, 0)), a, sk), Music.sfx("summon"), await U(0.55), J(0.45))
        : await U(0.2);
      } else if (t) {
       t.act = "cast";
       const e = t.g.position.y;
       (await b(0.35, (a) => {
        ((t.g.position.y = e + 0.6 * Math.sin(a * Math.PI)), (t.g.rotation.y = 6.28 * a));
       }),
        (t.g.rotation.y = 0),
        (t.g.position.y = e));
      }
     })(d, u, s, n, m));
    const g = d ? d.g.position.clone().add(new THREE.Vector3(-0.3, 1.1, 0.2)) : f;
    f.copy(g);
    await Z(f, m);
    n >= 2 && (await Z(f, "#ffffff"));
    a.length > 1 ? (K(h.map((t) => t.g.position.clone()).concat([f])), n >= 3 && J(0.5)) : W(r || e, a[0]);

    // Bespoke 3D skill animations matched to skill ID (`sk`) or element (`s`)
    if ("ink" === sk) {
     Music.sfx("magic");
     const tg = z({ f: h[0] });
     await A(f, tg, s, 0.42, "ink");
     const slash = new THREE.Mesh(
      new THREE.TorusGeometry(1.15, 0.06, 8, 28, Math.PI * 1.15),
      new THREE.MeshBasicMaterial({ color: 0xffe88a, transparent: !0, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: !1, fog: !1 }),
     );
     slash.position.copy(tg);
     slash.rotation.set(0.3, 0.2, -0.7);
     j(slash, 0.42, (st) => {
      const k = 1 - st.life / st.max;
      slash.rotation.z += 0.14;
      slash.scale.setScalar(0.75 + 0.55 * k);
      slash.material.opacity = 1 - k;
     });
     spawnParticles3D(tg, { count: 32, colors: ["#1e1a28", "#ffe88a", "#ffffff"], speed: 3.4, life: 0.65, size: 0.26, flare: !0 });
    } else if ("seasons" === sk) {
     Music.sfx("magic");
     const center = new THREE.Vector3(h.reduce((acc, q0) => acc + q0.g.position.x, 0) / h.length, 3.3, h[0].g.position.z);
     const wheel = new THREE.Group();
     wheel.position.copy(center);
     const sCols = [0xff9ec4, 0x6ad87a, 0xff9838, 0x8ad8ff];
     sCols.forEach((sc, idx) => {
      const arc = new THREE.Mesh(
       new THREE.TorusGeometry(2.1, 0.08, 8, 18, Math.PI * 0.42),
       new THREE.MeshBasicMaterial({ color: sc, transparent: !0, opacity: 0.92, blending: THREE.AdditiveBlending, depthWrite: !1, fog: !1 }),
      );
      arc.rotation.x = Math.PI / 2;
      arc.rotation.z = (idx * Math.PI) / 2;
      wheel.add(arc);
     });
     const inner = new THREE.Mesh(
      new THREE.TorusGeometry(1.3, 0.05, 8, 32),
      new THREE.MeshBasicMaterial({ color: 0xfff3b0, transparent: !0, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: !1, fog: !1 }),
     );
     inner.rotation.x = Math.PI / 2;
     wheel.add(inner);
     t.add(wheel);
     await b(0.75, (k) => {
      wheel.rotation.y = k * Math.PI * 3.5;
      wheel.scale.setScalar(k < 0.25 ? k / 0.25 : 1 + 0.15 * Math.sin(k * Math.PI));
      Math.random() < 0.85 &&
       spawnParticles3D(center.clone().add(new THREE.Vector3((Math.random() - 0.5) * 3.2, -0.3, (Math.random() - 0.5) * 1.5)), {
        count: 6,
        colors: ["#ff9ec4", "#6ad87a", "#ff9838", "#8ad8ff", "#ffffff"],
        speed: 1.5,
        gravity: -5.2,
        swirl: 3.5,
        life: 0.65,
        size: 0.26,
        flare: !0,
       });
     });
     t.remove(wheel);
     Engine.freeObj(wheel);
     h.forEach((fo) => spawnParticles3D(z({ f: fo }), { count: 24, colors: ["#ff9ec4", "#6ad87a", "#ff9838", "#8ad8ff"], speed: 3.2, life: 0.6, size: 0.25, flare: !0 }));
    } else if ("respect" === sk) {
     Music.sfx("magic");
     for (let k = 0; k < 4; k++) {
      const wave = new THREE.Mesh(
       new THREE.TorusGeometry(0.6, 0.055, 8, 32),
       new THREE.MeshBasicMaterial({ color: k % 2 ? 0xffd87a : 0xc4a6ff, transparent: !0, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: !1, fog: !1 }),
      );
      wave.position.copy(f);
      wave.rotation.y = Math.PI / 2;
      const tgCenter = z({ f: h[0] });
      j(wave, 0.72, (st) => {
       const p0 = 1 - st.life / st.max;
       wave.position.lerpVectors(f, tgCenter, p0);
       wave.scale.setScalar(0.6 + 2.5 * p0);
       wave.material.opacity = 0.9 * (1 - p0);
      });
      await U(0.11);
     }
     h.forEach((fo) => spawnParticles3D(z({ f: fo }), { count: 22, colors: ["#c4a6ff", "#ffd87a", "#ffffff"], speed: 2.6, gravity: 1.4, swirl: 3.0, life: 0.7, size: 0.24, flare: !0 }));
    } else if ("arrow" === sk) {
     Music.sfx("dash");
     const tg = z({ f: h[0] });
     const arrows = [A(f, tg, s, 0.34, "arrow")];
     if (n >= 1) arrows.push(A(f.clone().add(new THREE.Vector3(0, 0.55, 0.3)), tg, s, 0.38, "arrow"));
     if (n >= 2) arrows.push(A(f.clone().add(new THREE.Vector3(0, -0.35, -0.3)), tg, s, 0.42, "arrow"));
     await Promise.all(arrows);
     spawnParticles3D(tg, { count: 26, colors: ["#a8f08a", "#ffd86a", "#ffffff"], speed: 3.8, life: 0.55, size: 0.24, flare: !0 });
    } else if ("ancestor" === sk) {
     Music.sfx("beam");
     const center = new THREE.Vector3(h.reduce((acc, q0) => acc + q0.g.position.x, 0) / h.length, 0.2, h[0].g.position.z);
     // 3D Rainbow Bridge luminous particle arch + diamond eye sigil
     const rbCols = ["#ff6a6a", "#ffb84a", "#ffe86a", "#7ce07a", "#6ac8ff", "#b88aff"];
     const bridgePts = [];
     for (let k = 0; k <= 36; k++) {
      const ang = (k / 36) * Math.PI;
      const pt = new THREE.Vector3(f.x + (center.x - f.x) * (k / 36), 0.7 + Math.sin(ang) * 3.4, (f.z + center.z) * 0.5);
      bridgePts.push(pt);
     }
     const archGrp = new THREE.Group();
     rbCols.forEach((rc, rIdx) => {
      const curve = new THREE.CatmullRomCurve3(bridgePts.map((pt) => pt.clone().add(new THREE.Vector3(0, rIdx * 0.11, 0))));
      const tube = new THREE.Mesh(
       new THREE.TubeGeometry(curve, 28, 0.045, 6, !1),
       new THREE.MeshBasicMaterial({ color: new THREE.Color(rc), transparent: !0, opacity: 0.88, blending: THREE.AdditiveBlending, depthWrite: !1, fog: !1 }),
      );
      archGrp.add(tube);
     });
     j(archGrp, 0.85, (st) => {
      const k = 1 - st.life / st.max;
      archGrp.children.forEach((c0) => { c0.material.opacity = k < 0.2 ? k / 0.2 : 0.88 * (1 - (k - 0.2) / 0.8); });
     });
     for (let k = 0; k < 5; k++) {
      spawnParticles3D(bridgePts[Math.min(36, k * 8 + 4)], { count: 14, colors: rbCols, speed: 2.2, gravity: -1.8, life: 0.65, size: 0.26, flare: !0 });
     }
     await U(0.35);
     await Promise.all(h.map((fo, idx) => v(e, a[idx], 0xd8b8ff, !1, 0.9)));
     h.forEach((fo) => spawnParticles3D(z({ f: fo }), { count: 24, colors: rbCols, speed: 3.4, life: 0.65, size: 0.26, flare: !0 }));
    } else if ("tile" === sk) {
     Music.sfx("magic");
     const tg = z({ f: h[0] });
     const tiles = [];
     for (let k = 0; k < 2 + Math.min(3, n); k++) {
      tiles.push(A(f.clone().add(new THREE.Vector3(0, 0.28 * k, (k % 2 ? 0.35 : -0.35))), tg, s, 0.36 + 0.07 * k, "tile"));
     }
     await Promise.all(tiles);
    } else if ("arcade" === sk) {
     Music.sfx("magic");
     for (let k = 0; k < h.length; k++) {
      const fo = h[k], pos = fo.g.position.clone();
      const arch = new THREE.Group();
      const matB = new THREE.MeshLambertMaterial({ color: 0xc9583e });
      const pL = new THREE.Mesh(new THREE.BoxGeometry(0.24, 2.1, 0.24), matB);
      pL.position.set(-0.75, 1.05, 0);
      const pR = new THREE.Mesh(new THREE.BoxGeometry(0.24, 2.1, 0.24), matB);
      pR.position.set(0.75, 1.05, 0);
      const roof = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.26, 1.4), new THREE.MeshLambertMaterial({ color: 0xb04830 }));
      roof.position.set(0, 2.2, 0);
      arch.add(pL, pR, roof);
      arch.position.set(pos.x, 3.2, pos.z);
      j(arch, 0.72, (st) => {
       const p0 = 1 - st.life / st.max;
       arch.position.y = p0 < 0.28 ? 3.2 * (1 - w(p0 / 0.28)) : 0;
       if (p0 > 0.7) arch.scale.setScalar(Math.max(0.05, (1 - p0) / 0.3));
      });
      setTimeout(() => {
       t && (spawnParticles3D(pos.clone().add(new THREE.Vector3(0, 0.3, 0)), { count: 22, colors: ["#e8784a", "#f4c88a", "#fff3a0"], speed: 3.4, life: 0.55, size: 0.26 }), _(pos, new THREE.Color(0xe8784a), 2.8, 0.5));
      }, G.fastText ? 10 : 180);
      await U(0.12);
     }
     await U(0.32);
    } else if ("solar" === sk) {
     // Pure 3D radiant particle orb + concentrated light-particle beam + supernova particle burst (ZERO SVG/2D sun!)
     Music.sfx("beam");
     const tg = z({ f: h[0] });
     const orbGrp = new THREE.Group();
     orbGrp.position.copy(f);
     const orbCore = P(softGlowTex(), 1.6, 1.6, { add: 1, color: 0xfff5c0, order: 15 });
     const rA = new THREE.Mesh(new THREE.TorusGeometry(0.65, 0.04, 8, 28), new THREE.MeshBasicMaterial({ color: 0xffd24a, transparent: !0, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: !1, fog: !1 }));
     const rB = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.035, 8, 24), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: !0, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: !1, fog: !1 }));
     rA.rotation.x = 0.6; rB.rotation.y = 0.8;
     orbGrp.add(orbCore, rA, rB);
     j(orbGrp, 0.65, (st) => {
      const k = 1 - st.life / st.max;
      rA.rotation.z += 0.14; rB.rotation.x -= 0.18;
      orbGrp.scale.setScalar(k < 0.4 ? 0.5 + 1.5 * k : 1.1);
      orbCore.material.opacity = 1 - k * 0.6;
     });
     spawnParticles3D(f, { count: 36, colors: ["#fff6b0", "#ffd24a", "#ffffff"], speed: 1.6, swirl: 5.0, gravity: 0.3, life: 0.55, size: 0.28, flare: !0 });
     await U(0.22);
     await v(e, a[0], 0xffe26a, !1, 1.25 + 0.45 * n);
     spawnParticles3D(tg, { count: 58, colors: ["#fff9d8", "#ffd24a", "#ffaa30", "#ffffff"], speed: 4.8, gravity: -1.4, life: 0.85, size: 0.32, flare: !0 });
    } else if ("almanac" === sk) {
     Music.sfx("magic");
     const center = new THREE.Vector3(h.reduce((acc, q0) => acc + q0.g.position.x, 0) / h.length, 0.9, h[0].g.position.z);
     const pages = new THREE.Group();
     pages.position.copy(center);
     for (let k = 0; k < 22; k++) {
      const pg = new THREE.Mesh(
       new THREE.PlaneGeometry(0.32, 0.44),
       new THREE.MeshBasicMaterial({ color: k % 3 === 0 ? 0xd8433b : 0xfff6dc, side: THREE.DoubleSide, transparent: !0, opacity: 0.95 }),
      );
      pg.userData = { ang: (k / 22) * Math.PI * 2, rad: 0.6 + (k % 5) * 0.42, y0: (k / 22) * 2.2 - 0.5 };
      pages.add(pg);
     }
     t.add(pages);
     await b(0.75, (k) => {
      pages.children.forEach((pg) => {
       const u0 = pg.userData, ang = u0.ang + k * 11, rad = u0.rad * (0.5 + 0.8 * Math.sin(k * Math.PI));
       pg.position.set(Math.cos(ang) * rad, u0.y0 + 0.6 * Math.sin(k * 6 + u0.ang), Math.sin(ang) * rad * 0.6);
       pg.rotation.set(k * 9 + u0.ang, k * 12, k * 7);
      });
      Math.random() < 0.7 && spawnParticles3D(center, { count: 4, colors: ["#ffd24a", "#c43c3c", "#fff6dc"], speed: 2.2, swirl: 4.0, life: 0.45, size: 0.22 });
     });
     t.remove(pages);
     Engine.freeObj(pages);
     h.forEach((fo) => spawnParticles3D(z({ f: fo }), { count: 20, colors: ["#ffd24a", "#fff6dc", "#7ce07a"], speed: 2.8, life: 0.55, size: 0.24, flare: !0 }));
    } else if ("riddle" === sk) {
     Music.sfx("beam");
     const tg = z({ f: h[0] });
     await A(f, tg, s, 0.45, "riddle");
    } else if ("thousand" === sk) {
     Music.sfx("summon");
     const center = new THREE.Vector3(h.reduce((acc, q0) => acc + q0.g.position.x, 0) / h.length, 0, h[0].g.position.z);
     const lanterns = new THREE.Group();
     t.add(lanterns);
     for (let k = 0; k < 18; k++) {
      const ltGrp = new THREE.Group();
      const body = new THREE.Mesh(
       new THREE.CylinderGeometry(0.18, 0.13, 0.34, 6),
       new THREE.MeshBasicMaterial({ color: k % 3 === 0 ? 0xff6a4a : k % 3 === 1 ? 0xffb83a : 0xffe880, transparent: !0, opacity: 0.95, fog: !1 }),
      );
      const glow = P(softGlowTex(), 0.95, 0.95, { add: 1, color: 0xffc850 });
      ltGrp.add(body, glow);
      ltGrp.userData = {
       x0: center.x + (Math.random() - 0.5) * 4.4,
       z0: center.z + (Math.random() - 0.5) * 2.4,
       y0: 0.3 + Math.random() * 0.9,
       sp: 2.4 + Math.random() * 1.6,
       ph: Math.random() * 6.28,
      };
      lanterns.add(ltGrp);
     }
     await b(0.85, (k) => {
      lanterns.children.forEach((lt) => {
       const u0 = lt.userData;
       lt.position.set(u0.x0 + 0.25 * Math.sin(k * 6 + u0.ph), u0.y0 + k * u0.sp, u0.z0 + 0.18 * Math.cos(k * 5 + u0.ph));
       lt.children[0].material.opacity = k < 0.75 ? 0.95 : (1 - k) / 0.25;
      });
      Math.random() < 0.85 &&
       spawnParticles3D(center.clone().add(new THREE.Vector3((Math.random() - 0.5) * 3.6, 1.5 + Math.random() * 1.5, (Math.random() - 0.5) * 1.6)), {
        count: 5,
        colors: ["#ff8844", "#ffd24a", "#fff6b0"],
        speed: 1.4,
        gravity: -1.6,
        life: 0.6,
        size: 0.26,
        flare: !0,
       });
     });
     t.remove(lanterns);
     Engine.freeObj(lanterns);
     h.forEach((fo) => spawnParticles3D(z({ f: fo }), { count: 24, colors: ["#ff6a4a", "#ffd24a", "#ffffff"], speed: 3.4, life: 0.65, size: 0.28, flare: !0 }));
    } else if (a.length > 1) {
     if ((Music.sfx("renew" === s ? "magic" : "beam"), "light" === s || "phys" === s)) {
      await Promise.all(h.map((fo, idx) => U(0.08 * idx).then(() => v(e, fo.i != null ? fo.i : a[idx], new THREE.Color(m).getHex(), !1, 0.95))));
     } else if ("refl" === s) {
      const mrs = h.map((t0) => {
       const e0 = P(R(), 0.6, 0.8, { order: 13 });
       e0.position.copy(z({ f: t0 })).add(new THREE.Vector3(0.4, 1.8, 0));
       e0.rotation.z = 0.5;
       j(e0, 1, (st) => {
        const k = 1 - st.life / st.max;
        st.obj.material.opacity = k < 0.8 ? 1 : (1 - k) / 0.2;
       });
       return e0;
      });
      await Promise.all(h.map((e0, a0) => A(f, mrs[a0].position.clone(), "refl", 0.3)));
      await Promise.all(h.map((e0, a0) => A(mrs[a0].position.clone(), z({ f: e0 }), "refl", 0.22)));
     } else if ("renew" === s) {
      const grp = new THREE.Group();
      for (let k = 0; k < 10; k++) {
       const lf = P(C(), 0.4, 0.4, { order: 13 });
       lf.userData.i = k;
       grp.add(lf);
      }
      t.add(grp);
      const xs = h.map((t0) => t0.g.position.x), s0 = Math.max(...xs) + 1, o0 = Math.min(...xs) - 1;
      await b(0.8, (k) => {
       grp.position.set(s0 + (o0 - s0) * k, 0, h[0].g.position.z + 0.3);
       grp.children.forEach((lf) => {
        const idx = lf.userData.i, ang = 18 * k + 0.63 * idx, rad = 0.3 + (idx / 10) * 0.6;
        lf.position.set(Math.cos(ang) * rad, (idx / 10) * 2.2, Math.sin(ang) * rad * 0.4);
        lf.rotation.z = ang;
       });
       k >= 1 && (t.remove(grp), Engine.freeObj(grp));
      });
     } else {
      const t0 = h[0].g.position.clone();
      _(new THREE.Vector3((f.x + t0.x) / 2, 0, t0.z), new THREE.Color(p), 9, 0.7);
      await Promise.all(h.map((t0) => A(f, z({ f: t0 }), s, 0.5, sk)));
     }
    } else {
     const t0 = h[0];
     if ("refl" === s) {
      const e0 = f.clone().add(new THREE.Vector3(-1, 1.4, 0)), a0 = P(R(), 0.6, 0.8, { order: 13 });
      a0.position.copy(e0);
      a0.rotation.z = -0.4;
      j(a0, 0.9, (st) => {
       const k = 1 - st.life / st.max;
       st.obj.material.opacity = k < 0.8 ? 1 : (1 - k) / 0.2;
      });
      Music.sfx("beam");
      await A(f, e0, "refl", 0.22);
      await A(e0, z({ f: t0 }), "refl", 0.25);
     } else if ("light" === s) {
      Music.sfx("beam");
      n >= 1 && v(e, a[0], 16777215);
      await v(e, a[0], new THREE.Color(m).getHex(), !1, 1 + 0.6 * n);
     } else {
      Music.sfx("magic");
      for (let e0 = 0; e0 < n; e0++) A(f.clone().add(new THREE.Vector3(0, 0.3 * (e0 + 1), 0)), z({ f: t0 }), s, 0.45 + 0.08 * e0, sk);
      await A(f, z({ f: t0 }), s, 0.45, sk);
     }
    }

    (d && (d.act = null),
     await (async function (t) {
      if (!t || null == t.lifted) return;
      const e = t.g.position.y,
       a = t.lifted;
      ((t.lifted = null),
       await b(0.25, (s) => {
        t.g.position.y = e + (a - e) * w(s);
       }));
     })(d),
     n >= 2 && h.forEach((t) => _(t.g.position, new THREE.Color(m), 2.5 + n, 0.6)),
     await Promise.all(a.map((t) => o(t))),
     await U(0.35),
     Y());
   },
   claw: async function (t, foeId) {
    const e = c[t];
    if (!e) return;
    const col = foeId === "shadow" ? "#9a5aff" : foeId === "beast" ? "#ffb02e" : foeId === "ji" ? "#e8c35a" : "#d23a3a";
    const a = P(
     E("claw_" + col, 128, 128, (ctx) => {
      for (let k = 0; k < 3; k++)
       (ctx.beginPath(),
        ctx.moveTo(24 + 26 * k, 10),
        ctx.quadraticCurveTo(44 + 26 * k, 64, 30 + 26 * k, 118),
        ctx.quadraticCurveTo(52 + 26 * k, 64, 34 + 26 * k, 10),
        ctx.closePath(),
        (ctx.fillStyle = col),
        ctx.fill(),
        (ctx.lineWidth = 4),
        (ctx.strokeStyle = T),
        ctx.stroke());
     }),
     1.1,
     1.1,
     { order: 14 },
    );
    const pos = z({ p: e }).add(new THREE.Vector3(0, 0.1, 0.3));
    a.position.copy(pos);
    j(a, 0.4, (st) => {
     const k = 1 - st.life / st.max;
     (st.obj.scale.set(1, Math.min(1, 4 * k), 1), (st.obj.material.opacity = k < 0.6 ? 1 : (1 - k) / 0.4));
    });
    spawnParticles3D(pos, { count: 14, colors: [col, "#ffffff"], speed: 2.4, life: 0.4, size: 0.22 });
   },
   foeShot: async function (t, e, a, foeId) {
    l[t] && MonModel.act(l[t].m, "attack", 0.7);
    const s = l[t],
     o = c[e];
    if (!s || !o) return;
    const sk = foeId === "giant" ? "giant_rubble" : foeId === "beast" ? "beast_fire" : foeId === "ji" ? "ji_gear" : null;
    const el = foeId === "beast" ? "fire" : foeId === "ji" ? "truth" : a || "dark";
    F(t, 4, 4);
    await U(0.45);
    await Z(z({ f: s }), (D[el] || D.dark)[0]);
    await U(0.2);
    W(t, e);
    await A(z({ f: s }), z({ p: o }), el, 0.45, sk);
   },
   quake: async function (t0, e, foeId) {
    l[t0] && MonModel.act(l[t0].m, "roar", 0.9);
    const a = l[t0];
    if (!a) return;
    const s = a.g.position.clone();
    (Music.sfx("charge"),
     F(t0, 4.5, 4),
     await U(0.45),
     await b(0.3, (k) => {
      a.g.position.y = s.y + 1.2 * Math.sin((k * Math.PI) / 2);
     }),
     K(
      Object.values(c)
       .map((p0) => p0.g.position.clone())
       .concat([s]),
     ),
     await b(0.14, (k) => {
      a.g.position.y = s.y + 1.2 * (1 - k);
     }),
     (a.g.position.y = s.y),
     (m = 0.55));
    const eff = foeId === "beast" ? "light" : foeId === "ji" ? "elec" : foeId === "giant" ? "fire" : foeId === "statue" ? "faith" : e;
    const [o, n] = D[eff] || D.dark;
    _(s, new THREE.Color(o), 12, 0.85);
    if ("beast" === foeId) {
     // Golden 3D radiant particle storm sweeping toward the party (no 2D sun!)
     spawnParticles3D(s.clone().add(new THREE.Vector3(0, 1.8, 0)), { count: 72, colors: ["#fff9d8", "#ffd24a", "#ffaa30", "#ffffff"], speed: 6.2, gravity: -0.6, swirl: 2.4, life: 0.95, size: 0.34, flare: !0 });
     Object.values(c).forEach((pm) => spawnParticles3D(z({ p: pm }), { count: 16, colors: ["#ffd24a", "#ffffff"], speed: 2.8, life: 0.6, size: 0.28, flare: !0 }));
    } else if ("ji" === foeId) {
     // Giant frozen 3D clock ring + time-crystal particle burst
     const clk = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.08, 8, 36), new THREE.MeshBasicMaterial({ color: 0xf0c24e, transparent: !0, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: !1, fog: !1 }));
     clk.rotation.x = Math.PI / 2;
     clk.position.set(0.3, 0.25, 0.3);
     j(clk, 0.9, (st) => {
      const k = 1 - st.life / st.max;
      clk.scale.setScalar(0.4 + 1.6 * k);
      clk.rotation.z += 0.03 * (1 - k);
      clk.material.opacity = 0.9 * (1 - k);
     });
     spawnParticles3D(new THREE.Vector3(0.3, 1.0, 0.3), { count: 55, colors: ["#f0c24e", "#9ad8ff", "#ffffff"], speed: 4.2, gravity: 0.4, swirl: 3.5, life: 0.85, size: 0.28, flare: !0 });
    } else if ("statue" === foeId) {
     q(s.clone().add(new THREE.Vector3(0, 0.6, 0)), ["#a8a39a", "#6a6660", "#b49cff"], 26, 4.8);
     spawnParticles3D(s.clone().add(new THREE.Vector3(0, 1.2, 0)), { count: 32, colors: ["#b49cff", "#d8d0ff", "#ffffff"], speed: 4.0, life: 0.7, size: 0.26 });
    } else {
     q(s.clone().add(new THREE.Vector3(0, 0.3, 0)), n, 22, 4.2);
     spawnParticles3D(s.clone().add(new THREE.Vector3(0, 0.8, 0)), { count: 32, colors: n, speed: 4.2, life: 0.7, size: 0.26 });
    }
    await b(0.38, () => {});
   },
   spiritDash: async function (t, e) {
    const a = l[e];
    if (!t || !a) return;
    (F(t, 3.6, 4), await U(0.4), W(t, e));
    const s = t.g.position.clone(),
     o = a.g.position.clone().add(new THREE.Vector3(0.55 * a.sz + 0.7, 0, 0.2));
    (Music.sfx("dash"),
     await b(0.3, (e) => {
      (t.g.position.lerpVectors(s, o, w(e)), (t.g.position.y = 0.6 * Math.sin(e * Math.PI)));
     }),
     (t.g.position.y = 0),
     M(e, "#ffffff"));
   },
   spiritCenter: async function (t) {
    const e = t.g.position.clone(),
     a = new THREE.Vector3(-0.2, 0, 1.2);
    await b(0.3, (s) => {
     (t.g.position.lerpVectors(e, a, w(s)), (t.g.position.y = 0.5 * Math.sin(s * Math.PI)));
    });
   },
   flyAway: async function (a) {
    if (!a || !a.g) return;
    a.m.userData.live = 0;
    const s = a.g.position.y;
    (N(a.g.position.clone().add(new THREE.Vector3(0, 0.8, 0)), 2.8, 4, 0.4),
     await U(0.45),
     await b(0.4, (t) => {
      ((a.m.rotation.y = 6.28 * t), (a.g.position.y = s + 0.25 * Math.sin(t * Math.PI)));
     }),
     (a.m.rotation.y = 0),
     Music.sfx("summon"),
     tt(a.g.position, "#fff6cf", 2.4, 1.2));
    const n = a.g.position.clone().add(new THREE.Vector3(0, 3.5, 0));
    ((o = { pos: o ? o.pos.clone().add(new THREE.Vector3(0, 2.2, 0)) : e.position.clone(), look: n, speed: 2.5 }),
     await b(0.7, (t) => {
      ((a.g.position.y = s + t * t * 7),
       (a.m.rotation.y += 0.25),
       Math.random() < 0.6 && x(a.g.position.clone().add(new THREE.Vector3(0, 0.5, 0)), 16774080, 1, 0.6, 0.2));
     }),
     t.remove(a.g),
     Engine.freeObj(a.g),
     (st = st.filter((t) => t !== a)),
     Y());
   },
   impact: (t, e, a) => l[t] && B(z({ f: l[t] }), e, a),
   spiritPos: (t) => (t && t.pos ? k(t.pos.clone().add(new THREE.Vector3(0, 1, 0))) : null),
   foePos: function (t) {
    const e = l[t];
    if (!e) return null;
    const a = k(e.g.position.clone()),
     s = k(e.g.position.clone().add(new THREE.Vector3(0, 1.08 * FOE_H(e), 0)));
    return {
     x: a.x,
     y: a.y,
     top: s.y,
     w: 2 * Math.abs(k(e.g.position.clone().add(new THREE.Vector3(e.sz / 2, 0, 0))).x - a.x),
    };
   },
   partyPos: function (t) {
    const e = c[t];
    if (!e) return null;
    const a = k(e.g.position.clone()),
     s = k(e.g.position.clone().add(new THREE.Vector3(0, 2.2, 0)));
    return { x: a.x, y: a.y, top: s.y };
   },
   stepIn: async function (t, e) {
    const a = c[t],
     s = l[e];
    if (!a) return;
    const o = a.g.position.clone(),
     n = s
      ? s.g.position.clone().add(new THREE.Vector3(0.55 * s.sz + 0.6, 0, 0.15))
      : o.clone().add(new THREE.Vector3(-1.2, 0, 0));
    (Music.sfx("dash"),
     await b(0.28, (t) => {
      (a.g.position.lerpVectors(o, n, w(t)), (a.g.position.y = 0.3 * Math.sin(t * Math.PI)));
     }),
     (a.act = "attack"));
   },
   stepBack: async function (t) {
    const e = c[t];
    if (!e) return;
    const a = e.g.position.clone();
    ((e.act = null),
     await b(0.26, (t) => {
      (e.g.position.lerpVectors(a, e.home, w(t)), (e.g.position.y = 0.25 * Math.sin(t * Math.PI)));
     }));
   },
   setAct: function (t, e) {
    c[t] && (c[t].act = e);
   },
   slash: M,
   foeHit: async function (t, e, a) {
    const s = l[t];
    if (!s) return;
    const o = s.g.position.clone().add(new THREE.Vector3(0, 0.55 * FOE_H(s), 0.3));
    (s.mat.emissive.setHex("weak" === e || "crit" === e ? 16769658 : "miss" === e ? 0 : 16777215), B(o, e, a));
    "miss" !== e && MonModel.act(s.m, "hurt");
    const n = s.g.position.clone(),
     i = "crit" === e;
    if (i) {
     (J(0.75), await new Promise((t) => setTimeout(t, 110)));
     const t = D[a] ? D[a][0] : "#fff3a0";
     (O(o.clone().add(new THREE.Vector3(0.35, 0.25, 0)), "#ffffff", 1.6),
      _(o, new THREE.Color(t), 4.6, 0.75),
      x(o, 16777215, 26, 4, 3));
    }
    (await b(i ? 0.36 : 0.22, (t) => {
     s.g.position.x = n.x - Math.sin(t * Math.PI * 3) * (i ? 0.4 : 0.15) * (1 - t);
    }),
     s.mat.emissive.setHex(0));
   },
   foeDie: async function (t) {
    const e = l[t];
    if (!e || e.dead) return;
    ((e.dead = !0),
     Music.sfx("die"),
     x(e.g.position.clone().add(new THREE.Vector3(0, 0.55 * FOE_H(e), 0)), 14192895, 26, 4, 4),
     await b(0.6, (t) => {
      ((e.mat.opacity = 1 - t),
       e.mat.emissive.setRGB(0.9 * (1 - t) + 0.3, 0.2, 0.5 * (1 - t)),
       e.m.scale.set(1 + 0.3 * t, 1 - 0.6 * t, 1));
     }),
     (e.g.visible = !1));
   },
   foeLunge: async function (t, e) {
    const a = l[t];
    if (!a) return;
    const s = a.home.clone(),
     o = s.clone().add(new THREE.Vector3(1.6, 0, 0));
    (e && (F(t, 4, 4), await U(0.45), a.mat.emissive.setHex(5902352), await U(0.2), a.mat.emissive.setHex(0), W(t, e)),
     MonModel.act(a.m, "attack", 0.55),
     await b(0.18, (t) => a.g.position.lerpVectors(s, o, w(t))),
     await b(0.22, (t) => a.g.position.lerpVectors(o, s, w(t))));
   },
   partyHurt: async function (t, e) {
    const a = c[t];
    if (!a) return;
    ((a.act = "hurt"),
     (function (t, e, a) {
      const s = c[t];
      if (!s) return;
      B(z({ p: s }), e || "normal", a || "dark");
     })(t, "normal", e || "dark"));
    const s = a.g.position.clone();
    (await b(0.3, (t) => {
     a.g.position.x = s.x + 0.3 * Math.sin(t * Math.PI);
    }),
     (a.act = null));
   },
   beam: v,
   heal: function (t, sk) {
    const e = c[t];
    if (!e) return;
    const pos = e.g.position.clone();
    if ("moon" === sk) {
     const halo = new THREE.Mesh(
      new THREE.TorusGeometry(0.65, 0.045, 8, 28),
      new THREE.MeshBasicMaterial({ color: 0xffeeb0, transparent: !0, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: !1, fog: !1 }),
     );
     halo.rotation.x = Math.PI / 2;
     halo.position.copy(pos).add(new THREE.Vector3(0, 2.3, 0));
     j(halo, 0.85, (st) => {
      const k = 1 - st.life / st.max;
      halo.scale.setScalar(0.6 + 0.7 * k);
      halo.material.opacity = Math.sin(k * Math.PI);
     });
     spawnParticles3D(pos.clone().add(new THREE.Vector3(0, 1.9, 0)), { count: 24, colors: ["#fff7cc", "#bfe6ff", "#ffffff"], speed: 1.0, gravity: -2.2, swirl: 2.5, life: 0.85, size: 0.26, flare: !0 });
    } else if ("warm" === sk) {
     spawnParticles3D(pos.clone().add(new THREE.Vector3(0, 0.4, 0)), { count: 26, colors: ["#ff9ec4", "#ffd8a8", "#ffffff"], speed: 1.2, gravity: 2.0, swirl: 2.2, life: 0.85, size: 0.28, flare: !0 });
     _(pos, new THREE.Color(0xffa8b8), 2.2, 0.6);
    } else if ("millet" === sk) {
     spawnParticles3D(pos.clone().add(new THREE.Vector3(0, 0.3, 0)), { count: 24, colors: ["#ffd86a", "#b8e890", "#ffffff"], speed: 1.3, gravity: 2.2, swirl: 3.5, life: 0.8, size: 0.25, flare: !0 });
     _(pos, new THREE.Color(0xffd86a), 2.2, 0.6);
    } else {
     spawnParticles3D(pos.clone().add(new THREE.Vector3(0, 0.4, 0)), { count: 22, colors: ["#88f0a8", "#c8ffd8", "#fff6b0"], speed: 1.2, gravity: 2.4, swirl: 2.8, life: 0.8, size: 0.25, flare: !0 });
    }
   },
   victory: function () {
    Object.keys(c).forEach((t) => {
     G.state.members[t].hp > 0 && (c[t].act = "victory");
    });
   },
   get active() {
    return r;
   },
   set onFrame(t) {
    h = t;
   },
   shake(t) {
    m = t;
   },
  };
 })();
const Transition = (() => {
  let t = null,
   e = 0;
  function a(t, e, a, s, o, n) {
   (t.save(),
    t.rotate(a),
    (t.strokeStyle = s ? `rgba(255,70,70,${0.8 * o})` : `rgba(255,255,255,${0.55 * o})`),
    (t.lineWidth = s ? 4 : 3));
   const i = s ? 10 : 6;
   for (let a = 0; a < i; a++) {
    t.beginPath();
    const s = (a / i) * Math.PI * 2;
    for (let a = 0; a <= 24; a++) {
     const o = a / 24,
      i = e * (1 - o),
      r = s + n * o * 3.2;
     a ? t.lineTo(Math.cos(r) * i, Math.sin(r) * i) : t.moveTo(Math.cos(r) * i, Math.sin(r) * i);
    }
    t.stroke();
   }
   t.restore();
  }
  function s(s) {
   const o = t;
   return o
    ? ((t = null),
      clearTimeout(e),
      new Promise((t) => {
       const e = $("#app"),
        n = document.body,
        i = n.style.background,
        r = window.innerWidth,
        l = window.innerHeight,
        c = o.getContext("2d"),
        d = Math.hypot(r, l) / 2,
        f = (s ? 7 : 5) * Math.PI,
        p = performance.now(),
        h = G.fastText ? 80 : 1100;
       ((n.style.background = s ? "#200008" : "#000"),
        (e.style.transformOrigin = "50% 50%"),
        (e.style.willChange = "transform"));
       const m = () => {
        const u = Math.min(1, (performance.now() - p) / h),
         g = 1 - Math.pow(1 - u, 3),
         y = (1 - g) * (1 - g);
        ((e.style.transform = `rotate(${-y * f}rad) scale(${Math.max(0.001, g)})`), c.clearRect(0, 0, r, l));
        const b = c.createRadialGradient(r / 2, l / 2, 0, r / 2, l / 2, d);
        (b.addColorStop(0, "rgba(0,0,0,0)"),
         b.addColorStop(Math.min(0.99, 0.15 + 0.85 * g), "rgba(0,0,0,0)"),
         b.addColorStop(1, s ? `rgba(32,0,8,${1 - g})` : `rgba(0,0,0,${1 - g})`),
         (c.fillStyle = b),
         c.fillRect(0, 0, r, l),
         c.save(),
         c.translate(r / 2, l / 2),
         a(c, d, -y * f * 1.2, s, 1 - u, -1),
         c.restore(),
         u < 1
          ? requestAnimationFrame(m)
          : ((e.style.transform = ""), (e.style.willChange = ""), (n.style.background = i), o.remove(), t()));
       };
       requestAnimationFrame(m);
      }))
    : Promise.resolve();
  }
  return {
   battleIn: function (o) {
    return new Promise((n) => {
     const i = Engine.snapshot(),
      r = window.innerWidth,
      l = window.innerHeight,
      c = document.createElement("canvas");
     ((c.className = "transcv"), (c.width = r), (c.height = l), document.body.appendChild(c));
     const d = c.getContext("2d");
     Music.sfx(o ? "encounterBoss" : "encounter");
     const f = Math.hypot(r, l) / 2,
      p = (o ? 7 : 5) * Math.PI,
      h = performance.now(),
      m = G.fastText ? 80 : 1350,
      u = () => {
       const g = Math.min(1, (performance.now() - h) / m);
       ((d.fillStyle = o ? "#200008" : "#000"), d.fillRect(0, 0, r, l));
       const y = g < 0.18 ? 0 : (g - 0.18) / 0.82,
        b = y * y,
        w = Math.max(0, 1 - Math.pow(Math.max(0, y - 0.45) / 0.55, 1.6));
       (d.save(), d.translate(r / 2, l / 2), d.scale(w, w));
       for (let t = 13; t >= 0; t--) {
        const e = (t / 14) * f,
         a = ((t + 1) / 14) * f + 1,
         s = b * p * (1 - (t / 14) * 0.85) + 0.04 * Math.sin(20 * g) * (g < 0.18 ? 1 : 0);
        (d.save(),
         d.beginPath(),
         d.arc(0, 0, a, 0, 2 * Math.PI),
         e > 0 && d.arc(0, 0, e, 0, 2 * Math.PI, !0),
         d.clip(),
         d.rotate(s),
         d.drawImage(i, -r / 2, -l / 2, r, l),
         d.restore());
       }
       if (y > 0) {
        const t = d.createRadialGradient(0, 0, 0, 0, 0, f);
        (t.addColorStop(0, `rgba(0,0,0,${Math.min(1, 1.4 * b)})`),
         t.addColorStop(0.5, `rgba(0,0,0,${0.6 * b})`),
         t.addColorStop(1, "rgba(0,0,0,0)"),
         (d.fillStyle = t),
         d.fillRect(-f, -f, 2 * f, 2 * f),
         a(d, f, b * p * 1.2, o, 1 - y, 1));
       }
       if ((d.restore(), g < 0.18)) {
        const t = Math.abs(Math.sin((g / 0.18) * Math.PI * 2));
        ((d.fillStyle = o ? `rgba(255,60,60,${0.6 * t})` : `rgba(255,255,255,${0.7 * t})`), d.fillRect(0, 0, r, l));
       }
       (g > 0.9 &&
        ((d.fillStyle = o ? `rgba(32,0,8,${(g - 0.9) / 0.1})` : `rgba(0,0,0,${(g - 0.9) / 0.1})`),
        d.fillRect(0, 0, r, l)),
        g < 1 ? requestAnimationFrame(u) : ((t = c), clearTimeout(e), (e = setTimeout(() => s(o), 6e3)), n()));
      };
     u();
    });
   },
   battleOut: s,
  };
 })();
