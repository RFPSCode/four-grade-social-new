const Cloud = (() => {
  const t = "undefined" != typeof google && google.script && google.script.run;
  let e = "",
   a = "",
   s = null,
   o = null,
   n = [],
   i = "";
  function r() {
   return "offline" === BUILD
    ? "offline"
    : t
      ? "gas"
      : ((e =
         e ||
         (function () {
          try {
           const t = new URL(location.href).searchParams.get("api");
           if (t) return (STORE.set("yg.api", t), t);
          } catch (t) {}
          return window.CLOUD_API_URL || STORE.get("yg.api") || "";
         })()),
        e ? "fetch" : "none");
  }
  async function l(t, e) {
   let a = 700,
    s = null;
   for (let o = 0; o < 6; o++) {
    try {
     const a = await c(t, e);
     if (!a || !a.busy) return a;
     s = new Error("伺服器忙碌");
    } catch (t) {
     if (((s = t), /密碼|找不到|未知|權限|老師|token|登入/.test(t.message))) throw t;
    }
    (1 === o && toast("⏳ 很多人同時連線，排隊中，請稍等…", 2500),
     await new Promise((t) => setTimeout(t, a + Math.random() * a)),
     (a = Math.min(1.8 * a, 6e3)));
   }
   throw s || new Error("連線失敗");
  }
  function c(t, a) {
   const s = Object.assign({ action: t }, a || {}),
    o = r();
   return "gas" === o
    ? new Promise((t, e) => {
       google.script.run
        .withSuccessHandler((a) => {
         const s = "string" == typeof a ? JSON.parse(a) : a;
         s && s.error ? e(new Error(s.error)) : t(s);
        })
        .withFailureHandler((t) => e(new Error((t && t.message) || "連線失敗")))
        .processClientRequest(JSON.stringify(s));
      })
    : "fetch" === o
      ? fetch(e, { method: "POST", body: JSON.stringify(s), headers: { "Content-Type": "text/plain;charset=utf-8" } })
         .then((t) => t.json())
         .then((t) => {
          if (t.error) throw new Error(t.error);
          return t;
         })
      : Promise.reject(new Error("沒有設定後端網址。請在 config.js 填入 Apps Script 的 /exec 網址。"));
  }
  function d(t) {
   const e = Object.values(t.conceptOk).reduce((t, e) => [t[0] + e[0], t[1] + e[1]], [0, 0]),
    a = {};
   return (
    Object.keys(t.mistakes).forEach((e) => {
     const s = t.mistakes[e];
     a[e] = { n: s.n, s: s.stage, c: s.c };
    }),
    {
     ch: t.ch,
     lv: t.members.me.lv,
     gold: t.gold,
     tribes: Object.keys(t.flags).filter((k) => /^dex_/.test(k)).length,
     dex: Object.keys(t.dex).filter((t) => MONSTERS[t] && MONSTERS[t].myth).length,
     ghosts: Object.values(t.mistakes).filter((t) => t.stage < 2).length,
     ok: e[0],
     ng: e[1],
     mistakes: a,
     map: t.map,
     minutes: Math.round(t.playMs / 6e4),
     clear: t.flags.gameClear ? 1 : 0,
    }
   );
  }
  const f = () => {
   try {
    return JSON.parse(STORE.get("yg.session") || "null");
   } catch (t) {
    return null;
   }
  };
  function p(t) {
   if (
    ((a = t.token),
    (s = t.student),
    (o = t.cls),
    (n = JSON.parse(STORE.get("yg.q") || "[]")),
    STORE.set("yg.session", JSON.stringify({ token: a, id: s.id, nick: s.nick, api: e })),
    o && "CLOSED" === o.status)
   )
    return void ($("#lgErr").textContent = "老師目前沒有開放遊戲。");
   let i = t.save ? JSON.parse(t.save) : null;
   const r = STORE.get("yg.local." + s.id);
   if (r)
    try {
     const t = JSON.parse(r);
     (!i || t.updated > i.updated) && (i = t);
    } catch (t) {}
   const l = !i;
   (l && (i = G.fresh(s.nick)),
    (i = Object.assign(G.fresh(""), i)),
    o && o.broadcast && toast("📢 老師：" + esc(o.broadcast), 5e3),
    l || toast("從上次的存檔點繼續", 2500),
    G.begin(i, l));
  }
  async function h(t) {
   (($("#lgBody").innerHTML =
    `<div class="col" style="max-width:420px;margin:auto;text-align:center"><div class="item"><b>${esc(t.nick || t.id)}</b><div class="muted">這台裝置已經登入（${esc(t.id)}）</div></div>\n      <button class="btn" id="rsGo">▶ 從存檔點繼續</button><button class="btn small ghostbtn" id="rsOut">換別的帳號登入</button></div>`),
    ($("#rsOut").onclick = () => {
     (STORE.set("yg.session", ""), (a = ""), m());
    }),
    ($("#rsGo").onclick = async () => {
     (($("#lgErr").textContent = ""),
      Music.init(),
      $("#rsGo").setAttribute("aria-disabled", "true"),
      ($("#rsGo").textContent = "連線中…"));
     try {
      p(await l("resume", { token: t.token }));
     } catch (t) {
      ($("#rsGo").removeAttribute("aria-disabled"),
       ($("#rsGo").textContent = "▶ 從存檔點繼續"),
       ($("#lgErr").textContent = /登入/.test(t.message) ? t.message : "連線失敗：" + t.message),
       /登入/.test(t.message) && (STORE.set("yg.session", ""), setTimeout(m, 1500)));
     }
    }));
  }
  async function m() {
   ($("#lgS").classList.add("on"), $("#lgT").classList.remove("on"));
   $("#lgBody").innerHTML =
    `<div class="col" style="max-width:420px;margin:auto"><select id="lgC"><option>讀取班級中…</option></select><select id="lgSeat">${Array.from({ length: 35 }, (t, e) => `<option>${String(e + 1).padStart(2, "0")}</option>`).join("")}</select><input id="lgP" type="password" inputmode="numeric" placeholder="密碼"><button class="btn" id="lgGo">登入</button></div>`;
   try {
    const t = await l("getClassList");
    $("#lgC").innerHTML =
     t.classes.map((t) => `<option value="${esc(t.id)}">${esc(t.name || t.id)}</option>`).join("") ||
     '<option value="">（還沒有班級，請老師先匯入名冊）</option>';
   } catch (t) {
    $("#lgErr").textContent = "連不到雲端後端：" + t.message;
   }
   $("#lgGo").onclick = async () => {
    const m = micAsk();
    (($("#lgErr").textContent = ""), Music.init());
    try {
     const r = await l("login", { classId: $("#lgC").value, seat: $("#lgSeat").value, password: $("#lgP").value.trim() });
     (await m, p(r));
    } catch (t) {
     $("#lgErr").textContent = "登入失敗：" + t.message;
    }
   };
  }
  async function u(t, e) {
   t = t || "progress";
   const a = $("#loginCard");
   let s;
   a.className = "card wide";
   try {
    s = await l("teacherData", { token: i, classId: e || "" });
   } catch (t) {
    return void (a.innerHTML = "<p>" + esc(t.message) + "</p>");
   }
   e = s.classId;
   const o = s.classes.find((t) => t.id === e) || {};
   let n = "";
   ("progress" === t
    ? (n = `<p class="muted">只有老師看得到，學生畫面不會顯示其他人的資料。</p><table class="t"><tr><th>座號</th><th>暱稱</th><th>章節</th><th>等級</th><th>答對率</th><th>殘影</th><th>圖鑑</th><th>歲時圖鑑</th><th>遊玩分鐘</th><th>更新</th><th></th></tr>${s.students.map((t) => `<tr><td>${esc(t.seat)}</td><td>${esc(t.nick)}</td><td>${t.clear ? "全破" : CH_NAMES[t.ch] ? CH_NAMES[t.ch].split("　")[0] : "-"}</td><td>${t.lv || "-"}</td><td>${t.ok + t.ng ? Math.round((100 * t.ok) / (t.ok + t.ng)) + "%" : "-"}</td><td>${t.ghosts || 0}</td><td>${t.dex || 0}</td><td>${t.tribes || 0}/16</td><td>${t.minutes || 0}</td><td>${esc(t.updated || "")}</td><td><button class="btn small ghostbtn" data-pw="${esc(t.id)}">重設密碼</button> <button class="btn small ghostbtn" data-rs="${esc(t.id)}">清除存檔</button></td></tr>`).join("")}</table>`)
    : "wrong" === t
      ? (n = `<h3>全班最常錯的題目</h3><table class="t"><tr><th>次數</th><th>觀念</th><th>正確觀念</th></tr>${
         s.wrongTop
          .map((t) => {
           const e = QB.byId(t.qid);
           return `<tr><td>${t.n}</td><td>${esc(CONCEPT_NAMES[t.c] || t.c)}</td><td>${e ? rubyText(Quiz.correctText(e)) : esc(t.qid)}</td></tr>`;
          })
          .join("") || "<tr><td colspan=3>還沒有資料</td></tr>"
        }</table>\n      <h3>各觀念答對率</h3><table class="t"><tr><th>觀念</th><th>答對</th><th>答錯</th></tr>${Object.keys(
         s.concepts || {},
        )
         .map(
          (t) =>
           `<tr><td>${esc(CONCEPT_NAMES[t] || t)}</td><td>${s.concepts[t][0]}</td><td>${s.concepts[t][1]}</td></tr>`,
         )
         .join("")}</table>`)
      : "class" === t
        ? (n = `<div class="col" style="max-width:520px"><label>班級代碼 <input id="cId" value="${esc(o.id || "")}"></label><label>班級名稱 <input id="cName" value="${esc(o.name || "")}"></label>\n      <label>狀態 <select id="cSt">${["OPEN", "CLOSED"].map((t) => `<option ${o.status === t ? "selected" : ""} value="${t}">${"OPEN" === t ? "開放" : "關閉"}</option>`).join("")}</select></label>\n      <label>開放到 <select id="cMax">${CH_NAMES.map(
           (t, e) => e,
          )
           .map((t) => `<option value="${t}" ${Number(o.maxCh) === t ? "selected" : ""}>${CH_NAMES[t]}</option>`)
           .join(
            "",
           )}</select></label>\n      <label>給學生的廣播 <input id="cB" value="${esc(o.broadcast || "")}"></label><button class="btn" id="cSave">儲存班級</button>\n      <h3>修改老師密碼</h3><input id="cPw" type="password" placeholder="新密碼"><button class="btn small" id="cPwGo">修改</button></div>`)
        : "roster" === t &&
          (n = `<p>每行一位學生：<b>座號,暱稱</b>（例如 <code>01,小明</code>）。為了保護個資，請用暱稱，不要填真實姓名。密碼會自動產生 4 位數字。</p>\n      <label>班級代碼 <input id="rC" value="${esc(e || "")}" placeholder="例如 401"></label><textarea id="rT" placeholder="01,小光\n02,小風"></textarea><label><input type="checkbox" id="rReset"> 已有的學生也重設密碼</label><button class="btn" id="rGo">匯入</button><div id="rOut"></div>`),
    (a.innerHTML = `<div class="row"><h2 style="margin:0">👩‍🏫 老師後台</h2><span class="sp"></span><select id="tCls">${s.classes.map((t) => `<option value="${esc(t.id)}" ${t.id === e ? "selected" : ""}>${esc(t.name || t.id)}</option>`).join("")}</select><button class="btn small red" id="tOut">登出</button></div>\n      <div class="tabs">${[
     ["progress", "學生進度"],
     ["wrong", "常錯題目"],
     ["class", "班級設定"],
     ["roster", "名冊匯入"],
    ]
     .map(([e, a]) => `<button class="btn small ${e === t ? "on" : ""}" data-tt="${e}">${a}</button>`)
     .join("")}</div>${n}`),
    $$("[data-tt]", a).forEach((t) => {
     t.onclick = () => u(t.dataset.tt, e);
    }),
    ($("#tCls").onchange = (e) => u(t, e.target.value)),
    ($("#tOut").onclick = () => location.reload()),
    $$("[data-pw]", a).forEach((t) => {
     t.onclick = async () => {
      const e = await l("teacherResetPw", { token: i, studentId: t.dataset.pw });
      alert("新密碼：" + e.password);
     };
    }),
    $$("[data-rs]", a).forEach((a) => {
     a.onclick = async () => {
      confirm("確定清除這位學生的遊戲進度？") &&
       (await l("teacherResetSave", { token: i, studentId: a.dataset.rs }), u(t, e));
     };
    }));
   const r = $("#cSave");
   r &&
    (r.onclick = async () => {
     (await l("teacherSaveClass", {
      token: i,
      cls: {
       id: $("#cId").value.trim(),
       name: $("#cName").value.trim(),
       status: $("#cSt").value,
       maxCh: Number($("#cMax").value),
       broadcast: $("#cB").value,
      },
     }),
      toast("已儲存"),
      u("class", $("#cId").value.trim()));
    });
   const c = $("#cPwGo");
   c &&
    (c.onclick = async () => {
     (await l("teacherSetPass", { token: i, pass: $("#cPw").value }), toast("已修改"));
    });
   const d = $("#rGo");
   d &&
    (d.onclick = async () => {
     const t = $("#rT")
       .value.split(/\n/)
       .map((t) => t.split(/[,，\t]/).map((t) => t.trim()))
       .filter((t) => t[0] && t[1]),
      e = await l("teacherImport", { token: i, classId: $("#rC").value.trim(), rows: t, reset: $("#rReset").checked });
     $("#rOut").innerHTML =
      `<h3>帳號清單（請列印或抄下來發給學生）</h3><table class="t"><tr><th>班級</th><th>座號</th><th>暱稱</th><th>密碼</th></tr>${e.accounts.map((t) => `<tr><td>${esc(t.classId)}</td><td>${esc(t.seat)}</td><td>${esc(t.nick)}</td><td><b>${esc(t.password)}</b></td></tr>`).join("")}</table>`;
    });
  }
  return {
   save: async function (t) {
    if ("offline" === BUILD) return void STORE.set("yg.save", JSON.stringify(t));
    if ((STORE.set("yg.local." + (s ? s.id : "x"), JSON.stringify(t)), !a)) return;
    const e = n.slice(0, 200),
     i = await l("saveGame", { token: a, save: JSON.stringify(t), answers: e, summary: d(t) });
    if (i.kicked)
     return (
      STORE.set("yg.session", ""),
      alert("這個帳號在別的裝置登入了，請重新登入。（這台裝置剛才的進度已暫存，重新登入後會接著用）"),
      void location.reload()
     );
    (STORE.set("yg.local." + s.id, ""),
     (n = n.slice(e.length)),
     STORE.set("yg.q", JSON.stringify(n)),
     i.cls && (o = i.cls));
   },
   logout: function () {
    (STORE.set("yg.session", ""), location.reload());
   },
   get loggedIn() {
    return !!a;
   },
   queueAnswer: function (t) {
    "offline" !== BUILD && (n.push(Object.assign({ t: Date.now() }, t)), STORE.set("yg.q", JSON.stringify(n)));
   },
   loginScreen: async function (t, e) {
    const a = r();
    ((t.innerHTML = `${e}<h2 style="text-align:center;margin:4px 0">守鐘人：喚醒四時鐘</h2><p style="text-align:center"><span class="tag">${"none" === a ? "⚠ 未設定後端" : "☁️ 雲端模式"}</span> 全五章・登入後玩自己的進度</p>\n      <div class="tabs" style="justify-content:center"><button class="btn small on" id="lgS">學生登入</button><button class="btn small" id="lgT">老師登入</button></div><div id="lgBody"></div><div id="lgErr" style="color:#c0392b;font-weight:700;text-align:center"></div>`),
     ($("#lgS").onclick = () => {
      ($("#lgS").classList.add("on"), $("#lgT").classList.remove("on"));
      const t = f();
      t && t.token ? h(t) : m();
     }),
     ($("#lgT").onclick = () => (
      $("#lgT").classList.add("on"),
      $("#lgS").classList.remove("on"),
      ($("#lgBody").innerHTML =
       '<div class="col" style="max-width:420px;margin:auto"><input id="tU" placeholder="管理者帳號" value="admin"><input id="tP" type="password" placeholder="密碼"><button class="btn" id="tGo">老師登入</button><p class="muted">預設帳密 admin / 8888，第一次登入後請在「班級設定」修改。</p></div>'),
      void ($("#tGo").onclick = async () => {
       try {
        const t = await l("teacherLogin", { user: $("#tU").value, pass: $("#tP").value });
        ((i = t.token), u());
       } catch (t) {
        $("#lgErr").textContent = t.message;
       }
      })
     )));
    const s = f();
    return s && s.token ? h(s) : m();
   },
   modeLabel: function () {
    const t = r();
    return "offline" === t
     ? "💻 離線測試版：進度存在這台裝置的瀏覽器。"
     : "none" === t
       ? "⚠ 還沒設定後端網址（config.js）"
       : `☁️ 雲端模式：${s ? `${s.classId} 班 ${s.seat} 號 ${s.nick}` : ""}，進度存在學校的 Google 試算表。`;
   },
   maxCh: function () {
    return "offline" !== BUILD && o ? Number(null == o.maxCh ? 9 : o.maxCh) : 9;
   },
   call: l,
  };
 })();
const PaperUI = (() => {
  const t = "#4a2e1c";
  let e = 0;
  function a(a, s, o) {
   const n = "pc" + ++e,
    i = (o = o || {}).lit || 1.5;
   return `<clipPath id="${n}"><path d="${a}"/></clipPath><path d="${a}" fill="${s}"/><g clip-path="url(#${n})"><path d="${a}" transform="translate(${i} ${i})" fill="none" stroke="#fbf2dc" stroke-width="${2 * i}" opacity=".8"/></g><path d="${a}" fill="none" stroke="${t}" stroke-width="${o.line || 1.5}" stroke-linejoin="round"/>`;
  }
  const s = (e, a, s) =>
    `<path d="${e}" fill="none" stroke="${s || t}" stroke-width="${a || 1.6}" stroke-linecap="round" stroke-linejoin="round"/>`,
   o = (e, a, s, o) => `<circle cx="${e}" cy="${a}" r="${s}" fill="${o || t}"/>`,
   n = (t, e, a) => `M${t - a},${e}a${a},${a} 0 1,0 ${2 * a},0a${a},${a} 0 1,0 ${-2 * a},0Z`,
   i = {
    party: () =>
     a("M27,40 C27,30 31,26 36,26 C41,26 45,30 45,40 Z", "#6f9fcb") +
     a(n(36, 19, 6), "#f1c9a0") +
     a("M5,42 C5,31 10,27 17,27 C24,27 29,31 29,42 Z", "#c8643f") +
     a(n(17, 18, 7), "#f4cfa8") +
     o(15, 18, 1.1) +
     o(19.5, 18, 1.1) +
     s("M15,21.5 Q17,23 19.5,21.5", 1.2),
    equip: () =>
     a("M24,5 L40,10 C40,26 34,36 24,43 C14,36 8,26 8,10 Z", "#6f9fcb") +
     a("M24,10 L35,13.5 C35,25 31,32 24,37.5 Z", "#4f7fae", { lit: 1 }) +
     a("M24,15 l2.6,5.6 6,.6 -4.5,4 1.3,6 -5.4,-3.1 -5.4,3.1 1.3,-6 -4.5,-4 6,-.6 Z", "#f0c24e", { lit: 1 }),
    items: () =>
     a("M14,17 C8,24 8,41 24,42 C40,41 40,24 34,17 Z", "#c99a62") +
     a("M16,11 L32,11 L30,18 L18,18 Z", "#b98552", { lit: 1 }) +
     s("M16,18 Q24,21 32,18", 2) +
     a("M27,28 C33,22 40,24 40,24 C39,32 32,35 27,28 Z", "#8fb35e", { lit: 1 }) +
     s("M28,28 L37,26", 1.1),
    spirits: () =>
     a(
      "M24,5 C30,14 38,18 38,29 C38,37 32,43 24,43 C16,43 10,37 10,29 C10,22 15,19 17,13 C19,18 21,19 22,19 C22,14 22,9 24,5 Z",
      "#a993d6",
     ) +
     a("M24,22 C28,26 31,28 31,33 C31,37 28,39 24,39 C20,39 17,37 17,33 C17,29 21,27 24,22 Z", "#f3dc8a", { lit: 1 }) +
     o(21.5, 33, 1.3) +
     o(26.5, 33, 1.3) +
     a("M40,6 l1.5,3.5 3.5,1.5 -3.5,1.5 -1.5,3.5 -1.5,-3.5 -3.5,-1.5 3.5,-1.5 Z", "#f0c24e", { lit: 0.8, line: 1.2 }),
    fuse: () =>
     a(
      "M19,5 L29,5 L29,10 L27,10 L27,18 C35,20 40,26 40,32 C40,40 33,44 24,44 C15,44 8,40 8,32 C8,26 13,20 21,18 L21,10 L19,10 Z",
      "#e8dcc0",
     ) +
     a("M10.5,31 C14,28 34,28 37.5,31 C37,39 31,42 24,42 C17,42 11,39 10.5,31 Z", "#5fa7a0", { lit: 1 }) +
     a(n(19, 35, 2.6), "#b9e0d4", { lit: 0.7, line: 1 }) +
     a(n(28, 33, 1.8), "#b9e0d4", { lit: 0.6, line: 1 }),
    bag: () =>
     a("M12,10 L36,10 L44,20 L24,44 L4,20 Z", "#e2a84a") +
     a("M12,10 L18,20 L24,10 Z M24,10 L30,20 L36,10 Z", "#f3cf7a", { lit: 1 }) +
     a("M4,20 L44,20 L24,44 Z", "#c98a34", { lit: 1 }) +
     s("M18,20 L24,44 L30,20", 1.1),
    dex: () =>
     a("M4,12 C12,9 19,10 24,14 C29,10 36,9 44,12 L44,39 C36,36 29,37 24,41 C19,37 12,36 4,39 Z", "#c97b6a") +
     a("M7,13 C13,11 19,12 23,15 L23,38 C19,35 13,34 7,36 Z", "#f3e6c8", { lit: 1 }) +
     a("M25,15 C29,12 35,11 41,13 L41,36 C35,34 29,35 25,38 Z", "#f3e6c8", { lit: 1 }) +
     s("M11,19 L19,20 M11,24 L19,25 M29,20 L37,19 M29,25 L37,24", 1.1, "#9c7a5a"),
    notes: () =>
     a("M9,6 L35,6 L35,42 L9,42 Z", "#8fae6a") +
     a("M13,10 L31,10 L31,38 L13,38 Z", "#f3e6c8", { lit: 1 }) +
     s("M16,17 L28,17 M16,22 L28,22 M16,27 L25,27", 1.2, "#9c7a5a") +
     a("M30,40 L42,16 L46,18 L34,42 L29,44 Z", "#f0c24e", { lit: 1, line: 1.3 }) +
     a("M42,16 L44,12 L48,14 L46,18 Z", "#d9826e", { lit: 0.6, line: 1.2 }),
    settings: () => {
     let t = "";
     for (let e = 0; e < 16; e++) {
      const a = (e / 16) * Math.PI * 2 - Math.PI / 2,
       s = ((e + 1) / 16) * Math.PI * 2 - Math.PI / 2,
       o = e % 2 ? 14.5 : 19;
      t += `${e ? "L" : "M"}${(24 + o * Math.cos(a + 0.12)).toFixed(1)},${(24 + o * Math.sin(a + 0.12)).toFixed(1)} L${(24 + o * Math.cos(s - 0.12)).toFixed(1)},${(24 + o * Math.sin(s - 0.12)).toFixed(1)} `;
     }
     return a(t + "Z", "#c9a36a") + a(n(24, 24, 9), "#e2c58e", { lit: 1 }) + a(n(24, 24, 4), "#6b4a30", { lit: 0.6 });
    },
    menu: () => {
     let t = "";
     for (let e = 0; e < 12; e++) {
      const a = (e / 12) * Math.PI * 2,
       s = ((e + 0.5) / 12) * Math.PI * 2;
      t += `${e ? "L" : "M"}${(24 + 21 * Math.cos(a)).toFixed(1)},${(24 + 21 * Math.sin(a)).toFixed(1)} L${(24 + 14 * Math.cos(s)).toFixed(1)},${(24 + 14 * Math.sin(s)).toFixed(1)} `;
     }
     return (
      a(t + "Z", "#f0b84a") +
      a(n(24, 24, 10), "#f7d77a", { lit: 1 }) +
      o(21, 23, 1.2) +
      o(27, 23, 1.2) +
      s("M21,27 Q24,29.5 27,27", 1.2)
     );
    },
    shop: () =>
     a("M8,22 L40,22 L40,43 L8,43 Z", "#e8d6b0") +
     a("M20,29 L28,29 L28,43 L20,43 Z", "#9c6b45", { lit: 1 }) +
     a(
      "M5,12 L43,12 L43,20 C43,24 38,24 38,20 C38,24 33,24 33,20 C33,24 28,24 28,20 C28,24 23,24 23,20 C23,24 18,24 18,20 C18,24 13,24 13,20 C13,24 8,24 8,20 L5,20 Z",
      "#c8643f",
     ) +
     a("M13,12 L18,12 L18,20 L13,20 Z M23,12 L28,12 L28,20 L23,20 Z M33,12 L38,12 L38,20 L33,20 Z", "#f3e6c8", {
      lit: 0.6,
      line: 1,
     }),
    close: () =>
     a("M10,14 L14,10 L24,20 L34,10 L38,14 L28,24 L38,34 L34,38 L24,28 L14,38 L10,34 L20,24 Z", "#f3e6c8", {
      lit: 1,
      line: 1.4,
     }),
    warn: () =>
     a("M24,5 L45,42 L3,42 Z", "#e8b04a") +
     a("M22,17 L26,17 L25,31 L23,31 Z", "#4a2e1c", { lit: 0.5, line: 1 }) +
     a(n(24, 36, 2.2), "#4a2e1c", { lit: 0.4, line: 1 }),
    atk: () =>
     a("M33,5 L41,7 L43,15 L19,37 L11,29 Z", "#e8e2d2") +
     a("M33,5 L41,7 L43,15 L27,29 L23,25 Z", "#c9c2b0", { lit: 0.8 }) +
     a("M8,26 L22,40 L19,43 L5,29 Z", "#9c6b45", { lit: 1 }) +
     a("M4,40 L9,35 L13,39 L8,44 Z", "#c8643f", { lit: 0.8 }),
    beam: () =>
     a(n(15, 24, 9), "#f0c24e") +
     a("M24,19 L45,13 L45,35 L24,29 Z", "#fbe7a0", { lit: 1 }) +
     a(n(15, 24, 5), "#f7dc84", { lit: 0.6, line: 1 }) +
     s("M6,9 L9,13 M4,24 L1,24 M6,39 L9,35", 1.6, "#e8a23a"),
    mirror: () =>
     a("M26,5 L36,5 L36,43 L26,43 Z", "#9c6b45") +
     a("M28,8 L34,8 L34,40 L28,40 Z", "#cfe8f2", { lit: 1 }) +
     s("M4,10 L27,24 L4,38", 2.4, "#f0b84a") +
     s("M24,22 L28,24 L24,26", 1.6, "#f0b84a"),
    heal: () =>
     a("M8,38 C6,20 20,8 40,8 C40,28 28,40 8,38 Z", "#8fb35e") +
     s("M10,36 C18,28 26,20 36,12", 1.4, "#5f7f3e") +
     a("M29,26 L35,26 L35,32 L41,32 L41,38 L35,38 L35,44 L29,44 L29,38 L23,38 L23,32 L29,32 Z", "#f3e6c8", {
      lit: 0.8,
      line: 1.3,
     }),
    wind: () =>
     a("M22,24 L26,24 L28,45 L20,45 Z", "#e8e2d2") +
     [0, 1, 2]
      .map((t) => {
       const e = 2.094 * t - 1.57,
        s = 24 + 17 * Math.cos(e),
        o = 20 + 17 * Math.sin(e),
        n = 24 + 9 * Math.cos(e + 0.5),
        i = 20 + 9 * Math.sin(e + 0.5);
       return a(
        `M24,20 L${s.toFixed(1)},${o.toFixed(1)} L${n.toFixed(1)},${i.toFixed(1)} Z`,
        t ? "#7fb3c8" : "#9fcbe0",
        { lit: 0.7, line: 1.2 },
       );
      })
      .join("") +
     a(n(24, 20, 2.6), "#6b4a30", { lit: 0.3, line: 1 }) +
     "",
    bulb: () =>
     a("M24,5 C34,5 40,12 40,20 C40,27 34,30 32,36 L16,36 C14,30 8,27 8,20 C8,12 14,5 24,5 Z", "#f7dc84") +
     a("M16,36 L32,36 L31,43 L17,43 Z", "#8f8ba6", { lit: 0.8 }) +
     s("M19,30 L22,20 L26,26 L29,18", 1.5, "#c88a2a"),
    bolt: () =>
     a("M27,3 L11,26 L22,26 L17,45 L38,18 L26,18 L32,3 Z", "#f7e24a") +
     a("M27,3 L32,3 L26,18 L22,18 Z", "#fff4a8", { lit: 1, line: 1 }),
    truth: () =>
     a("M10,38 L32,8 L40,14 L18,42 L8,44 Z", "#f0c24e") +
     a("M32,8 L36,4 L43,10 L40,14 Z", "#d96a4a", { lit: 0.7 }) +
     a("M37,24 l2,4.5 4.5,2 -4.5,2 -2,4.5 -2,-4.5 -4.5,-2 4.5,-2 Z", "#fff3a0", { lit: 0.9, line: 1.1 }),
    faith: () =>
     a("M24,6 C32,6 37,13 38,26 L42,34 L6,34 L10,26 C11,13 16,6 24,6 Z", "#e2b858") +
     a(n(24, 37, 4), "#c98a34", { lit: 0.8 }) +
     a("M24,13 L31,21 L24,29 L17,21 Z", "#c95a4a", { lit: 0.7, line: 1.2 }),
    street: () =>
     a("M6,20 L24,8 L42,20 L38,24 L24,14 L10,24 Z", "#c95a3e") +
     a("M11,22 H37 V42 H11 Z", "#e8d6b0") +
     a("M18,28 H30 V42 H18 Z", "#8f5f3c", { lit: 0.8 }),
    nature: () =>
     a("M10,38 C8,20 22,8 40,8 C40,26 28,38 10,38 Z", "#7cc66a") +
     s("M12,36 C20,28 28,20 36,12", 1.5, "#3f7a3a") +
     s("M8,16 Q16,12 22,17", 1.6, "#6fb0d8"),
    fest: () =>
     a("M19,7 H29 V11 H19 Z M19,37 H29 V41 H19 Z", "#4a2e1c") +
     a("M24,11 C34,11 38,18 38,24 C38,30 34,37 24,37 C14,37 10,30 10,24 C10,18 14,11 24,11 Z", "#e0503e") +
     a(n(24, 24, 6), "#ffd870", { lit: 0.8, line: 1 }),
    talk: () =>
     a("M5,8 L43,8 L43,32 L22,32 L12,42 L14,32 L5,32 Z", "#d9ecc8") + o(15, 20, 2.4) + o(24, 20, 2.4) + o(33, 20, 2.4),
    run: () =>
     a("M14,20 L24,20 L28,30 L44,33 L44,40 L10,40 Z", "#c8643f") +
     a("M10,37 L44,37 L44,41 L10,41 Z", "#f3e6c8", { lit: 0.5, line: 1.2 }) +
     s("M3,24 L10,24 M2,30 L9,30 M4,36 L8,36", 1.8, "#9c7a5a"),
    back: () => a("M6,24 L22,9 L22,18 L42,18 L42,30 L22,30 L22,39 Z", "#e8d6b0"),
   };
  return {
   icon: function (t, e) {
    const a = i[t];
    return a
     ? `<svg class="picon" viewBox="0 0 48 48" width="${e || 26}" height="${e || 26}" aria-hidden="true">${a()}</svg>`
     : "";
   },
   init: function () {
    try {
     document.documentElement.style.setProperty(
      "--fib",
      `url(${(function (t, e) {
       const a = document.createElement("canvas");
       a.width = a.height = t;
       const s = a.getContext("2d");
       let o = 7;
       const n = () => (o = (16807 * o) % 2147483647) / 2147483647;
       e && ((s.fillStyle = e), s.fillRect(0, 0, t, t));
       for (let e = 0; e < 40; e++) {
        const e = n() * t,
         a = n() * t,
         o = 18 + 60 * n(),
         i = s.createRadialGradient(e, a, 0, e, a, o),
         r = n() < 0.5 ? "rgba(255,250,236,.10)" : "rgba(150,115,70,.05)";
        (i.addColorStop(0, r), i.addColorStop(1, "rgba(0,0,0,0)"));
        for (const [n, r] of [
         [0, 0],
         [t, 0],
         [-t, 0],
         [0, t],
         [0, -t],
        ])
         ((s.fillStyle = i), s.save(), s.translate(n, r), s.fillRect(e - o, a - o, 2 * o, 2 * o), s.restore());
       }
       const i = (t * t) / 650;
       for (let e = 0; e < i; e++) {
        const e = n() * t,
         a = n() * t,
         o = 2 + 7 * n(),
         i = n() * Math.PI;
        ((s.strokeStyle =
         n() < 0.55 ? `rgba(255,251,240,${0.14 + 0.22 * n()})` : `rgba(160,128,84,${0.04 + 0.08 * n()})`),
         (s.lineWidth = 0.4 + 0.6 * n()),
         s.beginPath(),
         s.moveTo(e, a),
         s.quadraticCurveTo(
          e + (Math.cos(i) * o) / 2 + 2 * (n() - 0.5),
          a + (Math.sin(i) * o) / 2 + 2 * (n() - 0.5),
          e + Math.cos(i) * o,
          a + Math.sin(i) * o,
         ),
         s.stroke());
       }
       for (let e = 0; e < i / 3; e++)
        ((s.fillStyle = `rgba(110,80,50,${0.05 + 0.12 * n()})`), s.fillRect(n() * t, n() * t, 1, 1));
       return a.toDataURL("image/png");
      })(256, null)})`,
     );
    } catch (t) {}
   },
   ICONS: i,
  };
 })();
window.PaperUI = PaperUI;
const BUILD = window.YG_BUILD || "offline";
