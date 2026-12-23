// 主角群的招式演出：招式叫什麼名字，畫面就演什麼（動作、手上的東西、特效三樣一起）。
// 每招依等級分 0～3 階（SKILL_TIERS / BASIC_MOVE 的四個名字），階數越高，道具越多、場面越大。
// K＝Battle3D 提供的工具（場景、補間、鏡頭、粒子）。這裡只負責演，傷害由 hit() 在打中的瞬間結算。
const SkillFX = (K) => {
 const V = (x, y, z) => new THREE.Vector3(x, y, z),
  PI = Math.PI,
  rnd = (a, b) => a + (b - a) * Math.random(),
  pick = (l) => l[Math.floor(Math.random() * l.length)],
  eo = (k) => 1 - Math.pow(1 - k, 3),
  ei = (k) => k * k,
  back = (k) => 1 + 2.7 * Math.pow(k - 1, 3) + 1.7 * Math.pow(k - 1, 2),
  LINE = "#4a2e1c",
  KAI = '"DFKai-SB","BiauKai","Kaiti TC","Noto Serif TC","Noto Sans TC","Noto Sans CJK TC",serif',
  SC = ["#ff9ec4", "#6ad87a", "#ff9838", "#8ad8ff"],
  TERMS = "立春 雨水 驚蟄 春分 清明 穀雨 立夏 小滿 芒種 夏至 小暑 大暑 立秋 處暑 白露 秋分 寒露 霜降 立冬 小雪 大雪 冬至 小寒 大寒".split(" ");
 const U = (t) => K.b(t, () => {});

 // ---------------------------------------------------------------- 手繪風的小圖
 const blob = (c, pts, fill, lw) => {
  c.beginPath();
  pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.closePath();
  fill && ((c.fillStyle = fill), c.fill());
  lw !== 0 && ((c.lineWidth = lw || 5), (c.strokeStyle = LINE), (c.lineJoin = "round"), c.stroke());
 };
 const oval = (c, x, y, a, b, fill, lw, rot) => {
  c.beginPath();
  c.ellipse(x, y, a, b, rot || 0, 0, 7);
  fill && ((c.fillStyle = fill), c.fill());
  lw !== 0 && ((c.lineWidth = lw || 5), (c.strokeStyle = LINE), c.stroke());
 };
 // 垂下來的小米穗（沿著弧線排米粒，頭尾細、中間胖）
 const ear = (c, a, b, d, w) => {
  for (let k = 0; k < 34; k++) {
   const t = k / 33,
    x = (1 - t) * (1 - t) * a[0] + 2 * t * (1 - t) * b[0] + t * t * d[0],
    y = (1 - t) * (1 - t) * a[1] + 2 * t * (1 - t) * b[1] + t * t * d[1],
    r = w * (0.35 + 0.65 * Math.sin(Math.min(1, t * 1.15 + 0.12) * PI * 0.9));
   oval(c, x + [-0.7, 0.7, 0][k % 3] * r, y + [0, 0, 3][k % 3], 0.62 * w, 0.55 * w, k % 2 ? "#ffd24a" : "#ffb83a", 2.5);
  }
 };
 const T = {
  glyph: (ch, col) =>
   K.tex("gl_" + ch + col, 128 * Math.max(1, ch.length), 140, (c, w, h) => {
    c.font = "900 112px " + KAI;
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.lineJoin = "round";
    c.lineWidth = 14;
    c.strokeStyle = "rgba(255,250,232,.95)";
    c.strokeText(ch, w / 2, h / 2 + 4);
    c.fillStyle = col || "#2a2028";
    c.fillText(ch, w / 2, h / 2 + 4);
   }),
  // 刀光：月牙形
  slash: (col) =>
   K.tex("sl_" + col, 256, 256, (c) => {
    const g = c.createLinearGradient(20, 220, 230, 30);
    g.addColorStop(0, "rgba(255,255,255,0)");
    g.addColorStop(0.35, col);
    g.addColorStop(0.75, "#ffffff");
    g.addColorStop(1, "rgba(255,255,255,0)");
    c.fillStyle = g;
    c.beginPath();
    c.arc(128, 128, 118, 2.5, 6.1);
    c.arc(146, 146, 104, 6.0, 2.6, true);
    c.closePath();
    c.fill();
   }),
  // 毛筆的一筆
  brush: (col) =>
   K.tex("br_" + col, 256, 64, (c) => {
    for (let i = 0; i < 26; i++) {
     const y = 32 + (i - 13) * 1.9;
     c.strokeStyle = col;
     c.globalAlpha = 0.5 + 0.5 * Math.random();
     c.lineWidth = 2 + 3 * Math.random();
     c.beginPath();
     c.moveTo(6 + 26 * Math.random(), y + 4);
     c.quadraticCurveTo(120, y - 9, 214 + 38 * Math.random(), y + 5 * Math.random());
     c.stroke();
    }
   }),
  // 毛筆畫的圓圈
  enso: (col) =>
   K.tex("en_" + col, 256, 256, (c) => {
    for (let i = 0; i < 20; i++) {
     c.strokeStyle = col;
     c.globalAlpha = 0.45 + 0.55 * Math.random();
     c.lineWidth = 2 + 3 * Math.random();
     c.beginPath();
     c.arc(128, 128, 92 + i * 1.4, 0.3 + 0.35 * Math.random(), 5.9 + 0.35 * Math.random());
     c.stroke();
    }
   }),
  petal: () =>
   K.tex("fx_petal", 64, 64, (c) => {
    for (let i = 0; i < 5; i++) {
     const a = (i / 5) * PI * 2;
     oval(c, 32 + 14 * Math.cos(a), 32 + 14 * Math.sin(a), 13, 10, "#ffb3d0", 3, a);
    }
    oval(c, 32, 32, 6, 6, "#ffe27a", 2);
   }),
  leaf: () => K.leaf(),
  maple: () =>
   K.tex("fx_maple", 64, 64, (c) => {
    const p = [];
    for (let i = 0; i < 14; i++) {
     const a = -PI / 2 + (i / 14) * PI * 2,
      r = i % 2 ? 12 : 27;
     p.push([32 + r * Math.cos(a), 32 + r * Math.sin(a)]);
    }
    blob(c, p, "#ff8a3a", 3);
   }),
  // 煙火的星星（不透明，白天也看得清楚）
  star: (col) =>
   K.tex("fx_star" + col, 64, 64, (c) => {
    const p = [];
    for (let i = 0; i < 8; i++) {
     const a = (i / 8) * PI * 2,
      r = i % 2 ? 10 : 28;
     p.push([32 + r * Math.cos(a), 32 + r * Math.sin(a)]);
    }
    blob(c, p, col, 0);
    oval(c, 32, 32, 8, 8, "#ffffff", 0);
   }),
  snow: () =>
   K.tex("fx_snow", 64, 64, (c) => {
    c.translate(32, 32);
    c.lineCap = "round";
    [["#5aa6d8", 9], ["#f2fbff", 5]].forEach(([col, w]) => {
     c.strokeStyle = col;
     c.lineWidth = w;
     for (let i = 0; i < 6; i++) {
      c.save();
      c.rotate((i * PI) / 3);
      c.beginPath();
      c.moveTo(0, 0);
      c.lineTo(0, -26);
      c.moveTo(0, -16);
      c.lineTo(-7, -23);
      c.moveTo(0, -16);
      c.lineTo(7, -23);
      c.stroke();
      c.restore();
     }
    });
   }),
  wheel: () =>
   K.tex("fx_wheel", 512, 512, (c) => {
    c.translate(256, 256);
    [["#ffc4da", "春"], ["#a8e6a0", "夏"], ["#ffc07a", "秋"], ["#c2e8ff", "冬"]].forEach(([col, ch], i) => {
     c.save();
     c.rotate((i * PI) / 2);
     c.beginPath();
     c.moveTo(0, 0);
     c.arc(0, 0, 236, 0, PI / 2);
     c.closePath();
     c.fillStyle = col;
     c.fill();
     c.lineWidth = 9;
     c.strokeStyle = LINE;
     c.stroke();
     c.rotate(PI / 4);
     c.translate(150, 0);
     c.rotate(-PI / 2);
     c.font = "900 104px " + KAI;
     c.textAlign = "center";
     c.textBaseline = "middle";
     c.lineWidth = 14;
     c.strokeStyle = "#fffaf0";
     c.strokeText(ch, 0, 0);
     c.fillStyle = "#5a3520";
     c.fillText(ch, 0, 0);
     c.restore();
    });
    oval(c, 0, 0, 44, 44, "#ffe9a8", 9);
    oval(c, 0, 0, 240, 240, null, 14);
   }),
  // 農民曆的一頁
  page: (i) =>
   K.tex("fx_page" + i, 128, 168, (c) => {
    c.fillStyle = "#fff8e4";
    c.fillRect(4, 4, 120, 160);
    c.lineWidth = 6;
    c.strokeStyle = LINE;
    c.strokeRect(4, 4, 120, 160);
    c.fillStyle = "#d8433b";
    c.fillRect(8, 8, 112, 26);
    c.textAlign = "center";
    c.textBaseline = "middle";
    c.fillStyle = "#fff8e4";
    c.font = "900 22px " + KAI;
    c.fillText(TERMS[(i * 5) % 24], 64, 22);
    c.fillStyle = i % 2 ? "#d8433b" : "#3a2a20";
    c.font = "900 64px " + KAI;
    c.fillText(String(((i * 7) % 30) + 1), 64, 82);
    c.font = "900 30px " + KAI;
    c.fillStyle = "#d8433b";
    c.fillText("宜", 34, 138);
    c.fillStyle = "#3a2a20";
    c.fillText("忌", 94, 138);
   }),
  // 節慶燈籠：紅燈籠、兔子燈、飛魚燈、小米燈、花環燈
  lantern: (i) =>
   K.tex("fx_lan" + i, 128, 150, (c) => {
    c.lineWidth = 4;
    c.strokeStyle = LINE;
    c.beginPath();
    c.moveTo(64, 4);
    c.lineTo(64, 26);
    c.stroke();
    if (0 === i) {
     oval(c, 64, 72, 46, 40, "#ff6a4a");
     [-22, 0, 22].forEach((x) => oval(c, 64, 72, Math.abs(x) + 2, 40, null, 2));
     oval(c, 64, 72, 20, 24, "#ffe08a", 0);
     blob(c, [[44, 30], [84, 30], [84, 40], [44, 40]], "#ffd24a", 4);
     blob(c, [[44, 106], [84, 106], [84, 116], [44, 116]], "#ffd24a", 4);
    } else if (1 === i) {
     oval(c, 46, 38, 9, 26, "#fff4f0", 4, -0.2);
     oval(c, 80, 38, 9, 26, "#fff4f0", 4, 0.2);
     oval(c, 64, 82, 42, 36, "#fffaf0");
     oval(c, 64, 90, 22, 18, "#ffe9a0", 0);
     oval(c, 50, 76, 4, 6, "#d8433b", 0);
     oval(c, 78, 76, 4, 6, "#d8433b", 0);
     oval(c, 64, 88, 4, 3, "#ff9ab0", 0);
    } else if (2 === i) {
     blob(c, [[58, 60], [40, 24], [92, 50]], "#a8e0ff", 4);
     blob(c, [[18, 78], [46, 54], [92, 58], [104, 74], [122, 56], [118, 98], [102, 84], [84, 100], [44, 100]], "#6ab8e8");
     blob(c, [[56, 96], [48, 128], [84, 100]], "#a8e0ff", 4);
     oval(c, 40, 74, 6, 6, "#ffffff", 3);
     oval(c, 72, 78, 14, 10, "#fff0a8", 0);
    } else if (3 === i) {
     blob(c, [[34, 66], [42, 66], [40, 146], [32, 146]], "#8a9a4a", 3);
     ear(c, [38, 74], [48, 4], [98, 112], 15);
    } else {
     for (let k = 0; k < 9; k++) {
      const a = (k / 9) * PI * 2;
      oval(c, 64 + 36 * Math.cos(a), 78 + 36 * Math.sin(a), 15, 15, ["#ff9ec4", "#ffe27a", "#ffffff"][k % 3], 4);
      oval(c, 64 + 36 * Math.cos(a), 78 + 36 * Math.sin(a), 4, 4, "#ff8a3a", 0);
     }
     oval(c, 64, 78, 15, 15, "#fff4b8", 0);
    }
   }),
  slip: (ch) =>
   K.tex("fx_slip" + ch, 96, 200, (c) => {
    c.fillStyle = "#ff7a5a";
    c.fillRect(6, 6, 84, 188);
    c.lineWidth = 6;
    c.strokeStyle = LINE;
    c.strokeRect(6, 6, 84, 188);
    c.fillStyle = "#fff8e4";
    c.fillRect(16, 18, 64, 164);
    c.fillStyle = "#3a2a20";
    c.textAlign = "center";
    c.textBaseline = "middle";
    const l = [...ch];
    c.font = "900 " + (l.length > 1 ? 50 : 84) + "px " + KAI;
    l.forEach((x, i) => c.fillText(x, 48, 100 + (i - (l.length - 1) / 2) * 54));
   }),
  // 泰雅族菱形紋的眼睛
  eye: () =>
   K.tex("fx_eye", 512, 320, (c) => {
    c.translate(256, 160);
    const d = (a, b, f, w) => blob(c, [[-a, 0], [0, -b], [a, 0], [0, b]], f, w);
    d(244, 150, "#c43c3c", 9);
    d(204, 125, "#fff4e0", 6);
    d(166, 102, "#2a4a6a", 6);
    d(128, 80, "#ffd27a", 6);
    oval(c, 0, 0, 50, 50, "#fffaf0", 7);
    oval(c, 0, 0, 29, 29, "#7a3a9a", 5);
    oval(c, 0, 0, 13, 13, "#1e1420", 0);
    oval(c, -10, -11, 7, 7, "#ffffff", 0);
    for (let i = -3; i <= 3; i++)
     if (i) {
      c.save();
      c.translate(i * 60, 0);
      blob(c, [[-9, 0], [0, -14], [9, 0], [0, 14]], "#fffaf0", 3);
      c.restore();
     }
   }),
  // 雲豹之靈：由光組成的豹（漸層＋暈光，沒有描邊）
  leopard: () =>
   K.tex("fx_leo", 768, 384, (c) => {
    c.scale(1.5, 1.5);
    const g = c.createLinearGradient(50, 0, 480, 0);
    g.addColorStop(0, "#ffffff");
    g.addColorStop(0.35, "#fff0b0");
    g.addColorStop(0.75, "#ffc45a");
    g.addColorStop(1, "rgba(255,150,40,0)");
    const shape = () => {
     c.fillStyle = c.strokeStyle = g;
     c.lineCap = c.lineJoin = "round";
     // 四隻腳、尾巴：由粗到細
     const limb = (a, b, d, w0, w1) => {
      for (let k = 0; k <= 26; k++) {
       const t = k / 26,
        q = 1 - t;
       c.beginPath();
       c.arc(q * q * a[0] + 2 * q * t * b[0] + t * t * d[0], q * q * a[1] + 2 * q * t * b[1] + t * t * d[1], (w0 + (w1 - w0) * t) / 2, 0, 7);
       c.fill();
      }
     };
     limb([184, 138], [128, 168], [78, 190], 34, 13);
     limb([208, 142], [176, 196], [126, 214], 32, 12);
     limb([352, 136], [404, 176], [452, 204], 40, 12);
     limb([366, 130], [430, 156], [482, 178], 36, 11);
     limb([398, 108], [452, 70], [500, 92], 17, 8);
     c.beginPath();
     c.moveTo(128, 96);
     c.bezierCurveTo(170, 74, 220, 92, 270, 90);
     c.bezierCurveTo(320, 86, 370, 78, 404, 104);
     c.bezierCurveTo(414, 130, 390, 150, 350, 150);
     c.bezierCurveTo(290, 146, 240, 160, 190, 156);
     c.bezierCurveTo(160, 152, 140, 136, 128, 124);
     c.fill();
     c.beginPath();
     c.ellipse(108, 104, 36, 28, -0.15, 0, 7);
     c.ellipse(80, 114, 20, 14, 0.1, 0, 7);
     c.fill();
     [[92, 84, 88, 60, 110, 76], [120, 80, 130, 56, 138, 88]].forEach((e) => {
      c.beginPath();
      c.moveTo(e[0], e[1]);
      c.lineTo(e[2], e[3]);
      c.lineTo(e[4], e[5]);
      c.fill();
     });
    };
    c.shadowColor = "#ff9a2a";
    c.shadowBlur = 42;
    shape();
    c.shadowBlur = 16;
    shape();
    c.shadowBlur = 0;
    // 雲朵形的斑紋
    c.fillStyle = "rgba(214,110,20,.62)";
    for (let i = 0; i < 11; i++) {
     const x = 168 + (i % 6) * 40 + (i > 5 ? 20 : 0),
      y = i > 5 ? 133 : 108;
     c.beginPath();
     c.ellipse(x, y, 13, 8, 0.2, 0, 7);
     c.ellipse(x + 8, y - 5, 8, 6, 0, 0, 7);
     c.fill();
    }
    c.fillStyle = "#ff7a1a";
    c.beginPath();
    c.ellipse(98, 98, 6, 4, -0.2, 0, 7);
    c.fill();
   }),
  note: (i) =>
   K.tex("fx_note" + i, 64, 80, (c) => {
    const col = ["#ff8ab0", "#ffd24a", "#7ad8a0", "#8ac8ff", "#c4a6ff"][i % 5];
    blob(c, [[40, 8], [47, 8], [47, 58], [40, 58]], col, 4);
    blob(c, [[46, 8], [62, 22], [60, 36], [46, 26]], col, 4);
    oval(c, 30, 60, 17, 12, col, 4, -0.3);
   }),
  stalk: () =>
   K.tex("fx_stalk", 96, 220, (c) => {
    c.lineWidth = 9;
    c.strokeStyle = LINE;
    c.beginPath();
    c.moveTo(40, 216);
    c.quadraticCurveTo(36, 110, 58, 40);
    c.stroke();
    c.lineWidth = 5;
    c.strokeStyle = "#8ab04a";
    c.stroke();
    blob(c, [[39, 170], [6, 120], [44, 140]], "#9ac85a", 4);
    blob(c, [[40, 150], [80, 112], [42, 124]], "#9ac85a", 4);
    ear(c, [50, 66], [44, -6], [84, 84], 11);
   }),
  cake: () =>
   K.tex("fx_cake", 160, 120, (c) => {
    oval(c, 80, 92, 70, 20, "#7ab04a");
    oval(c, 80, 72, 54, 32, "#ffe08a");
    oval(c, 80, 62, 54, 28, "#ffd05a");
    for (let k = 0; k < 14; k++) oval(c, 40 + ((k * 37) % 84), 48 + ((k * 23) % 30), 4, 3, "#fff4c0", 2);
   }),
  bowl: () =>
   K.tex("fx_bowl", 220, 170, (c) => {
    blob(c, [[14, 70], [206, 70], [178, 138], [140, 158], [80, 158], [42, 138]], "#e85a4a", 7);
    oval(c, 110, 70, 96, 26, "#fff0d8", 7);
    [[62, 64, "#ffffff"], [98, 72, "#ffb0c4"], [134, 62, "#ffffff"], [164, 70, "#ffb0c4"], [112, 54, "#ffffff"], [80, 50, "#ffb0c4"]].forEach(([x, y, f]) => oval(c, x, y, 20, 17, f, 5));
    c.fillStyle = "#ffe9a8";
    c.font = "900 44px " + KAI;
    c.textAlign = "center";
    c.fillText("圓", 110, 134);
   }),
  moon: () =>
   K.tex("fx_moon", 320, 320, (c) => {
    oval(c, 160, 160, 146, 146, "#fff3b8", 8);
    [[110, 110, 26], [206, 130, 18], [150, 206, 32], [220, 210, 14], [92, 184, 14]].forEach(([x, y, r]) => oval(c, x, y, r, r * 0.86, "#f4dc8a", 0));
    oval(c, 128, 96, 40, 20, "rgba(255,255,255,.6)", 0, -0.6);
   }),
  book: () =>
   K.tex("fx_book", 420, 280, (c) => {
    blob(c, [[10, 40], [210, 58], [410, 40], [410, 262], [210, 274], [10, 262]], "#d8433b", 8);
    [0, 1].forEach((s) => {
     const x = s ? 214 : 26;
     blob(c, s ? [[212, 50], [300, 20], [394, 30], [394, 244], [300, 236], [212, 260]] : [[208, 50], [120, 20], [26, 30], [26, 244], [120, 236], [208, 260]], "#fff8e4", 6);
     c.fillStyle = s ? "#3a2a20" : "#d8433b";
     c.textAlign = "center";
     c.font = "900 92px " + KAI;
     c.fillText(s ? "忌" : "宜", x + 88, 128);
     for (let k = 0; k < 6; k++) ((c.fillStyle = "rgba(90,60,40,.45)"), c.fillRect(x + 22 + k * 24, 154, 7, 62));
    });
   }),
  tileFront: () =>
   K.tex("fx_tile", 128, 128, (c) => {
    c.fillStyle = "#c9583e";
    c.fillRect(0, 0, 128, 128);
    for (let i = 0; i < 16; i++) ((c.fillStyle = i % 2 ? "rgba(255,190,150,.35)" : "rgba(120,40,24,.28)"), c.fillRect(Math.random() * 110, Math.random() * 120, 10 + 30 * Math.random(), 3 + 5 * Math.random()));
    c.lineWidth = 12;
    c.strokeStyle = "#7a3020";
    c.strokeRect(0, 0, 128, 128);
   }),
 };

 // ---------------------------------------------------------------- 小工具
 const spr = (tex, w, h, pos, o) => {
  const m = K.P(tex, w, h, o || {});
  pos && m.position.copy(pos);
  K.scene().add(m);
  return m;
 };
 const kill = (...l) => l.forEach((m) => m && (m.parent && m.parent.remove(m), K.free(m)));
 const glow = (pos, s, col, life) => {
  const g = K.P(K.soft(), s, s, { add: 1, color: new THREE.Color(col).getHex(), order: 11 });
  g.position.copy(pos);
  K.j(g, life || 0.5, (st) => {
   const k = 1 - st.life / st.max;
   g.material.opacity = Math.sin(Math.min(1, k * 1.15) * PI) * 0.8;
   g.scale.setScalar(0.7 + 0.6 * k);
  });
 };
 // 一群小圖從天上飄下、從中心噴開、繞圈捲起
 const drift = (tex, n, c, o) => {
  for (let i = 0; i < n; i++) {
   const s = rnd(0.6, 1.2) * (o.size || 0.34),
    m = K.P(tex(i), s * (o.wide || 1), s, { order: 13 }),
    a = rnd(0, 6.28),
    r = rnd(0.1, 1) * (o.rad || 1.4),
    sp = rnd(4, 9) * (Math.random() < 0.5 ? -1 : 1),
    y0 = o.up ? c.y + rnd(1.6, 3) : c.y,
    dl = rnd(0, o.delay || 0.25),
    v = V(Math.cos(a) * (o.speed || 2), rnd(0.6, 1.4) * (o.speed || 2), Math.sin(a) * (o.speed || 2) * 0.5);
   m.position.set(c.x + Math.cos(a) * r, y0, c.z + Math.sin(a) * r * 0.5);
   m.material.opacity = 0;
   const life = (o.life || 0.9) + dl;
   K.j(m, life, (st, dt) => {
    const t = st.max - st.life - dl;
    if (t < 0) return;
    const k = t / (st.max - dl);
    if (o.up) ((m.position.y = y0 - (y0 - 0.1) * k * 1.05), (m.position.x += Math.sin(6 * k + a) * 0.012));
    else if (o.swirl) {
     const b = a + o.swirl * k * 2.6;
     m.position.set(c.x + Math.cos(b) * r * (0.7 + 0.6 * k), c.y - 0.6 + (i / n) * 1.8 + 0.7 * k, c.z + Math.sin(b) * r * 0.6);
    } else (m.position.addScaledVector(v, dt), (v.y -= 4.5 * dt));
    m.rotation.z += sp * dt;
    m.material.opacity = Math.min(1, 6 * k) * Math.min(1, 3.2 * (1 - k));
   });
  }
 };
 const season = (i) => [T.petal, T.leaf, T.maple, T.snow][i % 4]();
 // 刀光劈過去
 const cut = (f, ang, col, size, flip) => {
  const p = front(f, -0.3),
   s = (size || 1.5) * Math.max(1, f.sz / 2);
  [[1, col, 0.9], [0.86, "#ffffff", 1]].forEach(([q, c2, op], i) => {
   const m = K.P(T.slash(c2), s * q, s * q, { add: 1, order: 15 + i });
   m.position.copy(p).add(V(0, 0, 0.5 + 0.05 * i));
   m.rotation.set(0, flip ? PI : 0, ang);
   K.j(m, 0.34, (st) => {
    const k = 1 - st.life / st.max;
    m.rotation.z = ang - (flip ? -1 : 1) * (0.9 - 1.8 * eo(Math.min(1, 2.2 * k)));
    m.scale.setScalar(0.85 + 0.35 * k);
    m.material.opacity = op * (k < 0.4 ? 1 : (1 - k) / 0.6);
   });
  });
 };
 // 敵人正前方（大隻的怪物身體很厚，貼圖要放得更前面才不會插進身體裡）
 const front = (f, d) => {
  const p = K.fc(f);
  return p.add(K.cam().clone().sub(p).normalize().multiplyScalar(0.4 * f.sz + (d || 0)));
 };
 // 拍天空中的大東西：鏡頭拉遠、放低
 const sky = (x, z, d) => K.look(V(x, 1.9, z), d || 8.3, -1.7);
 const boom = (f, col, cols, s) => {
  const p = front(f, -0.2);
  K.flash(p, col, 0.4 + 0.2 * (s || 1));
  K.parts(p, { count: Math.round(16 + 12 * (s || 1)), colors: cols, speed: 3 + (s || 1), life: 0.6, size: 0.24, flare: !0 });
  K.shake(0.14 + 0.16 * (s || 1));
  Music.sfx("hit");
 };

 // ---------------------------------------------------------------- 太陽：會翻騰的大光球（不是貼圖，每一格即時算）
 // 一片面向鏡頭的方形，著色器畫出：滾動的火焰表面 → 白熱的中心 → 日冕與會流動的光芒；外面再加柔光、兩圈光環、繞行的光點
 let SUN_MAT = null;
 const sunOrb = (size, pos) => {
  SUN_MAT =
   SUN_MAT ||
   new THREE.ShaderMaterial({
    uniforms: { t: { value: 0 }, op: { value: 1 }, seed: { value: 0 } },
    vertexShader: "varying vec2 p; void main(){ p = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
    fragmentShader: `
     precision highp float;
     varying vec2 p; uniform float t, op, seed;
     float h(vec3 q){ q = fract(q * 0.3183099 + 0.1); q *= 17.0; return fract(q.x * q.y * q.z * (q.x + q.y + q.z)); }
     float n(vec3 x){ vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
      return mix(mix(mix(h(i), h(i + vec3(1,0,0)), f.x), mix(h(i + vec3(0,1,0)), h(i + vec3(1,1,0)), f.x), f.y),
                 mix(mix(h(i + vec3(0,0,1)), h(i + vec3(1,0,1)), f.x), mix(h(i + vec3(0,1,1)), h(i + vec3(1,1,1)), f.x), f.y), f.z); }
     float fbm(vec3 x){ float a = 0.5, s = 0.0; for (int i = 0; i < 5; i++) { s += a * n(x); x = x * 2.03 + 3.1; a *= 0.5; } return s; }
     void main(){
      float R = 0.40, r = length(p), d = r / R, a = atan(p.y, p.x);
      // 球面：自轉＋翻騰的火焰紋
      float z = sqrt(max(0.0, 1.0 - d * d)); vec3 q = vec3(p / R, z); float c = cos(t * 0.35), s = sin(t * 0.35); q.xz = mat2(c, -s, s, c) * q.xz;
      float w = fbm(q * 2.2 + vec3(0.0, t * 0.25, seed)); float f = fbm(q * 3.4 + 2.4 * w + vec3(t * 0.3, 0.0, seed));
      float v = smoothstep(0.28, 0.78, f);
      vec3 body = mix(vec3(0.95, 0.24, 0.02), vec3(1.0, 0.60, 0.07), smoothstep(0.0, 0.45, v)); body = mix(body, vec3(1.0, 0.90, 0.42), smoothstep(0.4, 0.8, v)); body = mix(body, vec3(1.0, 1.0, 0.92), smoothstep(0.78, 1.0, v));
      body = mix(body, vec3(1.0, 0.97, 0.78), 0.55 * pow(z, 3.0));                 // 中心白熱
      body += vec3(1.0, 0.72, 0.25) * pow(1.0 - z, 2.5) * 0.9;                      // 邊緣發亮
      // 日冕：貼著球面竄動的火舌＋往外流的長短光芒
      vec3 dir = vec3(cos(a), sin(a), 0.0);
      float tongue = fbm(dir * 3.2 + vec3(0.0, 0.0, t * 0.9 - d * 1.6)); float o = max(0.0, d - 1.0);
      float flame = smoothstep(0.0, 1.0, 1.0 - o / (0.10 + 0.62 * tongue * tongue));
      float ray = pow(n(dir * 7.0 + vec3(0.0, 0.0, t * 0.35)), 2.0) * 0.9 + pow(n(dir * 17.0 - vec3(0.0, 0.0, t * 0.5)), 3.0);
      float edge = smoothstep(1.0, 0.55, r);
      float glow = exp(-o * 2.6) * 0.75; float beams = ray * exp(-o * 1.25) * 0.95;
      vec3 cor = vec3(1.0, 0.55, 0.10) * flame * 1.1 + vec3(1.0, 0.72, 0.26) * glow + vec3(1.0, 0.86, 0.48) * beams;
      float ca = clamp(flame * 0.9 + glow * 0.55 + beams * 0.4, 0.0, 1.0);
      float m = smoothstep(1.015, 0.985, d);
      vec3 col = mix(cor * edge, body, m); float al = mix(ca * edge, 1.0, m);
      gl_FragColor = vec4(col * op, al * op);                                       // 預乘透明度：亮的地方疊加、暗的地方蓋住
     }`,
    transparent: !0,
    depthWrite: !1,
    blending: THREE.CustomBlending,
    blendSrc: THREE.OneFactor,
    blendDst: THREE.OneMinusSrcAlphaFactor,
   });
  const g = new THREE.Group(),
   m = SUN_MAT.clone(),
   t0 = performance.now(),
   disc = new THREE.Mesh(new THREE.PlaneGeometry(size / 0.4, size / 0.4), m),
   parts = [];
  m.uniforms.seed.value = rnd(0, 20);
  disc.renderOrder = 10;
  disc.onBeforeRender = () => (m.uniforms.t.value = (performance.now() - t0) / 1e3);
  g.add(disc);
  // 外圍柔光
  const halo = K.P(K.soft(), size * 4.6, size * 4.6, { add: 1, color: 0xffa030, order: 9 });
  halo.userData.o = 0.4;
  g.add(halo);
  parts.push(halo);
  // 兩圈傾斜的光環
  [[1.42, 1.15, 0xffe08a], [1.7, -0.95, 0xffb04a]].forEach(([r, tilt, col], i) => {
   const q = new THREE.Mesh(new THREE.TorusGeometry((size / 2) * r * 1.05, size * 0.012, 6, 72), new THREE.MeshBasicMaterial({ color: col, transparent: !0, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: !1, fog: !1 }));
   q.rotation.set(tilt, 0.25 * (i ? -1 : 1), 0);
   q.renderOrder = 11;
   q.userData.o = 0.85;
   g.add(q);
   parts.push(q);
  });
  // 繞著光環跑的光點
  const orb = [];
  for (let i = 0; i < 14; i++) {
   const q = K.P(K.spark(), size * 0.2, size * 0.2, { add: 1, color: i % 2 ? 0xffffff : 0xffe08a, order: 12 });
   q.userData.o = 1;
   g.add(q);
   parts.push(q);
   orb.push(q);
  }
  g.position.copy(pos);
  K.scene().add(g);
  // z＝轉動進度，op＝透明度
  g.userData.set = (z, op) => {
   m.uniforms.op.value = op;
   parts.forEach((q) => (q.material.opacity = q.userData.o * op));
   parts[1].rotation.z = 1.2 * z;
   parts[2].rotation.z = -1.5 * z;
   orb.forEach((q, i) => {
    const e = i % 2 ? 1.7 : 1.42,
     tl = i % 2 ? -0.95 : 1.15,
     a = (i / 14) * PI * 2 + (i % 2 ? -2.2 : 2.6) * z,
     r = (size / 2) * e * 1.05;
    q.position.set(Math.cos(a) * r, Math.sin(a) * r * Math.cos(tl), Math.sin(a) * r * Math.sin(tl));
    q.scale.setScalar(0.6 + 0.5 * Math.sin(9 * z + 2 * i));
   });
   halo.scale.setScalar(1 + 0.05 * Math.sin(8 * z));
  };
  g.userData.set(0, 1);
  return g;
 };

 // ---------------------------------------------------------------- 手上拿的東西（掛在手掌的骨頭上，跟著手動）
 const mat = (c, o) => new THREE.MeshLambertMaterial(Object.assign({ color: new THREE.Color(c).convertSRGBToLinear() }, o || {}));
 const MAKE = {
  pen: () => {
   const g = new THREE.Group(),
    add = (geo, c, y) => {
     const m = new THREE.Mesh(geo, mat(c));
     m.position.y = y;
     g.add(m);
    };
   add(new THREE.CylinderGeometry(0.05, 0.05, 0.42, 10), "#2a3a6a", 0.1);
   add(new THREE.CylinderGeometry(0.056, 0.056, 0.05, 10), "#ffd24a", -0.1);
   add(new THREE.CylinderGeometry(0.044, 0.04, 0.16, 10), "#3a2a20", -0.2);
   add(new THREE.CylinderGeometry(0.036, 0.004, 0.2, 8), "#ffd24a", -0.37);
   add(new THREE.SphereGeometry(0.05, 8, 6), "#ffd24a", 0.31);
   return g;
  },
  // 山刀：刀身順著拳頭往前
  knife: () => {
   const g = new THREE.Group(),
    s = new THREE.Shape();
   s.moveTo(0, -0.03);
   s.lineTo(0.46, -0.05);
   s.quadraticCurveTo(0.62, -0.02, 0.66, 0.07);
   s.lineTo(0, 0.045);
   s.closePath();
   const blade = new THREE.Mesh(new THREE.ExtrudeGeometry(s, { depth: 0.018, bevelEnabled: !1 }), mat("#dfe8ee", { emissive: 0x30383c }));
   blade.rotation.y = -PI / 2;
   blade.position.set(0.009, 0, 0.1);
   const h = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.036, 0.22, 8), mat("#7a4a28"));
   h.rotation.x = PI / 2;
   const r = new THREE.Mesh(new THREE.TorusGeometry(0.036, 0.012, 6, 12), mat("#c43c3c"));
   r.position.z = 0.1;
   g.add(blade, h, r);
   return g;
  },
  // 弓：手臂往前伸時，弓身上下直立、弓背朝前、弦在自己這一側
  bow: () => {
   const g = new THREE.Group(),
    geo = new THREE.TorusGeometry(0.42, 0.028, 6, 22, PI * 0.86);
   geo.rotateZ(-PI / 2 - PI * 0.43);
   geo.rotateY(PI / 2);
   geo.translate(0, 0.42, 0);
   const st = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.82, 4), new THREE.MeshBasicMaterial({ color: 0xfff4d8 })),
    gr = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.16, 8), mat("#c43c3c"));
   st.rotation.x = gr.rotation.x = PI / 2;
   st.position.y = 0.33;
   g.add(new THREE.Mesh(geo, mat("#8a5a30")), st, gr);
   return g;
  },
 };
 const hold = (h, side, m, s) => {
  const p = h.m.userData.parts;
  if (!p || !p.fore || !p.prop) return () => {};
  p.fore[side].add(m);
  m.position.copy(p.prop[side].position);
  m.scale.setScalar(s || 1);
  return () => (p.fore[side].remove(m), K.free(m));
 };
 const act = (h, a) => ((h.n = (h.n || 0) + 1), (h.act = a + "#" + h.n));

 // ---------------------------------------------------------------- 位置、移動
 const near = (f) => f.g.position.clone().add(V(0.5 * f.sz + 0.62, 0, 0.2));
 const go = (h, to, t, jump, spin, trail) => {
  const a = h.g.position.clone();
  Music.sfx("dash");
  return K.b(t, (k) => {
   h.g.position.lerpVectors(a, to, eo(k));
   h.m.position.y = Math.sin(k * PI) * (jump || 0.25);
   spin && (h.g.rotation.y = spin * PI * 2 * k);
   k >= 1 && ((h.g.rotation.y = 0), (h.m.position.y = 0));
   trail && Math.random() < 0.7 && K.parts(h.g.position.clone().add(V(0, 0.7 + h.m.position.y, 0)), { count: 3, colors: trail, speed: 0.7, gravity: -0.4, life: 0.35, size: 0.2 });
  });
 };
 // 跳起來停在半空，再往下
 const leap = (h, y, t) => K.b(t, (k) => (h.m.position.y = y * eo(k)));
 const drop = (h, t) => {
  const y = h.m.position.y;
  return K.b(t, (k) => (h.m.position.y = y * (1 - ei(k))));
 };
 const spinOn = (h, turns, t, fn) =>
  K.b(t, (k) => {
   h.g.rotation.y = k >= 1 ? 0 : turns * PI * 2 * k;
   fn && fn(k);
  });
 const squash = (h, t) => K.b(t, (k) => (h.m.scale.y = h.s0 * (1 - 0.28 * Math.sin(k * PI))));

 // ================================================================ 普通攻擊
 const BASIC = {
  // 知時：鋼筆
  me: async ({ h, f, tier, hit, clean }) => {
   clean.push(hold(h, 1, MAKE.pen(), 1.15));
   const c = front(f, -0.3),
    dots = ["#2a2438", "#3a3458", "#ffd24a"];
   if (tier < 2) {
    // 鋼筆點擊：一點入魂；筆尖連擊：連點四下
    act(h, "wind");
    await U(0.22);
    await go(h, near(f), 0.26, 0.25, 0, ["#ffe9a8", "#ffffff"]);
    const n = tier ? 4 : 1;
    for (let i = 0; i < n; i++) {
     act(h, "thrust");
     await U(tier ? 0.07 : 0.1);
     const p = c.clone().add(V(0, 0, 0)).add(tier ? V([-0.3, 0.28, -0.1, 0.1][i], [0.3, 0.12, -0.28, 0.02][i], 0.4) : V(0, 0, 0.4)),
      d = spr(K.ring(), 0.3, 0.3, p, { color: 0x2a2438, order: 15 });
     K.j(d, 0.3, (st) => {
      const k = 1 - st.life / st.max;
      d.scale.setScalar(1 + (tier ? 3 : 6) * eo(k));
      d.material.opacity = 1 - k;
     });
     K.debris(p, dots, tier ? 7 : 14, 2.8);
     K.flash(p, "#ffe88a", tier ? 0.7 : 1.1);
     Music.sfx("hit");
     i < n - 1 && (await U(0.09));
    }
   } else if (2 === tier) {
    // 墨痕迴旋：邊轉邊畫出一圈墨痕
    act(h, "wind");
    await go(h, near(f), 0.28, 0.7, 1, ["#5a5478", "#ffe9a8"]);
    const rs = [0, 1, 2].map((i) => {
     const r = spr(T.enso(i % 2 ? "#ffd24a" : "#2a2438"), 2.7 - 0.4 * i, 2.7 - 0.4 * i, V(c.x, 0.5 + 0.5 * i, c.z), { order: 13 });
     r.rotation.x = -1.15;
     return r;
    });
    act(h, "spin");
    await spinOn(h, 2, 0.6, (k) => {
     rs.forEach((r, i) => {
      r.rotation.z = (i % 2 ? 1 : -1) * k * 9;
      r.scale.setScalar(0.3 + 0.95 * eo(Math.min(1, 1.6 * k - 0.2 * i > 0 ? 1.6 * k - 0.2 * i : 0)));
      r.material.opacity = k < 0.75 ? 1 : (1 - k) / 0.25;
     });
     Math.random() < 0.5 && K.debris(c, dots, 2, 2.6);
    });
    kill(...rs);
    act(h, "slash");
   } else {
    // 四時流光筆：春夏秋冬四筆，一季一色
    act(h, "wind");
    K.aura(h.g.position, "#ffe9a8", 3);
    await leap(h, 0.85, 0.26);
    const a = h.g.position.clone(),
     b = near(f);
    act(h, "thrust");
    await K.b(0.2, (k) => (h.g.position.lerpVectors(a, b, k), (h.m.position.y = 0.85 * (1 - k))));
    for (let i = 0; i < 4; i++) {
     act(h, i % 2 ? "slashup" : "slash");
     const s = spr(T.brush(SC[i]), 3.1, 0.8, front(f, 0.04 * i), { order: 15 });
     s.rotation.z = [0.7, -0.6, 0.12, 1.45][i];
     K.j(s, 0.62, (st) => {
      const k = 1 - st.life / st.max;
      s.scale.x = eo(Math.min(1, 3 * k));
      s.material.opacity = k < 0.6 ? 1 : (1 - k) / 0.4;
     });
     drift(() => season(i), 8, c, { speed: 2.6, size: 0.3 });
     Music.sfx("hit");
     await U(0.13);
    }
    K.white(0.45);
   }
   boom(f, "#ffe88a", ["#2a2438", "#ffd24a", "#ffffff"], 0.8 + 0.4 * tier);
   await hit();
  },
  // 瓦旦：山刀
  wadan: async ({ h, f, tier, hit, clean }) => {
   const c = K.fc(f),
    G = ["#bfe7a0", "#7ce07a", "#ffffff"];
   clean.push(hold(h, 1, MAKE.knife(), 1.2));
   act(h, "wind");
   if (3 === tier) {
    // 祖靈山嵐擊：山嵐湧起，祖靈的眼睛在身後睜開，一刀劈下
    K.aura(h.g.position, "#bfe7a0", 3);
    const e = spr(T.eye(), 3, 1.9, h.g.position.clone().add(V(-0.1, 1.55, -0.9)), { order: 10 });
    for (let i = 0; i < 12; i++) {
     const m = K.P(K.soft(), 1.8, 1.1, { color: 0xe8f6ee, order: 12 });
     m.position.set(h.g.position.x + rnd(-1, 1), rnd(0.1, 0.8), h.g.position.z + rnd(-0.6, 0.8));
     const v = rnd(1.4, 3.6);
     K.j(m, 1.4, (st, dt) => {
      m.position.x -= v * dt;
      m.material.opacity = 0.55 * Math.sin((1 - st.life / st.max) * PI);
     });
    }
    await K.b(0.45, (k) => (e.scale.set(1, Math.max(0.03, back(k)), 1), (h.m.position.y = 0.6 * eo(k))));
    const a = h.g.position.clone(),
     b = near(f);
    act(h, "slash");
    await K.b(0.18, (k) => (h.g.position.lerpVectors(a, b, k), (h.m.position.y = 0.6 * (1 - ei(k)))));
    K.j(e, 0.3, (st) => (e.material.opacity = st.life / st.max));
    cut(f, 0.2, "#c4a6ff", 3.4);
    cut(f, -0.5, "#7ce07a", 2.8, 1);
    K.pillar(f.g.position, "#d8ffe0", 5, 0.7);
    K.white(0.5);
   } else if (2 === tier) {
    // 山風迴旋：帶著落葉的旋風
    await go(h, near(f), 0.28, 0.6, 1, G);
    act(h, "spin");
    drift(T.leaf, 26, V(c.x, c.y, c.z), { swirl: 4, rad: 1.5, size: 0.36, life: 0.85 });
    let n = 0;
    await spinOn(h, 3, 0.62, (k) => k > n / 3 && (n++, cut(f, rnd(-0.4, 0.4), "#bfe7a0", 2, n % 2), Music.sfx("hit")));
    act(h, "slash");
   } else {
    // 山刀揮砍：一刀；獵人連擊：左右交叉三刀
    await U(0.16);
    await go(h, near(f), 0.24, 0.25, 0, G);
    const n = tier ? 3 : 1;
    for (let i = 0; i < n; i++) {
     act(h, i % 2 ? "slashup" : "slash");
     await U(0.07);
     cut(f, [0.1, 0.6, -0.1][i], "#bfe7a0", tier ? 1.9 : 2.3, i % 2);
     K.parts(c, { count: 8, colors: G, speed: 2.4, life: 0.4, size: 0.2 });
     i < n - 1 && (Music.sfx("hit"), await U(0.13));
    }
   }
   boom(f, "#bfe7a0", G, 0.8 + 0.4 * tier);
   await hit();
  },
  // 簷簷：屋簷、瓦片、紅磚、騎樓
  yan: async ({ h, f, tier, hit, clean }) => {
   const c = K.fc(f),
    R = ["#c9583e", "#e8a87a", "#8a4a34"];
   if (0 === tier) {
    // 屋簷撞擊：整片屋簷跳到半空，壓下來
    await squash(h, 0.22);
    const a = h.g.position.clone(),
     b = near(f).add(V(-0.5, 0, 0));
    Music.sfx("dash");
    await K.b(0.34, (k) => (h.g.position.lerpVectors(a, b, eo(k)), (h.m.position.y = 1.35 * Math.sin((k * PI) / 2)), (h.m.rotation.z = 0.5 * k)));
    await K.b(0.12, (k) => ((h.m.position.y = 1.35 - 0.8 * ei(k)), (h.m.rotation.z = 0.5 * (1 - k))));
    K.debris(c, R, 18, 3.6);
    K.gring(f.g.position, "#f0b090", 3);
   } else if (1 === tier) {
    // 瓦片連打：瓦片一片一片射出去
    await go(h, near(f).add(V(0.9, 0, 0)), 0.26, 0.4, 0, R);
    for (let i = 0; i < 5; i++) {
     const t = K.b(0.06, (k) => (h.m.rotation.z = 0.3 * Math.sin(k * PI)));
     throwTile(h.g.position.clone().add(V(-0.2, 0.7, 0.2)), c.clone().add(V(rnd(-0.3, 0.3), rnd(-0.4, 0.5), 0.2)), 0.2);
     await t;
     await U(0.08);
    }
    await U(0.12);
   } else if (2 === tier) {
    // 紅磚迴旋：紅磚圍成一圈一起轉
    await go(h, near(f), 0.28, 0.6, 1, R);
    const g = new THREE.Group();
    for (let i = 0; i < 12; i++) {
     const m = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.18, 0.2), new THREE.MeshLambertMaterial({ map: T.tileFront() }));
     m.userData.a = (i / 12) * PI * 2;
     g.add(m);
    }
    g.position.set(c.x, 0, c.z);
    K.scene().add(g);
    await spinOn(h, 3, 0.7, (k) => {
     g.children.forEach((m, i) => {
      const a = m.userData.a + 12 * k,
       r = 1.9 - 1.3 * ei(k);
      m.position.set(Math.cos(a) * r, 0.4 + (i % 3) * 0.45, Math.sin(a) * r * 0.8);
      m.rotation.y = -a;
     });
     Math.random() < 0.3 && Music.sfx("hit");
    });
    kill(g);
    K.debris(c, R, 26, 4.4);
   } else {
    // 百年騎樓擊：整棟老街屋從天而降
    K.aura(h.g.position, "#f0b090", 3);
    await squash(h, 0.25);
    await K.b(0.25, (k) => (h.m.position.y = 1.1 * eo(k)));
    const b = house(2.8);
    b.position.set(f.g.position.x, 6, f.g.position.z - 0.5);
    K.scene().add(b);
    const a = h.g.position.clone(),
     q = near(f);
    await K.b(0.26, (k) => ((b.position.y = 6 * (1 - ei(k))), h.g.position.lerpVectors(a, q, k), (h.m.position.y = 1.1 * (1 - ei(k)))));
    K.debris(c, R, 34, 5);
    K.gring(f.g.position, "#f0b090", 5);
    K.shake(0.8);
    K.white(0.4);
    U(0.35).then(() => fade(b, 0.45)).then(() => kill(b));
   }
   boom(f, "#f0b090", R.concat(["#fff3a0"]), 0.9 + 0.4 * tier);
   await hit();
   h.m.rotation.z = 0;
  },
  // 小曆：書頁、日曆、節氣
  li: async ({ h, f, tier, hit }) => {
   const c = K.fc(f),
    G = ["#fff8e4", "#ffd6a0", "#d8433b"];
   if (tier < 2) {
    // 紙頁拍擊：一大張紙拍下去；日曆連翻：一天一頁連續翻打
    await go(h, near(f).add(V(0.5, 0, 0)), 0.3, 0.7, tier ? 1 : 0, G);
    act(h, "attack");
    const n = tier ? 6 : 1;
    for (let i = 0; i < n; i++) {
     const s = tier ? 1 : 1.9,
      m = spr(T.page(i + 1), 0.76 * s, s, c, { order: 15 }),
      sd = i % 2 ? -1 : 1,
      z0 = 0.36 * f.sz + 0.1;
     m.geometry.translate(0, tier ? 0 : 0.5 * s, 0);
     await K.b(tier ? 0.1 : 0.2, (k) => {
      m.position.copy(c).add(V(sd * (1 - k) * 0.9, tier ? rnd(-0.02, 0.02) : -0.5, z0 + 0.5 * (1 - k)));
      m.rotation.set(tier ? 0 : -1.2 * ei(k) + 0.3, 0, sd * (1.4 * (1 - k)));
     });
     const v = V(sd * -2, 1.6, 0.6);
     K.j(m, 0.5, (st, dt) => (m.position.addScaledVector(v, dt), (v.y -= 6 * dt), (m.rotation.z += 7 * dt), (m.material.opacity = st.life / st.max)));
     Music.sfx("hit");
     K.parts(c, { count: 6, colors: G, speed: 2, life: 0.35, size: 0.18 });
    }
   } else {
    // 節氣迴旋：八個節氣繞著敵人轉；二十四節氣舞：二十四節氣全部到齊
    const n = 3 === tier ? 24 : 8,
     g = new THREE.Group();
    await go(h, near(f).add(V(0.4, 0, 0)), 0.3, 0.9, 1, G);
    act(h, "raise");
    for (let i = 0; i < n; i++) {
     const m = K.P(T.glyph(TERMS[3 === tier ? i : i * 3], ["#c4507a", "#2f8a4a", "#c8641e", "#2a6a9a"][Math.floor((3 === tier ? i : i * 3) / 6)]), 0.66, 0.36, { order: 14 });
     m.userData.a = (i / n) * PI * 2;
     g.add(m);
    }
    g.position.set(c.x, 0, c.z);
    K.scene().add(g);
    3 === tier && K.circle(f.g.position, "#ffd6a0", 4.4, 1.3);
    await spinOn(h, 3, 3 === tier ? 1.05 : 0.75, (k) => {
     const r = 1.9 * back(Math.min(1, 3 * k)) * (k > 0.8 ? 1 - ei((k - 0.8) / 0.2) : 1);
     g.children.forEach((m, i) => {
      const a = m.userData.a + 5 * k;
      m.position.set(Math.cos(a) * r, c.y + (3 === tier ? 0.55 * ((i % 3) - 1) : 0.2 * Math.sin(2 * a)), Math.sin(a) * r * 0.7);
     });
     h.m.position.y = 0.5 * Math.sin(k * PI);
    });
    kill(g);
    for (let i = 0; i < 4; i++) drift(() => season(i), 2 + 2 * tier, c, { speed: 3, size: 0.32 });
    3 === tier && K.white(0.5);
   }
   act(h, "attack");
   boom(f, "#ffd6a0", G, 0.8 + 0.4 * tier);
   await hit();
  },
  // 燈燈：燈籠
  deng: async ({ h, f, tier, hit, clean }) => {
   clean.push(lampGlow(h));
   const c = K.fc(f),
    G = ["#ff6a4a", "#ffd24a", "#fff2a8"];
   act(h, "wind");
   if (3 === tier) {
    // 千燈流星：燈籠像流星雨一樣落下
    K.aura(h.g.position, "#ffc070", 3);
    await leap(h, 0.5, 0.25);
    act(h, "raise");
    const l = [];
    for (let i = 0; i < 18; i++) {
     const m = lamp(i, 0.8),
      to = c.clone().add(V(rnd(-0.7, 0.7), rnd(-0.5, 0.7), rnd(-0.2, 0.5))),
      fr = to.clone().add(V(rnd(1.6, 3.2), rnd(2.2, 3.2), rnd(-0.6, 0.4)));
     m.position.copy(fr);
     m.visible = !1;
     K.scene().add(m);
     l.push(
      U(0.055 * i).then(() => {
       m.visible = !0;
       return K.b(0.42, (k) => {
        m.position.lerpVectors(fr, to, ei(k));
        m.scale.setScalar(Math.min(1, 0.3 + 4 * k));
        K.parts(m.position, { count: 2, colors: G, speed: 0.4, gravity: 0, life: 0.35, size: 0.22 });
        k >= 1 && (kill(m), K.flash(to, pick(G), 0.6), i % 3 || Music.sfx("hit"), K.shake(0.12));
       });
      }),
     );
    }
    await Promise.all(l);
    await drop(h, 0.15);
    K.white(0.45);
   } else {
    await go(h, near(f), 0.26, 2 === tier ? 0.6 : 0.25, 2 === tier ? 1 : 0, G);
    if (2 === tier) {
     // 花燈迴旋：五種花燈圍著轉
     const g = new THREE.Group();
     for (let i = 0; i < 10; i++) g.add(lamp(i, 0.6));
     g.position.set(c.x, 0, c.z);
     K.scene().add(g);
     act(h, "spin");
     await spinOn(h, 3, 0.75, (k) =>
      g.children.forEach((m, i) => {
       const a = (i / 10) * PI * 2 + 10 * k,
        r = 1.8 - 1.2 * ei(k);
       m.position.set(Math.cos(a) * r, c.y + 0.3 * Math.sin(a * 2), Math.sin(a) * r * 0.7);
      }),
     );
     kill(g);
    } else {
     // 燈籠敲擊：用手上的燈籠敲；燈火連擊：敲出三團燈火
     const n = tier ? 3 : 1;
     for (let i = 0; i < n; i++) {
      act(h, i % 2 ? "slashup" : "slash");
      await U(0.09);
      const p = c.clone().add(V((i - (n - 1) / 2) * 0.45, 0.25 - 0.2 * i, 0.4));
      glow(p, 1.7, "#ff8a30", 0.35);
      K.parts(p, { count: 20, colors: G, speed: 2.4, gravity: 2.4, life: 0.6, size: 0.3 });
      i < n - 1 && (K.flash(p, "#ff8a3a", 0.8), Music.sfx("hit"), await U(0.12));
     }
    }
    act(h, "slash");
   }
   boom(f, "#ffc070", G, 0.8 + 0.4 * tier);
   await hit();
  },
 };

 // 燈燈手上那盞燈籠發亮
 function lampGlow(h) {
  const p = h.m.userData.parts;
  if (!p || !p.prop) return () => {};
  const a = K.P(K.soft(), 0.9, 0.9, { add: 1, color: 0xff8a2a, order: 12 });
  a.position.set(0, -0.22, 0.12);
  p.prop[1].add(a);
  return () => (p.prop[1].remove(a), K.free(a));
 }
 // 共用的東西：瓦片、老街屋、燈籠
 function throwTile(a, b, t) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.46, 10, 1, !0, 0, PI * 0.8), new THREE.MeshLambertMaterial({ map: T.tileFront(), side: THREE.DoubleSide }));
  m.position.copy(a);
  K.scene().add(m);
  return K.b(t, (k) => {
   m.position.lerpVectors(a, b, k);
   m.position.y += 0.4 * Math.sin(k * PI);
   m.rotation.set(9 * k, 5 * k, 14 * k);
   k >= 1 && (kill(m), K.debris(b, ["#c9583e", "#e8a87a", "#8a4a34"], 7, 2.8), K.flash(b, "#ff9a5a", 0.6), Music.sfx("hit"));
  });
 }
 function house(w) {
  const b = window.Models3D && Models3D.hasBldg("qilou") ? Models3D.buildBldg("qilou", w) : null;
  if (b) {
   const g = new THREE.Group();
   b.traverse((o) => o.isMesh && ((o.material = o.material.clone()), (o.castShadow = o.receiveShadow = !1)));
   g.add(b);
   return g;
  }
  const g = new THREE.Group(),
   m = new THREE.MeshLambertMaterial({ map: T.tileFront() });
  [-1, 1].forEach((s) => {
   const p = new THREE.Mesh(new THREE.BoxGeometry(0.24, 1.6, 0.24), m);
   p.position.set(s * w * 0.4, 0.8, 0);
   g.add(p);
  });
  const r = new THREE.Mesh(new THREE.BoxGeometry(w, 0.5, 1), m);
  r.position.y = 1.8;
  g.add(r);
  return g;
 }
 function fade(o, t) {
  const l = [];
  o.traverse((m) => m.isMesh && l.push(m.material));
  l.forEach((m) => (m.transparent = !0));
  return K.b(t, (k) => l.forEach((m) => (m.opacity = 1 - k)));
 }
 function lamp(i, s) {
  const g = new THREE.Group(),
   a = K.P(K.soft(), 1.9 * s, 1.9 * s, { add: 1, color: [0xff7a3a, 0xffe0a0, 0x7ac8ff, 0xffc83a, 0xff9ec4][i % 5], order: 12 }),
   b = K.P(T.lantern(i % 5), s, 1.17 * s, { order: 13 });
  a.material.opacity = 0.7;
  g.add(a, b);
  return g;
 }
 // 在空中用筆寫出一個字（一邊寫一邊顯現）
 async function writeChar(ch, col, pos, size, t) {
  const cv = document.createElement("canvas");
  cv.width = cv.height = 192;
  const c = cv.getContext("2d"),
   tex = new THREE.CanvasTexture(cv);
  tex.encoding = THREE.sRGBEncoding;
  const m = spr(tex, size, size, pos, { order: 16 });
  const draw = (k) => {
   c.globalCompositeOperation = "source-over";
   c.clearRect(0, 0, 192, 192);
   c.font = "900 158px " + KAI;
   c.textAlign = "center";
   c.textBaseline = "middle";
   c.lineJoin = "round";
   c.lineWidth = 18;
   c.strokeStyle = "rgba(255,246,214,.96)";
   c.strokeText(ch, 96, 102);
   c.fillStyle = col;
   c.fillText(ch, 96, 102);
   if (k < 1) {
    c.globalCompositeOperation = "destination-out";
    const y = -40 + 270 * k;
    c.beginPath();
    c.moveTo(-10, y + 46);
    c.lineTo(202, y - 46);
    c.lineTo(202, 260);
    c.lineTo(-10, 260);
    c.fill();
   }
   tex.needsUpdate = !0;
  };
  Music.sfx("magic");
  await K.b(t, (k) => {
   draw(k);
   K.parts(pos.clone().add(V((((k * 6) % 1) - 0.5) * size * 0.8, (0.5 - k) * size * 0.9, 0.1)), { count: 2, colors: ["#ffe88a", "#ffffff", "#2a2438"], speed: 0.6, gravity: -1.5, life: 0.35, size: 0.18 });
  });
  draw(1);
  return m;
 }

 // ================================================================ 技能
 const SKILL = {
  // 知識之筆／真知之筆／明理之筆／四時真言筆：在空中寫字，字飛過去打中敵人
  ink: async ({ h, fs, tier, clean }) => {
   clean.push(hold(h, 1, MAKE.pen(), 1.25));
   const f = fs[0],
    c = K.fc(f),
    chs = ["知", "真知", "明理", "春夏秋冬"][tier].split(""),
    size = 3 === tier ? 0.8 : 1.05,
    o = h.g.position.clone().add(V(-0.75 - 0.42 * size * chs.length, 3 === tier ? 2 : 1.75, 0.3)),
    ms = [];
   K.look(h.g.position.clone().add(V(-0.35 - 0.3 * chs.length * size, 1.15, 0)), 5 + 0.25 * chs.length);
   for (let i = 0; i < chs.length; i++) {
    act(h, "write");
    ms.push(await writeChar(chs[i], 3 === tier ? ["#c4507a", "#2f8a4a", "#c8641e", "#2a6a9a"][i] : "#2a2438", o.clone().add(V((i - (chs.length - 1) / 2) * size * 0.92 - 0.2, 3 === tier ? 0.25 * Math.sin(i * 2) : 0, 0)), size, 1 === chs.length ? 0.55 : 3 === tier ? 0.24 : 0.36));
   }
   act(h, "thrust");
   K.duo(h, f);
   await Promise.all(
    ms.map((m, i) =>
     U(0.11 * i).then(() => {
      const a = m.position.clone(),
       b = front(f, 0.1);
      Music.sfx("dash");
      return K.b(0.3, (k) => {
       m.position.lerpVectors(a, b, ei(k));
       m.position.y += 0.5 * Math.sin(k * PI);
       m.scale.setScalar(1 + 0.25 * k);
       K.parts(m.position, { count: 2, colors: ["#2a2438", "#ffe88a"], speed: 0.5, gravity: 0, life: 0.3, size: 0.22 });
       if (k >= 1) {
        K.j(m, 0.3, (st) => ((m.material.opacity = st.life / st.max), m.scale.multiplyScalar(1.05)));
        K.debris(b, ["#2a2438", "#3a3458", "#ffd24a"], 12, 3.4);
        boom(f, 3 === tier ? SC[i] : "#ffe88a", ["#2a2438", "#ffe88a", "#ffffff"], 0.8);
        3 === tier && drift(() => season(i), 8, c, { speed: 2.8 });
       }
      });
     }),
    ),
   );
   if (3 === tier) {
    // 最後蓋上一個大大的「真」
    const s = spr(T.glyph("真", "#d8433b"), 1.7, 1.86, front(f, 0.2).add(V(0, 2, 0)), { order: 17 }),
     y0 = s.position.y - 2;
    await K.b(0.18, (k) => ((s.position.y = y0 + 2 * (1 - ei(k))), s.scale.setScalar(1.6 - 0.6 * k)));
    K.j(s, 0.5, (st) => (s.material.opacity = Math.min(1, (2 * st.life) / st.max)));
    K.white(0.5);
    boom(f, "#ff8a7a", ["#d8433b", "#ffe88a", "#ffffff"], 2);
   }
  },
  // 四季輪轉：寫著春夏秋冬的大輪子轉一圈，花、葉、楓、雪依序落下
  seasons: async ({ h, fs, tier }) => {
   act(h, "raise");
   const c = K.mid(fs),
    s = 2.4 + 0.25 * tier,
    p = V(c.x, 2.6 + 0.04 * tier, c.z - 1.6),
    w = [spr(T.wheel(), s, s, p, { order: 10 })];
   tier >= 2 && w.push(spr(K.ring(), s * 1.2, s * 1.2, p.clone().add(V(0, 0, -0.1)), { color: 0xffe9a8, order: 9 }));
   3 === tier && w.push(spr(K.ring(), s * 1.36, s * 1.36, p.clone().add(V(0, 0, -0.12)), { color: 0xffffff, order: 9 }));
   sky(c.x + 0.4, c.z);
   Music.sfx("magic");
   // 輪到哪一季，那一季的字就轉到正下方（最靠近敵人）
   w[0].rotation.z = -0.75 * PI;
   await K.b(0.25, (k) => w.forEach((m) => m.scale.setScalar(Math.max(0.01, back(k)))));
   for (let q = 0; q < 4; q++) {
    fs.forEach((f) => drift(() => season(q), 6 + 4 * tier, V(f.g.position.x, 0, f.g.position.z + 0.3), { up: 1, rad: 1.1, life: 0.75, size: 0.36 }));
    q && Music.sfx("dash");
    await K.b(0.26, (k) => w.forEach((m, i) => (m.rotation.z = i ? -0.6 * (q + k) : -0.75 * PI + (q + eo(Math.min(1, 1.6 * k))) * (PI / 2))));
    fs.forEach((f) => K.flash(K.fc(f), SC[q], 0.6 + 0.15 * tier));
    K.shake(0.12);
   }
   K.b(0.25, (k) => w.forEach((m) => ((m.material.opacity = 1 - k), m.scale.setScalar(1 + 0.4 * k)))).then(() => kill(...w));
   fs.forEach((f, i) => boom(f, SC[i % 4], SC, 1 + 0.3 * tier));
   tier >= 2 && K.white(0.4);
  },
  // 尊重之歌：張開雙手唱歌，五線譜帶著音符飄向敵人；階數越高，一起唱的人越多
  respect: async ({ h, fs, tier }) => {
   act(h, "sing");
   const a = h.g.position.clone().add(V(-0.35, 1.3, 0.3)),
    b = K.mid(fs),
    n = 5,
    g = new THREE.Group();
   K.all(fs.concat([h]), 1);
   const at = (k, i) => V(a.x + (b.x - a.x) * k, a.y + (b.y - a.y + 0.2) * k + 0.45 * Math.sin(k * 7) + (i - 2) * 0.13, a.z + (b.z + 0.5 - a.z) * k);
   for (let i = 0; i < n; i++) {
    const pts = [];
    for (let k = 0; k <= 24; k++) pts.push(at(k / 24, i));
    const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.032, 5, !1), new THREE.MeshBasicMaterial({ color: 0xfff0b8, transparent: !0, fog: !1 }));
    m.geometry.setDrawRange(0, 0);
    m.userData.n = m.geometry.index.count;
    g.add(m);
   }
   K.scene().add(g);
   Music.sfx("magic");
   const notes = 8 + 5 * tier;
   for (let i = 0; i < notes; i++) {
    const m = spr(T.note(i), 0.6, 0.75, a, { order: 14 }),
     r = (i % 5) - 0;
    m.visible = !1;
    U(0.08 + 0.07 * i).then(() => {
     m.visible = !0;
     K.b(0.7, (k) => (m.position.copy(at(k, r)), (m.position.z += 0.1), (m.rotation.z = 0.3 * Math.sin(12 * k)), m.scale.setScalar(0.6 + 0.7 * k), k >= 1 && (kill(m), K.flash(at(1, r), "#c4a6ff", 0.4))));
    });
   }
   // 和鳴、千願、萬島同聲：隊友也跟著唱，光圈一圈圈傳出去
   tier && K.party().forEach((q) => q !== h && act(q, "sing"));
   for (let i = 0; i <= tier; i++) U(0.2 * i).then(() => K.gring(h.g.position, ["#ffd87a", "#c4a6ff", "#8ad8ff", "#ff9ec4"][i], 4 + 2 * i));
   await K.b(0.75 + 0.06 * notes, (k) => g.children.forEach((m, i) => m.geometry.setDrawRange(0, 3 * Math.floor((m.userData.n * Math.min(1, 2.2 * k)) / 3))));
   K.b(0.3, (k) => g.children.forEach((m) => (m.material.opacity = 1 - k))).then(() => kill(g));
   fs.forEach((f) => {
    glow(K.fc(f), 3.2, "#c4a6ff", 0.6);
    boom(f, "#c4a6ff", ["#c4a6ff", "#ffd87a", "#ffffff"], 1 + 0.25 * tier);
   });
   K.party().forEach((q) => q !== h && q.act && String(q.act).startsWith("sing") && (q.act = null));
  },
  // 山林之箭：拉弓→放箭。疾風之箭三連射、雲豹之箭雲豹一起衝、祖靈破曉箭日出時射出大箭
  arrow: async ({ h, fs, tier, clean }) => {
   const f = fs[0],
    c = K.fc(f);
   clean.push(hold(h, 0, MAKE.bow(), 1.25));
   let sun;
   if (3 === tier) {
    sun = sunOrb(2.3, V(h.g.position.x - 0.9, -1.5, h.g.position.z - 1.5));
    K.look(V(h.g.position.x - 0.7, 1.55, h.g.position.z), 5.6, -1.5);
    K.b(0.7, (k) => (sun.position.y = -1.5 + 3.75 * eo(k)));
    K.b(2.4, (k) => sun.parent && !sun.userData.off && sun.userData.set(2.4 * k, 1));
   }
   const n = [1, 3, 1, 1][tier];
   for (let i = 0; i < n; i++) {
    act(h, "bow");
    Music.sfx("charge");
    const t = (3 === tier ? 0.75 : 0.5) - 0.13 * i;
    const hp = () => h.g.position.clone().add(V(-0.52, 1.02, 0.12));
    const a = hp(),
     s = 3 === tier ? 1.5 : 2 === tier ? 1.15 : 0.95,
     g = new THREE.Group(),
     sh = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.95, 6), mat("#a8703a")),
     tip = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.18, 6), mat(3 === tier ? "#ffd24a" : "#cfd8dc", { emissive: 3 === tier ? 0x7a5a10 : 0x202428 })),
     dir = c.clone().sub(a).normalize();
    sh.rotation.z = tip.rotation.z = PI / 2;
    tip.rotation.z = -PI / 2;
    tip.position.x = 0.55;
    g.add(sh, tip);
    [-1, 0, 1].forEach((q) => {
     const fe = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.1), mat(q ? "#fffaf0" : "#c43c3c", { side: THREE.DoubleSide }));
     fe.position.set(-0.42, 0.05 * q, 0.03 * q);
     fe.rotation.x = q;
     g.add(fe);
    });
    const ha = K.P(K.soft(), 1.6, 0.7, { add: 1, color: 3 === tier ? 0xffc83a : 0x9af08a });
    g.add(ha);
    g.scale.setScalar(s);
    g.quaternion.setFromUnitVectors(V(1, 0, 0), dir);
    K.scene().add(g);
    // 拉弓：箭搭在弦上，跟著往後拉
    await K.b(t, (k) => {
     g.position.copy(a).addScaledVector(dir, 0.34 - 0.36 * eo(k));
     Math.random() < 0.6 && K.parts(hp().add(V(rnd(-0.5, 0.5), rnd(-0.5, 0.5), 0)), { count: 2, colors: ["#a8f08a", "#ffd86a", "#ffffff"], speed: 0.4, gravity: 0, life: 0.3, size: 0.2 });
    });
    act(h, "loose");
    0 === i && (3 === tier ? K.look(V(0.5 * (h.g.position.x + c.x), 1.7, h.g.position.z), K.tall() ? 11 : 7.6, -1.4) : K.duo(h, f));
    Music.sfx("dash");
    const leo = 2 <= tier ? spr(T.leopard(), 3, 1.5, a.clone().add(V(0, -0.5, 0.6)), { order: 13 }) : null;
    leo && (leo.material.opacity = 0.92);
    await K.b(leo ? 0.42 : 0.2, (k) => {
     const q = leo ? ei(k) : k;
     g.position.lerpVectors(a, c, q);
     leo && ((leo.position.x = g.position.x + 0.5), (leo.position.y = 0.75 + 0.3 * Math.abs(Math.sin(k * 9))), (leo.position.z = g.position.z + 0.75), (leo.rotation.z = 0.14 * Math.sin(k * 18)), (leo.scale.x = 1 + 0.12 * Math.sin(k * 18)));
     leo && K.parts(leo.position.clone().add(V(0.6, rnd(-0.3, 0.3), 0)), { count: 5, colors: ["#ffd86a", "#ffffff", "#ff9a3a"], speed: 0.6, gravity: 0.6, life: 0.5, size: 0.26 });
     K.parts(g.position, { count: 4, colors: 3 === tier ? ["#ffd24a", "#ff9a5a", "#ffffff"] : ["#a8f08a", "#ffffff", "#ffd86a"], speed: 0.5, gravity: 0, life: 0.35, size: 0.24 });
     1 === tier && Math.random() < 0.6 && drift(T.leaf, 1, g.position, { speed: 0.8, size: 0.26, rad: 0.2, life: 0.5, delay: 0.01 });
    });
    kill(g);
    leo && K.j(leo, 0.35, (st, dt) => ((leo.position.x -= 5 * dt), (leo.material.opacity = st.life / st.max)));
    leo && [0.4, 0, -0.4].forEach((y, q) => cut(f, 0.4 + 0.12 * q, "#d8f0c0", 1.7 + 0.2 * q));
    boom(f, 3 === tier ? "#ffd24a" : "#a8f08a", ["#a8f08a", "#ffd86a", "#ffffff"], 0.9 + 0.35 * tier);
    drift(T.leaf, 7, c, { speed: 2.6 });
   }
   if (sun) {
    K.pillar(f.g.position, "#ffe0a0", 6, 0.8);
    K.white(0.5);
    sun.userData.off = 1;
    K.b(0.45, (k) => (sun.userData.set(2.4 + k, 1 - k), sun.scale.setScalar(1 + 0.5 * k))).then(() => kill(sun));
   }
  },
  // 祖靈之眼：菱形紋的眼睛在天上睜開，光照向每個敵人；最高階架起彩虹橋
  ancestor: async ({ h, fs, tier }) => {
   act(h, "pray");
   const c = K.mid(fs),
    s = 1.9 + 0.22 * tier,
    e = spr(T.eye(), s * 1.6, s, V(c.x, 3.2, c.z - 1.6), { order: 9 }),
    sm = [];
   e.scale.set(1, 0.02, 1);
   3 === tier ? K.look(V(0.5 * (c.x + h.g.position.x), 1.95, c.z), K.tall() ? 12.5 : 9.4, -1.6) : sky(c.x + 0.4, c.z);
   if (3 === tier) {
    const a = h.g.position.clone(),
     cols = ["#ff6a6a", "#ffb84a", "#ffe86a", "#7ce07a", "#6ac8ff", "#b88aff"],
     g = new THREE.Group();
    cols.forEach((col, i) => {
     const pts = [];
     for (let k = 0; k <= 20; k++) pts.push(V(a.x + (c.x - a.x) * (k / 20), 0.2 + (2.9 + 0.13 * i) * Math.sin((k / 20) * PI), a.z + (c.z - a.z) * (k / 20) - 0.7));
     const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 36, 0.07, 6, !1), new THREE.MeshBasicMaterial({ color: new THREE.Color(col).convertSRGBToLinear(), transparent: !0, opacity: 0.9, fog: !1 }));
     m.userData.n = m.geometry.index.count;
     g.add(m);
    });
    K.scene().add(g);
    Music.sfx("summon");
    await K.b(0.55, (k) => g.children.forEach((m) => m.geometry.setDrawRange(0, 3 * Math.floor((m.userData.n * eo(k)) / 3))));
    K.j(g, 1.3, (st) => g.children.forEach((m) => (m.material.opacity = Math.min(0.9, (1.8 * st.life) / st.max))));
   }
   // 祖靈守望：小眼睛守在每個敵人頭上
   tier >= 1 && fs.forEach((f) => sm.push(spr(T.eye(), 1.1, 0.68, K.fc(f).add(V(0, 0.55 * f.sz + 0.35, 0.3)), { order: 13 })));
   Music.sfx("beam");
   await K.b(0.4, (k) => (e.scale.set(1, Math.max(0.02, back(k)), 1), sm.forEach((m) => m.scale.set(1, Math.max(0.02, back(k)), 1))));
   glow(e.position.clone().add(V(0, 0, 0.1)), 5, "#ffd27a", 0.9);
   for (let q = 0; q <= Math.min(2, tier); q++) {
    fs.forEach((f) => {
     ray(e.position, K.fc(f), q % 2 ? 0xffd27a : 0xc4a6ff, 0.24 + 0.04 * tier);
     K.flash(K.fc(f), "#c4a6ff", 0.55);
    });
    Music.sfx("hit");
    K.shake(0.15);
    await U(0.2);
   }
   fs.forEach((f) => (tier >= 2 && K.pillar(f.g.position, "#c4a6ff", 5, 0.6), boom(f, "#c4a6ff", ["#c4a6ff", "#ffd27a", "#ffffff"], 1 + 0.3 * tier)));
   K.b(0.3, (k) => [e, ...sm].forEach((m) => (m.scale.y = 1 - k))).then(() => kill(e, ...sm));
  },
  // 瓦片飛擊 2 片／紅瓦連擊 4 片／千瓦飛舞／百年瓦雨：瓦片從簷簷身上掀起，飛向敵人；最高階從天上下瓦雨
  tile: async ({ h, fs, tier }) => {
   const f = fs[0],
    c = K.fc(f),
    n = [2, 4, 9, 9][tier],
    l = [];
   await squash(h, 0.25);
   K.b(0.5, (k) => (h.m.position.y = 0.6 * Math.sin(k * PI)));
   for (let i = 0; i < n; i++) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.46, 10, 1, !0, 0, PI * 0.8), new THREE.MeshLambertMaterial({ map: T.tileFront(), side: THREE.DoubleSide }));
    K.scene().add(m);
    l.push(m);
   }
   const o = h.g.position.clone();
   Music.sfx("magic");
   await K.b(0.5, (k) =>
    l.forEach((m, i) => {
     const a = (i / n) * PI * 2 + 7 * k,
      r = 0.95 * eo(k);
     m.position.set(o.x + Math.cos(a) * r, 0.7 + 1.1 * eo(k) + 0.12 * (i % 3), o.z + 0.2 + Math.sin(a) * r * 0.6);
     m.rotation.set(6 * k, a, 0);
    }),
   );
   K.duo(h, f);
   await Promise.all(
    l.map((m, i) =>
     U(0.09 * i).then(() => {
      const a = m.position.clone();
      kill(m);
      return throwTile(a, c.clone().add(V(rnd(-0.35, 0.35), rnd(-0.4, 0.5), 0.3)), 0.24);
     }),
    ),
   );
   if (tier >= 3) {
    K.shake(0.4);
    const w = [];
    for (let i = 0; i < 26; i++) {
     const b = V(c.x + rnd(-1.1, 1.1), rnd(0.2, 1.2), c.z + rnd(-0.6, 0.7));
     w.push(U(0.028 * i).then(() => throwTile(b.clone().add(V(rnd(0.3, 0.9), 5, 0)), b, 0.28)));
    }
    await Promise.all(w);
    K.white(0.4);
   }
   boom(f, "#e8784a", ["#c9583e", "#e8a87a", "#fff3a0"], 1 + 0.35 * tier);
  },
  // 騎樓長廊：老街屋一間接一間落下，連成一條長廊；階數越高越長
  arcade: async ({ h, fs, tier }) => {
   const c = K.mid(fs),
    n = [2, 3, 4, 5][tier],
    w = 1.9,
    // 整排蓋在最後面那隻敵人的後方，不會把人蓋住
    z0 = Math.min(...fs.map((f) => f.g.position.z)) - 1.5,
    hs = [];
   await squash(h, 0.25);
   K.b(0.4, (k) => (h.m.position.y = 0.8 * Math.sin(k * PI)));
   K.all(fs, 1.1);
   for (let i = 0; i < n; i++) {
    const b = house(w),
     x = c.x + (i - (n - 1) / 2) * w * 0.98;
    b.position.set(x, 6, z0);
    K.scene().add(b);
    hs.push(b);
    await K.b(0.17, (k) => (b.position.y = 6 * (1 - ei(k))));
    K.debris(V(x, 0.3, z0 + 0.7), ["#c9583e", "#e8a87a", "#d8c8a8"], 10, 3);
    K.gring(V(x, 0, z0 + 0.3), "#f4c88a", 2.4);
    K.shake(0.3);
    Music.sfx("hit");
   }
   // 燈籠一盞盞亮起，屋簷往前壓
   for (let i = 0; i < n; i++) glow(V(hs[i].position.x, 1, z0 + 0.8), 2, "#ffc060", 0.7);
   await U(0.22);
   await K.b(0.3, (k) => hs.forEach((b, i) => ((b.position.y = 0.7 * Math.sin(k * PI)), (b.position.z = z0 + 0.3 * k), (b.rotation.z = 0.05 * Math.sin(k * PI * 2) * (i % 2 ? 1 : -1)))));
   K.shake(0.5);
   Music.sfx("hit");
   const w2 = [];
   fs.forEach((f) => {
    for (let i = 0; i < 3 + 2 * tier; i++) {
     const b = K.fc(f).add(V(rnd(-0.6, 0.6), rnd(-0.3, 0.4), 0.3));
     w2.push(U(0.05 * i).then(() => throwTile(b.clone().add(V(0, 2.4, -0.8)), b, 0.18)));
    }
   });
   await Promise.all(w2);
   fs.forEach((f) => boom(f, "#e8784a", ["#c9583e", "#f4c88a", "#fff3a0"], 1.1 + 0.3 * tier));
   tier >= 2 && K.white(0.35);
   Promise.all(hs.map((b) => fade(b, 0.45))).then(() => kill(...hs));
  },
  // 節氣之光：天上出現太陽和節氣的名字，一道陽光照下來
  solar: async ({ h, fs, tier }) => {
   const f = fs[0],
    c = K.fc(f),
    names = [["穀雨"], ["清明"], ["夏至"], TERMS][tier],
    s = 1.9 + 0.3 * tier,
    p = V(c.x + 0.3, 3 + 0.08 * tier, c.z - 1.4);
   act(h, "raise");
   K.b(0.9, (k) => ((h.m.position.y = 0.6 * Math.sin(k * PI)), (h.g.rotation.y = k >= 1 ? 0 : 6.28 * k)));
   await U(0.15);
   const sun = sunOrb(0.74 * s, p),
    g = new THREE.Group();
   names.forEach((t, i) => {
    const m = K.P(T.glyph(t, "#c8641e"), 1 === names.length ? 1.25 : 0.6, 1 === names.length ? 0.68 : 0.33, { order: 15 });
    m.userData.a = (i / names.length) * PI * 2;
    g.add(m);
   });
   K.scene().add(g);
   sky(c.x + 0.6, c.z);
   Music.sfx("beam");
   const pose = (k, z) => {
    sun.userData.set(2.4 * z, 1);
    sun.scale.setScalar(Math.max(0.01, back(k)));
    g.children.forEach((m) => {
     if (1 === names.length) (m.position.set(p.x + 0.55 * s + 0.75, p.y - 0.1, p.z + 0.3), m.scale.setScalar(Math.max(0.01, back(k))));
     else {
      const a = m.userData.a + z;
      m.position.set(p.x + Math.cos(a) * 2.6 * k, p.y - 0.15 + Math.sin(a) * 1.1 * k, p.z + 0.3);
     }
    });
   };
   await K.b(0.4, (k) => pose(k, 0.4 * k));
   K.b(0.9, (k) => pose(1, 0.4 + 0.9 * k)).then(() => K.b(0.25, (k) => (sun.userData.set(3.2 + k, 1 - k), g.children.forEach((m) => (m.material.opacity = 1 - k)))).then(() => kill(sun, g)));
   for (let i = 0; i <= Math.min(2, tier); i++) {
    ray(p, c, 0xffe27a, 0.55 + 0.15 * tier);
    K.pillar(f.g.position, "#fff0b0", 6, 0.6);
    K.flash(c, "#ffd24a", 1 + 0.2 * tier);
    Music.sfx("hit");
    K.shake(0.2);
    await U(0.2);
   }
   K.gring(f.g.position, "#ffd24a", 3 + tier);
   tier >= 2 && K.white(0.45);
   boom(f, "#ffd24a", ["#fff6b0", "#ffd24a", "#ff9a3a"], 1 + 0.35 * tier);
  },
  // 農民曆翻頁：一本大農民曆打開，書頁一頁頁翻飛成旋風
  almanac: async ({ h, fs, tier }) => {
   act(h, "raise");
   const c = K.mid(fs),
    o = V(c.x + 1.2, 2.75, c.z - 1.4),
    b = spr(T.book(), 2.3 + 0.25 * tier, 1.55 + 0.17 * tier, o, { order: 12 }),
    n = [16, 26, 38, 52][tier],
    l = [];
   sky(c.x + 0.4, c.z, 7.6);
   Music.sfx("magic");
   await K.b(0.3, (k) => (b.scale.set(Math.max(0.02, back(k)), 1, 1), (h.m.position.y = 0.4 * k)));
   for (let i = 0; i < n; i++) {
    const m = spr(T.page(i % 12), 0.38, 0.5, o, { order: 13 });
    m.userData = { a: rnd(0, 6.28), r: rnd(0.7, 1.4 + 0.45 * fs.length), y: rnd(0.1, 2.3), t: (i / n) * 0.45, sp: rnd(6, 12) };
    m.visible = !1;
    l.push(m);
   }
   await K.b(1.05 + 0.1 * tier, (k) => {
    b.rotation.z = 0.05 * Math.sin(40 * k);
    l.forEach((m) => {
     const u = m.userData,
      q = Math.min(1, Math.max(0, (k - u.t) / 0.22));
     if (q <= 0) return;
     m.visible = !0;
     const a = u.a + u.sp * k,
      p = V(c.x + Math.cos(a) * u.r, u.y + 0.2 * Math.sin(3 * a), c.z + 0.2 + Math.sin(a) * u.r * 0.5);
     m.position.lerpVectors(o, p, eo(q));
     m.rotation.set(0.6 * Math.sin(2 * a), 1.1 * Math.sin(a), a);
    });
    Math.random() < 0.16 && (Music.sfx("dash"), K.shake(0.08), K.flash(K.fc(pick(fs)), "#ffd24a", 0.5));
   });
   l.forEach((m) => {
    const v = m.position.clone().sub(c).normalize().multiplyScalar(rnd(2, 4));
    K.j(m, 0.6, (st, dt) => (m.position.addScaledVector(v, dt), (m.rotation.z += 6 * dt), (m.material.opacity = st.life / st.max)));
   });
   K.b(0.3, (k) => ((b.scale.x = 1 - k), (h.m.position.y = 0.4 * (1 - k)))).then(() => kill(b));
   if (tier) {
    // 翻到好日子：「宜」
    const y = spr(T.glyph("宜", "#d8433b"), 1.7, 1.85, c.clone().add(V(0, 0.8, 0.8)), { order: 17 });
    K.j(y, 0.7, (st) => {
     const k = 1 - st.life / st.max;
     y.scale.setScalar(1.8 - 0.8 * eo(Math.min(1, 4 * k)));
     y.material.opacity = Math.min(1, 3 * (1 - k));
    });
   }
   fs.forEach((f) => boom(f, "#ffd24a", ["#fff8e4", "#ffd24a", "#d8433b"], 1 + 0.3 * tier));
   3 === tier && K.white(0.45);
  },
  // 燈謎火花：掛出一張燈謎「？」，猜中翻成「！」，煙火炸開
  riddle: async ({ h, fs, tier }) => {
   const f = fs[0],
    c = K.fc(f),
    n = [1, 3, 5, 9][tier],
    l = [];
   act(h, "raise");
   for (let i = 0; i < n; i++) {
    const g = new THREE.Group(),
     q = K.P(T.slip("猜"), 0.42, 0.88, { order: 14 }),
     m = lamp(0, 0.7);
    m.position.y = 0.78;
    g.add(m, q);
    g.userData.q = q;
    const r = i - (n - 1) / 2;
    g.position.set(c.x + (n > 5 ? r * 0.5 : r * 0.72), 5, c.z + 0.36 * f.sz + 0.2 - 0.03 * Math.abs(r));
    g.userData.y = 2.35 - 0.13 * Math.abs(r) + (n > 5 && i % 2 ? 0.75 : 0);
    g.scale.setScalar(n > 5 ? 0.8 : 1);
    K.scene().add(g);
    l.push(g);
   }
   K.look(V(c.x + 0.6, 1.75, c.z), 6.6);
   Music.sfx("magic");
   await K.b(0.4, (k) => l.forEach((g) => ((g.position.y = 5 + (g.userData.y - 5) * back(k)), (g.rotation.z = 0.18 * Math.sin(9 * k)))));
   act(h, "thrust");
   const cols = ["#ff5a4a", "#ffd24a", "#7ad8ff", "#d88aff", "#8af0a0"];
   for (let i = 0; i < n; i++) {
    const g = l[i],
     q = g.userData.q;
    await K.b(1 === n ? 0.3 : 0.11, (k) => {
     q.scale.x = Math.abs(Math.cos(k * PI));
     k > 0.5 && !g.userData.f && ((g.userData.f = 1), (q.material.map = T.slip("！")));
    });
    const p = g.position.clone().add(V(0, 0, 0.1)),
     to = front(f).add(V((n > 1 ? 1 : 0.2) * rnd(-0.9, 0.9), rnd(-0.2, 0.9), 0));
    U(0.05).then(() =>
     K.b(0.16, (k) => (K.parts(p.clone().lerp(to, k), { count: 3, colors: G2, speed: 0.4, gravity: 0, life: 0.3, size: 0.24 }), k >= 1 && firework(to, cols[i % 5], 1 + 0.15 * tier))),
    );
   }
   await U(0.3);
   K.b(0.3, (k) => l.forEach((g) => (g.position.y += 0.06, g.scale.setScalar(Math.max(0.01, 1 - k))))).then(() => kill(...l));
   3 === tier && K.white(0.4);
   boom(f, "#ff8844", ["#ff5a4a", "#ffd24a", "#fff2a8"], 1 + 0.3 * tier);
  },
  // 千燈齊放：紅燈籠、兔子、飛魚、小米、花環，一盞盞升空，再一起飛向敵人；天燈銀河會排成銀河
  thousand: async ({ h, fs, tier }) => {
   act(h, "raise");
   const c = K.mid(fs),
    o = h.g.position.clone(),
    n = [18, 28, 40, 56][tier],
    l = [];
   K.all(fs.concat([h]), 1.05);
   for (let i = 0; i < n; i++) {
    const m = lamp(i, rnd(0.42, 0.62)),
     a = i / n;
    m.position.set(rnd(c.x - 1.5, o.x + 0.8), rnd(-1.2, -0.4), rnd(-1.6, 1.2));
    m.userData = {
     p: m.position.clone(),
     // 銀河：斜斜的 S 形；其他：散在天上
     q: 3 === tier ? V(c.x - 2 + 7.5 * a, 2.5 + 1.0 * Math.sin(a * 6.28) + rnd(-0.3, 0.3), -1.4 + rnd(-0.3, 0.3)) : V(m.position.x + rnd(-0.3, 0.3), rnd(1.6, 3.6), m.position.z),
     d: 0.3 * Math.random(),
     to: K.fc(fs[i % fs.length]).add(V(rnd(-0.5, 0.5), rnd(-0.5, 0.6), rnd(0, 0.5))),
    };
    K.scene().add(m);
    l.push(m);
   }
   Music.sfx("summon");
   await K.b(0.95, (k) =>
    l.forEach((m) => {
     const u = m.userData,
      q = eo(Math.min(1, Math.max(0, (k - u.d) / 0.7)));
     m.position.lerpVectors(u.p, u.q, q);
     m.position.x += 0.12 * Math.sin(7 * k + 9 * u.d);
     m.rotation.z = 0.12 * Math.sin(8 * k + 20 * u.d);
    }),
   );
   if (3 === tier) {
    for (let i = 0; i < 6; i++) K.parts(V(c.x - 1.5 + 1.2 * i, 2.8 + Math.sin(i), -1.3), { count: 14, colors: ["#ffffff", "#ffe9a8", "#8ad8ff"], speed: 0.7, gravity: 0, life: 1, size: 0.2, flare: !0 });
    await U(0.3);
   }
   K.all(fs, 0.9);
   await Promise.all(
    l.map((m, i) =>
     U((0.5 * i) / n).then(() => {
      const a = m.position.clone();
      return K.b(0.26, (k) => {
       m.position.lerpVectors(a, m.userData.to, ei(k));
       Math.random() < 0.3 && K.parts(m.position, { count: 2, colors: G2, speed: 0.3, gravity: 0, life: 0.3, size: 0.22 });
       if (k >= 1) {
        kill(m);
        K.flash(m.userData.to, pick(G2), 0.32);
        i % 4 || (Music.sfx("hit"), K.shake(0.12));
       }
      });
     }),
    ),
   );
   fs.forEach((f) => boom(f, "#ff8844", ["#ff6a4a", "#ffd24a", "#fff2a8"], 1.1 + 0.3 * tier));
   tier >= 2 && K.white(0.45);
  },
 };
 const G2 = ["#ff6a4a", "#ffd24a", "#fff2a8"];
 function ray(a, b, col, w) {
  const d = b.clone().sub(a),
   g = new THREE.Group();
  [[w, col, 0.5], [w * 0.4, 0xffffff, 0.95]].forEach(([r, c, op]) => {
   const m = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.35, r, d.length(), 14, 1, !0), new THREE.MeshBasicMaterial({ color: c, transparent: !0, opacity: op, blending: THREE.AdditiveBlending, depthWrite: !1, side: THREE.DoubleSide, fog: !1 }));
   m.userData.o = op;
   g.add(m);
  });
  g.position.copy(a).lerp(b, 0.5);
  g.quaternion.setFromUnitVectors(V(0, -1, 0), d.clone().normalize());
  K.j(g, 0.42, (st) => {
   const k = 1 - st.life / st.max;
   g.scale.set(0.4 + 0.9 * eo(k), 1, 0.4 + 0.9 * eo(k));
   g.children.forEach((m) => (m.material.opacity = m.userData.o * (1 - ei(k))));
  });
 }
 function firework(p, col, s) {
  Music.sfx("hit");
  K.flash(p, col, 0.4 * s);
  const n = 16;
  for (let r = 0; r < 2; r++)
   for (let i = 0; i < n; i++) {
    const m = K.P(T.star(r ? "#fff2a8" : col), 0.26 * s, 0.26 * s, { order: 16 }),
     a = (i / n) * PI * 2 + 0.2 * r,
     v = V(Math.cos(a), Math.sin(a), rnd(-0.2, 0.3)).multiplyScalar((r ? 2 : 3.6) * s);
    m.position.copy(p);
    K.j(m, 0.75, (st, dt) => {
     m.position.addScaledVector(v, dt);
     v.multiplyScalar(0.95);
     v.y -= 1.6 * dt;
     m.material.opacity = Math.min(1, (2 * st.life) / st.max);
    });
   }
  K.shake(0.16);
 }

 // ================================================================ 回復
 const HEAL = {
  // 小米糕分享：雙手遞出小米糕，身邊長出金黃的小米
  millet: async ({ h, ts, tier }) => {
   h && act(h, "offer");
   for (const q of ts) {
    const p = q.g.position.clone(),
     a = (h || q).g.position.clone().add(V(-0.3, 1.1, 0.5)),
     b = p.clone().add(V(-0.1, 1.25, 0.6)),
     m = spr(T.cake(), 0.75, 0.56, a, { order: 15 });
    Music.sfx("magic");
    await K.b(0.45, (k) => (m.position.lerpVectors(a, b, eo(k)), (m.position.y += 0.7 * Math.sin(k * PI) + 0.05), m.scale.setScalar(0.6 + 0.6 * k)));
    K.j(m, 0.5, (st) => ((m.material.opacity = Math.min(1, (2 * st.life) / st.max)), (m.position.y += 0.004)));
    const n = 7 + 4 * tier;
    for (let i = 0; i < n; i++) {
     const s = rnd(0.9, 1.4),
      w = K.P(T.stalk(), 0.44 * s, s, { order: i % 2 ? 9 : 14 }),
      x = p.x + (i / (n - 1) - 0.5) * (1.7 + 0.4 * tier);
     w.geometry.translate(0, 0.5 * s, 0);
     w.position.set(x, 0, p.z + (i % 2 ? -0.5 : 0.55));
     K.j(w, 1.4, (st) => {
      const k = 1 - st.life / st.max;
      w.scale.set(1, Math.max(0.01, back(Math.min(1, 3 * k))), 1);
      w.rotation.z = 0.12 * Math.sin(7 * k + i);
      w.material.opacity = Math.min(1, 4 * (1 - k));
     });
    }
    K.parts(p.clone().add(V(0, 0.4, 0)), { count: 30, colors: ["#ffd86a", "#fff6b0", "#b8e890"], speed: 1.3, gravity: 2.2, swirl: 3, life: 1, size: 0.24, flare: !0 });
    K.gring(p, "#ffd86a", 2.4 + 0.4 * tier);
    act(q, "victory");
   }
  },
  // 月圓之光：大大的月亮從全隊背後升起，月光灑下
  moon: async ({ h, ts, tier }) => {
   h && act(h, "raise");
   const x = ts.reduce((s, q) => s + q.g.position.x, 0) / ts.length,
    s = 2.7 + 0.5 * tier,
    m = spr(T.moon(), s, s, V(x, -1.6, -2.4), { order: 8 }),
    g = spr(K.soft(), s * 2.1, s * 2.1, V(x, -1.6, -2.3), { add: 1, color: 0xfff0b0, order: 7 });
   sky(x - 0.3, 0, 6.8);
   Music.sfx("magic");
   await K.b(0.6, (k) => (m.position.y = g.position.y = -1.6 + 4.1 * eo(k)));
   ts.forEach((q, i) => {
    ray(V(x, 2.6, -1.9), q.g.position.clone().add(V(0, 0.6, 0)), 0xffe08a, 0.3);
    K.parts(q.g.position.clone().add(V(0, 2, 0.2)), { count: 24, colors: ["#fff7cc", "#bfe6ff", "#ffffff"], speed: 0.9, gravity: -2, swirl: 2, life: 1.1, size: 0.24, flare: !0 });
    K.gring(q.g.position, "#fff0b8", 2.2);
   });
   // 中秋月華、千里共嬋娟：月光下飄桂花
   tier >= 1 && drift(T.petal, 10 + 8 * tier, V(x, 0, 0.6), { up: 1, rad: 2.6, life: 1.3, size: 0.26 });
   U(0.7).then(() => K.b(0.4, (k) => ((m.material.opacity = 1 - k), (g.material.opacity = 1 - k))).then(() => kill(m, g)));
  },
  // 湯圓暖心：一碗熱騰騰的湯圓，湯圓繞著同伴轉一圈（團圓）
  warm: async ({ h, ts, tier }) => {
   h && act(h, "offer");
   for (const q of ts) {
    const p = q.g.position.clone(),
     a = (h || q).g.position.clone().add(V(-0.3, 1.1, 0.5)),
     b = p.clone().add(V(-0.05, 0.62, 0.75)),
     m = spr(T.bowl(), 1.05, 0.81, a, { order: 15 }),
     g = new THREE.Group(),
     n = 6 + 2 * tier;
    Music.sfx("magic");
    await K.b(0.45, (k) => (m.position.lerpVectors(a, b, eo(k)), (m.position.y += 0.5 * Math.sin(k * PI)), m.scale.setScalar(0.5 + 0.6 * k)));
    for (let i = 0; i < 6; i++) {
     const s = K.P(K.soft(), 0.5, 0.5, { color: 0xffffff, order: 14 });
     s.position.copy(b).add(V(rnd(-0.3, 0.3), 0.3, 0.02));
     const v = rnd(0.5, 1);
     K.j(s, rnd(0.8, 1.3), (st, dt) => ((s.position.y += v * dt), s.scale.multiplyScalar(1.01), (s.material.opacity = 0.6 * Math.sin((1 - st.life / st.max) * PI))));
    }
    for (let i = 0; i < n; i++) g.add(new THREE.Mesh(new THREE.SphereGeometry(0.13, 12, 9), mat(i % 2 ? "#ffb0c4" : "#fffaf4", { emissive: i % 2 ? 0x5a2a34 : 0x4a4640 })));
    K.scene().add(g);
    K.b(1.1, (k) =>
     g.children.forEach((c, i) => {
      const t = (i / n) * PI * 2 + 7 * k,
       r = 0.95 * Math.min(1, 4 * k) * (k > 0.8 ? 1 - (k - 0.8) / 0.2 : 1);
      c.position.set(p.x + Math.cos(t) * r, p.y + 0.95 + 0.15 * Math.sin(2 * t), p.z + 0.1 + Math.sin(t) * r * 0.6);
     }),
    ).then(() => (kill(g), K.flash(p.clone().add(V(0, 1, 0.3)), "#ffb0c4", 1)));
    K.b(1.1, () => {}).then(() => K.b(0.3, (k) => (m.material.opacity = 1 - k)).then(() => kill(m)));
    glow(p.clone().add(V(0, 0.9, 0.2)), 3, "#ffc09a", 1);
    K.gring(p, "#ffb0c4", 2.4 + 0.4 * tier);
    act(q, "victory");
   }
  },
 };

 return {
  hasBasic: (id) => !!BASIC[id],
  has: (k) => !!SKILL[k],
  hasHeal: (k) => !!HEAL[k],
  basic: async (id, h, f, tier, col, hit) => {
   const clean = [];
   h.s0 = h.m.scale.y;
   K.focus(id, 3.5, 5);
   await U(0.32);
   K.duo(h, f);
   try {
    await BASIC[id]({ h, f, tier, hit, clean });
    await U(0.18);
   } finally {
    clean.forEach((c) => c());
    h.m.rotation.z = 0;
    h.m.scale.y = h.s0;
   }
   h.act = null;
   const a = h.g.position.clone();
   await K.b(0.28, (k) => (h.g.position.lerpVectors(a, h.home, eo(k)), (h.m.position.y = 0.3 * Math.sin(k * PI))));
   h.m.position.y = 0;
   h.g.rotation.y = 0;
  },
  skill: async (id, h, fs, tier, sk, col) => {
   const clean = [];
   h.s0 = h.m.scale.y;
   K.focus(id, 3.6 + 0.2 * tier, 5);
   K.aura(h.g.position, col, tier + 1);
   tier && K.circle(h.g.position, col, 2.2 + 0.6 * tier, 1.4);
   await U(0.32);
   try {
    await SKILL[sk]({ h, fs, tier, clean });
   } finally {
    clean.forEach((c) => c());
    h.m.scale.y = h.s0;
   }
   tier >= 2 && fs.forEach((f) => K.gring(f.g.position, col, 3 + tier));
   h.act = null;
   h.m.position.y = 0;
   h.g.rotation.y = 0;
  },
  heal: async (h, ts, tier, sk) => {
   K.all(ts.concat(h ? [h] : []), 0.8);
   await HEAL[sk]({ h, ts, tier });
   await U(0.9);
   [h, ...ts].forEach((q) => q && (q.act = null));
  },
 };
};
