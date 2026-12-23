const Tiles = (() => {
  const t = 64,
   e = 16;
  let a = null,
   s = !1;
  const o = {},
   { cut: n, P: i, shade: r, grain: l } = PK,
   c = 58;
  function d(n, i) {
   const r = Object.keys(o).length;
   if (((o[n] = r), s)) return;
   const c = a.getContext("2d"),
    d = (r % e) * t,
    f = Math.floor(r / e) * t;
   (c.save(),
    c.beginPath(),
    c.rect(d, f, t, t),
    c.clip(),
    c.translate(d + 3, f + 3),
    i(c, PK.rng(977 * r + 13)),
    l(c, -3, -3, t, t, 0.9),
    c.restore());
  }
  const f = (e, a) => {
   ((e.fillStyle = a), e.fillRect(-3, -3, t, t));
  };
  function p(t, e, a, s) {
   for (let t = 0; t < a; t++) {
    s(e() * c, e() * c, t);
   }
  }
  function h(t, e, a, s, o) {
   f(t, a);
   for (let s = 0; s < 3; s++)
    n(t, i.blob(e() * c, e() * c, 10 + 8 * e(), 7, e), r(a, s % 2 ? 0.08 : -0.05), {
     lip: !1,
     blur: 0,
     shadow: "rgba(0,0,0,0)",
    });
   p(0, e, 7 + 2 * s, (a, s) => {
    const l = 0.9 * (e() - 0.5) - 1.2,
     c = e() < 0.5 ? o[0] : o[1];
    (n(t, i.leaf(a, s, 9 + 4 * e(), 2.6, l), c, { s: 0.7 }),
     n(t, i.leaf(a + 3, s + 1, 7 + 3 * e(), 2.2, l + 0.5), r(c, 0.12), { s: 0.7 }));
   });
  }
  function m(t, e, a, s, o, l, d) {
   f(t, s);
   const p = c / o;
   for (let s = 0; s < o + 1; s++) {
    const o = (s % 2) * (c / l / 2);
    for (let f = -1; f < l + 1; f++) {
     const h = c / l;
     n(t, i.rect(f * h + o + 1.2, s * p + 1.2, h - 2.4, p - 2.4, d), r(a, 0.12 * (e() - 0.5)), { s: 0.8 });
    }
   }
  }
  function u(e, a, s, o) {
   f(e, r(s, -0.35));
   const l = c / 4;
   for (let d = 0; d < 5; d++) {
    const f = r(s, 0.14 * (a() - 0.5)),
     p = o ? i.rect(d * l + 0.8, -3, l - 1.6, t, 1.5) : i.rect(-3, d * l + 0.8, t, l - 1.6, 1.5);
    (n(e, p, f, { s: 0.8 }),
     e.save(),
     (e.strokeStyle = r(f, -0.18)),
     (e.lineWidth = 0.9),
     (e.globalAlpha = 0.6),
     e.beginPath());
    for (let t = 0; t < 2; t++) {
     const t = 3 + a() * (l - 6);
     o
      ? (e.moveTo(d * l + t, a() * c), e.quadraticCurveTo(d * l + t + 1.5, c / 2, d * l + t, c))
      : (e.moveTo(20 * a(), d * l + t), e.quadraticCurveTo(c / 2, d * l + t + 1.5, c, d * l + t));
    }
    (e.stroke(), e.restore());
   }
  }
  const g = {},
   y = /^(glow|smoke|spark|ray|shadow|blades)/;
  function b(t, e, a, s) {
   if (g[t]) return g[t];
   const o = document.createElement("canvas");
   ((o.width = 4 * e), (o.height = 4 * a));
   const n = o.getContext("2d"),
    i = window.Assets && Assets.img("props/" + t + ".png");
   if (i && i.width === o.width) return (n.drawImage(i, 0, 0), (g[t] = o), o);
   const r = y.test(t) ? 0 : 1.2;
   return (
    n.save(),
    n.scale(4, 4),
    r && (n.translate(e / 2, a), n.scale((e - 2 * r) / e, (a - r) / a), n.translate(-e / 2, -a)),
    s(n, PK.rng(131 * t.length + e)),
    n.restore(),
    y.test(t) ||
     (n.save(),
     (n.globalCompositeOperation = "source-atop"),
     PK.grain(n, 0, 0, o.width, o.height, 0.8),
     n.restore(),
     PK.inkEdge(o, 2.6)),
    (g[t] = o),
    o
   );
  }
  const { leaf: w, blob: k, rect: $, ell: M, poly: x, scallop: v } = i;
  function L(t, e, a, s, o, i, r, l) {
   (n(t, k(a, s, o, 9, e, 0.12), PK.shade(i, -0.12), { s: 0.5, blur: 1.5 }),
    n(t, k(a - 0.12 * o, s - 0.1 * o, 0.82 * o, 8, e, 0.14), i, { s: 0.4 }));
   for (let c = 0; c < l; c++) {
    const l = 6.283 * e(),
     d = Math.sqrt(e()) * o * 0.78,
     f = a + Math.cos(l) * d,
     p = s + Math.sin(l) * d * 0.88,
     h = p < s;
    n(
     t,
     w(f, p, 0.42 * o, 0.15 * o, 1.6 * (e() - 0.5) - 0.6),
     h ? PK.shade(i, 0.2) : c % 5 == 0 ? r : PK.shade(i, -0.05),
     { s: 0.3, blur: 1 },
    );
   }
  }
  function E(t, e) {
   (n(t, $(6.8, 12, 2.4, 31, 1), "#5a5468", { s: 0.3 }),
    n(t, $(3.5, 40.5, 9, 3, 1), "#4a4458", { s: 0.3 }),
    n(
     t,
     x([
      [3, 11],
      [13, 11],
      [11.5, 5],
      [4.5, 5],
     ]),
     "#6a6478",
     { s: 0.3 },
    ),
    n(
     t,
     x([
      [2.5, 5.5],
      [13.5, 5.5],
      [8, 1.2],
     ]),
     "#4a4458",
     { s: 0.3 },
    ),
    n(t, $(4.8, 6, 6.4, 4.8, 0.8), e ? "#ffe7a0" : "#9d98a6", { s: 0.25, lip: e ? "#fffbe8" : void 0 }),
    e && n(t, $(5.6, 7.2, 1.6, 2.4, 0.5), "#fffbe8", { s: 0.2, lip: !1 }));
  }
  function T(t, e, a, s, o) {
   return b(t, 128, 112, (t) => {
    (n(t, $(57, 66, 14, 46, 2), "#7a4e2c", { s: 2 }),
     n(t, $(4, 14, 120, 62, 10), PK.shade(a, -0.28), { s: 2 }),
     n(t, $(9, 18, 110, 53, 8), a, { s: 2 }),
     n(
      t,
      x([
       [64, 0],
       [75, 13],
       [53, 13],
      ]),
      "#f2c14e",
      { s: 1.5 },
     ),
     t.save(),
     t.translate(0, -8),
     o(t),
     t.restore(),
     (t.fillStyle = s));
    let i = 30;
    do {
     ((t.font = `bold ${i}px "PingFang TC","Microsoft JhengHei","Noto Sans TC",sans-serif`), (i -= 1));
    } while (t.measureText(e).width > 74 && i > 12);
    ((t.textAlign = "center"), (t.textBaseline = "middle"), t.fillText(e, 78, 46));
   });
  }
  const G = {
   tree: () =>
    b("tree", 40, 56, (t, e) => {
     (n(
      t,
      x([
       [17, 56],
       [23, 56],
       [22, 30],
       [18, 30],
      ]),
      "#7a5534",
      { s: 0.4 },
     ),
      n(
       t,
       x([
        [20, 36],
        [12, 26],
        [14, 25],
        [21, 33],
       ]),
       "#7a5534",
       { s: 0.3 },
      ),
      L(t, e, 20, 21, 16.5, "#4f9445", "#f2e3a0", 22));
    }),
   dtree: () =>
    b("dtree", 40, 60, (t, e) => {
     n(t, $(17.5, 40, 5, 20, 1), "#5a4230", { s: 0.4 });
     for (let e = 0; e < 4; e++) {
      const a = 6 + 9.5 * e,
       s = 7 + 4.2 * e;
      (n(
       t,
       (t) => {
        (t.moveTo(20, a - 7), t.quadraticCurveTo(22 + 0.3 * s, a + 2, 20 + s, a + 10));
        for (let e = 0; e < 4; e++)
         t.quadraticCurveTo(20 + s - ((e + 0.5) * s) / 2, a + 13, 20 + s - ((e + 1) * s) / 2, a + 10);
        (t.quadraticCurveTo(18 - 0.3 * s, a + 2, 20, a - 7), t.closePath());
       },
       PK.shade("#3f6b58", 0.05 * -e + (e % 2) * 0.06),
       { s: 0.4 },
      ),
       e % 2 && n(t, M(20 - 0.4 * s, a + 6, 1.6, 1.6), "#f6e7a8", { s: 0.2, lip: !1 }));
     }
    }),
   bush: () =>
    b("bush", 24, 18, (t, e) => {
     L(t, e, 12, 11, 9.5, "#5f9e4c", "#f7c9d2", 9);
    }),
   lampOn: () => b("lampOn", 16, 44, (t) => E(t, !0)),
   lampOff: () => b("lampOff", 16, 44, (t) => E(t, !1)),
   pileOn: () =>
    b("pileOn", 28, 30, (t) => {
     (n(t, $(3, 22, 22, 6, 2), "#7a5534", { s: 0.4 }),
      n(t, $(6, 19, 16, 4, 2), "#9a7044", { s: 0.3 }),
      n(
       t,
       (t) => {
        (t.moveTo(5, 21),
         t.quadraticCurveTo(4, 10, 10, 6),
         t.quadraticCurveTo(10, 12, 13, 12),
         t.quadraticCurveTo(13, 4, 17, 1),
         t.quadraticCurveTo(18, 9, 20, 9),
         t.quadraticCurveTo(25, 14, 23, 21),
         t.closePath());
       },
       "#f07a3a",
       { s: 0.4 },
      ),
      n(
       t,
       (t) => {
        (t.moveTo(9, 21),
         t.quadraticCurveTo(9, 13, 13, 10),
         t.quadraticCurveTo(14, 15, 16, 14),
         t.quadraticCurveTo(20, 16, 19, 21),
         t.closePath());
       },
       "#ffc85a",
       { s: 0.3 },
      ),
      n(t, M(14, 18.5, 2.4, 2.4), "#fff0b8", { s: 0.2, lip: !1 }));
    }),
   pileOff: () =>
    b("pileOff", 28, 30, (t) => {
     (n(t, $(3, 22, 22, 6, 2), "#7a5534", { s: 0.4 }),
      n(t, $(6, 19, 16, 4, 2), "#9a7044", { s: 0.3 }),
      n(t, $(9, 15.5, 10, 4, 2), "#5a5462", { s: 0.3 }));
    }),
   sign: () =>
    b("sign", 20, 24, (t) => {
     (n(t, $(8.6, 11, 2.8, 13, 0.8), "#7a5030", { s: 0.3 }),
      n(t, $(1, 2, 18, 11, 2), "#e8c88c", { s: 0.3 }),
      n(t, $(4, 5, 11, 1.4, 0.7), "#8a6040", { s: 0.15, lip: !1 }),
      n(t, $(4, 8, 8, 1.4, 0.7), "#8a6040", { s: 0.15, lip: !1 }));
    }),
   wcrop: () =>
    b("wcrop", 16, 16, (t) => {
     for (let e = 0; e < 4; e++) {
      const a = 2.5 + 3.7 * e;
      (n(t, w(a, 9 + (e % 2), 13, 1.6, 0.12 * (e - 1.5) - 1.45), "#c9b45a", { s: 0.2 }),
       n(t, w(a + 1.4, 11, 6, 1.4, -0.6), "#a8923e", { s: 0.2 }));
     }
    }),
   gcrop: () =>
    b("gcrop", 16, 18, (t) => {
     for (let e = 0; e < 3; e++) {
      const a = 3 + 5 * e;
      (n(t, $(a - 0.6, 7, 1.2, 11, 0.6), "#5a8a46", { s: 0.2 }),
       n(t, w(a - 2.4, 7 + 0.8 * e, 6, 2.2, -0.4), "#7fb067", { s: 0.2 }),
       n(t, w(a + 2.4, 9 + 0.6 * e, 6, 2.2, 0.5), "#6a9c58", { s: 0.2 }));
     }
    }),
   fence: () =>
    b("fence", 16, 14, (t) => {
     ([1, 12].forEach((e) =>
      n(
       t,
       x([
        [e, 14],
        [e + 3, 14],
        [e + 3, 3],
        [e + 1.5, 1.5],
        [e, 3],
       ]),
       "#a8784a",
       { s: 0.25 },
      ),
     ),
      n(t, $(0, 5, 16, 2.2, 0.6), "#c08e5a", { s: 0.25 }),
      n(t, $(0, 9.6, 16, 2.2, 0.6), "#c08e5a", { s: 0.25 }));
    }),
   mill: () =>
    b("mill", 20, 40, (t) => {
     (n(
      t,
      x([
       [5.5, 40],
       [9, 6],
       [11, 6],
       [14.5, 40],
      ]),
      "#e6dfcc",
      { s: 0.4 },
     ),
      n(
       t,
       x([
        [9.5, 40],
        [9.8, 7],
        [11, 7],
        [13.6, 40],
       ]),
       "#cfc6b0",
       { s: 0.3, lip: !1 },
      ),
      n(t, $(7.5, 30, 5, 10, 2.5), "#8a6a4a", { s: 0.3 }));
    }),
   blades: () =>
    b("blades", 40, 40, (t) => {
     t.translate(20, 20);
     for (let e = 0; e < 3; e++)
      (t.rotate((2 * Math.PI) / 3), n(t, w(0, -10, 19, 3.6, Math.PI / 2), "#f3efe2", { s: 0.4, edge: 0.6 }));
     n(t, M(0, 0, 2.6, 2.6), "#6a6478", { s: 0.3, edge: 0.5 });
    }),
   mirror: () =>
    b("mirror", 24, 44, (t) => {
     (n(t, $(2, 2, 20, 40, 9), "#9a6e40", { s: 0.4 }),
      n(t, $(4.5, 4.5, 15, 35, 7), "#cfe8f2", { s: 0.3, lip: "#f6fdff" }),
      n(t, w(9, 14, 12, 1.6, -1.2), "#f6fdff", { s: 0.2, lip: !1 }),
      n(t, w(12.5, 13, 6, 1.1, -1.2), "#f6fdff", { s: 0.2, lip: !1 }));
    }),
   recycle: () =>
    b("recycle", 18, 22, (t) => {
     (n(t, $(1.5, 4, 15, 17, 2), "#5a9a5a", { s: 0.3 }),
      n(t, $(1, 2, 16, 3.2, 1.2), "#76b46e", { s: 0.3 }),
      [0, 1, 2].forEach((e) => {
       (t.save(),
        t.translate(9, 12.5),
        t.rotate(2.094 * e),
        n(
         t,
         x([
          [-1, -4.4],
          [2.6, -4.4],
          [3.6, -2.4],
          [1.8, -2.6],
          [0, 0.2],
         ]),
         "#f6efdc",
         { s: 0.15, lip: !1 },
        ),
        t.restore());
      }));
    }),
   station: () =>
    b("station", 22, 28, (t) => {
     (n(t, $(4, 18, 14, 9, 1.5), "#6e6a84", { s: 0.3 }),
      n(t, $(3, 15.5, 16, 3.4, 1), "#8f8ba6", { s: 0.3 }),
      n(t, v(11, 9, 5.6, 10), "#ffe08a", { s: 0.3 }),
      n(t, M(11, 9, 3.2, 3.2), "#fff6cf", { s: 0.2, lip: !1 }));
    }),
   pickup: () =>
    b("pickup", 16, 16, (t) => {
     (n(t, $(2, 7.5, 10, 6, 1.5), "#5a5668", { s: 0.25 }),
      n(t, $(11.5, 8.8, 3, 3.4, 0.8), "#e7c24a", { s: 0.2 }),
      n(t, $(3.5, 9, 3, 1.4, 0.6), "#f6efdc", { s: 0.15, lip: !1 }));
    }),
   gate: () =>
    b("gate", 16, 32, (t) => {
     n(t, $(0, 0, 16, 32, 2), "#55516a", { s: 0.4 });
     for (let e = 1.5; e < 15; e += 4.2) n(t, $(e, 2, 2.4, 28, 1), "#7a7692", { s: 0.25 });
     n(t, $(5.5, 12, 5, 6, 1), "#bfe0ee", { s: 0.2 });
    }),
   chimney: () =>
    b("chimney", 12, 30, (t) => {
     (n(t, $(2, 2, 8, 28, 1), "#9a5444", { s: 0.3 }), n(t, $(1, 0, 10, 4, 1), "#7a3e32", { s: 0.3 }));
     for (let e = 7; e < 30; e += 6) n(t, $(2, e, 8, 1.2, 0.4), "#b46a56", { s: 0.12, lip: !1 });
    }),
   caveMouth: () =>
    b("caveMouth", 72, 60, (t, e) => {
     n(
      t,
      (t) => {
       (t.moveTo(0, 60),
        t.quadraticCurveTo(2, 18, 20, 9),
        t.quadraticCurveTo(36, 0, 52, 9),
        t.quadraticCurveTo(70, 18, 72, 60),
        t.closePath());
      },
      "#8a7868",
      { s: 1 },
     );
     for (let a = 0; a < 7; a++) {
      const s = Math.PI * (1.05 + 0.13 * a);
      n(t, k(36 + 30 * Math.cos(s), 58 + 40 * Math.sin(s), 7 + 3 * e(), 6, e, 0.2), a % 2 ? "#9d8a78" : "#7a6858", {
       s: 0.6,
      });
     }
     (n(
      t,
      (t) => {
       (t.moveTo(13, 60), t.quadraticCurveTo(14, 24, 36, 22), t.quadraticCurveTo(58, 24, 59, 60), t.closePath());
      },
      "#2c2230",
      { s: 1, lip: "#4a3c4e" },
     ),
      [
       [24, 27],
       [31, 23],
       [41, 23],
       [48, 28],
      ].forEach(([e, a]) =>
       n(
        t,
        x([
         [e - 3, a],
         [e + 3, a],
         [e, a + 7],
        ]),
        "#9d8a78",
        { s: 0.3 },
       ),
      ),
      [9, 62].forEach((e) => {
       (n(t, $(e - 1, 32, 2.2, 14, 0.8), "#5a5468", { s: 0.3 }),
        n(
         t,
         (t) => {
          (t.moveTo(e, 24), t.quadraticCurveTo(e + 4, 29, e, 32), t.quadraticCurveTo(e - 4, 29, e, 24), t.closePath());
         },
         "#ffb648",
         { s: 0.3 },
        ));
      }));
    }),
   woodGate: () =>
    b("woodGate", 64, 64, (t) => {
     ([6, 51].forEach((e) => n(t, $(e, 15, 7, 49, 1.5), "#946238", { s: 0.6 })),
      n(t, $(0, 10, 64, 7, 2), "#a8743e", { s: 0.6 }),
      n(t, $(4, 20, 56, 4, 1.5), "#86562e", { s: 0.5 }),
      n(t, $(20, 1, 24, 11, 2), "#ecd29a", { s: 0.5 }),
      n(t, $(24, 4, 16, 1.4, 0.6), "#8a6040", { s: 0.2, lip: !1 }),
      n(t, $(24, 7, 12, 1.4, 0.6), "#8a6040", { s: 0.2, lip: !1 }),
      [14.5, 49.5].forEach((e) => {
       (n(t, $(e - 0.5, 24, 1.2, 6, 0.4), "#5a4030", { s: 0.2 }),
        n(t, $(e - 4, 29.5, 8, 10, 3.5), "#e0573e", { s: 0.4 }),
        n(t, $(e - 2.5, 31.5, 2, 6, 1), "#ffb07a", { s: 0.2, lip: !1 }));
      }));
    }),
   stoneGate: () =>
    b("stoneGate", 64, 64, (t, e) => {
     ([2, 52].forEach((a) => {
      for (let s = 14; s < 64; s += 5) n(t, $(a, s, 10, 4.4, 1.2), PK.shade("#cbc2ae", 0.12 * (e() - 0.5)), { s: 0.4 });
     }),
      n(
       t,
       (t) => {
        (t.moveTo(0, 18),
         t.quadraticCurveTo(32, -4, 64, 18),
         t.lineTo(64, 25),
         t.quadraticCurveTo(32, 4, 0, 25),
         t.closePath());
       },
       "#b9ae98",
       { s: 0.6 },
      ),
      n(t, v(32, 10, 4.4, 8), "#f2c14e", { s: 0.4 }),
      [
       [15, "#d9563e"],
       [42, "#4f7fb8"],
      ].forEach(([e, a]) => {
       (n(
        t,
        x([
         [e, 24],
         [e + 7, 24],
         [e + 7, 44],
         [e + 3.5, 40],
         [e, 44],
        ]),
        a,
        { s: 0.4 },
       ),
        n(t, M(e + 3.5, 30, 1.8, 1.8), "#ffe08a", { s: 0.2, lip: !1 }));
      }));
    }),
   dock: () =>
    b("dock", 64, 48, (t) => {
     ([6, 30, 54].forEach((e) => {
      (n(t, $(e, 13, 5, 35, 1.5), "#7a5a3c", { s: 0.5 }), n(t, $(e - 0.5, 11, 6, 3.5, 1.2), "#9a7652", { s: 0.4 }));
     }),
      n(t, $(2, 29, 60, 6, 1.5), "#9c7a52", { s: 0.6 }),
      t.save(),
      (t.strokeStyle = "#efe2c0"),
      (t.lineWidth = 1.8),
      t.beginPath(),
      t.moveTo(8, 19),
      t.quadraticCurveTo(20, 27, 32, 19),
      t.quadraticCurveTo(44, 27, 56, 19),
      t.stroke(),
      t.restore(),
      n(t, M(18, 9, 6, 6), "#e0573e", { s: 0.4 }),
      n(t, M(18, 9, 3, 3), "#f6efdc", { s: 0.2, lip: !1 }),
      n(t, $(38, 2, 20, 9, 1.5), "#4f6488", { s: 0.4 }),
      n(t, $(41, 5, 13, 1.4, 0.6), "#f6efdc", { s: 0.15, lip: !1 }));
    }),
   signpost: () =>
    b("signpost", 28, 44, (t) => {
     (n(t, $(12, 10, 4, 34, 1), "#7a5030", { s: 0.4 }),
      n(
       t,
       x([
        [1, 6],
        [21, 6],
        [27, 12],
        [21, 18],
        [1, 18],
       ]),
       "#ecd29a",
       { s: 0.4 },
      ),
      n(t, $(4, 10, 13, 1.5, 0.6), "#8a6040", { s: 0.15, lip: !1 }),
      n(t, $(4, 13.4, 9, 1.5, 0.6), "#8a6040", { s: 0.15, lip: !1 }));
    }),
   arrow: () =>
    b("arrow", 24, 24, (t) => {
     n(
      t,
      x([
       [12, 1],
       [23, 13],
       [16, 13],
       [16, 23],
       [8, 23],
       [8, 13],
       [1, 13],
      ]),
      "#f2c14e",
      { s: 0.5 },
     );
    }),
   shopSign: () =>
    T("shopSign", "商店", "#c99a5a", "#5a2a10", (t) => {
     (n(
      t,
      x([
       [16, 40],
       [26, 40],
       [30, 64],
       [12, 64],
      ]),
      "#6eaed6",
      { s: 1 },
     ),
      n(t, $(17, 34, 8, 7, 1.5), "#e6f2f6", { s: 0.8 }),
      n(t, $(14, 52, 14, 10, 2), "#e9707a", { s: 0.8 }),
      n(t, M(36, 58, 8, 8), "#f2c14e", { s: 1 }),
      n(t, M(36, 58, 4, 4), "#c8901a", { s: 0.5, lip: !1 }));
    }),
   healSign: () =>
    T("healSign", "回復存檔", "#5f7cb8", "#ffffff", (t) => {
     (n(
      t,
      x([
       [24, 30],
       [34, 46],
       [24, 66],
       [14, 46],
      ]),
      "#bfe6f2",
      { s: 1 },
     ),
      n(t, $(20.5, 40, 3, 10, 1), "#ffffff", { s: 0.4, lip: !1 }));
    }),
   recycleSign: () =>
    T("recycleSign", "電池回收", "#5a9a5a", "#ffffff", (t) => {
     [0, 1, 2].forEach((e) => {
      (t.save(),
       t.translate(24, 50),
       t.rotate(2.094 * e),
       n(
        t,
        x([
         [-2, -11],
         [6, -11],
         [8, -6],
         [4, -6.5],
         [0, 0],
        ]),
        "#f6efdc",
        { s: 0.5, lip: !1 },
       ),
       t.restore());
     });
    }),
   lairGate: () =>
    b("lairGate", 72, 72, (t, e) => {
     n(
      t,
      (t) => {
       (t.moveTo(0, 72), t.quadraticCurveTo(0, 18, 36, 12), t.quadraticCurveTo(72, 18, 72, 72), t.closePath());
      },
      "#5a4658",
      { s: 1 },
     );
     for (let a = 0; a < 7; a++) {
      const s = Math.PI * (1.05 + 0.13 * a);
      n(t, k(36 + 31 * Math.cos(s), 70 + 50 * Math.sin(s), 7 + 3 * e(), 6, e, 0.2), a % 2 ? "#6e5a6c" : "#4a3848", {
       s: 0.6,
      });
     }
     (n(
      t,
      (t) => {
       (t.moveTo(13, 72), t.quadraticCurveTo(13, 32, 36, 30), t.quadraticCurveTo(59, 32, 59, 72), t.closePath());
      },
      "#7a1e2a",
      { s: 1, lip: "#b8443a" },
     ),
      n(
       t,
       (t) => {
        (t.moveTo(20, 72), t.quadraticCurveTo(21, 44, 36, 42), t.quadraticCurveTo(51, 44, 52, 72), t.closePath());
       },
       "#2a0e16",
       { s: 0.8, lip: "#5a1e26" },
      ),
      [
       [10, 32, -1],
       [62, 32, 1],
      ].forEach(([e, a, s]) =>
       n(
        t,
        x([
         [e - 4, a + 6],
         [e + 6 * s, a - 14],
         [e + 4, a + 6],
        ]),
        "#efe6d2",
        { s: 0.4 },
       ),
      ),
      n(
       t,
       x([
        [26, 15],
        [29, 4],
        [36, 11],
        [43, 4],
        [46, 15],
       ]),
       "#f2c14e",
       { s: 0.5 },
      ),
      n(t, M(36, 10, 2, 2), "#e0393f", { s: 0.2, lip: !1 }));
    }),
   bookshelf: () =>
    b("bookshelf", 40, 68, (t) => {
     n(t, $(1, 1, 38, 66, 2), "#7a5234", { s: 0.5 });
     const C = ["#b5402f", "#3d6a9a", "#d9a441", "#5c8a4a", "#8a5a9a", "#c96a4a", "#2e4a6a", "#e8d8b0"];
     for (let r = 0; r < 4; r++) {
      n(t, $(4, 4 + 16 * r, 32, 13, 1), "#4a2e1c", { s: 0.2, lip: !1 });
      let x = 5;
      for (let i = 0; x < 34; i++) {
       const w = 2.5 + ((r * 7 + i * 3) % 4),
        hh = 9 + ((r + i * 5) % 4);
       n(t, $(x, 4 + 16 * r + 13 - hh, Math.min(w, 35 - x), hh, 0.5), C[(r * 3 + i) % C.length], { s: 0.15 });
       x += w + 0.4;
      }
      n(t, $(2, 17 + 16 * r, 36, 3, 1), "#a07048", { s: 0.2 });
     }
    }),
   oldbook: () =>
    b("oldbook", 40, 44, (t) => {
     (n(t, $(6, 4, 28, 38, 2), "#b5402f", { s: 0.5 }),
      n(t, $(6, 4, 5, 38, 1), "#7e2a1e", { s: 0.3 }),
      n(t, $(14, 9, 16, 28, 1), "none", { s: 0, lip: !1 }),
      n(t, M(22, 17, 6, 6), "#fff4d8", { s: 0.3 }),
      n(t, $(21.4, 12.5, 1.2, 5, 0.4), "#5a3a2a", { s: 0.1, lip: !1 }),
      n(t, $(22, 16.4, 4, 1.2, 0.4), "#5a3a2a", { s: 0.1, lip: !1 }),
      n(t, $(13, 27, 18, 3, 1), "#e8c35a", { s: 0.2 }),
      n(t, $(13, 32, 18, 2, 1), "#e8c35a", { s: 0.15 }));
    }),
   // ===== 守鐘人新增道具（宮崎駿式：暖色、柔和、手繪感）=====
   temple: () =>
    b("temple", 96, 72, (t) => {
     (n(t, $(14, 40, 68, 30, 2), "#e9dcc0", { s: 0.6 }),
      n(t, $(20, 46, 12, 22, 1), "#b8433a", { s: 0.4 }),
      n(t, $(64, 46, 12, 22, 1), "#b8433a", { s: 0.4 }),
      n(t, $(38, 44, 20, 26, 2), "#7a3a2a", { s: 0.4 }),
      n(t, $(41, 47, 6, 22, 1), "#c9523f", { s: 0.2 }),
      n(t, $(49, 47, 6, 22, 1), "#c9523f", { s: 0.2 }),
      n(t, x([[4, 42], [92, 42], [82, 26], [14, 26]]), "#c45a3c", { s: 0.6 }),
      n(t, x([[2, 28], [10, 18], [86, 18], [94, 28], [88, 30], [8, 30]]), "#d9733f", { s: 0.6 }),
      n(t, x([[0, 20], [6, 6], [14, 18]]), "#d9733f", { s: 0.4 }),
      n(t, x([[96, 20], [90, 6], [82, 18]]), "#d9733f", { s: 0.4 }),
      n(t, $(30, 12, 36, 7, 3), "#e8c35a", { s: 0.4 }),
      n(t, M(48, 9, 5, 5), "#f3d77a", { s: 0.3 }),
      n(t, $(42, 32, 12, 7, 1), "#2b5a4a", { s: 0.3 }));
    }),
   church: () =>
    b("church", 80, 92, (t) => {
     (n(t, $(10, 46, 60, 44, 2), "#f4f0e6", { s: 0.6 }),
      n(t, x([[6, 48], [74, 48], [40, 26]]), "#8a5a44", { s: 0.6 }),
      n(t, $(32, 8, 16, 30, 1), "#f4f0e6", { s: 0.5 }),
      n(t, x([[30, 10], [50, 10], [40, 0]]), "#8a5a44", { s: 0.5 }),
      n(t, $(38.5, -2, 3, 8, 0.5), "#c9a24a", { s: 0.2 }),
      n(t, $(35, 0.5, 10, 3, 0.5), "#c9a24a", { s: 0.2 }),
      n(t, $(32, 64, 16, 26, 7), "#7a4e30", { s: 0.4 }));
     for (let e = 0; e < 5; e++) n(t, x([[16 + 12 * e, 56], [21 + 12 * e, 51], [26 + 12 * e, 56], [21 + 12 * e, 61]]), e % 2 ? "#c43c3c" : "#ffffff", { s: 0.25 });
     (n(t, $(14, 66, 10, 14, 4), "#8fc0e0", { s: 0.3 }), n(t, $(56, 66, 10, 14, 4), "#8fc0e0", { s: 0.3 }));
    }),
   shrine: () =>
    b("shrine", 40, 40, (t) => {
     (n(t, $(8, 20, 24, 18, 1), "#e6d6b6", { s: 0.4 }),
      n(t, $(15, 24, 10, 14, 1), "#7a3a2a", { s: 0.3 }),
      n(t, M(20, 30, 3, 3.5), "#e8c35a", { s: 0.2 }),
      n(t, x([[2, 22], [38, 22], [32, 12], [8, 12]]), "#c45a3c", { s: 0.4 }),
      n(t, x([[0, 14], [4, 6], [10, 12]]), "#c45a3c", { s: 0.3 }),
      n(t, x([[40, 14], [36, 6], [30, 12]]), "#c45a3c", { s: 0.3 }),
      n(t, $(6, 36, 28, 4, 1), "#9a8a74", { s: 0.3 }));
    }),
   loom: () =>
    b("loom", 36, 32, (t) => {
     (n(t, $(4, 6, 3, 26, 1), "#8a5a34", { s: 0.3 }),
      n(t, $(29, 6, 3, 26, 1), "#8a5a34", { s: 0.3 }),
      n(t, $(4, 6, 28, 3, 1), "#8a5a34", { s: 0.3 }),
      n(t, $(8, 10, 20, 14, 0.5), "#f4ecdc", { s: 0.3 }));
     for (let e = 0; e < 4; e++) for (let a = 0; a < 3; a++) n(t, x([[10 + 5 * e, 13 + 4 * a], [12 + 5 * e, 11 + 4 * a], [14 + 5 * e, 13 + 4 * a], [12 + 5 * e, 15 + 4 * a]]), (e + a) % 2 ? "#c43c3c" : "#ffffff", { s: 0.2 });
     n(t, $(6, 24, 24, 3, 1), "#a8743e", { s: 0.3 });
    }),
   boat: () =>
    b("boat", 64, 28, (t) => {
     (n(t, (t) => { t.moveTo(2, 8); t.quadraticCurveTo(32, 30, 62, 8); t.lineTo(56, 18); t.quadraticCurveTo(32, 30, 8, 18); t.closePath(); }, "#f4f0e6", { s: 0.5 }),
      n(t, (t) => { t.moveTo(4, 12); t.quadraticCurveTo(32, 30, 60, 12); t.lineTo(58, 15); t.quadraticCurveTo(32, 30, 6, 15); t.closePath(); }, "#c43c3c", { s: 0.2 }),
      n(t, x([[0, 0], [6, 10], [3, 12]]), "#f4f0e6", { s: 0.3 }),
      n(t, x([[64, 0], [58, 10], [61, 12]]), "#f4f0e6", { s: 0.3 }));
     [14, 50].forEach((e) => {
      (n(t, M(e, 14, 4, 4), "#ffffff", { s: 0.3 }), n(t, M(e, 14, 2.6, 2.6), "#c43c3c", { s: 0.2 }), n(t, M(e, 14, 1.2, 1.2), "#1a1a1a", { s: 0.1, lip: !1 }));
     });
    }),
   arcade: () =>
    b("arcade", 40, 64, (t) => {
     (n(t, $(1, 4, 38, 60, 1), "#e9c9a0", { s: 0.5 }),
      n(t, $(1, 0, 38, 8, 1), "#c96a4a", { s: 0.4 }),
      n(t, $(5, 12, 12, 12, 1), "#7a5a44", { s: 0.3 }),
      n(t, $(23, 12, 12, 12, 1), "#7a5a44", { s: 0.3 }),
      n(t, $(6.5, 13.5, 9, 9, 1), "#a8d0e0", { s: 0.2 }),
      n(t, $(24.5, 13.5, 9, 9, 1), "#a8d0e0", { s: 0.2 }),
      n(t, $(1, 28, 38, 4, 1), "#b8574a", { s: 0.3 }),
      n(t, (t) => { t.moveTo(6, 64); t.lineTo(6, 42); t.quadraticCurveTo(20, 32, 34, 42); t.lineTo(34, 64); t.closePath(); }, "#5a3a2a", { s: 0.3 }),
      n(t, $(1, 32, 5, 32, 1), "#d9b48a", { s: 0.3 }),
      n(t, $(34, 32, 5, 32, 1), "#d9b48a", { s: 0.3 }),
      n(t, $(10, 46, 20, 8, 1), "#f2d27a", { s: 0.2 }));
    }),
   lanternR: () =>
    b("lanternR", 20, 44, (t) => {
     (n(t, $(9, 0, 2, 14, 0.5), "#5a3a2a", { s: 0.2 }),
      n(t, M(10, 24, 9, 11), "#e0443a", { s: 0.4 }),
      n(t, M(10, 24, 5, 9), "#ff9a5a", { s: 0.2, lip: !1 }),
      n(t, $(5, 12, 10, 3, 1), "#3a2a20", { s: 0.2 }),
      n(t, $(5, 34, 10, 3, 1), "#3a2a20", { s: 0.2 }),
      n(t, $(9, 37, 2, 7, 0.5), "#f2c14e", { s: 0.2 }));
    }),
   lanternRoff: () =>
    b("lanternRoff", 20, 44, (t) => {
     (n(t, $(9, 0, 2, 14, 0.5), "#5a3a2a", { s: 0.2 }),
      n(t, M(10, 24, 9, 11), "#8a5a5a", { s: 0.4 }),
      n(t, $(5, 12, 10, 3, 1), "#3a2a20", { s: 0.2 }),
      n(t, $(5, 34, 10, 3, 1), "#3a2a20", { s: 0.2 }),
      n(t, $(9, 37, 2, 7, 0.5), "#9a8a6a", { s: 0.2 }));
    }),
   clock: () =>
    b("clock", 40, 80, (t) => {
     (n(t, $(10, 20, 20, 60, 2), "#cdbfa6", { s: 0.5 }),
      n(t, x([[6, 22], [34, 22], [20, 2]]), "#5a6a8a", { s: 0.4 }),
      n(t, M(20, 34, 9, 9), "#fff6e2", { s: 0.4 }),
      n(t, $(19.3, 27, 1.4, 7, 0.5), "#3a2a1a", { s: 0.1, lip: !1 }),
      n(t, $(20, 33.3, 6, 1.4, 0.5), "#3a2a1a", { s: 0.1, lip: !1 }),
      n(t, $(15, 60, 10, 20, 5), "#6a4a34", { s: 0.3 }));
    }),
   slate: () =>
    b("slate", 48, 40, (t) => {
     (n(t, $(4, 16, 40, 24, 1), "#8c8a86", { s: 0.5 }));
     for (let e = 0; e < 4; e++) n(t, $(4, 18 + 6 * e, 40, 2, 0.5), "#6e6c68", { s: 0.15, lip: !1 });
     (n(t, x([[0, 18], [48, 18], [40, 6], [8, 6]]), "#5e5c58", { s: 0.5 }),
      n(t, $(19, 26, 10, 14, 1), "#3e2e24", { s: 0.3 }),
      n(t, $(6, 4, 36, 3, 1), "#e2c35a", { s: 0.2 }));
    }),
   statue: () =>
    b("statue", 32, 56, (t) => {
     (n(t, $(4, 46, 24, 10, 2), "#8a8680", { s: 0.4 }),
      n(t, (t) => { t.moveTo(8, 48); t.quadraticCurveTo(4, 20, 16, 4); t.quadraticCurveTo(28, 20, 24, 48); t.closePath(); }, "#a8a39a", { s: 0.5 }),
      n(t, $(11, 22, 10, 1.6, 0.5), "#5a5650", { s: 0.1, lip: !1 }));
    }),
   glow: () =>
    b("glow", 64, 64, (t) => {
     const e = t.createRadialGradient(32, 32, 0, 32, 32, 32);
     (e.addColorStop(0, "rgba(255,255,255,0.9)"),
      e.addColorStop(0.3, "rgba(255,255,255,0.35)"),
      e.addColorStop(1, "rgba(255,255,255,0)"),
      (t.fillStyle = e),
      t.fillRect(0, 0, 64, 64));
    }),
   smoke: () =>
    b("smoke", 64, 64, (t, e) => {
     for (let a = 0; a < 5; a++) {
      const s = 18 + 28 * e(),
       o = 18 + 28 * e();
      n(t, k(s, o, 9 + 7 * e(), 7, e, 0.2), a % 2 ? "rgba(150,140,150,.55)" : "rgba(120,112,124,.55)", {
       s: 1.2,
       lip: !1,
       shadow: "rgba(0,0,0,0)",
      });
     }
    }),
   spark: () =>
    b("spark", 8, 8, (t) => {
     n(
      t,
      x([
       [4, 0],
       [5, 3],
       [8, 4],
       [5, 5],
       [4, 8],
       [3, 5],
       [0, 4],
       [3, 3],
      ]),
      "#fff6cf",
      { s: 0.2, lip: !1, shadow: "rgba(0,0,0,0)" },
     );
    }),
   shadow: () =>
    b("shadow", 32, 16, (t) => {
     const e = t.createRadialGradient(16, 8, 0, 16, 8, 16);
     (e.addColorStop(0, "rgba(60,30,10,0.6)"),
      e.addColorStop(0.55, "rgba(60,30,10,0.32)"),
      e.addColorStop(1, "rgba(60,30,10,0)"),
      t.setTransform(4, 0, 0, 2, 0, 16),
      (t.fillStyle = e),
      t.fillRect(0, 0, 32, 32));
    }),
   ray: () =>
    b("ray", 16, 64, (t) => {
     const e = t.createLinearGradient(0, 0, 0, 64);
     (e.addColorStop(0, "rgba(255,250,220,0)"),
      e.addColorStop(0.5, "rgba(255,250,220,0.45)"),
      e.addColorStop(1, "rgba(255,250,220,0)"),
      (t.fillStyle = e),
      t.fillRect(0, 0, 16, 64));
    }),
  };
  return {
   build: function () {
    ((a = document.createElement("canvas")), (a.width = a.height = 1024));
    const e = window.Assets && Assets.img("tiles/atlas.png");
    ((s = !(!e || e.width !== a.width)), s && a.getContext("2d").drawImage(e, 0, 0));
    for (let t = 0; t < 4; t++)
     d("grass" + t, (e, a) => h(e, a, ["#a3cc6e", "#9ac566", "#aad277", "#96bf63"][t], t, ["#6fa64a", "#86b85a"]));
    for (let t = 0; t < 2; t++)
     d("dgrass" + t, (e, a) => h(e, a, t ? "#5d7a5c" : "#587557", t + 1, ["#3f6450", "#4d7458"]));
    (d("flowers", (t, e) => {
     (h(t, e, "#a3cc6e", 0, ["#6fa64a", "#86b85a"]),
      [
       ["#f0a7a0", 12, 14],
       ["#fbe6a6", 40, 36],
       ["#f6efdc", 20, 44],
       ["#e98f8a", 48, 10],
      ].forEach(([e, a, s]) => {
       (n(t, i.flower(a, s, 6), e, { s: 0.8 }), n(t, i.ell(a, s, 1.8, 1.8), "#e8b84a", { s: 0.6, lip: !1 }));
      }));
    }),
     d("dirt", (t, e) => {
      (f(t, "#d7c19b"),
       p(0, e, 9, (a, s) =>
        n(t, i.blob(a, s, 2.5 + 2.5 * e(), 6, e, 0.25), e() < 0.5 ? "#e6d4b0" : "#c4aa7e", { s: 0.7 }),
       ));
     }),
     d("road", (t, e) => m(t, e, "#ddd2bb", "#b9ab90", 3, 2, 5)),
     d("shgrass", (t, e) => h(t, e, "#9aa676", 1, ["#6f8550", "#83965c"])),
     d("wood", (t, e) => u(t, e, "#c99a66", !1)),
     d("stonef", (t, e) => m(t, e, "#cfcabf", "#aaa498", 2, 2, 3)),
     d("cave", (t, e) => {
      (f(t, "#857a8a"),
       p(0, e, 8, (a, s) => n(t, i.blob(a, s, 3 + 4 * e(), 6, e, 0.3), e() < 0.5 ? "#968b9a" : "#766b7c", { s: 0.8 })));
     }),
     d("pier", (t, e) => u(t, e, "#a99073", !0)),
     d("soil", (e, a) => {
      f(e, "#9c7b58");
      for (let a = 0; a < 5; a++) n(e, i.rect(-3, 12 * a + 3, t, 6, 3), a % 2 ? "#8a6a4a" : "#ae8c66", { s: 0.8 });
     }),
     d("sand", (t, e) => {
      f(t, "#e3d2a8");
      for (let e = 0; e < 4; e++)
       (t.save(),
        (t.strokeStyle = "#cdb98c"),
        (t.lineWidth = 1.4),
        t.beginPath(),
        t.moveTo(-3, 15 * e + 8),
        t.bezierCurveTo(15, 15 * e + 3, 40, 15 * e + 13, 62, 15 * e + 6),
        t.stroke(),
        t.restore());
     }),
     d("wall", (e) => {
      (f(e, "#ece3cf"),
       n(e, i.rect(-3, 0.72 * c, t, 0.3 * c, 0), "#58627e", {}),
       n(e, i.rect(-3, 0.7 * c, t, 3, 0), "#7a86a6", { s: 0.6 }));
     }),
     d("walltop", (t, e) => {
      (f(t, "#4c4a5c"), n(t, i.rect(6, 6, c - 12, c - 12, 3), "#55536a", { s: 0.5, lip: "#666480" }));
     }),
     d("stone", (t, e) => m(t, e, "#aea7b6", "#7d768a", 4, 2, 3)),
     d("hwall", (t) => {
      (f(t, "#f1e5c8"),
       [
        [0, 0, c, 4],
        [0, 0, 4, c],
        [c - 4, 0, 4, c],
       ].forEach(([e, a, s, o]) => n(t, i.rect(e, a, s, o, 1), "#9b6a45", { s: 0.7 })));
     }),
     d("hwin", (e) => {
      (f(e, "#f1e5c8"),
       n(e, i.rect(-3, 0, t, 4, 0), "#9b6a45", { s: 0.7 }),
       n(e, i.rect(11, 12, 38, 32, 3), "#8a5a3a", {}),
       n(e, i.rect(14, 15, 32, 26, 2), "#ffe7a0", { lip: "#fff6d2" }),
       n(e, i.rect(14, 29, 32, 12, 1), "#ffd27a", { lip: !1 }),
       n(e, i.rect(28.5, 15, 3, 26, 1), "#8a5a3a", { s: 0.6 }),
       n(e, i.rect(9, 43, 42, 5, 2), "#b98a5a", {}));
     }),
     d("hdoor", (e) => {
      (f(e, "#f1e5c8"),
       n(e, i.rect(-3, 0, t, 4, 0), "#9b6a45", { s: 0.7 }),
       n(e, i.rect(15, 10, 30, 52, 12), "#6e4a30", {}),
       n(e, i.rect(18, 13, 24, 49, 10), "#9a6a44", {}),
       [24, 30, 36].forEach((t) => {
        (e.save(),
         (e.strokeStyle = "#7e5638"),
         (e.lineWidth = 1),
         e.beginPath(),
         e.moveTo(t, 16),
         e.lineTo(t, 62),
         e.stroke(),
         e.restore());
       }),
       n(e, i.ell(37, 38, 2.2, 2.2), "#ffd27a", { s: 0.6 }));
     }));
    const o = (t, e) => {
     f(t, r(e, -0.3));
     for (let a = 0; a < 6; a++) {
      const s = (a % 2) * 6;
      for (let o = -1; o < 6; o++)
       n(
        t,
        (t) => {
         const e = 12 * o + s,
          n = 10 * a - 2;
         (t.moveTo(e, n),
          t.lineTo(e + 12, n),
          t.lineTo(e + 12, n + 7),
          t.quadraticCurveTo(e + 6, n + 14, e, n + 7),
          t.closePath());
        },
        r(e, ((o + a) % 3) * 0.05 - 0.04),
        { s: 0.7 },
       );
     }
    };
    (d("roof", (t) => o(t, "#b9573f")),
     d("roof2", (t) => o(t, "#6e5a8c")),
     d("rock", (t, e) => {
      f(t, "#9b9284");
      for (let a = 0; a < 6; a++)
       n(
        t,
        i.poly([
         [e() * c, e() * c * 0.3],
         [e() * c, 0.4 * c + 10 * e()],
         [e() * c, 0.8 * c + 10 * e()],
        ]),
        a % 2 ? "#ada595" : "#857c6e",
        { s: 0.9 },
       );
     }),
     d("desk", (t, e) => u(t, e, "#c08a55", !1)),
     d("counter", (e, a) => {
      (u(e, a, "#d0a246", !1), n(e, i.rect(-3, -3, t, 9, 0), "#e9c46a", {}));
     }),
     d("metal", (e) => {
      f(e, "#7a7890");
      for (let a = 0; a < 4; a++) n(e, i.rect(15 * a + 2, -3, 10, t, 2), "#8c8aa2", { s: 0.7 });
      [
       [6, 6],
       [c - 6, 6],
       [6, c - 6],
       [c - 6, c - 6],
      ].forEach(([t, a]) => n(e, i.ell(t, a, 2, 2), "#e6dccb", { s: 0.5 }));
     }),
     d("plant", (e) => {
      f(e, "#8e8a96");
      for (let a = 0; a < 4; a++) n(e, i.rect(-3, 15 * a + 1, t, 12, 1), a % 2 ? "#9a96a2" : "#86828f", { s: 0.6 });
      (n(e, i.rect(9, 18, 16, 18, 2), "#4a4658", {}),
       n(e, i.rect(34, 18, 16, 18, 2), "#4a4658", {}),
       n(e, i.rect(12, 21, 10, 5, 1), "#f2a640", { s: 0.6 }));
     }),
     d("coal", (t, e) => {
      (f(t, "#3a3540"),
       p(0, e, 10, (a, s) =>
        n(
         t,
         i.poly([
          [a - 5, s + 3],
          [a - 1, s - 5],
          [a + 5, s - 2],
          [a + 4, s + 4],
         ]),
         e() < 0.5 ? "#4e4856" : "#2c2832",
         { s: 0.8 },
        ),
       ));
     }),
     d("water", (t, e) => {
      f(t, "#7f9fb0");
      for (let e = 0; e < 4; e++)
       n(
        t,
        (t) => {
         t.moveTo(-3, 16 * e + 6);
         for (let a = 0; a < 5; a++) t.quadraticCurveTo(14 * a + 4, 16 * e + 1, 14 * a + 11, 16 * e + 6);
         (t.lineTo(64, 16 * e + 10), t.lineTo(-3, 16 * e + 10), t.closePath());
        },
        "#a2bfcb",
        { s: 0.6 },
       );
     }),
     d("mural", (e) => {
      (f(e, "#ece3cf"),
       n(e, i.rect(4, 6, c - 8, 34, 2), "#9b6a45", {}),
       n(e, i.rect(7, 9, c - 14, 28, 1), "#ffe08a", {}),
       n(e, i.ell(29, 22, 8, 8), "#f29a4a", {}),
       n(e, i.rect(-3, 0.72 * c, t, 0.3 * c, 0), "#58627e", {}));
     }),
     d("fence", (t, e) => u(t, e, "#a8784a", !0)),
     d("hedge", (t, e) => {
      (f(t, "#486e48"),
       p(0, e, 12, (a, s) => n(t, i.leaf(a, s, 12, 4, 6.28 * e()), e() < 0.5 ? "#5f8a55" : "#3f6342", { s: 0.8 })));
     }),
     d("dark", (t) => f(t, "#2a2232")));
   },
   uv: function (a) {
    const s = void 0 !== o[a] ? o[a] : 0,
     n = 1024,
     i = 3.5,
     r = (s % e) * t,
     l = Math.floor(s / e) * t;
    return [(r + i) / n, 1 - (l + t - i) / n, (r + t - i) / n, 1 - (l + i) / n];
   },
   get atlas() {
    return a;
   },
   PROPS: G,
   TS: t,
  };
 })();
const Puppet = (() => {
  const t = PK.INK,
   { cut: e, P: a, shade: s } = PK,
   o = {},
   n = {};
  function i(t, e) {
   const a = document.createElement("canvas");
   return ((a.width = t), (a.height = e || t), a);
  }
  function r(e, a, s, n, r) {
   if (o[e]) return o[e];
   const l = i(s || 128, n);
   (a(l.getContext("2d"), l.width, l.height),
    (function (e, a) {
     const s = e.getContext("2d");
     (s.save(),
      (s.globalCompositeOperation = "source-atop"),
      PK.grain(s, 0, 0, e.width, e.height, 0.9),
      s.restore(),
      !1 !== a &&
       (s.save(),
       (s.strokeStyle = t),
       (s.lineWidth = Math.max(3, e.width / 30)),
       s.strokeRect(0, 0, e.width, e.height),
       s.restore()));
    })(l, r));
   const c = new THREE.CanvasTexture(l);
   return ((c.encoding = THREE.sRGBEncoding), (c.anisotropy = 4), (c.userData.keep = 1), (o[e] = c), c);
  }
  function l(t, e, a, s, o) {
   if (n[t]) return n[t];
   const i = new THREE.MeshLambertMaterial({
    map: r(t, e, a, s, o && o.edge),
    transparent: !(!o || !o.alpha),
    alphaTest: o && o.alpha ? 0.4 : 0,
    side: o && o.double ? THREE.DoubleSide : THREE.FrontSide,
   });
   return ((i.userData.keep = 1), (n[t] = i), i);
  }
  const c = (t) => (e, a, s) => {
   ((e.fillStyle = t), e.fillRect(0, 0, a, s));
  };
  function d(t) {
   return (s, o, n) => {
    ((s.fillStyle = t.skin), s.fillRect(0, 0, o, n));
    const i = o / 40,
     r = 0.6 * n,
     l = 0.27 * o;
    (e(s, a.ell(0.2 * o, 0.74 * n, 0.08 * o, 0.045 * n), "rgba(240,130,130,.55)", {
     s: i,
     lip: !1,
     shadow: "rgba(0,0,0,0)",
    }),
     e(s, a.ell(0.8 * o, 0.74 * n, 0.08 * o, 0.045 * n), "rgba(240,130,130,.55)", {
      s: i,
      lip: !1,
      shadow: "rgba(0,0,0,0)",
     }),
     [o / 2 - l / 1.35, o / 2 + l / 1.35].forEach((l) => {
      (e(s, a.ell(l, r, 0.06 * o, 0.085 * n), t.eyes || "#2a1c22", { s: i, lip: !1, blur: 0.8 }),
       e(s, a.ell(l + 0.02 * o, r - 0.035 * n, 0.022 * o, 0.025 * n), "#fffdf4", {
        s: 0.4 * i,
        lip: !1,
        shadow: "rgba(0,0,0,0)",
       }));
     }),
     s.save(),
     (s.strokeStyle = "#7a3a2a"),
     (s.lineWidth = 0.03 * o),
     (s.lineCap = "round"),
     s.beginPath(),
     s.arc(o / 2, 0.76 * n, 0.07 * o, 0.25, Math.PI - 0.25),
     s.stroke(),
     s.restore(),
     t.mustache &&
      e(
       s,
       (t) => {
        (t.moveTo(0.3 * o, 0.73 * n),
         t.quadraticCurveTo(0.5 * o, 0.64 * n, 0.7 * o, 0.73 * n),
         t.quadraticCurveTo(0.5 * o, 0.71 * n, 0.3 * o, 0.73 * n),
         t.closePath());
       },
       t.mustache,
       { s: i },
      ),
     t.beard &&
      e(
       s,
       (t) => {
        (t.moveTo(0.08 * o, 0.7 * n),
         t.quadraticCurveTo(0.5 * o, 1.25 * n, 0.92 * o, 0.7 * n),
         t.lineTo(0.92 * o, n + 4),
         t.lineTo(0.08 * o, n + 4),
         t.closePath());
       },
       t.beard,
       { s: i },
      ),
     t.mask && e(s, a.rect(0.1 * o, 0.68 * n, 0.8 * o, 0.28 * n, 0.08 * o), t.mask, { s: i }),
     t.glasses &&
      (s.save(),
      (s.strokeStyle = "#3a2a3a"),
      (s.lineWidth = 0.035 * o),
      [o / 2 - l / 1.35, o / 2 + l / 1.35].forEach((t) => {
       (s.beginPath(), s.arc(t, r, 0.11 * o, 0, 7), s.stroke());
      }),
      s.beginPath(),
      s.moveTo(0.45 * o, r),
      s.lineTo(0.55 * o, r),
      s.stroke(),
      s.restore()),
     (function (t, s, o, n, i) {
      const r = n.hair,
       l = n.style;
      if ("bald" === l) return;
      const c = o * ("long" === l || "bob" === l ? 0.42 : 0.36);
      (e(
       t,
       (t) => {
        if ((t.moveTo(-2, -2), t.lineTo(s + 2, -2), t.lineTo(s + 2, c), "spiky" === l)) {
         const e = i ? 3 : 5;
         for (let a = e; a >= 0; a--) {
          const n = (a / e) * s;
          t.lineTo(n, a % 2 ? c + 0.1 * o : c - 0.06 * o);
         }
        } else
         "ponytail" === l || "bob" === l || "long" === l
          ? (t.quadraticCurveTo(0.75 * s, c + 0.12 * o, 0.5 * s, c - 0.02 * o),
            t.quadraticCurveTo(0.25 * s, c + 0.12 * o, -2, c + (i ? 0 : 0.18 * o)))
          : t.quadraticCurveTo(0.5 * s, c + 0.14 * o, -2, c);
        t.closePath();
       },
       r,
       { s: s / 40 },
      ),
       i ||
        ("bob" !== l && "long" !== l && "ponytail" !== l) ||
        (e(t, a.rect(-4, 0, 0.13 * s, o * ("ponytail" === l ? 0.6 : 0.85), 6), r, { s: s / 50 }),
        e(t, a.rect(0.87 * s, 0, 0.17 * s, o * ("ponytail" === l ? 0.6 : 0.85), 6), r, { s: s / 50 })));
     })(s, o, n, t, !1),
     t.goggles &&
      (e(s, a.rect(-2, 0.3 * n, o + 4, 0.1 * n, 2), "#3a3a4a", { s: i }),
      [0.3 * o, 0.7 * o].forEach((t) => e(s, a.ell(t, 0.35 * n, 0.12 * o, 0.1 * n), "#9fd8ee", { s: i }))),
     t.ghost && (s.save(), (s.globalAlpha = 0.2), (s.fillStyle = "#ffffff"), s.fillRect(0, 0, o, n), s.restore()));
   };
  }
  function f(t, o) {
   return (n, i, r) => {
    ((n.fillStyle = t.top), n.fillRect(0, 0, i, r));
    const l = i / 40;
    if (t.stripesH)
     for (let s = 0; s < 4; s++) e(n, a.rect(-2, r * (0.2 + 0.22 * s), i + 4, 0.08 * r, 0), t.stripesH, { s: l });
    if (
     (t.stripes &&
      [0.22, 0.78].forEach((s) => e(n, a.rect(i * s - 0.05 * i, -2, 0.1 * i, r + 4, 0), t.stripes, { s: l })),
     t.knit)
    )
     for (let o = 0; o < 3; o++)
      for (let c = 0; c < 4; c++)
       e(
        n,
        a.poly([
         [(c * i) / 4 + i / 8, (o * r) / 3 + 0.1 * r],
         [(c * i) / 4 + i / 4 - 4, (o * r) / 3 + 0.2 * r],
         [(c * i) / 4 + i / 8, (o * r) / 3 + 0.3 * r],
         [(c * i) / 4 + 4, (o * r) / 3 + 0.2 * r],
        ]),
        s(t.top, 0.2),
        { s: 0.6 * l },
       );
    (t.overalls &&
     (e(n, a.rect(0.18 * i, 0.4 * r, 0.64 * i, 0.64 * r, 4), t.bottom, { s: l }),
     o ||
      (e(n, a.rect(0.18 * i, -2, 0.1 * i, 0.5 * r, 2), t.bottom, { s: l }),
      e(n, a.rect(0.72 * i, -2, 0.1 * i, 0.5 * r, 2), t.bottom, { s: l }),
      e(n, a.ell(0.5 * i, 0.62 * r, 0.08 * i, 0.06 * r), s(t.bottom, 0.3), { s: l }))),
     t.armor &&
      !o &&
      (e(n, a.rect(0.16 * i, 0.12 * r, 0.68 * i, 0.6 * r, 0.12 * i), t.accent || "#e8f4ff", { s: l }),
      e(n, a.ell(0.5 * i, 0.4 * r, 0.12 * i, 0.13 * r), t.accent ? "#ffd76a" : "#bfe6ff", { s: l })),
     t.collar &&
      !o &&
      (e(
       n,
       a.poly([
        [0.28 * i, -2],
        [0.5 * i, 0.32 * r],
        [0.72 * i, -2],
       ]),
       "#fbf6ea",
       { s: l },
      ),
      t.accent &&
       e(
        n,
        a.poly([
         [0.45 * i, 0.12 * r],
         [0.55 * i, 0.12 * r],
         [0.58 * i, 0.58 * r],
         [0.5 * i, 0.7 * r],
         [0.42 * i, 0.58 * r],
        ]),
        t.accent,
        { s: l },
       )),
     t.robe &&
      (e(n, a.rect(0.44 * i, -2, 0.12 * i, r + 4, 0), t.accent || s(t.top, -0.15), { s: l }),
      e(n, a.rect(-2, 0.55 * r, i + 4, 0.1 * r, 0), s(t.top, -0.2), { s: l })),
     o && t.cape && e(n, a.rect(0.06 * i, -2, 0.88 * i, r + 4, 4), t.cape, { s: l }),
     t.robe || t.overalls || t.ghost || e(n, a.rect(-2, 0.86 * r, i + 4, 0.16 * r, 0), t.bottom, { s: l }));
   };
  }
  const p = (t, s, o) => (n, i, r) => {
   ((n.fillStyle = t), n.fillRect(0, 0, i, r), e(n, a.rect(-2, r * (1 - o), i + 4, r * o + 4, 0), s, { s: i / 40 }));
  };
  function h(t, e, a, s) {
   const o = new THREE.Mesh(new THREE.BoxGeometry(t, e, a), s);
   return ((o.castShadow = !0), (o.receiveShadow = !0), o);
  }
  function m(t, e, a) {
   const s = new THREE.Mesh(new THREE.PlaneGeometry(t, e), a);
   return ((s.castShadow = !0), s);
  }
  const u = [
   [0, 1],
   [1, 1],
   [1, 0],
   [1, -1],
   [0, -1],
   [-1, -1],
   [-1, 0],
   [-1, 1],
  ];
  let g = null;
  return {
   build: function (t, o, n) {
    const i = Pixel.spec(t, o, n),
     r = t + "|" + JSON.stringify(o || {}) + "|" + (n || 0),
     u = "kid" === i.size ? 0.84 : "teen" === i.size ? 0.94 : 1.04;
    if (window.Models3D && Models3D.hasChar(t)) {
     const mH = "yan" === t ? 0.86 : "li" === t ? 0.72 : ("kid" === i.size ? 1.18 : "teen" === i.size ? 1.26 : 1.35),
      built = Models3D.buildChar(t, mH),
      g = new THREE.Group(),
      N = new THREE.Mesh(new THREE.BoxGeometry(0.7, built.h, 0.6), new THREE.MeshBasicMaterial({ visible: !1 }));
     return (
      g.add(built.wrap),
      (N.position.y = built.h / 2),
      g.add(N),
      (g.userData = {
       puppet: !0,
       glb: !0,
       spr: N,
       parts: built.parts,
       yaw: 0,
       h: built.h,
       S: i,
      }),
      g
     );
    }
    const g = new THREE.Group(),
     y = new THREE.Group();
    g.add(y);
    const b = 0.3 * u,
     w = (i.robe ? 0.5 : 0.4) * u,
     k = (i.fat ? 0.56 : 0.46) * u,
     $ = 0.3 * u,
     M = 0.56 * u,
     x = (t) => r + "|" + t,
     v = [];
    i.ghost ||
     [-1, 1].forEach((t) => {
      const e = new THREE.Group();
      e.position.set(t * k * 0.24, b, 0);
      const a = l(x("leg"), p(i.bottom, i.shoe, 0.32), 64, 128),
       s = h(0.15 * u, b, 0.17 * u, a);
      ((s.position.y = -b / 2), e.add(s), y.add(e), v.push(e));
     });
    const L = i.ghost ? 0.18 : b;
    if (i.skirt || i.robe || i.ghost) {
     const t = new THREE.Mesh(
      new THREE.CylinderGeometry(
       0.55 * k,
       k * (i.ghost ? 0.72 : 0.78),
       i.ghost ? 0.34 : b * (i.robe ? 0.9 : 0.6),
       4,
       1,
      ),
      l(x("skirt"), c(i.robe || i.ghost ? i.top : i.bottom), 64),
     );
     ((t.rotation.y = Math.PI / 4),
      (t.position.y = i.ghost ? 0.17 : b - b * (i.robe ? 0.45 : 0.3) + 0.02),
      (t.castShadow = !0),
      y.add(t));
    }
    const E = l(x("tf"), f(i, !1), 128, 112),
     T = l(x("tb"), f(i, !0), 128, 112),
     G = l(x("ts"), c(i.top), 64),
     S = l(x("tt"), c(s(i.top, 0.1)), 64),
     C = h(k, w, $, [G, G, S, S, E, T]);
    ((C.position.y = L + w / 2), y.add(C));
    const R = [];
    [-1, 1].forEach((t) => {
     const s = new THREE.Group();
     s.position.set(t * (k / 2 + 0.065 * u), L + w - 0.04, 0);
     const o = h(0.12 * u, 0.92 * w, 0.14 * u, l(x("arm"), p(i.top, i.skin, 0.26), 64, 128));
     if (((o.position.y = 0.44 * -w), s.add(o), y.add(s), R.push(s), 1 === t && i.shield)) {
      const t = m(
       0.26 * u,
       0.3 * u,
       l(
        "shield",
        (t, s, o) => {
         ((t.fillStyle = "#9fc0e0"),
          t.fillRect(0, 0, s, o),
          e(t, a.ell(s / 2, o / 2, 0.3 * s, 0.3 * o), "#e8f4ff", { s: 2 }));
        },
        64,
        72,
       ),
      );
      (t.position.set(0.09, 0.55 * -w, 0.05),
       (t.rotation.y = Math.PI / 2),
       (t.material.side = THREE.DoubleSide),
       s.add(t));
     }
     if (1 === t && i.cane) {
      const t = h(0.04, 0.62 * u, 0.04, l("cane", c("#8a5a3a"), 16));
      (t.position.set(0, 0.6 * -w, 0.1), s.add(t));
     }
    });
    let H = null;
    if (i.cape) {
     ((H = new THREE.Group()), H.position.set(0, L + w, -$ / 2 - 0.01));
     const t = m(1.1 * k, w + 0.8 * b, l(x("cape"), c(i.cape), 64, 96, { double: !0 }));
     ((t.position.y = -(w + 0.8 * b) / 2), (t.material.side = THREE.DoubleSide), H.add(t), y.add(H));
    }
    if (i.scarf) {
     const t = h(1.04 * k, 0.08 * u, 1.1 * $, l(x("scarf"), c(i.scarf), 32));
     ((t.position.y = L + w - 0.02), y.add(t));
     const e = h(0.1 * u, 0.22 * u, 0.03, l(x("scarf"), c(i.scarf), 32));
     (e.position.set(0.3 * k, L + w - 0.12, -$ / 2 - 0.03), y.add(e));
    }
    const P = new THREE.Group();
    ((P.position.y = L + w + 0.005), y.add(P));
    const j = l(x("hf"), d(i), 128),
     O = l(
      x("hs"),
      (function (t) {
       return (o, n, i) => {
        ((o.fillStyle = t.skin),
         o.fillRect(0, 0, n, i),
         "bald" !== t.style &&
          e(o, a.rect(-2, -2, n + 4, i * ("long" === t.style || "bob" === t.style ? 0.85 : 0.5), 10), t.hair, {
           s: n / 40,
          }),
         e(o, a.ell(n / 2, 0.64 * i, 0.1 * n, 0.12 * i), s(t.skin, -0.1), { s: n / 40 }),
         t.beard && e(o, a.rect(-2, 0.72 * i, n + 4, 0.3 * i, 0), t.beard, { s: n / 40 }),
         t.goggles && e(o, a.rect(-2, 0.3 * i, n + 4, 0.1 * i, 2), "#3a3a4a", { s: n / 40 }));
       };
      })(i),
      128,
     ),
     I = l(
      x("hb"),
      (function (t) {
       return (o, n, i) => {
        ((o.fillStyle = "bald" === t.style ? t.skin : t.hair),
         o.fillRect(0, 0, n, i),
         "bald" !== t.style &&
          (e(o, a.leaf(0.4 * n, 0.3 * i, 0.5 * n, 0.1 * i, 0.4), s(t.hair, 0.15), { s: n / 50 }),
          e(o, a.leaf(0.62 * n, 0.55 * i, 0.45 * n, 0.08 * i, -0.3), s(t.hair, -0.1), { s: n / 50 }),
          "long" !== t.style &&
           "bob" !== t.style &&
           e(o, a.rect(-2, 0.8 * i, n + 4, 0.3 * i, 0), t.skin, { s: n / 40 })),
         t.goggles && e(o, a.rect(-2, 0.3 * i, n + 4, 0.1 * i, 2), "#3a3a4a", { s: n / 40 }));
       };
      })(i),
      128,
     ),
     q = l(x("ht"), c("bald" === i.style ? i.skin : i.hair), 64),
     _ = l(x("hd"), c(s(i.skin, -0.12)), 32),
     D = h(M, 0.92 * M, 0.86 * M, [O, O, q, _, j, I]);
    ((D.position.y = 0.46 * M), P.add(D));
    const B = l(x("hairc"), c(i.hair), 32);
    if ("spiky" === i.style)
     for (let t = 0; t < 3; t++) {
      const e = new THREE.Mesh(new THREE.ConeGeometry(0.09 * u, 0.16 * u, 4), B);
      (e.position.set((t - 1) * M * 0.3, 0.98 * M, (t % 2 ? 0.04 : -0.06) * u),
       (e.rotation.z = 0.35 * (1 - t)),
       (e.castShadow = !0),
       P.add(e));
     }
    if ("ponytail" === i.style) {
     const t = h(0.12 * u, 0.3 * u, 0.12 * u, B);
     (t.position.set(0, 0.55 * M, 0.5 * -M), (t.rotation.x = 0.35), P.add(t));
    }
    if ("bun" === i.style) {
     const t = h(0.18 * u, 0.14 * u, 0.18 * u, B);
     (t.position.set(0, 0.98 * M, 0.12 * -M), (t.rotation.y = Math.PI / 4), P.add(t));
    }
    if ("long" === i.style) {
     const t = h(1.02 * M, 0.7 * M, 0.06, B);
     (t.position.set(0, 0.1 * M, 0.44 * -M), P.add(t));
    }
    const z = {
     top: "#2e2a38",
     straw: "#e6c66a",
     helmet: i.accent || "#ffcf3f",
     sailor: "#f6f2e6",
     sun: "#f0d28a",
     mill: "#8fc0e0",
     crown: "#f2c14e",
    }[i.hat];
    if (i.hat) {
     const t = l(
       "hat_" + i.hat + (i.accent || ""),
       (t, s, o) => {
        ((t.fillStyle = z),
         t.fillRect(0, 0, s, o),
         "top" === i.hat && e(t, a.rect(-2, 0.62 * o, s + 4, 0.2 * o, 0), i.accent || "#c94a3a", { s: 2 }),
         ("straw" !== i.hat && "sun" !== i.hat) || e(t, a.rect(-2, 0.6 * o, s + 4, 0.18 * o, 0), "#d9563e", { s: 2 }),
         "sailor" === i.hat && e(t, a.rect(-2, 0.7 * o, s + 4, 0.2 * o, 0), "#2a5fb0", { s: 2 }));
       },
       64,
      ),
      s = 0.92 * M;
     if ("straw" === i.hat || "sun" === i.hat) {
      const e = new THREE.Mesh(new THREE.CylinderGeometry(0.95 * M, 0.95 * M, 0.03, 8), t);
      ((e.position.y = s), (e.castShadow = !0), P.add(e));
     } else if ("crown" !== i.hat) {
      const e = h(1.16 * M, 0.04, 1.06 * M, t);
      ((e.position.y = s), P.add(e));
     }
     if ("crown" === i.hat)
      for (let e = 0; e < 5; e++) {
       const a = new THREE.Mesh(new THREE.ConeGeometry(0.06 * u, 0.16 * u, 4), t),
        o = (e / 5) * Math.PI * 2;
       (a.position.set(Math.sin(o) * M * 0.32, s + 0.06, Math.cos(o) * M * 0.3), (a.castShadow = !0), P.add(a));
      }
     else {
      const e = h(
       M * ("top" === i.hat ? 0.62 : 0.78),
       "top" === i.hat ? 0.3 * u : 0.14 * u,
       M * ("top" === i.hat ? 0.6 : 0.74),
       t,
      );
      ((e.position.y = s + ("top" === i.hat ? 0.15 * u : 0.07 * u)), P.add(e));
     }
     if ("mill" === i.hat) {
      const t = m(
       0.24,
       0.24,
       l(
        "millb",
        (t, s, o) => {
         (e(t, a.leaf(s / 2, 0.3 * o, 0.5 * s, 0.12 * o, Math.PI / 2), "#f6f2e6", { s: 1 }),
          e(t, a.leaf(0.3 * s, 0.65 * o, 0.5 * s, 0.12 * o, -0.5), "#f6f2e6", { s: 1 }),
          e(t, a.leaf(0.7 * s, 0.65 * o, 0.5 * s, 0.12 * o, 0.5), "#f6f2e6", { s: 1 }));
        },
        64,
        64,
        { alpha: 1, edge: !1, double: !0 },
       ),
      );
      (t.position.set(0, s + 0.2, 0.38 * M), P.add(t));
     }
    }
    let A = null;
    (i.wings &&
     (A = [-1, 1].map((t) => {
      const s = l(
        "wing" + (i.glow ? "" : "dim"),
        (t, s, o) => {
         (e(
          t,
          a.leaf(0.55 * s, 0.4 * o, 0.9 * s, 0.28 * o, -0.5),
          i.glow ? "rgba(220,255,236,.92)" : "rgba(200,205,200,.9)",
          { s: 1.4, edge: 2 },
         ),
          e(
           t,
           a.leaf(0.5 * s, 0.72 * o, 0.6 * s, 0.16 * o, 0.35),
           i.glow ? "rgba(200,250,220,.92)" : "rgba(190,195,190,.9)",
           { s: 1.2, edge: 2 },
          ));
        },
        96,
        96,
        { alpha: 1, edge: !1, double: !0 },
       ),
       o = new THREE.Group();
      o.position.set(0.05 * t, L + 0.8 * w, -$ / 2 - 0.02);
      const n = m(0.42 * u, 0.42 * u, s);
      return ((n.position.x = 0.2 * t * u), (n.scale.x = t), o.add(n), (o.rotation.y = 0.5 * t), y.add(o), o);
     })),
     i.antenna &&
      [-1, 1].forEach((t) => {
       const e = h(0.025, 0.2 * u, 0.025, l("ant", c("#4a6a3a"), 16));
       (e.position.set(t * M * 0.22, 1.02 * M, 0), (e.rotation.z = 0.3 * -t), P.add(e));
       const a = new THREE.Mesh(
        new THREE.OctahedronGeometry(0.05 * u, 0),
        l("antb" + (i.glow ? "" : "d"), c(i.glow ? "#fff3a0" : "#bfc4bc"), 16),
       );
       (a.position.set(t * (0.22 * M + 0.03), 1.12 * M, 0), P.add(a));
      }));
    const Z = L + w + 0.95 * M,
     N = new THREE.Mesh(new THREE.BoxGeometry(0.7, Z, 0.6), new THREE.MeshBasicMaterial({ visible: !1 }));
    return (
     (N.position.y = Z / 2),
     g.add(N),
     (g.userData = {
      puppet: !0,
      spr: N,
      parts: { body: y, head: P, legs: v, arms: R, cape: H, wings: A },
      yaw: 0,
      h: Z,
      S: i,
     }),
     g
    );
   },
   pose: function (t, e, a, s, o, n, i) {
    const PQ = Puppet._q || (Puppet._q = new THREE.Quaternion()),
     PE = Puppet._e || (Puppet._e = new THREE.Euler());
    // 招式動作可寫成「動作#編號」：編號不同就從頭播（連續揮砍）。ap＝這個動作播了幾秒
    const nf = n;
    t.userData.actN !== nf && ((t.userData.actN = nf), (t.userData.actT = o));
    const ap = Math.max(0, o - t.userData.actT);
    let an = nf ? String(nf).split("#")[0] : null;
    n = an;
    const r = t.userData,
     l = r.parts;
    if (!l) return;
    // 沒有手肘骨頭的人物（簷簷、小曆）：用原本的攻擊／施法動作代替
    l.fore || !n || (n = { wind: "guard", slash: "attack", slashup: "attack", thrust: "attack", loose: "attack", spin: "cast", write: "cast", bow: "cast", pray: "cast", sing: "cast", raise: "cast", offer: "cast" }[n] || n);
    const [c, d] = u[e || 0];
    let f = Math.atan2(c, d) - r.yaw;
    for (; f > Math.PI;) f -= 2 * Math.PI;
    for (; f < -Math.PI;) f += 2 * Math.PI;
    ((r.yaw += f * Math.min(1, 12 * (i || 0.016))),
     (t.rotation.y = r.yaw),
     r.xr &&
      ((r.xr.rotation.y = -r.yaw),
      r.xr.position.set(0.42 * Math.sin(-r.yaw), r.xr.position.y, 0.42 * Math.cos(-r.yaw))));
    const p = 9.5 * a,
     h = s ? Math.sin(p) : 0,
     ph = 1.73 * (t.id || 0),
     br = Math.sin(2.4 * o + ph);
    (l.legs.forEach((t, e) => {
     t.rotation.x = (e ? -1 : 1) * h * 0.55;
    }),
     l.arms.forEach((t, e) => {
      ((t.rotation.x = (e ? 1 : -1) * h * 0.5 + (s ? 0 : 0.03 * Math.sin(2.4 * o + ph + (e ? 0.8 : 0)))),
       (t.rotation.z = s ? 0 : (e ? -1 : 1) * (0.04 + 0.02 * br)));
     }),
     l.body &&
      ((l.body.position.y = s ? 0.028 * Math.abs(h) : 0),
      (l.body.rotation.x = s ? 0.06 : 0),
      (l.body.rotation.z = s ? 0.045 * h : 0),
      (l.body.position.z = 0),
      l.body.scale && (!s && !n ? l.body.scale.set(1 - 0.008 * br, 1 + 0.015 * br, 1 + 0.008 * br) : l.body.scale.set(1, 1, 1))),
     l.head &&
      ((l.head.rotation.z = s ? -0.02 * h : 0.035 * Math.sin(1.25 * o + ph)),
      (l.head.rotation.y = s || n ? 0 : 0.085 * Math.sin(0.75 * o + ph)),
      (l.head.rotation.x = s ? 0 : 0.025 * Math.sin(2.4 * o + ph - 0.6))),
     l.cape && (l.cape.rotation.x = s ? 0.25 + 0.15 * Math.abs(h) : 0.05 + 0.03 * Math.sin(1.5 * o)),
     l.wings &&
      l.wings.forEach((t, e) => {
       t.rotation.y = (e ? 1 : -1) * (0.55 + 0.25 * Math.sin(9 * o));
      }),
     "attack" === n
      ? (l.body && ((l.body.rotation.x = 0.25), (l.body.position.z = 0.1)), l.arms[1] && (l.arms[1].rotation.x = -2.2))
      : "cast" === n
        ? (l.arms.forEach((t) => {
           t.rotation.x = -2.6;
          }),
          l.head && (l.head.rotation.x = -0.15))
        : "hurt" === n
          ? (l.body && (l.body.rotation.x = -0.3),
            l.arms.forEach((t, e) => {
             t.rotation.z = 0.6 * (e ? 1 : -1);
            }))
          : "victory" === n
            ? (l.arms.forEach((t, e) => {
               ((t.rotation.x = -2.8), (t.rotation.z = 0.3 * (e ? 1 : -1)));
              }),
              l.body && (l.body.position.y = 0.12 * Math.abs(Math.sin(6 * o))))
            : "guard" === n
              ? (l.arms.forEach((t) => {
                 t.rotation.x = -1.4;
                }),
                l.body && (l.body.rotation.x = 0.1))
              : "ko" === n && l.body && ((l.body.rotation.x = -1.45), (l.body.position.z = -0.35)));
    // 依三視圖重建的 3D 人物：手臂是從身體上「長出來」的，舉太高會露出三視圖沒畫到的內側。
    // 動作幅度收小（攻擊手往前平舉、施法往前上舉），看起來仍清楚，貼圖不會被拉開
    r.glb &&
     !l.fore &&
     l.arms.forEach((t) => {
      ((t.rotation.x *= 0.55), (t.rotation.z *= 0.6));
     });
    // 先骨架建模的人物：肩膀、手肘分開轉。[肩前後, 肩外張, 肘彎]；0＝左手、1＝右手。x 負＝往前舉
    if (r.glb && l.fore) {
     const wv = Math.sin(6 * o),
      SW = 1 - Math.pow(1 - Math.min(1, ap / 0.16), 3),
      PL = Math.min(1, ap / 0.38),
      P2 = {
       attack: [[0.35, 0.12, -0.9], [-1.55, 0.05, -0.25]],
       cast: [[-1.75, 0.22, -0.45 + 0.05 * wv], [-1.75, 0.22, -0.45 - 0.05 * wv]],
       hurt: [[-0.35, 0.4, -0.7], [-0.35, 0.4, -0.7]],
       victory: [[-2.55, 0.3, -0.35 + 0.15 * wv], [-2.55, 0.3, -0.35 - 0.15 * wv]],
       guard: [[-0.7, -0.08, -1.45], [-0.85, -0.08, -1.45]],
       ko: [[-0.15, 0.35, -0.2], [-0.1, 0.45, -0.3]],
       // ---- 招式動作（05b_skillfx.js）
       wind: [[0.4, 0.3, -0.7], [-2.35, 0.75, -1.15]], // 蓄力：右手高舉到身後
       slash: [[0.5, 0.25, -0.7], [-2.7 + 2.3 * SW, 0.45 - 0.6 * SW, -0.7 + 0.6 * SW]], // 由上往下劈
       slashup: [[0.3, 0.3, -0.8], [-0.3 - 2.1 * SW, -0.3 + 0.9 * SW, -0.3]], // 由下往上撩
       thrust: [[0.55, 0.15, -1.1], [-0.6 - 0.95 * SW, 0.05, -1.6 + 1.55 * SW]], // 往前刺
       write: [[0.1, 0.15, -0.5], [-1.55 + 0.4 * Math.sin(17 * ap), 0.05 + 0.4 * Math.cos(13 * ap), -0.35]], // 在空中寫字
       bow: [[-1.5, 0.12, 0], [-1.45, 0.25 + 0.55 * PL, -0.4 - 1.7 * PL]], // 拉弓
       loose: [[-1.5, 0.12, 0], [-1.2, 1.0, -0.9]], // 放箭
       spin: [[-1.35, 1.0, -0.1], [-1.35, 1.0, -0.1]], // 張手旋轉
       pray: [[-1.15, -0.32, -1.35], [-1.15, -0.32, -1.35]], // 雙手合十
       sing: [[-1.1 + 0.18 * wv, 0.75, -0.4], [-1.1 - 0.18 * wv, 0.75, -0.4]], // 張開雙手唱歌
       raise: [[-2.75, 0.28, -0.15 + 0.08 * wv], [-2.75, 0.28, -0.15 - 0.08 * wv]], // 高舉雙手
       offer: [[-1.25, -0.08, -0.45], [-1.25, -0.08, -0.45]], // 雙手遞出
      }[n];
     // 身體跟著扭轉、前傾
     const BD = { wind: [0.02, 0.55, 0], slash: [0.05 + 0.3 * SW, 0.5 - 0.95 * SW, 0.08], slashup: [0.12, -0.4 + 0.9 * SW, 0.04], thrust: [0.1 + 0.2 * SW, 0.45 - 0.8 * SW, 0.14 * SW], write: [0.06, 0.12 * Math.sin(9 * ap), 0], bow: [-0.04, -0.75, 0], loose: [0.08, -0.6, 0], pray: [0.16, 0, 0], sing: [-0.06, 0.1 * wv, 0], raise: [-0.1, 0, 0], offer: [0.14, 0, 0.04] }[n];
     BD && l.body && ((l.body.rotation.x = BD[0]), (l.body.rotation.y = BD[1]), (l.body.position.z = BD[2]), l.head && ((l.head.rotation.y = -0.7 * BD[1]), (l.head.rotation.x = "pray" === n ? 0.3 : "sing" === n || "raise" === n ? -0.2 : 0)));
     BD || !l.body || (l.body.rotation.y = 0);
     ("slash" === n || "thrust" === n || "loose" === n || "wind" === n) && ((l.legs[0].rotation.x = -0.35), (l.legs[1].rotation.x = 0.35));
     l.arms.forEach((t, e) => {
      const q = P2 ? P2[e] : s ? [0.8 * t.rotation.x, 0.03, -0.28 - 0.18 * h * (e ? -1 : 1)] : [t.rotation.x, Math.abs(t.rotation.z) * 0.6, -0.06 - 0.03 * br];
      const k = Math.min(1, (/^(slash|slashup|thrust|loose)$/.test(n) ? 40 : 14) * (i || 0.016));
      t.userData.q = (t.userData.q || q).map((v, j) => v + (q[j] - v) * k);
      const c = t.userData.q;
      ((t.rotation.x = c[0]), (t.rotation.z = (e ? -1 : 1) * c[1]), (l.fore[e].rotation.x = c[2]));
      // 道具抵銷手臂的轉動 → 保持直立；攻擊時往前斜，像揮出去
      if (l.prop) {
       const pr = l.prop[e], tl = ("attack" === n || "slash" === n || "slashup" === n) && e ? 0.75 : "cast" === n ? 0.12 * wv : "ko" === n ? 0.9 : s ? 0.1 * h * (e ? 1 : -1) : 0;
       t.userData.pt = (t.userData.pt || 0) + (tl - (t.userData.pt || 0)) * k;
       pr.quaternion.copy(t.quaternion).multiply(l.fore[e].quaternion).invert().multiply(PQ.setFromEuler(PE.set(t.userData.pt, 0, 0)));
      }
     });
    }
    // 3D 人物的身體以腳底為軸心傾斜：前傾、側傾時腳尖或腳跟會往下，依傾斜量把整個人往上補（倒地動作除外）
    r.glb &&
     l.body &&
     "ko" !== n &&
     l.parts !== 0 &&
     (l.body.position.y += 0.7 * (l.hw || 0.2) * (Math.abs(Math.sin(l.body.rotation.x)) + Math.abs(Math.sin(l.body.rotation.z))));
   },
   xray: function (t, e) {
    if (!g) {
     const t = i(64, 128),
      e = t.getContext("2d");
     ((e.fillStyle = "#fff"),
      e.beginPath(),
      e.arc(32, 30, 24, 0, 7),
      e.fill(),
      e.beginPath(),
      e.moveTo(12, 56),
      e.lineTo(52, 56),
      e.lineTo(56, 128),
      e.lineTo(8, 128),
      e.closePath(),
      e.fill(),
      (g = new THREE.CanvasTexture(t)),
      (g.userData.keep = 1));
    }
    const a = t.userData.h || 1.4,
     s = new THREE.Mesh(
      new THREE.PlaneGeometry(0.5 * a, a),
      new THREE.MeshBasicMaterial({
       map: g,
       color: e || 8956671,
       transparent: !0,
       opacity: 0.5,
       depthFunc: THREE.GreaterDepth,
       depthWrite: !1,
       fog: !1,
      }),
     );
    (s.position.set(0, a / 2, 0.42), (s.renderOrder = 5), (s.userData.xr = 1), t.add(s), (t.userData.xr = s));
   },
  };
 })();
