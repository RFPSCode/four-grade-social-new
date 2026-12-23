"use strict";
const $ = (t, e) => (e || document).querySelector(t);
const $$ = (t, e) => Array.from((e || document).querySelectorAll(t));
const clamp = (t, e, a) => Math.max(e, Math.min(a, t));
const rnd = (t) => Math.floor(Math.random() * t);
const pick = (t) => t[rnd(t.length)];
const shuffle = (t) => {
  for (let e = (t = t.slice()).length - 1; e > 0; e--) {
   const a = rnd(e + 1);
   [t[e], t[a]] = [t[a], t[e]];
  }
  return t;
 };
const sleep = (t) => new Promise((e) => setTimeout(e, t));
const esc = (t) =>
  String(null == t ? "" : t).replace(/[&<>"]/g, (t) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[t]);
function h(t) {
 const e = document.createElement("template");
 return ((e.innerHTML = t.trim()), e.content.firstElementChild);
}
const STORE_K = (t) => "szn." + (window.YG_TEACHER ? String(t).replace(/^yg\./, window.YG_ACT1 ? "ygA." : "ygT.") : t);
const STORE = {
  get(t) {
   try {
    return localStorage.getItem(STORE_K(t));
   } catch (t) {
    return null;
   }
  },
  set(t, e) {
   try {
    localStorage.setItem(STORE_K(t), e);
   } catch (t) {}
  },
  del(t) {
   try {
    localStorage.removeItem(STORE_K(t));
   } catch (t) {}
  },
 };
function todayKey() {
 const t = Number(STORE.get("yg.dayShift") || 0),
  e = new Date(Date.now() + 864e5 * t);
 return 1e4 * e.getFullYear() + 100 * (e.getMonth() + 1) + e.getDate();
}
function toast(t, e) {
 const a = $("#toast"),
  s = document.createElement("div");
 ((s.innerHTML = t), a.appendChild(s), setTimeout(() => s.remove(), e || 2200));
}
// ===== 載入畫面（全遊戲共用一張）=====
// open()/close() 成對使用，可以巢狀：最外層關閉時才真的消失，中間不會閃出後面的畫面。
// 關閉前一定先等「後面要出現的畫面」準備好：圖片解碼、3D 貼圖、至少畫完兩格（settle）。
// hold()：開著等劇情第一句準備好，由 release() 關閉。
const Loader = (() => {
 let el = document.getElementById("boot"),
  n = el ? 1 : 0, // 網頁一打開就有一張（#boot），由 boot() 關閉
  held = 0,
  lo = 0,
  hi = 1,
  cur = 0.02,
  gone = null,
  dog = null,
  last = Date.now(),
  tex = !1;
 const frames = (k) =>
  new Promise((res) => {
   const t = setTimeout(res, 600); // 分頁在背景時不會畫圖，避免卡住
   const f = () => (k-- > 0 ? requestAnimationFrame(f) : (clearTimeout(t), res()));
   f();
  });
 const limit = (p, ms) => Promise.race([p, sleep(ms)]);
 if (window.THREE) {
  const m = THREE.DefaultLoadingManager;
  ((m.onStart = () => (tex = !0)), (m.onLoad = () => (tex = !1)));
 }
 const texDone = async () => {
  for (let i = 0; i < 80 && tex; i++) await sleep(50);
 };
 // 等畫面上看得到的圖片都能顯示
 async function settle() {
  const l = [...document.querySelectorAll("#login.active img,#stage:not(.hidden) img,#dlg:not(.hidden) img,#panel.active img,#battle:not(.hidden) img")].filter((i) => i.getAttribute("src") && !i.src.startsWith("data:image/gif"));
  await limit(Promise.all([...l.map((i) => (i.decode ? i.decode().catch(() => {}) : null)), texDone(), document.fonts && document.fonts.ready]), 5e3);
  await frames(2);
 }
 function paint() {
  if (!el) return;
  const i = el.querySelector(".al-bar i");
  i && (i.style.width = Math.round(100 * cur) + "%");
 }
 function watch() {
  clearInterval(dog);
  last = Date.now();
  dog = setInterval(() => {
   if (!el) return clearInterval(dog);
   if (Date.now() - last < 25e3 || el.querySelector(".al-slow")) return;
   const d = document.createElement("div");
   d.className = "al-slow";
   d.innerHTML = '<p class="muted">網路比較慢，還在下載，請再等一下。等太久的話可以重新整理。</p><button class="btn small">重新整理</button>';
   d.querySelector("button").onclick = () => location.reload();
   el.querySelector(".al-box").appendChild(d);
  }, 2e3);
 }
 function set(f, title, sub) {
  const v = lo + (hi - lo) * Math.max(0, Math.min(1, f || 0));
  v > cur && ((cur = v), (last = Date.now()));
  if (el) {
   title && (el.querySelector("b").textContent = title);
   sub && (el.querySelector(".muted").textContent = sub);
   const s = el.querySelector(".al-slow");
   s && Date.now() - last < 500 && s.remove();
  }
  paint();
 }
 function open(title, sub) {
  n++;
  if (!el) {
   gone && (gone.remove(), (gone = null));
   el = document.createElement("div");
   el.className = "assetLoad now";
   el.innerHTML = `<div class="al-box"><div class="al-spin">✦</div><b></b><div class="muted"></div><div class="al-bar"><i></i></div></div>`;
   document.body.appendChild(el);
   ((lo = 0), (hi = 1), (cur = 0.03));
   set(0, title || "載入中", sub || "請稍等一下…");
   watch();
  } else 1 === n && set(0, title, sub);
 }
 async function close() {
  if (n > 1) return void n--;
  // 最外層：先確定後面的畫面都好了
  await settle();
  n = Math.max(0, n - 1);
  if (n || !el) return;
  ((cur = 1), paint(), clearInterval(dog));
  const e = (gone = el);
  el = null;
  await sleep(140);
  e.classList.add("out");
  setTimeout(() => (e.remove(), gone === e && (gone = null)), 340);
 }
 el && watch();
 return {
  open,
  close,
  set,
  settle,
  // 這一段工作佔整條進度的哪一段
  range: (a, b) => ((lo = a), (hi = b)),
  get on() {
   return !!el;
  },
  hold(title, sub) {
   (held++, open(title, sub));
   const k = held;
   setTimeout(() => held >= k && release(), 15e3); // 保險：劇情沒有正常開始也不會一直擋住
  },
  release,
  fail(msg) {
   if (!el) open("載入失敗");
   (clearInterval(dog), (el.querySelector("b").textContent = "載入失敗"), (el.querySelector(".muted").textContent = msg || "請檢查網路，再重新整理一次。"));
   if (el.querySelector(".al-slow")) return;
   const d = document.createElement("div");
   d.className = "al-slow";
   d.innerHTML = '<button class="btn small">重新整理</button>';
   d.querySelector("button").onclick = () => location.reload();
   el.querySelector(".al-box").appendChild(d);
  },
 };
 async function release() {
  if (!held) return;
  const k = held;
  held = 0;
  for (let i = 0; i < k; i++) await close();
 }
})();
window.Loader = Loader;
async function fadeOut() {
 ($("#fade").classList.add("on"), await sleep(460));
}
async function fadeIn() {
 ($("#fade").classList.remove("on"), await sleep(300));
}
const Panel = {
  open(t, e) {
   const a = $("#panelCard"),
    s = $("#panel").classList.contains("active");
   if (
    ((a.className = "card paper" + (e && e.wide ? " wide" : "") + (s ? "" : " sheetin")),
    (a.innerHTML = t),
    $("#panel").classList.add("active"),
    window.PaperUI)
   ) {
    const t = a.querySelector("h2");
    (t && e && e.icon && !t.querySelector(".picon") && t.insertAdjacentHTML("afterbegin", PaperUI.icon(e.icon, 32)),
     a.querySelectorAll(".btn.x").forEach((t) => {
      t.querySelector(".picon") || t.insertAdjacentHTML("afterbegin", PaperUI.icon("close", 16));
     }));
   }
   return a;
  },
  close() {
   ($("#panel").classList.remove("active"), ($("#panelCard").innerHTML = ""));
  },
  isOpen: () => $("#panel").classList.contains("active"),
 };
const ZHUYIN = {
  反射: "ㄈㄢˇ ㄕㄜˋ",
  光源: "ㄍㄨㄤ ㄩㄢˊ",
  燃燒: "ㄖㄢˊ ㄕㄠ",
  汙染: "ㄨ ㄖㄢˇ",
  能源: "ㄋㄥˊ ㄩㄢˊ",
  化石: "ㄏㄨㄚˋ ㄕˊ",
  燃料: "ㄖㄢˊ ㄌㄧㄠˋ",
  再生: "ㄗㄞˋ ㄕㄥ",
  二氧化碳: "ㄦˋ ㄧㄤˇ ㄏㄨㄚˋ ㄊㄢˋ",
  天然氣: "ㄊㄧㄢ ㄖㄢˊ ㄑㄧˋ",
  石油: "ㄕˊ ㄧㄡˊ",
  煤: "ㄇㄟˊ",
  養分: "ㄧㄤˇ ㄈㄣˋ",
  沼氣: "ㄓㄠˇ ㄑㄧˋ",
  雷射: "ㄌㄟˊ ㄕㄜˋ",
  鋁箔: "ㄌㄩˇ ㄅㄛˊ",
  節能: "ㄐㄧㄝˊ ㄋㄥˊ",
  減碳: "ㄐㄧㄢˇ ㄊㄢˋ",
  排放: "ㄆㄞˊ ㄈㄤˋ",
  燼: "ㄐㄧㄣˋ",
  螢: "ㄧㄥˊ",
  嵐: "ㄌㄢˊ",
  蠟燭: "ㄌㄚˋ ㄓㄨˊ",
  迷思: "ㄇㄧˊ ㄙ",
  廢氣: "ㄈㄟˋ ㄑㄧˋ",
  生質能: "ㄕㄥ ㄓˊ ㄋㄥˊ",
  遮光: "ㄓㄜ ㄍㄨㄤ",
  稻草: "ㄉㄠˋ ㄘㄠˇ",
  發電: "ㄈㄚ ㄉㄧㄢˋ",
 };
const ZH_RE = new RegExp(
  Object.keys(ZHUYIN)
   .sort((t, e) => e.length - t.length)
   .join("|"),
  "g",
 );
function rubyText(t) {
 const e = esc(t);
 return Settings.zhuyin ? e.replace(ZH_RE, (t) => "<ruby>" + t + "<rt>" + ZHUYIN[t] + "</rt></ruby>") : e;
}
const Settings = {
  music: "0" !== STORE.get("yg.music"),
  sfx: "0" !== STORE.get("yg.sfx"),
  voice: "0" !== STORE.get("yg.voice"),
  zhuyin: "1" === STORE.get("yg.zhuyin"),
  fx: "0" !== STORE.get("yg.fx"),
  readaloud: "0" !== STORE.get("yg.readaloud"),
  save() {
   STORE.set("yg.readaloud", this.readaloud ? "1" : "0");
   (STORE.set("yg.fx", this.fx ? "1" : "0"),
    STORE.set("yg.music", this.music ? "1" : "0"),
    STORE.set("yg.sfx", this.sfx ? "1" : "0"),
    STORE.set("yg.voice", this.voice ? "1" : "0"),
    STORE.set("yg.zhuyin", this.zhuyin ? "1" : "0"));
  },
 };
const Assets = (() => {
  let t = null,
   e = null;
  const a = {},
   s = {},
   o = {},
   n = {},
   i = {},
   r = {},
   l = {
    svg: "image/svg+xml",
    png: "image/png",
    jpg: "image/jpeg",
    webp: "image/webp",
    m4a: "audio/mp4",
    json: "application/json",
   },
   c = (a) => t + "assets/" + a + ".pack?v=" + (e ? e.v : "0");
  async function d(t) {
   const [a, s, o] = e.pk[t];
   if (r[a] || (e.whole || []).includes(a))
    return (
     await (function (t) {
      return (
       r[t] ||
        (r[t] = fetch(c(t)).then((t) => {
         if (!t.ok) throw new Error(t.status);
         return t.arrayBuffer();
        })),
       r[t]
      );
     })(a)
    ).slice(s, s + o);
   const n = await fetch(c(a), { headers: { Range: `bytes=${s}-${s + o - 1}` } });
   if (!n.ok) throw new Error(n.status);
   return 206 === n.status ? n.arrayBuffer() : ((r[a] = n.arrayBuffer()), (await r[a]).slice(s, s + o));
  }
  const f = (a) => t + "assets/" + a + "?v=" + (e ? e.v : "0");
  function p(t) {
   return (
    s[t] ||
     (s[t] = (
      e && e.pk && e.pk[t]
       ? h(t).then((e) =>
          e ? URL.createObjectURL(new Blob([e], { type: l[t.split(".").pop()] || "application/octet-stream" })) : null,
         )
       : Promise.resolve(f(t))
     ).then(
      (e) =>
       new Promise((s) => {
        if (!e) return s(null);
        const o = new Image();
        (e.startsWith("blob:") || (o.crossOrigin = "anonymous"),
         (o.onload = () => {
          ((a[t] = o), (i[t] = e), s(o));
         }),
         (o.onerror = () => s(null)),
         (o.src = e));
       }),
     )),
    s[t]
   );
  }
  function h(t) {
   return (
    o[t] ||
     (o[t] = (
      e && e.pk && e.pk[t]
       ? d(t)
       : fetch(f(t)).then((t) => {
          if (!t.ok) throw new Error(t.status);
          return t.arrayBuffer();
         })
     ).catch((e) => (console.warn("資源載入失敗", t, e), null))),
    o[t]
   );
  }
  async function m(t, s) {
   if (!e) return;
   const n = (function (t) {
    if (!e) return [];
    const a = "string" == typeof t ? e.scopes[t] || {} : t;
    return [].concat(
     (a.sprites || []).map((t) => "sprites/" + t),
     (a.mons || []).flatMap((t) =>
      ["monsters/" + t + ".svg"]
       .concat(e.mpx ? ["monsters/px/" + t + "_48.png", "monsters/px/" + t + "_64.png"] : [])
       .concat(e.mhi ? ["monsters/hi/" + t + ".png"] : []),
     ),
     (a.props || []).map((t) => "props/" + t + ".png"),
     a.tiles ? ["tiles/atlas.png"] : [],
     (a.music || []).filter((t) => e.music.includes(t)).map((t) => "music/" + t + ".m4a"),
    );
   })(t).filter((t) => !((t) => (t.startsWith("music/") ? !!o[t] && o[t].done : !!a[t]))(t));
   if (!n.length) return;
   let i = 0;
   Loader.open(s, "正在下載這裡需要的角色、怪物和音樂…");
   (await Promise.all(
    n.map((t) =>
     (function (t) {
      if (t.startsWith("music/")) {
       const e = h(t);
       return (
        e.then(() => {
         e.done = !0;
        }),
        e
       );
      }
      return p(t);
     })(t).then(() => {
      (i++, Loader.set(i / n.length));
     }),
    ),
   ),
    await Loader.close());
  }
  return {
   boot: async function () {
    if (((t = window.YG_ASSET_BASE), null == t)) return !1;
    t && !t.endsWith("/") && (t += "/");
    try {
     const a = await fetch(t + "assets/manifest.json", { cache: "no-cache" });
     if (!a.ok) throw new Error(a.status);
     e = await a.json();
    } catch (t) {
     return (console.warn("資源清單載入失敗，改用內建產生", t), (e = null), !1);
    }
    const a = [m("core", "載入遊戲資源")];
    return (
     window.YG_BANK ||
      a.push(
       fetch(f("data/bank.json"))
        .then((t) => t.json())
        .then((t) => {
         window.YG_BANK = t;
        })
        .catch((t) => console.warn("題庫載入失敗", t)),
      ),
     await Promise.all(a),
     !0
    );
   },
   prepare: m,
   on: () => !!e,
   has: (t, a) => !!(e && e[t] && (Array.isArray(e[t]) ? e[t].includes(a) : e[t][a])),
   img: (t) => a[t] || null,
   tag: function (t, a) {
    return e && e.pk && e.pk[t]
     ? i[t]
       ? `<img class="asset ${a || ""}" src="${i[t]}" alt="" draggable="false">`
       : (p(t).then(() => {
          i[t] &&
           document.querySelectorAll(`img[data-pk="${t}"]`).forEach((e) => {
            ((e.src = i[t]), e.removeAttribute("data-pk"));
           });
         }),
         `<img class="asset ${a || ""}" data-pk="${t}" src="data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7" alt="" draggable="false">`)
     : `<img class="asset ${a || ""}" crossorigin="anonymous" src="${f(t)}" alt="" draggable="false">`;
   },
   url: f,
   audio: function (t, e) {
    return (
     n[e] ||
      (n[e] = h(e)
       .then((e) => (e ? new Promise((a, s) => t.decodeAudioData(e.slice(0), a, s)) : null))
       .catch((t) => (console.warn("音訊解碼失敗", e, t), null))),
     n[e]
    );
   },
   get man() {
    return e;
   },
  };
 })();
window.Assets = Assets;
const Music = (() => {
  let t,
   e,
   a,
   s,
   o,
   n,
   i = null,
   r = {},
   l = null,
   c = null,
   d = "explore",
   f = 0,
   p = 0,
   h = "",
   m = 1,
   u = 18e3;
  const g = (t) => 440 * Math.pow(2, (t - 69) / 12),
   y = [0, 2, 4, 5, 7, 9, 11],
   b = [0, 2, 3, 5, 7, 8, 10],
   w = { M: [0, 4, 7], m: [0, 3, 7], 7: [0, 4, 7, 10], m7: [0, 3, 7, 10], s: [0, 5, 7] },
   k = {
    title: {
     bpm: 96,
     key: 60,
     sc: y,
     prog: [
      [0, "M"],
      [9, "m"],
      [5, "M"],
      [7, "M"],
     ],
     lead: "triangle",
     pad: "sawtooth",
     arp: 1,
     drum: 1,
     motif: [0, 2, 4, 7, 6, 4, 5, 4],
    },
    school: {
     bpm: 72,
     key: 57,
     sc: b,
     prog: [
      [0, "m"],
      [8, "M"],
      [3, "M"],
      [10, "M"],
     ],
     lead: "sine",
     pad: "triangle",
     arp: 0,
     drum: 0,
     motif: [4, 3, 2, 0, 1, 2, 0, -1],
     box: 1,
    },
    forest: {
     bpm: 84,
     key: 65,
     sc: y,
     prog: [
      [0, "M"],
      [5, "M"],
      [9, "m"],
      [7, "M"],
     ],
     lead: "sine",
     pad: "triangle",
     arp: 1,
     drum: 1,
     motif: [0, 1, 2, 4, 4, 2, 1, 2],
     bell: 1,
    },
    village: {
     bpm: 92,
     key: 67,
     sc: y,
     prog: [
      [0, "M"],
      [7, "M"],
      [9, "m"],
      [5, "M"],
     ],
     lead: "triangle",
     pad: "triangle",
     arp: 1,
     drum: 1,
     motif: [4, 2, 4, 5, 7, 5, 4, 2],
    },
    cave: {
     bpm: 76,
     key: 62,
     sc: b,
     prog: [
      [0, "m"],
      [10, "M"],
      [8, "M"],
      [7, "M"],
     ],
     lead: "sine",
     pad: "sawtooth",
     arp: 1,
     drum: 0,
     motif: [0, 2, 3, 2, 4, 3, 2, 0],
     lpf: 1400,
    },
    plain: {
     bpm: 88,
     key: 62,
     sc: y,
     prog: [
      [0, "M"],
      [5, "M"],
      [7, "M"],
      [5, "M"],
     ],
     lead: "triangle",
     pad: "triangle",
     arp: 1,
     drum: 1,
     motif: [0, 2, 4, 2, 5, 4, 2, 0],
    },
    city: {
     bpm: 112,
     key: 62,
     sc: y,
     prog: [
      [0, "M"],
      [7, "M"],
      [5, "M"],
      [7, "7"],
     ],
     lead: "square",
     pad: "sawtooth",
     arp: 1,
     drum: 2,
     motif: [0, 0, 4, 4, 5, 4, 2, 0],
    },
    mine: {
     bpm: 76,
     key: 50,
     sc: b,
     prog: [
      [0, "m"],
      [0, "m"],
      [8, "M"],
      [7, "M"],
     ],
     lead: "sine",
     pad: "sawtooth",
     arp: 0,
     drum: 1,
     motif: [0, -1, 0, 2, 0, -2, -1, 0],
     lpf: 1200,
    },
    volt: {
     bpm: 100,
     key: 62,
     sc: y,
     prog: [
      [0, "M"],
      [9, "m"],
      [5, "M"],
      [7, "M"],
     ],
     lead: "triangle",
     pad: "triangle",
     arp: 1,
     drum: 1,
     motif: [0, 2, 4, 7, 6, 4, 2, 4],
     box: 1,
    },
    twin: {
     bpm: 84,
     key: 62,
     sc: b,
     prog: [
      [0, "m"],
      [10, "M"],
      [8, "M"],
      [7, "M"],
     ],
     lead: "triangle",
     pad: "sawtooth",
     arp: 1,
     drum: 1,
     motif: [4, 2, 0, 2, 4, 5, 4, 2],
    },
    home: {
     bpm: 92,
     key: 65,
     sc: y,
     prog: [
      [0, "M"],
      [5, "M"],
      [2, "m"],
      [7, "M"],
     ],
     lead: "triangle",
     pad: "triangle",
     arp: 1,
     drum: 1,
     motif: [2, 4, 5, 4, 2, 0, 1, 2],
     box: 1,
    },
    finale: {
     bpm: 96,
     key: 57,
     sc: b,
     prog: [
      [0, "m"],
      [8, "M"],
      [10, "M"],
      [7, "M"],
     ],
     lead: "sawtooth",
     pad: "sawtooth",
     arp: 1,
     drum: 2,
     motif: [0, 0, 4, 3, 2, 3, 4, 7],
    },
    port: {
     bpm: 88,
     key: 57,
     sc: b,
     prog: [
      [0, "m"],
      [5, "m"],
      [10, "M"],
      [7, "M"],
     ],
     lead: "triangle",
     pad: "sawtooth",
     arp: 1,
     drum: 1,
     motif: [0, 2, 4, 3, 2, 0, -1, 0],
     fog: 1,
    },
    sad: {
     bpm: 60,
     key: 57,
     sc: b,
     prog: [
      [0, "m"],
      [8, "M"],
      [5, "m"],
      [7, "M"],
     ],
     lead: "sine",
     pad: "triangle",
     arp: 0,
     drum: 0,
     motif: [4, 3, 2, 1, 0, -1, 0, -3],
    },
    hope: {
     bpm: 84,
     key: 60,
     sc: y,
     prog: [
      [0, "M"],
      [5, "M"],
      [9, "m"],
      [7, "M"],
     ],
     lead: "triangle",
     pad: "sawtooth",
     arp: 1,
     drum: 1,
     motif: [0, 1, 2, 3, 4, 4, 5, 7],
    },
    memory: {
     bpm: 70,
     key: 64,
     sc: b,
     prog: [
      [0, "m"],
      [5, "m"],
      [8, "M"],
      [7, "M"],
     ],
     lead: "sine",
     pad: "triangle",
     arp: 1,
     drum: 0,
     motif: [0, 2, 4, 2, 3, 1, 2, 0],
     box: 1,
    },
    tense: {
     bpm: 120,
     key: 52,
     sc: b,
     prog: [
      [0, "m"],
      [0, "m"],
      [1, "M"],
      [0, "m"],
     ],
     lead: "square",
     pad: "sawtooth",
     arp: 1,
     drum: 2,
     motif: [0, 0, 1, 0, 0, 0, 1, 2],
    },
    comic: {
     bpm: 126,
     key: 65,
     sc: y,
     prog: [
      [0, "M"],
      [7, "7"],
      [0, "M"],
      [7, "7"],
     ],
     lead: "square",
     pad: "triangle",
     arp: 0,
     drum: 1,
     motif: [0, 4, 2, 4, 0, 4, 7, 4],
    },
   },
   $ = {
    ying: [0, 2, 4, 5, 7],
    jing: [0, 2, 4, 2, 0, -2, -4, -2],
    lan: [0, 2, 4, 6, 4, 2, 4, 6],
    ember: [-1, -2, -3, -4, -5],
    core: [0, 4, 7, 12],
   };
  function M() {
   if (i) return ("suspended" === i.state && i.resume(), !0);
   const t = window.AudioContext || window.webkitAudioContext;
   return !!t && (x(new t(), Settings.music ? 0.42 : 0, Settings.sfx ? 0.8 : 0), setTimeout(N, 1500), D(), !0);
  }
  function x(l, c, d) {
   i = l;
   const f = i.createDynamicsCompressor();
   ((f.threshold.value = -14),
    (f.ratio.value = 4),
    f.connect(i.destination),
    (t = i.createGain()),
    (t.gain.value = 0.9),
    t.connect(f),
    (o = i.createBiquadFilter()),
    (o.type = "lowpass"),
    (o.frequency.value = 18e3),
    o.connect(t),
    (e = i.createGain()),
    (e.gain.value = c),
    e.connect(o),
    (a = i.createGain()),
    (a.gain.value = d),
    a.connect(t),
    (s = i.createConvolver()));
   const p = Math.floor(1.6 * i.sampleRate),
    h = i.createBuffer(2, p, i.sampleRate);
   for (let t = 0; t < 2; t++) {
    const e = h.getChannelData(t);
    for (let t = 0; t < p; t++) e[t] = (2 * Math.random() - 1) * Math.pow(1 - t / p, 3);
   }
   s.buffer = h;
   const m = i.createGain();
   ((m.gain.value = 0.25), s.connect(m), m.connect(o), (n = i.createDelay(1)), (n.delayTime.value = 0.105));
   const u = i.createGain();
   u.gain.value = 0.34;
   const g = i.createBiquadFilter();
   ((g.type = "lowpass"), (g.frequency.value = 2600));
   const y = i.createGain();
   return (
    (y.gain.value = 0.32),
    a.connect(n),
    n.connect(g),
    g.connect(u),
    u.connect(n),
    g.connect(y),
    y.connect(t),
    (r = {}),
    [0.125, 0.25, 0.5].forEach((t) => {
     const e = new Float32Array(40),
      a = new Float32Array(40);
     for (let s = 1; s < 40; s++)
      ((e[s] = (2 / (s * Math.PI)) * Math.sin(2 * Math.PI * s * t)),
       (a[s] = (2 / (s * Math.PI)) * (1 - Math.cos(2 * Math.PI * s * t))));
     r[t] = i.createPeriodicWave(e, a);
    }),
    !0
   );
  }
  function v(t, e, a, s, o, n) {
   (t.gain.setValueAtTime(1e-4, e),
    t.gain.exponentialRampToValueAtTime(s, e + a),
    t.gain.setValueAtTime(s, e + Math.max(a, o)),
    t.gain.exponentialRampToValueAtTime(1e-4, e + Math.max(a, o) + n));
  }
  function L(t, e, a, o, n, l, c) {
   c = c || {};
   const d = i.createGain(),
    f = i.createOscillator(),
    p = { p12: 0.125, p25: 0.25, p50: 0.5 }[e];
   if ((p && r[p] ? f.setPeriodicWave(r[p]) : (f.type = p ? "square" : e), f.frequency.setValueAtTime(a, o), c.vib)) {
    const t = i.createOscillator(),
     e = i.createGain();
    ((t.frequency.value = 5.5),
     (e.gain.value = 0.012 * a),
     t.connect(e),
     e.connect(f.frequency),
     t.start(o + 0.12),
     t.stop(o + n + 0.4));
   }
   (c.detune && (f.detune.value = c.detune),
    c.slide && f.frequency.exponentialRampToValueAtTime(Math.max(30, c.slide), o + n));
   let h = f;
   if (c.lpf) {
    const t = i.createBiquadFilter();
    ((t.type = "lowpass"), (t.frequency.value = c.lpf), f.connect(t), (h = t));
   }
   (h.connect(d),
    d.connect(t),
    c.wet && d.connect(s),
    v(d, o, c.a || 0.01, l, n, c.r || 0.12),
    f.start(o),
    f.stop(o + n + (c.r || 0.12) + 0.05));
  }
  function E(t, e, a, s, o, n) {
   n = n || {};
   const r = i.createBuffer(1, Math.floor(i.sampleRate * a), i.sampleRate),
    l = r.getChannelData(0);
   let c = 0,
    d = 0;
   const f = n.crush || 1;
   for (let t = 0; t < l.length; t++) (c-- <= 0 && ((d = 2 * Math.random() - 1), (c = f)), (l[t] = d));
   const p = i.createBufferSource();
   p.buffer = r;
   const h = i.createBiquadFilter();
   ((h.type = n.band ? "bandpass" : n.low ? "lowpass" : "highpass"),
    h.frequency.setValueAtTime(n.band || n.low || o || 6e3, e),
    n.band && (h.Q.value = n.q || 1.4),
    n.sweep && h.frequency.exponentialRampToValueAtTime(n.sweep, e + a));
   const m = i.createGain();
   (p.connect(h),
    h.connect(m),
    m.connect(t),
    v(m, e, n.a || 0.002, s, a * (n.hold || 0.3), a * (1 - (n.hold || 0.3))),
    p.start(e));
  }
  function T(t, e, a) {
   const s = Math.floor(a / 7);
   return e + t[((a % 7) + 7) % 7] + 12 * s;
  }
  function G() {
   if (!c) return;
   const t = "explore" !== d,
    e = "boss" === d;
   c.bpm;
   for (; p < i.currentTime + 0.12;) S();
  }
  function S() {
   const t = c,
    a = "explore" !== d,
    s = "boss" === d,
    o = 60 / (t.bpm * (a ? 1.18 : 1) * (s ? 1.06 : 1)) / 4;
   {
    const n = p,
     i = Math.floor(f / 16),
     r = f % 16,
     l = t.prog[i % t.prog.length],
     c = s ? t.key - 3 : t.key,
     d = c + l[0],
     h = w[l[1]].map((t) => d + t),
     m = a ? 2 : t.drum;
    (0 === r &&
     h.forEach((a) =>
      L(e, t.pad, g(a), n, 15 * o, "sawtooth" === t.pad ? 0.035 : 0.06, {
       a: 0.25,
       r: 0.4,
       lpf: t.lpf || 1600,
       wet: 1,
      }),
     ),
     (0 === r || 8 === r || (a && (4 === r || 12 === r))) &&
      L(e, a ? "sawtooth" : "triangle", g(d - 24), n, 3 * o, 0.22, { lpf: 700 }),
     (t.arp || a) &&
      r % 2 == 0 &&
      L(e, t.box ? "sine" : "square", g(h[(r / 2) % h.length] + 12), n, 1.5 * o, t.box ? 0.08 : 0.035, {
       lpf: 3e3,
       wet: t.box,
      }),
     m >= 1 &&
      ((0 === r || (m >= 2 && 8 === r) || (s && 10 === r)) &&
       (function (t, a) {
        L(e, "sine", 140, t, 0.12, 0.7 * a, { slide: 45, r: 0.08 });
       })(n, 1),
      (4 !== r && 12 !== r) ||
       (function (t, a) {
        (E(e, t, 0.16, 0.28 * a, 1800), L(e, "triangle", 190, t, 0.05, 0.15 * a));
       })(n, m >= 2 ? 1 : 0.6)),
     m >= 1 &&
      r % 2 == 0 &&
      (function (t, a) {
       E(e, t, 0.05, 0.12 * a, 7e3);
      })(n, m >= 2 ? 1 : 0.6));
    const u = Math.floor(i / 2) % 4;
    if (r % 2 == 0 && (a || 3 !== u)) {
     const s = ((i % 2) * 8 + r / 2) % t.motif.length,
      l = t.motif[s] + (1 === u ? 2 : 0);
     (r % 4 == 2 && !a && Math.random() < 0.35) ||
      L(e, t.lead, g(T(t.sc, c + 12, l) + (t.bell ? 12 : 0)), n, 1.7 * o, a ? 0.07 : 0.09, {
       a: 0.02,
       r: 0.18,
       wet: 1,
       lpf: 5e3,
      });
    }
    ((p += o), f++);
   }
  }
  function C(t, a) {
   M() &&
    ((a = a || "explore"),
    (h === t && d === a && (l || R || q)) ||
     ((h = t),
     (d = a),
     (c = k[t] || k.title),
     (f = 0),
     (p = i.currentTime + 0.08),
     (u = c.fog ? 1500 : 18e3),
     Q(),
     P(),
     B(t + "_" + a)
      ? (l && (clearInterval(l), (l = null)),
        (function (t, a) {
         const s = t + "_" + a;
         if (!B(s)) return;
         ((q = !0),
          (function (t) {
           if (window.Assets && Assets.has("music", t))
            return Assets.audio(i, "music/" + t + ".m4a").then((e) => [e, Assets.man.loops[t]]);
           z[t] ||
            (z[t] = fetch(O + t + "." + (j._ext || "m4a") + (j._v ? "?v=" + j._v : ""))
             .then((t) => (t.ok ? t.arrayBuffer() : null))
             .then((t) => (t ? new Promise((e, a) => i.decodeAudioData(t, e, a)) : null))
             .catch(() => null));
           return z[t].then((e) => [e, j[t]]);
          })(s).then(([s, o]) => {
           if (h !== t || d !== a) return;
           if (((q = !1), !s)) return void (!l && c && (l = setInterval(G, 25)));
           (l && (clearInterval(l), (l = null)), P());
           const n = o && "object" == typeof o,
            r = n ? 0 : o || s.duration / 2;
           ((H = i.createGain()),
            (H.gain.value = 0),
            H.connect(e),
            H.gain.setTargetAtTime(n ? 0.85 : 1, i.currentTime, n ? 0.25 : 0.15),
            (R = i.createBufferSource()),
            (R.buffer = s),
            (R.loop = !0),
            n
             ? ((R.loopStart = o.s), (R.loopEnd = Math.min(o.e, s.duration)))
             : ((R.loopStart = 0.5 * r), (R.loopEnd = 1.5 * r)),
            R.connect(H),
            R.start(i.currentTime + 0.02, 0));
          }));
        })(t, a))
      : l || (l = setInterval(G, 25))));
  }
  let R = null,
   H = null;
  function P() {
   if (R) {
    const t = R,
     e = H;
    try {
     (e.gain.setTargetAtTime(0, i.currentTime, 0.35), t.stop(i.currentTime + 1.6));
    } catch (t) {}
    R = null;
   }
  }
  let j = null,
   O = "music/",
   I = !1,
   q = !1;
  const _ = () => "http:" === location.protocol || "https:" === location.protocol;
  function D() {
   if (I || !_() || (window.Assets && Assets.on())) return;
   I = !0;
   const t = (t) =>
    fetch(t + "loops.json", { cache: "no-cache" })
     .then((t) => (t.ok ? t.json() : null))
     .then((e) => (e ? [t, e] : null))
     .catch(() => null);
   t("music/")
    .then((e) => e || t("assets/music/"))
    .then((t) => {
     if (t) {
      [O, j] = t;
      if (h && !R) {
       const t = h;
       ((h = ""), C(t, d));
      }
     }
    });
  }
  function B(t) {
   return (D(), !!((window.Assets && Assets.has("music", t)) || (j && j[t])));
  }
  const z = {};
  function A() {
   ((c = null), (h = ""), (q = !1), l && (clearInterval(l), (l = null)), P());
  }
  const Z = {};
  function N() {
   window.Assets &&
    Assets.on() &&
    i &&
    (Assets.man.sfx || []).forEach((t) =>
     Assets.audio(i, "sfx/" + t + ".m4a").then((e) => {
      e && (Z[t] = e);
     }),
    );
  }
  function Q() {
   o && o.frequency.setTargetAtTime(u, i.currentTime, 0.4);
  }
  const V = (t) => g(t),
   F = (t, e, s, o, n, i, r) => e.forEach((e, l) => L(a, o, V(e), t + l * s, n, i, r)),
   W = {
    tick: (t) => L(a, "p12", 1480, t, 0.012, 0.035, { r: 0.02 }),
    cursor: (t) => L(a, "p12", 1976, t, 0.018, 0.09, { r: 0.03 }),
    click: (t) => {
     (L(a, "p25", 1319, t, 0.03, 0.1, { r: 0.03 }), L(a, "p25", 1976, t + 0.035, 0.04, 0.1, { r: 0.05 }));
    },
    cancel: (t) => {
     (L(a, "p25", 1319, t, 0.03, 0.09), L(a, "p25", 880, t + 0.04, 0.05, 0.09));
    },
    buzz: (t) => {
     (L(a, "p50", 165, t, 0.16, 0.08), L(a, "p50", 172, t, 0.16, 0.08));
    },
    step: (t) => E(a, t, 0.03, 0.03, 0, { low: 900, crush: 3 }),
    dash: (t) => E(a, t, 0.22, 0.14, 0, { band: 600, sweep: 4e3, crush: 2, hold: 0.2 }),
    hit: (t) => {
     (E(a, t, 0.14, 0.34, 0, { band: 1400, q: 0.8, crush: 2 }), L(a, "p50", 190, t, 0.09, 0.2, { slide: 55 }));
    },
    weak: (t) => {
     (E(a, t, 0.16, 0.36, 0, { band: 2400, q: 0.7, crush: 2 }),
      L(a, "p25", 1568, t, 0.1, 0.12, { slide: 880 }),
      L(a, "triangle", 2093, t + 0.06, 0.25, 0.14, { r: 0.3 }));
    },
    crit: (t) => F(t, [88, 91, 96], 0.045, "p12", 0.06, 0.1, { r: 0.12 }),
    null: (t) => {
     (L(a, "triangle", 150, t, 0.14, 0.32, { slide: 70 }), E(a, t, 0.06, 0.08, 0, { low: 500, crush: 4 }));
    },
    hurt: (t) => {
     (L(a, "p25", 330, t, 0.16, 0.14, { slide: 100 }), E(a, t, 0.12, 0.22, 0, { low: 1400, crush: 3 }));
    },
    die: (t) => {
     (E(a, t, 0.7, 0.26, 0, { band: 3200, sweep: 180, q: 2, crush: 2, hold: 0.15 }),
      L(a, "p12", 880, t, 0.6, 0.07, { slide: 90 }));
    },
    beam: (t) => {
     (L(a, "p12", 420, t, 0.3, 0.1, { slide: 2600 }),
      F(t + 0.2, [84, 88, 91, 96, 100], 0.035, "triangle", 0.08, 0.1, { r: 0.15 }));
    },
    magic: (t) => F(t, [72, 76, 79, 84, 88, 91], 0.04, "p25", 0.07, 0.07, { r: 0.12 }),
    summon: (t) => {
     ([60, 67, 72, 76].forEach((e) => L(a, "triangle", V(e), t, 0.7, 0.07, { a: 0.25, r: 0.4, vib: 1 })),
      F(t + 0.3, [84, 91, 96], 0.07, "p12", 0.1, 0.07));
    },
    charge: (t) => {
     (E(a, t, 0.7, 0.16, 0, { band: 300, sweep: 3e3, q: 3, crush: 2, a: 0.3, hold: 0.6 }),
      L(a, "p50", 110, t, 0.7, 0.07, { slide: 330, vib: 1 }));
    },
    heal: (t) => {
     (F(t, [76, 79, 84, 88, 91, 96], 0.055, "triangle", 0.14, 0.11, { r: 0.25 }),
      F(t + 0.02, [76, 79, 84, 88, 91, 96], 0.055, "triangle", 0.14, 0.05, { detune: 14 }));
    },
    right: (t) => {
     (F(t, [88, 91, 96], 0.07, "p25", 0.07, 0.1, { r: 0.2 }),
      L(a, "triangle", V(100), t + 0.21, 0.25, 0.1, { r: 0.3 }));
    },
    wrong: (t) => {
     (L(a, "p50", V(57), t, 0.14, 0.09), L(a, "p50", V(56), t + 0.16, 0.26, 0.09, { slide: V(50) }));
    },
    coin: (t) => {
     (L(a, "p25", V(83), t, 0.05, 0.1), L(a, "p25", V(88), t + 0.06, 0.18, 0.1, { r: 0.2 }));
    },
    lvup: (t) => {
     (F(t, [72, 76, 79, 83, 86], 0.06, "p25", 0.08, 0.1),
      [84, 88, 91].forEach((e) => L(a, "triangle", V(e), t + 0.32, 0.45, 0.08, { r: 0.4, vib: 1 })));
    },
    win: (t) => K(t),
    lose: (t) => F(t, [67, 63, 60, 55], 0.22, "triangle", 0.3, 0.13, { r: 0.4, vib: 1 }),
    door: (t) => {
     (E(a, t, 0.18, 0.15, 0, { low: 700, crush: 3 }), L(a, "p50", 140, t, 0.1, 0.08, { slide: 90 }));
    },
    off: (t) => {
     (L(a, "p25", 1200, t, 0.03, 0.1), L(a, "triangle", 300, t + 0.04, 0.12, 0.12, { slide: 150 }));
    },
    run: (t) => [0, 0.07, 0.14, 0.21].forEach((e) => E(a, t + e, 0.04, 0.12, 0, { band: 900, crush: 2 })),
    save: (t) => F(t, [79, 84, 88, 91, 96], 0.08, "triangle", 0.18, 0.1, { r: 0.3 }),
    menu: (t) => {
     L(a, "p12", 880, t, 0.05, 0.07, { slide: 1760 });
    },
    encounter: (t) => {
     (E(a, t, 0.5, 0.25, 0, { band: 400, sweep: 5e3, q: 1.5, crush: 2, hold: 0.4 }),
      F(t + 0.05, [96, 91, 88, 84, 79, 76, 72, 67], 0.045, "p25", 0.06, 0.08),
      L(a, "p50", 220, t + 0.42, 0.4, 0.1, { slide: 55 }));
    },
    encounterBoss: (t) => {
     (E(a, t, 0.9, 0.3, 0, { band: 200, sweep: 3e3, q: 2, crush: 3, hold: 0.5 }),
      [48, 49, 48, 49].forEach((e, s) => L(a, "p50", V(e), t + 0.18 * s, 0.16, 0.13)),
      L(a, "sawtooth", 110, t + 0.75, 0.5, 0.12, { slide: 40, lpf: 900 }));
    },
   };
  function K(t) {
   const e = 0.105;
   ([
    [67, 0, 1],
    [72, 1, 1],
    [76, 2, 1],
    [79, 3, 3],
    [77, 6, 1],
    [79, 7, 1],
    [81, 8, 2],
    [84, 10, 9],
   ].forEach(([s, o, n]) => {
    (L(a, "p25", V(s), t + o * e, n * e, 0.11, { r: 0.12, vib: n > 2 }),
     L(a, "sawtooth", V(s), t + o * e, n * e, 0.045, { r: 0.12, lpf: 2400 }));
   }),
    [
     [64, 0, 3],
     [67, 3, 3],
     [72, 6, 2],
     [69, 8, 2],
     [76, 10, 9],
    ].forEach(([s, o, n]) => L(a, "p12", V(s), t + o * e, n * e, 0.06, { r: 0.1 })),
    [
     [48, 0, 6],
     [53, 6, 4],
     [48, 10, 9],
    ].forEach(([s, o, n]) => L(a, "triangle", V(s), t + o * e, n * e, 0.18, { r: 0.1 })),
    [0, 3, 6, 8, 10].forEach((s) => E(a, t + s * e, 0.08, 0.1, 0, { band: 5e3, crush: 2 })));
  }
  return (
   (W.weakhit = W.weak),
   {
    renderOffline: async function (l, h, m) {
     const u = {
       ctx: i,
       master: t,
       musicBus: e,
       sfxBus: a,
       rev: s,
       lp: o,
       echo: n,
       PW: r,
       song: c,
       phase: d,
       step: f,
       nextT: p,
      },
      g = 44100;
     let y,
      b = 0;
     try {
      if ("music" === l) {
       const t = k[h],
        e = "explore" !== m,
        a = "boss" === m;
       b = 128 * (60 / (t.bpm * (e ? 1.18 : 1) * (a ? 1.06 : 1)) / 4);
       const s = 3,
        n = new OfflineAudioContext(2, Math.ceil((b + s) * g), g);
       (x(n, 0.42, 0), t.fog && (o.frequency.value = 18e3), (c = t), (d = m), (f = 0), (p = 0));
       for (let t = 0; t < 128; t++) S();
       const i = await n.startRendering(),
        r = Math.round(b * g);
       y = {
        sr: g,
        ch: [0, 1].map((t) => {
         const e = i.getChannelData(t),
          a = new Float32Array(2 * r);
         for (let t = 0; t < r; t++) {
          const s = e[t] + (t + r < e.length ? e[t + r] : 0);
          ((a[t] = s), (a[t + r] = s));
         }
         return a;
        }),
       };
      } else {
       const t = new OfflineAudioContext(2, 3 * g, g);
       (x(t, 0, 0.8), "win" === h ? K(0.01) : W[h](0.01));
       const e = await t.startRendering(),
        a = e.getChannelData(0),
        s = e.getChannelData(1);
       let o = a.length - 1;
       for (; o > 0 && Math.abs(a[o]) < 8e-4 && Math.abs(s[o]) < 8e-4;) o--;
       ((o = Math.min(a.length, o + 2205)), (y = { sr: g, ch: [a.slice(0, o), s.slice(0, o)] }));
      }
     } finally {
      ({
       ctx: i,
       master: t,
       musicBus: e,
       sfxBus: a,
       rev: s,
       lp: o,
       echo: n,
       PW: r,
       song: c,
       phase: d,
       step: f,
       nextT: p,
      } = u);
     }
     return { buf: y, loop: b };
    },
    SONG_KEYS: Object.keys(k),
    SFX_KEYS: Object.keys(W).filter((t) => "weakhit" !== t),
    init: M,
    play: C,
    stop: A,
    sfx: function (e) {
     if (!M() || !Settings.sfx) return;
     const a = Z["weakhit" === e ? "weak" : e];
     if (a) {
      const e = i.createBufferSource();
      e.buffer = a;
      const s = i.createGain();
      return ((s.gain.value = 1), e.connect(s), s.connect(t), void e.start(i.currentTime + 0.005));
     }
     const s = W[e];
     s && s(i.currentTime + 0.01);
    },
    fanfare: function () {
     M() && (A(), Settings.sfx && K(i.currentTime + 0.05));
    },
    motif: function (t) {
     if (!M()) return;
     const a = $[t];
     if (!a) return;
     const s = i.currentTime + 0.05;
     a.forEach((t, a) => L(e, "triangle", g(T(y, 72, t)), s + 0.16 * a, 0.22, 0.1, { wet: 1 }));
    },
    setDuck: function (t) {
     i && ((m = t ? 0.35 : 1), e.gain.setTargetAtTime((Settings.music ? 0.42 : 0) * m, i.currentTime, 0.15));
    },
    setFog: function (t) {
     i && ((u = c && c.fog ? 900 + 15e3 * (1 - t) : 18e3), Q());
    },
    applySettings: function () {
     i && ((e.gain.value = (Settings.music ? 0.42 : 0) * m), (a.gain.value = Settings.sfx ? 0.8 : 0));
    },
    get key() {
     return h;
    },
    get playing() {
     return R ? { name: h + "_" + d, loopStart: R.loopStart, loopEnd: R.loopEnd, dur: R.buffer.duration } : null;
    },
    get synth() {
     return !!l;
    },
   }
  );
 })();

// ===== 美術素材：依類別打包（assets/art/*.pack、assets/story/*.pack），一次下載一整類 =====
// 打包模式：assets/manifest.json 記錄每一包裡每張圖的位置；載入後切成 blob 網址給 <img> 使用。
// 舊模式（單張圖檔或內嵌 data URL）仍保留給本機測試。
const ASSET = (() => {
 const BLANK = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";
 const blob = {},
  loading = {},
  where = {};
 let man = null,
  base = "";
 const packOfStory = (key) => {
  const k = String(key || "");
  if (/^pro/.test(k)) return "story/prologue";
  if (/^epi/.test(k)) return "story/epilogue";
  const m = k.match(/^c(\d)/);
  return m ? "story/chapter" + m[1] : null;
 };
 // 下載失敗先自動再試一次
 const grab = (u, o) => fetch(u, o).then((r) => (r.ok ? r : Promise.reject(new Error(r.status)))).catch(() => sleep(900).then(() => fetch(u, o)));
 const done = {};
 function load(pid, prog) {
  if (!man || !man.packs[pid]) return Promise.resolve();
  if (loading[pid]) return loading[pid];
  const pk = man.packs[pid];
  return (loading[pid] = grab(base + pk.f + "?v=" + man.v)
   .then(async (r) => {
    if (!r.ok || /text\/html/.test(r.headers.get("content-type") || "")) throw new Error(r.status);
    if (!prog || !r.body || !r.headers.get("content-length")) return r.arrayBuffer();
    const total = +r.headers.get("content-length"),
     rd = r.body.getReader(),
     buf = new Uint8Array(total);
    let got = 0;
    for (;;) {
     const { done, value } = await rd.read();
     if (done) break;
     (buf.set(value, got), (got += value.length), prog(got / total));
    }
    return buf.buffer;
   })
   .then((buf) => {
    for (const [k, v] of Object.entries(pk.n)) blob[k] = URL.createObjectURL(new Blob([new Uint8Array(buf, v[0], v[1])], { type: "image/webp" }));
   })
   .catch((e) => {
    // 沒有素材包（例如只放了單張圖的網站）：改讀同名的單張 .webp
    console.warn("素材包無法下載，改讀單張圖", pid, e);
    for (const k of Object.keys(pk.n)) blob[k] = base + k + ".webp";
   })
   .then(() => (done[pid] = 1)));
 }
 async function loadMany(pids, title) {
  pids = pids.filter((p) => man && man.packs[p] && !done[p]);
  if (!pids.length) return;
  Loader.open(title, "正在下載圖片…");
  const frac = {},
   size = pids.reduce((a, p) => a + man.packs[p].z, 0),
   upd = () => Loader.set(pids.reduce((a, p) => a + (frac[p] || 0) * man.packs[p].z, 0) / size, title, "正在下載圖片…");
  await Promise.all(pids.map((p) => load(p, (f) => ((frac[p] = f), upd())).then(() => ((frac[p] = 1), upd()))));
  await Loader.close();
 }
 const A = {
  get packed() {
   return !!man;
  },
  has: (k) => !!(window.ART_MAN && window.ART_MAN[k]),
  url: (path) => (window.ART_DATA && window.ART_DATA[path]) || (man ? blob[path] || BLANK : (window.ART_BASE || "") + path + ".webp"),
  art: (k) => A.url("art/" + k),
  img: (k, cls, extra) => `<img class="artimg ${cls || ""}" src="${A.art(k)}" alt="" draggable="false" ${extra || ""}>`,
  // 開機：讀清單，下載所有「美術」類素材包（人物、怪物、迷思怪、精靈、物品）
  async boot(b) {
   base = b || "";
   try {
    const r = await fetch(base + "assets/manifest.json", { cache: "no-cache" });
    if (!r.ok) throw new Error(r.status);
    man = await r.json();
   } catch (e) {
    console.warn("沒有素材清單，改用單張圖檔", e);
    man = null;
    return !1;
   }
   const am = {};
   for (const [pid, pk] of Object.entries(man.packs))
    for (const [k, v] of Object.entries(pk.n)) ((where[k] = pid), k.startsWith("art/") && (am[k.slice(4)] = [v[2], v[3]]));
   window.ART_MAN = am;
   await loadMany(
    Object.keys(man.packs).filter((p) => p.startsWith("art/")),
    "載入人物與怪物圖鑑",
   );
   return !0;
  },
  // 劇情需要的那一章分鏡包（還沒下載就先下載）
  story: (key) => {
   const p = packOfStory(key);
   return p ? loadMany([p], "載入劇情分鏡") : Promise.resolve();
  },
  storyReady: (key) => {
   const p = packOfStory(key);
   return !p || !man || !man.packs[p] || !!done[p];
  },
  // 某一張圖所在的素材包（通常早就下載好了，沒有的話補下載）
  ensure: (path) => (man && where[path] && !done[where[path]] ? loadMany([where[path]], "載入劇情分鏡") : Promise.resolve()),
  // 背景先下載某一章的分鏡包
  prefetchChapter: (ch) => man && load(ch === 0 ? "story/prologue" : ch >= 6 ? "story/epilogue" : "story/chapter" + ch),
 };
 return A;
})();
