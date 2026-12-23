// ===== 劇情過場「導演」：依每一句對話內容，決定鏡頭（全景／中景／近景／特寫／漫畫分鏡格）=====
// 場景背景取自素材包「新漫畫分鏡場景背景」；座標皆為圖片寬高的百分比。
// who：角色臉部位置 [x, y, 頭高]；obj：可以特寫的物件位置 [x, y, 大小]；c：全景時的視覺中心
const CINE_SC = {
 s01: { c: [48, 50], who: { me: [23, 45, 9], librarian: [70, 52, 8] }, obj: { book: [26, 60, 12], clock: [50, 14, 14], leaf: [83, 46, 8], water: [85, 58, 16] } },
 s02: { c: [55, 45], who: { me: [39.5, 57, 6], ji: [70, 33, 6] }, obj: { clock: [56, 13, 24], key: [65, 38, 8], book: [40, 66, 6], sea: [12, 72, 20] } },
 s03: { c: [55, 45], who: { statue: [66, 12, 12], me: [26.5, 67, 5], wadan: [34, 67, 5], farmer: [15, 71, 5], tribeman: [85, 70, 5], churchlady: [47, 72, 5] }, obj: { statue: [65, 35, 40], temple: [12, 75, 20], church: [42, 60, 18] } },
 s04: { c: [52, 55], who: { grandma: [30.5, 46, 9], wadan: [55, 44, 9], me: [75, 47, 9] }, obj: { loom: [40, 72, 18], book: [72, 60, 9], rainbow: [70, 15, 14], millet: [30, 18, 14] } },
 s05: { c: [55, 45], who: { me: [62.5, 57, 6], wadan: [73, 58, 6], yan: [36, 13, 8], giant: [83, 18, 14] }, obj: { arcade: [23, 50, 30], cloth: [42, 62, 14], giant: [83, 28, 26] } },
 s06: { c: [50, 50], who: { me: [26, 62, 6], wadan: [34, 63, 6], yan: [51, 36, 8], soup: [42, 55, 6], deng: [62, 56, 5] }, obj: { claw: [69, 83, 16], arcade: [45, 30, 30], soup: [42, 70, 10] } },
 s07: { c: [50, 45], who: { me: [32, 44, 10], wadan: [67, 46, 10], li: [52, 71, 12], beast: [52, 21, 12] }, obj: { sun: [50, 25, 14], beast: [52, 26, 24], calendar: [52, 72, 18], field: [70, 40, 24] } },
 s08: { c: [50, 50], who: { bunun: [16, 46, 8], wadan: [28, 44, 8], me: [36, 42, 8], tao: [63, 48, 8], rukai: [16, 46, 8] }, obj: { woodcal: [22, 67, 14], boat: [77, 54, 22], fish: [82, 92, 10], fire: [3, 52, 10] } },
 s09: { c: [50, 45], who: { wadan: [19, 37, 8], me: [34, 57, 7], oldfarmer: [51, 58, 7], farmer: [51, 58, 7], yan: [43, 79, 6], li: [41, 30, 10], beast: [80, 36, 14] }, obj: { sun: [66, 44, 14], book: [41, 30, 12], wheel: [45, 22, 26], beast: [80, 36, 22], field: [55, 75, 26], fish: [82, 62, 8] } },
 s10: { c: [55, 50], who: { keeper: [44.5, 62, 6], me: [53, 62, 6], wadan: [62, 62, 6], deng: [72, 68, 6], yan: [82, 83, 5] }, obj: { mural: [30, 50, 30], lamp: [75, 77, 8], book: [92, 60, 8], lantern: [44, 76, 8] } },
 s11: { c: [50, 50], who: { deng: [36, 46, 8], me: [64, 57, 7], wadan: [76.5, 57, 7], shadow: [73, 17, 18], yan: [52, 82, 6] }, obj: { moon: [35, 15, 14], lamp: [42, 34, 10], wheel: [12.5, 58, 22], shadow: [73, 22, 26], street: [55, 55, 30] } },
 s12: { c: [50, 45], who: { me: [37.5, 63.5, 5], wadan: [46, 65, 5], deng: [56, 67, 5], police: [76.5, 67, 5], nurse: [66, 68, 5] }, obj: { tower: [50, 19, 22], light: [26, 25, 10], ship: [22, 60, 16], tree: [86, 70, 16], flag: [70, 5, 10] } },
 s13: { c: [50, 50], who: { me: [18, 50, 8], wadan: [30.5, 49, 8], deng: [42, 56, 8], ji: [74, 50, 8], yan: [54, 84, 6] }, obj: { key: [86, 52, 10], clock: [50, 29, 30], book: [24, 34, 10], lamp: [52, 73, 8] } },
 s14: { c: [55, 45], who: { boy: [27, 37.5, 8], me: [71, 50, 8] }, obj: { board: [25, 30, 24], window: [80, 25, 24], leaf: [80, 30, 10] } },
};
// 每一段劇情用哪一張場景（[從第幾句開始, 場景]）
const CINE_KEY = {
 pro: [[0, "s01"], [26, "s02"]],
 c1_intro: [[0, "s04"]], c1_intro2: [[0, "s04"], [12, "s03"]], c1_pre: [[0, "s03"]], c1_win: [[0, "s03"], [13, "s04"]],
 c1_s_grandma: [[0, "s04"]], c1_s_pastor: [[0, "s03"]], c1_s_temple: [[0, "s03"]], c1_s_paiwan: [[0, "s03"]], c1_s_tsou: [[0, "s03"]],
 c2_intro: [[0, "s05"]], c2_s_yan: [[0, "s05"]], c2_s_craft: [[0, "s05"]], c2_s_basket: [[0, "s05"]], c2_s_yan2: [[0, "s05"]], c2_s_soup: [[0, "s06"]],
 c2_pre: [[0, "s06"]], c2_win: [[0, "s06"]],
 c3_intro: [[0, "s07"]], c3_s_li: [[0, "s07"]], c3_s_bunun: [[0, "s08"]], c3_s_tao: [[0, "s08"]], c3_s_rukai: [[0, "s08"]], c3_s_li2: [[0, "s07"]],
 c3_pre: [[0, "s07"]], c3_win: [[0, "s09"]],
 c4_intro: [[0, "s11"]], c4_s_deng: [[0, "s11"]], c4_s_keeper: [[0, "s10"]], c4_hall2: [[0, "s10"]], c4_taken: [[0, "s10"], [2, "s11"]],
 c4_pre: [[0, "s11"]], c4_win: [[0, "s11"]],
 c4_m_thao: [[0, "s10"]], c4_m_amis: [[0, "s10"]], c4_m_truku: [[0, "s10"]], c4_m_puyuma: [[0, "s10"]], c4_m_saisiyat: [[0, "s10"]],
 c4_m_kavalan: [[0, "s10"]], c4_m_sakizaya: [[0, "s10"]], c4_m_seediq: [[0, "s10"]], c4_m_hla: [[0, "s10"]], c4_m_kana: [[0, "s10"]],
 c4_p3_intro: [[0, "s11"]],
 c5_intro: [[0, "s12"]], c5_s_teacher5: [[0, "s12"]], c5_s_vendor: [[0, "s12"]], c5_s_kid: [[0, "s12"]], c5_pre: [[0, "s13"]], c5_win: [[0, "s13"]],
 epi: [[0, "s01"], [8, "s14"]],
};
// 素材包人物立繪的臉部位置（臉中心 x、y 與頭部框高，皆為圖片比例）
const CINE_FACE = {"me":[0.505,0.143,0.234],"wadan":[0.44,0.163,0.234],"yan":[0.5,0.45,0.9],"li":[0.5,0.45,0.9],"deng":[0.36,0.1,0.17],"narr":[0.5,0.45,0.9],"book":[0.5,0.45,0.9],"ji":[0.36,0.075,0.11],"librarian":[0.497,0.15,0.17],"grandma":[0.54,0.138,0.255],"paiwan":[0.461,0.137,0.181],"tsou":[0.529,0.213,0.195],"temple":[0.485,0.12,0.2],"pastor":[0.515,0.112,0.252],"farmer":[0.453,0.153,0.213],"tribeman":[0.408,0.137,0.196],"churchlady":[0.443,0.122,0.222],"shop":[0.545,0.125,0.208],"boatman":[0.451,0.166,0.242],"cloth":[0.405,0.18,0.226],"craft":[0.401,0.139,0.278],"soup":[0.584,0.15,0.35],"basket":[0.492,0.093,0.205],"oldfarmer":[0.593,0.178,0.231],"teacher3":[0.52,0.165,0.17],"bunun":[0.429,0.144,0.224],"rukai":[0.526,0.211,0.172],"tao":[0.556,0.114,0.258],"tangyuan":[0.43,0.151,0.32],"keeper":[0.323,0.191,0.17],"teacher5":[0.395,0.13,0.23],"nurse":[0.536,0.131,0.226],"police":[0.42,0.162,0.17],"monument":[0.496,0.154,0.147],"vendor5":[0.344,0.13,0.21],"kid":[0.5,0.29,0.12]};
const Director = (() => {
 const SHOT_NAME = { title: "黑幕", wide: "全景", med: "中景", close: "近景", xcu: "特寫", panel: "漫畫分鏡" };
 // 物件關鍵字 → 場景裡的物件，或素材包道具圖
 const OBJ = [
  [/鑰匙/, "key", null],
  [/農民曆|歲時圖鑑|圖鑑|書頁|翻開|那本書/, "book", "almanac"],
  [/秒針|時鐘|大鐘|鐘面|指針|三圈|刻度|鐘塔/, "clock", null],
  [/碎片/, null, "core"],
  [/兔子燈|花燈/, "lamp", "rabbitlamp"],
  [/燈籠/, "lantern", "lantern"],
  [/織布機|梭子|經線|織布/, "loom", "silkthread"],
  [/木刻|木板/, "woodcal", null],
  [/拼板舟|船之眼/, "boat", null],
  [/飛魚/, "fish", null],
  [/太陽/, "sun", null],
  [/月亮/, "moon", null],
  [/壁畫/, "mural", null],
  [/石像/, "statue", null],
  [/拆除令/, null, "order"],
  [/湯圓/, "soup", "tangyuan"],
  [/粽子/, null, "zongzi"], [/月餅/, null, "mooncake"], [/紅磚/, null, "brick"], [/油紙傘/, null, "parasol"], [/稻草/, null, "straw"],
  [/小米/, "millet", "millet"], [/羽毛|鴉羽/, null, "feather"], [/國旗/, "flag", "flag"], [/平安符/, null, "talisman"], [/青草茶/, null, "herbtea"],
  [/照片/, null, "photo"], [/鐵爪|怪手/, "claw", null], [/葉子|榕樹葉/, "leaf", null], [/飲水機|氣泡/, "water", null], [/黑板/, "board", null],
 ];
 const WIDE_RE = /群島|海面|海上|天空|整條|整座|整個|街上|大街|廣場|遠方|遠遠|山腰|山腳|島上|港口|所有人|大家|一路|兩旁|四面|街尾|走進|來到|抵達|走到|醒來|醒在|梯田|黃昏|夜晚|清晨|傍晚|第二天|隔天/;
 const EMO_RE = /不准|對不起|謝謝|原來|天啊|糟了|不對|才不|我不|快跑|小心|救命|好怪|你是誰|停下|住手|為什麼/;
 const NAME2ID = {};
 const nameIds = () => {
  if (Object.keys(NAME2ID).length) return NAME2ID;
  for (const [id, n] of Object.entries(typeof NAMES !== "undefined" ? NAMES : {})) if (n && n.length >= 2 && !/旁白|居民|老闆|老師/.test(n)) NAME2ID[n] = id;
  Object.assign(NAME2ID, { 奶奶: "grandma", 長者: "bunun", 老奶奶: "keeper", 老人: "ji", 灰袍: "ji", 鐘獸: "beast", 巨人: "giant", 黑影: "shadow", 阿姨: null });
  return NAME2ID;
 };
 const strip = (t) => String(t || "").replace(/<[^>]+>/g, "");
 const cutKey = (who) => {
  if (!who || who === "narr") return null;
  if (who === "me" && !(window.G && G.state && G.state.look && G.state.look.preset === "zhishi")) return null;
  if (who.startsWith("myth:")) return "m_" + who.slice(5);
  const id = { voice: "book", teacher: (window.G && G.state && G.state.ch >= 5) ? "teacher5" : "teacher3", vendor: "shop", foreign: "vendor5" }[who] || who;
  if (typeof ASSET !== "undefined" && ASSET.has("body_" + id)) return "body_" + id;
  if (typeof MONSTERS !== "undefined" && MONSTERS[id] && typeof ASSET !== "undefined") {
   const k = Art.monsterKey(MONSTERS[id].art || id);
   if (k && ASSET.has(k)) return k;
  }
  return typeof ASSET !== "undefined" && ASSET.has("body_" + id) ? "body_" + id : null;
 };
 function findObj(t, sc) {
  for (const [re, fk, item] of OBJ)
   if (re.test(t)) {
    if (fk && sc.obj && sc.obj[fk]) return { at: fk };
    if (item && typeof ASSET !== "undefined" && ASSET.has("i_" + item)) return { item: item };
   }
  return null;
 }
 function mentioned(t, sc) {
  const m = nameIds();
  let best = null,
   pos = 1e9;
  for (const [n, id] of Object.entries(m)) {
   if (!id) continue;
   const i = t.indexOf(n);
   if (i >= 0 && i < pos && sc.who && sc.who[id]) ((pos = i), (best = id));
  }
  if (best == null && /^你|，你|。你/.test(t) && sc.who && sc.who.me && /你(的心|覺得|感覺|發現|看見|看著|想起|聽見|的手|愣|嚇|抬頭|低頭|握|抿|吸了|站在)/.test(t)) best = "me";
  return best;
 }
 // 依內容挑鏡頭
 function classify(who, text, ctx) {
  const t = strip(text),
   sc = ctx.sc,
   n = t.replace(/[^㐀-鿿]/g, "").length;
  if (who === "narr") {
   if (ctx.i === 0 || /^【/.test(t)) return { shot: "wide" };
   if (/加入隊伍|操作：|點一下|可以使用/.test(t)) return { shot: "med" };
   const ob = findObj(t, sc);
   const ment = mentioned(t, sc);
   if (WIDE_RE.test(t) && !(ob && n < 22)) return { shot: "wide" };
   if (ob && (n < 34 || !ment)) return Object.assign({ shot: "xcu" }, ob);
   if (ment) return { shot: ment === "me" && /嚇|愣|心跳|發抖|眼淚|抿/.test(t) ? "close" : "med", who: ment };
   if (ctx.prev === "wide" && ctx.prev2 === "wide") return { shot: "med" };
   return { shot: n > 40 ? "wide" : "med" };
  }
  const strong = /！！|！？|？！|!!/.test(t) || (n <= 8 && /[！!]/.test(t)) || EMO_RE.test(t);
  if (strong) return { shot: "xcu", who: who };
  if (/[！？!?]/.test(t)) return { shot: "close", who: who };
  if (n > 30) return { shot: "med", who: who };
  if (ctx.prevWho === who && ctx.prev === "med") return { shot: "close", who: who };
  return { shot: "med", who: who };
 }
 const sceneAt = (key, i, bgKey) => {
  const BG = { library: "s01", classroom: "s14", hall: "s10", tower: "s13", sunset: "s09" };
  if (bgKey && BG[bgKey]) return BG[bgKey];
  let s = null;
  for (const e of CINE_KEY[key] || []) if (e[0] <= i) s = e[1];
  return s;
 };
 // ---- 逐句分鏡的鏡頭：旁白看整張圖或提到的人；對話一定拍到說話的人；圖上沒有他就改排頭像 ----
 const ORDER = ["wide", "med", "close", "xcu"];
 const RAW = { book: 1, voice: 1 };
 function sbMove(cam, shot) {
  if (shot !== "wide") return "in";
  if (/仰/.test(cam)) return "up";
  if (/俯/.test(cam)) return "down";
  if (/橫移|橫搖|長卷|移動|弧形/.test(cam)) return "pan";
  return "out";
 }
 function sbShot(ref, v, who, text) {
  const [id, foc] = ref.split(">"),
   p = SB[id] || {},
   ws = (typeof SB_WHO !== "undefined" && SB_WHO[id]) || {},
   t = strip(text);
  let on = foc === "*" ? null : foc || null,
   shot = "wide";
  if (!on && foc !== "*") on = who === "narr" ? (v > 0 || t.length < 26 ? mentioned(t, { who: ws }) : null) : ws[who] ? who : null;
  if (on && !ws[on]) on = null;
  if (on) {
   shot = "med";
   if (who !== "narr" && !RAW[who]) {
    const strong = /！！|！？|？！/.test(t) || EMO_RE.test(t) || (t.length <= 10 && /！/.test(t));
    shot = strong ? "xcu" : /[！？]/.test(t) || v % 2 ? "close" : "med";
   }
  }
  return { shot: shot, sb: id, on: on, near: null, move: sbMove(p.c || "", shot), sfx: v === 0 ? p.s || "" : "", label: SHOT_NAME[shot] + (on ? "・" + ((typeof NAMES !== "undefined" && NAMES[on]) || on) : "") };
 }
 // 一整段對話要排出哪些人的頭像：這一段連續的頭像鏡頭裡說話的人，加上前後說話的人，最多 4 位
 function lineIds(src, from, to, focus) {
  const out = [],
   add = (w) => w && !RAW[w] && w !== "narr" && !w.startsWith("myth:") && !out.includes(w) && out.length < 4 && out.push(w);
  focus.forEach(add);
  for (let k = from; k <= to; k++) add(src[k] && src[k][0]);
  for (let d = 1; d <= 6 && out.length < 2; d++) (add((src[from - d] || [])[0]), add((src[to + d] || [])[0]));
  out.length < 2 && add("me");
  return out;
 }
 // 主要入口：替每一句加上 o.cine（或漫畫格 o.bg="manga:頁:格"）
 function plan(key, lines, from, src) {
  const fix = (typeof SB_FIX !== "undefined" && SB_FIX[key]) || {},
   sb0 = (typeof SB_LINE !== "undefined" && SB_LINE[key]) || null,
   sbl = sb0 || Object.keys(fix).length ? (src || lines).map((l, i) => {
    const i2 = i + from;
    return fix[i2] || (sb0 && sb0[i2]) || null;
   }) : null;
  if (sbl)
   // 圖上沒有說話的人 → 對話人物頭像
   (src || lines).forEach((l, i) => {
    const r = sbl[i],
     w = l[0];
    if (!r || r[0] === "@" || r.includes(">") || w === "narr" || RAW[w]) return;
    if (!((SB_WHO[r] || {})[w])) sbl[i] = "@" + w;
   });
  if (!CINE_KEY[key] && !sbl) return !1;
  src = src || lines;
  let sbPrev = null,
   sbV = 0;
  const mm = (typeof MANGA_MAP !== "undefined" && MANGA_MAP[key]) || [];
  let prev = null,
   prev2 = null,
   prevWho = null,
   lastSpeaker = null,
   panelOn = null,
   scBg = null;
  lines.forEach((l, k) => {
   const i = k + from,
    raw = (src && src[k] && src[k][2]) || {},
    o = (l[2] = Object.assign({}, l[2] || {}));
   if (raw.bg === "@map" && !(sbl && sbl[k]) && typeof SL !== "undefined" && SL[key] && i >= SL[key].length - 1) return; // 最後一句回到地圖
   scBg = sceneAt(key, i, raw.bg) || scBg;
   if (raw.bg && /^(library|classroom|hall|tower)$/.test(raw.bg)) scBg = sceneAt(key, i, raw.bg);
   const scId = scBg || sceneAt(key, i);
   const sc = CINE_SC[scId];
   const sbId = sbl && sbl[k];
   if (!sc && !sbId && raw.bg !== "black") return;
   delete o.bg;
   if (sbId && raw.bg !== "black") {
    if (sbId[0] === "@") {
     // 沒有合適的插畫：對話人物頭像排在一起，聚焦說話的人；背景用前後那一格的插畫（模糊）
     let a = k,
      b = k;
     while (a > 0 && (sbl[a - 1] || "")[0] === "@") a--;
     while (b < sbl.length - 1 && (sbl[b + 1] || "")[0] === "@") b++;
     const foc = sbl.slice(a, b + 1).map((r) => r.slice(1)),
      back = sbl.slice(0, a).reverse().concat(sbl.slice(b + 1)).find((r) => r && r[0] !== "@");
     o.cine = { shot: "line", sb: back ? back.split(">")[0] : null, ids: lineIds(src || lines, a, b, foc), on: sbId.slice(1), label: "對話頭像・" + ((MONSTERS[sbId.slice(1)] || {}).name || NAMES[sbId.slice(1)] || "") };
     sbPrev = null;
     return;
    }
    const sbKey = sbId.split(">")[0];
    sbV = sbKey === sbPrev ? sbV + 1 : 0;
    sbPrev = sbKey;
    const c = sbShot(sbId, sbV, l[0], l[1]);
    // 上一個或下一個說話的人也在圖上：中景時一起拍進來
    const nb = [src[k - 1], src[k + 1], src[k - 2], src[k + 2]].map((x) => x && x[0]).find((w) => w && w !== "narr" && w !== c.on && ((SB_WHO[sbKey] || {})[w]));
    c.near = nb || null;
    o.cine = c;
    ((prev2 = prev), (prev = c.shot), (prevWho = l[0]));
    return;
   }
   const who = l[0],
    beat = mm.find((e) => e[0] === i);
   let c;
   if (raw.bg === "black") c = { shot: "title" };
   else if (beat && beat[1]) {
    panelOn = beat;
    c = { shot: "panel", page: beat[1], panel: beat[2] };
   } else if (beat && !beat[1]) panelOn = null;
   if (!c && panelOn && who === "narr" && prev === "panel") c = { shot: "panel", page: panelOn[1], panel: panelOn[2], push: 1 };
   if (!c) c = classify(who, l[1], { i: i - from, sc: sc, prev: prev, prev2: prev2, prevWho: prevWho });
   if (c.shot !== "panel") panelOn = null;
   c.sc = scId;
   if (c.who && c.who !== "narr" && lastSpeaker && lastSpeaker !== c.who && who !== "narr") c.listen = lastSpeaker;
   if (who !== "narr") lastSpeaker = who;
   c.label = SHOT_NAME[c.shot];
   o.cine = c;
   if (c.shot === "panel") o.bg = "manga:" + c.page + ":" + c.panel;
   ((prev2 = prev), (prev = c.shot), (prevWho = who));
  });
  return !0;
 }
 return { plan: plan, classify: classify, cutKey: cutKey, SHOT_NAME: SHOT_NAME };
})();
