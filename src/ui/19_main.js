// 主角固定為小說中的沈知時（不再自己命名、選外觀）
const HERO_NAME = "沈知時",
 HERO_LOOK = () => ({ gender: "g", hair: 0, skin: 0, preset: "zhishi" });
const G = {
  state: null,
  fastText: !1,
  fresh: (t) => ({
   v: 1,
   name: HERO_NAME,
   look: { gender: "g", hair: 0, skin: 0, preset: "zhishi" },
   ch: 0,
   map: "library",
   x: 3,
   y: 7,
   core: 36,
   shards: 0,
   temp: 50,
   party: ["me"],
   members: { me: { lv: 1, exp: 0, hp: 42, mp: 12 } },
   learned: { me: [] },
   gold: 30,
   items: { millet: 2 },
   owned: ["pen", "uniform"],
   equip: { weapon: "pen", suit: "uniform", head: null, acc: null, batt: null },
   fused: {},
   batt: 0,
   spirits: [],
   spiritEq: [],
   bigSp: {},
   eliteMat: {},
   dex: {},
   flags: {},
   seen: {},
   tiles: {},
   asked: {},
   mistakes: {},
   conceptOk: {},
   notes: [],
   log: [],
   playMs: 0,
   updated: Date.now(),
  }),
  fullLook: () =>
   Object.assign({}, G.state.look, {
    suit: G.state.equip && G.state.equip.suit,
    head: G.state.equip && G.state.equip.head,
   }),
  memberName: (t) => ("me" === t ? G.state.name || "我" : MEMBERS[t].name),
  stats(t) {
   const e = MEMBERS[t],
    a = G.state.members[t].lv - 1,
    s = {};
   ["hp", "mp", "atk", "def", "spd"].forEach((t) => {
    s[t] = Math.round(e[t][0] + e[t][1] * a);
   });
   {
    const e = G.eqOf(t);
    [e.weapon, e.suit, e.head, e.acc].forEach((t) => {
     const e = ITEMS[t];
     e && (e.atk && (s.atk += e.atk), e.def && (s.def += e.def), e.spd && (s.spd += e.spd));
    });
   }
   return s;
  },
  skillsOf: (t) => MEMBERS[t].skills.concat(G.state.learned[t] || []),
  learnSkill(t, e) {
   ((G.state.learned[t] = G.state.learned[t] || []), G.skillsOf(t).includes(e) || G.state.learned[t].push(e));
  },
  lightWeapon(t) {
   const e = ITEMS[G.eqOf(t || "me").weapon];
   return !(!e || !e.light || (e.batt && !(G.state.batt > 0)));
  },
  eqOf(t) {
   const e = G.state;
   return t && "me" !== t
    ? ((e.gear = e.gear || {}), (e.gear[t] = e.gear[t] || { weapon: null, suit: null, head: null, acc: null }))
    : e.equip;
  },
  wearer(t) {
   if (!t) return null;
   const e = G.state;
   if (["weapon", "suit", "head", "acc"].some((a) => e.equip[a] === t)) return "me";
   for (const a of Object.keys(e.gear || {}))
    if (["weapon", "suit", "head", "acc"].some((s) => e.gear[a][s] === t)) return a;
   return null;
  },
  partyGear: () =>
   G.state.party.flatMap((t) => {
    const e = G.eqOf(t);
    return [e.weapon, e.suit, e.head, e.acc].filter(Boolean).map((e) => [t, e]);
   }),
  wornBy: (t) => G.partyGear().filter(([, e]) => ITEMS[e] && t(ITEMS[e])),
  batteryGame: (t) => (
   (t = t || {}),
   new Promise((e) => {
    let a = Math.random() < 0.5,
     s = 0;
    const o = Math.random() < 0.5,
     n = (i, r) => {
      const l = Panel.open(
        `<h2>🔋 裝電池${t.first ? "：讓手電筒亮起來" : ""}</h2>${((t) => {
         const e = '<div class="bg-end bg-plate"><b>＋</b><small>金屬片</small></div>',
          s = '<div class="bg-end bg-spring"><b>－</b><small>彈簧</small></div>';
         return `<div class="bgame"><div class="bg-torch ${t ? "lit" : ""}">${o ? '<div class="bg-bulb"></div>' : ""}<div class="bg-box">${o ? e : s}<div class="bg-slot"><div class="bg-bat ${a ? "flip" : ""}" id="bgBat" role="button" aria-label="點一下把電池轉向"><i class="bg-nub"></i><span class="bg-p">＋</span><span class="bg-body">碳鋅電池 1.5V</span><span class="bg-m">－</span></div></div>${o ? s : e}</div>${o ? "" : '<div class="bg-bulb"></div>'}</div>\n          <p class="muted">點電池可以把它轉向。電池凸起的一端是「正極＋」，平的一端是「負極－」。看清楚電池盒上的＋－標示再裝。</p></div>`;
        })(
         r,
        )}<div class="bg-msg">${i || ""}</div><div class="row" style="justify-content:center">${r ? '<button class="btn" id="bgOk">好，出發！</button>' : '<button class="btn" id="bgGo">蓋上電池蓋，打開開關</button>' + (t.first ? "" : '<button class="btn small ghostbtn" id="bgNo">先不要</button>')}</div>`,
        { icon: "equip" },
       ),
       c = $("#bgBat", l);
      c &&
       !r &&
       (c.onclick = () => {
        ((a = !a), c.classList.toggle("flip", a), Music.sfx("click"));
       });
      const d = $("#bgNo", l);
      d &&
       (d.onclick = () => {
        (Panel.close(), e(!1));
       });
      const f = $("#bgOk", l);
      f &&
       (f.onclick = () => {
        (Panel.close(), e(!0));
       });
      const p = $("#bgGo", l);
      p &&
       (p.onclick = () => {
        s++;
        !a === o
         ? (Music.sfx("heal"),
           n(
            "<b>燈泡亮了！</b>電池的正極（凸起）碰到＋金屬片，負極（平的）壓住－彈簧。電流從正極流出，經過燈泡，再回到負極，形成通路，燈泡才會亮。" +
             (s > 1 ? "" : "<br>一次就裝對，太厲害了！"),
            !0,
           ))
         : (Music.sfx("buzz"),
           n(
            "<b>燈泡不亮……</b>電池裝反了：正極（凸起的一端）要對著電池盒的「＋」，負極（平的一端）要對著「－」彈簧。點電池把它轉過來，再試一次。",
            !1,
           ));
       });
     };
    n("", !1);
   })
  ),
  async installBattery(t) {
   const e = G.state;
   if (!(e.items.batt_c > 0)) return !1;
   return (
    !!(await G.batteryGame({ first: t })) &&
    (e.items.batt_c--,
    (e.equip.batt = "batt_c"),
    (e.batt = 100),
    (G.state.flags.battOk = (G.state.flags.battOk || 0) + 1),
    !0)
   );
  },
  useBattery(t) {
   G.wornBy((t) => t.batt).length &&
    G.state.equip.batt &&
    ((G.state.batt -= t),
    G.state.batt <= 0 &&
     ((G.state.batt = 0),
     (G.state.equip.batt = null),
     G.give("waste"),
     toast("🔋 電池沒電了，變成「廢電池」。碳鋅電池不能充電，記得送到回收箱！", 3500),
     G.state.items.batt_c > 0 &&
      setTimeout(() => toast("打開選單的「裝備」，換上新電池（要看清楚＋－方向）。", 3500), 3600)));
  },
  give(t, e) {
   const a = ITEMS[t];
   a &&
    (["weapon", "suit", "head", "acc"].includes(a.kind)
     ? (G.state.owned.includes(t) || G.state.owned.push(t), (G.state.flags["got_" + t] = 1))
     : (G.state.items[t] = (G.state.items[t] || 0) + (e || 1)));
  },
  // 隊伍規則：在劇情裡遇見的那一刻就加入；只有被抓走的時候不在隊伍裡
  dueParty(s) {
   const f = s.flags,
    c = s.ch || 0,
    out = [];
   (c >= 2 || f.seen_c1_intro) && out.push("wadan");
   (c >= 3 || (2 === c && (f.seen_c2_intro || f.c2_yan))) && out.push("yan");
   (c >= 4 || (3 === c && f.c3_li_meet)) && out.push("li");
   (c >= 5 || (4 === c && (f.done_puzzle3 || f.done_boss4 || (f.c4_deng && !f.c4_taken)))) && out.push("deng");
   return out;
  },
  // 舊存檔、測試跳關、每場戰鬥開始前：把該在隊伍裡的夥伴補齊。只動資料，不動畫面。回傳補進來的人
  syncParty(s) {
   s = s || G.state;
   // 已經走到相遇之後的地圖，卻跳過了相遇劇情（測試跳關）：當作已經見過面
   2 === s.ch && ["street", "demolish"].includes(s.map) && (s.flags.seen_c2_intro = 1);
   3 === s.ch && "noontower" === s.map && (s.flags.c3_li_meet = 1);
   4 === s.ch && "museum" === s.map && (s.flags.c4_deng = 1);
   const live = s === G.state,
    due = G.dueParty(s),
    add = due.filter((t) => !s.party.includes(t));
   // 還沒跟簷簷逛過老街的舊存檔：讓街口的劇情點重新出現
   2 === s.ch && s.flags.seen_c2_intro && !s.flags.c2_yan && delete s.flags.done_streetIntro;
   if (!add.length) return add;
   const lv = Math.max(1, Math.round(s.party.reduce((n, t) => n + s.members[t].lv, 0) / s.party.length));
   add.forEach((t) => {
    s.party.push(t);
    s.members[t] = s.members[t] || { lv: lv, exp: 0, hp: 1, mp: 1 };
    s.flags[t + "Joined"] = 1;
   });
   const old = G.state;
   G.state = s;
   add.forEach((t) => {
    const a = G.stats(t);
    ((s.members[t].hp = a.hp), (s.members[t].mp = a.mp));
   });
   live || (G.state = old);
   return add;
  },
  join(t) {
   if (G.state.party.includes(t)) return;
   const e = Math.max(1, G.partyLevel());
   (G.state.party.push(t), (G.state.members[t] = G.state.members[t] || { lv: e, exp: 0, hp: 1, mp: 1 }));
   const a = G.stats(t);
   ((G.state.members[t].hp = a.hp),
    (G.state.members[t].mp = a.mp),
    (G.state.flags[t + "Joined"] = 1),
    Music.motif(t),
    Engine.refreshParty());
   const s = Engine.findEnt && Engine.findEnt((e) => "npc" === e.kind && e.id === t);
   s && Engine.removeEnt(s);
  },
  leave(t) {
   G.state.party = G.state.party.filter((e) => e !== t);
   const e = (G.state.gear || {})[t];
   if (e && Object.values(e).some(Boolean)) {
    const a = Object.values(e)
     .filter(Boolean)
     .map((t) => ITEMS[t].name);
    (delete G.state.gear[t], toast(`${G.memberName(t)} 離開隊伍，身上的裝備（${a.join("、")}）已歸還。`, 3500));
   }
   Engine.refreshParty();
  },
  partyLevel() {
   const t = G.state.party.map((t) => G.state.members[t].lv);
   return Math.round(t.reduce((t, e) => t + e, 0) / t.length);
  },
  expScale(t, e) {
   const a = G.partyLevel() - Math.max(...e.map((t) => t.md.lv));
   return a >= 4 ? Math.max(1, Math.round(t * Math.max(0.5, 1 - 0.1 * (a - 3)))) : t;
  },
  gainExp(t) {
   const e = [],
    a = LV_CAP[G.state.ch] || 15;
   return (
    G.state.party.forEach((s) => {
     const o = G.state.members[s];
     if (!(o.lv >= a)) {
      for (o.exp += t; o.lv < a && o.exp >= expToNext(o.lv);) {
       o.exp -= expToNext(o.lv);
       const t = moveTier(o.lv);
       o.lv++;
       const a = G.stats(s);
       ((o.hp = a.hp), (o.mp = a.mp), e.push(`${G.memberName(s)} 升到 Lv${o.lv}！`));
       const n = moveTier(o.lv);
       if (n > t) {
        const a = BASIC_MOVE[s],
         ne = (k) => ((SKILL_EL_TIERS[k] || [])[n - 1] ? `（加上${ELEM[SKILL_EL_TIERS[k][n - 1]]}屬性）` : ""),
         be = (BASIC_EL_TIERS[s] || [])[n - 1],
         o = G.skillsOf(s)
          .filter((t) => SKILL_TIERS[t])
          .map((e) => `${SKILL_TIERS[e][t]}→${SKILL_TIERS[e][n]}${ne(e)}`);
        e.push(
         `✨ ${G.memberName(s)} 的招式進化了！${a ? `${a.names[t]}→${a.names[n]}${be ? `（加上${ELEM[be]}屬性）` : ""}` : ""}${o.length ? "、" + o.join("、") : ""}`,
        );
       }
      }
      o.lv >= a && (o.exp = 0);
     }
    }),
    e.length && G.updateHud(),
    e
   );
  },
  healAll() {
   G.state.party.forEach((t) => {
    const e = G.stats(t);
    ((G.state.members[t].hp = e.hp), (G.state.members[t].mp = e.mp));
   });
  },
  lookKey() {
   const t = G.state.look;
   return t.gender + t.hair + t.skin;
  },
  fillName: (t) => String(t).replace(/\{name\}/g, G.state.name || "我").replace(/\{kid\}/g, "孩子，你"),
  flagOk: (t) => (t.startsWith("!") ? !G.state.flags[t.slice(1)] : !!G.state.flags[t]),
  mapMusic: () => (MAPS[G.state.map] || {}).music || "title",
  recordAnswer(t, e, a) {
   ((G.state.asked[t.id] = (G.state.asked[t.id] || 0) + 1),
    G.state.log.push({ q: t.id, c: t.c, ok: e ? 1 : 0, x: a, t: Date.now() }),
    G.state.log.length > 400 && (G.state.log = G.state.log.slice(-400)),
    G.recordConcept(t.c, e),
    e || String(a).startsWith("review") || Review.wrong(t),
    Cloud.queueAnswer({ qid: t.id, concept: t.c, ok: e ? 1 : 0, ctx: a }));
  },
  recordConcept(t, e) {
   if (!t) return;
   const a = G.state.conceptOk;
   ((a[t] = a[t] || [0, 0]), a[t][e ? 0 : 1]++);
  },
  mastered(t) {
   const e = G.state.conceptOk[t];
   return !(!e || e[0] < 3) && !Object.values(G.state.mistakes).some((e) => e.c === t && e.stage < 2);
  },
  dueResidues: () => Review.due1(),
  changeTemp(t) {},
  smokeLevel() {
   if (!["port", "pier"].includes(G.state.map)) return 0;
   if (G.state.flags.act1Done) return 0.1;
   const t = [1, 2, 3].filter((t) => !G.state.flags["burn" + t]).length,
    e = Engine.map ? Engine.countTiles("L") : 6;
   return clamp(0.15 + 0.22 * t + 0.03 * e, 0, 0.95);
  },
  lampsOff() {
   const t = G.state.tiles.port || {};
   return Object.values(t).filter((t) => "l" === t).length;
  },
  checkPort() {
   const t = [1, 2, 3].every((t) => G.state.flags["burn" + t]),
    e = G.lampsOff() >= 4,
    a = G.state.flags.debateDone;
   t && e && a && !G.state.flags.portReady
    ? ((G.state.flags.portReady = 1), toast("黑煙散了不少！現在可以去南邊的碼頭了。", 3500), G.segment(3, 1))
    : G.state.flags.portReady ||
      G.setHint(
       `灰霧港任務：關路燈 ${Math.min(4, G.lampsOff())}/4　勸阻燃燒 ${[1, 2, 3].filter((t) => G.state.flags["burn" + t]).length}/3　辯論 ${a ? "✔" : "✘"}`,
      );
  },
  updateHud() {
   if (!G.state) return;
   (($("#hudName").textContent = G.state.name || "???"),
    ($("#hudLv").textContent = "Lv " + G.state.members.me.lv),
    ($("#hudGold").innerHTML = Icons.html("coin", 20) + " " + G.state.gold),
    ($("#hudCore").innerHTML = `<span class="kecount">🕰 ${G.state.core} 刻</span>`));
   const t = $("#hudTemp");
   t.classList.add("hidden");
   try {
    G.showGoal(G.objective());
   } catch (t) {}
   const e = Review.due1().length + Review.pending0().length,
    a = $("#hudGhost");
   (a.classList.toggle("hidden", !e), (a.textContent = "👻 殘影 " + e));
  },
  tileOf(t, e, a) {
   if (t === G.state.map && Engine.map) return Engine.tileAt(e, a);
   return (G.state.tiles[t] || {})[e + "," + a] || (MAPS[t].rows[a] || "")[e];
  },
  objective() {
   return STORY.objective();
  },
  showGoal(t) {
   const e = $("#goal");
   if (!e) return;
   if (!t) return void e.classList.add("hidden");
   const a =
     t.map && t.map !== G.state.map && null != t.x ? `<small>在「${esc((MAPS[t.map] || {}).name || "")}」</small>` : "",
    s = `<span class="gi">📍</span><span class="gt"><b>${esc(t.t)}</b>${a}</span>`;
   (e.dataset.h !== s &&
    ((e.dataset.h = s), (e.innerHTML = s), e.classList.remove("hidden", "pop"), e.offsetWidth, e.classList.add("pop")),
    (e.onclick = () => {
     (Music.sfx("click"),
      toast(
       "📍 " +
        t.t +
        (t.d ? "：" + t.d : "") +
        (t.map && t.map !== G.state.map
         ? `（跟著畫面上的金色光柱和光點，先走到「${(MAPS[t.map] || {}).name}」）`
         : "（跟著金色光柱和地上的光點走）"),
       5e3,
      ));
    }));
  },
  setHint(t) {
   const e = $("#hint");
   t ? ((e.textContent = t), e.classList.remove("hidden")) : e.classList.add("hidden");
  },
  toastTip(t) {
   toast("💡 " + t, 5200);
  },
  _lock: 0,
  get locked() {
   return G._lock > 0;
  },
  async busy(t) {
   (G._lock++, Engine.pause());
   try {
    return await t();
   } finally {
    ((G._lock = Math.max(0, G._lock - 1)),
     G.updateHud(),
     G._lock ||
      (Engine.grace(1500),
      Battle.active ||
       Dialog.open ||
       ($("#stage").classList.contains("hidden") || Stage.hide(), Panel.isOpen() || Engine.resume())));
   }
  },
  runScene: async (t, e) =>
   !G.locked &&
   !Battle.active &&
   G.busy(async () => {
    let a;
    return (
     Lab[t]
      ? ((a = await Lab[t]()), "sortLab" === t && a && (await STORY.sortDone()))
      : STORY[t] && (a = await STORY[t]()),
     !1 === a ||
      !e ||
      ("trigger" !== e.kind && "station" !== e.kind) ||
      ((G.state.flags["done_" + t] = 1), "trigger" === e.kind && Engine.removeEnt(e)),
     !1 !== a && STORY.after && (await STORY.after(t)),
     "mirrorMaze" === t &&
      a &&
      ((G.state.flags.mazeOpen = 1), Engine.setTile(e.x, e.y, "c"), Engine.removeEnt(e), toast("機關門打開了！")),
     a
    );
   }),
  onInteract(t) {
   if ("npc" === t.kind) {
    const e = t.talk || "";
    return e.startsWith("shop:")
     ? G.busy(() => G.shop(e.slice(5)))
     : G.runScene(e);
   }
   return "trigger" === t.kind
    ? G.runScene(t.scene, t)
    : "station" === t.kind
      ? G.state.flags["done_" + t.scene] && !/^mural_/.test(t.scene)
        ? G.busy(() => Dialog.play("again", [["narr", t.label + "：這裡已經完成了，結果記在歲時筆記裡。"]]))
        : G.runScene(t.scene, t)
      : "pickup" === t.kind && ((G.state.flags["got_" + t.id] = 1), Engine.removeEnt(t), STORY["pick_" + t.id])
        ? G.busy(() => STORY["pick_" + t.id]())
        : "crystal" === t.kind
          ? G.busy(() => G.crystal())
          : "recycle" === t.kind
            ? G.busy(() => G.recycle())
            : void 0;
  },
  onTile(t, e, a) {
   const s = Engine.map.seals;
   if (s) {
    const o = () => s.at.filter(([t, e]) => Engine.tileAt(t, e) === s.to).length;
    if (t === s.from && s.at.some(([t, s]) => t === e && s === a)) {
     (Engine.setTile(e, a, s.to), Music.sfx("L" === s.to ? "magic" : "off"));
     const t = o();
     return (
      "l" === s.to && G.changeTemp(-1),
      t >= s.at.length
       ? (s.gates.forEach(([t, e]) => Engine.setTile(t, e, s.floor)),
         Engine.shake(0.25),
         Music.sfx("door"),
         G.busy(async () => {
          (await Dialog.play("seal_open", [
           ["narr", `（${t}/${s.at.length}）${s.msg}`],
           ["narr", s.open],
          ]),
           await STORY.sealOpen(G.state.map));
         }))
       : G.busy(() => Dialog.play("seal_" + t, [["narr", `（${t}/${s.at.length}）${s.msg}`]]))
     );
    }
    if ("g" === t) return G.busy(() => Dialog.play("seal_hint", [["narr", `${s.hint}（目前 ${o()}/${s.at.length}）`]]));
    if (t === s.to) return;
   }
   const o = (Engine.map.signs || {})[e + "," + a];
   if ("s" === t && o) return G.busy(() => Dialog.play("sign", [["narr", o]]));
   if ("e" === t && "lantern" === G.state.map)
    return (
     Engine.setTile(e, a, "E"),
     Music.sfx("magic"),
     toast(G.state.flags.done_boss4 ? "點亮了一盞燈籠。今天是元宵節！" : "燈籠亮了一下……可是長夜好像又把它吹暗了一點。"),
     void 0
    );
   if ("C" === t) return G.busy(() => G.crystal());
   if ("r" === t) return G.busy(() => G.recycle());
   if ("X" === t) {
    const t = Engine.findEnt((t) => t.talk && t.talk.startsWith("shop:"));
    if (t) return G.busy(() => G.shop(t.talk.slice(5)));
   }
  },
  async onWarp(t) {
   if (t.need && !G.state.flags[t.need]) {
    await G.busy(() => Dialog.play("need", [["narr", t.needMsg]]));
    const e = Engine.player;
    return void Engine.teleport(
     e.x + (0 === t.x ? 1 : t.x > e.x ? -1 : 0),
     e.y + (0 === t.y ? 1 : t.y >= Engine.map.rows.length - 1 ? -1 : 0),
    );
   }
   await G.busy(() => G.goto(t.to, t.tx, t.ty));
  },
  async runSpawnTrigger(x, y) {
   const tr = Engine.findEnt((ent) => "trigger" === ent.kind && ent.x === x && ent.y === y);
   if (!tr || Battle.active || !STORY[tr.scene]) return !1;
   await G.busy(async () => {
    const res = await STORY[tr.scene]();
    if (!1 !== res) {
     G.state.flags["done_" + tr.scene] = 1;
     Engine.removeEnt(tr);
     STORY.after && (await STORY.after(tr.scene));
    }
   });
   return !0;
  },
  async goto(t, e, a, n) {
   const s = (MAPS[t] || {}).ch || 0;
   if (s > Cloud.maxCh())
    return (
     (G.state.flags.pendingGoto = [t, e, a]),
     await Dialog.play("locked", [["narr", `老師還沒有開放「${CH_NAMES[s]}」。等老師開放後，到四時石碑就能出發。`]]),
     n && n.save && (await G.save(!0)),
     void Engine.resume()
    );
   G.state.flags.pendingGoto = null;
   const o = Trans.forMap(t);
   (Engine.pause(),
    await Trans.cover(o),
    await Assets.prepare("map:" + t, "前往 " + ((MAPS[t] || {}).name || "")),
    (G.state.x = e),
    (G.state.y = a),
    Engine.load(t, e, a),
    G.syncParty().length && Engine.refreshParty(),
    G.setHint(""),
    // 等新地圖的貼圖和第一個畫面都好了，過場才打開
    await sleep(60),
    await Loader.settle(),
    await Trans.uncover(o),
    G.updateHud());
   n && n.save && (await G.save(!0));
   (MAPS[t] || {}).seals &&
    !G.state.flags["sealHint_" + t] &&
    ((G.state.flags["sealHint_" + t] = 1), await G.busy(() => STORY.lair(t)));
   const ran = await G.runSpawnTrigger(e, a);
   ran && n && n.save && (await G.save(!0));
   Engine.resume();
  },
  async onEncounter(t, e, a) {
   G.locked ||
    Battle.active ||
    Dialog.open ||
    t.gone ||
    (await G.busy(async () => {
     if (t.residue) {
      await Dialog.play("residue", [["narr", "一個淡淡的「迷思殘影」飄了過來——是之前答錯的觀念。第 2 次複習開始！"]]);
      const e = await Review.second(t.qid);
      return (Engine.removeEnt(t), void (e && ((G.state.gold += 6), G.gainExp(10))));
     }
     const s = MONSTERS[t.id];
     if (
      (s.myth ||
       s.elite ||
       !G.mastered(s.c) ||
       ((e = !0),
       (a = !1),
       toast(`👁 一眼看穿！你已經學會「${CONCEPT_NAMES[s.c]}」，看穿了${s.name}的弱點——先制攻擊！`, 2600)),
      s.myth)
     ) {
      const e = G.state.party.find((t) => "me" !== t) || "me";
      await Dialog.play("myth_" + t.id, [
       ["myth:" + t.id, s.myth.claim],
       [e, "先別急著相信牠。我們來看看實際觀察到的現象：", { mood: "serious" }],
       ["narr", "🔍 " + s.myth.obs],
       [e, "迷思怪打不倒，只能交涉。從這個現象想一想：正確的說法是什麼？為什麼會這樣？", { mood: "serious" }],
      ]);
     }
     let o = [t.id];
     if (!s.myth && !s.elite && !s.boss) {
      const e = Math.min(G.state.party.length - 1, rnd(3)),
       a = ((Engine.map.spawns || [])[0] || { ids: [t.id] }).ids;
      for (let t = 0; t < e; t++) o.push(pick(a));
     }
     const n = o.map((e, a) =>
       0 === a
        ? t.rank || 0
        : (() => {
           const t = Math.random();
           return t < 0.68 ? 0 : t < 0.93 ? 1 : 2;
          })(),
      ),
      i = await G.fight(o, {
       ranks: n,
       advantage: e,
       ambush: a,
       title: s.myth ? "迷思怪：" + s.name : s.elite ? "精英：" + s.name : 2 === t.rank ? "⚠ 兇暴的敵人" : null,
      });
     "win" === i
      ? (Engine.removeEnt(t),
        s.elite &&
         ((G.state.flags["elite_" + t.id] = 1),
         (G.state.eliteMat = G.state.eliteMat || {}),
         (G.state.eliteMat[t.id] = (G.state.eliteMat[t.id] || 0) + 1),
         toast(`⭐ 收服了精英怪「${s.name}」！可以在「選單 → 合成」讓精靈進化成大精靈。（離開這張地圖再回來，牠還會再出現）`, 4200)))
      : "flee" === i && (t.x = t.home ? t.home[0] : t.x);
    }));
  },
  howUse(t) {
   const e = ITEMS[t] || {};
   if ("battle" === e.kind) return "戰鬥道具。戰鬥中輪到你時，按「道具」選它使用。";
   if (["weapon", "suit", "head", "acc"].includes(e.kind)) {
    const t = ELEM;
    return (
     `${{ weapon: "武器", suit: "衣服", head: "頭部", acc: "飾品" }[e.kind]}裝備。打開「選單 → 裝備」給主角穿上，` +
     (e.el ? `主角用「攻擊」時就會帶有${t[e.el] || ""}屬性。` : "戰鬥中就會自動發揮效果。")
    );
   }
   return "在「選單 → 道具」使用。";
  },
  whereGet(t) {
   const e = Object.keys(SHOPS)
     .filter((e) => SHOPS[e].includes(t))
     .map((t) => (MAPS[t] || {}).name || t),
    a = RECIPES.find((e) => e.out === t);
   return (
    [e.length ? e.join("、") + "的商店買得到" : "", a ? "可以用精靈合成" : ""].filter(Boolean).join("，") +
    (e.length || a ? "。" : "")
   );
  },
  bossPrep(t) {
   const e = BOSS_INFO[t];
   if (!e) return Promise.resolve(!0);
   const a = G.state,
    s = MONSTERS[t],
    o = (t) => !!G.wearer(t) || (a.items[t] || 0) > 0,
    n = (t, e) => {
     const a = t.items.filter(o);
     return `<div class="prep ${a.length ? "ok" : "no"}"><b>${a.length ? "✔" : "✘"} ${e}</b><div>${esc(t.label)}</div><div class="row">${t.items.map((t) => `<span class="pit ${o(t) ? "have" : ""}" title="${esc(ITEMS[t].name)}">${Icons.html(t, 30)}<small>${esc(ITEMS[t].name)}</small></span>`).join("")}</div><ul class="prephow">${t.items.map((t) => `<li>${o(t) ? "✔ " : ""}<b>${esc(ITEMS[t].name)}</b>：${G.howUse(t)}${o(t) ? "" : '　<span class="muted">' + G.whereGet(t) + "</span>"}</li>`).join("")}</ul></div>`;
    },
    i = e.atk.items.some(o),
    r = e.def.items.some(o);
   return new Promise((t) => {
    Panel.open(
     `<h2>首領：${esc(s.name)}</h2><div class="row" style="align-items:flex-start"><div style="width:120px">${Art.monster(s.art)}</div><div style="flex:1"><p><b>弱點：</b>${esc(e.weak)}</p><p>${rubyText(e.trait)}</p></div></div>\n        ${n(e.atk, "攻擊對策")}${n(e.def, "防禦對策")}\n        <p class="muted">${i && r ? "準備好了！" : "沒有對策也能挑戰，但會非常困難。建議先去準備。"}</p>\n        <div class="row"><button class="btn ghostbtn" id="bpBack">先去準備</button><span class="sp"></span><button class="btn ${i && r ? "" : "red"}" id="bpGo">挑戰首領！</button></div>`,
     { wide: !0, icon: "warn" },
    );
    (($("#bpBack").onclick = () => {
     (Music.sfx("cancel"), Panel.close(), t(!1));
    }),
     ($("#bpGo").onclick = () => {
      (Music.sfx("click"), Panel.close(), t(!0));
     }));
   });
  },
  async fight(t, e) {
   const add = G.syncParty();
   if (add.length) (Engine.refreshParty(), G.updateHud());
   if (
    (((e = e || {}).bg = (Engine.map && Engine.map.bg) || "plaza"),
    e.boss && !e.noPrep && BOSS_INFO[t[0]] && !G.fastText && !(await G.bossPrep(t[0])))
   )
    return (Engine.resume && Engine.resume(), "flee");
   const a = await Battle.start(Object.assign({ foes: t }, e));
   return (G.updateHud(), a);
  },
  afterBattle(t) {},
  async truthGate(t) {
   const e = Review.pending0()
    .concat(Review.due1())
    .filter((e) => {
     const a = QB.byId(e);
     return a && a.act === t;
    })
    .slice(0, 3);
   if (e.length) {
    await Dialog.play("gate_" + t, [
     [G.state.party.find((t) => "me" !== t) || "me", "進去之前，我們先把還沒弄懂的觀念複習一下吧！這是「回聲之門」。", { mood: "serious" }],
     ["narr", `本章還有 ${e.length} 個迷思殘影。就算還沒全部答對，也可以挑戰首領喔。`],
    ]);
    for (const t of e) {
     0 === G.state.mistakes[t].stage ? await Review.first([t]) : await Review.second(t);
    }
   }
  },
  async segment(t, e) {
   toast(`✔ ${CH_NAMES[t]}・第 ${e + 1} 段完成！記得到「四時石碑」存檔。`);
  },
  async chapterCard(t) {
   (Engine.pause(),
    await Trans.cover("burst"),
    Stage.show("black"),
    Loader.release(),
    Music.play("hope", "explore"),
    Trans.uncover("burst", 900),
    ($("#stageCast").innerHTML =
     `<div class="card slidein" style="max-width:600px;text-align:center;margin-bottom:30vh"><h2 style="font-size:1.8em">${esc(CH_NAMES[t])}</h2><p class="muted">${G.state.core > 0 ? `四時鐘，尚餘 ${G.state.core} 刻` : "四時鐘，已復位"}</p></div>`),
    await sleep(G.fastText ? 50 : 2200),
    Stage.hide());
  },
  async act1Ending() {
   (await Dialog.play("end1", [
    [
     "narr",
     "黑煙龍發出長長的哀鳴，散成千萬縷細煙，被海風帶走了。第三塊四時鐘碎片落在碼頭的木板上，光亮得刺眼。",
     {
      bg: "pier",
      cast: [
       ["me", "happy"],
       ["ying", "happy"],
       ["jing", "think"],
       ["lan", "happy"],
      ],
      music: "hope",
     },
    ],
    ["lan", "三塊了！只要把碎片帶回日核，遮光幕就會——", { mood: "happy" }],
    ["ying", "大家快看，雲後面的天空，變藍了一點點！", { mood: "happy" }],
    ["narr", "你彎下腰，伸手去撿碎片。另一隻手，比你更快。", { shot: "insert", icon: "core", caption: "三塊四時鐘碎片" }],
    [
     "jing",
     "……對不起。",
     {
      shot: "close",
      panels: [["jing", "sad"]],
      tone: "dark",
      mood: "sad",
      motif: "jing",
      cast: [
       ["me", "surprised"],
       ["ying", "surprised"],
       ["jing", "sad"],
       ["lan", "surprised"],
      ],
     },
    ],
    ["lan", "阿鏡？你在幹嘛？那是——", { mood: "surprised" }],
    [
     "narr",
     "阿鏡把三塊碎片疊在鏡盾上。三道光照到鏡面，一起被反射向天空，筆直地射進黑雲裡。",
     { shot: "impact", panels: [["jing", "serious"]], sfxText: "嗡——！", fx: "beam", music: "sad" },
    ],
    [
     "narr",
     "黑雲接住了那道光。一個巨大的身影，從雲裡慢慢走了出來。",
     {
      cast: [
       ["me", "surprised"],
       ["ying", "surprised"],
       ["jing", "sad"],
       ["ember", "angry"],
      ],
     },
    ],
    [
     "ember",
     "做得很好，鏡之國的騎士。三塊碎片，換你國家的湖。我說到做到。",
     { shot: "close", panels: [["ember", "angry"]], tone: "dark", motif: "ember" },
    ],
    [
     "ying",
     "阿鏡……你從一開始，就是在幫他收集碎片？",
     {
      shot: "split",
      panels: [
       ["ying", "sad"],
       ["lan", "surprised"],
       ["me", "surprised"],
      ],
      mood: "sad",
     },
    ],
    [
     "jing",
     "我的國家已經黑了一整年。湖結了冰，我的妹妹每天晚上都問我，月亮去哪裡了……",
     { shot: "memory", panels: [["jing", "sad"]], mood: "sad" },
    ],
    ["jing", "他說，只要把碎片交給他，就會把光還給鏡之國。我……我沒有別的辦法了。", { mood: "sad" }],
    [
     "ember",
     "人類。我的族人在地底等了幾百萬年，變成煤，變成石油。你們卻把他們燒在沒有人的房間裡，燒在整夜不關的燈裡。",
     { mood: "angry" },
    ],
    ["ember", "你們不懂得珍惜，那就什麼都不要用了！從今天起——一盞燈都不准亮！", { mood: "angry" }],
    [
     "me",
     "不對！浪費是錯的，可是什麼都不准用，也是錯的！阿嬤晚上要看路，醫院要用電救人啊！",
     {
      shot: "versus",
      panels: [
       ["me", "serious"],
       ["ember", "angry"],
      ],
      mood: "serious",
     },
    ],
    ["ember", "吵死了。", { mood: "angry" }],
    [
     "narr",
     "一道黑色的光束朝你直直射來。你還來不及閃——",
     { shot: "impact", panels: [["ember", "angry"]], sfxText: "轟！", fx: "flash" },
    ],
    ["narr", "一個小小的、綠色的身影，張開翅膀，擋在你前面。"],
    ["ying", "我是光源……在黑暗裡，再小的光，也是別人唯一看得見的東西……", { mood: "closed", fx: "fadeLight" }],
    ["ying", "這一次……換我，照亮大家……", { shot: "close", panels: [["ying", "closed"]], tone: "hope", mood: "closed" }],
    ["narr", "黑色光束消失了。小螢的光，也一點一點、一點一點地暗了下來。", { fx: "grey" }],
    [
     "jing",
     "小螢！不……我沒有要這樣……我只是想……",
     { shot: "close", panels: [["jing", "sad"]], tone: "sad", mood: "sad" },
    ],
    [
     "ember",
     "走吧，騎士。你的國家在等你。",
     { cast: [["me", "sad"], ["ying_dim"], ["jing", "sad"], ["ember", "angry"]] },
    ],
    ["narr", "阿鏡回頭看了一眼，那個眼神，你這輩子大概都忘不了。然後，他跟著黑燼王，消失在黑煙裡。"],
    ["ember", "全島，斷電。", { fx: "powerdown" }],
    ["narr", "群島上的燈火，從港口開始，一盞接一盞熄滅。只剩你懷裡，小螢身上還有一點點，幾乎看不見的微光。"],
    [
     "lan",
     "……她還有光。還有光就還有救，對吧？對吧！",
     {
      shot: "split",
      panels: [
       ["lan", "sad"],
       ["me", "sad"],
      ],
      mood: "sad",
     },
    ],
    [
     "narr",
     "黑燼王說「什麼都不要用」，和整夜開燈的浪費一樣，都是錯的。正確的做法是：珍惜使用、不浪費。",
     { fx: "color" },
    ],
    [
     "narr",
     "在我們的世界，太陽不會因為浪費而熄滅；但浪費會讓煤和石油用完、讓空氣變髒、讓二氧化碳變多，地球會越來越熱。",
    ],
    ["narr", "第一幕　完。　第二幕〈電之覺醒〉：要讓小螢重新亮起來，你得學會一件事——怎麼讓一顆燈泡發光。"],
   ]),
    Stage.hide(),
    (G.state.flags.act1Done = 1),
    (G.state.core = 2),
    G.leave("jing"),
    (G.state.flags.yingLit = !1),
    await G.save(),
    toast("📘 第一幕完成，已存檔（章節完成存檔點）"),
    await new Promise((t) => {
     const e = Object.values(G.state.conceptOk).reduce((t, e) => [t[0] + e[0], t[1] + e[1]], [0, 0]),
      a = e[0] + e[1] ? Math.round((100 * e[0]) / (e[0] + e[1])) : 0,
      s = Object.keys(MONSTERS).filter((t) => MONSTERS[t].myth && G.state.dex[t]).length;
     (Panel.open(
      `<h2>🎬 第一幕完成！</h2><p>和第一次挑戰的自己比一比：</p><div class="note">迷思怪圖鑑：${s} / ${Object.keys(MYTHS).length}</div><div class="note">觀念答對率：${a}%</div><div class="note">還沒消散的迷思殘影：${Review.due1().length + Review.pending0().length} 個</div><div class="note">島嶼溫度計：${G.state.temp}（越低越好）</div><p>第二幕〈電之覺醒〉即將開始：讓小螢重新亮起來，你得學會怎麼讓一顆燈泡發光。</p><div class="row"><span class="sp"></span><button class="btn" id="endGo">前往第二幕</button></div>`,
     ),
      ($("#endGo").onclick = () => {
       (Panel.close(), t());
      }));
    }),
    await STORY.act2Begin());
  },
  async crystal() {
   const t = G.state.flags.pendingGoto;
   if (t && ((MAPS[t[0]] || {}).ch || 0) <= Cloud.maxCh()) return (toast("出發前往下一章！"), G.goto(t[0], t[1], t[2]));
   (G.healAll(), Music.sfx("save"));
   toast(
    (await G.save())
     ? "✨ 四時石碑：全員回復，並且存檔了。下次會從這裡繼續。"
     : "✨ 全員回復了。（雲端存檔暫時失敗，已先存在這台裝置，下次存檔會一起補上）",
    3500,
   );
   const e = Review.due1().length + Review.pending0().length;
   e &&
    (await Dialog.play("crystal", [
     ["narr", `石碑上浮現 ${e} 個迷思殘影的影子。到野外走一走，牠們就會出現讓你複習。`],
    ]));
  },
  async recycle() {
   const t = G.state.items.waste || 0;
   if (!t) return Dialog.play("rc0", [["narr", "回收箱：用完的電池要送來回收，不可以丟進垃圾桶。"]]);
   ((G.state.items.waste = 0),
    (G.state.gold += 6 * t),
    Music.sfx("coin"),
    G.updateHud(),
    await Dialog.play("rc1", [
     ["narr", `回收了 ${t} 顆廢電池，得到 ${6 * t} 銅錢。廢電池裡的化學物質會汙染環境，一定要回收。`],
    ]));
  },
  sellInfo(t) {
   const e = ITEMS[t];
   G.state;
   return e
    ? "key" === e.kind || e.key
      ? { ok: !1, why: "重要物品，不能賣" }
      : "waste" === t
        ? { ok: !1, why: "請送到回收箱" }
        : e.special
          ? { ok: !1, why: "合成的特殊裝備，不能賣" }
          : ["weapon", "suit", "head", "acc"].includes(e.kind) && G.wearer(t)
            ? {
               ok: !1,
               why: "me" === G.wearer(t) ? "裝備中，先換下來" : `${G.memberName(G.wearer(t))} 正穿著，先換下來`,
              }
            : { ok: !0, price: e.sell || Math.max(1, Math.floor((e.price || 0) / 2)) }
    : { ok: !1, why: "" };
  },
  statDiff: (t, e) =>
   [
    ["atk", "攻擊"],
    ["def", "防禦"],
    ["spd", "速度"],
   ]
    .map(([a, s]) => {
     const o = ((e && e[a]) || 0) - ((t && t[a]) || 0);
     return o ? `<span class="sd ${o > 0 ? "up" : "down"}">${s}${o > 0 ? "▲" : "▼"}${Math.abs(o)}</span>` : "";
    })
    .join(""),
  compare(t) {
   const e = ITEMS[t],
    a = G.state,
    s = e.kind;
   if (!["weapon", "suit", "head", "acc"].includes(s)) return "";
   const o = ITEMS[a.equip[s]],
    n = "weapon" === s ? ["atk", "攻擊"] : "acc" !== s || e.def ? ["def", "防禦"] : null;
   let i = `<div class="cmp"><span>目前：${o ? Icons.html(a.equip[s], 22) + esc(o.name) : "（沒有）"}</span>`;
   if (n) {
    const t = (o && o[n[0]]) || 0,
     a = e[n[0]] || 0,
     s = a - t;
    i += `<span>${n[1]} ${t} → <b class="${s > 0 ? "up" : s < 0 ? "down" : ""}">${a}</b> ${s ? (s > 0 ? "▲" + s : "▼" + -s) : ""}</span>`;
   }
   const r = G.statDiff(o, e);
   return (
    r && (i += `<span class="sdiff">${r}</span>`),
    "weapon" === s && (i += `<span>${e.light ? "會發光，夜裡看得清楚" : ""}</span>`),
    e.el && (i += `<span>攻擊屬性：<b class="tag e-${e.el}">${ELEM[e.el]}</b></span>`),
    i + "</div>"
   );
  },
  shop: (t) =>
   new Promise((e) => {
    let a = "buy",
     s = null;
    const o = G.state,
     n = () => {
      let i = "",
       r = "";
      if ("buy" === a) {
       const e = SHOPS[t];
       ((s && e.includes(s)) || (s = e[0]),
        (i = e
         .map((t) => {
          const e = ITEMS[t],
           a = o.owned.includes(t),
           n = o.items[t] || 0;
          return `<button class="srow ${t === s ? "on" : ""}" data-k="${t}">${Icons.html(t, 36)}<span class="sn">${esc(e.name)}${e.vs ? `<small class="vstag">首領對策・${esc(MONSTERS[e.vs].name)}</small>` : ""}${a ? '<small class="tag">已擁有</small>' : n ? `<small class="muted"> 持有 ${n}</small>` : ""}</span><span class="sp2">${Icons.html("coin", 18)}${e.price}</span></button>`;
         })
         .join("")));
       const a = ITEMS[s],
        n = o.owned.includes(s),
        l = o.gold < a.price;
       r = `<div class="sbig">${Icons.svg(s)}</div><h3>${esc(a.name)} <small class="kindtag">${KIND_NAME[a.kind] || ""}</small></h3><div class="sdesc">${rubyText(a.desc)}</div>${G.compare(s)}\n            <div class="row"><span class="price">${Icons.html("coin", 22)} ${a.price}</span><span class="sp"></span>${n ? '<span class="tag">已擁有</span>' : `<button class="btn" id="shBuy" ${l ? 'aria-disabled="true"' : ""}>購買</button>`}</div>`;
      } else {
       const t = Object.keys(o.items)
         .filter((t) => o.items[t] > 0 && ITEMS[t])
         .concat(o.owned.filter((t) => ITEMS[t])),
        e = (o.shards ? ["core"] : []).concat(t);
       if (
        ((s && e.includes(s)) || (s = e[0]),
        (i = e.length
         ? e
            .map((t) => {
             const e = "core" === t ? { ok: !1, why: "重要物品，不能賣" } : G.sellInfo(t),
              a = "core" === t ? o.shards : o.items[t] || 1;
             return `<button class="srow ${t === s ? "on" : ""} ${e.ok ? "" : "nosell"}" data-k="${t}">${Icons.html(t, 36)}<span class="sn">${esc(ITEMS[t].name)} <small class="muted">×${a}</small>${"core" === t || "key" === ITEMS[t].kind || ITEMS[t].key ? '<small class="keytag">重要</small>' : ""}</span><span class="sp2">${e.ok ? Icons.html("coin", 18) + e.price : `<small>${e.why}</small>`}</span></button>`;
            })
            .join("")
         : '<p class="muted">沒有可以賣的東西。</p>'),
        s)
       ) {
        const t = ITEMS[s],
         e = "core" === s ? { ok: !1, why: "重要物品，不能賣" } : G.sellInfo(s);
        r = `<div class="sbig">${Icons.svg(s)}</div><h3>${esc(t.name)}</h3><div class="sdesc">${rubyText(t.desc)}</div>\n              <div class="row">${e.ok ? `<span class="price">賣出 ${Icons.html("coin", 22)} ${e.price}</span><span class="sp"></span><button class="btn" id="shSell">賣出</button>` : `<span class="lock">🔒 ${e.why}</span>`}</div>`;
       }
      }
      const l = Panel.open(
       `<button class="btn small red x" id="shClose">離開</button><h2>商店</h2>\n          <div class="row" style="margin-bottom:8px"><div class="tabs" style="margin:0"><button class="btn small ${"buy" === a ? "on" : ""}" data-t="buy">購買</button><button class="btn small ${"sell" === a ? "on" : ""}" data-t="sell">賣出</button></div><span class="sp"></span><span class="gold">${Icons.html("coin", 24)} ${o.gold}</span></div>\n          <div class="shop"><div class="slist">${i}</div><div class="sdetail">${r}</div></div>\n          <p class="muted" style="margin:8px 0 0">每件商品的說明都是課本重點。重要物品（像四時鐘碎片）不能賣。</p>`,
       { wide: !0, icon: "shop" },
      );
      ($$("[data-t]", l).forEach((t) => {
       t.onclick = () => {
        ((a = t.dataset.t), (s = null), Music.sfx("cursor"), n());
       };
      }),
       $$(".srow", l).forEach((t) => {
        t.onclick = () => {
         ((s = t.dataset.k), Music.sfx("cursor"), n());
        };
       }));
      const c = $("#shBuy");
      c &&
       (c.onclick = () => {
        const t = ITEMS[s];
        if (o.gold < t.price) return (Music.sfx("buzz"), toast("銅錢不夠"));
        ((o.gold -= t.price),
         G.give(s),
         Music.sfx("coin"),
         toast(
          Icons.html(s, 26) +
           " 買了 " +
           t.name +
           (["weapon", "suit", "head", "acc"].includes(t.kind)
            ? "（到選單→裝備換上）"
            : "battle" === t.kind
              ? "（戰鬥中從「道具」使用）"
              : ""),
         ),
         G.updateHud(),
         n());
       });
      const d = $("#shSell");
      (d &&
       (d.onclick = () => {
        const t = G.sellInfo(s);
        t.ok &&
         (o.owned.includes(s) && !o.items[s] ? (o.owned = o.owned.filter((t) => t !== s)) : o.items[s]--,
         (o.gold += t.price),
         Music.sfx("coin"),
         toast(Icons.html(s, 26) + ` 賣出 ${ITEMS[s].name}，得到 ${t.price} 銅錢`),
         G.updateHud(),
         n());
       }),
       ($("#shClose").onclick = () => {
        (Music.sfx("cancel"), Panel.close(), e());
       }));
     };
    n();
   }),
  createCharacter: () => {
   G.state.name = HERO_NAME;
   G.state.look = HERO_LOOK();
   Art.clearCache("me_");
   Pixel.clear && Pixel.clear("me");
   G.updateHud();
   return Promise.resolve();
  },
  async fuse(t) {
   const e = G.state,
    a = RECIPES.find((e) => e.id === t);
   if (!a) return;
   if (!a.sp.every((t) => e.spirits.includes(t))) return (Music.sfx("buzz"), toast("還沒有這兩隻精靈"));
   const s = Object.keys(a.mats).filter((t) => (e.items[t] || 0) < a.mats[t]);
   if (s.length) return (Music.sfx("buzz"), toast("素材不夠：" + s.map((t) => ITEMS[t].name).join("、")));
   if (!a.repeat && (e.fused[a.id] || e.owned.includes(a.out))) return toast("已經合成過了");
   (Object.keys(a.mats).forEach((t) => {
    e.items[t] -= a.mats[t];
   }),
    G.give(a.out, a.n || 1),
    (e.fused[a.id] = (e.fused[a.id] || 0) + 1));
   const o = ITEMS[a.out];
   Music.sfx("summon");
   Panel.open(
    `<div class="fusefx"><div class="row" style="justify-content:center">${a.sp.map((t) => `<div class="fsp spin">${Art.spirit(t)}</div>`).join('<span class="plus">＋</span>')}</div><div class="fbig">${Icons.svg(a.out)}</div><h2>${o.special ? "✨ 特殊裝備 " : ""}${esc(o.name)}${a.n ? " ×" + a.n : ""}</h2><p>${rubyText(a.why)}</p><p class="muted">${esc(o.desc)}</p><div class="row"><span class="sp"></span><button class="btn" id="fuOk">${["weapon", "suit", "head", "acc"].includes(o.kind) ? "去換上" : "好"}</button></div></div>`,
   );
   (Music.sfx("lvup"),
    ($("#fuOk").onclick = () => G.openMenu(["weapon", "suit", "head", "acc"].includes(o.kind) ? "equip" : "fuse")));
  },
  evoHtml() {
   const e = G.state,
    em = e.eliteMat || {},
    rows = [];
   Object.keys(ELITE_FUSE).forEach((el) => {
    const M = MONSTERS[el],
     seen = !!(e.flags["elite_" + el] || em[el] || e.dex[el]);
    ELITE_FUSE[el].forEach((r) => {
     const sp = SPIRITS[r.sp],
      has = e.spirits.includes(r.sp),
      done = !!e.bigSp[r.sp],
      ok = has && (em[el] || 0) > 0,
      known = has || seen,
      big = bigSpirit(r.sp);
     rows.push(
      `<div class="item fuse evo ${done ? "done" : ok ? "ready" : ""}"><div class="row frow"><div class="fsp ${has ? "" : "sil"}">${Art.spirit(r.sp, !1)}<small>${has ? esc(sp.name) : "？？？"}</small></div><span class="plus">＋</span><div class="fsp elitem ${(em[el] || 0) > 0 ? "" : "sil"}">${Art.monster(M.art)}<small>⭐${seen ? esc(M.name) : "？？？"} ${em[el] || 0}/1</small></div><span class="plus">⇒</span><div class="fout bigout"><div class="fsp">${known ? Art.spirit(r.sp, !0) : '<span style="font-size:36px">？</span>'}</div><small>${known ? "🌟" + esc(big.name) : "？？？"}</small></div></div>` +
       (known ? `<div class="muted">${rubyText(r.why)}</div><div class="muted">${esc(big.desc.split("【大精靈】")[1] || "")}</div>` : `<div class="muted">說服第 ${(MYTHS[sp.from] || {}).ch || ""} 章的迷思怪、打倒那一章的精英怪，就會知道進化方法。</div>`) +
       `<div class="row"><span class="sp"></span>${done ? '<span class="tag">已進化</span>' : `<button class="btn small" data-evo="${r.sp}" ${ok ? "" : 'aria-disabled="true"'}>進化</button>`}</div></div>`,
     );
    });
   });
   return `<h3 class="fuseCh">🌟 大精靈進化</h3><p>打倒精英怪就能收服牠當材料。特定的精靈加上特定的精英怪，就會進化成「大精靈」，召喚時能力更強。精英怪用掉後，回到那張地圖還能再挑戰。（已進化 ${Object.keys(e.bigSp).length}/${Object.keys(BIG_OF).length}）</p><div class="col">${rows.join("")}</div>`;
  },
  evolve(id) {
   const e = G.state,
    r = BIG_OF[id];
   if (!r) return;
   if (!e.spirits.includes(id)) return (Music.sfx("buzz"), toast("還沒有這隻精靈"));
   if (e.bigSp[id]) return toast("已經進化過了");
   if (!((e.eliteMat || {})[r.elite] > 0)) return (Music.sfx("buzz"), toast("還沒有收服精英怪「" + MONSTERS[r.elite].name + "」"));
   (e.eliteMat[r.elite]--, (e.bigSp[id] = 1));
   const b = bigSpirit(id);
   (Music.sfx("summon"),
    Panel.open(
     `<div class="fusefx"><div class="row" style="justify-content:center"><div class="fsp spin">${Art.spirit(id, !1)}</div><span class="plus">＋</span><div class="fsp spin">${Art.monster(MONSTERS[r.elite].art)}</div></div><div class="fbig bigfx">${Art.spirit(id, !0)}</div><h2>🌟 進化成 ${esc(b.name)}！</h2><p>${rubyText(r.why)}</p><p class="muted">${esc(b.desc.split("【大精靈】")[1] || "")}</p><div class="row"><span class="sp"></span><button class="btn" id="fuOk">好</button></div></div>`,
    ),
    Music.sfx("lvup"),
    ($("#fuOk").onclick = () => G.openMenu("fuse")),
    G.save && G.save());
  },
  openMenu(t) {
   (Engine.pause(), Music.sfx("menu"), (t = t || "party"));
   const e = G.state;
   ((e.fused = e.fused || {}), (e.bigSp = e.bigSp || {}), (e.eliteMat = e.eliteMat || {}), "head" in e.equip || (e.equip.head = null));
   const a = (t, e, a) =>
     `<div class="item icard">${Icons.html(t, 52)}<div class="ib"><b>${esc(ITEMS[t].name)}</b> <span class="muted">×${e}</span>${"key" === ITEMS[t].kind ? ' <small class="keytag">重要</small>' : ""}<div class="muted">${esc(ITEMS[t].desc)}</div>${a || ""}</div></div>`,
    s = (t, e, a) =>
     e.length ? `<h3>${t}</h3>${a ? `<p class="muted">${a}</p>` : ""}<div class="grid">${e.join("")}</div>` : "",
    o = Object.keys(e.items).filter((t) => e.items[t] > 0 && ITEMS[t]),
    n = (t) => Art.spirit(t);
   let i = "";
   if ("party" === t)
    i =
     e.party
      .map((t) => {
       const a = e.members[t],
        s = G.stats(t);
       return `<div class="item"><div class="row"><div style="width:60px">${Art.mini(t, e.look)}</div><div><b>${esc(G.memberName(t))}</b> Lv${a.lv}　經驗 ${a.exp}/${expToNext(a.lv)}<br>體力 ${a.hp}/${s.hp}　心力 ${a.mp}/${s.mp}　攻擊 ${s.atk}　防禦 ${s.def}　速度 ${s.spd}</div></div><div class="muted">招式${moveTier(a.lv) >= 3 ? "（已進化到最高階）" : `（Lv${MOVE_LV[moveTier(a.lv) + 1]} 進化）`}：${BASIC_MOVE[t] ? `<b>${BASIC_MOVE[t].names[moveTier(a.lv)]}</b>${MOVE_ICON[moveTier(a.lv)]}${basicEls(t, moveTier(a.lv)).map((t) => `<span class="tag e-${t}">${ELEM[t]}</span>`).join("")}（普通攻擊・單體）；` : ""}${G.skillsOf(
        t,
       )
        .map(
         (t) =>
          `<b>${(SKILL_TIERS[t] || [SKILLS[t].name])[moveTier(a.lv)] || SKILLS[t].name}</b>${"heal" === SKILLS[t].el ? "" : skillEls(t, moveTier(a.lv)).map((t) => `<span class="tag e-${t}">${ELEM[t]}</span>`).join("")}${(() => {
           const tr = moveTier(a.lv), nx = (SKILL_EL_TIERS[t] || [])[tr];
           return "heal" !== SKILLS[t].el && nx && tr < 3 ? `<small class="nextel">（Lv${MOVE_LV[tr + 1]} 加上${ELEM[nx]}）</small>` : "";
          })()}（${"heal" === SKILLS[t].el ? (SKILLS[t].all ? "全體" : "單體") : SKILLS[t].all ? "全體・範圍廣、威力較低、心力較多" : "單體・威力強、心力較少"}，${SKILLS[t].desc}）`,
        )
        .join("；")}</div></div>`;
      })
      .join("");
   else if ("equip" === t) {
    const t = { weapon: "🔦", suit: "👕", head: "🎩", acc: "💍" },
     a = e.party.includes(G.eqWho) ? G.eqWho : "me";
    G.eqWho = a;
    const s = G.eqOf(a),
     o = ([o, n]) => {
      const i = e.owned.filter((t) => ITEMS[t] && ITEMS[t].kind === o),
       r = s[o],
       l = r && ("me" !== a || "acc" === o || "head" === o);
      return `<div class="item eqslot"><div class="row"><div class="eqbig">${r ? Icons.svg(r) : ""}</div><div><b>${t[o]} ${n}</b><div>${r ? esc(ITEMS[r].name) + (ITEMS[r].el ? ` <span class="tag e-${ITEMS[r].el}">${ELEM[ITEMS[r].el]}</span>` : "") : '<span class="muted">（沒有）</span>'}</div></div></div><div class="row eqopts">${
       i
        .map((t) => {
         const e = G.wearer(t),
          s = e && e !== a,
          n = r === t;
         return `<button class="btn small eqopt ${n ? "" : "ghostbtn"} ${s ? "taken" : ""}" data-eq="${o}:${t}" ${s ? 'aria-disabled="true"' : ""} title="${esc(ITEMS[t].name)}">${Icons.html(t, 26)} <span>${esc(ITEMS[t].name)}${ITEMS[t].special ? "✨" : ""}${s ? `<small class="who">（${esc(G.memberName(e))}穿著）</small>` : n ? '<small class="who">（穿著中）</small>' : `<small class="sdiff">${G.statDiff(ITEMS[r], ITEMS[t]) || '<span class="sd">數值不變</span>'}</small>`}</span></button>`;
        })
        .join("") || '<span class="muted">還沒有</span>'
      }${l ? `<button class="btn small red" data-eq="${o}:">卸下<small class="sdiff">${G.statDiff(ITEMS[r], null)}</small></button>` : ""}</div><div class="muted">${r ? esc(ITEMS[r].desc) : ""}</div></div>`;
     },
     n = G.stats(a),
     r = ["weapon", "head", "acc", "suit"]
      .map((t) => ITEMS[s[t]])
      .filter((t) => t && t.el && (!t.batt || e.batt > 0))
      .map((t) => t.el),
     l = G.eqLast && G.eqLast.who === a ? G.eqLast : null;
    G.eqLast = null;
    const c = (t, e) => {
     const a = l ? n[t] - l.s[t] : 0;
     return `<span class="stv">${e} <b class="${a > 0 ? "up" : a < 0 ? "down" : ""}">${n[t]}</b>${a ? `<em class="${a > 0 ? "up" : "down"}">${a > 0 ? "▲" : "▼"}${Math.abs(a)}</em>` : ""}</span>`;
    };
    i = `<div class="row eqwho">${e.party.map((t) => `<button class="btn small ${t === a ? "" : "ghostbtn"}" data-eqwho="${t}">${esc(G.memberName(t))}</button>`).join("")}<span class="muted">每個隊員都能穿裝備；同一件裝備一次只能一個人穿。同伴離開隊伍時，裝備會歸還。</span></div>\n        <div class="row" style="align-items:flex-start"><div class="eqprev"><div style="width:150px">${"me" === a ? Art.portrait("me", "happy", G.fullLook()) : Art.portrait(a, "happy")}</div>${"me" === a ? '<div class="muted" style="text-align:center">換上的裝備會改變外觀</div>' : ""}</div>\n        <div style="flex:1"><div class="item eqstats"><b>${esc(G.memberName(a))}</b>　${c("atk", "攻擊")}${c("def", "防禦")}${c("spd", "速度")}<br>攻擊屬性：<span class="eltags">${[
     "phys",
    ]
     .concat([...new Set(r)])
     .map((t) => `<span class="tag e-${t}">${ELEM[t]}</span>`)
     .join(
      "",
     )}</span><div class="muted">按鈕下方的 <span class="sd up">▲</span>／<span class="sd down">▼</span> 是換上後數值的增減。攻擊時會自動選擇對敵人最有效的屬性。</div></div>\n        <div class="grid">${SLOTS.map(o).join("")}<div class="item"><b>🔋 電池</b><div>${e.equip.batt ? `碳鋅電池　電量 ${e.batt}%` : "沒有裝電池"}</div>${!e.equip.batt && e.items.batt_c ? '<button class="btn small" data-batt="1">裝上電池（練習看＋－方向）</button>' : ""}<div class="muted">手電筒、雷射筆要裝電池才會亮（誰拿著都一樣）。${e.equip.batt || e.items.batt_c ? "" : "商店可以買碳鋅電池。"}</div></div></div></div></div>`;
   } else if ("items" === t)
    i =
     s(
      "回復道具（可以在地圖上使用）",
      o
       .filter((t) => "use" === ITEMS[t].kind)
       .map((t) =>
        a(
         t,
         e.items[t],
         `<button class="btn small" data-use="${t}">使用${ITEMS[t].all ? "（全隊）" : "（給" + esc(G.memberName("me")) + "）"}</button>`,
        ),
       ),
     ) +
      s(
       "戰鬥道具（只能在戰鬥中使用）",
       o
        .filter((t) => "battle" === ITEMS[t].kind)
        .map((t) =>
         a(t, e.items[t], ITEMS[t].vs ? `<div class="vstag">首領對策・${esc(MONSTERS[ITEMS[t].vs].name)}</div>` : ""),
        ),
       "對付首領的關鍵：在戰鬥選單按「道具」使用。",
      ) +
      s(
       "電池",
       o.filter((t) => "batt" === ITEMS[t].kind).map((t) => a(t, e.items[t])),
      ) || "<p>沒有道具。可以到商店買，或用精靈合成。</p>";
   else if ("bag" === t)
    i =
     s("重要物品（不能賣、不會用掉）", e.shards ? [a("core", e.shards)] : []) +
      s(
       "素材（精靈合成要用；也可以在商店賣掉）",
       o
        .filter((t) => "mat" === ITEMS[t].kind)
        .map((t) => a(t, e.items[t], "waste" === t ? '<div class="muted">→ 送到回收箱 ♻</div>' : "")),
      ) || "<p>還沒有素材。打倒怪物時有機會掉落。</p>";
   else if ("spirits" === t) {
    const t = Object.keys(SPIRITS),
     a = { atk: "攻擊", heal: "回復", mp: "補心力", buff: "強化", shield: "護盾" };
    i = `<p>迷思怪被你說服後會變成精靈。最多帶 3 隻上場，每場戰鬥每隻召喚一次；精靈兩兩搭配還能「合成」新道具和特殊裝備。（${e.spirits.length}/${t.length}）</p><div class="grid">${t
     .map((t) => {
      const s = spiritOf(t);
      return e.spirits.includes(t)
       ? `<div class="item spcard ${e.spiritEq.includes(t) ? "eq" : ""}"><div class="row"><div style="width:64px">${n(t)}</div><div><b>${s.name}</b> <span class="tag">${a[s.kind]}</span>${s.el ? ` <span class="tag e-${s.el}">${ELEM[s.el]}</span>` : ""}<div class="muted">${esc(s.desc)}</div></div></div><button class="btn small" data-sp="${t}">${e.spiritEq.includes(t) ? "讓牠休息" : "帶上場"}</button></div>`
       : `<div class="item spcard locked"><div class="row"><div style="width:64px" class="sil">${n(t)}</div><div><b>？？？</b><div class="muted">說服第 ${MONSTERS[s.from].myth.ch} 章的迷思怪「${esc(MONSTERS[s.from].name)}」</div></div></div></div>`;
     })
     .join("")}</div>`;
   } else if ("fuse" === t)
    i = G.evoHtml() + `<h3 class="fuseCh">🧪 道具合成</h3><p>選兩隻精靈，加上素材，就能合成新道具。精靈不會消失。可以重複合成的道具標著「🔁」；裝備只能合成一次，✨ 特殊裝備商店買不到。（已解鎖 ${RECIPES.filter((t) => t.sp.every((t) => e.spirits.includes(t))).length}/${RECIPES.length}）</p><div class="col">${RECIPES.map((t) => [t, Math.max(...t.sp.map((t) => (MYTHS[SPIRITS[t].from] || {}).ch || 1))]).sort((t, e) => t[1] - e[1]).map(
     ([t, ch], k, arr) => {
      const hd = !k || arr[k - 1][1] !== ch ? `<h3 class="fuseCh">${esc(CH_NAMES[ch] || "")}</h3>` : "";
      const a = ITEMS[t.out],
       s = t.sp.every((t) => e.spirits.includes(t)),
       o = Object.keys(t.mats).every((a) => (e.items[a] || 0) >= t.mats[a]),
       i = !t.repeat && (e.fused[t.id] || e.owned.includes(t.out)),
       r = s || t.sp.some((t) => e.spirits.includes(t));
      return hd + `<div class="item fuse ${i ? "done" : s && o ? "ready" : ""}"><div class="row frow">${t.sp.map((t) => `<div class="fsp ${e.spirits.includes(t) ? "" : "sil"}">${n(t)}<small>${e.spirits.includes(t) ? SPIRITS[t].name : "？？？"}</small></div>`).join('<span class="plus">＋</span>')}<span class="plus">＋</span>${Object.keys(
       t.mats,
      )
       .map(
        (a) =>
         `<div class="fmat ${(e.items[a] || 0) >= t.mats[a] ? "" : "lack"}">${Icons.html(a, 34)}<small>${ITEMS[a].name} ${e.items[a] || 0}/${t.mats[a]}</small></div>`,
       )
       .join(
        "",
       )}<span class="plus">⇒</span><div class="fout">${r ? Icons.html(t.out, 48) : '<span style="font-size:36px">？</span>'}<small>${r ? esc(a.name) + (t.n ? " ×" + t.n : "") : "？？？"}${a.special ? "✨" : ""}${t.repeat ? "🔁" : ""}</small></div></div>\n          ${r ? `<div class="muted">${rubyText(t.why)}</div><div class="muted">${esc(a.desc)}</div>` : ""}<div class="row"><span class="sp"></span>${i ? `<span class="tag">${e.fused[t.id] ? "已合成" : "已擁有"}</span>` : `<button class="btn small" data-fuse="${t.id}" ${s && o ? "" : 'aria-disabled="true"'}>合成</button>`}</div></div>`;
     },
    ).join("")}</div>`;
   else if ("dex" === t) {
    const t = Object.keys(MONSTERS).filter((t) => MONSTERS[t].myth);
    i = `<p>每張卡都依照「觀察到的現象 → 原因 → 正確觀念」整理；迷思怪說過的錯話以刪除線放在最下方。（${t.filter((t) => e.dex[t]).length}/${t.length}）</p><div class="col">${t
     .map((t) => {
      const a = MONSTERS[t],
       s = e.dex[t],
       o = a.myth;
      return s
       ? `<div class="dexcard"><div style="width:70px">${Art.monster(a.art)}</div><div><b>${a.name}</b> <span class="tag">${"recruited" === s ? "已說服・" + SPIRITS[SPIRIT_OF[t]].name : "遇見過"}</span><div class="chain"><div class="ch1">🔍 現象：${rubyText(o.obs)}</div><div class="arrow">↓ 為什麼？</div><div class="ch2">💡 原因：${rubyText(o.cause)}</div><div class="arrow">↓ 所以</div><div class="correctfirst">✔ ${rubyText(o.right)}</div></div><div class="mythline">${esc(o.claim)}</div></div></div>`
       : `<div class="dexcard locked"><div style="width:70px;font-size:40px;text-align:center">？</div><div><b>？？？</b><div class="muted">第 ${o.ch} 章的迷思怪</div></div></div>`;
     })
     .join("")}</div>`;
   } else if ("tribes" === t) {
    i = `<p>十六族的歲時與祭典拼成一幅「四季歲時圖」。★ 是課本內容，☆ 是教師手冊補充（認識就好）。（${STORY.dexCount()}/16）</p><div class="dexWrap">${DexArt.board((k) => !!e.flags["dex_" + k])}</div><div class="grid">${DEX.map((d) =>
     e.flags["dex_" + d.k]
      ? `<div class="item"><b>${esc(d.g)}</b><span class="tag">${esc(d.c)}</span> ${d.src}<div class="muted">${rubyText(d.t)}</div></div>`
      : `<div class="item locked"><b>？？？</b><div class="muted">還沒認識的族群</div></div>`,
    ).join("")}</div>`;
   } else if ("notes" === t) {
    const t = Object.keys(e.mistakes)
      .map((t) => [QB.byId(t), e.mistakes[t]])
      .filter(([t]) => t),
     a = (t) =>
      2 === t.stage
       ? "✔ 已學會"
       : 1 === t.stage
         ? t.due <= todayKey()
           ? "👻 等你第 2 次複習"
           : "⏳ 明天以後第 2 次複習"
         : "✘ 還要第 1 次複習";
    i = `<h3>研究紀錄</h3>${e.notes.map((t) => `<div class="note">${rubyText(t)}</div>`).join("") || '<p class="muted">還沒有研究紀錄。</p>'}\n        <h3>迷思殘影（答錯過的題目）</h3>${t.map(([t, e]) => `<div class="item"><b>${a(e)}</b><div>正確觀念：${rubyText(Quiz.correctText(t))}</div><div class="muted">答錯 ${e.n} 次・${esc(CONCEPT_NAMES[t.c] || "")}</div></div>`).join("") || '<p class="muted">目前沒有。</p>'}`;
   } else if ("settings" === t) {
    const t = (t, e) =>
     `<button class="btn small ${Settings[t] ? "" : "ghostbtn"}" data-set="${t}">${e}：${Settings[t] ? "開" : "關"}</button>`;
    i = `<div class="row">${t("music", "音樂")}${t("sfx", "音效")}${t("voice", "朗讀")}${t("zhuyin", "難字注音")}${t("fx", "景深光暈特效")}${"cloud" === BUILD ? "" : t("readaloud", "自己唸一遍（語音檢查）")}</div><p class="muted">「自己唸一遍」：開始遊戲時會要求麥克風權限；開啟成功的話，每一句對話都要按 🎤 唸出來，正確率 50% 以上才能繼續。${ReadAloud.usable() ? "（這次：麥克風已開啟）" : "（這次：沒有麥克風，不用朗讀，但每一句都要讀完才能繼續）"}</p><p class="muted">平板若覺得卡頓，可以關掉「景深光暈特效」。</p>\n        <p class="muted">${Cloud.modeLabel()}</p><div class="item"><b>💾 存檔</b><div>只有走到「四時石碑」（地圖上的 ✦ 回復存檔 看板）才會存檔；下次打開遊戲會從最後的存檔點繼續。${G.savedAt ? `<br><span class="muted">這次遊玩最後存檔：${new Date(G.savedAt).toLocaleTimeString()}</span>` : ""}</div></div><div class="row">${"offline" === BUILD ? "" : '<button class="btn small red" id="mOut">登出這台裝置</button>'}</div>\n        ${"offline" === BUILD ? `<h3>🧪 測試工具（只有離線測試版有）</h3><div class="row"><button class="btn small violet" id="tDay">時間快轉一天（測第 2 次複習）</button><button class="btn small violet" id="tGold">銅錢 +200</button><button class="btn small violet" id="tLv">全員升 2 級</button><button class="btn small violet" id="tSp">取得全部精靈＋素材</button></div><div class="row">${[0, 1, 2, 3, 4, 5].map((t) => `<button class="btn small ghostbtn" data-jump="${t}">直接到${CH_NAMES[t].split("　")[0]}</button>`).join("")}</div><p class="muted">日期位移：${STORE.get("yg.dayShift") || 0} 天</p>` : ""}`;
   }
   const r = Panel.open(
    `<button class="btn small red x" id="mClose">關閉</button><h2>選單</h2><div class="tabs ptabs">${[
     ["party", "隊伍"],
     ["equip", "裝備"],
     ["items", "道具"],
     ["spirits", "精靈"],
     ["fuse", "合成"],
     ["bag", "素材・重要"],
     ["tribes", "歲時圖鑑"],
     ["dex", "迷思圖鑑"],
     ["notes", "歲時筆記"],
     ["settings", "設定"],
    ]
     .map(
      ([e, a]) =>
       `<button class="btn small ptab ${e === t ? "on" : ""}" data-tab="${e}">${PaperUI.icon(e, 30)}<span>${a}</span></button>`,
     )
     .join("")}</div><div class="ppage">${i}</div>`,
    { wide: !0, icon: "menu" },
   );
   ($$("[data-tab]", r).forEach((t) => {
    t.onclick = () => G.openMenu(t.dataset.tab);
   }),
    ($("#mClose").onclick = () => {
     (Panel.close(), G.updateHud(), Engine.resume());
    }),
    $$("[data-eqwho]", r).forEach((t) => {
     t.onclick = () => {
      ((G.eqWho = t.dataset.eqwho), Music.sfx("click"), G.openMenu("equip"));
     };
    }),
    $$("[data-batt]", r).forEach((t) => {
     t.onclick = async () => {
      ((await G.installBattery()) && toast("🔋 電池裝好了！"), G.openMenu("equip"));
     };
    }),
    $$("[data-eq]", r).forEach((t) => {
     t.onclick = () => {
      const [e, a] = t.dataset.eq.split(":"),
       s = G.eqWho || "me",
       o = G.wearer(a);
      if (a && o && o !== s)
       return (
        Music.sfx("buzz"),
        toast(
         `${ITEMS[a].name} 已經被 ${G.memberName(o)} 穿走了。要先在 ${G.memberName(o)} 那裡卸下，才能給別人穿。`,
         3200,
        )
       );
      const n = G.stats(s);
      ((G.eqOf(s)[e] = a || null), (G.eqLast = { who: s, s: n }));
      const i = G.stats(s),
       r = [
        ["atk", "攻擊"],
        ["def", "防禦"],
        ["spd", "速度"],
       ]
        .filter(([t]) => i[t] !== n[t])
        .map(([t, e]) => `${e} ${i[t] > n[t] ? "▲" : "▼"}${Math.abs(i[t] - n[t])}`);
      (r.length && toast(`${G.memberName(s)}：${r.join("　")}`),
       Music.sfx("click"),
       Art.clearCache("me_"),
       Engine.refreshParty && Engine.refreshParty(),
       G.openMenu("equip"));
     };
    }),
    $$("[data-use]", r).forEach((t) => {
     t.onclick = () => {
      const a = t.dataset.use,
       s = ITEMS[a];
      (e.items[a]--,
       (s.all ? e.party : ["me"]).forEach((t) => {
        const a = e.members[t],
         o = G.stats(t);
        (s.heal && (a.hp = Math.min(o.hp, Math.max(1, a.hp) + s.heal)), s.mp && (a.mp = Math.min(o.mp, a.mp + s.mp)));
       }),
       Music.sfx("heal"),
       G.openMenu("items"));
     };
    }),
    $$("[data-evo]", r).forEach((t) => {
     t.onclick = () => G.evolve(t.dataset.evo);
    }),
    $$("[data-fuse]", r).forEach((t) => {
     t.onclick = () => G.fuse(t.dataset.fuse);
    }),
    $$("[data-sp]", r).forEach((t) => {
     t.onclick = () => {
      const a = t.dataset.sp;
      (e.spiritEq.includes(a)
       ? (e.spiritEq = e.spiritEq.filter((t) => t !== a))
       : e.spiritEq.length < 3
         ? e.spiritEq.push(a)
         : toast("最多帶 3 隻"),
       G.openMenu("spirits"));
     };
    }),
    $$("[data-set]", r).forEach((t) => {
     t.onclick = () => {
      const e = t.dataset.set;
      ((Settings[e] = !Settings[e]),
       Settings.save(),
       Music.applySettings(),
       "voice" !== e || Settings.voice || Voice.stop(),
       "fx" === e && window.dispatchEvent(new Event("resize")),
       G.openMenu("settings"));
     };
    }));
   const l = $("#mLook");
   l &&
    (l.onclick = async () => {
     (await G.createCharacter(), G.openMenu("party"));
    });
   const c = $("#mOut");
   c &&
    (c.onclick = async () => {
     confirm("登出後，這台裝置就不會自動登入。上次存檔之後的進度不會保留，確定登出？") && Cloud.logout();
    });
   const d = $("#tSp");
   d &&
    (d.onclick = () => {
     (Object.keys(SPIRITS).forEach((t) => {
      (e.spirits.includes(t) || e.spirits.push(t), (e.dex[SPIRITS[t].from] = "recruited"));
     }),
      ["wick", "shard", "silk", "seed", "fossil", "filter", "button"].forEach((t) => {
       e.items[t] = (e.items[t] || 0) + 6;
      }),
      toast("已取得全部精靈與素材"),
      G.openMenu("fuse"));
    });
   const f = $("#tDay");
   f &&
    (f.onclick = () => {
     (STORE.set("yg.dayShift", Number(STORE.get("yg.dayShift") || 0) + 1),
      Engine.spawnResidues(),
      G.updateHud(),
      G.openMenu("settings"),
      toast("時間快轉了一天。到野外地圖會出現迷思殘影。"));
    });
   const p = $("#tGold");
   p &&
    (p.onclick = () => {
     ((e.gold += 200), G.updateHud(), toast("+200"));
    });
   const h = $("#tLv");
   (h &&
    (h.onclick = () => {
     (e.party.forEach((t) => {
      e.members[t].lv += 2;
     }),
      G.healAll(),
      G.updateHud(),
      toast("全員 +2 級"));
    }),
    $$("[data-jump]", r).forEach((t) => {
     t.onclick = () => {
      (Panel.close(), G.jumpTo(Number(t.dataset.jump)));
     };
    }));
  },
  async save(t) {
   if (!G.state || !G.live) return;
   const e = G.state;
   (Engine.player && ((e.x = Engine.player.x), (e.y = Engine.player.y)), (e.updated = Date.now()));
   try {
    return (await Cloud.save(e), (G.savedAt = Date.now()), !0);
   } catch (e) {
    return (t || console.warn("存檔失敗", e), !1);
   }
  },
  async begin(t, e) {
   let repaired = !1;
   if (!e && t && "library" === t.map && ((t.ch || 0) >= 1 || (t.flags && t.flags.got_almanac))) {
    t.ch = Math.max(1, t.ch || 0);
    t.map = "tribe";
    t.x = 10;
    t.y = 13;
    repaired = !0;
   }
   t && ((t.name = HERO_NAME), (t.look = HERO_LOOK()));
   const back = !e && t && t.party && t.members ? G.syncParty(t) : [];
   // 先蓋上載入畫面，等地圖和這一章的分鏡圖都好了、（有劇情的話）第一句也排好了才打開
   Loader.hold(e ? "翻開序章" : "載入 " + ((MAPS[(t || {}).map] || {}).name || ""), "正在布置場景…");
   await Promise.all([t && ASSET.story("c" + (t.ch || 0) === "c0" ? "pro" : (t.ch || 0) >= 6 ? "epi" : "c" + t.ch), sleep(60)]);
   t && ASSET.packed && ASSET.prefetchChapter((t.ch || 0) + 1);
   ((G.state = t),
    (G.live = !0),
    $("#login").classList.remove("active"),
    $("#hud").classList.remove("hidden"),
    Music.init(),
    G.updateHud(),
    await Assets.prepare("map:" + t.map, "載入 " + ((MAPS[t.map] || {}).name || "")),
    Engine.load(t.map, t.x, t.y),
    Engine.pause(),
    Engine.start());
   if (e) await G.busy(() => STORY.prologue());
   else {
    Engine.findEnt((n) => "trigger" === n.kind && n.x === t.x && n.y === t.y) || (await Loader.release());
    const ran = await G.runSpawnTrigger(t.x, t.y);
    Loader.release();
    (ran || repaired || back.length) && (await G.save(!0));
    ran || (Engine.resume(), toast("歡迎回來，" + (t.name || "") + "！" + (back.length ? back.map((k) => G.memberName(k)).join("、") + "已經在隊伍裡了。" : "")));
   }
   G.updateHud();
  },
  jumpTo(t, e) {
   e = e || {};
   const a = G.fresh();
   (G.state && G.state.look && (a.look = G.state.look), (a.name = HERO_NAME));
   var s;
   const F = (l) => l.forEach((k) => (a.flags[k] = 1));
   const KE = [36, 36, 30, 24, 18, 6];
   return (
    t >= 1 &&
     ((a.ch = 1), (a.core = 36), (a.map = "tribe"), (a.x = 10), (a.y = 13), F(["got_almanac", "seen_c1_intro", "done_tribeIntro", "wadanJoined"]), (a.items.almanac = 1), (a.party = ["me", "wadan"]), (a.items.millet = 4), (a.seen.pro1 = 1)),
    t >= 2 &&
     ((a.ch = 2), (a.shards = 1), (a.map = "harbor"), (a.x = 12), (a.y = 7), F(["c1_grandma", "c1_church", "c1_temple", "done_faithLab", "altarOpen", "done_boss1", "dex_atayal", "dex_paiwan", "dex_tsou"]), (a.items.core = 1), (a.learned.me = ["respect"]), (a.gold = 120)),
    t >= 3 &&
     ((a.ch = 3), (a.shards = 2), (a.map = "field"), (a.x = 13), (a.y = 12), F(["seen_c2_intro", "done_harborIntro", "c2_yan", "c2_cloth", "c2_craft", "c2_basket", "seen_c2_s_yan2", "c2_soup", "done_streetLab", "demoOpen", "done_boss2", "yanJoined"]), a.party.push("yan"), (a.items.core = 2), (a.gold = 200)),
    t >= 4 &&
     ((a.ch = 4), (a.shards = 3), (a.map = "lantern"), (a.x = 14), (a.y = 11), F(["c3_li_meet", "c3_bunun", "c3_tao", "c3_rukai", "c3_li_fixed", "liJoined", "done_fieldLab", "noonOpen", "done_boss3", "dex_tao", "dex_bunun", "dex_rukai"]), a.party.push("li"), (a.items.core = 3), (a.gold = 260)),
    t >= 5 &&
     ((a.ch = 5), (a.shards = 4), (a.map = "city"), (a.x = 13), (a.y = 10), F(["c4_deng", "c4_keeper", "c4_murals", "done_festLab", "c4_taken", "nightOpen", "done_puzzle1", "done_puzzle2", "done_puzzle3", "dengBack", "done_boss4", "dengJoined"].concat(MURAL_ORDER.map((k) => "dex_" + k))), a.party.push("deng"), (a.learned.deng = ["thousand"]), (a.items.core = 4), (a.gold = 320)),
    (a.core = KE[t] || 36),
    a.party.forEach((t) => {
     a.members[t] = { lv: 1, exp: 0, hp: 1, mp: 1 };
    }),
    (s = e.lv || [1, 4, 8, 12, 17, 22][t]),
    Object.keys(a.members).forEach((t) => {
     a.members[t].lv = s;
    }),
    (G.state = a),
    (G.live = !0),
    G.healAll(),
    Loader.open("載入 " + ((MAPS[a.map] || {}).name || ""), "正在布置場景…"),
    Panel.close(),
    $("#login").classList.remove("active"),
    $("#hud").classList.remove("hidden"),
    Music.init(),
    Assets.prepare("map:" + a.map, "載入 " + ((MAPS[a.map] || {}).name || "")).then(async () => {
     await sleep(40);
     (Engine.load(a.map, a.x, a.y), Engine.start(), await Loader.close());
     (G.updateHud(),
      Engine.resume(),
      e.silent || toast("已跳到 " + CH_NAMES[t]),
      0 !== t || e.noStory || G.busy(() => STORY.prologue()));
    })
   );
  },
 };
// 登入／開始遊戲時要求麥克風（必須在點擊當下呼叫）
function micAsk() {
 return !Settings.readaloud
  ? Promise.resolve(!1)
  : ReadAloud.request().then((ok) =>
   (toast(ok ? "🎤 麥克風已開啟：每一句對話都要自己唸一遍" : "🎤 沒有開啟麥克風：這次不用朗讀，但每一句都要讀完才能繼續"), ok),
    );
}
function titleScreen() {
 const t = $("#loginCard"),
  e = `<div class="row" style="justify-content:center;gap:0">${["yan", "wadan", "me", "deng"].map((t) => `<div style="width:96px">${Art.portrait(t, "happy", { gender: "g", hair: 0, skin: 0, preset: "zhishi" })}</div>`).join("")}</div><div class="logo">守鐘人<small>喚醒四時鐘・全五章</small></div>`;
 if ("offline" === BUILD) {
  const a = !!STORE.get("yg.save");
  ((t.innerHTML = `${e}<p style="text-align:center">康軒四上社會　第三單元〈家鄉的生活〉・第四單元〈家鄉的節慶與節日〉RPG<br><span class="tag">💻 離線測試版</span>　<span class="muted">進度存在這台裝置的瀏覽器裡</span></p>\n      <div class="row" style="justify-content:center"><button class="btn" id="tNew">新遊戲</button>${a ? '<button class="btn blue" id="tCont">繼續</button>' : ""}</div>\n      <p class="muted" style="text-align:center">建議使用平板橫向或電腦；可以戴耳機聽朗讀與配樂。選單 → 設定 有測試工具。</p>`),
   ($("#tNew").onclick = async () => {
    const m = (Music.init(), micAsk());
    (a && !(await confirmNew())) || (await m, G.begin(G.fresh(""), !0));
   }));
  const s = $("#tCont");
  s &&
   (s.onclick = async () => {
    (Music.init(), await micAsk());
    try {
     G.begin(Object.assign(G.fresh(""), JSON.parse(STORE.get("yg.save"))), !1);
    } catch (t) {
     toast("存檔壞掉了，請開新遊戲");
    }
   });
 } else return Cloud.loginScreen(t, e);
}
function confirmNew() {
 return new Promise((t) => {
  Panel.open(
   '<h2>開新遊戲？</h2><p>開新遊戲會蓋掉這台裝置上的進度，確定嗎？</p><div class="row"><span class="sp"></span><button class="btn ghostbtn" id="cnNo">取消</button><button class="btn red" id="cnYes">確定開新遊戲</button></div>',
  );
  const e = $("#panel");
  e.style.zIndex = 85;
  const a = (a) => {
   (Panel.close(), (e.style.zIndex = ""), t(a));
  };
  (($("#cnNo").onclick = () => a(!1)), ($("#cnYes").onclick = () => a(!0)));
 });
}
async function boot() {
 if (window.__ygBooted) return;
 window.__ygBooted = !0;
 try {
  await bootAll();
 } catch (t) {
  (console.error(t), Loader.fail());
 }
}
// 全部載入完、標題選單也排好了，才把載入畫面收掉
async function bootAll() {
 null != window.YG_ASSET_BASE && (await Assets.boot(), await Assets.prepare("map:plaza", "載入標題畫面"));
 Loader.range(0.02, 0.15);
 window.YG_PACKED && (await ASSET.boot(window.YG_PACKED_BASE || ""));
 Loader.range(0.15, 0.94);
 window.Models3D && (await Models3D.preload(window.YG_PACKED_BASE || "", (a, b) => Loader.set(a / b, "載入 3D 人物與怪物", `${a}／${b}`)));
 Loader.range(0.94, 0.99);
 Loader.set(1, "布置場景", "快好了…");
 await sleep(30);
 (
  QB.setBank(window.YG_BANK || []),
  PaperUI.init(),
  Engine.init(),
  Dialog.init(),
  (G.state = G.fresh("")));
 try {
  (Engine.load("plaza", 12, 8), Engine.start(), Engine.pause(), $("#placeBanner").classList.remove("show"));
 } catch (t) {
  console.error(t);
 }
 (($("#btnMenu").onclick = () => {
  (Engine.paused && !Panel.isOpen()) || G.openMenu();
 }),
  ($("#hudGhost").onclick = () => G.openMenu("notes")),
  setInterval(() => {
   G.live && (G.state.playMs += 3e4);
  }, 3e4));
 // 連線版會先問伺服器有哪些班級：最多等 8 秒，選單才不會是空的
 const ready = Promise.resolve(titleScreen()).catch((t) => console.warn(t));
 $("#login").classList.add("active");
 await Promise.race([ready, sleep(8e3)]);
 const t = () => {
  G.live && Music.init();
 };
 await Loader.close();
 (["touchend", "click"].forEach((e) => document.addEventListener(e, t, { capture: !0, passive: !0 })),
  document.addEventListener("visibilitychange", () => {
   "visible" === document.visibilityState && t();
  }));
}
("loading" !== document.readyState ? boot() : document.addEventListener("DOMContentLoaded", boot),
 window.addEventListener("load", boot),
 (window.G = G));
