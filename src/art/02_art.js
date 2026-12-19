// ===== 立繪與怪物插圖（宮崎駿式手繪感：細線、柔和水彩上色、自然表情）=====
const Art = (() => {
 const LINE = "#5a3b2c";
 const SKIN = ["#fbe2cc", "#f3cfae", "#dcab82", "#b07c56"];
 const HAIRC = ["#4a2e1e", "#24202c", "#8a4a26", "#c8964a", "#5a4078", "#2e4a6a"];
 let uid = 0;
 const gid = () => "a" + (++uid).toString(36);
 const hex = (c) => {
  c = c.replace("#", "");
  if (c.length === 3) c = c.split("").map((x) => x + x).join("");
  return [0, 2, 4].map((i) => parseInt(c.slice(i, i + 2), 16));
 };
 const mix = (c, k) => {
  const [r, g, b] = hex(c);
  const f = (v) => Math.max(0, Math.min(255, Math.round(k < 0 ? v * (1 + k) : v + (255 - v) * k)));
  return "#" + [f(r), f(g), f(b)].map((v) => v.toString(16).padStart(2, "0")).join("");
 };
 const svg = (vb, body, defs) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}"><defs>${defs || ""}</defs>${body}</svg>`;
 // 水彩感：柔光漸層 + 紙紋濾鏡
 function wash(id, c) {
  return `<radialGradient id="${id}" cx="38%" cy="30%" r="80%"><stop offset="0" stop-color="${mix(c, 0.28)}"/><stop offset=".6" stop-color="${c}"/><stop offset="1" stop-color="${mix(c, -0.14)}"/></radialGradient>`;
 }
 const paper = (id) =>
  `<filter id="${id}" x="-5%" y="-5%" width="110%" height="110%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="4" result="n"/><feColorMatrix in="n" type="matrix" values="0 0 0 0 .35  0 0 0 0 .25  0 0 0 0 .15  0 0 0 .07 0" result="g"/><feComposite in="g" in2="SourceAlpha" operator="in" result="gg"/><feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="gg"/></feMerge></filter>`;
 const st = (w) => `stroke="${LINE}" stroke-width="${w || 1.8}" stroke-linejoin="round" stroke-linecap="round"`;

 // ---------- 臉部表情 ----------
 function eyes(mood, iris, cx, cy, sp, big) {
  const L = cx - sp,
   R = cx + sp,
   rw = big ? 8.2 : 7.4,
   rh = big ? 11 : 10;
  const open = (x, look, lid) =>
   `<ellipse cx="${x}" cy="${cy}" rx="${rw}" ry="${rh}" fill="#fffdf8"/><ellipse cx="${x + (look || 0)}" cy="${cy + 1.2}" rx="${rw * 0.8}" ry="${rh * 0.86}" fill="${iris}"/><ellipse cx="${x + (look || 0)}" cy="${cy + 2.4}" rx="${rw * 0.5}" ry="${rh * 0.55}" fill="#1a110c"/><ellipse cx="${x + (look || 0) - 2.6}" cy="${cy - 3.2}" rx="2.6" ry="3" fill="#fff"/><circle cx="${x + (look || 0) + 2.6}" cy="${cy + 4.5}" r="1.1" fill="#fff" opacity=".8"/>` +
   (lid ? `<path d="M${x - rw - 1} ${cy + rh * 0.55} Q${x} ${cy + rh * 0.1} ${x + rw + 1} ${cy + rh * 0.55} L${x + rw + 1} ${cy + rh + 2} L${x - rw - 1} ${cy + rh + 2}Z" fill="SKIN"/>` : "") +
   `<path d="M${x - rw - 1.5} ${cy - rh * 0.45} Q${x - 1} ${cy - rh - 3} ${x + rw + 1.5} ${cy - rh * 0.55}" fill="none" ${st(2.8)}/>`;
  const line = (x, up) => `<path d="M${x - rw} ${cy + (up ? 2 : 0)} Q${x} ${cy + (up ? -6 : 4)} ${x + rw} ${cy + (up ? 2 : 0)}" fill="none" ${st(2.4)}/>`;
  const brow = (x, tilt, lift) =>
   `<path d="M${x - 8} ${cy - 17 - lift + tilt} Q${x} ${cy - 20 - lift} ${x + 8} ${cy - 17 - lift - tilt}" fill="none" ${st(2)}/>`;
  switch (mood) {
   case "happy":
    return open(L, 0, 1) + open(R, 0, 1) + brow(L, 0, 3) + brow(R, 0, 3);
   case "closed":
    return line(L, 0) + line(R, 0) + brow(L, 0, 0) + brow(R, 0, 0);
   case "surprised":
    return (
     `<ellipse cx="${L}" cy="${cy}" rx="${rw + 1}" ry="${rh + 1.5}" fill="#fffdf8" ${st(1.6)}/><circle cx="${L}" cy="${cy + 1}" r="3.4" fill="#1e1410"/><ellipse cx="${R}" cy="${cy}" rx="${rw + 1}" ry="${rh + 1.5}" fill="#fffdf8" ${st(1.6)}/><circle cx="${R}" cy="${cy + 1}" r="3.4" fill="#1e1410"/>` +
     brow(L, 0, 6) +
     brow(R, 0, 6)
    );
   case "angry":
    return open(L) + open(R) + brow(L, -4, -1) + brow(R, 4, -1);
   case "sad":
    return open(L, 0) + open(R, 0) + brow(L, 4, 2) + brow(R, -4, 2) + `<path d="M${R + 6} ${cy + 8} q2 5 0 8" fill="#bfe3ff" opacity=".8"/>`;
   case "think":
    return open(L, 2.4) + open(R, 2.4) + brow(L, 0, 1) + brow(R, -3, 5);
   case "serious":
    return (
     open(L) +
     open(R) +
     `<path d="M${L - rw - 1} ${cy - 3} H${L + rw + 1} M${R - rw - 1} ${cy - 3} H${R + rw + 1}" ${st(2.4)}/>` +
     brow(L, -2, 0) +
     brow(R, 2, 0)
    );
   default:
    return open(L) + open(R) + brow(L, 0, 1) + brow(R, 0, 1);
  }
 }
 function mouth(mood, cx, cy, w) {
  w = w || 7;
  switch (mood) {
   case "happy":
    return `<path d="M${cx - w - 2} ${cy - 1} Q${cx} ${cy + 10} ${cx + w + 2} ${cy - 1} Q${cx} ${cy + 3} ${cx - w - 2} ${cy - 1}Z" fill="#c4544a" ${st(1.6)}/><path d="M${cx - 4} ${cy + 4.5} q4 2.5 8 0" fill="#ef8f86"/>`;
   case "surprised":
    return `<ellipse cx="${cx}" cy="${cy + 2}" rx="3.6" ry="4.6" fill="#a8443c" ${st(1.6)}/>`;
   case "angry":
    return `<path d="M${cx - w} ${cy + 3} Q${cx} ${cy - 3} ${cx + w} ${cy + 3} Q${cx} ${cy + 1} ${cx - w} ${cy + 3}Z" fill="#a8443c" ${st(1.6)}/>`;
   case "sad":
    return `<path d="M${cx - w * 0.7} ${cy + 3} Q${cx} ${cy - 2} ${cx + w * 0.7} ${cy + 3}" fill="none" ${st(1.8)}/>`;
   case "think":
    return `<path d="M${cx - 3} ${cy + 1} L${cx + w * 0.8} ${cy - 1}" ${st(1.8)}/>`;
   case "serious":
    return `<path d="M${cx - w * 0.6} ${cy + 1} H${cx + w * 0.6}" ${st(1.9)}/>`;
   case "closed":
    return `<path d="M${cx - w * 0.6} ${cy} Q${cx} ${cy + 3} ${cx + w * 0.6} ${cy}" fill="none" ${st(1.8)}/>`;
   default:
    return `<path d="M${cx - w * 0.75} ${cy} Q${cx} ${cy + 4.5} ${cx + w * 0.75} ${cy}" fill="none" ${st(1.8)}/>`;
  }
 }
 // ---------- 頭髮 ----------
 function hairBack(style, col, kid) {
  const g = `fill="${col}" ${st(1.6)}`;
  switch (style) {
   case "long":
    return `<path d="M52 92 Q48 40 100 34 Q152 40 148 92 L156 196 Q128 206 100 200 Q72 206 44 196Z" ${g}/>`;
   case "ponytail":
    return `<path d="M140 70 Q176 80 168 140 Q160 168 150 176 Q158 130 140 96Z" ${g}/>`;
   case "bun":
    return `<circle cx="100" cy="40" r="17" ${g}/>`;
   case "braid":
    return `<path d="M56 92 Q48 150 62 196 L78 194 Q70 150 74 98Z M144 92 Q152 150 138 196 L122 194 Q130 150 126 98Z" ${g}/><circle cx="70" cy="192" r="6" fill="#d9573f" ${st(1.2)}/><circle cx="130" cy="192" r="6" fill="#d9573f" ${st(1.2)}/>`;
   case "bob":
    return `<path d="M52 96 Q46 40 100 36 Q154 40 148 96 L150 132 Q130 140 118 128 L82 128 Q70 140 50 132Z" ${g}/>`;
   default:
    return "";
  }
 }
 function hairFront(style, col, kid) {
  const g = `fill="${col}" ${st(1.6)}`,
   hl = `fill="none" stroke="${mix(col, 0.4)}" stroke-width="3.2" stroke-linecap="round" opacity=".6"`;
  const fringe = (pts) => `M52 98 Q46 40 100 34 Q154 40 148 98 ` + pts + ` Z`;
  switch (style) {
   case "bald":
    return `<path d="M60 88 Q58 72 66 66 M140 88 Q142 72 134 66" fill="none" stroke="${col}" stroke-width="8" stroke-linecap="round"/>`;
   case "messy":
    return `<path d="${fringe("Q146 86 138 74 Q134 88 124 74 Q118 90 108 74 Q100 90 92 74 Q84 90 76 76 Q68 90 62 78 Q56 90 52 98")}" ${g}/><path d="M78 50 Q96 40 118 46 M70 60 Q74 52 82 50" ${hl}/>`;
   case "bun":
   case "long":
   case "bob":
   case "braid":
   case "ponytail":
    return `<path d="${fringe("Q144 74 132 66 Q120 78 108 68 Q104 80 96 70 Q86 82 80 70 Q68 80 60 74 Q54 86 52 98")}" ${g}/><path d="M76 50 Q96 40 120 46" ${hl}/>`;
   default:
    return `<path d="${fringe("Q146 84 136 72 Q130 86 120 72 Q112 88 102 72 Q94 86 86 72 Q76 86 70 74 Q60 84 52 98")}" ${g}/><path d="M78 50 Q96 42 116 48" ${hl}/>`;
  }
 }
 // ---------- 衣服 ----------
 function outfit(o, id) {
  const c = o.top || "#7a9ac0",
   c2 = o.top2 || mix(c, -0.2);
  let s = `<path d="M30 240 Q34 178 76 166 L100 178 L124 166 Q166 178 170 240Z" fill="url(#${id}c)" ${st(1.8)}/>`;
  switch (o.pattern) {
   case "diamond":
    for (let i = 0; i < 7; i++) {
     const x = 44 + i * 19;
     s += `<path d="M${x} 206 l8 -8 l8 8 l-8 8Z" fill="${i % 2 ? "#c43c3c" : "#fff8ee"}" ${st(1)}/>`;
    }
    break;
   case "stripes":
    s += `<path d="M38 200 H162 M36 214 H164 M34 228 H166" stroke="${c2}" stroke-width="5" opacity=".75"/>`;
    break;
   case "collar":
    s += `<path d="M78 168 L100 194 L122 168 L114 164 L100 180 L86 164Z" fill="#fffaf0" ${st(1.4)}/><path d="M100 194 L96 214 L100 220 L104 214Z" fill="${o.accent || "#c4544a"}" ${st(1.2)}/>`;
    break;
   case "robe":
    s += `<path d="M84 168 L100 240 M116 168 L100 240" ${st(1.4)}/><path d="M78 168 Q100 184 122 168" fill="none" ${st(1.6)}/>`;
    break;
   case "apron":
    s += `<path d="M70 190 H130 L134 240 H66Z" fill="${o.accent || "#fff6e6"}" ${st(1.4)}/>`;
    break;
   case "vest":
    s += `<path d="M76 168 L88 240 M124 168 L112 240" ${st(1.6)}/><path d="M88 240 L100 180 L112 240Z" fill="${o.accent || "#f4f0e6"}" ${st(1.2)}/>`;
    break;
   case "uniform":
    s += `<path d="M30 240 Q34 178 76 166 L100 178 L124 166 Q166 178 170 240Z" fill="${c}" ${st(1.8)}/><path d="M76 166 L100 200 L124 166" fill="#fffaf0" ${st(1.4)}/><path d="M92 186 L100 206 L108 186 L100 192Z" fill="${o.accent || "#c4544a"}" ${st(1.2)}/>`;
    break;
   case "police":
    s += `<path d="M76 166 L100 196 L124 166" fill="#dfe7f4" ${st(1.4)}/><circle cx="132" cy="200" r="7" fill="#e8c35a" ${st(1.2)}/>`;
    break;
  }
  if (o.neck) s += o.neck;
  return s;
 }
 function accessory(a, o) {
  if (!a) return "";
  return a
   .map((x) => {
    switch (x) {
     case "straw":
      return `<path d="M24 78 Q100 40 176 78 Q140 70 100 70 Q60 70 24 78Z" fill="#e9cf86" ${st(1.6)}/><path d="M60 64 Q100 10 140 64Z" fill="#f2dc98" ${st(1.6)}/><path d="M64 60 Q100 52 136 60" stroke="#b8843e" stroke-width="3" fill="none"/>`;
     case "headband":
      return `<path d="M54 74 Q100 58 146 74 L146 82 Q100 66 54 82Z" fill="${o.bandCol || "#c43c3c"}" ${st(1.4)}/>`;
     case "beard":
      return `<path d="M76 124 Q100 172 124 124 Q112 140 100 136 Q88 140 76 124Z" fill="${o.beardCol || "#e8e4da"}" ${st(1.4)}/>`;
     case "glasses":
      return `<circle cx="84" cy="102" r="10" fill="none" ${st(1.6)}/><circle cx="116" cy="102" r="10" fill="none" ${st(1.6)}/><path d="M94 102 H106" ${st(1.6)}/>`;
     case "flower":
      return `<g transform="translate(138 62)">${[0, 72, 144, 216, 288].map((r) => `<ellipse cx="0" cy="-7" rx="4.5" ry="7" fill="#f6a8b8" transform="rotate(${r})" ${st(1)}/>`).join("")}<circle r="3.6" fill="#f2c14e"/></g>`;
     case "garland":
      return `<path d="M52 72 Q100 50 148 72" fill="none" stroke="#6aa04a" stroke-width="7"/>` + [60, 76, 92, 108, 124, 140].map((x, i) => `<circle cx="${x}" cy="${68 - Math.sin((i / 5) * Math.PI) * 10}" r="5" fill="${["#f6a8b8", "#f2c14e", "#ffffff"][i % 3]}" ${st(1)}/>`).join("");
     case "cap":
      return `<path d="M56 74 Q100 30 144 74Z" fill="${o.capCol || "#2e4a8a"}" ${st(1.6)}/><path d="M60 74 H160 L150 82 H60Z" fill="${mix(o.capCol || "#2e4a8a", -0.15)}" ${st(1.4)}/>`;
     case "nursecap":
      return `<path d="M70 58 L130 58 L124 40 L76 40Z" fill="#fff" ${st(1.4)}/><path d="M96 44 h8 v4 h4 v6 h-4 v4 h-8 v-4 h-4 v-6 h4Z" fill="#e05a5a"/>`;
     case "basket":
      return `<path d="M150 150 L182 150 L176 196 L156 196Z" fill="#c8a060" ${st(1.4)}/><path d="M150 164 H180 M152 178 H178" stroke="#9a7840" stroke-width="2"/>`;
     case "lantern":
      return `<path d="M164 150 V170" ${st(1.4)}/><ellipse cx="164" cy="190" rx="16" ry="20" fill="#f07a3a" ${st(1.6)}/><ellipse cx="164" cy="190" rx="8" ry="16" fill="#ffd27a" opacity=".85"/><rect x="156" y="168" width="16" height="5" fill="#5a3a2a"/><rect x="156" y="207" width="16" height="5" fill="#5a3a2a"/>`;
     case "key":
      return `<path d="M160 120 V200" stroke="#c8a040" stroke-width="5" stroke-linecap="round"/><circle cx="160" cy="112" r="10" fill="none" stroke="#c8a040" stroke-width="5"/><path d="M160 186 h10 M160 196 h8" stroke="#c8a040" stroke-width="4"/>`;
     case "earring":
      return `<circle cx="56" cy="122" r="4" fill="#e8c35a" ${st(1)}/><circle cx="144" cy="122" r="4" fill="#e8c35a" ${st(1)}/>`;
     case "feather":
      return `<path d="M140 64 Q166 20 154 6 Q138 30 140 64Z" fill="#f4f0e6" ${st(1.4)}/><path d="M148 20 L144 56" ${st(1)}/>`;
     default:
      return "";
    }
   })
   .join("");
 }
 // ---------- 人物立繪 ----------
 function human(o, mood) {
  const id = gid(),
   skin = o.skin || SKIN[0],
   kid = o.age === "kid",
   old = o.age === "old";
  const defs = wash(id + "s", skin) + wash(id + "c", o.top || "#7a9ac0") + wash(id + "h", o.hair || HAIRC[0]) + paper(id + "p");
  const faceW = kid ? 46 : 44,
   faceH = kid ? 50 : 54;
  let b = `<g filter="url(#${id}p)">`;
  b += hairBack(o.hs, `url(#${id}h)`, kid);
  b += outfit(o, id);
  b += `<path d="M88 150 L88 172 Q100 180 112 172 L112 150Z" fill="${mix(skin, -0.08)}" ${st(1.6)}/>`;
  b += `<ellipse cx="57" cy="108" rx="7" ry="10" fill="${skin}" ${st(1.6)}/><ellipse cx="143" cy="108" rx="7" ry="10" fill="${skin}" ${st(1.6)}/>`;
  b += `<path d="M${100 - faceW} 96 Q${100 - faceW} ${100 + faceH} 100 ${100 + faceH + 4} Q${100 + faceW} ${100 + faceH} ${100 + faceW} 96 Q${100 + faceW} 46 100 46 Q${100 - faceW} 46 ${100 - faceW} 96Z" fill="url(#${id}s)" ${st(1.8)}/>`;
  if (old) b += `<path d="M66 128 q6 4 10 2 M134 128 q-6 4 -10 2 M86 80 q14 -4 28 0" fill="none" stroke="${mix(skin, -0.25)}" stroke-width="1.4"/>`;
  b += `<ellipse cx="${100 - (kid ? 24 : 26)}" cy="${kid ? 120 : 122}" rx="8" ry="4.5" fill="#f2918a" opacity="${mood === "happy" ? 0.55 : 0.32}"/><ellipse cx="${100 + (kid ? 24 : 26)}" cy="${kid ? 120 : 122}" rx="8" ry="4.5" fill="#f2918a" opacity="${mood === "happy" ? 0.55 : 0.32}"/>`;
  b += `<path d="M${100 - faceW + 6} 84 Q100 ${old ? 70 : 92} ${100 + faceW - 6} 84 L${100 + faceW - 4} 76 Q100 64 ${100 - faceW + 4} 76Z" fill="${mix(skin, -0.12)}" opacity=".45"/>`;
  b += eyes(mood, o.iris || "#4a3020", 100, kid ? 108 : 106, kid ? 18 : 17, kid).replace(/SKIN/g, skin);
  b += `<path d="M99 ${kid ? 116 : 116} q2 4 -1 6" fill="none" stroke="${mix(skin, -0.3)}" stroke-width="1.6" stroke-linecap="round"/>`;
  b += mouth(mood, 100, kid ? 132 : 134, kid ? 6 : 7);
  b += hairFront(o.hs, `url(#${id}h)`, kid);
  b += accessory(o.acc, o);
  b += "</g>";
  return svg("0 0 200 240", b, defs);
 }
 // ---------- 非人類角色 ----------
 function yanP(mood) {
  // 簷簷：一片會說話的紅瓦精靈，頂著一小段屋脊
  const id = gid(),
   defs = wash(id + "t", "#c9583e") + paper(id + "p");
  let b = `<g filter="url(#${id}p)"><path d="M40 210 Q36 120 100 92 Q164 120 160 210 Q100 232 40 210Z" fill="url(#${id}t)" ${st(2)}/>`;
  for (let i = 0; i < 4; i++) b += `<path d="M${52 + i * 6} ${200 - i * 26} Q100 ${186 - i * 30} ${148 - i * 6} ${200 - i * 26}" fill="none" stroke="#a8432e" stroke-width="2.4" opacity=".7"/>`;
  b += `<path d="M64 98 Q100 62 136 98 Q100 84 64 98Z" fill="#7a4a34" ${st(1.6)}/><path d="M56 96 Q60 80 70 88 M144 96 Q140 80 130 88" fill="#c9583e" ${st(1.6)}/>`;
  b += `<ellipse cx="100" cy="150" rx="42" ry="34" fill="#f7ddc4" ${st(1.6)}/>`;
  b += eyes(mood, "#3a2418", 100, 146, 15, !0).replace(/SKIN/g, "#f7ddc4");
  b += mouth(mood, 100, 166, 6);
  b += `<ellipse cx="76" cy="160" rx="7" ry="4" fill="#f2918a" opacity=".45"/><ellipse cx="124" cy="160" rx="7" ry="4" fill="#f2918a" opacity=".45"/>`;
  b += `<path d="M44 176 Q24 170 22 190 M156 176 Q176 170 178 190" fill="none" ${st(3)}/></g>`;
  return svg("0 0 200 240", b, defs);
 }
 function liP(mood) {
  // 小曆：日曆精靈，左半紅色農曆、右半黑字陽曆，中間有撕裂又縫回的線
  const id = gid(),
   torn = !(window.G && G.state && G.state.flags && (G.state.flags.c3_li_fixed || G.state.flags.done_boss3));
  const defs = paper(id + "p");
  let b = `<g filter="url(#${id}p)"><rect x="46" y="54" width="108" height="150" rx="10" fill="#fffaf0" ${st(2)}/>`;
  b += `<path d="M46 64 Q46 54 56 54 H100 V204 H56 Q46 204 46 194Z" fill="#f8d8d0"/><rect x="46" y="54" width="108" height="26" rx="10" fill="#c43c3c" ${st(1.6)}/>`;
  b += `<text x="73" y="74" font-size="15" text-anchor="middle" fill="#fff" font-weight="700">農曆</text><text x="127" y="74" font-size="15" text-anchor="middle" fill="#fff" font-weight="700">國曆</text>`;
  b += `<text x="70" y="196" font-size="18" fill="#c43c3c" font-weight="700">十五</text><text x="114" y="196" font-size="18" fill="#2a2a2a" font-weight="700">22</text>`;
  b += torn ? `<path d="M100 80 L94 100 L106 120 L95 142 L106 162 L96 184 L100 204" fill="none" stroke="#5a3b2c" stroke-width="2.4"/>` : `<path d="M100 80 V204" stroke="#d8b06a" stroke-width="2" stroke-dasharray="5 4"/>`;
  b += `<circle cx="70" cy="40" r="7" fill="#c8a040" ${st(1.4)}/><circle cx="130" cy="40" r="7" fill="#c8a040" ${st(1.4)}/><path d="M70 47 V58 M130 47 V58" ${st(2)}/>`;
  b += eyes(mood, "#3a2418", 100, 118, 18, !0).replace(/SKIN/g, "#fffaf0");
  b += mouth(mood, 100, 142, 6);
  b += `<ellipse cx="72" cy="132" rx="8" ry="4.5" fill="#f2918a" opacity=".45"/><ellipse cx="128" cy="132" rx="8" ry="4.5" fill="#f2918a" opacity=".45"/></g>`;
  return svg("0 0 200 240", b, defs);
 }
 function bookP(mood) {
  const id = gid(),
   defs = wash(id + "b", "#b5402f") + paper(id + "p");
  let b = `<g filter="url(#${id}p)"><rect x="40" y="40" width="120" height="164" rx="8" fill="url(#${id}b)" ${st(2)}/><rect x="52" y="52" width="96" height="140" rx="4" fill="none" stroke="#e8c35a" stroke-width="2.4"/>`;
  b += `<circle cx="100" cy="98" r="30" fill="#fff6e2" ${st(1.6)}/><circle cx="100" cy="98" r="21" fill="none" stroke="#c8a040" stroke-width="2"/><path d="M100 98 V80 M100 98 L112 104" ${st(2.4)}/>`;
  b += `<text x="100" y="168" font-size="18" text-anchor="middle" fill="#f6e2a8" font-weight="700">歲時圖鑑</text>`;
  b += mood === "closed" ? "" : `<circle cx="80" cy="140" r="3.4" fill="#2a1a12"/><circle cx="120" cy="140" r="3.4" fill="#2a1a12"/>`;
  b += `</g>`;
  return svg("0 0 200 240", b, defs);
 }
 // ---------- 角色設定（同一份設定也拿來畫地圖小人 PX_SPEC） ----------
 const LOOKS = {
  wadan: { skin: SKIN[2], hair: "#1e1a20", hs: "messy", top: "#f4ece0", pattern: "diamond", age: "kid", acc: ["basket"], iris: "#2a1a10" },
  deng: { skin: SKIN[1], hair: "#4a2b12", hs: "messy", top: "#f39c3a", pattern: "vest", accent: "#fff3d8", age: "kid", acc: ["lantern"] },
  ji: { skin: "#ead6bc", hair: "#e4e0da", hs: "bald", top: "#7d828c", pattern: "robe", age: "old", acc: ["beard", "key"], beardCol: "#ece8e0" },
  librarian: { skin: SKIN[1], hair: "#6b4a2a", hs: "bun", top: "#7d9a6a", pattern: "collar", accent: "#e8c35a", acc: ["glasses"] },
  grandma: { skin: SKIN[3], hair: "#d8d4cc", hs: "bun", top: "#f4ece0", pattern: "diamond", age: "old", acc: ["headband"], bandCol: "#8a2a2a" },
  paiwan: { skin: SKIN[2], hair: "#1b1b1b", hs: "long", top: "#2a2a2a", pattern: "stripes", top2: "#e8c35a", acc: ["flower", "earring"] },
  tsou: { skin: SKIN[3], hair: "#bdb8b0", hs: "short", top: "#b03a2e", pattern: "vest", accent: "#2a2a2a", age: "old", acc: ["feather"] },
  pastor: { skin: SKIN[2], hair: "#222", hs: "short", top: "#2d2d34", pattern: "collar", accent: "#fff" },
  temple: { skin: SKIN[1], hair: "#9a968e", hs: "bald", top: "#c8a165", pattern: "robe", age: "old" },
  farmer: { skin: SKIN[2], hair: "#333", hs: "short", top: "#7fa650", pattern: "vest", acc: ["straw"] },
  tribeman: { skin: SKIN[3], hair: "#1b1b1b", hs: "short", top: "#c0392b", pattern: "diamond" },
  churchlady: { skin: SKIN[1], hair: "#5b3a1a", hs: "bob", top: "#5b7fa6", pattern: "collar", accent: "#fff" },
  boatman: { skin: SKIN[2], hair: "#a8a49c", hs: "short", top: "#4f6d7a", pattern: "plain", age: "old", acc: ["straw"] },
  cloth: { skin: SKIN[1], hair: "#555", hs: "short", top: "#2e6ea8", pattern: "collar", accent: "#e8c35a", acc: ["glasses"] },
  craft: { skin: SKIN[1], hair: "#eee", hs: "bun", top: "#8e44ad", pattern: "apron", accent: "#f6e8c8", age: "old" },
  soup: { skin: SKIN[2], hair: "#1b1b1b", hs: "ponytail", top: "#3aa06a", pattern: "apron", accent: "#fff6e6" },
  basket: { skin: SKIN[1], hair: "#444", hs: "short", top: "#a0522d", pattern: "vest", accent: "#f4e2c2" },
  oldfarmer: { skin: SKIN[3], hair: "#aaa", hs: "short", top: "#9b8a5a", pattern: "plain", age: "old", acc: ["straw"] },
  bunun: { skin: SKIN[3], hair: "#ddd", hs: "short", top: "#f4f0e6", pattern: "vest", accent: "#2c3e50", age: "old", acc: ["headband"], bandCol: "#2c3e50" },
  tao: { skin: SKIN[3], hair: "#1b1b1b", hs: "short", top: "#2471a3", pattern: "stripes", top2: "#f4f0e6" },
  rukai: { skin: SKIN[2], hair: "#1b1b1b", hs: "short", top: "#1e8449", pattern: "diamond", acc: ["feather"] },
  teacher: { skin: SKIN[1], hair: "#5b3a1a", hs: "long", top: "#d36a2a", pattern: "collar", accent: "#fff" },
  tangyuan: { skin: SKIN[1], hair: "#5b3a1a", hs: "bun", top: "#e74c3c", pattern: "apron", accent: "#fff6e6" },
  keeper: { skin: SKIN[2], hair: "#eee", hs: "bun", top: "#6c3483", pattern: "robe", age: "old", acc: ["glasses"] },
  nurse: { skin: SKIN[0], hair: "#222", hs: "bob", top: "#ffffff", pattern: "collar", accent: "#85c1e9", acc: ["nursecap"] },
  police: { skin: SKIN[1], hair: "#222", hs: "short", top: "#2a4a8a", pattern: "police", acc: ["cap"], capCol: "#1f3a73" },
  monument: { skin: SKIN[1], hair: "#444", hs: "short", top: "#7f8c8d", pattern: "uniform", accent: "#2c3e50" },
  foreign: { skin: SKIN[2], hair: "#1b1b1b", hs: "long", top: "#e8a030", pattern: "stripes", top2: "#c43c3c", acc: ["flower"] },
  kid: { skin: SKIN[0], hair: "#222", hs: "short", top: "#f1c40f", pattern: "plain", age: "kid" },
  boy: { skin: SKIN[2], hair: "#1e1a20", hs: "short", top: "#4f6d9a", pattern: "collar", accent: "#c43c3c", age: "kid", iris: "#2a1a10" },
  vendor: { skin: SKIN[2], hair: "#222", hs: "short", top: "#16a085", pattern: "apron", accent: "#f4f0e6" },
  voice: null,
 };
 const P = {};
 function meLook(look) {
  look = look || (window.G && G.state && G.state.look) || { gender: "b", hair: 0, skin: 0 };
  const suit = look.suit || (window.G && G.state && G.state.equip && G.state.equip.suit) || "uniform";
  const SUIT = { uniform: ["#fffaf0", "uniform", "#c4544a"], indigo: ["#3d5f9a", "vest", "#e8eef8"], arcadecape: ["#c96a4a", "collar", "#e8c35a"], weaverobe: ["#f4f0e6", "diamond"], festcoat: ["#e0443a", "stripes"] };
  const s = SUIT[suit] || SUIT.uniform;
  const head = look.head || (window.G && G.state && G.state.equip && G.state.equip.head);
  return {
   skin: SKIN[look.skin || 0],
   hair: HAIRC[look.hair || 0],
   hs: look.gender === "g" ? "braid" : "messy",
   top: s[0] === "#fffaf0" ? "#2e3f78" : s[0],
   pattern: s[1],
   accent: s[2],
   top2: "#f2c14e",
   age: "kid",
   acc: head === "strawhat" ? ["straw"] : head === "garland" ? ["garland"] : head === "featherhat" ? ["feather"] : head === "headscarf" ? ["headband"] : [],
  };
 }
 const cache = {};
 function portraitRaw(t, e, a) {
  e = e || "normal";
  switch (t) {
   case "me":
    return human(meLook(a), e);
   case "yan":
    return yanP(e);
   case "li":
    return liP(e);
   case "book":
   case "voice":
    return bookP(e);
   default: {
    const o = LOOKS[t];
    if (o) return human(o, e);
    if (typeof MONSTERS !== "undefined" && MONSTERS[t]) return monsterRaw(MONSTERS[t].art || t);
    // 一般路人：依名稱雜湊出外觀
    let h = 0;
    for (const c of String(t)) h = (h * 31 + c.charCodeAt(0)) % 9973;
    return human(
     {
      skin: SKIN[h % 4],
      hair: HAIRC[h % 3],
      hs: ["short", "bob", "bun", "messy", "long"][h % 5],
      top: ["#6a8ab8", "#b8706a", "#7aa070", "#c8a050", "#8a7ab0"][h % 5],
      pattern: ["plain", "collar", "vest", "apron"][h % 4],
      age: h % 7 === 0 ? "old" : h % 5 === 0 ? "kid" : "adult",
     },
     e,
    );
   }
  }
 }
 // ---------- 美術設定集立繪（裁切自三視圖與表情表） ----------
 // 新素材包：每個角色一張水彩去背立繪（p_<id> 半身、body_<id> 全身）
 const MOODIDX = {};
 const NPC_ALIAS = { vendor: "shop", foreign: "vendor5", teacher: null, voice: "book" };
 function artPortrait(t, e, a) {
  if ("undefined" == typeof ASSET) return null;
  let id = t;
  if (t === "me") {
   const look = a || (window.G && G.state && G.state.look) || {};
   if (look.preset !== "zhishi") return null;
  }
  if (t === "teacher") id = window.G && G.state && G.state.ch >= 5 ? "teacher5" : "teacher3";
  else if (t in NPC_ALIAS) id = NPC_ALIAS[t];
  const tbl = MOODIDX[id];
  if (tbl) {
   let n = tbl[e] || 1;
   if (id === "li" && window.G && G.state && !(G.state.flags || {}).c3_li_fixed && !(G.state.flags || {}).done_boss3) n = 4;
   const k = "p_" + id + "_" + n;
   return ASSET.has(k) ? `<div class="aport">${ASSET.img(k)}</div>` : null;
  }
  if (ASSET.has("p_" + id)) return `<div class="aport npc${id === "kid" ? " kid" : ""}">${ASSET.img("p_" + id)}</div>`;
  if (typeof MONSTERS !== "undefined" && MONSTERS[t]) {
   const artId = MONSTERS[t].art || t;
   const mk = (MONART[artId] || ["m_" + artId])[0];
   if (ASSET.has(mk)) return `<div class="aport mon">${ASSET.img(mk)}</div>`;
  }
  if (ASSET.has("m_" + id)) return `<div class="aport mon">${ASSET.img("m_" + id)}</div>`;
  return null;
 }
 function portrait(t, e, a) {
  e = e || "normal";
  const ap = artPortrait(t, e, a);
  if (ap) return ap;
  const k = t + "_" + e + (t === "me" ? JSON.stringify(a || (window.G && G.state && [G.state.look, G.state.equip && G.state.equip.suit, G.state.equip && G.state.equip.head]) || "") : t === "li" ? (window.G && G.state && G.state.flags && (G.state.flags.c3_li_fixed || G.state.flags.done_boss3) ? "1" : "0") : "");
  return cache[k] || (cache[k] = portraitRaw(t, e, a));
 }
 // ---------- 怪物插圖（2D） ----------
 const MON = {};
 const face = (cx, cy, mood, col) => {
  const e = mood === "angry" ? `<path d="M${cx - 18} ${cy - 10} l10 4 M${cx + 18} ${cy - 10} l-10 4" ${st(2.4)}/>` : mood === "sad" ? `<path d="M${cx - 18} ${cy - 6} l10 -4 M${cx + 18} ${cy - 6} l-10 -4" ${st(2.4)}/>` : "";
  const eye = mood === "sleepy" ? `<path d="M${cx - 16} ${cy} q5 4 10 0 M${cx + 6} ${cy} q5 4 10 0" fill="none" ${st(2.4)}/>` : `<ellipse cx="${cx - 11}" cy="${cy}" rx="5" ry="6.5" fill="#2a1a12"/><ellipse cx="${cx + 11}" cy="${cy}" rx="5" ry="6.5" fill="#2a1a12"/><circle cx="${cx - 12.5}" cy="${cy - 2}" r="1.8" fill="#fff"/><circle cx="${cx + 9.5}" cy="${cy - 2}" r="1.8" fill="#fff"/>`;
  const m = mood === "angry" ? `<path d="M${cx - 9} ${cy + 16} Q${cx} ${cy + 9} ${cx + 9} ${cy + 16}" fill="none" ${st(2.2)}/>` : mood === "happy" ? `<path d="M${cx - 9} ${cy + 11} Q${cx} ${cy + 20} ${cx + 9} ${cy + 11}" fill="none" ${st(2.2)}/>` : `<path d="M${cx - 6} ${cy + 14} Q${cx} ${cy + 11} ${cx + 6} ${cy + 14}" fill="none" ${st(2)}/>`;
  return e + eye + m;
 };
 function monSvg(body, base) {
  const id = gid();
  return svg("0 0 200 220", `<g filter="url(#${id}p)"><ellipse cx="100" cy="206" rx="64" ry="9" fill="#3a2a1a" opacity=".16"/>${body(id)}</g>`, wash(id + "m", base) + paper(id + "p"));
 }
 const fog = (c, mood) => () =>
  monSvg(
   (id) =>
    `<path d="M40 180 Q24 140 48 120 Q40 80 80 74 Q100 46 128 70 Q170 70 160 116 Q182 140 160 178 Q140 196 120 182 Q100 198 80 182 Q60 196 40 180Z" fill="url(#${id}m)" ${st(2)} opacity=".95"/>` +
    `<path d="M60 150 q20 -10 40 0 M100 120 q18 -8 34 4" fill="none" stroke="#fff" stroke-width="3" opacity=".35"/>` +
    face(102, 128, mood),
   c,
  );
 Object.assign(MON, {
  blamefog: fog("#9aa3ad", "angry"),
  wallfog: fog("#8d8d8d", "sad"),
  noonfog: fog("#e0c36a", "sleepy"),
  samefog: fog("#6d5e9a", "sad"),
  forgetfog: fog("#a0aabb", "sleepy"),
  residue: () => monSvg((id) => `<path d="M60 190 Q50 80 100 60 Q150 80 140 190 L124 176 L112 190 L100 176 L88 190 L76 176Z" fill="url(#${id}m)" opacity=".75" ${st(2)}/>` + face(100, 118, "sad"), "#b8a8ff"),
  ashcrow: () => monSvg((id) => `<path d="M30 120 Q60 80 96 112 Q140 70 172 116 Q140 112 128 132 Q100 120 74 134 Q60 116 30 120Z" fill="#3a3a44" ${st(2)}/><ellipse cx="100" cy="136" rx="34" ry="38" fill="url(#${id}m)" ${st(2)}/><path d="M100 132 l18 8 l-18 6Z" fill="#e8b84a" ${st(1.6)}/>` + face(96, 122, "angry"), "#4a4a56"),
  muteowl: () => monSvg((id) => `<ellipse cx="100" cy="130" rx="54" ry="64" fill="url(#${id}m)" ${st(2)}/><path d="M56 80 L66 48 L84 72 M144 80 L134 48 L116 72" fill="#7a6a5a" ${st(2)}/><circle cx="82" cy="114" r="16" fill="#fff6c8" ${st(1.6)}/><circle cx="118" cy="114" r="16" fill="#fff6c8" ${st(1.6)}/><circle cx="82" cy="114" r="7" fill="#2a1a12"/><circle cx="118" cy="114" r="7" fill="#2a1a12"/><rect x="80" y="138" width="40" height="9" rx="3" fill="#3a2a20"/>`, "#8a7a66"),
  statue: () => monSvg((id) => `<rect x="54" y="176" width="92" height="22" rx="4" fill="#8a8680" ${st(2)}/><path d="M64 180 Q52 90 100 34 Q148 90 136 180Z" fill="url(#${id}m)" ${st(2)}/><path d="M82 104 H118" ${st(3)}/><path d="M78 76 q8 4 14 0 M108 76 q8 4 14 0" fill="none" ${st(2.4)}/><path d="M70 140 l10 -6 M124 150 l8 4" stroke="#7a766e" stroke-width="2"/>`, "#aaa59c"),
  crane: () => monSvg((id) => `<rect x="54" y="120" width="90" height="56" rx="8" fill="url(#${id}m)" ${st(2)}/><circle cx="72" cy="182" r="14" fill="#3a3a40" ${st(2)}/><circle cx="128" cy="182" r="14" fill="#3a3a40" ${st(2)}/><path d="M110 122 L150 40" stroke="#b07a3a" stroke-width="12" stroke-linecap="round"/><path d="M150 40 V80 l-8 8" fill="none" ${st(3)}/>` + face(92, 144, "angry"), "#d9b050"),
  dozer: () => monSvg((id) => `<rect x="50" y="96" width="104" height="80" rx="12" fill="url(#${id}m)" ${st(2)}/><rect x="30" y="150" width="140" height="22" rx="4" fill="#8a8a90" ${st(2)}/><path d="M66 96 L60 70 L80 90 M134 96 L140 70 L120 90" fill="#c08020" ${st(2)}/><rect x="80" y="152" width="40" height="18" fill="#f4f0e6" ${st(1.4)}/><text x="100" y="166" font-size="11" text-anchor="middle" fill="#c43c3c" font-weight="700">拆</text>` + face(102, 124, "angry"), "#e0a830"),
  giant: () => monSvg((id) => `<path d="M46 196 Q34 90 100 40 Q166 90 154 196Z" fill="url(#${id}m)" ${st(2)}/><path d="M150 120 L186 60" stroke="#d9a030" stroke-width="14" stroke-linecap="round"/><path d="M178 50 l16 6 l-6 16" fill="#5a5a60" ${st(2)}/>` + [0, 1, 2].map((i) => `<rect x="${70 + i * 22}" y="${136 + (i % 2) * 8}" width="18" height="24" fill="#f4f0e6" ${st(1.2)}/>`).join("") + `<ellipse cx="84" cy="96" rx="8" ry="6" fill="#ffb02e"/><ellipse cx="116" cy="96" rx="8" ry="6" fill="#ffb02e"/>`, "#8d8d92"),
  glaremoth: () => monSvg((id) => `<path d="M100 120 Q40 50 24 110 Q40 160 100 140 Q160 160 176 110 Q160 50 100 120Z" fill="#f2e6b0" ${st(2)}/><rect x="56" y="96" width="26" height="20" fill="#fffaf0" ${st(1.2)}/><rect x="118" y="96" width="26" height="20" fill="#fffaf0" ${st(1.2)}/><ellipse cx="100" cy="132" rx="18" ry="34" fill="url(#${id}m)" ${st(2)}/>` + face(100, 120, "sleepy"), "#e8c870"),
  sundial: () => monSvg((id) => `<ellipse cx="100" cy="150" rx="70" ry="40" fill="url(#${id}m)" ${st(2)}/><ellipse cx="100" cy="112" rx="50" ry="14" fill="#e8dcc0" ${st(2)}/><path d="M100 112 L100 70" ${st(3)}/><path d="M100 112 L140 108" stroke="#3a2a20" stroke-width="3" opacity=".5"/><path d="M34 140 L10 120 M166 140 L190 120" ${st(3)}/>` + face(100, 152, "angry"), "#d9783a"),
  beast: () => monSvg((id) => `<ellipse cx="100" cy="128" rx="78" ry="64" fill="url(#${id}m)" ${st(2)}/>` + Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2; return `<rect x="${100 + Math.cos(a) * 80 - 7}" y="${128 + Math.sin(a) * 66 - 7}" width="14" height="14" fill="#a07a2a" ${st(1.2)} transform="rotate(${(a * 180) / Math.PI} ${100 + Math.cos(a) * 80} ${128 + Math.sin(a) * 66})"/>`; }).join("") + `<circle cx="100" cy="150" r="20" fill="#ffd23f" ${st(2)}/>` + face(100, 112, "angry"), "#c8a040"),
  dimlantern: () => monSvg((id) => `<rect x="70" y="44" width="60" height="12" fill="#3a2a20"/><ellipse cx="100" cy="114" rx="58" ry="62" fill="url(#${id}m)" ${st(2)}/><rect x="70" y="170" width="60" height="12" fill="#3a2a20"/><path d="M100 182 V206" stroke="#e8c35a" stroke-width="4"/>` + face(100, 112, "sad"), "#a85a4a"),
  greymoon: () => monSvg((id) => `<circle cx="132" cy="80" r="44" fill="#9a96a8" opacity=".6" ${st(1.6)}/><ellipse cx="96" cy="140" rx="50" ry="48" fill="url(#${id}m)" ${st(2)}/><path d="M74 104 Q66 50 84 40 Q92 70 90 100 M110 100 Q116 50 132 46 Q132 80 120 104" fill="#c8c4d0" ${st(2)}/>` + face(96, 140, "sad"), "#c8c4d0"),
  shadow: () => monSvg((id) => `<path d="M40 196 Q30 110 60 76 Q80 30 100 28 Q120 30 140 76 Q170 110 160 196 L140 180 L120 196 L100 180 L80 196 L60 180Z" fill="url(#${id}m)" ${st(2)}/><ellipse cx="86" cy="100" rx="9" ry="6" fill="#b46cff"/><ellipse cx="114" cy="100" rx="9" ry="6" fill="#b46cff"/><path d="M84 130 Q100 140 116 130" fill="none" stroke="#b46cff" stroke-width="3"/>`, "#3a3050"),
  stopgear: () => monSvg((id) => Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2; return `<rect x="${100 + Math.cos(a) * 62 - 9}" y="${118 + Math.sin(a) * 62 - 9}" width="18" height="18" fill="#8a7a5a" ${st(1.4)} transform="rotate(${(a * 180) / Math.PI} ${100 + Math.cos(a) * 62} ${118 + Math.sin(a) * 62})"/>`; }).join("") + `<circle cx="100" cy="118" r="58" fill="url(#${id}m)" ${st(2)}/><circle cx="100" cy="118" r="14" fill="#6a5a40" ${st(1.6)}/>` + face(100, 96, "sleepy"), "#a8987a"),
  pendulum: () => monSvg((id) => `<rect x="50" y="20" width="100" height="16" rx="4" fill="#5a3a2a" ${st(2)}/><path d="M100 36 V140" stroke="#6a4a34" stroke-width="8"/><circle cx="100" cy="160" r="38" fill="url(#${id}m)" ${st(2)}/>` + face(100, 158, "sleepy"), "#c8a040"),
 });
 MON.ji = () => human(LOOKS.ji, "angry");
 function mythArt(k) {
  const m = (typeof MYTHS !== "undefined" && MYTHS[k]) || { color: "#9a86c0", shape: 0, ch: 1 };
  const c = m.color || "#9a86c0",
   sh = m.shape || 0,
   mood = ["angry", "sad", "angry"][(m.ch + sh) % 3];
  const body = [
   (id) => `<ellipse cx="100" cy="132" rx="62" ry="58" fill="url(#${id}m)" ${st(2)}/>`,
   (id) => `<path d="M100 54 Q164 70 160 140 Q156 196 100 196 Q44 196 40 140 Q36 70 100 54Z" fill="url(#${id}m)" ${st(2)}/>`,
   (id) => `<path d="M100 40 Q150 110 150 150 Q150 196 100 196 Q50 196 50 150 Q50 110 100 40Z" fill="url(#${id}m)" ${st(2)}/>`,
  ][sh % 3];
  return monSvg((id) => body(id) + `<path d="M66 84 L58 58 L80 76 M134 84 L142 58 L120 76" fill="${mix(c, -0.15)}" ${st(1.8)}/>` + face(100, 128, mood) + `<path d="M72 192 l-6 10 M128 192 l6 10" ${st(3)}/>`, c);
 }
 function monsterRaw(t) {
  if (MON[t]) return MON[t]();
  if (typeof MYTHS !== "undefined" && MYTHS[t]) return mythArt(t);
  return MON.residue();
 }
 const mcache = {};
 // 怪物／精靈插圖（美術設定集）；同系霧怪用色相變化
 // 怪物／迷思怪／知識精靈：素材包每一隻都有自己的插圖
 const MONART = { ji: ["m_ji_boss"] };
 const SPART = {};
 function artMonster(t) {
  const a = MONART[t] || ["m_" + t];
  if ("undefined" == typeof ASSET || !ASSET.has(a[0])) return null;
  return `<div class="amon">${ASSET.img(a[0], "", a[1] ? `style="filter:${a[1]}"` : "")}</div>`;
 }
 const imgCache = {};
 return {
  portrait: portrait,
  portraitRaw: portraitRaw,
  monsterRaw: monsterRaw,
  MON_IDS: () => Object.keys(MON),
  PORTRAIT_IDS: () => ["me", "yan", "li", "book"].concat(Object.keys(LOOKS)),
  LOOKS: LOOKS,
  monster: function (t) {
   const am = artMonster(t);
   if (am) return am;
   return mcache[t] || (mcache[t] = monsterRaw(t));
  },
  monsterKey: (t) => (MONART[t] ? MONART[t][0] : "undefined" != typeof ASSET && ASSET.has("m_" + t) ? "m_" + t : null),
  monsterFilter: (t) => (MONART[t] ? MONART[t][1] || "" : ""),
  spirit: function (sp, forceBig) {
   const big = null != forceBig ? forceBig : "undefined" != typeof isBigSp && isBigSp(sp);
   const a = SPART[sp] || ["s_" + sp];
   let h = "";
   if ("undefined" != typeof ASSET && ASSET.has(a[0])) h = `<div class="amon">${ASSET.img(a[0], "", a[1] ? `style="filter:${a[1]}"` : "")}</div>`;
   else {
    const S = "undefined" != typeof SPIRITS && SPIRITS[sp];
    h = S ? this.monster(MONSTERS[S.from].art) : "";
   }
   return big && h ? `<div class="bigsp">${h}<i class="bigsp-crown">大</i></div>` : h;
  },
  body: (id) => ("undefined" != typeof ASSET && ASSET.has("body_" + id) ? ASSET.img("body_" + id, "abody") : ""),
  chibi: function () {
   return svg("0 0 64 70", '<circle cx="32" cy="30" r="20" fill="#ccc"/>');
  },
  img: function (t, e) {
   if (imgCache[t]) return imgCache[t];
   const a = new Image();
   return ((a.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(e())), (imgCache[t] = a), a);
  },
  clearCache: function (t) {
   Object.keys(cache).forEach((e) => {
    (t && !e.startsWith(t)) || delete cache[e];
   });
   Object.keys(imgCache).forEach((e) => {
    (t && !e.startsWith(t)) || delete imgCache[e];
   });
  },
  mini: function (t, e) {
   return portrait(t, "normal", e);
  },
  SKIN: SKIN,
  HAIRC: HAIRC,
 };
})();
