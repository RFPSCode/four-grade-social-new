const MonModel = (() => {
  const t = (t) => new THREE.Color(t).convertSRGBToLinear(),
   e = {};
  function a(a, s) {
   s = s || {};
   const o = a + JSON.stringify(s);
   if (e[o]) return e[o];
   const n = new THREE.MeshLambertMaterial({
    color: t(a),
    flatShading: !0,
    side: s.double ? THREE.DoubleSide : THREE.FrontSide,
    emissive: s.glow ? t(s.glow) : new THREE.Color(0),
    transparent: !!s.alpha,
    opacity: s.alpha || 1,
   });
   return ((n.userData.keep = 1), (e[o] = n), n);
  }
  const s = new THREE.LineBasicMaterial({ color: 4861468, transparent: !0, opacity: 0.5 });
  function o(t, e) {
   const a = new THREE.Mesh(t, e);
   return (
    (a.castShadow = !0),
    (a.receiveShadow = !0),
    a.add(new THREE.LineSegments(new THREE.EdgesGeometry(t, 25), s)),
    a
   );
  }
  s.userData.keep = 1;
  const n = (t, e) => {
    const a = [];
    for (let s = 0; s <= t; s++) a.push(e(s / t));
    return a;
   },
   i = {
    round: () => n(8, (t) => [0.5 * Math.sin(t * Math.PI), 0.5 - 0.5 * Math.cos(t * Math.PI)]),
    egg: () =>
     n(8, (t) => {
      const e = t * Math.PI;
      return [0.42 * Math.sin(e) * (1 + 0.12 * Math.cos(e)), 0.56 * (1 - Math.cos(e))];
     }),
    drop: () => [
     [0.001, 0],
     [0.3, 0.04],
     [0.46, 0.2],
     [0.48, 0.4],
     [0.4, 0.62],
     [0.24, 0.84],
     [0.08, 1.02],
     [0.001, 1.12],
    ],
    bulb: () => [
     [0.001, 0],
     [0.2, 0.02],
     [0.22, 0.16],
     [0.36, 0.32],
     [0.5, 0.55],
     [0.48, 0.8],
     [0.34, 0.98],
     [0.001, 1.06],
    ],
    ghost: () => [
     [0.001, 0],
     [0.52, 0],
     [0.5, 0.2],
     [0.48, 0.48],
     [0.44, 0.72],
     [0.32, 0.92],
     [0.001, 1.02],
    ],
    dome: () => [
     [0.001, 0],
     [0.56, 0],
     [0.54, 0.16],
     [0.46, 0.36],
     [0.3, 0.54],
     [0.001, 0.62],
    ],
    flame: () => [
     [0.001, 0],
     [0.34, 0.04],
     [0.46, 0.22],
     [0.44, 0.44],
     [0.32, 0.68],
     [0.18, 0.9],
     [0.06, 1.1],
     [0.001, 1.26],
    ],
    candle: () => [
     [0.001, 0],
     [0.3, 0],
     [0.3, 0.62],
     [0.001, 0.62],
    ],
    tall: () => [
     [0.001, 0],
     [0.56, 0],
     [0.54, 0.3],
     [0.5, 0.62],
     [0.4, 0.88],
     [0.22, 1.04],
     [0.001, 1.1],
    ],
   };
  function r(t, e, s, n) {
   const i = t.map(([t, e]) => new THREE.Vector2(Math.max(0.001, t), e)),
    r = o(new THREE.LatheGeometry(i, 7, Math.PI / 7), a(e, n));
   return ((r.scale.z = s), (r.userData.prof = t), (r.userData.zs = s), r);
  }
  function l(t, e, s) {
   const n = new THREE.DodecahedronGeometry(e, 0),
    i = n.attributes.position,
    r = {};
   let l = s || 3;
   const c = () => (l = (16807 * l) % 2147483647) / 2147483647;
   for (let t = 0; t < i.count; t++) {
    const e = [i.getX(t), i.getY(t), i.getZ(t)].map((t) => t.toFixed(3)).join(",");
    r[e] || (r[e] = 0.82 + 0.36 * c());
    const a = r[e];
    i.setXYZ(t, i.getX(t) * a, i.getY(t) * a, i.getZ(t) * a);
   }
   return (n.computeVertexNormals(), o(n, a(t)));
  }
  const c = (t, e) => o(new THREE.IcosahedronGeometry(e, 0), a(t)),
   d = (t, e, s, n, i, r) => o(new THREE.CylinderGeometry(e, s, n, i || 7), a(t, r)),
   f = (t, e, s, n) => o(new THREE.ConeGeometry(e, s, n || 4), a(t)),
   p = (t, e, s, n) => o(new THREE.BoxGeometry(e, s, n), a(t));
  function h(t, e, s) {
   const n = new THREE.Shape();
   e.forEach(([t, e], a) => (a ? n.lineTo(t, e) : n.moveTo(t, e)));
   const i = s || 0.025,
    r = new THREE.ExtrudeGeometry(n, { depth: i, bevelEnabled: !1 });
   return (r.translate(0, 0, -i / 2), o(r, a(t, { double: !0 })));
  }
  const m = {};
  function u(t, e, a, s) {
   if (m[t]) return m[t];
   const o = document.createElement("canvas");
   ((o.width = e), (o.height = a));
   s(o.getContext("2d"), e, a);
   const n = new THREE.CanvasTexture(o);
   return ((n.encoding = THREE.sRGBEncoding), (n.anisotropy = 4), (n.userData.keep = 1), (m[t] = n), n);
  }
  const g = "#4a2e1c";
  function y(t, e) {
   return u("eye" + t + e, 96, 96, (a, s, o) => {
    const n = s / 2,
     i = o / 2;
    return (
     (a.lineJoin = "round"),
     (a.lineCap = "round"),
     "happy" === t
      ? ((a.lineWidth = 11),
        (a.strokeStyle = g),
        a.beginPath(),
        a.arc(n, i + 16, 28, 1.1 * Math.PI, 1.9 * Math.PI),
        void a.stroke())
      : "glow" === t
        ? (a.beginPath(),
          a.moveTo(n - 42, i + 4),
          a.quadraticCurveTo(n, i - 42, n + 42, i + 4),
          a.quadraticCurveTo(n, i + 32, n - 42, i + 4),
          a.closePath(),
          (a.fillStyle = e || "#ffde3a"),
          a.fill(),
          (a.lineWidth = 6),
          (a.strokeStyle = g),
          a.stroke(),
          (a.fillStyle = g),
          void a.fillRect(n - 4, i - 16, 8, 30))
        : (a.beginPath(),
          a.ellipse(n, i, 36, 42, 0, 0, 7),
          (a.fillStyle = "#fffaf0"),
          a.fill(),
          a.save(),
          a.beginPath(),
          a.ellipse(n, i, 36, 42, 0, 0, 7),
          a.clip(),
          a.beginPath(),
          a.ellipse(n + 3, i + 6, 18, 23, 0, 0, 7),
          (a.fillStyle = e || "#2a1c22"),
          a.fill(),
          a.beginPath(),
          a.ellipse(n - 3, i - 3, 6, 7, 0, 0, 7),
          (a.fillStyle = "#fffaf0"),
          a.fill(),
          ("angry" !== t && "sad" !== t && "sleepy" !== t) ||
           ((a.fillStyle = "#c9b39a"),
           a.beginPath(),
           "sleepy" === t
            ? a.rect(0, 0, s, i)
            : "angry" === t
              ? (a.moveTo(0, 0), a.lineTo(s, 0), a.lineTo(s, i - 18), a.lineTo(0, i + 6))
              : (a.moveTo(0, 0), a.lineTo(s, 0), a.lineTo(s, i + 6), a.lineTo(0, i - 18)),
           a.fill(),
           (a.lineWidth = 7),
           (a.strokeStyle = g),
           a.beginPath(),
           "sleepy" === t
            ? (a.moveTo(0, i), a.lineTo(s, i))
            : "angry" === t
              ? (a.moveTo(0, i + 6), a.lineTo(s, i - 18))
              : (a.moveTo(0, i - 18), a.lineTo(s, i + 6)),
           a.stroke()),
          a.restore(),
          a.beginPath(),
          a.ellipse(n, i, 36, 42, 0, 0, 7),
          (a.lineWidth = 6),
          (a.strokeStyle = g),
          void a.stroke())
    );
   });
  }
  const b = (t, e, a) =>
   new THREE.Mesh(new THREE.PlaneGeometry(e, a), new THREE.MeshLambertMaterial({ map: t, alphaTest: 0.4 }));
  function w(t, e, a) {
   const s = null == a.ey ? 0.56 : a.ey,
    o = null == a.ex ? 0.14 : a.ex,
    n = 1.2 * (a.er || 0.17),
    i = null == a.my ? s - 0.2 : a.my,
    r = e.position.x || 0,
    l = (a, s, o) => {
     const n =
      (function (t, e, a) {
       const s = t.userData.prof,
        o = t.userData.zs;
       if (!s) return 0.4;
       const n = e - (t.position.y || 0);
       let i = 0;
       for (let t = 0; t < s.length - 1; t++) {
        const [e, a] = s[t],
         [o, r] = s[t + 1];
        if ((n - a) * (n - r) <= 0 && r !== a) {
         i = e + ((o - e) * (n - a)) / (r - a);
         break;
        }
       }
       const r = Math.max(0, i * i - (a || 0) * (a || 0));
       return Math.sqrt(r) * o * Math.cos(Math.PI / 7) + (t.position.z || 0);
      })(e, o, s - r) + 0.012;
     (a.position.set(s, o, n),
      (a.rotation.y = 0.9 * Math.atan2(s - r, Math.max(0.05, n - (e.position.z || 0)))),
      t.add(a));
    };
   var c;
   ([-1, 1].forEach((t) => l(b(y(a.eyes || "normal", a.eyeCol), n, n), r + t * o, s)),
    a.eyes2 &&
     [-1, 1].forEach((t) => l(b(y("glow", a.eyeCol2 || a.eyeCol), 0.55 * n, 0.55 * n), r + t * o * 0.5, s + 0.17)),
    "none" !== a.mouth &&
     l(
      b(
       u("mouth" + (c = a.mouth || "default"), 128, 80, (t, e) => {
        ((t.lineJoin = "round"), (t.lineCap = "round"), (t.lineWidth = 7), (t.strokeStyle = g));
        const a = e / 2,
         s = () => {
          (t.beginPath(),
           t.moveTo(a - 46, 16),
           t.quadraticCurveTo(a, 26, a + 46, 16),
           t.quadraticCurveTo(a + 34, 74, a, 74),
           t.quadraticCurveTo(a - 34, 74, a - 46, 16),
           t.closePath());
         };
        if ("grin" === c || "teeth" === c || "fang" === c)
         return (
          s(),
          (t.fillStyle = "#8a2c34"),
          t.fill(),
          t.save(),
          t.clip(),
          (t.fillStyle = "#e87a82"),
          t.beginPath(),
          t.ellipse(a + 4, 70, 26, 16, 0, 0, 7),
          t.fill(),
          (t.fillStyle = "#fffaf0"),
          "teeth" === c
           ? (t.fillRect(a - 46, 10, 92, 24),
             (t.lineWidth = 4),
             [-24, 0, 24].forEach((e) => {
              (t.beginPath(), t.moveTo(a + e, 14), t.lineTo(a + e, 34), t.stroke());
             }))
           : [
              [-34, 1],
              [34, -1],
             ].forEach(([e, s]) => {
              (t.beginPath(), t.moveTo(a + e - 8 * s, 14), t.lineTo(a + e, 36), t.lineTo(a + e + 9 * s, 16), t.fill());
             }),
          t.restore(),
          (t.lineWidth = 7),
          s(),
          void t.stroke()
         );
        if ("o" === c)
         return (
          t.beginPath(),
          t.ellipse(a, 40, 18, 22, 0, 0, 7),
          (t.fillStyle = "#8a2c34"),
          t.fill(),
          void t.stroke()
         );
        if ("frown" === c)
         return (t.beginPath(), t.moveTo(a - 34, 56), t.quadraticCurveTo(a, 18, a + 34, 56), void t.stroke());
        if ("wavy" !== c)
         (t.beginPath(),
          t.moveTo(a - 34, 24),
          t.quadraticCurveTo(a, 64, a + 34, 24),
          t.stroke(),
          "tongue" === c &&
           (t.beginPath(),
           t.moveTo(a + 2, 44),
           t.quadraticCurveTo(a + 8, 76, a + 24, 66),
           t.lineTo(a + 24, 36),
           t.closePath(),
           (t.fillStyle = "#e8707a"),
           t.fill(),
           (t.lineWidth = 5),
           t.stroke()));
        else {
         (t.beginPath(), t.moveTo(a - 44, 40));
         for (let e = 0; e < 4; e++) t.quadraticCurveTo(a - 33 + 22 * e, e % 2 ? 54 : 26, a - 22 + 22 * e, 40);
         t.stroke();
        }
       }),
       1.15 * (a.mw || 0.26),
       0.72 * (a.mw || 0.26),
      ),
      r,
      i,
     ),
    a.nose &&
     l(
      b(
       u("nose", 48, 40, (t) => {
        (t.beginPath(),
         t.ellipse(24, 20, 18, 13, 0, 0, 7),
         (t.fillStyle = "#ff8a9e"),
         t.fill(),
         (t.lineWidth = 5),
         (t.strokeStyle = g),
         t.stroke());
       }),
       0.09,
       0.075,
      ),
      r,
      i + 0.08,
     ));
  }
  function k(t, e, a, s, o) {
   const n = new THREE.Group();
   return (
    [-1, 1].forEach((i) => {
     const r = t(i);
     (r.position.set(i * e, a, s || 0), o && (r.rotation.y = i * o), n.add(r));
    }),
    n
   );
  }
  const $ = [
   [0, 0],
   [0.55, 0.32],
   [0.62, 0.05],
   [0.48, -0.06],
   [0.42, 0.08],
   [0.3, -0.08],
   [0.22, 0.06],
   [0.1, -0.1],
  ];
  function M(t, e, a) {
   return k(
    (a) => {
     const s = h(
      t,
      $.map(([t, s]) => [t * a * (e || 1), s * (e || 1)]),
     );
     return ((s.rotation.y = -0.5 * a), s);
    },
    0.2,
    a || 0.55,
    -0.12,
   );
  }
  function x(t, e, a) {
   return k(
    (e) => {
     const s = f(t, 0.1, a || 0.26, 4);
     return ((s.rotation.z = 0.35 * -e), s);
    },
    0.22,
    e || 0.95,
    0,
   );
  }
  function v(t, e, a, s) {
   return k(
    (e) => {
     const s = f(t, 0.07, a || 0.3, 5);
     return ((s.rotation.z = 0.5 * -e), s);
    },
    s || 0.24,
    e || 1,
    0,
   );
  }
  function L(t, e) {
   return k(
    () => {
     const e = o(new THREE.SphereGeometry(0.1, 6, 3, 0, 2 * Math.PI, 0, Math.PI / 2), a(t));
     return (e.scale.set(1.1, 0.7, 1.3), e);
    },
    e || 0.16,
    0,
    0.08,
   );
  }
  function E(t, e, a, s) {
   return k(
    (e) => {
     const a = p(t, s || 0.2, 0.08, 0.08);
     return ((a.rotation.z = 0.5 * -e), a);
    },
    a || 0.5,
    e || 0.42,
    0.04,
   );
  }
  function T(t, e, a, s) {
   const o = new THREE.Group();
   for (let n = 0; n < e; n++)
    [-1, 1].forEach((i) => {
     const r = new THREE.Group(),
      l = p(t, 0.32, 0.045, 0.045);
     ((l.position.x = 0.15), (l.rotation.z = 0.55));
     const c = p(t, 0.26, 0.045, 0.045);
     (c.position.set(0.34, 0.08, 0),
      (c.rotation.z = -0.9),
      r.add(l, c),
      r.position.set(i * (s || 0.3), a || 0.32, n * (0.3 / Math.max(1, e - 1)) - 0.15),
      (r.rotation.y = i > 0 ? 0.2 - 0.18 * n : Math.PI - 0.2 + 0.18 * n),
      o.add(r));
    });
   return o;
  }
  function G(t, e, a, s, o) {
   const n = new THREE.Group();
   for (let i = 0; i < e; i++) {
    const r = (i / e) * Math.PI * 2,
     l = f(t, 0.07, o || 0.18, 4);
    (l.position.set(Math.cos(r) * a, s + Math.sin(r) * a, -0.05), (l.rotation.z = r - Math.PI / 2), n.add(l));
   }
   return n;
  }
  function S(t, e) {
   const a = new THREE.Group();
   return (
    e.forEach(([e, s, o, n]) => {
     const i = c(t, n);
     (i.position.set(e, s, o), a.add(i));
    }),
    a
   );
  }
  function C(t, e, a, s) {
   const o = new THREE.Group(),
    n = d("#2a2630", s, s, 0.06, 8);
   n.rotation.x = Math.PI / 2;
   const i = d("#9a9aa8", 0.4 * s, 0.4 * s, 0.065, 6);
   return ((i.rotation.x = Math.PI / 2), o.add(n, i), o.position.set(t, e, a), o);
  }
  const R = (t, e, a, s) => (t.position.set(e, a, s || 0), t),
   H = (t, e, a) => ({ position: t, userData: { prof: e, zs: a } }),
   P = {},
   j = (t, e, a, s, o, n) => {
    const l = r(i[e](), a, s || 0.82, n);
    return (t.add(l), w(t, l, o || {}), l);
   },
   O = (t, e, a) => i[t]().map(([t, s]) => [t * e, s * e + (a || 0)]);
  ((P.bat = (t) => {
   (t.add(M("#4a3a80", 1, 0.5)),
    t.add(x("#5b4a9a", 0.92)),
    j(t, "round", "#6a58b0", 0.8, { eyes: "angry", mouth: "grin" }));
  }),
   (P.beetle = (t) => {
    t.add(T("#3a3040", 3, 0.18, 0.36));
    const e = r(i.dome(), "#9fd8ff", 1.1);
    (e.scale.set(1.05, 1.15, 1.25), t.add(e), t.add(R(p("#4a6a88", 0.03, 0.62, 0.03), 0, 0.4, 0.42)));
    const a = R(r(O("round", 0.44), "#2f3550", 0.9), 0, 0.22, 0.58);
    (t.add(a),
     t.add(R(p("#2f3550", 0.03, 0.3, 0.03), 0, 0.72, 0.62)),
     w(t, H(new THREE.Vector3(0, 0, 0.58), O("round", 0.44, 0.22), 0.9), {
      eyes: "angry",
      ey: 0.47,
      ex: 0.08,
      er: 0.12,
      mouth: "none",
     }));
   }),
   (P.spider = (t) => {
    (t.add(T("#2a2236", 4, 0.4, 0.34)),
     j(t, "round", "#2a2236", 0.8, {
      eyes: "glow",
      eyeCol: "#ff4a3a",
      eyes2: 1,
      eyeCol2: "#ff8a3a",
      mouth: "teeth",
      ey: 0.55,
      my: 0.3,
     }));
   }),
   (P.leaf = (t) => {
    (t.add(E("#8a6a3a", 0.45, 0.32)),
     t.add(L("#8a6a3a", 0.13)),
     j(t, "drop", "#c8a84a", 0.34, { eyes: "sad", mouth: "wavy", ey: 0.55, my: 0.36, er: 0.15, ex: 0.12 }));
    const e = R(p("#8a6a2a", 0.04, 0.2, 0.04), 0.02, 1.18, 0);
    ((e.rotation.z = -0.3), t.add(e));
   }),
   (P.coalmouse = (t) => {
    t.add(
     k(
      () => {
       const t = new THREE.Group(),
        e = d("#6a6672", 0.16, 0.16, 0.04, 8);
       e.rotation.x = Math.PI / 2;
       const a = d("#ff9aaa", 0.09, 0.09, 0.045, 8);
       return ((a.rotation.x = Math.PI / 2), (a.position.z = 0.01), t.add(e, a), t);
      },
      0.27,
      1,
      -0.02,
     ),
    );
    const e = R(p("#7a7684", 0.06, 0.06, 0.5), 0.18, 0.12, -0.45);
    ((e.rotation.y = 0.6),
     t.add(e),
     j(t, "egg", "#7a7684", 0.8, { eyes: "normal", mouth: "fang", ey: 0.66, my: 0.42, nose: 1 }),
     t.add(R(l("#2a2630", 0.15, 5), 0.36, 0.22, 0.3)));
   }),
   (P.oilblob = (t) => {
    j(t, "drop", "#2a2228", 0.85, { eyes: "angry", mouth: "grin", ey: 0.48, my: 0.26 });
    const e = R(p("#7a5aff", 0.86, 0.04, 0.03), 0, 0.68, 0.33);
    ((e.rotation.z = 0.08), t.add(e));
   }),
   (P.smokeball = (t) => {
    (t.add(
     S("#9a96a0", [
      [-0.42, 0.62, -0.1, 0.17],
      [0.44, 0.5, -0.05, 0.15],
      [0.05, 1.02, -0.1, 0.14],
      [-0.32, 0.18, 0.05, 0.16],
      [0.36, 0.16, 0.05, 0.14],
     ]),
    ),
     j(t, "round", "#7e7a84", 0.82, { eyes: "angry", mouth: "o", ey: 0.55, my: 0.32 }));
   }),
   (P.lampghost = (t) => {
    (t.add(R(d("#5a5a6a", 0.05, 0.05, 0.3, 6), 0, 0.15)), t.add(R(d("#4a4a5a", 0.26, 0.2, 0.16, 7), 0, 0.32)));
    const e = r(
     i.bulb().map(([t, e]) => [t, 0.85 * e + 0.38]),
     "#fff3a6",
     0.85,
     { glow: "#5a4a10" },
    );
    (t.add(e),
     t.add(R(d("#4a4a5a", 0.2, 0.38, 0.12, 7), 0, 1.3)),
     w(t, e, { eyes: "normal", mouth: "tongue", ey: 0.92, my: 0.7, er: 0.15 }));
   }),
   (P.strawfire = (t) => {
    (t.add(R(d("#e8c86a", 0.42, 0.48, 0.3, 8), 0, 0.15)), t.add(R(d("#c84a3a", 0.485, 0.485, 0.06, 8), 0, 0.16)));
    const e = r(
     i.flame().map(([t, e]) => [t, e + 0.28]),
     "#ff7a2a",
     0.8,
    );
    (t.add(e),
     t.add(
      R(
       r(
        i.flame().map(([t, e]) => [0.55 * t, 0.7 * e + 0.32]),
        "#ffd84a",
        0.8,
       ),
       0,
       0,
       0.14,
      ),
     ),
     w(t, e, { eyes: "angry", mouth: "grin", ey: 0.84, my: 0.62, er: 0.15 }));
   }),
   (P.eyeglow = (t) => {
    (t.add(L("#8a74c8")),
     t.add(E("#b8a4f0", 0.45)),
     j(t, "round", "#b8a4f0", 0.8, { eyes: "glow", eyeCol: "#fff27a", mouth: "grin" }));
   }),
   (P.badbulb = (t) => {
    j(t, "ghost", "#e6e6f2", 0.8, { eyes: "sad", mouth: "default" });
    const e = R(r(i.bulb(), "#d8d8e0", 0.9), 0.24, 0.98);
    (e.scale.setScalar(0.38), (e.rotation.z = -0.3), t.add(e));
    const a = R(p("#e8303a", 0.14, 0.03, 0.02), 0.3, 1.2, 0.17);
    ((a.rotation.z = 0.8), t.add(a));
   }),
   (P.passmirror = (t) => {
    j(t, "ghost", "#bfe6ff", 0.8, { eyes: "normal", mouth: "default", ex: 0.12 });
    const e = R(p("#b07a45", 0.36, 0.5, 0.05), 0.56, 0.5, 0.15);
    ((e.rotation.y = -0.4), t.add(e));
    const a = R(p("#dff4ff", 0.28, 0.42, 0.06), 0.56, 0.5, 0.155);
    ((a.rotation.y = -0.4), t.add(a));
   }),
   (P.wavesnake = (t) => {
    for (let e = 0; e < 7; e++)
     t.add(
      R(
       c("#ffd84a", 0.14 - 0.006 * e),
       0.12 * e - 0.5 + 0.08 * Math.sin(1.2 * e),
       0.12 + 0.07 * e,
       0.2 * Math.sin(1.3 * e) - 0.1,
      ),
     );
    const e = O("round", 0.62, 0.5),
     a = R(r(e, "#ffd84a", 0.8), 0.26, 0, 0);
    (t.add(a), w(t, a, { eyes: "normal", mouth: "tongue", ey: 0.86, my: 0.7, er: 0.12, ex: 0.09, mw: 0.18 }));
   }),
   (P.bendlight = (t) => {
    (t.add(L("#e0c060")), j(t, "round", "#fff0a0", 0.8, { eyes: "normal", mouth: "grin" }));
    const e = R(p("#fff27a", 0.9, 0.05, 0.02), -0.1, 1.15, -0.1);
    ((e.rotation.z = -0.4), t.add(e));
   }),
   (P.crumple = (t) => {
    const e = R(l("#c8ccd6", 0.5, 11), 0, 0.5);
    (t.add(e), w(t, H(new THREE.Vector3(0, 0, 0), i.round(), 0.95), { eyes: "sad", mouth: "frown" }));
   }),
   (P.summer = (t) => {
    (t.add(L("#e07a20")),
     j(t, "round", "#ffa84a", 0.8, { eyes: "happy", mouth: "grin" }),
     t.add(R(d("#f4e2a8", 0.56, 0.56, 0.03, 9), 0, 0.92)),
     t.add(R(d("#f8eabc", 0.26, 0.3, 0.18, 8), 0, 1.02)),
     t.add(R(d("#ff6a5a", 0.305, 0.305, 0.05, 8), 0, 0.97)));
   }),
   (P.wetweed = (t) => {
    (j(t, "egg", "#7ad86a", 0.8, { eyes: "happy", mouth: "default", ey: 0.62 }),
     t.add(R(p("#3a7a3a", 0.04, 0.24, 0.04), 0, 1.18)),
     t.add(
      k(
       (t) =>
        h("#6ac85a", [
         [0, 0],
         [0.28 * t, 0.12],
         [0.3 * t, 0.02],
         [0.1 * t, -0.06],
        ]),
       0.02,
       1.26,
       0,
      ),
     ),
     t.add(R(d("#cfeefa", 0.14, 0.11, 0.3, 7, { alpha: 0.75 }), 0.52, 0.3, 0.2)),
     t.add(R(d("#5ab8f0", 0.125, 0.11, 0.18, 7), 0.52, 0.25, 0.2)));
   }),
   (P.uselesssun = (t) => {
    (t.add(G("#e0b02a", 9, 0.6, 0.5, 0.2)), j(t, "round", "#f0c83a", 0.8, { eyes: "sleepy", mouth: "frown" }));
   }),
   (P.onlysun = (t) => {
    (t.add(G("#ffcf3f", 12, 0.62, 0.5, 0.22)), j(t, "round", "#ffe05a", 0.8, { eyes: "angry", mouth: "tongue" }));
    for (let e = 0; e < 5; e++) t.add(R(f("#ffcf3f", 0.06, 0.18, 4), 0.08 * e - 0.16, 1.04));
   }),
   (P.carghost = (t) => {
    (j(t, "ghost", "#d8d0c0", 0.8, { eyes: "normal", mouth: "grin", ex: 0.13 }),
     t.add(R(p("#e8504a", 0.56, 0.16, 0.3), 0.45, 0.16, 0.34)),
     t.add(R(p("#e8504a", 0.3, 0.13, 0.26), 0.42, 0.3, 0.34)),
     t.add(R(p("#bfe6ff", 0.24, 0.09, 0.27), 0.42, 0.31, 0.34)),
     t.add(C(0.27, 0.08, 0.5, 0.08)),
     t.add(C(0.63, 0.08, 0.5, 0.08)));
   }),
   (P.coalchef = (t) => {
    const e = r(
     i.dome().map(([t, e]) => [t, 1.3 * e]),
     "#8a6a4a",
     0.82,
    );
    (t.add(e),
     w(t, e, { eyes: "happy", mouth: "grin", ey: 0.48, my: 0.28 }),
     t.add(R(d("#fffaf0", 0.24, 0.26, 0.2, 8), 0, 0.88)),
     t.add(
      S("#fffaf0", [
       [-0.12, 1.04, 0, 0.13],
       [0.12, 1.04, 0, 0.13],
       [0, 1.1, 0, 0.14],
      ]),
     ),
     t.add(R(d("#4a4650", 0.2, 0.17, 0.2, 8), 0.58, 0.26, 0.2)));
   }),
   (P.waterboil = (t) => {
    (j(t, "egg", "#7fc7e8", 0.8, { eyes: "normal", mouth: "o" }),
     t.add(R(d("#5aa8d0", 0.24, 0.32, 0.08, 8), 0, 1.08)),
     t.add(R(c("#5aa8d0", 0.07), 0, 1.17)));
    const e = R(f("#7fc7e8", 0.08, 0.36, 6), 0.5, 0.62);
    ((e.rotation.z = -1.1), t.add(e));
   }),
   (P.lesscoal = (t) => {
    (t.add(R(l("#3a3640", 0.5, 17), 0, 0.48)),
     w(t, H(new THREE.Vector3(0, 0, 0), i.round(), 0.92), { eyes: "sleepy", mouth: "default" }));
   }),
   (P.banmonk = (t) => {
    (j(t, "ghost", "#8c7aa0", 0.8, { eyes: "angry", mouth: "teeth" }),
     t.add(
      R(
       r(
        i.dome().map(([t, e]) => [0.75 * t, 0.4 * e]),
        "#5d4b6e",
        0.82,
       ),
       0,
       0.9,
      ),
     ),
     t.add(R(p("#6a4a34", 0.05, 0.9, 0.05), 0.55, 0.55, 0.1)));
    const e = R(d("#fffaf0", 0.2, 0.2, 0.03, 10), 0.55, 1.05, 0.13);
    ((e.rotation.x = Math.PI / 2), t.add(e));
    const a = R(d("#e8303a", 0.215, 0.215, 0.025, 10), 0.55, 1.05, 0.12);
    ((a.rotation.x = Math.PI / 2), t.add(a));
    const s = R(p("#e8303a", 0.32, 0.05, 0.02), 0.55, 1.05, 0.15);
    ((s.rotation.z = 0.8), t.add(s));
   }),
   (P.walkghost = (t) => {
    (j(t, "ghost", "#c8b89c", 0.8, { eyes: "sleepy", mouth: "default" }),
     t.add(R(p("#c0562a", 0.4, 0.14, 0.22), 0.42, 0.07, 0.38)),
     t.add(R(p("#fffaf0", 0.42, 0.03, 0.235), 0.42, 0.02, 0.38)));
   }),
   (P.backsoon = (t) => {
    (t.add(R(d("#5a5a6a", 0.05, 0.05, 0.3, 6), 0, 0.15)), t.add(R(d("#9a9aa8", 0.24, 0.24, 0.12, 8), 0, 0.34)));
    const e = r(
     i.bulb().map(([t, e]) => [t, 0.9 * e + 0.38]),
     "#ffe58a",
     0.85,
    );
    (t.add(e), w(t, e, { eyes: "normal", mouth: "tongue", ey: 0.96, my: 0.74, er: 0.15 }));
    const a = R(d("#fffaf0", 0.18, 0.18, 0.04, 10), 0.56, 1.18);
    ((a.rotation.x = Math.PI / 2), t.add(a), t.add(R(p("#4a2e1c", 0.02, 0.12, 0.01), 0.56, 1.22, 0.03)));
   }),
   (P.escooter = (t) => {
    t.add(R(p("#5a5a6a", 0.7, 0.05, 0.16), 0, 0.1, 0.1));
    const e = R(p("#5a5a6a", 0.05, 0.75, 0.05), 0.34, 0.45, 0.1);
    ((e.rotation.z = -0.2),
     t.add(e),
     t.add(R(p("#5a5a6a", 0.05, 0.05, 0.3), 0.41, 0.82, 0.1)),
     t.add(C(-0.3, 0.08, 0.2, 0.08)),
     t.add(C(0.3, 0.08, 0.2, 0.08)));
    const a = i.egg().map(([t, e]) => [0.72 * t, 0.72 * e + 0.13]),
     s = R(r(a, "#9ad0b0", 0.8), -0.12, 0);
    (t.add(s), w(t, s, { eyes: "sad", mouth: "wavy", ey: 0.6, my: 0.42, er: 0.13, ex: 0.1, mw: 0.18 }));
   }),
   (P.shadowgiant = (t) => {
    (t.add(v("#3a3458", 1.1, 0.42, 0.3)),
     t.add(
      k(
       (t) => {
        const e = f("#24203a", 0.12, 0.5, 4);
        return ((e.rotation.z = 2.2 * t), e);
       },
       0.62,
       0.62,
       0,
      ),
     ),
     j(t, "tall", "#24203a", 0.75, {
      eyes: "glow",
      eyeCol: "#ff5a2a",
      mouth: "teeth",
      ey: 0.72,
      my: 0.46,
      er: 0.2,
      ex: 0.17,
      mw: 0.36,
     }));
   }),
   (P.oilbeast = (t) => {
    t.add(v("#2a2430", 0.62, 0.36, 0.36));
    const e = r(
     i.dome().map(([t, e]) => [1.35 * t, 1.1 * e]),
     "#1c1714",
     0.82,
    );
    (t.add(e),
     w(t, e, { eyes: "glow", eyeCol: "#ff3a2a", mouth: "teeth", ey: 0.46, my: 0.24, er: 0.2, ex: 0.2, mw: 0.42 }),
     t.add(R(p("#5a4a3a", 1.3, 0.08, 0.1), 0, 0.32, 0.42)));
   }),
   (P.smokedragon = (t) => {
    t.add(M("#4a4650", 1.4, 0.75));
    const e = R(f("#5a5660", 0.14, 0.7, 5), 0.5, 0.3, -0.3);
    (e.rotation.set(0, 0.6, -1.2), t.add(e));
    const a = r(i.round(), "#5a5660", 0.8);
    (a.scale.set(1.3, 0.9, 1),
     t.add(a),
     t.add(
      S("#6a6670", [
       [-0.5, 0.25, 0.1, 0.18],
       [0.5, 0.22, 0.1, 0.16],
      ]),
     ));
    const s = r(O("round", 0.72, 0.72), "#5a5660", 0.8);
    (t.add(s),
     t.add(v("#d8d0c0", 1.4, 0.3, 0.2)),
     w(t, s, { eyes: "glow", eyeCol: "#ff4a2a", mouth: "teeth", ey: 1.15, my: 0.94, er: 0.17, ex: 0.15, mw: 0.3 }));
   }),
   (P.residue = (t) => {
    j(t, "ghost", "#b8a8ff", 0.8, { eyes: "sad", mouth: "wavy" }, { alpha: 0.82 });
   }),
   (P.sp_candle = (t) => {
    (j(t, "candle", "#f6f2e6", 1, { eyes: "happy", mouth: "default", ey: 0.36, my: 0.2, er: 0.13, ex: 0.1, mw: 0.16 }),
     t.add(R(p("#4a2e1c", 0.02, 0.1, 0.02), 0, 0.67)),
     t.add(
      r(
       i.flame().map(([t, e]) => [0.42 * t, 0.45 * e + 0.7]),
       "#ffb02e",
       0.8,
       { glow: "#a05a00" },
      ),
     ),
     t.add(
      R(
       r(
        i.flame().map(([t, e]) => [0.22 * t, 0.28 * e + 0.72]),
        "#fff6a8",
        0.8,
        { glow: "#806a20" },
       ),
       0,
       0,
       0.06,
      ),
     ));
   }),
   (P.sp_mirror = (t) => {
    t.add(M("#e8f8ff", 0.8, 0.55));
    const e = R(d("#c8a060", 0.5, 0.5, 0.12, 10), 0, 0.55);
    ((e.rotation.x = Math.PI / 2), t.add(e));
    const a = R(d("#bfe6ff", 0.42, 0.42, 0.13, 10), 0, 0.55);
    ((a.rotation.x = Math.PI / 2),
     t.add(a),
     w(
      t,
      H(
       new THREE.Vector3(0, 0, 0),
       [
        [0.001, 0.05],
        [0.42, 0.13],
        [0.42, 0.97],
        [0.001, 1.05],
       ],
       0.16,
      ),
      { eyes: "happy", mouth: "grin", ey: 0.62, my: 0.42, er: 0.14, ex: 0.12, mw: 0.2 },
     ));
   }),
   (P.sp_lowc = (t) => {
    (t.add(L("#6ab86a")),
     j(t, "round", "#a8e8a0", 0.8, { eyes: "happy", mouth: "grin" }),
     t.add(R(p("#3a7a3a", 0.04, 0.22, 0.04), 0, 1.06)),
     t.add(
      k(
       (t) =>
        h("#7fd28a", [
         [0, 0],
         [0.3 * t, 0.14],
         [0.32 * t, 0.02],
         [0.1 * t, -0.06],
        ]),
       0.02,
       1.14,
       0,
      ),
     ));
   }));
  const I = (t, e, a, s) => {
    const o = new THREE.Group();
    return (
     o.add(R(d(t, a || 0.22, a || 0.22, e || 0.6, 10), 0, (e || 0.6) / 2)),
     o.add(R(d(s || "#e8b830", (a || 0.22) + 0.005, (a || 0.22) + 0.005, 0.3 * (e || 0.6), 10), 0, 0.82 * (e || 0.6))),
     o.add(R(d("#c8ccd6", 0.07, 0.07, 0.08, 8), 0, (e || 0.6) + 0.04)),
     o
    );
   },
   q = (t, e, a, s) =>
    r(
     i.bulb().map(([t, s]) => [t * e, s * e + a]),
     t,
     1,
     s,
    ),
   _ = (t, e, a, s) => {
    for (let o = 0; o < e; o++) {
     const n = (o / e) * Math.PI * 2,
      i = f("#fff04a", 0.05, 0.2, 3);
     (i.position.set(Math.cos(n) * a, s + Math.sin(n) * a * 0.6, 0.1), (i.rotation.z = n - Math.PI / 2), t.add(i));
    }
   },
   D = (t, e, a, s, o, n) => {
    const i = Math.hypot(s - e, o - a),
     r = d(t, n || 0.05, n || 0.05, i, 6);
    return (r.position.set((e + s) / 2, (a + o) / 2, 0), (r.rotation.z = Math.atan2(o - a, s - e) - Math.PI / 2), r);
   };
  ((P.wiresnake = (t) => {
   [
    [-0.7, 0.18, -0.45, 0.3],
    [-0.38, 0.3, -0.1, 0.18],
    [-0.02, 0.18, 0.22, 0.32],
   ].forEach(([e, a, s, o]) => {
    (t.add(D("#d8433b", e, a, s, o, 0.07)), t.add(R(c("#e8a050", 0.06), s, o)));
   });
   const e = j(t, "round", "#d8433b", 0.8, { eyes: "angry", mouth: "fang" });
   (e.scale.multiplyScalar(0.55),
    e.position.set(0.5, 0.05, 0),
    t.children
     .filter((t) => t !== e && t.geometry && "PlaneGeometry" === t.geometry.type)
     .forEach((t) => {
      ((t.position.x = 0.5 + 0.55 * t.position.x),
       (t.position.y = 0.05 + 0.55 * t.position.y),
       (t.position.z = 0.55 * t.position.z),
       t.scale.setScalar(0.55));
     }),
    _(t, 4, 0.25, 0.5));
  }),
   (P.leakmouse = (t) => {
    (t.add(x("#8a8a9a", 0.92)),
     t.add(L("#6a6a7a")),
     j(t, "egg", "#9a9aaa", 0.82, { eyes: "angry", mouth: "fang", nose: 1 }),
     t.add(k(() => R(p("#d8433b", 0.14, 0.05, 0.05), 0, 0), 0.34, 0.5, 0.3)),
     _(t, 5, 0.5, 0.55),
     t.add(R(D("#6a6a7a", 0.4, 0.15, 0.85, 0.4, 0.04), 0, 0)));
   }),
   (P.rustcrab = (t) => {
    t.add(T("#8a4a2a", 3, 0.2, 0.36));
    const e = r(i.dome(), "#a8643a", 1);
    (e.scale.set(1.2, 0.8, 1),
     t.add(e),
     w(t, e, { eyes: "angry", mouth: "teeth", ey: 0.32, my: 0.16 }),
     t.add(
      k(
       (t) => {
        const e = p("#c87a4a", 0.22, 0.16, 0.14);
        return ((e.rotation.z = 0.4 * t), e);
       },
       0.72,
       0.42,
       0.1,
      ),
     ));
    const a = I("#2a2a3a", 0.5, 0.15);
    ((a.rotation.z = Math.PI / 2), a.position.set(0.25, 0.55, -0.25), t.add(a));
   }),
   (P.shortbeast = (t) => {
    (t.add(v("#fff04a", 1.05, 0.36, 0.3)),
     t.add(L("#1a2a5a", 0.22)),
     t.add(E("#2a3a6a", 0.45, 0.5, 0.26)),
     j(t, "tall", "#2a3a6a", 0.85, { eyes: "glow", eyeCol: "#fff04a", mouth: "teeth" }),
     t.add(G("#fff04a", 8, 0.62, 0.55, 0.22)),
     _(t, 6, 0.8, 0.8));
   }),
   (P.opengolem = (t) => {
    const e = R(p("#6a6e7a", 1.1, 0.95, 0.7), 0, 0.62);
    (t.add(e),
     t.add(R(p("#7a7e8a", 0.7, 0.5, 0.6), 0, 1.35)),
     w(
      t,
      H(
       new THREE.Vector3(0, 0, 0),
       [
        [0.3, 1],
        [0.3, 1.7],
       ],
       1,
      ),
      { eyes: "glow", eyeCol: "#ff6a3a", mouth: "teeth", ey: 1.42, my: 1.24, ex: 0.16 },
     ));
    const a = R(p("#2a2a3a", 0.36, 0.2, 0.06), 0, 0.78, 0.37);
    t.add(a);
    const s = R(p("#e8b830", 0.05, 0.28, 0.05), 0.06, 0.92, 0.42);
    ((s.rotation.z = -0.7),
     t.add(s),
     t.add(
      k(
       (t) => {
        const e = p("#5a5e6a", 0.26, 0.7, 0.26);
        return ((e.rotation.z = 0.25 * t), e);
       },
       0.72,
       0.6,
       0,
      ),
     ),
     t.add(k(() => R(p("#4a4e5a", 0.3, 0.3, 0.3), 0, 0), 0.3, 0.12, 0)),
     [
      [-0.5, 1.1],
      [0.42, 1.05],
     ].forEach(([e, a]) => {
      (t.add(R(D("#d8433b", e, a, e + 0.18, a + 0.35), 0, 0, 0.1)),
       t.add(R(c("#e8a050", 0.05), e + 0.2, a + 0.4, 0.1)));
     }));
   }),
   (P.serialbug = (t) => {
    ([0, 1, 2].forEach((e) => {
     const a = q(e ? "#c8c08a" : "#f0e8b0", 0.55, 0);
     (a.position.set(0.5 * e - 0.55, 0.05, 0.05 * -e),
      t.add(a),
      e < 2 && t.add(D("#4a2e1c", 0.5 * e - 0.4, 0.15, 0.5 * e - 0.2, 0.15, 0.03)),
      e || w(t, a, { eyes: "sad", mouth: "wavy", ey: 0.34, my: 0.22, er: 0.12, ex: 0.09 }));
    }),
     t.add(T("#4a2e1c", 3, 0.08, 0.2)));
   }),
   (P.twinmoth = (t) => {
    (t.add(M("#c8a8ff", 1.4, 0.6)),
     t.add(M("#a8d8ff", 1, 0.3)),
     t.add(R(d("#4a2e1c", 0.02, 0.02, 0.3, 4), -0.08, 1.05)),
     t.add(R(d("#4a2e1c", 0.02, 0.02, 0.3, 4), 0.08, 1.05)),
     j(t, "egg", "#e8e0ff", 0.7, { eyes: "normal", mouth: "default" }));
   }),
   (P.revled = (t) => {
    const e = r(
     i.dome().map(([t, e]) => [0.8 * t, 1.4 * e + 0.45]),
     "#ff5a5a",
     1,
     { alpha: 0.85 },
    );
    (t.add(e),
     t.add(R(d("#ff7a7a", 0.46, 0.46, 0.08, 12), 0, 0.45)),
     w(t, e, { eyes: "angry", mouth: "grin", ey: 0.78, my: 0.6 }),
     t.add(R(d("#c8ccd6", 0.025, 0.025, 0.45, 5), -0.15, 0.22)),
     t.add(R(d("#c8ccd6", 0.025, 0.025, 0.3, 5), 0.15, 0.3)),
     _(t, 3, 0.5, 1));
   }),
   (P.darktree = (t) => {
    (t.add(R(d("#6a4a2a", 0.12, 0.16, 0.4, 6), 0, 0.2)),
     [
      [0.62, 0.5],
      [0.48, 0.85],
      [0.32, 1.15],
     ].forEach(([e, a]) => t.add(R(f("#2a5a3a", e, 0.5, 7), 0, a))),
     w(
      t,
      H(
       new THREE.Vector3(0, 0, 0.05),
       i.round().map(([t, e]) => [0.9 * t, 0.9 * e + 0.35]),
       1,
      ),
      { eyes: "glow", eyeCol: "#ffde3a", mouth: "teeth", ey: 0.75, my: 0.58 },
     ));
    for (let e = 0; e < 9; e++) {
     const a = 2.4 * e,
      s = 0.45 + (e % 3) * 0.3,
      o = 0.55 - (e % 3) * 0.14;
     t.add(R(c(e % 2 ? "#8a8a8a" : "#c8c08a", 0.06), Math.cos(a) * o, s, Math.sin(a) * o * 0.5 + 0.15));
    }
   }),
   (P.twinserpent = (t) => {
    (t.add(R(d("#3a6a4a", 0.4, 0.55, 0.5, 9), 0, 0.25)),
     [-1, 1].forEach((e) => {
      t.add(D("#3a6a4a", 0.2 * e, 0.45, 0.55 * e, 1.05, 0.13));
      const a = r(
       i.round().map(([t, e]) => [0.5 * t, 0.5 * e + 0.98]),
       e < 0 ? "#5aa86a" : "#4a8ab8",
       0.85,
      );
      ((a.position.x = 0.6 * e),
       t.add(a),
       w(t, a, {
        eyes: e < 0 ? "angry" : "glow",
        eyeCol: "#fff04a",
        mouth: "fang",
        ey: 1.28,
        my: 1.13,
        er: 0.12,
        ex: 0.1,
       }));
     }));
    const e = I("#2a2a3a", 0.4, 0.12);
    (e.position.set(-0.15, 0.5, 0.42), t.add(e));
    const a = I("#2a2a3a", 0.4, 0.12);
    (a.position.set(0.15, 0.5, 0.42), t.add(a), _(t, 6, 1, 1));
   }),
   (P.leakbatt = (t) => {
    const e = I("#3a3a4a", 1, 0.36, "#7ad84a");
    (t.add(e),
     w(
      t,
      H(
       new THREE.Vector3(0, 0, 0),
       [
        [0.36, 0],
        [0.36, 1],
       ],
       1,
      ),
      { eyes: "angry", mouth: "wavy", ey: 0.55, my: 0.36, ex: 0.12 },
     ));
    const a = R(d("#8ae84a", 0.45, 0.5, 0.03, 10, { alpha: 0.8 }), 0.15, 0.02, 0.2);
    (t.add(a),
     t.add(
      R(
       r(
        i.drop().map(([t, e]) => [0.25 * t, 0.25 * e]),
        "#8ae84a",
        1,
       ),
       0.3,
       0.2,
       0.3,
      ),
     ));
   }),
   (P.socketimp = (t) => {
    (t.add(v("#d8433b", 0.98, 0.22, 0.26)), t.add(L("#c8c4b8")));
    const e = R(p("#f4f0e6", 0.85, 0.85, 0.35), 0, 0.5);
    (t.add(e),
     [-0.16, 0.16].forEach((e) => t.add(R(p("#2a2a3a", 0.08, 0.22, 0.02), e, 0.46, 0.18))),
     w(
      t,
      H(
       new THREE.Vector3(0, 0, 0.18),
       [
        [0.4, 0],
        [0.4, 1],
       ],
       0.001,
      ),
      { eyes: "angry", mouth: "none", ey: 0.74, ex: 0.18 },
     ),
     t.add(R(p("#2a2a3a", 0.06, 0.06, 0.02), 0, 0.28, 0.18)),
     _(t, 4, 0.55, 0.6));
   }),
   (P.cordsnake = (t) => {
    for (let e = 0; e < 9; e++) {
     const a = 0.75 * e;
     t.add(R(c("#f4f0e6", 0.18), Math.cos(a) * (0.6 - 0.04 * e), 0.18 + 0.07 * e, 0.35 * Math.sin(a)));
    }
    const e = R(p("#f4f0e6", 0.6, 0.45, 0.3), 0, 0.95);
    (t.add(e),
     w(
      t,
      H(
       new THREE.Vector3(0, 0, 0.15),
       [
        [0.3, 0.7],
        [0.3, 1.2],
       ],
       0.001,
      ),
      { eyes: "angry", mouth: "teeth", ey: 1.02, my: 0.86, ex: 0.13, er: 0.12 },
     ),
     [-0.12, 0.12].forEach((e) => t.add(R(p("#c8ccd6", 0.05, 0.05, 0.25), e, 1, 0.3))),
     [
      [0.6, 0.5],
      [-0.6, 0.6],
      [0.45, 0.2],
     ].forEach(([e, a]) => t.add(R(p("#2a2a3a", 0.2, 0.14, 0.14), e, a, 0.2))),
     t.add(G("#ff7a2a", 6, 0.75, 0.6, 0.18)));
   }),
   (P.emberking = (t) => {
    (t.add(M("#1a1418", 1.9, 0.95)),
     t.add(v("#ff5a2a", 1.6, 0.5, 0.36)),
     t.add(
      k(
       (t) => {
        const e = p("#2a2228", 0.3, 0.8, 0.3);
        return ((e.rotation.z = 0.35 * t), e);
       },
       0.62,
       0.75,
       0,
      ),
     ),
     j(t, "tall", "#2a2228", 0.85, { eyes: "glow", eyeCol: "#ff5a2a", eyes2: 1, mouth: "teeth" }),
     t.add(R(f("#ff7a2a", 0.42, 0.28, 6), 0, 1.36)),
     t.add(
      S("#3a3038", [
       [-0.55, 0.3, -0.2, 0.18],
       [0.6, 0.4, -0.2, 0.2],
       [0.1, 1.5, -0.25, 0.14],
      ]),
     ));
   }),
   (P.onewire = (t) => {
    (t.add(L("#4a8ab8")),
     j(t, "round", "#7ab8e8", 0.8, { eyes: "normal", mouth: "default" }),
     t.add(D("#d8433b", 0.45, 0.4, 0.95, 0.2, 0.05)),
     t.add(R(c("#e8a050", 0.06), 0.98, 0.18)));
   }),
   (P.glassbulb = (t) => {
    (t.add(q("#e6f2ff", 1, 0, { alpha: 0.75 })),
     w(t, t.children[0], { eyes: "sad", mouth: "o", ey: 0.66, my: 0.48 }),
     t.add(R(d("#bfc6d2", 0.2, 0.2, 0.22, 10), 0, 0.12)),
     t.add(R(d("#8a8a8a", 0.03, 0.03, 0.3, 4), 0, 0.5)));
   }),
   (P.skinwire = (t) => {
    (t.add(L("#a83a3a")),
     j(t, "egg", "#e85a5a", 0.8, { eyes: "normal", mouth: "grin" }),
     [0.3, 0.6].forEach((e) => t.add(R(d("#f4f0e6", 0.47, 0.47, 0.06, 12), 0, e))),
     t.add(R(c("#e8a050", 0.09), 0, 1.12)));
   }),
   (P.allconduct = (t) => {
    (j(t, "ghost", "#d8d0f0", 0.8, { eyes: "happy", mouth: "grin" }),
     t.add(R(p("#c8945a", 0.4, 0.07, 0.07), -0.55, 0.55)),
     t.add(R(p("#c8ccd6", 0.4, 0.05, 0.08), 0.55, 0.55)),
     t.add(R(d("#ff7aa8", 0.08, 0.08, 0.16, 8), -0.62, 0.3)));
   }),
   (P.offswitch = (t) => {
    t.add(L("#8a8a8a"));
    const e = R(p("#f4f0e6", 0.8, 0.95, 0.3), 0, 0.5);
    (t.add(e),
     w(
      t,
      H(
       new THREE.Vector3(0, 0, 0.15),
       [
        [0.4, 0],
        [0.4, 1],
       ],
       0.001,
      ),
      { eyes: "normal", mouth: "wavy", ey: 0.75, my: 0.58 },
     ));
    const a = R(p("#4a8ae8", 0.16, 0.3, 0.1), 0, 0.3, 0.2);
    ((a.rotation.x = 0.5), t.add(a));
   }),
   (P.deadbatt = (t) => {
    (t.add(I("#4a4a5a", 0.95, 0.34)),
     w(
      t,
      H(
       new THREE.Vector3(0, 0, 0),
       [
        [0.34, 0],
        [0.34, 1],
       ],
       1,
      ),
      { eyes: "sleepy", mouth: "wavy", ey: 0.55, my: 0.36, ex: 0.11 },
     ),
     t.add(R(p("#d8433b", 0.3, 0.06, 0.02), 0, 0.2, 0.35)));
   }),
   (P.parabright = (t) => {
    ([-0.28, 0.28].forEach((e) => {
     const a = I("#2a2a3a", 0.85, 0.26);
     ((a.position.x = e), t.add(a));
    }),
     w(
      t,
      H(
       new THREE.Vector3(0, 0, 0),
       [
        [0.5, 0],
        [0.5, 1],
       ],
       0.6,
      ),
      { eyes: "happy", mouth: "grin", ey: 0.5, my: 0.32 },
     ),
     _(t, 4, 0.6, 1.05));
   }),
   (P.chainok = (t) => {
    for (let e = 0; e < 6; e++)
     t.add(R(d(e % 2 ? "#c8ccd6" : "#8a8ea0", 0.14, 0.14, 0.2, 8), 0.22 * e - 0.6, 0.2 + 0.1 * Math.sin(e)));
    j(t, "round", "#8a8ea0", 0.8, { eyes: "angry", mouth: "fang" }).scale.multiplyScalar(0.7);
   }),
   (P.serialbright = (t) => {
    ([-0.32, 0.32].forEach((e, a) => {
     const s = q("#fff6c0", 0.8, 0);
     ((s.position.x = e),
      t.add(s),
      a || w(t, s, { eyes: "happy", mouth: "grin", ey: 0.52, my: 0.36, er: 0.13, ex: 0.1 }));
    }),
     t.add(D("#4a2e1c", -0.32, 0.12, 0.32, 0.12, 0.03)));
   }),
   (P.xmasdark = (t) => {
    ([
     [0.5, 0.35],
     [0.38, 0.65],
     [0.26, 0.92],
    ].forEach(([e, a]) => t.add(R(f("#3a8a5a", e, 0.42, 7), 0, a))),
     w(
      t,
      H(
       new THREE.Vector3(0, 0, 0.05),
       i.round().map(([t, e]) => [0.8 * t, 0.8 * e + 0.2]),
       1,
      ),
      { eyes: "sad", mouth: "frown", ey: 0.58, my: 0.44 },
     ));
    for (let e = 0; e < 8; e++)
     t.add(R(c(3 === e ? "#555" : "#ffde3a", 0.05), 0.4 * Math.cos(2.2 * e), 0.4 + (e % 3) * 0.22, 0.2));
    t.add(R(c("#ffde3a", 0.1), 0, 1.18));
   }),
   (P.ledany = (t) => {
    const e = r(
     i.dome().map(([t, e]) => [0.7 * t, 1.3 * e + 0.4]),
     "#8ad8ff",
     1,
     { alpha: 0.85 },
    );
    (t.add(e),
     w(t, e, { eyes: "happy", mouth: "tongue", ey: 0.72, my: 0.56 }),
     t.add(R(d("#c8ccd6", 0.025, 0.025, 0.45, 5), -0.12, 0.2)),
     t.add(R(d("#c8ccd6", 0.025, 0.025, 0.3, 5), 0.12, 0.28)));
   }),
   (P.morebatt = (t) => {
    for (let e = 0; e < 4; e++) {
     const a = I(e % 2 ? "#2a2a3a" : "#3a3a5a", 0.32, 0.2);
     ((a.position.y = 0.34 * e), t.add(a));
    }
    w(
     t,
     H(
      new THREE.Vector3(0, 0, 0),
      [
       [0.2, 0],
       [0.2, 1.4],
      ],
      1,
     ),
     { eyes: "angry", mouth: "grin", ey: 1.05, my: 0.9, er: 0.12, ex: 0.08, mw: 0.18 },
    );
   }),
   (P.mixbatt = (t) => {
    const e = I("#3aa85a", 0.8, 0.24);
    ((e.position.x = -0.27), t.add(e));
    const a = I("#8a6a4a", 0.8, 0.24, "#a88a6a");
    ((a.position.x = 0.27),
     t.add(a),
     w(
      t,
      H(
       new THREE.Vector3(0, 0, 0),
       [
        [0.48, 0],
        [0.48, 1],
       ],
       0.55,
      ),
      { eyes: "normal", mouth: "grin", ey: 0.48, my: 0.3 },
     ));
   }),
   (P.trashbatt = (t) => {
    const e = R(d("#7a8a7a", 0.42, 0.36, 0.8, 10), 0, 0.4);
    (t.add(e),
     t.add(R(d("#5a6a5a", 0.46, 0.46, 0.08, 10), 0, 0.82)),
     w(
      t,
      H(
       new THREE.Vector3(0, 0, 0),
       [
        [0.42, 0],
        [0.42, 1],
       ],
       1,
      ),
      { eyes: "happy", mouth: "grin", ey: 0.55, my: 0.36 },
     ));
    const a = I("#2a2a3a", 0.3, 0.1);
    (a.position.set(0.15, 0.85, 0), (a.rotation.z = 0.6), t.add(a));
   }),
   (P.keepbatt = (t) => {
    const e = R(p("#ffcf3f", 0.9, 0.6, 0.6), 0, 0.3);
    (t.add(e),
     t.add(R(p("#e8a820", 0.92, 0.08, 0.62), 0, 0.62)),
     w(
      t,
      H(
       new THREE.Vector3(0, 0, 0.3),
       [
        [0.45, 0],
        [0.45, 1],
       ],
       0.001,
      ),
      { eyes: "sleepy", mouth: "wavy", ey: 0.38, my: 0.2 },
     ));
    const a = I("#2a2a3a", 0.4, 0.13);
    (a.position.set(0.2, 0.62, 0), t.add(a), t.add(R(c("#f4f4f4", 0.07), -0.3, 0.68)));
   }),
   (P.pullcord = (t) => {
    const e = R(p("#f4f0e6", 0.6, 0.6, 0.35), 0, 0.42);
    (t.add(e),
     w(
      t,
      H(
       new THREE.Vector3(0, 0, 0.17),
       [
        [0.3, 0],
        [0.3, 1],
       ],
       0.001,
      ),
      { eyes: "angry", mouth: "fang", ey: 0.5, my: 0.33, ex: 0.12, er: 0.13 },
     ),
     [-0.12, 0.12].forEach((e) => t.add(R(p("#c8ccd6", 0.05, 0.25, 0.05), e, 0.85))));
    for (let e = 0; e < 5; e++) t.add(R(c("#2a2a3a", 0.07), -0.4 - 0.12 * e, 0.15 + 0.06 * Math.sin(e)));
   }),
   (P.wethand = (t) => {
    (j(t, "drop", "#7ac8ff", 0.8, { eyes: "normal", mouth: "grin", ey: 0.42, my: 0.26 }, { alpha: 0.88 }),
     _(t, 5, 0.45, 0.7));
   }),
   (P.waterfire = (t) => {
    const e = r(i.flame(), "#ff8a2a", 0.8);
    (t.add(e),
     w(t, e, { eyes: "angry", mouth: "teeth", ey: 0.42, my: 0.26 }),
     t.add(
      R(
       r(
        i.drop().map(([t, e]) => [0.35 * t, 0.35 * e]),
        "#7ac8ff",
        1,
       ),
       0.55,
       0.65,
      ),
     ));
   }));
  let B = null;
  // ===== 守鐘人怪物紙模型 =====
  const FOGM = (col, eyes, mouth) => (t) => {
   j(t, "ghost", col, 0.85, { eyes: eyes || "angry", mouth: mouth || "wavy" }, { alpha: 0.9 });
   t.add(S(PK_SHADE(col), [[-0.38, 0.25, 0, 0.18], [0.4, 0.3, 0, 0.16], [0, 0.95, -0.05, 0.16]]));
  };
  const PK_SHADE = (c) => {
   const v = new THREE.Color(c);
   return "#" + v.offsetHSL(0, -0.05, 0.08).getHexString();
  };
  P.blamefog = FOGM("#9aa3ad", "angry", "wavy");
  P.wallfog = FOGM("#8d8d8d", "sad", "frown");
  P.noonfog = FOGM("#e0c36a", "closed", "o");
  P.samefog = FOGM("#6d5e9a", "sad", "wavy");
  P.forgetfog = FOGM("#9aa4b4", "closed", "frown");
  P.ashcrow = (t) => {
   (t.add(M("#3a3a42", 0.9, 0.5)), j(t, "egg", "#4a4a54", 0.85, { eyes: "angry", mouth: "none", ey: 0.62 }));
   const e = R(f("#e8b84a", 0.08, 0.22, 4), 0, 0.5, 0.42);
   ((e.rotation.x = Math.PI / 2), t.add(e), t.add(L("#e8b84a", 0.14)));
  };
  P.muteowl = (t) => {
   (t.add(M("#7a6a5a", 1, 0.55)), t.add(x("#6a5a4a", 0.7, 0.22)), j(t, "egg", "#8a7a66", 0.9, { eyes: "glow", eyeCol: "#ffd23f", mouth: "none", ey: 0.6, er: 0.2 }));
   t.add(R(p("#3a2a20", 0.34, 0.06, 0.04), 0, 0.42, 0.44));
   t.add(L("#c8a050", 0.15));
  };
  P.statue = (t) => {
   const e = r(i.egg(), "#a8a39a", 0.9);
   (e.scale.set(1.1, 1.6, 1), t.add(e), t.add(R(p("#8a8680", 1.1, 0.2, 0.8), 0, 0.05, 0)));
   (t.add(R(p("#4a4640", 0.36, 0.05, 0.04), 0, 1.1, 0.4)), w(t, H(new THREE.Vector3(0, 0, 0), O("egg", 1, 0), 1.6 * 0.9), { eyes: "sleepy", ey: 1.35, er: 0.2, mouth: "none" }));
   t.add(S("#bdb8ae", [[-0.5, 0.5, 0.1, 0.16], [0.52, 0.7, 0.1, 0.14]]));
  };
  P.crane = (t) => {
   (t.add(R(p("#c8a040", 0.7, 0.4, 0.6), 0, 0.2, 0)), t.add(C(-0.25, 0.08, 0.32, 0.12)), t.add(C(0.25, 0.08, 0.32, 0.12)));
   const e = R(p("#b07a3a", 0.12, 0.9, 0.12), 0.1, 0.8, 0);
   ((e.rotation.z = -0.5), t.add(e), t.add(R(p("#5a5a60", 0.04, 0.3, 0.04), 0.48, 1.0, 0)));
   (j(t, "dome", "#d9b050", 0.7, { eyes: "angry", mouth: "teeth", ey: 0.42, my: 0.32 }).position.set(-0.05, 0.38, 0));
  };
  P.dozer = (t) => {
   (t.add(R(p("#d9a030", 0.9, 0.5, 0.7), 0, 0.3, 0)), t.add(R(p("#7a7a80", 1.1, 0.35, 0.1), 0, 0.2, 0.42)));
   (t.add(C(-0.32, 0.1, 0.36, 0.14)), t.add(C(0.32, 0.1, 0.36, 0.14)));
   (j(t, "round", "#e8b040", 0.8, { eyes: "angry", mouth: "fang", ey: 0.5 }).position.set(0, 0.5, 0), t.add(x("#a07020", 1.2, 0.25)));
   t.add(R(p("#f4f0e6", 0.28, 0.2, 0.02), 0, 0.42, 0.37));
  };
  P.giant = (t) => {
   const e = r(i.egg(), "#8d8d92", 0.9);
   (e.scale.set(1.15, 1.4, 1), t.add(e), w(t, H(new THREE.Vector3(0, 0, 0), O("egg", 1, 0), 0.9 * 1.4), { eyes: "glow", eyeCol: "#ffb02e", ey: 1.15, mouth: "teeth", my: 0.85 }));
   t.add(E("#6a6a70", 0.95, 0.75, 0.42));
   const a = R(p("#d9a030", 0.18, 0.7, 0.18), 0.85, 1.0, 0);
   ((a.rotation.z = -0.4), t.add(a), t.add(R(f("#5a5a60", 0.16, 0.3, 4), 1.05, 1.4, 0)));
   for (let s = 0; s < 3; s++) t.add(R(p("#f4f0e6", 0.2, 0.26, 0.02), -0.3 + 0.3 * s, 0.6 + 0.12 * (s % 2), 0.5));
  };
  P.glaremoth = (t) => {
   (t.add(M("#f2e6b0", 1.1, 0.6)), j(t, "egg", "#e8c870", 0.7, { eyes: "glow", eyeCol: "#fff6a0", mouth: "none", ey: 0.6 }));
   t.add(R(p("#f4f0e6", 0.4, 0.3, 0.02), 0, 0.3, 0.32));
  };
  P.sundial = (t) => {
   (t.add(T("#c86a3a", 3, 0.18, 0.4)), j(t, "dome", "#d9783a", 1, { eyes: "angry", mouth: "teeth", ey: 0.42, my: 0.28 }));
   (t.add(R(d("#e8dcc0", 0.42, 0.42, 0.05, 14), 0, 0.64, 0)));
   const e = R(f("#4a3a2a", 0.05, 0.4, 4), 0, 0.84, 0);
   t.add(e);
  };
  P.beast = (t) => {
   const e = r(i.round(), "#c8a040", 1);
   (e.scale.set(1.3, 1.1, 1.1), t.add(e), w(t, H(new THREE.Vector3(0, 0, 0), O("round", 1, 0), 1.1), { eyes: "angry", ey: 0.72, ex: 0.22, er: 0.22, mouth: "fang", my: 0.42 }));
   (t.add(G("#a07a2a", 10, 0.62, 0.55, 0.25)), t.add(T("#a07a2a", 2, 0.1, 0.5)));
   const a = R(c("#ffd23f", 0.24), 0, 0.48, 0.66);
   t.add(a);
  };
  P.dimlantern = (t) => {
   (j(t, "round", "#a85a4a", 0.95, { eyes: "sad", mouth: "o", ey: 0.5 }), t.add(R(p("#3a2a20", 0.5, 0.08, 0.5), 0, 1.0, 0)), t.add(R(p("#3a2a20", 0.5, 0.08, 0.5), 0, 0.02, 0)));
   t.add(R(d("#e8c35a", 0.03, 0.03, 0.3, 5), 0, -0.12, 0));
  };
  P.greymoon = (t) => {
   (j(t, "egg", "#c8c4d0", 0.9, { eyes: "sad", mouth: "default", ey: 0.55, nose: 1 }), t.add(x("#c8c4d0", 0.8, 0.5)));
   t.add(R(d("#9a96a8", 0.5, 0.5, 0.05, 16), 0, 0.6, -0.4));
  };
  P.shadow = (t) => {
   (j(t, "ghost", "#3a3050", 0.9, { eyes: "glow", eyeCol: "#b46cff", mouth: "teeth", ey: 0.7 }, { alpha: 0.92 }), t.add(M("#2a2238", 1.4, 0.7)));
   t.add(R(c("#4a3a66", 0.2), 0, 1.2, 0));
  };
  P.stopgear = (t) => {
   const e = R(d("#9a8a6a", 0.55, 0.55, 0.22, 10), 0, 0.6, 0);
   ((e.rotation.x = Math.PI / 2), t.add(e), t.add(G("#8a7a5a", 10, 0.55, 0.6, 0.18)));
   w(t, H(new THREE.Vector3(0, 0.6, 0.12), [[0.5, 0.3], [0.5, 0.9]], 1), { eyes: "sleepy", ey: 0.68, mouth: "frown", my: 0.48 });
  };
  P.pendulum = (t) => {
   (t.add(R(p("#6a4a34", 0.08, 1.2, 0.08), 0, 0.9, 0)), t.add(R(p("#5a3a2a", 0.7, 0.1, 0.2), 0, 1.5, 0)));
   (j(t, "round", "#c8a040", 0.5, { eyes: "sleepy", mouth: "frown", ey: 0.5 }).position.set(0, 0, 0));
  };
  P.ji = (t) => {
   (t.add(R(r(i.ghost(), "#8b8f96", 1), 0, 0, 0)), j(t, "round", "#e3cdb1", 1, { eyes: "sleepy", mouth: "frown", ey: 0.55, nose: 1 }).position.set(0, 0.95, 0));
   (t.add(R(c("#e6e6e6", 0.22), 0, 1.75, -0.1)), t.add(R(p("#c8a040", 0.06, 0.9, 0.06), 0.55, 0.7, 0.2)), t.add(R(d("#c8a040", 0.14, 0.14, 0.04, 10), 0.55, 1.2, 0.2)));
  };
  // ===== 美術設定集 → 紙偶立牌模型（正面插畫＋深色紙板厚度＋木製底座） =====
  const STEX = {};
  const STINT = {};
  function stTex(key) {
   if (STEX[key]) return STEX[key];
   const t = new THREE.TextureLoader().load(ASSET.art(key));
   return ((t.encoding = THREE.sRGBEncoding), (t.anisotropy = 4), (t.userData.keep = 1), (STEX[key] = t), t);
  }
  function STANDEE(g, key, id) {
   const sz = (window.ART_MAN && ART_MAN[key]) || [256, 256],
    asp = sz[0] / sz[1],
    H = asp > 1.2 ? 1.4 / asp + 0.6 : 1.6,
    W = H * asp,
    tex = stTex(key),
    tint = STINT[id] || "#ffffff",
    geo = new THREE.PlaneGeometry(W, H),
    front = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ map: tex, color: tint, transparent: !0, alphaTest: 0.42, side: THREE.FrontSide }));
   front.position.set(0, H / 2 + 0.06, 0.025);
   front.castShadow = !0;
   front.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex, alphaTest: 0.42 });
   // 紙板背面（深色剪影，做出厚度與描邊）
   const back = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ map: tex, color: "#4a3a2a", transparent: !0, alphaTest: 0.3, side: THREE.DoubleSide }));
   back.scale.set(1.035, 1.03, 1);
   back.position.set(0, H / 2 + 0.055, -0.005);
   g.add(back, front);
   // 木製底座
   const base = new THREE.Mesh(new THREE.BoxGeometry(Math.min(W * 0.7, 1.1), 0.08, 0.36), new THREE.MeshLambertMaterial({ color: "#8a6a44" }));
   base.position.set(0, 0.04, 0);
   g.add(base);
   const foot = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.34, 0.06), new THREE.MeshLambertMaterial({ color: "#7a5a38" }));
   foot.position.set(0, 0.2, -0.12);
   foot.rotation.x = -0.35;
   g.add(foot);
  }
  const MYTHP = ["round", "egg", "drop"];
  const MYTH_MODEL = (k) => {
   const m = MYTHS[k];
   return (t) => {
    const e = MYTHP[m.shape || 0];
    (j(t, e, m.color || "#9a86c0", 0.85, { eyes: ["angry", "sad", "normal"][(m.ch + (m.shape || 0)) % 3], mouth: ["grin", "wavy", "o"][(m.shape || 0) % 3] }), t.add(x(PK_SHADE(m.color || "#9a86c0"), 0.55, 0.2)), t.add(L("#4a3a2a", 0.14)));
   };
  };
  // 怪物肢體：骨頭名稱結尾 __a 手 __l 腳 __h 頭 __e 耳 __t 尾 __w 翅膀 __n 觸手、煙 __c 螯 __f 漂浮 __s 垂掛
  function RIG(o, e, n, s) {
   const now = performance.now(),
    A = (k) => {
     const c = o.acts[k];
     if (!c) return 0;
     const x = (now - c.t0) / c.d;
     if (x >= 1) return ((o.acts[k] = null), 0);
     return Math.sin(Math.PI * Math.pow(x, 0.7));
    },
    at = A("attack"),
    hu = A("hurt"),
    ro = A("roar"),
    S = Math.sin,
    go = Math.min(1, 6 * (null == s ? 0.04 : s)),
    br = S(2.4 * e + n);
   const c = o.rig.core;
   c.scale.set(1 - 0.006 * br, 1 + 0.014 * br, 1 + 0.006 * br);
   c.rotation.x = 0.22 * at - 0.2 * hu - 0.12 * ro;
   c.rotation.z = 0.02 * S(1.3 * e + n) + 0.05 * hu * S(now * 0.05);
   for (const r of o.rig) {
    const b = r.b.rotation,
     sd = r.s || (r.i % 2 ? 1 : -1),
     w = S(2.6 * e + n + 0.9 * r.i);
    switch (r.k) {
     case "a":
      b.x = 0.13 * S(2.6 * e + n + (sd > 0 ? Math.PI : 0)) - (sd < 0 || !r.s ? 1.0 : 0.45) * at - 0.9 * ro + 0.3 * hu;
      b.z = sd * (0.05 + 0.04 * br + 0.35 * ro + 0.3 * hu);
      break;
     case "l":
      b.x = 0.3 * go * S(5.2 * e + n + (sd > 0 ? Math.PI : 0) + r.i) * (1 - at) + 0.18 * sd * at;
      break;
     case "h":
      b.x = 0.03 * w + 0.2 * at - 0.22 * hu - 0.18 * ro;
      b.y = 0.07 * S(0.8 * e + n);
      b.z = 0.04 * S(1.25 * e + n) + 0.05 * ro * S(now * 0.04);
      break;
     case "e":
      b.z = sd * 0.1 * Math.max(0, S(3.1 * e + n)) - sd * 0.25 * hu;
      break;
     case "t":
      b.y = 0.22 * S(2.1 * e + n) + 0.6 * at * S(now * 0.02);
      b.z = 0.06 * w;
      break;
     case "w": {
      const f = S((at || ro ? 13 : 6.5) * e + n);
      b.y = sd * (0.22 * f + 0.25 * at);
      b.z = sd * (0.1 * f + 0.15 * ro);
      break;
     }
     case "n":
      b.z = 0.12 * w - sd * 0.25 * at;
      b.x = 0.08 * S(1.9 * e + n + r.i) - 0.35 * at - 0.3 * ro;
      break;
     case "c":
      b.x = 0.1 * w - 0.7 * at - 0.5 * ro;
      b.z = sd * (0.06 * S(3.3 * e + n + r.i) + 0.15 * ro);
      break;
     case "f":
      r.b.position.y = r.y + 0.03 * r.y * S(2.3 * e + n + 1.7 * r.i) + 0.06 * r.y * at;
      b.z = 0.12 * S(1.7 * e + n + 1.1 * r.i);
      break;
     case "s":
      b.z = 0.12 * S(1.9 * e + n + 0.6 * r.i) + 0.3 * hu * S(now * 0.02);
      b.x = -0.45 * at;
      break;
    }
   }
  }
  return {
   build: function (t, e, a) {
    a = a || {};
    const s = new THREE.Group(),
     o = new THREE.Group(),
     n = new THREE.Group();
    (s.add(o), o.add(n));
    if (window.Models3D && Models3D.hasMon(t) && !a.procedural) {
     Models3D.attachMon(n, t);
    } else {
     const sk = "undefined" != typeof Art && Art.monsterKey && "undefined" != typeof ASSET ? Art.monsterKey(t) : null;
     sk && ASSET.has(sk) && !a.procedural ? STANDEE(n, sk, t) : (P[t] || ("undefined" != typeof MYTHS && MYTHS[t] && MYTH_MODEL(t)) || P.residue)(n);
    }
    const i = new THREE.Box3().setFromObject(n),
     r = Math.max(0.6, i.max.y - i.min.y),
     l = Math.max(0.6, i.max.x - i.min.x),
     c = (0.82 * e) / Math.max(r, 0.85 * l);
    (n.scale.setScalar(c), n.position.set((-(i.min.x + i.max.x) / 2) * c, -i.min.y * c, (-(i.min.z + i.max.z) / 2) * c));
    const d = [],
     parts = {};
    const rig = [];
    n.traverse((t) => {
     const nm = (t.name || "").toLowerCase();
     if (t.isBone) {
      const m = /^(.+)__([a-z])$/.exec(nm);
      if (m) rig.push({ b: t, k: m[2], s: /l$/.test(m[1]) ? 1 : /r$/.test(m[1]) ? -1 : 0, i: rig.length, y: t.position.y });
      else if ("core" === nm) rig.core = t;
     }
     if ("wingl" === nm || "wingr" === nm || "gearspin" === nm || "gearspin2" === nm || "pendulumbob" === nm || "sunorb" === nm || "halo" === nm || "clawl" === nm || "clawr" === nm) parts[nm] = t;
     t.isMesh &&
      ((t.material = t.material.clone()),
      (t.material.userData.keep = 0),
      a.ghost && ((t.material.transparent = !0), (t.material.opacity = 0.78)),
      a.emissive && t.material.emissive && t.material.emissive.add(new THREE.Color(a.emissive)),
      d.push(t.material));
    });
    if (parts.gearspin) {
     const gb = new THREE.Box3().setFromObject(parts.gearspin);
     parts.gearFlat = (gb.max.y - gb.min.y) < 0.55 * Math.max(0.01, gb.max.x - gb.min.x);
    }
    if (parts.sunorb) parts.sunY = parts.sunorb.position.y;
    if (parts.halo) parts.haloY = parts.halo.position.y;
    const f = new THREE.Mesh(
     new THREE.BoxGeometry(l * c * 0.8, r * c, l * c * 0.6),
     new THREE.MeshBasicMaterial({ visible: !1 }),
    );
    ((f.position.y = (r * c) / 2), o.add(f));
    const p = {
     pivot: o,
     card: f,
     mats: d,
     parts: parts,
     rig: rig.core ? rig : null,
     acts: {},
     sz: e,
     front: l * c * 0.32,
     h: r * c,
     ems: d.map((t) => (t.emissive ? t.emissive.clone() : null)),
    };
    return (
     (p.proxy = {
      set opacity(t) {
       d.forEach((e) => {
        ((e.transparent = !0), (e.opacity = t));
       });
      },
      get opacity() {
       return d[0] ? d[0].opacity : 1;
      },
      emissive: {
       setHex(t) {
        d.forEach((e, a) => {
         e.emissive && (t ? e.emissive.setHex(t).multiplyScalar(0.55) : e.emissive.copy(p.ems[a]));
        });
       },
       setRGB(t, e, a) {
        d.forEach((s) => s.emissive && s.emissive.setRGB(t, e, a));
       },
      },
     }),
     (s.userData.mon = p),
     s
    );
   },
   idle: function (t, e, a, s) {
    const o = t.userData.mon;
    if (!o) return;
    const n = 1.7 * t.id;
    if (o.parts) {
     const w = Math.sin(5.2 * e + n);
     (o.parts.wingl && (o.parts.wingl.rotation.z = -(0.18 + 0.34 * w)),
      o.parts.wingr && (o.parts.wingr.rotation.z = 0.18 + 0.34 * w),
      o.parts.gearspin && (o.parts.gearFlat ? (o.parts.gearspin.rotation.y = 1.1 * e + n) : (o.parts.gearspin.rotation.z = 1.4 * e + n)),
      o.parts.gearspin2 && (o.parts.gearspin2.rotation.z = -1.0 * e + n),
      o.parts.pendulumbob && (o.parts.pendulumbob.rotation.z = 0.28 * Math.sin(2.4 * e + n)),
      o.parts.sunorb && (o.parts.sunorb.scale.setScalar(1 + 0.08 * Math.sin(4.5 * e + n)), null != o.parts.sunY && (o.parts.sunorb.position.y = o.parts.sunY + 0.025 * Math.sin(3.2 * e + n))),
      o.parts.halo && (o.parts.halo.rotation.z = 0.14 * Math.sin(1.1 * e + n), null != o.parts.haloY && (o.parts.halo.position.y = o.parts.haloY + 0.04 * Math.sin(2.2 * e + n))),
      o.parts.clawl && (o.parts.clawl.rotation.x = 0.1 * Math.sin(2.2 * e + n)),
      o.parts.clawr && (o.parts.clawr.rotation.x = -0.1 * Math.sin(2.2 * e + n)));
    }
    if (o.rig) {
     // 先骨架建模的怪物：身體轉動小一點（臉保持朝前），改由手、腳、翅膀、尾巴自己動
     RIG(o, e, n, s);
     o.pivot.rotation.y = 0.5 * (a || 0) + 0.14 * Math.sin(0.9 * e + n);
     o.pivot.position.y = 0.6 * (null == s ? 0.04 : s) * Math.abs(Math.sin(2.6 * e + n));
     return;
    }
    ((o.pivot.rotation.y = (a || 0) + 0.35 * Math.sin(0.9 * e + n)),
     (o.pivot.position.y = (null == s ? 0.04 : s) * Math.abs(Math.sin(2.6 * e + n))));
   },
   // 播一次動作：attack（揮手、甩尾、拍翅、往前撲）、hurt（往後縮）、roar（狂暴、張手抬頭）
   act: function (t, k, dur) {
    const o = t && t.userData.mon;
    o && o.rig && (o.acts[k] = { t0: performance.now(), d: 1e3 * (dur || ("hurt" === k ? 0.4 : "roar" === k ? 1.1 : 0.6)) });
   },
   silhouette: function (t, e) {
    const a = t.userData.mon;
    if (!B) {
     const t = document.createElement("canvas");
     t.width = t.height = 64;
     const e = t.getContext("2d");
     ((e.fillStyle = "#fff"),
      e.beginPath(),
      e.ellipse(32, 34, 26, 29, 0, 0, 7),
      e.fill(),
      (B = new THREE.CanvasTexture(t)),
      (B.userData.keep = 1));
    }
    const s = new THREE.Mesh(
     new THREE.PlaneGeometry(0.8 * a.h, a.h),
     new THREE.MeshBasicMaterial({
      map: B,
      color: e,
      transparent: !0,
      opacity: 0.6,
      depthWrite: !1,
      depthFunc: THREE.GreaterDepth,
      fog: !1,
     }),
    );
    return (s.position.set(0, a.h / 2, a.front + 0.1), (s.renderOrder = 6), t.add(s), s);
   },
   ARTS: () => Object.keys(P),
  };
 })();
