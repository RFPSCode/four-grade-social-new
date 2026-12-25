const TeacherTest = (() => {
 const t = ["序章", "第一章", "第二章", "第三章", "第四章", "第五章"];
 let e = "act1",
  a = 1,
  s = 0,
  o = "3-1",
  n = "all",
  i = 0;
 const r = { god: !1, noEnc: !1 },
  l = [
   [0, "prologue", "序章：圖書館的十七個時鐘"],
   [0, "pick_almanac", "序章：翻開紅色農民曆、鐘塔與寂鐘公"],
   [1, "tribeIntro", "千願之島：落在山坡上、遇見瓦旦"],
   [1, "grandma", "雅外奶奶與彩虹橋"],
   [1, "paiwan", "排灣族大姊・五年祭"],
   [1, "tsou", "鄒族爺爺・戰祭"],
   [1, "plazaIntro", "山腳廣場：噤聲石像"],
   [1, "pastor", "教堂與菱形紋"],
   [1, "temple", "小廟與土地公"],
   [1, "lair:altar", "首領迷宮入口（噤聲祭壇）"],
   [1, "seal:altar", "點亮三盞祈福燈・石門打開"],
   [1, "boss1", "首領：噤聲石像（劇情＋戰鬥）"],
   [2, "harborIntro", "簷下長街：渡船靠岸＋簷簷加入"],
   [2, "streetIntro", "跟簷簷逛老街"],
   [2, "cloth", "布莊"],
   [2, "craft", "工藝店與族群圖紋"],
   [2, "basket", "竹籃店老闆要搬走"],
   [2, "soup", "新住民的湯店"],
   [2, "lair:demolish", "首領迷宮入口（拆除工地）"],
   [2, "seal:demolish", "替老屋點燈・鐵門打開"],
   [2, "boss2", "首領：拆樓怪手巨人"],
   [3, "fieldIntro", "晨昏之田：永遠的正午"],
   [3, "liField", "小曆：撕成兩半的日曆＋小曆加入"],
   [3, "bunun", "布農族長者・木刻畫曆"],
   [3, "tao", "達悟族叔叔・飛魚季"],
   [3, "rukai", "魯凱族獵人・冬日獵季"],
   [3, "lair:noontower", "首領迷宮入口（正午鐘臺）"],
   [3, "seal:noontower", "讓日晷影子移動・門打開"],
   [3, "boss3", "首領：永晝鐘獸（劇情＋戰鬥）"],
   [4, "lanternIntro", "長夜無節：每晚都一樣＋燈燈加入"],
   [4, "keeper", "祭典月曆館"],
   [4, "mural_thao", "壁畫：邵族播種祭"],
   [4, "mural_amis", "壁畫：阿美族豐年祭（尊重禮儀）"],
   [4, "lair:nightmaze", "首領迷宮入口（長夜迴廊）"],
   [4, "seal:nightmaze", "點亮三盞節慶燈籠"],
   [4, "puzzle1", "長夜迴廊：第一道謎題門"],
   [4, "boss4", "首領：無節之影＋燈燈回來"],
   [5, "cityIntro", "四時之巔：停住的港城"],
   [5, "teacher5", "職業街與教師節"],
   [5, "monument", "紀念廣場"],
   [5, "vendor5", "多國市集"],
   [5, "kid5", "地球日與兒童節"],
   [5, "lair:tower", "首領迷宮入口（四時鐘塔）"],
   [5, "seal:tower", "讓三座鐘重新走動"],
   [5, "boss5", "最終章：寂鐘公"],
   [5, "ending", "全劇結局與尾聲"],
  ],
  c = [
   [1, "faithLab", "信仰小研究所（分類信仰活動）"],
   [2, "streetLab", "老街時光機（老街形成排序）"],
   [3, "fieldLab", "晨昏觀測站（傳統／現代作息）"],
   [4, "festLab", "節慶時間輪（農曆節慶排序）"],
   [5, "dayLab", "節日分類館（現代節日分類）"],
  ];
 // 跳到「相遇之後」的地點、劇情或戰鬥：那一章的夥伴要已經在隊伍裡
 const MEET_AT = ["harbor", "field", "lantern"]; // 相遇發生在這幾張地圖，直接跳過去時從相遇前開始
 function met(t, o) {
  const s = G.state.flags,
   on = (l) => l.forEach((k) => (s[k] = 1));
  2 === t && on(["seen_c2_intro", "done_harborIntro"]);
  3 === t && on(["done_fieldIntro", "seen_c3_s_li", "c3_li_meet"]);
  4 === t && on(["done_lanternIntro", "seen_c4_s_deng", "c4_deng"]);
  if (4 === t && "nightmaze" === o) {
   on(["c4_taken"]); // 燈燈被抓走了
   (G.state.party.includes("deng") && !s.done_puzzle3 && G.leave("deng"));
  }
  if (4 === t && "boss" === o) on(["c4_taken", "done_puzzle1", "done_puzzle2", "done_puzzle3", "dengBack"]);
  G.syncParty();
  ["yan", "li", "deng"].forEach((k) => {
   const n = G.state.party.includes(k) && Engine.findEnt((q) => "npc" === q.kind && q.id === k);
   n && Engine.removeEnt(n);
  });
  Engine.refreshParty();
 }
 async function d(t, e, a) {
  if (Battle.active) throw new Error("戰鬥進行中");
  (Panel.close(),
   (G._lock = 0),
   await G.jumpTo(t, { silent: !0, noStory: !0, lv: s || null }),
   e && e !== G.state.map
    ? await (async function (t, e) {
       const a = MAPS[t],
        s = e || a.start || [1, 1];
       ((G.state.map = t),
        (G.state.x = s[0]),
        (G.state.y = s[1]),
        await Assets.prepare("map:" + t, "載入 " + a.name),
        Loader.open("載入 " + a.name, "正在布置場景…"),
        await sleep(40),
        Engine.load(t, s[0], s[1]),
        await Loader.close(),
        Engine.resume());
      })(e, a)
    : a &&
      (function (t) {
       const e = Engine.player;
       if (!e) return;
       ((e.x = e.px = e.tx = e.fx = t[0]), (e.y = e.pz = e.tz = e.fz = t[1]), (e.path = []));
      })(a),
   e && !MEET_AT.includes(e) && met(G.state.ch, e),
   G.healAll(),
   G.updateHud());
 }
 function f(t, e, a) {
  const s = MAPS[t].rows,
   o = (t, e) => s[e] && s[e][t] && !BLOCK.has(s[e][t]);
  for (const [t, s] of [
   [0, 1],
   [0, -1],
   [1, 0],
   [-1, 0],
   [1, 1],
   [-1, 1],
   [0, 2],
   [2, 0],
   [0, 0],
  ])
   if (o(e + t, a + s)) return [e + t, a + s];
  return [e, a];
 }
 function p(t) {
  for (const [e, a] of Object.entries(MAPS)) {
   const s = (a.objs || []).find((e) => e.scene === t);
   if (s) return { map: e, x: s.x, y: s.y };
   const o = (a.npcs || []).find((e) => e.talk === t);
   if (o) return { map: e, x: o.x, y: o.y, npc: 1 };
  }
  return null;
 }
 async function h(t, e) {
  try {
   if (e.startsWith("lair:") || e.startsWith("seal:")) {
    const a = e.slice(5);
    if ((await d(t, a), e.startsWith("lair:")))
     ((G.state.flags["sealHint_" + a] = 1), await G.busy(() => STORY.lair(a)));
    else {
     const t = MAPS[a].seals;
     (t.at.forEach(([e, a]) => Engine.setTile(e, a, t.to)),
      t.gates.forEach(([e, a]) => Engine.setTile(e, a, t.floor)),
      await G.busy(() => STORY.sealOpen(a)));
    }
    return;
   }
   if ("act1Ending" === e) return (await d(3, "pier"), void (await G.busy(() => G.act1Ending())));
   if ("act2Begin" === e)
    return (
     await d(3, "pier"),
     (G.state.flags.act1Done = 1),
     (G.state.party = ["me", "ying", "lan"]),
     void (await G.busy(() => STORY.act2Begin()))
    );
   if ("act2Ending" === e) return (await d(6, "summit"), void (await G.busy(() => STORY.act2Ending())));
   if ("kidnap" === e)
    return (
     await d(5, "twin"),
     ["done_batLab", "done_bulbLab", "done_ledLab", "keeperTold"].forEach((t) => {
      G.state.flags[t] = 1;
     }),
     delete G.state.flags.towerOpen,
     void (await G.busy(() => STORY.kidnap()))
    );
   if ("prologue" === e) return (await d(0), void (await G.busy(() => STORY.prologue())));
   if (e.startsWith("burn")) {
    const a = p(e);
    return (
     await d(t, a.map, f(a.map, a.x, a.y)),
     delete G.state.flags[e],
     void (await G.busy(() => STORY.burn(Number(e.slice(4)))))
    );
   }
   const a = p(e);
   (await d(t, a ? a.map : null, a ? f(a.map, a.x, a.y) : null),
    delete G.state.flags["done_" + e],
    "transport" === e && delete G.state.flags.transportDone);
   (["harborIntro", "fieldIntro", "liField", "lanternIntro"].includes(e)) || met(G.state.ch, /^boss/.test(e) ? "boss" : a && a.map);
   const s = Engine.findEnt((t) => t.scene === e || t.talk === e);
   s && "npc" !== s.kind
    ? await G.runScene(e, s)
    : Lab[e] || STORY[e]
      ? await G.runScene(e)
      : toast("找不到這段劇情：" + e);
  } catch (t) {
   (console.error(t), toast("無法開始：" + t.message));
  }
 }
 async function m(t, e) {
  try {
   const a = p(e);
   if (
    (await d(t, a ? a.map : null, a ? f(a.map, a.x, a.y) : null), delete G.state.flags["done_" + e], "reading" === e)
   )
    return (await G.busy(() => Lab.reading()), void Lab.close());
   if ("debate" === e) return (await G.busy(() => Lab.debate()), void Lab.close());
   if ("transport" === e) return (await G.busy(() => Lab.transport()), void Lab.close());
   const s = Engine.findEnt((t) => t.scene === e);
   await G.runScene(e, s || void 0);
  } catch (t) {
   (console.error(t), toast("無法開始：" + t.message));
  }
 }
 const u = { statue: 1, giant: 2, beast: 3, shadow: 4, ji: 5, shadowgiant: 1, oilbeast: 2, smokedragon: 3, opengolem: 4, twinserpent: 5, emberking: 6 };
 function g(t) {
  if (u[t]) return u[t];
  let e = 9;
  return (
   Object.values(MAPS).forEach((a) => {
    ((a.spawns || []).some((e) => e.ids.includes(t)) ||
     (a.myths || []).some((e) => e.id === t) ||
     (a.elites || []).some((e) => e.id === t)) &&
     (e = Math.min(e, a.ch || 1));
   }),
   9 === e ? 1 : Math.max(1, e)
  );
 }
 async function y(t, e) {
  try {
   const s = MONSTERS[t],
    o = Math.max(a, g(t));
   if ((G.live && G.state && G.state.ch === o ? Panel.close() : await d(o), met(G.state.ch, "boss" === e ? "boss" : G.state.map), G.healAll(), "boss" === e)) {
    const e = G.state;
    (Object.entries(ITEMS).forEach(([a, s]) => {
     s.vs === t &&
      ("battle" === s.kind
       ? (e.items[a] = (e.items[a] || 0) + 3)
       : (["suit", "head", "acc"].includes(s.kind) || ("weapon" === s.kind && !(ITEMS[e.equip.weapon] || {}).vs)) &&
         (e.owned.includes(a) || e.owned.push(a), (e.equip[s.kind] = a)));
    }),
     Art.clearCache("me_"),
     toast("已帶上對付首領的道具與裝備"),
     await G.fight([t], { boss: !0 }));
   } else
    "myth" === e
     ? await G.fight([t], { title: "迷思怪：" + s.name })
     : "elite" === e
       ? await G.fight([t], { title: "精英：" + s.name })
       : await G.fight([t, t].slice(0, 2 === i ? 1 : 2), { ranks: [i, i], title: i ? RANKS[i].pre + s.name : null });
  } catch (t) {
   (console.error(t), toast("無法開始：" + t.message));
  }
 }
 // ===== 第一幕測試：列出序章＋第一章每一個地點 =====
 const ACT1_MAPS = ["library", "tribe", "plaza", "altar"];
 // 第一幕測試版只列第一幕；教師測試版依章節列出全部地圖
 const ACT_CHS = window.YG_ACT1 ? [0, 1] : [0, 1, 2, 3, 4, 5];
 const CH_LABEL = ["序章", "第一章", "第二章", "第三章", "第四章", "第五章"];
 const actMaps = () => (window.YG_ACT1 ? ACT1_MAPS : Object.keys(MAPS).filter((k) => (MAPS[k].ch || 0) === actCh));
 let actCh = 1;
 const actChk = (() => {
  try {
   return JSON.parse(STORE.get("yg.act1chk") || "{}");
  } catch (t) {
   return {};
  }
 })();
 const actSave = () => STORE.set("yg.act1chk", JSON.stringify(actChk));
 function actRows() {
  const out = [],
   sceneName = (k) => (l.find((t) => t[1] === k) || [0, 0, k])[2],
   nm = (id) => NAMES[id] || (MONSTERS[id] || {}).name || id;
  actMaps().forEach((mk) => {
   const m = MAPS[mk];
   if (!m) return;
   const add = (kind, x, y, label, extra) =>
    out.push(Object.assign({ key: mk + ":" + kind + ":" + x + "," + y, map: mk, x: x, y: y, kind: kind, label: label }, extra || {}));
   m.start && add("start", m.start[0], m.start[1], "🚩 入口（起點）");
   (m.objs || []).forEach((o) =>
    "crystal" === o.type
     ? add("obj", o.x, o.y, "✦ 四時石碑（存檔・回復）")
     : "station" === o.type
       ? add("obj", o.x, o.y, "🧪 " + (o.label || o.scene) + (/^mural_/.test(o.scene) ? "：" + ((DEX.find((d) => "mural_" + d.k === o.scene) || {}).g || "") : ""), { lab: o.scene })
       : "trigger" === o.type
         ? add("obj", o.x, o.y, "🎬 劇情點：" + sceneName(o.scene), { scene: o.scene })
         : "pickup" === o.type
           ? add("obj", o.x, o.y, "📕 書架上的紅色農民曆", { scene: "pick_" + o.id })
           : add("obj", o.x, o.y, "◆ " + (o.label || o.id)),
   );
   (m.npcs || []).forEach((n) =>
    add("npc", n.x, n.y, (String(n.talk || "").startsWith("shop:") ? "🛒 商店：" + nm("vendor") : "💬 " + nm(n.id)), { npc: n.id }),
   );
   Object.entries(m.signs || {}).forEach(([k, v]) => {
    const [x, y] = k.split(",").map(Number);
    add("sign", x, y, "🪧 看板：" + String(v).slice(0, 14) + "…");
   });
   (m.warps || []).forEach((w) =>
    add("warp", w.x, w.y, "🚪 出口 → " + ((MAPS[w.to] || {}).name || w.to) + (w.need ? "（需要劇情進度）" : ""), { need: w.need }),
   );
   (m.myths || []).forEach((t) => add("myth", t.x, t.y, "👻 迷思怪：" + nm(t.id)));
   (m.elites || []).forEach((t) => add("elite", t.x, t.y, "⭐ 精英：" + nm(t.id)));
   (m.spawns || []).forEach((sp, i) => {
    const r = sp.rect;
    add("spawn", Math.round((r[0] + r[2]) / 2), Math.round((r[1] + r[3]) / 2), "🌫 小怪出沒區 " + (i + 1) + "（" + [...new Set(sp.ids)].map(nm).join("、") + "）");
   });
   m.seals &&
    (m.seals.at.forEach((p, i) => add("seal", p[0], p[1], "🏮 祈福燈 " + (i + 1) + "（點亮）")),
    (m.seals.gates || []).forEach((p) => add("gate", p[0], p[1], "🚧 封印石門")));
  });
  return out;
 }
 async function actGo(row, run) {
  try {
   const ch = MAPS[row.map].ch || 0;
   await d(row.map === "library" ? 0 : Math.max(ch, actCh), row.map, "start" === row.kind ? [row.x, row.y] : f(row.map, row.x, row.y));
   ((actChk[row.key] = 1), actSave());
   if (run && row.scene) return h(ch, row.scene);
   if (run && row.lab) return m(ch, row.lab);
   toast("已到：" + row.label.replace(/^\S+\s/, "") + "（走過去或按互動試試看）");
  } catch (t) {
   (console.error(t), toast("無法傳送：" + t.message));
  }
 }
 function actView() {
  const rows = actRows(),
   done = rows.filter((t) => actChk[t.key]).length;
  return `<div class="tt-bar"><b>${window.YG_ACT1 ? "劇情狀態" : "章節"}</b>${ACT_CHS.map((t) => `<button class="btn small ${t === actCh ? "" : "ghostbtn"}" data-actch="${t}">${CH_LABEL[t]}</button>`).join("")}<span class="muted">已測 ${done} / ${rows.length} 處</span><button class="btn small ghostbtn" data-actdo="open">🔓 打開${window.YG_ACT1 ? "第一幕" : "這一章"}所有通道</button><button class="btn small ghostbtn" data-actdo="reset">清除打勾</button></div><p class="muted">點地點名稱＝傳送到旁邊（自動打勾）；🎬／🧪 旁的「▶ 播放」會直接開始那段劇情或實驗。☐ 可以手動切換。</p><div class="tt-grid act-grid">${actMaps().filter((k) => MAPS[k])
   .map(
    (mk) =>
     `<div class="tt-col"><h3>${esc(MAPS[mk].name)}</h3>${rows
      .map((r, i) => [r, i])
      .filter(([r]) => r.map === mk)
      .map(
       ([r, i]) =>
        `<div class="act-row"><button class="act-ck" data-actck="${i}">${actChk[r.key] ? "☑" : "☐"}</button><button class="srow" data-actgo="${i}">${esc(r.label)}<small class="muted">（${r.x},${r.y}）</small></button>${r.scene || r.lab ? `<button class="btn small violet act-run" data-actrun="${i}" title="播放">▶</button>` : ""}</div>`,
      )
      .join("")}</div>`,
   )
   .join("")}</div>`;
 }
 function b() {
  const d = `<div class="tt-bar"><b>隊伍狀態</b>${t.map((t, e) => `<button class="btn small ${e === a ? "" : "ghostbtn"}" data-ch="${e}">${t}</button>`).join("")}<span class="muted">等級</span><select id="ttLv"><option value="0">依章節</option>${[1, 3, 5, 8, 10, 12, 15, 20].map((t) => `<option value="${t}" ${t === s ? "selected" : ""}>Lv ${t}</option>`).join("")}</select></div>`;
  if ("act1" === e) return actView();
  if ("map" === e) {
   const e = Object.entries(MAPS).sort((t, e) => (t[1].ch || 0) - (e[1].ch || 0));
   return (
    d +
    `<p class="muted">先選「隊伍狀態」（決定同伴、裝備與劇情進度），再點地圖直接傳送過去。</p><div class="tt-grid">${[
     0, 1, 2, 3, 4, 5, 6,
    ]
     .map(
      (a) =>
       `<div class="tt-col"><h3>${t[a]}</h3>${e
        .filter(([, t]) => (t.ch || 0) === a)
        .map(
         ([t, e]) =>
          `<button class="srow" data-map="${t}"><b>${esc(e.name)}</b><span class="muted">${e.seals ? "🔒 首領迷宮" : (e.spawns || []).length ? "野外・有小怪" : e.town ? "城鎮" : ""}</span></button>`,
        )
        .join("")}</div>`,
     )
     .join("")}</div>`
   );
  }
  if ("story" === e)
   return (
    d.replace("隊伍狀態", "（劇情會自動設定章節）") +
    `<div class="tt-grid">${[0, 1, 2, 3, 4, 5, 6]
     .map(
      (e) =>
       `<div class="tt-col"><h3>${t[e]}</h3>${l
        .filter((t) => t[0] === e)
        .map(([t, e, a]) => `<button class="srow" data-scene="${t}|${e}">🎬 ${esc(a)}</button>`)
        .join("")}</div>`,
     )
     .join("")}</div>`
   );
  if ("lab" === e)
   return `<p class="muted">每個實驗都可以重複做，會自動帶到實驗所在的地圖。</p><div class="tt-grid">${[
    1, 2, 3, 4, 5, 6,
   ]
    .map(
     (e) =>
      `<div class="tt-col"><h3>${t[e]}</h3>${c
       .filter((t) => t[0] === e)
       .map(([t, e, a]) => `<button class="srow" data-lab="${t}|${e}">🧪 ${esc(a)}</button>`)
       .join("")}</div>`,
    )
    .join("")}</div>`;
  if ("fight" === e) {
   const e = (function () {
     const t = { mob: [], myth: [], elite: [], boss: [] };
     return (
      Object.entries(MONSTERS).forEach(([e, a]) => {
       a.residue ||
        "residue" === e ||
        (a.boss ? t.boss : a.myth ? t.myth : a.elite ? t.elite : a.talkOnly ? t.myth : t.mob).push([e, a]);
      }),
      Object.values(t).forEach((t) => t.sort((t, e) => (t[1].lv || 0) - (e[1].lv || 0))),
      t
     );
    })(),
    a = (e, a, s, o) =>
     `<h3>${e}</h3>${o ? `<p class="muted">${o}</p>` : ""}<div class="tt-mons">${a
      .map(([e, a]) => {
       return `<button class="srow" data-fight="${s}|${e}">${((o = a.art || e), `<span class="fico">${Art.monster(o)}</span>`)}<span><b>${esc(a.name)}</b><br><span class="muted">${t[g(e)]}・Lv${a.lv || "?"}${a.c && CONCEPT_NAMES[a.c] ? "・" + esc(CONCEPT_NAMES[a.c]) : ""}</span></span></button>`;
       var o;
      })
      .join("")}</div>`;
   return (
    d.replace("隊伍狀態", "隊伍狀態（最低）") +
    `<p class="muted">會自動使用怪物出現那一章的隊伍；若要用更強的隊伍，可以選較後面的章節或調高等級。</p><div class="tt-bar"><b>小怪強度</b>${RANKS.map((t, e) => `<button class="btn small ${e === i ? "" : "ghostbtn"}" data-rank="${e}">${t.pre || "普通"}${"★".repeat(e)}</button>`).join("")}</div>` +
    a("首領", e.boss, "boss", "直接進入首領戰（含體力剩七成的「關鍵推理」）。要看首領前的劇情，請到「劇情」分頁。") +
    a("迷思怪（只能交涉）", e.myth, "myth") +
    a("精英", e.elite, "elite") +
    a("小怪", e.mob, "mob")
   );
  }
  if ("quiz" === e) {
   const t = QB.all,
    e = [...new Set(t.map((t) => t.act))].sort();
   let a = t.filter((t) => t.act === o);
   "fig" === n ? (a = a.filter((t) => t.fig || t.pass)) : "all" !== n && (a = a.filter((t) => t.t === n));
   const s = (t) =>
     "tf" === t.t ? (t.a ? "○ 對" : "╳ 錯") : "single" === t.t ? t.o[t.a] : t.a.map((e) => t.o[e]).join("、"),
    i = { tf: "是非", single: "單選", multi: "複選" };
   return `<div class="tt-bar">${e.map((e) => `<button class="btn small ${e === o ? "" : "ghostbtn"}" data-qact="${e}">活動 ${e}（${t.filter((t) => t.act === e).length}）</button>`).join("")}</div>\n        <div class="tt-bar"><b>題型</b>${[
    ["all", "全部"],
    ["tf", "是非"],
    ["single", "單選"],
    ["multi", "複選"],
    ["fig", "有圖／閱讀"],
   ]
    .map(([t, e]) => `<button class="btn small ${t === n ? "" : "ghostbtn"}" data-qf="${t}">${e}</button>`)
    .join(
     "",
    )}<span class="muted">共 ${a.length} 題・點題目可以實際作答</span></div>\n        <div class="tt-qlist">${a.map((t) => `<button class="srow tt-q" data-q="${esc(t.id)}"><span class="tag">${i[t.t]}</span><span class="tag">${esc(t.lv || "")}</span>${t.fig ? '<span class="tag">圖</span>' : ""}${t.pass ? '<span class="tag">閱讀</span>' : ""}<span class="tt-qt">${esc(t.q)}</span><span class="tt-qa">答：${esc(s(t))}<span class="muted">　題號 ${esc(t.id)}・${esc(CONCEPT_NAMES[t.c] || t.c)}</span></span></button>`).join("")}</div>`;
  }
  const f = (t, e, a) =>
   `<button class="btn small ${r[t] ? "" : "ghostbtn"}" data-tg="${t}">${e}：${r[t] ? "開" : "關"}</button><span class="muted">${a}</span>`;
  return `<div class="tt-tools"><div>${f("god", "🛡 無敵", "戰鬥中隊伍不會倒下")}</div><div>${f("noEnc", "🚫 不遇敵", "走在地圖上不會碰到小怪")}</div>\n      <div><button class="btn small ${G.fastText ? "" : "ghostbtn"}" data-tg="fast">⏩ 對話快轉：${G.fastText ? "開" : "關"}</button><span class="muted">劇情文字直接顯示、不用等讀完</span></div></div>\n      <div class="row" style="flex-wrap:wrap">${[
   ["heal", "❤️ 全員回復"],
   ["lv", "⬆ 全員升 2 級"],
   ["gold", "💰 銅錢 +500"],
   ["items", "🎒 各種道具 ×5"],
   ["spirits", "✨ 取得全部精靈與素材"],
   ["dex", "📖 圖鑑全開"],
   ["day", "📅 時間快轉一天（迷思殘影出現）"],
   ["seals", "🔓 打開目前迷宮的封印"],
   ["save", "💾 在這裡存檔"],
  ]
   .map(([t, e]) => `<button class="btn small violet" data-do="${t}">${e}</button>`)
   .join(
    "",
   )}</div>\n      <p class="muted">教師測試版的存檔和設定，和學生用的離線版分開存放，不會互相覆蓋。學生不會看到這些工具。</p>`;
 }
 function w(t) {
  if (Battle.active) return toast("戰鬥中不能開測試台，請先結束戰鬥。");
  if (G.locked || Dialog.open) return toast("劇情進行中，請等劇情結束再開測試台。");
  (t && (e = t), Engine.pause(), $("#login").classList.remove("active"));
  const l = Panel.open(
   `<button class="btn small red x" id="ttClose">關閉</button><h2>${window.YG_ACT1 ? "📍 第一幕測試台" : "🧪 教師測試台"}</h2><div class="tabs">${[
    ["act1", window.YG_ACT1 ? "📍 第一幕地點" : "📍 各章地點"],
    ["map", "🗺 章節與地圖"],
    ["story", "🎬 劇情"],
    ["lab", "🧪 實驗"],
    ["fight", "⚔ 戰鬥"],
    ["quiz", "📝 題庫"],
    ["tools", "🛠 工具"],
   ]
    .map(([t, a]) => `<button class="btn small ${t === e ? "on" : ""}" data-tt="${t}">${a}</button>`)
    .join("")}</div><div class="tt-body">${b()}</div>`,
   { wide: !0 },
  );
  (($("#ttClose").onclick = () => {
   (Panel.close(), G.live ? Engine.resume() : ($("#login").classList.add("active"), titleScreen()));
  }),
   $$("[data-tt]", l).forEach((t) => {
    t.onclick = () => w(t.dataset.tt);
   }),
   $$("[data-ch]", l).forEach((t) => {
    t.onclick = () => {
     ((a = Number(t.dataset.ch)), w());
    };
   }));
  const c = $("#ttLv", l);
  return (
   c &&
    (c.onchange = () => {
     ((s = Number(c.value)), w());
    }),
   $$("[data-rank]", l).forEach((t) => {
    t.onclick = () => {
     ((i = Number(t.dataset.rank)), w());
    };
   }),
   $$("[data-actch]", l).forEach((t) => {
    t.onclick = () => ((actCh = Number(t.dataset.actch)), w());
   }),
   $$("[data-actgo]", l).forEach((t) => {
    t.onclick = () => actGo(actRows()[Number(t.dataset.actgo)], !1);
   }),
   $$("[data-actrun]", l).forEach((t) => {
    t.onclick = () => actGo(actRows()[Number(t.dataset.actrun)], !0);
   }),
   $$("[data-actck]", l).forEach((t) => {
    t.onclick = () => {
     const r = actRows()[Number(t.dataset.actck)];
     (actChk[r.key] ? delete actChk[r.key] : (actChk[r.key] = 1), actSave(), w());
    };
   }),
   $$("[data-actdo]", l).forEach((t) => {
    t.onclick = async () => {
     if ("reset" === t.dataset.actdo) {
      for (const k in actChk) delete actChk[k];
      return (actSave(), w());
     }
     (G.live || (await d(Math.max(1, actCh), actMaps().find((k) => MAPS[k].start) || "plaza")),
      Object.keys(MAPS)
       .filter((k) => (MAPS[k].ch || 0) <= Math.max(1, actCh))
       .forEach((k) => (MAPS[k].warps || []).forEach((p) => p.need && (G.state.flags[p.need] = 1))));
     const pl = Engine.player,
      mk = G.state.map;
     (Engine.load(mk, pl ? Math.round(pl.x) : G.state.x, pl ? Math.round(pl.y) : G.state.y), Engine.resume(), toast("第一幕的通道都打開了"), w());
    };
   }),
   $$("[data-map]", l).forEach((t) => {
    t.onclick = async () => {
     const e = t.dataset.map;
     (await d(Math.max(a, MAPS[e].ch || 0), e), toast("已傳送到 " + MAPS[e].name));
    };
   }),
   $$("[data-scene]", l).forEach((t) => {
    t.onclick = () => {
     const [e, a] = t.dataset.scene.split("|");
     h(Number(e), a);
    };
   }),
   $$("[data-lab]", l).forEach((t) => {
    t.onclick = () => {
     const [e, a] = t.dataset.lab.split("|");
     m(Number(e), a);
    };
   }),
   $$("[data-fight]", l).forEach((t) => {
    t.onclick = () => {
     const [e, a] = t.dataset.fight.split("|");
     y(a, e);
    };
   }),
   $$("[data-qact]", l).forEach((t) => {
    t.onclick = () => {
     ((o = t.dataset.qact), w());
    };
   }),
   $$("[data-qf]", l).forEach((t) => {
    t.onclick = () => {
     ((n = t.dataset.qf), w());
    };
   }),
   $$("[data-q]", l).forEach((t) => {
    t.onclick = async () => {
     const e = QB.byId(t.dataset.q),
      a = $(".tt-qlist", l) ? $(".tt-qlist", l).scrollTop : 0;
     (Panel.close(),
      G.state || (G.state = G.fresh()),
      await Quiz.ask(e, { title: "題庫預覽（題號 " + e.id + "）" }),
      w("quiz"));
     const s = $(".tt-qlist");
     s && (s.scrollTop = a);
    };
   }),
   $$("[data-tg]", l).forEach((t) => {
    t.onclick = () => {
     const e = t.dataset.tg;
     ("fast" === e ? (G.fastText = !G.fastText) : (r[e] = !r[e]), w());
    };
   }),
   $$("[data-do]", l).forEach((t) => {
    t.onclick = () =>
     (function (t) {
      if (!G.live) return toast("請先從「章節與地圖」進入遊戲。");
      const e = G.state;
      "heal" === t && (G.healAll(), toast("全員回復"));
      "lv" === t &&
       (e.party.forEach((t) => {
        e.members[t].lv += 2;
       }),
       G.healAll(),
       toast("全員 +2 級"));
      "gold" === t && ((e.gold += 500), toast("銅錢 +500"));
      "items" === t &&
       (Object.keys(ITEMS).forEach((t) => {
        ("use" !== ITEMS[t].kind && "battle" !== ITEMS[t].kind) || (e.items[t] = (e.items[t] || 0) + 5);
       }),
       toast("道具已補充"));
      "spirits" === t &&
       (Object.keys(SPIRITS).forEach((t) => {
        (e.spirits.includes(t) || e.spirits.push(t), (e.dex[SPIRITS[t].from] = "recruited"));
       }),
       ["wick", "shard", "silk", "seed", "fossil", "filter", "button"].forEach((t) => {
        e.items[t] = (e.items[t] || 0) + 6;
       }),
       toast("已取得全部精靈與素材"));
      "dex" === t &&
       (Object.keys(MONSTERS).forEach((t) => {
        e.dex[t] || (e.dex[t] = "beaten");
       }),
       toast("圖鑑全開"));
      "day" === t &&
       (STORE.set("yg.dayShift", Number(STORE.get("yg.dayShift") || 0) + 1),
       Engine.spawnResidues(),
       toast("時間快轉一天"));
      if ("seals" === t) {
       const t = (MAPS[e.map] || {}).seals;
       if (!t) return toast("目前不在首領迷宮");
       (t.at.forEach(([e, a]) => Engine.setTile(e, a, t.to)),
        t.gates.forEach(([e, a]) => Engine.setTile(e, a, t.floor)),
        (e.flags["seals_" + e.map] = 1),
        toast("封印已打開"));
      }
      "save" === t && G.save().then(() => toast("已存檔"));
      (G.updateHud(), w("tools"));
     })(t.dataset.do);
   }),
   l
  );
 }
 return {
  init: function t() {
   if (!window.YG_TEACHER || t.done) return;
   ((t.done = !0), (document.title = window.YG_ACT1 ? "守鐘人・第一幕測試版" : "守鐘人・教師測試版"));
   const e = document.getElementById("quiz");
   e &&
    window.MutationObserver &&
    new MutationObserver(() => document.body.classList.toggle("qon", e.classList.contains("active"))).observe(e, {
     attributes: !0,
     attributeFilter: ["class"],
    });
   const a = document.createElement("button");
   ((a.id = "ttBtn"),
    (a.className = "btn small violet"),
    (a.textContent = "🧪 測試台"),
    (a.onclick = () => w()),
    document.body.appendChild(a));
   const s = () => {
    const t = $("#loginCard");
    if (!t || !t.children.length || $("#ttTitle")) return;     // 選單還沒排好就先不加
    const e = document.createElement("div");
    ((e.className = "row"),
     (e.style.justifyContent = "center"),
     (e.innerHTML = (window.YG_ACT1 ? '<button class="btn violet" id="ttTitle">📍 第一幕測試：所有地點一覽</button>' : '<button class="btn violet" id="ttTitle">🧪 教師測試台：全五章所有地點、劇情、戰鬥一覽</button>')));
    const a = t.querySelector(".row:last-of-type") || t;
    (a.after ? a.after(e) : t.appendChild(e),
     ($("#ttTitle").onclick = () => {
      (Music.init(), w("act1"));
     }));
    const s = t.querySelector(".tag");
    s && (s.textContent = window.YG_ACT1 ? "📍 第一幕測試版" : "🧪 教師測試版");
   };
   s();
   const o = window.titleScreen;
   "function" == typeof o &&
    (window.titleScreen = function () {
     const r = o();
     s();
     return r;
    });
   const n = document.createElement("button");
   ((n.id = "ttWin"),
    (n.className = "btn small red"),
    (n.textContent = "⏹ 立刻勝利（測試用）"),
    (n.style.display = "none"),
    (n.onclick = () => Battle.debugWin()),
    document.body.appendChild(n),
    setInterval(() => {
     ((n.style.display = Battle.active ? "" : "none"),
      (a.style.display =
       Battle.active || Dialog.open || G.locked || $("#login").classList.contains("active") ? "none" : ""));
    }, 300));
   const i = G.onEncounter;
   ((G.onEncounter = function (t) {
    if (!r.noEnc || (t && (MONSTERS[t.id] || {}).myth)) return i.apply(this, arguments);
   }),
    setInterval(() => {
     r.god &&
      Battle.active &&
      G.state &&
      G.state.party.forEach((t) => {
       const e = G.state.members[t];
       e && e.hp < 0.3 * G.stats(t).hp && (e.hp = G.stats(t).hp);
      });
    }, 150));
  },
  open: w,
  setup: d,
  runScene: h,
  runLab: m,
  fight: y,
  T: r,
  SCENES: l,
  LABS: c,
 };
})();
if (((window.TeacherTest = TeacherTest), window.YG_TEACHER)) {
 const t = () => setTimeout(() => TeacherTest.init(), 0);
 "loading" !== document.readyState ? t() : document.addEventListener("DOMContentLoaded", t);
}

