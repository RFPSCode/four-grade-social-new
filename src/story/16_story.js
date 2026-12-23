// ===== 劇情流程（依小說改編；台詞在 15a_lines.js 的 SL）=====
const STORY = (() => {
 const F = () => G.state.flags,
  has = (k) => !!F()[k],
  set = (k, v) => (F()[k] = v == null ? 1 : v);
 const clone = (lines) =>
  lines.map((l) => {
   const o = l[2] ? Object.assign({}, l[2]) : null;
   if (o && o.bg === "@map") o.bg = G.state.map;
   return o ? [l[0], l[1], o] : [l[0], l[1]];
  });
 // 第一行補上場景與在場角色
 async function play(key, opt) {
  if ("string" == typeof key && !ASSET.storyReady(key)) {
   Loader.hold("載入劇情分鏡", "正在下載圖片…");     // 由對話的第一句關閉
   await ASSET.story(key);
  }
  opt = opt || {};
  let src = Array.isArray(key) ? key : SL[key];
  if (!src || !src.length) return void Loader.release();
  const from = opt.from || 0;
  if (!Array.isArray(key) && (opt.from != null || opt.to != null)) src = src.slice(from, opt.to == null ? src.length : opt.to);
  const lines = clone(src);
  // 漫畫分鏡過場：依台詞位置換成漫畫格子
  // 劇情過場：導演依每一句台詞決定鏡頭（全景／中景／近景／特寫／漫畫分鏡格）
  const cine = !Array.isArray(key) && typeof Director !== "undefined" && Director.plan(key, lines, from, src);
  const mm = !cine && !Array.isArray(key) && typeof MANGA_MAP !== "undefined" && MANGA_MAP[key];
  if (mm)
   lines.forEach((l, i) => {
    let ent = null;
    for (const e of mm) if (e[0] <= i + from) ent = e;
    if (!ent) return;
    const o = (l[2] = Object.assign({}, l[2] || {}));
    if (ent[1]) o.bg = "manga:" + ent[1] + ":" + ent[2];
    else if (ent[0] === i + from) o.bg = opt.bg || G.state.map;
   });
  if (opt.cast || opt.bg || opt.music) {
   const o = (lines[0][2] = Object.assign({}, lines[0][2] || {}));
   if (opt.cast && !o.cast && !o.cine) o.cast = opt.cast;
   if (opt.bg && !o.bg && !o.cine) o.bg = opt.bg;
   if (opt.music && !o.music) o.music = opt.music;
  }
  await Dialog.play(Array.isArray(key) ? opt.id || "x" + Math.random() : opt.from != null || opt.to != null ? opt.id || key + "_" + from : key, lines);
  if (!opt.keep) Stage.hide();
 }
 const say = (id, lines, opt) => play(lines, Object.assign({ id: id }, opt || {}));
 const party = () => G.state.party;
 const castNow = (extra) => party().slice(0, 4).map((p) => [p, "normal"]).concat(extra || []);
 // ---------- 歲時圖鑑（十六族） ----------
 function dexOn(k) {
  return has("dex_" + k);
 }
 function dexCount() {
  return DEX.filter((d) => dexOn(d.k)).length;
 }
 async function dexCard(k, quiz) {
  const d = DEX.find((x) => x.k === k);
  if (!d) return;
  const first = !dexOn(k);
  set("dex_" + k);
  first && (await DexArt.reveal(k, dexOn));
  await new Promise((res) => {
   Panel.open(
    `<h2>📖 歲時圖鑑｜${esc(d.g)}・${esc(d.c)}</h2><div class="note" style="font-size:1.08em;line-height:1.8">${rubyText(d.t)}</div><p class="muted">${d.src === "☆" ? "☆ 教師手冊補充，認識就好、不必背。" : "★ 課本內容。"}　目前圖鑑：${dexCount()} / 16</p><div class="row"><span class="sp"></span><button class="btn" id="dxOk">${first ? "收進圖鑑" : "關閉"}</button></div>`,
    { wide: !0, icon: "book" },
   );
   Music.sfx(first ? "magic" : "click");
   $("#dxOk").onclick = () => {
    Panel.close();
    res();
   };
  });
  if (quiz && d.q && first) {
   const q = Object.assign({ id: "dex_" + k, act: d.ch <= 1 ? "3-1" : d.ch === 3 ? "4-1" : "4-2", lv: "易", exp: "" }, d.q);
   q.c = conceptOf(q);
   const r = await Quiz.ask(q, { title: "圖鑑小問答", ctx: "npc" });
   if (r.ok) {
    G.state.gold += 8;
    toast("答對了！得到 8 銅錢");
   }
  }
 }
 // ---------- 居民的考題 ----------
 async function npcQuiz(id) {
  const m = NPCQ[id];
  if (!m || has("npcq_" + id)) return !0;
  let q = null;
  if (m.q) q = Object.assign({ id: "pz_" + id, act: CH_ACT[G.state.ch], lv: "中", exp: m.q.exp || "" }, m.q);
  else {
   const re = new RegExp(m.kw || "^$");
   const act = CH_ACT[G.state.ch];
   let pool = QB.all.filter((x) => x.act === act && re.test(x.q + " " + (x.o || []).join(" ")) && x.t !== "qa");
   if (!pool.length) pool = QB.all.filter((x) => x.act === act && x.t !== "qa");
   const asked = G.state.asked;
   const minA = Math.min(...pool.map((x) => asked[x.id] || 0));
   pool = pool.filter((x) => (asked[x.id] || 0) === minA);
   q = pick(pool);
  }
  if (!q) return !0;
  q.c = q.c || conceptOf(q);
  if (m.intro) await say("nq0_" + id, [["narr", m.intro]]);
  const r = await Quiz.ask(q, { title: (NAMES[id] || "居民") + "的考題", ctx: "npc" });
  if (r.aborted) return !1;
  if (r.ok) {
   set("npcq_" + id);
   if (m.win && m.win.length) await say("nqw_" + id, m.win);
   if (m.item) {
    G.give("millet");
    toast(Icons.html("millet", 24) + " 得到小米糕");
   } else {
    G.state.gold += 10;
    toast("得到 10 銅錢");
   }
   return !0;
  }
  await say("nqn_" + id, [["narr", "沒關係，答錯的題目會變成「迷思殘影」，之後會再出現讓你複習。想好了再來找我。"]]);
  return !1;
 }
 // 通用居民：第一次播放小說段落，之後播放短對話；再接居民的考題
 async function npc(id, ch, opt) {
  opt = opt || {};
  const sk = opt.step || `c${ch}_s_${id}`;
  if (SL[sk] && !has("seen_" + sk)) {
   await play(sk, { cast: opt.cast });
   set("seen_" + sk);
  } else if (SL[`c${ch}_e_${opt.ent || id}_talk`]) await play(`c${ch}_e_${opt.ent || id}_talk`);
  else if (opt.lines) await say("t_" + id, opt.lines);
  if (opt.flag) set(opt.flag);
  if (opt.dex) for (const k of [].concat(opt.dex)) dexOn(k) || (await dexCard(k, !0));
  if (NPCQ[opt.q || id]) await npcQuiz(opt.q || id);
  await after(id);
 }
 // ---------- 章節切換 ----------
 const KE = [36, 36, 30, 24, 18, 6];
 async function nextChapter(ch, map, x, y) {
  G.state.ch = ch;
  ASSET.packed && (ASSET.prefetchChapter(ch), ASSET.prefetchChapter(ch + 1));
  G.state.core = KE[ch];
  G.state.shards = Math.max(G.state.shards || 0, ch - 1);
  await G.chapterCard(ch);
  await G.goto(map, x, y, { save: 1 });
 }
 async function bossFight(id, opt) {
  return G.fight([id], Object.assign({ boss: 1, title: "首領：" + MONSTERS[id].name }, opt || {}));
 }
 // ---------- 進度檢查（劇情或實驗結束後） ----------
 async function after(key) {
  const f = F();
  if (G.state.ch === 1 && !f.altarOpen && f.c1_grandma && f.c1_church && f.c1_temple && f.done_faithLab) {
   f.altarOpen = 1;
   await say("c1_open", [
    ["wadan", "部落、小廟、教堂……大家原來都在祈求差不多的事。", { mood: "think" }],
    ["me", "石像在廣場東邊的祭壇。我們去讓它聽見不一樣的聲音。", { mood: "serious" }],
    ["narr", "【目標】廣場東邊的小路通往「噤聲祭壇」。先到四時石碑存檔，準備好再出發。"],
   ]);
   G.segment(1, 0);
  }
  if (G.state.ch === 2 && !f.demoOpen && f.c2_yan && f.c2_cloth && f.c2_soup && f.done_streetLab) {
   f.demoOpen = 1;
   await say("c2_open", [
    ["narr", "街尾傳來鐵爪刮過屋瓦的聲音。拆除工地的鐵門半開著。"],
    ["me", "老街要有人、有生意，才是活的。我們去讓巨人看看。", { mood: "serious" }],
    ["narr", "【目標】老街東邊的路口通往「拆除工地」。"],
   ]);
   G.segment(2, 0);
  }
  if (G.state.ch === 3 && !f.c3_li_fixed && f.c3_bunun && f.c3_tao && f.c3_rukai) {
   await play("c3_s_li2", { cast: [["li", "happy"], ["me", "happy"]] });
   f.c3_li_fixed = 1;
   G.join("li");
   Art.clearCache("li_");
  }
  if (G.state.ch === 3 && !f.noonOpen && f.c3_bunun && f.c3_tao && f.c3_rukai && (f.c3_li_fixed || f.done_boss3) && f.liJoined && f.done_fieldLab) {
   f.noonOpen = 1;
   await say("c3_open", [
    ["li", "我知道現在該做什麼了。鐘臺在山海之間的東邊。", { mood: "happy" }],
    ["narr", "【目標】山海之間東邊的山路通往「正午鐘臺」。"],
   ]);
   G.segment(3, 0);
  }
  if (G.state.ch === 4 && !f.c4_taken && f.c4_murals && f.done_festLab) {
   f.c4_taken = 1;
   await play("c4_hall2");
   await play("c4_taken");
   party().includes("deng") && G.leave("deng");
   f.nightOpen = 1;
   await say("c4_open", [["narr", "【目標】月曆館東邊的走廊深處，裂開了一條往下的樓梯，通往「長夜迴廊」。"]]);
   G.segment(4, 0);
  }
  if (G.state.ch === 5 && !f.towerOpen && f.c5_job && f.c5_nation && f.c5_foreign && f.c5_issue && f.done_dayLab) {
   f.towerOpen = 1;
   await say("c5_open", [
    ["li", "四時鐘塔的大門打開了。最後一段路。", { mood: "serious" }],
    ["narr", "【目標】港城北邊的大門通往「四時鐘塔」。"],
   ]);
   G.segment(5, 0);
  }
  G.updateHud();
 }
 // ---------- 目標指引 ----------
 function objective() {
  const t = G.state,
   f = t.flags,
   a = (k) => !!f[k],
   s = (map, x, y, txt, d) => ({ map: map, x: x, y: y, t: txt, d: d });
  const npcAt = (map, id) => (MAPS[map].npcs || []).find((n) => n.id === id) || { x: null, y: null };
  const objAt = (map, id) => (MAPS[map].objs || []).find((n) => n.id === id || n.scene === id) || { x: null, y: null };
  const N = (map, id, txt, d) => {
   const n = npcAt(map, id);
   return s(map, n.x, n.y, txt, d);
  };
  const O = (map, id, txt, d) => {
   const n = objAt(map, id);
   return s(map, n.x, n.y, txt, d);
  };
  const seal = (map, txt) => {
   const o = MAPS[map].seals,
    n = o.at.filter(([x, y]) => G.tileOf(map, x, y) === o.from);
   if (!n.length) return null;
   const i = t.map === map ? [t.x, t.y] : o.at[0],
    r = n.slice().sort((p, q) => Math.hypot(p[0] - i[0], p[1] - i[1]) - Math.hypot(q[0] - i[0], q[1] - i[1]))[0];
   return s(map, r[0], r[1], `${txt}（還剩 ${n.length} 個）`, o.hint);
  };
  if (f.pendingGoto) return s(t.map, null, null, "下一章還沒開放", "等老師開放下一章後，摸一下四時石碑就能出發。");
  if (t.ch === 0) return a("got_almanac") ? null : O("library", "almanac", "到最裡面的書架找一本最舊的書", "管理員阿姨說，舊書都在圖書館最裡面那排書架。");
  if (t.ch === 1) {
   if (!a("wadanJoined")) return O("tribe", "tribeIntro", "看看這座山上的部落", "");
   if (!a("c1_grandma")) return N("tribe", "grandma", "跟瓦旦回部落看奶奶", "雅外奶奶坐在織布機前。");
   if (!a("c1_church")) return N("plaza", "pastor", "到山腳廣場的教堂找牧師", "從部落往南走，就是山腳廣場。教堂在廣場右上方。");
   if (!a("c1_temple")) return N("plaza", "temple", "問廟公阿伯，廟裡拜的是誰", "紅瓦小廟在廣場左上方。");
   if (!a("done_faithLab")) return O("plaza", "faithLab", "到「信仰小研究所」整理信仰卡片", "研究所在廣場下方的田邊。");
   if (!a("done_boss1")) return seal("altar", "點亮祭壇裡的祈福燈") || O("altar", "boss1", "打倒首領：噤聲石像", "石門開了！它只怕「信仰」和「真相」屬性的攻擊。");
  }
  if (t.ch === 2) {
   if (!a("seen_c2_intro")) return O("harbor", "harborIntro", "在河港上岸", "");
   if (!a("c2_yan")) return N("street", "yan", "跟屋簷上的小精靈說話", "從河港往北走，就是老街。");
   if (!a("c2_cloth")) return N("street", "cloth", "到街頭的布莊看看", "");
   if (!a("c2_craft")) return N("street", "craft", "到街尾的工藝店看看", "");
   if (!a("c2_basket")) return N("street", "basket", "竹籃店老闆好像要搬走了", "");
   if (!a("seen_c2_s_yan2")) return a("yanJoined") ? N("street", "soup", "去街尾看看簷簷沒介紹的那間湯店", "") : N("street", "yan", "簷簷坐在屋脊上，去找他說說話", "");
   if (!a("c2_soup")) return N("street", "soup", "簷簷從沒介紹過的那間湯店", "");
   if (!a("done_streetLab")) return O("street", "streetLab", "坐上「老街時光機」", "時光機在老街左邊的廟旁。");
   if (!a("done_boss2")) return seal("demolish", "替工地裡的老屋點燈") || O("demolish", "boss2", "打倒首領：拆樓怪手巨人", "用「老街」屬性撕掉它的拆除令。");
  }
  if (t.ch === 3) {
   if (!a("c3_li_meet")) return N("field", "li", "到曆書屋看看", "曆書屋在稻田右上方。");
   if (!a("c3_bunun")) return N("mount", "bunun", "請教山上的布農族長者", "從稻田往東走，就是山海之間。");
   if (!a("c3_rukai")) return N("mount", "rukai", "請教魯凱族獵人", "");
   if (!a("c3_tao")) return N("mount", "tao", "請教海邊的達悟族叔叔", "");
   if (!a("c3_li_fixed")) return a("liJoined") ? O("field", "fieldLab", "到「晨昏觀測站」分一分作息", "觀測站在稻田左下方。") : N("field", "li", "回曆書屋，把小曆縫回同一本", "");
   if (!a("done_fieldLab")) return O("field", "fieldLab", "到「晨昏觀測站」分一分作息", "觀測站在稻田左下方。");
   if (!a("done_boss3")) return seal("noontower", "讓日晷的影子動起來") || O("noontower", "boss3", "打倒首領：永晝鐘獸", "斗笠能擋強光，「自然」屬性能驅散強光。");
  }
  if (t.ch === 4) {
   if (!a("c4_deng")) return N("lantern", "deng", "跟提著兔子燈的男孩說話", "");
   if (!a("c4_keeper")) return N("museum", "keeper", "到大街盡頭的祭典月曆館", "從大街往北走。");
   if (!a("c4_murals")) {
    const k = MURAL_ORDER.find((k) => !dexOn(k));
    return O("museum", "mu_" + k, "照月份點亮祭典壁畫（" + MURAL_ORDER.filter(dexOn).length + "/10）", "從四月那一幅開始看。");
   }
   if (!a("done_festLab")) return O("museum", "festLab", "轉一轉「節慶時間輪」", "時間輪在月曆館左下方。");
   if (!a("done_boss4")) {
    if (t.map !== "nightmaze") return s("museum", 21, 3, "走進長夜迴廊救燈燈", "月曆館東邊的走廊。");
    const sl = seal("nightmaze", "點亮節慶燈籠");
    if (sl) return sl;
    for (const p of ["puzzle1", "puzzle2", "puzzle3"]) if (!a("done_" + p)) return O("nightmaze", p, "解開謎題門", "燈燈就在最後一道門後面。");
    return O("nightmaze", "boss4", "打倒首領：無節之影", "它只怕「節慶」和「信仰」屬性。");
   }
  }
  if (t.ch === 5) {
   if (!a("c5_job")) return N("city", "teacher5", "看看職業街的小旗子", "");
   if (!a("c5_nation")) return N("city", "monument", "到紀念廣場看石碑", "");
   if (!a("c5_foreign")) return N("city", "vendor5", "逛逛多國市集", "");
   if (!a("c5_issue")) return N("city", "kid", "看看地球日的海報", "");
   if (!a("done_dayLab")) return O("city", "dayLab", "到「節日分類館」分一分節日", "");
   if (!a("done_boss5")) return seal("tower", "讓停住的鐘重新走動") || O("tower", "boss5", "鐘塔頂層：寂鐘公", "用「真相」屬性卸下他的停擺齒輪。");
  }
  return null;
 }
 // =========================================================
 const S = {
  objective: objective,
  after: after,
  play: play,
  dexCard: dexCard,
  dexCount: dexCount,
  async prologue() {
   await play("pro", { from: 0, to: 7, id: "pro_a" });
   await say("pro_b", [["narr", "（點一下地圖，角色就會走過去。走到最裡面的書架，點一下發亮的地方。）"]]);
  },
  async librarian() {
   await say("lib", has("got_almanac") ? [["librarian", "找到了嗎？快去文化週的展覽桌吧。"]] : [["librarian", "舊的都在最裡面那排，灰塵自己挑。"]]);
  },
  async pick_almanac() {
   G.give("almanac");
   await play("pro", { from: 7, to: 22, id: "pro_c" });
   await play("pro", { from: 22, id: "pro_d" });
   await nextChapter(1, "tribe", 10, 13);
  },
  // ---------- 第一章 ----------
  async tribeIntro() {
   await play("c1_intro", { bg: "tribe" });
   await G.fight(["fog0"], { title: "怪罪之霧出現了！", tip: "每次攻擊都要先答題：答對威力 130%，答錯只剩 30%。" });
   await play("c1_intro2", { bg: "tribe" });
   G.join("wadan");
   set("seen_c1_intro");
  },
  async grandma() {
   await npc("grandma", 1, { flag: "c1_grandma", cast: [["grandma", "closed"], ["wadan", "sad"]] });
  },
  async paiwan() {
   await npc("paiwan", 1, { flag: "c1_paiwan", dex: "paiwan" });
  },
  async tsou() {
   await npc("tsou", 1, { flag: "c1_tsou", dex: "tsou" });
  },
  async plazaIntro() {
   await say("c1_plaza", [
    ["narr", "山腳的廣場上，噤聲石像立在中央。三面的人仍然隔得遠遠的，誰也不看誰。", { bg: "plaza" }],
    ["wadan", "要讓石像停下來，得先弄清楚大家各自在祈求什麼。", { mood: "think" }],
    ["me", "我們先去教堂和小廟問問看。研究所的卡片，也許能幫我們整理。", { mood: "serious" }],
   ]);
  },
  async pastor() {
   await npc("pastor", 1, { flag: "c1_church" });
  },
  async temple() {
   await npc("temple", 1, { flag: "c1_temple" });
  },
  async farmer() {
   await say("farmer", has("done_boss1") ? [["farmer", "我們廟裡，以後少燒一點紙錢。心意到了就好。"]] : SL.c1_e_argue1_talk);
  },
  async tribeman() {
   await say("tribeman", has("done_boss1") ? [["tribeman", "祭典的時候，請你們來看。不過要先學規矩。"]] : SL.c1_e_argue2_talk);
  },
  async churchlady() {
   await say("churchlady", has("done_boss1") ? [["churchlady", "大家各有各的祈求，其實也都差不多。"]] : SL.c1_e_argue3_talk);
  },
  async boss1() {
   await G.truthGate("3-1");
   await play("c1_pre", { cast: castNow([["statue"]]), music: "tense" });
   if ("win" !== (await bossFight("statue", { tip: "它只怕「信仰」「真相」屬性。半血時，想一想大家在祈求什麼。" }))) return !1;
   set("done_boss1");
   await play("c1_win", { cast: castNow(), music: "hope" });
   for (const k of ["atayal", "paiwan", "tsou"]) set("dex_" + k);
   G.give("core");
   G.learnSkill("me", "respect");
   toast("✨ 你學會了「尊重之歌」！");
   await nextChapter(2, "harbor", 12, 7);
   return !0;
  },
  // ---------- 第二章 ----------
  async harborIntro() {
   await play("c2_intro", { bg: "harbor" });
   set("seen_c2_intro");
  },
  async boatman() {
   await npc("boatman", 2, { lines: SL.c2_e_boatman_talk, flag: "c2_port" });
  },
  async streetIntro() {
   await say("c2_street", [["narr", "老街兩旁的房子一間挨著一間，騎樓連成一條有頂的走廊。屋簷上，好像坐著什麼小東西。", { bg: "street" }]]);
  },
  async yanStreet() {
   if (!has("c2_yan")) {
    await npc("yan", 2, { step: "c2_s_yan", flag: "c2_yan", cast: [["yan", "normal"], ["wadan", "think"]] });
    if (has("c2_yan") && !has("yanJoined")) {
     await say("yan_join", [
      ["yan", "好吧！我跟你們一起走，讓你們看看老街的本事！", { mood: "happy" }],
      ["narr", "簷簷跳上知時肩頭，加入隊伍！戰鬥中可以使用他的「瓦片飛擊」和「騎樓長廊」。"],
     ]);
     G.join("yan");
    }
    return after("yan");
   }
   if (has("c2_basket") && !has("seen_c2_s_yan2")) {
    await play("c2_s_yan2", { cast: [["yan", "sad"], ["me", "think"]] });
    set("seen_c2_s_yan2");
    return after("yan");
   }
   await play("c2_e_yan_talk");
  },
  async cloth() {
   await npc("cloth", 2, { flag: "c2_cloth" });
  },
  async craft() {
   await npc("craft", 2, { flag: "c2_craft" });
  },
  async basket() {
   if (!has("c2_craft")) return say("bk0", [["basket", "竹籃要不要？……唉，這條街還有誰會來買。"]]);
   await npc("basket", 2, { flag: "c2_basket" });
   if (has("c2_basket") && !has("seen_c2_s_yan2")) {
    await play("c2_s_yan2", { cast: [["yan", "sad"], ["me", "think"]] });
    set("seen_c2_s_yan2");
    await after("yan");
   }
  },
  async soup() {
   if (!has("c2_basket")) return say("sp0", [["soup", "來，喝碗湯。香茅和魚露煮的。"], ["narr", "（先多認識這條街，再回來找老闆娘吧。）"]]);
   if (!has("seen_c2_s_yan2")) {
    await play("c2_s_yan2", { cast: [["yan", "sad"], ["me", "think"]] });
    set("seen_c2_s_yan2");
    await after("yan");
   }
   await npc("soup", 2, { flag: "c2_soup", cast: [["soup", "happy"], ["yan", "think"]] });
  },
  async boss2() {
   await G.truthGate("3-2");
   await play("c2_pre", { cast: castNow([["giant"]]), music: "tense" });
   if ("win" !== (await bossFight("giant", { tip: "用「老街」屬性撕掉拆除令。騎樓披風能擋怪手重擊。" }))) return !1;
   set("done_boss2");
   await play("c2_win", { cast: castNow([["yan", "happy"]]), music: "hope" });
   G.join("yan");
   G.give("core");
   await nextChapter(3, "field", 13, 12);
   return !0;
  },
  // ---------- 第三章 ----------
  async fieldIntro() {
   await play("c3_intro", { bg: "field" });
  },
  async oldfarmer() {
   await npc("oldfarmer", 3, { flag: "c3_farmer" });
  },
  async liField() {
   if (!has("c3_li_meet")) {
    await npc("li", 3, { step: "c3_s_li", flag: "c3_li_meet", cast: [["li", "sad"], ["me", "think"]] });
    if (has("c3_li_meet") && !has("liJoined")) {
     await say("li_join", [
      ["li", "我雖然還沒補好，但我也想一起找回真正的時間！", { mood: "normal" }],
      ["narr", "小曆加入隊伍！戰鬥中可以使用她的「節氣之光」和「月圓之光」。"],
     ]);
     G.join("li");
    }
    return after("li");
   }
   if (has("c3_bunun") && has("c3_tao") && has("c3_rukai") && !has("c3_li_fixed")) {
    await play("c3_s_li2", { cast: [["li", "happy"], ["me", "happy"]] });
    set("c3_li_fixed");
    G.join("li");
    Art.clearCache("li_");
    return after("li");
   }
   await play("c3_e_li_after");
  },
  async teacher3() {
   await npc("teacher3", 3, { ent: "house3", q: "house3", flag: "c3_teacher" });
  },
  async bunun() {
   await npc("bunun", 3, { flag: "c3_bunun", dex: "bunun" });
  },
  async tao() {
   await npc("tao", 3, { flag: "c3_tao", dex: "tao" });
  },
  async rukai() {
   await npc("rukai", 3, { flag: "c3_rukai", dex: "rukai" });
  },
  async boss3() {
   await G.truthGate("4-1");
   await play("c3_pre", { cast: castNow([["beast"]]), music: "tense" });
   if ("win" !== (await bossFight("beast", { tip: "斗笠和油紙傘能擋強光，「自然」屬性能驅散強光。" }))) return !1;
   set("done_boss3");
   await play("c3_win", { cast: castNow(), music: "hope" });
   G.give("core");
   await nextChapter(4, "lantern", 14, 11);
   return !0;
  },
  // ---------- 第四章 ----------
  async lanternIntro() {
   await play("c4_intro", { bg: "lantern" });
  },
  async tangyuan() {
   await npc("tangyuan", 4, { flag: "c4_tangyuan" });
  },
  async dengMeet() {
   if (has("c4_deng")) return play("c4_e_deng_talk");
   await npc("deng", 4, { step: "c4_s_deng", cast: [["deng", "happy"], ["wadan", "serious"]] });
   await say("deng_join", [
    ["deng", "我也要去！你們要去月曆館對不對？我帶路！", { mood: "happy" }],
    ["narr", "燈燈提著兔子燈，蹦蹦跳跳地跟上來。（燈燈暫時加入隊伍）"],
   ]);
   set("c4_deng");
   G.join("deng");
  },
  async museumIntro() {
   await say("c4_museum", [["narr", "月曆館裡很安靜。一整圈褪了色的壁畫，從一月畫到十二月。", { bg: "museum" }]]);
  },
  async keeper() {
   if (!has("c4_keeper")) return npc("keeper", 4, { step: "c4_s_keeper", flag: "c4_keeper" });
   await play("c4_e_keeper_talk");
  },
  async boss4() {
   if (!has("done_puzzle3")) return (await say("b4l", [["narr", "燈燈還被關在謎題門後面。先解開三道門吧。"]]), !1);
   await G.truthGate("4-2");
   await play("c4_pre", { cast: castNow([["shadow"]]), music: "tense" });
   if ("win" !== (await bossFight("shadow", { tip: "它只怕「節慶」「信仰」屬性。提燈、兔子燈能照穿長夜。" }))) return !1;
   set("done_boss4");
   await play("c4_win", { cast: castNow(), music: "hope" });
   G.learnSkill("deng", "thousand");
   G.give("core");
   await nextChapter(5, "city", 13, 10);
   return !0;
  },
  // ---------- 第五章 ----------
  async cityIntro() {
   await play("c5_intro", { bg: "city" });
  },
  async teacher5() {
   await npc("teacher5", 5, { flag: "c5_job" });
  },
  async nurse() {
   await npc("nurse", 5, {});
  },
  async police() {
   await npc("police", 5, {});
  },
  async monument() {
   await npc("monument", 5, { flag: "c5_nation" });
  },
  async vendor5() {
   await npc("vendor", 5, { flag: "c5_foreign", q: "vendor" });
  },
  async kid5() {
   await npc("kid", 5, { flag: "c5_issue" });
  },
  async boss5() {
   await G.truthGate("4-3");
   await play("c5_pre", { cast: castNow([["ji", "serious"]]), music: "tense" });
   if ("win" !== (await bossFight("ji", { tip: "用「真相」屬性卸下停擺齒輪。時之砂漏能擋時間靜止。" }))) return !1;
   set("done_boss5");
   await play("c5_win", { cast: castNow([["ji", "happy"]]), music: "hope" });
   await S.ending();
   return !0;
  },
  async ending() {
   G.state.core = 0;
   G.state.flags.gameClear = 1;
   await play("epi");
   await G.save();
   const e = Object.values(G.state.conceptOk).reduce((t, e) => [t[0] + e[0], t[1] + e[1]], [0, 0]),
    rate = e[0] + e[1] ? Math.round((100 * e[0]) / (e[0] + e[1])) : 0,
    myth = Object.keys(MYTHS).filter((t) => G.state.dex[t] === "recruited" || G.state.dex[t] === "beaten").length;
   await new Promise((res) => {
    Panel.open(
     `<h2>🕰 四時鐘，已復位</h2><p>守鐘人，謝謝你。</p><div class="note">歲時圖鑑：${dexCount()} / 16</div><div class="note">說服的迷思怪：${myth} / ${Object.keys(MYTHS).length}</div><div class="note">觀念答對率：${rate}%</div><div class="note">還沒消散的迷思殘影：${Review.pending0().length + Review.due1().length}</div><div class="row"><span class="sp"></span><button class="btn" id="endGo">回到港城</button></div>`,
     { wide: !0, icon: "book" },
    );
    $("#endGo").onclick = () => {
     Panel.close();
     res();
    };
   });
   await G.goto("city", 13, 10);
  },
  // ---------- 迷宮與謎題門 ----------
  async lair(t) {
   const e = (MAPS[t] || {}).seals;
   const L = {
    altar: [
     ["narr", "祭壇的石廊彎彎曲曲，牆上刻滿了閉著嘴的人臉。越往裡走，連腳步聲都被吃掉了。", { music: "tense" }],
     ["wadan", "奶奶說過，祈福的時候要點燈。燈亮了，祖先才找得到回家的路。", { mood: "serious" }],
    ],
    demolish: [
     ["narr", "拆除工地裡，一排排老屋被圍上鐵板，窗戶黑漆漆的。", { music: "tense" }],
     ["yan", "這些屋子以前每一間都有人住……燈一熄，就會被拆掉。", { mood: "sad" }],
    ],
    noontower: [
     ["narr", "通往鐘臺的山路熱得發燙，每一座日晷的影子都縮成一個點，動也不動。", { music: "tense" }],
     ["li", "影子不動，時間就不走。要讓日晷重新記得太陽。", { mood: "serious" }],
    ],
    nightmaze: [["narr", "長夜迴廊裡，前後左右都一樣黑。只有牆上幾盞熄滅的燈籠，還記得自己是哪個節日。", { music: "tense" }]],
    tower: [
     ["narr", "四時鐘塔的石階一圈一圈往上繞。每一層都有一座停住的鐘。", { music: "tense" }],
     ["li", "只剩六刻了。讓鐘走起來，門就會開。", { mood: "serious" }],
    ],
   };
   L[t] && (await say("lair_" + t, L[t].concat([["narr", "【目標】" + e.hint]])));
  },
  async sealOpen(t) {
   const L = {
    altar: [["wadan", "石門開了。……石像就在裡面。", { mood: "serious" }]],
    demolish: [["yan", "鐵門開了！巨人就在工地最裡面。", { mood: "serious" }]],
    noontower: [["li", "影子動了！鐘臺的門開了。", { mood: "happy" }]],
    nightmaze: [["wadan", "燈籠的光指出了方向。前面有三道謎題門。", { mood: "serious" }]],
    tower: [["narr", "最後一座鐘也走了起來。頂層的大門緩緩打開。"]],
   };
   L[t] && (await say("seal_end_" + t, L[t]));
  },
  async puzzle1() {
   return S._puzzle("p1", "c4_p1_intro", "c4_p1_win");
  },
  async puzzle2() {
   if (!has("done_puzzle1")) return (await say("pz2l", [["narr", "第二道門還鎖著。先解開第一道門。"]]), !1);
   return S._puzzle("p2", "c4_p2_intro", "c4_p2_win");
  },
  async puzzle3() {
   if (!has("done_puzzle2")) return (await say("pz3l", [["narr", "燈燈的籠子還很遠。先解開前兩道門。"]]), !1);
   const ok = await S._puzzle("p3", "c4_p3_intro", "c4_p3_win");
   if (ok) {
    G.join("deng");
    set("dengBack");
   }
   return ok;
  },
  async _puzzle(id, intro, win) {
   await play(intro);
   const m = NPCQ[id];
   const q = Object.assign({ id: "pz_" + id, act: "4-2", lv: "中", exp: m.q.exp || "" }, m.q);
   q.c = conceptOf(q);
   const r = await Quiz.ask(q, { title: "謎題門", ctx: "lab" });
   if (!r.ok) {
    await say("pzn_" + id, [["narr", "門沒有打開。再想一想，換個方式試試看。"]]);
    return !1;
   }
   await play(win);
   return !0;
  },
 };
 // ---------- 祭典壁畫（第四章） ----------
 DEX.forEach((d) => {
  S["mural_" + d.k] = async () => {
   const idx = MURAL_ORDER.indexOf(d.k);
   if (idx < 0) {
    // 前面章節已經認識的族群
    if (!dexOn(d.k)) return (await say("mu_x", [["keeper", "這一幅還很模糊。等你在旅途中認識這一族，它就會亮起來。"]]), !1);
    await dexCard(d.k, !1);
    return !1;
   }
   if (!has("c4_keeper")) return (await say("mu_k", [["narr", "壁畫褪成灰色了。先問問守館的老奶奶吧。"]]), !1);
   const next = MURAL_ORDER.find((k) => !dexOn(k));
   if (dexOn(d.k)) return (await dexCard(d.k, !1), !1);
   if (d.k !== next) return (await say("mu_o", [["keeper", "從四月那一幅開始，照著月份一幅一幅看。下一幅是「" + DEX.find((x) => x.k === next).g + "」。"]]), !1);
   SL["c4_m_" + d.k] && (await play("c4_m_" + d.k, { cast: castNow([["keeper", "normal"]]) }));
   MURAL_X[d.k] && (await say("mux_" + d.k, MURAL_X[d.k]));
   await dexCard(d.k, !0);
   d.k === "thao" && SL.c4_m_thao_after && (await play("c4_m_thao_after"));
   if (MURAL_ORDER.every(dexOn)) set("c4_murals");
   await after("mural");
   return !1;
  };
 });
 return S;
})();
