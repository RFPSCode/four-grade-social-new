const Battle = (() => {
  let t = null;
  const e = () => $("#battle"),
   a = (t) => sleep(G.fastText ? 30 : t);
  const s = () => G.state.party.filter((t) => G.state.members[t].hp > 0),
   o = () => t.foes.filter((t) => !t.dead),
   n = (t, e) => !!t.curtain && !(Array.isArray(t.curtain) ? t.curtain : ["light", "refl"]).includes(e),
   n_ = (t, e) => n(t, e),
   i = (t) => (Array.isArray(t.curtain) ? t.curtain : ["light", "refl"]).map((t) => ELEM[t]).join("或"),
   r = (t) => t.fuelName || "石油";
  function l() {
   const e = t && t.foes.find((t) => t.md.fuel && t.fuel > 0);
   if (!e) return "";
   const el = e.md.fuelEl || "street",
    it = Object.keys(ITEMS).filter((k) => "fuel" === ITEMS[k].effect && ITEMS[k].vs === e.id && (G.state.items[k] || 0) > 0)[0];
   if (it) return `（按「道具」使用${ITEMS[it].name}，每次清掉一層${r(e.md)}）`;
   const w = G.wornBy((x) => x.el === el)[0];
   return w
    ? `（${G.memberName(w[0])}的${ITEMS[w[1]].name}帶「${ELEM[el]}」屬性，用「攻擊」就能清掉${r(e.md)}）`
    : `（用「${ELEM[el]}」屬性的攻擊或技能清掉${r(e.md)}；也可以撐到牠剩七成體力，答對「關鍵推理」）`;
  }
  function c() {
   if (!t) return;
   const a = t.icons.map((t) => `<i class="bulb ${"half" === t ? "half" : ""}"></i>`).join(""),
    s = t.foeIcons.map(() => '<i class="bulb foe"></i>').join(""),
    o = t.foes
     .map((e, a) => {
      const s = e.md.weak || [],
       o = G.state.dex[e.id];
      return `<div class="foe-w ${e.dead ? "dead" : ""} ${a === t.sel ? "sel" : ""}" data-i="${a}">\n        <div class="foe-tag"><span class="fico">${f(e)}</span><b>${esc(e.md.name)}</b>${e.md.rank ? `<span class="rk r${e.md.rank}">${"★".repeat(e.md.rank)}</span>` : ""}${e.md.myth ? ' <span class="mythtag">迷思</span>' : ""}${e.md.boss ? " 👑" : ""}${e.rage && !e.dead ? '<span class="ragetag">💢狂暴</span>' : ""}${e.md.boss && !e.dead ? `<span class="bcd ${1 === e.cd ? "hot" : ""}" title="首領還要等幾次隊伍行動就會出手">⏳${null == e.cd ? D : e.cd}</span>` : ""}\n        <div class="hpbar"><i style="width:${(100 * e.hp) / e.max}%"></i></div>\n        ${o ? `<div class="weak">弱點 ${s.map((t) => `<span class="tag e-${t}">${ELEM[t]}</span>`).join("")}</div>` : '<div class="weak">弱點 ？</div>'}\n        ${e.md.fuel ? `<div class="weak">${r(e.md)} ${(e.md.fuelIcon || "🛢").repeat(e.fuel) || "切斷！"}</div>` : ""}${e.md.smoke ? `<div class="weak">黑煙 ${"☁".repeat(e.smoke) || "散去"}</div>` : ""}</div></div>`;
     })
     .join(""),
    n = G.state.party
     .map((e) => {
      const a = G.state.members[e],
       s = G.stats(e);
      return `<div class="pm ${a.hp <= 0 ? "ko" : ""} ${t.actor === e ? "act" : ""}" data-id="${e}"><span class="pmn">${esc(G.memberName(e))}</span><span class="pml">Lv${a.lv}</span><span class="pmb"><span class="hpbar"><i style="width:${(100 * a.hp) / s.hp}%"></i></span><span class="num">${a.hp}<small>/${s.hp}</small></span></span><span class="pmb"><span class="mpbar"><i style="width:${(100 * a.mp) / s.mp}%"></i></span><span class="num mp">${a.mp}</span></span></div>`;
     })
     .join("");
   ((e().innerHTML = `<div class="b-top"><div class="win b-icons">我方行動 ${a || "—"}</div><div class="win b-title">${esc(t.opt.title || (t.opt.boss ? "首領戰" : "戰鬥"))}</div><div class="win b-icons">敵方 ${s || "—"}</div></div>\n      <div class="b-foes">${o}</div><div class="b-bottom"><div class="win b-cmd" id="bCmd"><div class="b-msg" id="bMsg">${esc(t.msg || "")}</div></div><div class="win b-party">${n}</div></div>`),
    $$(".foe-w", e()).forEach((e) => {
     e.onclick = () => {
      t && t.pickTarget && t.pickTarget(Number(e.dataset.i));
     };
    }),
    p());
  }
  const d = {};
  function f(t) {
   const e = t.md.art || t.id;
   return (d[e] = d[e] || Art.monster(e));
  }
  function p() {
   if (!t || !Engine.renderer) return;
   const a = $(".b-bottom", e()),
    s = a ? a.getBoundingClientRect().top - 4 : window.innerHeight;
   $$(".foe-w", e()).forEach((t) => {
    const e = Battle3D.foePos(Number(t.dataset.i));
    if (!e) return;
    const a = Math.min(Math.max(96, e.top), s - 60);
    ((t.style.left = Math.min(window.innerWidth - 80, Math.max(80, e.x)) + "px"),
     (t.style.top = a + "px"),
     (t.style.width = Math.max(70, 0.75 * e.w) + "px"),
     (t.style.height = Math.max(48, Math.min(e.y, s) - a) + "px"),
     (t.style.zIndex = 2 + Math.min(40, Math.round(e.y / 30))));
   });
  }
  const h = (t) => moveTier((G.state.members[t] || {}).lv || 1),
   m = (t, e) => (SKILL_TIERS[e] || [SKILLS[e].name])[h(t)] || SKILLS[e].name,
   u = (t) => BASIC_MOVE[t] || BASIC_MOVE.me;
  function g(a, s, o) {
   const n = $(".b-move");
   n && n.remove();
   const i = document.createElement("div");
   ((i.className = "b-move" + (o ? " foe" : "")),
    (i.innerHTML = `<b>${esc(a)}</b>${o ? "" : `<span class="mv-s">${MOVE_ICON[t && t.actor ? h(t.actor) : 0] || ""}</span>`}<span class="mv-t">${s ? "全體" : "單體"}</span>`),
    e().appendChild(i),
    setTimeout(() => i.remove(), G.fastText ? 50 : 1500));
  }
  const y = (t) => {
   const a = e();
   (a && a.classList.toggle("acting", !!t),
    Engine.renderer && Battle3D.active && (Battle3D.actView(t), t || Battle3D.camReset()));
  };
  function b(e) {
   if (!t) return;
   t.msg = e;
   const a = $("#bMsg");
   a && (a.textContent = e);
  }
  function w() {
   let t = $("#dmgLayer");
   return (t || ((t = document.createElement("div")), (t.id = "dmgLayer"), document.body.appendChild(t)), t);
  }
  function k(t, e, a, s) {
   const o = Engine.renderer ? Battle3D.foePos(t) : null,
    n = document.createElement("div");
   ((n.className = "dmg fhit " + (a || "")),
    (n.textContent = e),
    s && (n.style.fontSize = (parseFloat(getComputedStyle(document.documentElement).fontSize) * s).toFixed(1) + "px"));
   const i = /tagpop/.test(a || "");
   ((n.style.left = Math.min(window.innerWidth - 70, Math.max(70, o ? o.x : 0.3 * window.innerWidth)) + "px"),
    (n.style.top = (o ? Math.max(130, o.top - 22) : 200) - (i ? 40 : 0) + "px"),
    w().appendChild(n),
    setTimeout(() => n.remove(), 2e3));
  }
  function M(e, a, s) {
   const o = Engine.renderer ? Battle3D.partyPos(e) : null,
    n = document.createElement("div");
   ((n.className = "dmg phit " + (s || "")),
    (n.textContent = "hurt" === s && /^\d/.test(a) ? "−" + a : "heal" === s && /^\d/.test(a) ? "+" + a : a));
   const i = (t && (t.ppn = (t.ppn || 0) + 1)) || 0;
   ((n.style.left = Math.min(window.innerWidth - 50, Math.max(50, o ? o.x : 0.7 * window.innerWidth)) + "px"),
    (n.style.top = (o ? o.top - 18 - (i % 2) * 26 : 200) + "px"),
    w().appendChild(n),
    setTimeout(() => n.remove(), 2e3));
  }
  async function x() {
   {
    const e = t.foes.find((t) => t.md.fuel && t.fuel > 0);
    e && (b(`${e.md.name} 會靠${r(e.md)}回復體力！${l()}`), await a(G.fastText ? 50 : 2600));
   }
   if (!t.opt.ambush || (b("被怪物從正面撞上了！敵人先行動。"), await a(900), await Z(), !v()))
    for (;;) {
     t.icons = s().map(() => "full");
     let e = 0 === t.turn && t.opt.advantage ? 1 : 0;
     (e && (t.icons.push("half"), b("從背後接近，先制攻擊！多一次行動。")), t.turn++);
     const n = s();
     let i = 0,
      r = 0;
     for (; o().length && s().length;) {
      let o,
       l = !1;
      if (i < n.length) {
       if (((o = n[i++]), !s().includes(o))) {
        t.icons.pop();
        continue;
       }
      } else {
       if (!(e > 0)) break;
       {
        (e--, (l = !0));
        const t = s();
        o = t[r++ % t.length];
       }
      }
      if (t.phaseCue) {
       const e = t.phaseCue;
       if (((t.phaseCue = null), await V(e), v())) return;
      }
      if ((await A(), !t || t.over)) return;
      ((t.actor = o), c());
      const d = ITEMS[G.eqOf(o).head];
      if (d && d.regen) {
       const t = G.state.members[o];
       t.mp = Math.min(G.stats(o).mp, t.mp + d.regen);
      }
      const f = await E(o);
      if (!t || t.over) return;
      if (((t.pick = null), f && "__win" === f.c)) return F("win");
      y(!0);
      const p = await _(o, f);
      if ((y(!1), !t || t.over)) return;
      if ("flee" === p) return F("flee");
      if (l) {
       const e = t.icons.lastIndexOf("half");
       e >= 0 && t.icons.splice(e, 1);
      } else {
       const e = t.icons.indexOf("full");
       e >= 0 && t.icons.splice(e, 1);
      }
      if (
       ("recruit" !== p &&
        ("weak" === p && e + r < 2
         ? (e++, t.icons.push("half"), b("打中弱點！多一次追加行動！"), Music.sfx("crit"), await a(700))
         : "resist" === p && (b("被抵擋了……換個屬性或道具試試。"), await a(700))),
       c(),
       v())
      )
       return;
      if ((await A(), await N(), !t || t.over || v())) return;
     }
     if (((t.actor = null), v())) return;
     if ((y(!0), await Z(), y(!1), v())) return;
     (["lightTurns", "elecTurns", "clearTurns"].forEach((e) => {
      t[e] > 0 && t[e]--;
     }),
      ["atk", "def"].forEach((e) => {
       t.buff[e] > 0 && t.buff[e]--;
      }));
    }
  }
  function v() {
   return o().length
    ? (!s().length && window.TeacherTest && TeacherTest.T.god && (G.healAll(), c(), b("🛡 無敵模式：全員回復了。")),
      !s().length && (F("lose"), !0))
    : (F("win"), !0);
  }
  function L(a) {
   return new Promise((s) => {
    const n = o().filter((t) => !a || !t.md.talkOnly);
    if (1 === n.length) return ((t.sel = n[0].i), s(n[0].i));
    e().classList.add("picking");
    const i = $("#bCmd");
    ((i.innerHTML = `<div class="b-msg" id="bMsg">選擇要攻擊的敵人（也可以直接點敵人）</div><div class="b-menu col">${n.map((t) => `<button class="mi tgt" data-i="${t.i}"><span class="fico">${f(t)}</span>${esc(t.md.name)}<small>${t.hp}/${t.max}</small></button>`).join("")}<button class="mi back prow" data-back="1"><span class="pr-ic">${PaperUI.icon("back", 30)}</span><span class="pr-tx">返回，重選招式</span></button></div>`),
     $$(".tgt", i).forEach((a) => {
      ((a.onmouseenter = () => {
       ((t.sel = Number(a.dataset.i)),
        $$(".foe-w", e()).forEach((e) => e.classList.toggle("sel", Number(e.dataset.i) === t.sel)));
      }),
       (a.onclick = () => t.pickTarget && t.pickTarget(Number(a.dataset.i))));
     }),
     (t.pickTarget = (a) => {
      t.foes[a].dead ||
       ((t.pickTarget = null), e().classList.remove("picking"), (t.sel = a), Music.sfx("cursor"), s(a));
     }));
    const r = $("[data-back]", i);
    r &&
     (r.onclick = () => {
      ((t.pickTarget = null), e().classList.remove("picking"), Music.sfx("click"), s(null));
     });
   });
  }
  function E(e) {
   return new Promise((a) => {
    t.pick = a;
    const s = () => {
      const a = $("#bCmd"),
       s = G.memberName(e),
       i = G.state.members[e],
       r = G.skillsOf(e),
       l = (G.state.spiritEq || []).filter((e) => !t.used[e]),
       c = o().some((t) => t.md.myth && !t.md.boss);
      if (o().every((t) => t.md.talkOnly))
       return (
        (a.innerHTML = `<div class="b-msg" id="bMsg">輪到 ${esc(s)}。<span class="b-rule">迷思怪打不倒，只能「交涉」：看清現象、說出原因，牠就會變成你的精靈。</span></div>\n            <div class="b-menu">${R("talk", "交涉", "talk")}${R("item", "道具", "items")}${t.opt.boss ? "" : R("run", "逃跑", "run")}</div>`),
        void n(a)
       );
      const d = P(e);
      ((a.innerHTML = `<div class="b-msg" id="bMsg">輪到 ${esc(s)}。${esc(t.msg && t.msg.startsWith("打中") ? t.msg : "")}<span class="b-rule">攻擊要答題：答對 ×1.3／答錯 ×0.3</span></div>\n          <div class="b-menu">${R(
       "atk",
       u(e).names[h(e)] + (MOVE_ICON[h(e)] ? `<i class="pb-star">${MOVE_ICON[h(e)]}</i>` : ""),
       "atk",
       '<span class="pb-tags">' +
        d
         .filter((t) => "phys" !== t)
         .map((t) => `<span class="tag e-${t}">${ELEM[t]}</span>`)
         .join("") +
        '<span class="pb-all">單體</span></span>',
      )}\n          ${r.map((t) => R("skill", m(e, t) + (MOVE_ICON[h(e)] ? `<i class="pb-star">${MOVE_ICON[h(e)]}</i>` : ""), C[SKILLS[t].el] || "atk", `<span class="pb-tags">${"heal" === SKILLS[t].el ? '<span class="tag e-renew">回復</span>' : skillEls(t, h(e)).map((t) => `<span class="tag e-${t}">${ELEM[t]}</span>`).join("")}<span class="pb-all ${SKILLS[t].all ? "wide" : "one"}">${"heal" === SKILLS[t].el ? (SKILLS[t].all ? "全體" : "單體") : SKILLS[t].all ? "全體・範圍廣" : "單體・威力強"}</span></span><small class="pb-mp">${SKILLS[t].mp}</small>`, `data-k="${t}" ${i.mp < SKILLS[t].mp ? 'aria-disabled="true"' : ""}`)).join("")}\n          ${c ? R("talk", "交涉", "talk") : ""}${l.length ? R("spirit", "精靈", "spirits") : ""}\n          ${R("item", "道具", "items")}${t.opt.boss ? "" : R("run", "逃跑", "run")}</div>`),
       (t.msg = ""),
       n(a));
     },
     n = (n) => {
      G.state.members[e];
      const i = (G.state.spiritEq || []).filter((e) => !t.used[e]);
      $$("button", n).forEach((n) => {
       ((n.onmouseenter = () => Music.sfx("cursor")),
        (n.onclick = async () => {
         if (n.getAttribute("aria-disabled")) return (Music.sfx("buzz"), toast("心力不夠"));
         Music.sfx("click");
         const r = n.dataset.c;
         if ("atk" === r) {
          if (o().every((t) => t.md.talkOnly)) return toast("迷思怪只能交涉");
          const t = await L(!0);
          if (null == t) return s();
          a({ c: r, t: t });
         } else if ("skill" === r) {
          const t = SKILLS[n.dataset.k];
          if (t.needLight && !G.lightWeapon(e))
           return (Music.sfx("buzz"), toast("要裝備會發光的照明工具（蠟燭、手電筒），才能射出光束。"));
          if ("heal" === t.el) {
           const e = await S(t.all);
           if (null == e) return s();
           a({ c: r, k: n.dataset.k, t: e });
          } else {
           const e = t.all ? -1 : await L(!0);
           if (null == e) return s();
           a({ c: r, k: n.dataset.k, t: e });
          }
         } else if ("talk" === r) {
          const e = o().filter((t) => t.md.myth),
           n = 1 === e.length ? e[0].i : await L();
          if (null == n) return s();
          if (!t.foes[n].md.myth) return toast("只能和迷思怪交涉");
          a({ c: r, t: n });
         } else if ("spirit" === r) {
          const t = await T(
           i.map((t) => [
            t,
            (isBigSp(t) ? "🌟" : "") + spiritOf(t).name + "：" + spiritOf(t).desc,
            `<span class="pr-mon">${Art.spirit(t)}</span>`,
           ]),
          );
          t ? a({ c: r, s: t }) : s();
         } else if ("item" === r) {
          const t = Object.keys(G.state.items).filter(
            (t) => ITEMS[t] && ("use" === ITEMS[t].kind || "battle" === ITEMS[t].kind) && G.state.items[t] > 0,
           ),
           e = await T(t.map((t) => [t, ITEMS[t].name + " ×" + G.state.items[t] + "：" + ITEMS[t].desc, t]));
          if (e) {
           const t = "battle" === ITEMS[e].kind || ITEMS[e].all ? -1 : await S();
           if (null == t) return s();
           a({ c: r, s: e, t: t });
          } else s();
         } else "run" === r && a({ c: r });
        }));
      });
     };
    s();
   });
  }
  function T(t) {
   return new Promise((e) => {
    if (!t.length) return (toast("沒有可以用的"), setTimeout(() => e(null), 0));
    const a = $("#bCmd");
    ((a.innerHTML = `<div class="b-menu col">${t.map(([t, e, a]) => `<button class="mi wide prow" data-k="${t}"><span class="pr-ic">${a ? ("<" === a[0] ? a : Icons.html(a, 34)) : ""}</span><span class="pr-tx">${esc(e)}</span></button>`).join("")}<button class="mi back prow" data-k=""><span class="pr-ic">${PaperUI.icon("back", 30)}</span><span class="pr-tx">返回</span></button></div>`),
     $$("button", a).forEach((t) => {
      t.onclick = () => {
       (Music.sfx(t.dataset.k ? "click" : "cancel"), e(t.dataset.k || null));
      };
     }));
   });
  }
  function S(t) {
   return new Promise((a) => {
    if (t) return a(-1);
    const s = G.state.party;
    b("點選要幫助的同伴");
    {
     const t = $("#bCmd");
     t &&
      s.length > 1 &&
      (t.innerHTML = `<div class="b-msg" id="bMsg">點選要幫助的同伴</div><div class="b-prompt">👉 點一下同伴欄裡閃爍的那一位</div><div class="b-menu col"><button class="mi back prow" data-back="1"><span class="pr-ic">${PaperUI.icon("back", 30)}</span><span class="pr-tx">返回，重選招式</span></button></div>`);
     const o = $("[data-back]", t);
     o &&
      (o.onclick = () => {
       ($$(".pm", e()).forEach((t) => {
        ((t.onclick = null), t.classList.remove("pickable"));
       }),
        Music.sfx("click"),
        a(null));
      });
    }
    ($$(".pm", e()).forEach((t) => {
     ((t.style.cursor = "pointer"),
      t.classList.add("pickable"),
      (t.onclick = () => {
       ($$(".pm", e()).forEach((t) => {
        ((t.onclick = null), t.classList.remove("pickable"));
       }),
        Music.sfx("cursor"),
        a(t.dataset.id));
      }));
    }),
     1 === s.length && a(s[0]));
   });
  }
  const C = { truth: "truth", faith: "faith", street: "street", nature: "nature", fest: "fest", heal: "heal", light: "beam", refl: "mirror", renew: "wind", eco: "bulb", elec: "bolt" },
   R = (t, e, a, s, o) =>
    `<button class="mi pbtn" data-c="${t}" ${o || ""}><span class="pb-ic">${PaperUI.icon(a, 40)}</span><span class="pb-tx">${e}</span>${s || ""}</button>`;
  async function H(e, a, s) {
   const o = a.md.boss || a.md.elite ? "中" : "易";
   let n = null;
   (a.md.boss &&
    ((t.labTurn = (t.labTurn || 0) + 1),
    t.labTurn % 2 == 1 && (n = QB.pickLab((a.md.c || CH_ACT[G.state.ch]).split(":")[0], t.wrong))),
    n || (n = QB.pick(a.md.c || CH_ACT[G.state.ch], o, t.wrong)));
   const i = await Quiz.ask(n, {
    title: s,
    ctx: "battle",
    quick: !0,
    battle: !0,
    banner: `⚔ ${esc(G.memberName(e))} 的${esc(s)}　答對威力 130%・答錯只剩 30%`,
   });
   return !!t && (i.ok ? t.streak++ : (t.wrong.push(n.id), (t.streak = 0)), i.ok);
  }
  function P(e) {
   const a = new Set(["phys"]);
   {
    const t = G.eqOf(e),
     s = ITEMS[t.weapon];
    (s && s.el && (!s.batt || G.state.batt > 0) && a.add(s.el),
     [t.head, t.acc, t.suit].forEach((t) => {
      const e = ITEMS[t];
      e && e.el && a.add(e.el);
     }));
   }
   basicEls(e, moveTier((G.state.members[e] || {}).lv || 1)).forEach((t) => a.add(t));
   return (t && t.lightTurns > 0 && a.add(t.lightEl || "light"), t && t.elecTurns > 0 && a.add("elec"), [...a]);
  }
  function j(t, e) {
   const a = G.eqOf(e || "me");
   return [a.suit, a.head, a.acc].some((e) => ITEMS[e] && ITEMS[e].guard === t);
  }
  function O(e, a, s, o) {
   const i = G.stats(e),
    r = a.md;
   let l = i.atk * s * (t.buff.atk > 0 ? 1.3 : 1);
   const df = r.def * (r.fuel && a.fuel > 0 ? 1.5 : 1);
   // 首領的防禦按比例減傷：打得越用力越有效，但再弱的攻擊也不會變成 1 點；其他怪物照舊用減的
   l = r.boss ? ((l * l) / (l + df)) * (1 + BOSS_TOUGH.retry * (t.morale || 0)) : l - 0.5 * df;
   l = Math.max(1, l) * (0.9 + 0.2 * Math.random());
   let c = "normal";
   ((r.weak || []).includes(o)
    ? ((l *= 1.6), (c = "weak"))
    : (r.resist || []).includes(o) && ((l *= 0.4), (c = "resist")),
    n(r, o) && ((l *= 0.35), (c = "resist")));
   const d = ITEMS[G.eqOf(e).head];
   (r.fuel && a.fuel <= 0 && (l *= 1.4));
   const f = t.foes.find((t) => t.md.smoke && t.smoke > 0 && !t.dead);
   return f && !(t.clearTurns > 0) && !j("smoke", e) && Math.random() < 0.14 * f.smoke
    ? { d: 0, kind: "miss" }
    : { d: Math.round(l), kind: c };
  }
  async function I(t, e) {
   (t.md.fuel &&
    e === (t.md.fuelEl || "renew") &&
    t.fuel > 0 &&
    (t.fuel--, c(), b(t.fuel ? `清掉了一層${r(t.md)}！${t.md.name}回復的力量變弱了。` : `${r(t.md)}全部清掉了！${t.md.name}再也不能回復。`), await a(1e3)),
    t.md.smoke &&
     (t.md.smokeEl || "nature") === e &&
     t.smoke > 0 &&
     (t.smoke--, c(), b(`${t.md.smokeName || "黑煙"}散去了一層！`), await a(1e3)));
  }
  async function q(e, s, o, n, i, free) {
   const r = t.foes[e],
    l = "miss" !== o && "resist" !== o && s > 0 && !free && Math.random() < (!0 === n ? 0.2 : !1 === n ? 0.04 : 0.1);
   l && (s = Math.round(1.6 * s));
   if (r.md.boss && s > 0 && !free) {
    // 還沒關鍵推理：最多打到 70%；推理過、還沒狂暴化：最多打到 50%
    const line = Math.ceil(r.max * (BOSS_PHASE[r.id] && !t.phased ? BOSS_TOUGH.thinkAt : B));
    if (!r.rage) s = Math.min(s, Math.max(0, r.hp - line));
    // 狂暴化之後：每一擊有上限，不會一下子就倒
    else s = Math.min(s, Math.ceil(r.max * (BOSS_TOUGH.rageCap[r.id] || 0.07) * (l ? 1.25 : 1)));
   }
   ((r.hp = Math.max(0, r.hp - s)),
    Music.sfx(l || "weak" === o ? "weak" : "resist" === o || "miss" === o ? "null" : "hit"),
    l && Music.sfx("crit"),
    Engine.renderer && Battle3D.foeHit(e, l ? "crit" : o, i || "phys"));
   const d = 1.15 * (1 + Math.min(0.3, (s / r.max) * 1.2)) * (l ? 1.75 : "weak" === o ? 1.25 : 1);
   (k(
    e,
    "miss" === o ? "MISS" : s > 0 ? "−" + s : "擋住了",
    (l ? "crithit " : "weak" === o ? "weakhit " : "resist" === o || "miss" === o ? "null " : "") +
     (!0 === n ? "good" : !1 === n ? "bad" : ""),
    "miss" === o ? 1.1 : d,
   ),
    l ? (k(e, "會心一擊！", "tagpop crittag"), b("💥 會心一擊！傷害大增！")) : "weak" === o && k(e, "WEAK!", "tagpop"),
    (G.state.dex[r.id] = G.state.dex[r.id] || "seen"),
    c(),
    r.md.boss && BOSS_PHASE[r.id] && !t.phased && r.hp > 0 && r.hp <= Math.ceil(r.max * BOSS_TOUGH.thinkAt) && ((t.phased = !0), (t.phaseCue = r)),
    r.md.boss && !r.rage && !t.rageCue && r.hp > 0 && r.hp <= Math.ceil(r.max * B) && (t.rageCue = r),
    r.hp <= 0 && ((r.dead = !0), await a(250), Engine.renderer && (await Battle3D.foeDie(e)), c()),
    await a(420));
  }
  async function _(e, r) {
   const l = G.memberName(e),
    d = G.state.members[e];
   if ("run" === r.c)
    return (
     Music.sfx("run"),
     Math.random() < 0.75 ? (b("順利逃走了。"), await a(600), "flee") : (b("逃不掉！"), await a(600), "normal")
    );
   if ("atk" === r.c) {
    const a = t.foes[r.t],
     s = await H(e, a, "攻擊");
    if (!t) return "normal";
    const o = (function (t, e) {
      const a = P(t),
       s = (t) =>
        ((e.md.weak || []).includes(t) ? 2 : (e.md.resist || []).includes(t) || n(e.md, t) ? 0 : 1) +
        ("phys" !== t ? 0.1 : 0);
      return a.sort((t, e) => s(e) - s(t))[0];
     })(e, a),
     c = O(e, a, 1, o);
    ("miss" !== c.kind && (c.d = Math.max(1, Math.round(c.d * (s ? 1.3 : 0.3)))),
     b(
      (s ? `${l} 答對了！全力攻擊！` : `${l} 答錯了……攻擊力下降。`) +
       ("phys" !== o ? `（${ELEM[o]}屬性）` : "") +
       (n(a.md, o)
        ? Array.isArray(a.md.curtain)
          ? "　裝甲擋住了攻擊！要用" + i(a.md) + "屬性！"
          : "　結界擋住了攻擊！"
        : ""),
     ));
    const d = u(e),
     f = h(e);
    return (
     "miss" !== c.kind && (c.d = Math.round(c.d * (1 + 0.1 * f))),
     g(d.names[f], !1),
     Engine.renderer && Battle3D.active
      ? await Battle3D.heroAttack(e, r.t, f, s ? d.col : "#9aa4b8", () =>
         q(r.t, c.d, c.kind, s, "phys" === o ? d.el : o),
         "phys" === o ? d.el : o,
        )
      : await q(r.t, c.d, c.kind, s, o),
     a.dead || "miss" === c.kind || (await I(a, o)),
     "miss" === c.kind ? "normal" : c.kind
    );
   }
   if ("skill" === r.c) {
    const n = SKILLS[r.k];
    if ("heal" === n.el) {
     d.mp -= n.mp;
     const t = -1 === r.t ? s() : [r.t];
     return (
      t.forEach((t) => {
       const e = G.stats(t),
        a = G.state.members[t];
       a.hp <= 0 && -1 !== r.t && (a.hp = 1);
       const s = Math.round(e.hp * n.pow) + 4;
       a.hp = Math.min(e.hp, a.hp + s);
      }),
      g(m(e, r.k), t.length > 1),
      b(`${l} 使用 ${m(e, r.k)}。${n.desc}`),
      Engine.renderer && Battle3D.active ? await Battle3D.healSkill(e, t, r.k, h(e)) : await a(600),
      c(),
      t.forEach((t) => M(t, "+回復", "heal")),
      Music.sfx("heal"),
      await a(500),
      "normal"
     );
    }
    const i = -1 === r.t ? o()[0] : t.foes[r.t],
     f = await H(e, i, n.name);
    if (!t) return "normal";
    ((d.mp -= n.mp),
     "beam" === r.k && G.useBattery(2),
     b(`${l} 使用 ${m(e, r.k)}！${f ? "" : "（答錯，威力下降）"}${n.desc}`),
     Music.sfx("light" === n.el ? "beam" : "magic"));
    const p =
     -1 === r.t
      ? o()
         .filter((t) => !t.md.talkOnly)
         .map((t) => t.i)
      : [r.t];
    let u = "normal";
    const y = h(e);
    g(m(e, r.k), p.length > 1 || !!n.all);
    const w = {},
     els = skillEls(r.k, y),
     elOf = {};
    p.forEach((a) => {
     const el = (elOf[a] = bestElFor(t.foes[a].md, els, n_));
     const s = O(e, t.foes[a], n.pow * (1 + 0.1 * y), el);
     ("miss" !== s.kind && (s.d = Math.max(1, Math.round(s.d * (f ? 1.3 : 0.3)))), (w[a] = s));
    });
    els.length > 1 && p.length && b(`${l} 使用 ${m(e, r.k)}！${f ? "" : "（答錯，威力下降）"}這一招帶有 ${els.map((t) => ELEM[t]).join("、")} 屬性${1 === p.length && elOf[p[0]] !== n.el ? `，用「${ELEM[elOf[p[0]]]}」打中弱點方向` : ""}。`);
    const k = async (t) => {
     const e = w[t];
     (await q(t, e.d, e.kind, f, elOf[t]),
      "weak" === e.kind ? (u = "weak") : "resist" === e.kind && "weak" !== u && (u = "resist"));
    };
    if (Engine.renderer && Battle3D.active) await Battle3D.cast(e, p, elOf[p[0]] || n.el, k, y, null, r.k);
    else for (const t of p) await k(t);
    for (const s of p) {
     const o = t.foes[s],
      i = w[s];
     if (!1) {
      const t = Math.round(0.6 * i.d) + 2;
      ((d.hp = Math.max(0, d.hp - t)),
       Engine.renderer && (await Battle3D.beam(e, s, 12576511, !0), Battle3D.partyHurt(e, "refl")),
       M(e, "-" + t),
       c(),
       b("光束打到鏡甲蟲的鏡殼，被反射回來了！光遇到平滑的鏡面會反射。"),
       await a(1100));
     }
     if (!(o.dead || "miss" === i.kind)) for (const el of els) await I(o, el);
    }
    return u;
   }
   if ("talk" === r.c) {
    const e = t.foes[r.t];
    b(`${l} 試著和 ${e.md.name} 交涉……`);
    const s = await Quiz.negotiate(e.id);
    if (!t) return "normal";
    if (s) {
     ((e.hp = 0),
      (t.talked = (t.talked || 0) + 1),
      Engine.renderer && (await Battle3D.foeDie(r.t)),
      (e.dead = !0),
      c());
     const s = e.md.myth.recruit;
     return (
      (G.state.dex[e.id] = "recruited"),
      s &&
       !G.state.spirits.includes(s) &&
       (G.state.spirits.push(s),
       (G.state.spiritEq || []).length < 3 && G.state.spiritEq.push(s),
       toast(`✨ ${e.md.name} 被說服了，變成精靈「${SPIRITS[s].name}」加入你！（選單→精靈、合成）`, 3800),
       Music.sfx("summon")),
      await a(900),
      "recruit"
     );
    }
    return (b("交涉失敗！"), Music.sfx("buzz"), await a(600), "resist");
   }
   if ("spirit" === r.c) {
    const n = spiritOf(r.s);
    t.used[r.s] = 1;
    const i = o().filter((t) => !t.md.talkOnly)[0] || o()[0];
    let l = !0;
    if ("atk" === n.kind && ((l = await H(e, i, "召喚 " + n.name)), !t)) return "normal";
    (Music.sfx("summon"), b(`召喚 ${n.name}！${n.desc}`), g(`✨ ${n.name} 登場！`, !!n.all));
    const d = Engine.renderer && Battle3D.active ? await Battle3D.summon(MONSTERS[n.from].art, n.big) : null,
     f = async (t) => (d && (await a(250), b(`${n.name} 完成任務，回去了。`), await Battle3D.flyAway(d)), t);
    if ((await a(d ? 400 : 800), n.temp && G.changeTemp(n.temp), "shield" === n.kind))
     return ((t.mirrorShield = 1), n.guardBuff && ((t.buff.def = 4), b("大精靈的守護：全隊防禦提升！")), f("normal"));
    if ("buff" === n.kind)
     return (
      n.both ? ((t.buff.atk = n.turns + 1), (t.buff.def = n.turns + 1)) : (t.buff[n.stat] = n.turns + 1),
      b(n.both ? "全隊攻擊和防禦一起提升！" : "atk" === n.stat ? "全隊攻擊提升！" : "全隊防禦提升！"),
      Music.sfx("heal"),
      await a(700),
      f("normal")
     );
    if ("heal" === n.kind || "mp" === n.kind) {
     return (
      (n.all
       ? s()
       : [s().sort((t, e) => G.state.members[t].hp / G.stats(t).hp - G.state.members[e].hp / G.stats(e).hp)[0]]
      ).forEach((t) => {
       const e = G.stats(t),
        a = G.state.members[t];
       ("heal" === n.kind
        ? ((a.hp = Math.min(e.hp, a.hp + Math.round(e.hp * n.pow) + 5)), n.mpBonus && (a.mp = Math.min(e.mp, a.mp + n.mpBonus)))
        : (a.mp = Math.min(e.mp, a.mp + n.pow)),
        Engine.renderer && Battle3D.heal(t),
        M(t, "heal" === n.kind ? "+回復" : "+心力", "heal"));
      }),
      Music.sfx("heal"),
      c(),
      await a(700),
      f("normal")
     );
    }
    const p = (n.all ? o() : [i]).filter((t) => t && !t.md.talkOnly).map((t) => t.i);
    let h = "normal";
    g(n.name + (n.el ? "・" + ELEM[n.el] : ""), p.length > 1);
    const m = {};
    p.forEach((e) => {
     const a = O("me", t.foes[e], n.pow + 0.3, n.el);
     ("miss" !== a.kind && (a.d = Math.max(1, Math.round(a.d * (l ? 1.3 : 0.3)))), (m[e] = a));
    });
    const u = async (t) => {
     const e = m[t];
     (await q(t, e.d, e.kind, l, n.el), "weak" === e.kind && (h = "weak"));
    };
    if (d)
     p.length > 1
      ? (await Battle3D.spiritCenter(d), await Battle3D.cast(d, p, n.el, u, 1))
      : (await Battle3D.spiritDash(d, p[0]), await u(p[0]));
    else for (const t of p) await u(t);
    for (const e of p) {
     const a = t.foes[e],
      s = m[e];
     (a.dead || "miss" === s.kind || (await I(a, n.el)), (n.smoke || n.clear) && a.md.smoke && a.smoke > 0 && (a.smoke--, c()));
    }
    return f(h);
   }
   if ("item" === r.c) {
    const n = ITEMS[r.s];
    if ((G.state.items[r.s]--, "battle" === n.kind)) {
     if (
      (b(`使用了 ${n.name}！`),
      Music.sfx("magic"),
      await a(500),
      "elec" === n.effect &&
       ((t.elecTurns = n.turns + 1), b(n.name + "生效了！")),
      "light" === n.effect &&
       ((t.lightTurns = n.turns + 1), (t.lightEl = n.el || "light"), b(`${n.name}的力量讓 ${n.turns} 回合內全隊的攻擊都帶有「${ELEM[n.el] || ""}」屬性！`)),
      "fuel" === n.effect)
     ) {
      const t = o().find((t) => t.md.fuel && t.fuel > 0) || o().find((t) => !t.md.talkOnly);
      if (t) {
       Engine.renderer && (await Battle3D.beam(e, t.i, 9109440));
       const fe = t.md.fuelEl || "street",
        a = O(e, t, 1.4, fe);
       (await q(t.i, "miss" === a.kind ? 0 : a.d, a.kind), t.dead || (await I(t, fe)));
      }
     }
     return (
      "smoke" === n.effect &&
       ((t.clearTurns = n.turns + 1),
       o().forEach((t) => {
        t.md.smoke && t.smoke > 0 && t.smoke--;
       }),
       c(),
       b(`${n.name}擋住了刺眼的強光，強光散去一層！${n.turns} 回合內不會打偏。`)),
      await a(900),
      "normal"
     );
    }
    return (
     (n.all || -1 === r.t ? s() : [r.t]).forEach((t) => {
      const e = G.state.members[t],
       a = G.stats(t);
      (n.heal && (e.hp <= 0 && (e.hp = 1), (e.hp = Math.min(a.hp, e.hp + n.heal))),
       n.mp && (e.mp = Math.min(a.mp, e.mp + n.mp)),
       Engine.renderer && Battle3D.heal(t),
       M(t, "+回復", "heal"));
     }),
     c(),
     Music.sfx("heal"),
     b(`使用了 ${n.name}。`),
     await a(600),
     "normal"
    );
   }
   return "normal";
  }
  // 輸給同一個首領幾次了（再挑戰時會變得比較有勝算）
  const bossMorale = (id) => Math.min(BOSS_TOUGH.retryMax, (G.state.flags || {})["lose_" + id] || 0);
  const D = 2,
   B = BOSS_TOUGH.rageAt,
   z = (t) => (t.md.boss ? 1.3 * (t.rage ? 1.3 : 1) : 1);
  async function A() {
   const s = t && t.rageCue;
   !s ||
    s.dead ||
    t.over ||
    ((t.rageCue = null),
    (s.rage = !0),
    (s.md.cd = BOSS_TOUGH.rageCd[s.id] || 1),
    (s.cd = Math.min(null == s.cd ? s.md.cd : s.cd, s.md.cd)),
    y(!0),
    e().classList.add("rage"),
    Music.sfx("charge"),
    g("狂暴化", !1, !0),
    b(`💢 ${s.md.name} 狂暴化了！身體發出可怕的紅光……`),
    c(),
    Engine.renderer && Battle3D.enrage ? await Battle3D.enrage(s.i) : await a(900),
    Music.sfx("crit"),
    b(`💢 ${s.md.name}：動作變快、攻擊力上升，全身還有護甲，一擊打不倒！先補體力，再用弱點連續攻擊！`),
    await a(G.fastText ? 40 : 1800),
    y(!1),
    c());
  }
  async function Z() {
   if ((await A(), t && !t.over))
    for (
     t.foeIcons = [],
      o().forEach((e) => {
       const a = e.md.boss ? (e.rage ? 2 : 1) - (e.actedTurn === t.turn ? 1 : 0) : e.md.acts || 1;
       for (let s = 0; s < a; s++) t.foeIcons.push(e.i);
      }),
      c();
     t.foeIcons.length && s().length;
    ) {
     const e = t.foeIcons.shift(),
      a = t.foes[e];
     a.dead || (c(), await Q(a, e), a.md.boss && (a.cd = a.md.cd || D));
    }
  }
  async function N() {
   for (const e of o())
    e.md.boss &&
     t &&
     !t.over &&
     s().length &&
     (null == e.cd && (e.cd = e.md.cd || D),
     e.cd--,
     c(),
     1 === e.cd && (b(`⚠ ${e.md.name} 正在蓄力，下一次行動後就會出手！`), await a(G.fastText ? 30 : 650)),
     e.cd <= 0 &&
      (b(`👑 ${e.md.name} 冷卻完畢，搶先出手！`),
      Music.sfx("charge"),
      await a(G.fastText ? 30 : 600),
      y(!0),
      await Q(e, e.i),
      y(!1),
      (e.cd = e.md.cd || D),
      (e.actedTurn = t.turn),
      c()));
  }
  async function Q(e, o) {
   if (e.md.fuel && e.fuel > 0 && Math.random() < 0.5) {
    const t = Math.round(0.04 * e.max * e.fuel * (e.rage ? BOSS_TOUGH.rageHeal : 1));
    return (
     (e.hp = Math.min(e.max, e.hp + t)),
     c(),
     k(o, "+" + t, "heal"),
     Music.sfx("heal"),
     b(`${e.md.name} 用${r(e.md)}回復了體力！${l()}`),
     void (await a(1e3))
    );
   }
   if (e.md.smoke && e.smoke < 3 && Math.random() < 0.4)
    return (
     e.smoke++,
     c(),
     Music.sfx("magic"),
     b(`${e.md.name} 放出${e.md.smokeName || "黑煙"}！視線變差，比較難打中。（用「${ELEM[e.md.smokeEl || "nature"]}」屬性驅散）`),
     G.changeTemp(1),
     void (await a(1e3))
    );
   const n = pick(s());
   if (e.md.talkOnly) {
    const t = G.state.members[n],
     s = Math.max(1, Math.round(0.6 * e.md.atk));
    return (
     b(`${e.md.name} 大聲重複牠的說法：「${e.md.myth.claim}」`),
     (t.hp = Math.max(1, t.hp - s)),
     Music.sfx("hurt"),
     Engine.renderer && Battle3D.partyHurt(n),
     c(),
     M(n, String(s), "hurt"),
     void (await a(1100))
    );
   }
   if (e.md.beam && Math.random() < 0.55)
    return void (await (async function (e, s) {
     (b(`${e.md.name} 蓄積${foeMoveNames(e)[1]}……`),
      g(foeMoveNames(e)[1], !1, !0),
      Music.sfx("charge"),
      Engine.renderer && Battle3D.active
       ? (Battle3D.focus(e.i, 4.2), await a(700), Battle3D.twoShot(e.i, s))
       : await a(700));
     const o = !!t.mirrorShield;
     let n = !1;
     o &&
      ((n =
       !!t.mirrorShield ||
       (await new Promise((t) => {
        const e = shuffle([
         { k: "ok", d: "M20,20 L100,100 L20,180" },
         { k: "through", d: "M20,20 L100,100 L180,180" },
         { k: "wave", d: "M20,20 L100,100 Q70,120 90,140 T40,180" },
        ])
         .map(
          (t, e) =>
           `<button class="btn ghostbtn mp" data-k="${t.k}" style="flex:1"><svg viewBox="0 0 200 200" width="140" height="140"><rect x="100" y="10" width="10" height="180" fill="#bfe6ff" stroke="#1d1a2b" stroke-width="4"/><path d="${t.d}" fill="none" stroke="#ffb000" stroke-width="6" stroke-linecap="round"/><circle cx="20" cy="20" r="10" fill="#2b2530"/></svg><div>${"ABC"[e]}</div></button>`,
         )
         .join("");
        (($("#quizCard").innerHTML =
         `<h2>🛡️ 阿鏡舉起鏡盾！</h2><p>光束射向鏡盾，反射出去的光會怎麼走？選對了就能把光束反射回去。</p><div class="row">${e}</div><div id="mpFb"></div>`),
         $("#quiz").classList.add("active", "inbattle"),
         $$(".mp", $("#quizCard")).forEach((e) => {
          e.onclick = () => {
           const a = "ok" === e.dataset.k;
           (Music.sfx(a ? "right" : "wrong"),
            $$(".mp").forEach((t) => {
             ((t.disabled = !0), "ok" === t.dataset.k ? t.classList.add("right") : t === e && t.classList.add("wrong"));
            }),
            ($("#mpFb").innerHTML =
             `<div class="feedback ${a ? "ok" : "no"}">正確觀念：光遇到鏡子會反射，反射光有一定的方向，而且仍然直線前進。</div><div class="row"><span class="sp"></span><button class="btn" id="mpGo">繼續</button></div>`),
            G.recordConcept("3-1:refl", a),
            ($("#mpGo").onclick = () => {
             ($("#quiz").classList.remove("active", "inbattle"), t(a));
            }));
          };
         }));
       }))),
      (t.mirrorShield = 0));
     if (!t) return;
     const i = G.stats(s),
      r = G.state.members[s];
     if (n) {
      const t = Math.round(1.6 * e.md.atk);
      return (
       Engine.renderer && (await Battle3D.beam("me", e.i, 12576511)),
       await q(e.i, t, "weak"),
       b("精靈的護盾把光束擋了回去！"),
       void (await a(900))
      );
     }
     const l = ITEMS[G.eqOf(s).acc];
     if (l && l.reflect && Math.random() < l.reflect) {
      const t = Math.round(1.4 * e.md.atk);
      return (
       Engine.renderer && (await Battle3D.beam("me", e.i, 12576511)),
       await q(e.i, t, "weak"),
       b("守護鏡盾把光束反射回去了！"),
       void (await a(900))
      );
     }
     let d = Math.round(Math.max(1, e.md.atk * z(e) * 1.6 - 0.4 * i.def));
     j("beam", s) && ((d = Math.round(d / 2)), b("護身裝備擋住了一半的光束！"));
     t.buff.def > 0 && (d = Math.round(0.65 * d));
     Engine.renderer && (await Battle3D.beam(s, e.i, 10115839, !0, 1, e.id));
     ((r.hp = Math.max(0, r.hp - d)), Music.sfx("hurt"), Engine.renderer && Battle3D.partyHurt(s));
     (c(), M(s, String(d), "hurt"), b(`${foeMoveNames(e)[1]}擊中 ${G.memberName(s)}！`), await a(800));
    })(e, n));
   if ((e.md.splash || e.md.breath || e.md.shock) && Math.random() < 0.45)
    return void (await (async function (e) {
     const o = !!e.md.shock && (!e.md.breath || Math.random() < 0.5),
      n = !o && !!e.md.splash,
      i = o ? "shock" : n ? "splash" : "smoke",
      r = s().filter((t) => j(i, t)),
      l = r.length > 0;
     (b(`${e.md.name} 使出「${foeMoveNames(e)[2]}」！`),
      g(foeMoveNames(e)[2], !0, !0),
      Music.sfx("charge"),
      Engine.renderer ? await Battle3D.quake(e.i, o ? "elec" : n ? "fire" : "smoke", e.id) : await a(600));
     for (const a of s()) {
      const s = G.stats(a),
       o = G.state.members[a];
      let r = Math.max(1, e.md.atk * z(e) * 1.05 - 0.4 * s.def);
      (j(i, a) && (r /= 2),
       t.buff.def > 0 && (r *= 0.65),
       (r = Math.round(r)),
       (o.hp = Math.max(0, o.hp - r)),
       Engine.renderer && Battle3D.partyHurt(a, n ? "fire" : "smoke"),
       M(a, String(r), "hurt"));
     }

     (Music.sfx("hurt"),
      c(),
      b(
       l
        ? `${r.map((t) => G.memberName(t)).join("、")}的裝備擋住了一半的傷害！` +
           (r.length < s().length ? "（沒穿的人照樣受傷）" : "")
        : `全隊都受到了傷害！（${(BOSS_INFO[e.id] && BOSS_INFO[e.id].def.label) || "合適的防具可以減半"}）`,
      ),
      await a(1e3));
    })(e));
   if (s().length > 1 && Math.random() < (e.md.boss ? 0.32 : e.md.elite ? 0.26 : 0.16))
    return void (await (async function (e) {
     const o = foeMoveNames(e)[2];
     (b(`${e.md.name} 使出「${o}」，衝擊波掃向全隊！`),
      g(o, !0, !0),
      Engine.renderer ? await Battle3D.quake(e.i, "dark", e.id) : await a(500));
     for (const a of s()) {
      const s = G.stats(a),
       o = G.state.members[a];
      let n = Math.max(1, e.md.atk * z(e) * 0.62 - 0.35 * s.def);
      (t.buff.def > 0 && (n *= 0.65),
       (n = Math.round(n)),
       (o.hp = Math.max(0, o.hp - n)),
       Engine.renderer && Battle3D.partyHurt(a, "dark"),
       M(a, String(n), "hurt"));
     }
     (Music.sfx("hurt"), c(), await a(900));
    })(e));
   const i = G.stats(n),
    mem = G.state.members[n];
   let d = Math.max(1, e.md.atk * z(e) * (0.9 + 0.25 * Math.random()) - 0.5 * i.def);
   (t.buff.def > 0 && (d *= 0.65), (d = Math.round(d)));
   const f = (o + t.turn) % 3 == 2,
    p = foeMoveNames(e);
   (b(`${e.md.name} 使出「${f ? p[1] : p[0]}」，攻擊 ${G.memberName(n)}！`),
    g(f ? p[1] : p[0], !1, !0),
    Engine.renderer && (f ? await Battle3D.foeShot(o, n, "dark", e.id) : (await Battle3D.foeLunge(o, n), Battle3D.claw(n, e.id))),
    (mem.hp = Math.max(0, mem.hp - d)),
    Music.sfx("hurt"),
    Engine.renderer && Battle3D.partyHurt(n, "dark"),
    c(),
    M(n, String(d), "hurt"),
    await a(650));
  }
  async function V(e) {
   const s = BOSS_PHASE[e.id];
   (Music.play("tense", "boss"), await Dialog.play("phase_" + e.id, s.lines), Stage.hide());
   const o = await Lab.choice(s.q.title, s.q.opts, { tag: "關鍵推理", explain: s.q.explain });
   (Lab.close(),
    G.recordConcept(s.c, o.ok),
    o.ok
     ? ("curtain" === s.effect && (e.md.curtain = 0),
       "fuel" === s.effect && (e.fuel = 0),
       "smoke" === s.effect && ((e.smoke = 0), (t.clearTurns = 3)),
       (e.md.resist = []),
       await Dialog.play("phase_ok_" + e.id, [
        ["narr", s.good, { shot: "impact", panels: [[e.id]], sfxText: "破解！", hitSfx: "weak" }],
       ]),
       Stage.hide(),
       await q(e.i, Math.min(e.hp - 1, Math.round(BOSS_TOUGH.thinkHit * e.max)), "weak", !0, void 0, !0),
       b("弱點完全暴露了！牠的抵抗消失了！"))
     : (b("推理錯了……" + e.md.name + " 被激怒了！記住剛才的解析，用對的方法對付牠！"),
       await a(1200),
       t && !t.over && !e.rage && ((t.rageCue = e), await A())),
    Music.play(t.opt.music || G.mapMusic(), "boss"),
    c());
  }
  async function F(a) {
   if (!t || t.over) return;
   t.over = !0;
   const s = t.opt,
    bs = t.foes.find((e) => e.md.boss),
    o = [...new Set(t.wrong)].slice(-4);
   if (bs && G.state.flags) "win" === a ? delete G.state.flags["lose_" + bs.id] : "lose" === a && (G.state.flags["lose_" + bs.id] = (G.state.flags["lose_" + bs.id] || 0) + 1);
   if ("win" === a) {
    (Engine.renderer && Battle3D.victory(), Music.fanfare());
    let a = 0,
     s = 0;
    const o = [];
    (t.foes.forEach((t) => {
     ((a += t.md.exp),
      (s += t.md.gold),
      "recruited" !== G.state.dex[t.id] && (G.state.dex[t.id] = "beaten"),
      t.md.drop && Math.random() < t.md.drop[1] && o.push(t.md.drop[0]));
    }),
     (a = G.expScale(a, t.foes)),
     (G.state.gold += s),
     o.forEach((t) => {
      G.state.items[t] = (G.state.items[t] || 0) + 1;
     }));
    const n = G.gainExp(a);
    G.afterBattle(!0);
    const i = t.wrong.length ? "" : '<div class="lvup">全部答對！</div>';
    ((e().innerHTML = `<div class="b-result"><div class="win result"><h2>勝利！</h2><div class="rrow"><span>經驗值</span><b>${a}</b></div><div class="rrow"><span>銅錢</span><b>${Icons.html("coin", 22)} ${s}</b></div>${o.length ? `<div class="rrow"><span>得到</span><b class="drops">${o.map((t) => Icons.html(t, 30) + ITEMS[t].name).join("　")}</b></div>` : ""}${i}${n.map((t) => `<div class="lvup">${esc(t)}</div>`).join("")}<div class="row"><span class="sp"></span><button class="mi" id="bDone">繼續 ▶</button></div></div></div>`),
     n.length && setTimeout(() => Music.sfx("lvup"), 1400),
     await new Promise((t) => {
      (($("#bDone").onclick = () => {
       (Music.sfx("click"), t());
      }),
       G.fastText && setTimeout(t, 50));
     }));
   } else
    "lose" === a &&
     (Music.sfx("lose"),
     (e().innerHTML = `<div class="b-result"><div class="win result"><h2>全員倒下了……</h2><p>沒關係，可以馬上重新挑戰。${bs ? "再挑戰時全隊會更有把握：威力提升、受到的傷害減少。" : ""}${s.boss ? "<br>提示：" + esc((BOSS_INFO[t.foes[0].id] ? BOSS_INFO[t.foes[0].id].trait + " 去商店準備：" + BOSS_INFO[t.foes[0].id].atk.label + "；" + BOSS_INFO[t.foes[0].id].def.label + "。" : "") || s.tip || "先找出首領的弱點，用對的觀念攻擊。") : ""}</p><div class="row"><span class="sp"></span><button class="mi" id="bDone">重新振作 ▶</button></div></div></div>`),
     await new Promise((t) => {
      (($("#bDone").onclick = t), G.fastText && setTimeout(t, 50));
     }),
     G.state.party.forEach((t) => {
      const e = G.stats(t);
      ((G.state.members[t].hp = e.hp), (G.state.members[t].mp = e.mp));
     }));
   const n = "win" === a ? "sparkle" : "lose" === a ? "iris" : "fade";
   (await Trans.cover(n, 550),
    e().classList.add("hidden"),
    (e().innerHTML = ""),
    $("#app").classList.remove("battling"),
    Engine.renderer && Battle3D.end(),
    Music.play(G.mapMusic(), "explore"),
    await Trans.uncover(n, 550));
   const i = Review.pending0().filter((t) => !o.includes(t));
   "win" === a && (o.length || i.length)
    ? await Review.first(o.concat(i.slice(0, 2)))
    : "win" !== a && o.length && (await Review.first(o));
   const r = t.resolve;
   ((t = null), r(a));
  }
  return {
   start: async function (s) {
    const o = s.foes.map((t, e) => {
     const a = Object.assign({}, rankedMonster(t, (s.ranks || [])[e]));
     if (a.boss) {
      a.def = Math.round(a.def * BOSS_TOUGH.def);
      a.atk = Math.round(a.atk * (BOSS_TOUGH.atk[t] || 1) * (1 - BOSS_TOUGH.retry * bossMorale(t)));
     }
     return { id: t, md: a, i: e, hp: a.hp, max: a.hp, dead: !1, fuel: a.fuel || 0, smoke: a.smoke || 0 };
    });
    {
     const t = $("#battle");
     t && t.classList.remove("rage");
    }
    return (
     (t = {
      opt: s,
      foes: o,
      icons: [],
      foeIcons: [],
      wrong: [],
      used: {},
      sel: 0,
      turn: 0,
      over: !1,
      streak: 0,
      morale: o[0] && o[0].md.boss ? bossMorale(o[0].id) : 0,
      lightTurns: 0,
      elecTurns: 0,
      clearTurns: 0,
      buff: { atk: 0, def: 0 },
     }),
     Engine.pause(),
     Engine.renderer && (await Transition.battleIn(!!s.boss)),
     await Assets.prepare(
      {
       mons: [...new Set(o.map((t) => t.md.art || t.id))],
       sprites: ((Assets.man && Assets.man.scopes.battle) || {}).sprites,
       music: [(s.music || G.mapMusic()) + "_" + (s.boss ? "boss" : "battle")],
      },
      s.boss ? "首領登場" : "戰鬥準備",
     ),
     new Promise((n) => {
      ((t.resolve = n),
       (e().className = "b-on"),
       e().classList.remove("hidden"),
       $("#app").classList.add("battling"),
       Engine.renderer &&
        (Battle3D.setup({ foes: o, boss: s.boss }), (Battle3D.onFrame = p), Loader.settle().then(() => Transition.battleOut(!!s.boss))),
       Music.play(s.music || G.mapMusic(), s.boss ? "boss" : "battle"),
       c(),
       (async function () {
        const e = [...new Set(t.foes.map((t) => t.md.name))].join("、");
        (b((t.opt.boss ? "👑 " : "") + e + " 出現了！"), await a(900));
        t && t.morale && (b(`💪 不服輸的心：上次的經驗讓大家更有把握！我方威力＋${Math.round(100 * BOSS_TOUGH.retry * t.morale)}%，首領攻擊－${Math.round(100 * BOSS_TOUGH.retry * t.morale)}%。`), await a(1800));
       })().then(x));
     })
    );
   },
   debugWin: function () {
    if (t && !t.over) {
     if (
      (t.foes.forEach((t) => {
       ((t.hp = 0), (t.dead = !0));
      }),
      (t.phaseCue = null),
      (t.forceWin = !0),
      c(),
      Quiz.abort(),
      Lab.abort(),
      t.pick)
     ) {
      const e = t.pick;
      return ((t.pick = null), void e({ c: "__win" }));
     }
     setTimeout(() => {
      t && !t.over && t.forceWin && !t.pick && F("win");
     }, 3e3);
    }
   },
   get active() {
    return !!t;
   },
  };
 })();
