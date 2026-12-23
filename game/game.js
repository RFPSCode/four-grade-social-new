window.YG_MPX=window.YG_MPX||{};

// ==== core/00_core.js ====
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
   let i = 0,
    r = null;
   const l = setTimeout(() => {
    r = (function (t) {
     const e = document.createElement("div");
     return (
      (e.className = "assetLoad"),
      (e.innerHTML = `<div class="al-box"><div class="al-spin">✦</div><b>${t || "載入中"}</b><div class="muted">正在下載這裡需要的角色、怪物和音樂…</div><div class="al-bar"><i></i></div></div>`),
      document.body.appendChild(e),
      e
     );
    })(s);
   }, 150);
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
      (i++, r && (r.querySelector("i").style.width = Math.round((i / n.length) * 100) + "%"));
     }),
    ),
   ),
    clearTimeout(l),
    r &&
     ((r.querySelector("i").style.width = "100%"),
     await new Promise((t) => setTimeout(t, 180)),
     r.classList.add("out"),
     setTimeout(() => r.remove(), 300)));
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
 function overlay(title) {
  const e = document.createElement("div");
  e.className = "assetLoad";
  e.innerHTML = `<div class="al-box"><div class="al-spin">✦</div><b>${title || "載入中"}</b><div class="muted">正在下載圖片…</div><div class="al-bar"><i></i></div></div>`;
  document.body.appendChild(e);
  return e;
 }
 function load(pid, prog) {
  if (!man || !man.packs[pid]) return Promise.resolve();
  if (loading[pid]) return loading[pid];
  const pk = man.packs[pid];
  return (loading[pid] = fetch(base + pk.f + "?v=" + man.v)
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
   }));
 }
 async function loadMany(pids, title) {
  pids = pids.filter((p) => man && man.packs[p] && !blob[Object.keys(man.packs[p].n)[0]]);
  if (!pids.length) return;
  let el = null;
  const t = setTimeout(() => (el = overlay(title)), 200),
   frac = {},
   size = pids.reduce((a, p) => a + man.packs[p].z, 0),
   upd = () => el && (el.querySelector("i").style.width = Math.round((100 * pids.reduce((a, p) => a + (frac[p] || 0) * man.packs[p].z, 0)) / size) + "%");
  await Promise.all(pids.map((p) => load(p, (f) => ((frac[p] = f), upd())).then(() => ((frac[p] = 1), upd()))));
  clearTimeout(t);
  el && ((el.querySelector("i").style.width = "100%"), el.classList.add("out"), setTimeout(() => el.remove(), 300));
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
  // 背景先下載某一章的分鏡包
  prefetchChapter: (ch) => man && load(ch === 0 ? "story/prologue" : ch >= 6 ? "story/epilogue" : "story/chapter" + ch),
 };
 return A;
})();


// ==== core/01_voice_trans.js ====
const Voice = (() => {
  let t = [],
   e = null;
  const a = {
   narr: [1, 0.92],
   me_b: [1.25, 1],
   me_g: [1.45, 1],
   ying: [1.7, 1.02],
   jing: [0.95, 0.95],
   lan: [1.35, 1.05],
   elder: [0.8, 0.88],
   kid: [1.6, 1.05],
   ember: [0.5, 0.85],
   tycoon: [0.75, 1.1],
   monk: [0.7, 0.9],
   myth: [1.1, 1],
   npc: [1.1, 1],
   ghost: [0.6, 0.85],
  };
  function s() {
   try {
    ((t = speechSynthesis.getVoices() || []),
     (e =
      t.find((t) => /zh[-_]TW/i.test(t.lang)) ||
      t.find((t) => /zh[-_](HK|Hant)/i.test(t.lang)) ||
      t.find((t) => /^zh/i.test(t.lang)) ||
      null));
   } catch (t) {}
  }
  if ("undefined" != typeof speechSynthesis) {
   s();
   try {
    speechSynthesis.onvoiceschanged = s;
   } catch (t) {}
  }
  function o() {
   try {
    speechSynthesis.cancel();
   } catch (t) {}
   Music.setDuck(!1);
  }
  return {
   say: function (t, s) {
    return new Promise((n) => {
     if (!Settings.voice || "undefined" == typeof speechSynthesis || !t) return n();
     try {
      o();
      const i = new SpeechSynthesisUtterance(
        String(t)
         .replace(/[「」『』]/g, "，")
         .replace(/（.*?）/g, ""),
       ),
       r = a[s] || a.npc;
      ((i.pitch = Math.min(2, r[0])), (i.rate = r[1]), (i.lang = "zh-TW"), e && (i.voice = e));
      let l = !1;
      const c = () => {
       l || ((l = !0), Music.setDuck(!1), n());
      };
      ((i.onend = c),
       (i.onerror = c),
       Music.setDuck(!0),
       speechSynthesis.speak(i),
       setTimeout(c, 1500 + 320 * t.length));
     } catch (t) {
      n();
     }
    });
   },
   stop: o,
  };
 })();
const Trans = (() => {
  let t = null,
   e = null,
   a = 0,
   s = 0,
   o = 0;
  const n = (t) => {
   const e = 43758.5453 * Math.sin(127.1 * t + 311.7);
   return e - Math.floor(e);
  };
  const i = () => Math.hypot(a, s),
   r = {
    fade: {
     color: "#000",
     draw(t) {
      ((e.fillStyle = `rgba(0,0,0,${t})`), e.fillRect(0, 0, a, s));
     },
    },
    iris: {
     color: "#06060c",
     draw(t, o) {
      const n = Math.max(0, (1 - t) * i() * 0.62);
      if (
       ((e.fillStyle = "#06060c"),
       e.beginPath(),
       e.rect(0, 0, a, s),
       e.moveTo(a / 2 + n, s / 2),
       e.arc(a / 2, s / 2, n, 0, 2 * Math.PI, !0),
       e.closePath(),
       e.fill("evenodd"),
       n > 2 && t > 0.02)
      ) {
       const o = e.createRadialGradient(a / 2, s / 2, 0.8 * n, a / 2, s / 2, n + 4);
       (o.addColorStop(0, "rgba(255,210,120,0)"),
        o.addColorStop(1, `rgba(255,200,110,${0.55 * Math.sin(t * Math.PI)})`),
        (e.fillStyle = o),
        e.beginPath(),
        e.arc(a / 2, s / 2, n + 4, 0, 7),
        e.fill());
      }
     },
    },
    leaves: {
     color: "#163a2a",
     draw(t, o) {
      const i = t * (a + 360) - 180;
      ((e.fillStyle = "#163a2a"), e.beginPath(), e.moveTo(-10, -10));
      for (let t = -10; t <= s + 20; t += 24) e.lineTo(i + 40 * Math.sin(0.05 * t + 4 * o), t);
      (e.lineTo(-10, s + 20), e.fill());
      for (let a = 0; a < 46; a++) {
       const r = n(a) * s,
        l = i + 260 * (n(a + 50) - 0.3) + 20 * Math.sin(3 * o + a);
       if (t <= 0 || t >= 1) break;
       (e.save(),
        e.translate(l, r),
        e.rotate(o * (2 + 3 * n(a)) + a),
        (e.fillStyle = ["#4fae5a", "#8ac850", "#e8b84a", "#2f7a42"][a % 4]),
        e.beginPath(),
        e.ellipse(0, 0, 14 + 10 * n(a + 9), 6, 0, 0, 7),
        e.fill(),
        (e.strokeStyle = "#1a3a22"),
        (e.lineWidth = 1.5),
        e.beginPath(),
        e.moveTo(-12, 0),
        e.lineTo(12, 0),
        e.stroke(),
        e.restore());
      }
     },
    },
    sparkle: {
     color: "#2a1840",
     draw(t, o) {
      ((e.fillStyle = `rgba(42,24,64,${t})`), e.fillRect(0, 0, a, s));
      for (let i = 0; i < 70; i++) {
       const r = Math.sin(t * Math.PI) * (0.4 + 0.6 * Math.abs(Math.sin(3 * o + i))),
        l = n(i) * a + 20 * Math.sin(o + i),
        c = n(i + 7) * s - 60 * t * n(i + 3),
        d = e.createRadialGradient(l, c, 0, l, c, 9);
       (d.addColorStop(0, `rgba(240,255,150,${r})`),
        d.addColorStop(1, "rgba(240,255,150,0)"),
        (e.fillStyle = d),
        e.fillRect(l - 9, c - 9, 18, 18));
      }
     },
    },
    wind: {
     color: "#5a5040",
     draw(t, o) {
      const i = t * (a + s) * 1.15;
      ((e.fillStyle = "#5a5040"),
       e.beginPath(),
       e.moveTo(0, 0),
       e.lineTo(i, 0),
       e.lineTo(i - s, s),
       e.lineTo(0, s),
       e.fill(),
       (e.strokeStyle = "rgba(232,214,160,.7)"),
       (e.lineWidth = 3),
       (e.lineCap = "round"));
      for (let t = 0; t < 26; t++) {
       const a = n(t) * s,
        o = i - a + 220 * (n(t + 3) - 0.2),
        r = 60 + 120 * n(t + 1);
       (e.beginPath(), e.moveTo(o, a), e.lineTo(o + r, a - 0.08 * r), e.stroke());
      }
     },
    },
    blinds: {
     color: "#2a2030",
     draw(t) {
      const o = s / 10;
      for (let s = 0; s < 10; s++) {
       const n = o * Math.min(1, Math.max(0, 1.25 * t - 0.025 * s));
       ((e.fillStyle = "#2a2030"),
        e.fillRect(0, s * o, a, n),
        (e.fillStyle = "#ffd25a"),
        e.fillRect(0, s * o + n - 2, a, n > 1 && n < o ? 2 : 0));
      }
     },
    },
    smoke: {
     color: "#4a484e",
     draw(t, o) {
      ((e.fillStyle = `rgba(74,72,78,${Math.max(0, 1.4 * t - 0.4)})`), e.fillRect(0, 0, a, s));
      for (let i = 0; i < 34; i++) {
       const r = n(i) * a,
        l = s - n(i + 4) * s * t * 1.4 + 40,
        c = (80 + 140 * n(i + 2)) * Math.min(1, 1.6 * t);
       if (c <= 0) continue;
       const d = e.createRadialGradient(r, l, 0, r, l, c);
       (d.addColorStop(0, "rgba(96,94,100,.95)"),
        d.addColorStop(1, "rgba(96,94,100,0)"),
        (e.fillStyle = d),
        e.beginPath(),
        e.arc(r + 10 * Math.sin(o + i), l, c, 0, 7),
        e.fill());
      }
     },
    },
    ripple: {
     color: "#14304a",
     draw(t, o) {
      const n = t * i() * 0.6;
      ((e.fillStyle = "#14304a"), e.beginPath(), e.arc(a / 2, 0.55 * s, n, 0, 7), e.fill());
      for (let t = 1; t <= 4; t++) {
       const i = n + 26 * t + ((60 * o) % 26);
       ((e.strokeStyle = `rgba(160,210,255,${0.5 / t})`),
        (e.lineWidth = 3),
        e.beginPath(),
        e.ellipse(a / 2, 0.55 * s, i, 0.9 * i, 0, 0, 7),
        e.stroke());
      }
     },
    },
    swirl: {
     color: "#fff8dc",
     draw(t, o) {
      (e.save(), e.translate(a / 2, s / 2), e.rotate(1.6 * o + 3 * t));
      for (let a = 0; a < 18; a++)
       (e.rotate(Math.PI / 9),
        (e.fillStyle = a % 2 ? `rgba(255,214,90,${0.5 * t})` : `rgba(160,130,255,${0.45 * t})`),
        e.beginPath(),
        e.moveTo(0, 0),
        e.lineTo(i(), -60 - 120 * t),
        e.lineTo(i(), 60 + 120 * t),
        e.fill());
      e.restore();
      const n = e.createRadialGradient(a / 2, s / 2, 0, a / 2, s / 2, 0.6 * i() * t + 1);
      (n.addColorStop(0, `rgba(255,252,230,${Math.min(1, 1.3 * t)})`),
       n.addColorStop(0.7, `rgba(255,240,190,${t})`),
       n.addColorStop(1, `rgba(255,240,190,${t * t})`),
       (e.fillStyle = n),
       e.fillRect(0, 0, a, s));
     },
    },
    burst: {
     color: "#fffbea",
     draw(t, o) {
      (e.save(), e.translate(a / 2, s / 2), e.rotate(0.4 * o), (e.fillStyle = `rgba(255,230,140,${0.6 * t})`));
      for (let t = 0; t < 14; t++)
       (e.rotate((2 * Math.PI) / 14), e.beginPath(), e.moveTo(0, 0), e.lineTo(i(), -40), e.lineTo(i(), 40), e.fill());
      e.restore();
      const n = e.createRadialGradient(a / 2, s / 2, 0, a / 2, s / 2, 0.55 * i());
      (n.addColorStop(0, `rgba(255,255,245,${Math.min(1, 1.5 * t)})`),
       n.addColorStop(1, `rgba(255,248,220,${t * t})`),
       (e.fillStyle = n),
       e.fillRect(0, 0, a, s));
     },
    },
    sepia: {
     color: "#d9c8a4",
     draw(t, o) {
      ((e.fillStyle = `rgba(217,200,164,${t})`), e.fillRect(0, 0, a, s), (e.fillStyle = `rgba(80,60,30,${0.25 * t})`));
      for (let t = 0; t < 160; t++) e.fillRect(n(t + Math.floor(12 * o)) * a, n(3 * t + Math.floor(12 * o)) * s, 2, 2);
      for (let t = 0; t < 3; t++) {
       const i = n(t + Math.floor(8 * o)) * a;
       e.fillRect(i, 0, 1.5, s);
      }
      const r = e.createRadialGradient(a / 2, s / 2, 0.3 * s, a / 2, s / 2, 0.6 * i());
      (r.addColorStop(0, "rgba(60,40,20,0)"),
       r.addColorStop(1, `rgba(60,40,20,${0.6 * t})`),
       (e.fillStyle = r),
       e.fillRect(0, 0, a, s));
     },
    },
    powerdown: {
     color: "#000",
     draw(t) {
      e.fillStyle = "#000";
      const o = Math.min(1, t / 0.6),
       n = Math.max(0, (t - 0.6) / 0.4),
       i = (s / 2) * (1 - o);
      if ((e.fillRect(0, 0, a, s / 2 - i), e.fillRect(0, s / 2 + i, a, s / 2 - i + 1), o >= 1)) {
       e.fillRect(0, 0, a, s);
       const t = a * (1 - n);
       ((e.fillStyle = `rgba(230,240,255,${1 - n})`),
        e.fillRect(a / 2 - t / 2, s / 2 - 2, t, 4),
        (e.shadowColor = "#bfe6ff"),
        (e.shadowBlur = 20),
        e.fillRect(a / 2 - t / 2, s / 2 - 1, t, 2),
        (e.shadowBlur = 0));
      } else
       ((e.fillStyle = `rgba(220,235,255,${0.35 * o})`),
        e.fillRect(0, s / 2 - i, a, 3),
        e.fillRect(0, s / 2 + i - 3, a, 3));
     },
    },
   };
  function l(n, i, l, c) {
   return new Promise((d) => {
    !(function () {
     (t ||
      ((t = document.createElement("canvas")),
      (t.id = "transfx"),
      document.body.appendChild(t),
      (e = t.getContext("2d"))),
      (a = window.innerWidth),
      (s = window.innerHeight));
     const o = Math.min(2, window.devicePixelRatio || 1);
     (t.width !== Math.round(a * o) && ((t.width = Math.round(a * o)), (t.height = Math.round(s * o))),
      e.setTransform(o, 0, 0, o, 0, 0),
      (t.style.display = "block"));
    })();
    const f = r[n] || r.fade,
     p = performance.now(),
     h = G.fastText ? 30 : c,
     m = ++o,
     u = () => {
      if (m !== o) return d();
      const n = Math.min(1, (performance.now() - p) / h),
       r = n < 0.5 ? 2 * n * n : 1 - Math.pow(-2 * n + 2, 2) / 2,
       c = i + (l - i) * r;
      (e.clearRect(0, 0, a, s),
       f.draw(c, performance.now() / 1e3),
       n < 1 ? requestAnimationFrame(u) : (0 === l && (e.clearRect(0, 0, a, s), (t.style.display = "none")), d()));
     };
    u();
   });
  }
  const c = {
   iris: "door",
   leaves: "dash",
   sparkle: "magic",
   wind: "dash",
   blinds: "cursor",
   smoke: "dash",
   ripple: "heal",
   swirl: "summon",
   burst: "save",
   sepia: null,
   powerdown: "off",
  };
  function d(t, e) {
   return (c[t] && Music.sfx(c[t]), l(t, 0, 1, e || ("powerdown" === t ? 900 : 650)));
  }
  function f(t, e) {
   return l(t, 1, 0, e || 600);
  }
  const p = {
    school: "iris",
    forest: "leaves",
    village: "sparkle",
    cave: "iris",
    plain: "wind",
    city: "blinds",
    mine: "iris",
    port: "smoke",
    pier: "ripple",
    cavedeep: "iris",
    minedeep: "iris",
    fogpier: "smoke",
   },
   h = { portal: "swirl", hope: "burst", fossil: "sepia", memory: "sepia", black: "powerdown", sky: "burst" };
  return {
   cover: d,
   uncover: f,
   play: async function (t, e) {
    (await d(t), e && (await sleep(e)), await f(t));
   },
   forMap: (t) => p[t] || "fade",
   forBg: (t) => h[t] || null,
  };
 })();


// ==== art/02_art.js ====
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


// ==== art/03_icons_pixel.js ====
const Icons = (() => {
  const t = "#1a1322",
   e = (e) => `stroke="${t}" stroke-width="${e || 2.4}" stroke-linejoin="round" stroke-linecap="round"`,
   a = (t, e, a, s, o) =>
    `<ellipse cx="${t}" cy="${e}" rx="${a}" ry="${s}" fill="#fff" opacity=".8" transform="rotate(${o || -30} ${t} ${e})"/>`,
   s = {
    herb: `<path d="M32,56 L32,30" ${e(3)}/><path d="M32,34 C18,34 10,22 14,10 C26,12 32,22 32,34Z" fill="#5cbf5a" ${e()}/><path d="M32,30 C44,28 54,18 50,6 C38,8 32,18 32,30Z" fill="#7ad86a" ${e()}/><path d="M32,44 C22,46 14,40 14,32 C24,30 30,36 32,44Z" fill="#4aa84a" ${e()}/><path d="M16,14 Q24,20 30,32 M48,10 Q40,16 34,28" fill="none" stroke="#2f7a3a" stroke-width="1.4"/><rect x="27" y="46" width="10" height="5" rx="2" fill="#c8945a" ${e(2)}/>`,
    honey: `<path d="M16,26 C14,50 20,58 32,58 C44,58 50,50 48,26Z" fill="#ffc83a" ${e()}/><path d="M16,30 C16,48 22,55 32,55 C26,50 24,42 26,30Z" fill="#e8a020" opacity=".7"/><rect x="14" y="18" width="36" height="9" rx="3" fill="#e9d2a8" ${e()}/><path d="M14,22 L50,22" stroke="#c84a3a" stroke-width="2"/>${a(40, 38, 3, 7, 10)}<circle cx="50" cy="12" r="4" fill="#f4ff8a" ${e(1.6)}/><circle cx="50" cy="12" r="8" fill="#f4ff8a" opacity=".35"/>`,
    stick: `<path d="M12,54 L50,12" stroke="${t}" stroke-width="9" stroke-linecap="round"/><path d="M12,54 L50,12" stroke="#a8743e" stroke-width="5.4" stroke-linecap="round"/><path d="M18,46 L44,18" stroke="#c8945a" stroke-width="1.6"/><path d="M30,32 l-6,-4" ${e(2)}/>`,
    candle: `<rect x="22" y="28" width="20" height="30" rx="3" fill="#f6f2e6" ${e()}/><path d="M22,32 q4,8 0,12" fill="none" stroke="#e0d8c0" stroke-width="3"/><path d="M32,28 v-5" ${e(2)}/><path d="M32,4 C38,12 42,18 38,24 C36,28 28,28 26,24 C22,18 26,12 32,4Z" fill="#ffb02e" ${e(2)}/><path d="M32,12 C35,17 36,20 34,23 C33,25 31,25 30,23 C28,20 29,17 32,12Z" fill="#fff6a8"/><circle cx="32" cy="18" r="16" fill="#fff6a0" opacity=".2"/>`,
    torch: `<path d="M40,10 L62,2 L62,30 L46,24Z" fill="#fff6a0" opacity=".5"/><rect x="8" y="22" width="30" height="16" rx="4" fill="#4a5a7a" ${e()}/><path d="M38,18 L48,14 L48,46 L38,42Z" fill="#6a7a9a" ${e()}/><ellipse cx="48" cy="30" rx="3" ry="16" fill="#fff6c0" ${e(2)}/><rect x="16" y="26" width="8" height="5" rx="1.5" fill="#d8433b" ${e(1.6)}/><path d="M10,26 h26" stroke="#8a9aba" stroke-width="1.6"/>`,
    laser: `<path d="M44,16 L64,4" stroke="#ff3a3a" stroke-width="3" stroke-linecap="round"/><path d="M44,16 L64,4" stroke="#fff" stroke-width="1"/><path d="M8,52 L42,18" stroke="${t}" stroke-width="11" stroke-linecap="round"/><path d="M8,52 L42,18" stroke="#c8ccd6" stroke-width="7" stroke-linecap="round"/><path d="M14,46 L22,38" stroke="#d8433b" stroke-width="7"/><circle cx="43" cy="17" r="3" fill="#ff3a3a"/><path d="M12,44 L36,20" stroke="#fff" stroke-width="1.4" opacity=".8"/>`,
    uniform: `<path d="M18,12 L26,8 Q32,14 38,8 L46,12 L58,22 L50,32 L46,28 L46,58 L18,58 L18,28 L14,32 L6,22Z" fill="#f4f1ea" ${e()}/><path d="M26,8 L32,20 L38,8" fill="#fff" ${e(2)}/><path d="M32,20 L29,36 L32,40 L35,36Z" fill="#d8433b" ${e(1.8)}/><path d="M40,34 h6 v6 h-6Z" fill="none" stroke="#b8b4aa" stroke-width="1.4"/><path d="M46,30 Q42,44 46,58" fill="none" stroke="#cfcbc0" stroke-width="2"/>`,
    vest: `<path d="M18,10 L28,10 Q32,22 36,10 L46,10 L50,24 L50,58 L14,58 L14,24Z" fill="#ff8a22" ${e()}/><path d="M14,38 H50 M14,48 H50" stroke="#e9f26a" stroke-width="4.5"/><path d="M22,12 V58 M42,12 V58" stroke="#e9f26a" stroke-width="3.5"/><path d="M14,38 H50" stroke="#fff" stroke-width="1" opacity=".8"/><path d="M32,22 V58" stroke="${t}" stroke-width="1.6"/>`,
    wool: `<path d="M18,12 L26,8 Q32,14 38,8 L46,12 L58,24 L50,34 L46,30 L46,58 L18,58 L18,30 L14,34 L6,24Z" fill="#c8414a" ${e()}/><path d="M26,8 Q32,16 38,8" fill="none" stroke="#f6e3c2" stroke-width="4"/>${[22, 32, 42, 52].map((t) => `<path d="M20,${t} q3,-3 6,0 t6,0 t6,0 t6,0 t6,0" fill="none" stroke="#f6e3c2" stroke-width="1.6" opacity=".8"/>`).join("")}<rect x="18" y="54" width="28" height="4" fill="#a8323a"/>`,
    oilarmor: `<path d="M12,16 Q32,6 52,16 L50,40 Q32,62 14,40Z" fill="#2a2732" ${e()}/><path d="M18,20 Q32,12 46,20 L44,36 Q32,52 20,36Z" fill="#3a3644"/><circle cx="32" cy="30" r="7" fill="#ffb02e" ${e(2)}/><circle cx="32" cy="30" r="12" fill="#ffb02e" opacity=".25"/><path d="M22,20 Q30,15 38,17" stroke="#8a86a0" stroke-width="2" fill="none"/><circle cx="18" cy="22" r="1.8" fill="#8a86a0"/><circle cx="46" cy="22" r="1.8" fill="#8a86a0"/><path d="M30,52 q-2,6 2,8 q4,-2 2,-8" fill="#1a1820" ${e(1.4)}/>`,
    mirror_s: `<rect x="28" y="38" width="8" height="22" rx="3" fill="#b07a45" ${e()}/><circle cx="32" cy="24" r="18" fill="#c8a060" ${e()}/><circle cx="32" cy="24" r="13" fill="#bfe6ff" ${e(2)}/><path d="M24,20 L34,12 M24,28 L38,16" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
    sunhat: `<ellipse cx="32" cy="42" rx="28" ry="9" fill="#f4e2a8" ${e()}/><path d="M16,42 C16,18 48,18 48,42Z" fill="#f8eabc" ${e()}/><path d="M17,36 Q32,30 47,36" stroke="#ff6a5a" stroke-width="4" fill="none"/><path d="M22,22 L42,22 L46,30 L18,30Z" fill="#2a4a8a" ${e(1.8)}/><path d="M26,22 L24,30 M32,22 V30 M38,22 L40,30 M20,26 H44" stroke="#8ab8ff" stroke-width="1"/><circle cx="54" cy="10" r="6" fill="#ffd23f" ${e(1.6)}/>`,
    buspass: `<rect x="6" y="14" width="52" height="36" rx="5" fill="#5ab8f0" ${e()}/><rect x="6" y="14" width="52" height="10" rx="5" fill="#2a7ac8"/><rect x="14" y="28" width="22" height="14" rx="3" fill="#ffd23f" ${e(1.8)}/><rect x="16" y="30" width="8" height="5" fill="#bfe6ff"/><rect x="26" y="30" width="8" height="5" fill="#bfe6ff"/><circle cx="19" cy="43" r="2.4" fill="${t}"/><circle cx="31" cy="43" r="2.4" fill="${t}"/><path d="M40,32 h12 M40,38 h9" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>`,
    offband: `<ellipse cx="32" cy="34" rx="24" ry="14" fill="none" stroke="${t}" stroke-width="10"/><ellipse cx="32" cy="34" rx="24" ry="14" fill="none" stroke="#5cc06a" stroke-width="6.5"/><rect x="22" y="16" width="20" height="16" rx="4" fill="#f4f4f4" ${e()}/><rect x="28" y="19" width="8" height="10" rx="2" fill="#c8ccd6" ${e(1.6)}/><rect x="29" y="24" width="6" height="4" rx="1" fill="#d8433b"/><text x="32" y="44" font-size="8" text-anchor="middle" font-weight="bold" fill="#fff">OFF</text>`,
    batt_c: `<rect x="20" y="10" width="24" height="46" rx="5" fill="#2a2a3a" ${e()}/><rect x="20" y="10" width="24" height="16" rx="5" fill="#e8b830"/><rect x="27" y="5" width="10" height="6" rx="1.5" fill="#c8ccd6" ${e(1.8)}/><path d="M32,32 v12 M26,38 h12" stroke="#fff" stroke-width="3" stroke-linecap="round"/><path d="M24,14 V52" stroke="#fff" stroke-width="2" opacity=".45"/>`,
    waste: `<rect x="20" y="12" width="24" height="44" rx="5" fill="#6a6a78" ${e()}/><rect x="27" y="7" width="10" height="6" rx="1.5" fill="#9a9aa8" ${e(1.8)}/><path d="M26,26 l12,12 M38,26 l-12,12" stroke="#d8433b" stroke-width="3.4" stroke-linecap="round"/><path d="M40,44 l-6,6 l3,4" fill="none" stroke="${t}" stroke-width="1.6"/><path d="M14,58 q-2,-6 4,-6" fill="none" stroke="#8ac85a" stroke-width="2"/>`,
    wick: `<path d="M16,48 C8,40 16,28 28,32 C40,36 44,24 36,18 C30,14 24,20 28,24" fill="none" stroke="${t}" stroke-width="6" stroke-linecap="round"/><path d="M16,48 C8,40 16,28 28,32 C40,36 44,24 36,18 C30,14 24,20 28,24" fill="none" stroke="#f4ecd8" stroke-width="3.4" stroke-linecap="round"/><path d="M16,48 L12,56" ${e(3)}/><circle cx="28" cy="24" r="2" fill="#3a2a1a"/>`,
    shard: `<path d="M18,54 L10,26 L30,6 L54,18 L46,48Z" fill="#bfe6ff" ${e()}/><path d="M18,54 L30,6 M30,6 L46,48 M10,26 L54,18" stroke="#8ab8e0" stroke-width="1.4"/><path d="M20,36 L28,14" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/><path d="M38,40 L44,30" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`,
    silk: `<rect x="14" y="14" width="36" height="6" rx="2" fill="#7a5a3a" ${e(2)}/><rect x="14" y="44" width="36" height="6" rx="2" fill="#7a5a3a" ${e(2)}/><rect x="18" y="20" width="28" height="24" fill="#2a2236" ${e()}/>${[24, 30, 36].map((t) => `<path d="M18,${t} Q32,${t + 4} 46,${t}" fill="none" stroke="#5a4a7a" stroke-width="1.6"/>`).join("")}<path d="M46,32 Q56,38 54,56" fill="none" stroke="#2a2236" stroke-width="2.4"/>`,
    seed: `<path d="M32,24 C46,24 50,44 40,54 C34,60 26,58 22,52 C14,40 20,24 32,24Z" fill="#c8945a" ${e()}/><path d="M28,30 Q24,42 30,52" fill="none" stroke="#a8743e" stroke-width="2"/>${a(38, 34, 3, 6, 20)}<path d="M32,24 C32,14 36,8 44,8 C44,16 38,20 32,24Z" fill="#7ad86a" ${e(2)}/><path d="M32,24 C30,16 24,12 18,14 C20,20 26,22 32,24Z" fill="#5cbf5a" ${e(2)}/>`,
    fossil: `<circle cx="32" cy="32" r="24" fill="#d8c8a8" ${e()}/><path d="M32,32 m-4,0 a4,4 0 1,1 8,0 a8,8 0 1,1 -16,0 a12,12 0 1,1 24,0 a16,16 0 1,1 -32,0" fill="none" stroke="#8a6a4a" stroke-width="2.4"/>${[
     0, 40, 80, 120, 160, 200, 240, 280, 320,
    ]
     .map((t) => {
      const e = (t * Math.PI) / 180;
      return `<path d="M${32 + 14 * Math.cos(e)},${32 + 14 * Math.sin(e)} L${32 + 22 * Math.cos(e)},${32 + 22 * Math.sin(e)}" stroke="#a8886a" stroke-width="1.4"/>`;
     })
     .join("")}`,
    oil: `<path d="M32,6 C40,20 52,32 52,42 C52,54 42,60 32,60 C22,60 12,54 12,42 C12,32 24,20 32,6Z" fill="#1e1a1c" ${e()}/><path d="M18,40 Q26,34 32,38 Q40,32 46,38" fill="none" stroke="#8a5aff" stroke-width="2.4" opacity=".8"/><path d="M18,44 Q26,38 32,42 Q40,36 46,42" fill="none" stroke="#3ad8a0" stroke-width="2" opacity=".7"/>${a(24, 30, 4, 8, 20)}`,
    filter: `<rect x="10" y="10" width="44" height="44" rx="5" fill="#9aa0ac" ${e()}/><rect x="16" y="16" width="32" height="32" fill="#d8dce4"/>${[20, 26, 32, 38, 44].map((t) => `<path d="M${t},16 V48 M16,${t} H48" stroke="#8a90a0" stroke-width="1.2"/>`).join("")}<path d="M18,20 l8,8" stroke="#fff" stroke-width="2.4"/>`,
    button: `<rect x="12" y="10" width="40" height="44" rx="6" fill="#f4f4f4" ${e()}/><rect x="22" y="18" width="20" height="28" rx="4" fill="#c8ccd6" ${e(2)}/><rect x="24" y="20" width="16" height="12" rx="3" fill="#5cc06a" ${e(1.6)}/><text x="32" y="44" font-size="8" text-anchor="middle" font-weight="bold" fill="${t}">OFF</text>`,
    straw: `<path d="M20,56 L28,10 M26,56 L32,8 M32,56 L36,8 M38,56 L40,10 M44,56 L44,12" stroke="${t}" stroke-width="5" stroke-linecap="round"/><path d="M20,56 L28,10 M26,56 L32,8 M32,56 L36,8 M38,56 L40,10 M44,56 L44,12" stroke="#e8c86a" stroke-width="2.8" stroke-linecap="round"/><path d="M18,34 Q32,40 48,34" stroke="#c84a3a" stroke-width="4" fill="none"/>`,
    core: `<circle cx="32" cy="32" r="28" fill="#ffe27a" opacity=".3"/><path d="M32,4 L48,26 L40,58 L24,58 L16,26Z" fill="#ffd23f" ${e()}/><path d="M32,4 L32,58 M16,26 L48,26 M32,4 L24,58 M32,4 L40,58" stroke="#e8a820" stroke-width="1.4"/><path d="M26,24 L30,10" stroke="#fff" stroke-width="3.4" stroke-linecap="round"/><path d="M8,12 l4,4 M56,12 l-4,4 M6,40 h5 M58,40 h-5" stroke="#ffd23f" stroke-width="2.4" stroke-linecap="round"/>`,
    coin: `<circle cx="32" cy="32" r="26" fill="#e8b830" ${e()}/><circle cx="32" cy="32" r="19" fill="#ffd84a" ${e(1.6)}/><circle cx="32" cy="32" r="7" fill="#fff6b0" ${e(1.4)}/>${[
     0, 45, 90, 135, 180, 225, 270, 315,
    ]
     .map((t) => {
      const e = (t * Math.PI) / 180;
      return `<path d="M${32 + 10 * Math.cos(e)},${32 + 10 * Math.sin(e)} L${32 + 15 * Math.cos(e)},${32 + 15 * Math.sin(e)}" stroke="#c8901a" stroke-width="2" stroke-linecap="round"/>`;
     })
     .join("")}${a(22, 20, 4, 7, -40)}`,
    sunherb: `<circle cx="46" cy="16" r="10" fill="#ffd23a" ${e()}/><path d="M46,2 v4 M60,16 h-4 M56,6 l-3,3" ${e(2)}/><path d="M28,58 L28,32" ${e(3)}/><path d="M28,36 C14,36 6,24 10,12 C22,14 28,24 28,36Z" fill="#5cbf5a" ${e()}/><path d="M28,32 C40,30 46,22 44,12 C34,14 28,22 28,32Z" fill="#8ae06a" ${e()}/>${a(16, 22, 3, 6)}`,
    jelly: `<path d="M12,30 Q12,14 32,14 Q52,14 52,30 L52,48 Q52,58 32,58 Q12,58 12,48Z" fill="#7ad8ff" opacity=".85" ${e()}/><path d="M34,22 L26,38 L34,38 L28,52 L42,32 L34,32 L40,22Z" fill="#ffe24a" ${e(2)}/>${a(20, 26, 4, 8)}`,
    glowstick: `<path d="M14,52 L48,10" stroke="#ccff6a" stroke-width="22" stroke-linecap="round" opacity=".25"/><path d="M16,50 L46,12" stroke="${t}" stroke-width="12" stroke-linecap="round"/><path d="M16,50 L46,12" stroke="#a8ff4a" stroke-width="8" stroke-linecap="round"/><path d="M20,42 L40,18" stroke="#f4ffd0" stroke-width="2.5" stroke-linecap="round"/><path d="M50,30 l6,0 M52,22 l5,-3 M44,6 l2,-4" ${e(2)}/>`,
    solarpanel: `<path d="M8,40 L22,12 L58,12 L46,40Z" fill="#2f4f8f" ${e()}/><path d="M15,26 L52,26 M34,12 L28,40 M22,12 L12,34 M46,12 L38,40" stroke="#7fb0ff" stroke-width="2"/><path d="M28,40 L28,56 M18,56 H40" ${e(3)}/><circle cx="54" cy="8" r="6" fill="#ffd23a" ${e(2)}/>`,
    ledbulb: `<path d="M32,6 C46,6 52,18 48,28 C46,34 40,38 40,44 L24,44 C24,38 18,34 16,28 C12,18 18,6 32,6Z" fill="#fffbd0" ${e()}/><rect x="24" y="44" width="16" height="10" rx="2" fill="#bfc6d2" ${e(2)}/><path d="M24,49 H40" stroke="#8a92a0" stroke-width="2"/><path d="M27,32 L32,20 L37,32" fill="none" stroke="#5cc06a" stroke-width="3"/><path d="M26,58 H38" ${e(3)}/>${a(24, 16, 3, 6)}`,
    starwand: `<path d="M14,58 L36,24" stroke="${t}" stroke-width="8" stroke-linecap="round"/><path d="M14,58 L36,24" stroke="#c89a5a" stroke-width="4.5" stroke-linecap="round"/><circle cx="40" cy="18" r="16" fill="#fff6a0" opacity=".45"/><path d="M40,6 L43,14 L52,15 L45,21 L47,30 L40,25 L33,30 L35,21 L28,15 L37,14Z" fill="#ffd23a" ${e(2)}/>${a(38, 14, 2, 4)}`,
    fireproof: `<path d="M18,12 L26,8 Q32,14 38,8 L46,12 L58,22 L50,32 L46,28 L46,58 L18,58 L18,28 L14,32 L6,22Z" fill="#e8742a" ${e()}/><path d="M18,40 H46 M18,50 H46" stroke="#d9e0e8" stroke-width="5"/><path d="M18,40 H46 M18,50 H46" stroke="#f4f06a" stroke-width="1.6"/><path d="M32,16 C26,22 30,28 32,30 C36,26 38,22 32,16Z" fill="#ffd23a" ${e(1.6)}/>`,
    lightcape: `<path d="M20,10 Q32,16 44,10 L56,56 Q32,62 8,56Z" fill="#f4f7ff" ${e()}/><path d="M16,40 L22,36 M48,40 L42,36 M14,50 L20,46 M50,50 L44,46" stroke="#7fc6ff" stroke-width="3" stroke-linecap="round"/><circle cx="32" cy="16" r="5" fill="#ffe27a" ${e(1.8)}/>${a(24, 30, 3, 8)}`,
    helmet: `<path d="M10,42 Q10,10 32,8 Q54,10 54,42Z" fill="#ffcf3f" ${e()}/><path d="M4,40 H60 V48 H4Z" fill="#e0a820" ${e()}/><path d="M28,10 V40 M36,10 V40" stroke="#e0a820" stroke-width="3"/>${a(20, 22, 3, 7)}`,
    mask: `<path d="M12,22 Q32,16 52,22 L50,44 Q32,54 14,44Z" fill="#f4f4f4" ${e()}/><path d="M16,30 Q32,26 48,30 M16,38 Q32,34 48,38" stroke="#c8ccd4" stroke-width="2" fill="none"/><path d="M12,24 L4,16 M52,24 L60,16" ${e(2)}/>`,
    millcap: `<path d="M10,46 Q10,20 32,18 Q54,20 54,46Z" fill="#4fb06a" ${e()}/><path d="M6,44 Q32,52 60,42 L60,50 Q32,60 4,52Z" fill="#3a8a52" ${e(2)}/><path d="M32,18 V8" ${e(2)}/><path d="M32,8 L30,-0 Q38,2 32,8 M32,8 L40,6 Q38,14 32,8 M32,8 L34,16 Q26,14 32,8 M32,8 L24,10 Q26,2 32,8" fill="#fff" ${e(1.4)}/>`,
    mirrorcrown: `<path d="M8,46 L12,16 L24,30 L32,8 L40,30 L52,16 L56,46Z" fill="#ffd23a" ${e()}/><path d="M8,46 H56 V54 H8Z" fill="#e8b020" ${e()}/><path d="M32,22 L38,32 L32,42 L26,32Z" fill="#bfe6ff" ${e(1.8)}/><path d="M30,27 l2,3" stroke="#fff" stroke-width="2"/>`,
    ecomask: `<path d="M12,22 Q32,16 52,22 L50,44 Q32,54 14,44Z" fill="#8ee0b0" ${e()}/><path d="M32,40 q-8,-12 4,-18 q6,12 -4,18Z" fill="#3a9a5a" ${e(1.4)}/><path d="M12,24 L4,16 M52,24 L60,16" ${e(2)}/>`,
    guardmirror: `<path d="M32,4 L56,14 Q56,44 32,60 Q8,44 8,14Z" fill="#c8a060" ${e()}/><path d="M32,11 L50,18 Q50,40 32,52 Q14,40 14,18Z" fill="#bfe6ff" ${e(2)}/><path d="M22,22 L30,16 M20,32 L36,18" stroke="#fff" stroke-width="3" stroke-linecap="round"/>`,
    ecobadge: `<circle cx="32" cy="30" r="22" fill="#5cc06a" ${e()}/><circle cx="32" cy="30" r="15" fill="#e8ffe8" ${e(1.6)}/><path d="M32,40 q-10,-12 4,-20 q8,14 -4,20Z" fill="#3a9a5a" ${e(1.4)}/><path d="M22,50 L18,62 L26,58 L32,62 L30,50" fill="#ff6a5a" ${e(1.6)}/>`,
    wirekit: `<path d="M8,44 C20,20 44,44 56,20" fill="none" stroke="${t}" stroke-width="9" stroke-linecap="round"/><path d="M8,44 C20,20 44,44 56,20" fill="none" stroke="#d8433b" stroke-width="5.4" stroke-linecap="round"/><circle cx="8" cy="44" r="5" fill="#e8a050" ${e(2)}/><circle cx="56" cy="20" r="5" fill="#e8a050" ${e(2)}/><path d="M22,54 L30,46 M34,54 L42,46" ${e(2)}/>`,
    ledtorch: `<path d="M40,10 L62,2 L62,30 L46,24Z" fill="#e8f6ff" opacity=".6"/><rect x="8" y="22" width="30" height="16" rx="4" fill="#3a8a6a" ${e()}/><path d="M38,18 L48,14 L48,46 L38,42Z" fill="#5aaa8a" ${e()}/><ellipse cx="48" cy="30" rx="3" ry="16" fill="#f4fbff" ${e(2)}/><circle cx="48" cy="30" r="3" fill="#8ad8ff"/>`,
    coilrod: `<path d="M12,56 L44,16" stroke="${t}" stroke-width="9" stroke-linecap="round"/><path d="M12,56 L44,16" stroke="#5a4a3a" stroke-width="5" stroke-linecap="round"/>${[0, 1, 2, 3, 4].map((t) => `<ellipse cx="${18 + 5 * t}" cy="${48 - 6.3 * t}" rx="6" ry="2.6" fill="none" stroke="#e8904a" stroke-width="2.4" transform="rotate(-50 ${18 + 5 * t} ${48 - 6.3 * t})"/>`).join("")}<path d="M48,4 L42,14 L48,14 L44,24" fill="none" stroke="#fff04a" stroke-width="3"/>`,
    gloves: `<path d="M18,58 L16,30 C16,24 22,24 22,30 L22,22 C22,16 28,16 28,22 L28,18 C28,12 34,12 34,18 L34,22 C34,16 40,16 40,22 L40,36 L46,30 C50,26 54,30 50,36 L42,50 L42,58Z" fill="#ffcf3f" ${e()}/><path d="M16,50 H42" stroke="#e8a820" stroke-width="3"/>`,
    insulsuit: `<path d="M18,12 L26,8 Q32,14 38,8 L46,12 L58,22 L50,32 L46,28 L46,58 L18,58 L18,28 L14,32 L6,22Z" fill="#ffcf3f" ${e()}/><path d="M18,40 H46 M18,50 H46" stroke="#2a2a3a" stroke-width="4"/><path d="M34,16 L28,28 L34,28 L30,38" fill="none" stroke="#2a2a3a" stroke-width="2.6"/>`,
    safetyhelm: `<path d="M10,42 Q10,10 32,8 Q54,10 54,42Z" fill="#f4f4f4" ${e()}/><path d="M4,40 H60 V48 H4Z" fill="#d8d8d8" ${e()}/><path d="M34,14 L26,28 L34,28 L28,40" fill="none" stroke="#e8b830" stroke-width="3.4"/>${a(20, 22, 3, 7)}`,
    parallelamulet: `<circle cx="32" cy="34" r="22" fill="#bfe6ff" ${e()}/><path d="M20,24 V44 M44,24 V44 M20,24 H44 M20,44 H44 M32,24 V44" stroke="#2a5a9a" stroke-width="2.6" fill="none"/><circle cx="26" cy="34" r="3.5" fill="#ffe27a" ${e(1.5)}/><circle cx="38" cy="34" r="3.5" fill="#ffe27a" ${e(1.5)}/><path d="M32,12 V4" ${e(2)}/>`,
    copper: `<path d="M10,50 C26,40 30,24 54,14" fill="none" stroke="${t}" stroke-width="8" stroke-linecap="round"/><path d="M10,50 C26,40 30,24 54,14" fill="none" stroke="#e8904a" stroke-width="4.5" stroke-linecap="round"/><path d="M14,46 C28,38 32,24 50,16" fill="none" stroke="#ffc08a" stroke-width="1.4"/>`,
    bulbglass: `<path d="M32,6 C46,6 52,18 48,28 C46,34 40,38 40,44 L24,44 C24,38 18,34 16,28 C12,18 18,6 32,6Z" fill="#e6f2ff" opacity=".9" ${e()}/><path d="M28,42 L30,24 Q32,20 34,24 L36,42" fill="none" stroke="#8a5a2a" stroke-width="2"/>${a(24, 18, 3, 7)}`,
    ledchip: `<path d="M24,40 V58 M40,40 V52" stroke="#8a92a0" stroke-width="3.4"/><path d="M18,40 L18,22 C18,8 46,8 46,22 L46,40Z" fill="#ff6a6a" ${e()}/><rect x="14" y="38" width="36" height="6" rx="2" fill="#ff8a8a" ${e(2)}/>${a(26, 20, 3, 6)}`,
    fuse: `<rect x="10" y="24" width="44" height="16" rx="8" fill="#e6f2ff" ${e()}/><rect x="4" y="22" width="10" height="20" rx="2" fill="#c8ccd6" ${e(2)}/><rect x="50" y="22" width="10" height="20" rx="2" fill="#c8ccd6" ${e(2)}/><path d="M14,32 q6,-6 12,0 t12,0 t12,0" fill="none" stroke="#8a5a2a" stroke-width="2"/>`,
    breakerkey: `<rect x="12" y="8" width="40" height="48" rx="5" fill="#8a92a0" ${e()}/><rect x="20" y="16" width="24" height="32" rx="3" fill="#2a2a3a" ${e(2)}/><rect x="26" y="34" width="12" height="10" rx="2" fill="#d8433b" ${e(1.6)}/><path d="M32,34 V22" stroke="#d8433b" stroke-width="4"/>`,
   },
   o = {};
  function n(t) {
   // 美術設定集的物品圖示優先
   if ("undefined" != typeof ASSET && ASSET.has("i_" + t)) return ASSET.img("i_" + t, "ico");
   return window.Assets && Assets.has("icons", t) ? Assets.tag("icons/" + t + ".svg", "ico") : i(t);
  }
  function i(a) {
   if (o[a]) return o[a];
   const n =
    s[a] ||
    `<circle cx="32" cy="32" r="22" fill="#c8ccd6" ${e()}/><text x="32" y="40" font-size="22" text-anchor="middle" fill="${t}">?</text>`;
   return (o[a] = `<svg class="ico" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${n}</svg>`);
  }
  return {
   svg: n,
   raw: i,
   html: (t, e) => `<span class="icon" style="width:${e || 40}px;height:${e || 40}px">${n(t)}</span>`,
   ids: () => Object.keys(s),
  };
 })();
const Pixel = (() => {
  const t = 32,
   e = 44,
   a = "#1a1322",
   s = (t, e, a) =>
    "#" +
    [t, e, a]
     .map((t) =>
      Math.max(0, Math.min(255, Math.round(t)))
       .toString(16)
       .padStart(2, "0"),
     )
     .join(""),
   o = (t, e) => {
    const [a, o, n] = ((t) => (
     3 === (t = t.replace("#", "")).length &&
      (t = t
       .split("")
       .map((t) => t + t)
       .join("")),
     [parseInt(t.slice(0, 2), 16), parseInt(t.slice(2, 4), 16), parseInt(t.slice(4, 6), 16)]
    ))(t);
    return e < 0
     ? s(a * (1 + e), o * (1 + e), n * (1 + e) * (1 + 0.15 * e))
     : s(a + (255 - a) * e, o + (255 - o) * e, n + (255 - n) * e);
   };
  function n() {
   this.c = new Array(1408).fill(null);
  }
  ((n.prototype.set = function (a, s, o) {
   ((a = Math.round(a)), (s = Math.round(s)), a < 0 || s < 0 || a >= t || s >= e || (this.c[s * t + a] = o));
  }),
   (n.prototype.get = function (a, s) {
    return a < 0 || s < 0 || a >= t || s >= e ? null : this.c[s * t + a];
   }),
   (n.prototype.rect = function (t, e, a, s, o) {
    for (let n = 0; n < s; n++) for (let s = 0; s < a; s++) this.set(t + s, e + n, o);
   }),
   (n.prototype.ell = function (t, e, a, s, o, n) {
    for (let i = Math.floor(e - s); i <= Math.ceil(e + s); i++)
     for (let r = Math.floor(t - a); r <= Math.ceil(t + a); r++) {
      const l = (r + 0.5 - t) / (a + 0.01),
       c = (i + 0.5 - e) / (s + 0.01);
      l * l + c * c <= 1 && (!n || n(r, i)) && this.set(r, i, "function" == typeof o ? o(r, i) : o);
     }
   }),
   (n.prototype.outline = function (a) {
    const s = [];
    for (let a = 0; a < e; a++)
     for (let e = 0; e < t; e++)
      !this.get(e, a) &&
       (this.get(e + 1, a) || this.get(e - 1, a) || this.get(e, a + 1) || this.get(e, a - 1)) &&
       s.push([e, a]);
    s.forEach(([t, e]) => this.set(t, e, a));
   }),
   (n.prototype.draw = function (a, s, o, n) {
    for (let i = 0; i < e; i++)
     for (let e = 0; e < t; e++) {
      const r = this.c[i * t + e];
      r && ((a.fillStyle = r), a.fillRect(s + (n ? 31 - e : e), o + i, 1, 1));
     }
   }));
  const i = ["#ffd9b8", "#f2c59a", "#d9a274", "#a8714a"],
   r = ["#5a3a22", "#2a2433", "#c2552d", "#e7b84a", "#6f4bb8", "#2f6fb8"],
   l = {
    uniform: { top: "#f4f1ea", bottom: "#2e3f78", accent: "#d8433b", collar: 1 },
    vest: { top: "#ff8a22", bottom: "#2e3f78", accent: "#e9f26a", stripes: "#e9f26a" },
    wool: { top: "#c8414a", bottom: "#3a3150", accent: "#f6e3c2", knit: 1 },
    oilarmor: { top: "#2a2732", bottom: "#1c1a22", accent: "#ffb02e", armor: 1 },
    fireproof: { top: "#e8742a", bottom: "#5a4636", accent: "#f4f06a", stripes: "#d9e0e8" },
    insulsuit: { top: "#ffcf3f", bottom: "#2a3a5a", accent: "#2a2a3a", stripes: "#2a2a3a" },
    lightcape: { top: "#dfe8ff", bottom: "#33467a", accent: "#ffe27a", collar: 1, cape: "#f4f7ff" },
    indigo: { top: "#3d5f9a", bottom: "#2e3f78", accent: "#e8eef8", collar: 1 },
    arcadecape: { top: "#d9b48a", bottom: "#5a3a2a", accent: "#c96a4a", cape: "#c96a4a" },
    weaverobe: { top: "#f4f0e6", bottom: "#c43c3c", accent: "#c43c3c", stripes: "#c43c3c" },
    festcoat: { top: "#e0443a", bottom: "#2e3f78", accent: "#f2c14e", stripes: "#f2c14e", cape: "#f2c14e" },
   },
   c = {
    safetyhelm: { hat: "helmet" },
    sunhat: { hat: "sun" },
    helmet: { hat: "helmet" },
    mask: { mask: "#f4f4f4" },
    millcap: { hat: "mill" },
    mirrorcrown: { hat: "crown" },
    ecomask: { mask: "#8ee0b0" },
    strawhat: { hat: "straw" },
    garland: { hat: "crown" },
    featherhat: { hat: "crown" },
    headscarf: { hat: "sun" },
   };
  function d(t, e, a) {
   e = e || {};
   const s = (t) => ((9301 * (a || 7) + 49297 * t) % 233280) / 233280,
    o = {
     skin: i[0],
     hair: "#5a3a22",
     style: "short",
     top: "#4f7fd0",
     bottom: "#3a3150",
     shoe: "#5a3a28",
     size: "adult",
     eyes: "#1a1322",
    };
   if (window.PX_SPEC && PX_SPEC[t]) return Object.assign(o, "function" == typeof PX_SPEC[t] ? PX_SPEC[t](e, s) : PX_SPEC[t]);
   switch (t) {
    case "me": {
     const t = l[e.suit] || l.uniform;
     // 漫畫原作造型「知時」：棕色鮑伯頭＋紅髮夾、芥末黃針織外套、深藍百褶裙
     if (e.preset === "zhishi")
      return Object.assign(
       o,
       {
        skin: "#f6d9bf",
        hair: "#4a2f22",
        style: "bob",
        clip: "#d8433b",
        top: e.suit && e.suit !== "uniform" ? t.top : "#c99a3e",
        bottom: e.suit && e.suit !== "uniform" ? t.bottom : "#2e3a5c",
        accent: t.accent,
        collar: 1,
        knit: !e.suit || e.suit === "uniform" ? 1 : t.knit,
        stripes: e.suit && e.suit !== "uniform" ? t.stripes : null,
        cape: t.cape,
        skirt: 1,
        shoe: "#7a4a2a",
        size: "teen",
       },
       c[e.head] || {},
      );
     return Object.assign(
      o,
      {
       skin: i[e.skin || 0],
       hair: r[e.hair || 0],
       style: "g" === e.gender ? "ponytail" : "spiky",
       top: t.top,
       bottom: t.bottom,
       accent: t.accent,
       collar: t.collar,
       stripes: t.stripes,
       knit: t.knit,
       armor: t.armor,
       cape: t.cape,
       skirt: "g" === e.gender,
       size: "teen",
      },
      c[e.head] || {},
     );
    }
    case "ying":
     return Object.assign(o, {
      skin: "#ffe6cc",
      hair: "#5fd08a",
      style: "bob",
      top: "#b9f2a0",
      bottom: "#7fd67a",
      wings: 1,
      antenna: 1,
      skirt: 1,
      size: "kid",
      float: 1,
      glow: "#fff6a8",
      shoe: "#7fd67a",
     });
    case "ying_dim":
     return Object.assign(d("ying"), { hair: "#7d8a82", top: "#a8aca6", bottom: "#8a8f88", glow: null });
    case "jing":
     return Object.assign(o, {
      hair: "#d6dbe6",
      style: "short",
      top: "#8fb3d9",
      bottom: "#4a5a78",
      armor: 1,
      accent: "#e8f4ff",
      shield: 1,
      size: "teen",
     });
    case "lan":
     return Object.assign(o, {
      skin: i[1],
      hair: "#2f6fb8",
      style: "spiky",
      top: "#e9f6ff",
      bottom: "#2a4f8a",
      scarf: "#36c6d9",
      goggles: 1,
      size: "teen",
     });
    case "elder":
     return Object.assign(o, {
      hair: "#eeeae0",
      style: "bald",
      beard: "#eeeae0",
      top: "#7a5a3a",
      bottom: "#7a5a3a",
      robe: 1,
      cane: 1,
     });
    case "mayor":
     return Object.assign(o, {
      hair: "#6a6a6a",
      style: "short",
      mustache: "#4a4a4a",
      top: "#3b3f5e",
      bottom: "#2b2e44",
      accent: "#d8433b",
      collar: 1,
      hat: "top",
     });
    case "tycoon":
     return Object.assign(o, {
      hair: "#3a2a1a",
      style: "short",
      mustache: "#3a2a1a",
      top: "#d9a630",
      bottom: "#8a6a1a",
      accent: "#fff",
      fat: 1,
      hat: "top",
     });
    case "monk":
     return Object.assign(o, {
      skin: i[1],
      style: "bald",
      top: "#8a8a96",
      bottom: "#8a8a96",
      robe: 1,
      accent: "#c94a3a",
     });
    case "farmer":
     return Object.assign(o, {
      skin: i[2],
      style: "short",
      top: "#d9d2b0",
      bottom: "#4a6fa8",
      overalls: 1,
      hat: "straw",
     });
    case "worker":
     return Object.assign(o, {
      skin: i[1],
      style: "short",
      top: "#3a6fb0",
      bottom: "#2a4f80",
      hat: "helmet",
      accent: "#ffcf3f",
     });
    case "sailor":
     return Object.assign(o, {
      skin: i[2],
      hair: "#2a2433",
      style: "short",
      top: "#f4f4f4",
      bottom: "#2a3a6a",
      stripesH: "#2a5fb0",
      hat: "sailor",
      beard: "#3a2a1a",
     });
    case "granny":
     return Object.assign(o, {
      hair: "#cfcbd6",
      style: "bun",
      top: "#8a5aa8",
      bottom: "#6a4088",
      robe: 1,
      size: "adult",
     });
    case "teacher":
     return Object.assign(o, {
      hair: "#2a2433",
      style: "bob",
      top: "#e8e2f0",
      bottom: "#3a3a5a",
      accent: "#5a7fd0",
      glasses: 1,
      skirt: 1,
     });
    case "friend":
     return Object.assign(o, {
      hair: "#2a2433",
      style: "short",
      top: "#f4f1ea",
      bottom: "#2e3f78",
      collar: 1,
      accent: "#d8433b",
      size: "teen",
     });
    case "kid": {
     const t = ["#ff7a5a", "#5ab0ff", "#ffd04a", "#7ad07a", "#c88aff"];
     return Object.assign(o, {
      skin: i[Math.floor(3 * s(1))],
      hair: r[Math.floor(3 * s(2))],
      style: s(3) < 0.5 ? "bob" : "spiky",
      top: t[Math.floor(5 * s(4))],
      bottom: "#3a4a7a",
      size: "kid",
      skirt: s(3) < 0.5,
     });
    }
    case "volt":
     return Object.assign(o, {
      skin: "#ffe0c0",
      hair: "#ffd23f",
      style: "spiky",
      top: "#2a2a3a",
      bottom: "#e8b830",
      accent: "#e8b830",
      stripes: "#e8b830",
      size: "kid",
      shoe: "#2a2a3a",
     });
    case "doctor":
     return Object.assign(o, {
      hair: "#f4f4f4",
      style: "short",
      top: "#f8f8f8",
      bottom: "#4a5a78",
      accent: "#4a8ae8",
      collar: 1,
      glasses: 1,
      robe: 1,
     });
    case "ghost":
     return Object.assign(o, {
      skin: "#cfe6ff",
      hair: "#9ab8e0",
      style: "long",
      top: "#b8d0f0",
      bottom: "#b8d0f0",
      ghost: 1,
      robe: 1,
      eyes: "#2a3a6a",
     });
    default: {
     const t = ["#5a8a4a", "#a8553a", "#4a6aa8", "#8a6a3a", "#6a5a8a", "#c88a3a"],
      e = s(5) < 0.5;
     return Object.assign(o, {
      skin: i[Math.floor(4 * s(1))],
      hair: r[Math.floor(4 * s(2))],
      style: e ? "bun" : "short",
      top: t[Math.floor(6 * s(3))],
      bottom: e ? t[Math.floor(6 * s(4))] : "#4a4030",
      skirt: e,
      robe: e && s(6) < 0.5,
     });
    }
   }
  }
  function f(t, e) {
   const s = new n(),
    i = e.dir,
    r = t.size,
    l = "kid" === r,
    c = "teen" === r,
    d = l ? 5 : c ? 6 : 7,
    f = l ? 7 : c ? 8 : 9,
    p = l ? 7.2 : c ? 7.8 : 7.6,
    h = e.act ? 0 : [1, 0, -1, 0][e.walk || 0] * (null == e.walk ? 0 : 1),
    m = e.act ? 0 : null != e.walk ? (e.walk % 2 ? -1 : 0) : e.idle ? -0 : 0,
    u = null == e.walk && !e.act && e.idle ? 1 : 0,
    g = 41 + (t.float ? -3 + Math.round(1 * Math.sin(2 * (e.t || 0))) : 0),
    y = g - d + m,
    b = y - f + u,
    w = b - p + 1.5;
   let k = 16;
   if ("ko" === e.act)
    return (function (t) {
     const e = new n(),
      s = 38;
     return (
      e.rect(6, s - 3, 14, 5, t.top),
      e.rect(19, s - 2, 7, 3, t.bottom),
      e.ell(6, s - 2, 5, 4.5, t.skin),
      e.ell(5, s - 3, 5.5, 4, "#eeeae0" === t.hair && "bald" === t.style ? t.skin : t.hair, (t, e) => e < s - 2),
      e.rect(3, s - 2, 1, 1, "#1a1322"),
      e.rect(6, s - 2, 1, 1, "#1a1322"),
      e.outline(a),
      e
     );
    })(t);
   const $ = "attack" === e.act ? 2 : "hurt" === e.act ? -2 : 0,
    M = o(t.skin, -0.18),
    x = o(t.hair, -0.28),
    v = o(t.hair, 0.28),
    L = o(t.top, -0.22),
    E = o(t.top, 0.2),
    T = o(t.bottom, -0.22),
    G = 2 === i,
    S = 1 === i || 3 === i,
    C = 4 === i || 3 === i,
    R = t.fat ? (G ? 11 : 15) : G ? 7 : S ? 10 : 11,
    H = Math.round(k - R / 2) + 0 + $;
   if (t.wings) {
    const t = "#d8f4ffcc",
     a = "#9fd8f0",
     o = b - 2 - Math.round(Math.sin(14 * (e.t || 0)));
    ((0 !== i && 1 !== i) ||
     (s.ell(9, o + 3, 4, 5, t), s.ell(23, o + 3, 4, 5, t), s.ell(10, o + 8, 3, 3, a), s.ell(22, o + 8, 3, 3, a)),
     2 === i && (s.ell(10, o + 3, 5, 5, t), s.ell(11, o + 8, 3, 3, a)));
   }
   "long" !== t.style || C || s.rect(9 + $, w, 14, f + 3, t.hair);
   const P = l ? 2 : 3,
    j = f - 1,
    O = (t.robe || t.armor, t.top);
   if (G || S) {
    const t = H + (G ? 1 : 0) - 2 * h;
    (s.rect(t, b + 1, P, j - 1, o(O, -0.35)), s.rect(t, b + j - 1, P, 2, M));
   }
   if (t.cape) {
    const a = R + 4,
     n = H - 2;
    if (C)
     (s.rect(n, b - 1, a, g - b, t.cape),
      s.rect(n, g - 2, a, 1, o(t.cape, -0.25)),
      s.rect(n + a - 2, b, 2, g - b - 1, o(t.cape, -0.18)));
    else {
     const i = Math.round(Math.sin(6 * (e.t || 0)));
     (s.rect(G ? H + R - 1 : n, b, G ? 3 : 2, g - b - 1 + i, o(t.cape, -0.12)),
      G || s.rect(n + a - 2, b, 2, g - b - 1 - i, o(t.cape, -0.12)));
    }
   }
   const I = (t.overalls, t.bottom);
   if (!t.ghost)
    if (G) {
     const e = k + $,
      a = 2 * h;
     (s.rect(e - 2 - a, y, 3, d - 1, T),
      s.rect(e - 2 - a - 1, g - 1, 4, 2, o(t.shoe, -0.2)),
      s.rect(e + a - 1, y, 3, d - 1, I),
      s.rect(e + a - 1, g - 1, 4, 2, t.shoe));
    } else {
     const e = k - (l ? 3 : 4) + $,
      a = 17 + $,
      n = h > 0 ? 1 : 0,
      r = h < 0 ? 1 : 0;
     (s.rect(e, y, 3, d - 1 - n, I),
      s.rect(e, g - 1 - n, 3, 2, t.shoe),
      s.rect(a, y, 3, d - 1 - r, 0 === i ? o(I, -0.1) : I),
      s.rect(a, g - 1 - r, 3, 2, t.shoe));
    }
   if (t.ghost)
    for (let a = b; a < g - 1; a++) {
     const n = R + Math.round(0.5 * (a - b)),
      i = Math.round(Math.sin(0.8 * a + 4 * (e.t || 0)));
     s.rect(Math.round(k - n / 2) + i, a, n, 1, a > g - 5 ? o(t.top, 0.15) : t.top);
    }
   else {
    if ((s.rect(H, b, R, f, t.top), s.rect(H + R - 2, b + 1, 2, f - 1, L), s.rect(H, b, R, 1, E), t.skirt || t.robe)) {
     const e = t.robe ? d - 1 : 3;
     (s.rect(H - 1, y - 1, R + 2, e, t.robe ? t.top : t.bottom),
      s.rect(H - 1, y - 1 + e - 1, R + 2, 1, t.robe ? L : T));
    } else s.rect(H, y - 2, R, 2, t.bottom);
    if (
     (t.collar &&
      !C &&
      (s.set(15 + $, b, "#fff"),
      s.set(k + $, b, "#fff"),
      s.rect(k + $ - (G ? -1 : 0), b + 1, 1, 3, t.accent || "#d8433b")),
     t.stripes &&
      (s.rect(H, b + 3, R, 1, t.stripes),
      s.rect(H, b + 6, R, 1, t.stripes),
      G || (s.rect(H + 2, b, 1, f - 2, t.stripes), s.rect(H + R - 3, b, 1, f - 2, t.stripes))),
     t.stripesH)
    )
     for (let e = b + 2; e < y - 1; e += 2) s.rect(H, e, R, 1, t.stripesH);
    if (t.knit)
     for (let e = b + 2; e < y - 2; e += 3) for (let a = H + (e % 2); a < H + R; a += 2) s.set(a, e, o(t.top, 0.25));
    if (
     (t.armor &&
      (s.rect(H, b, R, 3, o(t.top, 0.3)),
      s.rect(H + 1, b + 4, R - 2, 1, t.accent || "#fff"),
      G || (s.set(H - 1, b, o(t.top, 0.4)), s.set(H + R, b, o(t.top, 0.4)))),
     t.overalls &&
      !C &&
      (s.rect(H + 1, b + 3, R - 2, f - 3, t.bottom), s.set(H + 2, b + 1, t.bottom), s.set(H + R - 3, b + 1, t.bottom)),
     t.scarf)
    ) {
     s.rect(H - 1, b - 1, R + 2, 2, t.scarf);
     const a = Math.round(Math.sin(8 * (e.t || 0))),
      n = G ? H - 3 : 4 === i ? 17 : H + R;
     (s.rect(n, b + a, 3, 2, t.scarf), s.rect(n + (G ? -2 : 1), b + 2 + a, 2, 2, o(t.scarf, -0.2)));
    }
   }
   if (t.wings && i >= 3) {
    const t = b - 3 - Math.round(Math.sin(14 * (e.t || 0)));
    (s.ell(10, t + 3, 4.5, 5.5, "#d8f4ff"),
     s.ell(22, t + 3, 4.5, 5.5, "#d8f4ff"),
     s.ell(11, t + 9, 3, 3, "#9fd8f0"),
     s.ell(21, t + 9, 3, 3, "#9fd8f0"),
     s.set(9, t + 1, "#ffffff"),
     s.set(21, t + 1, "#ffffff"));
   }
   const q = t.skin,
    _ = (t, e, a, o, n) => {
     (s.rect(t, e, P, a, o), s.rect(t, e + a, P, 2, n));
    };
   if (
    !t.ghost &&
    ("attack" === e.act
     ? (s.rect(H + R - 1, b + 2, 6, P, t.top), s.rect(H + R + 5, b + 2, 2, P, q))
     : "cast" === e.act || "victory" === e.act
       ? (s.rect(H + R - 1, b - 6, P, 7, t.top),
         s.rect(H + R - 1, b - 8, P, 2, q),
         G || (s.rect(H - P + 1, b - 6, P, 7, t.top), s.rect(H - P + 1, b - 8, P, 2, q)))
       : G
         ? _(H + 3 + 2 * h + $, b + 1, j - 1, L, q)
         : S
           ? _(H + R - 2 + h, b + 1, j - 1, L, q)
           : (0 !== i && 4 !== i) ||
             (_(H - P + 1, b + 1 + (h > 0 ? 1 : 0), j - 1, t.top, q),
             _(H + R - 1, b + 1 + (h < 0 ? 1 : 0), j - 1, L, q)),
    t.cane && !C && (s.rect(H + R + 1, b + 4, 1, g - b - 4, "#7a5030"), s.rect(H + R, b + 3, 2, 1, "#7a5030")),
    t.key && !C && (s.rect(H + R + 1, b + 2, 1, g - b - 6, "#c9a13a"), s.ell(H + R + 1.5, b + 1, 1.6, 1.6, "#d9b44a"), s.rect(H + R + 2, g - 6, 2, 1, "#c9a13a")),
    t.lamp && 4 !== i && (s.rect(H + R, b + 2, 4, 1, "#8a6a3a"), s.rect(H + R + 3, b + 3, 1, 2, "#8a6a3a"), s.ell(H + R + 3.5, b + 7, 2.6, 2.2, t.lamp), s.set(H + R + 3, b + 6, "#fffaf0"), s.set(H + R + 5, b + 9, "#c43c3c")),
    t.pack && (C ? (s.rect(H + 1, b, R - 2, f - 1, t.pack), s.rect(H + 1, b + 2, R - 2, 1, o(t.pack, -0.25)), s.rect(H + 1, b + 5, R - 2, 1, o(t.pack, -0.25))) : G && s.rect(H - 3, b, 3, f - 1, t.pack)),
    t.shield && 4 !== i)
   ) {
    const t = G ? H + R - 1 : 0 === i ? H - 4 : H + R - 1;
    (s.ell(t + 2, b + 4, 3, 4, "#d8efff"), s.ell(t + 2, b + 4, 2, 3, "#ffffff"), s.set(t + 1, b + 2, "#fff"));
   }
   const D = k + $ + (G ? 1 : 0),
    B = Math.round(w),
    z = 0 === i ? 11 : 1 === i ? 9 : 2 === i ? 5 : 3 === i ? 3 : 0,
    A = 0 === i ? D : 1 === i ? D + 2 : 2 === i ? D + 4 : D + 6;
   (s.ell(D, B, p, p - 0.3, t.skin),
    s.ell(D, B, p, p - 0.3, M, (t, e) => t >= D + p - 2 && e > B),
    0 === i && "long" !== t.style && (s.set(D - p - 0.5, B + 1, t.skin), s.set(D + p - 0.5, B + 1, M)),
    G && s.set(D - 1, B + 1, M));
   if ("bald" === t.style ? null : t.hair) {
    const e = "spiky" === t.style ? 1.2 : "bob" === t.style || "long" === t.style ? 1 : 0.6;
    if (
     (s.ell(
      D,
      B - 0.8,
      p + e,
      p - 0.2 + 0.6 * e,
      (e, a) => (a < B - 3 && e < D - 1 ? v : e > D + 3 || a > B + 1 ? x : t.hair),
      (e, a) =>
       !((t, e) => z && e >= B - 2 && t >= A - z / 2 && t < A + z / 2)(e, a) &&
       (a < B + ("bob" === t.style || "long" === t.style ? 5 : "spiky" === t.style ? 1 : 0) ||
        (i >= 3 && a < B + p - 2) ||
        (G && e < D + 1 && a < B + 4)),
     ),
     z)
    )
     for (let e = Math.floor(A - z / 2); e < A + z / 2; e++) {
      const a = (e + ("spiky" === t.style ? 0 : 1)) % 3 == 0 ? 1 : 0;
      (s.set(e, B - 2, t.hair), a && s.set(e, B - 1, t.hair));
     }
    if ("spiky" === t.style) {
     ((G
      ? [
         [-6, 2, -2],
         [-3, 4, -1],
         [0, 4, 0],
         [3, 3, 1],
        ]
      : [
         [-7, 2, -2],
         [-4, 4, -1],
         [0, 5, 0],
         [4, 4, 1],
         [7, 2, 2],
        ]
     ).forEach(([e, a, o], n) => {
      const i = D + e,
       r = B - p + 2 + 0.35 * Math.abs(e);
      for (let e = 0; e < a; e++) {
       const l = Math.max(1, Math.round(3 - (3 * e) / a));
       s.rect(Math.round(i - l / 2 + (o * e) / a), Math.round(r - e), l, 1, e > a - 2 ? v : n % 2 ? x : t.hair);
      }
     }),
      (0 !== i && 1 !== i) || (s.set(D - p - 1, B, t.hair), s.set(D + p, B, x)));
    }
    if ("ponytail" === t.style && 0 !== i) {
     const e = 4 === i ? D : 3 === i ? D - 3 : D - p;
     (s.rect(e - 1, B - 1, 3, 9, t.hair),
      s.rect(e, B + 7, 2, 3, x),
      s.rect(e - 2, B - 2, 2, 2, "#ff5a8a"),
      s.rect(e + 2, B - 2, 2, 2, "#ff5a8a"),
      s.set(e + 1, B - 2, "#d83a6a"),
      s.set(e, B - 2, "#d83a6a"));
    }
    if (
     ("ponytail" === t.style &&
      0 === i &&
      (s.set(D + p, B - 1, t.hair), s.set(D + p + 1, B, t.hair), s.set(D + p + 1, B + 1, x)),
     "bun" === t.style)
    ) {
     const e = 0 === i ? D : 2 === i ? D - 4 : D - 2;
     (s.ell(e, B - p - 0.5, 2.6, 2.2, t.hair), s.set(e - 1, B - p - 1.5, v));
    }
    ("long" === t.style && C && s.rect(D - 6, B, 12, f + 2, t.hair),
     "bob" === t.style && C && s.rect(D - p, B, 2 * p, 4, x));
    t.clip && 4 !== i && (s.rect(D + (2 === i ? 1 : -p + 1), B - p + 3, 2, 1, t.clip), s.set(D + (2 === i ? 2 : -p + 2), B - p + 2, t.clip));
    t.hood && C && s.rect(D - p, B - p, 2 * p, p + 3, t.hood);
   }
   if (
    ("straw" === t.hat &&
     (s.ell(D, B - 4, p + 4, 2.2, "#e8c86a"),
     s.ell(D, B - 6, p - 2, 3, "#f0d47a"),
     s.rect(D - p + 2, B - 5, 2 * p - 4, 1, "#c84a3a")),
    "helmet" === t.hat &&
     (s.ell(D, B - 3, p + 0.8, p - 2.5, "#ffcf3f", (t, e) => e < B - 1),
     s.rect(D - p - 1, B - 2, 2 * p + 2, 1, "#e0a820")),
    "sailor" === t.hat &&
     (s.ell(D, B - 4, p, 3, "#f8f8f8"),
     s.rect(D - p + 1, B - 3, 2 * p - 2, 1, "#2a3a6a"),
     s.rect(D - 2, B - 7, 4, 1, "#2a3a6a")),
    "top" === t.hat &&
     (s.ell(D, B - p + 1, p + 2, 1.4, "#2a2433"),
     s.rect(D - 4, B - p - 6, 8, 6, "#2a2433"),
     s.rect(D - 4, B - p - 2, 8, 1, "#d9a630" === t.top ? "#d8433b" : "#8a2a2a")),
    "sun" === t.hat &&
     (s.ell(D, B - 4, p + 4, 2, "#f0d47a"),
     s.ell(D, B - 6, p - 2, 3, "#e8c86a"),
     s.rect(D - 3, B - 10, 6, 2, "#2f4f8f"),
     s.rect(D - 2, B - 10, 1, 2, "#7fb0ff"),
     s.rect(D + 1, B - 10, 1, 2, "#7fb0ff")),
    "mill" === t.hat)
   ) {
    (s.ell(D, B - 4, p + 0.5, p - 3, "#4fb06a", (t, e) => e < B - 2), s.rect(D, B - p - 5, 1, 4, "#ddd"));
    (Math.floor(10 * (e.t || 0)) % 2 ? s.rect(D - 3, B - p - 5, 7, 1, "#fff") : s.rect(D, B - p - 8, 1, 7, "#fff"),
     s.set(D, B - p - 5, "#ff6a4a"));
   }
   if (
    ("crown" === t.hat &&
     (s.rect(D - 5, B - p + 1, 10, 2, "#ffd23a"),
     [-4, 0, 4].forEach((t) => {
      s.rect(D + t - 1, B - p - 1, 2, 2, "#ffd23a");
     }),
     s.rect(D - 1, B - p, 2, 2, "#bfe6ff"),
     s.set(D, B - p, "#ffffff")),
    t.antenna &&
     [
      [-3, -1],
      [3, 1],
     ].forEach(([t, e]) => {
      (s.set(D + t, B - p - 1, "#3a8a5a"),
       s.set(D + t + e, B - p - 2, "#3a8a5a"),
       s.set(D + t + 2 * e, B - p - 3, "#fff6a8"));
     }),
    t.goggles && 4 !== i)
   ) {
    const t = B - 3;
    (s.rect(D - p + 1, t, 2 * p - 2, 1, "#3a3a4a"),
     z && (s.rect(A - 3, t - 1, 2, 2, "#9ef0ff"), i < 2 && s.rect(A + 1, t - 1, 2, 2, "#9ef0ff")));
   }
   if (z) {
    const a = B + 1,
     n = 3,
     r = (e, o) => {
      (s.rect(e, a, o ? 2 : 1, n, t.eyes), s.set(e, a, "#ffffff"));
     },
     c = "hurt" === e.act ? "hurt" : "victory" === e.act ? "happy" : "normal";
    if (
     ("hurt" === c
      ? 0 === i
        ? (s.rect(D - 4, a + 1, 2, 1, t.eyes), s.rect(D + 2, a + 1, 2, 1, t.eyes))
        : s.rect(A, a + 1, 2, 1, t.eyes)
      : "happy" === c
        ? 0 === i
          ? (s.set(D - 4, a + 1, t.eyes),
            s.set(D - 3, a, t.eyes),
            s.set(D - 2, a + 1, t.eyes),
            s.set(D + 2, a + 1, t.eyes),
            s.set(D + 3, a, t.eyes),
            s.set(D + 4, a + 1, t.eyes))
          : (s.set(A, a + 1, t.eyes), s.set(A + 1, a, t.eyes), s.set(A + 2, a + 1, t.eyes))
        : 0 === i
          ? (r(D - 4, !0), r(D + 2, !0))
          : 1 === i
            ? (r(D - 1, !0), r(D + 4, !1))
            : 2 === i && r(D + 3, !1),
     0 === i && (s.set(D - 5, a + 3, "#ff9a9a"), s.set(D + 4, a + 3, "#ff9a9a")),
     i <= 1)
    ) {
     const n = a + 4 + (l ? 0 : 1);
     s.rect(0 === i ? D - 1 : D + 1, n, 2, 1, "attack" === e.act || "happy" === c ? "#a83a3a" : o(t.skin, -0.45));
    }
    if (
     (2 === i && (s.set(D + p, B + 2, t.skin), s.set(D + 3, a + 4, o(t.skin, -0.45))),
     t.glasses && i < 3 && s.rect(A - (0 === i ? 5 : 2), a - 1, 0 === i ? 11 : 6, 1, "#3a3a4a"),
     t.beard)
    ) {
     const e = 0 === i ? 9 : 1 === i ? 7 : 4;
     (s.rect(A - Math.floor(e / 2), B + 4, e, 3, t.beard), s.rect(A - Math.floor(e / 2) + 1, B + 7, e - 2, 1, t.beard));
    }
    if (
     (t.mustache &&
      (s.rect(A - 2, B + 4, 4, 1, t.mustache), s.set(A - 3, B + 5, t.mustache), s.set(A + 2, B + 5, t.mustache)),
     t.mask && z)
    ) {
     const e = Math.max(3, z - 1);
     (s.rect(Math.round(A - e / 2), B + 2, e, 3, t.mask), s.rect(Math.round(A - e / 2), B + 4, e, 1, o(t.mask, -0.2)));
    }
   }
   return (
    "attack" === e.act &&
     e.weapon &&
     (function (t, e, a, s) {
      if ("stick" === e) for (let e = 0; e < 9; e++) t.set(a + e, s - 0.6 * e, "#9a6a3a");
      else
       "candle" === e
        ? (t.rect(a, s - 4, 2, 5, "#f4f1e0"), t.set(a, s - 5, "#ffb02e"), t.set(a + 1, s - 6, "#fff6a8"))
        : "torch" === e
          ? (t.rect(a, s - 1, 6, 3, "#4a4a5a"), t.rect(a + 6, s - 2, 2, 5, "#ffe58a"), t.set(a + 8, s, "#ffffff"))
          : "laser" === e && (t.rect(a, s, 5, 2, "#d8433b"), t.rect(a + 5, s, 7, 1, "#ff4a4a"));
     })(s, e.weapon, H + R + 6, b + 2),
    "guard" === e.act && s.rect(H + R - 1, b + 1, 3, 6, t.top),
    s.outline(a),
    t.glow && (s.set(D - p - 2, B - 3, t.glow), s.set(D + p + 2, B + 2, t.glow)),
    s
   );
  }
  const p = ["w0", "w1", "w2", "w3", "i0", "i1", "attack", "cast", "hurt", "victory", "guard", "ko"],
   h = {};
  const m = {};
  return {
   sheet: function (a, s, o, n) {
    const i = a + "|" + JSON.stringify(s || {}) + "|" + (o || 0) + "|" + (n || "");
    if (h[i]) return h[i];
    const r = d(a, s, o),
     l = document.createElement("canvas");
    ((l.width = t * p.length), (l.height = 352));
    const c = l.getContext("2d"),
     m = "me" !== a && window.Assets && Assets.on() && Assets.man.sprites[i],
     u = m && Assets.img("sprites/" + m);
    if (u) {
     c.drawImage(u, 0, 0);
     const a = { canvas: l, FW: t, FH: e, COLS: p, spec: r };
     return ((h[i] = a), a);
    }
    for (let a = 0; a < 8; a++) {
     const s = a <= 4 ? a : 8 - a,
      o = a > 4;
     p.forEach((i, l) => {
      const d = { dir: s, t: 0.4 * l };
      "w" === i[0]
       ? (d.walk = Number(i[1]))
       : "i" === i[0]
         ? (d.idle = Number(i[1]))
         : ((d.act = i), (d.dir = 2), (d.weapon = n));
      f(r, d).draw(c, l * t, a * e, o);
     });
    }
    const g = { canvas: l, FW: t, FH: e, COLS: p, spec: r };
    return ((h[i] = g), g);
   },
   monster: function (t, e) {
    const a = t + (e = e || 40);
    if (m[a]) return m[a];
    const s = document.createElement("canvas");
    ((s.width = e), (s.height = e));
    const o = [],
     n = { canvas: s, ready: !1 };
    Object.defineProperty(n, "onready", {
     set(t) {
      t && (n.ready ? t() : o.push(t));
     },
     get: () => null,
    });
    let i = new Image();
    function r() {
     ((n.ready = !0),
      o.splice(0).forEach((t) => {
       try {
        t();
       } catch (t) {}
      }));
    }
    i.onload = () => {
     const t = s.getContext("2d");
     let a;
     ((t.imageSmoothingEnabled = !0), t.drawImage(i, 1, 1, e - 2, e - 2));
     try {
      a = t.getImageData(0, 0, e, e);
     } catch (t) {
      return void r();
     }
     const o = a.data;
     for (let t = 0; t < o.length; t += 4) {
      o[t + 3] = o[t + 3] > 110 ? 255 : 0;
      for (let e = 0; e < 3; e++) o[t + e] = 32 * Math.round(o[t + e] / 32);
     }
     const n = (t, a) => (t < 0 || a < 0 || t >= e || a >= e ? 0 : o[4 * (a * e + t) + 3]),
      l = [];
     for (let t = 0; t < e; t++)
      for (let a = 0; a < e; a++)
       !n(a, t) && (n(a + 1, t) || n(a - 1, t) || n(a, t + 1) || n(a, t - 1)) && l.push(4 * (t * e + a));
     l.forEach((t) => {
      ((o[t] = 26), (o[t + 1] = 19), (o[t + 2] = 34), (o[t + 3] = 255));
     });
     let c = 0,
      d = e;
     for (let t = 0; t < e; t++)
      for (let a = 0; a < e; a++) o[4 * (t * e + a) + 3] && (t > c && (c = t), t < d && (d = t));
     (t.clearRect(0, 0, e, e), t.putImageData(a, 0, e - 1 - c), r());
    };
    const l = window.Assets && Assets.img("monsters/px/" + t + "_" + e + ".png");
    if (l) {
     const t = s.getContext("2d");
     return ((t.imageSmoothingEnabled = !1), t.drawImage(l, 0, 0, e, e), r(), (m[a] = n), n);
    }
    i.onerror = () => r();
    const c = window.YG_MPX && window.YG_MPX[t + "_" + e];
    if (c) {
     const o = new Image();
     return (
      (o.onload = () => {
       const t = s.getContext("2d");
       ((t.imageSmoothingEnabled = !1), t.drawImage(o, 0, 0, e, e), r());
      }),
      (o.onerror = () => {
       i.src =
        "data:image/svg+xml;charset=utf-8," +
        encodeURIComponent(
         Art.monsterRaw(t).replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"'),
        );
      }),
      (o.src = c),
      (m[a] = n),
      n
     );
    }
    {
     const e = window.Assets && Assets.img("monsters/" + t + ".svg");
     if (e) {
      const t = i.onload;
      ((i = e), t());
     } else
      i.src =
       "data:image/svg+xml;charset=utf-8," +
       encodeURIComponent(
        Art.monsterRaw(t).replace("<svg", '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"'),
       );
    }
    return ((m[a] = n), n);
   },
   clear: function (t) {
    Object.keys(h).forEach((e) => {
     (t && !e.startsWith(t)) || delete h[e];
    });
   },
   keys: () => Object.keys(h),
   FW: t,
   FH: e,
   COLS: p,
   dirOf: (t, e) => {
    if (!t && !e) return null;
    const a = Math.atan2(e, t);
    return [2, 1, 0, 7, 6, 5, 4, 3][(Math.round(a / (Math.PI / 4)) + 8) % 8];
   },
   spec: d,
   SKIN: i,
   HAIR: r,
   shade: o,
  };
 })();
const PK = (() => {
  const t = "#4a2e1c",
   e = (t) => (
    3 === (t = t.replace("#", "")).length &&
     (t = t
      .split("")
      .map((t) => t + t)
      .join("")),
    [parseInt(t.slice(0, 2), 16), parseInt(t.slice(2, 4), 16), parseInt(t.slice(4, 6), 16)]
   ),
   a = (t, e, a) =>
    "#" +
    [t, e, a]
     .map((t) =>
      Math.max(0, Math.min(255, Math.round(t)))
       .toString(16)
       .padStart(2, "0"),
     )
     .join(""),
   s = (t, s) => {
    const [o, n, i] = e(t);
    return s < 0
     ? a(o * (1 + s) + 20 * -s, n * (1 + s) + 8 * -s, i * (1 + 1.15 * s))
     : a(o + (255 - o) * s, n + (250 - n) * s, i + (232 - i) * s);
   },
   o = (t) => () => ((t = (16807 * t) % 2147483647) - 1) / 2147483646;
  let n = null;
  function i() {
   if (n) return n;
   const t = document.createElement("canvas");
   t.width = t.height = 128;
   const e = t.getContext("2d"),
    a = o(77);
   for (let t = 0; t < 520; t++) {
    const t = 128 * a(),
     s = 128 * a(),
     o = 6.28 * a(),
     n = 2 + 7 * a();
    ((e.strokeStyle = a() < 0.5 ? "rgba(90,60,30,.10)" : "rgba(255,250,235,.16)"),
     (e.lineWidth = 0.6 + 0.6 * a()),
     e.beginPath(),
     e.moveTo(t, s),
     e.lineTo(t + Math.cos(o) * n, s + Math.sin(o) * n),
     e.stroke());
   }
   for (let t = 0; t < 900; t++)
    ((e.fillStyle = a() < 0.5 ? "rgba(80,50,20,.07)" : "rgba(255,255,240,.09)"),
     e.fillRect(128 * a(), 128 * a(), 1, 1));
   return ((n = t), t);
  }
  const r = {
   ell: (t, e, a, s, o) => (n) => n.ellipse(t, e, a, s, o || 0, 0, 2 * Math.PI),
   rect: (t, e, a, s, o) => (n) => {
    ((o = Math.min(o || 0, a / 2, s / 2)),
     n.moveTo(t + o, e),
     n.arcTo(t + a, e, t + a, e + s, o),
     n.arcTo(t + a, e + s, t, e + s, o),
     n.arcTo(t, e + s, t, e, o),
     n.arcTo(t, e, t + a, e, o),
     n.closePath());
   },
   poly: (t) => (e) => {
    (t.forEach(([t, a], s) => (s ? e.lineTo(t, a) : e.moveTo(t, a))), e.closePath());
   },
   leaf: (t, e, a, s, o) => (n) => {
    const i = Math.cos(o),
     r = Math.sin(o),
     l = (e, a) => t + e * i - a * r,
     c = (t, a) => e + t * r + a * i;
    (n.moveTo(l(-a / 2, 0), c(-a / 2, 0)),
     n.quadraticCurveTo(l(0, -s), c(0, -s), l(a / 2, 0), c(a / 2, 0)),
     n.quadraticCurveTo(l(0, s), c(0, s), l(-a / 2, 0), c(-a / 2, 0)),
     n.closePath());
   },
   blob: (t, e, a, s, o, n) => (i) => {
    const r = [];
    for (let i = 0; i < s; i++) {
     const l = (i / s) * Math.PI * 2,
      c = a * (1 - (n || 0.16) + o() * (n || 0.16) * 2);
     r.push([t + Math.cos(l) * c, e + Math.sin(l) * c * 0.9]);
    }
    i.moveTo((r[0][0] + r[s - 1][0]) / 2, (r[0][1] + r[s - 1][1]) / 2);
    for (let t = 0; t < s; t++) {
     const e = r[t],
      a = r[(t + 1) % s];
     i.quadraticCurveTo(e[0], e[1], (e[0] + a[0]) / 2, (e[1] + a[1]) / 2);
    }
    i.closePath();
   },
   scallop: (t, e, a, s) => (o) => {
    for (let n = 0; n < s; n++) {
     const i = (n / s) * Math.PI * 2,
      r = ((n + 1) / s) * Math.PI * 2,
      l = (i + r) / 2,
      c = t + Math.cos(i) * a,
      d = e + Math.sin(i) * a,
      f = t + Math.cos(r) * a,
      p = e + Math.sin(r) * a,
      h = t + Math.cos(l) * a * 1.22,
      m = e + Math.sin(l) * a * 1.22;
     (n || o.moveTo(c, d), o.quadraticCurveTo(h, m, f, p));
    }
    o.closePath();
   },
   flower: (t, e, a, s) => (o) => {
    s = s || 5;
    for (let n = 0; n < s; n++) {
     const i = (n / s) * Math.PI * 2;
     (o.moveTo(t, e),
      o.ellipse(t + Math.cos(i) * a * 0.62, e + Math.sin(i) * a * 0.62, 0.5 * a, 0.32 * a, i, 0, 2 * Math.PI));
    }
   },
  };
  return {
   INK: t,
   shade: s,
   rng: o,
   fibre: i,
   grain: function (t, e, a, s, o, n) {
    const r = t.createPattern(i(), "repeat");
    (t.save(), (t.globalAlpha = null == n ? 1 : n), (t.fillStyle = r), t.fillRect(e, a, s, o), t.restore());
   },
   cut: function (e, a, o, n) {
    const i = (n = n || {}).s || 1;
    (e.save(),
     (e.shadowColor = n.shadow || "rgba(70,40,16,.38)"),
     (e.shadowBlur = (null == n.blur ? 2.2 : n.blur) * i),
     (e.shadowOffsetX = -0.8 * i),
     (e.shadowOffsetY = 1.6 * i),
     (e.fillStyle = o),
     e.beginPath(),
     a(e),
     e.fill(),
     e.restore(),
     !1 !== n.lip &&
      (e.save(),
      e.beginPath(),
      a(e),
      e.clip(),
      e.translate(-1.1 * i, 1.5 * i),
      e.beginPath(),
      a(e),
      (e.lineWidth = 1.6 * i),
      (e.strokeStyle = n.lip || s(o, 0.32)),
      (e.globalAlpha = 0.85),
      e.stroke(),
      e.restore()),
     n.edge &&
      (e.save(),
      e.beginPath(),
      a(e),
      (e.lineWidth = n.edge * i),
      (e.strokeStyle = n.ink || t),
      e.stroke(),
      e.restore()));
   },
   P: r,
   inkEdge: function (a, s, o) {
    const n = a.width,
     i = a.height,
     r = a.getContext("2d");
    let l;
    try {
     l = r.getImageData(0, 0, n, i);
    } catch (t) {
     return;
    }
    const c = l.data,
     d = new Uint8Array(n * i);
    for (let t = 0; t < n * i; t++) d[t] = c[4 * t + 3] > 120 ? 1 : 0;
    const [f, p, h] = e(o || t),
     m = s * s,
     u = [];
    for (let t = -Math.ceil(s); t <= Math.ceil(s); t++)
     for (let e = -Math.ceil(s); e <= Math.ceil(s); e++) e * e + t * t <= m && (e || t) && u.push([e, t]);
    for (let t = 0; t < i; t++)
     for (let e = 0; e < n; e++) {
      const a = t * n + e;
      if (d[a]) continue;
      let s = !1;
      for (let a = 0; a < u.length && !s; a++) {
       const o = e + u[a][0],
        r = t + u[a][1];
       o >= 0 && r >= 0 && o < n && r < i && d[r * n + o] && (s = !0);
      }
      s && ((c[4 * a] = f), (c[4 * a + 1] = p), (c[4 * a + 2] = h), (c[4 * a + 3] = 255));
     }
    r.putImageData(l, 0, 0);
   },
   hex: e,
  };
 })();


// ==== art/03b_models3d.js ====
// ===== Blender 3D GLB Loader & Model Registry (Three.js r149 compatible) =====
const Models3D = (() => {
  const CHAR_MAP = {
    me: "me",
    wadan: "wadan",
    deng: "deng",
    ji: "ji",
    yan: "yan",
    li: "li",
    grandma: "grandma",
    farmer: "farmer",
    oldfarmer: "oldfarmer",
    pastor: "pastor",
    soup: "soup",
    bunun: "bunun",
    tao: "tao",
    keeper: "keeper",
    librarian: "librarian",
    paiwan: "paiwan",
    tsou: "tsou",
    temple: "temple",
    tribeman: "tribeman",
    churchlady: "churchlady",
    boatman: "boatman",
    cloth: "cloth",
    craft: "craft",
    basket: "basket",
    teacher: "teacher",
    teacher3: "teacher3",
    teacher5: "teacher5",
    rukai: "rukai",
    tangyuan: "tangyuan",
    nurse: "nurse",
    police: "police",
    monument: "monument",
    foreign: "foreign",
    vendor: "vendor",
    vendor5: "vendor5",
    shop: "vendor",
    kid: "kid",
  };
  const MON_MAP = {
    // Bosses
    statue: "statue",
    giant: "giant",
    beast: "beast",
    shadow: "shadow",
    ji: "ji_boss",
    // Small monsters & elites (all 16 + fog0 alias)
    fog0: "blamefog",
    blamefog: "blamefog",
    ashcrow: "ashcrow",
    muteowl: "muteowl",
    wallfog: "wallfog",
    crane: "crane",
    dozer: "dozer",
    noonfog: "noonfog",
    glaremoth: "glaremoth",
    sundial: "sundial",
    samefog: "samefog",
    dimlantern: "dimlantern",
    greymoon: "greymoon",
    forgetfog: "forgetfog",
    stopgear: "stopgear",
    pendulum: "pendulum",
    residue: "residue",
    // Chapter 1-5 overworld myth monsters (30 total)
    m1a: "m1a", m1b: "m1b", m1c: "m1c", m1d: "m1d", m1e: "m1e", m1f: "m1f",
    m2a: "m2a", m2b: "m2b", m2c: "m2c", m2d: "m2d", m2e: "m2e", m2f: "m2f",
    m3a: "m3a", m3b: "m3b", m3c: "m3c", m3d: "m3d", m3e: "m3e", m3f: "m3f",
    m4a: "m4a", m4b: "m4b", m4c: "m4c", m4d: "m4d", m4e: "m4e", m4f: "m4f",
    m5a: "m5a", m5b: "m5b", m5c: "m5c", m5d: "m5d", m5e: "m5e", m5f: "m5f",
  };
  const BLDG_MAP = {
    clock: "b_clock_tower",
    atayal: "b_atayal_house",
    temple: "b_earth_temple",
    church: "b_tribal_church",
    qilou: "b_qilou_shophouse",
    hall: "b_calendar_hall",
  };

  const CACHE = {};
  let loadPromise = null;

  // Shared smooth 64x1 watercolor ramp for commercial Switch/Ghibli cel-shading
  const toonGrad = (() => {
    const w = 64;
    const data = new Uint8Array(w * 4);
    const ss = (a, b, x) => {
      const t = Math.max(0, Math.min(1, (x - a) / (b - a)));
      return t * t * (3 - 2 * t);
    };
    for (let i = 0; i < w; i++) {
      const x = i / (w - 1);
      let v = 0.64;
      if (x < 0.25) v = 0.64 + 0.08 * ss(0.0, 0.25, x);
      else if (x < 0.55) v = 0.72 + 0.14 * ss(0.25, 0.55, x);
      else if (x < 0.85) v = 0.86 + 0.08 * ss(0.55, 0.85, x);
      else v = 0.94 + 0.04 * ss(0.85, 1.0, x);
      const byte = Math.min(250, Math.round(v * 255));
      data[i * 4] = byte;
      data[i * 4 + 1] = byte;
      data[i * 4 + 2] = byte;
      data[i * 4 + 3] = 255;
    }
    const tex = new THREE.DataTexture(data, w, 1, THREE.RGBAFormat);
    tex.minFilter = THREE.LinearFilter;
    tex.magFilter = THREE.LinearFilter;
    tex.generateMipmaps = false;
    tex.needsUpdate = true;
    tex.userData.keep = 1;
    return tex;
  })();

  // ===== 依三視圖重建的模型（tools/models3d/build93.py）=====
  // 貼圖＝前／側／背三張原圖；頂點有三組 UV（uv＝正面、uvS＝側面、uvB＝背面）與遮擋補色（_occf/_occs/_occb）。
  // 鏡頭在模型正面 ±62° 只用正面原圖、62°～118° 用側面、其餘用背面（交界約 2°），每個角度看都和三視圖一樣。
  // 但每個面若幾乎和那張圖的方向垂直（例如從斜後方看時身體的側面），改用最正對它的那張圖，
  // 不會把圖片邊緣（垂在身旁的鑰匙、手）拉成一長條。
  // 被手臂、道具擋住的身體改用補色，不會出現第二隻手。原圖已畫好明暗 → 法線 75% 朝向鏡頭，光線均勻。
  // VP_TILT：依鏡頭仰角把模型沿視線方向剪切（y' = y/cos(p) + z·tan(p)，p＝仰角×VP_TILT），
  // 從斜上方看時，人物仍像三視圖那樣正對鏡頭站著，不會露出拉長的頭頂；建築用 0（保持真實 3D）。
  // 腳底附近（離地 0.18 以內）剪切逐漸減為 0，腳跟、裙襬後緣不會被壓到地面下。
  // soft＝人物：身體（頭以外）依「表面朝哪裡」混合前／側／背三張圖（斜看時身體側面用側面圖，不會把正面圖拉長貼上去）；
  // 頭部維持依鏡頭方向選一張圖（臉不會出現兩組五官）。怪物的臉常畫在身體上，維持原本做法。
  function applyViewProj(mat, tilt, soft) {
    mat.defines = Object.assign({}, mat.defines, { VP_TILT: (tilt || 0).toFixed(3), VP_TILT_ON: tilt ? 1 : 0, VP_SOFT: soft ? 1 : 0 });
    mat.userData.vpTilt = tilt || 0;
    mat.userData.vpSoft = soft ? 1 : 0;
    mat.customProgramCacheKey = () => "viewProj6_" + (tilt || 0) + "_" + (soft ? 1 : 0);
    mat.onBeforeCompile = (sh) => {
      const hp = mat.userData.headPivot || [0, 0, 0];
      sh.uniforms.uHP = { value: new THREE.Vector3(hp[0], hp[1], hp[2]) };
      sh.vertexShader = sh.vertexShader
        .replace("#include <common>", "#include <common>\nuniform vec3 uHP; float hA; float hWt;\nattribute vec2 uvS; attribute vec2 uvB; attribute vec4 _occf; attribute vec4 _occs; attribute vec4 _occb;\nvarying vec2 vUvF; varying vec2 vUvS; varying vec2 vUvB; varying vec3 vVW; varying vec4 vOF; varying vec4 vOS; varying vec4 vOB;")
        .replace("#include <uv_vertex>", "#include <uv_vertex>\nhA = 0.0; hWt = 0.0;\nvUvF = uv; vUvS = uvS; vUvB = uvB; vOF = _occf; vOS = _occs; vOB = _occb;\n{\n#if __VERSION__ >= 300\n vec3 od = inverse(mat3(modelMatrix)) * (cameraPosition - modelMatrix[3].xyz);\n#else\n vec3 od = transpose(mat3(modelMatrix)) * (cameraPosition - modelMatrix[3].xyz);\n#endif\n vec2 h = normalize(od.xz + vec2(1e-4, 0.0)); float th = atan(abs(h.x), h.y);\n float wf = 1.0 - smoothstep(1.065, 1.10, th); float wb = smoothstep(2.04, 2.075, th);\n vVW = vec3(wf, max(0.0, 1.0 - wf - wb), wb); vec3 nb = normalize(normal); float an = abs(nb.z), ax = abs(nb.x); float gF = (1.0 - smoothstep(0.22, 0.42, an)) * smoothstep(-0.05, 0.1, ax - an); float gS = (1.0 - smoothstep(0.08, 0.2, ax)) * smoothstep(-0.05, 0.1, an - ax); float mv = (vVW.x + vVW.z) * gF; vVW.x *= 1.0 - gF; vVW.z *= 1.0 - gF; vVW.y += mv; float ms = vVW.y * gS * (1.0 - gF); vVW.y -= ms; if (nb.z >= 0.0) vVW.x += ms; else vVW.z += ms;\n#if VP_SOFT == 1\n { float cF = max(0.0, h.y), cB = max(0.0, -h.y), cS = abs(h.x); float nF = max(0.0, nb.z), nB = max(0.0, -nb.z), nS = abs(nb.x); vec3 w = vec3(pow(nF + 0.06, 4.0) * pow(cF + 0.06, 3.0) * (0.03 + _occf.a), pow(nS + 0.06, 4.0) * pow(cS + 0.06, 3.0) * (0.03 + _occs.a), pow(nB + 0.06, 4.0) * pow(cB + 0.06, 3.0) * (0.03 + _occb.a)); w /= (w.x + w.y + w.z + 1e-6); float hw = 0.0;\n#ifdef USE_SKINNING\n if (abs(skinIndex.x - 3.0) < 0.5) hw += skinWeight.x; if (abs(skinIndex.y - 3.0) < 0.5) hw += skinWeight.y; if (abs(skinIndex.z - 3.0) < 0.5) hw += skinWeight.z; if (abs(skinIndex.w - 3.0) < 0.5) hw += skinWeight.w;\n#endif\n float ph = atan(h.x, h.y); float t_ = abs(ph); float r_ = t_ < 1.0825 ? clamp((t_ - 0.45) * 0.9, 0.0, 0.55) : (t_ < 2.0575 ? 1.5708 - (1.5708 - t_) * 0.4 : max(t_, 2.2)); hWt = hw; hA = sign(ph) * (t_ - r_) * hw; float th2 = r_; float wf2 = 1.0 - smoothstep(1.065, 1.10, th2); float wb2 = smoothstep(2.04, 2.075, th2); vec3 vH = vec3(wf2, max(0.0, 1.0 - wf2 - wb2), wb2); float mv2 = (vH.x + vH.z) * gF; vH.x *= 1.0 - gF; vH.z *= 1.0 - gF; vH.y += mv2; float ms2 = vH.y * gS * (1.0 - gF); vH.y -= ms2; if (nb.z >= 0.0) vH.x += ms2; else vH.z += ms2; vVW = mix(w, vH, smoothstep(0.3, 0.7, hw)); }\n#endif\n }")
        .replace("#include <defaultnormal_vertex>", "#include <defaultnormal_vertex>\ntransformedNormal = normalize(mix(transformedNormal, vec3(0.0, 0.0, 1.0), 0.75));")
        .replace("#include <beginnormal_vertex>", "#include <beginnormal_vertex>\n#if VP_SOFT == 1\n{ float c_ = cos(hA), s_ = sin(hA); objectNormal = vec3(objectNormal.x * c_ + objectNormal.z * s_, objectNormal.y, -objectNormal.x * s_ + objectNormal.z * c_); }\n#endif")
        .replace("#include <begin_vertex>", "#include <begin_vertex>\n#if VP_SOFT == 1\n{ float c_ = cos(hA), s_ = sin(hA); vec3 q_ = transformed - uHP; transformed = uHP + vec3(q_.x * c_ + q_.z * s_, q_.y, -q_.x * s_ + q_.z * c_); }\n#endif")
        .replace("#include <project_vertex>", "vec4 vpW = modelMatrix * vec4(transformed, 1.0);\n#if VP_TILT_ON == 1\n{ vec3 anc = modelMatrix[3].xyz; vec3 r = vpW.xyz - anc; vec3 cd = cameraPosition - anc;\n  vec2 f = normalize(cd.xz + vec2(1e-4, 0.0)); float p = atan(cd.y, length(cd.xz)) * float(VP_TILT);\n  vpW.y = anc.y + r.y / cos(p) + dot(r.xz, f) * tan(p) * clamp(r.y / 0.18, 0.0, 1.0); }\n#endif\nvec4 mvPosition = viewMatrix * vpW;\ngl_Position = projectionMatrix * mvPosition;");
      sh.fragmentShader = sh.fragmentShader
        .replace("#include <common>", "#include <common>\nvarying vec2 vUvF; varying vec2 vUvS; varying vec2 vUvB; varying vec3 vVW; varying vec4 vOF; varying vec4 vOS; varying vec4 vOB;\nvec4 vp1(sampler2D t, vec2 u, vec4 o) { vec4 c = texture2D(t, u); return vec4(mix(pow(o.rgb, vec3(2.2)), c.rgb, clamp(o.a, 0.0, 1.0)), c.a); }\nvec4 vpTex(sampler2D t) { return vp1(t, vUvF, vOF) * vVW.x + vp1(t, vUvS, vOS) * vVW.y + vp1(t, vUvB, vOB) * vVW.z; }")
        .replace("#include <map_fragment>", "#ifdef USE_MAP\n  diffuseColor *= vpTex(map);\n#endif");
    };
    // 遊戲裡常 material.clone()（受傷閃光各自獨立）；three 的 clone 不會複製 onBeforeCompile，這裡補上
    mat.clone = function () {
      const c = THREE.MeshToonMaterial.prototype.clone.call(this);
      return applyViewProj(c, this.userData.vpTilt, this.userData.vpSoft);
    };
    mat.needsUpdate = true;
    return mat;
  }

  // ===== 五視圖重建的模型（tools/models3d/five.py）=====
  // 貼圖有八個方向（0、±45、±90、±135、180；+ 方向是原圖左右鏡像），頂點各有八組 UV（uv5a～uv5d 每個 vec4 兩組）。
  // 依鏡頭在模型座標的水平角度，選最接近的兩個方向，在兩個方向的正中間 ±3.5° 交叉淡化。
  // 每個部位的貼圖只含自己看得到的像素（被擋住處已補畫），不需要遮擋補色，也不需要轉頭。
  function applyView5(mat, tilt, dim) {
    mat.defines = Object.assign({}, mat.defines, { VP_TILT: (tilt || 0).toFixed(3), VP_TILT_ON: tilt ? 1 : 0 });
    mat.userData.vpTilt = tilt || 0;
    mat.userData.vp5 = 1;
    mat.userData.vpDim = dim || 1;
    mat.customProgramCacheKey = () => "view5_3_" + (tilt || 0) + "_" + (dim || 1);
    mat.onBeforeCompile = (sh) => {
      sh.uniforms.dir8 = { value: dim === 0.82 ? 1 : 0 }; // 魔王、小怪：正面圖用到 37°（戰鬥時多半是這個角度，臉才不會變形）
      sh.vertexShader = sh.vertexShader
        .replace("#include <common>", "#include <common>\nattribute vec4 uv5a; attribute vec4 uv5b; attribute vec4 uv5c; attribute vec4 uv5d;\nvarying vec2 vU0; varying vec2 vU1; varying float vT;\nuniform float dir8;\nvec2 pick5(int k) { if (k == 0) return uv5a.xy; if (k == -1) return uv5a.zw; if (k == -2) return uv5b.xy; if (k == -3) return uv5b.zw; if (k == 4 || k == -4) return uv5c.xy; if (k == 1) return uv5c.zw; if (k == 2) return uv5d.xy; return uv5d.zw; }")
        .replace("#include <uv_vertex>", "#include <uv_vertex>\n{\n#if __VERSION__ >= 300\n vec3 od = inverse(mat3(modelMatrix)) * (cameraPosition - modelMatrix[3].xyz);\n#else\n vec3 od = transpose(mat3(modelMatrix)) * (cameraPosition - modelMatrix[3].xyz);\n#endif\n vec2 h = normalize(od.xz + vec2(1e-4, 0.0)); float q = atan(h.x, h.y) / 0.7853982; float fl = floor(q); int k0 = int(fl); int k1 = k0 + 1; if (k1 > 4) k1 -= 8; float th = dir8 > 0.5 ? (fl == 0.0 ? 0.82 : fl == -1.0 ? 0.18 : 0.5) : 0.5; vT = smoothstep(th - 0.08, th + 0.08, q - fl); vU0 = pick5(k0); vU1 = pick5(k1); }")
        .replace("#include <defaultnormal_vertex>", "#include <defaultnormal_vertex>\ntransformedNormal = normalize(mix(transformedNormal, vec3(0.0, 0.0, 1.0), 0.75));")
        .replace("#include <project_vertex>", "vec4 vpW = modelMatrix * vec4(transformed, 1.0);\n#if VP_TILT_ON == 1\n{ vec3 anc = modelMatrix[3].xyz; vec3 r = vpW.xyz - anc; vec3 cd = cameraPosition - anc;\n  vec2 f = normalize(cd.xz + vec2(1e-4, 0.0)); float p = atan(cd.y, length(cd.xz)) * float(VP_TILT);\n  vpW.y = anc.y + r.y / cos(p) + dot(r.xz, f) * tan(p) * clamp(r.y / 0.18, 0.0, 1.0); }\n#endif\nvec4 mvPosition = viewMatrix * vpW;\ngl_Position = projectionMatrix * mvPosition;");
      sh.fragmentShader = sh.fragmentShader
        .replace("#include <common>", "#include <common>\nvarying vec2 vU0; varying vec2 vU1; varying float vT;")
        .replace("#include <map_fragment>", "#ifdef USE_MAP\n  diffuseColor *= mix(texture2D(map, vU0), texture2D(map, vU1), vT);\n  diffuseColor.rgb *= " + (dim || 1).toFixed(3) + ";\n#endif");
    };
    mat.clone = function () {
      const c = THREE.MeshToonMaterial.prototype.clone.call(this);
      return applyView5(c, this.userData.vpTilt, this.userData.vpDim);
    };
    mat.needsUpdate = true;
    return mat;
  }

  // ===== 先骨架、再多邊形、最後貼圖的人物（tools/models3d/bonemesh.py）=====
  // 每張原圖各貼一層，不互相混合；UV 固定在多邊形上，手腳怎麼動都不會拉扯。
  // tilt：和其他人物一樣依鏡頭仰角剪切，讓人物正對斜上方的鏡頭站著。line：外擴的描邊層（漫畫輪廓線）。
  const TILT_GLSL = "vec4 vpW = modelMatrix * vec4(transformed, 1.0);\n{ vec3 anc = modelMatrix[3].xyz; vec3 r = vpW.xyz - anc; vec3 cd = cameraPosition - anc;\n vec2 f = normalize(cd.xz + vec2(1e-4, 0.0)); float p = atan(cd.y, length(cd.xz)) * float(VP_TILT);\n vpW.y = anc.y + r.y / cos(p) + dot(r.xz, f) * tan(p) * clamp(r.y / 0.18, 0.0, 1.0) * (1.0 - smoothstep(0.4, 0.62, -dot(r.xz, f))); }\nvec4 mvPosition = viewMatrix * vpW;\ngl_Position = projectionMatrix * mvPosition;"; // 倒地（往後躺）時不剪切，頭才不會翻面變黑
  function applyBonePaint(mat, tilt, line) {
    mat.defines = Object.assign({}, mat.defines, { VP_TILT: tilt.toFixed(3) });
    mat.userData.vpTilt = tilt;
    mat.userData.boneLine = line || 0;
    mat.customProgramCacheKey = () => "bonePaint5_" + tilt + "_" + (line || 0);
    mat.onBeforeCompile = (sh) => {
      sh.vertexShader = sh.vertexShader.replace("#include <project_vertex>", line && line !== 0.0065 ? TILT_GLSL.replace(" * (1.0 - smoothstep(0.4, 0.62, -dot(r.xz, f)))", "") : TILT_GLSL); // 怪物的描邊要和 applyView5 的剪切一模一樣，不然後仰時黑邊會跑到前面
      // 五層貼圖（0/45/90/135/180° 原圖由上到下）：依身體面對鏡頭的角度選層；從角色左側看時用鏡像 UV（uvS）
      if (!line) {
        sh.vertexShader = sh.vertexShader
          .replace("#include <common>", "#include <common>\nattribute vec2 uvS; varying vec2 vU0; varying vec2 vU1; varying float vT;\nvec2 lay(float k) { float a = min(abs(k), 4.0); vec2 u = k > 0.5 && k < 3.5 ? uvS : uv; return vec2(u.x, (u.y + a) / 5.0); }")
          .replace("#include <uv_vertex>", "#include <uv_vertex>\n{\n#if __VERSION__ >= 300\n vec3 od = inverse(mat3(modelMatrix)) * (cameraPosition - modelMatrix[3].xyz);\n#else\n vec3 od = transpose(mat3(modelMatrix)) * (cameraPosition - modelMatrix[3].xyz);\n#endif\n vec2 h = normalize(od.xz + vec2(1e-4, 0.0)); float q = atan(h.x, h.y) / 0.7853982; float fl = floor(q); vT = smoothstep(0.47, 0.53, q - fl); vU0 = lay(fl); vU1 = lay(fl + 1.0); }");
        sh.fragmentShader = sh.fragmentShader
          .replace("#include <common>", "#include <common>\nvarying vec2 vU0; varying vec2 vU1; varying float vT;")
          .replace("#include <map_fragment>", "#ifdef USE_MAP\n diffuseColor.rgb *= mix(texture2D(map, vU0), texture2D(map, vU1), vT).rgb * 0.8;\n#endif");
      }
      if (line) sh.vertexShader = sh.vertexShader.replace("#include <begin_vertex>", "vec3 transformed = position + normal * " + line.toFixed(5) + ";");
      else sh.vertexShader = sh.vertexShader.replace("#include <defaultnormal_vertex>", "#include <defaultnormal_vertex>\ntransformedNormal = normalize(mix(transformedNormal, vec3(0.0, 0.0, 1.0), 0.6));");
    };
    const proto = Object.getPrototypeOf(mat);
    mat.clone = function () { return applyBonePaint(proto.clone.call(this), tilt, line); };
    mat.needsUpdate = true;
    return mat;
  }
  const boneLineMats = {};
  function getBoneLine(w) {
    w = w || 0.0065;
    let boneLineMat = boneLineMats[w];
    if (!boneLineMat) {
      boneLineMat = boneLineMats[w] = applyBonePaint(new THREE.MeshToonMaterial({ color: 0x000000, emissive: new THREE.Color(0x3a2418).convertSRGBToLinear(), side: THREE.BackSide }), 0.6, w) /* 不能用 Basic：three 不會給它 cameraPosition */;
      boneLineMat.userData.keep = 1;
    }
    return boneLineMat;
  }

  const COMP_CNT = { SCALAR: 1, VEC2: 2, VEC3: 3, VEC4: 4, MAT2: 4, MAT3: 9, MAT4: 16 };
  const COMP_ARR = {
    5120: Int8Array,
    5121: Uint8Array,
    5122: Int16Array,
    5123: Uint16Array,
    5125: Uint32Array,
    5126: Float32Array,
  };
  const COMP_NORM_DIV = { 5120: 127, 5121: 255, 5122: 32767, 5123: 65535 };

  function readAccessor(gltf, bin, accIdx) {
    const acc = gltf.accessors[accIdx];
    const bv = gltf.bufferViews[acc.bufferView || 0];
    const itemSize = COMP_CNT[acc.type] || 1;
    const Typed = COMP_ARR[acc.componentType];
    const bpe = Typed.BYTES_PER_ELEMENT;
    const stride = bv.byteStride || itemSize * bpe;
    const start = (bv.byteOffset || 0) + (acc.byteOffset || 0);
    const out = !acc.normalized && (acc.componentType === 5125 || acc.componentType === 5123) ? new Uint32Array(acc.count * itemSize) : new Float32Array(acc.count * itemSize);
    const dv = new DataView(bin);
    const normDiv = acc.normalized ? COMP_NORM_DIV[acc.componentType] || 1 : 0;

    for (let i = 0; i < acc.count; i++) {
      const base = start + i * stride;
      for (let j = 0; j < itemSize; j++) {
        const off = base + j * bpe;
        let v = 0;
        switch (acc.componentType) {
          case 5120: v = dv.getInt8(off); break;
          case 5121: v = dv.getUint8(off); break;
          case 5122: v = dv.getInt16(off, true); break;
          case 5123: v = dv.getUint16(off, true); break;
          case 5125: v = dv.getUint32(off, true); break;
          case 5126: v = dv.getFloat32(off, true); break;
        }
        if (normDiv && out instanceof Float32Array) {
          v = Math.max(-1, v / normDiv);
        }
        out[i * itemSize + j] = v;
      }
    }
    return { array: out, itemSize, count: acc.count };
  }

  function mapWrap(w) {
    if (w === 33071) return THREE.ClampToEdgeWrapping;
    if (w === 33648) return THREE.MirroredRepeatWrapping;
    return THREE.RepeatWrapping;
  }

  function decodeTexture(gltf, bin, texIdx) {
    const texDef = gltf.textures && gltf.textures[texIdx];
    if (!texDef || texDef.source == null) return Promise.resolve(null);
    const imgDef = gltf.images[texDef.source];
    if (!imgDef || imgDef.bufferView == null) return Promise.resolve(null);
    const bv = gltf.bufferViews[imgDef.bufferView];
    const bytes = new Uint8Array(bin, bv.byteOffset || 0, bv.byteLength);
    const blob = new Blob([bytes], { type: imgDef.mimeType || "image/png" });
    const url = URL.createObjectURL(blob);
    const sampler = (gltf.samplers && texDef.sampler != null && gltf.samplers[texDef.sampler]) || {};
    return new Promise((resolve) => {
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        const tex = new THREE.Texture(img);
        tex.flipY = false;
        tex.encoding = THREE.sRGBEncoding;
        tex.anisotropy = 4;
        tex.wrapS = mapWrap(sampler.wrapS);
        tex.wrapT = mapWrap(sampler.wrapT);
        tex.minFilter = THREE.LinearMipmapLinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.needsUpdate = true;
        tex.userData.keep = 1;
        resolve(tex);
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        resolve(null);
      };
      img.src = url;
    });
  }

  async function parseGLB(buf) {
    const dv = new DataView(buf);
    if (dv.getUint32(0, true) !== 0x46546c67 || dv.getUint32(4, true) !== 2) {
      throw new Error("Invalid GLB header");
    }
    let off = 12;
    let gltf = null;
    let bin = null;
    while (off + 8 <= buf.byteLength) {
      const len = dv.getUint32(off, true);
      const type = dv.getUint32(off + 4, true);
      const start = off + 8;
      if (type === 0x4e4f534a) {
        const txt = new TextDecoder("utf-8").decode(new Uint8Array(buf, start, len));
        gltf = JSON.parse(txt);
      } else if (type === 0x004e4942) {
        bin = buf.slice(start, start + len);
      }
      off = start + len;
    }
    if (!gltf) throw new Error("Missing glTF JSON chunk");

    // Decode all embedded textures first
    const textures = await Promise.all(
      (gltf.textures || []).map((_, idx) => decodeTexture(gltf, bin, idx))
    );

    // Build materials (MeshPhongMaterial for subtle soft highlights on eyes, hair, leather & metals)
    const materials = (gltf.materials || []).map((m) => {
      const pbr = m.pbrMetallicRoughness || {};
      const bcf = pbr.baseColorFactor || [1, 1, 1, 1];
      const ef = m.emissiveFactor || [0, 0, 0];
      const es = m.extensions && m.extensions.KHR_materials_emissive_strength && m.extensions.KHR_materials_emissive_strength.emissiveStrength;
      const map = pbr.baseColorTexture ? textures[pbr.baseColorTexture.index] : null;
      const emap = m.emissiveTexture ? textures[m.emissiveTexture.index] : null;
      const alphaMode = m.alphaMode || "OPAQUE";
      const opts = {
        color: new THREE.Color().setRGB(bcf[0], bcf[1], bcf[2]),
        emissive: new THREE.Color().setRGB(ef[0], ef[1], ef[2]),
        emissiveIntensity: (ef[0] || ef[1] || ef[2]) ? Math.min(2.2, Math.max(1.35, es || 1.4)) : 1.0,
        gradientMap: toonGrad,
        side: m.doubleSided ? THREE.DoubleSide : THREE.FrontSide,
      };
      if (map) opts.map = map;
      if (emap) opts.emissiveMap = emap;
      if (alphaMode === "MASK") {
        opts.alphaTest = m.alphaCutoff != null ? m.alphaCutoff : 0.45;
      } else if (alphaMode === "BLEND" || bcf[3] < 0.999) {
        opts.transparent = true;
        opts.opacity = bcf[3];
      }
      const mat = new THREE.MeshToonMaterial(opts);
      mat.userData.keep = 1;
      if (m.extras && m.extras.bonePaint) {
        applyBonePaint(mat, 0.6, 0);
        mat.userData.bonePaint = 1;
        mat.userData.keep = 1;
      } else if (m.extras && m.extras.viewProj === 5) {
        applyView5(mat, /^bldg_/.test(m.name || "") ? 0 : 0.6, m.extras.line === 2 ? 0.821 : m.extras.line ? 0.82 : 1);
        if (m.extras.line) mat.userData.outline = /^boss_/.test(m.name || "") ? 0.0105 : 0.0046; // 魔王、小怪（creaturemesh.py）：外擴描邊
        mat.userData.keep = 1;
      } else if (m.extras && m.extras.viewProj) {
        // 依三視圖重建的模型：人物、怪物剪切對準鏡頭；建築（名稱 bldg_）保持真實 3D
        applyViewProj(mat, /^bldg_/.test(m.name || "") ? 0 : 0.6, !/^(bldg_|mob_|boss_)/.test(m.name || "") && !/^(yan|li|deng)$/.test(m.name || ""));
        mat.userData.keep = 1;
      }
      return mat;
    });
    const fallbackMat = new THREE.MeshToonMaterial({ color: 0xd8d0c4, gradientMap: toonGrad });
    fallbackMat.userData.keep = 1;

    // Build meshes (array of THREE.Object3D groups/meshes)
    const meshBuilders = (gltf.meshes || []).map((meshDef) => {
      const prims = (meshDef.primitives || []).map((prim) => {
        const geo = new THREE.BufferGeometry();
        const attrs = prim.attributes || {};
        if (attrs.POSITION != null) {
          const d = readAccessor(gltf, bin, attrs.POSITION);
          geo.setAttribute("position", new THREE.BufferAttribute(d.array, 3));
        }
        if (attrs.NORMAL != null) {
          const d = readAccessor(gltf, bin, attrs.NORMAL);
          geo.setAttribute("normal", new THREE.BufferAttribute(d.array, 3));
        }
        if (attrs.TEXCOORD_0 != null) {
          const d = readAccessor(gltf, bin, attrs.TEXCOORD_0);
          geo.setAttribute("uv", new THREE.BufferAttribute(d.array, 2));
        }
        // 三視圖投影：側面、背面 UV 與遮擋補色；骨架權重
        [["TEXCOORD_1", "uvS"], ["TEXCOORD_2", "uvB"], ["_OCCF", "_occf"], ["_OCCS", "_occs"], ["_OCCB", "_occb"],
         ["_UV5A", "uv5a"], ["_UV5B", "uv5b"], ["_UV5C", "uv5c"], ["_UV5D", "uv5d"],
         ["JOINTS_0", "skinIndex"], ["WEIGHTS_0", "skinWeight"]].forEach(([k, nm]) => {
          if (attrs[k] == null) return;
          const d = readAccessor(gltf, bin, attrs[k]);
          const arr = nm === "skinIndex" ? Float32Array.from(d.array) : d.array;
          geo.setAttribute(nm, new THREE.BufferAttribute(arr, d.itemSize));
        });
        let hasColor = false;
        if (attrs.COLOR_0 != null) {
          const d = readAccessor(gltf, bin, attrs.COLOR_0);
          geo.setAttribute("color", new THREE.BufferAttribute(d.array, d.itemSize));
          hasColor = true;
        }
        if (prim.indices != null) {
          const idx = readAccessor(gltf, bin, prim.indices);
          geo.setIndex(new THREE.BufferAttribute(idx.array, 1));
        }
        if (attrs.NORMAL == null) geo.computeVertexNormals();
        geo.userData.keep = 1;

        let mat = prim.material != null ? materials[prim.material] : fallbackMat;
        if (hasColor && !mat.vertexColors) {
          mat = mat.clone();
          mat.vertexColors = true;
          mat.userData.keep = 1;
        }
        return { geo, mat };
      });
      return prims;
    });

    // 骨架：skin 用到的節點做成 Bone，掛 skin 的網格做成 SkinnedMesh，全部建好後再綁定
    // 依三視圖手繪貼圖的人物、怪物：不投射、不接收光線陰影，只用腳下原本的圓形影子。
    // （平面手繪的明暗已畫在貼圖裡；斜光拉出的長影子形狀和畫不合，在迷宮牆上會變成奇怪的色塊）
    // 建築是真正的 3D，照常有陰影。
    const paintedMat = (m) => !!(m && m.userData && m.userData.vpTilt > 0);
    const jointSet = new Set();
    (gltf.skins || []).forEach((sk) => (sk.joints || []).forEach((j) => jointSet.add(j)));
    const nodeObj = {};
    const skinned = [];
    function buildNode(nodeIdx) {
      const nd = gltf.nodes[nodeIdx];
      let obj;
      if (nd.mesh != null && nd.skin != null && meshBuilders[nd.mesh].length === 1) {
        const p0 = meshBuilders[nd.mesh][0];
        obj = new THREE.SkinnedMesh(p0.geo, p0.mat);
        // 頭的轉軸（脖子）：頭骨權重大的頂點最低處、水平置中。人物斜看時頭會轉向鏡頭（見 applyViewProj 的 soft）
        {
          const P = p0.geo.attributes.position, SI = p0.geo.attributes.skinIndex, SW = p0.geo.attributes.skinWeight;
          if (P && SI && SW && p0.mat && p0.mat.userData) {
            let ymin = 1e9, sx = 0, sz = 0, n = 0;
            for (let i = 0; i < P.count; i++) {
              const ji = [SI.getX(i), SI.getY(i), SI.getZ(i), SI.getW(i)], jw = [SW.getX(i), SW.getY(i), SW.getZ(i), SW.getW(i)];
              let w = 0;
              for (let k = 0; k < 4; k++) if (Math.round(ji[k]) === 3) w += jw[k];
              if (w > 0.5) { ymin = Math.min(ymin, P.getY(i)); sx += P.getX(i); sz += P.getZ(i); n++; }
            }
            if (n) p0.mat.userData.headPivot = [sx / n, ymin, sz / n];
          }
        }
        obj.castShadow = !paintedMat(p0.mat);
        obj.receiveShadow = !paintedMat(p0.mat);
        obj.frustumCulled = false;
        skinned.push([obj, nd.skin]);
        if (p0.mat.userData.bonePaint || p0.mat.userData.outline) {
          const ln = new THREE.SkinnedMesh(p0.geo, getBoneLine(p0.mat.userData.outline));
          ln.name = "outline"; ln.frustumCulled = false;
          ln.castShadow = ln.receiveShadow = false;
          obj.add(ln);
          skinned.push([ln, nd.skin]);
        }
      } else if (jointSet.has(nodeIdx)) {
        obj = new THREE.Bone();
      } else if (nd.mesh != null) {
        const prims = meshBuilders[nd.mesh];
        if (prims.length === 1) {
          obj = new THREE.Mesh(prims[0].geo, prims[0].mat);
          obj.castShadow = !paintedMat(prims[0].mat);
          obj.receiveShadow = !paintedMat(prims[0].mat);
        } else {
          obj = new THREE.Group();
          prims.forEach((p) => {
            const m = new THREE.Mesh(p.geo, p.mat);
            m.castShadow = true;
            m.receiveShadow = true;
            obj.add(m);
          });
        }
      } else {
        obj = new THREE.Group();
      }
      obj.name = nd.name || "";
      if (nd.matrix) {
        const m4 = new THREE.Matrix4().fromArray(nd.matrix);
        m4.decompose(obj.position, obj.quaternion, obj.scale);
      } else {
        if (nd.translation) obj.position.fromArray(nd.translation);
        if (nd.rotation) obj.quaternion.fromArray(nd.rotation);
        if (nd.scale) obj.scale.fromArray(nd.scale);
      }
      if (nd.children) {
        nd.children.forEach((cIdx) => obj.add(buildNode(cIdx)));
      }
      nodeObj[nodeIdx] = obj;
      return obj;
    }

    const root = new THREE.Group();
    const sc = (gltf.scenes && gltf.scenes[gltf.scene || 0]) || { nodes: [] };
    (sc.nodes || []).forEach((nIdx) => root.add(buildNode(nIdx)));
    if (skinned.length) {
      root.updateMatrixWorld(true);
      skinned.forEach(([mesh, si]) => {
        const sk = gltf.skins[si];
        const ibm = sk.inverseBindMatrices != null ? readAccessor(gltf, bin, sk.inverseBindMatrices).array : null;
        const bones = sk.joints.map((j) => nodeObj[j]);
        const inv = sk.joints.map((_, i) => (ibm ? new THREE.Matrix4().fromArray(ibm, i * 16) : new THREE.Matrix4()));
        mesh.bind(new THREE.Skeleton(bones, inv), mesh.matrixWorld);
      });
    }
    return root;
  }

  // 有骨架的模型不能直接 clone(true)（新網格會綁回舊骨頭）：依名稱對應到複製出來的骨頭重新綁定
  function cloneDeep(src) {
    const copy = src.clone(true);
    const srcSk = [], dstSk = [];
    src.traverse((o) => o.isSkinnedMesh && srcSk.push(o));
    if (!srcSk.length) return copy;
    copy.traverse((o) => o.isSkinnedMesh && dstSk.push(o));
    const byName = {};
    copy.traverse((o) => o.isBone && (byName[o.name] = o));
    copy.updateMatrixWorld(true);
    dstSk.forEach((m, i) => {
      const sk = srcSk[i].skeleton;
      const bones = sk.bones.map((b) => byName[b.name]);
      m.bind(new THREE.Skeleton(bones, sk.boneInverses.map((x) => x.clone())), srcSk[i].bindMatrix.clone());
    });
    return copy;
  }

  function cloneTemplate(id, cloneMats) {
    const tpl = CACHE[id];
    if (!tpl) return null;
    const copy = cloneDeep(tpl);
    if (cloneMats) {
      copy.traverse((o) => {
        if (o.isMesh && o.material) {
          o.material = o.material.clone();
          o.material.userData.keep = 0;
        }
      });
    }
    return copy;
  }

  return {
    preload: function (base) {
      if (loadPromise) return loadPromise;
      const b = base || "";
      const ids = Array.from(
        new Set([].concat(Object.values(CHAR_MAP), Object.values(MON_MAP), Object.values(BLDG_MAP)))
      );
      loadPromise = Promise.all(
        ids.map((id) =>
          fetch(b + "assets/models/" + id + ".glb?v=ee5f69d5")
            .then((r) => {
              if (!r.ok) throw new Error(r.status);
              return r.arrayBuffer();
            })
            .then((buf) => parseGLB(buf))
            .then((grp) => {
              CACHE[id] = grp;
            })
            .catch((e) => {
              console.warn("3D model skip:", id, e);
            })
        )
      );
      return loadPromise;
    },
    hasChar: (id) => !!(CHAR_MAP[id] && CACHE[CHAR_MAP[id]]),
    hasMon: (id) => !!(MON_MAP[id] && CACHE[MON_MAP[id]]),
    hasBldg: (key) => !!(BLDG_MAP[key] && CACHE[BLDG_MAP[key]]),
    buildChar: function (id, targetH) {
      const root = cloneTemplate(CHAR_MAP[id], true);
      const box = new THREE.Box3().setFromObject(root);
      const bh = Math.max(0.25, box.max.y - box.min.y);
      const sc = (targetH || 1.2) / bh;
      const cx = (box.min.x + box.max.x) / 2;
      const cz = (box.min.z + box.max.z) / 2;
      root.scale.setScalar(sc);
      root.position.set(-cx * sc, -box.min.y * sc, -cz * sc);

      const wrap = new THREE.Group();
      wrap.add(root);

      const found = {};
      root.traverse((o) => {
        if (o.name) found[o.name.toLowerCase()] = o;
      });
      const legs = [found.legl, found.legr].filter(Boolean);
      const arms = [found.arml, found.armr].filter(Boolean);
      return {
        wrap,
        parts: {
          body: found.body || found.hips || root,
          head: found.head || null,
          legs,
          arms,
          // 有前臂骨頭（先骨架建模的人物）：手肘會彎
          fore: found.forel && found.forer ? [found.forel, found.forer] : null,
          // 手上的長道具、提著的道具（握在掌心的骨頭）：[左手, 右手]
          prop: found.propl && found.propr ? [found.propl, found.propr] : null,
          cape: found.cape || null,
          wings: null,
          // 腳底範圍的一半（遊戲單位）：身體前傾、側傾時用來把人往上補，腳尖、腳跟不會陷進地面
          hw: (Math.max(box.max.x - box.min.x, box.max.z - box.min.z) * sc) / 2,
        },
        h: bh * sc,
      };
    },
    attachMon: function (parent, id) {
      const root = cloneTemplate(MON_MAP[id], false);
      if (root) parent.add(root);
      return root;
    },
    buildBldg: function (key, targetW) {
      const root = cloneTemplate(BLDG_MAP[key], false);
      if (!root) return null;
      const box = new THREE.Box3().setFromObject(root);
      const bw = Math.max(0.3, box.max.x - box.min.x);
      const sc = (targetW || 2.5) / bw;
      const cx = (box.min.x + box.max.x) / 2;
      const cz = (box.min.z + box.max.z) / 2;
      root.scale.setScalar(sc);
      root.position.set(-cx * sc, -box.min.y * sc, -cz * sc);
      const wrap = new THREE.Group();
      wrap.add(root);
      return wrap;
    },
  };
})();
window.Models3D = Models3D;


// ==== art/04_tiles_puppet.js ====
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
    const r = t.userData,
     l = r.parts;
    if (!l) return;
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
      P2 = {
       attack: [[0.35, 0.12, -0.9], [-1.55, 0.05, -0.25]],
       cast: [[-1.75, 0.22, -0.45 + 0.05 * wv], [-1.75, 0.22, -0.45 - 0.05 * wv]],
       hurt: [[-0.35, 0.4, -0.7], [-0.35, 0.4, -0.7]],
       victory: [[-2.55, 0.3, -0.35 + 0.15 * wv], [-2.55, 0.3, -0.35 - 0.15 * wv]],
       guard: [[-0.7, -0.08, -1.45], [-0.85, -0.08, -1.45]],
       ko: [[-0.15, 0.35, -0.2], [-0.1, 0.45, -0.3]],
      }[n];
     l.arms.forEach((t, e) => {
      const q = P2 ? P2[e] : s ? [0.8 * t.rotation.x, 0.03, -0.28 - 0.18 * h * (e ? -1 : 1)] : [t.rotation.x, Math.abs(t.rotation.z) * 0.6, -0.06 - 0.03 * br];
      const k = Math.min(1, 14 * (i || 0.016));
      t.userData.q = (t.userData.q || q).map((v, j) => v + (q[j] - v) * k);
      const c = t.userData.q;
      ((t.rotation.x = c[0]), (t.rotation.z = (e ? -1 : 1) * c[1]), (l.fore[e].rotation.x = c[2]));
      // 道具抵銷手臂的轉動 → 保持直立；攻擊時往前斜，像揮出去
      if (l.prop) {
       const pr = l.prop[e], tl = "attack" === n && e ? 0.55 : "cast" === n ? 0.12 * wv : "ko" === n ? 0.9 : s ? 0.1 * h * (e ? 1 : -1) : 0;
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


// ==== art/04c_props3d.js ====
// 場景道具 3D 化：把原本的 2D 紙片道具（樹、田、圍籬、路燈、招牌、廟宇…）換成有手繪紙感貼圖的 3D 模型。
// 原本的紙片仍保留當備援（Props3D.has(kind) 為 false 就照舊畫紙片）。
// 座標：底部中心在原點、正面朝 +z（鏡頭方向）。build(kind) 回傳 {parts:[{geo,mat}], w, h}，w/h 是參考大小，
// 擺放時依呼叫的 w/h 等比縮放。
const Props3D = (() => {
 const T = () => window.THREE;
 const texCache = {},
  matCache = {},
  protoCache = {};

 // ---------- 貼圖：紙纖維手繪感 ----------
 function rnd(seed) {
  let s = seed >>> 0 || 1;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
 }
 function fibers(c, w, h, r, a) {
  c.save();
  c.globalAlpha = a || 0.16;
  for (let i = 0; i < (w * h) / 90; i++) {
   const x = r() * w,
    y = r() * h,
    l = 2 + r() * 6,
    an = r() * Math.PI;
   c.strokeStyle = r() < 0.5 ? "#ffffff" : "#000000";
   c.lineWidth = 0.6;
   c.beginPath();
   c.moveTo(x, y);
   c.lineTo(x + Math.cos(an) * l, y + Math.sin(an) * l);
   c.stroke();
  }
  c.restore();
 }
 function dabs(c, w, h, r, cols, n, rmin, rmax, sy) {
  for (let i = 0; i < n; i++) {
   c.fillStyle = cols[(r() * cols.length) | 0];
   const x = r() * w,
    y = r() * h,
    rr = rmin + r() * (rmax - rmin);
   c.beginPath();
   c.ellipse(x, y, rr, rr * (sy || 0.6), r() * Math.PI, 0, 7);
   c.fill();
  }
 }
 const TEX = {
  wood: (c, w, h, r) => {
   c.fillStyle = "#8d5c36";
   c.fillRect(0, 0, w, h);
   for (let i = 0; i < 40; i++) {
    c.strokeStyle = ["#6e4426", "#a06c42", "#7a4d2c", "#b07b4e"][i % 4];
    c.lineWidth = 1 + r() * 2;
    const y = r() * h;
    c.beginPath();
    c.moveTo(0, y);
    for (let x = 0; x <= w; x += 16) c.lineTo(x, y + Math.sin(x * 0.05 + i) * 2);
    c.stroke();
   }
  },
  woodLight: (c, w, h, r) => {
   c.fillStyle = "#c08a55";
   c.fillRect(0, 0, w, h);
   for (let i = 0; i < 30; i++) {
    c.strokeStyle = ["#a87444", "#d2a06a", "#b07c4a"][i % 3];
    c.lineWidth = 1 + r() * 2;
    const y = r() * h;
    c.beginPath();
    c.moveTo(0, y);
    c.lineTo(w, y + (r() - 0.5) * 6);
    c.stroke();
   }
  },
  bark: (c, w, h, r) => {
   c.fillStyle = "#6f4a2c";
   c.fillRect(0, 0, w, h);
   for (let i = 0; i < 60; i++) {
    c.strokeStyle = ["#553722", "#86603a", "#4a301c"][i % 3];
    c.lineWidth = 1 + r() * 2.5;
    const x = r() * w;
    c.beginPath();
    c.moveTo(x, 0);
    c.lineTo(x + (r() - 0.5) * 8, h);
    c.stroke();
   }
  },
  leaf: (c, w, h, r) => {
   c.fillStyle = "#4c9638";
   c.fillRect(0, 0, w, h);
   dabs(c, w, h, r, ["#3b7a2c", "#5aa843", "#6dbb4c", "#2f6a26", "#80c95a"], 260, 4, 10, 0.55);
   dabs(c, w, h, r, ["#a6dc72", "#c4ec8a"], 40, 2, 5, 0.5);
  },
  pine: (c, w, h, r) => {
   c.fillStyle = "#2e6a46";
   c.fillRect(0, 0, w, h);
   for (let i = 0; i < 300; i++) {
    c.strokeStyle = ["#3f8a5a", "#24563a", "#4f9d68", "#1d4730"][i % 4];
    c.lineWidth = 1.5;
    const x = r() * w,
     y = r() * h;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x + (r() - 0.5) * 6, y + 6 + r() * 6);
    c.stroke();
   }
  },
  stone: (c, w, h, r) => {
   c.fillStyle = "#a49d91";
   c.fillRect(0, 0, w, h);
   dabs(c, w, h, r, ["#b8b1a5", "#8f887c", "#c6bfb2", "#968f83"], 120, 6, 16, 0.8);
   c.strokeStyle = "rgba(70,60,50,.35)";
   for (let i = 0; i < 8; i++) {
    c.beginPath();
    let x = r() * w,
     y = r() * h;
    c.moveTo(x, y);
    for (let k = 0; k < 4; k++) c.lineTo((x += (r() - 0.5) * 20), (y += r() * 10));
    c.stroke();
   }
  },
  rockPurple: (c, w, h, r) => {
   c.fillStyle = "#5e4b6e";
   c.fillRect(0, 0, w, h);
   dabs(c, w, h, r, ["#6f5a80", "#4d3c5c", "#7d6990", "#433453"], 120, 6, 16, 0.8);
  },
  brick: (c, w, h, r) => {
   c.fillStyle = "#e0cfb0";
   c.fillRect(0, 0, w, h);
   const bh = h / 8,
    bw = w / 3;
   for (let j = 0; j < 8; j++)
    for (let i = -1; i < 4; i++) {
     c.fillStyle = ["#a84a34", "#b9573c", "#963f2c"][(i + j * 2 + 9) % 3];
     c.fillRect(i * bw + (j % 2 ? bw / 2 : 0) + 2, j * bh + 2, bw - 4, bh - 4);
    }
  },
  plaster: (c, w, h, r) => {
   c.fillStyle = "#efe3c8";
   c.fillRect(0, 0, w, h);
   dabs(c, w, h, r, ["#e6d7b9", "#f6ecd6", "#e2d2b2"], 80, 6, 14, 0.7);
  },
  roofRed: (c, w, h, r) => {
   c.fillStyle = "#d35a3a";
   c.fillRect(0, 0, w, h);
   for (let j = 0; j < 10; j++) {
    c.fillStyle = j % 2 ? "#bf4a2e" : "#e06a44";
    c.fillRect(0, (j * h) / 10, w, h / 22);
   }
   for (let i = 0; i < 16; i++) {
    c.fillStyle = "rgba(120,30,20,.25)";
    c.fillRect((i * w) / 16, 0, 2, h);
   }
  },
  roofSlate: (c, w, h, r) => {
   c.fillStyle = "#5f5c58";
   c.fillRect(0, 0, w, h);
   for (let j = 0; j < 10; j++) {
    c.fillStyle = j % 2 ? "#4f4c49" : "#6c6964";
    c.fillRect(0, (j * h) / 10, w, h / 24);
   }
  },
  roofBrown: (c, w, h, r) => {
   c.fillStyle = "#7d4a30";
   c.fillRect(0, 0, w, h);
   for (let j = 0; j < 10; j++) {
    c.fillStyle = j % 2 ? "#6a3d26" : "#8e5739";
    c.fillRect(0, (j * h) / 10, w, h / 24);
   }
  },
  roofBlue: (c, w, h, r) => {
   c.fillStyle = "#4f6a9e";
   c.fillRect(0, 0, w, h);
   for (let j = 0; j < 10; j++) {
    c.fillStyle = j % 2 ? "#405a8a" : "#5f7cb0";
    c.fillRect(0, (j * h) / 10, w, h / 24);
   }
  },
  wheat: (c, w, h, r) => {
   c.fillStyle = "#d9b24c";
   c.fillRect(0, 0, w, h);
   dabs(c, w, h, r, ["#c79a34", "#e9c868", "#b8872a"], 90, 3, 7, 0.5);
  },
  grass: (c, w, h, r) => {
   const g = c.createLinearGradient(0, h, 0, 0);
   g.addColorStop(0, "#3c7d2e");
   g.addColorStop(1, "#8fd062");
   c.fillStyle = g;
   c.fillRect(0, 0, w, h);
   for (let i = 0; i < 20; i++) {
    c.strokeStyle = "rgba(40,90,30,.4)";
    c.beginPath();
    c.moveTo(w / 2, 0);
    c.lineTo(w / 2 + (r() - 0.5) * 4, h);
    c.stroke();
   }
  },
  paint: (c, w, h, r) => {
   c.fillStyle = "#ffffff";
   c.fillRect(0, 0, w, h);
   dabs(c, w, h, r, ["#f2f2f2", "#e8e8e8", "#fafafa"], 60, 6, 14, 0.7);
  },
  lanternPaper: (c, w, h, r) => {
   const g = c.createLinearGradient(0, 0, w, 0);
   g.addColorStop(0, "#a8261c");
   g.addColorStop(0.5, "#ff7a4a");
   g.addColorStop(1, "#a8261c");
   c.fillStyle = g;
   c.fillRect(0, 0, w, h);
   for (let i = 0; i < 8; i++) {
    c.fillStyle = "rgba(110,20,10,.45)";
    c.fillRect((i * w) / 8, 0, 2, h);
   }
  },
  cloth: (c, w, h, r) => {
   c.fillStyle = "#f6efe2";
   c.fillRect(0, 0, w, h);
   c.fillStyle = "#c8323a";
   for (let j = 0; j < 4; j++)
    for (let i = 0; i < 4; i++) {
     const x = (i + 0.5 + (j % 2) * 0.5) * (w / 4),
      y = (j + 0.5) * (h / 4),
      s = w / 12;
     c.beginPath();
     c.moveTo(x, y - s);
     c.lineTo(x + s, y);
     c.lineTo(x, y + s);
     c.lineTo(x - s, y);
     c.fill();
    }
  },
 };
 function tex(key) {
  if (texCache[key]) return texCache[key];
  const s = 128,
   cv = document.createElement("canvas");
  cv.width = cv.height = s;
  const c = cv.getContext("2d"),
   r = rnd(key.length * 977 + key.charCodeAt(0) * 13);
  (TEX[key] || TEX.paint)(c, s, s, r);
  fibers(c, s, s, r, 0.14);
  const t = new (T().CanvasTexture)(cv);
  t.wrapS = t.wrapT = T().RepeatWrapping;
  t.encoding = T().sRGBEncoding;
  t.anisotropy = 4;
  return (texCache[key] = t);
 }
 // 材質：key = 貼圖名；opt.color 調色、opt.emi 自發光、opt.basic 不受光、opt.ds 雙面
 function mat(key, opt) {
  opt = opt || {};
  const ck = key + "|" + JSON.stringify(opt);
  if (matCache[ck]) return matCache[ck];
  const THREE = T();
  const p = { map: key === "none" ? null : tex(key), vertexColors: !0 };
  if (opt.color != null) p.color = new THREE.Color(opt.color);
  if (opt.ds) p.side = THREE.DoubleSide;
  let m;
  if (opt.basic) m = new THREE.MeshBasicMaterial(p);
  else {
   if (opt.emi != null) ((p.emissive = new THREE.Color(opt.emi)), (p.emissiveIntensity = opt.ei || 1));
   m = new THREE.MeshLambertMaterial(p);
  }
  return (matCache[ck] = m);
 }
 // 原圖裁切貼片（保留原設計的文字、圖案）
 function cropCanvas(kind, box) {
  const ck = "crop_" + kind + box.join(",");
  if (texCache[ck]) return texCache[ck];
  const src = Tiles.PROPS[kind](),
   W = src.width,
   H = src.height,
   x0 = Math.round(box[0] * W),
   y0 = Math.round(box[1] * H),
   w = Math.max(1, Math.round((box[2] - box[0]) * W)),
   h = Math.max(1, Math.round((box[3] - box[1]) * H)),
   cv = document.createElement("canvas");
  cv.width = w;
  cv.height = h;
  cv.getContext("2d").drawImage(src, x0, y0, w, h, 0, 0, w, h);
  const t = new (T().CanvasTexture)(cv);
  t.encoding = T().sRGBEncoding;
  t.anisotropy = 4;
  return (texCache[ck] = t);
 }
 // 自動找出招牌板子的範圍（不透明寬度 > 60% 的列）
 function boardBox(kind) {
  const src = Tiles.PROPS[kind](),
   W = src.width,
   H = src.height,
   d = src.getContext("2d").getImageData(0, 0, W, H).data;
  let y0 = -1,
   y1 = -1,
   x0 = W,
   x1 = 0;
  for (let y = 0; y < H; y++) {
   let n = 0,
    a = W,
    b = 0;
   for (let x = 0; x < W; x++)
    if (d[(y * W + x) * 4 + 3] > 128) (n++, (a = Math.min(a, x)), (b = Math.max(b, x)));
   if (n > W * 0.45) {
    if (y0 < 0) y0 = y;
    y1 = y;
    x0 = Math.min(x0, a);
    x1 = Math.max(x1, b);
   }
  }
  if (y0 < 0) return [0, 0, 1, 1];
  return [x0 / W, y0 / H, (x1 + 1) / W, (y1 + 1) / H];
 }
 function decalMat(kind, box) {
  const ck = "decal|" + kind + box.join(",");
  if (matCache[ck]) return matCache[ck];
  return (matCache[ck] = new (T().MeshLambertMaterial)({ map: cropCanvas(kind, box), alphaTest: 0.5, vertexColors: !0 }));
 }

 // ---------- 幾何小工具 ----------
 function X(geo, o) {
  const THREE = T();
  o = o || {};
  const m = new THREE.Matrix4(),
   q = new THREE.Quaternion().setFromEuler(new THREE.Euler(...(o.r || [0, 0, 0]), "YXZ"));
  m.compose(new THREE.Vector3(...(o.p || [0, 0, 0])), q, new THREE.Vector3(...(o.s || [1, 1, 1])));
  geo.applyMatrix4(m);
  if (o.uv) {
   const uv = geo.attributes.uv;
   for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * o.uv[0], uv.getY(i) * o.uv[1]);
  }
  return geo;
 }
 function noisy(geo, amp, seed) {
  const p = geo.attributes.position,
   v = new (T().Vector3)();
  for (let i = 0; i < p.count; i++) {
   v.fromBufferAttribute(p, i);
   const n = Math.sin(v.x * 7.1 + seed) * Math.cos(v.y * 6.3 + seed * 2) + Math.sin(v.z * 8.7 - seed) * 0.6;
   v.multiplyScalar(1 + amp * n);
   p.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  return geo;
 }
 function shade(geo, lo, hi, y0, y1) {
  const p = geo.attributes.position,
   n = p.count,
   col = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
   const t = y1 > y0 ? Math.min(1, Math.max(0, (p.getY(i) - y0) / (y1 - y0))) : 1,
    k = lo + (hi - lo) * t;
   col[i * 3] = col[i * 3 + 1] = col[i * 3 + 2] = k;
  }
  geo.setAttribute("color", new (T().BufferAttribute)(col, 3));
  return geo;
 }
 const G = {
  box: (w, h, d) => new (T().BoxGeometry)(w, h, d),
  cyl: (rt, rb, h, s) => new (T().CylinderGeometry)(rt, rb, h, s || 8),
  cone: (r, h, s) => new (T().ConeGeometry)(r, h, s || 8),
  ball: (r, d) => new (T().IcosahedronGeometry)(r, d == null ? 1 : d),
  sph: (r, ws, hs) => new (T().SphereGeometry)(r, ws || 10, hs || 8),
  plane: (w, h, sx, sy) => new (T().PlaneGeometry)(w, h, sx || 1, sy || 1),
  torus: (r, t, rs, ts, arc) => new (T().TorusGeometry)(r, t, rs || 6, ts || 16, arc || Math.PI * 2),
  lathe: (pts, s) => new (T().LatheGeometry)(pts.map(([x, y]) => new (T().Vector2)(x, y)), s || 12),
  dodec: (r) => new (T().DodecahedronGeometry)(r, 0),
 };
 // 四角錐台屋頂（寬 w、深 d、底高 y、高 h、頂部比例 k）
 function hipRoof(w, d, y, h, k) {
  const g = G.cyl(0.7071 * k, 0.7071, h, 4);
  g.rotateY(Math.PI / 4);
  return X(g, { p: [0, y + h / 2, 0], s: [w, 1, d], uv: [3, 1] });
 }
 // 人字屋頂：屋脊沿 axis（"x" 或 "z"）
 function gable(w, d, y, h, axis) {
  const g = G.cyl(1, 1, 1, 3);
  g.rotateX(-Math.PI / 2);
  if (axis === "z") return X(g, { p: [0, y + h / 3, 0], s: [w / 1.732, h / 1.5, d], uv: [3, 2] });
  X(g, { s: [d / 1.732, h / 1.5, w], uv: [3, 2] });
  g.rotateY(Math.PI / 2);
  return X(g, { p: [0, y + h / 3, 0] });
 }

 // ---------- 合併 ----------
 function toStd(g) {
  const THREE = T();
  g = g.index ? g.toNonIndexed() : g;
  if (!g.attributes.normal) g.computeVertexNormals();
  if (!g.attributes.uv) g.setAttribute("uv", new THREE.BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
  if (!g.attributes.color) shade(g, 1, 1, 0, 0);
  return g;
 }
 function merge(list) {
  const THREE = T(),
   gs = list.map(toStd),
   out = new THREE.BufferGeometry();
  ["position", "normal", "uv", "color"].forEach((k) => {
   const sz = gs[0].attributes[k].itemSize,
    tot = gs.reduce((a, g) => a + g.attributes[k].count, 0),
    arr = new Float32Array(tot * sz);
   let o = 0;
   gs.forEach((g) => (arr.set(g.attributes[k].array, o), (o += g.attributes[k].array.length)));
   out.setAttribute(k, new THREE.BufferAttribute(arr, sz));
  });
  out.computeBoundingSphere();
  return out;
 }
 // B：收集零件 add(matObj, geo)，最後依材質合併
 function B() {
  const m = new Map();
  return {
   add(mt, g) {
    (m.get(mt) || m.set(mt, []).get(mt)).push(g);
    return this;
   },
   done(w, h) {
    return { parts: [...m.entries()].map(([mt, gs]) => ({ mat: mt, geo: merge(gs) })), w, h };
   },
  };
 }

 // ---------- 各種道具 ----------
 const wood = () => mat("wood"),
  woodL = () => mat("woodLight"),
  stone = () => mat("stone"),
  plaster = () => mat("plaster"),
  metal = () => mat("paint", { color: "#3e3b46" }),
  gold = () => mat("paint", { color: "#e2b444" });
 function treeCrown(b, specs, key, lo, hi) {
  const y0 = Math.min(...specs.map((s) => s[1] - s[3])),
   y1 = Math.max(...specs.map((s) => s[1] + s[3]));
  specs.forEach(([x, y, z, r], i) => {
   const g = noisy(G.ball(r, 2), 0.09, i * 3.1 + x * 5);
   X(g, { p: [x, y, z], s: [1, 0.92, 1], uv: [2, 2] });
   b.add(mat(key), shade(g, lo, hi, y0, y1));
  });
 }
 function lanternParts(b, x, y, on, sc) {
  sc = sc || 1;
  const body = G.lathe(
   [
    [0.0, -0.22],
    [0.12, -0.2],
    [0.2, -0.1],
    [0.22, 0],
    [0.2, 0.1],
    [0.12, 0.2],
    [0.0, 0.22],
   ],
   14,
  );
  X(body, { p: [x, y, 0], s: [sc, sc, sc] });
  b.add(mat("lanternPaper", on ? { emi: "#ff5a2a", ei: 0.55 } : { color: "#6e4a46" }), body);
  b.add(mat("paint", { color: "#2c2226" }), X(G.cyl(0.1, 0.1, 0.05, 10), { p: [x, y + 0.22 * sc, 0], s: [sc, sc, sc] }));
  b.add(mat("paint", { color: "#2c2226" }), X(G.cyl(0.1, 0.1, 0.05, 10), { p: [x, y - 0.22 * sc, 0], s: [sc, sc, sc] }));
  b.add(gold(), X(G.cone(0.04, 0.14, 6), { p: [x, y - 0.32 * sc, 0], r: [Math.PI, 0, 0], s: [sc, sc, sc] }));
 }
 function signBoard(b, kind, w, y, d, color) {
  const bx = boardBox(kind),
   src = Tiles.PROPS[kind](),
   asp = ((bx[3] - bx[1]) * src.height) / ((bx[2] - bx[0]) * src.width),
   h = w * asp;
  b.add(mat("paint", { color }), X(G.box(w * 0.98, h * 0.96, d), { p: [0, y, 0] }));
  b.add(decalMat(kind, bx), X(G.plane(w, h), { p: [0, y, d / 2 + 0.004] }));
  return h;
 }
 function facade(b, kind, box, w, h, y, z) {
  b.add(decalMat(kind, box), X(G.plane(w, h), { p: [0, y, z + 0.004] }));
 }
 const BUILD = {
  tree() {
   const b = B();
   b.add(mat("bark"), shade(X(G.cyl(0.08, 0.15, 1.25, 7), { p: [0, 0.62, 0], uv: [2, 1] }), 0.7, 1, 0, 1.2));
   b.add(mat("bark"), X(G.cyl(0.03, 0.06, 0.5, 5), { p: [-0.18, 1.05, 0.02], r: [0, 0, 0.8] }));
   treeCrown(
    b,
    [
     [0, 1.55, 0, 0.6],
     [-0.38, 1.32, 0.1, 0.44],
     [0.4, 1.36, -0.05, 0.45],
     [0.05, 1.98, -0.02, 0.42],
     [0.1, 1.3, 0.36, 0.4],
     [-0.12, 1.4, -0.35, 0.4],
    ],
    "leaf",
    0.62,
    1.12,
   );
   return b.done(1.6, 2.4);
  },
  dtree() {
   const b = B();
   b.add(mat("bark"), shade(X(G.cyl(0.08, 0.13, 0.8, 7), { p: [0, 0.4, 0] }), 0.7, 1, 0, 0.8));
   [
    [0.78, 1.0, 0.95],
    [0.6, 0.9, 1.5],
    [0.42, 0.8, 2.0],
   ].forEach(([r, h, y], i) => {
    const g = noisy(G.cone(r, h, 10), 0.05, i * 2.3);
    X(g, { p: [0, y, 0], r: [0, i * 0.4, 0], uv: [3, 1] });
    b.add(mat("pine"), shade(g, 0.6, 1.1, y - h / 2, y + h / 2));
   });
   [
    [0.35, 0.75, 0.45],
    [-0.3, 1.25, 0.35],
    [0.2, 1.75, 0.25],
    [-0.15, 0.7, 0.55],
   ].forEach(([x, y, z]) => b.add(gold(), X(G.sph(0.045, 6, 5), { p: [x, y, z] })));
   return b.done(1.6, 2.4);
  },
  bush() {
   const b = B();
   treeCrown(
    b,
    [
     [0, 0.22, 0, 0.26],
     [-0.2, 0.16, 0.05, 0.19],
     [0.21, 0.17, -0.02, 0.2],
     [0.04, 0.15, 0.17, 0.17],
    ],
    "leaf",
    0.65,
    1.1,
   );
   return b.done(0.7, 0.5);
  },
  fence() {
   const b = B();
   [-0.42, 0.42].forEach((x) => {
    b.add(wood(), X(G.box(0.1, 0.68, 0.1), { p: [x, 0.34, 0] }));
    b.add(wood(), X(G.cone(0.075, 0.1, 4), { p: [x, 0.73, 0], r: [0, Math.PI / 4, 0] }));
   });
   [0.24, 0.5].forEach((y) => b.add(woodL(), X(G.box(1.02, 0.08, 0.05), { p: [0, y, 0.06], uv: [3, 0.4] })));
   return b.done(1, 0.85);
  },
  wcrop() {
   const b = B(),
    r = rnd(7);
   for (let i = 0; i < 9; i++) {
    const x = (r() - 0.5) * 0.7,
     z = (r() - 0.5) * 0.6,
     h = 0.5 + r() * 0.18,
     lx = (r() - 0.5) * 0.25,
     lz = (r() - 0.5) * 0.25;
    b.add(mat("paint", { color: "#b99a46" }), X(G.cyl(0.012, 0.016, h, 4), { p: [x, h / 2, z], r: [lz, 0, -lx] }));
    b.add(
     mat("wheat"),
     X(G.sph(0.04, 6, 5), { p: [x + Math.sin(lx) * h, h + 0.08, z + Math.sin(lz) * h], s: [0.8, 2.4, 0.8], r: [lz, 0, -lx] }),
    );
   }
   return b.done(0.95, 0.9);
  },
  gcrop() {
   const b = B(),
    r = rnd(11);
   for (let i = 0; i < 6; i++) {
    const cx = ((i % 3) - 1) * 0.28 + (r() - 0.5) * 0.06,
     cz = (i < 3 ? -0.15 : 0.17) + (r() - 0.5) * 0.06;
    for (let k = 0; k < 5; k++) {
     const h = 0.45 + r() * 0.3,
      g = G.plane(0.05, h, 1, 4);
     g.translate(0, h / 2, 0);
     const p = g.attributes.position;
     for (let j = 0; j < p.count; j++) {
      const t = p.getY(j) / h;
      p.setZ(j, t * t * 0.22);
      p.setX(j, p.getX(j) * (1 - t * 0.85));
     }
     g.computeVertexNormals();
     X(g, { p: [cx, 0, cz], r: [0, (k / 5) * Math.PI * 2 + r(), 0] });
     b.add(mat("grass", { ds: 1 }), g);
    }
   }
   return b.done(0.95, 1);
  },
  lampOn() {
   return lamp(!0);
  },
  lampOff() {
   return lamp(!1);
  },
  sign() {
   const b = B();
   b.add(wood(), X(G.box(0.08, 0.7, 0.08), { p: [0, 0.35, -0.02] }));
   signBoard(b, "sign", 0.62, 0.68, 0.06, "#c49a62");
   return b.done(0.8, 0.95);
  },
  signpost() {
   const b = B();
   b.add(wood(), X(G.box(0.09, 1.1, 0.09), { p: [-0.1, 0.55, -0.03] }));
   b.add(wood(), X(G.cone(0.065, 0.08, 4), { p: [-0.1, 1.14, -0.03], r: [0, Math.PI / 4, 0] }));
   const THREE = T(),
    sh = new THREE.Shape();
   sh.moveTo(-0.32, -0.11);
   sh.lineTo(0.18, -0.11);
   sh.lineTo(0.32, 0);
   sh.lineTo(0.18, 0.11);
   sh.lineTo(-0.32, 0.11);
   sh.lineTo(-0.32, -0.11);
   const g = new THREE.ExtrudeGeometry(sh, { depth: 0.05, bevelEnabled: !1 });
   X(g, { p: [0.02, 0.86, -0.0], uv: [3, 3] });
   b.add(woodL(), g);
   b.add(decalMat("signpost", [0.08, 0.16, 0.92, 0.43]), X(G.plane(0.66, 0.24), { p: [0.02, 0.86, 0.054] }));
   return b.done(0.75, 1.2);
  },
  shopSign() {
   return bigSign("shopSign", "#b07a44");
  },
  healSign() {
   return bigSign("healSign", "#5a78c0");
  },
  recycleSign() {
   return bigSign("recycleSign", "#4d9a5a");
  },
  gate() {
   const b = B();
   b.add(metal(), X(G.box(0.86, 1.78, 0.2), { p: [0, 0.89, 0] }));
   b.add(stone(), X(G.box(0.98, 0.12, 0.28), { p: [0, 1.84, 0] }));
   facade(b, "gate", [0, 0, 1, 1], 0.86, 1.78, 0.89, 0.1);
   return b.done(1, 1.9);
  },
  chimney() {
   const b = B();
   b.add(mat("brick"), X(G.box(0.3, 0.85, 0.3), { p: [0, 0.425, 0], uv: [1, 2] }));
   b.add(mat("paint", { color: "#5a3a2c" }), X(G.box(0.36, 0.07, 0.36), { p: [0, 0.87, 0] }));
   return b.done(0.35, 0.9);
  },
  recycle() {
   const b = B();
   b.add(mat("paint", { color: "#4f9e58" }), X(G.box(0.6, 0.72, 0.5), { p: [0, 0.36, 0] }));
   b.add(mat("paint", { color: "#357a3e" }), X(G.box(0.66, 0.08, 0.56), { p: [0, 0.76, 0] }));
   facade(b, "recycle", [0.1, 0.1, 0.9, 0.9], 0.54, 0.64, 0.38, 0.25);
   return b.done(0.8, 0.95);
  },
  mirror() {
   const b = B();
   b.add(wood(), X(G.torus(0.3, 0.05, 6, 24), { p: [0, 1.05, 0], s: [1, 1.55, 1] }));
   b.add(mat("paint", { color: "#bfe4f4", emi: "#5a8aa0", ei: 0.5 }), X(new (T().CircleGeometry)(0.3, 24), { p: [0, 1.05, 0.01], s: [1, 1.55, 1] }));
   b.add(mat("paint", { color: "#ffffff", basic: 1 }), X(G.box(0.03, 0.4, 0.01), { p: [0.08, 1.15, 0.02], r: [0, 0, -0.3] }));
   b.add(wood(), X(G.box(0.5, 0.08, 0.3), { p: [0, 0.04, 0] }));
   b.add(wood(), X(G.box(0.06, 0.62, 0.06), { p: [0, 0.32, -0.04] }));
   return b.done(0.95, 1.8);
  },
  mill() {
   const b = B();
   b.add(plaster(), shade(X(G.cyl(0.17, 0.33, 1.55, 10), { p: [0, 0.775, 0], uv: [2, 2] }), 0.8, 1.05, 0, 1.5));
   b.add(mat("roofBrown"), X(G.cone(0.26, 0.38, 10), { p: [0, 1.74, 0] }));
   b.add(mat("paint", { color: "#6a4630" }), X(G.box(0.2, 0.36, 0.02), { p: [0, 0.18, 0.31], r: [-0.1, 0, 0] }));
   return b.done(0.8, 1.9);
  },
  blades() {
   const b = B();
   b.add(metal(), X(G.cyl(0.07, 0.07, 0.12, 10), { r: [Math.PI / 2, 0, 0] }));
   for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2,
     g = G.box(0.13, 0.62, 0.025);
    g.translate(0, 0.36, 0);
    g.rotateY(0.25);
    g.rotateZ(a);
    b.add(mat("paint", { color: "#f4efe4" }), g);
   }
   return b.done(1.4, 1.4);
  },
  pileOn() {
   return pile(!0);
  },
  pileOff() {
   return pile(!1);
  },
  temple() {
   const b = B();
   b.add(stone(), X(G.box(3.1, 0.16, 1.7), { p: [0, 0.08, 0], uv: [3, 1] }));
   b.add(plaster(), X(G.box(2.4, 1.05, 1.2), { p: [0, 0.68, 0] }));
   facade(b, "temple", [0.17, 0.48, 0.85, 0.72], 2.36, 0.98, 0.69, 0.6);
   b.add(mat("paint", { color: "#8a3a2a" }), X(G.box(2.5, 0.1, 1.3), { p: [0, 1.24, 0] }));
   b.add(mat("roofRed"), hipRoof(3.25, 1.9, 1.24, 0.45, 0.62));
   b.add(plaster(), X(G.box(1.6, 0.26, 0.9), { p: [0, 1.82, 0] }));
   b.add(mat("roofRed"), hipRoof(2.3, 1.3, 1.93, 0.36, 0.42));
   b.add(gold(), X(G.box(1.1, 0.12, 0.14), { p: [0, 2.33, 0] }));
   b.add(gold(), X(G.sph(0.14, 10, 8), { p: [0, 2.5, 0] }));
   [-1, 1].forEach((s) => {
    b.add(mat("roofRed"), X(G.cone(0.12, 0.42, 6), { p: [s * 1.55, 1.78, 0.75], r: [0, 0, -s * 0.9] }));
    b.add(mat("roofRed"), X(G.cone(0.1, 0.34, 6), { p: [s * 1.1, 2.3, 0.0], r: [0, 0, -s * 0.9] }));
   });
   b.add(decalMat("temple", [0.44, 0.33, 0.56, 0.4]), X(G.plane(0.4, 0.17), { p: [0, 1.82, 0.454] }));
   return b.done(3.4, 2.6);
  },
  church() {
   const b = B();
   b.add(plaster(), X(G.box(2.0, 1.55, 1.4), { p: [0, 0.775, 0] }));
   facade(b, "church", [0.12, 0.47, 0.88, 0.92], 2.0, 1.48, 0.76, 0.7);
   b.add(mat("roofBrown"), gable(2.3, 1.6, 1.55, 0.75, "z"));
   b.add(plaster(), X(G.box(0.42, 0.85, 0.42), { p: [0, 2.15, 0.4] }));
   b.add(mat("roofBrown"), hipRoof(0.6, 0.6, 2.56, 0.34, 0.05));
   b.add(gold(), X(G.box(0.05, 0.32, 0.05), { p: [0, 3.05, 0.4] }));
   b.add(gold(), X(G.box(0.2, 0.05, 0.05), { p: [0, 3.1, 0.4] }));
   b.add(mat("paint", { color: "#5a3a30" }), X(G.box(0.2, 0.26, 0.02), { p: [0, 2.25, 0.62] }));
   return b.done(2.8, 3.2);
  },
  shrine() {
   const b = B();
   b.add(stone(), X(G.box(1.3, 0.14, 1.0), { p: [0, 0.07, 0] }));
   b.add(plaster(), X(G.box(0.95, 0.68, 0.75), { p: [0, 0.48, 0] }));
   facade(b, "shrine", [0.22, 0.53, 0.78, 0.86], 0.92, 0.66, 0.48, 0.375);
   b.add(mat("roofRed"), hipRoof(1.45, 1.15, 0.82, 0.38, 0.4));
   [-1, 1].forEach((s) => b.add(mat("roofRed"), X(G.cone(0.08, 0.36, 6), { p: [s * 0.62, 1.16, 0], r: [0, 0, -s * 0.85] })));
   return b.done(1.5, 1.5);
  },
  slate() {
   const b = B();
   b.add(mat("paint", { color: "#8e8c88" }), X(G.box(1.5, 0.82, 1.1), { p: [0, 0.41, 0] }));
   facade(b, "slate", [0.12, 0.44, 0.87, 0.85], 1.48, 0.8, 0.41, 0.55);
   b.add(mat("roofSlate"), gable(1.72, 1.36, 0.82, 0.5, "x"));
   b.add(gold(), X(G.box(1.62, 0.06, 0.08), { p: [0, 1.33, 0] }));
   return b.done(1.7, 1.4);
  },
  clock() {
   const b = B();
   b.add(mat("paint", { color: "#d8cfb8" }), X(G.box(0.48, 1.95, 0.48), { p: [0, 0.975, 0] }));
   facade(b, "clock", [0.34, 0.3, 0.66, 1.0], 0.46, 1.93, 0.97, 0.24);
   b.add(mat("roofBlue"), X(G.cone(0.45, 0.68, 4), { p: [0, 2.29, 0], r: [0, Math.PI / 4, 0] }));
   return b.done(1.3, 2.6);
  },
  statue() {
   const b = B();
   b.add(stone(), X(G.box(0.72, 0.2, 0.55), { p: [0, 0.1, 0] }));
   const g = G.lathe(
    [
     [0.0, 0],
     [0.27, 0],
     [0.26, 1.0],
     [0.22, 1.3],
     [0.12, 1.55],
     [0.0, 1.62],
    ],
    14,
   );
   b.add(stone(), shade(X(g, { p: [0, 0.2, 0], s: [1, 1, 0.55], uv: [2, 2] }), 0.75, 1.05, 0.2, 1.8));
   b.add(mat("paint", { color: "#7a6a58" }), X(G.box(0.1, 0.4, 0.02), { p: [0, 0.6, 0.15] }));
   return b.done(1.1, 1.9);
  },
  loom() {
   const b = B();
   [-0.5, 0.5].forEach((x) => b.add(wood(), X(G.box(0.08, 0.95, 0.08), { p: [x, 0.475, 0] })));
   [0.12, 0.9].forEach((y) => b.add(wood(), X(G.box(1.1, 0.08, 0.1), { p: [0, y, 0], uv: [3, 0.5] })));
   b.add(mat("cloth", { ds: 1 }), X(G.plane(0.9, 0.7), { p: [0, 0.51, 0.01] }));
   return b.done(1.2, 1.05);
  },
  bookshelf() {
   const b = B();
   b.add(wood(), X(G.box(1.0, 1.7, 0.4), { p: [0, 0.85, 0] }));
   facade(b, "bookshelf", [0, 0, 1, 1], 1.0, 1.7, 0.85, 0.2);
   return b.done(1.05, 1.75);
  },
  boat() {
   const b = B(),
    THREE = T(),
    sh = new THREE.Shape();
   sh.moveTo(-1.15, 0.75);
   sh.quadraticCurveTo(-0.7, 0.05, 0, 0.05);
   sh.quadraticCurveTo(0.7, 0.05, 1.15, 0.75);
   sh.quadraticCurveTo(0.65, 0.18, 0, 0.17);
   sh.quadraticCurveTo(-0.65, 0.18, -1.15, 0.75);
   const g = new THREE.ExtrudeGeometry(sh, { depth: 0.08, bevelEnabled: !1, curveSegments: 12 });
   [-0.35, 0.27].forEach((z) => b.add(mat("paint", { color: "#f3ece0" }), X(g.clone(), { p: [0, 0, z] })));
   b.add(wood(), X(new (T().CylinderGeometry)(1, 1, 0.62, 18, 1, !0, Math.PI / 2, Math.PI), { p: [0, 0.75, 0], r: [-Math.PI / 2, 0, 0], s: [1.08, 1, 0.66] }));
   b.add(wood(), X(G.box(1.3, 0.04, 0.6), { p: [0, 0.2, 0] }));
   b.add(decalMat("boat", [0, 0, 1, 0.62]), X(G.plane(2.4, 0.76), { p: [0, 0.4, 0.356] }));
   return b.done(2.4, 1.05);
  },
  dock() {
   const b = B();
   [-1.1, 0, 1.1].forEach((x) => b.add(wood(), X(G.box(0.13, 1.0, 0.13), { p: [x, 0.5, 0] })));
   b.add(woodL(), X(G.box(2.5, 0.14, 0.16), { p: [0, 0.42, 0.04], uv: [4, 0.5] }));
   b.add(woodL(), X(G.box(2.5, 0.08, 0.12), { p: [0, 0.98, 0.02], uv: [4, 0.5] }));
   const THREE = T();
   [-1, 1].forEach((s) => {
    const c = new THREE.QuadraticBezierCurve3(new THREE.Vector3(s * 1.1, 0.85, 0.08), new THREE.Vector3(s * 0.55, 0.55, 0.12), new THREE.Vector3(0, 0.85, 0.08));
    b.add(mat("paint", { color: "#efe2c2" }), new THREE.TubeGeometry(c, 10, 0.025, 5));
   });
   b.add(mat("paint", { color: "#d8463a" }), X(G.torus(0.17, 0.06, 8, 18), { p: [-0.65, 1.25, 0.1] }));
   b.add(mat("paint", { color: "#ffffff" }), X(G.torus(0.17, 0.062, 8, 4, Math.PI / 6), { p: [-0.65, 1.25, 0.1] }));
   b.add(mat("paint", { color: "#3f5a90" }), X(G.box(0.7, 0.3, 0.06), { p: [0.55, 1.22, 0.02] }));
   b.add(decalMat("dock", [0.6, 0.0, 0.93, 0.2]), X(G.plane(0.72, 0.3), { p: [0.55, 1.22, 0.054] }));
   return b.done(2.6, 1.5);
  },
  lanternR() {
   const b = B();
   b.add(metal(), X(G.cyl(0.012, 0.012, 0.4, 4), { p: [0, 0.98, 0] }));
   lanternParts(b, 0, 0.55, !0, 1.15);
   return b.done(0.55, 1.2);
  },
  lanternRoff() {
   const b = B();
   b.add(metal(), X(G.cyl(0.012, 0.012, 0.4, 4), { p: [0, 0.98, 0] }));
   lanternParts(b, 0, 0.55, !1, 1.15);
   return b.done(0.55, 1.2);
  },
  woodGate() {
   const b = B();
   [-1.15, 1.15].forEach((x) => {
    b.add(wood(), shade(X(G.cyl(0.11, 0.13, 2.6, 10), { p: [x, 1.3, 0], uv: [1, 3] }), 0.75, 1, 0, 2.6));
    b.add(stone(), X(G.cyl(0.17, 0.2, 0.16, 10), { p: [x, 0.08, 0] }));
   });
   b.add(wood(), X(G.box(3.0, 0.22, 0.28), { p: [0, 2.5, 0], uv: [4, 0.5] }));
   b.add(wood(), X(G.box(2.55, 0.12, 0.18), { p: [0, 2.12, 0], uv: [4, 0.5] }));
   b.add(woodL(), X(G.box(0.8, 0.36, 0.06), { p: [0, 2.78, 0.05] }));
   b.add(decalMat("woodGate", [0.3, 0.02, 0.7, 0.17]), X(G.plane(0.8, 0.36), { p: [0, 2.78, 0.084] }));
   [-0.85, 0.85].forEach((x) => {
    b.add(metal(), X(G.cyl(0.01, 0.01, 0.25, 4), { p: [x, 1.95, 0] }));
    lanternParts(b, x, 1.6, !0, 0.9);
   });
   return b.done(2.9, 2.9);
  },
  stoneGate() {
   const b = B(),
    r = rnd(5);
   [-1.18, 1.18].forEach((x) => {
    for (let i = 0; i < 8; i++)
     b.add(stone(), X(G.box(0.42 + r() * 0.06, 0.24, 0.36), { p: [x + (r() - 0.5) * 0.04, 0.13 + i * 0.25, 0] }));
   });
   const arc = G.torus(1.18, 0.2, 6, 18, Math.PI);
   b.add(stone(), X(arc, { p: [0, 2.05, 0], s: [1, 0.55, 1.1] }));
   b.add(gold(), X(G.dodec(0.16), { p: [0, 2.72, 0.12] }));
   [
    [-0.62, "#d0453a"],
    [0.62, "#3f6ab0"],
   ].forEach(([x, c]) => {
    const THREE = T(),
     sh = new THREE.Shape();
    sh.moveTo(-0.16, 0);
    sh.lineTo(0.16, 0);
    sh.lineTo(0.16, -0.68);
    sh.lineTo(0, -0.56);
    sh.lineTo(-0.16, -0.68);
    sh.lineTo(-0.16, 0);
    b.add(mat("paint", { color: c, ds: 1 }), X(new THREE.ShapeGeometry(sh), { p: [x, 1.95, 0.02] }));
    b.add(gold(), X(new THREE.CircleGeometry(0.07, 12), { p: [x, 1.72, 0.03] }));
    b.add(mat("paint", { color: "#3a2a20" }), X(G.cyl(0.015, 0.015, 0.42, 4), { p: [x, 1.96, 0.02], r: [0, 0, Math.PI / 2] }));
   });
   return b.done(2.9, 2.9);
  },
  caveMouth() {
   return mound("stone", "#2a1f30", !1);
  },
  lairGate() {
   return mound("rockPurple", "#1c1020", !0);
  },
 };
 function lamp(on) {
  const b = B();
  b.add(metal(), X(G.cyl(0.1, 0.13, 0.12, 8), { p: [0, 0.06, 0] }));
  b.add(metal(), X(G.cyl(0.032, 0.04, 1.2, 6), { p: [0, 0.66, 0] }));
  b.add(
   on ? mat("paint", { color: "#fff2b0", emi: "#ffd060", ei: 1.1 }) : mat("paint", { color: "#8d96a8" }),
   X(G.box(0.17, 0.2, 0.17), { p: [0, 1.36, 0] }),
  );
  [
   [-1, -1],
   [1, -1],
   [-1, 1],
   [1, 1],
  ].forEach(([x, z]) => b.add(metal(), X(G.box(0.025, 0.22, 0.025), { p: [x * 0.09, 1.36, z * 0.09] })));
  b.add(metal(), X(G.box(0.21, 0.03, 0.21), { p: [0, 1.25, 0] }));
  b.add(metal(), X(G.cone(0.17, 0.14, 4), { p: [0, 1.53, 0], r: [0, Math.PI / 4, 0] }));
  b.add(metal(), X(G.sph(0.03, 6, 5), { p: [0, 1.62, 0] }));
  return b.done(0.5, 1.6);
 }
 function pile(on) {
  const b = B();
  for (let i = 0; i < 9; i++) {
   const a = (i / 9) * Math.PI * 2;
   b.add(stone(), X(G.dodec(0.09), { p: [Math.cos(a) * 0.32, 0.06, Math.sin(a) * 0.26], r: [a, a * 2, 0] }));
  }
  for (let i = 0; i < 3; i++) {
   const a = (i / 3) * Math.PI * 2 + 0.3;
   b.add(mat("bark"), X(G.cyl(0.04, 0.05, 0.5, 6), { p: [Math.cos(a) * 0.1, 0.18, Math.sin(a) * 0.1], r: [0, -a, 0.9] }));
  }
  if (on) {
   b.add(mat("paint", { color: "#ff7a2a", basic: 1 }), X(G.cone(0.2, 0.55, 7), { p: [0, 0.4, 0] }));
   b.add(mat("paint", { color: "#ffd860", basic: 1 }), X(G.cone(0.11, 0.34, 7), { p: [0, 0.32, 0.06] }));
  } else b.add(mat("paint", { color: "#3a3232" }), X(G.cyl(0.18, 0.2, 0.05, 8), { p: [0, 0.03, 0] }));
  return b.done(1, 1.05);
 }
 function bigSign(kind, color) {
  const b = B();
  b.add(wood(), X(G.box(0.1, 0.8, 0.1), { p: [0, 0.4, -0.02] }));
  const h = signBoard(b, kind, 1.45, 0.92, 0.1, color);
  b.add(gold(), X(G.cone(0.1, 0.12, 4), { p: [0, 0.92 + h / 2 + 0.06, 0], r: [0, Math.PI / 4, 0] }));
  return b.done(1.7, 1.5);
 }
 function mound(rk, dark, lair) {
  const b = B(),
   THREE = T(),
   r = rnd(lair ? 9 : 4);
  for (let i = 0; i < 11; i++) {
   const a = (i / 10) * Math.PI,
    rr = 0.42 + r() * 0.18;
   b.add(mat(rk), shade(noisy(X(G.dodec(rr), { p: [Math.cos(a) * 1.2, Math.sin(a) * 1.5 + 0.1, -0.35 + (r() - 0.5) * 0.2], r: [r() * 3, r() * 3, 0] }), 0.02, i), 0.75, 1.05, 0, 2));
  }
  b.add(mat(rk), X(G.sph(1.25, 12, 8), { p: [0, 0, -1.0], s: [1.15, 1.6, 0.55] }));
  const sh = new THREE.Shape();
  sh.moveTo(-0.78, 0);
  sh.lineTo(-0.78, 0.9);
  sh.absarc(0, 0.9, 0.78, Math.PI, 0, !0);
  sh.lineTo(0.78, 0);
  b.add(mat("paint", { color: dark, basic: 1 }), X(new THREE.ShapeGeometry(sh, 16), { p: [0, 0, 0.3] }));
  if (lair) {
   b.add(mat("paint", { color: "#b02a2a" }), X(G.torus(0.8, 0.08, 6, 20, Math.PI), { p: [0, 0.9, 0.32] }));
   [-1, 1].forEach((s) => b.add(mat("paint", { color: "#f2ead8" }), X(G.cone(0.12, 0.6, 6), { p: [s * 1.25, 2.0, 0.1], r: [0, 0, -s * 0.6] })));
   b.add(gold(), X(G.cone(0.25, 0.3, 5), { p: [0, 2.0, 0.05] }));
  } else {
   for (let i = 0; i < 5; i++) b.add(mat("paint", { color: "#c8c0b4" }), X(G.cone(0.07, 0.22, 4), { p: [-0.45 + i * 0.22, 1.55 - Math.abs(i - 2) * 0.08, 0.32], r: [Math.PI, 0, 0] }));
   [-1, 1].forEach((s) => {
    b.add(metal(), X(G.cyl(0.025, 0.03, 0.5, 5), { p: [s * 1.0, 1.05, 0.4] }));
    b.add(mat("paint", { color: "#ffb030", basic: 1 }), X(G.cone(0.07, 0.2, 6), { p: [s * 1.0, 1.4, 0.4] }));
   });
  }
  return b.done(3.2, 2.7);
 }

 function proto(kind) {
  if (protoCache[kind]) return protoCache[kind];
  let p = null;
  try {
   p = BUILD[kind] ? BUILD[kind]() : null;
  } catch (e) {
   console.warn("[Props3D]", kind, e);
  }
  return (protoCache[kind] = p);
 }
 const NATURAL = new Set(["tree", "dtree", "bush", "wcrop", "gcrop", "pileOn", "pileOff"]);
 function hash(x, y) {
  const s = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
  return s - Math.floor(s);
 }
 // 多個同種道具 → InstancedMesh（每種材質一個）。list: [[x, z, w, h, base], ...]（x,z 為中心）
 function instanced(kind, list) {
  const THREE = T(),
   p = proto(kind),
   grp = new THREE.Group();
  if (!p || !list.length) return grp;
  const m = new THREE.Matrix4(),
   q = new THREE.Quaternion(),
   e = new THREE.Euler(),
   col = new THREE.Color();
  p.parts.forEach((pt) => {
   const im = new THREE.InstancedMesh(pt.geo, pt.mat, list.length);
   list.forEach(([x, z, w, h, y], i) => {
    const r = hash(x, z),
     nat = NATURAL.has(kind),
     sx = (w / p.w) * (nat ? 0.9 + 0.2 * r : 1),
     sy = (h / p.h) * (nat ? 0.9 + 0.22 * hash(z, x) : 1);
    e.set(0, nat ? r * Math.PI * 2 : 0, 0);
    q.setFromEuler(e);
    m.compose(new THREE.Vector3(x, y || 0, z), q, new THREE.Vector3(sx, sy, sx));
    im.setMatrixAt(i, m);
    if (nat) {
     const k = 0.88 + 0.2 * hash(x * 3.1, z * 1.7);
     im.setColorAt(i, col.setRGB(k, k * (0.97 + 0.06 * r), k));
    }
   });
   im.instanceMatrix.needsUpdate = !0;
   if (im.instanceColor) im.instanceColor.needsUpdate = !0;
   im.castShadow = !0;
   im.receiveShadow = !0;
   im.userData.prop3d = kind;
   grp.add(im);
  });
  return grp;
 }
 // 單一道具（戰鬥背景等）
 function make(kind, w, h) {
  const THREE = T(),
   p = proto(kind),
   g = new THREE.Group();
  if (!p) return g;
  p.parts.forEach((pt) => {
   const me = new THREE.Mesh(pt.geo, pt.mat);
   me.castShadow = me.receiveShadow = !0;
   g.add(me);
  });
  g.scale.set((w || p.w) / p.w, (h || p.h) / p.h, (w || p.w) / p.w);
  return g;
 }
 const KINDS = new Set(Object.keys(BUILD));
 return {
  has: (k) => KINDS.has(k) && !window.YG_NO_PROPS3D,
  instanced,
  make,
  proto,
  kinds: () => [...KINDS],
 };
})();
window.Props3D = Props3D;


// ==== art/05_monmodel.js ====
const MonModel = (() => {
  const t = (t) => new THREE.Color(t).convertSRGBToLinear(),
   e = {};
  function a(a, s) {
   s = s || {};
   const o = a + JSON.stringify(s);
   if (e[o]) return e[o];
   const n = new THREE.MeshLambertMaterial({
    color: t(a),
    flatShading: !0,
    side: s.double ? THREE.DoubleSide : THREE.FrontSide,
    emissive: s.glow ? t(s.glow) : new THREE.Color(0),
    transparent: !!s.alpha,
    opacity: s.alpha || 1,
   });
   return ((n.userData.keep = 1), (e[o] = n), n);
  }
  const s = new THREE.LineBasicMaterial({ color: 4861468, transparent: !0, opacity: 0.5 });
  function o(t, e) {
   const a = new THREE.Mesh(t, e);
   return (
    (a.castShadow = !0),
    (a.receiveShadow = !0),
    a.add(new THREE.LineSegments(new THREE.EdgesGeometry(t, 25), s)),
    a
   );
  }
  s.userData.keep = 1;
  const n = (t, e) => {
    const a = [];
    for (let s = 0; s <= t; s++) a.push(e(s / t));
    return a;
   },
   i = {
    round: () => n(8, (t) => [0.5 * Math.sin(t * Math.PI), 0.5 - 0.5 * Math.cos(t * Math.PI)]),
    egg: () =>
     n(8, (t) => {
      const e = t * Math.PI;
      return [0.42 * Math.sin(e) * (1 + 0.12 * Math.cos(e)), 0.56 * (1 - Math.cos(e))];
     }),
    drop: () => [
     [0.001, 0],
     [0.3, 0.04],
     [0.46, 0.2],
     [0.48, 0.4],
     [0.4, 0.62],
     [0.24, 0.84],
     [0.08, 1.02],
     [0.001, 1.12],
    ],
    bulb: () => [
     [0.001, 0],
     [0.2, 0.02],
     [0.22, 0.16],
     [0.36, 0.32],
     [0.5, 0.55],
     [0.48, 0.8],
     [0.34, 0.98],
     [0.001, 1.06],
    ],
    ghost: () => [
     [0.001, 0],
     [0.52, 0],
     [0.5, 0.2],
     [0.48, 0.48],
     [0.44, 0.72],
     [0.32, 0.92],
     [0.001, 1.02],
    ],
    dome: () => [
     [0.001, 0],
     [0.56, 0],
     [0.54, 0.16],
     [0.46, 0.36],
     [0.3, 0.54],
     [0.001, 0.62],
    ],
    flame: () => [
     [0.001, 0],
     [0.34, 0.04],
     [0.46, 0.22],
     [0.44, 0.44],
     [0.32, 0.68],
     [0.18, 0.9],
     [0.06, 1.1],
     [0.001, 1.26],
    ],
    candle: () => [
     [0.001, 0],
     [0.3, 0],
     [0.3, 0.62],
     [0.001, 0.62],
    ],
    tall: () => [
     [0.001, 0],
     [0.56, 0],
     [0.54, 0.3],
     [0.5, 0.62],
     [0.4, 0.88],
     [0.22, 1.04],
     [0.001, 1.1],
    ],
   };
  function r(t, e, s, n) {
   const i = t.map(([t, e]) => new THREE.Vector2(Math.max(0.001, t), e)),
    r = o(new THREE.LatheGeometry(i, 7, Math.PI / 7), a(e, n));
   return ((r.scale.z = s), (r.userData.prof = t), (r.userData.zs = s), r);
  }
  function l(t, e, s) {
   const n = new THREE.DodecahedronGeometry(e, 0),
    i = n.attributes.position,
    r = {};
   let l = s || 3;
   const c = () => (l = (16807 * l) % 2147483647) / 2147483647;
   for (let t = 0; t < i.count; t++) {
    const e = [i.getX(t), i.getY(t), i.getZ(t)].map((t) => t.toFixed(3)).join(",");
    r[e] || (r[e] = 0.82 + 0.36 * c());
    const a = r[e];
    i.setXYZ(t, i.getX(t) * a, i.getY(t) * a, i.getZ(t) * a);
   }
   return (n.computeVertexNormals(), o(n, a(t)));
  }
  const c = (t, e) => o(new THREE.IcosahedronGeometry(e, 0), a(t)),
   d = (t, e, s, n, i, r) => o(new THREE.CylinderGeometry(e, s, n, i || 7), a(t, r)),
   f = (t, e, s, n) => o(new THREE.ConeGeometry(e, s, n || 4), a(t)),
   p = (t, e, s, n) => o(new THREE.BoxGeometry(e, s, n), a(t));
  function h(t, e, s) {
   const n = new THREE.Shape();
   e.forEach(([t, e], a) => (a ? n.lineTo(t, e) : n.moveTo(t, e)));
   const i = s || 0.025,
    r = new THREE.ExtrudeGeometry(n, { depth: i, bevelEnabled: !1 });
   return (r.translate(0, 0, -i / 2), o(r, a(t, { double: !0 })));
  }
  const m = {};
  function u(t, e, a, s) {
   if (m[t]) return m[t];
   const o = document.createElement("canvas");
   ((o.width = e), (o.height = a));
   s(o.getContext("2d"), e, a);
   const n = new THREE.CanvasTexture(o);
   return ((n.encoding = THREE.sRGBEncoding), (n.anisotropy = 4), (n.userData.keep = 1), (m[t] = n), n);
  }
  const g = "#4a2e1c";
  function y(t, e) {
   return u("eye" + t + e, 96, 96, (a, s, o) => {
    const n = s / 2,
     i = o / 2;
    return (
     (a.lineJoin = "round"),
     (a.lineCap = "round"),
     "happy" === t
      ? ((a.lineWidth = 11),
        (a.strokeStyle = g),
        a.beginPath(),
        a.arc(n, i + 16, 28, 1.1 * Math.PI, 1.9 * Math.PI),
        void a.stroke())
      : "glow" === t
        ? (a.beginPath(),
          a.moveTo(n - 42, i + 4),
          a.quadraticCurveTo(n, i - 42, n + 42, i + 4),
          a.quadraticCurveTo(n, i + 32, n - 42, i + 4),
          a.closePath(),
          (a.fillStyle = e || "#ffde3a"),
          a.fill(),
          (a.lineWidth = 6),
          (a.strokeStyle = g),
          a.stroke(),
          (a.fillStyle = g),
          void a.fillRect(n - 4, i - 16, 8, 30))
        : (a.beginPath(),
          a.ellipse(n, i, 36, 42, 0, 0, 7),
          (a.fillStyle = "#fffaf0"),
          a.fill(),
          a.save(),
          a.beginPath(),
          a.ellipse(n, i, 36, 42, 0, 0, 7),
          a.clip(),
          a.beginPath(),
          a.ellipse(n + 3, i + 6, 18, 23, 0, 0, 7),
          (a.fillStyle = e || "#2a1c22"),
          a.fill(),
          a.beginPath(),
          a.ellipse(n - 3, i - 3, 6, 7, 0, 0, 7),
          (a.fillStyle = "#fffaf0"),
          a.fill(),
          ("angry" !== t && "sad" !== t && "sleepy" !== t) ||
           ((a.fillStyle = "#c9b39a"),
           a.beginPath(),
           "sleepy" === t
            ? a.rect(0, 0, s, i)
            : "angry" === t
              ? (a.moveTo(0, 0), a.lineTo(s, 0), a.lineTo(s, i - 18), a.lineTo(0, i + 6))
              : (a.moveTo(0, 0), a.lineTo(s, 0), a.lineTo(s, i + 6), a.lineTo(0, i - 18)),
           a.fill(),
           (a.lineWidth = 7),
           (a.strokeStyle = g),
           a.beginPath(),
           "sleepy" === t
            ? (a.moveTo(0, i), a.lineTo(s, i))
            : "angry" === t
              ? (a.moveTo(0, i + 6), a.lineTo(s, i - 18))
              : (a.moveTo(0, i - 18), a.lineTo(s, i + 6)),
           a.stroke()),
          a.restore(),
          a.beginPath(),
          a.ellipse(n, i, 36, 42, 0, 0, 7),
          (a.lineWidth = 6),
          (a.strokeStyle = g),
          void a.stroke())
    );
   });
  }
  const b = (t, e, a) =>
   new THREE.Mesh(new THREE.PlaneGeometry(e, a), new THREE.MeshLambertMaterial({ map: t, alphaTest: 0.4 }));
  function w(t, e, a) {
   const s = null == a.ey ? 0.56 : a.ey,
    o = null == a.ex ? 0.14 : a.ex,
    n = 1.2 * (a.er || 0.17),
    i = null == a.my ? s - 0.2 : a.my,
    r = e.position.x || 0,
    l = (a, s, o) => {
     const n =
      (function (t, e, a) {
       const s = t.userData.prof,
        o = t.userData.zs;
       if (!s) return 0.4;
       const n = e - (t.position.y || 0);
       let i = 0;
       for (let t = 0; t < s.length - 1; t++) {
        const [e, a] = s[t],
         [o, r] = s[t + 1];
        if ((n - a) * (n - r) <= 0 && r !== a) {
         i = e + ((o - e) * (n - a)) / (r - a);
         break;
        }
       }
       const r = Math.max(0, i * i - (a || 0) * (a || 0));
       return Math.sqrt(r) * o * Math.cos(Math.PI / 7) + (t.position.z || 0);
      })(e, o, s - r) + 0.012;
     (a.position.set(s, o, n),
      (a.rotation.y = 0.9 * Math.atan2(s - r, Math.max(0.05, n - (e.position.z || 0)))),
      t.add(a));
    };
   var c;
   ([-1, 1].forEach((t) => l(b(y(a.eyes || "normal", a.eyeCol), n, n), r + t * o, s)),
    a.eyes2 &&
     [-1, 1].forEach((t) => l(b(y("glow", a.eyeCol2 || a.eyeCol), 0.55 * n, 0.55 * n), r + t * o * 0.5, s + 0.17)),
    "none" !== a.mouth &&
     l(
      b(
       u("mouth" + (c = a.mouth || "default"), 128, 80, (t, e) => {
        ((t.lineJoin = "round"), (t.lineCap = "round"), (t.lineWidth = 7), (t.strokeStyle = g));
        const a = e / 2,
         s = () => {
          (t.beginPath(),
           t.moveTo(a - 46, 16),
           t.quadraticCurveTo(a, 26, a + 46, 16),
           t.quadraticCurveTo(a + 34, 74, a, 74),
           t.quadraticCurveTo(a - 34, 74, a - 46, 16),
           t.closePath());
         };
        if ("grin" === c || "teeth" === c || "fang" === c)
         return (
          s(),
          (t.fillStyle = "#8a2c34"),
          t.fill(),
          t.save(),
          t.clip(),
          (t.fillStyle = "#e87a82"),
          t.beginPath(),
          t.ellipse(a + 4, 70, 26, 16, 0, 0, 7),
          t.fill(),
          (t.fillStyle = "#fffaf0"),
          "teeth" === c
           ? (t.fillRect(a - 46, 10, 92, 24),
             (t.lineWidth = 4),
             [-24, 0, 24].forEach((e) => {
              (t.beginPath(), t.moveTo(a + e, 14), t.lineTo(a + e, 34), t.stroke());
             }))
           : [
              [-34, 1],
              [34, -1],
             ].forEach(([e, s]) => {
              (t.beginPath(), t.moveTo(a + e - 8 * s, 14), t.lineTo(a + e, 36), t.lineTo(a + e + 9 * s, 16), t.fill());
             }),
          t.restore(),
          (t.lineWidth = 7),
          s(),
          void t.stroke()
         );
        if ("o" === c)
         return (
          t.beginPath(),
          t.ellipse(a, 40, 18, 22, 0, 0, 7),
          (t.fillStyle = "#8a2c34"),
          t.fill(),
          void t.stroke()
         );
        if ("frown" === c)
         return (t.beginPath(), t.moveTo(a - 34, 56), t.quadraticCurveTo(a, 18, a + 34, 56), void t.stroke());
        if ("wavy" !== c)
         (t.beginPath(),
          t.moveTo(a - 34, 24),
          t.quadraticCurveTo(a, 64, a + 34, 24),
          t.stroke(),
          "tongue" === c &&
           (t.beginPath(),
           t.moveTo(a + 2, 44),
           t.quadraticCurveTo(a + 8, 76, a + 24, 66),
           t.lineTo(a + 24, 36),
           t.closePath(),
           (t.fillStyle = "#e8707a"),
           t.fill(),
           (t.lineWidth = 5),
           t.stroke()));
        else {
         (t.beginPath(), t.moveTo(a - 44, 40));
         for (let e = 0; e < 4; e++) t.quadraticCurveTo(a - 33 + 22 * e, e % 2 ? 54 : 26, a - 22 + 22 * e, 40);
         t.stroke();
        }
       }),
       1.15 * (a.mw || 0.26),
       0.72 * (a.mw || 0.26),
      ),
      r,
      i,
     ),
    a.nose &&
     l(
      b(
       u("nose", 48, 40, (t) => {
        (t.beginPath(),
         t.ellipse(24, 20, 18, 13, 0, 0, 7),
         (t.fillStyle = "#ff8a9e"),
         t.fill(),
         (t.lineWidth = 5),
         (t.strokeStyle = g),
         t.stroke());
       }),
       0.09,
       0.075,
      ),
      r,
      i + 0.08,
     ));
  }
  function k(t, e, a, s, o) {
   const n = new THREE.Group();
   return (
    [-1, 1].forEach((i) => {
     const r = t(i);
     (r.position.set(i * e, a, s || 0), o && (r.rotation.y = i * o), n.add(r));
    }),
    n
   );
  }
  const $ = [
   [0, 0],
   [0.55, 0.32],
   [0.62, 0.05],
   [0.48, -0.06],
   [0.42, 0.08],
   [0.3, -0.08],
   [0.22, 0.06],
   [0.1, -0.1],
  ];
  function M(t, e, a) {
   return k(
    (a) => {
     const s = h(
      t,
      $.map(([t, s]) => [t * a * (e || 1), s * (e || 1)]),
     );
     return ((s.rotation.y = -0.5 * a), s);
    },
    0.2,
    a || 0.55,
    -0.12,
   );
  }
  function x(t, e, a) {
   return k(
    (e) => {
     const s = f(t, 0.1, a || 0.26, 4);
     return ((s.rotation.z = 0.35 * -e), s);
    },
    0.22,
    e || 0.95,
    0,
   );
  }
  function v(t, e, a, s) {
   return k(
    (e) => {
     const s = f(t, 0.07, a || 0.3, 5);
     return ((s.rotation.z = 0.5 * -e), s);
    },
    s || 0.24,
    e || 1,
    0,
   );
  }
  function L(t, e) {
   return k(
    () => {
     const e = o(new THREE.SphereGeometry(0.1, 6, 3, 0, 2 * Math.PI, 0, Math.PI / 2), a(t));
     return (e.scale.set(1.1, 0.7, 1.3), e);
    },
    e || 0.16,
    0,
    0.08,
   );
  }
  function E(t, e, a, s) {
   return k(
    (e) => {
     const a = p(t, s || 0.2, 0.08, 0.08);
     return ((a.rotation.z = 0.5 * -e), a);
    },
    a || 0.5,
    e || 0.42,
    0.04,
   );
  }
  function T(t, e, a, s) {
   const o = new THREE.Group();
   for (let n = 0; n < e; n++)
    [-1, 1].forEach((i) => {
     const r = new THREE.Group(),
      l = p(t, 0.32, 0.045, 0.045);
     ((l.position.x = 0.15), (l.rotation.z = 0.55));
     const c = p(t, 0.26, 0.045, 0.045);
     (c.position.set(0.34, 0.08, 0),
      (c.rotation.z = -0.9),
      r.add(l, c),
      r.position.set(i * (s || 0.3), a || 0.32, n * (0.3 / Math.max(1, e - 1)) - 0.15),
      (r.rotation.y = i > 0 ? 0.2 - 0.18 * n : Math.PI - 0.2 + 0.18 * n),
      o.add(r));
    });
   return o;
  }
  function G(t, e, a, s, o) {
   const n = new THREE.Group();
   for (let i = 0; i < e; i++) {
    const r = (i / e) * Math.PI * 2,
     l = f(t, 0.07, o || 0.18, 4);
    (l.position.set(Math.cos(r) * a, s + Math.sin(r) * a, -0.05), (l.rotation.z = r - Math.PI / 2), n.add(l));
   }
   return n;
  }
  function S(t, e) {
   const a = new THREE.Group();
   return (
    e.forEach(([e, s, o, n]) => {
     const i = c(t, n);
     (i.position.set(e, s, o), a.add(i));
    }),
    a
   );
  }
  function C(t, e, a, s) {
   const o = new THREE.Group(),
    n = d("#2a2630", s, s, 0.06, 8);
   n.rotation.x = Math.PI / 2;
   const i = d("#9a9aa8", 0.4 * s, 0.4 * s, 0.065, 6);
   return ((i.rotation.x = Math.PI / 2), o.add(n, i), o.position.set(t, e, a), o);
  }
  const R = (t, e, a, s) => (t.position.set(e, a, s || 0), t),
   H = (t, e, a) => ({ position: t, userData: { prof: e, zs: a } }),
   P = {},
   j = (t, e, a, s, o, n) => {
    const l = r(i[e](), a, s || 0.82, n);
    return (t.add(l), w(t, l, o || {}), l);
   },
   O = (t, e, a) => i[t]().map(([t, s]) => [t * e, s * e + (a || 0)]);
  ((P.bat = (t) => {
   (t.add(M("#4a3a80", 1, 0.5)),
    t.add(x("#5b4a9a", 0.92)),
    j(t, "round", "#6a58b0", 0.8, { eyes: "angry", mouth: "grin" }));
  }),
   (P.beetle = (t) => {
    t.add(T("#3a3040", 3, 0.18, 0.36));
    const e = r(i.dome(), "#9fd8ff", 1.1);
    (e.scale.set(1.05, 1.15, 1.25), t.add(e), t.add(R(p("#4a6a88", 0.03, 0.62, 0.03), 0, 0.4, 0.42)));
    const a = R(r(O("round", 0.44), "#2f3550", 0.9), 0, 0.22, 0.58);
    (t.add(a),
     t.add(R(p("#2f3550", 0.03, 0.3, 0.03), 0, 0.72, 0.62)),
     w(t, H(new THREE.Vector3(0, 0, 0.58), O("round", 0.44, 0.22), 0.9), {
      eyes: "angry",
      ey: 0.47,
      ex: 0.08,
      er: 0.12,
      mouth: "none",
     }));
   }),
   (P.spider = (t) => {
    (t.add(T("#2a2236", 4, 0.4, 0.34)),
     j(t, "round", "#2a2236", 0.8, {
      eyes: "glow",
      eyeCol: "#ff4a3a",
      eyes2: 1,
      eyeCol2: "#ff8a3a",
      mouth: "teeth",
      ey: 0.55,
      my: 0.3,
     }));
   }),
   (P.leaf = (t) => {
    (t.add(E("#8a6a3a", 0.45, 0.32)),
     t.add(L("#8a6a3a", 0.13)),
     j(t, "drop", "#c8a84a", 0.34, { eyes: "sad", mouth: "wavy", ey: 0.55, my: 0.36, er: 0.15, ex: 0.12 }));
    const e = R(p("#8a6a2a", 0.04, 0.2, 0.04), 0.02, 1.18, 0);
    ((e.rotation.z = -0.3), t.add(e));
   }),
   (P.coalmouse = (t) => {
    t.add(
     k(
      () => {
       const t = new THREE.Group(),
        e = d("#6a6672", 0.16, 0.16, 0.04, 8);
       e.rotation.x = Math.PI / 2;
       const a = d("#ff9aaa", 0.09, 0.09, 0.045, 8);
       return ((a.rotation.x = Math.PI / 2), (a.position.z = 0.01), t.add(e, a), t);
      },
      0.27,
      1,
      -0.02,
     ),
    );
    const e = R(p("#7a7684", 0.06, 0.06, 0.5), 0.18, 0.12, -0.45);
    ((e.rotation.y = 0.6),
     t.add(e),
     j(t, "egg", "#7a7684", 0.8, { eyes: "normal", mouth: "fang", ey: 0.66, my: 0.42, nose: 1 }),
     t.add(R(l("#2a2630", 0.15, 5), 0.36, 0.22, 0.3)));
   }),
   (P.oilblob = (t) => {
    j(t, "drop", "#2a2228", 0.85, { eyes: "angry", mouth: "grin", ey: 0.48, my: 0.26 });
    const e = R(p("#7a5aff", 0.86, 0.04, 0.03), 0, 0.68, 0.33);
    ((e.rotation.z = 0.08), t.add(e));
   }),
   (P.smokeball = (t) => {
    (t.add(
     S("#9a96a0", [
      [-0.42, 0.62, -0.1, 0.17],
      [0.44, 0.5, -0.05, 0.15],
      [0.05, 1.02, -0.1, 0.14],
      [-0.32, 0.18, 0.05, 0.16],
      [0.36, 0.16, 0.05, 0.14],
     ]),
    ),
     j(t, "round", "#7e7a84", 0.82, { eyes: "angry", mouth: "o", ey: 0.55, my: 0.32 }));
   }),
   (P.lampghost = (t) => {
    (t.add(R(d("#5a5a6a", 0.05, 0.05, 0.3, 6), 0, 0.15)), t.add(R(d("#4a4a5a", 0.26, 0.2, 0.16, 7), 0, 0.32)));
    const e = r(
     i.bulb().map(([t, e]) => [t, 0.85 * e + 0.38]),
     "#fff3a6",
     0.85,
     { glow: "#5a4a10" },
    );
    (t.add(e),
     t.add(R(d("#4a4a5a", 0.2, 0.38, 0.12, 7), 0, 1.3)),
     w(t, e, { eyes: "normal", mouth: "tongue", ey: 0.92, my: 0.7, er: 0.15 }));
   }),
   (P.strawfire = (t) => {
    (t.add(R(d("#e8c86a", 0.42, 0.48, 0.3, 8), 0, 0.15)), t.add(R(d("#c84a3a", 0.485, 0.485, 0.06, 8), 0, 0.16)));
    const e = r(
     i.flame().map(([t, e]) => [t, e + 0.28]),
     "#ff7a2a",
     0.8,
    );
    (t.add(e),
     t.add(
      R(
       r(
        i.flame().map(([t, e]) => [0.55 * t, 0.7 * e + 0.32]),
        "#ffd84a",
        0.8,
       ),
       0,
       0,
       0.14,
      ),
     ),
     w(t, e, { eyes: "angry", mouth: "grin", ey: 0.84, my: 0.62, er: 0.15 }));
   }),
   (P.eyeglow = (t) => {
    (t.add(L("#8a74c8")),
     t.add(E("#b8a4f0", 0.45)),
     j(t, "round", "#b8a4f0", 0.8, { eyes: "glow", eyeCol: "#fff27a", mouth: "grin" }));
   }),
   (P.badbulb = (t) => {
    j(t, "ghost", "#e6e6f2", 0.8, { eyes: "sad", mouth: "default" });
    const e = R(r(i.bulb(), "#d8d8e0", 0.9), 0.24, 0.98);
    (e.scale.setScalar(0.38), (e.rotation.z = -0.3), t.add(e));
    const a = R(p("#e8303a", 0.14, 0.03, 0.02), 0.3, 1.2, 0.17);
    ((a.rotation.z = 0.8), t.add(a));
   }),
   (P.passmirror = (t) => {
    j(t, "ghost", "#bfe6ff", 0.8, { eyes: "normal", mouth: "default", ex: 0.12 });
    const e = R(p("#b07a45", 0.36, 0.5, 0.05), 0.56, 0.5, 0.15);
    ((e.rotation.y = -0.4), t.add(e));
    const a = R(p("#dff4ff", 0.28, 0.42, 0.06), 0.56, 0.5, 0.155);
    ((a.rotation.y = -0.4), t.add(a));
   }),
   (P.wavesnake = (t) => {
    for (let e = 0; e < 7; e++)
     t.add(
      R(
       c("#ffd84a", 0.14 - 0.006 * e),
       0.12 * e - 0.5 + 0.08 * Math.sin(1.2 * e),
       0.12 + 0.07 * e,
       0.2 * Math.sin(1.3 * e) - 0.1,
      ),
     );
    const e = O("round", 0.62, 0.5),
     a = R(r(e, "#ffd84a", 0.8), 0.26, 0, 0);
    (t.add(a), w(t, a, { eyes: "normal", mouth: "tongue", ey: 0.86, my: 0.7, er: 0.12, ex: 0.09, mw: 0.18 }));
   }),
   (P.bendlight = (t) => {
    (t.add(L("#e0c060")), j(t, "round", "#fff0a0", 0.8, { eyes: "normal", mouth: "grin" }));
    const e = R(p("#fff27a", 0.9, 0.05, 0.02), -0.1, 1.15, -0.1);
    ((e.rotation.z = -0.4), t.add(e));
   }),
   (P.crumple = (t) => {
    const e = R(l("#c8ccd6", 0.5, 11), 0, 0.5);
    (t.add(e), w(t, H(new THREE.Vector3(0, 0, 0), i.round(), 0.95), { eyes: "sad", mouth: "frown" }));
   }),
   (P.summer = (t) => {
    (t.add(L("#e07a20")),
     j(t, "round", "#ffa84a", 0.8, { eyes: "happy", mouth: "grin" }),
     t.add(R(d("#f4e2a8", 0.56, 0.56, 0.03, 9), 0, 0.92)),
     t.add(R(d("#f8eabc", 0.26, 0.3, 0.18, 8), 0, 1.02)),
     t.add(R(d("#ff6a5a", 0.305, 0.305, 0.05, 8), 0, 0.97)));
   }),
   (P.wetweed = (t) => {
    (j(t, "egg", "#7ad86a", 0.8, { eyes: "happy", mouth: "default", ey: 0.62 }),
     t.add(R(p("#3a7a3a", 0.04, 0.24, 0.04), 0, 1.18)),
     t.add(
      k(
       (t) =>
        h("#6ac85a", [
         [0, 0],
         [0.28 * t, 0.12],
         [0.3 * t, 0.02],
         [0.1 * t, -0.06],
        ]),
       0.02,
       1.26,
       0,
      ),
     ),
     t.add(R(d("#cfeefa", 0.14, 0.11, 0.3, 7, { alpha: 0.75 }), 0.52, 0.3, 0.2)),
     t.add(R(d("#5ab8f0", 0.125, 0.11, 0.18, 7), 0.52, 0.25, 0.2)));
   }),
   (P.uselesssun = (t) => {
    (t.add(G("#e0b02a", 9, 0.6, 0.5, 0.2)), j(t, "round", "#f0c83a", 0.8, { eyes: "sleepy", mouth: "frown" }));
   }),
   (P.onlysun = (t) => {
    (t.add(G("#ffcf3f", 12, 0.62, 0.5, 0.22)), j(t, "round", "#ffe05a", 0.8, { eyes: "angry", mouth: "tongue" }));
    for (let e = 0; e < 5; e++) t.add(R(f("#ffcf3f", 0.06, 0.18, 4), 0.08 * e - 0.16, 1.04));
   }),
   (P.carghost = (t) => {
    (j(t, "ghost", "#d8d0c0", 0.8, { eyes: "normal", mouth: "grin", ex: 0.13 }),
     t.add(R(p("#e8504a", 0.56, 0.16, 0.3), 0.45, 0.16, 0.34)),
     t.add(R(p("#e8504a", 0.3, 0.13, 0.26), 0.42, 0.3, 0.34)),
     t.add(R(p("#bfe6ff", 0.24, 0.09, 0.27), 0.42, 0.31, 0.34)),
     t.add(C(0.27, 0.08, 0.5, 0.08)),
     t.add(C(0.63, 0.08, 0.5, 0.08)));
   }),
   (P.coalchef = (t) => {
    const e = r(
     i.dome().map(([t, e]) => [t, 1.3 * e]),
     "#8a6a4a",
     0.82,
    );
    (t.add(e),
     w(t, e, { eyes: "happy", mouth: "grin", ey: 0.48, my: 0.28 }),
     t.add(R(d("#fffaf0", 0.24, 0.26, 0.2, 8), 0, 0.88)),
     t.add(
      S("#fffaf0", [
       [-0.12, 1.04, 0, 0.13],
       [0.12, 1.04, 0, 0.13],
       [0, 1.1, 0, 0.14],
      ]),
     ),
     t.add(R(d("#4a4650", 0.2, 0.17, 0.2, 8), 0.58, 0.26, 0.2)));
   }),
   (P.waterboil = (t) => {
    (j(t, "egg", "#7fc7e8", 0.8, { eyes: "normal", mouth: "o" }),
     t.add(R(d("#5aa8d0", 0.24, 0.32, 0.08, 8), 0, 1.08)),
     t.add(R(c("#5aa8d0", 0.07), 0, 1.17)));
    const e = R(f("#7fc7e8", 0.08, 0.36, 6), 0.5, 0.62);
    ((e.rotation.z = -1.1), t.add(e));
   }),
   (P.lesscoal = (t) => {
    (t.add(R(l("#3a3640", 0.5, 17), 0, 0.48)),
     w(t, H(new THREE.Vector3(0, 0, 0), i.round(), 0.92), { eyes: "sleepy", mouth: "default" }));
   }),
   (P.banmonk = (t) => {
    (j(t, "ghost", "#8c7aa0", 0.8, { eyes: "angry", mouth: "teeth" }),
     t.add(
      R(
       r(
        i.dome().map(([t, e]) => [0.75 * t, 0.4 * e]),
        "#5d4b6e",
        0.82,
       ),
       0,
       0.9,
      ),
     ),
     t.add(R(p("#6a4a34", 0.05, 0.9, 0.05), 0.55, 0.55, 0.1)));
    const e = R(d("#fffaf0", 0.2, 0.2, 0.03, 10), 0.55, 1.05, 0.13);
    ((e.rotation.x = Math.PI / 2), t.add(e));
    const a = R(d("#e8303a", 0.215, 0.215, 0.025, 10), 0.55, 1.05, 0.12);
    ((a.rotation.x = Math.PI / 2), t.add(a));
    const s = R(p("#e8303a", 0.32, 0.05, 0.02), 0.55, 1.05, 0.15);
    ((s.rotation.z = 0.8), t.add(s));
   }),
   (P.walkghost = (t) => {
    (j(t, "ghost", "#c8b89c", 0.8, { eyes: "sleepy", mouth: "default" }),
     t.add(R(p("#c0562a", 0.4, 0.14, 0.22), 0.42, 0.07, 0.38)),
     t.add(R(p("#fffaf0", 0.42, 0.03, 0.235), 0.42, 0.02, 0.38)));
   }),
   (P.backsoon = (t) => {
    (t.add(R(d("#5a5a6a", 0.05, 0.05, 0.3, 6), 0, 0.15)), t.add(R(d("#9a9aa8", 0.24, 0.24, 0.12, 8), 0, 0.34)));
    const e = r(
     i.bulb().map(([t, e]) => [t, 0.9 * e + 0.38]),
     "#ffe58a",
     0.85,
    );
    (t.add(e), w(t, e, { eyes: "normal", mouth: "tongue", ey: 0.96, my: 0.74, er: 0.15 }));
    const a = R(d("#fffaf0", 0.18, 0.18, 0.04, 10), 0.56, 1.18);
    ((a.rotation.x = Math.PI / 2), t.add(a), t.add(R(p("#4a2e1c", 0.02, 0.12, 0.01), 0.56, 1.22, 0.03)));
   }),
   (P.escooter = (t) => {
    t.add(R(p("#5a5a6a", 0.7, 0.05, 0.16), 0, 0.1, 0.1));
    const e = R(p("#5a5a6a", 0.05, 0.75, 0.05), 0.34, 0.45, 0.1);
    ((e.rotation.z = -0.2),
     t.add(e),
     t.add(R(p("#5a5a6a", 0.05, 0.05, 0.3), 0.41, 0.82, 0.1)),
     t.add(C(-0.3, 0.08, 0.2, 0.08)),
     t.add(C(0.3, 0.08, 0.2, 0.08)));
    const a = i.egg().map(([t, e]) => [0.72 * t, 0.72 * e + 0.13]),
     s = R(r(a, "#9ad0b0", 0.8), -0.12, 0);
    (t.add(s), w(t, s, { eyes: "sad", mouth: "wavy", ey: 0.6, my: 0.42, er: 0.13, ex: 0.1, mw: 0.18 }));
   }),
   (P.shadowgiant = (t) => {
    (t.add(v("#3a3458", 1.1, 0.42, 0.3)),
     t.add(
      k(
       (t) => {
        const e = f("#24203a", 0.12, 0.5, 4);
        return ((e.rotation.z = 2.2 * t), e);
       },
       0.62,
       0.62,
       0,
      ),
     ),
     j(t, "tall", "#24203a", 0.75, {
      eyes: "glow",
      eyeCol: "#ff5a2a",
      mouth: "teeth",
      ey: 0.72,
      my: 0.46,
      er: 0.2,
      ex: 0.17,
      mw: 0.36,
     }));
   }),
   (P.oilbeast = (t) => {
    t.add(v("#2a2430", 0.62, 0.36, 0.36));
    const e = r(
     i.dome().map(([t, e]) => [1.35 * t, 1.1 * e]),
     "#1c1714",
     0.82,
    );
    (t.add(e),
     w(t, e, { eyes: "glow", eyeCol: "#ff3a2a", mouth: "teeth", ey: 0.46, my: 0.24, er: 0.2, ex: 0.2, mw: 0.42 }),
     t.add(R(p("#5a4a3a", 1.3, 0.08, 0.1), 0, 0.32, 0.42)));
   }),
   (P.smokedragon = (t) => {
    t.add(M("#4a4650", 1.4, 0.75));
    const e = R(f("#5a5660", 0.14, 0.7, 5), 0.5, 0.3, -0.3);
    (e.rotation.set(0, 0.6, -1.2), t.add(e));
    const a = r(i.round(), "#5a5660", 0.8);
    (a.scale.set(1.3, 0.9, 1),
     t.add(a),
     t.add(
      S("#6a6670", [
       [-0.5, 0.25, 0.1, 0.18],
       [0.5, 0.22, 0.1, 0.16],
      ]),
     ));
    const s = r(O("round", 0.72, 0.72), "#5a5660", 0.8);
    (t.add(s),
     t.add(v("#d8d0c0", 1.4, 0.3, 0.2)),
     w(t, s, { eyes: "glow", eyeCol: "#ff4a2a", mouth: "teeth", ey: 1.15, my: 0.94, er: 0.17, ex: 0.15, mw: 0.3 }));
   }),
   (P.residue = (t) => {
    j(t, "ghost", "#b8a8ff", 0.8, { eyes: "sad", mouth: "wavy" }, { alpha: 0.82 });
   }),
   (P.sp_candle = (t) => {
    (j(t, "candle", "#f6f2e6", 1, { eyes: "happy", mouth: "default", ey: 0.36, my: 0.2, er: 0.13, ex: 0.1, mw: 0.16 }),
     t.add(R(p("#4a2e1c", 0.02, 0.1, 0.02), 0, 0.67)),
     t.add(
      r(
       i.flame().map(([t, e]) => [0.42 * t, 0.45 * e + 0.7]),
       "#ffb02e",
       0.8,
       { glow: "#a05a00" },
      ),
     ),
     t.add(
      R(
       r(
        i.flame().map(([t, e]) => [0.22 * t, 0.28 * e + 0.72]),
        "#fff6a8",
        0.8,
        { glow: "#806a20" },
       ),
       0,
       0,
       0.06,
      ),
     ));
   }),
   (P.sp_mirror = (t) => {
    t.add(M("#e8f8ff", 0.8, 0.55));
    const e = R(d("#c8a060", 0.5, 0.5, 0.12, 10), 0, 0.55);
    ((e.rotation.x = Math.PI / 2), t.add(e));
    const a = R(d("#bfe6ff", 0.42, 0.42, 0.13, 10), 0, 0.55);
    ((a.rotation.x = Math.PI / 2),
     t.add(a),
     w(
      t,
      H(
       new THREE.Vector3(0, 0, 0),
       [
        [0.001, 0.05],
        [0.42, 0.13],
        [0.42, 0.97],
        [0.001, 1.05],
       ],
       0.16,
      ),
      { eyes: "happy", mouth: "grin", ey: 0.62, my: 0.42, er: 0.14, ex: 0.12, mw: 0.2 },
     ));
   }),
   (P.sp_lowc = (t) => {
    (t.add(L("#6ab86a")),
     j(t, "round", "#a8e8a0", 0.8, { eyes: "happy", mouth: "grin" }),
     t.add(R(p("#3a7a3a", 0.04, 0.22, 0.04), 0, 1.06)),
     t.add(
      k(
       (t) =>
        h("#7fd28a", [
         [0, 0],
         [0.3 * t, 0.14],
         [0.32 * t, 0.02],
         [0.1 * t, -0.06],
        ]),
       0.02,
       1.14,
       0,
      ),
     ));
   }));
  const I = (t, e, a, s) => {
    const o = new THREE.Group();
    return (
     o.add(R(d(t, a || 0.22, a || 0.22, e || 0.6, 10), 0, (e || 0.6) / 2)),
     o.add(R(d(s || "#e8b830", (a || 0.22) + 0.005, (a || 0.22) + 0.005, 0.3 * (e || 0.6), 10), 0, 0.82 * (e || 0.6))),
     o.add(R(d("#c8ccd6", 0.07, 0.07, 0.08, 8), 0, (e || 0.6) + 0.04)),
     o
    );
   },
   q = (t, e, a, s) =>
    r(
     i.bulb().map(([t, s]) => [t * e, s * e + a]),
     t,
     1,
     s,
    ),
   _ = (t, e, a, s) => {
    for (let o = 0; o < e; o++) {
     const n = (o / e) * Math.PI * 2,
      i = f("#fff04a", 0.05, 0.2, 3);
     (i.position.set(Math.cos(n) * a, s + Math.sin(n) * a * 0.6, 0.1), (i.rotation.z = n - Math.PI / 2), t.add(i));
    }
   },
   D = (t, e, a, s, o, n) => {
    const i = Math.hypot(s - e, o - a),
     r = d(t, n || 0.05, n || 0.05, i, 6);
    return (r.position.set((e + s) / 2, (a + o) / 2, 0), (r.rotation.z = Math.atan2(o - a, s - e) - Math.PI / 2), r);
   };
  ((P.wiresnake = (t) => {
   [
    [-0.7, 0.18, -0.45, 0.3],
    [-0.38, 0.3, -0.1, 0.18],
    [-0.02, 0.18, 0.22, 0.32],
   ].forEach(([e, a, s, o]) => {
    (t.add(D("#d8433b", e, a, s, o, 0.07)), t.add(R(c("#e8a050", 0.06), s, o)));
   });
   const e = j(t, "round", "#d8433b", 0.8, { eyes: "angry", mouth: "fang" });
   (e.scale.multiplyScalar(0.55),
    e.position.set(0.5, 0.05, 0),
    t.children
     .filter((t) => t !== e && t.geometry && "PlaneGeometry" === t.geometry.type)
     .forEach((t) => {
      ((t.position.x = 0.5 + 0.55 * t.position.x),
       (t.position.y = 0.05 + 0.55 * t.position.y),
       (t.position.z = 0.55 * t.position.z),
       t.scale.setScalar(0.55));
     }),
    _(t, 4, 0.25, 0.5));
  }),
   (P.leakmouse = (t) => {
    (t.add(x("#8a8a9a", 0.92)),
     t.add(L("#6a6a7a")),
     j(t, "egg", "#9a9aaa", 0.82, { eyes: "angry", mouth: "fang", nose: 1 }),
     t.add(k(() => R(p("#d8433b", 0.14, 0.05, 0.05), 0, 0), 0.34, 0.5, 0.3)),
     _(t, 5, 0.5, 0.55),
     t.add(R(D("#6a6a7a", 0.4, 0.15, 0.85, 0.4, 0.04), 0, 0)));
   }),
   (P.rustcrab = (t) => {
    t.add(T("#8a4a2a", 3, 0.2, 0.36));
    const e = r(i.dome(), "#a8643a", 1);
    (e.scale.set(1.2, 0.8, 1),
     t.add(e),
     w(t, e, { eyes: "angry", mouth: "teeth", ey: 0.32, my: 0.16 }),
     t.add(
      k(
       (t) => {
        const e = p("#c87a4a", 0.22, 0.16, 0.14);
        return ((e.rotation.z = 0.4 * t), e);
       },
       0.72,
       0.42,
       0.1,
      ),
     ));
    const a = I("#2a2a3a", 0.5, 0.15);
    ((a.rotation.z = Math.PI / 2), a.position.set(0.25, 0.55, -0.25), t.add(a));
   }),
   (P.shortbeast = (t) => {
    (t.add(v("#fff04a", 1.05, 0.36, 0.3)),
     t.add(L("#1a2a5a", 0.22)),
     t.add(E("#2a3a6a", 0.45, 0.5, 0.26)),
     j(t, "tall", "#2a3a6a", 0.85, { eyes: "glow", eyeCol: "#fff04a", mouth: "teeth" }),
     t.add(G("#fff04a", 8, 0.62, 0.55, 0.22)),
     _(t, 6, 0.8, 0.8));
   }),
   (P.opengolem = (t) => {
    const e = R(p("#6a6e7a", 1.1, 0.95, 0.7), 0, 0.62);
    (t.add(e),
     t.add(R(p("#7a7e8a", 0.7, 0.5, 0.6), 0, 1.35)),
     w(
      t,
      H(
       new THREE.Vector3(0, 0, 0),
       [
        [0.3, 1],
        [0.3, 1.7],
       ],
       1,
      ),
      { eyes: "glow", eyeCol: "#ff6a3a", mouth: "teeth", ey: 1.42, my: 1.24, ex: 0.16 },
     ));
    const a = R(p("#2a2a3a", 0.36, 0.2, 0.06), 0, 0.78, 0.37);
    t.add(a);
    const s = R(p("#e8b830", 0.05, 0.28, 0.05), 0.06, 0.92, 0.42);
    ((s.rotation.z = -0.7),
     t.add(s),
     t.add(
      k(
       (t) => {
        const e = p("#5a5e6a", 0.26, 0.7, 0.26);
        return ((e.rotation.z = 0.25 * t), e);
       },
       0.72,
       0.6,
       0,
      ),
     ),
     t.add(k(() => R(p("#4a4e5a", 0.3, 0.3, 0.3), 0, 0), 0.3, 0.12, 0)),
     [
      [-0.5, 1.1],
      [0.42, 1.05],
     ].forEach(([e, a]) => {
      (t.add(R(D("#d8433b", e, a, e + 0.18, a + 0.35), 0, 0, 0.1)),
       t.add(R(c("#e8a050", 0.05), e + 0.2, a + 0.4, 0.1)));
     }));
   }),
   (P.serialbug = (t) => {
    ([0, 1, 2].forEach((e) => {
     const a = q(e ? "#c8c08a" : "#f0e8b0", 0.55, 0);
     (a.position.set(0.5 * e - 0.55, 0.05, 0.05 * -e),
      t.add(a),
      e < 2 && t.add(D("#4a2e1c", 0.5 * e - 0.4, 0.15, 0.5 * e - 0.2, 0.15, 0.03)),
      e || w(t, a, { eyes: "sad", mouth: "wavy", ey: 0.34, my: 0.22, er: 0.12, ex: 0.09 }));
    }),
     t.add(T("#4a2e1c", 3, 0.08, 0.2)));
   }),
   (P.twinmoth = (t) => {
    (t.add(M("#c8a8ff", 1.4, 0.6)),
     t.add(M("#a8d8ff", 1, 0.3)),
     t.add(R(d("#4a2e1c", 0.02, 0.02, 0.3, 4), -0.08, 1.05)),
     t.add(R(d("#4a2e1c", 0.02, 0.02, 0.3, 4), 0.08, 1.05)),
     j(t, "egg", "#e8e0ff", 0.7, { eyes: "normal", mouth: "default" }));
   }),
   (P.revled = (t) => {
    const e = r(
     i.dome().map(([t, e]) => [0.8 * t, 1.4 * e + 0.45]),
     "#ff5a5a",
     1,
     { alpha: 0.85 },
    );
    (t.add(e),
     t.add(R(d("#ff7a7a", 0.46, 0.46, 0.08, 12), 0, 0.45)),
     w(t, e, { eyes: "angry", mouth: "grin", ey: 0.78, my: 0.6 }),
     t.add(R(d("#c8ccd6", 0.025, 0.025, 0.45, 5), -0.15, 0.22)),
     t.add(R(d("#c8ccd6", 0.025, 0.025, 0.3, 5), 0.15, 0.3)),
     _(t, 3, 0.5, 1));
   }),
   (P.darktree = (t) => {
    (t.add(R(d("#6a4a2a", 0.12, 0.16, 0.4, 6), 0, 0.2)),
     [
      [0.62, 0.5],
      [0.48, 0.85],
      [0.32, 1.15],
     ].forEach(([e, a]) => t.add(R(f("#2a5a3a", e, 0.5, 7), 0, a))),
     w(
      t,
      H(
       new THREE.Vector3(0, 0, 0.05),
       i.round().map(([t, e]) => [0.9 * t, 0.9 * e + 0.35]),
       1,
      ),
      { eyes: "glow", eyeCol: "#ffde3a", mouth: "teeth", ey: 0.75, my: 0.58 },
     ));
    for (let e = 0; e < 9; e++) {
     const a = 2.4 * e,
      s = 0.45 + (e % 3) * 0.3,
      o = 0.55 - (e % 3) * 0.14;
     t.add(R(c(e % 2 ? "#8a8a8a" : "#c8c08a", 0.06), Math.cos(a) * o, s, Math.sin(a) * o * 0.5 + 0.15));
    }
   }),
   (P.twinserpent = (t) => {
    (t.add(R(d("#3a6a4a", 0.4, 0.55, 0.5, 9), 0, 0.25)),
     [-1, 1].forEach((e) => {
      t.add(D("#3a6a4a", 0.2 * e, 0.45, 0.55 * e, 1.05, 0.13));
      const a = r(
       i.round().map(([t, e]) => [0.5 * t, 0.5 * e + 0.98]),
       e < 0 ? "#5aa86a" : "#4a8ab8",
       0.85,
      );
      ((a.position.x = 0.6 * e),
       t.add(a),
       w(t, a, {
        eyes: e < 0 ? "angry" : "glow",
        eyeCol: "#fff04a",
        mouth: "fang",
        ey: 1.28,
        my: 1.13,
        er: 0.12,
        ex: 0.1,
       }));
     }));
    const e = I("#2a2a3a", 0.4, 0.12);
    (e.position.set(-0.15, 0.5, 0.42), t.add(e));
    const a = I("#2a2a3a", 0.4, 0.12);
    (a.position.set(0.15, 0.5, 0.42), t.add(a), _(t, 6, 1, 1));
   }),
   (P.leakbatt = (t) => {
    const e = I("#3a3a4a", 1, 0.36, "#7ad84a");
    (t.add(e),
     w(
      t,
      H(
       new THREE.Vector3(0, 0, 0),
       [
        [0.36, 0],
        [0.36, 1],
       ],
       1,
      ),
      { eyes: "angry", mouth: "wavy", ey: 0.55, my: 0.36, ex: 0.12 },
     ));
    const a = R(d("#8ae84a", 0.45, 0.5, 0.03, 10, { alpha: 0.8 }), 0.15, 0.02, 0.2);
    (t.add(a),
     t.add(
      R(
       r(
        i.drop().map(([t, e]) => [0.25 * t, 0.25 * e]),
        "#8ae84a",
        1,
       ),
       0.3,
       0.2,
       0.3,
      ),
     ));
   }),
   (P.socketimp = (t) => {
    (t.add(v("#d8433b", 0.98, 0.22, 0.26)), t.add(L("#c8c4b8")));
    const e = R(p("#f4f0e6", 0.85, 0.85, 0.35), 0, 0.5);
    (t.add(e),
     [-0.16, 0.16].forEach((e) => t.add(R(p("#2a2a3a", 0.08, 0.22, 0.02), e, 0.46, 0.18))),
     w(
      t,
      H(
       new THREE.Vector3(0, 0, 0.18),
       [
        [0.4, 0],
        [0.4, 1],
       ],
       0.001,
      ),
      { eyes: "angry", mouth: "none", ey: 0.74, ex: 0.18 },
     ),
     t.add(R(p("#2a2a3a", 0.06, 0.06, 0.02), 0, 0.28, 0.18)),
     _(t, 4, 0.55, 0.6));
   }),
   (P.cordsnake = (t) => {
    for (let e = 0; e < 9; e++) {
     const a = 0.75 * e;
     t.add(R(c("#f4f0e6", 0.18), Math.cos(a) * (0.6 - 0.04 * e), 0.18 + 0.07 * e, 0.35 * Math.sin(a)));
    }
    const e = R(p("#f4f0e6", 0.6, 0.45, 0.3), 0, 0.95);
    (t.add(e),
     w(
      t,
      H(
       new THREE.Vector3(0, 0, 0.15),
       [
        [0.3, 0.7],
        [0.3, 1.2],
       ],
       0.001,
      ),
      { eyes: "angry", mouth: "teeth", ey: 1.02, my: 0.86, ex: 0.13, er: 0.12 },
     ),
     [-0.12, 0.12].forEach((e) => t.add(R(p("#c8ccd6", 0.05, 0.05, 0.25), e, 1, 0.3))),
     [
      [0.6, 0.5],
      [-0.6, 0.6],
      [0.45, 0.2],
     ].forEach(([e, a]) => t.add(R(p("#2a2a3a", 0.2, 0.14, 0.14), e, a, 0.2))),
     t.add(G("#ff7a2a", 6, 0.75, 0.6, 0.18)));
   }),
   (P.emberking = (t) => {
    (t.add(M("#1a1418", 1.9, 0.95)),
     t.add(v("#ff5a2a", 1.6, 0.5, 0.36)),
     t.add(
      k(
       (t) => {
        const e = p("#2a2228", 0.3, 0.8, 0.3);
        return ((e.rotation.z = 0.35 * t), e);
       },
       0.62,
       0.75,
       0,
      ),
     ),
     j(t, "tall", "#2a2228", 0.85, { eyes: "glow", eyeCol: "#ff5a2a", eyes2: 1, mouth: "teeth" }),
     t.add(R(f("#ff7a2a", 0.42, 0.28, 6), 0, 1.36)),
     t.add(
      S("#3a3038", [
       [-0.55, 0.3, -0.2, 0.18],
       [0.6, 0.4, -0.2, 0.2],
       [0.1, 1.5, -0.25, 0.14],
      ]),
     ));
   }),
   (P.onewire = (t) => {
    (t.add(L("#4a8ab8")),
     j(t, "round", "#7ab8e8", 0.8, { eyes: "normal", mouth: "default" }),
     t.add(D("#d8433b", 0.45, 0.4, 0.95, 0.2, 0.05)),
     t.add(R(c("#e8a050", 0.06), 0.98, 0.18)));
   }),
   (P.glassbulb = (t) => {
    (t.add(q("#e6f2ff", 1, 0, { alpha: 0.75 })),
     w(t, t.children[0], { eyes: "sad", mouth: "o", ey: 0.66, my: 0.48 }),
     t.add(R(d("#bfc6d2", 0.2, 0.2, 0.22, 10), 0, 0.12)),
     t.add(R(d("#8a8a8a", 0.03, 0.03, 0.3, 4), 0, 0.5)));
   }),
   (P.skinwire = (t) => {
    (t.add(L("#a83a3a")),
     j(t, "egg", "#e85a5a", 0.8, { eyes: "normal", mouth: "grin" }),
     [0.3, 0.6].forEach((e) => t.add(R(d("#f4f0e6", 0.47, 0.47, 0.06, 12), 0, e))),
     t.add(R(c("#e8a050", 0.09), 0, 1.12)));
   }),
   (P.allconduct = (t) => {
    (j(t, "ghost", "#d8d0f0", 0.8, { eyes: "happy", mouth: "grin" }),
     t.add(R(p("#c8945a", 0.4, 0.07, 0.07), -0.55, 0.55)),
     t.add(R(p("#c8ccd6", 0.4, 0.05, 0.08), 0.55, 0.55)),
     t.add(R(d("#ff7aa8", 0.08, 0.08, 0.16, 8), -0.62, 0.3)));
   }),
   (P.offswitch = (t) => {
    t.add(L("#8a8a8a"));
    const e = R(p("#f4f0e6", 0.8, 0.95, 0.3), 0, 0.5);
    (t.add(e),
     w(
      t,
      H(
       new THREE.Vector3(0, 0, 0.15),
       [
        [0.4, 0],
        [0.4, 1],
       ],
       0.001,
      ),
      { eyes: "normal", mouth: "wavy", ey: 0.75, my: 0.58 },
     ));
    const a = R(p("#4a8ae8", 0.16, 0.3, 0.1), 0, 0.3, 0.2);
    ((a.rotation.x = 0.5), t.add(a));
   }),
   (P.deadbatt = (t) => {
    (t.add(I("#4a4a5a", 0.95, 0.34)),
     w(
      t,
      H(
       new THREE.Vector3(0, 0, 0),
       [
        [0.34, 0],
        [0.34, 1],
       ],
       1,
      ),
      { eyes: "sleepy", mouth: "wavy", ey: 0.55, my: 0.36, ex: 0.11 },
     ),
     t.add(R(p("#d8433b", 0.3, 0.06, 0.02), 0, 0.2, 0.35)));
   }),
   (P.parabright = (t) => {
    ([-0.28, 0.28].forEach((e) => {
     const a = I("#2a2a3a", 0.85, 0.26);
     ((a.position.x = e), t.add(a));
    }),
     w(
      t,
      H(
       new THREE.Vector3(0, 0, 0),
       [
        [0.5, 0],
        [0.5, 1],
       ],
       0.6,
      ),
      { eyes: "happy", mouth: "grin", ey: 0.5, my: 0.32 },
     ),
     _(t, 4, 0.6, 1.05));
   }),
   (P.chainok = (t) => {
    for (let e = 0; e < 6; e++)
     t.add(R(d(e % 2 ? "#c8ccd6" : "#8a8ea0", 0.14, 0.14, 0.2, 8), 0.22 * e - 0.6, 0.2 + 0.1 * Math.sin(e)));
    j(t, "round", "#8a8ea0", 0.8, { eyes: "angry", mouth: "fang" }).scale.multiplyScalar(0.7);
   }),
   (P.serialbright = (t) => {
    ([-0.32, 0.32].forEach((e, a) => {
     const s = q("#fff6c0", 0.8, 0);
     ((s.position.x = e),
      t.add(s),
      a || w(t, s, { eyes: "happy", mouth: "grin", ey: 0.52, my: 0.36, er: 0.13, ex: 0.1 }));
    }),
     t.add(D("#4a2e1c", -0.32, 0.12, 0.32, 0.12, 0.03)));
   }),
   (P.xmasdark = (t) => {
    ([
     [0.5, 0.35],
     [0.38, 0.65],
     [0.26, 0.92],
    ].forEach(([e, a]) => t.add(R(f("#3a8a5a", e, 0.42, 7), 0, a))),
     w(
      t,
      H(
       new THREE.Vector3(0, 0, 0.05),
       i.round().map(([t, e]) => [0.8 * t, 0.8 * e + 0.2]),
       1,
      ),
      { eyes: "sad", mouth: "frown", ey: 0.58, my: 0.44 },
     ));
    for (let e = 0; e < 8; e++)
     t.add(R(c(3 === e ? "#555" : "#ffde3a", 0.05), 0.4 * Math.cos(2.2 * e), 0.4 + (e % 3) * 0.22, 0.2));
    t.add(R(c("#ffde3a", 0.1), 0, 1.18));
   }),
   (P.ledany = (t) => {
    const e = r(
     i.dome().map(([t, e]) => [0.7 * t, 1.3 * e + 0.4]),
     "#8ad8ff",
     1,
     { alpha: 0.85 },
    );
    (t.add(e),
     w(t, e, { eyes: "happy", mouth: "tongue", ey: 0.72, my: 0.56 }),
     t.add(R(d("#c8ccd6", 0.025, 0.025, 0.45, 5), -0.12, 0.2)),
     t.add(R(d("#c8ccd6", 0.025, 0.025, 0.3, 5), 0.12, 0.28)));
   }),
   (P.morebatt = (t) => {
    for (let e = 0; e < 4; e++) {
     const a = I(e % 2 ? "#2a2a3a" : "#3a3a5a", 0.32, 0.2);
     ((a.position.y = 0.34 * e), t.add(a));
    }
    w(
     t,
     H(
      new THREE.Vector3(0, 0, 0),
      [
       [0.2, 0],
       [0.2, 1.4],
      ],
      1,
     ),
     { eyes: "angry", mouth: "grin", ey: 1.05, my: 0.9, er: 0.12, ex: 0.08, mw: 0.18 },
    );
   }),
   (P.mixbatt = (t) => {
    const e = I("#3aa85a", 0.8, 0.24);
    ((e.position.x = -0.27), t.add(e));
    const a = I("#8a6a4a", 0.8, 0.24, "#a88a6a");
    ((a.position.x = 0.27),
     t.add(a),
     w(
      t,
      H(
       new THREE.Vector3(0, 0, 0),
       [
        [0.48, 0],
        [0.48, 1],
       ],
       0.55,
      ),
      { eyes: "normal", mouth: "grin", ey: 0.48, my: 0.3 },
     ));
   }),
   (P.trashbatt = (t) => {
    const e = R(d("#7a8a7a", 0.42, 0.36, 0.8, 10), 0, 0.4);
    (t.add(e),
     t.add(R(d("#5a6a5a", 0.46, 0.46, 0.08, 10), 0, 0.82)),
     w(
      t,
      H(
       new THREE.Vector3(0, 0, 0),
       [
        [0.42, 0],
        [0.42, 1],
       ],
       1,
      ),
      { eyes: "happy", mouth: "grin", ey: 0.55, my: 0.36 },
     ));
    const a = I("#2a2a3a", 0.3, 0.1);
    (a.position.set(0.15, 0.85, 0), (a.rotation.z = 0.6), t.add(a));
   }),
   (P.keepbatt = (t) => {
    const e = R(p("#ffcf3f", 0.9, 0.6, 0.6), 0, 0.3);
    (t.add(e),
     t.add(R(p("#e8a820", 0.92, 0.08, 0.62), 0, 0.62)),
     w(
      t,
      H(
       new THREE.Vector3(0, 0, 0.3),
       [
        [0.45, 0],
        [0.45, 1],
       ],
       0.001,
      ),
      { eyes: "sleepy", mouth: "wavy", ey: 0.38, my: 0.2 },
     ));
    const a = I("#2a2a3a", 0.4, 0.13);
    (a.position.set(0.2, 0.62, 0), t.add(a), t.add(R(c("#f4f4f4", 0.07), -0.3, 0.68)));
   }),
   (P.pullcord = (t) => {
    const e = R(p("#f4f0e6", 0.6, 0.6, 0.35), 0, 0.42);
    (t.add(e),
     w(
      t,
      H(
       new THREE.Vector3(0, 0, 0.17),
       [
        [0.3, 0],
        [0.3, 1],
       ],
       0.001,
      ),
      { eyes: "angry", mouth: "fang", ey: 0.5, my: 0.33, ex: 0.12, er: 0.13 },
     ),
     [-0.12, 0.12].forEach((e) => t.add(R(p("#c8ccd6", 0.05, 0.25, 0.05), e, 0.85))));
    for (let e = 0; e < 5; e++) t.add(R(c("#2a2a3a", 0.07), -0.4 - 0.12 * e, 0.15 + 0.06 * Math.sin(e)));
   }),
   (P.wethand = (t) => {
    (j(t, "drop", "#7ac8ff", 0.8, { eyes: "normal", mouth: "grin", ey: 0.42, my: 0.26 }, { alpha: 0.88 }),
     _(t, 5, 0.45, 0.7));
   }),
   (P.waterfire = (t) => {
    const e = r(i.flame(), "#ff8a2a", 0.8);
    (t.add(e),
     w(t, e, { eyes: "angry", mouth: "teeth", ey: 0.42, my: 0.26 }),
     t.add(
      R(
       r(
        i.drop().map(([t, e]) => [0.35 * t, 0.35 * e]),
        "#7ac8ff",
        1,
       ),
       0.55,
       0.65,
      ),
     ));
   }));
  let B = null;
  // ===== 守鐘人怪物紙模型 =====
  const FOGM = (col, eyes, mouth) => (t) => {
   j(t, "ghost", col, 0.85, { eyes: eyes || "angry", mouth: mouth || "wavy" }, { alpha: 0.9 });
   t.add(S(PK_SHADE(col), [[-0.38, 0.25, 0, 0.18], [0.4, 0.3, 0, 0.16], [0, 0.95, -0.05, 0.16]]));
  };
  const PK_SHADE = (c) => {
   const v = new THREE.Color(c);
   return "#" + v.offsetHSL(0, -0.05, 0.08).getHexString();
  };
  P.blamefog = FOGM("#9aa3ad", "angry", "wavy");
  P.wallfog = FOGM("#8d8d8d", "sad", "frown");
  P.noonfog = FOGM("#e0c36a", "closed", "o");
  P.samefog = FOGM("#6d5e9a", "sad", "wavy");
  P.forgetfog = FOGM("#9aa4b4", "closed", "frown");
  P.ashcrow = (t) => {
   (t.add(M("#3a3a42", 0.9, 0.5)), j(t, "egg", "#4a4a54", 0.85, { eyes: "angry", mouth: "none", ey: 0.62 }));
   const e = R(f("#e8b84a", 0.08, 0.22, 4), 0, 0.5, 0.42);
   ((e.rotation.x = Math.PI / 2), t.add(e), t.add(L("#e8b84a", 0.14)));
  };
  P.muteowl = (t) => {
   (t.add(M("#7a6a5a", 1, 0.55)), t.add(x("#6a5a4a", 0.7, 0.22)), j(t, "egg", "#8a7a66", 0.9, { eyes: "glow", eyeCol: "#ffd23f", mouth: "none", ey: 0.6, er: 0.2 }));
   t.add(R(p("#3a2a20", 0.34, 0.06, 0.04), 0, 0.42, 0.44));
   t.add(L("#c8a050", 0.15));
  };
  P.statue = (t) => {
   const e = r(i.egg(), "#a8a39a", 0.9);
   (e.scale.set(1.1, 1.6, 1), t.add(e), t.add(R(p("#8a8680", 1.1, 0.2, 0.8), 0, 0.05, 0)));
   (t.add(R(p("#4a4640", 0.36, 0.05, 0.04), 0, 1.1, 0.4)), w(t, H(new THREE.Vector3(0, 0, 0), O("egg", 1, 0), 1.6 * 0.9), { eyes: "sleepy", ey: 1.35, er: 0.2, mouth: "none" }));
   t.add(S("#bdb8ae", [[-0.5, 0.5, 0.1, 0.16], [0.52, 0.7, 0.1, 0.14]]));
  };
  P.crane = (t) => {
   (t.add(R(p("#c8a040", 0.7, 0.4, 0.6), 0, 0.2, 0)), t.add(C(-0.25, 0.08, 0.32, 0.12)), t.add(C(0.25, 0.08, 0.32, 0.12)));
   const e = R(p("#b07a3a", 0.12, 0.9, 0.12), 0.1, 0.8, 0);
   ((e.rotation.z = -0.5), t.add(e), t.add(R(p("#5a5a60", 0.04, 0.3, 0.04), 0.48, 1.0, 0)));
   (j(t, "dome", "#d9b050", 0.7, { eyes: "angry", mouth: "teeth", ey: 0.42, my: 0.32 }).position.set(-0.05, 0.38, 0));
  };
  P.dozer = (t) => {
   (t.add(R(p("#d9a030", 0.9, 0.5, 0.7), 0, 0.3, 0)), t.add(R(p("#7a7a80", 1.1, 0.35, 0.1), 0, 0.2, 0.42)));
   (t.add(C(-0.32, 0.1, 0.36, 0.14)), t.add(C(0.32, 0.1, 0.36, 0.14)));
   (j(t, "round", "#e8b040", 0.8, { eyes: "angry", mouth: "fang", ey: 0.5 }).position.set(0, 0.5, 0), t.add(x("#a07020", 1.2, 0.25)));
   t.add(R(p("#f4f0e6", 0.28, 0.2, 0.02), 0, 0.42, 0.37));
  };
  P.giant = (t) => {
   const e = r(i.egg(), "#8d8d92", 0.9);
   (e.scale.set(1.15, 1.4, 1), t.add(e), w(t, H(new THREE.Vector3(0, 0, 0), O("egg", 1, 0), 0.9 * 1.4), { eyes: "glow", eyeCol: "#ffb02e", ey: 1.15, mouth: "teeth", my: 0.85 }));
   t.add(E("#6a6a70", 0.95, 0.75, 0.42));
   const a = R(p("#d9a030", 0.18, 0.7, 0.18), 0.85, 1.0, 0);
   ((a.rotation.z = -0.4), t.add(a), t.add(R(f("#5a5a60", 0.16, 0.3, 4), 1.05, 1.4, 0)));
   for (let s = 0; s < 3; s++) t.add(R(p("#f4f0e6", 0.2, 0.26, 0.02), -0.3 + 0.3 * s, 0.6 + 0.12 * (s % 2), 0.5));
  };
  P.glaremoth = (t) => {
   (t.add(M("#f2e6b0", 1.1, 0.6)), j(t, "egg", "#e8c870", 0.7, { eyes: "glow", eyeCol: "#fff6a0", mouth: "none", ey: 0.6 }));
   t.add(R(p("#f4f0e6", 0.4, 0.3, 0.02), 0, 0.3, 0.32));
  };
  P.sundial = (t) => {
   (t.add(T("#c86a3a", 3, 0.18, 0.4)), j(t, "dome", "#d9783a", 1, { eyes: "angry", mouth: "teeth", ey: 0.42, my: 0.28 }));
   (t.add(R(d("#e8dcc0", 0.42, 0.42, 0.05, 14), 0, 0.64, 0)));
   const e = R(f("#4a3a2a", 0.05, 0.4, 4), 0, 0.84, 0);
   t.add(e);
  };
  P.beast = (t) => {
   const e = r(i.round(), "#c8a040", 1);
   (e.scale.set(1.3, 1.1, 1.1), t.add(e), w(t, H(new THREE.Vector3(0, 0, 0), O("round", 1, 0), 1.1), { eyes: "angry", ey: 0.72, ex: 0.22, er: 0.22, mouth: "fang", my: 0.42 }));
   (t.add(G("#a07a2a", 10, 0.62, 0.55, 0.25)), t.add(T("#a07a2a", 2, 0.1, 0.5)));
   const a = R(c("#ffd23f", 0.24), 0, 0.48, 0.66);
   t.add(a);
  };
  P.dimlantern = (t) => {
   (j(t, "round", "#a85a4a", 0.95, { eyes: "sad", mouth: "o", ey: 0.5 }), t.add(R(p("#3a2a20", 0.5, 0.08, 0.5), 0, 1.0, 0)), t.add(R(p("#3a2a20", 0.5, 0.08, 0.5), 0, 0.02, 0)));
   t.add(R(d("#e8c35a", 0.03, 0.03, 0.3, 5), 0, -0.12, 0));
  };
  P.greymoon = (t) => {
   (j(t, "egg", "#c8c4d0", 0.9, { eyes: "sad", mouth: "default", ey: 0.55, nose: 1 }), t.add(x("#c8c4d0", 0.8, 0.5)));
   t.add(R(d("#9a96a8", 0.5, 0.5, 0.05, 16), 0, 0.6, -0.4));
  };
  P.shadow = (t) => {
   (j(t, "ghost", "#3a3050", 0.9, { eyes: "glow", eyeCol: "#b46cff", mouth: "teeth", ey: 0.7 }, { alpha: 0.92 }), t.add(M("#2a2238", 1.4, 0.7)));
   t.add(R(c("#4a3a66", 0.2), 0, 1.2, 0));
  };
  P.stopgear = (t) => {
   const e = R(d("#9a8a6a", 0.55, 0.55, 0.22, 10), 0, 0.6, 0);
   ((e.rotation.x = Math.PI / 2), t.add(e), t.add(G("#8a7a5a", 10, 0.55, 0.6, 0.18)));
   w(t, H(new THREE.Vector3(0, 0.6, 0.12), [[0.5, 0.3], [0.5, 0.9]], 1), { eyes: "sleepy", ey: 0.68, mouth: "frown", my: 0.48 });
  };
  P.pendulum = (t) => {
   (t.add(R(p("#6a4a34", 0.08, 1.2, 0.08), 0, 0.9, 0)), t.add(R(p("#5a3a2a", 0.7, 0.1, 0.2), 0, 1.5, 0)));
   (j(t, "round", "#c8a040", 0.5, { eyes: "sleepy", mouth: "frown", ey: 0.5 }).position.set(0, 0, 0));
  };
  P.ji = (t) => {
   (t.add(R(r(i.ghost(), "#8b8f96", 1), 0, 0, 0)), j(t, "round", "#e3cdb1", 1, { eyes: "sleepy", mouth: "frown", ey: 0.55, nose: 1 }).position.set(0, 0.95, 0));
   (t.add(R(c("#e6e6e6", 0.22), 0, 1.75, -0.1)), t.add(R(p("#c8a040", 0.06, 0.9, 0.06), 0.55, 0.7, 0.2)), t.add(R(d("#c8a040", 0.14, 0.14, 0.04, 10), 0.55, 1.2, 0.2)));
  };
  // ===== 美術設定集 → 紙偶立牌模型（正面插畫＋深色紙板厚度＋木製底座） =====
  const STEX = {};
  const STINT = {};
  function stTex(key) {
   if (STEX[key]) return STEX[key];
   const t = new THREE.TextureLoader().load(ASSET.art(key));
   return ((t.encoding = THREE.sRGBEncoding), (t.anisotropy = 4), (t.userData.keep = 1), (STEX[key] = t), t);
  }
  function STANDEE(g, key, id) {
   const sz = (window.ART_MAN && ART_MAN[key]) || [256, 256],
    asp = sz[0] / sz[1],
    H = asp > 1.2 ? 1.4 / asp + 0.6 : 1.6,
    W = H * asp,
    tex = stTex(key),
    tint = STINT[id] || "#ffffff",
    geo = new THREE.PlaneGeometry(W, H),
    front = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ map: tex, color: tint, transparent: !0, alphaTest: 0.42, side: THREE.FrontSide }));
   front.position.set(0, H / 2 + 0.06, 0.025);
   front.castShadow = !0;
   front.customDepthMaterial = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: tex, alphaTest: 0.42 });
   // 紙板背面（深色剪影，做出厚度與描邊）
   const back = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ map: tex, color: "#4a3a2a", transparent: !0, alphaTest: 0.3, side: THREE.DoubleSide }));
   back.scale.set(1.035, 1.03, 1);
   back.position.set(0, H / 2 + 0.055, -0.005);
   g.add(back, front);
   // 木製底座
   const base = new THREE.Mesh(new THREE.BoxGeometry(Math.min(W * 0.7, 1.1), 0.08, 0.36), new THREE.MeshLambertMaterial({ color: "#8a6a44" }));
   base.position.set(0, 0.04, 0);
   g.add(base);
   const foot = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.34, 0.06), new THREE.MeshLambertMaterial({ color: "#7a5a38" }));
   foot.position.set(0, 0.2, -0.12);
   foot.rotation.x = -0.35;
   g.add(foot);
  }
  const MYTHP = ["round", "egg", "drop"];
  const MYTH_MODEL = (k) => {
   const m = MYTHS[k];
   return (t) => {
    const e = MYTHP[m.shape || 0];
    (j(t, e, m.color || "#9a86c0", 0.85, { eyes: ["angry", "sad", "normal"][(m.ch + (m.shape || 0)) % 3], mouth: ["grin", "wavy", "o"][(m.shape || 0) % 3] }), t.add(x(PK_SHADE(m.color || "#9a86c0"), 0.55, 0.2)), t.add(L("#4a3a2a", 0.14)));
   };
  };
  // 怪物肢體：骨頭名稱結尾 __a 手 __l 腳 __h 頭 __e 耳 __t 尾 __w 翅膀 __n 觸手、煙 __c 螯 __f 漂浮 __s 垂掛
  function RIG(o, e, n, s) {
   const now = performance.now(),
    A = (k) => {
     const c = o.acts[k];
     if (!c) return 0;
     const x = (now - c.t0) / c.d;
     if (x >= 1) return ((o.acts[k] = null), 0);
     return Math.sin(Math.PI * Math.pow(x, 0.7));
    },
    at = A("attack"),
    hu = A("hurt"),
    ro = A("roar"),
    S = Math.sin,
    go = Math.min(1, 6 * (null == s ? 0.04 : s)),
    br = S(2.4 * e + n);
   const c = o.rig.core;
   c.scale.set(1 - 0.006 * br, 1 + 0.014 * br, 1 + 0.006 * br);
   c.rotation.x = 0.22 * at - 0.2 * hu - 0.12 * ro;
   c.rotation.z = 0.02 * S(1.3 * e + n) + 0.05 * hu * S(now * 0.05);
   for (const r of o.rig) {
    const b = r.b.rotation,
     sd = r.s || (r.i % 2 ? 1 : -1),
     w = S(2.6 * e + n + 0.9 * r.i);
    switch (r.k) {
     case "a":
      b.x = 0.13 * S(2.6 * e + n + (sd > 0 ? Math.PI : 0)) - (sd < 0 || !r.s ? 1.0 : 0.45) * at - 0.9 * ro + 0.3 * hu;
      b.z = sd * (0.05 + 0.04 * br + 0.35 * ro + 0.3 * hu);
      break;
     case "l":
      b.x = 0.3 * go * S(5.2 * e + n + (sd > 0 ? Math.PI : 0) + r.i) * (1 - at) + 0.18 * sd * at;
      break;
     case "h":
      b.x = 0.03 * w + 0.2 * at - 0.22 * hu - 0.18 * ro;
      b.y = 0.07 * S(0.8 * e + n);
      b.z = 0.04 * S(1.25 * e + n) + 0.05 * ro * S(now * 0.04);
      break;
     case "e":
      b.z = sd * 0.1 * Math.max(0, S(3.1 * e + n)) - sd * 0.25 * hu;
      break;
     case "t":
      b.y = 0.22 * S(2.1 * e + n) + 0.6 * at * S(now * 0.02);
      b.z = 0.06 * w;
      break;
     case "w": {
      const f = S((at || ro ? 13 : 6.5) * e + n);
      b.y = sd * (0.22 * f + 0.25 * at);
      b.z = sd * (0.1 * f + 0.15 * ro);
      break;
     }
     case "n":
      b.z = 0.12 * w - sd * 0.25 * at;
      b.x = 0.08 * S(1.9 * e + n + r.i) - 0.35 * at - 0.3 * ro;
      break;
     case "c":
      b.x = 0.1 * w - 0.7 * at - 0.5 * ro;
      b.z = sd * (0.06 * S(3.3 * e + n + r.i) + 0.15 * ro);
      break;
     case "f":
      r.b.position.y = r.y + 0.03 * r.y * S(2.3 * e + n + 1.7 * r.i) + 0.06 * r.y * at;
      b.z = 0.12 * S(1.7 * e + n + 1.1 * r.i);
      break;
     case "s":
      b.z = 0.12 * S(1.9 * e + n + 0.6 * r.i) + 0.3 * hu * S(now * 0.02);
      b.x = -0.45 * at;
      break;
    }
   }
  }
  return {
   build: function (t, e, a) {
    a = a || {};
    const s = new THREE.Group(),
     o = new THREE.Group(),
     n = new THREE.Group();
    (s.add(o), o.add(n));
    if (window.Models3D && Models3D.hasMon(t) && !a.procedural) {
     Models3D.attachMon(n, t);
    } else {
     const sk = "undefined" != typeof Art && Art.monsterKey && "undefined" != typeof ASSET ? Art.monsterKey(t) : null;
     sk && ASSET.has(sk) && !a.procedural ? STANDEE(n, sk, t) : (P[t] || ("undefined" != typeof MYTHS && MYTHS[t] && MYTH_MODEL(t)) || P.residue)(n);
    }
    const i = new THREE.Box3().setFromObject(n),
     r = Math.max(0.6, i.max.y - i.min.y),
     l = Math.max(0.6, i.max.x - i.min.x),
     c = (0.82 * e) / Math.max(r, 0.85 * l);
    (n.scale.setScalar(c), n.position.set((-(i.min.x + i.max.x) / 2) * c, -i.min.y * c, (-(i.min.z + i.max.z) / 2) * c));
    const d = [],
     parts = {};
    const rig = [];
    n.traverse((t) => {
     const nm = (t.name || "").toLowerCase();
     if (t.isBone) {
      const m = /^(.+)__([a-z])$/.exec(nm);
      if (m) rig.push({ b: t, k: m[2], s: /l$/.test(m[1]) ? 1 : /r$/.test(m[1]) ? -1 : 0, i: rig.length, y: t.position.y });
      else if ("core" === nm) rig.core = t;
     }
     if ("wingl" === nm || "wingr" === nm || "gearspin" === nm || "gearspin2" === nm || "pendulumbob" === nm || "sunorb" === nm || "halo" === nm || "clawl" === nm || "clawr" === nm) parts[nm] = t;
     t.isMesh &&
      ((t.material = t.material.clone()),
      (t.material.userData.keep = 0),
      a.ghost && ((t.material.transparent = !0), (t.material.opacity = 0.78)),
      a.emissive && t.material.emissive && t.material.emissive.add(new THREE.Color(a.emissive)),
      d.push(t.material));
    });
    if (parts.gearspin) {
     const gb = new THREE.Box3().setFromObject(parts.gearspin);
     parts.gearFlat = (gb.max.y - gb.min.y) < 0.55 * Math.max(0.01, gb.max.x - gb.min.x);
    }
    if (parts.sunorb) parts.sunY = parts.sunorb.position.y;
    if (parts.halo) parts.haloY = parts.halo.position.y;
    const f = new THREE.Mesh(
     new THREE.BoxGeometry(l * c * 0.8, r * c, l * c * 0.6),
     new THREE.MeshBasicMaterial({ visible: !1 }),
    );
    ((f.position.y = (r * c) / 2), o.add(f));
    const p = {
     pivot: o,
     card: f,
     mats: d,
     parts: parts,
     rig: rig.core ? rig : null,
     acts: {},
     sz: e,
     front: l * c * 0.32,
     h: r * c,
     ems: d.map((t) => (t.emissive ? t.emissive.clone() : null)),
    };
    return (
     (p.proxy = {
      set opacity(t) {
       d.forEach((e) => {
        ((e.transparent = !0), (e.opacity = t));
       });
      },
      get opacity() {
       return d[0] ? d[0].opacity : 1;
      },
      emissive: {
       setHex(t) {
        d.forEach((e, a) => {
         e.emissive && (t ? e.emissive.setHex(t).multiplyScalar(0.55) : e.emissive.copy(p.ems[a]));
        });
       },
       setRGB(t, e, a) {
        d.forEach((s) => s.emissive && s.emissive.setRGB(t, e, a));
       },
      },
     }),
     (s.userData.mon = p),
     s
    );
   },
   idle: function (t, e, a, s) {
    const o = t.userData.mon;
    if (!o) return;
    const n = 1.7 * t.id;
    if (o.parts) {
     const w = Math.sin(5.2 * e + n);
     (o.parts.wingl && (o.parts.wingl.rotation.z = -(0.18 + 0.34 * w)),
      o.parts.wingr && (o.parts.wingr.rotation.z = 0.18 + 0.34 * w),
      o.parts.gearspin && (o.parts.gearFlat ? (o.parts.gearspin.rotation.y = 1.1 * e + n) : (o.parts.gearspin.rotation.z = 1.4 * e + n)),
      o.parts.gearspin2 && (o.parts.gearspin2.rotation.z = -1.0 * e + n),
      o.parts.pendulumbob && (o.parts.pendulumbob.rotation.z = 0.28 * Math.sin(2.4 * e + n)),
      o.parts.sunorb && (o.parts.sunorb.scale.setScalar(1 + 0.08 * Math.sin(4.5 * e + n)), null != o.parts.sunY && (o.parts.sunorb.position.y = o.parts.sunY + 0.025 * Math.sin(3.2 * e + n))),
      o.parts.halo && (o.parts.halo.rotation.z = 0.14 * Math.sin(1.1 * e + n), null != o.parts.haloY && (o.parts.halo.position.y = o.parts.haloY + 0.04 * Math.sin(2.2 * e + n))),
      o.parts.clawl && (o.parts.clawl.rotation.x = 0.1 * Math.sin(2.2 * e + n)),
      o.parts.clawr && (o.parts.clawr.rotation.x = -0.1 * Math.sin(2.2 * e + n)));
    }
    if (o.rig) {
     // 先骨架建模的怪物：身體轉動小一點（臉保持朝前），改由手、腳、翅膀、尾巴自己動
     RIG(o, e, n, s);
     o.pivot.rotation.y = 0.5 * (a || 0) + 0.14 * Math.sin(0.9 * e + n);
     o.pivot.position.y = 0.6 * (null == s ? 0.04 : s) * Math.abs(Math.sin(2.6 * e + n));
     return;
    }
    ((o.pivot.rotation.y = (a || 0) + 0.35 * Math.sin(0.9 * e + n)),
     (o.pivot.position.y = (null == s ? 0.04 : s) * Math.abs(Math.sin(2.6 * e + n))));
   },
   // 播一次動作：attack（揮手、甩尾、拍翅、往前撲）、hurt（往後縮）、roar（狂暴、張手抬頭）
   act: function (t, k, dur) {
    const o = t && t.userData.mon;
    o && o.rig && (o.acts[k] = { t0: performance.now(), d: 1e3 * (dur || ("hurt" === k ? 0.4 : "roar" === k ? 1.1 : 0.6)) });
   },
   silhouette: function (t, e) {
    const a = t.userData.mon;
    if (!B) {
     const t = document.createElement("canvas");
     t.width = t.height = 64;
     const e = t.getContext("2d");
     ((e.fillStyle = "#fff"),
      e.beginPath(),
      e.ellipse(32, 34, 26, 29, 0, 0, 7),
      e.fill(),
      (B = new THREE.CanvasTexture(t)),
      (B.userData.keep = 1));
    }
    const s = new THREE.Mesh(
     new THREE.PlaneGeometry(0.8 * a.h, a.h),
     new THREE.MeshBasicMaterial({
      map: B,
      color: e,
      transparent: !0,
      opacity: 0.6,
      depthWrite: !1,
      depthFunc: THREE.GreaterDepth,
      fog: !1,
     }),
    );
    return (s.position.set(0, a.h / 2, a.front + 0.1), (s.renderOrder = 6), t.add(s), s);
   },
   ARTS: () => Object.keys(P),
  };
 })();


// ==== data/06_data.js ====
// ===== 守鐘人：喚醒四時鐘（HD-2D 版）遊戲資料 =====
// 康軒 4上 社會 第三單元〈家鄉的生活〉3-1、3-2，第四單元〈家鄉的節慶與節日〉4-1、4-2、4-3
const ELEM = {
  phys: "一般",
  faith: "信仰",
  street: "老街",
  nature: "自然",
  fest: "節慶",
  truth: "真相",
 };
const CH_NAMES = [
  "序章　靜止的一秒",
  "第一章　千願之島",
  "第二章　簷下長街",
  "第三章　晨昏之田",
  "第四章　長夜無節",
  "第五章　四時之巔",
 ];
const CH_ACT = ["3-1", "3-1", "3-2", "4-1", "4-2", "4-3"];
const LV_CAP = [3, 7, 11, 16, 21, 26];
const expToNext = (t) => 8 + t * t * 5;
const CONCEPT_NAMES = {
  "3-1:tribe": "原住民族信仰祖靈與神靈，用祭典表達敬畏",
  "3-1:han": "漢人信仰土地公、媽祖等神明，興建廟宇",
  "3-1:modern": "宗教信仰與現代生活（教會、環保祭祀）",
  "3-1:respect": "尊重與包容不同的信仰",
  "3-2:form": "老街多在廟口、港口等人潮聚集處形成",
  "3-2:feat": "老街的特色：騎樓、街屋前店後住",
  "3-2:change": "交通改變、港口淤積，老街沒落",
  "3-2:keep": "老街的保存與活化",
  "3-2:culture": "家鄉的多元文化（新住民、族群圖紋）",
  "4-1:nature": "傳統作息配合自然：日出而作、依季節農事",
  "4-1:tribe": "原住民族的曆法與歲時（木刻畫曆、飛魚季、冬獵）",
  "4-1:lunar": "農曆、節氣與農民曆",
  "4-1:solar": "現代作息依陽曆：星期制、週休二日",
  "4-2:han": "漢人的傳統節慶與習俗（多依農曆）",
  "4-2:tribe": "原住民族的祭典與意義",
  "4-2:respect": "尊重祭典的禮儀與意義",
  "4-2:mean": "傳統節慶的意義與改變",
  "4-3:life": "人生不同階段的節日",
  "4-3:job": "與職業有關的節日",
  "4-3:nation": "國家重要的紀念日",
  "4-3:world": "多元文化與國際節日",
 };
// 依關鍵字替題目貼觀念標籤（題庫沒有 c 欄位時使用）
const CONCEPT_KW = {
  "3-1": [
   ["3-1:respect", /尊重|包容|不同的信仰|不同宗教|和睦|嘲笑|多元/],
   ["3-1:modern", /教會|教堂|禮拜|基督|天主|牧師|現代|環保|紙錢|燒香|線上|網路|佛教|道教|伊斯蘭|宗教/],
   ["3-1:han", /土地公|媽祖|福德|廟|神明|漢人|關公|觀音|遶境|拜拜|香/],
   ["3-1:tribe", /祖靈|神靈|祭典|泰雅|排灣|鄒|五年祭|戰祭|彩虹橋|原住民|部落|祭/],
  ],
  "3-2": [
   ["3-2:culture", /新住民|移工|多元|圖紋|百步蛇|菱形|大船之眼|外國|族群|飲食/],
   ["3-2:keep", /保存|活化|修復|觀光|維護|整修|古蹟|文化資產|老屋/],
   ["3-2:change", /沒落|淤積|鐵路|公路|交通|變遷|改變|衰退|轉變|人口外移/],
   ["3-2:feat", /騎樓|街屋|店面|住家|前店後|特色|建築|立面|牌樓|紅磚|閩南|巴洛克/],
   ["3-2:form", /形成|廟|港|市集|商店街|人潮|聚集|河運|渡口|發展/],
  ],
  "4-1": [
   ["4-1:tribe", /布農|木刻|畫曆|達悟|雅美|飛魚|魯凱|獵|原住民|招魚|收藏祭|終食祭/],
   ["4-1:lunar", /農曆|節氣|農民曆|宜|忌|二十四|月亮|陰曆/],
   ["4-1:solar", /陽曆|國曆|星期|週休|行事曆|上班|上學|現代|夜間|24|便利商店|休閒/],
   ["4-1:nature", /日出|日入|季節|自然|農事|插秧|收割|傳統|天亮|天黑|作息/],
  ],
  "4-2": [
   ["4-2:respect", /尊重|邀請|隨意|態度|禮儀|觀光客|禁忌|不可以/],
   ["4-2:tribe", /祭|原住民|阿美|卑南|邵|賽夏|太魯閣|噶瑪蘭|撒奇萊雅|賽德克|拉阿魯哇|卡那卡那富|小米/],
   ["4-2:mean", /意義|團圓|感恩|改變|變化|傳承|為什麼/],
   ["4-2:han", /春節|除夕|元宵|清明|端午|中元|中秋|重陽|冬至|粽|湯圓|月餅|龍舟|艾草|普渡|掃墓|燈|圍爐|農曆/],
  ],
  "4-3": [
   ["4-3:world", /耶誕|聖誕|外來|新住民|潑水|開齋|國際|世界|地球|情人|萬聖|文化/],
   ["4-3:nation", /國慶|開國|和平紀念|國家|紀念日|元旦|雙十|行憲/],
   ["4-3:job", /教師|護士|警察|記者|軍人|勞動|職業|行業|農民節|醫師|工作/],
   ["4-3:life", /兒童|母親|父親|青年|婦女|重陽|敬老|人生|階段|學生/],
  ],
 };
function conceptOf(q) {
 const rules = CONCEPT_KW[q.act] || [];
 const text = [q.q, (q.o || []).join(" "), (q.left || []).join(" "), (q.right || []).join(" "), q.exp || "", q.ref || ""].join(" ");
 for (const [c, re] of rules) if (re.test(text)) return c;
 return rules.length ? rules[rules.length - 1][0] : q.act + ":misc";
}

// ---------- 隊伍 ----------
const MEMBERS = {
  me: { name: null, hp: [42, 8], mp: [12, 3], atk: [10, 2.2], def: [6, 1.5], spd: [8, 1], skills: ["ink", "seasons"] },
  wadan: { name: "瓦旦", hp: [46, 9], mp: [12, 2.6], atk: [10, 2.3], def: [7, 1.6], spd: [10, 1.2], skills: ["arrow", "ancestor", "millet"] },
  yan: { name: "簷簷", hp: [52, 10], mp: [10, 2], atk: [8, 2], def: [10, 2.2], spd: [6, 0.8], skills: ["tile", "arcade"] },
  li: { name: "小曆", hp: [34, 6.5], mp: [20, 4], atk: [8, 1.8], def: [5, 1.2], spd: [11, 1.3], skills: ["solar", "almanac", "moon"] },
  deng: { name: "燈燈", hp: [40, 8], mp: [18, 3.5], atk: [9, 2.1], def: [6, 1.4], spd: [10, 1.2], skills: ["riddle", "thousand", "warm"] },
 };
const SKILLS = {
  ink: { name: "知識之筆", el: "truth", mp: 3, pow: 1.5, desc: "把弄清楚的事寫下來：真相像墨水一樣，抹不掉。" },
  seasons: { name: "四季輪轉", el: "truth", mp: 6, pow: 0.95, all: 1, desc: "春夏秋冬輪流來，每一天都不一樣。光輪掃過所有敵人。" },
  respect: { name: "尊重之歌", el: "faith", mp: 5, pow: 1.0, all: 1, learnCh: 2, desc: "聽懂別人在祈求什麼，就不會互相怪罪。歌聲傳遍全場。" },
  arrow: { name: "山林之箭", el: "nature", mp: 3, pow: 1.45, desc: "泰雅獵人看天、看山、看風向。一箭射中一個敵人。" },
  ancestor: { name: "祖靈之眼", el: "faith", mp: 5, pow: 0.95, all: 1, desc: "菱形紋是祖先的眼睛，看顧著族人。光從每一格菱形照向全部敵人。" },
  millet: { name: "小米糕分享", el: "heal", mp: 4, pow: 0.45, desc: "收成要和大家分享。回復一位同伴的體力。" },
  tile: { name: "瓦片飛擊", el: "street", mp: 3, pow: 1.45, desc: "老街屋頂上的紅瓦，記得一百年的雨聲。" },
  arcade: { name: "騎樓長廊", el: "street", mp: 5, pow: 0.95, all: 1, desc: "一間接一間的騎樓連成長廊，下雨不濕鞋。屋簷壓向全部敵人。" },
  solar: { name: "節氣之光", el: "nature", mp: 3, pow: 1.4, clear: 1, desc: "清明、穀雨、夏至……節氣跟著太陽走。一道光打向一個敵人，也能驅散刺眼的強光。" },
  almanac: { name: "農民曆翻頁", el: "nature", mp: 6, pow: 0.95, all: 1, clear: 1, desc: "一頁一天，宜什麼、忌什麼都寫著。書頁像風一樣捲過全部敵人。" },
  moon: { name: "月圓之光", el: "heal", mp: 5, pow: 0.25, all: 1, desc: "農曆十五，月亮最圓。溫柔的月光回復全體體力。" },
  riddle: { name: "燈謎火花", el: "fest", mp: 3, pow: 1.5, desc: "元宵猜燈謎，猜中了就亮起來。" },
  thousand: { name: "千燈齊放", el: "fest", mp: 7, pow: 1.05, all: 1, learnCh: 4, desc: "每一盞燈都是不同的節日：兔子、飛魚、小米、花環。千盞燈照亮全場。" },
  warm: { name: "湯圓暖心", el: "heal", mp: 4, pow: 0.5, desc: "冬至、元宵都要吃湯圓，圓圓的代表團圓。大幅回復一位同伴。" },
 };
const BASIC_MOVE = {
  me: { el: "truth", col: "#ffe9a8", names: ["鋼筆點擊", "筆尖連擊", "墨痕迴旋", "四時流光筆"] },
  wadan: { el: "nature", col: "#bfe7a0", names: ["山刀揮砍", "獵人連擊", "山風迴旋", "祖靈山嵐擊"] },
  yan: { el: "street", col: "#f0b090", names: ["屋簷撞擊", "瓦片連打", "紅磚迴旋", "百年騎樓擊"] },
  li: { el: "nature", col: "#ffd6a0", names: ["紙頁拍擊", "日曆連翻", "節氣迴旋", "二十四節氣舞"] },
  deng: { el: "fest", col: "#ffc070", names: ["燈籠敲擊", "燈火連擊", "花燈迴旋", "千燈流星"] },
 };
const MOVE_LV = [1, 7, 13, 20];
const moveTier = (t) => MOVE_LV.reduce((e, a, s) => (t >= a ? s : e), 0);
const SKILL_TIERS = {
  ink: ["知識之筆", "真知之筆", "明理之筆", "四時真言筆"],
  seasons: ["四季輪轉", "四季迴光", "四季長輪", "四時大輪轉"],
  respect: ["尊重之歌", "和鳴之歌", "千願之歌", "萬島同聲"],
  arrow: ["山林之箭", "疾風之箭", "雲豹之箭", "祖靈破曉箭"],
  ancestor: ["祖靈之眼", "祖靈之光", "祖靈守望", "彩虹橋之光"],
  millet: ["小米糕分享", "小米豐收", "小米滿倉", "豐年祝福"],
  tile: ["瓦片飛擊", "紅瓦連擊", "千瓦飛舞", "百年瓦雨"],
  arcade: ["騎樓長廊", "長廊連簷", "千簷長街", "萬家騎樓"],
  solar: ["節氣之光", "清明之光", "夏至之光", "二十四節氣光"],
  almanac: ["農民曆翻頁", "農民曆疾翻", "農民曆風暴", "歲時萬年曆"],
  moon: ["月圓之光", "滿月之光", "中秋月華", "千里共嬋娟"],
  riddle: ["燈謎火花", "燈謎煙火", "燈謎連環", "元宵萬燈謎"],
  thousand: ["千燈齊放", "萬燈齊放", "滿天花燈", "天燈銀河"],
  warm: ["湯圓暖心", "湯圓團圓", "冬至暖湯", "團圓之宴"],
 };
const MOVE_ICON = ["", "★", "★★", "★★★"];
// 招式進化時增加的屬性：第 1、2、3 次進化（Lv7、Lv13、Lv20）各多一種，用來對付後面關卡的怪物
const SKILL_EL_TIERS = {
  ink: ["street", "nature", "fest"],
  seasons: ["nature", "fest", "faith"],
  respect: ["street", "fest", "truth"],
  arrow: ["faith", "street", "truth"],
  ancestor: ["nature", "fest", "truth"],
  tile: ["faith", "nature", "truth"],
  arcade: ["truth", "fest", "faith"],
  solar: ["truth", "fest", "faith"],
  almanac: ["fest", "truth", "faith"],
  riddle: ["truth", "faith", "street"],
  thousand: ["faith", "truth", "nature"],
 };
// 普通攻擊：第 1 次進化帶上自己的屬性，之後每次進化再多一種
const BASIC_EL_TIERS = {
  me: ["truth", "street", "fest"],
  wadan: ["nature", "faith", "fest"],
  yan: ["street", "faith", "truth"],
  li: ["nature", "fest", "truth"],
  deng: ["fest", "faith", "truth"],
 };
function skillEls(k, tier) {
 const s = SKILLS[k];
 if (!s || "heal" === s.el) return s ? [s.el] : [];
 return [s.el].concat((SKILL_EL_TIERS[k] || []).slice(0, tier || 0)).filter((e, i, a) => a.indexOf(e) === i);
}
function basicEls(m, tier) {
 return (BASIC_EL_TIERS[m] || []).slice(0, tier || 0);
}
// 從幾種屬性裡挑對這隻怪物最有效的
function bestElFor(md, els, curtainHit) {
 const sc = (t) => ((md.weak || []).includes(t) ? 2 : (md.resist || []).includes(t) || (curtainHit && curtainHit(md, t)) ? 0 : 1) + ("phys" !== t ? 0.1 : 0);
 return els.slice().sort((a, b) => sc(b) - sc(a))[0];
}
// ---------- 迷思怪（說服後變成精靈） ----------
const MYTH_SRC = [{"id": "m1a", "ch": 1, "name": "只拜一家怪", "color": "#9a86c0", "shape": 0, "claim": "每個人應該只跟同一種信仰的人往來，跟別人來往會不虔誠。", "obs": "廣場上，教堂的牧師幫廟公把供桌搬回廟裡；廟公送了一籃橘子到教堂。", "right": "大多數宗教都鼓勵人修身養性，面對不同信仰，應該尊重與包容，照樣可以當好鄰居。", "wrongs": [["信仰不同的人一定合不來，所以要分開住。", "證據裡，牧師和廟公互相幫忙，這個說法跟觀察到的事情不合。"], ["只要不說話，就不會有問題。", "這沒有推翻怪物的說法，只是在躲開問題。"]], "cause": "對不熟悉的信仰感到陌生，就容易以為彼此不能相處。", "wcause": ["因為信仰不同的人說的話完全聽不懂。", "因為神明規定不能和別人說話。"], "sp": {"name": "和鄰精", "kind": "heal", "el": null, "pow": 0.35, "all": 1, "tag": "包容"}}, {"id": "m1b", "ch": 1, "name": "濃煙比大怪", "color": "#a79a8a", "shape": 2, "claim": "燒越多香和金紙，才越有誠意！減少燒香就是不尊重傳統。", "obs": "廟埕的公告寫著：「本廟響應環保，一爐一香，雙手合十一樣虔誠。」廟前的空氣比以前清新。", "right": "減少燒香和紙錢可以減少空氣汙染和資源浪費；雙手合十也能表達誠敬，這種做法值得鼓勵。", "wrongs": [["廟宇應該全部禁止燒香。", "廟方是「減少」而不是全部禁止，這個說法太極端了。"], ["香越貴越有誠意。", "誠意跟香的數量或價錢無關，這沒有推翻怪物。"]], "cause": "以前大家習慣用燒香表示虔誠，所以有人覺得改變就是不尊重。", "wcause": ["因為香燒得越多，神明才看得到。", "因為紙錢越貴，誠意就越多。"], "sp": {"name": "清風香精", "kind": "buff", "el": "def", "pow": 3, "all": 0, "tag": "環保"}}, {"id": "m1c", "ch": 1, "name": "名字搞混怪", "color": "#c0a060", "shape": 1, "claim": "媽祖就是福德正神，田邊那座小廟拜的也是媽祖。", "obs": "田埂旁的小廟匾額寫著「福德祠」，廟裡老伯說：「這裡拜土地公，保佑田裡豐收。」", "right": "土地公又叫福德正神，土地公廟是臺灣最常見的廟宇；媽祖是另一位神明，很多人在出海前會祭拜祂。", "wrongs": [["兩位都是神明，名字叫錯也沒關係。", "名字代表不同的信仰對象，把祂們搞混，就沒有說出正確的事實。"], ["福德正神是教堂裡的神明。", "證據裡的福德祠是一座廟，不是教堂。"]], "cause": "兩位都是家鄉常見的神明，名字容易記混。", "wcause": ["因為所有神明其實都是同一位。", "因為廟都長得一樣，拜誰都可以。"], "sp": {"name": "福德精", "kind": "atk", "el": "faith", "pow": 1.9, "all": 0, "tag": "漢人信仰"}}, {"id": "m1d", "ch": 1, "name": "老規矩過期怪", "color": "#8aa0b0", "shape": 0, "claim": "原住民族的祭典是以前的事，現在大家都和平相處，早就不舉行了。", "obs": "一張部落的海報：「今年戰祭在男子聚會所舉行，邀請族人回鄉一起團結祈福。」", "right": "鄒族現在仍舉行戰祭，祈求天神保佑和祝福，也有團結族人的意義。", "wrongs": [["祭典都是給觀光客看的表演。", "證據說的是族人回鄉團結祈福，不是表演。"], ["只有很老的人才會參加。", "海報邀請的是所有族人，這沒有推翻怪物的說法。"]], "cause": "對原住民族的祭典了解不多，以為已經消失。", "wcause": ["因為祭典已經被法律禁止了。", "因為族人都搬去城市，沒有人會回來。"], "sp": {"name": "戰祭精", "kind": "atk", "el": "faith", "pow": 1.3, "all": 1, "tag": "原住民族信仰"}}, {"id": "m1e", "ch": 1, "name": "反過來怪", "color": "#b07a90", "shape": 2, "claim": "泰雅族的訓誡是男生學織布、女生學打獵。", "obs": "雅外奶奶的織布機旁掛著一把獵刀，奶奶說：「這是我哥哥的，我負責織布，他負責上山。」", "right": "泰雅族祖先的訓誡是男生學打獵、女生學織布，遵守的人才能走過彩虹橋和祖先相聚。", "wrongs": [["泰雅族人不用學任何技能。", "證據裡奶奶和哥哥各有負責的技能，這個說法不對。"], ["訓誡是可以隨便改的。", "這沒有說出訓誡本來的內容，沒有推翻怪物。"]], "cause": "只聽過「打獵」和「織布」兩個詞，卻記反了誰學哪一項。", "wcause": ["因為以前男生力氣比較小，所以織布。", "因為訓誡每一年都會換一次。"], "sp": {"name": "彩虹精", "kind": "heal", "el": null, "pow": 0.5, "all": 0, "tag": "祖訓"}}, {"id": "m1f", "ch": 1, "name": "五年記錯怪", "color": "#7aa08a", "shape": 1, "claim": "五年祭是鄒族的祭典，因為祖靈每五年會來看鄒族人。", "obs": "從南方來的客人說：「在我們排灣族的家鄉，每五年會用刺球迎接祖靈回來。」", "right": "五年祭是排灣族的祭典，族人相信祖靈每五年回到部落探望子孫，藉此感謝和追念祖先。", "wrongs": [["五年祭和戰祭是同一個祭典。", "兩個祭典的族群和意義都不同，這個說法不正確。"], ["所有原住民族都有五年祭。", "證據說的是排灣族，這沒有指出正確的族群。"]], "cause": "原住民族的祭典很多，族群和祭典名稱容易配錯。", "wcause": ["因為所有原住民族的祭典都是五年一次。", "因為五年祭是給觀光客看的表演。"], "sp": {"name": "刺球精", "kind": "atk", "el": "faith", "pow": 2.0, "all": 0, "tag": "五年祭"}}, {"id": "m2a", "ch": 2, "name": "騎樓霸佔怪", "color": "#b08a6a", "shape": 2, "claim": "騎樓是用來停機車、讓攤販擺攤的地方。", "obs": "午後雷陣雨，一排人站在騎樓下躲雨，店家把貨物往內收，讓出走道。", "right": "騎樓主要是讓顧客和行人遮陽避雨的地方。", "wrongs": [["騎樓是店家的倉庫。", "證據裡店家把貨物往內收，讓出走道給人走。"], ["騎樓只是裝飾。", "證據顯示騎樓真的能擋雨，這沒有說出它的用途。"]], "cause": "現在常看到騎樓被停滿車，就以為那是它的用途。", "wcause": ["因為騎樓是政府蓋的停車場。", "因為騎樓越擠，生意越好。"], "sp": {"name": "騎樓精", "kind": "shield", "el": "street", "pow": 1.4, "all": 0, "tag": "遮陽避雨"}}, {"id": "m2b", "ch": 2, "name": "拆光光怪", "color": "#a07050", "shape": 0, "claim": "老街太舊了，全部拆掉蓋大樓，才跟得上時代！", "obs": "老街口的導覽牌：「本街屋已修復保存，每年吸引許多遊客，帶動附近店家的生意。」", "right": "老街是家鄉重要的文化特色，應該適當維護和保存，不適合全部拆除。", "wrongs": [["老街應該完全不准任何人進去。", "保存不是關起來，證據裡遊客照樣能參觀。"], ["舊的東西都比新的好。", "這只是換一種極端說法，沒有說出老街的價值。"]], "cause": "只看到房子舊，沒有想到老街的歷史和文化。", "wcause": ["因為舊房子一定比新房子危險。", "因為老街沒有任何人想去。"], "sp": {"name": "老屋精", "kind": "buff", "el": "def", "pow": 3, "all": 0, "tag": "保存"}}, {"id": "m2c", "ch": 2, "name": "只能買賣怪", "color": "#c08a5a", "shape": 1, "claim": "老街只做生意，店家都住在別的地方。", "obs": "傍晚，布行老闆收了店，走到店鋪後面煮晚餐，二樓的窗戶亮起燈。", "right": "老街的店鋪兼具買賣和居住的功能，店鋪後方或樓上就是商家生活起居的地方。", "wrongs": [["老街的店都是空房子。", "證據裡老闆在後面煮飯、樓上亮燈，有人住。"], ["商家晚上睡在騎樓。", "證據說的是後方和二樓，這不是正確的說法。"]], "cause": "白天只看到店面，沒看到店鋪後面和樓上。", "wcause": ["因為以前的人都住在山上，只下山做生意。", "因為店鋪後面全部都是倉庫。"], "sp": {"name": "街屋精", "kind": "mp", "el": null, "pow": 12, "all": 1, "tag": "前店後住"}}, {"id": "m2d", "ch": 2, "name": "廟口冷清怪", "color": "#9a8070", "shape": 2, "claim": "廟宇要莊嚴安靜，所以廟附近不會形成市集。", "obs": "一張舊照片：祖師廟前擠滿了賣菜、賣布的攤子，照片說明寫「廟口市集，百年前」。", "right": "廟宇附近人潮多，比較容易形成市集和商店街，很多老街就是這樣發展起來的。", "wrongs": [["市集一定在港口，不會在廟口。", "證據裡的市集就在廟前。"], ["廟宇附近不准做生意。", "照片顯示廟口真的有市集，這個說法不對。"]], "cause": "把「廟裡要莊嚴」和「廟外的街道」混為一談。", "wcause": ["因為神明不喜歡熱鬧，會把攤販趕走。", "因為廟一定蓋在沒人的山上。"], "sp": {"name": "廟口精", "kind": "atk", "el": "street", "pow": 1.3, "all": 1, "tag": "老街形成"}}, {"id": "m2e", "ch": 2, "name": "自給自足怪", "color": "#8a9a6a", "shape": 0, "claim": "以前的人什麼都自己做，根本不用跟別人買東西。", "obs": "老街的米店掌櫃說：「我阿公那時候，山上的人挑竹筍來換鹽和布，一路走到這條街。」", "right": "先民除了自給自足，很多日常用品還是要到市集或商店街和別人交換或購買。", "wrongs": [["以前的人都不用吃鹽。", "證據裡山上的人還特地來換鹽。"], ["以前的人只用錢買東西，不會交換。", "證據說的是用竹筍換鹽和布，這不正確。"]], "cause": "以為以前的生活很簡單，就什麼都能自己做。", "wcause": ["因為以前的東西都是從天上掉下來的。", "因為以前的人不需要吃飯穿衣。"], "sp": {"name": "市集精", "kind": "mp", "el": null, "pow": 10, "all": 1, "tag": "交換"}}, {"id": "m2f", "ch": 2, "name": "外來禁止怪", "color": "#b0606a", "shape": 1, "claim": "街上開了印尼薑黃飯和越南河粉，會破壞老街的傳統，應該禁止！", "obs": "河粉店的老闆娘用臺語跟老顧客聊天，隔壁的糕餅店也開始賣「香茅口味」的新點心。", "right": "不同文化的商店讓家鄉的街道呈現多元的風貌，我們可以欣賞和尊重。", "wrongs": [["外來的東西一定比較好吃。", "這只是喜好，沒有說出多元文化的意義。"], ["老街只能賣一種東西。", "這和證據裡店家互相學習的情形不合。"]], "cause": "擔心新的東西會讓舊的消失。", "wcause": ["因為外國的食物會讓老街的房子倒掉。", "因為只有一種文化的地方才叫家鄉。"], "sp": {"name": "多元精", "kind": "atk", "el": "street", "pow": 1.9, "all": 0, "tag": "多元文化"}}, {"id": "m3a", "ch": 3, "name": "從來不變怪", "color": "#c0b050", "shape": 0, "claim": "大家現在還是「日出而作，日入而息」，作息從來沒變過。", "obs": "鎮上的便利商店整夜亮著燈，夜班護理師剛下班，太陽才要升起。", "right": "現代的生活作息改變了，不再只是日出而作、日入而息，很多人依照工作時間和陽曆安排生活。", "wrongs": [["現代人都不工作了。", "證據裡的護理師剛下夜班，還是在工作。"], ["太陽不再升起了。", "這不合常理，也沒有推翻怪物的說法。"]], "cause": "只想到務農的生活，沒注意到現代各行各業的作息。", "wcause": ["因為現代的太陽不會再下山了。", "因為大家都不需要睡覺了。"], "sp": {"name": "作息精", "kind": "heal", "el": null, "pow": 0.35, "all": 1, "tag": "現代作息"}}, {"id": "m3b", "ch": 3, "name": "看心情種田怪", "color": "#a0b070", "shape": 2, "claim": "以前的農人心情好就下田，心情不好就在家休息。", "obs": "農家牆上的農民曆圈著「穀雨：插秧」「白露：收割」，旁邊寫滿了農事筆記。", "right": "傳統的農事是配合四季的變化進行，插秧、施肥、收割都有適合的時間。", "wrongs": [["農人每天都在田裡，從不休息。", "證據說的是依季節安排，這個說法也不正確。"], ["農民曆是用來算星座的。", "證據裡農民曆是安排農事的，這不對。"]], "cause": "不知道農事和季節、氣候的關係。", "wcause": ["因為以前的田不管什麼時候種都會長。", "因為以前沒有季節變化。"], "sp": {"name": "四季精", "kind": "atk", "el": "nature", "pow": 1.3, "all": 1, "tag": "依季節農事"}}, {"id": "m3c", "ch": 3, "name": "星座擇日怪", "color": "#b090c0", "shape": 1, "claim": "爺爺奶奶那時候要挑結婚的好日子，都是翻星座表。", "obs": "阿嬤從抽屜拿出一本紅色小冊子，翻到「宜嫁娶」那一頁，說：「我們那時候都看這個。」", "right": "以前的人會翻查農民曆來選擇嫁娶的日子，農民曆是依照農曆安排生活作息的依據。", "wrongs": [["以前的人結婚不用選日子。", "證據裡阿嬤真的翻冊子選日子。"], ["以前的人用手機查日子。", "那時候沒有手機，不合理。"]], "cause": "把現代常聽到的星座，和以前的農民曆搞混了。", "wcause": ["因為星座表是農民曆的另一個名字。", "因為以前的人每天都翻星座雜誌。"], "sp": {"name": "農民曆精", "kind": "mp", "el": null, "pow": 14, "all": 1, "tag": "農民曆"}}, {"id": "m3d", "ch": 3, "name": "曆法搶功怪", "color": "#8ab0a0", "shape": 0, "claim": "原住民族最早住在臺灣，所以農曆是原住民族發明的。", "obs": "布農族的長老拿出一塊刻滿圖案的木板：「這是我們的木刻畫曆，記錄什麼時候播種、什麼時候打獵。」", "right": "農曆是漢人祖先發明的；布農族有自己的木刻畫曆，用來安排祭典和農事。", "wrongs": [["原住民族沒有任何曆法。", "證據裡布農族就有木刻畫曆。"], ["木刻畫曆就是農民曆。", "兩者是不同族群、不同的作息依據。"]], "cause": "以為「最早」就代表「什麼都是他們發明的」。", "wcause": ["因為所有曆法都是同一個人發明的。", "因為布農族沒有記錄時間的方法。"], "sp": {"name": "木刻精", "kind": "atk", "el": "nature", "pow": 2.0, "all": 0, "tag": "木刻畫曆"}}, {"id": "m3e", "ch": 3, "name": "全面農曆怪", "color": "#c08060", "shape": 2, "claim": "現在各行各業都還是完全照農曆在安排工作。", "obs": "學校的行事曆寫著「8月30日開學」「週六、週日放假」，上面一個農曆日期都沒有。", "right": "現代人多半依照陽曆安排生活和工作；農曆仍用在傳統節慶等地方。", "wrongs": [["現代人完全不用農曆了。", "過年、端午等節慶仍照農曆，這也太極端。"], ["學校是照星期幾隨便開學。", "證據裡開學日寫的是陽曆日期。"]], "cause": "看到家裡還有農民曆，就以為大家都照它工作。", "wcause": ["因為陽曆已經被廢除了。", "因為上班上學都是看月亮決定的。"], "sp": {"name": "陽曆精", "kind": "shield", "el": "nature", "pow": 1.4, "all": 0, "tag": "陽曆"}}, {"id": "m3f", "ch": 3, "name": "休假無聊怪", "color": "#90a0c0", "shape": 1, "claim": "週休二日以後，工作和生活都變得更沒有變化了。", "obs": "週末，一家人去溪邊烤肉、去圖書館借書，週一大家精神飽滿地上班上學。", "right": "週休二日讓工作和休閒互相調劑，生活內容更豐富。", "wrongs": [["週休二日是讓大家整天睡覺。", "證據裡一家人出門活動，不是整天睡覺。"], ["週休二日讓工作變少，所以不好。", "這沒有說出它讓生活更豐富的效果。"]], "cause": "只想到少上兩天班，沒想到休閒帶來的好處。", "wcause": ["因為放假的時候不准出門。", "因為週休二日以後工作就消失了。"], "sp": {"name": "週休精", "kind": "buff", "el": "atk", "pow": 3, "all": 0, "tag": "休閒"}}, {"id": "m4a", "ch": 4, "name": "沒空過節怪", "color": "#6a7ac0", "shape": 0, "claim": "以前農事那麼忙，一年到頭根本沒時間過節。", "obs": "博物館的展示牌：「農閒時節，村裡舉辦迎神廟會，大家歇下鋤頭一起慶祝。」", "right": "漢人會利用農閒的時候舉辦節慶活動，節慶也讓辛苦的生活有了休息和團聚。", "wrongs": [["以前的人每天都在過節。", "證據說的是農閒時才慶祝，這太誇張。"], ["以前的節日都在農忙時。", "證據寫的是農閒時節。"]], "cause": "只想到農事辛苦，沒想到節慶和農閒的關係。", "wcause": ["因為以前的人不喜歡團聚。", "因為節慶都是最近才發明的。"], "sp": {"name": "農閒精", "kind": "heal", "el": null, "pow": 0.5, "all": 0, "tag": "節慶意義"}}, {"id": "m4b", "ch": 4, "name": "花燈亂放怪", "color": "#c08a3a", "shape": 1, "claim": "賞花燈、吃元宵是除夕和中元節的活動。", "obs": "燈燈提著兔子燈說：「每年正月十五，街上掛滿花燈，阿嬤會煮湯圓給我吃！」", "right": "賞花燈、吃元宵是農曆一月十五日元宵節的傳統活動。", "wrongs": [["花燈是端午節掛的。", "證據說的是正月十五。"], ["元宵節沒有任何活動。", "證據裡有花燈和湯圓。"]], "cause": "節日很多，活動容易配錯。", "wcause": ["因為花燈只能在下雨天點。", "因為元宵節和除夕是同一天。"], "sp": {"name": "花燈精", "kind": "atk", "el": "fest", "pow": 1.9, "all": 0, "tag": "元宵節"}}, {"id": "m4c", "ch": 4, "name": "艾草走錯怪", "color": "#7aa06a", "shape": 2, "claim": "門口插艾草，是清明節最主要的活動。", "obs": "壁畫上畫著龍舟競渡、門口插著艾草和菖蒲，旁邊寫著「五月五」。", "right": "插艾草、划龍舟是端午節的活動；清明節是祭拜祖先、追思親人的日子。", "wrongs": [["清明節要划龍舟。", "划龍舟是端午節，證據寫的是五月五。"], ["艾草只是裝飾，跟節日無關。", "這沒有說出艾草屬於哪個節日。"]], "cause": "清明和端午時間接近，容易混在一起。", "wcause": ["因為艾草只長在墳墓旁邊。", "因為清明節要划龍舟。"], "sp": {"name": "艾草精", "kind": "shield", "el": "fest", "pow": 1.4, "all": 0, "tag": "端午節"}}, {"id": "m4d", "ch": 4, "name": "曆法一把抓怪", "color": "#a07ab0", "shape": 0, "claim": "清明節、端午節、中秋節都是照農曆日期過的。", "obs": "月曆上，清明節每年都落在陽曆四月四日或五日左右；端午和中秋的陽曆日期卻年年不同。", "right": "清明節是配合國曆（陽曆）日期的節日；端午節和中秋節才照農曆日期。", "wrongs": [["三個節日都照陽曆。", "證據裡端午、中秋的陽曆日期年年不同，是照農曆。"], ["節日日期是每年抽籤的。", "這不合理。"]], "cause": "以為傳統節日一定都照農曆。", "wcause": ["因為所有節日都是同一種曆法。", "因為清明節每年日期都差很多。"], "sp": {"name": "清明精", "kind": "atk", "el": "fest", "pow": 1.3, "all": 1, "tag": "清明節"}}, {"id": "m4e", "ch": 4, "name": "族群配錯怪", "color": "#5a8ab0", "shape": 1, "claim": "大獵祭是達悟族的祭典，為了祈求農作物豐收。", "obs": "卑南族的少年說：「我們的大獵祭，長輩會帶年輕人上山，學習狩獵的技巧。」", "right": "大獵祭是卑南族的祭典，目的是傳承狩獵技巧；達悟族的重要祭典是飛魚祭。", "wrongs": [["大獵祭是為了比賽誰跑得快。", "證據說的是學習狩獵技巧。"], ["所有族群的祭典意義都一樣。", "證據顯示每個祭典有自己的意義。"]], "cause": "原住民族的祭典和族群容易配錯。", "wcause": ["因為達悟族住在山上專門打獵。", "因為所有祭典都是為了農作物。"], "sp": {"name": "大獵精", "kind": "atk", "el": "fest", "pow": 2.0, "all": 0, "tag": "原住民族祭典"}}, {"id": "m4f", "ch": 4, "name": "除夕錯日怪", "color": "#c06a5a", "shape": 2, "claim": "除夕是農曆十二月的第一天。", "obs": "館長翻開農民曆：「臘月最後一天的晚上，全家圍爐吃年夜飯，隔天就是新年。」", "right": "除夕是農曆十二月的最後一天，全家吃年夜飯，有感恩和團圓的意義。", "wrongs": [["除夕是元宵節的前一天。", "元宵節在正月十五，除夕在新年前一天。"], ["除夕要吃粽子。", "粽子是端午節的食物。"]], "cause": "記得除夕和十二月有關，卻記錯了是哪一天。", "wcause": ["因為除夕是一年中間的一天。", "因為除夕要等到春天才過。"], "sp": {"name": "團圓精", "kind": "heal", "el": null, "pow": 0.35, "all": 1, "tag": "除夕"}}, {"id": "m5a", "ch": 5, "name": "節日搬家怪", "color": "#8a96a8", "shape": 0, "claim": "現代的節日大多還是照農曆來安排。", "obs": "月曆上，元旦是1月1日、兒童節是4月4日、教師節是9月28日，每年都一樣。", "right": "現代節日大多依照陽曆安排，所以每年日期固定。", "wrongs": [["現代人已經不過節了。", "月曆上滿滿都是節日。"], ["現代節日都是外國的。", "元旦、兒童節是我國的節日。"]], "cause": "以為所有節日都和傳統節慶一樣照農曆。", "wcause": ["因為陽曆每年都會換日期。", "因為現代人不知道有陽曆。"], "sp": {"name": "國曆精", "kind": "mp", "el": null, "pow": 16, "all": 1, "tag": "陽曆節日"}}, {"id": "m5b", "ch": 5, "name": "外國不管怪", "color": "#a0809a", "shape": 1, "claim": "外來文化的節日跟我們無關，不需要認識，也不用參加。", "obs": "泰國新住民阿姨在公園辦潑水節，小朋友們笑著一起潑水祈福。", "right": "參與不同文化的節日，可以欣賞各文化的特色，進而尊重多元文化。", "wrongs": [["外來節日一定要取代我們的節日。", "欣賞不等於取代，這個說法太極端。"], ["潑水節是英國的節日。", "潑水節是泰國的傳統節日。"]], "cause": "覺得陌生的東西和自己沒有關係。", "wcause": ["因為別的文化的節日會讓我們忘記自己的節日。", "因為參加別的節日要付很多錢。"], "sp": {"name": "世界精", "kind": "atk", "el": "truth", "pow": 1.3, "all": 1, "tag": "多元文化"}}, {"id": "m5c", "ch": 5, "name": "耶誕變臉怪", "color": "#5a8a6a", "shape": 2, "claim": "耶誕節是西洋的鬼節，大家穿怪衣服大吵大鬧。", "obs": "教堂門口立著馬槽的模型，牌子寫著「慶祝耶穌誕生」。", "right": "耶誕節是慶祝耶穌誕生的節日，是受西方文化影響的宗教節日。", "wrongs": [["耶誕節是我國的開國紀念日。", "開國紀念日是1月1日，和耶誕節不同。"], ["耶誕節是職業的節日。", "耶誕節是宗教、文化相關的節日。"]], "cause": "把萬聖節和耶誕節搞混了。", "wcause": ["因為耶誕節是臺灣原住民族的祭典。", "因為耶誕節是農曆新年的別名。"], "sp": {"name": "耶誕精", "kind": "atk", "el": "truth", "pow": 1.9, "all": 0, "tag": "文化節日"}}, {"id": "m5d", "ch": 5, "name": "孔子改期怪", "color": "#b09a5a", "shape": 0, "claim": "教師節是孔子生日，所以訂在農曆九月二十八日。", "obs": "學校公告：「9月28日教師節，全校感謝老師。」公告上寫的是陽曆。", "right": "我國把孔子的生日訂在陽曆九月二十八日為教師節。", "wrongs": [["教師節在五月。", "證據寫的是9月28日。"], ["教師節是外國節日。", "教師節和紀念孔子有關，是我國的節日。"]], "cause": "聽到「生日」就以為一定是農曆。", "wcause": ["因為孔子是農曆出生，不能換成陽曆。", "因為教師節是學生自己決定的。"], "sp": {"name": "杏壇精", "kind": "buff", "el": "atk", "pow": 3, "all": 0, "tag": "教師節"}}, {"id": "m5e", "ch": 5, "name": "節日亂分怪", "color": "#6a8ab0", "shape": 1, "claim": "警察節和耶誕節都是各行各業的節日。", "obs": "節日分類板上：「警察節」放在「職業」，「耶誕節」放在「文化與宗教」。", "right": "警察節是行業的節日；耶誕節是和文化、宗教有關的節日。", "wrongs": [["兩個都是國家紀念日。", "證據的分類板不是這樣分。"], ["兩個都是人生階段的節日。", "人生階段的節日像兒童節、成年禮，不是這兩個。"]], "cause": "節日的種類很多，分類容易弄錯。", "wcause": ["因為所有節日都屬於同一類。", "因為耶誕節只有警察會過。"], "sp": {"name": "分類精", "kind": "shield", "el": "truth", "pow": 1.4, "all": 0, "tag": "節日分類"}}, {"id": "m5f", "ch": 5, "name": "行業稀少怪", "color": "#909a7a", "shape": 2, "claim": "現在的社會行業很少，所以節日也很少。", "obs": "月曆上有護士節、記者節、警察節、軍人節……一個月就好幾個。", "right": "現代社會行業種類多，節日也跟著變多。", "wrongs": [["現代社會沒有任何職業節日。", "證據裡有很多職業的節日。"], ["節日越多，工作就越少。", "這和怪物的說法無關，沒有推翻它。"]], "cause": "沒有注意到月曆上各種行業的節日。", "wcause": ["因為節日越少，社會越進步。", "因為以前的行業比現在多。"], "sp": {"name": "百業精", "kind": "heal", "el": null, "pow": 0.5, "all": 0, "tag": "職業節日"}}];
const MYTHS = {};
const SPIRITS = {};
MYTH_SRC.forEach((m) => {
 const act = CH_ACT[m.ch];
 MYTHS[m.id] = {
  name: m.name,
  ch: m.ch,
  c: conceptOf({ act: act, q: m.claim + " " + m.right + " " + m.obs }),
  claim: m.claim,
  obs: m.obs,
  right: m.right,
  alt: m.wrongs[0][0],
  cause: m.cause,
  wrongs: m.wcause,
  color: m.color,
  shape: m.shape,
 };
 const s = m.sp,
  sid = "sp_" + m.id;
 const sp = { name: s.name, from: m.id, kind: s.kind, tag: s.tag, desc: m.right };
 if (s.kind === "atk") Object.assign(sp, { el: s.el, pow: s.pow, all: s.all ? 1 : undefined });
 else if (s.kind === "shield") Object.assign(sp, { el: s.el, pow: s.pow });
 else if (s.kind === "buff") Object.assign(sp, { stat: s.el, turns: 3 });
 else if (s.kind === "heal") Object.assign(sp, { pow: s.pow, all: s.all ? 1 : undefined });
 else if (s.kind === "mp") Object.assign(sp, { pow: s.pow, all: 1 });
 sp.desc =
  m.right +
  ({ atk: s.all ? "精靈的力量掃過所有敵人。" : "集中力量攻擊一個敵人。", shield: "下一次敵人的特殊攻擊會被擋下來。", buff: s.el === "def" ? "全隊 3 回合防禦提升。" : "全隊 3 回合攻擊提升。", heal: s.all ? "回復全隊體力。" : "大幅回復一位同伴。", mp: "替全隊補充心力。" }[s.kind] || "");
 SPIRITS[sid] = sp;
});
// ---------- 怪物 ----------
const MONSTERS = {
  fog0: { name: "怪罪之霧", art: "blamefog", lv: 1, hp: 16, atk: 6, def: 2, spd: 7, exp: 8, gold: 5, weak: ["faith", "truth"], c: "3-1:respect" },
  // 第一章 千願之島（3-1 信仰）
  blamefog: { name: "怪罪之霧", art: "blamefog", lv: 3, hp: 26, atk: 9, def: 3, spd: 9, exp: 12, gold: 6, weak: ["faith"], drop: ["ash", 0.4], c: "3-1:respect", note: "互相怪罪的聲音聚成的霧。聽懂別人在祈求什麼，它就散了。" },
  ashcrow: { name: "紙灰鴉", art: "ashcrow", lv: 4, hp: 30, atk: 10, def: 5, spd: 10, exp: 14, gold: 8, weak: ["nature", "faith"], resist: ["street"], drop: ["feather", 0.4], c: "3-1:modern", note: "大量燒紙錢飄出的灰變成的烏鴉。" },
  muteowl: { name: "封口梟", art: "muteowl", lv: 6, hp: 70, atk: 13, def: 6, spd: 8, exp: 40, gold: 25, weak: ["faith", "truth"], drop: ["silkthread", 1], elite: 1, c: "3-1:tribe", note: "把祭歌和禱詞都吞進肚子的貓頭鷹。" },
  statue: { name: "噤聲石像", art: "statue", lv: 7, hp: 280, atk: 18, def: 8, spd: 8, exp: 140, gold: 90, weak: ["faith", "truth"], resist: ["phys", "street", "nature"], boss: 1, beam: 1, acts: 2, curtain: ["faith", "truth"], c: "3-1" },
  // 第二章 簷下長街（3-2 老街）
  wallfog: { name: "灰牆霧", art: "wallfog", lv: 8, hp: 44, atk: 15, def: 7, spd: 9, exp: 24, gold: 10, weak: ["street"], drop: ["brick", 0.4], c: "3-2:keep", note: "想把一切刷成同一種灰色的霧。" },
  crane: { name: "鏽臂吊車", art: "crane", lv: 9, hp: 48, atk: 17, def: 9, spd: 8, exp: 28, gold: 14, weak: ["street", "truth"], resist: ["phys"], drop: ["bolt", 0.4], c: "3-2:change", note: "專門拆屋頂的小吊車。它不知道屋簷底下住著人。" },
  dozer: { name: "推土犬", art: "dozer", lv: 10, hp: 120, atk: 19, def: 10, spd: 7, exp: 70, gold: 40, weak: ["street"], resist: ["nature"], drop: ["order", 1], elite: 1, c: "3-2:keep", note: "胸口貼滿拆除令的鐵皮狗。" },
  giant: { name: "拆樓怪手巨人", art: "giant", lv: 11, hp: 420, atk: 25, def: 11, spd: 9, exp: 230, gold: 130, weak: ["street", "truth"], resist: ["phys", "nature"], boss: 1, fuel: 3, fuelName: "拆除令", fuelIcon: "📜", fuelEl: "street", splash: 1, acts: 2, c: "3-2" },
  // 第三章 晨昏之田（4-1 作息）
  noonfog: { name: "正午霧", art: "noonfog", lv: 12, hp: 58, atk: 21, def: 9, spd: 11, exp: 34, gold: 16, weak: ["nature"], resist: ["phys"], drop: ["straw", 0.4], c: "4-1:nature", note: "讓人分不清早晚的金色霧氣。" },
  glaremoth: { name: "灼光蛾", art: "glaremoth", lv: 13, hp: 54, atk: 20, def: 10, spd: 13, exp: 34, gold: 16, weak: ["nature", "truth"], resist: ["fest"], drop: ["calpage", 0.4], c: "4-1:lunar", note: "翅膀上印著撕碎的日曆。" },
  sundial: { name: "停晷蟹", art: "sundial", lv: 14, hp: 150, atk: 25, def: 12, spd: 9, exp: 90, gold: 50, weak: ["nature"], drop: ["gnomon", 1], elite: 1, c: "4-1:tribe", note: "背著日晷的大螃蟹，影子永遠指著正午。" },
  beast: { name: "永晝鐘獸", art: "beast", lv: 16, hp: 560, atk: 30, def: 13, spd: 11, exp: 320, gold: 170, weak: ["nature", "truth"], resist: ["phys", "street", "fest"], boss: 1, smoke: 3, smokeName: "正午強光", breath: 1, acts: 2, c: "4-1" },
  // 第四章 長夜無節（4-2 節慶）
  samefog: { name: "同夜霧", art: "samefog", lv: 17, hp: 64, atk: 26, def: 12, spd: 11, exp: 42, gold: 20, weak: ["fest"], drop: ["candlewax", 0.4], c: "4-2:mean", note: "讓每一個夜晚都一模一樣的霧。" },
  dimlantern: { name: "熄燈籠妖", art: "dimlantern", lv: 18, hp: 70, atk: 28, def: 14, spd: 10, exp: 46, gold: 22, weak: ["fest", "faith"], resist: ["nature"], drop: ["redpaper", 0.4], c: "4-2:han", note: "忘了自己是哪個節日的燈籠。" },
  greymoon: { name: "灰月兔", art: "greymoon", lv: 20, hp: 190, atk: 32, def: 15, spd: 12, exp: 120, gold: 64, weak: ["fest"], drop: ["mooncake", 1], elite: 1, c: "4-2:han", note: "住在不圓也不缺的月亮裡，忘了中秋。" },
  shadow: { name: "無節之影", art: "shadow", lv: 21, hp: 720, atk: 35, def: 16, spd: 12, exp: 420, gold: 220, weak: ["fest", "faith"], resist: ["phys", "street", "nature"], boss: 1, beam: 1, acts: 2, curtain: ["fest", "faith"], c: "4-2" },
  // 第五章 四時之巔（4-3 節日）
  forgetfog: { name: "遺忘霧", art: "forgetfog", lv: 22, hp: 76, atk: 33, def: 15, spd: 12, exp: 52, gold: 24, weak: ["truth"], drop: ["flag", 0.4], c: "4-3:nation", note: "讓人忘記紀念日為什麼存在的霧。" },
  stopgear: { name: "停擺齒輪", art: "stopgear", lv: 23, hp: 82, atk: 34, def: 17, spd: 11, exp: 56, gold: 26, weak: ["truth", "fest"], resist: ["phys"], drop: ["gear", 0.4], c: "4-3:life", note: "卡住了就不想再轉的齒輪。" },
  pendulum: { name: "沉默鐘擺", art: "pendulum", lv: 25, hp: 230, atk: 38, def: 17, spd: 11, exp: 150, gold: 80, weak: ["truth"], drop: ["hourglass_m", 1], elite: 1, c: "4-3:world", note: "擺到一半就停住的大鐘擺。" },
  ji: { name: "寂鐘公", art: "ji", lv: 26, hp: 1100, atk: 39, def: 18, spd: 13, exp: 0, gold: 0, weak: ["truth", "fest", "faith"], resist: ["phys"], boss: 1, fuel: 3, fuelName: "停擺齒輪", fuelIcon: "⚙", fuelEl: "truth", shock: 1, beam: 1, acts: 2, c: "4-3" },
  residue: { name: "迷思殘影", art: "residue", lv: 1, hp: 1, atk: 0, def: 0, spd: 1, exp: 6, gold: 4, residue: 1 },
 };
const SPIRIT_OF = {};
(Object.keys(SPIRITS).forEach((t) => {
 SPIRIT_OF[SPIRITS[t].from] = t;
}),
 Object.keys(MYTHS).forEach((t) => {
  const e = MYTHS[t],
   a = e.ch;
  ((e.recruit = SPIRIT_OF[t]),
   (MONSTERS[t] = {
    name: e.name,
    art: t,
    lv: [0, 3, 9, 13, 18, 23][a],
    hp: [0, 30, 52, 62, 70, 80][a],
    atk: [0, 8, 14, 18, 24, 30][a],
    def: [0, 4, 8, 10, 13, 15][a],
    spd: 8,
    exp: [0, 18, 32, 40, 48, 56][a],
    gold: [0, 8, 14, 18, 22, 26][a],
    c: e.c,
    myth: e,
    ch: a,
    talkOnly: 1,
   }));
 }));
const FOE_MOVES = {
  blamefog: ["怪罪撞擊", "抱怨彈", "互相指責風暴"],
  ashcrow: ["紙灰啄擊", "灰燼彈", "漫天紙灰"],
  muteowl: ["封口爪", "靜音波", "萬籟俱寂"],
  statue: ["石拳重擊", "噤聲光束", "吞聲崩落"],
  wallfog: ["灰漆潑灑", "水泥彈", "灰牆壓頂"],
  crane: ["吊臂敲擊", "鐵鉤甩擊", "吊臂亂舞"],
  dozer: ["推土衝撞", "拆除令飛射", "推平一切"],
  giant: ["怪手抓擊", "瓦礫彈", "怪手重擊"],
  noonfog: ["熱浪撞擊", "金霧彈", "正午蒸騰"],
  glaremoth: ["灼翅拍擊", "日曆鱗粉", "刺眼閃光"],
  sundial: ["日晷夾擊", "晷針刺", "永遠的正午"],
  beast: ["齒輪咬擊", "黃銅火球", "正午強光"],
  samefog: ["同夜撞擊", "灰霧彈", "千篇一律"],
  dimlantern: ["燈籠撞擊", "冷燭彈", "熄燈鬼火"],
  greymoon: ["月兔踢", "灰月彈", "缺月之夜"],
  shadow: ["影爪撕裂", "無節光束", "長夜吞噬"],
  forgetfog: ["遺忘撞擊", "空白彈", "忘卻之霧"],
  stopgear: ["齒輪輾壓", "卡榫彈", "全面停擺"],
  pendulum: ["鐘擺重擊", "沉默波", "時間凍結"],
  ji: ["黃銅杖擊", "停時光束", "時間靜止"],
 };
const FOE_MOVE_DEF = ["迷思猛撲", "迷思暗彈", "迷思震波"];
function foeMoveNames(t) {
 return FOE_MOVES[t.id] || FOE_MOVES[(t.md && t.md.art) || ""] || FOE_MOVE_DEF;
}
Object.keys(MONSTERS).forEach((t) => {
 const e = MONSTERS[t];
 e.boss ||
  e.myth ||
  e.residue ||
  e.talkOnly ||
  ((e.hp = Math.round(1.4 * e.hp)), (e.atk = Math.round(1.22 * e.atk)), (e.def = Math.round(1.15 * e.def)));
});
// ---------- 道具與裝備 ----------
const ITEMS = {
  core: { name: "四時鐘碎片", kind: "key", price: 0, desc: "四時鐘的一片鐘面。每找回一片，世界就多記起一種日子。（故事裡的幻想物品）" },
  almanac: { name: "紅色農民曆", kind: "key", price: 0, desc: "圖書館裡那本會說話的舊農民曆。裡面有一頁「歲時圖鑑」。" },
  millet: { name: "小米糕", kind: "use", price: 8, heal: 35, desc: "泰雅部落的小米做成的糕。回復一位同伴 35 體力。" },
  herbtea: { name: "青草茶", kind: "use", price: 12, mp: 15, desc: "老街青草店的涼茶。回復一位同伴 15 心力。" },
  tangyuan: { name: "湯圓", kind: "use", price: 0, heal: 60, all: 1, desc: "圓圓的湯圓代表團圓。回復全隊 60 體力。（元宵、冬至都會吃）" },
  zongzi: { name: "粽子", kind: "use", price: 0, mp: 25, all: 1, desc: "端午節包的粽子。回復全隊 25 心力。" },
  mooncake: { name: "月餅", kind: "use", price: 0, heal: 45, all: 1, desc: "中秋節和家人一起分享的月餅。回復全隊 45 體力。" },
  bell: { name: "祈福鈴", kind: "battle", price: 18, effect: "light", el: "faith", turns: 3, vs: "statue", desc: "清脆的鈴聲是祈求平安的心意。3 回合內攻擊都帶「信仰」屬性，能打穿噤聲結界。" },
  photo: { name: "老街舊照片", kind: "battle", price: 30, effect: "fuel", vs: "giant", desc: "一百年前的老街照片。讓巨人想起老街的價值，撕掉一張拆除令。" },
  parasol: { name: "油紙傘", kind: "battle", price: 28, effect: "smoke", turns: 3, vs: "beast", desc: "擋住刺眼的強光。驅散一層正午強光，3 回合內不會因強光打偏。" },
  rabbitlamp: { name: "兔子燈", kind: "battle", price: 34, effect: "light", el: "fest", turns: 3, vs: "shadow", desc: "元宵節提的花燈。3 回合內攻擊都帶「節慶」屬性，能照穿長夜。" },
  windkey: { name: "上弦發條", kind: "battle", price: 0, effect: "fuel", vs: "ji", desc: "替停住的鐘上緊發條。卸下寂鐘公的一個停擺齒輪。（港城的鐘錶師給的）" },
  pen: { name: "舊鋼筆", kind: "weapon", price: 0, key: 1, atk: 2, light: 0, desc: "從圖書館帶來的舊鋼筆。寫下看到的事，就是知識的力量。" },
  bamboo: { name: "竹簡筆", kind: "weapon", price: 30, atk: 6, light: 0, desc: "竹子削成的筆。古人把知識刻在竹簡上傳下來。" },
  lantern: { name: "提燈", kind: "weapon", price: 60, atk: 8, light: 3, el: "fest", desc: "紙糊的提燈，會自己發光，夜裡也看得清路。攻擊帶「節慶」屬性。" },
  bellpen: { name: "銅鈴筆", kind: "weapon", price: 90, atk: 11, light: 0, el: "faith", vs: "statue", desc: "筆尾繫著小銅鈴，寫字時叮叮響。攻擊帶「信仰」屬性。" },
  compass: { name: "節氣羅盤筆", kind: "weapon", price: 140, atk: 14, light: 0, el: "nature", vs: "beast", desc: "筆桿刻著二十四節氣。攻擊帶「自然」屬性。" },
  quill: { name: "四時羽筆", kind: "weapon", price: 0, atk: 18, light: 1.5, el: "truth", special: 1, desc: "四季顏色的羽毛做成的筆，筆尖會發出微光。攻擊帶「真相」屬性。（精靈合成）" },
  uniform: { name: "學校制服", kind: "suit", price: 0, key: 1, def: 2, desc: "穿著它掉進了歲時群島。" },
  indigo: { name: "藍染背心", kind: "suit", price: 35, def: 5, desc: "用植物染料染成的藍色背心，老街的染坊做的。" },
  arcadecape: { name: "騎樓披風", kind: "suit", price: 90, def: 10, guard: "splash", vs: "giant", desc: "像騎樓一樣替人遮風擋雨。怪手重擊的傷害減半。對付拆樓巨人很有效。" },
  weaverobe: { name: "織紋長袍", kind: "suit", price: 150, def: 14, desc: "織著紅白菱形紋的長袍。菱形紋是祖先的眼睛。" },
  festcoat: { name: "節慶綵衣", kind: "suit", price: 0, def: 18, guard: "beam", special: 1, desc: "縫著十六族圖紋和節慶花樣。光束攻擊的傷害減半。（精靈合成）" },
  strawhat: { name: "斗笠", kind: "head", price: 55, def: 3, guard: "smoke", vs: "beast", desc: "農人下田戴的斗笠。不會因強光打偏，強光的傷害減半。對付永晝鐘獸很有效。" },
  headscarf: { name: "花布頭巾", kind: "head", price: 40, def: 5, desc: "大紅花布做的頭巾。" },
  garland: { name: "花環", kind: "head", price: 110, def: 7, el: "faith", desc: "卑南族用花環表達尊敬和情誼。攻擊帶「信仰」屬性。" },
  featherhat: { name: "山羽冠", kind: "head", price: 0, def: 10, el: "nature", special: 1, desc: "插著山林羽毛的帽冠。攻擊帶「自然」屬性。（精靈合成）" },
  statuecharm: { name: "石像護符", kind: "acc", price: 30, guard: "beam", vs: "statue", desc: "刻著「互相尊重」的小石片。噤聲光束的傷害減半。" },
  talisman: { name: "平安符", kind: "acc", price: 25, def: 4, desc: "廟裡求來的平安符，代表家人的祝福。防禦 +4。" },
  diamondband: { name: "菱紋手環", kind: "acc", price: 50, spd: 4, el: "faith", desc: "紅白菱形紋的手環。速度 +4，攻擊帶「信仰」屬性。" },
  lanternpendant: { name: "燈籠墜飾", kind: "acc", price: 80, def: 4, guard: "beam", el: "fest", vs: "shadow", desc: "小小的燈籠墜飾。無節光束的傷害減半，攻擊帶「節慶」屬性。" },
  hourglass: { name: "時之砂漏", kind: "acc", price: 120, def: 6, guard: "shock", vs: "ji", desc: "砂子一直往下流，時間就不會停。擋住一半的「時間靜止」傷害。" },
  seasonring: { name: "四季戒指", kind: "acc", price: 0, def: 10, guard: "shock", el: "truth", special: 1, desc: "四顆小石頭代表春夏秋冬。擋住一半的時間靜止，攻擊帶「真相」屬性。（精靈合成）" },
  ash: { name: "紙灰", kind: "mat", sell: 4, desc: "紙灰鴉留下的灰。提醒大家：心意比燒多少更重要。" },
  feather: { name: "鴉羽", kind: "mat", sell: 6, desc: "黑色的羽毛。合成帽冠會用到。" },
  silkthread: { name: "織布線", kind: "mat", sell: 20, desc: "雅外奶奶織布機上的紅線。合成服裝會用到。" },
  brick: { name: "紅磚片", kind: "mat", sell: 6, desc: "老街屋牆上的紅磚碎片。" },
  bolt: { name: "鏽螺絲", kind: "mat", sell: 8, desc: "吊車掉下來的螺絲。" },
  order: { name: "撕下的拆除令", kind: "mat", sell: 20, desc: "撕下來的拆除令，背面可以寫老街的故事。" },
  straw: { name: "稻草束", kind: "mat", sell: 8, desc: "收割後的稻草，可以做斗笠、堆肥。" },
  calpage: { name: "日曆紙", kind: "mat", sell: 8, desc: "一張撕下的日曆，上面有農曆也有國曆。" },
  gnomon: { name: "晷針", kind: "mat", sell: 20, desc: "日晷上投出影子的那根針。影子會跟著太陽移動。" },
  candlewax: { name: "燭蠟", kind: "mat", sell: 10, desc: "點過的蠟燭留下的蠟。合成花燈會用到。" },
  redpaper: { name: "紅紙", kind: "mat", sell: 10, desc: "過年寫春聯用的紅紙。" },
  flag: { name: "小國旗", kind: "mat", sell: 12, desc: "國慶日插在街上的小旗子。" },
  gear: { name: "小齒輪", kind: "mat", sell: 14, desc: "停擺齒輪掉下來的零件。上了油還會轉。" },
  hourglass_m: { name: "時之砂", kind: "mat", sell: 30, desc: "沉默鐘擺裡流出來的砂。" },
 };
const KIND_NAME = { key: "重要物品", use: "回復道具", battle: "戰鬥道具", weapon: "武器", suit: "服裝", head: "頭部", acc: "飾品", batt: "其他", mat: "素材" };
const RANKS = [
  { pre: "", lv: 0, hp: 1, atk: 1, def: 1, spd: 1, exp: 1, gold: 1, drop: 0 },
  { pre: "強壯的", lv: 2, hp: 1.6, atk: 1.3, def: 1.25, spd: 1.1, exp: 1.8, gold: 1.6, drop: 0.25 },
  { pre: "兇暴的", lv: 4, hp: 2.5, atk: 1.55, def: 1.45, spd: 1.2, exp: 3, gold: 2.6, drop: 1, acts: 2 },
 ];
function rankedMonster(t, e) {
 const a = MONSTERS[t],
  s = RANKS[e || 0];
 return !e || a.boss || a.myth || a.residue
  ? a
  : Object.assign({}, a, {
     name: s.pre + a.name,
     lv: a.lv + s.lv,
     hp: Math.round(a.hp * s.hp),
     atk: Math.round(a.atk * s.atk),
     def: Math.round(a.def * s.def),
     spd: Math.round(a.spd * s.spd),
     exp: Math.round(a.exp * s.exp),
     gold: Math.round(a.gold * s.gold),
     acts: Math.max(a.acts || 1, s.acts || 1),
     drop: a.drop ? [a.drop[0], Math.min(1, a.drop[1] + s.drop)] : a.drop,
     rank: e,
    });
}
const SLOTS = [
  ["weapon", "武器"],
  ["suit", "服裝"],
  ["head", "頭部"],
  ["acc", "飾品"],
 ];
const SHOPS = {
  plaza: ["millet", "herbtea", "bell", "bamboo", "bellpen", "indigo", "talisman", "statuecharm", "headscarf"],
  street: ["millet", "herbtea", "photo", "bellpen", "indigo", "arcadecape", "talisman", "diamondband", "headscarf"],
  field: ["millet", "herbtea", "parasol", "compass", "strawhat", "weaverobe", "diamondband", "garland"],
  lantern: ["millet", "herbtea", "rabbitlamp", "lantern", "compass", "weaverobe", "garland", "lanternpendant"],
  city: ["millet", "herbtea", "rabbitlamp", "parasol", "weaverobe", "garland", "lanternpendant", "hourglass"],
 };
const RECIPES = [
  // 第一章 千願之島
  { id: "r_millet", sp: ["sp_m1a", "sp_m1b"], mats: { ash: 1 }, out: "millet", n: 3, repeat: 1, why: "少燒一點香、多分享一點心意：把省下來的力氣做成小米糕，分給不同信仰的鄰居。" },
  { id: "r_talisman", sp: ["sp_m1c", "sp_m1a"], mats: { ash: 2 }, out: "talisman", why: "土地公（福德正神）保佑家鄉平安；和不同信仰的鄰居互相祝福，就是一張平安符。" },
  { id: "r_bell", sp: ["sp_m1d", "sp_m1f"], mats: { ash: 1 }, out: "bell", n: 2, repeat: 1, why: "兩種祭典的祝福放進鈴鐺裡：不同的信仰，祈求的都是平安。" },
  { id: "r_weave", sp: ["sp_m1e", "sp_m1d"], mats: { silkthread: 2 }, out: "weaverobe", why: "泰雅族祖訓：男生學打獵、女生學織布；鄒族的戰祭團結族人。祖先的智慧織成一件長袍。" },
  // 第二章 簷下長街
  { id: "r_herbtea", sp: ["sp_m2e", "sp_m2c"], mats: { brick: 1 }, out: "herbtea", n: 3, repeat: 1, why: "山上的青草挑到老街的市集交換，前店後住的青草店把它煮成涼茶。" },
  { id: "r_photo", sp: ["sp_m2b", "sp_m2d"], mats: { order: 1 }, out: "photo", n: 2, repeat: 1, why: "撕下的拆除令背面，貼上廟口市集的老照片：老街是這樣發展起來的，值得保存。" },
  { id: "r_cape", sp: ["sp_m2a", "sp_m2c"], mats: { brick: 2, bolt: 1 }, out: "arcadecape", why: "騎樓替行人遮陽避雨，樓上和店後住著商家：把騎樓的心意做成披風。" },
  { id: "r_band", sp: ["sp_m2f", "sp_m1e"], mats: { silkthread: 1, brick: 1 }, out: "diamondband", why: "老街上有各種文化的店家；把祖先的菱形紋織進手環，在多元的街道上也認得出自己的文化。" },
  // 第三章 晨昏之田
  { id: "r_parasol", sp: ["sp_m3e", "sp_m3a"], mats: { calpage: 1 }, out: "parasol", n: 2, repeat: 1, why: "現代人照陽曆上班上學，作息不再只是日出而作；不管什麼時間出門，大太陽下都需要一把傘。" },
  { id: "r_strawhat", sp: ["sp_m3b", "sp_m3c"], mats: { straw: 2 }, out: "strawhat", why: "翻農民曆、跟著節氣插秧收割：下田的農人頭上總戴著一頂斗笠。" },
  { id: "r_feather", sp: ["sp_m1e", "sp_m3b"], mats: { feather: 2 }, out: "featherhat", why: "遵守祖訓、跟著季節生活：山林的智慧變成一頂羽冠。" },
  { id: "r_compass", sp: ["sp_m3c", "sp_m3d"], mats: { gnomon: 1, calpage: 1 }, out: "compass", why: "漢人的農民曆有二十四節氣，布農族有木刻畫曆：兩種安排作息的智慧，刻成一支羅盤筆。" },
  { id: "r_mooncake", sp: ["sp_m3f", "sp_m4f"], mats: { straw: 1, redpaper: 1 }, out: "mooncake", n: 2, repeat: 1, why: "放假的日子和家人團聚：週休讓生活更豐富，中秋節一起分享月餅。" },
  // 第四章 長夜無節
  { id: "r_zongzi", sp: ["sp_m4c", "sp_m4a"], mats: { straw: 1 }, out: "zongzi", n: 2, repeat: 1, why: "農閒時節大家聚在一起；端午節插艾草、划龍舟、包粽子。" },
  { id: "r_tangyuan", sp: ["sp_m4f", "sp_m4b"], mats: { redpaper: 1 }, out: "tangyuan", n: 2, repeat: 1, why: "除夕全家圍爐團圓，正月十五元宵節吃湯圓：圓圓的湯圓代表團圓。" },
  { id: "r_lamp", sp: ["sp_m4b", "sp_m4d"], mats: { candlewax: 1 }, out: "rabbitlamp", n: 2, repeat: 1, why: "元宵節的花燈，配上分清農曆和國曆的智慧，燈就不會掛錯日子。" },
  { id: "r_pendant", sp: ["sp_m4a", "sp_m4d"], mats: { candlewax: 1, redpaper: 1 }, out: "lanternpendant", why: "清明照國曆、端午中秋照農曆；農閒時節的每個節日，都值得點一盞小燈籠。" },
  { id: "r_garland", sp: ["sp_m4e", "sp_m1a"], mats: { feather: 1, silkthread: 1 }, out: "garland", why: "卑南族的大獵祭傳承狩獵技巧，也用花環表達尊敬；尊重不同族群，就把花環送給客人。" },
  { id: "r_coat", sp: ["sp_m4f", "sp_m4e"], mats: { redpaper: 2, silkthread: 1 }, out: "festcoat", why: "漢人的團圓和原住民族的祭典縫在同一件衣服上：每個節慶都值得尊重。" },
  // 第五章 四時之巔
  { id: "r_windkey", sp: ["sp_m5a", "sp_m5e"], mats: { gear: 2 }, out: "windkey", repeat: 1, why: "把節日依陽曆排好、分清楚是職業、宗教還是紀念的節日，停住的鐘就能重新上緊發條。" },
  { id: "r_hourglass", sp: ["sp_m5f", "sp_m5c"], mats: { hourglass_m: 1 }, out: "hourglass", why: "各行各業的節日、各種文化的節日一個接一個，時間的砂就不會停下來。" },
  { id: "r_quill", sp: ["sp_m5d", "sp_m3d"], mats: { gear: 1, calpage: 2 }, out: "quill", why: "不同的曆法記錄不同的時間：把它們都寫下來，就是四時羽筆。" },
  { id: "r_ring", sp: ["sp_m5b", "sp_m2f"], mats: { gear: 1, flag: 1 }, out: "seasonring", why: "欣賞不同文化的節日，世界才有四季。" },
 ];
// ---------- 大精靈進化：精靈 ＋ 打倒的精英怪 ----------
// 每打倒一次精英怪，就得到一隻「精英怪」當合成材料（精英怪之後回到那張地圖還會再出現，可以再挑戰）。
const ELITE_FUSE = {
  muteowl: [
   { sp: "sp_m1f", why: "封口梟吞掉的祭歌，被刺球精一顆一顆刺破放了出來：排灣族的五年祭又能迎接祖靈了。" },
   { sp: "sp_m1a", why: "封口梟不再封住別人的禱詞：聽見不同信仰的祈求，和鄰精的包容變得更大。" },
  ],
  dozer: [
   { sp: "sp_m2f", why: "推土犬胸口的拆除令換成了各國小吃的招牌：多元文化讓老街更熱鬧，不是更危險。" },
   { sp: "sp_m2a", why: "推土犬學會守在騎樓下替行人擋雨：騎樓是讓顧客和行人遮陽避雨的地方。" },
  ],
  sundial: [
   { sp: "sp_m3d", why: "停晷蟹的影子重新跟著太陽走，刻進布農族的木刻畫曆：播種、打獵都有自己的時間。" },
   { sp: "sp_m3b", why: "日晷的影子從春走到冬：插秧、施肥、收割，傳統農事配合四季變化。" },
  ],
  greymoon: [
   { sp: "sp_m4e", why: "灰月兔想起每個族群都有自己的祭典：卑南族的大獵祭傳承狩獵技巧。" },
   { sp: "sp_m4f", why: "灰月兔的月亮重新變圓：除夕圍爐、中秋賞月，節日讓家人團圓。" },
  ],
  pendulum: [
   { sp: "sp_m5c", why: "沉默鐘擺重新擺動，敲出耶誕鐘聲：認識受西方文化影響的宗教節日。" },
   { sp: "sp_m5b", why: "鐘擺擺向世界各地：參與不同文化的節日，欣賞並尊重多元文化。" },
  ],
 };
const BIG_OF = {};
Object.keys(ELITE_FUSE).forEach((el) => ELITE_FUSE[el].forEach((r) => (BIG_OF[r.sp] = Object.assign({ elite: el }, r))));
function bigSpirit(id) {
 const b = SPIRITS[id];
 if (!b) return b;
 const s = Object.assign({}, b, { name: "大" + b.name, big: 1, base: id });
 let plus = "";
 if (b.kind === "atk") ((s.pow = Math.round(b.pow * 1.6 * 100) / 100), (plus = "攻擊威力提升到 1.6 倍。"));
 else if (b.kind === "heal") ((s.pow = Math.min(0.9, Math.round(b.pow * 1.7 * 100) / 100)), (s.all = 1), (s.mpBonus = 8), (plus = "回復全隊更多體力，還會補 8 點心力。"));
 else if (b.kind === "mp") ((s.pow = Math.round(b.pow * 1.7)), (plus = "補充更多心力。"));
 else if (b.kind === "buff") ((s.turns = 5), (s.both = 1), (plus = "全隊攻擊和防禦一起提升 5 回合。"));
 else if (b.kind === "shield") ((s.guardBuff = 1), (plus = "擋下特殊攻擊，還讓全隊防禦提升 3 回合。"));
 s.desc = b.desc + "【大精靈】" + plus;
 return s;
}
function isBigSp(id) {
 return !!("undefined" != typeof G && G.state && G.state.bigSp && G.state.bigSp[id]);
}
function spiritOf(id) {
 return isBigSp(id) ? bigSpirit(id) : SPIRITS[id];
}
const BOSS_INFO = {
  statue: {
   weak: "信仰、真相",
   trait: "它用「噤聲結界」吃掉聲音：沒有「信仰」或「真相」屬性的攻擊，只剩 35% 威力。它還會射出噤聲光束。",
   atk: { el: "faith", label: "銅鈴筆、菱紋手環、花環或祈福鈴（帶信仰屬性）", items: ["bellpen", "diamondband", "garland", "bell"] },
   def: { guard: "beam", label: "石像護符或燈籠墜飾（光束傷害減半）", items: ["statuecharm", "lanternpendant", "festcoat"] },
  },
  giant: {
   weak: "老街、真相",
   trait: "它胸口貼著「拆除令」，每張拆除令都會替它回復體力，怪手重擊很痛。要用「老街」屬性撕掉拆除令。",
   atk: { el: "street", label: "老街舊照片（撕掉拆除令）", items: ["photo"] },
   def: { guard: "splash", label: "騎樓披風（怪手重擊傷害減半）", items: ["arcadecape"] },
  },
  beast: {
   weak: "自然、真相",
   trait: "它嘴裡的太陽放出「正午強光」，攻擊容易打偏，強光會打中全隊。用「自然」屬性的節氣之力驅散強光。",
   atk: { el: "nature", label: "節氣羅盤筆、山羽冠或油紙傘", items: ["compass", "featherhat", "parasol"] },
   def: { guard: "smoke", label: "斗笠（不會打偏、強光傷害減半）", items: ["strawhat"] },
  },
  shadow: {
   weak: "節慶、信仰",
   trait: "它把每一夜變成一樣的長夜：沒有「節慶」或「信仰」屬性的攻擊，只剩 35% 威力。",
   atk: { el: "fest", label: "提燈、燈籠墜飾或兔子燈（帶節慶屬性）", items: ["lantern", "lanternpendant", "rabbitlamp"] },
   def: { guard: "beam", label: "燈籠墜飾、節慶綵衣（光束傷害減半）", items: ["lanternpendant", "festcoat", "statuecharm"] },
  },
  ji: {
   weak: "真相、節慶、信仰",
   trait: "他用「停擺齒輪」讓時間倒流、回復體力，還會讓時間靜止。要用「真相」屬性卸下齒輪。",
   atk: { el: "truth", label: "四時羽筆、四季戒指或上弦發條", items: ["quill", "seasonring", "windkey"] },
   def: { guard: "shock", label: "時之砂漏或四季戒指（時間靜止傷害減半）", items: ["hourglass", "seasonring"] },
  },
 };
const EXP_FIX = {};
const BADGE_COUNT = 10;
const EXTRA_Q = [];
const LAB_Q = [];
const MORE_Q = [];
const BOSS_PHASE = {
  statue: {
   lines: [
    ["narr", "石像張開那道直線的嘴，把廣場上所有的聲音一口吸了進去，身體又長高了一截！", { shot: "impact", panels: [["statue"]], sfxText: "嗡——" }],
    ["wadan", "它越吃越大……只要有人在怪罪別人，它就長高。", { shot: "split", panels: [["wadan", "angry"], ["me", "surprised"]] }],
    ["me", "等一下。部落、小廟、教堂，大家到底在祈求什麼？", { shot: "close", panels: [["me", "think"]] }],
   ],
   q: {
    title: "【關鍵推理】石像靠吃「怪罪的聲音」長大。要怎樣才能讓它停下來？",
    opts: [
     { t: "讓大家說出自己在祈求什麼：原來都是平安、豐收、家人健康，彼此尊重就不再怪罪", ok: 1 },
     { t: "把廟、教堂和祭典全部禁止，就沒有人會吵架", ok: 0 },
     { t: "叫大家都改信同一種宗教", ok: 0 },
    ],
    explain: "現象：三邊的人互相怪罪，石像就長大。原因：大家不了解別人的信仰，以為彼此不同就是對立；其實不同的信仰大多都在祈求平安和豐收。結論：尊重與包容不同的信仰，大家才能好好相處。",
   },
   good: "知時大聲問出每一邊的心願：「平安」「豐收」「家人健康」——三個答案疊在一起，石像的結界裂開了！",
   c: "3-1:respect",
   effect: "curtain",
  },
  giant: {
   lines: [
    ["narr", "巨人把一張又一張拆除令貼上胸口，被打裂的鐵皮又合了起來！", { shot: "impact", panels: [["giant"]], sfxText: "喀啦喀啦！" }],
    ["yan", "它說舊街沒有用……可是騎樓下面每天都有人在吃飯、在吵架、在笑！", { shot: "close", panels: [["yan", "angry"]] }],
   ],
   q: {
    title: "【關鍵推理】巨人靠「拆除令」回復。要怎麼讓拆除令失效？",
    opts: [
     { t: "證明老街還有價值：整修保存房子，也讓新的商店、新的人住進來，老街就能活下去", ok: 1 },
     { t: "把老街全部拆掉蓋大樓，巨人就沒事做了", ok: 0 },
     { t: "把老街圍起來，誰都不准進去，永遠保持原樣", ok: 0 },
    ],
    explain: "現象：老街沒人去，就被當成沒用的舊東西。原因：交通改變、港口淤積，老街沒落了。結論：老街是家鄉的文化特色，要適當維護保存，也可以活化，讓新的生意和人一起住進來。",
   },
   good: "簷簷撐起長長的騎樓，老店、新住民的小吃店、廟口的攤子一起亮起燈！拆除令一張張從巨人胸口剝落！",
   c: "3-2:keep",
   effect: "fuel",
  },
  beast: {
   lines: [
    ["narr", "鐘獸咬緊嘴裡的太陽，正午的強光刺得每個人都睜不開眼！", { shot: "impact", panels: [["beast"]], sfxText: "嘰——！" }],
    ["li", "它說，時間只要一種就好。可是我一半是農曆，一半是陽曆……", { shot: "close", panels: [["li", "sad"]] }],
    ["me", "大家過日子，到底是看什麼在安排時間的？", { shot: "close", panels: [["me", "think"]] }],
   ],
   q: {
    title: "【關鍵推理】鐘獸要大家只剩「正午」。要怎麼讓太陽重新移動？",
    opts: [
     { t: "說出每一種時間：傳統依自然和農曆、布農族的木刻畫曆、達悟族的飛魚季、現代依陽曆和星期，每一種都有用", ok: 1 },
     { t: "所有人都改成只用陽曆，就不會亂了", ok: 0 },
     { t: "大家不要工作也不要休息，就不需要時間了", ok: 0 },
    ],
    explain: "現象：太陽不動，大家不知道什麼時候該做什麼。原因：傳統作息配合自然變化和農曆，原住民族也有自己的曆法；現代人多依陽曆和工作時間安排生活。結論：不同的時間安排方式各有用處，可以一起存在。",
   },
   good: "老農夫喊「春天整地」、達悟叔叔喊「二月招魚祭」、魯凱獵人喊「冬天上山」——每一聲都把太陽往西推了一點！",
   c: "4-1:nature",
   effect: "smoke",
  },
  shadow: {
   lines: [
    ["narr", "黑影張開斗篷，把所有燈籠的光都吞了進去。整條街，又回到一模一樣的夜晚。", { shot: "impact", panels: [["shadow"]], sfxText: "呼——" }],
    ["deng", "每一天都一樣……才不一樣！", { shot: "close", panels: [["deng", "angry"]] }],
   ],
   q: {
    title: "【關鍵推理】無節之影讓每一夜都一樣。要怎麼讓夜晚重新不一樣？",
    opts: [
     { t: "說出每個節慶的日子和意義：元宵賞燈、端午划龍舟、中秋團圓，還有豐年祭、大獵祭，每一個都不同", ok: 1 },
     { t: "把所有節日合成同一天，一次過完就好", ok: 0 },
     { t: "節慶太麻煩了，乾脆都不要過", ok: 0 },
    ],
    explain: "現象：沒有節慶，每一天都一樣。原因：漢人依農曆在農閒時過節，原住民族依季節和農事舉行祭典，每個節慶都有感恩、團圓、祈福的意義。結論：認識並尊重不同的節慶，生活才有節奏。",
   },
   good: "燈燈每念一個節日，就亮起一盞燈：兔子、飛魚、一串小米、一圈花環——長夜被照出了一道裂縫！",
   c: "4-2:mean",
   effect: "curtain",
  },
  ji: {
   lines: [
    ["narr", "寂鐘公舉起黃銅鑰匙，鐘塔裡所有的齒輪同時倒轉。剛剛打出的傷痕，一道道消失了！", { shot: "impact", panels: [["ji", "angry"]], sfxText: "喀——" }],
    ["ji", "不同的時間，只會帶來爭吵。只要一種時間，就再也不會有人受傷。", { shot: "close", panels: [["ji", "angry"]], tone: "dark" }],
    ["me", "……他其實是怕了。怕大家因為不一樣而吵架。", { shot: "close", panels: [["me", "think"]] }],
   ],
   q: {
    title: "【關鍵推理】寂鐘公想讓世界只剩一種時間。你要怎麼回答他？",
    opts: [
     { t: "不同的節日、不同的曆法都能一起存在：互相了解、尊重，日子才會豐富", ok: 1 },
     { t: "你說得對，只留下現代的節日就好", ok: 0 },
     { t: "只留下傳統的節慶，把現代節日都取消", ok: 0 },
    ],
    explain: "現象：只剩一種時間，世界變得安靜卻沒有生氣。原因：每個族群、每個時代都有自己的節慶和節日，它們代表不同的意義與記憶。結論：認識、尊重多元的節日文化，不同的時間就能一起轉動。",
   },
   good: "十六道光從歲時圖鑑飛出來，卡進四時鐘最外圈的空格——倒轉的齒輪停住，然後，開始往前走！",
   c: "4-3:world",
   effect: "fuel",
  },
 };


// ==== data/08_maps.js ====
const BLOCK = new Set("TWR~H^DMPCXLlBbonwvQprsg ".split(""));
const MAPS = (() => {
  function t(t, e, a) {
   return Array.from({ length: e }, () => Array(t).fill(a));
  }
  function e(t, e) {
   const a = t.length,
    s = t[0].length;
   for (let o = 0; o < s; o++) ((t[0][o] = e), (t[a - 1][o] = e));
   for (let o = 0; o < a; o++) ((t[o][0] = e), (t[o][s - 1] = e));
  }
  function a(t, e, a, s, o, n) {
   for (let i = a; i < a + o; i++) for (let a = e; a < e + s; a++) t[i] && void 0 !== t[i][a] && (t[i][a] = n);
  }
  function s(t, e, a) {
   for (let s = 0; s < e.length - 1; s++) {
    let [o, n] = e[s];
    const [i, r] = e[s + 1];
    for (; o !== i || n !== r;) ((t[n][o] = a), o !== i ? (o += Math.sign(i - o)) : (n += Math.sign(r - n)));
    t[n][o] = a;
   }
  }
  function o(t, e, a, s, o) {
   let n = s || 1;
   const i = () => ((n = (9301 * n + 49297) % 233280), n / 233280);
   for (let s = 1; s < t.length - 1; s++)
    for (let n = 1; n < t[0].length - 1; n++) o(t[s][n], n, s) && i() < a && (t[s][n] = e);
  }
  function n(t, e, a, s) {
   for (let o = -1; o <= 1; o++)
    for (let n = -1; n <= 1; n++) {
     const i = t[a + o];
     if (i && s.includes(i[e + n])) return !0;
    }
   return !1;
  }
  function i(t, e, s, o) {
   (a(t, e, s, o, 1, "^"), a(t, e, s + 1, o, 2, "H"));
  }
  const r = (t) => t.map((t) => t.join(""));
  const l = {};
  Object.assign(l, {
 "library": {
  "name": "學校圖書館",
  "theme": "library",
  "dark": 0,
  "music": "school",
  "bg": "library",
  "start": [
   3,
   7
  ],
  "ch": 0,
  "town": 1,
  "npcs": [
   {
    "id": "librarian",
    "x": 3,
    "y": 5,
    "art": "librarian",
    "talk": "librarian"
   }
  ],
  "objs": [
   {
    "id": "almanac",
    "x": 20,
    "y": 2,
    "type": "pickup",
    "glint": 1,
    "prop": "oldbook",
    "w": 0.62,
    "h": 0.68,
    "lift": 0.7,
    "back": 0.45
   }
  ],
  "spawns": [],
  "myths": [],
  "rows": [
   "WWWWWWWWWWWWWWWWWWWWWW",
   "WPPPPPPWDDDDWDDDDWDDDW",
   "WFFFFFFWFFFFWFFFFWFFFW",
   "WFDDFFFFFFFFFFFFFFFFFW",
   "WFDDFFFWDDDDWDDDDWFFFW",
   "WFFFFFFWFFFFWFFFFWFFFW",
   "WFXXXFFFFFFFFFFFFFFFFW",
   "WFFFFFFFFFFFFFFFFFFFFW",
   "WWWWWWWWWWWWWWWWWWWWWW"
  ]
 },
 "tribe": {
  "name": "千願之島・山上部落",
  "theme": "mountain",
  "music": "forest",
  "bg": "tribe",
  "start": [
   10,
   13
  ],
  "ch": 1,
  "warps": [
   {
    "x": 10,
    "y": 15,
    "to": "plaza",
    "tx": 12,
    "ty": 1
   }
  ],
  "signs": {
   "9,4": "小米田：收割後的小米要曬乾，祖靈祭時獻給祖靈。"
  },
  "npcs": [
   {
    "id": "grandma",
    "x": 7,
    "y": 5,
    "art": "grandma",
    "talk": "grandma"
   },
   {
    "id": "paiwan",
    "x": 16,
    "y": 4,
    "art": "paiwan",
    "talk": "paiwan"
   },
   {
    "id": "tsou",
    "x": 20,
    "y": 8,
    "art": "tsou",
    "talk": "tsou"
   }
  ],
  "objs": [
   {
    "id": "crystal",
    "x": 12,
    "y": 8,
    "type": "crystal"
   },
   {
    "id": "tribeIntro",
    "x": 10,
    "y": 13,
    "type": "trigger",
    "scene": "tribeIntro"
   }
  ],
  "spawns": [
   {
    "ids": [
     "blamefog",
     "blamefog",
     "ashcrow"
    ],
    "n": 5,
    "rect": [
     2,
     7,
     22,
     14
    ]
   }
  ],
  "myths": [
   {
    "id": "m1d",
    "x": 5,
    "y": 12
   },
   {
    "id": "m1e",
    "x": 18,
    "y": 12
   },
   {
    "id": "m1f",
    "x": 21,
    "y": 3
   }
  ],
  "elites": [
   {
    "id": "muteowl",
    "x": 2,
    "y": 12
   }
  ],
  "rows": [
   "TTTTTTTTTTTTTTTTTTTTTTTT",
   "T..SS.....RRRR.....SS..T",
   "T..SS..f..RRRR..f..SS..T",
   "T...,,,,,,,,,,,,,,,,...T",
   "T...,.....wwww....,....T",
   "TSS.,.O...wwww....,.SS.T",
   "TSS.,,,,,,,,,,,,,,,.SS.T",
   "T...,....T.....T..,....T",
   "T.T.,.......C..f..,..T.T",
   "T...,,,,,,,,,,,,,,,....T",
   "T.......f.,....T.......T",
   "TT.....T..,..........TTT",
   "T..T......,......T.....T",
   "T.........,.....f......T",
   "TT.....TT.,.TT......TT.T",
   "TTTTTTTTTT,TTTTTTTTTTTTT"
  ]
 },
 "plaza": {
  "name": "千願之島・山腳廣場",
  "theme": "meadow",
  "warm": 1,
  "music": "village",
  "bg": "plaza",
  "start": [
   12,
   1
  ],
  "ch": 1,
  "town": 1,
  "warps": [
   {
    "x": 12,
    "y": 0,
    "to": "tribe",
    "tx": 10,
    "ty": 14
   },
   {
    "x": 23,
    "y": 9,
    "to": "altar",
    "tx": 15,
    "ty": 21,
    "need": "altarOpen",
    "needMsg": "瓦旦：廣場東邊的小路通往石像的祭壇。先弄清楚部落、小廟、教堂大家各自在祈求什麼，再去吧。"
   }
  ],
  "signs": {},
  "npcs": [
   {
    "id": "temple",
    "x": 5,
    "y": 4,
    "art": "temple",
    "talk": "temple"
   },
   {
    "id": "pastor",
    "x": 17,
    "y": 4,
    "art": "pastor",
    "talk": "pastor"
   },
   {
    "id": "farmer",
    "x": 6,
    "y": 8,
    "art": "farmer",
    "talk": "farmer"
   },
   {
    "id": "tribeman",
    "x": 18,
    "y": 8,
    "art": "tribeman",
    "talk": "tribeman"
   },
   {
    "id": "churchlady",
    "x": 14,
    "y": 11,
    "art": "churchlady",
    "talk": "churchlady"
   },
   {
    "id": "shop",
    "x": 7,
    "y": 10,
    "art": "vendor",
    "talk": "shop:plaza",
    "dir": "down"
   }
  ],
  "objs": [
   {
    "id": "crystal",
    "x": 18,
    "y": 11,
    "type": "crystal"
   },
   {
    "id": "faithLab",
    "x": 9,
    "y": 11,
    "type": "station",
    "scene": "faithLab",
    "label": "信仰小研究所"
   },
   {
    "id": "plazaIntro",
    "x": 12,
    "y": 2,
    "type": "trigger",
    "scene": "plazaIntro"
   }
  ],
  "spawns": [],
  "myths": [
   {
    "id": "m1a",
    "x": 14,
    "y": 13
   },
   {
    "id": "m1b",
    "x": 2,
    "y": 8
   },
   {
    "id": "m1c",
    "x": 9,
    "y": 13
   }
  ],
  "rows": [
   "TTTTTTTTTTTT,TTTTTTTTTTT",
   "T...........,..........T",
   "T.###.......,.....###..T",
   "T.#Y#.......,.....#K#..T",
   "T...,,,,,,,,,,,,,,,,,..T",
   "T...,...====,====...,..T",
   "T.HH,...=.......=...,HHT",
   "T.HH,...=...q...=...,HHT",
   "T...,...=.......=...,..,",
   "T...,...====,====...,..,",
   "T...,,,,,,,,,,,,,,,,,..,",
   "T.U....X....,.....C....T",
   "Tvvvvvv.....,.....vvvvvT",
   "Tvvvvvv.....,.....vvvvvT",
   "Tvvvvvv..f..,..f..vvvvvT",
   "TTTTTTTTTTTTTTTTTTTTTTTT"
  ]
 },
 "harbor": {
  "name": "簷下長街・河港渡口",
  "theme": "harbor",
  "music": "port",
  "bg": "harbor",
  "start": [
   12,
   7
  ],
  "ch": 2,
  "warps": [
   {
    "x": 11,
    "y": 0,
    "to": "street",
    "tx": 11,
    "ty": 11
   }
  ],
  "signs": {
   "22,6": "渡口：大船進不來以後，只剩小渡船來來去去。"
  },
  "npcs": [
   {
    "id": "boatman",
    "x": 13,
    "y": 8,
    "art": "boatman",
    "talk": "boatman"
   }
  ],
  "objs": [
   {
    "id": "harborIntro",
    "x": 12,
    "y": 7,
    "type": "trigger",
    "scene": "harborIntro"
   }
  ],
  "spawns": [
   {
    "ids": [
     "wallfog",
     "wallfog",
     "crane"
    ],
    "n": 5,
    "rect": [
     2,
     1,
     23,
     7
    ]
   }
  ],
  "myths": [
   {
    "id": "m2b",
    "x": 3,
    "y": 6
   },
   {
    "id": "m2e",
    "x": 20,
    "y": 5
   },
   {
    "id": "m2f",
    "x": 15,
    "y": 2
   }
  ],
  "elites": [
   {
    "id": "dozer",
    "x": 22,
    "y": 2
   }
  ],
  "rows": [
   "TTTTTTTTTTT==TTTTTTTTTTTT",
   "T..T......,==,.......T..T",
   "T.........,==,..........T",
   "T..HH..,,,,==,,,,,..HH..T",
   "T..HH..,.........,..HH..T",
   "T......,..T...T..,......T",
   "T......,.........,....s.T",
   "T______,_________,______T",
   "T_____kkkk_____kkkk_____T",
   "T~~~~~kkkk~~J~~kkkk~~~~~T",
   "T~~~~~kkkk~~~~~kkkk~~~~~T",
   "T~~~~~~~~~~~~~~~~~~~~~~~T",
   "TTTTTTTTTTTTTTTTTTTTTTTTT"
  ]
 },
 "street": {
  "name": "簷下長街・老街",
  "theme": "oldtown",
  "warm": 1,
  "music": "city",
  "bg": "street",
  "start": [
   11,
   11
  ],
  "ch": 2,
  "town": 1,
  "warps": [
   {
    "x": 11,
    "y": 12,
    "to": "harbor",
    "tx": 11,
    "ty": 1
   },
   {
    "x": 25,
    "y": 2,
    "to": "demolish",
    "tx": 15,
    "ty": 1,
    "need": "demoOpen",
    "needMsg": "簷簷：街尾就是拆除工地……你們先多認識這條街：布莊、廟口、還有街上的人。"
   }
  ],
  "signs": {
   "22,5": "老街：前面做生意，後面和樓上住人。"
  },
  "npcs": [
   {
    "id": "yan",
    "x": 9,
    "y": 5,
    "art": "yan",
    "talk": "yanStreet",
    "flag": "!yanJoined"
   },
   {
    "id": "cloth",
    "x": 3,
    "y": 5,
    "art": "cloth",
    "talk": "cloth"
   },
   {
    "id": "craft",
    "x": 20,
    "y": 5,
    "art": "craft",
    "talk": "craft"
   },
   {
    "id": "soup",
    "x": 16,
    "y": 9,
    "art": "soup",
    "talk": "soup"
   },
   {
    "id": "basket",
    "x": 5,
    "y": 9,
    "art": "basket",
    "talk": "basket"
   },
   {
    "id": "shop",
    "x": 6,
    "y": 9,
    "art": "vendor",
    "talk": "shop:street",
    "dir": "up"
   }
  ],
  "objs": [
   {
    "id": "crystal",
    "x": 11,
    "y": 8,
    "type": "crystal"
   },
   {
    "id": "streetLab",
    "x": 4,
    "y": 7,
    "type": "station",
    "scene": "streetLab",
    "label": "老街時光機"
   },
   {
    "id": "streetIntro",
    "x": 11,
    "y": 11,
    "type": "trigger",
    "scene": "streetIntro"
   }
  ],
  "spawns": [],
  "myths": [
   {
    "id": "m2a",
    "x": 17,
    "y": 5
   },
   {
    "id": "m2c",
    "x": 21,
    "y": 10
   },
   {
    "id": "m2d",
    "x": 7,
    "y": 11
   }
  ],
  "rows": [
   "HHHHHHHHHHHHHHHHHHHHHHHHHH",
   "HAAAAAAAAA==AAAAAAAAAAAAAH",
   "H=========================",
   "H=========================",
   "HAAAAAAAAA==AAAAAAAAAAAAAH",
   "H.........==..........s..H",
   "H..T...###==###...T......H",
   "H......#Y#==#U#..........H",
   "H.....X====C========.....H",
   "H..........==............H",
   "H.ff..T....==.....T...ff.H",
   "H..........==............H",
   "HHHHHHHHHHH==HHHHHHHHHHHHH"
  ]
 },
 "field": {
  "name": "晨昏之田・稻浪埂",
  "theme": "noon",
  "music": "plain",
  "bg": "field",
  "start": [
   13,
   12
  ],
  "ch": 3,
  "town": 1,
  "warps": [
   {
    "x": 23,
    "y": 3,
    "to": "mount",
    "tx": 1,
    "ty": 3
   }
  ],
  "signs": {
   "21,10": "曆書屋：農民曆、日曆、月曆，什麼曆都有。"
  },
  "npcs": [
   {
    "id": "oldfarmer",
    "x": 9,
    "y": 7,
    "art": "oldfarmer",
    "talk": "oldfarmer"
   },
   {
    "id": "li",
    "x": 18,
    "y": 3,
    "art": "li",
    "talk": "liField",
    "flag": "!liJoined"
   },
   {
    "id": "teacher3",
    "x": 5,
    "y": 2,
    "art": "teacher",
    "talk": "teacher3"
   },
   {
    "id": "shop",
    "x": 3,
    "y": 11,
    "art": "vendor",
    "talk": "shop:field",
    "dir": "up"
   }
  ],
  "objs": [
   {
    "id": "crystal",
    "x": 1,
    "y": 10,
    "type": "crystal"
   },
   {
    "id": "fieldLab",
    "x": 8,
    "y": 10,
    "type": "station",
    "scene": "fieldLab",
    "label": "晨昏觀測站"
   },
   {
    "id": "fieldIntro",
    "x": 13,
    "y": 12,
    "type": "trigger",
    "scene": "fieldIntro"
   }
  ],
  "spawns": [],
  "myths": [
   {
    "id": "m3a",
    "x": 16,
    "y": 11
   },
   {
    "id": "m3b",
    "x": 12,
    "y": 5
   },
   {
    "id": "m3e",
    "x": 21,
    "y": 9
   }
  ],
  "rows": [
   "TTTTTTTTTTTTTTTTTTTTTTTT",
   "T..HH......,......HH...T",
   "T..HH......,......HH...T",
   "T..,,,,,,,,,,,,,,,,,,..,",
   "T..,.vvvvvv..wwwwww.,..,",
   "T..,.vvvvvv..wwwwww.,..,",
   "T..,.vvvvvv..wwwwww.,..T",
   "T..,,,,,,,,,,,,,,,,,,..T",
   "T..,.vvvvvv..vvvvvv.,..T",
   "T..,.vvvvvv..vvvvvv.,..T",
   "TC.X.........,.......s.T",
   "T....T...f...,...T.....T",
   "T.......T....,.........T",
   "TTTTTTTTTTTTT,TTTTTTTTTT"
  ]
 },
 "mount": {
  "name": "晨昏之田・山海之間",
  "theme": "seaside",
  "music": "home",
  "bg": "mount",
  "start": [
   1,
   3
  ],
  "ch": 3,
  "warps": [
   {
    "x": 0,
    "y": 3,
    "to": "field",
    "tx": 22,
    "ty": 3
   },
   {
    "x": 23,
    "y": 6,
    "to": "noontower",
    "tx": 15,
    "ty": 21,
    "need": "noonOpen",
    "needMsg": "小曆：正午鐘臺就在山上……要先修好我。去問山上的布農族長者、海邊的達悟族叔叔，還有路上的魯凱族獵人吧。"
   }
  ],
  "signs": {},
  "npcs": [
   {
    "id": "bunun",
    "x": 11,
    "y": 2,
    "art": "bunun",
    "talk": "bunun"
   },
   {
    "id": "rukai",
    "x": 19,
    "y": 5,
    "art": "rukai",
    "talk": "rukai"
   },
   {
    "id": "tao",
    "x": 17,
    "y": 9,
    "art": "tao",
    "talk": "tao"
   }
  ],
  "objs": [],
  "spawns": [
   {
    "ids": [
     "noonfog",
     "noonfog",
     "glaremoth"
    ],
    "n": 6,
    "rect": [
     2,
     3,
     22,
     11
    ]
   }
  ],
  "myths": [
   {
    "id": "m3c",
    "x": 5,
    "y": 8
   },
   {
    "id": "m3d",
    "x": 12,
    "y": 5
   },
   {
    "id": "m3f",
    "x": 21,
    "y": 8
   }
  ],
  "elites": [
   {
    "id": "sundial",
    "x": 3,
    "y": 10
   }
  ],
  "rows": [
   "RRRRRRRRRRRRRRRRRRRRRRRR",
   "R..TT....SS.....T...TTTR",
   "R..T.....SS..........T.R",
   ",,,,,,,,,,,,,,,,,,,,...R",
   "R.T....T......,....,...R",
   "R...f.........,..T.,..TR",
   "RT......T.....,....,....",
   "R.....,,,,,,,,,,,,,,...R",
   "R.....,...........T....R",
   "R_____,________________R",
   "R______________J___J___R",
   "R______________________R",
   "R~~~~~~~~~~~~~~~~~~~~~~R",
   "RRRRRRRRRRRRRRRRRRRRRRRR"
  ]
 },
 "lantern": {
  "name": "長夜無節・節慶大街",
  "theme": "night",
  "dark": 1,
  "warm": 1,
  "music": "volt",
  "bg": "lantern",
  "start": [
   14,
   11
  ],
  "ch": 4,
  "town": 1,
  "warps": [
   {
    "x": 11,
    "y": 0,
    "to": "museum",
    "tx": 10,
    "ty": 8
   }
  ],
  "signs": {
   "23,10": "節慶大街：燈籠一盞也沒亮。今天是什麼日子？"
  },
  "npcs": [
   {
    "id": "tangyuan",
    "x": 9,
    "y": 10,
    "art": "tangyuan",
    "talk": "tangyuan"
   },
   {
    "id": "deng",
    "x": 18,
    "y": 6,
    "art": "deng",
    "talk": "dengMeet",
    "flag": "!c4_deng"
   },
   {
    "id": "shop",
    "x": 8,
    "y": 11,
    "art": "vendor",
    "talk": "shop:lantern",
    "dir": "up"
   }
  ],
  "objs": [
   {
    "id": "crystal",
    "x": 15,
    "y": 10,
    "type": "crystal"
   },
   {
    "id": "lanternIntro",
    "x": 14,
    "y": 11,
    "type": "trigger",
    "scene": "lanternIntro"
   }
  ],
  "spawns": [
   {
    "ids": [
     "samefog",
     "samefog",
     "dimlantern"
    ],
    "n": 5,
    "rect": [
     1,
     4,
     25,
     8
    ]
   }
  ],
  "myths": [
   {
    "id": "m4a",
    "x": 4,
    "y": 11
   },
   {
    "id": "m4b",
    "x": 20,
    "y": 11
   },
   {
    "id": "m4c",
    "x": 24,
    "y": 1
   }
  ],
  "elites": [
   {
    "id": "greymoon",
    "x": 2,
    "y": 1
   }
  ],
  "rows": [
   "WWWWWWWWWWW==WWWWWWWWWWWWW",
   "W.........E==E...........W",
   "W.HHH..HHH....HHH..HHH...W",
   "W.HHH..HHH....HHH..HHH...W",
   "W.e..e...e..e...e..e...e.W",
   "W========================W",
   "W========================W",
   "W.e..e...e..e...e..e...e.W",
   "W.HHH..HHH....HHH..HHH...W",
   "W.HHH..HHH....HHH..HHH...W",
   "W.......X......C.......s.W",
   "W..T..........,.......T..W",
   "WWWWWWWWWWWWWW,WWWWWWWWWWW"
  ]
 },
 "museum": {
  "name": "長夜無節・祭典月曆館",
  "theme": "hall",
  "music": "memory",
  "bg": "museum",
  "start": [
   10,
   8
  ],
  "ch": 4,
  "town": 1,
  "warps": [
   {
    "x": 10,
    "y": 9,
    "to": "lantern",
    "tx": 11,
    "ty": 1
   },
   {
    "x": 21,
    "y": 3,
    "to": "nightmaze",
    "tx": 15,
    "ty": 1,
    "need": "nightOpen",
    "needMsg": "守館老奶奶：走廊深處還很暗。先把十六族的歲時壁畫都點亮吧。"
   }
  ],
  "npcs": [
   {
    "id": "keeper",
    "x": 3,
    "y": 7,
    "art": "keeper",
    "talk": "keeper"
   }
  ],
  "objs": [
   {
    "id": "mu_atayal",
    "x": 1,
    "y": 2,
    "type": "station",
    "scene": "mural_atayal",
    "label": "祭典壁畫"
   },
   {
    "id": "mu_paiwan",
    "x": 2,
    "y": 2,
    "type": "station",
    "scene": "mural_paiwan",
    "label": "祭典壁畫"
   },
   {
    "id": "mu_tsou",
    "x": 3,
    "y": 2,
    "type": "station",
    "scene": "mural_tsou",
    "label": "祭典壁畫"
   },
   {
    "id": "mu_tao",
    "x": 4,
    "y": 2,
    "type": "station",
    "scene": "mural_tao",
    "label": "祭典壁畫"
   },
   {
    "id": "mu_bunun",
    "x": 5,
    "y": 2,
    "type": "station",
    "scene": "mural_bunun",
    "label": "祭典壁畫"
   },
   {
    "id": "mu_rukai",
    "x": 6,
    "y": 2,
    "type": "station",
    "scene": "mural_rukai",
    "label": "祭典壁畫"
   },
   {
    "id": "mu_thao",
    "x": 7,
    "y": 2,
    "type": "station",
    "scene": "mural_thao",
    "label": "祭典壁畫"
   },
   {
    "id": "mu_amis",
    "x": 8,
    "y": 2,
    "type": "station",
    "scene": "mural_amis",
    "label": "祭典壁畫"
   },
   {
    "id": "mu_truku",
    "x": 9,
    "y": 2,
    "type": "station",
    "scene": "mural_truku",
    "label": "祭典壁畫"
   },
   {
    "id": "mu_puyuma",
    "x": 10,
    "y": 2,
    "type": "station",
    "scene": "mural_puyuma",
    "label": "祭典壁畫"
   },
   {
    "id": "mu_saisiyat",
    "x": 13,
    "y": 2,
    "type": "station",
    "scene": "mural_saisiyat",
    "label": "祭典壁畫"
   },
   {
    "id": "mu_kavalan",
    "x": 14,
    "y": 2,
    "type": "station",
    "scene": "mural_kavalan",
    "label": "祭典壁畫"
   },
   {
    "id": "mu_sakizaya",
    "x": 15,
    "y": 2,
    "type": "station",
    "scene": "mural_sakizaya",
    "label": "祭典壁畫"
   },
   {
    "id": "mu_seediq",
    "x": 16,
    "y": 2,
    "type": "station",
    "scene": "mural_seediq",
    "label": "祭典壁畫"
   },
   {
    "id": "mu_hla",
    "x": 17,
    "y": 2,
    "type": "station",
    "scene": "mural_hla",
    "label": "祭典壁畫"
   },
   {
    "id": "mu_kana",
    "x": 18,
    "y": 2,
    "type": "station",
    "scene": "mural_kana",
    "label": "祭典壁畫"
   },
   {
    "id": "festLab",
    "x": 5,
    "y": 8,
    "type": "station",
    "scene": "festLab",
    "label": "節慶時間輪"
   },
   {
    "id": "museumIntro",
    "x": 10,
    "y": 8,
    "type": "trigger",
    "scene": "museumIntro"
   }
  ],
  "spawns": [],
  "myths": [{"id": "m4d", "x": 7, "y": 5}, {"id": "m4e", "x": 16, "y": 5}, {"id": "m4f", "x": 16, "y": 8}],
  "rows": [
   "WWWWWWWWWWWWWWWWWWWWWW",
   "WPPPPPPPPPPWPPPPPPPPPW",
   "WGGGGGGGGGGWGGGGGGGGGW",
   "WGGGGGGGGGGGGGGGGGGGG.",
   "WGGGGGGGGGGWGGGGGGGGGW",
   "WGGGGGGGGGGWGGGGGGGGGW",
   "WWWWWWGGWWWWWWWWWWWWWW",
   "WGGGGGGGGGGGGGGGGGGGGW",
   "WGGGGGGGGGGGGGGGGGGGGW",
   "WWWWWWWWWWGGWWWWWWWWWW"
  ]
 },
 "city": {
  "name": "四時之巔・港城",
  "theme": "harborcity",
  "music": "city",
  "bg": "city",
  "start": [
   13,
   10
  ],
  "ch": 5,
  "town": 1,
  "warps": [
   {
    "x": 12,
    "y": 0,
    "to": "tower",
    "tx": 15,
    "ty": 21,
    "need": "towerOpen",
    "needMsg": "小曆：要先穿過這座城：職業街、紀念廣場、市集、還有地球日的海報，都去看看吧。"
   }
  ],
  "signs": {
   "24,9": "港城：十幾種語言寫成的招牌，紅綠燈停在黃燈。"
  },
  "npcs": [
   {
    "id": "teacher5",
    "x": 4,
    "y": 4,
    "art": "teacher",
    "talk": "teacher5"
   },
   {
    "id": "nurse",
    "x": 11,
    "y": 4,
    "art": "nurse",
    "talk": "nurse"
   },
   {
    "id": "police",
    "x": 16,
    "y": 4,
    "art": "police",
    "talk": "police"
   },
   {
    "id": "monument",
    "x": 12,
    "y": 6,
    "art": "monument",
    "talk": "monument"
   },
   {
    "id": "vendor5",
    "x": 6,
    "y": 9,
    "art": "foreign",
    "talk": "vendor5"
   },
   {
    "id": "kid",
    "x": 19,
    "y": 9,
    "art": "kid",
    "talk": "kid5"
   },
   {
    "id": "shop",
    "x": 16,
    "y": 10,
    "art": "vendor",
    "talk": "shop:city",
    "dir": "up"
   }
  ],
  "objs": [
   {
    "id": "crystal",
    "x": 11,
    "y": 9,
    "type": "crystal"
   },
   {
    "id": "dayLab",
    "x": 20,
    "y": 6,
    "type": "station",
    "scene": "dayLab",
    "label": "節日分類館"
   },
   {
    "id": "cityIntro",
    "x": 13,
    "y": 10,
    "type": "trigger",
    "scene": "cityIntro"
   }
  ],
  "spawns": [
   {
    "ids": [
     "forgetfog",
     "forgetfog",
     "stopgear"
    ],
    "n": 5,
    "rect": [
     2,
     3,
     24,
     7
    ]
   }
  ],
  "myths": [
   {
    "id": "m5a",
    "x": 3,
    "y": 10
   },
   {
    "id": "m5b",
    "x": 22,
    "y": 5
   },
   {
    "id": "m5c",
    "x": 8,
    "y": 6
   },
   {
    "id": "m5d",
    "x": 17,
    "y": 6
   },
   {
    "id": "m5e",
    "x": 24,
    "y": 10
   },
   {
    "id": "m5f",
    "x": 9,
    "y": 10
   }
  ],
  "elites": [
   {
    "id": "pendulum",
    "x": 24,
    "y": 6
   }
  ],
  "rows": [
   "HHHHHHHHHHHH==HHHHHHHHHHHH",
   "H.HHHH..HHHH==HHHH..HHHH.H",
   "H.HHHH..HHHH==HHHH..HHHH.H",
   "H========================H",
   "H=.......=........=.....=H",
   "H=.T.....=...q....=..T..=H",
   "H=.......=........=.....=H",
   "H========================H",
   "H.AAAA..AAAA==AAAA..AAAA.H",
   "H..........C==.X.......s.H",
   "H..T.......=====.....T...H",
   "H_________________________",
   "H~~~~~~~~~~~~~~~~~~~~~~~~H",
   "HHHHHHHHHHHHHHHHHHHHHHHHHH"
  ]
 }
});
  const c = (e, s) => {
   const i = (function (e, s, o, n, i, r, l) {
    let c = o;
    const d = () => ((c = (16807 * c) % 2147483647), (c - 1) / 2147483646),
     f = t(e, s, n),
     p = 1 | Math.floor(e / 2),
     h = [];
    for (let t = 7; t < s - 1; t += 2) for (let a = 1; a < e - 1; a += 2) h.push([a, t]);
    const m = new Set(),
     u = [[p, s - 2]];
    for (m.add(p + "," + (s - 2)), f[s - 2][p] = i; u.length;) {
     const [t, a] = u[u.length - 1],
      o = [
       [2, 0],
       [-2, 0],
       [0, 2],
       [0, -2],
      ]
       .map(([e, s]) => [t + e, a + s, e, s])
       .filter(([t, a]) => t > 0 && t < e - 1 && a > 6 && a < s - 1 && !m.has(t + "," + a));
     if (!o.length) {
      u.pop();
      continue;
     }
     const [n, r, l, c] = o[Math.floor(d() * o.length)];
     ((f[a + c / 2][t + l / 2] = i), (f[r][n] = i), m.add(n + "," + r), u.push([n, r]));
    }
    for (let t = 7; t < s - 1; t++)
     for (let a = 1; a < e - 1; a++)
      f[t][a] === n &&
       d() < l &&
       ((f[t][a - 1] === i && f[t][a + 1] === i) || (f[t - 1][a] === i && f[t + 1][a] === i)) &&
       (f[t][a] = i);
    (a(f, p - 5, 1, 11, 4, i),
     (f[5][p] = "g"),
     (f[6][p] = i),
     (f[7][p] = i),
     (f[s - 1][p] = i),
     a(f, p - 2, s - 3, 5, 2, i));
    const g = {},
     y = [[p, s - 2]];
    for (g[p + "," + (s - 2)] = 0; y.length;) {
     const [t, a] = y.shift();
     [
      [1, 0],
      [-1, 0],
      [0, 1],
      [0, -1],
     ].forEach(([o, n]) => {
      const r = t + o,
       l = a + n;
      l > 6 &&
       l < s - 1 &&
       r > 0 &&
       r < e - 1 &&
       f[l][r] === i &&
       null == g[r + "," + l] &&
       ((g[r + "," + l] = g[t + "," + a] + 1), y.push([r, l]));
     });
    }
    const b = h
      .filter(
       ([t, e]) =>
        f[e][t] === i &&
        e < s - 4 &&
        1 ===
         [
          [1, 0],
          [-1, 0],
          [0, 1],
          [0, -1],
         ].filter(([a, s]) => f[e + s][t + a] === i).length,
      )
      .sort((t, e) => g[e[0] + "," + e[1]] - g[t[0] + "," + t[1]]),
     w = [];
    for (const t of b)
     if ((w.every((a) => Math.abs(a[0] - t[0]) + Math.abs(a[1] - t[1]) > e / 3) && w.push(t), 3 === w.length)) break;
    return (
     w.forEach(([t, e]) => {
      f[e][t] = r;
     }),
     { m: f, cx: p, sw: w, gate: [p, 5] }
    );
   })(31, 23, s.seed, s.wall, s.floor, s.sw, s.loops || 0.07);
   s.deco && o(i.m, s.deco, 0.18, s.seed, (t, e, a) => t === s.wall && n(i.m, e, a, [s.floor]) && a > 5);
   const c = !!s.flip;
   let d = i.m;
   const f = i.sw.slice();
   let p = i.gate,
    h = [i.cx, 2],
    m = [
     [i.cx + 2, 21],
     [i.cx - 4, 2],
    ],
    u = [i.cx, 22];
   if (c) {
    d = d.slice().reverse();
    const t = (t) => [t[0], 22 - t[1]];
    (f.forEach((e, a) => {
     f[a] = t(e);
    }),
     (p = t(p)),
     (h = t(h)),
     (m = m.map(t)),
     (u = t(u)));
   }
   (m.forEach(([t, e]) => {
    d[e][t] = "C";
   }),
    (l[e] = Object.assign(
     {
      rows: r(d),
      start: [u[0], c ? 1 : 21],
      ranks: [35, 45, 20],
      seals: { from: s.sw, to: s.to, at: f, gates: [p], floor: s.floor, msg: s.msg, open: s.open, hint: s.hint },
      npcs: [],
      myths: [],
      spawns: [{ ids: s.mobs, n: 7, rect: [1, 7, 30, 20].map((t, e) => (c && e % 2 ? (1 === e ? 2 : 15) : t)) }],
      objs: [{ id: s.boss, x: h[0], y: h[1], type: "trigger", scene: s.boss }],
     },
     s.def,
    )));
  };
  c("altar", {"seed": 4242, "wall": "R", "floor": "G", "sw": "l", "to": "L", "boss": "boss1", "mobs": ["blamefog", "ashcrow", "blamefog"], "msg": "祈福燈亮了！不同的信仰，祈求的都是平安。", "open": "三盞祈福燈都亮了！祭壇的石門慢慢打開。", "hint": "石門被噤聲結界封住。找到迷宮裡三盞熄滅的「祈福燈」，走到燈旁點一下，把它們點亮。", "def": {"name": "噤聲祭壇", "lowWall": 0.6, "theme": "altar", "music": "cave", "bg": "altar", "ch": 1, "warps": [{"x": 15, "y": 22, "to": "plaza", "tx": 22, "ty": 9}]}});
  c("demolish", {"seed": 777, "wall": "H", "floor": "=", "sw": "l", "to": "L", "boss": "boss2", "mobs": ["wallfog", "crane", "wallfog"], "flip": 1, "msg": "老屋的燈重新亮了：有人住、有生意，老街就是活的。", "open": "三間老屋都亮起燈！拆除工地的鐵門被推開了。", "hint": "鐵門鎖著。找到工地裡三間「熄燈的老屋」，走到門前點一下，把燈點亮。", "def": {"name": "拆除工地", "lowWall": 1.0, "theme": "oldtown", "music": "mine", "bg": "demolish", "ch": 2, "warps": [{"x": 15, "y": 0, "to": "street", "tx": 24, "ty": 2}]}});
  c("noontower", {"seed": 9001, "wall": "R", "floor": ",", "sw": "l", "to": "L", "boss": "boss3", "mobs": ["noonfog", "glaremoth", "noonfog"], "msg": "日晷的影子動了一格！時間跟著太陽走。", "open": "三座日晷的影子都動了！鐘臺的門打開了。", "hint": "鐘臺的門卡在正午。找到迷宮裡三座「影子不動的日晷」，走到旁邊點一下，讓影子重新移動。", "def": {"name": "正午鐘臺", "lowWall": 0.7, "theme": "noon", "music": "twin", "bg": "noontower", "ch": 3, "warps": [{"x": 15, "y": 22, "to": "mount", "tx": 22, "ty": 6}]}});
  c("nightmaze", {"seed": 31337, "wall": "W", "floor": "G", "sw": "e", "to": "E", "boss": "boss4", "mobs": ["samefog", "dimlantern", "samefog"], "flip": 1, "msg": "一盞節慶燈籠亮了！每一個夜晚都可以不一樣。", "open": "三盞燈籠都亮了！長夜迴廊的盡頭，傳來燈燈的聲音。", "hint": "迴廊深處被長夜封住。找到三盞「熄滅的節慶燈籠」，走到旁邊點一下，把它們點亮；門前還有三道謎題門。", "def": {"name": "長夜迴廊", "lowWall": 1.0, "theme": "night", "dark": 1, "music": "cave", "bg": "nightmaze", "ch": 4, "warps": [{"x": 15, "y": 0, "to": "museum", "tx": 20, "ty": 3}]}});
  c("tower", {"seed": 2026, "wall": "W", "floor": "G", "sw": "l", "to": "L", "boss": "boss5", "mobs": ["forgetfog", "stopgear", "forgetfog"], "msg": "一座停住的鐘重新走了起來！滴答、滴答。", "open": "三座鐘都走起來了！通往鐘塔頂層的大門打開。", "hint": "頂層的門被停住的時間鎖住。找到塔裡三座「停住的鐘」，走到旁邊點一下，讓它們重新走動。", "def": {"name": "四時鐘塔", "lowWall": 1.0, "theme": "tower", "music": "finale", "bg": "tower", "ch": 5, "warps": [{"x": 15, "y": 22, "to": "city", "tx": 13, "ty": 1}]}});
  // 長夜迴廊：三道謎題門擺在首領前（燈燈被關在裡面）
  (() => {
   const t = l.nightmaze;
   const gx = t.objs[0].x, gy = t.objs[0].y;
   t.objs.push(
    { id: "p1", x: gx - 3, y: gy - 1, type: "station", scene: "puzzle1", label: "第一道謎題門" },
    { id: "p2", x: gx + 3, y: gy - 1, type: "station", scene: "puzzle2", label: "第二道謎題門" },
    { id: "p3", x: gx + 2, y: gy + 1, type: "station", scene: "puzzle3", label: "燈燈的籠子" },
   );
  })();
  window.MAPGEN = { blank: t, border: e, rect: a, line: s, scatter: o, near: n, house: i, S: r, lair: c };
  return l;
 })();


// ==== core/10_engine.js ====
// 戰鬥中怪物的實際高度（依三視圖重建的 3D 模型，寬胖的怪比較矮；狂暴時會放大）。
// 招式命中點、粒子、頭頂標籤都用它，不再用「預設大小 sz」猜高度。
let RAGE_TEX = null;
function FOE_H(f) {
  if (!f) return 1.6;
  const mh = f.m && f.m.userData && f.m.userData.mon && f.m.userData.mon.h;
  return (mh || 0.82 * (f.sz || 2)) * (f.g ? f.g.scale.y : 1);
}
const Post = (() => {
  let t,
   e,
   a,
   s,
   o,
   n,
   i,
   r,
   l = null,
   c = {};
  const d = {
    bloom: 0.8,
    tint: [1, 1, 1],
    sat: 1,
    focusY: 0.47,
    focusW: 0.13,
    blur: 1,
    vign: 0.42,
    flash: 0,
    flashColor: [1, 1, 1],
   },
   f = (t, e) =>
    new THREE.ShaderMaterial({
     vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",
     fragmentShader: t,
     uniforms: e,
     depthTest: !1,
     depthWrite: !1,
    });
  function p(t, e, a) {
   return new THREE.WebGLRenderTarget(Math.max(1, t), Math.max(1, e), {
    depthBuffer: !!a,
    minFilter: THREE.LinearFilter,
    magFilter: THREE.LinearFilter,
   });
  }
  function h(t, e) {
   ((r.material = t), l.setRenderTarget(e), l.render(n, i));
  }
  return {
   init: function (t) {
    ((l = t),
     (n = new THREE.Scene()),
     (i = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1)),
     (r = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), null)),
     (r.frustumCulled = !1),
     n.add(r),
     (c.copy = f("uniform sampler2D t; varying vec2 vUv; void main(){ gl_FragColor = texture2D(t, vUv); }", {
      t: { value: null },
     })),
     (c.blur = f(
      "uniform sampler2D t; uniform vec2 d; varying vec2 vUv;\n      void main(){ vec4 c = texture2D(t, vUv) * 0.227027;\n        c += (texture2D(t, vUv + d * 1.3846) + texture2D(t, vUv - d * 1.3846)) * 0.3162162;\n        c += (texture2D(t, vUv + d * 3.2308) + texture2D(t, vUv - d * 3.2308)) * 0.0702703; gl_FragColor = c; }",
      { t: { value: null }, d: { value: new THREE.Vector2() } },
     )),
     (c.thresh = f(
      "uniform sampler2D t; uniform float thr; varying vec2 vUv;\n      void main(){ vec3 c = texture2D(t, vUv).rgb; float l = max(c.r, max(c.g, c.b)); gl_FragColor = vec4(c * smoothstep(thr, thr + 0.25, l), 1.0); }",
      { t: { value: null }, thr: { value: 0.62 } },
     )),
     (c.comp = f(
      "uniform sampler2D tS; uniform sampler2D tB; uniform sampler2D tG; uniform float fy; uniform float fw; uniform float blurAmt; uniform float bloom;\n      uniform vec3 tint; uniform float sat; uniform float vign; uniform float time; uniform float flash; uniform vec3 flashC; varying vec2 vUv;\n      void main(){\n        vec3 s = texture2D(tS, vUv).rgb; vec3 b = texture2D(tB, vUv).rgb;\n        float k = smoothstep(fw, fw + 0.28, abs(vUv.y - fy)); k = k * k * blurAmt;\n        vec3 c = mix(s, b, k);\n        c += texture2D(tG, vUv).rgb * bloom;\n        c *= tint;\n        float l = dot(c, vec3(0.299, 0.587, 0.114)); c = mix(vec3(l), c, sat);\n        c = pow(max(c, 0.0), vec3(1.0 / 2.2));\n        c = (c - 0.5) * 1.06 + 0.5;\n        vec2 v = vUv - 0.5; c *= 1.0 - dot(v, v) * vign * 1.6;\n        float n = fract(sin(dot(vUv * (time + 1.0), vec2(12.9898, 78.233))) * 43758.5453); c += (n - 0.5) * 0.025;\n        c = mix(c, flashC, flash);\n        gl_FragColor = vec4(c, 1.0); }",
      {
       tS: { value: null },
       tB: { value: null },
       tG: { value: null },
       fy: { value: 0.47 },
       fw: { value: 0.13 },
       blurAmt: { value: 1 },
       bloom: { value: 0.8 },
       tint: { value: new THREE.Vector3(1, 1, 1) },
       sat: { value: 1 },
       vign: { value: 0.4 },
       time: { value: 0 },
       flash: { value: 0 },
       flashC: { value: new THREE.Vector3(1, 1, 1) },
      },
     )));
   },
   resize: function (n, i) {
    l &&
     ([t, e, a, s, o].forEach((t) => t && t.dispose()),
     (n = Math.round(n)),
     (i = Math.round(i)),
     (t = p(n, i, !0)),
     (e = p(n >> 1, i >> 1)),
     (a = p(n >> 1, i >> 1)),
     (s = p(n >> 2, i >> 2)),
     (o = p(n >> 2, i >> 2)));
   },
   render: function (n, i) {
    if (!1 === Settings.fx || !t) return (l.setRenderTarget(null), void l.render(n, i));
    (l.setRenderTarget(t), l.render(n, i), (c.copy.uniforms.t.value = t.texture), h(c.copy, e));
    const r = e.width,
     f = e.height;
    ((c.blur.uniforms.t.value = e.texture),
     c.blur.uniforms.d.value.set(1.4 / r, 0),
     h(c.blur, a),
     (c.blur.uniforms.t.value = a.texture),
     c.blur.uniforms.d.value.set(0, 1.4 / f),
     h(c.blur, e),
     (c.thresh.uniforms.t.value = e.texture),
     h(c.thresh, s));
    const p = s.width,
     m = s.height;
    for (let t = 0; t < 2; t++)
     ((c.blur.uniforms.t.value = s.texture),
      c.blur.uniforms.d.value.set((1 + 1.5 * t) / p, 0),
      h(c.blur, o),
      (c.blur.uniforms.t.value = o.texture),
      c.blur.uniforms.d.value.set(0, (1 + 1.5 * t) / m),
      h(c.blur, s));
    const u = c.comp.uniforms;
    ((u.tS.value = t.texture),
     (u.tB.value = e.texture),
     (u.tG.value = s.texture),
     (u.fy.value = d.focusY),
     (u.fw.value = d.focusW),
     (u.blurAmt.value = d.blur),
     (u.bloom.value = d.bloom),
     u.tint.value.set(...d.tint),
     (u.sat.value = d.sat),
     (u.vign.value = d.vign),
     (u.time.value = (performance.now() / 1e3) % 100),
     (u.flash.value = d.flash),
     u.flashC.value.set(...d.flashColor),
     h(c.comp, null));
   },
   params: d,
  };
 })();
const Engine = (() => {
  let t,
   e,
   a,
   s,
   o,
   n = null,
   i = null,
   r = 0,
   l = 0,
   c = 1,
   d = [],
   f = null,
   p = [],
   h = null,
   m = null,
   u = [],
   g = null,
   y = [],
   b = [],
   w = 0,
   k = !1,
   M = !0,
   x = 0,
   v = 0,
   L = 0,
   E = 0,
   T = null,
   S = { x: 0, z: 0 },
   C = 0,
   R = 0,
   H = 0;
  const P = {},
   j = { down: 0, right: 2, up: 4, left: 6 },
   O = [
    [0, 1],
    [1, 1],
    [1, 0],
    [1, -1],
    [0, -1],
    [-1, -1],
    [-1, 0],
    [-1, 1],
   ],
   I = (t, e) => (m && m[e] && void 0 !== m[e][t] ? m[e][t] : " "),
   q = {
    school: {
     dark: 1,
     sky: "#3a3e5c",
     hemi: ["#b9c0e8", "#3a3460", 0.62],
     sun: ["#c8d0ff", 0.55],
     fog: ["#3a3e5c", 15, 40],
     bloom: 0.35,
     tint: [0.98, 0.98, 1.06],
     sat: 1,
    },
    forest: {
     dark: 1,
     sky: "#2e4240",
     hemi: ["#b6d8d0", "#263a46", 0.7],
     sun: ["#c8dcff", 0.5],
     fog: ["#2e4240", 15, 40],
     bloom: 0.4,
     tint: [0.97, 1, 1.05],
     sat: 1,
     fireflies: 1,
    },
    village: {
     sky: "#8c7a76",
     hemi: ["#ffd2a8", "#6a4a5a", 0.72],
     sun: ["#ffb77e", 1.15],
     fog: ["#8c7a76", 20, 46],
     bloom: 0.3,
     tint: [1.06, 0.99, 0.93],
     sat: 1.05,
     fireflies: 1,
    },
    cave: {
     dark: 1,
     sky: "#3a3046",
     hemi: ["#c4b6e0", "#3a2a44", 0.62],
     sun: ["#b4acd8", 0.45],
     fog: ["#3a3046", 14, 36],
     bloom: 0.4,
     tint: [1, 0.97, 1.04],
     sat: 0.98,
     dust: 1,
    },
    plain: {
     sky: "#b4b0a0",
     hemi: ["#e6e2d4", "#7a6a58", 0.85],
     sun: ["#fff0da", 0.8],
     fog: ["#b4b0a0", 22, 50],
     bloom: 0.15,
     tint: [1, 0.99, 0.98],
     sat: 0.85,
    },
    city: {
     sky: "#cfd2b8",
     hemi: ["#f4f0e0", "#8a6a48", 0.85],
     sun: ["#fff0d6", 1.2],
     fog: ["#cfd2b8", 26, 56],
     bloom: 0.12,
     tint: [1.03, 1, 0.96],
     sat: 1.05,
    },
    mine: {
     dark: 1,
     sky: "#3e2e24",
     hemi: ["#e0c0a0", "#3e2a20", 0.6],
     sun: ["#e0b080", 0.45],
     fog: ["#3e2e24", 14, 36],
     bloom: 0.4,
     tint: [1.05, 0.98, 0.92],
     sat: 0.98,
     dust: 1,
    },
    port: {
     sky: "#9a9aa0",
     hemi: ["#d4d0d4", "#5a5260", 0.8],
     sun: ["#e8dcd0", 0.75],
     fog: ["#9a9aa0", 14, 40],
     bloom: 0.15,
     tint: [1, 0.98, 0.97],
     sat: 0.82,
     smoke: 1,
    },
    library: { sky: "#6b5a4a", hemi: ["#ffe6c4", "#5a4636", 0.78], sun: ["#ffd6a0", 0.75], fog: ["#6b5a4a", 18, 44], bloom: 0.35, tint: [1.06, 1, 0.92], sat: 1.02, dust: 1 },
    mountain: { sky: "#a9d3e8", hemi: ["#f2fbff", "#6e8a5a", 0.95], sun: ["#fff2d2", 1.15], fog: ["#cfe7f0", 24, 56], bloom: 0.22, tint: [1.02, 1.02, 0.98], sat: 1.12 },
    meadow: { sky: "#b5dcf0", hemi: ["#fffaf0", "#7a8a58", 0.95], sun: ["#fff0cc", 1.2], fog: ["#d6ecf4", 24, 56], bloom: 0.2, tint: [1.04, 1.01, 0.96], sat: 1.12 },
    altar: { dark: 1, sky: "#4a4a5a", hemi: ["#dcd6ee", "#3a3846", 0.7], sun: ["#c8c4e0", 0.5], fog: ["#4a4a5a", 14, 36], bloom: 0.4, tint: [1, 0.98, 1.04], sat: 0.95, dust: 1 },
    oldtown: { sky: "#f0d6a8", hemi: ["#fff1d8", "#8a5a40", 0.9], sun: ["#ffd9a0", 1.2], fog: ["#f4e2c2", 24, 56], bloom: 0.22, tint: [1.07, 1, 0.92], sat: 1.1 },
    harbor: { sky: "#a8d0e0", hemi: ["#f4fbff", "#6a7a7a", 0.9], sun: ["#fff4dc", 1.1], fog: ["#cfe4ec", 22, 54], bloom: 0.2, tint: [1, 1.01, 1.02], sat: 1.06 },
    noon: { sky: "#f4ecc0", hemi: ["#fffbe6", "#9a8a50", 1.05], sun: ["#fff6d0", 1.45], fog: ["#f6f0d0", 22, 54], bloom: 0.45, tint: [1.08, 1.04, 0.9], sat: 1.05 },
    seaside: { sky: "#9ed0ec", hemi: ["#f2fbff", "#6a8a6a", 0.95], sun: ["#fff2d6", 1.2], fog: ["#cce6f2", 24, 56], bloom: 0.22, tint: [1.01, 1.02, 1.01], sat: 1.12 },
    night: { dark: 1, sky: "#1e2846", hemi: ["#9fb0e0", "#2a2040", 0.6], sun: ["#aab8ff", 0.45], fog: ["#1e2846", 16, 42], bloom: 0.55, tint: [0.98, 0.98, 1.08], sat: 1.05, fireflies: 1 },
    hall: { sky: "#5a4a42", hemi: ["#ffe2c0", "#4a3a30", 0.8], sun: ["#ffd8a8", 0.8], fog: ["#5a4a42", 18, 44], bloom: 0.35, tint: [1.05, 1, 0.94], sat: 1.02 },
    harborcity: { sky: "#b8d8ea", hemi: ["#fbfdff", "#7a7a6a", 0.92], sun: ["#fff0d8", 1.15], fog: ["#d8e8f0", 26, 58], bloom: 0.18, tint: [1.02, 1.01, 0.99], sat: 1.04 },
    tower: { sky: "#cfc6e0", hemi: ["#f6f0ff", "#5a5070", 0.85], sun: ["#ffe8d0", 1], fog: ["#d8d0e8", 20, 50], bloom: 0.35, tint: [1.02, 1, 1.04], sat: 1 },
    pier: {
     sky: "#9a9aa0",
     hemi: ["#d4d0d4", "#5a5260", 0.8],
     sun: ["#e8dcd0", 0.75],
     fog: ["#9a9aa0", 14, 40],
     bloom: 0.15,
     tint: [1, 0.98, 0.97],
     sat: 0.82,
     smoke: 1,
    },
   };
  function _() {
   n &&
    ((c = Math.min(window.devicePixelRatio || 1, !1 === Settings.fx ? 1 : 1.5)),
    (r = window.innerWidth),
    (l = window.innerHeight),
    n.setPixelRatio(c),
    n.setSize(r, l, !1),
    (i.style.width = r + "px"),
    (i.style.height = l + "px"),
    (e.aspect = r / l),
    (e.fov = r / l < 1 ? 40 : 28),
    e.updateProjectionMatrix(),
    Post.resize(r * c, l * c));
  }
  const D = {};
  function B(t) {
   if (!t) return;
   const e = new Set();
   t.traverse((t) => {
    (t.geometry && !t.geometry.userData.keep && !e.has(t.geometry) && (e.add(t.geometry), t.geometry.dispose()),
     t.shadow && t.shadow.map && (t.shadow.map.dispose(), (t.shadow.map = null)),
     [].concat(t.material || [], t.customDepthMaterial || []).forEach((t) => {
      e.has(t) ||
       (e.add(t),
       ["map", "emissiveMap", "alphaMap"].forEach((a) => {
        const s = t[a];
        !s || s.userData.keep || e.has(s) || (e.add(s), s.dispose());
       }),
       t.userData.keep || t.dispose());
     }));
   });
  }
  function z(t, e) {
   if (e && D[e]) return D[e];
   const a = new THREE.CanvasTexture(t);
   return (
    (a.magFilter = THREE.LinearFilter),
    (a.minFilter = THREE.LinearMipmapLinearFilter),
    (a.generateMipmaps = !0),
    (a.anisotropy = n ? Math.min(8, n.capabilities.getMaxAnisotropy()) : 1),
    (a.encoding = THREE.sRGBEncoding),
    e && ((D[e] = a), (a.userData.keep = 1)),
    a
   );
  }
  let A = null;
  function Z() {
   return (A || ((A = new THREE.MeshLambertMaterial({ map: z(Tiles.atlas, "atlas") })), (A.userData.keep = 1)), A);
  }
  const N = {};
  function Q(t, e) {
   const a = t + JSON.stringify(e || {});
   if (N[a]) return N[a];
   const s = z(Tiles.PROPS[t](), "p_" + t),
    o =
     e && e.add
      ? new THREE.MeshBasicMaterial({
         map: s,
         transparent: !0,
         depthWrite: !1,
         blending: THREE.AdditiveBlending,
         color: e.color || 16777215,
         fog: !1,
        })
      : e && e.basic
        ? new THREE.MeshBasicMaterial({ map: s, transparent: !0, depthWrite: !1, opacity: e.opacity || 1 })
        : new THREE.MeshLambertMaterial({
           map: s,
           alphaTest: 0.5,
           side: THREE.DoubleSide,
           emissive: e && e.emissive ? new THREE.Color(e.emissive) : new THREE.Color(0),
           emissiveMap: e && e.emissive ? s : null,
          });
   return ((o.userData.keep = 1), (N[a] = o), o);
  }
  function V(t) {
   return new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, map: t, alphaTest: 0.5 });
  }
  function F() {
   ((this.p = []), (this.n = []), (this.u = []));
  }
  function W(t, e, a, s, o, n, i, r) {
   const l = e,
    c = e + 1,
    d = a,
    f = a + 1,
    p = (r = r || 0) + s;
   t.quad([l, p, f], [c, p, f], [c, p, d], [l, p, d], Tiles.uv(o), [0, 1, 0]);
   const h = Tiles.uv(i || n),
    m = Tiles.uv(n);
   if (
    (t.quad(
     [l, r, f],
     [c, r, f],
     [c, p, f],
     [l, p, f],
     s <= 1
      ? ((t) => {
         const [e, a, s, o] = h;
         return [e, a + 0 * (o - a), s, a + (o - a) * Math.min(1, t)];
        })(s)
      : h,
     [0, 0, 1],
    ),
    s > 1)
   )
    for (let e = 1; e < Math.ceil(s); e++) {
     const a = r + e,
      s = Math.min(p, a + 1);
     t.quad([l, a, f + 5e-4], [c, a, f + 5e-4], [c, s, f + 5e-4], [l, s, f + 5e-4], Tiles.uv(n), [0, 0, 1]);
    }
   (t.quad([c, r, f], [c, r, d], [c, p, d], [c, p, f], m, [1, 0, 0]),
    t.quad([l, r, d], [l, r, f], [l, p, f], [l, p, d], m, [-1, 0, 0]),
    t.quad([c, r, d], [l, r, d], [l, p, d], [c, p, d], m, [0, 0, -1]));
  }
  function K(t, e, a, s, o, n, i) {
   const r = e,
    l = e + 1,
    c = a,
    d = a + 1;
   t.quad([r, s, d], [l, s, d], [l, o, c], [r, o, c], Tiles.uv(n), [0, 0.8, 0.6]);
   const f = Tiles.uv(i);
   (t.quad([l, 0, d], [l, 0, c], [l, o, c], [l, s, d], f, [1, 0, 0]),
    t.quad([r, 0, c], [r, 0, d], [r, s, d], [r, o, c], f, [-1, 0, 0]),
    t.quad([r, 0, d], [l, 0, d], [l, s, d], [r, s, d], f, [0, 0, 1]));
  }
  ((F.prototype.quad = function (t, e, a, s, o, n) {
   const [i, r, l, c] = o,
    d = this.p,
    f = this.n,
    p = this.u;
   [
    [t, i, r],
    [e, l, r],
    [a, l, c],
    [t, i, r],
    [a, l, c],
    [s, i, c],
   ].forEach(([t, e, a]) => {
    (d.push(t[0], t[1], t[2]), f.push(n[0], n[1], n[2]), p.push(e, a));
   });
  }),
   (F.prototype.mesh = function (t) {
    const e = new THREE.BufferGeometry();
    return (
     e.setAttribute("position", new THREE.Float32BufferAttribute(this.p, 3)),
     e.setAttribute("normal", new THREE.Float32BufferAttribute(this.n, 3)),
     e.setAttribute("uv", new THREE.Float32BufferAttribute(this.u, 2)),
     new THREE.Mesh(e, t)
    );
   }));
  const Y = new Set(["tree", "dtree"]);
  U.p3 = {};
  function U(t, e, a, s, o, n, i) {
   if (window.Props3D && Props3D.has(e)) {
    (U.p3[e] || (U.p3[e] = [])).push([a + 0.5, s + 0.5, o, n, i || 0]);
    return;
   }
   const r = t[e] || (t[e] = new F()),
    l = a + 0.5,
    c = i || 0;
   if (Y.has(e)) {
    const t = 0.48 * o,
     e = s + 0.5;
    return void [
     [1, 1],
     [1, -1],
    ].forEach(([a, s]) => {
     const o = 0.7071 * t * a,
      i = 0.7071 * t * s;
     r.quad(
      [l - o, c, e - i],
      [l + o, c, e + i],
      [l + o, c + n, e + i],
      [l - o, c + n, e - i],
      [0, 0, 1, 1],
      [0, 0.3, 1],
     );
    });
   }
   const d = 0.18 * n;
   r.quad(
    [l - o / 2, c, s + 0.5],
    [l + o / 2, c, s + 0.5],
    [l + o / 2, c + n, s + 0.5 - d],
    [l - o / 2, c + n, s + 0.5 - d],
    [0, 0, 1, 1],
    [0, 0.3, 1],
   );
  }
  const THEME_BASE = { library: "school", hall: "school", tower: "school", altar: "cave", mountain: "village", meadow: "village", oldtown: "city", harbor: "port", harborcity: "city", noon: "plain", seaside: "plain", night: "village" };
  const X = () => { const t = (MAPS[G.state.map] || {}).theme || G.state.map; return THEME_BASE[t] || t; };
  function J(t, e, a) {
   const s = X();
   return "." === t || (BLOCK.has(t) && !"~".includes(t))
    ? "school" === s
      ? "stonef"
      : "cave" === s || "mine" === s
        ? "cave"
        : "pier" === s
          ? "pier"
          : "forest" === s
            ? "dgrass" + ((7 * e + 3 * a) % 2)
            : "w" === t || "v" === t
              ? "soil"
              : "grass" + ((13 * e + 7 * a) % 4)
    : { ",": "dirt", "=": "road", h: "shgrass", f: "flowers", F: "wood", G: "stonef", c: "cave", k: "pier", _: "sand" }[t] ||
       "grass0";
  }
  function tt(t, e) {
   let a = (function (t) {
    t = t || [55, 33, 12];
    const e = Math.random() * (t[0] + t[1] + t[2]);
    return e < t[0] ? 0 : e < t[0] + t[1] ? 1 : 2;
   })(e);
   const s = MONSTERS[t];
   return (s && G.partyLevel && G.partyLevel() >= s.lv + 4 && a < 2 && Math.random() < 0.5 && a++, a);
  }
  function et(t, e, a, s) {
   return Object.assign({ kind: "mon", id: t, x: e, y: a, px: e, pz: a, dir: 0, solid: 1, cd: 0, mv: 1 }, s || {});
  }
  function at() {
   const t = G.dueResidues ? G.dueResidues() : [];
   (u
    .filter((t) => t.residue)
    .forEach((t) => {
     ((t.gone = 1), ft(t));
    }),
    h &&
     !h.town &&
     t.length &&
     t.slice(0, 2).forEach((t) => {
      for (let e = 0; e < 60; e++) {
       const e = g.x + rnd(9) - 4,
        a = g.y + rnd(9) - 4;
       if (kt(e, a) && Math.abs(e - g.x) + Math.abs(a - g.y) > 2) {
        const s = et("residue", e, a, { residue: 1, qid: t, home: [e, a] });
        (u.push(s), n && mt(s));
        break;
       }
      }
     }));
  }
  function st() {
   (f && (t.remove(f), B(f)), (f = new THREE.Group()), (p = []));
   const mapGrp = f;
   const e = $("#warpTags");
   e && (e.innerHTML = "");
   const s = new F(),
    o = new F(),
    n = {},
    seenS = new Set(),
    seenA = new Set(),
    i = m.length,
    r = m[0].length,
    l = X(),
    c = "school" === l ? 1.5 : 1.3,
    d = (h.warps || []).map((t) => {
     const e = 0 === t.y ? -1 : t.y === i - 1 ? 1 : 0,
      a = e ? 0 : 0 === t.x ? -1 : t.x === r - 1 ? 1 : 0,
      s =
       t.kind ||
       {
        cave: "caveMouth",
        mine: "caveMouth",
        city: "stoneGate",
        port: "stoneGate",
        pier: "dock",
        cavedeep: "caveMouth",
        minedeep: "caveMouth",
        fogpier: "dock",
       }[t.to] ||
       "woodGate";
     return Object.assign({}, t, { nx: a, nz: a || e ? e : 1, kind: s, locked: !(!t.need || G.state.flags[t.need]) });
    }),
    u = (t, e) => d.some((a) => Math.abs(t - (a.x + a.nx)) <= 2 && Math.abs(e - (a.y + a.nz)) <= 2);
   for (let t = -3; t < i + 3; t++)
    for (let e = -4; e < r + 4; e++) {
     const a = t >= 0 && e >= 0 && t < i && e < r,
      d = a ? m[t][e] : "OUT";
     if (!a) {
      const a =
       "school" === l
        ? "walltop"
        : "cave" === l || "mine" === l
          ? "rock"
          : "pier" === l || "port" === l
            ? "water"
            : "forest" === l
              ? "dgrass0"
              : "grass1";
      if ((s.quad([e, 0, t + 1], [e + 1, 0, t + 1], [e + 1, 0, t], [e, 0, t], Tiles.uv(a), [0, 1, 0]), u(e, t)))
       continue;
      "forest" === l || "plain" === l || "village" === l
       ? (31 * e + 17 * t) % 3 == 0 && U(n, "forest" === l ? "dtree" : "tree", e, t, 1.8, 2.6)
       : "cave" === l || "mine" === l
         ? W(o, e, t, 1.4, "rock", "rock")
         : "school" === l && W(o, e, t, c, "walltop", "wall");
      continue;
     }
     "~" === d
      ? p.push({ water: 1, x: e, y: t })
      : s.quad([e, 0, t + 1], [e + 1, 0, t + 1], [e + 1, 0, t], [e, 0, t], Tiles.uv(J(d, e, t)), [0, 1, 0]);
     const f = t === i - 1;
     switch (d) {
      case "T":
       U(n, "forest" === l || "cave" === l ? "dtree" : "tree", e, t, 1.5, 2.15);
       break;
      case "W":
       W(o, e, t, f ? 0.35 : c, "school" === l ? "walltop" : "stone", "school" === l ? "wall" : "stone");
       break;
      case "R":
       W(o, e, t, f ? 0.4 : h.lowWall || 1.1, "rock", "rock");
       break;
      case "H":
       W(o, e, t, 1.4, h.warm ? "roof2" : "roof", "hwall", (5 * e + t) % 3 == 0 ? "hdoor" : "hwin");
       break;
      case "^":
       (K(o, e, t, 1.4, 2.3, h.warm ? "roof2" : "roof", "hwall"),
        (7 * e) % 5 == 0 && U(n, "chimney", e, t, 0.35, 0.9, 1.9));
       break;
      case "D":
       "library" === h.theme ? U(n, "bookshelf", e, t, 1.05, 1.75) : W(o, e, t, 0.55, "desk", "desk");
       break;
      case "X":
       W(o, e, t, 0.8, "counter", "counter");
       break;
      case "P":
       W(o, e, t, c, "walltop", "wall", "mural");
       break;
      case "p":
       (W(o, e, t, 1.8, "plant", "plant"),
        (e + t) % 3 == 0 && (U(n, "chimney", e, t, 0.4, 1.4, 1.8), p.push({ smokeStack: 1, x: e, y: t })));
       break;
      case "o":
       W(o, e, t, 0.45, "coal", "coal");
       break;
      case "g":
       U(n, "gate", e, t, 1, 1.9);
       break;
      case "n":
       U(n, "fence", e, t, 1, 0.85);
       break;
      case "w":
       U(n, "wcrop", e, t, 0.95, 0.9);
       break;
      case "v":
       U(n, "gcrop", e, t, 0.95, 1);
       break;
      case "s":
       U(n, "sign", e, t, 0.8, 0.95);
       break;
      case "r":
       U(n, "recycle", e, t, 0.8, 0.95);
       break;
      case "M":
       (U(n, "mirror", e, t, 0.95, 1.8), p.push({ light: 1, x: e, y: t, color: 12576511, i: 0.6, d: 3 }));
       break;
      case "Q":
       (U(n, "mill", e, t, 0.8, 1.9), p.push({ mill: 1, x: e, y: t }));
       break;
      case "C":
       p.push({ crystal: 1, x: e, y: t });
       break;
      case "L":
       (U(n, "lampOn", e, t, 0.5, 1.6),
        p.push({ light: 1, x: e, y: t, color: 16773280, i: 1.4, d: 5, h: 1.45, glow: 1 }));
       break;
      case "l":
       U(n, "lampOff", e, t, 0.5, 1.6);
       break;
      case "B":
       (U(n, "pileOn", e, t, 1, 1.05), p.push({ fire: 1, x: e, y: t }));
       break;
      case "b":
       U(n, "pileOff", e, t, 1, 1.05);
       break;
      case "Y":
       if (window.Models3D && Models3D.hasBldg("temple")) {
        const b = Models3D.buildBldg("temple", 2.7);
        b && (b.position.set(e + 0.5, 0, t + 0.5), mapGrp.add(b));
       } else {
        U(n, "temple", e, t, 3.4, 2.6);
       }
       break;
      case "K":
       if (window.Models3D && Models3D.hasBldg("church")) {
        const b = Models3D.buildBldg("church", 2.5);
        b && (b.position.set(e + 0.5, 0, t + 0.5), mapGrp.add(b));
       } else {
        U(n, "church", e, t, 2.8, 3.2);
       }
       break;
      case "U":
       U(n, "shrine", e, t, 1.5, 1.5);
       break;
      case "O":
       U(n, "loom", e, t, 1.2, 1.05);
       break;
      case "J":
       U(n, "boat", e, t, 2.4, 1.05);
       break;
      case "A":
       if (window.Models3D && Models3D.hasBldg("qilou")) {
        if (!seenA.has(e + "," + t)) {
         let x1 = e;
         for (; x1 + 1 < r && "A" === m[t][x1 + 1] && !seenA.has(x1 + 1 + "," + t);) x1++;
         for (let x = e; x <= x1; x++) seenA.add(x + "," + t);
         let cur = e;
         for (; cur <= x1;) {
          const rem = x1 - cur + 1,
           seg = 3 === rem ? 3 : Math.min(2, rem),
           b = Models3D.buildBldg("qilou", seg - 0.06);
          if (b) {
           const bx = new THREE.Box3().setFromObject(b),
            bz = Math.max(0.2, bx.max.z - bx.min.z);
           if (bz > 1.35) b.scale.z *= 1.35 / bz;
           b.position.set(cur + seg / 2, 0, t + 0.45);
           mapGrp.add(b);
          }
          cur += seg;
         }
        }
       } else {
        W(o, e, t, f ? 0.4 : 2.1, h.warm ? "roof" : "roof2", "hwall", (5 * e + t) % 2 == 0 ? "hdoor" : "hwin");
       }
       break;
      case "E":
       (U(n, "lanternR", e, t, 0.55, 1.2, 0.5), p.push({ light: 1, x: e, y: t, color: 16752762, i: 1.3, d: 4.5, h: 1.2, glow: 1 }));
       break;
      case "e":
       U(n, "lanternRoff", e, t, 0.55, 1.2, 0.5);
       break;
      case "Z":
       if (window.Models3D && Models3D.hasBldg("clock")) {
        const b = Models3D.buildBldg("clock", 2.4);
        b && (b.position.set(e + 0.5, 0, t + 0.5), mapGrp.add(b));
       } else {
        U(n, "clock", e, t, 1.3, 2.6);
       }
       break;
      case "S":
       if (window.Models3D && Models3D.hasBldg("atayal")) {
        if (!seenS.has(e + "," + t)) {
         const qS = [[e, t]];
         seenS.add(e + "," + t);
         let minX = e, maxX = e, minY = t, maxY = t;
         for (; qS.length;) {
          const [cx, cy] = qS.shift();
          minX = Math.min(minX, cx); maxX = Math.max(maxX, cx);
          minY = Math.min(minY, cy); maxY = Math.max(maxY, cy);
          [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dy]) => {
           const nx = cx + dx, ny = cy + dy;
           nx >= 0 && nx < r && ny >= 0 && ny < i && "S" === m[ny][nx] && !seenS.has(nx + "," + ny) &&
            (seenS.add(nx + "," + ny), qS.push([nx, ny]));
          });
         }
         const cw = maxX - minX + 1,
          b = Models3D.buildBldg("atayal", cw + 0.25);
         b && (b.position.set((minX + maxX + 1) / 2, 0, (minY + maxY + 1) / 2), mapGrp.add(b));
        }
       } else {
        U(n, "slate", e, t, 1.7, 1.4);
       }
       break;
      case "q":
       if ("plaza" === G.state.map && window.Models3D && Models3D.hasMon("statue")) {
        const b = MonModel.build("statue", 2.1);
        b && (b.position.set(e + 0.5, 0, t + 0.5), mapGrp.add(b));
       } else {
        U(n, "statue", e, t, 1.1, 1.9);
       }
       break;
      default:
       ("." !== d && "f" !== d) ||
        h.town ||
        "plain" === l ||
        (37 * e + 11 * t) % 23 != 0 ||
        U(n, "bush", e, t, 0.7, 0.5);
     }
    }
   (d.forEach((t) => {
    const e = t.x + t.nx,
     a = t.y + t.nz;
    if (1 === t.nz) "dock" === t.kind ? U(n, "dock", e, a, 2.6, 1.5) : U(n, "signpost", t.x + 1, t.y, 0.75, 1.2);
    else {
     const s = "caveMouth" === t.kind ? [3.2, 2.7] : "dock" === t.kind ? [2.6, 1.8] : [2.9, 2.9];
     (U(n, t.kind, e, a, s[0], s[1]), U(n, "signpost", t.x + (t.nx ? 0 : 1.4), t.y + (t.nx ? 1.2 : 0), 0.7, 1.1));
    }
    const s = t.locked ? 16747114 : 16769658,
     o = new THREE.Mesh(
      new THREE.RingGeometry(0.26, 0.44, 28),
      new THREE.MeshBasicMaterial({
       color: s,
       transparent: !0,
       opacity: 0.85,
       depthWrite: !1,
       blending: THREE.AdditiveBlending,
       fog: !1,
      }),
     );
    ((o.rotation.x = -Math.PI / 2), o.position.set(t.x + 0.5, 0.04, t.y + 0.5), f.add(o));
    const i = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 2.4), Q("ray", { add: 1, color: s }));
    (i.position.set(t.x + 0.5, 1.2, t.y + 0.5), f.add(i));
    const r = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.46), Q("arrow", { basic: 1 }));
    (r.position.set(t.x + 0.5, 1.55, t.y + 0.55),
     (r.rotation.z = -1 === t.nz ? 0 : 1 === t.nz ? Math.PI : 1 === t.nx ? -Math.PI / 2 : Math.PI / 2),
     f.add(r));
    const l = (t) => ((MAPS[t] || {}).objs || []).find((t) => ut[t.scene] && !G.state.flags["done_" + t.scene]),
     c = l(t.to) || ((MAPS[t.to] || {}).warps || []).map((t) => (t.to !== G.state.map ? l(t.to) : null)).find(Boolean),
     d = document.createElement("div");
    ((d.className = "warptag" + (t.locked ? " locked" : "") + (c ? " bosswarp" : "")),
     (d.innerHTML =
      `<span class="wa">➜</span>${t.locked ? "🔒 " : ""}前往 ${esc((MAPS[t.to] || {}).name || "")}` +
      (c
       ? `<span class="wboss"><span class="mico">${Art.monster(MONSTERS[ut[c.scene]].art)}</span>首領在這裡</span>`
       : "")),
     $("#warpTags").appendChild(d),
     p.push({
      warpFx: 1,
      ring: o,
      pillar: i,
      arrow: r,
      tag: d,
      x: t.x,
      y: t.y,
      light: 1,
      color: s,
      i: 0.8,
      d: 3.2,
      h: 1.2,
     }));
   }),
    (h.npcs || []).forEach((t) => {
     t.talk &&
      t.talk.startsWith("shop:") &&
      (!t.flag || G.flagOk(t.flag)) &&
      U(n, "shopSign", t.x + 1.1, t.y - 0.2, 1.7, 1.5);
    }));
   for (let t = 0; t < i; t++)
    for (let e = 0; e < r; e++)
     ("C" === m[t][e] && U(n, "healSign", e + 1.1, t - 0.1, 1.5, 1.3),
      "r" === m[t][e] && U(n, "recycleSign", e + 0.9, t - 0.3, 1.3, 1.15));
   const g = s.mesh(Z());
   ((g.receiveShadow = !0), f.add(g));
   const y = o.mesh(Z());
   ((y.castShadow = !0),
    (y.receiveShadow = !0),
    f.add(y),
    Object.keys(n).forEach((t) => {
     const e = n[t].mesh(Q(t));
     ((e.castShadow = !0), (e.receiveShadow = !0), (e.customDepthMaterial = V(Q(t).map)), f.add(e));
    }),
    Object.keys(U.p3).forEach((t) => f.add(Props3D.instanced(t, U.p3[t]))),
    (U.p3 = {}));
   const b = p.filter((t) => t.water);
   if (b.length) {
    const t = new F();
    b.forEach((e) =>
     t.quad(
      [e.x, -0.12, e.y + 1],
      [e.x + 1, -0.12, e.y + 1],
      [e.x + 1, -0.12, e.y],
      [e.x, -0.12, e.y],
      [0, 0, 1, 1],
      [0, 1, 0],
     ),
    );
    const e = z(Tiles.PROPS.glow(), null),
     a = document.createElement("canvas");
    a.width = a.height = 32;
    const s = a.getContext("2d");
    ((s.fillStyle = "#2f6fb0"), s.fillRect(0, 0, 32, 32));
    for (let t = 0; t < 14; t++)
     ((s.fillStyle = t % 3 ? "#4f8fd0" : "#9fd0ff"), s.fillRect((11 * t) % 32, (7 * t) % 32, 5, 1));
    const o = z(a, "waterTex");
    ((o.wrapS = o.wrapT = THREE.RepeatWrapping), e.dispose());
    const n = t.mesh(
     new THREE.MeshLambertMaterial({ map: o, transparent: !0, opacity: 0.92, emissive: new THREE.Color(666186) }),
    );
    ((n.receiveShadow = !0), (n.userData.water = o), f.add(n), p.push({ waterMesh: n }));
   }
   (p.forEach((t) => {
    if (t.crystal) {
     const e = new THREE.OctahedronGeometry(0.32, 0),
      a = new THREE.Mesh(
       e,
       new THREE.MeshLambertMaterial({ color: 12578815, emissive: 4897023, emissiveIntensity: 0.9, flatShading: !0 }),
      );
     (a.position.set(t.x + 0.5, 0.9, t.y + 0.5), (a.scale.y = 1.5), (a.castShadow = !0), f.add(a), (t.mesh = a));
     const s = new THREE.Mesh(new THREE.CylinderGeometry(0.35, 0.42, 0.3, 8), Z());
     (s.position.set(t.x + 0.5, 0.15, t.y + 0.5),
      f.add(s),
      (t.light = 1),
      (t.color = 9427199),
      (t.i = 1.6),
      (t.d = 4.5),
      (t.h = 0.9),
      (t.glow = 1));
    }
    if (t.mill) {
     const e = window.Props3D && Props3D.has("mill") ? Props3D.make("blades") : new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.4), Q("blades"));
     (window.Props3D && Props3D.has("mill") ? e.position.set(t.x + 0.5, 1.38, t.y + 0.82) : e.position.set(t.x + 0.5, 1.75, t.y + 0.35), f.add(e), (t.mesh = e));
    }
    if (
     (t.fire &&
      ((t.light = 1), (t.color = 16747066), (t.i = 1.8), (t.d = 4), (t.h = 0.6), (t.flicker = 1), (t.emit = "fire")),
     t.smokeStack && (t.emit = "smoke"),
     t.glow)
    ) {
     const e = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.4), Q("glow", { add: 1, color: t.color }));
     (e.position.set(t.x + 0.5, t.h || 1, t.y + 0.6), f.add(e), (t.glowMesh = e));
    }
   }),
    Particles.reset(f, T, m, h),
    (() => {
     if (!window.Models3D) return;
     const mp = G.state.map;
     if (("tower" === mp || "city" === mp) && Models3D.hasBldg("clock")) {
      const b = Models3D.buildBldg("clock", "tower" === mp ? 4.2 : 3.6);
      b && (b.position.set("tower" === mp ? r / 2 : 12.5, 0, -2.2), f.add(b));
     }
     if ("lantern" === mp && Models3D.hasBldg("hall")) {
      const b = Models3D.buildBldg("hall", 5.0);
      b && (b.position.set(11.5, 0, -2.1), f.add(b));
     }
    })(),
    t.add(f));
   const w = a.shadow.camera,
    k = 0.75 * Math.max(r, i) + 4;
   ((w.left = -k), (w.right = k), (w.top = k), (w.bottom = -k), (w.near = 1), (w.far = 80), w.updateProjectionMatrix());
  }
  function ot() {
   const e = T;
   ((t.background = new THREE.Color(e.sky)),
    (t.fog = new THREE.Fog(new THREE.Color(e.fog[0]), e.fog[1], e.fog[2])),
    s.color.set(e.hemi[0]),
    s.groundColor.set(e.hemi[1]),
    (s.intensity = e.hemi[2]),
    a.color.set(e.sun[0]),
    (a.intensity = e.sun[1]),
    (Post.params.bloom = e.bloom),
    (Post.params.tint = e.tint),
    (Post.params.sat = e.sat));
  }
  const nt = 1.62,
   it = 51.84 / 44;
  function rt(t, e, a) {
   const s = t.userData.sheet;
   if (t.userData.f === e + "," + a) return;
   t.userData.f = e + "," + a;
   const o = s.COLS.length,
    n = e / o,
    i = (e + 1) / o,
    r = 1 - a / 8,
    l = 1 - (a + 1) / 8,
    c = t.geometry.attributes.uv;
   (c.setXY(0, n, r), c.setXY(1, i, r), c.setXY(2, n, l), c.setXY(3, i, l), (c.needsUpdate = !0));
  }
  function lt(t) {
   const e = new THREE.Mesh(
    new THREE.PlaneGeometry(t || 0.9, 0.55 * (t || 0.9)),
    Q("shadow", { basic: 1, opacity: 0.85 }),
   );
   return ((e.rotation.x = -Math.PI / 2), (e.position.y = 0.01), e);
  }
  function ct(t, e, a) {
   const s = Puppet.build(t, e, a);
   return (s.add(lt(0.95)), s);
  }
  function dt(t, e, a, s, o, n) {
   t.userData.puppet
    ? Puppet.pose(t, e, s, a, E, o, n)
    : rt(
       t.userData.spr,
       (function (t, e, a) {
        return a ? Pixel.COLS.indexOf(a) : t ? Math.floor(8 * e) % 4 : 4 + (Math.floor(1.2 * E) % 2);
       })(a, s, o),
       e,
      );
  }
  function ft(t) {
   (t.obj && (o.remove(t.obj), B(t.obj), (t.obj = null)), t.tag && (t.tag.remove(), (t.tag = null)));
  }
  function pt() {
   return Object.assign({}, G.state.look, { suit: G.state.equip.suit, head: G.state.equip.head });
  }
  function ht() {
   (o.children.slice().forEach((t) => B(t)),
    o.clear(),
    u.forEach((t) => {
     ((t.obj = null), t.tag && (t.tag.remove(), (t.tag = null)));
    }),
    (g.obj = ct("me", pt())),
    (g.lookKey = JSON.stringify(pt())),
    Puppet.xray(g.obj),
    o.add(g.obj),
    (b = G.state.party
     .filter((t) => "me" !== t)
     .slice(0, 3)
     .map((t, e) => {
      const a = ct("ying" === t && !1 === G.state.flags.yingLit ? "ying_dim" : t);
      o.add(a);
      const s = y[Math.min(y.length - 1, 2 * (e + 1))] || [g.x, g.y];
      return { id: t, obj: a, px: s[0], pz: s[1], dir: g.dir, walkT: 0 };
     })),
    u.forEach(mt));
  }
  function mt(t) {
   if (!t.gone) {
    if ("npc" === t.kind) t.obj = ct(t.art || "npc", null, t.seed);
    else if ("mon" === t.kind) {
     const e = MONSTERS[t.id],
      a = (e.elite ? 1.6 : e.myth ? 1.4 : 1.25) * [1, 1.14, 1.3][t.rank || 0],
      s = MonModel.build(e.art, a, {
       ghost: !!t.residue,
       emissive: t.residue ? 3811978 : 2 === t.rank ? 5902344 : 1 === t.rank ? 3811848 : T && T.dark ? 2763306 : 0,
      }),
      o = s.userData.mon.card,
      n = t.residue ? 11049727 : 2 === t.rank ? 16738896 : 1 === t.rank ? 16765024 : t.myth ? 13148415 : 16773312;
     (MonModel.silhouette(s, n),
      (t.obj = new THREE.Group()),
      t.obj.add(s),
      t.obj.add(lt(0.8 * a)),
      (t.obj.userData.spr = o),
      (t.obj.userData.model = s),
      (t.tagH = 1.1 * s.userData.mon.h + 0.3),
      (t.tag = (function (t) {
       const e = MONSTERS[t.id],
        a = e.art || t.id;
       bt[a] = bt[a] || Art.monster(a);
       const s = document.createElement("div"),
        o = t.residue ? "residue" : t.elite ? "elite" : t.myth ? "myth" : "mob",
        n = G.state.dex[t.id],
        i = t.rank || 0,
        r = t.residue
         ? "迷思殘影"
         : t.elite
           ? "精英・" + e.name
           : t.myth
             ? n
               ? "迷思・" + e.name
               : "迷思怪"
             : i
               ? RANKS[i].pre + e.name
               : "";
       ((s.className = "montag " + o + (i ? " rank" + i : "")),
        (s.innerHTML = `<span class="mico">${bt[a]}</span>${r ? `<span class="mtx">${esc(r)}</span>` : ""}${t.myth || t.residue ? "" : `<span class="mlv">${i ? "★".repeat(i) + " " : ""}Lv${e.lv + RANKS[i].lv}</span>`}`));
       const l = $("#monTags");
       l && l.appendChild(s);
       return s;
      })(t)));
    } else if ("station" === t.kind || "pickup" === t.kind) {
     const e = t.kind,
      a = new THREE.Mesh(
       new THREE.PlaneGeometry("station" === t.kind ? 0.85 : t.w || 0.6, "station" === t.kind ? 1.08 : t.h || 0.6),
       Q(t.prop || e, { emissive: "#665522" }),
      );
     (a.geometry.translate(0, "station" === t.kind ? 0.54 : (t.lift || 0) + (t.h || 0.6) / 2, -(t.back || 0)),
      (a.rotation.x = -0.22),
      (t.obj = new THREE.Group()),
      t.obj.add(a),
      t.obj.add(lt(0.7)),
      (t.obj.userData.spr = a));
     const s = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.2), Q("glow", { add: 1, color: 16770442 }));
     (s.position.set(0, "station" === t.kind ? 0.75 : (t.lift || 0) + 0.3, 0.05 - (t.back || 0)), t.obj.add(s), (t.obj.userData.glow = s));
    } else if ("trigger" === t.kind) {
     const e = ut[t.scene];
     if (e) {
      const a = MONSTERS[e],
       s = new THREE.Group(),
       o = window.Props3D && Props3D.has("lairGate") ? Props3D.make("lairGate", 3.2, 2.9) : new THREE.Mesh(new THREE.PlaneGeometry(3.2, 3.2), Q("lairGate", { emissive: "#552222" }));
      (o.isMesh ? (o.geometry.translate(0, 1.6, 0), o.position.set(0, 0, -1.4), (o.rotation.x = -0.15)) : o.position.set(0, 0, -1.6), s.add(o));
      const n = MonModel.build(a.art, 2.4, { emissive: 2756624 });
      (n.position.set(0, 0, -0.9), s.add(n));
      const i = n;
      s.userData.spr = n.userData.mon.card;
      const r = new THREE.Mesh(
       new THREE.RingGeometry(0.3, 0.5, 28),
       new THREE.MeshBasicMaterial({
        color: 16730682,
        transparent: !0,
        opacity: 0.85,
        depthWrite: !1,
        blending: THREE.AdditiveBlending,
        fog: !1,
       }),
      );
      ((r.rotation.x = -Math.PI / 2), (r.position.y = 0.04), s.add(r));
      const l = new THREE.Mesh(new THREE.PlaneGeometry(1, 3), Q("ray", { add: 1, color: 16734778 }));
      ((l.position.y = 1.5),
       s.add(l),
       (t.obj = s),
       (t.bossFx = { ring: r, pil: l, bs: i }),
       (t.tagH = 1.1 * n.userData.mon.h + 0.5),
       (t.tag = gt(
        "boss",
        `<span class="mico">${Art.monster(a.art)}</span><span class="mtx">👑 首領・${esc(a.name)}</span>`,
       )));
     } else {
      if (t.silent) return;
      {
       const e = new THREE.Mesh(
        new THREE.RingGeometry(0.22, 0.38, 24),
        new THREE.MeshBasicMaterial({
         color: 16773754,
         transparent: !0,
         opacity: 0.8,
         depthWrite: !1,
         blending: THREE.AdditiveBlending,
         fog: !1,
        }),
       );
       ((e.rotation.x = -Math.PI / 2),
        (e.position.y = 0.04),
        (t.obj = new THREE.Group()),
        t.obj.add(e),
        (t.bossFx = { ring: e }),
        (t.tagH = 1.2),
        (t.tag = gt("event", '<span class="mtx">！劇情</span>')));
      }
     }
    }
    t.obj && (t.obj.position.set(t.x + 0.5, 0, t.y + 0.5), o.add(t.obj));
   }
  }
  const ut = { boss1: "statue", boss2: "giant", boss3: "beast", boss4: "shadow", boss5: "ji" };
  function gt(t, e) {
   const a = document.createElement("div");
   ((a.className = "montag " + t), (a.innerHTML = e));
   const s = $("#monTags");
   return (s && s.appendChild(a), a);
  }
  function yt(t, a, s, o, n) {
   const i = new THREE.Vector3(a, s, o).project(e);
   let c = ((i.x + 1) / 2) * r,
    d = ((1 - i.y) / 2) * l;
   const f = i.z > 1 || c < 40 || c > r - 40 || d < 70 || d > l - 50;
   if (!f || n) {
    if (((t.style.display = "flex"), t.classList.toggle("edge", f), f)) {
     const e = r / 2,
      a = l / 2;
     let s = c - e,
      o = d - a;
     i.z > 1 && ((s = -s), (o = -o));
     const n = Math.min((r / 2 - 70) / Math.abs(s || 0.001), (l / 2 - 80) / Math.abs(o || 0.001));
     ((c = e + s * n), (d = a + o * n), t.style.setProperty("--ang", Math.atan2(o, s) + "rad"));
    }
    ((t.style.left = c + "px"), (t.style.top = d + "px"));
   } else t.style.display = "none";
  }
  const bt = {};
  function wt(t, e) {
   return u.find((a) => a.x === t && a.y === e && !a.gone && a.solid);
  }
  function kt(t, e, a) {
   const s = I(t, e);
   if (BLOCK.has(s)) return !1;
   const o = wt(t, e);
   return !(o && (!a || "trigger" !== o.kind));
  }
  function $t(t, e, a, s) {
   return !!kt(t + a, e + s) && (!a || !s || (kt(t + a, e) && kt(t, e + s)));
  }
  function Mt(t, e, a, s, o) {
   const n = m[0].length,
    i = m.length,
    r = new Map(),
    l = [[t, e]],
    c = (t, e) => e * n + t;
   for (r.set(c(t, e), null); l.length;) {
    const [d, f] = l.shift();
    if ((o && 1 === Math.max(Math.abs(d - a), Math.abs(f - s))) || (!o && d === a && f === s)) {
     const a = [];
     let s = c(d, f);
     for (; s !== c(t, e);) (a.unshift([s % n, Math.floor(s / n)]), (s = r.get(s)));
     return a;
    }
    for (const [t, e] of [
     [1, 0],
     [-1, 0],
     [0, 1],
     [0, -1],
     [1, 1],
     [1, -1],
     [-1, 1],
     [-1, -1],
    ]) {
     const p = d + t,
      h = f + e;
     if (p < 0 || h < 0 || p >= n || h >= i || r.has(c(p, h))) continue;
     const m = p === a && h === s,
      u = wt(p, h);
     ($t(d, f, t, e) || (m && !o && u && "mon" === u.kind)) && (r.set(c(p, h), c(d, f)), l.push([p, h]));
    }
   }
   return null;
  }
  let xt = null,
   vt = null;
  function Lt(t, a) {
   const s = new THREE.Vector2((t / r) * 2 - 1, (-a / l) * 2 + 1),
    o = new THREE.Raycaster();
   o.setFromCamera(s, e);
   const n = u
     .filter((t) => t.obj && !t.gone)
     .map((t) => t.obj.userData.spr)
     .filter(Boolean),
    i = o.intersectObjects(n, !1)[0];
   if (i) {
    const t = u.find((t) => t.obj && t.obj.userData.spr === i.object);
    if (t) return [t.x, t.y];
   }
   const c = o.ray.origin,
    d = o.ray.direction;
   if (Math.abs(d.y) < 1e-4) return null;
   for (let t = 1.6; t > 0.05; t -= 0.1) {
    const e = (t - c.y) / d.y;
    if (e <= 0) continue;
    const a = Math.floor(c.x + d.x * e),
     s = Math.floor(c.z + d.z * e),
     o = I(a, s);
    if (o && "LlgBrsCX".includes(o) && " " !== o && t <= ("g" === o ? 1.9 : "s" === o || "r" === o ? 1 : 1.5))
     return [a, s];
   }
   const f = -c.y / d.y;
   return [Math.floor(c.x + d.x * f), Math.floor(c.z + d.z * f)];
  }
  function Et(t) {
   !M &&
    h &&
    (Music.init(), (vt = { id: t.pointerId, x: t.clientX, y: t.clientY, t: Date.now(), moved: !1, dx: 0, dy: 0 }));
  }
  function Tt(t) {
   if (!vt || t.pointerId !== vt.id) return;
   const e = t.clientX - vt.x,
    a = t.clientY - vt.y;
   (Math.hypot(e, a) > 18 && ((vt.moved = !0), (g.path = []), (xt = null)), (vt.dx = e), (vt.dy = a));
   const s = $("#stick");
   if (s && vt.moved) {
    ((s.style.display = "block"), (s.style.left = vt.x + "px"), (s.style.top = vt.y + "px"));
    const t = Math.min(1, Math.hypot(e, a) / 50),
     o = Math.atan2(a, e);
    s.firstElementChild.style.transform = `translate(${Math.cos(o) * t * 34}px,${Math.sin(o) * t * 34}px)`;
   }
  }
  function Gt(t) {
   if (!vt || t.pointerId !== vt.id) return;
   const e = vt;
   vt = null;
   const a = $("#stick");
   if ((a && (a.style.display = "none"), e.moved || M)) return;
   const s = Lt(t.clientX, t.clientY);
   if (!s) return;
   const [o, n] = s,
    i = u.find((t) => !t.gone && t.x === o && t.y === n && "trigger" !== t.kind),
    r = I(o, n);
   if (i || ("LlgBrsCX".includes(r) && " " !== r)) {
    if (Math.max(Math.abs(g.x - o), Math.abs(g.y - n)) <= 1 && (!i || "mon" !== i.kind))
     return (Rt(o, n), void Ht(o, n));
    const t = Mt(g.x, g.y, o, n, !(i && ("mon" === i.kind || "pickup" === i.kind)));
    return void (t && ((g.path = t), (xt = i && "mon" === i.kind ? null : [o, n]), Ct(o, n)));
   }
   const l = Mt(g.x, g.y, o, n, !1);
   l && ((g.path = l), (xt = null), Ct(o, n));
  }
  let St = null;
  function Ct(e, a) {
   (St ||
    ((St = new THREE.Mesh(
     new THREE.RingGeometry(0.25, 0.36, 16),
     new THREE.MeshBasicMaterial({ color: 16774048, transparent: !0, depthWrite: !1 }),
    )),
    (St.rotation.x = -Math.PI / 2),
    t.add(St)),
    St.position.set(e + 0.5, 0.03, a + 0.5),
    (St.userData.t = 0.6),
    (St.visible = !0));
  }
  function Rt(t, e) {
   const a = Pixel.dirOf(t - g.x, e - g.y);
   null != a && (g.dir = a);
  }
  function Ht(t, e) {
   if (G.locked || Dialog.open || Battle.active) return;
   const a = u.find((a) => !a.gone && a.x === t && a.y === e);
   if (a && "npc" === a.kind) return ((a.dir = (g.dir + 4) % 8), Music.sfx("cursor"), void G.onInteract(a));
   if (a && "mon" === a.kind) return void jt(a, !1);
   if (a) return void G.onInteract(a);
   const s = I(t, e);
   "LlgBrsCX".includes(s) && G.onTile(s, t, e);
  }
  function Pt(t) {
   if (((E += t), !M && h)) {
    if (!g.moving) {
     const t = (function () {
      let t = 0,
       e = 0;
      if (
       ((P.ArrowUp || P.w) && (e -= 1),
       (P.ArrowDown || P.s) && (e += 1),
       (P.ArrowLeft || P.a) && (t -= 1),
       (P.ArrowRight || P.d) && (t += 1),
       vt && vt.moved)
      ) {
       const a = Math.atan2(vt.dy, vt.dx),
        s = [
         [1, 0],
         [1, 1],
         [0, 1],
         [-1, 1],
         [-1, 0],
         [-1, -1],
         [0, -1],
         [1, -1],
        ][(Math.round(a / (Math.PI / 4)) + 8) % 8];
       ((t = s[0]), (e = s[1]));
      }
      return t || e ? [t, e] : null;
     })();
     if (t) {
      let [e, a] = t;
      ((g.dir = Pixel.dirOf(e, a)),
       e && a && !$t(g.x, g.y, e, a) && ($t(g.x, g.y, e, 0) ? (a = 0) : $t(g.x, g.y, 0, a) && (e = 0)),
       (g.path = [[g.x + e, g.y + a]]),
       (xt = null));
     }
     if (g.path.length) {
      const [t, e] = g.path.shift();
      (function (t, e) {
       const a = u.find((a) => !a.gone && "mon" === a.kind && a.x === t && a.y === e);
       if (a) return (jt(a, Math.abs((a.dir - g.dir + 8) % 8) <= 1), (g.path = []), !1);
       const s = t - g.x,
        o = e - g.y;
       return $t(g.x, g.y, s, o)
        ? (y.unshift([g.x, g.y]),
          (y = y.slice(0, 10)),
          (g.fx = g.x),
          (g.fz = g.y),
          (g.x = t),
          (g.y = e),
          (g.t = 0),
          (g.moving = !0),
          (g.dir = Pixel.dirOf(s, o)),
          !0)
        : ((g.path = []), !1);
      })(t, e) || (xt = null);
     }
    }
    if (g.moving) {
     const e = Math.hypot(g.x - g.fx, g.y - g.fz) || 1;
     if (
      ((g.t = Math.min(1, g.t + (4.6 * t) / e)),
      (g.px = g.fx + (g.x - g.fx) * g.t),
      (g.pz = g.fz + (g.y - g.fz) * g.t),
      (g.walkT += t),
      g.t >= 1)
     ) {
      ((g.moving = !1), Music.sfx("step"));
      const t = (h.warps || []).find((t) => t.x === g.x && t.y === g.y);
      if (t) ((g.path = []), G.onWarp(t));
      else {
       const t = u.find((t) => !t.gone && "trigger" === t.kind && t.x === g.x && t.y === g.y);
       if (t) ((g.path = []), G.onInteract(t));
       else {
        const t = u.find((t) => !t.gone && "pickup" === t.kind && t.x === g.x && t.y === g.y);
        if ((t && G.onInteract(t), !g.path.length && xt)) {
         const [t, e] = xt;
         ((xt = null), Rt(t, e), Ht(t, e));
        }
       }
      }
     }
    } else g.walkT = 0;
    !(function (t) {
     (u.forEach((e) => {
      if ("mon" !== e.kind || e.gone) return;
      const a = 3.2 * t;
      ((e.px += clamp(e.x - e.px, -a, a)), (e.pz += clamp(e.y - e.pz, -a, a)));
     }),
      (L += t),
      L > 6 &&
       ((L = 0),
       (function () {
        if (!h || !g || G.locked || Battle.active) return;
        (h.spawns || []).forEach((t) => {
         if (!(u.filter((e) => "mon" === e.kind && !e.gone && e.rect === t.rect).length >= t.n))
          for (let e = 0; e < 40; e++) {
           const e = t.rect,
            a = e[0] + rnd(e[2] - e[0]),
            s = e[1] + rnd(e[3] - e[1]);
           if (
            kt(a, s) &&
            !u.some((t) => !t.gone && t.x === a && t.y === s) &&
            Math.abs(a - g.x) + Math.abs(s - g.y) > 7
           ) {
            const o = pick(t.ids),
             i = et(o, a, s, { rect: e, rank: tt(o, t.ranks || h.ranks) });
            (u.push(i), n && mt(i));
            break;
           }
          }
        });
       })()));
     if (((v += t), v < 0.55)) return;
     ((v = 0),
      u.forEach((t) => {
       if ("mon" !== t.kind || t.gone || t.myth || t.elite) return;
       const e = Math.abs(t.x - g.x) + Math.abs(t.y - g.y),
        a = MONSTERS[t.id],
        s = G.partyLevel() >= a.lv + 5,
        o = !T.dark || e <= Ot() + 1;
       let n = 0,
        i = 0;
       if (e <= 4 && o && !t.residue && !s)
        Math.abs(g.x - t.x) > Math.abs(g.y - t.y) ? (n = Math.sign(g.x - t.x)) : (i = Math.sign(g.y - t.y));
       else if (s && e <= 3) ((n = 0), (i = 0));
       else if (Math.random() < 0.5) {
        const t = pick([
         [1, 0],
         [-1, 0],
         [0, 1],
         [0, -1],
        ]);
        ((n = t[0]), (i = t[1]));
       }
       const r = t.x + n,
        l = t.y + i;
       if ((n || i) && r === g.x && l === g.y && !s) return ((t.dir = Pixel.dirOf(n, i)), void jt(t, !1, !0));
       const c = !t.rect || (r >= t.rect[0] && l >= t.rect[1] && r <= t.rect[2] && l <= t.rect[3]);
       (n || i) &&
        c &&
        kt(r, l, !0) &&
        !u.some((e) => e !== t && !e.gone && e.x === r && e.y === l) &&
        ((t.x = r), (t.y = l), (t.dir = Pixel.dirOf(n, i)));
      }));
    })(t);
   }
   b.forEach((e, a) => {
    const s = y[Math.min(y.length - 1, 1 * a + 1)] || [g.x, g.y],
     o = s[0],
     n = s[1],
     i = o - e.px,
     r = n - e.pz,
     l = Math.hypot(i, r);
    if (l > 0.02) {
     const a = Math.min(l, 4.6 * t * (l > 1.5 ? 1.6 : 1));
     ((e.px += (i / l) * a), (e.pz += (r / l) * a), (e.walkT += t));
     const s = Pixel.dirOf(Math.round(2 * i), Math.round(2 * r));
     null != s && (e.dir = s);
    } else e.walkT = 0;
   });
  }
  function jt(t, e, a) {
   M ||
    G.locked ||
    Dialog.open ||
    Battle.active ||
    (a && performance.now() < w) ||
    ((g.path = []), (xt = null), G.onEncounter(t, e, a));
  }
  function Ot() {
   let t = 0.7;
   return (
    G.state.party.forEach((e) => {
     const a = ITEMS[G.eqOf(e).weapon];
     a && a.light && (t = Math.max(t, !a.batt || G.state.batt > 0 ? ("me" === e ? a.light : 0.85 * a.light) : 0.9));
    }),
    t
   );
  }
  let It = null,
   qt = 0,
   _t = "";
  function Dt(a) {
   if (
    (It ||
     (function () {
      const e = 16767050,
       a = new THREE.Mesh(
        new THREE.RingGeometry(0.32, 0.52, 28),
        new THREE.MeshBasicMaterial({
         color: e,
         transparent: !0,
         opacity: 0.9,
         depthWrite: !1,
         blending: THREE.AdditiveBlending,
         fog: !1,
        }),
       );
      a.rotation.x = -Math.PI / 2;
      const s = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 3.4), Q("ray", { add: 1, color: e }));
      s.position.y = 1.7;
      const o = new THREE.Group();
      (o.add(a), o.add(s), t.add(o));
      const n = [];
      for (let e = 0; e < 14; e++) {
       const e = new THREE.Mesh(
        new THREE.CircleGeometry(0.2, 16),
        new THREE.MeshBasicMaterial({
         color: 16770698,
         transparent: !0,
         opacity: 0,
         depthWrite: !1,
         blending: THREE.AdditiveBlending,
         fog: !1,
        }),
       );
       ((e.rotation.x = -Math.PI / 2), (e.position.y = 0.05), t.add(e), n.push(e));
      }
      It = { g: o, ring: a, pil: s, dots: n, path: [], tgt: null, tag: $("#goalTag") };
     })(),
    (qt -= a),
    qt <= 0)
   ) {
    qt = 0.4;
    const t = G.objective();
    G.showGoal(t);
    const e =
     G.state.settings && G.state.settings.noGuide
      ? null
      : (function (t) {
         if (!t || null == t.x || !MAPS[t.map]) return null;
         if (t.map === G.state.map) return { x: t.x, y: t.y };
         const e = {},
          a = [G.state.map];
         for (e[G.state.map] = null; a.length;) {
          const s = a.shift();
          if (s === t.map) break;
          ((MAPS[s] || {}).warps || []).forEach((t) => {
           MAPS[t.to] && !(t.to in e) && ((e[t.to] = { m: s, w: t }), a.push(t.to));
          });
         }
         if (!(t.map in e)) return null;
         let s = t.map;
         for (; e[s].m !== G.state.map;) s = e[s].m;
         const o = e[s].w;
         return { x: o.x, y: o.y, via: o.to };
        })(t);
    It.tgt = e;
    const a = e ? [e.x, e.y, g.x, g.y, G.state.map].join() : "";
    if (a !== _t) {
     if (((_t = a), (It.path = []), e)) {
      const t = Mt(g.x, g.y, e.x, e.y, !kt(e.x, e.y)) || [];
      It.path = t
       .slice(0, -1)
       .filter((t, e) => e % 2 == 0)
       .slice(0, It.dots.length);
     }
     It.tag &&
      (It.tag.innerHTML = e
       ? e.via
         ? `<span class="wa">📍</span>目標：往 ${esc((MAPS[e.via] || {}).name || "")}`
         : '<span class="wa">📍</span>目標'
       : "");
    }
   }
   const s = It.tgt,
    o = !!s && !M;
   if (((It.g.visible = o), It.tag && (It.tag.style.display = o ? "flex" : "none"), !o))
    return void It.dots.forEach((t) => {
     t.material.opacity = 0;
    });
   It.g.position.set(s.x + 0.5, 0, s.y + 0.5);
   const n = (0.6 * E) % 1;
   (It.ring.scale.setScalar(0.8 + 0.9 * n),
    (It.ring.material.opacity = 0.95 * (1 - n)),
    (It.pil.material.opacity = 0.5 + 0.2 * Math.sin(3 * E)),
    (It.pil.rotation.y = Math.atan2(e.position.x - (s.x + 0.5), e.position.z - (s.y + 0.5))),
    It.dots.forEach((t, e) => {
     const a = It.path[e];
     a
      ? ((t.position.x = a[0] + 0.5),
        (t.position.z = a[1] + 0.5),
        (t.material.opacity = 0.45 + 0.55 * Math.max(0, Math.sin(4 * E - 0.7 * e))),
        t.scale.setScalar(0.85 + 0.3 * Math.max(0, Math.sin(4 * E - 0.7 * e))))
      : (t.material.opacity = 0);
    }),
    It.tag && yt(It.tag, s.x + 0.5, 3, s.y + 0.5, !0));
  }
  function Bt() {
   n &&
    h &&
    ((Post.params.focusY = 0.47 + 0.04 * H),
    (Post.params.focusW = 0.13 - 0.06 * H),
    (Post.params.blur = 1 + 0.6 * H),
    (Post.params.bloom = T.bloom * (1 + 0.3 * H)),
    Post.render(t, e));
  }
  function zt(t) {
   const s = Math.min(0.05, (t - x) / 1e3 || 0);
   ((x = t),
    n && h && !Battle3D.active
     ? (Pt(s),
       (function (t) {
        if ((Dt(t), !g || !g.obj)) return;
        (JSON.stringify(pt()) !== g.lookKey && ht(),
         g.obj.position.set(g.px + 0.5, 0, g.pz + 0.5),
         dt(g.obj, g.dir, g.moving || g.walkT > 0, g.walkT, null, t),
         b.forEach((e) => {
          (e.obj.position.set(e.px + 0.5, "ying" === e.id ? 0.25 + 0.08 * Math.sin(2.4 * E) : 0, e.pz + 0.5),
           dt(e.obj, e.dir, e.walkT > 0, e.walkT, null, t));
         }),
         u.forEach((a) => {
          if (a.obj)
           if (a.gone) ft(a);
           else {
            if (
             "npc" === a.kind &&
             (dt(a.obj, a.dir, !1, 0, null, t), Math.max(Math.abs(a.x - g.x), Math.abs(a.y - g.y)) <= 2 && !M)
            ) {
             const t = Pixel.dirOf(g.x - a.x, g.y - a.y);
             null != t && (a.dir = t);
            }
            if ("trigger" === a.kind && a.bossFx) {
             const t = (0.7 * E) % 1;
             (a.bossFx.ring.scale.setScalar(0.8 + 0.8 * t),
              (a.bossFx.ring.material.opacity = 0.9 * (1 - t)),
              a.bossFx.pil && (a.bossFx.pil.material.opacity = 0.45 + 0.2 * Math.sin(2.5 * E)),
              a.bossFx.bs && (a.bossFx.bs.position.y = 0.08 * Math.sin(1.5 * E)));
            }
            if (
             ("trigger" === a.kind && a.tag && yt(a.tag, a.x + 0.5, a.tagH, a.y + 0.5, ut[a.scene]),
             "mon" === a.kind && a.tag)
            ) {
             const t = new THREE.Vector3(a.px + 0.5, a.tagH || 1.4, a.pz + 0.5).project(e),
              s = t.z < 1 && Math.abs(t.x) < 1.05 && Math.abs(t.y) < 1.05;
             ((a.tag.style.display = s ? "flex" : "none"),
              s && ((a.tag.style.left = ((t.x + 1) / 2) * r + "px"), (a.tag.style.top = ((1 - t.y) / 2) * l + "px")));
            }
            if ("mon" === a.kind) {
             a.obj.position.set(a.px + 0.5, 0.02, a.pz + 0.5);
             const t = O[a.dir || 0][0];
             MonModel.idle(a.obj.userData.model, E, 0.45 * t, 0.06);
            }
            ("station" !== a.kind && "pickup" !== a.kind) ||
             ((a.obj.userData.spr.position.y = 0.05 * Math.sin(3 * E)),
             (a.obj.userData.glow.material.opacity = 0.5 + 0.3 * Math.sin(4 * E)));
           }
         }));
        const a = $("#talkMark");
        if (a) {
         let t =
          !M &&
          u.find(
           (t) =>
            !t.gone &&
            ("npc" === t.kind || "station" === t.kind) &&
            1 === Math.max(Math.abs(t.x - g.x), Math.abs(t.y - g.y)),
          );
         const s = h && h.seals;
         if (!t && !M && s) {
          const e = s.at.find(([t, e]) => 1 === Math.max(Math.abs(t - g.x), Math.abs(e - g.y)) && I(t, e) === s.from);
          e &&
           ((t = { x: e[0], y: e[1] }),
           G.state.flags.sealTapHint ||
            ((G.state.flags.sealTapHint = 1),
            toast("👆 點一下旁邊的機關（或面向它按空白鍵／Enter），就能啟動它。", 4200)));
         }
         if (t) {
          const s = new THREE.Vector3(t.x + 0.5, 2, t.y + 0.5).project(e);
          ((a.style.display = "block"),
           (a.style.left = ((s.x + 1) / 2) * r + "px"),
           (a.style.top = ((1 - s.y) / 2) * l + "px"));
         } else a.style.display = "none";
        }
        const s = [];
        T.dark &&
         s.push({
          x: g.px + 0.5,
          y: 1.4,
          z: g.pz + 0.7,
          c: 16769712,
          i: 1.7,
          d: 4 + 3 * Ot() + 0.08 * Math.sin(7 * E),
         });
        const o = b.find((t) => "ying" === t.id);
        (o &&
         !1 !== G.state.flags.yingLit &&
         s.push({ x: o.px + 0.5, y: 1.2, z: o.pz + 0.5, c: 13172656, i: T.dark ? 1.4 : 0.6, d: 4 }),
         p.forEach((e) => {
          if (
           (e.mesh && e.crystal && ((e.mesh.rotation.y += t), (e.mesh.position.y = 0.95 + 0.1 * Math.sin(2 * E + e.x))),
           e.mill && (e.mesh.rotation.z -= 1.8 * t),
           e.waterMesh && e.waterMesh.userData.water.offset.set(0.03 * E, 0.02 * Math.sin(0.7 * E)),
           e.glowMesh && (e.glowMesh.material.opacity = 0.55 + 0.15 * Math.sin(3 * E + e.x)),
           e.warpFx && e.tag && yt(e.tag, e.x + 0.5, 2.1, e.y + 0.5, !0),
           e.warpFx)
          ) {
           const t = (0.8 * E) % 1;
           (e.ring.scale.setScalar(0.8 + 0.6 * t),
            (e.ring.material.opacity = 0.9 * (1 - t)),
            (e.arrow.position.y = 1.5 + 0.12 * Math.sin(3 * E)),
            (e.pillar.material.opacity = 0.5 + 0.2 * Math.sin(2 * E)));
          }
          e.light &&
           s.push({
            x: e.x + 0.5,
            y: e.h || 1,
            z: e.y + 0.6,
            c: e.color,
            i: e.i * (e.flicker ? 0.8 + 0.35 * Math.random() : 1),
            d: e.d,
           });
         }),
         u.forEach((t) => {
          t.gone ||
           (("station" !== t.kind && "pickup" !== t.kind) ||
            s.push({ x: t.x + 0.5, y: 0.9, z: t.y + 0.6, c: 16770442, i: 0.9, d: 2.6 }),
           !T.dark ||
            "npc" !== t.kind ||
            ("kid" !== t.art && "ying" !== t.art) ||
            s.push({ x: t.x + 0.5, y: 1, z: t.y + 0.6, c: 16773296, i: 1, d: 3 }),
           t.residue && s.push({ x: t.px + 0.5, y: 0.8, z: t.pz + 0.5, c: 10128127, i: 0.8, d: 2.5 }));
         }));
        const n = g.px,
         i = g.pz;
        (s.sort((t, e) => Math.hypot(t.x - n, t.z - i) - Math.hypot(e.x - n, e.z - i)),
         d.forEach((t, e) => {
          const a = s[e];
          a
           ? (t.position.set(a.x, a.y, a.z), t.color.setHex(a.c), (t.intensity = a.i), (t.distance = a.d))
           : (t.intensity = 0);
         }),
         Particles.update(t, p, g, G.smokeLevel ? G.smokeLevel() : 0),
         St &&
          St.visible &&
          ((St.userData.t -= t),
          (St.material.opacity = Math.max(0, St.userData.t / 0.6)),
          St.scale.setScalar(0.6 - St.userData.t + 1),
          St.userData.t <= 0 && (St.visible = !1)));
       })(s),
       (function (t) {
        const s = m[0].length,
         o = m.length,
         n = clamp(g.px + 0.5, Math.min(s / 2, 3.5), Math.max(s / 2, s - 3.5)),
         i = clamp(g.pz + 0.5, Math.min(o / 2, 1.2), Math.max(o / 2, o - 2.5));
        ((S.x += (n - S.x) * Math.min(1, 5 * t)),
         (S.z += (i - S.z) * Math.min(1, 5 * t)),
         (H += ((R ? 1 : 0) - H) * Math.min(1, 2.5 * t)));
        const c = (r / l < 1 ? 1.25 : 1) * (1 - 0.28 * H),
         d = C > 0 ? (Math.random() - 0.5) * C : 0;
        ((C = Math.max(0, C - 2 * t)),
         e.position.set(S.x + d, 10.2 * c - 1.2 * H, S.z + 12.2 * c),
         e.lookAt(S.x + d, 0.6 + 0.5 * H, S.z),
         a.position.set(S.x + 7, 14, S.z + 9),
         a.target.position.set(S.x, 0, S.z));
       })(s),
       Bt())
     : n && Battle3D.active && Battle3D.frame(s),
    requestAnimationFrame(zt));
  }
  return {
   init: function () {
    if (((i = $("#map")), window.THREE)) {
     try {
      ((n = new THREE.WebGLRenderer({
       canvas: i,
       antialias: !1,
       powerPreference: "high-performance",
       preserveDrawingBuffer: !0,
      })),
       i.addEventListener(
        "webglcontextlost",
        (t) => {
         (t.preventDefault(), console.warn("WebGL context lost"));
        },
        !1,
       ),
       i.addEventListener(
        "webglcontextrestored",
        () => {
         try {
          (Object.values(D).forEach((t) => {
           t.needsUpdate = !0;
          }),
           h && (st(), ht(), ot()));
         } catch (t) {
          console.warn(t);
         }
        },
        !1,
       ));
     } catch (t) {
      return ((n = null), console.error("WebGL", t), void toast("這台裝置不支援 3D 畫面，請改用較新的瀏覽器。", 6e3));
     }
     ((n.shadowMap.enabled = !0),
      (n.shadowMap.type = THREE.PCFSoftShadowMap),
      (n.outputEncoding = THREE.sRGBEncoding),
      Tiles.build(),
      (t = new THREE.Scene()),
      (e = new THREE.PerspectiveCamera(28, 1, 0.5, 120)),
      (s = new THREE.HemisphereLight(16777215, 2236962, 0.6)),
      t.add(s),
      (a = new THREE.DirectionalLight(16777215, 1)),
      (a.castShadow = !0),
      a.shadow.mapSize.set(1024, 1024),
      (a.shadow.bias = -0.0015),
      (a.shadow.normalBias = 0.02),
      t.add(a),
      t.add(a.target));
     for (let e = 0; e < 8; e++) {
      const e = new THREE.PointLight(16777215, 0, 6, 1.6);
      (t.add(e), d.push(e));
     }
     ((o = new THREE.Group()),
      t.add(o),
      Post.init(n),
      window.addEventListener("resize", _),
      _(),
      i.addEventListener("pointerdown", Et),
      window.addEventListener("pointermove", Tt),
      window.addEventListener("pointerup", Gt),
      window.addEventListener("pointercancel", Gt),
      window.addEventListener("keydown", (t) => {
       ((P[t.key] = !0),
        (" " !== t.key && "Enter" !== t.key && "z" !== t.key) ||
         M ||
         (function () {
          const [t, e] = O[g.dir];
          Ht(g.x + t, g.y + e);
         })());
      }),
      window.addEventListener("keyup", (t) => {
       P[t.key] = !1;
      }));
    } else toast("3D 引擎載入失敗，請檢查網路後重新整理。", 8e3);
   },
   load: function (t, e, a, s) {
    ((h = MAPS[t]), (G.state.map = t), (T = q[h.theme || t] || q.city), (m = h.rows.map((t) => t.split(""))));
    const o = G.state.tiles[t] || {};
    (Object.keys(o).forEach((t) => {
     const [e, a] = t.split(",").map(Number);
     m[a] && (m[a][e] = o[t]);
    }),
     u.forEach((t) => ft(t)),
     (u = []));
    const i = $("#monTags");
    i && (i.innerHTML = "");
    const r = h.theme || t,
     l = (t, e) => {
      const a = m[e][t];
      BLOCK.has(a) &&
       !"CXrs".includes(a) &&
       (m[e][t] = "cave" === (THEME_BASE[r] || r) || "mine" === r ? (h.floorCh || "c") : "school" === (THEME_BASE[r] || r) ? "G" : "pier" === r ? "k" : ".");
     };
    ((h.npcs || []).forEach((t, e) => {
     (t.flag && !G.flagOk(t.flag)) ||
      (l(t.x, t.y),
      u.push({ kind: "npc", ...t, solid: 1, dir: "number" == typeof t.dir ? t.dir : j[t.dir] || 0, seed: e + 3 }));
    }),
     (h.objs || []).forEach((t) => {
      ("trigger" === t.type && G.state.flags["done_" + t.scene]) ||
       ("pickup" === t.type && G.state.flags["got_" + t.id]) ||
       ("station" === t.type && "mirrorMaze" === t.scene && G.state.flags.mazeOpen
        ? (m[t.y][t.x] = "c")
        : u.push({ kind: t.type, ...t, solid: "trigger" !== t.type && "pickup" !== t.type }));
     }),
     (h.myths || []).forEach((t) => {
      "beaten" !== G.state.dex[t.id] &&
       "recruited" !== G.state.dex[t.id] &&
       (l(t.x, t.y), u.push(et(t.id, t.x, t.y, { myth: 1, home: [t.x, t.y] })));
     }),
     (h.elites || []).forEach((t) => {
      (l(t.x, t.y), u.push(et(t.id, t.x, t.y, { elite: 1, home: [t.x, t.y], rematch: !!G.state.flags["elite_" + t.id] })));
     }),
     (h.spawns || []).forEach((t) => {
      for (let s = 0; s < t.n; s++)
       for (let s = 0; s < 40; s++) {
        const s = t.rect,
         o = s[0] + rnd(s[2] - s[0]),
         n = s[1] + rnd(s[3] - s[1]);
        if (kt(o, n) && Math.abs(o - e) + Math.abs(n - a) > 5) {
         {
          const e = pick(t.ids);
          u.push(et(e, o, n, { rect: s, rank: tt(e, t.ranks || h.ranks) }));
         }
         break;
        }
       }
     }),
     (g = {
      x: e,
      y: a,
      px: e,
      pz: a,
      fx: e,
      fz: a,
      tx: e,
      tz: a,
      t: 1,
      dir: "number" == typeof s ? s : j[s] || 0,
      path: [],
      moving: !1,
      walkT: 0,
     }),
     (y = Array.from({ length: 10 }, (t, s) => {
      for (const [t, o] of [
       [-1, 0],
       [1, 0],
       [0, -1],
       [0, 1],
      ]) {
       const n = e + t * Math.ceil(s / 2),
        i = a + o * Math.ceil(s / 2);
       if (s && m[i] && !BLOCK.has(m[i][n] || " ")) return [n, i];
      }
      return [e, a];
     })),
     n && (st(), ht(), ot()),
     at(),
     (S.x = e + 0.5),
     (S.z = a + 0.5),
     ($("#hudPlace").textContent = h.name),
     (function (t) {
      const e = $("#placeBanner");
      if (!e) return;
      ((e.querySelector("b").textContent = t), e.classList.remove("show"), e.offsetWidth, e.classList.add("show"));
     })(h.name),
     Music.play(h.music, "explore"),
     h.smokeMap && Music.setFog(G.smokeLevel()));
   },
   start: function () {
    k || ((k = !0), requestAnimationFrame(zt));
   },
   setTile: function (t, e, a) {
    ((m[e][t] = a),
     (G.state.tiles[G.state.map] = G.state.tiles[G.state.map] || {}),
     (G.state.tiles[G.state.map][t + "," + e] = a),
     n && st());
   },
   pickTile: Lt,
   removeEnt: function (t) {
    t.gone = 1;
   },
   findEnt: function (t) {
    return u.find((e) => !e.gone && t(e));
   },
   spawnResidues: at,
   buildStatic: () => n && st(),
   refreshParty: () => n && g && ht(),
   pause() {
    ((M = !0), g && (g.path = []));
   },
   resume() {
    G.locked || Dialog.open || Battle.active || (M = !1);
   },
   grace(t) {
    w = performance.now() + (t || 1200);
   },
   get paused() {
    return M;
   },
   get player() {
    return g;
   },
   get map() {
    return h;
   },
   get ents() {
    return u;
   },
   tileAt: I,
   T: 1,
   get renderer() {
    return n;
   },
   get camera() {
    return e;
   },
   get theme() {
    return T;
   },
   countTiles(t) {
    let e = 0;
    return (
     m.forEach((a) =>
      a.forEach((a) => {
       a === t && e++;
      }),
     ),
     e
    );
   },
   teleport(t, e) {
    ((g.x = t), (g.y = e), (g.px = g.fx = t), (g.pz = g.fz = e), (g.path = []), (g.moving = !1));
   },
   snapshot: function () {
    const t = document.createElement("canvas");
    return ((t.width = i.width), (t.height = i.height), n && h && (Bt(), t.getContext("2d").drawImage(i, 0, 0)), t);
   },
   shake(t) {
    C = t || 0.3;
   },
   cine(t) {
    R = t ? 1 : 0;
   },
   canvasTex: z,
   freeObj: B,
   propMat: Q,
   spriteMesh: function (t, e, a) {
    const s = new THREE.PlaneGeometry(it * (e || 1), nt * (a || 1));
    s.translate(0, (nt * (a || 1)) / 2, 0);
    const o = z(t.canvas),
     n = new THREE.MeshLambertMaterial({
      map: o,
      alphaTest: 0.5,
      side: THREE.DoubleSide,
      emissive: new THREE.Color(3815994),
      emissiveMap: o,
     }),
     i = new THREE.Mesh(s, n);
    return (
     (i.rotation.x = -0.22),
     (i.castShadow = !0),
     (i.customDepthMaterial = V(o)),
     (i.userData.sheet = t),
     (i.userData.tex = o),
     i
    );
   },
   setFrame: rt,
   shadowBlob: lt,
   depthMat: V,
   THEMES: q,
   GeoBuf: F,
   Tiles: Tiles,
  };
 })();
const Particles = (() => {
  let t = null,
   e = [],
   a = null,
   s = [];
  const o = [];
  return {
   reset: function (o, n, i, r) {
    ((a = o), (e = []), (s = []));
    const l = i[0].length,
     c = i.length,
     d = n.fireflies ? 60 : n.dust ? 70 : 30,
     f = new Float32Array(3 * d),
     p = new Float32Array(3 * d);
    for (let t = 0; t < d; t++) {
     const a = {
      x: Math.random() * l,
      y: 0.3 + 2 * Math.random(),
      z: Math.random() * c,
      ph: 6 * Math.random(),
      sp: 0.2 + 0.4 * Math.random(),
     };
     e.push(a);
     const s = new THREE.Color(n.fireflies ? 14221194 : n.dust ? 16769200 : 16777215);
     p.set([s.r, s.g, s.b], 3 * t);
    }
    const h = new THREE.BufferGeometry();
    (h.setAttribute("position", new THREE.BufferAttribute(f, 3)),
     h.setAttribute("color", new THREE.BufferAttribute(p, 3)));
    const m = Engine.canvasTex(Tiles.PROPS.glow(), "p_glow_pts");
    if (
     ((t = new THREE.Points(
      h,
      new THREE.PointsMaterial({
       size: n.fireflies ? 0.22 : 0.12,
       map: m,
       vertexColors: !0,
       transparent: !0,
       depthWrite: !1,
       blending: THREE.AdditiveBlending,
       opacity: n.fireflies || n.dust ? 0.9 : 0.35,
      }),
     )),
     o.add(t),
     n.smoke || r.smoke)
    )
     for (let t = 0; t < 14; t++) {
      const t = new THREE.Mesh(new THREE.PlaneGeometry(5, 3), Engine.propMat("smoke", { basic: 1, opacity: 0.6 }));
      (t.position.set(Math.random() * l, 0.8 + 1.5 * Math.random(), Math.random() * c),
       (t.rotation.x = -0.6),
       (t.userData.v = 0.2 + 0.3 * Math.random()),
       o.add(t),
       s.push(t));
     }
   },
   update: function (n, i, r, l) {
    if (!t) return;
    const c = t.geometry.attributes.position,
     d = performance.now() / 1e3;
    (e.forEach((t, e) => {
     ((t.x += Math.sin(d * t.sp + t.ph) * n * 0.3),
      (t.z += Math.cos(d * t.sp * 0.7 + t.ph) * n * 0.3),
      c.setXYZ(e, t.x, t.y + 0.2 * Math.sin(1.3 * d + t.ph), t.z));
    }),
     (c.needsUpdate = !0),
     (t.material.opacity = 0.35 + 0.1 * Math.sin(2 * d) + (t.material.size > 0.15 ? 0.4 : 0.3)),
     s.forEach((t) => {
      ((t.position.x += t.userData.v * n),
       t.position.x > 30 && (t.position.x = -6),
       (t.material.opacity = Math.min(0.75, 0.15 + 0.8 * l)));
     }),
     i.forEach((t) => {
      if (!t.emit) return;
      t.acc = (t.acc || 0) + n;
      const e = "fire" === t.emit ? 0.06 : 0.25;
      for (; t.acc > e;) {
       t.acc -= e;
       const s = new THREE.Mesh(
        new THREE.PlaneGeometry("fire" === t.emit ? 0.12 : 0.9, "fire" === t.emit ? 0.12 : 0.9),
        "fire" === t.emit
         ? Engine.propMat("spark", { add: 1, color: 16751162 })
         : Engine.propMat("smoke", { basic: 1, opacity: 0.55 }),
       );
       (s.position.set(t.x + 0.3 + 0.4 * Math.random(), "fire" === t.emit ? 0.4 : 2.9, t.y + 0.5),
        (s.userData = {
         life: "fire" === t.emit ? 0.9 : 3,
         v: "fire" === t.emit ? 1.2 : 0.5,
         max: "fire" === t.emit ? 0.9 : 3,
        }),
        a.add(s),
        o.push(s));
      }
     }));
    for (let t = o.length - 1; t >= 0; t--) {
     const e = o[t];
     ((e.userData.life -= n), (e.position.y += e.userData.v * n), (e.position.x += Math.sin(3 * d + t) * n * 0.2));
     const s = e.userData.life / e.userData.max;
     (e.scale.setScalar(e.userData.max > 1 ? 1 + 1.5 * (1 - s) : s),
      (e.userData.life <= 0 || e.parent !== a) &&
       (e.parent && e.parent.remove(e), e.geometry.dispose(), o.splice(t, 1)));
    }
   },
  };
 })();
const Battle3D = (() => {
  let t,
   e,
   a = !1,
   s = 0,
   o = null,
   n = null,
   i = null,
   r = !1,
   l = [],
   c = {},
   d = [],
   f = 0,
   p = [],
   h = null,
   m = 0;
  const u = {
    school: "stonef",
    forest: "dgrass0",
    village: "grass1",
    cave: "cave",
    plain: "shgrass",
    city: "road",
    mine: "cave",
    port: "road",
    pier: "pier",
    volt: "road",
    wilds: "shgrass",
    cradle: "cave",
    twin: "shgrass",
    tower: "cave",
    home: "road",
    pylon: "shgrass",
    summit: "cave",
    library: "wood",
    tribe: "grass1",
    plaza: "grass2",
    altar: "stonef",
    harbor: "sand",
    street: "road",
    demolish: "road",
    field: "shgrass",
    mount: "grass0",
    noontower: "dirt",
    lantern: "road",
    museum: "stonef",
    nightmaze: "stonef",
    city: "road",
   },
   g = {
    school: ["wall"],
    forest: ["dtree"],
    village: ["tree", "house"],
    cave: ["rock"],
    plain: ["wcrop", "tree"],
    city: ["house", "tree"],
    mine: ["rock"],
    port: ["house", "lampOn"],
    pier: ["lampOn"],
    volt: ["house", "lampOn"],
    wilds: ["wcrop", "tree"],
    cradle: ["rock"],
    twin: ["tree", "wcrop"],
    tower: ["rock"],
    home: ["house", "lampOn"],
    pylon: ["tree", "wcrop"],
    summit: ["rock"],
    library: ["wall"],
    tribe: ["slate", "tree"],
    plaza: ["tree", "shrine"],
    altar: ["statue", "rock"],
    harbor: ["boat", "house"],
    street: ["arcade", "lanternR"],
    demolish: ["house", "arcade"],
    field: ["gcrop", "tree"],
    mount: ["tree", "boat"],
    noontower: ["wcrop", "rock"],
    lantern: ["house", "lanternR"],
    museum: ["wall"],
    nightmaze: ["lanternRoff", "wall"],
   };
  function y() {
   if (!e) return;
   const a = window.innerWidth / window.innerHeight,
    s = a < 1,
    o = s ? -0.3 : 0.4;
   if (
    ((e.aspect = a),
    e.position.set(o, s ? 6.8 : 3.9, s ? 15.5 / Math.max(0.5, a) : 11),
    e.lookAt(o, 0.55, 0.3),
    e.updateProjectionMatrix(),
    (e.userData.base = e.position.clone()),
    (e.userData.look = new THREE.Vector3(o, 0.55, 0.3)),
    (e.userData.portrait = s),
    t && t.fog)
   ) {
    const a = Math.max(0, e.position.z - 11);
    ((t.fog.near = 9 + a), (t.fog.far = 26 + a));
   }
  }
  function b(t, e) {
   return new Promise((a) => {
    p.push({ dur: G.fastText ? 0.02 : t, t: 0, fn: e, res: a });
   });
  }
  window.addEventListener("resize", () => {
   r && y();
  });
  const w = (t) => 1 - Math.pow(1 - t, 3);
  function k(t) {
   const a = t.clone().project(e);
   return { x: ((a.x + 1) / 2) * window.innerWidth, y: ((1 - a.y) / 2) * window.innerHeight };
  }
  function $(a, s) {
   const o = Math.random() < 0.35,
    n = new THREE.Mesh(
     new THREE.CircleGeometry(o ? 0.22 + 0.2 * Math.random() : 0.07 + 0.05 * Math.random(), 10),
     new THREE.MeshBasicMaterial({
      color: o ? 1705490 : Math.random() < 0.65 ? 16718362 : 16742944,
      transparent: !0,
      opacity: o ? 0.55 : 1,
      depthWrite: !1,
      fog: !1,
     }),
    ),
    i = a.g.position,
    r = a.sz || 2;
   (n.position.set(
    i.x + (Math.random() - 0.5) * r,
    i.y + Math.random() * FOE_H(a) * 1.05,
    i.z + (Math.random() - 0.5) * r * 0.6,
   ),
    t.add(n));
   const l = (0.6 + 1.1 * Math.random()) * (s || 1),
    c = 6 * Math.random();
   d.push({
    obj: n,
    life: 1.3,
    update: (t) => {
     ((n.position.y += 0.016 * l * 1.2),
      (n.position.x += 0.004 * Math.sin(3 * f + c)),
      n.lookAt(e.position),
      (n.material.opacity = Math.min(o ? 0.55 : 1, t.life / 0.8)),
      o && n.scale.multiplyScalar(1.012));
    },
   });
  }
  function M(e, a) {
   const s = l[e];
   if (!s) return;
   const o = document.createElement("canvas");
   ((o.width = 64), (o.height = 64));
   const n = o.getContext("2d");
   ((n.strokeStyle = a || "#ffffff"),
    (n.lineWidth = 6),
    (n.lineCap = "round"),
    n.beginPath(),
    n.arc(10, 54, 48, -1.4, -0.1),
    n.stroke(),
    (n.strokeStyle = "#ffffff"),
    (n.lineWidth = 2),
    n.stroke());
   const i = new THREE.Mesh(
    new THREE.PlaneGeometry(0.9 * s.sz, 0.9 * s.sz),
    new THREE.MeshBasicMaterial({
     map: Engine.canvasTex(o),
     transparent: !0,
     blending: THREE.AdditiveBlending,
     depthWrite: !1,
     fog: !1,
    }),
   );
   (i.position.copy(s.g.position).add(new THREE.Vector3(0, 0.55 * FOE_H(s), 0.3)),
    t.add(i),
    d.push({
     obj: i,
     life: 0.3,
     update: (t) => {
      ((t.obj.material.opacity = t.life / 0.3), (t.obj.rotation.z -= 0.08));
     },
    }));
  }
  function x(e, a, s, o, n) {
   for (let i = 0; i < (s || 14); i++) {
    const s = new THREE.Mesh(
     new THREE.PlaneGeometry(0.16, 0.16),
     Engine.propMat("spark", { add: 1, color: a || 16777215 }),
    );
    (s.position.copy(e), t.add(s));
    const i = new THREE.Vector3(
     (Math.random() - 0.5) * (o || 3),
     Math.random() * (n || 3),
     1.5 * (Math.random() - 0.5),
    );
    d.push({
     obj: s,
     life: 0.6 + 0.3 * Math.random(),
     update: (t, e) => {
      (t.obj.position.addScaledVector(i, e), (i.y -= 4 * e), t.obj.scale.setScalar(Math.max(0.1, 1.5 * t.life)));
     },
    });
   }
  }
  async function v(e, a, s, o, n, foeId) {
   n = n || 1;
   const i = e && "object" == typeof e ? e : null,
    r = i ? null : c[e],
    f = l[a];
   if (!f) return;
   const p =
     i && i.pos
      ? i.pos.clone().add(new THREE.Vector3(-0.3, 0.9, 0))
      : r
        ? r.g.position.clone().add(new THREE.Vector3(-0.3, 1.1, 0))
        : f.g.position.clone().add(new THREE.Vector3(0, 0.55 * FOE_H(f), 0)),
    h = f.g.position.clone().add(new THREE.Vector3(0, 0.55 * FOE_H(f), 0.2)),
    [m, u] = o ? [h, p] : [p, h],
    colHex = foeId === "statue" ? 0xb49cff : foeId === "shadow" ? 0x9a4dff : foeId === "ji" ? 0xf5cc5a : s || 16774048,
    g = m.distanceTo(u),
    dir = u.clone().sub(m).normalize(),
    quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir),
    beamGrp = new THREE.Group();
   beamGrp.position.copy(m).lerp(u, 0.5);
   beamGrp.quaternion.copy(quat);
   const core = new THREE.Mesh(
    new THREE.CylinderGeometry(0.11 * n, 0.16 * n, g, 12, 1, !0),
    new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: !0, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: !1, side: THREE.DoubleSide, fog: !1 }),
   );
   const outer = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28 * n, 0.36 * n, g, 12, 1, !0),
    new THREE.MeshBasicMaterial({ color: colHex, transparent: !0, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: !1, side: THREE.DoubleSide, fog: !1 }),
   );
   beamGrp.add(outer, core);
   for (let k = 0; k < 4; k++) {
    const ring = new THREE.Mesh(
     new THREE.TorusGeometry((0.28 + 0.08 * k) * n, 0.03 * n, 8, 20),
     new THREE.MeshBasicMaterial({ color: colHex, transparent: !0, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: !1, fog: !1 }),
    );
    ring.rotation.x = Math.PI / 2;
    ring.position.y = (k / 3 - 0.5) * g * 0.72;
    ring.userData.k = k;
    beamGrp.add(ring);
   }
   t.add(beamGrp);
   // Spiral 3D light particles along the beam path
   const pCnt = Math.round(34 * Math.min(2, n));
   const pPos = new Float32Array(pCnt * 3), pCol = new Float32Array(pCnt * 3);
   const c1 = new THREE.Color(colHex), c2 = new THREE.Color(0xffffff);
   for (let k = 0; k < pCnt; k++) {
    const f0 = k / pCnt, ang = k * 0.95, rad = (0.18 + 0.22 * Math.sin(f0 * Math.PI)) * n;
    const pt = m.clone().lerp(u, f0).add(new THREE.Vector3(Math.cos(ang) * rad, Math.sin(ang) * rad, Math.sin(ang * 0.7) * rad));
    pPos.set([pt.x, pt.y, pt.z], k * 3);
    const mc = k % 2 ? c1 : c2;
    pCol.set([mc.r, mc.g, mc.b], k * 3);
   }
   const pGeo = new THREE.BufferGeometry();
   pGeo.setAttribute("position", new THREE.BufferAttribute(pPos, 3));
   pGeo.setAttribute("color", new THREE.BufferAttribute(pCol, 3));
   const pts = new THREE.Points(pGeo, new THREE.PointsMaterial({ size: 0.34 * n, map: softGlowTex(), vertexColors: !0, transparent: !0, depthWrite: !1, blending: THREE.AdditiveBlending, fog: !1 }));
   t.add(pts);
   r && (r.act = "cast");
   d.push({
    obj: beamGrp,
    life: 0.52,
    update: (st) => {
     const k = 1 - st.life / 0.52;
     core.material.opacity = 1 - k;
     outer.material.opacity = 0.65 * (1 - k);
     beamGrp.scale.set(1 + 0.35 * k, 1, 1 + 0.35 * k);
     beamGrp.children.forEach((ch) => {
      if (ch.userData.k != null) {
       ch.scale.setScalar(1 + 1.1 * k);
       ch.material.opacity = 0.85 * (1 - k);
      }
     });
    },
   });
   d.push({
    obj: pts,
    life: 0.55,
    update: (st) => {
     pts.material.opacity = Math.max(0, st.life / 0.55);
     pts.rotation.z += 0.04;
    },
   });
   O(u, "#" + new THREE.Color(colHex).getHexString(), 1.15 * n);
   x(u, colHex, 24, 3.2, 2.8);
   await b(0.45, () => {});
   r && (r.act = null);
  }
  const L = {};
  function E(t, e, a, s) {
   if (L[t]) return L[t];
   const o = document.createElement("canvas");
   ((o.width = e), (o.height = a), s(o.getContext("2d"), e, a));
   const n = new THREE.CanvasTexture(o);
   return ((n.encoding = THREE.sRGBEncoding), (n.userData.keep = 1), (L[t] = n), n);
  }
  const T = "#4a2e1c",
   softGlowTex = () =>
    E("softglow3d", 128, 128, (c) => {
     const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
     g.addColorStop(0, "rgba(255,255,255,1)");
     g.addColorStop(0.22, "rgba(255,255,255,0.85)");
     g.addColorStop(0.55, "rgba(255,255,255,0.28)");
     g.addColorStop(1, "rgba(255,255,255,0)");
     c.fillStyle = g;
     c.fillRect(0, 0, 128, 128);
    }),
   sparkStarTex = () =>
    E("sparkflare3d", 128, 128, (c) => {
     const g = c.createRadialGradient(64, 64, 0, 64, 64, 58);
     g.addColorStop(0, "rgba(255,255,255,1)");
     g.addColorStop(0.25, "rgba(255,255,255,0.55)");
     g.addColorStop(1, "rgba(255,255,255,0)");
     c.fillStyle = g;
     c.fillRect(0, 0, 128, 128);
     c.save();
     c.translate(64, 64);
     for (let a = 0; a < 2; a++) {
      const lg = c.createLinearGradient(-60, 0, 60, 0);
      lg.addColorStop(0, "rgba(255,255,255,0)");
      lg.addColorStop(0.5, "rgba(255,255,255,0.92)");
      lg.addColorStop(1, "rgba(255,255,255,0)");
      c.fillStyle = lg;
      c.fillRect(-60, -3.5, 120, 7);
      c.rotate(Math.PI / 2);
     }
     c.restore();
    }),
   C = () =>
    E("leaf", 64, 64, (t) => {
     (t.beginPath(),
      t.moveTo(6, 58),
      t.quadraticCurveTo(4, 12, 58, 6),
      t.quadraticCurveTo(54, 54, 6, 58),
      (t.fillStyle = "#7fc66a"),
      t.fill(),
      (t.lineWidth = 4),
      (t.strokeStyle = T),
      t.stroke(),
      t.beginPath(),
      t.moveTo(8, 56),
      t.lineTo(50, 14),
      (t.strokeStyle = "#3f7a3a"),
      (t.lineWidth = 3),
      t.stroke());
    }),
   R = () =>
    E("mirrorfx", 96, 128, (t) => {
     ((t.fillStyle = "#b07a45"),
      t.fillRect(4, 4, 88, 120),
      (t.fillStyle = "#dff4ff"),
      t.fillRect(14, 14, 68, 100),
      (t.fillStyle = "#ffffff"),
      t.beginPath(),
      t.moveTo(22, 40),
      t.lineTo(44, 20),
      t.lineTo(50, 20),
      t.lineTo(26, 46),
      t.fill(),
      (t.lineWidth = 5),
      (t.strokeStyle = T),
      t.strokeRect(4, 4, 88, 120));
    }),
   H = () =>
    E("ring", 128, 128, (t) => {
     ((t.lineWidth = 12),
      (t.strokeStyle = "#ffffff"),
      t.beginPath(),
      t.arc(64, 64, 52, 0, 7),
      t.stroke(),
      (t.lineWidth = 3),
      (t.strokeStyle = "rgba(74,46,28,.7)"),
      t.beginPath(),
      t.arc(64, 64, 59, 0, 7),
      t.stroke(),
      t.beginPath(),
      t.arc(64, 64, 45, 0, 7),
      t.stroke());
    });
  function P(t, e, a, s) {
   s = s || {};
   const o = new THREE.Mesh(
    new THREE.PlaneGeometry(e, a),
    new THREE.MeshBasicMaterial({
     map: t,
     color: s.color || 16777215,
     transparent: !0,
     depthWrite: !1,
     depthTest: !1 !== s.depthTest,
     blending: s.add ? THREE.AdditiveBlending : THREE.NormalBlending,
     side: THREE.DoubleSide,
     fog: !1,
    }),
   );
   return ((o.renderOrder = s.order || 12), o);
  }
  const j = (e, a, s) => {
   (t.add(e), d.push({ obj: e, life: a, max: a, update: s }));
  };
  function spawnParticles3D(origin, opts) {
   opts = opts || {};
   const cnt = opts.count || 32,
    cols = opts.colors || [opts.color || "#ffe88a", "#ffffff"],
    spd = opts.speed || 3.4,
    grav = opts.gravity != null ? opts.gravity : -2.5,
    swirl = opts.swirl || 0,
    life = opts.life || 0.75,
    sz = opts.size || 0.28,
    spread = opts.spread || 0.35,
    pos = new Float32Array(cnt * 3),
    col = new Float32Array(cnt * 3),
    vel = [];
   for (let i = 0; i < cnt; i++) {
    const ox = (Math.random() - 0.5) * spread,
     oy = (Math.random() - 0.5) * spread,
     oz = (Math.random() - 0.5) * spread;
    pos[i * 3] = origin.x + ox;
    pos[i * 3 + 1] = origin.y + oy;
    pos[i * 3 + 2] = origin.z + oz;
    const c = new THREE.Color(cols[i % cols.length]);
    col[i * 3] = c.r;
    col[i * 3 + 1] = c.g;
    col[i * 3 + 2] = c.b;
    const th = Math.random() * Math.PI * 2,
     ph = Math.acos(2 * Math.random() - 1),
     v = spd * (0.45 + 0.75 * Math.random());
    vel.push(
     new THREE.Vector3(
      opts.vx != null ? opts.vx + (Math.random() - 0.5) * spd : Math.sin(ph) * Math.cos(th) * v,
      opts.vy != null ? opts.vy + Math.random() * spd * 0.6 : Math.abs(Math.cos(ph)) * v * 0.85 + 0.4,
      opts.vz != null ? opts.vz + (Math.random() - 0.5) * spd : Math.sin(ph) * Math.sin(th) * v,
     ),
    );
   }
   const geo = new THREE.BufferGeometry();
   geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
   geo.setAttribute("color", new THREE.BufferAttribute(col, 3));
   const mat = new THREE.PointsMaterial({
    size: sz,
    map: opts.flare ? sparkStarTex() : softGlowTex(),
    vertexColors: !0,
    transparent: !0,
    opacity: 1,
    depthWrite: !1,
    blending: THREE.AdditiveBlending,
    fog: !1,
   });
   const pts = new THREE.Points(geo, mat);
   pts.renderOrder = 14;
   j(pts, life, (st, dt) => {
    const p = geo.attributes.position,
     k = 1 - st.life / st.max;
    for (let i = 0; i < cnt; i++) {
     const v = vel[i];
     v.y += grav * dt;
     if (swirl) {
      const dx = p.getX(i) - origin.x,
       dz = p.getZ(i) - origin.z;
      p.setX(i, p.getX(i) + (v.x - dz * swirl) * dt);
      p.setZ(i, p.getZ(i) + (v.z + dx * swirl) * dt);
     } else {
      p.setX(i, p.getX(i) + v.x * dt);
      p.setZ(i, p.getZ(i) + v.z * dt);
     }
     p.setY(i, Math.max(0.03, p.getY(i) + v.y * dt));
     v.multiplyScalar(0.975);
    }
    p.needsUpdate = !0;
    mat.opacity = k < 0.2 ? k / 0.2 : Math.max(0, 1 - (k - 0.2) / 0.8);
   });
   return pts;
  }
  function O(pos, col, sc) {
   const sz = sc || 1,
    cStr = col || "#ffd84a",
    cHex = new THREE.Color(cStr).getHex();
   // 1) Volumetric soft radial additive glow flash
   const glow = P(softGlowTex(), 1.9 * sz, 1.9 * sz, { add: 1, color: cHex, order: 14 });
   glow.position.copy(pos).add(new THREE.Vector3(0, 0, 0.25));
   j(glow, 0.42, (st) => {
    const k = 1 - st.life / st.max;
    glow.scale.setScalar(0.45 + 1.35 * k);
    glow.material.opacity = (1 - k) * 0.95;
   });
   // 2) Crisp 4-point lens-flare glint (no spiky sun polygon)
   const flare = P(sparkStarTex(), 1.5 * sz, 1.5 * sz, { add: 1, color: 0xffffff, order: 15 });
   flare.position.copy(pos).add(new THREE.Vector3(0, 0, 0.3));
   flare.rotation.z = Math.random() * 0.8;
   j(flare, 0.36, (st) => {
    const k = 1 - st.life / st.max;
    flare.scale.setScalar(k < 0.25 ? 0.4 + 3.2 * k : 1.2 - 0.5 * k);
    flare.rotation.z += 0.06;
    flare.material.opacity = 1 - k;
   });
   // 3) 3D tilted expanding luminous torus shockwave
   const ring = new THREE.Mesh(
    new THREE.TorusGeometry(0.48 * sz, 0.045 * sz, 8, 28),
    new THREE.MeshBasicMaterial({ color: cHex, transparent: !0, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: !1, fog: !1 }),
   );
   ring.position.copy(pos);
   ring.rotation.set(Math.PI * (0.25 + 0.3 * Math.random()), (Math.random() - 0.5) * 0.6, 0);
   j(ring, 0.45, (st) => {
    const k = 1 - st.life / st.max;
    ring.scale.setScalar(0.5 + 1.8 * k);
    ring.material.opacity = 0.9 * (1 - k);
   });
   // 4) 3D glittering particle motes burst
   spawnParticles3D(pos, {
    count: Math.round(18 + 14 * Math.min(2, sz)),
    colors: [cStr, "#ffffff", "#fff5c8"],
    speed: 2.6 * Math.min(1.8, sz),
    gravity: -2.0,
    life: 0.58,
    size: 0.24 * Math.min(1.5, Math.max(0.85, sz)),
    flare: sz >= 1.4,
   });
  }
  const I = {};
  function q(t, e, a, s) {
   for (let o = 0; o < (a || 12); o++) {
    const a = e[o % e.length],
     n =
      I[a] ||
      (I[a] = Object.assign(
       new THREE.MeshLambertMaterial({ color: new THREE.Color(a).convertSRGBToLinear(), side: THREE.DoubleSide }),
       { userData: { keep: 1 } },
      )),
     i = new THREE.Mesh(new THREE.PlaneGeometry(0.12 + 0.1 * Math.random(), 0.07 + 0.06 * Math.random()), n);
    i.position.copy(t);
    const r = s || 3,
     l = new THREE.Vector3((Math.random() - 0.5) * r, Math.random() * r * 0.9 + 0.6, (Math.random() - 0.2) * r * 0.6),
     c = new THREE.Vector3(12 * Math.random(), 12 * Math.random(), 12 * Math.random());
    j(i, 0.9 + 0.4 * Math.random(), (t, e) => {
     (t.obj.position.addScaledVector(l, e),
      (l.y -= 6 * e),
      l.multiplyScalar(0.985),
      t.obj.position.y < 0.03 && ((t.obj.position.y = 0.03), l.set(0, 0, 0), c.multiplyScalar(0.8)),
      (t.obj.rotation.x += c.x * e),
      (t.obj.rotation.y += c.y * e),
      (t.obj.rotation.z += c.z * e));
    });
   }
  }
  function _(t, e, a, s) {
   const o = P(H(), 1, 1, { color: e || 16777215, order: 11 });
   ((o.rotation.x = -Math.PI / 2),
    o.position.set(t.x, 0.05, t.z),
    j(o, s || 0.55, (t) => {
     const e = 1 - t.life / t.max;
     (t.obj.scale.setScalar(0.3 + e * (a || 2.4)), (t.obj.material.opacity = 1 - e));
    }));
  }
  const D = {
   elec: ["#fff04a", ["#fff04a", "#ffffff", "#8ad8ff"]],
   phys: ["#fff3a0", ["#f6e7c8", "#e8c07a", "#ffffff"]],
   light: ["#ffe27a", ["#fff3a0", "#ffd84a", "#fffaf0"]],
   refl: ["#bfe6ff", ["#dff4ff", "#9fd0f0", "#ffffff"]],
   renew: ["#8fe08a", ["#7fc66a", "#b8e8a0", "#f6efdc"]],
   eco: ["#9ad8ff", ["#9ad8ff", "#f6efdc", "#ffe27a"]],
   truth: ["#ffe88a", ["#fff7cc", "#ffd24a", "#8ad8ff"]],
   faith: ["#c4a6ff", ["#e6d8ff", "#ffd27a", "#8ad8ff"]],
   street: ["#e8784a", ["#d85a3a", "#f4c88a", "#c87a52"]],
   nature: ["#7ce07a", ["#a8f08a", "#ffd86a", "#7ad8f0"]],
   fest: ["#ff8844", ["#ff5a4a", "#ffd24a", "#fff2a8"]],
   heal: ["#88f0a8", ["#c8ffd8", "#88f0a8", "#fff6b0"]],
   dark: ["#9a5aff", ["#4a3a6a", "#7a5aaa", "#2a2236"]],
   fire: ["#ff8a3a", ["#2a2228", "#ff8a3a", "#ffd84a"]],
   smoke: ["#a8a4b0", ["#7e7a84", "#a8a4b0", "#5a5660"]],
  };
  function B(t, e, a) {
   const [s, o] = D[a] || D.phys;
   if ("miss" === e) return void q(t, ["#c8c2b4"], 5, 1.5);
   if ("resist" === e) return (O(t, "#b8c0cc", 0.7), void q(t, ["#b8c0cc", "#8a92a0"], 6, 1.6));
   const n = "crit" === e,
    i = "weak" === e || n;
   (O(t, n ? "#fff6c0" : i ? "#ffd84a" : s, n ? 2.3 : i ? 1.5 : 1),
    q(t, o, n ? 36 : i ? 22 : 12, n ? 5.5 : i ? 4 : 3),
    _(t, new THREE.Color(s), n ? 3.8 : i ? 3.2 : 2),
    x(t, new THREE.Color(s).getHex(), n ? 30 : i ? 18 : 8, n ? 3.5 : 2.5, 2.5),
    (m = Math.max(m, n ? 0.75 : i ? 0.4 : 0.18)));
  }
  const z = (t) =>
   t.f
    ? t.f.g.position.clone().add(new THREE.Vector3(0, 0.55 * FOE_H(t.f), 0.2))
    : t.p.g.position.clone().add(new THREE.Vector3(0, 0.9, 0.2));
  function A(e, a, s, o, sk) {
   o = o || 0.45;
   const [n, cols] = D[s] || D.light,
    i = new THREE.Group();
   t.add(i);
   i.position.copy(e);
   const dirVec = a.clone().sub(e).normalize();
   if ("arrow" === sk) {
    const shaft = new THREE.Mesh(
     new THREE.CylinderGeometry(0.035, 0.035, 1.05, 6),
     new THREE.MeshBasicMaterial({ color: 0xb8ff9a, fog: !1 }),
    );
    shaft.rotation.z = Math.PI / 2;
    const tip = new THREE.Mesh(
     new THREE.ConeGeometry(0.11, 0.28, 6),
     new THREE.MeshBasicMaterial({ color: 0xfff3a0, fog: !1 }),
    );
    tip.rotation.z = -Math.PI / 2;
    tip.position.x = 0.58;
    const halo = P(softGlowTex(), 0.9, 0.9, { add: 1, color: 0x7ce07a });
    i.add(shaft, tip, halo);
    i.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), dirVec);
   } else if ("tile" === sk) {
    const tile = new THREE.Mesh(
     new THREE.CylinderGeometry(0.32, 0.32, 0.06, 8, 1, !1, 0, Math.PI * 0.8),
     new THREE.MeshLambertMaterial({ color: 0xc9583e, side: THREE.DoubleSide }),
    );
    tile.rotation.x = Math.PI / 2;
    const glow = P(softGlowTex(), 0.85, 0.85, { add: 1, color: 0xff9a5a });
    i.add(tile, glow);
   } else if ("ink" === sk) {
    const pen = new THREE.Mesh(
     new THREE.ConeGeometry(0.14, 0.72, 6),
     new THREE.MeshBasicMaterial({ color: 0xffdf70, fog: !1 }),
    );
    pen.rotation.z = -Math.PI / 2;
    const aura = P(softGlowTex(), 1.15, 1.15, { add: 1, color: 0xffe88a });
    i.add(pen, aura);
    i.quaternion.setFromUnitVectors(new THREE.Vector3(1, 0, 0), dirVec);
   } else if ("riddle" === sk) {
    const orb = new THREE.Mesh(
     new THREE.SphereGeometry(0.16, 10, 8),
     new THREE.MeshBasicMaterial({ color: 0xff8a3a, fog: !1 }),
    );
    const tail = P(sparkStarTex(), 1.0, 1.0, { add: 1, color: 0xffd24a });
    i.add(orb, tail);
   } else if ("giant_rubble" === sk) {
    const rock = new THREE.Mesh(
     new THREE.DodecahedronGeometry(0.3, 0),
     new THREE.MeshLambertMaterial({ color: 0x8a8680, flatShading: !0 }),
    );
    const notice = new THREE.Mesh(
     new THREE.BoxGeometry(0.32, 0.42, 0.05),
     new THREE.MeshBasicMaterial({ color: 0xf4ece0 }),
    );
    notice.position.set(0, 0.16, 0.22);
    i.add(rock, notice);
   } else if ("beast_fire" === sk) {
    const gear = new THREE.Mesh(
     new THREE.TorusGeometry(0.28, 0.06, 6, 10),
     new THREE.MeshBasicMaterial({ color: 0xffb830, fog: !1 }),
    );
    const core = new THREE.Mesh(
     new THREE.IcosahedronGeometry(0.2, 0),
     new THREE.MeshBasicMaterial({ color: 0xfff2a0, fog: !1 }),
    );
    const glow = P(softGlowTex(), 1.25, 1.25, { add: 1, color: 0xff8822 });
    i.add(gear, core, glow);
   } else if ("ji_gear" === sk) {
    const ring = new THREE.Mesh(
     new THREE.TorusGeometry(0.3, 0.05, 6, 12),
     new THREE.MeshBasicMaterial({ color: 0xf0c24e, fog: !1 }),
    );
    const core = new THREE.Mesh(
     new THREE.OctahedronGeometry(0.18, 0),
     new THREE.MeshBasicMaterial({ color: 0x9ae8ff, fog: !1 }),
    );
    const glow = P(softGlowTex(), 1.15, 1.15, { add: 1, color: 0xffe07a });
    i.add(ring, core, glow);
   } else if ("renew" === s || "nature" === s) {
    for (let k = 0; k < 4; k++) {
     const lf = P(C(), 0.34, 0.34, { order: 13 });
     lf.userData.ph = 1.57 * k;
     i.add(lf);
    }
   } else if ("dark" === s || "fire" === s || "smoke" === s) {
    const msh = new THREE.Mesh(
     new THREE.IcosahedronGeometry(0.28, 0),
     new THREE.MeshLambertMaterial({
      color: new THREE.Color(cols[0]).convertSRGBToLinear(),
      flatShading: !0,
      emissive: new THREE.Color(n).multiplyScalar(0.35),
     }),
    );
    const glow = P(softGlowTex(), 1.0, 1.0, { add: 1, color: new THREE.Color(n).getHex() });
    i.add(msh, glow);
   } else if ("eco" === s) {
    const rg = P(H(), 0.7, 0.7, { color: new THREE.Color(n), order: 13 });
    i.add(rg);
   } else {
    const orb = new THREE.Mesh(
     new THREE.IcosahedronGeometry(0.2, 0),
     new THREE.MeshBasicMaterial({ color: new THREE.Color(n), fog: !1 }),
    );
    const glow = P(softGlowTex(), 1.1, 1.1, { add: 1, color: new THREE.Color(n).getHex() });
    i.add(orb, glow);
   }
   const pColHex = new THREE.Color(n).getHex();
   return b(o, (k) => {
    i.position.lerpVectors(e, a, k);
    i.position.y += Math.sin(k * Math.PI) * ("renew" === s || "riddle" === sk || "tile" === sk ? 0.65 : 0.22);
    i.children.forEach((ch) => {
     if (null != ch.userData.ph) {
      const ph = ch.userData.ph + 14 * k;
      ch.position.set(0.35 * Math.cos(ph), 0.35 * Math.sin(ph), 0);
      ch.rotation.z = ph;
     } else if ("arrow" !== sk && "ink" !== sk) {
      ch.rotation.set(9 * k, 7 * k, 5 * k);
     }
    });
    Math.random() < 0.75 &&
     spawnParticles3D(i.position.clone(), {
      count: 3,
      colors: cols || [n, "#ffffff"],
      speed: 0.7,
      gravity: -0.5,
      life: 0.35,
      size: 0.2,
     });
    if (k >= 1) {
     if ("riddle" === sk) {
      spawnParticles3D(a, {
       count: 48,
       colors: ["#ff5a4a", "#ffd24a", "#7ad8ff", "#d88aff", "#ffffff"],
       speed: 4.5,
       gravity: -3.2,
       life: 0.85,
       size: 0.28,
       flare: !0,
      });
     } else if ("tile" === sk) {
      q(a, ["#c9583e", "#e8a87a", "#8a4a34"], 14, 3.6);
      x(a, pColHex, 14, 2.5, 2.5);
     }
     t.remove(i);
     Engine.freeObj(i);
    }
   });
  }
  function Z(t, e) {
   for (let a = 0; a < 14; a++) {
    const a = new THREE.Mesh(
      new THREE.PlaneGeometry(0.14, 0.14),
      Engine.propMat("spark", { add: 1, color: new THREE.Color(e).getHex() }),
     ),
     s = 6.28 * Math.random(),
     o = 1 + 0.8 * Math.random(),
     n = t.clone().add(new THREE.Vector3(Math.cos(s) * o, Math.sin(s) * o, 0.3));
    (a.position.copy(n),
     j(a, 0.35, (e) => {
      const a = 1 - e.life / e.max;
      e.obj.position.lerpVectors(n, t, a);
     }));
   }
   return b(0.35, () => {});
  }
  function N(t, a, s, n) {
   if (!e || G.fastText) return;
   const i = (function () {
     const t = e.userData.base || e.position,
      a = e.userData.look || new THREE.Vector3();
     return t.clone().sub(a).normalize();
    })(),
    r = e.userData.portrait ? 1.7 : 1,
    l = t.clone(),
    c = l.clone().addScaledVector(i, a * r);
   ((c.x += n || 0), (c.y += 1.1 + 0.12 * a), (o = { pos: c, look: l, speed: s || 4 }));
  }
  const Q = (t) => (c[t] ? c[t].g.position.clone().add(new THREE.Vector3(0, 0.9, 0)) : null),
   V = (t) => (l[t] ? l[t].g.position.clone().add(new THREE.Vector3(0, 0.5 * FOE_H(l[t]), 0)) : null);
  function F(t, e, a) {
   const s = "number" == typeof t ? V(t) : t && t.g ? t.g.position.clone().add(new THREE.Vector3(0, 0.8, 0)) : Q(t);
   s && N(s, 1.1 * (e || 4.2), a || 3.5, "number" == typeof t ? 1.2 : 0.6);
  }
  function W(t, a) {
   const s = "number" == typeof t ? V(t) : t && t.g ? t.g.position.clone() : Q(t),
    o = "number" == typeof a ? V(a) : Q(a);
   if (!s || !o) return;
   N(s.clone().lerp(o, 0.5), Math.max(5, s.distanceTo(o) * (e && e.userData.portrait ? 1.6 : 1.15) + 2.5), 3.2);
  }
  function K(t) {
   if (!e || G.fastText) return;
   const a = new THREE.Vector3();
   (t.forEach((t) => a.add(t)), a.multiplyScalar(1 / Math.max(1, t.length)));
   const s = e.userData.base,
    n = e.userData.look,
    i = s.clone().sub(n).multiplyScalar(1.12).add(a);
   o = { pos: i, look: a, speed: 3 };
  }
  function Y() {
   o = null;
  }
  const U = (t) => b(t, () => {});
  function X(t, e, a) {
   if (a < 1) return;
   const s = new THREE.Color(e);
   _(new THREE.Vector3(t.x, 0, t.z), s, 1.2 + 0.5 * a, 0.5 + 0.15 * a);
   const o = new THREE.Mesh(
    new THREE.PlaneGeometry(1.8 + 0.4 * a, 2.6 + 0.4 * a),
    Engine.propMat("glow", { add: 1, color: s.getHex() }),
   );
   (o.position.set(t.x, 1, t.z - 0.3),
    j(o, 0.6 + 0.15 * a, (t) => {
     const e = 1 - t.life / t.max;
     t.obj.material.opacity = Math.sin(e * Math.PI) * (0.5 + 0.15 * a);
    }));
   for (let e = 0; e < 6 + 6 * a; e++) {
    const e = new THREE.Mesh(
      new THREE.PlaneGeometry(0.13, 0.13),
      Engine.propMat("spark", { add: 1, color: s.getHex() }),
     ),
     a = 6.28 * Math.random(),
     o = 0.4 + 0.5 * Math.random();
    e.position.set(t.x + Math.cos(a) * o, 0.1, t.z + Math.sin(a) * o * 0.5);
    const n = 1.5 + 2 * Math.random();
    j(e, 0.7, (t, e) => {
     t.obj.position.y += n * e;
    });
   }
  }
  function J(t) {
   const e = document.createElement("div");
   ((e.className = "b-flash"),
    (e.style.opacity = t || 0.7),
    document.body.appendChild(e),
    setTimeout(() => e.remove(), 450));
  }
  function tt(t, e, a, s) {
   const o = P(
    ((t) =>
     E("mc" + t, 256, 256, (e) => {
      (e.translate(128, 128),
       (e.strokeStyle = t),
       (e.lineWidth = 7),
       e.beginPath(),
       e.arc(0, 0, 118, 0, 7),
       e.stroke(),
       (e.lineWidth = 4),
       e.beginPath(),
       e.arc(0, 0, 96, 0, 7),
       e.stroke(),
       e.beginPath());
      for (let t = 0; t <= 6; t++) {
       const a = ((2 * t) / 6) * Math.PI * 2 - Math.PI / 2;
       e[t ? "lineTo" : "moveTo"](94 * Math.cos(a), 94 * Math.sin(a));
      }
      ((e.lineWidth = 5), e.stroke());
      for (let a = 0; a < 12; a++) {
       const s = (a / 12) * Math.PI * 2;
       (e.save(), e.rotate(s), (e.fillStyle = t), e.fillRect(-4, -116, 8, 14), e.restore());
      }
     }))(e),
    a,
    a,
    { add: 1, order: 11 },
   );
   ((o.rotation.x = -Math.PI / 2),
    o.position.set(t.x, 0.06, t.z),
    j(o, s || 1.2, (t) => {
     const e = 1 - t.life / t.max;
     ((t.obj.rotation.z += 0.04),
      t.obj.scale.setScalar(Math.min(1, 5 * e)),
      (t.obj.material.opacity = e < 0.8 ? 0.95 : (1 - e) / 0.2));
    }));
  }
  function et(t, e, a, s) {
   const o = new THREE.Mesh(
    new THREE.PlaneGeometry(1.4, a || 5),
    new THREE.MeshBasicMaterial({
     map: Engine.canvasTex(Tiles.PROPS.ray(), "p_ray_b"),
     color: new THREE.Color(e),
     transparent: !0,
     blending: THREE.AdditiveBlending,
     depthWrite: !1,
     fog: !1,
    }),
   );
   (o.position.set(t.x, (a || 5) / 2, t.z + 0.2),
    j(o, s || 1, (t) => {
     const e = 1 - t.life / t.max;
     ((t.obj.material.opacity = Math.sin(e * Math.PI)), (t.obj.scale.x = 0.6 + 0.8 * e));
    }));
  }
  function at(pos, el, sk) {
   const [cStr, cols] = D[el] || D.light;
   const cHex = new THREE.Color(cStr).getHex();
   const grp = new THREE.Group();
   grp.position.copy(pos);
   const core = P(softGlowTex(), 2.4, 2.4, { add: 1, color: cHex, order: 14 });
   const flare = P(sparkStarTex(), 2.0, 2.0, { add: 1, color: 0xffffff, order: 15 });
   const r1 = new THREE.Mesh(
    new THREE.TorusGeometry(0.95, 0.045, 8, 32),
    new THREE.MeshBasicMaterial({ color: cHex, transparent: !0, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: !1, fog: !1 }),
   );
   const r2 = new THREE.Mesh(
    new THREE.TorusGeometry(0.68, 0.035, 8, 28),
    new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: !0, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: !1, fog: !1 }),
   );
   r1.rotation.x = 0.55;
   r2.rotation.y = 0.7;
   grp.add(core, flare, r1, r2);
   j(grp, 1.05, (st) => {
    const k = 1 - st.life / st.max;
    const sc = k < 0.25 ? (k / 0.25) * 1.2 : 1.2 - 0.3 * (k - 0.25);
    grp.scale.setScalar(Math.max(0.05, sc));
    r1.rotation.z += 0.07;
    r1.rotation.y += 0.04;
    r2.rotation.z -= 0.09;
    r2.rotation.x += 0.05;
    flare.rotation.z += 0.04;
    const op = k < 0.75 ? 1 : (1 - k) / 0.25;
    core.material.opacity = 0.85 * op;
    flare.material.opacity = 0.95 * op;
    r1.material.opacity = 0.9 * op;
    r2.material.opacity = 0.85 * op;
   });
   spawnParticles3D(pos, {
    count: 34,
    colors: cols || [cStr, "#ffffff"],
    speed: 1.8,
    gravity: 2.2,
    swirl: 4.5,
    life: 0.95,
    size: 0.26,
    spread: 0.9,
    flare: !0,
   });
  }
  let st = [];
  return {
   enrage: async function (e) {
    const a = l[e];
    if (!a) return;
    MonModel.act(a.m, "roar", 1.4);
    // 狂暴化外觀（3D 模型有貼圖，所以要對有貼圖的材質也上色）：
    //  1. 模型整體染紅、發出一明一暗的紅光（像心跳）
    //  2. 身後兩層紅色光暈、腳下紅色法陣、紅色點光源照亮周圍
    //  3. 從腳邊不斷往上竄的火焰與火星
    const s = [];
    a.m.traverse((t) => {
     t.isMesh &&
      t.material &&
      t.material.emissive &&
      !1 !== t.material.visible &&
      (t.material.userData.c0 || ((t.material.userData.c0 = t.material.color.clone()), (t.material.userData.e0 = t.material.emissive.clone())),
      (t.material.userData.mapped = !!t.material.map),
      s.push(t.material));
    });
    const o = new THREE.Mesh(
     new THREE.RingGeometry(0.5, 1, 40),
     new THREE.MeshBasicMaterial({
      color: 11534360,
      transparent: !0,
      opacity: 0,
      depthWrite: !1,
      side: THREE.DoubleSide,
      fog: !1,
     }),
    );
    ((o.rotation.x = -Math.PI / 2), o.position.set(a.g.position.x, 0.05, a.g.position.z), t.add(o));
    // 身後光暈（徑向漸層，疊加混色；模型本身會擋住中間，只露出外圍一圈紅光）
    if (!RAGE_TEX) {
     const cv = document.createElement("canvas");
     cv.width = cv.height = 128;
     const cx = cv.getContext("2d"),
      gr = cx.createRadialGradient(64, 64, 4, 64, 64, 64);
     (gr.addColorStop(0, "rgba(255,255,255,1)"), gr.addColorStop(0.35, "rgba(255,255,255,0.55)"), gr.addColorStop(1, "rgba(255,255,255,0)"),
      (cx.fillStyle = gr), cx.fillRect(0, 0, 128, 128));
     ((RAGE_TEX = new THREE.CanvasTexture(cv)), (RAGE_TEX.userData.keep = 1));
    }
    const H = FOE_H(a) / a.g.scale.y,
     halo = [0xff2a10, 0xff7a20].map((col, i) => {
      const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: RAGE_TEX, color: col, transparent: !0, opacity: 0, blending: THREE.AdditiveBlending, depthWrite: !1, fog: !1 }));
      (sp.position.set(0, 0.55 * H, -0.35), sp.scale.setScalar((i ? 1.5 : 2.3) * H), a.g.add(sp));
      return sp;
     }),
     light = new THREE.PointLight(0xff2a10, 0, 7, 1.6);
    (light.position.set(0, 0.6 * H, 1), a.g.add(light));
    const n = new THREE.Color(2752520),
     nm = new THREE.Color(1, 0.5, 0.45),
     i = new THREE.Color(12851718);
    ((a.rage = { mats: s, ring: o, k: 0, emb: 0, fl: 0, halo, light, H }), F(e, 3.4), (m = 0.7));
    const r = a.g.scale.x;
    await b(1.1, (t) => {
     ((a.rage.k = t),
      a.g.scale.setScalar(r * (1 + 0.14 * Math.sin((Math.min(1, 1.4 * t) * Math.PI) / 2))),
      s.forEach((e) => e.color.copy(e.userData.c0).lerp(e.userData.mapped ? nm : n, (e.userData.mapped ? 0.55 : 0.72) * t)),
      (m = Math.max(m, 0.35 * (1 - t))));
    });
    a.rage.s0 = a.g.scale.x;
    for (let t = 0; t < 24; t++) $(a, 1.6);
    var c;
    ((m = 0.8), await ((c = 500), new Promise((t) => setTimeout(t, c))), Y && Y(), (a.rage.glow = i));
   },
   magicCircle: (t, e) => 0,
   actView(t) {
    a = !!t;
   },
   camReset: Y,
   focus: F,
   twoShot: W,
   heroAttack: async function (t, e, a, s, o, el) {
    const n = c[t],
     i = l[e];
    if (!n || !i) return void (await o());
    const [elCol, elCols] = D[el || "phys"] || D.phys;
    (F(t, 3.6, 4), await U(0.4), X(n.g.position, s, a), (n.act = "cast"), await U(0.25 + 0.08 * a), W(t, e));
    const r = n.g.position.clone(),
     d = i.g.position.clone().add(new THREE.Vector3(0.55 * i.sz + 0.6, 0, 0.15));
    (Music.sfx("dash"),
     a >= 3
      ? (await b(0.3, (k) => {
         n.g.position.lerpVectors(r, r.clone().lerp(d, 0.35), k);
         n.g.position.y = 3.2 * k;
         n.g.rotation.y = 12.57 * k;
         Math.random() < 0.7 && spawnParticles3D(n.g.position.clone().add(new THREE.Vector3(0, 0.7, 0)), { count: 3, colors: elCols || [s, "#ffffff"], speed: 0.9, gravity: -0.4, life: 0.35, size: 0.22 });
        }),
        await b(0.18, (k) => {
         n.g.position.lerpVectors(r.clone().lerp(d, 0.35), d, k);
         n.g.position.y = 3.2 * (1 - k);
         n.g.rotation.z = 0.5 * (1 - k);
         spawnParticles3D(n.g.position.clone().add(new THREE.Vector3(0, 0.8, 0)), { count: 4, colors: elCols || [s, "#ffffff"], speed: 1.4, gravity: -0.8, life: 0.35, size: 0.24 });
        }),
        (n.g.rotation.y = 0),
        J(0.6))
      : await b(0.28, (k) => {
         n.g.position.lerpVectors(r, d, w(k));
         n.g.position.y = Math.sin(k * Math.PI) * (a >= 2 ? 1.4 : 0.3);
         a >= 2 && (n.g.rotation.y = 6.28 * k);
         Math.random() < 0.55 && spawnParticles3D(n.g.position.clone().add(new THREE.Vector3(0, 0.7, 0)), { count: 2, colors: elCols || [s, "#ffffff"], speed: 0.8, gravity: -0.4, life: 0.3, size: 0.2 });
        }),
     (n.g.rotation.y = 0),
     (n.act = "attack"));
    const f = a + 1,
     p = V(e);
    for (let k = 0; k < f; k++) {
     M(e, k % 2 ? "#ffffff" : s);
     if ("yan" === t) q(p, ["#c9583e", "#e8a87a"], 4, 2.2);
     else if ("li" === t) q(p, ["#fffaf0", "#c43c3c"], 4, 2.2);
     else if ("wadan" === t) spawnParticles3D(p, { count: 8, colors: ["#bfe7a0", "#7ce07a", "#ffffff"], speed: 2.2, life: 0.4, size: 0.22 });
     else if ("deng" === t) spawnParticles3D(p, { count: 10, colors: ["#ffc070", "#ff6a4a", "#fff6a8"], speed: 2.5, life: 0.45, size: 0.24, flare: !0 });
     else spawnParticles3D(p, { count: 8, colors: elCols || [s, "#ffffff"], speed: 2.0, life: 0.4, size: 0.22 });
     k < f - 1 &&
      (O(
       p.clone().add(new THREE.Vector3(0.6 * (Math.random() - 0.5), 0.6 * (Math.random() - 0.5), 0.3)),
       s,
       0.6 + 0.1 * a,
      ),
      Music.sfx("hit"),
      await U(0.12),
      (n.act = k % 2 ? "attack" : "cast"));
    }
    ((n.act = "attack"),
     await o(),
     a >= 2 && _(i.g.position, new THREE.Color(s), 3 + a, 0.6),
     await U(0.15),
     (n.act = null),
     await b(0.26, (k) => {
      (n.g.position.lerpVectors(d, n.home, w(k)), (n.g.position.y = 0.25 * Math.sin(k * Math.PI)));
     }),
     Y());
   },
   aura: X,
   setup: function (a) {
    const s = G.state.map,
     o = Engine.theme || Engine.THEMES.city;
    ((t = new THREE.Scene()),
     (t.background = new THREE.Color(o.sky)),
     (t.fog = new THREE.Fog(new THREE.Color(o.fog[0]), 9, 26)));
    // 戰鬥場地光線調柔：避免中央過曝看不清
    const n = new THREE.HemisphereLight(o.hemi[0], o.hemi[1], Math.min(0.85, Math.max(0.45, 0.82 * o.hemi[2])));
    t.add(n);
    const i = new THREE.DirectionalLight(o.dark ? 13160703 : o.sun[0], o.dark ? 0.55 : Math.min(0.95, Math.max(0.7, 0.78 * o.sun[1])));
    (i.position.set(4, 8, 6), (i.castShadow = !0), i.shadow.mapSize.set(1024, 1024));
    const h = i.shadow.camera;
    ((h.left = -8), (h.right = 8), (h.top = 8), (h.bottom = -8), (h.near = 1), (h.far = 30), t.add(i));
    const m = new THREE.PointLight(a.boss ? 16734794 : 9091327, a.boss ? 0.6 : 0.55, 10, 1.8);
    (m.position.set(-4, 3, -3), t.add(m));
    const b = new THREE.PointLight(16767136, 0.45, 8, 1.8);
    (b.position.set(3.5, 2.5, 3), t.add(b));
    const w = new Engine.GeoBuf(),
     k = u[s] || "grass0";
    for (let t = -8; t < 36; t++)
     for (let e = -16; e < 16; e++)
      w.quad(
       [e, 0, t + 1],
       [e + 1, 0, t + 1],
       [e + 1, 0, t],
       [e, 0, t],
       Tiles.uv((e + t) % 5 == 0 && k.startsWith("grass") ? "flowers" : k),
       [0, 1, 0],
      );
    const $ = w.mesh(new THREE.MeshLambertMaterial({ map: Engine.canvasTex(Tiles.atlas, "atlas") }));
    (($.receiveShadow = !0), t.add($));
    const M =
     {
      school: "fence",
      forest: "bush",
      village: "bush",
      cave: "pileOff",
      plain: "wcrop",
      city: "bush",
      mine: "pileOff",
      port: "fence",
      pier: "fence",
      volt: "fence",
      home: "fence",
      cradle: "pileOff",
      tower: "pileOff",
      summit: "pileOff",
      wilds: "wcrop",
      twin: "bush",
      pylon: "wcrop",
      tribe: "bush",
      plaza: "gcrop",
      harbor: "fence",
      street: "fence",
      field: "gcrop",
      mount: "bush",
      lantern: "fence",
      altar: "pileOff",
      noontower: "wcrop",
      nightmaze: "pileOff",
      tower: "pileOff",
     }[s] || "bush";
    [
     [-5.5, 7.5],
     [-2.8, 9.2],
     [1.5, 8.4],
     [4.6, 7.2],
     [6.8, 9.6],
     [-7.2, 10.5],
     [3.2, 11.5],
    ].forEach(([e, a], s) => {
     const o = 1.6 + (s % 3) * 0.4,
      n = 0.75 * o,
      i = window.Props3D && Props3D.has(M) ? Props3D.make(M, o, n) : new THREE.Mesh(new THREE.PlaneGeometry(o, n), Engine.propMat(M));
     (i.position.set(e, i.isMesh ? n / 2 : 0, a), i.isMesh || (i.rotation.y = "fence" === M ? 0 : 0.7 * s), t.add(i));
    });
    const x = g[s] || ["tree"];
    for (let e = 0; e < 16; e++) {
     const a = x[e % x.length],
      s = 1.2 * e - 9 + (e % 2) * 0.3,
      o = -4.5 - (e % 3) * 1.2;
     if ("house" === a || "wall" === a || "rock" === a) {
      const n = "house" === a ? 2.2 : "wall" === a ? 2.6 : 1.2 + (e % 3) * 0.4,
       i = new Engine.GeoBuf(),
       r = "house" === a ? (e % 2 ? "hwin" : "hdoor") : "wall" === a ? "wall" : "rock",
       l = "house" === a ? "roof" : "wall" === a ? "walltop" : "rock";
      for (let t = 0; t < Math.ceil(n); t++)
       i.quad(
        [s, t, o + 1],
        [s + 1.2, t, o + 1],
        [s + 1.2, Math.min(n, t + 1), o + 1],
        [s, Math.min(n, t + 1), o + 1],
        Tiles.uv(0 === t || "house" !== a ? r : "hwall"),
        [0, 0, 1],
       );
      i.quad([s, n, o + 1], [s + 1.2, n, o + 1], [s + 1.2, n, o], [s, n, o], Tiles.uv(l), [0, 1, 0]);
      const c = i.mesh(new THREE.MeshLambertMaterial({ map: Engine.canvasTex(Tiles.atlas, "atlas") }));
      ((c.castShadow = !0), t.add(c));
     } else {
      const e = "tree" === a || "dtree" === a,
       n = e ? 2.2 : "lampOn" === a ? 0.6 : 1.1,
       i = e ? 3.2 : "lampOn" === a ? 2 : 1.1,
       r = window.Props3D && Props3D.has(a) ? Props3D.make(a, n, i) : new THREE.Mesh(new THREE.PlaneGeometry(n, i), Engine.propMat(a));
      r.isMesh
       ? (r.position.set(s, i / 2, o),
         (r.castShadow = !0),
         (r.customDepthMaterial = Engine.depthMat(Engine.propMat(a).map)),
         t.add(r))
       : (r.position.set(s + 0.6, 0, o + 0.5), (r.rotation.y = e * 1.3), t.add(r));
     }
    }
    if (o.dark)
     for (let e = 0; e < 2; e++) {
      const a = new THREE.PointLight(16769712, 1.1, 10, 1.5);
      (a.position.set(e ? 3 : -3, 2.4, 1.5), t.add(a));
     }
    const v = a.foes.length;
    const BOSS_AURA = { statue: 0x9ad8ff, giant: 0xff9838, beast: 0xffd24a, shadow: 0xa855ff, ji: 0xf0c458 };
    ((l = a.foes.map((e, a) => {
     const s = e.md,
      o = s.boss ? 3.2 : s.elite ? 2.4 : s.myth ? 2 : 1.7,
      n = MonModel.build(s.art || e.id, o),
      i = n.userData.mon.proxy,
      r = [
       [[-2, 0.3]],
       [
        [-1.4, 0.9],
        [-3.3, -0.5],
       ],
       [
        [-1.2, 1.1],
        [-3.5, 0.7],
        [-2.3, -1],
       ],
       [
        [-1.1, 1.2],
        [-3.4, 1.1],
        [-1.9, -0.9],
        [-4, -0.7],
       ],
      ],
      [l, c] = (r[v - 1] || r[3])[a % 4],
      d = l - (s.boss ? 0.85 : 0),
      f = new THREE.Group();
     f.add(n);
     const p = Engine.shadowBlob((s.boss ? 0.95 : 0.8) * o);
     f.add(p);
     let bossAura = null;
     if (s.boss) {
      const aCol = BOSS_AURA[e.id] || BOSS_AURA[s.art] || 0xffd24a;
      const ring = new THREE.Mesh(
       new THREE.TorusGeometry(0.42 * o, 0.025 * o * 0.4, 8, 40),
       new THREE.MeshBasicMaterial({ color: aCol, transparent: !0, opacity: 0.72, blending: THREE.AdditiveBlending, depthWrite: !1, fog: !1 }),
      );
      ring.rotation.x = Math.PI / 2;
      ring.position.y = 0.06;
      f.add(ring);
      const innerRing = new THREE.Mesh(
       new THREE.RingGeometry(0.28 * o, 0.34 * o, 32),
       new THREE.MeshBasicMaterial({ color: aCol, transparent: !0, opacity: 0.35, blending: THREE.AdditiveBlending, depthWrite: !1, side: THREE.DoubleSide, fog: !1 }),
      );
      innerRing.rotation.x = -Math.PI / 2;
      innerRing.position.y = 0.05;
      f.add(innerRing);
      const bLight = new THREE.PointLight(aCol, 0.45, 6, 1.5);
      bLight.position.set(0.6, 0.65 * o, 1.2);
      f.add(bLight);
      bossAura = { ring, innerRing, col: "#" + new THREE.Color(aCol).getHexString(), acc: 0 };
     }
     return (
      f.position.set(d, 0, c),
      t.add(f),
      { g: f, m: n, mat: i, sz: o, home: new THREE.Vector3(d, 0, c), dead: !1, ph: 6 * Math.random(), bossAura }
     );
    })),
     (c = {}));
    const L = [
     [1.9, 0.9],
     [2.7, -0.3],
     [2.9, 1.9],
     [3.6, 0.6],
    ];
    (G.state.party.forEach((e, a) => {
     const s = "ying" === e && !1 === G.state.flags.yingLit ? "ying_dim" : e,
      o = "me" === e ? Object.assign({}, G.state.look, { suit: G.state.equip.suit, head: G.state.equip.head }) : null,
      n = ("me" === e && G.state.equip.weapon, Puppet.build(s, o, 0));
     n.scale.setScalar(1.25);
     const i = new THREE.Group();
     (i.add(n), i.add(Engine.shadowBlob(1.1)));
     const [r, l] = L[a] || [3, 0];
     (i.position.set(r, 0, l),
      t.add(i),
      (c[e] = { g: i, m: n, home: new THREE.Vector3(r, 0, l), act: null, hurtT: 0 }),
      Puppet.pose(n, 7, 0, !1, 0, null, 1));
    }),
     (e = new THREE.PerspectiveCamera(34, window.innerWidth / window.innerHeight, 0.5, 60)),
     y(),
     (d = []),
     (p = []),
     (f = 0),
     (r = !0));
   },
   end: function () {
    ((o = null),
     (n = null),
     (r = !1),
     t && Engine.freeObj(t),
     (t = null),
     (l = []),
     (c = {}),
     (d = []),
     (p = []),
     (st = []));
   },
   frame: function (u) {
    if (!r) return;
    f += u;
    for (let t = p.length - 1; t >= 0; t--) {
     const e = p[t];
     e.t += u;
     const a = Math.min(1, e.t / e.dur);
     (e.fn(a), a >= 1 && (p.splice(t, 1), e.res()));
    }
    (l.forEach((fo) => {
     if (fo.dead) {
      fo.bossAura && (fo.bossAura.ring.visible = fo.bossAura.innerRing.visible = !1);
      return;
     }
     MonModel.idle(fo.m, fo.rage ? 1.8 * f : f, 0.55, fo.rage ? 0.14 : 0.08);
     if (fo.bossAura) {
      fo.bossAura.ring.rotation.z = 0.7 * f;
      fo.bossAura.innerRing.material.opacity = 0.25 + 0.15 * Math.sin(3 * f);
      fo.bossAura.acc += u;
      if (fo.bossAura.acc > 0.22) {
       fo.bossAura.acc = 0;
       const bp = fo.g.position.clone().add(new THREE.Vector3((Math.random() - 0.5) * 0.7 * fo.sz, 0.15 * FOE_H(fo) + Math.random() * 0.6 * FOE_H(fo), (Math.random() - 0.5) * 0.5 * fo.sz));
       spawnParticles3D(bp, { count: 3, colors: [fo.bossAura.col, "#ffffff"], speed: 0.45, gravity: 1.4, life: 0.9, size: 0.22, flare: !0 });
      }
     }
    }),
     (function (e) {
      l.forEach((a) => {
       const s = a.rage;
       if (!s || !s.mats) return;
       if (a.dead) return void (s.ring && (t.remove(s.ring), (s.ring = null)), s.halo && (s.halo.forEach((sp) => sp.parent && sp.parent.remove(sp)), (s.halo = null)), s.light && (s.light.intensity = 0));
       const o = 0.5 + 0.5 * Math.sin(6 * f);
       if (
        (s.mats.forEach((t) => {
         t.emissive.copy(t.userData.e0).lerp(s.glow || new THREE.Color(12851718), (0.12 + 0.3 * o) * s.k);
        }),
        s.ring)
       ) {
        ((s.ring.position.x = a.g.position.x), (s.ring.position.z = a.g.position.z));
        const t = (a.sz || 2) * (0.9 + 0.25 * o);
        (s.ring.scale.set(t, t, t), (s.ring.material.opacity = (0.3 + 0.35 * o) * s.k));
       }
       for (s.emb += e; s.emb > 0.07;) ((s.emb -= 0.07), $(a, 1));
       // 狂暴：心跳般的脈動、光暈與紅光閃爍、腳邊竄起的火焰
       const hb = Math.pow(Math.max(0, Math.sin(f * 2 * Math.PI * 1.3)), 6);
       s.s0 && a.g.scale.setScalar(s.s0 * (1 + 0.035 * hb));
       s.halo &&
        s.halo.forEach((sp, i) => {
         ((sp.material.opacity = s.k * (i ? 0.35 + 0.3 * o : 0.28 + 0.22 * hb)), sp.scale.setScalar(s.H * (i ? 1.5 + 0.12 * o : 2.3 + 0.25 * hb)));
        });
       s.light && (s.light.intensity = s.k * (1.6 + 1.2 * o + 0.6 * Math.random()));
       for (s.fl += e; s.fl > 0.11;) {
        s.fl -= 0.11;
        const ang = Math.random() * Math.PI * 2,
         rr = (0.25 + 0.2 * Math.random()) * (a.sz || 2);
        spawnParticles3D(a.g.position.clone().add(new THREE.Vector3(Math.cos(ang) * rr, 0.1 + Math.random() * 0.3 * s.H, Math.sin(ang) * rr * 0.6)), {
         count: 3,
         colors: ["#ff2a12", "#ff7a22", "#ffd37a"],
         speed: 0.5,
         gravity: -2.6,
         life: 0.75,
         size: 0.32,
         flare: !0,
        });
       }
      });
     })(u),
     st.forEach((t) => {
      t.m.userData.live && MonModel.idle(t.m, 1.3 * f, -0.75, 0.15);
     }),
     Object.keys(c).forEach((t) => {
      const e = c[t],
       a = G.state.members[t],
       s = a && a.hp <= 0;
      let o = e.act || null;
      (s ? (o = "ko") : !e.act && a && a.hp < 0.25 * G.stats(t).hp && (o = "guard"),
       Puppet.pose(e.m, 7, f, !1, f, o, u),
       "ying" !== t || s || (e.m.position.y = 0.2 + 0.08 * Math.sin(2.6 * f)));
     }));
    for (let e = d.length - 1; e >= 0; e--) {
     const a = d[e];
     ((a.life -= u),
      a.update && a.update(a, u),
      a.life <= 0 && (t.remove(a.obj), Engine.freeObj(a.obj), d.splice(e, 1)));
    }
    const g = m > 0 ? (Math.random() - 0.5) * m : 0;
    m = Math.max(0, m - 1.6 * u);
    const y = e.userData.base || (e.userData.base = e.position.clone());
    s += ((a && e.userData.portrait ? 1 : 0) - s) * Math.min(1, 5 * u);
    const b = e.userData.look || new THREE.Vector3(0, 0.55, 0.3),
     w = o ? o.pos : y.clone().lerp(b, 0.3 * s),
     k = o ? o.look : b.clone().add(new THREE.Vector3(0, 0.25 * s, 0));
    n || ((n = w.clone()), (i = k.clone()));
    const M = Math.min(1, u * (o ? o.speed : 3.2));
    (n.lerp(w, M),
     i.lerp(k, M),
     e.position.set(n.x + g, n.y + 0.5 * g, n.z),
     e.lookAt(i),
     (Post.params.focusY = 0.42),
     (Post.params.focusW = 0.2),
     (Post.params.bloom = Math.min(0.18, 0.55 * ((Engine.theme || {}).bloom || 0.3))),
     Post.render(t, e),
     h && h());
   },
   summon: async function (e, big) {
    const a = new THREE.Vector3(0.6, 0, 2.3);
    (N(a.clone().add(new THREE.Vector3(0, 0.8, 0)), 2.8, 4, 0.4),
     await U(0.35),
     tt(a, "#d8b8ff", 3.2, 1.8),
     tt(a, "#ffffff", 2, 1.8),
     et(a, "#e8d0ff", 7, 1.4),
     Music.sfx("summon"),
     await U(0.35));
    big && (tt(a, "#ffd25a", 4.2, 2.2), et(a, "#fff0a0", 10, 1.8), q(a.clone().add(new THREE.Vector3(0, 1.2, 0)), ["#ffd25a", "#fff6cf", "#ffb347"], 28, 3.2));
    const s = MonModel.build(e, big ? 2.4 : 1.6),
     o = new THREE.Group();
    o.add(s);
    const n = Engine.shadowBlob(1.3);
    (o.add(n), o.position.copy(a), (s.rotation.x = -Math.PI / 2), (s.userData.mon.pivot.rotation.y = -0.75), t.add(o));
    const i = { g: o, m: s };
    return (
     st.push(i),
     x(a.clone().add(new THREE.Vector3(0, 0.6, 0)), 14203135, 26, 1.6, 3.5),
     q(a.clone().add(new THREE.Vector3(0, 0.8, 0)), ["#e6dbf4", "#fff6cf", "#d8b8ff"], 16, 2.5),
     await b(0.55, (t) => {
      const e = t < 1 ? 1 - Math.pow(1 - t, 3) : 1,
       a = 0.18 * Math.sin(t * Math.PI);
      s.rotation.x = (-Math.PI / 2) * (1 - e) + a * (t > 0.6 ? 1 : 0);
     }),
     await b(0.35, (t) => {
      s.rotation.x = 0.08 * Math.sin((1 - t) * Math.PI * 2) * (1 - t);
     }),
     (s.rotation.x = 0),
     (s.userData.live = 1),
     (i.pos = a),
     O(a.clone().add(new THREE.Vector3(0.5, 1.5, 0.3)), "#fff6cf", 0.6),
     await U(0.6),
     i
    );
   },
   dismiss: async function (e) {
    e &&
     e.m &&
     ((e.m.userData.live = 0),
     await b(0.4, (t) => {
      e.m.rotation.x = (-Math.PI / 2) * t * t;
     }),
     t.remove(e.g),
     Engine.freeObj(e.g),
     (st = st.filter((t) => t !== e)));
   },
   cast: async function (e, a, s, o, n, i, sk) {
    n = n || 0;
    const r = e && "object" == typeof e ? e : null,
     d = r ? null : c[e],
     f = r
      ? r.g.position.clone().add(new THREE.Vector3(0, 0.9, 0.2))
      : d
        ? d.g.position.clone().add(new THREE.Vector3(-0.3, 1.1, 0.2))
        : new THREE.Vector3(2, 1, 1),
     [p, pCols] = D[s] || D.light,
     h = a.map((t) => l[t]).filter(Boolean);
    if (!h.length) return;
    const m = i || p,
     u = r ? r.g.position.clone() : d ? d.g.position.clone() : f;
    (F(r || e, 3.6 + 0.5 * n, 4),
     await U(0.4),
     X(u, m, n + 1),
     await (async function (t, e, a, s, o) {
      if (s <= 0) t && (t.act = "cast");
      else if ((tt(e, o, 2.2 + 0.8 * s, 1.2 + 0.2 * s), 1 !== s)) {
       if ((s >= 2 && (tt(e, "#ffffff", 1.4 + 0.4 * s, 1.4), et(e, o, 6, 1.1)), t)) {
        (N(e.clone().add(new THREE.Vector3(0, s >= 3 ? 2.6 : 1.6, 0)), s >= 3 ? 6.2 : 4.6, 3.5, 0.4), (t.act = "cast"));
        const a = t.g.position.y;
        (await b(0.4, (e) => {
         t.g.position.y = a + w(e) * (s >= 3 ? 1.6 : 0.9);
        }),
         (t.lifted = a));
       }
       s >= 3
        ? (at(e.clone().add(new THREE.Vector3(0, t ? 1.2 : 0.6, 0)), a, sk), Music.sfx("summon"), await U(0.55), J(0.45))
        : await U(0.2);
      } else if (t) {
       t.act = "cast";
       const e = t.g.position.y;
       (await b(0.35, (a) => {
        ((t.g.position.y = e + 0.6 * Math.sin(a * Math.PI)), (t.g.rotation.y = 6.28 * a));
       }),
        (t.g.rotation.y = 0),
        (t.g.position.y = e));
      }
     })(d, u, s, n, m));
    const g = d ? d.g.position.clone().add(new THREE.Vector3(-0.3, 1.1, 0.2)) : f;
    f.copy(g);
    await Z(f, m);
    n >= 2 && (await Z(f, "#ffffff"));
    a.length > 1 ? (K(h.map((t) => t.g.position.clone()).concat([f])), n >= 3 && J(0.5)) : W(r || e, a[0]);

    // Bespoke 3D skill animations matched to skill ID (`sk`) or element (`s`)
    if ("ink" === sk) {
     Music.sfx("magic");
     const tg = z({ f: h[0] });
     await A(f, tg, s, 0.42, "ink");
     const slash = new THREE.Mesh(
      new THREE.TorusGeometry(1.15, 0.06, 8, 28, Math.PI * 1.15),
      new THREE.MeshBasicMaterial({ color: 0xffe88a, transparent: !0, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: !1, fog: !1 }),
     );
     slash.position.copy(tg);
     slash.rotation.set(0.3, 0.2, -0.7);
     j(slash, 0.42, (st) => {
      const k = 1 - st.life / st.max;
      slash.rotation.z += 0.14;
      slash.scale.setScalar(0.75 + 0.55 * k);
      slash.material.opacity = 1 - k;
     });
     spawnParticles3D(tg, { count: 32, colors: ["#1e1a28", "#ffe88a", "#ffffff"], speed: 3.4, life: 0.65, size: 0.26, flare: !0 });
    } else if ("seasons" === sk) {
     Music.sfx("magic");
     const center = new THREE.Vector3(h.reduce((acc, q0) => acc + q0.g.position.x, 0) / h.length, 3.3, h[0].g.position.z);
     const wheel = new THREE.Group();
     wheel.position.copy(center);
     const sCols = [0xff9ec4, 0x6ad87a, 0xff9838, 0x8ad8ff];
     sCols.forEach((sc, idx) => {
      const arc = new THREE.Mesh(
       new THREE.TorusGeometry(2.1, 0.08, 8, 18, Math.PI * 0.42),
       new THREE.MeshBasicMaterial({ color: sc, transparent: !0, opacity: 0.92, blending: THREE.AdditiveBlending, depthWrite: !1, fog: !1 }),
      );
      arc.rotation.x = Math.PI / 2;
      arc.rotation.z = (idx * Math.PI) / 2;
      wheel.add(arc);
     });
     const inner = new THREE.Mesh(
      new THREE.TorusGeometry(1.3, 0.05, 8, 32),
      new THREE.MeshBasicMaterial({ color: 0xfff3b0, transparent: !0, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: !1, fog: !1 }),
     );
     inner.rotation.x = Math.PI / 2;
     wheel.add(inner);
     t.add(wheel);
     await b(0.75, (k) => {
      wheel.rotation.y = k * Math.PI * 3.5;
      wheel.scale.setScalar(k < 0.25 ? k / 0.25 : 1 + 0.15 * Math.sin(k * Math.PI));
      Math.random() < 0.85 &&
       spawnParticles3D(center.clone().add(new THREE.Vector3((Math.random() - 0.5) * 3.2, -0.3, (Math.random() - 0.5) * 1.5)), {
        count: 6,
        colors: ["#ff9ec4", "#6ad87a", "#ff9838", "#8ad8ff", "#ffffff"],
        speed: 1.5,
        gravity: -5.2,
        swirl: 3.5,
        life: 0.65,
        size: 0.26,
        flare: !0,
       });
     });
     t.remove(wheel);
     Engine.freeObj(wheel);
     h.forEach((fo) => spawnParticles3D(z({ f: fo }), { count: 24, colors: ["#ff9ec4", "#6ad87a", "#ff9838", "#8ad8ff"], speed: 3.2, life: 0.6, size: 0.25, flare: !0 }));
    } else if ("respect" === sk) {
     Music.sfx("magic");
     for (let k = 0; k < 4; k++) {
      const wave = new THREE.Mesh(
       new THREE.TorusGeometry(0.6, 0.055, 8, 32),
       new THREE.MeshBasicMaterial({ color: k % 2 ? 0xffd87a : 0xc4a6ff, transparent: !0, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: !1, fog: !1 }),
      );
      wave.position.copy(f);
      wave.rotation.y = Math.PI / 2;
      const tgCenter = z({ f: h[0] });
      j(wave, 0.72, (st) => {
       const p0 = 1 - st.life / st.max;
       wave.position.lerpVectors(f, tgCenter, p0);
       wave.scale.setScalar(0.6 + 2.5 * p0);
       wave.material.opacity = 0.9 * (1 - p0);
      });
      await U(0.11);
     }
     h.forEach((fo) => spawnParticles3D(z({ f: fo }), { count: 22, colors: ["#c4a6ff", "#ffd87a", "#ffffff"], speed: 2.6, gravity: 1.4, swirl: 3.0, life: 0.7, size: 0.24, flare: !0 }));
    } else if ("arrow" === sk) {
     Music.sfx("dash");
     const tg = z({ f: h[0] });
     const arrows = [A(f, tg, s, 0.34, "arrow")];
     if (n >= 1) arrows.push(A(f.clone().add(new THREE.Vector3(0, 0.55, 0.3)), tg, s, 0.38, "arrow"));
     if (n >= 2) arrows.push(A(f.clone().add(new THREE.Vector3(0, -0.35, -0.3)), tg, s, 0.42, "arrow"));
     await Promise.all(arrows);
     spawnParticles3D(tg, { count: 26, colors: ["#a8f08a", "#ffd86a", "#ffffff"], speed: 3.8, life: 0.55, size: 0.24, flare: !0 });
    } else if ("ancestor" === sk) {
     Music.sfx("beam");
     const center = new THREE.Vector3(h.reduce((acc, q0) => acc + q0.g.position.x, 0) / h.length, 0.2, h[0].g.position.z);
     // 3D Rainbow Bridge luminous particle arch + diamond eye sigil
     const rbCols = ["#ff6a6a", "#ffb84a", "#ffe86a", "#7ce07a", "#6ac8ff", "#b88aff"];
     const bridgePts = [];
     for (let k = 0; k <= 36; k++) {
      const ang = (k / 36) * Math.PI;
      const pt = new THREE.Vector3(f.x + (center.x - f.x) * (k / 36), 0.7 + Math.sin(ang) * 3.4, (f.z + center.z) * 0.5);
      bridgePts.push(pt);
     }
     const archGrp = new THREE.Group();
     rbCols.forEach((rc, rIdx) => {
      const curve = new THREE.CatmullRomCurve3(bridgePts.map((pt) => pt.clone().add(new THREE.Vector3(0, rIdx * 0.11, 0))));
      const tube = new THREE.Mesh(
       new THREE.TubeGeometry(curve, 28, 0.045, 6, !1),
       new THREE.MeshBasicMaterial({ color: new THREE.Color(rc), transparent: !0, opacity: 0.88, blending: THREE.AdditiveBlending, depthWrite: !1, fog: !1 }),
      );
      archGrp.add(tube);
     });
     j(archGrp, 0.85, (st) => {
      const k = 1 - st.life / st.max;
      archGrp.children.forEach((c0) => { c0.material.opacity = k < 0.2 ? k / 0.2 : 0.88 * (1 - (k - 0.2) / 0.8); });
     });
     for (let k = 0; k < 5; k++) {
      spawnParticles3D(bridgePts[Math.min(36, k * 8 + 4)], { count: 14, colors: rbCols, speed: 2.2, gravity: -1.8, life: 0.65, size: 0.26, flare: !0 });
     }
     await U(0.35);
     await Promise.all(h.map((fo, idx) => v(e, a[idx], 0xd8b8ff, !1, 0.9)));
     h.forEach((fo) => spawnParticles3D(z({ f: fo }), { count: 24, colors: rbCols, speed: 3.4, life: 0.65, size: 0.26, flare: !0 }));
    } else if ("tile" === sk) {
     Music.sfx("magic");
     const tg = z({ f: h[0] });
     const tiles = [];
     for (let k = 0; k < 2 + Math.min(3, n); k++) {
      tiles.push(A(f.clone().add(new THREE.Vector3(0, 0.28 * k, (k % 2 ? 0.35 : -0.35))), tg, s, 0.36 + 0.07 * k, "tile"));
     }
     await Promise.all(tiles);
    } else if ("arcade" === sk) {
     Music.sfx("magic");
     for (let k = 0; k < h.length; k++) {
      const fo = h[k], pos = fo.g.position.clone();
      const arch = new THREE.Group();
      const matB = new THREE.MeshLambertMaterial({ color: 0xc9583e });
      const pL = new THREE.Mesh(new THREE.BoxGeometry(0.24, 2.1, 0.24), matB);
      pL.position.set(-0.75, 1.05, 0);
      const pR = new THREE.Mesh(new THREE.BoxGeometry(0.24, 2.1, 0.24), matB);
      pR.position.set(0.75, 1.05, 0);
      const roof = new THREE.Mesh(new THREE.BoxGeometry(2.0, 0.26, 1.4), new THREE.MeshLambertMaterial({ color: 0xb04830 }));
      roof.position.set(0, 2.2, 0);
      arch.add(pL, pR, roof);
      arch.position.set(pos.x, 3.2, pos.z);
      j(arch, 0.72, (st) => {
       const p0 = 1 - st.life / st.max;
       arch.position.y = p0 < 0.28 ? 3.2 * (1 - w(p0 / 0.28)) : 0;
       if (p0 > 0.7) arch.scale.setScalar(Math.max(0.05, (1 - p0) / 0.3));
      });
      setTimeout(() => {
       t && (spawnParticles3D(pos.clone().add(new THREE.Vector3(0, 0.3, 0)), { count: 22, colors: ["#e8784a", "#f4c88a", "#fff3a0"], speed: 3.4, life: 0.55, size: 0.26 }), _(pos, new THREE.Color(0xe8784a), 2.8, 0.5));
      }, G.fastText ? 10 : 180);
      await U(0.12);
     }
     await U(0.32);
    } else if ("solar" === sk) {
     // Pure 3D radiant particle orb + concentrated light-particle beam + supernova particle burst (ZERO SVG/2D sun!)
     Music.sfx("beam");
     const tg = z({ f: h[0] });
     const orbGrp = new THREE.Group();
     orbGrp.position.copy(f);
     const orbCore = P(softGlowTex(), 1.6, 1.6, { add: 1, color: 0xfff5c0, order: 15 });
     const rA = new THREE.Mesh(new THREE.TorusGeometry(0.65, 0.04, 8, 28), new THREE.MeshBasicMaterial({ color: 0xffd24a, transparent: !0, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: !1, fog: !1 }));
     const rB = new THREE.Mesh(new THREE.TorusGeometry(0.48, 0.035, 8, 24), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: !0, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: !1, fog: !1 }));
     rA.rotation.x = 0.6; rB.rotation.y = 0.8;
     orbGrp.add(orbCore, rA, rB);
     j(orbGrp, 0.65, (st) => {
      const k = 1 - st.life / st.max;
      rA.rotation.z += 0.14; rB.rotation.x -= 0.18;
      orbGrp.scale.setScalar(k < 0.4 ? 0.5 + 1.5 * k : 1.1);
      orbCore.material.opacity = 1 - k * 0.6;
     });
     spawnParticles3D(f, { count: 36, colors: ["#fff6b0", "#ffd24a", "#ffffff"], speed: 1.6, swirl: 5.0, gravity: 0.3, life: 0.55, size: 0.28, flare: !0 });
     await U(0.22);
     await v(e, a[0], 0xffe26a, !1, 1.25 + 0.45 * n);
     spawnParticles3D(tg, { count: 58, colors: ["#fff9d8", "#ffd24a", "#ffaa30", "#ffffff"], speed: 4.8, gravity: -1.4, life: 0.85, size: 0.32, flare: !0 });
    } else if ("almanac" === sk) {
     Music.sfx("magic");
     const center = new THREE.Vector3(h.reduce((acc, q0) => acc + q0.g.position.x, 0) / h.length, 0.9, h[0].g.position.z);
     const pages = new THREE.Group();
     pages.position.copy(center);
     for (let k = 0; k < 22; k++) {
      const pg = new THREE.Mesh(
       new THREE.PlaneGeometry(0.32, 0.44),
       new THREE.MeshBasicMaterial({ color: k % 3 === 0 ? 0xd8433b : 0xfff6dc, side: THREE.DoubleSide, transparent: !0, opacity: 0.95 }),
      );
      pg.userData = { ang: (k / 22) * Math.PI * 2, rad: 0.6 + (k % 5) * 0.42, y0: (k / 22) * 2.2 - 0.5 };
      pages.add(pg);
     }
     t.add(pages);
     await b(0.75, (k) => {
      pages.children.forEach((pg) => {
       const u0 = pg.userData, ang = u0.ang + k * 11, rad = u0.rad * (0.5 + 0.8 * Math.sin(k * Math.PI));
       pg.position.set(Math.cos(ang) * rad, u0.y0 + 0.6 * Math.sin(k * 6 + u0.ang), Math.sin(ang) * rad * 0.6);
       pg.rotation.set(k * 9 + u0.ang, k * 12, k * 7);
      });
      Math.random() < 0.7 && spawnParticles3D(center, { count: 4, colors: ["#ffd24a", "#c43c3c", "#fff6dc"], speed: 2.2, swirl: 4.0, life: 0.45, size: 0.22 });
     });
     t.remove(pages);
     Engine.freeObj(pages);
     h.forEach((fo) => spawnParticles3D(z({ f: fo }), { count: 20, colors: ["#ffd24a", "#fff6dc", "#7ce07a"], speed: 2.8, life: 0.55, size: 0.24, flare: !0 }));
    } else if ("riddle" === sk) {
     Music.sfx("beam");
     const tg = z({ f: h[0] });
     await A(f, tg, s, 0.45, "riddle");
    } else if ("thousand" === sk) {
     Music.sfx("summon");
     const center = new THREE.Vector3(h.reduce((acc, q0) => acc + q0.g.position.x, 0) / h.length, 0, h[0].g.position.z);
     const lanterns = new THREE.Group();
     t.add(lanterns);
     for (let k = 0; k < 18; k++) {
      const ltGrp = new THREE.Group();
      const body = new THREE.Mesh(
       new THREE.CylinderGeometry(0.18, 0.13, 0.34, 6),
       new THREE.MeshBasicMaterial({ color: k % 3 === 0 ? 0xff6a4a : k % 3 === 1 ? 0xffb83a : 0xffe880, transparent: !0, opacity: 0.95, fog: !1 }),
      );
      const glow = P(softGlowTex(), 0.95, 0.95, { add: 1, color: 0xffc850 });
      ltGrp.add(body, glow);
      ltGrp.userData = {
       x0: center.x + (Math.random() - 0.5) * 4.4,
       z0: center.z + (Math.random() - 0.5) * 2.4,
       y0: 0.3 + Math.random() * 0.9,
       sp: 2.4 + Math.random() * 1.6,
       ph: Math.random() * 6.28,
      };
      lanterns.add(ltGrp);
     }
     await b(0.85, (k) => {
      lanterns.children.forEach((lt) => {
       const u0 = lt.userData;
       lt.position.set(u0.x0 + 0.25 * Math.sin(k * 6 + u0.ph), u0.y0 + k * u0.sp, u0.z0 + 0.18 * Math.cos(k * 5 + u0.ph));
       lt.children[0].material.opacity = k < 0.75 ? 0.95 : (1 - k) / 0.25;
      });
      Math.random() < 0.85 &&
       spawnParticles3D(center.clone().add(new THREE.Vector3((Math.random() - 0.5) * 3.6, 1.5 + Math.random() * 1.5, (Math.random() - 0.5) * 1.6)), {
        count: 5,
        colors: ["#ff8844", "#ffd24a", "#fff6b0"],
        speed: 1.4,
        gravity: -1.6,
        life: 0.6,
        size: 0.26,
        flare: !0,
       });
     });
     t.remove(lanterns);
     Engine.freeObj(lanterns);
     h.forEach((fo) => spawnParticles3D(z({ f: fo }), { count: 24, colors: ["#ff6a4a", "#ffd24a", "#ffffff"], speed: 3.4, life: 0.65, size: 0.28, flare: !0 }));
    } else if (a.length > 1) {
     if ((Music.sfx("renew" === s ? "magic" : "beam"), "light" === s || "phys" === s)) {
      await Promise.all(h.map((fo, idx) => U(0.08 * idx).then(() => v(e, fo.i != null ? fo.i : a[idx], new THREE.Color(m).getHex(), !1, 0.95))));
     } else if ("refl" === s) {
      const mrs = h.map((t0) => {
       const e0 = P(R(), 0.6, 0.8, { order: 13 });
       e0.position.copy(z({ f: t0 })).add(new THREE.Vector3(0.4, 1.8, 0));
       e0.rotation.z = 0.5;
       j(e0, 1, (st) => {
        const k = 1 - st.life / st.max;
        st.obj.material.opacity = k < 0.8 ? 1 : (1 - k) / 0.2;
       });
       return e0;
      });
      await Promise.all(h.map((e0, a0) => A(f, mrs[a0].position.clone(), "refl", 0.3)));
      await Promise.all(h.map((e0, a0) => A(mrs[a0].position.clone(), z({ f: e0 }), "refl", 0.22)));
     } else if ("renew" === s) {
      const grp = new THREE.Group();
      for (let k = 0; k < 10; k++) {
       const lf = P(C(), 0.4, 0.4, { order: 13 });
       lf.userData.i = k;
       grp.add(lf);
      }
      t.add(grp);
      const xs = h.map((t0) => t0.g.position.x), s0 = Math.max(...xs) + 1, o0 = Math.min(...xs) - 1;
      await b(0.8, (k) => {
       grp.position.set(s0 + (o0 - s0) * k, 0, h[0].g.position.z + 0.3);
       grp.children.forEach((lf) => {
        const idx = lf.userData.i, ang = 18 * k + 0.63 * idx, rad = 0.3 + (idx / 10) * 0.6;
        lf.position.set(Math.cos(ang) * rad, (idx / 10) * 2.2, Math.sin(ang) * rad * 0.4);
        lf.rotation.z = ang;
       });
       k >= 1 && (t.remove(grp), Engine.freeObj(grp));
      });
     } else {
      const t0 = h[0].g.position.clone();
      _(new THREE.Vector3((f.x + t0.x) / 2, 0, t0.z), new THREE.Color(p), 9, 0.7);
      await Promise.all(h.map((t0) => A(f, z({ f: t0 }), s, 0.5, sk)));
     }
    } else {
     const t0 = h[0];
     if ("refl" === s) {
      const e0 = f.clone().add(new THREE.Vector3(-1, 1.4, 0)), a0 = P(R(), 0.6, 0.8, { order: 13 });
      a0.position.copy(e0);
      a0.rotation.z = -0.4;
      j(a0, 0.9, (st) => {
       const k = 1 - st.life / st.max;
       st.obj.material.opacity = k < 0.8 ? 1 : (1 - k) / 0.2;
      });
      Music.sfx("beam");
      await A(f, e0, "refl", 0.22);
      await A(e0, z({ f: t0 }), "refl", 0.25);
     } else if ("light" === s) {
      Music.sfx("beam");
      n >= 1 && v(e, a[0], 16777215);
      await v(e, a[0], new THREE.Color(m).getHex(), !1, 1 + 0.6 * n);
     } else {
      Music.sfx("magic");
      for (let e0 = 0; e0 < n; e0++) A(f.clone().add(new THREE.Vector3(0, 0.3 * (e0 + 1), 0)), z({ f: t0 }), s, 0.45 + 0.08 * e0, sk);
      await A(f, z({ f: t0 }), s, 0.45, sk);
     }
    }

    (d && (d.act = null),
     await (async function (t) {
      if (!t || null == t.lifted) return;
      const e = t.g.position.y,
       a = t.lifted;
      ((t.lifted = null),
       await b(0.25, (s) => {
        t.g.position.y = e + (a - e) * w(s);
       }));
     })(d),
     n >= 2 && h.forEach((t) => _(t.g.position, new THREE.Color(m), 2.5 + n, 0.6)),
     await Promise.all(a.map((t) => o(t))),
     await U(0.35),
     Y());
   },
   claw: async function (t, foeId) {
    const e = c[t];
    if (!e) return;
    const col = foeId === "shadow" ? "#9a5aff" : foeId === "beast" ? "#ffb02e" : foeId === "ji" ? "#e8c35a" : "#d23a3a";
    const a = P(
     E("claw_" + col, 128, 128, (ctx) => {
      for (let k = 0; k < 3; k++)
       (ctx.beginPath(),
        ctx.moveTo(24 + 26 * k, 10),
        ctx.quadraticCurveTo(44 + 26 * k, 64, 30 + 26 * k, 118),
        ctx.quadraticCurveTo(52 + 26 * k, 64, 34 + 26 * k, 10),
        ctx.closePath(),
        (ctx.fillStyle = col),
        ctx.fill(),
        (ctx.lineWidth = 4),
        (ctx.strokeStyle = T),
        ctx.stroke());
     }),
     1.1,
     1.1,
     { order: 14 },
    );
    const pos = z({ p: e }).add(new THREE.Vector3(0, 0.1, 0.3));
    a.position.copy(pos);
    j(a, 0.4, (st) => {
     const k = 1 - st.life / st.max;
     (st.obj.scale.set(1, Math.min(1, 4 * k), 1), (st.obj.material.opacity = k < 0.6 ? 1 : (1 - k) / 0.4));
    });
    spawnParticles3D(pos, { count: 14, colors: [col, "#ffffff"], speed: 2.4, life: 0.4, size: 0.22 });
   },
   foeShot: async function (t, e, a, foeId) {
    l[t] && MonModel.act(l[t].m, "attack", 0.7);
    const s = l[t],
     o = c[e];
    if (!s || !o) return;
    const sk = foeId === "giant" ? "giant_rubble" : foeId === "beast" ? "beast_fire" : foeId === "ji" ? "ji_gear" : null;
    const el = foeId === "beast" ? "fire" : foeId === "ji" ? "truth" : a || "dark";
    F(t, 4, 4);
    await U(0.45);
    await Z(z({ f: s }), (D[el] || D.dark)[0]);
    await U(0.2);
    W(t, e);
    await A(z({ f: s }), z({ p: o }), el, 0.45, sk);
   },
   quake: async function (t0, e, foeId) {
    l[t0] && MonModel.act(l[t0].m, "roar", 0.9);
    const a = l[t0];
    if (!a) return;
    const s = a.g.position.clone();
    (Music.sfx("charge"),
     F(t0, 4.5, 4),
     await U(0.45),
     await b(0.3, (k) => {
      a.g.position.y = s.y + 1.2 * Math.sin((k * Math.PI) / 2);
     }),
     K(
      Object.values(c)
       .map((p0) => p0.g.position.clone())
       .concat([s]),
     ),
     await b(0.14, (k) => {
      a.g.position.y = s.y + 1.2 * (1 - k);
     }),
     (a.g.position.y = s.y),
     (m = 0.55));
    const eff = foeId === "beast" ? "light" : foeId === "ji" ? "elec" : foeId === "giant" ? "fire" : foeId === "statue" ? "faith" : e;
    const [o, n] = D[eff] || D.dark;
    _(s, new THREE.Color(o), 12, 0.85);
    if ("beast" === foeId) {
     // Golden 3D radiant particle storm sweeping toward the party (no 2D sun!)
     spawnParticles3D(s.clone().add(new THREE.Vector3(0, 1.8, 0)), { count: 72, colors: ["#fff9d8", "#ffd24a", "#ffaa30", "#ffffff"], speed: 6.2, gravity: -0.6, swirl: 2.4, life: 0.95, size: 0.34, flare: !0 });
     Object.values(c).forEach((pm) => spawnParticles3D(z({ p: pm }), { count: 16, colors: ["#ffd24a", "#ffffff"], speed: 2.8, life: 0.6, size: 0.28, flare: !0 }));
    } else if ("ji" === foeId) {
     // Giant frozen 3D clock ring + time-crystal particle burst
     const clk = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.08, 8, 36), new THREE.MeshBasicMaterial({ color: 0xf0c24e, transparent: !0, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: !1, fog: !1 }));
     clk.rotation.x = Math.PI / 2;
     clk.position.set(0.3, 0.25, 0.3);
     j(clk, 0.9, (st) => {
      const k = 1 - st.life / st.max;
      clk.scale.setScalar(0.4 + 1.6 * k);
      clk.rotation.z += 0.03 * (1 - k);
      clk.material.opacity = 0.9 * (1 - k);
     });
     spawnParticles3D(new THREE.Vector3(0.3, 1.0, 0.3), { count: 55, colors: ["#f0c24e", "#9ad8ff", "#ffffff"], speed: 4.2, gravity: 0.4, swirl: 3.5, life: 0.85, size: 0.28, flare: !0 });
    } else if ("statue" === foeId) {
     q(s.clone().add(new THREE.Vector3(0, 0.6, 0)), ["#a8a39a", "#6a6660", "#b49cff"], 26, 4.8);
     spawnParticles3D(s.clone().add(new THREE.Vector3(0, 1.2, 0)), { count: 32, colors: ["#b49cff", "#d8d0ff", "#ffffff"], speed: 4.0, life: 0.7, size: 0.26 });
    } else {
     q(s.clone().add(new THREE.Vector3(0, 0.3, 0)), n, 22, 4.2);
     spawnParticles3D(s.clone().add(new THREE.Vector3(0, 0.8, 0)), { count: 32, colors: n, speed: 4.2, life: 0.7, size: 0.26 });
    }
    await b(0.38, () => {});
   },
   spiritDash: async function (t, e) {
    const a = l[e];
    if (!t || !a) return;
    (F(t, 3.6, 4), await U(0.4), W(t, e));
    const s = t.g.position.clone(),
     o = a.g.position.clone().add(new THREE.Vector3(0.55 * a.sz + 0.7, 0, 0.2));
    (Music.sfx("dash"),
     await b(0.3, (e) => {
      (t.g.position.lerpVectors(s, o, w(e)), (t.g.position.y = 0.6 * Math.sin(e * Math.PI)));
     }),
     (t.g.position.y = 0),
     M(e, "#ffffff"));
   },
   spiritCenter: async function (t) {
    const e = t.g.position.clone(),
     a = new THREE.Vector3(-0.2, 0, 1.2);
    await b(0.3, (s) => {
     (t.g.position.lerpVectors(e, a, w(s)), (t.g.position.y = 0.5 * Math.sin(s * Math.PI)));
    });
   },
   flyAway: async function (a) {
    if (!a || !a.g) return;
    a.m.userData.live = 0;
    const s = a.g.position.y;
    (N(a.g.position.clone().add(new THREE.Vector3(0, 0.8, 0)), 2.8, 4, 0.4),
     await U(0.45),
     await b(0.4, (t) => {
      ((a.m.rotation.y = 6.28 * t), (a.g.position.y = s + 0.25 * Math.sin(t * Math.PI)));
     }),
     (a.m.rotation.y = 0),
     Music.sfx("summon"),
     tt(a.g.position, "#fff6cf", 2.4, 1.2));
    const n = a.g.position.clone().add(new THREE.Vector3(0, 3.5, 0));
    ((o = { pos: o ? o.pos.clone().add(new THREE.Vector3(0, 2.2, 0)) : e.position.clone(), look: n, speed: 2.5 }),
     await b(0.7, (t) => {
      ((a.g.position.y = s + t * t * 7),
       (a.m.rotation.y += 0.25),
       Math.random() < 0.6 && x(a.g.position.clone().add(new THREE.Vector3(0, 0.5, 0)), 16774080, 1, 0.6, 0.2));
     }),
     t.remove(a.g),
     Engine.freeObj(a.g),
     (st = st.filter((t) => t !== a)),
     Y());
   },
   impact: (t, e, a) => l[t] && B(z({ f: l[t] }), e, a),
   spiritPos: (t) => (t && t.pos ? k(t.pos.clone().add(new THREE.Vector3(0, 1, 0))) : null),
   foePos: function (t) {
    const e = l[t];
    if (!e) return null;
    const a = k(e.g.position.clone()),
     s = k(e.g.position.clone().add(new THREE.Vector3(0, 1.08 * FOE_H(e), 0)));
    return {
     x: a.x,
     y: a.y,
     top: s.y,
     w: 2 * Math.abs(k(e.g.position.clone().add(new THREE.Vector3(e.sz / 2, 0, 0))).x - a.x),
    };
   },
   partyPos: function (t) {
    const e = c[t];
    if (!e) return null;
    const a = k(e.g.position.clone()),
     s = k(e.g.position.clone().add(new THREE.Vector3(0, 2.2, 0)));
    return { x: a.x, y: a.y, top: s.y };
   },
   stepIn: async function (t, e) {
    const a = c[t],
     s = l[e];
    if (!a) return;
    const o = a.g.position.clone(),
     n = s
      ? s.g.position.clone().add(new THREE.Vector3(0.55 * s.sz + 0.6, 0, 0.15))
      : o.clone().add(new THREE.Vector3(-1.2, 0, 0));
    (Music.sfx("dash"),
     await b(0.28, (t) => {
      (a.g.position.lerpVectors(o, n, w(t)), (a.g.position.y = 0.3 * Math.sin(t * Math.PI)));
     }),
     (a.act = "attack"));
   },
   stepBack: async function (t) {
    const e = c[t];
    if (!e) return;
    const a = e.g.position.clone();
    ((e.act = null),
     await b(0.26, (t) => {
      (e.g.position.lerpVectors(a, e.home, w(t)), (e.g.position.y = 0.25 * Math.sin(t * Math.PI)));
     }));
   },
   setAct: function (t, e) {
    c[t] && (c[t].act = e);
   },
   slash: M,
   foeHit: async function (t, e, a) {
    const s = l[t];
    if (!s) return;
    const o = s.g.position.clone().add(new THREE.Vector3(0, 0.55 * FOE_H(s), 0.3));
    (s.mat.emissive.setHex("weak" === e || "crit" === e ? 16769658 : "miss" === e ? 0 : 16777215), B(o, e, a));
    "miss" !== e && MonModel.act(s.m, "hurt");
    const n = s.g.position.clone(),
     i = "crit" === e;
    if (i) {
     (J(0.75), await new Promise((t) => setTimeout(t, 110)));
     const t = D[a] ? D[a][0] : "#fff3a0";
     (O(o.clone().add(new THREE.Vector3(0.35, 0.25, 0)), "#ffffff", 1.6),
      _(o, new THREE.Color(t), 4.6, 0.75),
      x(o, 16777215, 26, 4, 3));
    }
    (await b(i ? 0.36 : 0.22, (t) => {
     s.g.position.x = n.x - Math.sin(t * Math.PI * 3) * (i ? 0.4 : 0.15) * (1 - t);
    }),
     s.mat.emissive.setHex(0));
   },
   foeDie: async function (t) {
    const e = l[t];
    if (!e || e.dead) return;
    ((e.dead = !0),
     Music.sfx("die"),
     x(e.g.position.clone().add(new THREE.Vector3(0, 0.55 * FOE_H(e), 0)), 14192895, 26, 4, 4),
     await b(0.6, (t) => {
      ((e.mat.opacity = 1 - t),
       e.mat.emissive.setRGB(0.9 * (1 - t) + 0.3, 0.2, 0.5 * (1 - t)),
       e.m.scale.set(1 + 0.3 * t, 1 - 0.6 * t, 1));
     }),
     (e.g.visible = !1));
   },
   foeLunge: async function (t, e) {
    const a = l[t];
    if (!a) return;
    const s = a.home.clone(),
     o = s.clone().add(new THREE.Vector3(1.6, 0, 0));
    (e && (F(t, 4, 4), await U(0.45), a.mat.emissive.setHex(5902352), await U(0.2), a.mat.emissive.setHex(0), W(t, e)),
     MonModel.act(a.m, "attack", 0.55),
     await b(0.18, (t) => a.g.position.lerpVectors(s, o, w(t))),
     await b(0.22, (t) => a.g.position.lerpVectors(o, s, w(t))));
   },
   partyHurt: async function (t, e) {
    const a = c[t];
    if (!a) return;
    ((a.act = "hurt"),
     (function (t, e, a) {
      const s = c[t];
      if (!s) return;
      B(z({ p: s }), e || "normal", a || "dark");
     })(t, "normal", e || "dark"));
    const s = a.g.position.clone();
    (await b(0.3, (t) => {
     a.g.position.x = s.x + 0.3 * Math.sin(t * Math.PI);
    }),
     (a.act = null));
   },
   beam: v,
   heal: function (t, sk) {
    const e = c[t];
    if (!e) return;
    const pos = e.g.position.clone();
    if ("moon" === sk) {
     const halo = new THREE.Mesh(
      new THREE.TorusGeometry(0.65, 0.045, 8, 28),
      new THREE.MeshBasicMaterial({ color: 0xffeeb0, transparent: !0, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: !1, fog: !1 }),
     );
     halo.rotation.x = Math.PI / 2;
     halo.position.copy(pos).add(new THREE.Vector3(0, 2.3, 0));
     j(halo, 0.85, (st) => {
      const k = 1 - st.life / st.max;
      halo.scale.setScalar(0.6 + 0.7 * k);
      halo.material.opacity = Math.sin(k * Math.PI);
     });
     spawnParticles3D(pos.clone().add(new THREE.Vector3(0, 1.9, 0)), { count: 24, colors: ["#fff7cc", "#bfe6ff", "#ffffff"], speed: 1.0, gravity: -2.2, swirl: 2.5, life: 0.85, size: 0.26, flare: !0 });
    } else if ("warm" === sk) {
     spawnParticles3D(pos.clone().add(new THREE.Vector3(0, 0.4, 0)), { count: 26, colors: ["#ff9ec4", "#ffd8a8", "#ffffff"], speed: 1.2, gravity: 2.0, swirl: 2.2, life: 0.85, size: 0.28, flare: !0 });
     _(pos, new THREE.Color(0xffa8b8), 2.2, 0.6);
    } else if ("millet" === sk) {
     spawnParticles3D(pos.clone().add(new THREE.Vector3(0, 0.3, 0)), { count: 24, colors: ["#ffd86a", "#b8e890", "#ffffff"], speed: 1.3, gravity: 2.2, swirl: 3.5, life: 0.8, size: 0.25, flare: !0 });
     _(pos, new THREE.Color(0xffd86a), 2.2, 0.6);
    } else {
     spawnParticles3D(pos.clone().add(new THREE.Vector3(0, 0.4, 0)), { count: 22, colors: ["#88f0a8", "#c8ffd8", "#fff6b0"], speed: 1.2, gravity: 2.4, swirl: 2.8, life: 0.8, size: 0.25, flare: !0 });
    }
   },
   victory: function () {
    Object.keys(c).forEach((t) => {
     G.state.members[t].hp > 0 && (c[t].act = "victory");
    });
   },
   get active() {
    return r;
   },
   set onFrame(t) {
    h = t;
   },
   shake(t) {
    m = t;
   },
  };
 })();
const Transition = (() => {
  let t = null,
   e = 0;
  function a(t, e, a, s, o, n) {
   (t.save(),
    t.rotate(a),
    (t.strokeStyle = s ? `rgba(255,70,70,${0.8 * o})` : `rgba(255,255,255,${0.55 * o})`),
    (t.lineWidth = s ? 4 : 3));
   const i = s ? 10 : 6;
   for (let a = 0; a < i; a++) {
    t.beginPath();
    const s = (a / i) * Math.PI * 2;
    for (let a = 0; a <= 24; a++) {
     const o = a / 24,
      i = e * (1 - o),
      r = s + n * o * 3.2;
     a ? t.lineTo(Math.cos(r) * i, Math.sin(r) * i) : t.moveTo(Math.cos(r) * i, Math.sin(r) * i);
    }
    t.stroke();
   }
   t.restore();
  }
  function s(s) {
   const o = t;
   return o
    ? ((t = null),
      clearTimeout(e),
      new Promise((t) => {
       const e = $("#app"),
        n = document.body,
        i = n.style.background,
        r = window.innerWidth,
        l = window.innerHeight,
        c = o.getContext("2d"),
        d = Math.hypot(r, l) / 2,
        f = (s ? 7 : 5) * Math.PI,
        p = performance.now(),
        h = G.fastText ? 80 : 1100;
       ((n.style.background = s ? "#200008" : "#000"),
        (e.style.transformOrigin = "50% 50%"),
        (e.style.willChange = "transform"));
       const m = () => {
        const u = Math.min(1, (performance.now() - p) / h),
         g = 1 - Math.pow(1 - u, 3),
         y = (1 - g) * (1 - g);
        ((e.style.transform = `rotate(${-y * f}rad) scale(${Math.max(0.001, g)})`), c.clearRect(0, 0, r, l));
        const b = c.createRadialGradient(r / 2, l / 2, 0, r / 2, l / 2, d);
        (b.addColorStop(0, "rgba(0,0,0,0)"),
         b.addColorStop(Math.min(0.99, 0.15 + 0.85 * g), "rgba(0,0,0,0)"),
         b.addColorStop(1, s ? `rgba(32,0,8,${1 - g})` : `rgba(0,0,0,${1 - g})`),
         (c.fillStyle = b),
         c.fillRect(0, 0, r, l),
         c.save(),
         c.translate(r / 2, l / 2),
         a(c, d, -y * f * 1.2, s, 1 - u, -1),
         c.restore(),
         u < 1
          ? requestAnimationFrame(m)
          : ((e.style.transform = ""), (e.style.willChange = ""), (n.style.background = i), o.remove(), t()));
       };
       requestAnimationFrame(m);
      }))
    : Promise.resolve();
  }
  return {
   battleIn: function (o) {
    return new Promise((n) => {
     const i = Engine.snapshot(),
      r = window.innerWidth,
      l = window.innerHeight,
      c = document.createElement("canvas");
     ((c.className = "transcv"), (c.width = r), (c.height = l), document.body.appendChild(c));
     const d = c.getContext("2d");
     Music.sfx(o ? "encounterBoss" : "encounter");
     const f = Math.hypot(r, l) / 2,
      p = (o ? 7 : 5) * Math.PI,
      h = performance.now(),
      m = G.fastText ? 80 : 1350,
      u = () => {
       const g = Math.min(1, (performance.now() - h) / m);
       ((d.fillStyle = o ? "#200008" : "#000"), d.fillRect(0, 0, r, l));
       const y = g < 0.18 ? 0 : (g - 0.18) / 0.82,
        b = y * y,
        w = Math.max(0, 1 - Math.pow(Math.max(0, y - 0.45) / 0.55, 1.6));
       (d.save(), d.translate(r / 2, l / 2), d.scale(w, w));
       for (let t = 13; t >= 0; t--) {
        const e = (t / 14) * f,
         a = ((t + 1) / 14) * f + 1,
         s = b * p * (1 - (t / 14) * 0.85) + 0.04 * Math.sin(20 * g) * (g < 0.18 ? 1 : 0);
        (d.save(),
         d.beginPath(),
         d.arc(0, 0, a, 0, 2 * Math.PI),
         e > 0 && d.arc(0, 0, e, 0, 2 * Math.PI, !0),
         d.clip(),
         d.rotate(s),
         d.drawImage(i, -r / 2, -l / 2, r, l),
         d.restore());
       }
       if (y > 0) {
        const t = d.createRadialGradient(0, 0, 0, 0, 0, f);
        (t.addColorStop(0, `rgba(0,0,0,${Math.min(1, 1.4 * b)})`),
         t.addColorStop(0.5, `rgba(0,0,0,${0.6 * b})`),
         t.addColorStop(1, "rgba(0,0,0,0)"),
         (d.fillStyle = t),
         d.fillRect(-f, -f, 2 * f, 2 * f),
         a(d, f, b * p * 1.2, o, 1 - y, 1));
       }
       if ((d.restore(), g < 0.18)) {
        const t = Math.abs(Math.sin((g / 0.18) * Math.PI * 2));
        ((d.fillStyle = o ? `rgba(255,60,60,${0.6 * t})` : `rgba(255,255,255,${0.7 * t})`), d.fillRect(0, 0, r, l));
       }
       (g > 0.9 &&
        ((d.fillStyle = o ? `rgba(32,0,8,${(g - 0.9) / 0.1})` : `rgba(0,0,0,${(g - 0.9) / 0.1})`),
        d.fillRect(0, 0, r, l)),
        g < 1 ? requestAnimationFrame(u) : ((t = c), clearTimeout(e), (e = setTimeout(() => s(o), 6e3)), n()));
      };
     u();
    });
   },
   battleOut: s,
  };
 })();


// ==== data/11_names.js ====
const NAMES = {
  narr: "旁白",
  book: "歲時圖鑑",
  voice: "書裡的聲音",
  wadan: "瓦旦",
  yan: "簷簷",
  li: "小曆",
  deng: "燈燈",
  ji: "寂鐘公",
  librarian: "管理員阿姨",
  grandma: "雅外奶奶",
  paiwan: "排灣族大姊",
  tsou: "鄒族爺爺",
  pastor: "牧師",
  temple: "廟公阿伯",
  farmer: "戴斗笠的阿伯",
  tribeman: "部落大哥",
  churchlady: "教堂前的婦人",
  boatman: "撐船老伯",
  cloth: "布莊老闆",
  craft: "工藝店阿姨",
  soup: "湯店老闆娘",
  basket: "竹籃店老闆",
  oldfarmer: "老農夫",
  bunun: "布農族長者",
  tao: "達悟族叔叔",
  rukai: "魯凱族獵人",
  teacher: "老師",
  tangyuan: "賣湯圓的阿姨",
  keeper: "守館老奶奶",
  nurse: "護理師",
  police: "警察",
  monument: "紀念碑守衛",
  foreign: "市集攤販",
  kid: "別著徽章的孩子",
  boy: "窗邊的同學",
  vendor: "老闆",
  shop: "老闆",
  npc: "居民",
  statue: "噤聲石像",
  giant: "拆樓怪手巨人",
  beast: "永晝鐘獸",
  shadow: "無節之影",
 };
const VOICE_OF = {
  narr: "narr",
  book: "ying",
  voice: "ying",
  wadan: "lan",
  yan: "kid",
  li: "ying",
  deng: "kid",
  ji: "ember",
  librarian: "npc",
  grandma: "elder",
  paiwan: "npc",
  tsou: "elder",
  pastor: "elder",
  temple: "elder",
  farmer: "npc",
  tribeman: "npc",
  churchlady: "npc",
  boatman: "elder",
  cloth: "npc",
  craft: "elder",
  soup: "npc",
  basket: "npc",
  oldfarmer: "elder",
  bunun: "elder",
  tao: "npc",
  rukai: "npc",
  teacher: "npc",
  tangyuan: "npc",
  keeper: "elder",
  nurse: "npc",
  police: "npc",
  monument: "npc",
  foreign: "npc",
  kid: "kid",
  boy: "kid",
  vendor: "npc",
  shop: "npc",
  npc: "npc",
  statue: "monk",
  giant: "tycoon",
  beast: "ghost",
  shadow: "ember",
 };
// 地圖小人（八方向像素）與 3D 紙偶的外觀
window.PX_SPEC = {
  // 依《守鐘人》水彩版去背素材包定稿調整顏色與配件（地圖小人／3D 紙偶參考）
  wadan: { skin: "#b67a4e", hair: "#1e1a20", style: "spiky", top: "#b8403a", bottom: "#4a3828", stripesH: "#f4ece0", collar: 1, accent: "#efe4cc", pack: "#c8a060", shoe: "#a07840", size: "kid" },
  yan: { skin: "#d9674a", hair: "#4f9a3a", style: "spiky", top: "#c9583e", bottom: "#8a5a32", hat: "crown", size: "kid", robe: 1, shoe: "#8a5a32" },
  li: { skin: "#fffaf0", hair: "#c43c3c", style: "bob", top: "#fffaf0", bottom: "#2a2a2a", accent: "#c43c3c", size: "kid", float: 1, skirt: 1, stripes: "#c43c3c" },
  deng: { skin: "#f3cfa4", hair: "#22201e", style: "spiky", top: "#b8442e", bottom: "#2a2a2e", collar: 1, accent: "#e8c35a", size: "kid", lamp: "#fff2c8", glow: "#ffe6a0", shoe: "#2a2a2a" },
  ji: { skin: "#ead6bc", hair: "#e4e0da", style: "bald", top: "#7d7a76", bottom: "#6a6662", beard: "#f0ece4", robe: 1, hood: "#6e6b66", key: 1, shoe: "#4a3a2a" },
  librarian: { skin: "#f3cfae", hair: "#4a3326", style: "bob", top: "#7a8a4a", bottom: "#2e3a5c", accent: "#a07850", glasses: 1, collar: 1, skirt: 1 },
  grandma: { skin: "#b07c56", hair: "#d8d4cc", style: "bun", top: "#c43c3c", bottom: "#3a2a2a", stripesH: "#f4ece0", robe: 1, scarf: "#d8433b" },
  paiwan: { skin: "#c08a5c", hair: "#1b1b1b", style: "long", top: "#1f3a6a", bottom: "#1f3a6a", stripes: "#e8a030", accent: "#e8c35a", skirt: 1 },
  tsou: { skin: "#a8714a", hair: "#bdb8b0", style: "short", top: "#c0392b", bottom: "#2a2a2a", beard: "#cfcac0", hat: "crown", cane: 1 },
  pastor: { skin: "#c08a5c", hair: "#5a5a5a", style: "short", top: "#2d2d34", bottom: "#2d2d34", collar: 1, accent: "#ffffff" },
  temple: { skin: "#f3cfae", hair: "#9a968e", style: "short", top: "#cfd8e0", bottom: "#3a3e48", scarf: "#f4f0e6" },
  farmer: { skin: "#dcab82", hair: "#333", style: "short", top: "#5a7fa6", bottom: "#3a3a3a", hat: "straw" },
  tribeman: { skin: "#a8714a", hair: "#1b1b1b", style: "short", top: "#f4ece0", bottom: "#2a2a2a", stripesH: "#c43c3c", scarf: "#c43c3c" },
  churchlady: { skin: "#f3cfae", hair: "#3a2a20", style: "bun", top: "#efe2d2", bottom: "#2e3a5c", skirt: 1 },
  boatman: { skin: "#d39d6e", hair: "#aaa", style: "short", top: "#e9dcc0", bottom: "#8a7a5a", hat: "straw", cane: 1 },
  cloth: { skin: "#f3cfae", hair: "#2a2a2a", style: "short", top: "#cbb48a", bottom: "#4a4a4a", glasses: 1, collar: 1 },
  craft: { skin: "#e8b98f", hair: "#eeeeea", style: "bun", top: "#b8403a", bottom: "#4a3e38", stripesH: "#f4ece0", robe: 1 },
  soup: { skin: "#e0ac7e", hair: "#1b1b1b", style: "bun", top: "#6a9a5a", bottom: "#c87a5a", skirt: 1, scarf: "#f4f0e6" },
  basket: { skin: "#e6b98e", hair: "#d8d4cc", style: "short", top: "#8a8a5a", bottom: "#6a6250", pack: "#c8a060", glasses: 1 },
  oldfarmer: { skin: "#c98e5e", hair: "#aaa", style: "short", top: "#3e5f8a", bottom: "#3e5f8a", hat: "straw" },
  teacher: { skin: "#f3cfae", hair: "#2a2a2a", style: "short", top: "#f4f0e6", bottom: "#5a5a60", glasses: 1, collar: 1 },
  teacher3: { skin: "#f3cfae", hair: "#3a2a22", style: "bob", top: "#d9a23a", bottom: "#2e3a5c", glasses: 1, skirt: 1, collar: 1 },
  teacher5: { skin: "#f3cfae", hair: "#4a3326", style: "long", top: "#9a9a4a", bottom: "#c8b48a", collar: 1 },
  bunun: { skin: "#9c6640", hair: "#ddd", style: "short", top: "#f4f0e6", bottom: "#2c3e50", stripesH: "#c43c3c", beard: "#e8e4dc" },
  tao: { skin: "#8a5a38", hair: "#3a3a3a", style: "short", top: "#e9eef4", bottom: "#c8b48a", stripes: "#2a4f8a" },
  rukai: { skin: "#a8714a", hair: "#1b1b1b", style: "short", top: "#6a4a2e", bottom: "#2a2a2a", stripesH: "#c43c3c", hat: "crown" },
  tangyuan: { skin: "#f3cfae", hair: "#4a3326", style: "bun", top: "#f2d8c8", bottom: "#8a7a6a", stripes: "#e8b8a8" },
  keeper: { skin: "#e8c0a0", hair: "#eeeeea", style: "bun", top: "#7a5a3e", bottom: "#4a3e38", robe: 1, lamp: "#ffd27a", glasses: 1, scarf: "#f4ece0" },
  nurse: { skin: "#fbe2cc", hair: "#222", style: "bob", top: "#cfe6f4", bottom: "#cfe6f4", skirt: 1, hat: "sailor" },
  police: { skin: "#e6b98e", hair: "#222", style: "short", top: "#1f3a6a", bottom: "#1f3a6a", hat: "sailor" },
  monument: { skin: "#e6b98e", hair: "#444", style: "short", top: "#5a6a3a", bottom: "#4a5a30", hat: "sailor", cane: 1, accent: "#e8c35a" },
  foreign: { skin: "#d8a074", hair: "#1b1b1b", style: "long", top: "#e9dcc0", bottom: "#c86a3a", skirt: 1, scarf: "#c86a3a" },
  vendor5: { skin: "#d8a074", hair: "#1b1b1b", style: "short", top: "#e9dcc0", bottom: "#6a5a48", scarf: "#c86a3a" },
  kid: { skin: "#f3cfae", hair: "#2a2220", style: "bob", top: "#f4f0e6", bottom: "#2e3a5c", hat: "sailor", size: "kid", pack: "#b8a070" },
  vendor: { skin: "#d39d6e", hair: "#222", style: "short", top: "#a08a5a", bottom: "#4a4038", stripes: "#6a5a3a" },
  shop: { skin: "#d39d6e", hair: "#222", style: "short", top: "#a08a5a", bottom: "#4a4038", stripes: "#6a5a3a" },
 };


// ==== data/11a_social_quiz.js ====
// 社會科題目元件（填空、配合、排序、問答）與題目插圖，沿用《守鐘人》原本的元件
// 題目用圖（重新繪製的示意圖，取代題本照片）
const FIG = (() => {
  const FF = "'Noto Sans TC','Microsoft JhengHei',sans-serif";
  const S = (w, h, body) => `<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" class="fig" font-family="${FF}">${body}</svg>`;
  const lab = (x, y, t, c = '#c0392b') => `<g><circle cx="${x}" cy="${y}" r="14" fill="#fff" stroke="${c}" stroke-width="2.6"/><circle cx="${x}" cy="${y}" r="11" fill="${c}" opacity="0.08"/><text x="${x}" y="${y + 5.5}" font-size="15.5" text-anchor="middle" fill="${c}" font-weight="800">${t}</text></g>`;
  const arrow = (x1, y1, x2, y2, c = '#c0392b') => {
    const a = Math.atan2(y2 - y1, x2 - x1), L = 8;
    const p1 = `${(x2 - L * Math.cos(a - 0.48)).toFixed(1)},${(y2 - L * Math.sin(a - 0.48)).toFixed(1)}`;
    const p2 = `${(x2 - L * Math.cos(a + 0.48)).toFixed(1)},${(y2 - L * Math.sin(a + 0.48)).toFixed(1)}`;
    return `<line x1="${x1}" y1="${y1}" x2="${(x2 - 3 * Math.cos(a)).toFixed(1)}" y2="${(y2 - 3 * Math.sin(a)).toFixed(1)}" stroke="${c}" stroke-width="2.4" stroke-linecap="round"/><polygon points="${x2},${y2} ${p1} ${p2}" fill="${c}"/>`;
  };
  const WK = ['日', '一', '二', '三', '四', '五', '六'];
  function cal(title, y, m, marks = {}, opt = {}) {
    const first = new Date(y, m - 1, 1).getDay(), days = new Date(y, m, 0).getDate();
    const numRows = Math.ceil((first + days) / 7);
    const cw = 64, ch = 48, ox = 10, oy = 72;
    const W = cw * 7 + ox * 2, H = oy + ch * numRows + 12;
    let b = `<rect x="3" y="10" width="${W - 6}" height="${H - 13}" rx="12" fill="#fffdf7" stroke="#8a6d3b" stroke-width="2.2"/>`;
    b += `<rect x="3" y="10" width="${W - 6}" height="38" rx="12" fill="#f4e6c8"/><rect x="3" y="34" width="${W - 6}" height="14" fill="#f4e6c8"/>`;
    b += `<line x1="3" y1="48" x2="${W - 3}" y2="48" stroke="#c8ad7f" stroke-width="1.5"/>`;
    for (let i = 0; i < 6; i++) {
      const rx = 56 + i * ((W - 112) / 5);
      b += `<rect x="${rx - 3}" y="3" width="6" height="14" rx="3" fill="#a88b5a" stroke="#6f552d" stroke-width="1.2"/>`;
    }
    b += `<text x="${W / 2}" y="36" font-size="18.5" text-anchor="middle" font-weight="800" fill="#4f3312">${title}</text>`;
    WK.forEach((w, i) => {
      const we = i === 0 || i === 6;
      b += `<rect x="${ox + i * cw + 2}" y="51" width="${cw - 4}" height="18" rx="4" fill="${we ? '#fbe4e2' : '#f3eee3'}"/>`;
      b += `<text x="${ox + i * cw + cw / 2}" y="64" font-size="12.5" font-weight="700" text-anchor="middle" fill="${we ? '#c0392b' : '#4a3d2d'}">${w}</text>`;
    });
    for (let d = 1; d <= days; d++) {
      const idx = first + d - 1, cx = ox + (idx % 7) * cw, cy = oy + Math.floor(idx / 7) * ch;
      const wk = idx % 7, we = wk === 0 || wk === 6;
      const mk = marks[d] || (opt.weekly && opt.weekly[wk]);
      const badge = opt.badges && opt.badges[d];
      b += `<rect x="${cx + 2}" y="${cy + 2}" width="${cw - 4}" height="${ch - 4}" rx="6" fill="${mk || badge ? '#fff3cc' : we ? '#fef1f0' : '#ffffff'}" stroke="${mk || badge ? '#dfb24f' : '#e2dacb'}" stroke-width="${mk || badge ? 1.5 : 1}"/>`;
      b += `<text x="${cx + 7}" y="${cy + 16}" font-size="12.5" font-weight="700" fill="${we ? '#c0392b' : '#3a332b'}">${d}</text>`;
      if (badge) {
        b += `<circle cx="${cx + cw / 2}" cy="${cy + 31}" r="12" fill="#c0392b"/><text x="${cx + cw / 2}" y="${cy + 36}" font-size="13.5" font-weight="800" text-anchor="middle" fill="#fff">${badge}</text>`;
      } else if (mk) {
        const lines = mk.split('\n');
        const startY = lines.length > 1 ? cy + 28 : cy + 33;
        lines.forEach((l, k) => b += `<text x="${cx + cw / 2}" y="${startY + k * 12}" font-size="${l.length > 4 ? 9.5 : 10.8}" font-weight="700" text-anchor="middle" fill="#734100">${l}</text>`);
      }
    }
    return S(W, H, b);
  }
  const person = (x, y, shirt, pants = '#46586e', pose = 'walk') => {
    const head = `<circle cx="${x}" cy="${y - 24}" r="6.2" fill="#f3c69f" stroke="#5a3b22" stroke-width="1.2"/><path d="M${x - 6} ${y - 25} q6 -7 12 0" fill="#2c221e"/>`;
    const body = `<rect x="${x - 6}" y="${y - 17}" width="12" height="14" rx="4" fill="${shirt}" stroke="#443222" stroke-width="1.1"/>`;
    const legs = pose === 'walk'
      ? `<line x1="${x - 2}" y1="${y - 3}" x2="${x - 5}" y2="${y + 8}" stroke="${pants}" stroke-width="3" stroke-linecap="round"/><line x1="${x + 2}" y1="${y - 3}" x2="${x + 6}" y2="${y + 8}" stroke="${pants}" stroke-width="3" stroke-linecap="round"/>`
      : `<line x1="${x - 2.5}" y1="${y - 3}" x2="${x - 2.5}" y2="${y + 8}" stroke="${pants}" stroke-width="3" stroke-linecap="round"/><line x1="${x + 2.5}" y1="${y - 3}" x2="${x + 2.5}" y2="${y + 8}" stroke="${pants}" stroke-width="3" stroke-linecap="round"/>`;
    return legs + body + head;
  };
  return {
    // 街屋立體剖面圖：二樓／後方為住家起居(甲)、一樓屋內為做生意店鋪(乙)、柱內屋簷下走廊為騎樓(丙)
    shophouse: () => S(420, 270,
      `<defs><linearGradient id="skySH" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#cfe9ff"/><stop offset="100%" stop-color="#eef7ff"/></linearGradient></defs>` +
      `<rect width="420" height="270" fill="url(#skySH)"/>` +
      // 太陽與街景天空（屋簷外）
      `<circle cx="44" cy="40" r="16" fill="#ffd966" opacity="0.9"/><path d="M74 44 h18 M30 62 l-6 10 M52 62 l4 10" stroke="#f6c23e" stroke-width="2.2" stroke-linecap="round"/>` +
      // 左側戶外柏油街道 + 緣石
      `<polygon points="0,218 122,218 122,270 0,270" fill="#7d848c"/><line x1="0" y1="244" x2="105" y2="244" stroke="#f5d76e" stroke-width="2.5" stroke-dasharray="10 8"/>` +
      `<rect x="112" y="212" width="12" height="10" fill="#c7bfb0" stroke="#7a7265" stroke-width="1"/>` +
      // 二樓建築外觀 + 剖面起居室（甲）
      `<polygon points="116,58 394,58 380,32 132,32" fill="#a8432a" stroke="#5d2112" stroke-width="2"/>` +
      `<rect x="122" y="58" width="268" height="72" fill="#f7e7c8" stroke="#6b3e1e" stroke-width="2"/>` +
      // 左側二樓臨街立面紅磚牆與窗
      `<rect x="122" y="58" width="90" height="72" fill="#c96b43" stroke="#6b3e1e" stroke-width="2"/>` +
      `<rect x="142" y="74" width="24" height="30" fill="#9fd3ff" stroke="#5b3a1a" stroke-width="1.6"/><line x1="154" y1="74" x2="154" y2="104" stroke="#5b3a1a" stroke-width="1.2"/>` +
      `<rect x="174" y="74" width="24" height="30" fill="#9fd3ff" stroke="#5b3a1a" stroke-width="1.6"/><line x1="186" y1="74" x2="186" y2="104" stroke="#5b3a1a" stroke-width="1.2"/>` +
      // 右側二樓起居室剖面（床鋪、書桌、檯燈）
      `<rect x="218" y="64" width="166" height="60" fill="#fff6df" stroke="#b8986b" stroke-width="1.2"/>` +
      `<rect x="232" y="100" width="58" height="16" rx="2" fill="#7c9ec2" stroke="#455f7a" stroke-width="1.2"/><rect x="235" y="94" width="16" height="8" rx="2" fill="#fff" stroke="#7a7a7a"/><line x1="232" y1="116" x2="232" y2="123" stroke="#5b3a1a" stroke-width="2.5"/><line x1="288" y1="116" x2="288" y2="123" stroke="#5b3a1a" stroke-width="2.5"/>` +
      `<rect x="314" y="96" width="42" height="6" fill="#9c6631"/><line x1="318" y1="102" x2="318" y2="123" stroke="#7a4b20" stroke-width="2.2"/><line x1="352" y1="102" x2="352" y2="123" stroke="#7a4b20" stroke-width="2.2"/>` +
      `<path d="M324 88 L330 78 L340 78 L346 88 Z" fill="#f7c85c" stroke="#8a6210"/><line x1="335" y1="88" x2="335" y2="96" stroke="#5b3a1a" stroke-width="1.8"/>` +
      // 樓板橫樑
      `<rect x="116" y="128" width="278" height="10" fill="#7a4b2a" stroke="#4b2c16" stroke-width="1.5"/>` +
      // 一樓左側：騎樓半開放有頂走廊（紅磚柱 + 拱形 + 遮蔭鋪磚地面 + 行人）
      `<rect x="122" y="138" width="94" height="80" fill="#e9dcc8"/>` +
      `<rect x="122" y="138" width="94" height="14" fill="#d3c2a8"/>` +
      `<polygon points="122,218 216,218 216,204 122,204" fill="#d9a87e" stroke="#8f5d38" stroke-width="1.2"/>` +
      `<line x1="145" y1="204" x2="145" y2="218" stroke="#b37c52"/><line x1="170" y1="204" x2="170" y2="218" stroke="#b37c52"/><line x1="195" y1="204" x2="195" y2="218" stroke="#b37c52"/>` +
      `<rect x="122" y="138" width="14" height="80" fill="#b44f32" stroke="#662717" stroke-width="1.5"/>` +
      `<path d="M136 164 Q166 138 206 164 L206 138 L136 138 Z" fill="#b44f32" stroke="#662717" stroke-width="1.2"/>` +
      `<circle cx="170" cy="156" r="5" fill="#e74c3c" stroke="#8a2318"/>` +
      person(156, 200, '#e67e22', '#34495e', 'walk') +
      person(186, 200, '#3498db', '#2c3e50', 'stand') +
      // 一樓右側：做生意的店鋪（乙）——木貨架、米袋/商品罐、木櫃檯與店員，不直接寫出答案文字
      `<rect x="216" y="138" width="174" height="80" fill="#fff3d6" stroke="#6b3e1e" stroke-width="2"/>` +
      `<rect x="214" y="138" width="6" height="80" fill="#7a4b2a"/>` +
      `<rect x="292" y="148" width="84" height="44" fill="#f7e2b8" stroke="#8f5f2e" stroke-width="1.4"/>` +
      `<line x1="292" y1="163" x2="376" y2="163" stroke="#8f5f2e" stroke-width="1.5"/><line x1="292" y1="178" x2="376" y2="178" stroke="#8f5f2e" stroke-width="1.5"/>` +
      `<rect x="300" y="152" width="10" height="10" rx="2" fill="#d35400"/><rect x="315" y="152" width="10" height="10" rx="2" fill="#27ae60"/><rect x="332" y="151" width="14" height="11" rx="2" fill="#e67e22"/><rect x="352" y="152" width="14" height="10" rx="2" fill="#c0392b"/>` +
      `<ellipse cx="308" cy="172" rx="9" ry="5" fill="#d9c098" stroke="#7a623c"/><ellipse cx="328" cy="172" rx="9" ry="5" fill="#d9c098" stroke="#7a623c"/><rect x="346" y="167" width="22" height="10" fill="#8e44ad" rx="2"/>` +
      person(268, 198, '#d9534f', '#3d3d3d', 'stand') +
      `<rect x="234" y="188" width="54" height="28" fill="#8a5223" stroke="#4d2c10" stroke-width="1.5"/>` +
      `<rect x="231" y="184" width="60" height="6" fill="#a86832" stroke="#4d2c10" stroke-width="1.2"/>` +
      // 地基線
      `<rect x="122" y="218" width="272" height="8" fill="#a99f8f"/>` +
      // 三個指示標籤（甲＝樓上/住家，乙＝一樓屋內店鋪，丙＝屋簷與紅磚柱下的騎樓走廊）
      arrow(382, 26, 342, 74) + lab(394, 24, '甲') +
      arrow(388, 244, 342, 198) + lab(396, 248, '乙') +
      arrow(168, 244, 168, 212) + lab(168, 248, '丙')
    ),
    // 老街全圖：甲＝廟宇，乙＝一般道路，丙＝老街店鋪前遮陽避雨的騎樓
    oldstreet: () => S(440, 240,
      `<defs><linearGradient id="skyOS" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#cde9ff"/><stop offset="100%" stop-color="#f2f9ff"/></linearGradient></defs>` +
      `<rect width="440" height="240" fill="url(#skyOS)"/>` +
      // 地面草地/人行磚與道路（乙）
      `<rect x="0" y="154" width="440" height="86" fill="#d5cbb8"/>` +
      `<polygon points="128,154 252,154 268,240 110,240" fill="#6f7780"/>` +
      `<line x1="189" y1="164" x2="189" y2="234" stroke="#f8d866" stroke-width="3" stroke-dasharray="10 8"/>` +
      // 左側：傳統廟宇（甲）— 燕尾飛簷、神龕與香爐
      `<rect x="20" y="96" width="112" height="58" fill="#e59a3a" stroke="#6d3812" stroke-width="1.8"/>` +
      `<rect x="30" y="96" width="8" height="58" fill="#b8291e"/><rect x="114" y="96" width="8" height="58" fill="#b8291e"/>` +
      `<path d="M6 98 Q40 84 76 58 Q112 84 146 98 Q132 104 116 98 L36 98 Q20 104 6 98 Z" fill="#c0392b" stroke="#6c1c14" stroke-width="2"/>` +
      `<path d="M22 86 Q76 44 130 86" fill="none" stroke="#f3c13a" stroke-width="3"/>` +
      `<circle cx="76" cy="54" r="5" fill="#f3c13a" stroke="#7d5307"/>` +
      `<path d="M58 154 V120 a18 18 0 0 1 36 0 V154 Z" fill="#6d2212" stroke="#3c1108" stroke-width="1.5"/>` +
      `<rect x="48" y="154" width="56" height="7" fill="#a89e8c"/>` +
      `<rect x="69" y="142" width="14" height="10" rx="2" fill="#d49b35" stroke="#664509"/>` +
      // 右側：兩層紅磚老街連棟街屋 + 清楚的拱廊騎樓（丙）
      `<rect x="252" y="54" width="176" height="52" fill="#c96b43" stroke="#6b3019" stroke-width="2"/>` +
      `<rect x="248" y="46" width="184" height="10" fill="#7c3f23" stroke="#4a2210" stroke-width="1.5"/>` +
      `<rect x="270" y="68" width="24" height="24" fill="#a7d7ff" stroke="#5a2e16" stroke-width="1.4"/>` +
      `<rect x="314" y="68" width="24" height="24" fill="#a7d7ff" stroke="#5a2e16" stroke-width="1.4"/>` +
      `<rect x="358" y="68" width="24" height="24" fill="#a7d7ff" stroke="#5a2e16" stroke-width="1.4"/>` +
      `<rect x="252" y="106" width="176" height="54" fill="#634028" stroke="#4a2210" stroke-width="1.6"/>` +
      `<rect x="250" y="104" width="180" height="8" fill="#8b4d2a"/>` +
      // 騎樓柱與拱門 + 騎樓下燈籠與行人
      [252, 296, 340, 384].map(x =>
        `<path d="M${x} 160 V126 q20 -18 40 0 V160 h-8 V130 q-12 -12 -24 0 V160 Z" fill="#c96b43" stroke="#6b3019" stroke-width="1.4"/>` +
        `<circle cx="${x + 20}" cy="126" r="4" fill="#f39c12" stroke="#a84300"/>`
      ).join('') +
      `<rect x="250" y="158" width="182" height="8" fill="#d9a87e" stroke="#7a4b2a"/>` +
      person(320, 152, '#27ae60', '#2c3e50', 'walk') +
      person(368, 152, '#e67e22', '#34495e', 'stand') +
      // 指示標籤
      arrow(76, 36, 76, 52) + lab(76, 22, '甲') +
      arrow(189, 200, 189, 182) + lab(189, 214, '乙') +
      arrow(342, 198, 342, 154) + lab(342, 214, '丙')
    ),
    // 青維的戶外寫生素描：單點透視老街騎樓長廊（左側拱柱與陽光街道、上方木樑與燈籠、右側店鋪招牌、走廊下行人）
    arcade: () => S(400, 230,
      `<rect width="400" height="230" fill="#fbf4e3" stroke="#d5c6a5" stroke-width="2"/>` +
      // 走廊透視外框：左外光亮街道、深處走廊、右店面牆、地板
      `<polygon points="22,22 164,96 164,146 22,202" fill="#e9f2f7"/>` +
      `<polygon points="164,96 226,96 226,146 164,146" fill="#e7dcc4"/>` +
      `<polygon points="22,22 378,22 226,96 164,96" fill="#ead8b8"/>` +
      `<polygon points="22,202 164,146 226,146 378,202" fill="#efe4cf"/>` +
      `<polygon points="378,22 226,96 226,146 378,202" fill="#f4ead6"/>` +
      // 透視骨架線
      `<g stroke="#3d352e" fill="none" stroke-linecap="round" stroke-linejoin="round">` +
      `<line x1="22" y1="22" x2="164" y2="96" stroke-width="2"/>` +
      `<line x1="378" y1="22" x2="226" y2="96" stroke-width="2"/>` +
      `<line x1="22" y1="202" x2="164" y2="146" stroke-width="2"/>` +
      `<line x1="378" y1="202" x2="226" y2="146" stroke-width="2"/>` +
      `<rect x="164" y="96" width="62" height="50" stroke-width="1.6"/>` +
      // 左側拱廊騎樓磚柱（從近到遠）
      [[44, 34, 194, 12], [88, 57, 177, 9], [122, 74, 163, 7], [146, 87, 153, 5]].map(([x, y1, y2, w]) =>
        `<rect x="${x}" y="${y1}" width="${w}" height="${y2 - y1}" fill="#dfc4a0" stroke="#3d352e" stroke-width="1.6"/>`
      ).join('') +
      // 柱間拱形屋簷線與天花橫樑
      `<path d="M56 54 Q72 40 88 68 M97 72 Q110 60 122 84 M129 86 Q138 78 146 94" stroke-width="1.6"/>` +
      `<line x1="44" y1="34" x2="352" y2="34" stroke-width="1.4"/><line x1="88" y1="57" x2="306" y2="57" stroke-width="1.3"/><line x1="122" y1="74" x2="269" y2="74" stroke-width="1.1"/>` +
      // 天花板懸掛燈籠
      `<ellipse cx="290" cy="48" rx="9" ry="11" fill="#f2b880" stroke-width="1.4"/><line x1="290" y1="34" x2="290" y2="37"/>` +
      `<ellipse cx="242" cy="68" rx="7" ry="8.5" fill="#f2b880" stroke-width="1.3"/><line x1="242" y1="57" x2="242" y2="59.5"/>` +
      `<ellipse cx="208" cy="83" rx="5" ry="6" fill="#f2b880" stroke-width="1.2"/><line x1="208" y1="74" x2="208" y2="77"/>` +
      // 右側店家門面與木招牌
      `<polygon points="348,60 318,74 318,176 348,190" fill="#e5d4b5" stroke-width="1.5"/>` +
      `<polygon points="300,82 276,93 276,160 300,170" fill="#e5d4b5" stroke-width="1.3"/>` +
      `<rect x="330" y="68" width="16" height="44" fill="#fff8e8" stroke-width="1.4"/><text x="338" y="86" font-size="10" text-anchor="middle" fill="#3d352e" stroke="none">米</text><text x="338" y="100" font-size="10" text-anchor="middle" fill="#3d352e" stroke="none">店</text>` +
      // 地板磚格透視
      `<line x1="96" y1="202" x2="182" y2="146" stroke-width="1" stroke-dasharray="4 3"/>` +
      `<line x1="200" y1="202" x2="196" y2="146" stroke-width="1" stroke-dasharray="4 3"/>` +
      `<line x1="300" y1="202" x2="212" y2="146" stroke-width="1" stroke-dasharray="4 3"/>` +
      `<line x1="90" y1="175" x2="310" y2="175" stroke-width="1" stroke-dasharray="5 3"/>` +
      `<line x1="136" y1="158" x2="256" y2="158" stroke-width="1" stroke-dasharray="5 3"/>` +
      // 屋簷下行走的人（鉛筆素描感）
      `<circle cx="182" cy="126" r="5" fill="#fdf6e7" stroke-width="1.4"/><path d="M175 148 l3 -16 h8 l3 16" fill="#d9cbb3" stroke-width="1.3"/>` +
      `<circle cx="242" cy="144" r="6" fill="#fdf6e7" stroke-width="1.5"/><path d="M234 172 l4 -21 h9 l3 21" fill="#cbb99b" stroke-width="1.4"/>` +
      `</g><text x="200" y="220" font-size="12" text-anchor="middle" fill="#5e5243" font-weight="600">（青維的戶外寫生素描）</text>`
    ),
    // 布農族木刻畫曆：木板刀刻凹槽紋理（上排農事／祭典符號，下排連續刻畫三角形代表每一天）
    woodcal: () => {
      let b = `<defs><linearGradient id="woodG" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#c48a4c"/><stop offset="50%" stop-color="#b57a3e"/><stop offset="100%" stop-color="#9e652e"/></linearGradient></defs>`;
      b += `<rect x="14" y="18" width="392" height="156" rx="10" fill="url(#woodG)" stroke="#5b3614" stroke-width="3.5"/>`;
      b += `<rect x="22" y="26" width="376" height="140" rx="6" fill="none" stroke="#6e431a" stroke-width="1.6"/>`;
      // 木紋線
      b += [46, 78, 108, 146].map(y => `<path d="M24 ${y} Q130 ${y - 4} 220 ${y + 2} T396 ${y - 1}" fill="none" stroke="#8b5523" stroke-width="1" opacity="0.55"/>`).join('');
      // 分區線與分隔水平槽線（刀刻深槽＋淺緣反光）
      [104, 184, 260, 326].forEach(x => b += `<line x1="${x}" y1="30" x2="${x}" y2="112" stroke="#3b200a" stroke-width="2.4"/><line x1="${x + 2}" y1="30" x2="${x + 2}" y2="112" stroke="#dfa86b" stroke-width="1" opacity="0.5"/>`);
      b += `<line x1="26" y1="114" x2="394" y2="114" stroke="#3b200a" stroke-width="2.6"/><line x1="26" y1="116" x2="394" y2="116" stroke="#dfa86b" stroke-width="1" opacity="0.6"/>`;
      // 刀刻符號：1.播種與弦月 2.小米穗 3.狩獵人物 4.野豬/山鹿 5.雙人牽手祭典
      const glyphs = [
        `<path d="M52 50 a14 14 0 1 0 18 16 a10 10 0 1 1 -18 -16 Z" fill="#3b200a"/><path d="M72 86 l8 -14 l8 14 M80 72 v22" fill="none" stroke="#3b200a" stroke-width="2.8" stroke-linecap="round"/>`,
        `<path d="M144 96 V50 M144 52 l-12 -10 M144 62 l12 -10 M144 72 l-12 -10 M144 82 l12 -10" fill="none" stroke="#3b200a" stroke-width="3" stroke-linecap="round"/>`,
        `<circle cx="218" cy="48" r="7" fill="none" stroke="#3b200a" stroke-width="2.8"/><path d="M218 56 v24 l-10 16 M218 80 l10 16 M204 66 h28 M234 52 v36" fill="none" stroke="#3b200a" stroke-width="2.8" stroke-linecap="round"/>`,
        `<path d="M276 80 c0 -16 32 -16 32 0 c0 8 -8 12 -16 12 c-8 0 -16 -4 -16 -12 Z M282 90 v10 M302 90 v10 M292 68 l-5 -12 M298 68 l5 -12" fill="none" stroke="#3b200a" stroke-width="2.8" stroke-linecap="round"/>`,
        `<circle cx="348" cy="50" r="6" fill="none" stroke="#3b200a" stroke-width="2.6"/><circle cx="372" cy="50" r="6" fill="none" stroke="#3b200a" stroke-width="2.6"/><path d="M348 56 v22 l-8 14 M348 78 l7 14 M372 56 v22 l-7 14 M372 78 l8 14 M336 66 h48" fill="none" stroke="#3b200a" stroke-width="2.6" stroke-linecap="round"/>`
      ];
      b += glyphs.join('');
      // 下排連續刀刻三角形（每一天）
      for (let i = 0; i < 16; i++) {
        const tx = 30 + i * 22.5;
        b += `<polygon points="${tx},154 ${tx + 8},131 ${tx + 16},154" fill="#3b200a"/><polyline points="${tx + 16},154 ${tx + 8},131" fill="none" stroke="#dfa86b" stroke-width="1" opacity="0.5"/>`;
      }
      return S(420, 210, b + `<text x="210" y="196" font-size="13" font-weight="700" text-anchor="middle" fill="#4f3923">布農族古文物</text>`);
    },
    // 立體三角竹葉粽子（含竹葉葉脈、棉線、微開糯米與鹹蛋黃餡、熱氣）
    zongzi: () => S(360, 220,
      `<rect width="360" height="220" fill="#fffaf0"/>` +
      `<ellipse cx="180" cy="176" rx="140" ry="26" fill="#d9d2c5"/><ellipse cx="180" cy="170" rx="134" ry="24" fill="#fff" stroke="#4c78a8" stroke-width="3"/><ellipse cx="180" cy="170" rx="112" ry="17" fill="none" stroke="#9bb8d8" stroke-width="1.2"/>` +
      // 後排左粽
      `<g transform="translate(124,132)"><polygon points="-46,24 -4,-34 32,20" fill="#5b8e36" stroke="#2c4f16" stroke-width="2"/><polygon points="-4,-34 46,16 32,20" fill="#416e24" stroke="#2c4f16" stroke-width="2"/><path d="M-24 2 L14 0 M-32 14 L24 11" stroke="#365c1e" stroke-width="1.3"/><path d="M-4 -34 L12 22 M-22 -4 L38 -2" stroke="#d9bc82" stroke-width="2.8" fill="none"/></g>` +
      // 後排右粽
      `<g transform="translate(232,134)"><polygon points="-40,22 0,-36 42,20" fill="#639a3c" stroke="#2c4f16" stroke-width="2"/><polygon points="0,-36 52,14 42,20" fill="#457527" stroke="#2c4f16" stroke-width="2"/><path d="M-20 4 L22 2 M-28 14 L32 13" stroke="#365c1e" stroke-width="1.3"/><path d="M0 -36 L14 21 M-22 -4 L44 -2" stroke="#d9bc82" stroke-width="2.8" fill="none"/></g>` +
      // 前排微開露餡三角粽（明顯呈現糯米與三角形狀）
      `<g transform="translate(178,144)"><polygon points="-50,24 -2,-38 38,24" fill="#6da843" stroke="#2c4f16" stroke-width="2.2"/><polygon points="-2,-38 50,18 38,24" fill="#4b7f29" stroke="#2c4f16" stroke-width="2.2"/><polygon points="-16,-8 4,-26 18,-6 4,8" fill="#fffdf6" stroke="#b5a684" stroke-width="1.2"/><circle cx="3" cy="-9" r="6" fill="#f39c12"/><path d="M-2 -38 C-14 -48 -24 -42 -16 -30" fill="none" stroke="#d9bc82" stroke-width="2.5"/><path d="M-2 -38 L10 24 M-28 2 L42 0" stroke="#d9bc82" stroke-width="3" fill="none"/></g>` +
      // 熱氣
      `<path d="M148 76 q-8 -16 2 -30 M180 68 q10 -16 -2 -32 M214 78 q-8 -16 2 -28" fill="none" stroke="#c7bfb0" stroke-width="2.8" stroke-linecap="round"/>`
    ),
    // 中秋桌遊圖卡：金色畫框內有滿月＋玉兔、切開蛋黃月餅、柚子＋果肉（無燈會提示）
    mooncard: () => S(320, 260,
      `<rect x="12" y="10" width="296" height="240" rx="18" fill="#182756" stroke="#e4b95b" stroke-width="5"/>` +
      `<rect x="22" y="20" width="276" height="220" rx="12" fill="none" stroke="#f6d887" stroke-width="1.5" stroke-dasharray="6 4"/>` +
      // 星星
      [[48, 44], [84, 34], [268, 46], [56, 98], [262, 128]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.2" fill="#ffeaa7"/>`).join('') +
      // 滿月與玉兔剪影
      `<circle cx="192" cy="84" r="46" fill="#ffeaa7" opacity="0.24"/><circle cx="192" cy="84" r="38" fill="#fff1a8" stroke="#f7d36a" stroke-width="2"/>` +
      `<g fill="#d6b458" opacity="0.7"><ellipse cx="196" cy="92" rx="10" ry="12"/><circle cx="188" cy="78" r="6"/><ellipse cx="186" cy="67" rx="2.3" ry="7" transform="rotate(-15 186 67)"/><ellipse cx="191" cy="67" rx="2.3" ry="7" transform="rotate(8 191 67)"/><circle cx="206" cy="96" r="3.5"/></g>` +
      // 月餅（左下：雕花外皮＋切塊見蛋黃）
      `<circle cx="94" cy="176" r="32" fill="#c97a2e" stroke="#7d4312" stroke-width="2.5"/>` +
      `<circle cx="94" cy="176" r="24" fill="#df9143" stroke="#9e5a1b" stroke-width="1.5"/><path d="M78 176 h32 M94 160 v32 M82 164 l24 24 M106 164 l-24 24" stroke="#8a4b12" stroke-width="2" stroke-linecap="round"/>` +
      `<path d="M126 196 L152 178 A22 22 0 0 1 154 206 Z" fill="#9a561d" stroke="#66340c" stroke-width="1.5"/><circle cx="144" cy="193" r="6" fill="#f39c12"/>` +
      // 柚子（右下：梨形綠柚＋葉片＋兩瓣果肉）
      `<path d="M236 138 c-16 12 -24 28 -24 44 c0 16 12 24 26 24 c14 0 26 -8 26 -24 c0 -16 -8 -32 -28 -44 Z" fill="#8dbb43" stroke="#456b16" stroke-width="2.2"/>` +
      `<path d="M236 138 q2 -10 8 -14 M236 134 q14 -12 22 -2 q-10 8 -22 2" fill="#4c8c2b" stroke="#2d5a16" stroke-width="1.5"/>` +
      `<path d="M190 212 q16 -12 30 0 q-14 10 -30 0 Z" fill="#fff4b8" stroke="#c89e3c" stroke-width="1.2"/>` +
      `<path d="M196 222 q16 -10 30 2 q-14 8 -30 -2 Z" fill="#fff4b8" stroke="#c89e3c" stroke-width="1.2"/>`
    ),
    // 潑水節（東南亞新年：彩旗、銀缽與水桶潑水祝福、合十微笑）
    splash: () => S(420, 240,
      `<defs><linearGradient id="skySP" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#d7f2ff"/><stop offset="100%" stop-color="#f5fbff"/></linearGradient></defs>` +
      `<rect width="420" height="240" fill="url(#skySP)"/>` +
      `<rect x="0" y="196" width="420" height="44" fill="#d8e9d2"/>` +
      // 節慶彩旗
      `<path d="M10 24 Q210 52 410 24" fill="none" stroke="#7f8c8d" stroke-width="1.8"/>` +
      [42, 92, 142, 192, 242, 292, 342, 378].map((x, i) => `<polygon points="${x},30 ${x + 22},32 ${x + 11},52" fill="${['#e74c3c', '#f1c40f', '#2ecc71', '#3498db'][i % 4]}"/>`).join('') +
      // 左側人物：端銀缽潑水
      `<circle cx="96" cy="110" r="17" fill="#eab88f" stroke="#5a3b22" stroke-width="1.5"/><path d="M80 105 q16 -18 32 0" fill="#1e1b18"/><circle cx="90" cy="110" r="1.8" fill="#2c221e"/><circle cx="102" cy="110" r="1.8" fill="#2c221e"/><path d="M90 118 q6 5 12 0" fill="none" stroke="#8a4b2a" stroke-width="1.8"/>` +
      `<rect x="78" y="128" width="36" height="44" rx="10" fill="#e67e22" stroke="#8c4709" stroke-width="1.5"/><rect x="84" y="172" width="10" height="28" fill="#34495e"/><rect x="98" y="172" width="10" height="28" fill="#34495e"/>` +
      `<path d="M112 138 l20 -10" stroke="#eab88f" stroke-width="6" stroke-linecap="round"/><ellipse cx="136" cy="126" rx="13" ry="7" transform="rotate(-24 136 126)" fill="#cfd8dc" stroke="#607d8b" stroke-width="1.5"/>` +
      // 中間人物：雙手合十接受祝福與潑水
      `<circle cx="210" cy="108" r="17" fill="#eab88f" stroke="#5a3b22" stroke-width="1.5"/><path d="M194 103 q16 -18 32 0" fill="#1e1b18"/><circle cx="204" cy="108" r="1.8" fill="#2c221e"/><circle cx="216" cy="108" r="1.8" fill="#2c221e"/><path d="M204 116 q6 5 12 0" fill="none" stroke="#8a4b2a" stroke-width="1.8"/>` +
      `<rect x="192" y="126" width="36" height="46" rx="10" fill="#8e44ad" stroke="#4d1e61" stroke-width="1.5"/><rect x="198" y="172" width="10" height="28" fill="#2c3e50"/><rect x="212" y="172" width="10" height="28" fill="#2c3e50"/>` +
      `<path d="M195 142 l15 -6 l15 6" fill="none" stroke="#eab88f" stroke-width="5.5" stroke-linecap="round" stroke-linejoin="round"/>` +
      // 右側人物：拿水桶潑水
      `<circle cx="324" cy="110" r="17" fill="#eab88f" stroke="#5a3b22" stroke-width="1.5"/><path d="M308 105 q16 -18 32 0" fill="#1e1b18"/><circle cx="318" cy="110" r="1.8" fill="#2c221e"/><circle cx="330" cy="110" r="1.8" fill="#2c221e"/><path d="M318 118 q6 5 12 0" fill="none" stroke="#8a4b2a" stroke-width="1.8"/>` +
      `<rect x="306" y="128" width="36" height="44" rx="10" fill="#16a085" stroke="#0c5c4c" stroke-width="1.5"/><rect x="312" y="172" width="10" height="28" fill="#34495e"/><rect x="326" y="172" width="10" height="28" fill="#34495e"/>` +
      `<path d="M308 138 l-18 -12" stroke="#eab88f" stroke-width="6" stroke-linecap="round"/><polygon points="274,116 292,126 286,142 268,132" fill="#ff7675" stroke="#b33939" stroke-width="1.5"/>` +
      // 潑水弧線與水花水滴
      `<path d="M144 114 Q174 72 204 94" fill="none" stroke="#3498db" stroke-width="4.5" stroke-dasharray="9 6" stroke-linecap="round"/>` +
      `<path d="M270 112 Q242 70 218 94" fill="none" stroke="#3498db" stroke-width="4.5" stroke-dasharray="9 6" stroke-linecap="round"/>` +
      [[154, 92, 5], [168, 78, 4.5], [186, 84, 4], [256, 86, 5], [238, 76, 4.5], [224, 86, 4], [198, 76, 3.5], [218, 74, 3.5]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#5dade2" stroke="#2980b9" stroke-width="1"/>`).join('')
    ),
    // 農民曆１：甲=月分日期、乙=節氣、丙=宜忌活動、丁=適栽作物與漁獲（標籤放角落外緣不遮字）
    almanac1: () => S(400, 290,
      `<rect x="6" y="6" width="388" height="278" rx="10" fill="#fff8e8" stroke="#b03a2e" stroke-width="3.2"/>` +
      // 甲：左上日期欄
      `<rect x="16" y="16" width="166" height="154" rx="6" fill="#fff" stroke="#b03a2e" stroke-width="1.8"/>` +
      `<rect x="16" y="16" width="166" height="32" rx="4" fill="#c0392b"/><text x="108" y="38" font-size="16" font-weight="700" text-anchor="middle" fill="#fff">國曆 12月</text>` +
      `<text x="99" y="114" font-size="54" font-weight="800" text-anchor="middle" fill="#b03a2e">3</text>` +
      `<text x="99" y="138" font-size="14" font-weight="700" text-anchor="middle" fill="#444">星期六</text>` +
      `<text x="99" y="159" font-size="13" text-anchor="middle" fill="#7a4a12">農曆 十一月初十</text>` +
      lab(32, 32, '甲') +
      // 乙：右上節氣欄
      `<rect x="192" y="16" width="192" height="52" rx="6" fill="#fff" stroke="#b03a2e" stroke-width="1.8"/>` +
      `<rect x="192" y="16" width="192" height="22" rx="4" fill="#fbe8e4"/><text x="276" y="32" font-size="13" font-weight="700" text-anchor="middle" fill="#922b21">節　氣</text>` +
      `<text x="288" y="57" font-size="16" font-weight="700" text-anchor="middle" fill="#333">小雪　・　大雪</text>` +
      lab(368, 32, '乙') +
      // 丙：中右宜忌活動欄
      `<rect x="192" y="76" width="192" height="94" rx="6" fill="#fff" stroke="#b03a2e" stroke-width="1.8"/>` +
      `<rect x="202" y="88" width="24" height="24" rx="5" fill="#c0392b"/><text x="214" y="106" font-size="14" font-weight="700" text-anchor="middle" fill="#fff">宜</text>` +
      `<text x="234" y="106" font-size="14" font-weight="700" fill="#2c241d">嫁娶 祭祀 開市</text>` +
      `<rect x="202" y="128" width="24" height="24" rx="5" fill="#4a4a4a"/><text x="214" y="146" font-size="14" font-weight="700" text-anchor="middle" fill="#fff">忌</text>` +
      `<text x="234" y="146" font-size="14" fill="#4a4a4a">動土 安葬</text>` +
      lab(368, 92, '丙') +
      // 丁：底部作物與漁獲欄
      `<rect x="16" y="180" width="368" height="92" rx="6" fill="#fff" stroke="#b03a2e" stroke-width="1.8"/>` +
      `<rect x="16" y="180" width="368" height="24" rx="4" fill="#fbe8e4"/><text x="190" y="197" font-size="13" font-weight="700" text-anchor="middle" fill="#922b21">本月適宜作物與漁獲</text>` +
      `<text x="28" y="228" font-size="14" fill="#2b4c24" font-weight="700">本月宜種：高麗菜、蘿蔔、茼蒿</text>` +
      `<text x="28" y="256" font-size="14" fill="#1e5378" font-weight="700">當令漁獲：烏魚、白帶魚</text>` +
      lab(368, 196, '丁')
    ),
    // 農民曆２：純 SVG <text> 排版（編號1=12/3日期, 2=12/3宜忌, 3=12/4日期, 4=南北適宜作物），完全不重疊
    almanac2: () => S(440, 300,
      `<rect x="6" y="6" width="428" height="288" rx="10" fill="#fff8e8" stroke="#b03a2e" stroke-width="3.2"/>` +
      // 左欄 12/3（編號1、2）
      `<rect x="16" y="16" width="198" height="172" rx="6" fill="#fff" stroke="#b03a2e" stroke-width="1.8"/>` +
      `<rect x="16" y="16" width="198" height="50" rx="4" fill="#b83227"/>` +
      `<text x="124" y="38" font-size="16" font-weight="800" text-anchor="middle" fill="#fff">12月3日 星期六</text>` +
      `<text x="124" y="58" font-size="13" text-anchor="middle" fill="#ffe9c8">農曆 十一月初十</text>` +
      lab(32, 34, '1') +
      `<rect x="24" y="76" width="22" height="22" rx="4" fill="#c0392b"/><text x="35" y="92" font-size="13" font-weight="700" text-anchor="middle" fill="#fff">宜</text>` +
      `<text x="52" y="92" font-size="13" font-weight="700" fill="#2b241e">嫁娶、納采、祭祀</text>` +
      `<text x="52" y="114" font-size="13" font-weight="700" fill="#2b241e">祈福、會親友、出行</text>` +
      `<rect x="24" y="138" width="22" height="22" rx="4" fill="#555"/><text x="35" y="154" font-size="13" font-weight="700" text-anchor="middle" fill="#fff">忌</text>` +
      `<text x="52" y="154" font-size="13" fill="#444">動土、破土</text>` +
      lab(196, 170, '2') +
      // 右欄 12/4（編號3）
      `<rect x="226" y="16" width="198" height="172" rx="6" fill="#fff" stroke="#b03a2e" stroke-width="1.8"/>` +
      `<rect x="226" y="16" width="198" height="50" rx="4" fill="#b83227"/>` +
      `<text x="314" y="38" font-size="16" font-weight="800" text-anchor="middle" fill="#fff">12月4日 星期日</text>` +
      `<text x="314" y="58" font-size="13" text-anchor="middle" fill="#ffe9c8">農曆 十一月十一</text>` +
      lab(406, 34, '3') +
      `<rect x="234" y="76" width="22" height="22" rx="4" fill="#c0392b"/><text x="245" y="92" font-size="13" font-weight="700" text-anchor="middle" fill="#fff">宜</text>` +
      `<text x="262" y="92" font-size="13" font-weight="700" fill="#2b241e">裁衣、納財、掃舍</text>` +
      `<rect x="234" y="138" width="22" height="22" rx="4" fill="#555"/><text x="245" y="154" font-size="13" font-weight="700" text-anchor="middle" fill="#fff">忌</text>` +
      `<text x="262" y="154" font-size="13" fill="#444">嫁娶、開市</text>` +
      // 下方作物欄（編號4）
      `<rect x="16" y="198" width="408" height="86" rx="6" fill="#fff" stroke="#b03a2e" stroke-width="1.8"/>` +
      `<rect x="16" y="198" width="408" height="22" rx="4" fill="#fbe8e4"/><text x="208" y="214" font-size="12.5" font-weight="700" text-anchor="middle" fill="#922b21">各區適宜栽培作物</text>` +
      `<text x="28" y="246" font-size="14" font-weight="700" fill="#2b4c24">（臺灣北部）適宜栽培作物：甘藍、芥菜、蘿蔔</text>` +
      `<text x="28" y="271" font-size="14" font-weight="700" fill="#2b4c24">（臺灣南部）適宜栽培作物：番茄、洋蔥</text>` +
      lab(406, 214, '4')
    ),
    dehua: () => cal('德華的十二月行事曆', 2025, 12, { 19: '戶外\n教育', 27: '回爺爺家' }, { weekly: { 2: '畫畫課' } }),
    junxi: () => cal('2026年 俊熙的一月行事曆', 2026, 1, { 10: '社區\n打掃', 11: '全家\n爬山', 17: '學校\n運動會', 18: '外婆家', 23: '寒假\n開始', 24: '參訪臺中\n科博館', 25: '全家\n看電影' }),
    junhan: () => {
      const days = [
        ['一 11/10', ['上學']],
        ['二 11/11', ['上學', '游泳課']],
        ['三 11/12', ['上學']],
        ['四 11/13', ['上學', '圖書館']],
        ['五 11/14', ['上學']],
        ['六 11/15', ['買文具', '看電影']],
        ['日 11/16', ['幫忙顧', '家裡的店']]
      ];
      return S(468, 205,
        `<rect x="3" y="4" width="462" height="197" rx="12" fill="#fffdf7" stroke="#8a6d3b" stroke-width="2.2"/>` +
        `<rect x="3" y="4" width="462" height="36" rx="12" fill="#f4e6c8"/><rect x="3" y="26" width="462" height="14" fill="#f4e6c8"/>` +
        `<text x="234" y="28" font-size="17" text-anchor="middle" font-weight="800" fill="#4f3312">君漢的一週行事曆（11月）</text>` +
        days.map((d, i) => {
          const x = 10 + i * 64, we = i >= 5;
          return `<rect x="${x}" y="46" width="62" height="146" rx="7" fill="${we ? '#fef1f0' : '#fff'}" stroke="${we ? '#e8b6b2' : '#dfd6c7'}" stroke-width="1.4"/>` +
            `<rect x="${x}" y="46" width="62" height="24" rx="7" fill="${we ? '#f9d8d5' : '#efe7d6'}"/><rect x="${x}" y="60" width="62" height="10" fill="${we ? '#f9d8d5' : '#efe7d6'}"/>` +
            `<text x="${x + 31}" y="63" font-size="12" font-weight="800" text-anchor="middle" fill="${we ? '#c0392b' : '#4a3d2d'}">${d[0]}</text>` +
            d[1].map((item, k) => {
              const y = 80 + k * 48;
              return `<rect x="${x + 5}" y="${y}" width="52" height="38" rx="6" fill="${we ? '#fff7e6' : '#f4f8fc'}" stroke="${we ? '#e5c17b' : '#c6d8ea'}" stroke-width="1.2"/>` +
                `<text x="${x + 31}" y="${y + 23}" font-size="${item.length > 3 ? 11.2 : 12.5}" font-weight="700" text-anchor="middle" fill="#2c3e50">${item}</text>`;
            }).join('');
        }).join('')
      );
    },
    oct: () => cal('十月行事曆', 2025, 10, { 25: '運動會' }, { badges: { 10: '甲' } }),
  };
})();

// 題目元件：是非、單選、複選、填空、配合、排序、問答
const QZ = (() => {
  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0;[a[i], a[j]] = [a[j], a[i]]; } return a; };
  const esc = s => String(s ?? '').replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  const norm = s => String(s).replace(/[０-９]/g, c => String.fromCharCode(c.charCodeAt(0) - 65248)).replace(/[\s，。、！？「」（）()．.,!?:：;；"'～~\-—]/g, '').toLowerCase();
  const TYPE_NAME = { tf: '是非題', single: '選擇題', multi: '複選題', fill: '填空題', match: '配合題', order: '排序題', qa: '問答題' };
  const POWER = { tf: 1, single: 1.1, multi: 1.4, fill: 1.4, order: 1.5, match: 1.7, qa: 1.8 };

  function prep(q, bank) {
    const p = JSON.parse(JSON.stringify(q));
    if ((p.t === 'single' || p.t === 'multi') && !p.noshuf && !p.fixedOpts) {
      const idx = shuffle(p.o.map((_, i) => i));
      const ans = p.t === 'single' ? [p.a] : p.a;
      p.o = idx.map(i => q.o[i]);
      const na = ans.map(a => idx.indexOf(a));
      p.a = p.t === 'single' ? na[0] : na.sort((x, y) => x - y);
    }
    if (p.t === 'match') {
      const li = shuffle(p.left.map((_, i) => i));
      p.left = li.map(i => q.left[i]); p.a = li.map(i => q.a[i]);
      if (!p.right.some(r => /符合|○|╳/.test(r)) && p.right.length > 2) {
        const ri = shuffle(p.right.map((_, i) => i));
        p.right = ri.map(i => q.right[i]); p.a = p.a.map(a => ri.indexOf(a));
      }
    }
    if (p.t === 'order') {
      const si = shuffle(p.o.map((_, i) => i));
      p.o = si.map(i => q.o[i]); p.a = q.a.map(a => si.indexOf(a));
    }
    if (p.t === 'fill') {
      let chips = p.a.slice();
      const extra = (p.bank || []).slice();
      if (extra.length < 3 && bank) {
        const others = shuffle(bank.filter(b => b.t === 'fill' && b.act === q.act && b.id !== q.id).flatMap(b => b.a)).filter(w => !chips.includes(w) && w.length < 12);
        while (extra.length < Math.max(3, 6 - chips.length) && others.length) extra.push(others.pop());
      }
      p.chips = shuffle(chips.concat(extra.filter(w => !chips.includes(w))));
    }
    return p;
  }

  function answerText(p) {
    switch (p.t) {
      case 'tf': return p.a ? '○（正確）' : '╳（錯誤）';
      case 'single': return p.o[p.a];
      case 'multi': return p.a.map(i => p.o[i]).join('、');
      case 'fill': return p.a.join('、');
      case 'match': return p.left.map((l, i) => `${l} → ${p.right[p.a[i]]}`).join('<br>');
      case 'order': return p.a.map(i => p.o[i]).join(' → ');
      case 'qa': return p.ref || '';
    }
  }

  // 呈現題目；api.hint() 給提示；done({ok, ans})
  function render(box, q, done, bank) {
    const p = prep(q, bank);
    box.classList.remove('locked');
    let tries = 0, finished = false;
    const head = `<div class="qtype">${TYPE_NAME[p.t]}${p.lv ? `<span class="lv">${p.lv}</span>` : ''}${p.src === 'gen' ? '<span class="gen">延伸</span>' : ''}</div>`;
    const pass = p.pass ? `<div class="pass">${esc(p.pass)}</div>` : '';
    const fig = p.fig && FIG[p.fig] ? `<div class="figbox">${FIG[p.fig]()}</div>` : '';
    let stem = esc(p.q);
    if (p.t === 'fill') { let k = 0; stem = esc(p.q).replace(/＿＿/g, () => `<span class="blank" data-k="${k++}">　　</span>`); }
    box.innerHTML = `${head}${pass}${fig}<div class="stem">${stem}</div><div class="ans"></div><div class="qfoot"></div>`;
    const A = box.querySelector('.ans'), F = box.querySelector('.qfoot');
    const finish = ok => { if (finished) return; finished = true; box.classList.add('locked'); done({ ok, p }); };
    const submitBtn = (fn, label = '確定') => { F.innerHTML = `<button class="btn primary submit">${label}</button>`; F.querySelector('.submit').onclick = fn; };
    const api = { p, hint: () => false };

    if (p.t === 'tf') {
      A.innerHTML = `<div class="tfrow"><button class="opt tf" data-v="1">○ 對</button><button class="opt tf" data-v="0">╳ 錯</button></div>`;
      A.querySelectorAll('.opt').forEach(b => b.onclick = () => { const v = b.dataset.v === '1'; b.classList.add(v === p.a ? 'right' : 'wrong'); if (v !== p.a) A.querySelector(`[data-v="${p.a ? 1 : 0}"]`).classList.add('right'); finish(v === p.a); });
    }
    if (p.t === 'single') {
      A.innerHTML = p.o.map((o, i) => `<button class="opt" data-i="${i}"><b>${'ABCDEFG'[i]}</b>${esc(o)}</button>`).join('');
      A.querySelectorAll('.opt').forEach(b => b.onclick = () => { const i = +b.dataset.i; b.classList.add(i === p.a ? 'right' : 'wrong'); A.children[p.a].classList.add('right'); finish(i === p.a); });
      api.hint = () => { const wrong = [...A.children].filter((c, i) => i !== p.a && !c.disabled); const n = Math.max(1, Math.floor(wrong.length / 2)); shuffle(wrong).slice(0, n).forEach(c => { c.disabled = true; c.classList.add('gone'); }); return true; };
    }
    if (p.t === 'multi') {
      A.innerHTML = `<div class="tip">可以選很多個</div>` + p.o.map((o, i) => `<button class="opt chk" data-i="${i}"><b>${'ABCDEFGHI'[i]}</b>${esc(o)}</button>`).join('');
      const opts = [...A.querySelectorAll('.opt')];
      opts.forEach(b => b.onclick = () => b.classList.toggle('on'));
      submitBtn(() => {
        const sel = opts.filter(b => b.classList.contains('on')).map(b => +b.dataset.i);
        const ok = sel.length === p.a.length && sel.every(i => p.a.includes(i));
        opts.forEach((b, i) => { if (p.a.includes(i)) b.classList.add('right'); else if (b.classList.contains('on')) b.classList.add('wrong'); });
        F.innerHTML = ''; finish(ok);
      });
      api.hint = () => { const w = opts.filter((b, i) => !p.a.includes(i) && !b.disabled); if (!w.length) { const r = opts.find((b, i) => p.a.includes(i) && !b.classList.contains('on')); if (r) r.classList.add('on'); return !!r; } shuffle(w).slice(0, Math.max(1, Math.ceil(w.length / 2))).forEach(b => { b.disabled = true; b.classList.remove('on'); b.classList.add('gone'); }); return true; };
    }
    if (p.t === 'fill') {
      const blanks = [...box.querySelectorAll('.blank')], val = blanks.map(() => null);
      A.innerHTML = `<div class="tip">點下面的詞語填進空格，點空格可以取消</div><div class="chips">${p.chips.map((c, i) => `<button class="chip" data-i="${i}">${esc(c)}</button>`).join('')}</div>`;
      const chips = [...A.querySelectorAll('.chip')];
      const draw = () => { blanks.forEach((b, k) => { b.textContent = val[k] == null ? '　　' : p.chips[val[k]]; b.classList.toggle('filled', val[k] != null); }); chips.forEach((c, i) => c.disabled = val.includes(i)); };
      chips.forEach(c => c.onclick = () => { const k = val.indexOf(null); if (k < 0) return; val[k] = +c.dataset.i; draw(); });
      blanks.forEach((b, k) => b.onclick = () => { if (finished) return; val[k] = null; draw(); });
      submitBtn(() => {
        if (val.includes(null)) { toast('還有空格沒填喔'); return; }
        const res = val.map((v, k) => norm(p.chips[v]) === norm(p.a[k]));
        blanks.forEach((b, k) => { b.classList.add(res[k] ? 'right' : 'wrong'); if (!res[k]) b.textContent = `${p.chips[val[k]]}→${p.a[k]}`; });
        F.innerHTML = ''; finish(res.every(x => x));
      });
      api.hint = () => { const k = val.findIndex((v, k) => v == null || norm(p.chips[v]) !== norm(p.a[k])); if (k < 0) return false; const ci = p.chips.findIndex((c, i) => norm(c) === norm(p.a[k]) && !val.includes(i)); if (ci < 0) return false; val[k] = ci; draw(); blanks[k].classList.add('hinted'); return true; };
    }
    if (p.t === 'match') {
      const sel = p.left.map(() => null);
      A.innerHTML = `<div class="tip">每一列選一個答案</div>` + p.left.map((l, i) => `<div class="mrow" data-i="${i}"><div class="ml">${esc(l)}</div><div class="mr">${p.right.map((r, j) => `<button class="mchip" data-j="${j}">${esc(r)}</button>`).join('')}</div></div>`).join('');
      const rows = [...A.querySelectorAll('.mrow')];
      rows.forEach((row, i) => row.querySelectorAll('.mchip').forEach(b => b.onclick = () => { if (finished) return; sel[i] = +b.dataset.j; row.querySelectorAll('.mchip').forEach(x => x.classList.toggle('on', x === b)); }));
      submitBtn(() => {
        if (sel.includes(null)) { toast('還有沒配對的喔'); return; }
        let ok = true;
        rows.forEach((row, i) => { const good = sel[i] === p.a[i]; ok = ok && good; row.classList.add(good ? 'right' : 'wrong'); row.querySelectorAll('.mchip').forEach((x, j) => { if (j === p.a[i]) x.classList.add('right'); }); });
        F.innerHTML = ''; finish(ok);
      });
      api.hint = () => { const i = sel.findIndex((s, i) => s !== p.a[i]); if (i < 0) return false; sel[i] = p.a[i]; rows[i].querySelectorAll('.mchip').forEach((x, j) => x.classList.toggle('on', j === p.a[i])); rows[i].classList.add('hinted'); return true; };
    }
    if (p.t === 'order') {
      const seq = [];
      A.innerHTML = `<div class="tip">依照順序點選，點「重來」可以重排</div><div class="olist">${p.o.map((o, i) => `<button class="opt ord" data-i="${i}"><span class="num"></span>${esc(o)}</button>`).join('')}</div>`;
      const items = [...A.querySelectorAll('.ord')];
      const draw = () => items.forEach((b, i) => { const k = seq.indexOf(i); b.querySelector('.num').textContent = k < 0 ? '' : k + 1; b.classList.toggle('on', k >= 0); });
      items.forEach(b => b.onclick = () => { const i = +b.dataset.i; if (finished || seq.includes(i)) return; seq.push(i); draw(); });
      F.innerHTML = `<button class="btn reset">重來</button><button class="btn primary submit">確定</button>`;
      F.querySelector('.reset').onclick = () => { seq.length = 0; draw(); };
      F.querySelector('.submit').onclick = () => {
        if (seq.length < p.o.length) { toast('還沒排完喔'); return; }
        const ok = seq.every((v, k) => v === p.a[k]);
        items.forEach((b, i) => b.classList.add(seq.indexOf(i) === p.a.indexOf(i) ? 'right' : 'wrong'));
        F.innerHTML = ''; finish(ok);
      };
      api.hint = () => { let k = 0; while (k < seq.length && seq[k] === p.a[k]) k++; seq.length = k; if (k >= p.a.length) return false; seq.push(p.a[k]); draw(); return true; };
    }
    if (p.t === 'qa') {
      A.innerHTML = `<div class="tip">${p.open ? '說說你的想法，寫完按送出' : `用自己的話回答${p.need > 1 ? `，要寫出 ${p.need} 個重點` : ''}`}</div><textarea class="qa" rows="3" placeholder="在這裡輸入答案"></textarea><div class="qamsg"></div>`;
      const ta = A.querySelector('textarea'), msg = A.querySelector('.qamsg');
      const grade = s => { const n = norm(s); return p.keys.filter(g => g.some(k => n.includes(norm(k)))).length; };
      submitBtn(() => {
        const v = ta.value.trim();
        if (!v) { toast('先寫一點答案喔'); return; }
        if (p.open) { msg.innerHTML = `<div class="good">謝謝你的想法！</div><div class="ref">參考答案：${esc(p.ref)}</div>`; F.innerHTML = ''; ta.disabled = true; finish(v.length >= 2); return; }
        const hit = grade(v);
        if (hit >= p.need) { msg.innerHTML = `<div class="good">寫得好！</div><div class="ref">參考答案：${esc(p.ref)}</div>`; F.innerHTML = ''; ta.disabled = true; finish(true); return; }
        tries++;
        if (tries < 2) {
          const miss = p.keys.filter(g => !g.some(k => norm(v).includes(norm(k))));
          msg.innerHTML = `<div class="warn">還差一點${p.need > 1 ? `（寫到 ${hit} 個重點，要 ${p.need} 個）` : ''}。提示：可以想想「${esc(miss[0][0].slice(0, 1))}…」開頭的詞。再試一次！</div>`;
        } else { msg.innerHTML = `<div class="bad">參考答案：${esc(p.ref)}</div>`; F.innerHTML = ''; ta.disabled = true; finish(false); }
      }, '送出');
      api.hint = () => { const n = norm(ta.value); const miss = p.keys.find(g => !g.some(k => n.includes(norm(k)))); if (!miss) return false; msg.innerHTML = `<div class="warn">提示：其中一個重點是「${esc(miss[0])}」</div>`; return true; };
    }
    return api;
  }
  return { render, prep, answerText, shuffle, esc, POWER, TYPE_NAME, norm };
})();



// ==== story/11b_scenes.js ====
// 劇情場景插畫（沿用《守鐘人》的插畫，當作過場背景）
const SCENE_ART = (() => {
  const W = 1600, H = 1000;
  const wrap = (body, bg) => `<svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs>
    <filter id="sd" x="-10%" y="-10%" width="130%" height="140%"><feDropShadow dx="0" dy="8" stdDeviation="7" flood-color="#2a1608" flood-opacity=".35"/></filter>
    <filter id="sd2" x="-10%" y="-10%" width="130%" height="140%"><feDropShadow dx="0" dy="4" stdDeviation="3" flood-color="#2a1608" flood-opacity=".3"/></filter>
    <pattern id="fib" width="90" height="90" patternUnits="userSpaceOnUse"><path d="M5 20q20-6 40 2M50 60q15 5 35-3M20 80q10-4 22 1" stroke="#000" stroke-opacity=".05" fill="none"/></pattern>
  </defs><rect width="${W}" height="${H}" fill="${bg}"/>${body}<rect width="${W}" height="${H}" fill="url(#fib)"/></svg>`;
  const clocks = (n, y0) => Array.from({ length: n }, (_, i) => { const x = 140 + i * (1320 / (n - 1)), y = y0 + (i % 2) * 60, r = 34 + (i % 3) * 8; return `<g filter="url(#sd2)"><circle cx="${x}" cy="${y}" r="${r}" fill="#fff6e2" stroke="#6b4a2a" stroke-width="6"/><path d="M${x} ${y}V${y - r * .7}M${x} ${y}L${x + r * .45} ${y + r * .2}" stroke="#3a2416" stroke-width="5" stroke-linecap="round"/></g>`; }).join('');
  const shelf = (x, y, w) => { let s = `<rect x="${x}" y="${y}" width="${w}" height="210" fill="#7a4e2c" filter="url(#sd)"/>`; const cols = ['#b5402f', '#3f6e8c', '#d9a441', '#5b7d4a', '#8a5a8f', '#c96f3b']; for (let r = 0; r < 2; r++) for (let i = 0, bx = x + 12; bx < x + w - 30; i++) { const bw = 22 + (i * 7) % 18, bh = 70 + (i * 13) % 22; s += `<rect x="${bx}" y="${y + 95 + r * 105 - bh}" width="${bw}" height="${bh}" fill="${cols[(i + r) % 6]}"/>`; bx += bw + 4; } return s + `<rect x="${x}" y="${y + 95}" width="${w}" height="10" fill="#5a3418"/>`; };
  const diamonds = (x, y, n, s, c1 = '#c0392b', c2 = '#fff3df') => Array.from({ length: n }, (_, i) => `<path d="M${x + i * s} ${y}l${s / 2} ${-s / 2}l${s / 2} ${s / 2}l${-s / 2} ${s / 2}z" fill="${i % 2 ? c2 : c1}" stroke="#5a1f14" stroke-width="3"/>`).join('');
  const hills = (cols, base) => cols.map((c, i) => `<path d="M0 ${base + i * 70} Q ${300 + i * 90} ${base - 120 + i * 60} ${700 + i * 40} ${base + 10 + i * 70} T 1600 ${base - 30 + i * 70} V1000 H0Z" fill="${c}" filter="url(#sd)"/>`).join('');
  const lantern = (x, y, c = '#e8553f') => `<g filter="url(#sd2)"><line x1="${x}" y1="${y - 40}" x2="${x}" y2="${y - 20}" stroke="#3a2416" stroke-width="3"/><ellipse cx="${x}" cy="${y + 10}" rx="26" ry="32" fill="${c}"/><ellipse cx="${x}" cy="${y + 10}" rx="12" ry="32" fill="#ffd27a" opacity=".5"/><rect x="${x - 12}" y="${y - 24}" width="24" height="8" fill="#3a2416"/></g>`;
  const ART = {
    library: () => wrap(`<rect y="640" width="1600" height="360" fill="#c9a77a"/>${shelf(60, 380, 460)}${shelf(1080, 380, 460)}<rect x="600" y="220" width="400" height="360" rx="10" fill="#cfe3ea" stroke="#7a4e2c" stroke-width="16" filter="url(#sd)"/><path d="M800 220V580M600 400H1000" stroke="#7a4e2c" stroke-width="10"/><g transform="translate(860 300) rotate(-20)"><path d="M0 0q30-26 60 0q-30 26-60 0z" fill="#5b8f3a"/><path d="M0 0H60" stroke="#2f5a1c" stroke-width="3"/></g>${clocks(9, 140)}<rect x="560" y="660" width="480" height="40" fill="#8a5a33" filter="url(#sd)"/><g filter="url(#sd)"><rect x="740" y="610" width="120" height="70" rx="6" fill="#b5302a"/><circle cx="800" cy="640" r="20" fill="none" stroke="#ffd27a" stroke-width="5"/></g>`, '#e8d4ae'),
    fall: () => wrap(`${Array.from({ length: 60 }, (_, i) => `<circle cx="${(i * 263) % 1600}" cy="${(i * 151) % 700}" r="${2 + i % 3}" fill="#fff6d8" opacity="${.4 + (i % 5) / 10}"/>`).join('')}<path d="M0 760 Q400 700 800 760 T1600 740 V1000H0Z" fill="#1d2f4e" filter="url(#sd)"/><path d="M0 840 Q500 790 900 850 T1600 830 V1000H0Z" fill="#142240"/><g filter="url(#sd)"><path d="M780 200l40 0l-20 260z" fill="#ffd27a" opacity=".5"/><rect x="770" y="420" width="60" height="44" rx="4" fill="#b5302a"/></g>`, '#0f1a33'),
    tower: () => wrap(`${hills(['#cfd3d6', '#bfc4c8'], 760)}<g filter="url(#sd)"><rect x="680" y="120" width="240" height="760" fill="#a8adb3"/><path d="M660 120h280l-140-110z" fill="#7f868d"/><circle cx="800" cy="300" r="100" fill="#f1ede4" stroke="#5c6168" stroke-width="12"/><circle cx="800" cy="300" r="70" fill="none" stroke="#c7c2b6" stroke-width="6"/><circle cx="800" cy="300" r="40" fill="none" stroke="#c7c2b6" stroke-width="6"/><path d="M800 300V220" stroke="#3a3f45" stroke-width="8"/><path d="M760 250l30 40-20 30" stroke="#5c6168" stroke-width="5" fill="none"/></g>${Array.from({ length: 6 }, (_, i) => `<rect x="${720 + (i % 2) * 120}" y="${470 + (i >> 1) * 120}" width="40" height="60" fill="#e9d79b" opacity=".6"/>`).join('')}`, '#dcdcd6'),
    loom: () => wrap(`<rect y="640" width="1600" height="360" fill="#7a5233"/><rect x="0" y="0" width="1600" height="640" fill="#5c3a22"/>${Array.from({ length: 8 }, (_, i) => `<rect x="${i * 210}" y="0" width="16" height="640" fill="#4a2c17"/>`).join('')}<g filter="url(#sd)"><rect x="420" y="260" width="760" height="420" fill="#8a5a33"/><rect x="470" y="300" width="660" height="300" fill="#efe1c4"/></g>${[0, 1, 2, 3].map(r => diamonds(480 + (r % 2) * 30, 340 + r * 70, 11, 60)).join('')}<g filter="url(#sd)"><path d="M300 640q40-200 140-200" stroke="#3a2416" stroke-width="10" fill="none"/><circle cx="1360" cy="420" r="60" fill="#ffb347" opacity=".4"/><circle cx="1360" cy="420" r="24" fill="#ffd27a"/></g><g filter="url(#sd2)">${[0, 1, 2, 3, 4].map(i => `<ellipse cx="${200 + i * 30}" cy="${120 + i * 14}" rx="14" ry="40" fill="#d9a441"/>`).join('')}</g>`, '#5c3a22'),
    church: () => wrap(`${hills(['#9cb57a', '#86a066'], 780)}<g filter="url(#sd)"><rect x="480" y="300" width="640" height="520" fill="#f6f1e6"/><path d="M450 310L800 120L1150 310Z" fill="#b5402f"/><rect x="740" y="40" width="120" height="120" fill="#f6f1e6"/><path d="M800 50v60M775 75h50" stroke="#6b4a2a" stroke-width="10"/><path d="M720 820V620q80-90 160 0V820z" fill="#6b4a2a"/></g>${diamonds(500, 440, 10, 62)}`, '#cfe4ee'),
    street_night: () => wrap(`<rect y="700" width="1600" height="300" fill="#4a3f52"/>${Array.from({ length: 5 }, (_, i) => `<g filter="url(#sd)"><rect x="${i * 330 - 10}" y="260" width="320" height="460" fill="${['#8a3b2e', '#7a4b3a', '#6e3a30', '#8b4a3a', '#743e2f'][i]}"/><path d="M${i * 330 - 20} 270h340l-30-50h-280z" fill="#3a2a2a"/><rect x="${i * 330 + 30}" y="500" width="240" height="220" fill="#2a1e24"/><rect x="${i * 330 + 50}" y="330" width="80" height="100" fill="#f3c66b" opacity=".7"/><rect x="${i * 330 + 170}" y="330" width="80" height="100" fill="#f3c66b" opacity=".7"/></g>`).join('')}<rect y="470" width="1600" height="30" fill="#2a1e24"/>${Array.from({ length: 9 }, (_, i) => lantern(90 + i * 180, 520)).join('')}<circle cx="1380" cy="140" r="56" fill="#f6ecd0"/>`, '#1f2340'),
    roof: () => wrap(`<circle cx="1300" cy="200" r="90" fill="#ffd27a" opacity=".85"/>${Array.from({ length: 7 }, (_, r) => `<path d="M0 ${560 + r * 66} Q800 ${520 + r * 66} 1600 ${560 + r * 66} V${626 + r * 66} H0Z" fill="${r % 2 ? '#b5402f' : '#c9553f'}" filter="url(#sd2)"/>`).join('')}<path d="M0 560 Q800 470 1600 560" stroke="#7a2a1e" stroke-width="22" fill="none"/>`, '#f2c79a'),
    calendar: () => wrap(`<rect y="700" width="1600" height="300" fill="#9a6b42"/>${Array.from({ length: 14 }, (_, i) => { const x = 60 + (i % 7) * 220, y = 80 + (i / 7 | 0) * 300; return `<g filter="url(#sd2)" transform="rotate(${(i * 7) % 9 - 4} ${x + 80} ${y + 100})"><rect x="${x}" y="${y}" width="160" height="210" fill="#fff8ea"/><rect x="${x}" y="${y}" width="160" height="44" fill="${i % 2 ? '#c0392b' : '#2c3e50'}"/><text x="${x + 80}" y="${y + 150}" font-size="78" text-anchor="middle" fill="${i % 2 ? '#c0392b' : '#2c3e50'}" font-weight="900">${(i * 5) % 28 + 1}</text></g>`; }).join('')}<g filter="url(#sd)"><rect x="740" y="620" width="120" height="100" fill="#6b4a2a"/><circle cx="800" cy="600" r="70" fill="#ffd27a" opacity=".45"/><circle cx="800" cy="600" r="26" fill="#fff0b8"/></g>`, '#d8bc8e'),
    sunset: () => wrap(`<rect width="1600" height="600" fill="#f08a4b"/><rect y="0" width="1600" height="260" fill="#7a4c8f" opacity=".75"/><rect y="260" width="1600" height="140" fill="#e2655a" opacity=".5"/><circle cx="1180" cy="560" r="110" fill="#ffd27a"/>${Array.from({ length: 6 }, (_, i) => `<path d="M0 ${560 + i * 75} Q800 ${520 + i * 75} 1600 ${570 + i * 75} V1000H0Z" fill="${['#6f8a52', '#5f7b46', '#e9a26b', '#55703e', '#d98e5a', '#4a6436'][i]}" filter="url(#sd)"/>`).join('')}`, '#f3b06a'),
    hall: () => wrap(`<rect y="720" width="1600" height="280" fill="#3a2e44"/><path d="M0 120 Q800 20 1600 120 V720 H0Z" fill="#5a4a6a" filter="url(#sd)"/>${Array.from({ length: 6 }, (_, i) => `<g filter="url(#sd2)"><rect x="${70 + i * 250}" y="200" width="210" height="400" fill="#efe0c4"/><rect x="${90 + i * 250}" y="220" width="170" height="360" fill="${['#c98e5e', '#d9a441', '#8fae6a', '#b5402f', '#7a9bb5', '#a77fb0'][i]}" opacity=".55"/><text x="${175 + i * 250}" y="640" font-size="34" text-anchor="middle" fill="#f3e8d0">${['四月', '七月', '九月', '十月', '十二月', '正月'][i]}</text></g>`).join('')}`, '#2a2034'),
    dark: () => wrap(`<radialGradient id="dk"><stop offset="0" stop-color="#2a2440"/><stop offset="1" stop-color="#05040a"/></radialGradient><rect width="1600" height="1000" fill="url(#dk)"/>${Array.from({ length: 30 }, (_, i) => `<path d="M${(i * 197) % 1600} ${(i * 311) % 1000}q30 -20 60 0" stroke="#3e3660" stroke-width="5" fill="none" opacity=".5"/>`).join('')}`, '#05040a'),
    ships: () => wrap(`<rect width="1600" height="520" fill="#f2cf9a"/><circle cx="800" cy="460" r="120" fill="#ffd27a" opacity=".8"/>${[0, 1, 2].map(i => `<path d="M0 ${520 + i * 80} Q400 ${500 + i * 80} 800 ${520 + i * 80} T1600 ${510 + i * 80} V1000H0Z" fill="${['#4f86a8', '#3f7495', '#2f6384'][i]}" filter="url(#sd)"/>`).join('')}${[[180, 610], [520, 690], [900, 630], [1250, 700], [700, 820], [1400, 600]].map(([x, y], i) => `<g filter="url(#sd)"><path d="M${x - 110} ${y}h220l-40 50h-140z" fill="${['#b5402f', '#f6f1e6', '#d9a441', '#5b7d4a', '#c96f3b', '#8a5a8f'][i]}"/><path d="M${x} ${y}V${y - 150}" stroke="#3a2416" stroke-width="6"/><path d="M${x + 4} ${y - 140}l80 70h-80z" fill="#fff6e2"/>${lantern(x - 60, y - 40, ['#e8553f', '#ffb347', '#f3c66b'][i % 3])}</g>`).join('')}`, '#f2cf9a'),
    classroom: () => wrap(`<rect y="720" width="1600" height="280" fill="#b58a5a"/><g filter="url(#sd)"><rect x="260" y="140" width="1080" height="440" fill="#2f5a46" stroke="#8a5a33" stroke-width="18"/></g><text x="800" y="370" font-size="92" text-anchor="middle" fill="#f6f1e6" font-weight="700">我家的節日</text><g filter="url(#sd)"><rect x="1400" y="160" width="160" height="300" fill="#cfe3ea" stroke="#8a5a33" stroke-width="12"/><g transform="translate(1440 480) rotate(15)"><path d="M0 0q30-26 60 0q-30 26-60 0z" fill="#c98e3a"/></g></g>${[0, 1, 2, 3, 4].map(i => `<rect x="${120 + i * 300}" y="780" width="220" height="120" fill="#d9b07a" filter="url(#sd2)"/>`).join('')}`, '#efe2c6'),
  };
  return ART;
})();


// ==== story/11c_manga.js ====
// ===== 漫畫分鏡過場：頁面、格子位置（百分比）與劇情台詞對應 =====
const MANGA = {"2": [{"r": [3.8, 2.9, 96.2, 28.6], "t": "① 十七座時鐘的午後", "sfx": "喀嗒…喀嗒…"}, {"r": [53.4, 29.6, 96.2, 49.1], "t": "② 紅色封面的農民曆", "sfx": "沙……"}, {"r": [3.9, 29.6, 57.4, 70.9], "t": "③ 斜切驟停・凝結的一秒", "sfx": "── 停！！"}, {"r": [47.7, 49.9, 96.4, 70.9], "t": "④ 歲時圖鑑的呼喚", "sfx": "嘩啦啦——！"}, {"r": [3.6, 71.7, 96.1, 97.4], "t": "⑤ 墜入深藍之夜", "sfx": "轟——呼嗚嗚！"}], "3": [{"r": [4.7, 3.2, 95.4, 34.4], "t": "① 灰白天空下的裂鐘塔", "sfx": "寂……"}, {"r": [49.0, 35.3, 95.4, 66.4], "t": "② 臺階頂端的灰袍背影", "sfx": "……"}, {"r": [4.7, 35.3, 48.2, 66.4], "t": "③ 誰也不必等誰的安靜", "sfx": "震！"}, {"r": [4.4, 67.3, 95.6, 96.9], "t": "④ 鑰匙一轉・石階崩落", "sfx": "嗡鳴——喀啦啦！"}], "4": [{"r": [52.1, 2.9, 96.1, 36.1], "t": "① 山坡初遇・泰雅少年瓦旦", "sfx": "沙沙…"}, {"r": [3.8, 2.9, 51.2, 36.4], "t": "② 停擺的部落與靜默令", "sfx": "凝結…"}, {"r": [3.6, 36.5, 96.0, 65.4], "t": "③ 三方對立的無臉石像廣場", "sfx": "吵嚷嚷…"}, {"r": [43.9, 67.0, 96.4, 97.2], "t": "④ 吞噬聲音的巨像", "sfx": "嘶嗚——！！"}, {"r": [3.9, 67.0, 46.1, 97.3], "t": "⑤ 看穿真相的瞬間", "sfx": "咚！"}], "5": [{"r": [47.9, 3.1, 96.2, 35.8], "t": "① 烤地瓜與輕顫的手指", "sfx": "顫…"}, {"r": [3.9, 3.1, 47.4, 35.7], "t": "② 教堂上的祖先之眼", "sfx": "叮！"}, {"r": [3.6, 36.6, 51.4, 67.2], "t": "③ 跨越隔閡的第一步", "sfx": "溫暖…"}, {"r": [52.1, 36.6, 96.4, 67.2], "t": "④ 石像崩碎・三格點亮！", "sfx": "轟隆碎裂——！！"}, {"r": [3.6, 68.0, 96.1, 97.2], "t": "⑤ 織布機重響・瓦旦入隊", "sfx": "喀噠、喀噠…"}], "6": [{"r": [56, 1, 96.1, 36.1], "t": "① 醬油香與淤積古港", "sfx": "咕嚕嚕…"}, {"r": [4.6, 3.4, 60.3, 36], "t": "② 騎樓與紅瓦精靈簷簷", "sfx": "喀噠！"}, {"r": [4.7, 36, 96.1, 62.5], "t": "③ 海上巨影・拆樓怪手巨人", "sfx": "轟咚——！！"}, {"r": [52.6, 65.3, 96.2, 97.2], "t": "④ 工藝店的圖紋語言", "sfx": "靜聽…"}, {"r": [3.6, 62.6, 59.1, 97.2], "t": "⑤ 深夜襲擊！挺身而出的簷簷", "sfx": "轟——唰！！"}], "7": [{"r": [45.3, 3.3, 95.6, 34.1], "t": "① 屋簷鐵網・硬擋鐵爪！", "sfx": "噹——鏘！！"}, {"r": [4.4, 3.1, 53.1, 34.1], "t": "② 封住房子，卻留不住人", "sfx": "嘆息…"}, {"r": [50.4, 35.0, 95.4, 63.3], "t": "③ 街尾那鍋冒著熱氣的湯", "sfx": "咕嘟咕嘟…"}, {"r": [4.7, 35.1, 49.6, 63.3], "t": "④ 收回封鎖・陽光回來了", "sfx": "刷啦啦…"}, {"r": [4.7, 64.2, 95.7, 96.9], "t": "⑤ 守護騎樓・老街新生！", "sfx": "轟隆瓦解！"}], "8": [{"r": [3.6, 2.8, 96.1, 35.6], "t": "① 咬住太陽的永晝鐘獸", "sfx": "滋滋滋…"}, {"r": [50.3, 36.4, 96.1, 66.4], "t": "② 撕成兩半的小曆", "sfx": "嗚嗚嗚…"}, {"r": [3.6, 36.3, 49.6, 66.4], "t": "③ 布農族・木刻畫曆", "sfx": "沙沙…"}, {"r": [52.6, 67.4, 96.1, 97.2], "t": "④ 達悟族・拼板舟與飛魚季", "sfx": "靜浪…"}, {"r": [3.6, 67.4, 51.6, 97.2], "t": "⑤ 同一本書・今日立春！", "sfx": "叮——金光縫合！"}], "9": [{"r": [37.1, 3.4, 95.6, 45.4], "t": "① 絕招發動：節氣輪轉！", "sfx": "轟嘩啦啦——！！"}, {"r": [4.3, 3.4, 38.4, 48.8], "t": "② 比山記得更清楚的少年", "sfx": "呼——嗡！"}, {"r": [4.4, 45, 95.6, 62], "t": "③ 山海農人三連齊呼！", "sfx": "喝啊——！！"}, {"r": [4.6, 60, 95.6, 80.5], "t": "④ 齒輪崩裂・太陽釋放！", "sfx": "喀滋——轟隆！！"}, {"r": [4.4, 80, 95.6, 96.9], "t": "⑤ 淚光晚霞與飛魚躍海", "sfx": "嘩——（飛魚躍起）"}], "10": [{"r": [54.9, 2.7, 96.0, 43.3], "t": "① 每天都一樣的長夜街頭", "sfx": "嘻哈哈！"}, {"r": [3.6, 2.8, 54.4, 43.5], "t": "② 祭典月曆館・壁畫復甦", "sfx": "嗡——閃亮！"}, {"r": [51.4, 44.6, 96.0, 68.3], "t": "③ 未受邀請不可亂入！", "sfx": "抓！"}, {"r": [4.0, 44.5, 50.7, 68.3], "t": "④ 相同的心意・十六格全亮！", "sfx": "叮叮叮——！"}, {"r": [3.6, 69.3, 96.5, 97.4], "t": "⑤ 兔子燈熄滅！無節之影突襲！", "sfx": "啪嚓——轟嗚！！"}], "11": [{"r": [52.5, 2.6, 96.4, 35.5], "t": "① 山林的感官・嗅出糯米香", "sfx": "微風…"}, {"r": [3.6, 2.7, 52.1, 35.8], "t": "② 關鍵一解：清明屬國曆節氣！", "sfx": "喀噠！！"}, {"r": [60.0, 36.7, 96.4, 69.5], "t": "③ 覺醒！如太陽般熾亮的兔子燈", "sfx": "轟耀——！！"}, {"r": [3.6, 36.7, 59.5, 69.7], "t": "④ 千燈齊放・粉碎無節之影！", "sfx": "嘶啊——啪散！"}, {"r": [3.5, 70.6, 96.5, 97.5], "t": "⑤ 滿月下的鞠躬與約定", "sfx": "溫暖…"}], "12": [{"r": [3.6, 2.7, 96.1, 32.4], "t": "① 靜止的現代港城與多元節日", "sfx": "踏、踏、踏…"}, {"r": [47.9, 32.9, 96.2, 53.5], "t": "② 機芯大廳・守鐘人的傷痛", "sfx": "緊繃…"}, {"r": [3.6, 32.9, 47.4, 74.0], "t": "③ 十六道歲時光芒・全數歸位！", "sfx": "轟嗡——！！"}, {"r": [47.9, 53.9, 96.4, 73.9], "t": "④ 群島花船・萬聲齊鳴！", "sfx": "歌聲與歡笑…"}, {"r": [3.6, 74.5, 96.1, 97.3], "t": "⑤ 三圈咬合・溫柔的「喀。」", "sfx": "── 喀。"}], "13": [{"r": [54.6, 3.2, 96.2, 39.3], "t": "① 掛回鑰匙・守鐘人的微笑", "sfx": "輕掛…"}, {"r": [3.8, 3.2, 53.9, 39.4], "t": "② 道別的光芒", "sfx": "閃耀…"}, {"r": [50.3, 40.4, 96.2, 67.5], "t": "③ 滴答・只差一秒的圖書室", "sfx": "滴答。"}, {"r": [3.8, 40.4, 49.6, 67.5], "t": "④ 文化週教室・溫柔舉起的手", "sfx": "舉手！"}, {"r": [3.5, 68.4, 96.1, 96.9], "t": "⑤ 時間，正在走。（全書完）", "sfx": "沙沙…（微風吹過操場）"}]};
const MANGA_MAP = {"pro": [[0, 2, 1], [7, 2, 2], [10, 2, 3], [16, 2, 4], [22, 2, 5], [26, 3, 1], [31, 3, 2], [36, 3, 3], [43, 3, 4]], "c1_intro": [[0, 4, 1], [3, 0]], "c1_intro2": [[0, 4, 1], [9, 4, 2], [12, 4, 3], [20, 4, 4], [23, 4, 5], [24, 0]], "c1_s_grandma": [[0, 5, 1]], "c1_s_pastor": [[0, 5, 2]], "c1_pre": [[0, 5, 3]], "c1_win": [[0, 5, 3], [4, 5, 4], [13, 5, 5]], "c2_intro": [[0, 6, 1], [8, 6, 2], [16, 6, 3]], "c2_s_craft": [[0, 6, 4], [5, 6, 5], [8, 7, 1]], "c2_s_basket": [[0, 7, 2]], "c2_s_yan2": [[0, 7, 2]], "c2_s_soup": [[0, 7, 3], [6, 7, 4]], "c2_pre": [[0, 7, 5]], "c2_win": [[0, 7, 5]], "c3_intro": [[0, 8, 1]], "c3_s_li": [[0, 8, 2]], "c3_s_bunun": [[0, 8, 3]], "c3_s_tao": [[0, 8, 4]], "c3_s_rukai": [[0, 8, 4]], "c3_s_li2": [[0, 8, 5]], "c3_pre": [[0, 9, 1]], "c3_win": [[0, 9, 4], [1, 9, 3], [7, 9, 4], [9, 9, 5], [15, 9, 2], [19, 9, 5]], "c4_intro": [[0, 10, 1]], "c4_s_keeper": [[0, 10, 2]], "c4_m_amis": [[0, 10, 3]], "c4_hall2": [[0, 10, 4]], "c4_taken": [[0, 10, 4], [1, 10, 5], [14, 11, 1]], "c4_p3_win": [[0, 11, 2]], "c4_pre": [[0, 11, 3]], "c4_win": [[0, 11, 3], [1, 11, 4], [7, 11, 5]], "c5_intro": [[0, 12, 1]], "c5_pre": [[0, 12, 2]], "c5_win": [[0, 12, 3], [13, 12, 4], [19, 12, 5], [25, 13, 1], [40, 13, 2]], "epi": [[0, 13, 3], [8, 13, 4], [22, 13, 5]]};


// ==== story/11d_cine.js ====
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
 // ---- 逐句分鏡的鏡頭：第一句照分鏡說明，後面的句子依台詞內容推近或拉遠 ----
 const ORDER = ["wide", "med", "close", "xcu"];
 function sbBase(cam) {
  if (/微距/.test(cam)) return "xcu";
  if (/全景|遠景|廣角|遠眺|跨頁|橫幅|寬景|大景|長鏡頭|俯瞰/.test(cam)) return "wide";
  if (/特寫|近景/.test(cam)) return "close";
  return "med";
 }
 function sbMove(cam, base) {
  if (/仰/.test(cam)) return "up";
  if (/俯/.test(cam)) return "down";
  if (/橫移|橫搖|長卷|移動|弧形/.test(cam)) return "pan";
  if (/推進|推/.test(cam)) return "in";
  return base === "wide" ? "out" : base === "med" ? "drift" : "in";
 }
 function sbShot(id, v, who, text) {
  const p = SB[id] || {},
   cam = p.c || "",
   base = sbBase(cam);
  let shot = base;
  if (v > 0) {
   const t = strip(text),
    bi = ORDER.indexOf(base);
   if (who === "narr") shot = ORDER[Math.max(0, Math.min(2, bi + (v % 2 ? 1 : -1)))];
   else {
    const strong = /！！|！？|？！/.test(t) || EMO_RE.test(t) || (t.length <= 10 && /[！]/.test(t));
    shot = ORDER[Math.min(3, Math.max(1, bi) + (strong ? 2 : /[！？]/.test(t) ? 1 : 0))];
   }
  }
  const tag = (cam.match(/^【([^】]+)】/) || cam.match(/^([^：:，]{2,14})[：:]/) || [])[1] || "";
  return {
   shot: shot,
   sb: id,
   move: v === 0 ? sbMove(cam, base) : shot === "wide" ? "out" : "in",
   fx: v === 0 ? 0.5 : v % 2 ? 0.42 : 0.58,
   fy: 0.46,
   sfx: v === 0 ? p.s || "" : "",
   label: (tag ? tag + "・" : "") + SHOT_NAME[shot],
  };
 }
 // 主要入口：替每一句加上 o.cine（或漫畫格 o.bg="manga:頁:格"）
 function plan(key, lines, from, src) {
  const sbl = typeof SB_LINE !== "undefined" && SB_LINE[key];
  if (!CINE_KEY[key] && !sbl) return !1;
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
   if (raw.bg === "@map" && typeof SL !== "undefined" && SL[key] && i >= SL[key].length - 1) return; // 最後一句回到地圖
   scBg = sceneAt(key, i, raw.bg) || scBg;
   if (raw.bg && /^(library|classroom|hall|tower)$/.test(raw.bg)) scBg = sceneAt(key, i, raw.bg);
   const scId = scBg || sceneAt(key, i);
   const sc = CINE_SC[scId];
   const sbId = sbl && sbl[i];
   if (!sc && !sbId && raw.bg !== "black") return;
   delete o.bg;
   if (sbId && raw.bg !== "black") {
    // 逐句分鏡：用這一格的專屬插畫，鏡頭依分鏡說明＋這句台詞決定
    sbV = sbId === sbPrev ? sbV + 1 : 0;
    sbPrev = sbId;
    const c = sbShot(sbId, sbV, l[0], l[1]);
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


// ==== story/11e_sb.js ====
// ===== 逐句漫畫分鏡（序章、第一～五章、尾聲）：每一格的專屬插畫、鏡頭說明與狀聲詞 =====
const SB = {"pro_01":{"c":"【全景建立鏡頭】暖陽斜照的學校圖書館，窗外榕樹微風輕拂，十七座造型各異的時鐘在木牆與櫃臺間安靜走動。","s":"喀嗒… 喀嗒…","t":"","w":1024,"h":576},"pro_02":{"c":"【中景人物】沈知時站在「世界的時間」展桌前屈指細數，桌上一字排開十四個掛著紙牌的小鐘。","s":"滴答、滴答…","t":"","w":1024,"h":768},"pro_03":{"c":"【對角視線引導】櫃臺後的管理員阿姨抬手指向最深處幽靜積灰的書架，知時順著她的手指望去。","s":"沙沙（書頁）","t":"","w":1024,"h":768},"pro_04":{"c":"【近景特寫】斜射光束裡塵埃飛舞，知時蹲在底層書架前抽出邊角磨白的老紅書。","s":"叩…","t":"","w":1024,"h":768},"pro_05":{"c":"【微距封面特寫】清楚呈現塔頂三圈大鐘：外圈山雨小米飛魚、中圈正月二月三月、內圈一到十二。","s":"微光閃動","t":"","w":1024,"h":1024},"pro_06":{"c":"【過肩特寫】知時指尖輕輕翻開第一頁泛黃紙張，一縷微弱金塵彷彿嘆息般升起。","s":"呼……（輕嘆）","t":"","w":1024,"h":768},"pro_07":{"c":"【仰角靜止切鏡】所有壁鐘、掛鐘與布穀鳥鐘的秒針同時卡死在同一角度，時間漣漪瞬間定格。","s":"── 停！！","t":"","w":1024,"h":768},"pro_08":{"c":"【平行靜物特寫】窗外懸空的綠榕樹葉、鍵盤上方定格的手、飲水機水桶裡凝成珠子的氣泡。","s":"（絕對無聲）","t":"","w":1024,"h":768},"pro_09":{"c":"【中景孤立構圖】整座靜止的圖書館裡唯獨知時能動，她按住胸口，驚訝地聽著自己的心跳聲。","s":"咚、咚、咚…","t":"","w":1024,"h":768},"pro_10":{"c":"【主觀視角俯拍】發熱的農民曆自動翻至空白跨頁，顯現十六個碎裂鐘面組成的「歲時圖鑑」。","s":"嘩啦啦…","t":"","w":1024,"h":768},"pro_11":{"c":"【廣角魔幻全景】金藍光風從書頁湧向整間凝結的圖書館，喚醒沈知時。","s":"沙沙…（風吹曬穀場）","t":"","w":1024,"h":768},"pro_12":{"c":"【垂直縱深跨格】知時墜入深藍夜空漩渦；最上方遠去的圖書館窗口外，那片懸空的榕樹葉終於往下飄落了一公分。","s":"呼轟——！（墜落）","t":"","w":768,"h":1024},"pro_13":{"c":"【俯視甦醒】知時在古老石階上撐起身子，頭頂是沒有太陽也沒有月亮、均勻得像無味白粥的灰白天空。","s":"……","t":"","w":1024,"h":768},"pro_14":{"c":"【遠眺海景】從鐘塔欄杆望向遠方群島，島上淡淡的炊煙全都定格在半空，紋絲不動。","s":"（海面無波）","t":"","w":1024,"h":576},"pro_15":{"c":"【極端大仰角】高不見頂的石造鐘塔直入雲霧，塔身三圈大鐘指針停在同一處，最外圈山海刻度碎裂缺失。","s":"靜寂無聲","t":"","w":768,"h":1024},"pro_16":{"c":"【背影仰視】臺階頂端背對著她的灰袍老人，衣襬沾灰拖地，手握長柄黃銅鑰匙。","s":"沙…（拖地衣襬）","t":"","w":1024,"h":768},"pro_17":{"c":"【面對面中景】瘦削老人轉過身，如放久茶水般的雙眼首次因懷裡發光的農民曆而皺起眉頭。","s":"喀…（眼神交會）","t":"","w":1024,"h":768},"pro_18":{"c":"【斜角動態】黃銅鑰匙空中旋轉，鐘塔發出深長鳴響，知時腳下石階碎成金光，再度墜向海上島嶼。","s":"鏗——！（如重門關上）","t":"","w":1024,"h":768},"pro_19":{"c":"【俯衝收尾】知時墜向雲霧下方的青山海島，手中翻開的歲時圖鑑十六格黯淡無光，頁緣浮出倒數小字。","s":"呼——（高空風聲）","t":"","w":768,"h":1024},"c2_01":{"c":"廣角平視長鏡頭：渡船緩緩靠近淺泥碼頭，兩岸長滿青苔的舊漁船斜擱泥灘，炊煙與醬油香氣在靜水古港瀰漫。","s":"","t":"","w":1024,"h":768},"c2_02":{"c":"縱深透視鏡頭：兩旁門面窄、縱深長的竹竿厝相連，紅磚砌成的騎樓柱子被幾代人肩膀磨得溫潤發亮。","s":"","t":"","w":1024,"h":768},"c2_03":{"c":"大仰角特寫：屋簷紅瓦與木雕雀替之間，巴掌大、頭頂一撮雜草的小精靈抱膝瞇眼俯視著剛到的兩人。","s":"","t":"","w":1024,"h":768},"c2_04":{"c":"街尾遠景壓迫構圖：鐵爪巨人自海面升起，胸口貼著白底黑字「拆除令」，腳邊第十七號老屋已成瓦礫。","s":"","t":"","w":1024,"h":768},"c2_05":{"c":"橫向移動長卷：街頭布莊前店後廳、藥行三百格中藥抽屜、廟口賣菜賣餅與糖葫蘆攤販人聲鼎沸。","s":"","t":"","w":1024,"h":768},"c2_06":{"c":"騎樓陰影下的靜謐雙人特寫：瓦旦蹲在地上用樹枝畫出山坡小米田與深山獵場，知時在一旁點頭傾聽。","s":"","t":"","w":1024,"h":768},"c2_07":{"c":"溫馨室內中景：木造工藝店掛滿織布與竹器木雕，白髮店主阿姨微笑迎客，簷簷好奇地站在櫃檯前。","s":"","t":"","w":1024,"h":768},"c2_08":{"c":"細膩道具特寫：牆上並排展示百步蛇木雕、賽夏閃電紋織布、泰雅菱形紋織布與達悟拼板舟船首大船之眼。","s":"","t":"","w":1024,"h":768},"c2_09":{"c":"靜止凝視長鏡頭：暖光微塵中，瓦旦背著藤背簍站在紅白菱形紋織布前久久不動，知時與簷簷在身後靜靜陪著。","s":"","t":"","w":1024,"h":768},"c2_10":{"c":"冷月夜戲仰角：巨人自海浪跨步上岸，鐵爪高舉直指掛滿竹籃的第十八號老店，整條街瓦片震動。","s":"","t":"","w":1024,"h":768},"c2_11":{"c":"動態張力特寫：簷簷躍起張開雙臂，整條街紅瓦屋簷向下伸長交織成密網封住門窗，鐵爪砸下濺出火星。","s":"","t":"","w":1024,"h":768},"c2_12":{"c":"冷灰高處俯瞰：封死的門窗不見陽光，竹籃店與藥行老闆打包離去；最高屋脊上，簷簷抱膝看著街巷，紅瓦身體漸漸褪色。","s":"","t":"","w":1024,"h":768},"c2_13":{"c":"屋脊並坐平視：知時輕輕坐在褪色簷簷身旁，手指向街尾一縷緩緩升起的溫暖白煙。","s":"","t":"","w":1024,"h":768},"c2_14":{"c":"溫暖食物特寫：街尾小店門口掛著越南文與印尼文招牌意象，鍋裡香茅魚露熱湯騰起白煙，桌上擺著粽子與春捲。","s":"","t":"","w":1024,"h":768},"c2_15":{"c":"金色陽光湧入全景：屋簷一片片收回，陽光灑滿紅磚騎樓！竹籃店老闆停步、藥行老闆放下箱子、小孩奔向糖葫蘆車、阿公擺開棋盤。","s":"","t":"","w":1024,"h":768},"c2_16":{"c":"暖黃昏熱鬧街景：紅燈籠一路亮到海邊，阿公、小孩與說著不同語言的媽媽圍桌大笑吃飯；遠方巨人胸口的「拆除令」告示開始暈開。","s":"","t":"","w":1024,"h":768},"c2_17":{"c":"震撼斜角大景：簷簷在街心撐起耀眼的騎樓光盾，鐵爪砸下毫髮無傷；笑聲震碎巨人化為港灣石堆，石縫間冒出一株發光綠芽。","s":"","t":"","w":1024,"h":768},"c2_18":{"c":"港邊暖燈近景特寫：簷簷恢復暖紅落在知時肩上，知時微笑翻開《歲時圖鑑》，頁面多出一張騎樓長街多元人群速寫。","s":"","t":"","w":1024,"h":768},"c3_01":{"c":"極高對比廣角遠景：烈日如燒紅圖釘釘在無雲天頂，層疊梯田水面反光發燙，黃瘦秧苗擠在苗床，田埂上的老農夫瞇著眼手扶斗笠焦急張望。","s":"","t":"","w":1152,"h":648},"c3_02":{"c":"仰角遠眺構圖：山丘上立著無指針巨鐘，全身黃銅齒輪的「永晝鐘獸」盤尾成圓、張開大嘴咬住太陽；近景簷簷發抖著縮進知時衣領。","s":"","t":"","w":1152,"h":864},"c3_03":{"c":"木屋室內俯角：堆滿日曆的曆書屋，紅字農曆左半與黑字陽曆右半縮在牆角哭泣；知時蹲下來想起奶奶廚房牆上的農民曆。","s":"","t":"","w":1152,"h":864},"c3_04":{"c":"柔和室內中景：瓦旦帶知時走進深山布農族部落木屋，白髮長者正從木牆上取下一塊長長的雕刻木板。","s":"","t":"","w":1152,"h":864},"c3_05":{"c":"精緻器物特寫：木板上清晰刻著小米、彎腰的人、彎月、河流與山豬圖形；瓦旦伸手輕撫刻痕，像在摸一個很老的朋友。","s":"","t":"","w":1152,"h":864},"c3_06":{"c":"溫情人物雙人鏡：窗外雲霧山嵐，長者望著低頭沉思的瓦旦，眼裡浮現一點溫柔笑意。","s":"","t":"","w":1152,"h":648},"c3_07":{"c":"開闊海灣廣角：沙灘排著紅、白、黑三色達悟拼板舟（tatala），船頭一圈圈「大船之眼」與黑雞羽飾迎向凝固海浪；達悟叔叔坐船邊望海發呆。","s":"","t":"","w":1152,"h":648},"c3_08":{"c":"船邊中景：小紅瓦精靈簷簷跳上拼板舟船舷歪頭發問，達悟叔叔伸手指向碧海，知時與瓦旦專注聆聽。","s":"","t":"","w":1152,"h":864},"c3_09":{"c":"森林山徑近景：來自南方山上的魯凱族獵人拍拍瓦旦肩膀，林間光影斑駁溫柔。","s":"","t":"","w":1152,"h":864},"c3_10":{"c":"室內暖光構圖：窗外天色仍亮，桌上一盞油燈卻溫柔點起；知時俯身寫下農夫、布農、達悟與魯凱的曆法故事，兩半小曆在角落偷偷探頭。","s":"","t":"","w":1152,"h":864},"c3_11":{"c":"暖燈雙向特寫：知時翻開紅色農民曆展示同頁並存的兩種日期，兩半小曆抬起頭來彼此對望。","s":"","t":"","w":1152,"h":864},"c3_12":{"c":"奇蹟特寫跨格：兩半小曆爬向彼此直到紙邊相碰，一道細細金光如針線走過裂縫縫合！書頁睜眼翻出「今日，立春」。","s":"","t":"","w":1152,"h":648},"c3_13":{"c":"對峙仰角：巨大黃銅齒輪鐘獸咬著太陽發出機械低吼，知時、瓦旦、簷簷與重逢的小曆迎向刺眼光芒。","s":"","t":"","w":1152,"h":864},"c3_14":{"c":"空中旋轉動態格：小曆飛上半空嘩啦啦翻頁，紅字農曆與黑字陽曆交錯旋轉成燦爛的金色巨大轉盤！","s":"","t":"","w":1152,"h":864},"c3_15":{"c":"史詩高潮橫幅：瓦旦站上大石閉眼背誦「開墾、播種、除草、收割、打獵」，每念一項轉盤轉動一格；田埂老農、拼板舟達悟叔叔與山巔魯凱獵人齊呼，金波推向鐘獸使其齒輪卡住冒煙！","s":"","t":"","w":1152,"h":648},"c3_16":{"c":"極致抒情晚霞大跨頁：鐘獸張嘴後太陽滾落海平線，天空依序染出金黃、橘紅、紫與深藍，梯田水面映著晚霞如打翻顏料，老農夫淚流滿面微笑。","s":"","t":"","w":1152,"h":648},"c3_17":{"c":"晨光希望中景：翌日太陽從東邊升起，農夫彎腰將翠綠秧苗插進水田；遠方碧藍海面，一尾銀色飛魚躍出水面在晨光裡畫出閃亮弧線。","s":"","t":"","w":1152,"h":864},"c3_18":{"c":"晨光人物特寫：知時把圖鑑遞給瓦旦，頁面上三格亮起（雅美族／達悟族飛魚季、布農族木刻畫曆、魯凱族冬天的獵季），頁緣浮出顫抖小字。","s":"","t":"","w":1152,"h":864},"c4_01":{"c":"遠景緩慢推進：高掛卻一盞未亮的紅燈籠街景、固定不變的半月、冷藍低彩度水彩，營造停滯的長夜氛圍。","s":"呼……（微鹹夜風）","t":"第 1 格｜掛滿未亮燈籠的長夜之島","w":1024,"h":768},"c4_02":{"c":"中近景攤位構圖：唯一微黃的攤燈映照著白煙與糊成一團的湯圓，簷簷好奇趴在木櫃台邊探頭。","s":"咕嚕…（濃稠蒸氣）","t":"第 2 格｜煮糊的湯圓鍋","w":1024,"h":768},"c4_03":{"c":"動感斜切中景：燈燈提著整條街唯一發光的兔子燈奔來，鏡頭特寫瓦旦僵住的臉與緊握藤背簍背帶的雙手。","s":"噠噠噠！（奔跑）","t":"第 3 格｜唯一的兔子花燈與刺耳的笑聲","w":1024,"h":768},"c4_04":{"c":"挑高廣角仰視：圓形木造大廳環繞著從一月到十二月褪成灰白的巨大壁畫，小曆飛向牆面翻動書頁。","s":"嘩啦啦（翻頁聲）","t":"第 4 格｜褪色的圓形祭典月曆館","w":1024,"h":768},"c4_05":{"c":"暖光聚焦特寫：提著銅油燈的守館老奶奶指引四月壁畫，知時懷裡的圖鑑點亮，春綠顏料自種子向外暈開。","s":"嗡——（嫩綠綻放）","t":"第 5 格｜國曆四月・邵族播種祭","w":1024,"h":768},"c4_06":{"c":"雙人互動中景：背後是歌舞歡騰的阿美族紅黑白傳統服飾圓圈壁畫，前景瓦旦沉穩拉住想跳進去的燈燈。","s":"啪！（伸手拉住）","t":"第 6 格｜七至九月・阿美族豐年祭的尊重","w":1024,"h":768},"c4_07":{"c":"雙壁畫並置構圖：左側太魯閣族金黃小米豐收、右側卑南族婦女孩子為凱旋青年戴上層層鮮花環；燈燈第一次收起玩笑認真仰望。","s":"沙沙…（金黃小米與花環）","t":"第 7 格｜十月太魯閣感恩祭與十二月卑南大獵祭","w":1024,"h":768},"c4_08":{"c":"對稱分屏壁畫特寫：左為漢人神桌拈香三牲水果，右為賽夏族竹杯酒、竹籤豬肉與糯米糕；中央燈燈低頭思索，金光自壁畫中央流瀉。","s":"亮——（色彩滲滿大廳）","t":"第 8 格｜對照的兩半壁畫・一樣的心意","w":1024,"h":768},"c4_09":{"c":"深邃長廊緩慢橫搖：燈燈提著兔子燈照亮一幅又一幅各族祭典壁畫，歲時圖鑑十六片刻度全數點亮。","s":"噹、噹、噹…（十六格連亮）","t":"第 9 格｜第二館長廊・十六族全數點亮","w":1024,"h":768},"c4_10":{"c":"強烈明暗反差仰角：墨黑無形巨影衝破木板捲走燈燈，孤零零熄滅的兔子燈掉在木地板上，眾人驚駭退後。","s":"轟裂——！！（地板碎開）","t":"第 10 格｜兔子燈熄滅・無節之影湧出","w":1024,"h":768},"c4_11":{"c":"俯視階梯與英雄背影：通往無邊漆黑的石階前，瓦旦神色沉靜堅定地綁緊藤編背簍踏在最前方，知時提著熄滅的兔子燈緊隨。","s":"緊——（拉緊背簍帶）","t":"第 11 格｜我帶路！瓦旦的平靜與胸襟","w":1024,"h":768},"c4_12":{"c":"純黑留白詩意構圖：無邊靛黑中唯有瓦旦閉目伸掌，一縷銀白微光般的糯米香線向左側飄動。","s":"呼……（微風拂過掌心）","t":"第 12 格｜山林感官・微弱的糯米香氣","w":1024,"h":768},"c4_13":{"c":"魔幻遺跡解謎鏡頭：古老石門上花燈、龍舟、供碗、滿月四格依次亮起，小曆振頁飛翔將日期歸位。","s":"喀、喀、喀、喀！","t":"第 13 格｜第一道門・農曆節日順序","w":1024,"h":768},"c4_14":{"c":"暖光廟門全景：刻有賞燈、划龍舟、吃月餅與圍爐團圓飯浮雕的紅磚門緩緩打開，簷簷得意在門前跳躍，知時與瓦旦歡呼。","s":"吱呀——（紅磚大門洞開）","t":"第 14 格｜第二道門・廟口節日習俗配對","w":1024,"h":768},"c4_15":{"c":"緊張特寫構圖：外圈月亮（農曆）、內圈太陽（國曆）的黃銅轉盤前，小曆急翻四月攔住簷簷，知時屏氣將翠金「清明」徽章嵌入內圈太陽。","s":"喀噠！（轉盤全亮）","t":"第 15 格｜第三道門・清明屬於國曆那一圈！","w":1024,"h":768},"c4_16":{"c":"滿版高潮大跨頁：燈燈衝出轉盤牢籠高舉耀眼如太陽的兔子燈，兔子、飛魚、金黃小米與花環形狀的千盞花燈匯成光河，將無節之影震成黑色紙灰！","s":"轟——千燈齊放！！","t":"第 16 格｜千燈齊放！驅散無節之影","w":1024,"h":768},"c4_17":{"c":"溫暖慶典全景：與第 1 格首尾呼應！頭頂明月渾圓，整條街紅燈籠暖黃綻放，賣湯圓阿姨笑拍額頭，鍋裡重新滾著圓潤熱騰的湯圓。","s":"亮、亮、亮…（萬家燈火）","t":"第 17 格｜月亮變圓了・滿街燈籠亮起","w":1024,"h":768},"c4_18":{"c":"月下溫柔收尾：燈燈雙手緊握竹棍指節發白地向瓦旦道歉，瓦旦微笑伸手；前景知時捧著十六格全亮卻微弱的圖鑑，頁緣浮現最後的倒數。","s":"嗡……（十六格微光脈動）","t":"第 18 格｜誠懇的道歉與微亮的十六格","w":1024,"h":768},"c5_01":{"c":"廣角寬景：貨櫃輪、車站、高樓與十幾種語言的招牌一覽無遺，五位旅人步入定格的港城大道。","s":"靜……","t":"港城全景","w":960,"h":720},"c5_02":{"c":"中景特寫：停在黃燈的號誌、半空振翅凝結的鴿子、一腳懸空且信封探出一角的綠衣送信員。","s":"定格 ──","t":"凝結的街頭一秒","w":960,"h":720},"c5_03":{"c":"極端仰角：直插雲端的四時鐘塔，塔頂灰白空白的圓盤像一隻閉上的眼睛；小曆焦急地飄在眾人眼前。","s":"無聲壓迫…","t":"閉上眼的四時鐘塔","w":960,"h":720},"c5_04":{"c":"街景平視：醫院紅十字、紅磚派出所與國小校門口的小旗子，燈燈好奇指著校門，知時溫暖微笑解說。","s":"微風凝止","t":"職業街與教師節旗幟","w":960,"h":720},"c5_05":{"c":"中景橫移：石碑紀念廣場旁展開越南河粉、印尼香料、泰國甜點、聖誕樹與新月燈攤位，簷簷飄過去輕觸招牌。","s":"輕碰招牌","t":"紀念廣場與多元市集","w":960,"h":720},"c5_06":{"c":"前景聚焦：後方是世界地球日海報與拿著氣球停在半空的兒童節孩子；前景知時手中的歲時圖鑑十六格驟然亮得更清楚。","s":"嗡——（輕震發光）","t":"地球日、兒童節與圖鑑共鳴","w":960,"h":720},"c5_07":{"c":"弧形長鏡頭：沿著四時鐘塔旋轉石階盤旋而上，四扇拱窗各自映出千願之島、簷下長街、晨昏之田與長夜之島。","s":"踏、踏、踏……","t":"旋轉石階・四座島的窗","w":960,"h":720},"c5_08":{"c":"冷暗對峙構圖：巨大靜止齒輪與空蕩外圈前，背對眾人的灰袍寂鐘公緊握黃銅鑰匙；燈燈臉色發白卻抬起頭不躲開。","s":"沉重靜默","t":"頂層大廳・寂鐘公背影","w":960,"h":720},"c5_09":{"c":"深情特寫：寂鐘公轉身露出佈滿皺紋、毫無兇狠卻深沉疲憊的臉龐，將黃銅鑰匙舉向機芯中央鎖孔。","s":"叮（鑰匙舉起）","t":"守鐘人的傷痛與鑰匙","w":960,"h":720},"c5_10":{"c":"人物中近景：知時緊抱農民曆、眼神清澈堅定；腳旁的簷簷低下頭又抬起來用力點頭。","s":"咚、咚（心跳）","t":"知時的堅定回應","w":960,"h":720},"c5_11":{"c":"熱血雙人主鏡：燈燈上前舉起兔子燈，瓦旦從背簍取出圖鑑高舉向空蕩刻度圈，迸發出十六道色彩各異的光芒。","s":"嗡——（十六光齊亮）","t":"燈燈的坦白與瓦旦舉起圖鑑","w":960,"h":720},"c5_12":{"c":"華麗魔法全景：十六道彩光攜著彩虹橋、飛魚、小米與花環剪影飛射而出，一片一片嵌進機芯最外圈。","s":"刷——！點亮山稜之火！","t":"十六道族祭之光嵌回外圈","w":960,"h":720},"c5_13":{"c":"過肩窗景：知時奔至石拱窗邊俯瞰暮色海灣，四座島的船隊並肩駛來——農人牧師與部落族人、揮勺湯店阿姨、布農長者與達悟拼板舟、滿船花燈的老奶奶。","s":"歡呼、歌聲、花燈亮！","t":"窗外駛來的四島花船","w":960,"h":720},"c5_14":{"c":"壯闊海天遠景：港灣花船的歌聲、舂石音、燈火與小米光芒化作璀璨金色絲帶，盤旋升空鑽入四時鐘塔頂端。","s":"悠揚共鳴 ──","t":"飛上塔頂的萬家燈火與歌聲","w":960,"h":720},"c5_15":{"c":"巨幅齒輪特寫：外圈十六族、中圈國曆、內圈農曆各走各的速度卻完美咬合，黃銅鑰匙輕輕滑落木地板。","s":"── 喀。","t":"三圈咬合・喀。","w":960,"h":720},"c5_16":{"c":"溫暖金色中景：寂鐘公將鑰匙掛回等了多年的舊釘子，皺紋擠在一起露出如揉過又攤平舊紙般的微笑。","s":"輕掛 ── 微笑","t":"掛回老釘子的鑰匙與微笑","w":960,"h":720},"c5_17":{"c":"晴朗日常插畫：復位的鐘塔下，灰袍老人慢悠悠領著遊客與孩子走過熱鬧長街，津津有味地介紹各族祭典與節日。","s":"陽光滿街・笑語熙攘","t":"後來的灰袍導覽員","w":960,"h":720},"c5_18":{"c":"催淚送別大景：小曆翻開終頁，溫暖光柱從知時腳底升起包圍她的膝蓋與雙手；瓦旦笑著揮手，如千願之島初見那天。","s":"嘩啦啦 → 金光包覆","t":"四時鐘已復位・揮手道別","w":960,"h":720},"epi_01":{"c":"微距特寫鏡頭：呼應序章懸停半空的榕樹葉，在金色午後微塵中輕輕飄落木窗台，宣告時間重啟。","s":"滴答。","t":"第 01 格｜特寫・落葉","w":1024,"h":768},"epi_02":{"c":"廣角室內景：延續序章同一間圖書室與磨石子地板，知時凝視空空的雙手，滿牆時鐘齊步走動。","s":"喀嗒、喀嗒…（如細雨）","t":"第 02 格｜中遠景・十七座時鐘","w":1024,"h":768},"epi_03":{"c":"平視中景：飲水機氣泡咕嚕升起，館員阿姨從凝結中回到日常，輕鬆拉回現實節奏。","s":"沙啦（翻報紙）","t":"第 03 格｜中景・櫃台的呼喚","w":1024,"h":768},"epi_04":{"c":"人物表情與手腕雙焦特寫：經歷五座島嶼的壯闊旅程，在現實裡卻僅僅走過一秒，留下宮崎駿式的魔幻餘韻。","s":"滴答（一格）","t":"第 04 格｜特寫・手錶秒針","w":1024,"h":768},"epi_05":{"c":"低角度柔光鏡頭：空蕩木板散發微弱琥珀金光，溫柔證明歲時群島並非一場夢。","s":"暖……","t":"第 05 格｜低角度・書架餘溫","w":1024,"h":768},"epi_06":{"c":"開闊大遠景轉場：高聳積雲、老榕樹與飄揚彩旗的台灣小學晨景，將視角由靜謐室內切換至明亮校園。","s":"呼呼（晨風旗幟）","t":"第 06 格｜遠景・文化週早晨","w":1024,"h":768},"epi_07":{"c":"明亮教室全景：建立教室空間、座位與窗景方位，讓接下來每格鏡頭切換都維持精準空間連貫性。","s":"叩叩（粉筆聲）","t":"第 07 格｜教室中景・黑板題目","w":1024,"h":768},"epi_08":{"c":"水彩幻燈疊景：以雲霧畫中畫呈現圍爐火鍋、月下烤肉與新住民家鄉服飾，呼應第五章的多元共融。","s":"啪啪啪（掌聲）","t":"第 08 格｜水彩蒙太奇・多元節日分享","w":1024,"h":768},"epi_09":{"c":"景深焦點構圖：陽光與樹影落在男孩課桌上，後座知時專注凝望，悄悄醞釀下一幕的溫柔力量。","s":"沙（椅腳輕響）","t":"第 09 格｜側景・窗邊安靜的男生","w":1024,"h":768},"epi_10":{"c":"中近景特寫：捕捉男孩微微蜷縮的手指與手腕上的傳統織紋手環，傳遞既緊張又珍視家族記憶的心情。","s":"緊……","t":"第 10 格｜近景・緊捏衣角","w":1024,"h":768},"epi_11":{"c":"左右對比構圖：左方低頭偷笑的同學與右方沐浴陽光、筆直舉起右手的知時形成鮮明視覺反轉。","s":"噗哧… → 唰！（舉手）","t":"第 11 格｜張力雙焦・偷笑與舉手","w":1024,"h":768},"epi_12":{"c":"過肩呼應鏡頭：知時的話正是她在歲時群島學會的尊重；男孩鬆開衣角、挺直肩膀的瞬間成為現實世界最動人的高潮。","s":"溫暖滿室","t":"第 12 格｜過肩鏡頭・站直的身影","w":1024,"h":768},"epi_13":{"c":"細膩情緒特寫：芥末黃外套口袋旁泛起一圈幾乎不可見的金色微光漣漪，知時露出會心微笑。","s":"嗡……（輕輕一震）","t":"第 13 格｜特寫・口袋裡的微光","w":1024,"h":768},"epi_14":{"c":"宏偉夢幻全景：轉動中的四時鐘塔俯瞰著紅磚騎樓長街，微笑導覽的寂鐘公與屋簷上探頭的簷簷同框重現。","s":"喀、喀（和諧運轉）","t":"第 14 格｜遠景・三圈鐘塔與導覽長街","w":1024,"h":768},"epi_15":{"c":"左右對映水彩雙景：左方燈燈虛心向部落長老請教祭典規矩，右方瓦旦在雅外奶奶地機織布機旁凝望遠山。","s":"喀噠、喀噠（織布機）","t":"第 15 格｜雙景・燈燈學規矩與瓦旦候季","w":1024,"h":768},"epi_16":{"c":"視角拉出教室木窗：翠綠與微黃的榕樹葉隨風飛越紅土跑道與操場，呼應全書開頭凝止於窗外的那片葉子。","s":"沙沙……（葉舞長風）","t":"第 16 格｜窗外大景・微風吹過操場","w":1024,"h":768},"epi_17":{"c":"左右漸層季節轉場：左半深秋初冬搖曳的銀白芒草，自然過渡至右半春雨後的嫩綠梯田、櫻花與油桐花雨。","s":"四季更迭","t":"第 17 格｜詩意長卷・冬去春來","w":1024,"h":768},"epi_18":{"c":"史詩級治癒收尾：知時倚在窗邊微笑望向廣闊藍天，雲端浮現轉動的四時鐘塔、銀色飛魚與揮手的小曆，為全書畫下永恆句點。","s":"滴答・全書完","t":"第 18 格｜終章跨頁・時間，正在走","w":1024,"h":768},"c1_01":{"c":"中景微俯拍：知時撐起身子望向山腰竹屋與石板屋，屋簷下金黃小米穗紋風不動。","s":"靜寂……","t":"第 1 格｜墜落山坡","w":1024,"h":768},"c1_02":{"c":"平視雙人特寫：突顯瓦旦深褐色皮膚、藤編背簍與紅白交錯的泰雅菱形紋無袖背心。","s":"沙沙…","t":"第 2 格｜石上少年","w":1024,"h":768},"c1_03":{"c":"遠景眺望：瓦旦跳下石頭指向海面鐘塔剪影，山下稻田、紅瓦小廟與小鎮盡收眼底。","s":"咚——（遠方記憶回響）","t":"第 3 格｜千願之島與靜默令","w":1024,"h":768},"c1_04":{"c":"橫向行進鏡頭：左岸溪邊凝在半空的水花與孩童，右方舉著火柴靜止點爐火的長者，知時與瓦旦神情凝重走過。","s":"定格……","t":"第 4 格｜凝結如玻璃珠的水花","w":1024,"h":768},"c1_05":{"c":"強烈仰角鏡頭：三層樓高沒有五官、只刻一道緊閉直線嘴巴的灰色巨像，腳下釘著冷硬木牌。","s":"壓迫……","t":"第 5 格｜三層樓高無臉石像","w":1024,"h":768},"c1_06":{"c":"廣角衝突全景：東邊紅瓦小廟農人、南邊白牆教堂鎮民、北邊部落族人彼此爭吵，金色聲絲被石像吸入口縫。","s":"嘶——！（吸聲長高）","t":"第 6 格｜被吃掉的責怪之聲","w":1024,"h":768},"c1_07":{"c":"暖黃煤油燈室內夜景：雅外奶奶端坐傳統水平背帶地機織布機前，瓦旦跪地遞上熱地瓜，奶奶手指微顫。","s":"微顫……","t":"第 7 格｜膝上的烤地瓜","w":1024,"h":768},"c1_08":{"c":"抒情雙層意象：前景低頭落寞的瓦旦與靜靜傾聽的知時，背景夜空浮現如夢似幻的泰雅彩虹橋與遠方祖先。","s":"夜風微涼…","t":"第 8 格｜彩虹橋與少年的迷惘","w":1024,"h":768},"c1_09":{"c":"油燈近距離特寫：織布機上紅白相間的菱形織紋彷彿一隻隻溫柔注視的眼睛，知時伸手輕指，瓦旦一愣。","s":"叮！（靈光乍現）","t":"第 9 格｜睜著的眼睛","w":1024,"h":768},"c1_10":{"c":"清晨暖光中景：部落與鎮民合建的白牆教堂嵌著整排紅白菱形紋，牧師在木門前溫和微笑。","s":"晨霧微光…","t":"第 10 格｜牆上的祖先之眼","w":1024,"h":768},"c1_11":{"c":"紅瓦小廟庭院：無煙的石香爐前，戴斗笠拿掃把的廟公阿伯沒好氣揮手，知時湊前傾聽。","s":"揮手！","t":"第 11 格｜冷掉的香爐","w":1024,"h":768},"c1_12":{"c":"雙聯文化畫幅：左為排灣族大姊講述高竹竿刺球迎接祖靈的「五年祭」；右為鄒族爺爺講述「庫巴」男子聚會所「戰祭」。","s":"悠遠歌聲…","t":"第 12 格｜五年祭與庫巴戰祭","w":1024,"h":768},"c1_13":{"c":"傍晚廣場全景：知時站立於巨像陰影正中央，依序面向小廟阿伯、教堂牧師與瓦旦發問，雲層透出金光。","s":"晚霞破雲…","t":"第 13 格｜石像陰影下的提問","w":1024,"h":768},"c1_14":{"c":"中景溫情焦點：戴斗笠阿伯彆扭踏出第一步與部落大哥握手，廣場三面問候聲化作金絲飄升。","s":"嗡嗡（溫暖問候如蛙鳴連片）","t":"第 14 格｜第一步的握手","w":1024,"h":768},"c1_15":{"c":"震撼動作跨格：金亮問候從石縫灌入，三層樓巨像由內而外龜裂崩塌，碎石中央透出耀眼彩虹金光。","s":"轟隆——！！","t":"第 15 格｜悶雷落下・巨像碎裂","w":1024,"h":768},"c1_16":{"c":"黃昏暖光雙焦點：知時捧起刻有山雲彩虹的弧形碎片點亮圖鑑三格，山上竹屋傳來金色織布音波，瓦旦震驚回首。","s":"嘩啦！ → 喀噠、喀噠…","t":"第 16 格｜彩虹碎片與山谷木響","w":1024,"h":768},"c1_17":{"c":"金陽滿溢院落：雅外奶奶推著木梭溫柔微笑，滿頭大汗跑回來的瓦旦跪坐身旁用力點頭，知時微笑見證。","s":"喀噠、喀噠（一來一回）","t":"第 17 格｜奶奶教你分線","w":1024,"h":768},"c1_18":{"c":"繁星夜景收尾：瓦旦背起整理好的藤編背簍堅定站在知時面前，知時微笑翻開發光圖鑑，頁緣顯示「四時鐘，尚餘三十刻」。","s":"蟲鳴輕響…（尚餘三十刻）","t":"第 18 格｜星夜啟程・尚餘三十刻","w":1024,"h":768}};
// 每段劇情的每一句，對應到哪一格分鏡（null＝沿用場景鏡頭）
const SB_LINE = {"pro":[null,"pro_01","pro_02","pro_02","pro_03","pro_03","pro_03","pro_04","pro_05","pro_06","pro_07","pro_07","pro_08","pro_08","pro_09","pro_09","pro_10","pro_10","pro_11","pro_11","pro_11","pro_11","pro_12","pro_12","pro_12","pro_12","pro_13","pro_13","pro_14","pro_15","pro_15","pro_16","pro_16","pro_16","pro_16","pro_16","pro_17","pro_17","pro_17","pro_17","pro_17","pro_17","pro_17","pro_18","pro_18","pro_18","pro_19","pro_19","pro_19"],"c1_intro":["c1_01","c1_01","c1_01","c1_01","c1_01"],"c1_intro2":["c1_02","c1_02","c1_02","c1_02","c1_03","c1_03","c1_03","c1_03","c1_03","c1_03","c1_04","c1_04","c1_05","c1_05","c1_05","c1_06","c1_06","c1_06","c1_06","c1_06","c1_06","c1_06","c1_06","c1_06","c1_06","c1_06"],"c1_pre":["c1_13","c1_13","c1_13","c1_13","c1_13","c1_13","c1_13","c1_13","c1_13","c1_13","c1_13"],"c1_win":["c1_14","c1_14","c1_14","c1_14","c1_14","c1_15","c1_15","c1_15","c1_16","c1_16","c1_16","c1_16","c1_16","c1_16","c1_17","c1_17","c1_17","c1_17","c1_18","c1_18","c1_18","c1_18"],"c1_s_grandma":["c1_07","c1_07","c1_07","c1_07","c1_08","c1_08","c1_08","c1_09","c1_09","c1_09"],"c1_s_pastor":["c1_10","c1_10","c1_10","c1_10","c1_10","c1_10"],"c1_s_temple":["c1_11","c1_11","c1_11","c1_11","c1_11"],"c1_s_paiwan":["c1_12","c1_12"],"c1_s_tsou":["c1_12","c1_12"],"c2_intro":["c2_01","c2_01","c2_01","c2_01","c2_01","c2_02","c2_02","c2_02","c2_03","c2_03","c2_03","c2_03","c2_03","c2_03","c2_04","c2_04","c2_04","c2_04","c2_04","c2_04"],"c2_pre":["c2_16","c2_16","c2_16","c2_16","c2_04","c2_04","c2_17","c2_17","c2_17"],"c2_win":["c2_17","c2_17","c2_17","c2_17","c2_18","c2_18","c2_18","c2_18","c2_18","c2_18","c2_18"],"c2_s_yan":["c2_05","c2_05","c2_05","c2_05","c2_05","c2_06","c2_06","c2_06","c2_06","c2_06","c2_06","c2_06","c2_06","c2_06"],"c2_s_craft":["c2_07","c2_08","c2_08","c2_08","c2_09","c2_10","c2_10","c2_11","c2_11","c2_11","c2_11","c2_11"],"c2_s_basket":["c2_12","c2_12","c2_12","c2_12"],"c2_s_yan2":["c2_12","c2_12","c2_13","c2_13","c2_13","c2_13","c2_13","c2_13"],"c2_s_soup":["c2_14","c2_14","c2_14","c2_14","c2_14","c2_14","c2_15","c2_15","c2_15","c2_15"],"c3_intro":["c3_01","c3_01","c3_01","c3_01","c3_01","c3_01","c3_01","c3_02","c3_02","c3_02","c3_02"],"c3_pre":["c3_13","c3_13","c3_14","c3_14","c3_14","c3_14","c3_14","c3_15","c3_15"],"c3_win":["c3_15","c3_15","c3_15","c3_15","c3_15","c3_15","c3_09","c3_15","c3_16","c3_16","c3_16","c3_16","c3_17","c3_18","c3_18","c3_18","c3_18","c3_18","c3_18","c3_18","c3_18","c3_18"],"c3_s_li":["c3_03","c3_03","c3_03","c3_03","c3_03","c3_03","c3_03","c3_03","c3_03","c3_03","c3_03","c3_03","c3_03","c3_03","c3_03"],"c3_s_bunun":["c3_04","c3_04","c3_05","c3_05","c3_05","c3_05","c3_05","c3_06","c3_06","c3_06","c3_06"],"c3_s_tao":["c3_07","c3_07","c3_07","c3_07","c3_07","c3_08","c3_08","c3_08","c3_08","c3_08"],"c3_s_rukai":["c3_09","c3_09","c3_09","c3_09"],"c3_s_li2":["c3_10","c3_10","c3_10","c3_11","c3_11","c3_11","c3_11","c3_11","c3_12","c3_12","c3_12","c3_12","c3_12"],"c4_intro":["c4_01","c4_01","c4_01","c4_02","c4_02","c4_02","c4_02","c4_03","c4_03","c4_03","c4_03"],"c4_pre":["c4_10","c4_10","c4_16","c4_16","c4_16"],"c4_win":["c4_16","c4_16","c4_16","c4_16","c4_17","c4_17","c4_17","c4_18","c4_18","c4_18","c4_18","c4_18","c4_18","c4_18","c4_18","c4_18"],"c4_hall2":["c4_08","c4_08","c4_09","c4_09","c4_09","c4_09","c4_09"],"c4_taken":["c4_09","c4_10","c4_10","c4_10","c4_10","c4_10","c4_10","c4_10","c4_11","c4_11","c4_11","c4_11","c4_11","c4_11","c4_11","c4_12","c4_12","c4_12","c4_12","c4_12","c4_12","c4_12","c4_13"],"c4_s_deng":["c4_03","c4_03","c4_03","c4_03"],"c4_s_keeper":["c4_04","c4_04","c4_04","c4_04","c4_04","c4_05","c4_05"],"c4_m_thao":["c4_05","c4_05","c4_05"],"c4_m_thao_after":["c4_05"],"c4_m_amis":["c4_06","c4_06","c4_06","c4_06","c4_06","c4_06","c4_06","c4_06","c4_06","c4_06"],"c4_m_truku":["c4_07","c4_07"],"c4_m_puyuma":["c4_07","c4_07","c4_07","c4_07","c4_07"],"c4_m_saisiyat":["c4_08","c4_08","c4_08","c4_06","c4_08","c4_08","c4_08"],"c4_m_seediq":["c4_07"],"c4_m_kana":["c4_09","c4_09"],"c4_p1_intro":["c4_13","c4_13"],"c4_p1_win":["c4_13"],"c4_p2_intro":["c4_14","c4_14"],"c4_p2_win":["c4_14"],"c4_p3_intro":["c4_15","c4_15","c4_15","c4_15","c4_15","c4_15"],"c4_p3_win":["c4_15","c4_15"],"c5_intro":["c5_01","c5_01","c5_02","c5_03","c5_03","c5_04"],"c5_pre":["c5_07","c5_07","c5_07","c5_07","c5_08","c5_08","c5_08","c5_08","c5_08","c5_08","c5_08","c5_08","c5_09","c5_09","c5_09","c5_09","c5_09","c5_09","c5_09","c5_09","c5_09","c5_09","c5_10","c5_10","c5_10","c5_10","c5_10","c5_10","c5_10","c5_10","c5_10","c5_09","c5_09","c5_10"],"c5_win":["c5_11","c5_11","c5_11","c5_11","c5_11","c5_11","c5_11","c5_11","c5_12","c5_12","c5_12","c5_12","c5_12","c5_13","c5_13","c5_13","c5_13","c5_14","c5_14","c5_14","c5_15","c5_15","c5_15","c5_15","c5_15","c5_15","c5_15","c5_15","c5_15","c5_16","c5_16","c5_16","c5_16","c5_17","c5_17","c5_17","c5_17","c5_18","c5_18","c5_18","c5_18","c5_18","c5_18","c5_18","c5_18","c5_18"],"c5_s_teacher5":["c5_04","c5_04","c5_04","c5_04","c5_04","c5_04"],"c5_s_monument":["c5_05"],"c5_s_vendor":["c5_05","c5_05","c5_05","c5_05"],"c5_s_kid":["c5_06","c5_06","c5_06","c5_06","c5_06","c5_06"],"epi":[null,"epi_01","epi_01","epi_02","epi_03","epi_03","epi_04","epi_05","epi_06","epi_07","epi_08","epi_09","epi_10","epi_10","epi_11","epi_11","epi_12","epi_12","epi_13","epi_13","epi_14","epi_15","epi_16","epi_17","epi_18"]};


// ==== ui/12_dialog_quiz.js ====
const Stage = (() => {
  const t = {
    classroom: "linear-gradient(#ffe9b0,#f6c97a)",
    dark: "linear-gradient(#1c2446,#0e1226)",
    corridor: "linear-gradient(#2a2a3a,#111)",
    portal: "radial-gradient(circle,#fff6b0 0%,#ffb347 25%,#7b5cd6 55%,#0d0b16 80%)",
    forest: "linear-gradient(#0e2a22,#1b3b2d)",
    village: "linear-gradient(#2a2050,#5a3a6a)",
    cave: "linear-gradient(#1a1626,#0b0910)",
    plain: "linear-gradient(#5a5a40,#8a8050)",
    city: "linear-gradient(#e8b070,#8b5e3c)",
    mine: "linear-gradient(#2a2018,#0d0907)",
    port: "linear-gradient(#8a8d93,#4a4d52)",
    pier: "linear-gradient(#6a6d72,#2a3a4a)",
    memory: "linear-gradient(#e9dcc0,#b8a68a)",
    fossil: "linear-gradient(#3d3127,#1a120c)",
    sky: "linear-gradient(#7fd0ff,#fff3c0)",
    black: "#000",
    hope: "radial-gradient(circle,#fff8c4,#ffd23f 40%,#7b5cd6)",
   },
   e = {
    classroom: "school",
    corridor: "school",
    dark: "school",
    forest: "forest",
    village: "village",
    cave: "cave",
    plain: "plain",
    city: "city",
    mine: "mine",
    port: "port",
    pier: "pier",
   };
  let a = null;
  function s(t) {
   $("#stageCast").innerHTML = (t || [])
    .map((t, e) => {
     const [a, s, o] = Array.isArray(t) ? t : [t];
     return `<div class="${o || ""} cm ${0 === e ? "l" : "r"}" style="animation-delay:${0.12 * e}s" data-id="${a}">${MONSTERS[a] ? `<div class="stmon">${Art.monster(MONSTERS[a].art || a)}</div>` : Art.portrait(a, s, "me" === a ? G.fullLook() : G.state.look)}</div>`;
    })
    .join("");
  }
  function o(t, e) {
   return "me" === t
    ? Art.portrait("me", e || "normal", G.fullLook())
    : MONSTERS[t]
      ? Art.monster(MONSTERS[t].art || t)
      : Art.portrait(t, e || "normal", G.state.look);
  }
  function n(t, e) {
   let a = "";
   for (let s = 0; s < (e || 48); s++) {
    const o = (s / (e || 48)) * Math.PI * 2 + (s % 3) * 0.02,
     n = 18 + (s % 4) * 6;
    a += `<path d="M${50 + Math.cos(o) * n},${50 + Math.sin(o) * n * 0.62} L${50 + 90 * Math.cos(o)},${50 + 60 * Math.sin(o)}" stroke="${t}" stroke-width="${0.5 + (s % 3) * 0.5}"/>`;
   }
   return `<svg class="sb-speed" viewBox="0 0 100 100" preserveAspectRatio="none">${a}</svg>`;
  }
  const i = (t, e, a, s) =>
   `<div class="sb-pane ${a || ""}">${s || ""}<div class="sb-face ${MONSTERS[t] ? "mon" : ""}">${o(t, e)}</div></div>`;
  function r() {
   (cnState && (($("#stageBg").innerHTML = ""), (cnState = null)), $("#stage").classList.remove("cine"));
   ((a = null), $("#stage").classList.remove("sbonly"), $("#stage").classList.remove("manga"), ($("#stage").style.zIndex = ""), (mgPage = null), (mgKey = null), ($("#stageBg").dataset.mk = ""));
   const t = $("#stagePanels");
   (t && ((t.className = ""), (t.innerHTML = "")),
    Engine.cine(!1),
    $("#stage").classList.remove("onmap"),
    $("#stage").classList.add("hidden"),
    ($("#stageCast").innerHTML = ""),
    ($("#stageFx").innerHTML = ""),
    ($("#stage").style.filter = ""));
  }
  // ---- 漫畫分鏡鏡頭：整頁放在舞台上，鏡頭平移縮放到指定格子 ----
  let mgPage = null,
   mgKey = null;
  function mangaFit() {
   const bg = $("#stageBg"),
    img = bg.querySelector(".mgpage");
   if (!img || !mgKey) return;
   const [, pg, pn] = mgKey.split(":"),
    P = (MANGA[pg] || [])[Number(pn) - 1];
   if (!P) return;
   const W = bg.clientWidth,
    H = bg.clientHeight,
    db = $("#dlgBox"),
    box = db && db.offsetParent ? db.getBoundingClientRect() : null,
    availH = Math.max(160, Math.min(box && box.top > H * 0.3 ? box.top : H * 0.66, H * 0.7) - 14),
    iw = 768,
    ih = 1024,
    [x0, y0, x1, y1] = P.r,
    pw = ((x1 - x0) / 100) * iw,
    ph = ((y1 - y0) / 100) * ih,
    sc = Math.min((W - 24) / pw, availH / ph, 3.2),
    tx = W / 2 - ((x0 + x1) / 200) * iw * sc,
    ty = 8 + availH / 2 - ((y0 + y1) / 200) * ih * sc;
   img.style.transform = `translate(${tx.toFixed(1)}px,${ty.toFixed(1)}px) scale(${sc.toFixed(4)})`;
   const hl = bg.querySelector(".mghl");
   hl &&
    ((hl.style.left = tx + (x0 / 100) * iw * sc + "px"),
    (hl.style.top = ty + (y0 / 100) * ih * sc + "px"),
    (hl.style.width = pw * sc + "px"),
    (hl.style.height = ph * sc + "px"));
  }
  function mangaShow(key) {
   const [, pg, pn] = key.split(":"),
    bg = $("#stageBg"),
    st = $("#stage");
   st.classList.add("manga");
   st.classList.remove("cine");
   cnState = null;
   bg.style.background = "#1b1712";
   if (mgPage !== pg || !bg.querySelector(".mgpage")) {
    bg.innerHTML = `<div class="mgpaper"></div><img class="mgpage" src="${ASSET.url("manga/p" + String(pg).padStart(2, "0"))}" alt=""><div class="mghl"></div><div class="mgcap"></div><div class="mgsfx"></div>`;
    const img = bg.querySelector(".mgpage");
    img.style.transition = "none";
    mgKey = key;
    mangaFit();
    requestAnimationFrame(() => (img.style.transition = ""));
    mgPage = pg;
   }
   if (mgKey !== key || !bg.dataset.mk || bg.dataset.mk !== key) {
    mgKey = key;
    bg.dataset.mk = key;
    mangaFit();
    const P = (MANGA[pg] || [])[Number(pn) - 1] || {},
     cap = bg.querySelector(".mgcap"),
     sfx = bg.querySelector(".mgsfx");
    cap && ((cap.textContent = P.t || ""), cap.classList.remove("on"), void cap.offsetWidth, cap.classList.add("on"));
    sfx && P.sfx && ((sfx.textContent = P.sfx), sfx.classList.remove("on"), void sfx.offsetWidth, sfx.classList.add("on"), Music.sfx("click"));
   }
  }
  window.addEventListener("resize", () => mgKey && $("#stage").classList.contains("manga") && mangaFit());

  // ---- 劇情過場鏡頭（Director 依台詞決定：全景／中景／近景／特寫）----
  let cnState = null;
  const IW = 1024,
   IH = 768;
  function availA(H) {
   const db = $("#dlgBox"),
    box = db && db.offsetParent ? db.getBoundingClientRect() : null;
   return Math.max(160, Math.min(box && box.top > H * 0.3 ? box.top : H * 0.66, H * 0.74));
  }
  const faceOf = (k) => {
   const id = k.replace(/^body_/, "");
   return k.startsWith("body_") && CINE_FACE[id] ? CINE_FACE[id] : [0.5, 0.45, 0.9];
  };
  function cutHTML(k, cls) {
   return `<img class="cnc ${cls || ""}" data-k="${k}" src="${ASSET.art(k)}" alt="" draggable="false">`;
  }
  function placeCut(el, k, shot, side, W, A, mul) {
   const sz = (window.ART_MAN && ART_MAN[k]) || [300, 600],
    [fx, fy, fh] = faceOf(k),
    narrow = W < A * 1.1,
    off = { med: 0.21, close: 0.13, xcu: 0.02 }[shot] * (narrow ? 0.45 : 1);
   let sc, X, Y;
   if (fh < 0.8) {
    const head = A * { med: 0.17, close: 0.3, xcu: 0.5 }[shot] * (mul || 1);
    sc = head / (fh * 0.62 * sz[1]);
    X = W * (0.5 + side * off);
    Y = A * { med: 0.3, close: 0.38, xcu: 0.46 }[shot];
   } else {
    const hh = A * { med: 0.5, close: 0.7, xcu: 0.86 }[shot] * (mul || 1);
    sc = Math.min(hh / sz[1], (W * 0.86) / sz[0]);
    X = W * (0.5 + side * off);
    Y = A * 0.5;
   }
   const w = sz[0] * sc,
    h = sz[1] * sc;
   el.style.width = w.toFixed(1) + "px";
   el.style.height = h.toFixed(1) + "px";
   el.style.left = (X - fx * w).toFixed(1) + "px";
   el.style.top = (Y - fy * h).toFixed(1) + "px";
  }
  function cineFit(fresh) {
   if (!cnState) return;
   const { c, who } = cnState,
    bg = $("#stageBg"),
    img = bg.querySelector(".cnbg");
   if (!img) return;
   const W = bg.clientWidth,
    H = bg.clientHeight,
    A = availA(H);
   if (c.sb) {
    // 逐句分鏡插畫：完整放進畫面（兩側用模糊底圖補滿），再依鏡頭推近
    const p = SB[c.sb] || { w: 1024, h: 768 },
     Z = { wide: 1, med: 1.12, close: 1.28, xcu: 1.46 }[c.shot] || 1,
     s = (W < A ? Math.max(Math.min(W / p.w, A / p.h), (A * 0.74) / p.h) : Math.min(W / p.w, A / p.h)) * Z;
    let tx = W / 2 - c.fx * p.w * s,
     ty = A / 2 - c.fy * p.h * s;
    if (p.w * s > W) tx = Math.min(0, Math.max(W - p.w * s, tx));
    if (p.h * s > A) ty = Math.min(0, Math.max(A - p.h * s, ty));
    fresh && (img.style.transition = "none");
    img.style.width = p.w + "px";
    img.style.height = p.h + "px";
    img.style.transform = `translate(${tx.toFixed(1)}px,${ty.toFixed(1)}px) scale(${s.toFixed(4)})`;
    img.style.filter = "";
    fresh && requestAnimationFrame(() => (img.style.transition = ""));
    bg.classList.remove("wide");
    const box = bg.querySelector(".cnbox");
    box.className = "cnbox kb-" + (c.move || "drift");
    bg.querySelector(".cncut").innerHTML = "";
    bg.querySelector(".cnlis").innerHTML = "";
    bg.querySelector(".cncut").dataset.sig = "";
    cnState.cut = null;
    return;
   }
   const sc = CINE_SC[c.sc],
    s0 = Math.max(W / IW, H / IH),
    shot = c.shot;
   let F = sc.c,
    Z = 1,
    py = 0.46,
    blur = 0,
    dim = 0;
   const spk = c.who && c.who === who ? Director.cutKey(who) : null,
    wf = c.who && sc.who && sc.who[c.who];
   cnState.cut = spk;
   if (shot === "wide") ((F = sc.c), (Z = 1));
   else if (spk) {
    F = wf || sc.c;
    Z = { med: 1.3, close: 1.55, xcu: 1.8 }[shot] || 1.3;
    blur = { med: 1.6, close: 2.6, xcu: 3.6 }[shot] || 2;
    dim = 0.12;
   } else if (wf) {
    F = wf;
    Z = { med: 1.7, close: 2.25, xcu: 2.7 }[shot] || 1.7;
    py = 0.38;
   } else if (c.at && sc.obj[c.at]) {
    const o = sc.obj[c.at];
    F = o;
    Z = Math.max(1.5, Math.min(2.8, 38 / o[2]));
    py = 0.44;
   } else if (c.item) {
    Z = 1.35;
    blur = 6;
    dim = 0.3;
   } else if (shot === "med" || shot === "close") {
    const ps = Object.values(sc.who || {});
    if (ps.length) F = [ps.reduce((a, p) => a + p[0], 0) / ps.length, ps.reduce((a, p) => a + p[1], 0) / ps.length];
    Z = shot === "close" ? 1.7 : 1.4;
    py = 0.42;
   }
   const s = s0 * Z;
   ((img.style.width = IW + "px"), (img.style.height = IH + "px"), (bg.querySelector(".cnbox").className = "cnbox"));
   let tx = W / 2 - (F[0] / 100) * IW * s,
    ty = A * py - (F[1] / 100) * IH * s;
   tx = Math.min(0, Math.max(W - IW * s, tx));
   ty = Math.min(0, Math.max(H - IH * s, ty));
   fresh && (img.style.transition = "none");
   img.style.transform = `translate(${tx.toFixed(1)}px,${ty.toFixed(1)}px) scale(${s.toFixed(4)})`;
   img.style.filter = (blur ? `blur(${blur}px) ` : "") + (dim ? `brightness(${1 - dim})` : "");
   fresh && requestAnimationFrame(() => (img.style.transition = ""));
   bg.classList.toggle("wide", shot === "wide");
   // 前景人物／物件
   const cut = bg.querySelector(".cncut"),
    lis = bg.querySelector(".cnlis");
   const side = who === "me" ? -1 : 1;
   const sig = [spk, shot, c.item, c.listen].join("|");
   if (cut.dataset.sig !== sig) {
    cut.dataset.sig = sig;
    cut.innerHTML = spk ? cutHTML(spk, "spk " + (cnState.mood || "")) : c.item ? `<div class="cnglow"></div>` + cutHTML("i_" + c.item, "item") : "";
    const lk = spk && c.listen && shot !== "xcu" ? Director.cutKey(c.listen) : null;
    lis.innerHTML = lk ? cutHTML(lk, "lis") : "";
   }
   const ce = cut.querySelector(".cnc");
   ce && (spk ? placeCut(ce, spk, shot === "wide" ? "med" : shot, side, W, A) : placeCut(ce, "i_" + c.item, "close", 0, W, A, 0.8));
   const le = lis.querySelector(".cnc");
   le && placeCut(le, le.dataset.k, shot, -side * 1.75, W, A, 1.12);
  }
  function cineShot(c, who, mood) {
   const st = $("#stage"),
    bg = $("#stageBg");
   (st.classList.remove("hidden"), st.classList.remove("sbonly"), st.classList.remove("onmap"), st.classList.remove("manga"), st.classList.add("cine"), Engine.cine(!1));
   (($("#stageCast").innerHTML = ""), (mgPage = null), (mgKey = null), (a = "cine"));
   if (!bg.querySelector(".cnbox"))
    ((bg.innerHTML = '<img class="cnbd" alt="" draggable="false"><div class="cnbox"><img class="cnbg" alt="" draggable="false"></div><div class="cnlis"></div><div class="cncut"></div><div class="cnvig"></div><div class="cnsfx"></div><div class="cntag"></div>'), (bg.style.background = "#0b0a08"), (bg.dataset.mk = ""));
   const img = bg.querySelector(".cnbg"),
    tag = bg.querySelector(".cntag");
   tag.textContent = window.YG_TEACHER ? "🎬 " + (c.label || "") : "";
   bg.classList.toggle("cntitle", c.shot === "title");
   if (c.shot === "title") return ((cnState = { c: c, who: who }), void 0);
   let fresh = !1;
   const key = c.sb ? "sb/" + c.sb : "cine/" + c.sc,
    bd = bg.querySelector(".cnbd"),
    sfx = bg.querySelector(".cnsfx");
   bg.classList.toggle("sbmode", !!c.sb);
   if (img.dataset.sc !== key) {
    fresh = !0;
    img.dataset.sc = key;
    img.classList.remove("on");
    img.onload = () => img.classList.add("on");
    img.src = ASSET.url(key);
    img.complete && img.naturalWidth && img.classList.add("on");
    bd && (c.sb ? (bd.src = img.src) : bd.removeAttribute("src"));
   }
   sfx && ((sfx.textContent = c.sfx || ""), sfx.classList.remove("pop"), c.sfx && (void sfx.offsetWidth, sfx.classList.add("pop")));
   const prev = cnState && cnState.c;
   cnState = { c: c, who: who, mood: mood };
   cineFit(fresh || !prev || prev.shot === "title");
  }
  window.addEventListener("resize", () => cnState && $("#stage").classList.contains("cine") && cineFit(!0));

  return {
   mangaFit: mangaFit,
   cine: cineShot,
   cineFit: cineFit,
   get cineCut() {
    return !!(cnState && cnState.cut);
   },
   show: function (o, n) {
    const i = $("#stage");
    if ("string" == typeof o && o.startsWith("manga:")) {
     (i.classList.remove("hidden"), i.classList.remove("sbonly"), i.classList.remove("onmap"), Engine.cine(!1));
     mangaShow(o);
     a = o;
     return void (n && s(n));
    }
    i.classList.remove("manga");
    i.classList.contains("cine") && (i.classList.remove("cine"), (cnState = null), (a = null));
    if ((i.classList.remove("hidden"), i.classList.remove("sbonly"), o || !a)) {
     a = o || a || "black";
     const s = Engine.map && (e[a] || a) === G.state.map && Engine.renderer;
     (i.classList.toggle("onmap", !!s),
      Engine.cine(!!s),
      ($("#stageBg").innerHTML = !s && "undefined" != typeof SCENE_ART && SCENE_ART[a] ? SCENE_ART[a]() : ""),
      ($("#stageBg").style.background = s
       ? "linear-gradient(180deg,#05060f30 0%,#05060f00 35%,#05060f66 75%,#05060fcc 100%)"
       : t[a] || (SCENE_ART && SCENE_ART[a] ? "#000" : /^[a-z]+$/.test(a) ? "linear-gradient(#cfe7f0,#f6ecd2)" : a)));
    }
    n && s(n);
   },
   setCast: s,
   fx: function (t) {
    const e = $("#stage"),
     a = $("#stageFx");
    ("shake" === t && (e.classList.remove("shake"), e.offsetWidth, e.classList.add("shake"), Music.sfx("hit")),
     "flash" === t && (a.classList.remove("flash"), a.offsetWidth, a.classList.add("flash"), Music.sfx("beam")),
     "blackout" === t &&
      (Trans.play("powerdown", 250),
      ($("#stageBg").style.background = "#000"),
      $$("#stageCast > div").forEach((t) => t.classList.add("dim")),
      Music.sfx("off")),
     "beam" === t &&
      ((a.innerHTML =
       '<svg viewBox="0 0 100 60" preserveAspectRatio="none" style="position:absolute;inset:0;width:100%;height:100%"><path d="M5,48 L80,30 L45,4" fill="none" stroke="#fff6a0" stroke-width="1.6" stroke-dasharray="200" stroke-dashoffset="200"><animate attributeName="stroke-dashoffset" from="200" to="0" dur="1.2s" fill="freeze"/></path><rect x="78" y="22" width="5" height="16" fill="#bfe6ff" stroke="#1d1a2b" stroke-width=".6"/><circle cx="45" cy="5" r="4" fill="#ffcf3f"/></svg>'),
      Music.sfx("beam")),
     "clear" === t && (a.innerHTML = ""),
     "fadeLight" === t &&
      $$("#stageCast > div").forEach((t) => {
       "deng" === t.dataset.id && t.classList.add("glowfade");
      }),
     "float" === t && $$("#stageCast > div").forEach((t) => t.classList.add("floaty")),
     "grey" === t && ($("#stage").style.filter = "grayscale(.9)"),
     "powerdown" === t && Trans.play("powerdown", 500),
     "burst" === t && Trans.play("burst", 120),
     "color" === t && ($("#stage").style.filter = ""));
   },
   hide: r,
   shot: function (t) {
    const e = $("#stagePanels");
    if (!e) return;
    const a = $("#stage");
    if (!t || !t.shot)
     return void (
      (t && t.keep) ||
      ((e.className = ""), (e.innerHTML = ""), a.classList.contains("sbonly") && (a.classList.remove("sbonly"), r()))
     );
    ((a.style.zIndex = Battle.active ? 27 : ""),
     a.classList.contains("hidden") &&
      (a.classList.remove("hidden"),
      a.classList.add("sbonly"),
      ($("#stageBg").style.background = "radial-gradient(#0008,#000c)"),
      ($("#stageCast").innerHTML = "")));
    let s = "";
    const l = t.shot,
     c = t.panels || [];
    ("close" === l
     ? (s = i(c[0] ? c[0][0] : t.who, c[0] ? c[0][1] : t.mood, "full " + (t.tone || ""), n(t.lines || "#ffffff55")))
     : "split" === l
       ? (s = c.map((t, e) => i(t[0], t[1], "n" + c.length + " i" + e)).join(""))
       : "versus" === l
         ? (s =
            i(c[0][0], c[0][1], "vs l", n("#ff6a4a55", 30)) +
            i(c[1][0], c[1][1], "vs r", n("#6ab8ff55", 30)) +
            '<div class="sb-bolt"></div>')
         : "impact" === l
           ? (s =
              i(c[0] ? c[0][0] : t.who, c[0] ? c[0][1] : t.mood || "surprised", "full impact", n("#ffffffaa", 72)) +
              (t.sfxText ? `<div class="sb-sfx">${esc(t.sfxText)}</div>` : ""))
           : "memory" === l
             ? (s = `<div class="sb-pane full memory">${c.map((t) => `<div class="sb-face">${o(t[0], t[1])}</div>`).join("")}</div>`)
             : "insert" === l &&
               (s = `<div class="sb-pane insert ${t.tone || ""}">${n("#fff6a066", 40)}<div class="sb-obj">${Icons.svg(t.icon)}</div>${t.caption ? `<div class="sb-cap">${esc(t.caption)}</div>` : ""}</div>`),
     (e.className = "on sb-" + l),
     (e.innerHTML = s),
     "impact" === l &&
      (a.classList.remove("shake"), a.offsetWidth, a.classList.add("shake"), Music.sfx(t.hitSfx || "crit")),
     "versus" === l && Music.sfx("encounterBoss"),
     "insert" === l && Music.sfx("magic"));
   },
   get cur() {
    return a;
   },
  };
 })();
// ===== 朗讀檢查：每一句對話都要自己唸一遍，語音辨識正確率 50% 以上才能繼續 =====
const ReadAloud = (() => {
 let dict = null,
  cur = null,
  tried = !1;
 const Native = window.SpeechRecognition || window.webkitSpeechRecognition;
 function init() {
  if (tried) return;
  tried = !0;
  try {
   window.claude &&
    claude.use &&
    claude
     .use("dictation")
     .then((d) => {
      if (!d) return;
      dict = d;
      d.onPartial(({ text: t }) => !probing && cur && cur.partial(t));
      d.onFinal(({ text: t }) => !probing && cur && cur.final(t));
      d.onState(({ state: s, reason: r }) => cur && "idle" === s && cur.idle(r));
     })
     .catch(() => {});
  } catch (t) {}
 }
 const CN = "〇一二三四五六七八九";
 const norm = (t) =>
  String(t)
   .replace(/<[^>]+>/g, "")
   .replace(/[0-9]/g, (d) => CN[d])
   .replace(/台/g, "臺")
   .replace(/妳/g, "你")
   .replace(/[^㐀-鿿A-Za-z]/g, "")
   .toLowerCase();
 function score(target, said) {
  const a = norm(String(target).replace(/【[^】]*】/g, "").replace(/——[^，。]{1,8}$/, "")),
   b = norm(said);
  if (!a.length) return 1;
  const dp = new Array(b.length + 1).fill(0);
  for (let i = 1; i <= a.length; i++) {
   let prev = 0;
   for (let j = 1; j <= b.length; j++) {
    const tmp = dp[j];
    dp[j] = a[i - 1] === b[j - 1] ? prev + 1 : Math.max(dp[j], dp[j - 1]);
    prev = tmp;
   }
  }
  return dp[b.length] / a.length;
 }
 const mode = () => (dict ? "claude" : Native ? "native" : null);
 // 只在登入／開始遊戲時要求一次麥克風權限；失敗就整場不要求朗讀
 let noMic = !1,
  micOK = !1,
  asked = !1,
  probing = !1;
 function request() {
  if (asked) return Promise.resolve(micOK);
  asked = !0;
  const done = (ok) => ((micOK = !!ok), (noMic = !ok), ok);
  if (dict)
   return new Promise((res) => {
    let fin = !1;
    const end = (ok) => fin || ((fin = !0), (probing = !1), res(done(ok)));
    probing = !0;
    try {
     dict
      .start()
      .then(() => setTimeout(() => (dict.stop().catch(() => {}), end(!0)), 500))
      .catch(() => end(!1));
    } catch (e) {
     end(!1);
    }
    setTimeout(() => end(!1), 8e3);
   });
  if (Native && navigator.mediaDevices && navigator.mediaDevices.getUserMedia)
   return navigator.mediaDevices
    .getUserMedia({ audio: !0 })
    .then((st) => (st.getTracks().forEach((t) => t.stop()), done(!0)))
    .catch(() => done(!1));
  return Promise.resolve(done(!1));
 }
 // 必須在點擊事件裡直接呼叫
 function listen(onText, onEnd) {
  let text = "",
   partial = "",
   ended = !1;
  const end = (err) => {
   if (ended) return;
   ended = !0;
   cur = null;
   onEnd((text + partial).trim(), err);
  };
  if (dict) {
   cur = {
    partial: (t) => ((partial = t), onText(text + partial)),
    final: (t) => ((text += t), (partial = ""), onText(text)),
    idle: (r) => setTimeout(() => end("not_granted" === r ? "denied" : null), 250),
   };
   dict.start().catch((e) => end(/not_granted/.test(String((e && (e.code || e.message)) || e)) ? "denied" : "fail"));
   return {
    stop() {
     dict.stop().catch(() => {});
     setTimeout(() => end(), 1200);
    },
   };
  }
  if (Native) {
   let r;
   try {
    r = new Native();
   } catch (e) {
    end("none");
    return { stop() {} };
   }
   ((r.lang = "zh-TW"), (r.interimResults = !0), (r.continuous = !0));
   r.onresult = (e) => {
    let f = "",
     p = "";
    for (const x of e.results) x.isFinal ? (f += x[0].transcript) : (p += x[0].transcript);
    ((text = f), (partial = p), onText(f + p));
   };
   r.onerror = (e) => end("not-allowed" === e.error || "service-not-allowed" === e.error ? "denied" : "no-speech" === e.error ? null : e.error);
   r.onend = () => end();
   try {
    r.start();
   } catch (e) {
    end("fail");
   }
   return {
    stop() {
     try {
      r.stop();
     } catch (e) {
      end();
     }
    },
   };
  }
  end("none");
  return { stop() {} };
 }
 const RA = {
  init: init,
  request: request,
  score: score,
  mode: mode,
  listen: listen,
  broken: !1,
  empty: 0,
  usable: () => micOK && !!mode() && !RA.broken && !noMic,
  setNoMic: () => (noMic = !0),
 };
 return RA;
})();
const Dialog = (() => {
  let t = null,
   e = [],
   a = 0,
   s = null,
   o = 0,
   n = null,
   i = "",
   r = 0,
   l = null;
  // 劇情對話等待時間（已縮短為原本的 50%）
  function c(t) {
   return Math.min(3e3, 450 + 42 * t.length);
  }
  // 沒有麥克風時，每一句的最短閱讀時間（四年級約每秒 4 字）
  function readMs(t) {
   const n = String(t).replace(/<[^>]+>/g, "").replace(/[^\u3400-\u9fffA-Za-z0-9]/g, "").length;
   return Math.min(8e3, 750 + 130 * n);
  }
  let d = !1;
  function f() {
   const t = e[a][2] || {},
    s = t.bg && t.bg !== Stage.cur ? Trans.forBg(t.bg) : null;
   if (s && !G.fastText)
    return (
     (d = !0),
     Voice.stop(),
     void Trans.cover(s)
      .then(() => (p(), Trans.uncover(s)))
      .then(() => {
       d = !1;
      })
    );
   p();
  }
  let micCtl = null,
   micLine = null,
   micPass = null;
  function micReset(ok, rt, seen) {
   (micCtl && (micCtl.stop(), (micCtl = null)), (micLine = null), (micPass = null));
   const b = $("#dlgMic"),
    r = $("#dlgRead");
   b && ((b.style.display = ok ? "none" : ""), (b.disabled = !0), (b.textContent = "🎤 唸一遍"), b.classList.remove("on"));
   if (!r) return;
   if (!ok) return ((r.style.display = ""), (r.className = ""), void (r.innerHTML = "等這一句出現完，按「🎤 唸一遍」，自己大聲唸出來。"));
   if (seen || !rt || rt < 800) return ((r.style.display = "none"), void (r.innerHTML = ""));
   readBar(rt);
  }
  function readBar(rt) {
   const r = $("#dlgRead");
   ((r.style.display = ""),
    (r.className = "readt"),
    (r.innerHTML = `<i class="rbar"><i style="animation-duration:${rt}ms"></i></i>`));
   const me = r.querySelector(".rbar i");
   setTimeout(() => {
    r.querySelector(".rbar i") === me && ((r.className = "readt done"), (r.innerHTML = '<i class="rbar full"><i></i></i>'));
   }, rt);
  }
  function micReady(y, pass) {
   if (micLine === y) return;
   ((micLine = y), (micPass = pass));
   const b = $("#dlgMic"),
    r = $("#dlgRead");
   if (!b) return pass();
   if (ReadAloud.broken || !ReadAloud.mode()) return micFallback(y);
   ((b.disabled = !1), (r.innerHTML = "換你了！按「🎤 唸一遍」，把上面這句話大聲唸出來（唸對一半以上就能繼續）。"));
  }
  function micFallback(y) {
   // 偵測到沒有麥克風／不能辨識：不必唸，改成每句都要有足夠閱讀時間
   ReadAloud.setNoMic();
   const f = micPass,
    rt = readMs(y);
   (micReset(!0, rt), ($("#dlgRead").innerHTML = `<i class="rbar"><i style="animation-duration:${rt}ms"></i></i>`));
   setTimeout(() => micLine === null && e[a] && G.fillName(e[a][1]) === y && f && f(), rt);
  }
  function micClick() {
   const y = micLine,
    b = $("#dlgMic"),
    r = $("#dlgRead");
   if (!y || b.disabled) return;
   if (micCtl) return micCtl.stop();
   Voice.stop();
   let last = 0,
    timer = null;
   ((b.textContent = "⏹ 唸完了"), b.classList.add("on"), (r.className = "listen"), (r.innerHTML = "🎙 正在聽……"));
   micCtl = ReadAloud.listen(
    (t) => {
     if (micLine !== y) return;
     const sc = ReadAloud.score(y, t);
     ((r.innerHTML = `🎙 ${esc(t)}　<b>${Math.round(100 * sc)}%</b>`), (last = Date.now()));
     sc >= 0.92 && micCtl && micCtl.stop();
     clearTimeout(timer);
     sc >= 0.5 && (timer = setTimeout(() => micCtl && Date.now() - last > 1400 && micCtl.stop(), 1500));
    },
    (t, err) => {
     (clearTimeout(timer), (micCtl = null), b.classList.remove("on"), (b.textContent = "🎤 唸一遍"));
     if (micLine !== y) return;
     if ("denied" === err || "none" === err || "fail" === err || "audio-capture" === err || "network" === err) {
      ReadAloud.broken = !0;
      return micFallback(y);
     }
     const sc = ReadAloud.score(y, t);
     if (sc >= 0.5) {
      ((r.className = "ok"), (r.innerHTML = `✔ 唸得很好！正確率 ${Math.round(100 * sc)}%`), Music.sfx("right"));
      const f = micPass;
      return (micReset(!0), ($("#dlgRead").style.display = ""), ($("#dlgRead").className = "ok"), ($("#dlgRead").innerHTML = `✔ 唸得很好！正確率 ${Math.round(100 * sc)}%`), f && f());
     }
     ((r.className = "no"),
      (r.innerHTML = t ? `再唸一次喔：${esc(t)}　正確率 <b>${Math.round(100 * sc)}%</b>（要 50% 以上）` : "沒有聽到聲音，再按一次「🎤 唸一遍」，大聲一點唸。"),
      Music.sfx("wrong"));
    },
   );
  }
  function p() {
   $("#quiz").classList.remove("active");
   const [t, i, d] = e[a],
    f = d || {};
   (f.cine && "panel" !== f.cine.shot
    ? Stage.cine(f.cine, t, f.mood)
    : (f.bg || f.cast) && Stage.show(f.bg || null, f.cine ? null : f.cast),
    f.cine && "panel" === f.cine.shot && $("#stageBg .mgcap") && window.YG_TEACHER && ($("#stageBg .mgcap").dataset.shot = "🎬 漫畫分鏡"),
    Stage.shot(f.shot ? Object.assign({ who: t }, f) : f),
    f.fx && [].concat(f.fx).forEach(Stage.fx),
    f.music && Music.play(f.music, "explore"),
    f.motif && Music.motif(f.motif));
   const p = t.startsWith("myth:");
   (($("#dlgBox").className = p ? "myth" : "narr" === t ? "narr" : ""),
    ($("#dlgName").innerHTML =
     (p ? '<span class="mythtag">迷思</span>' : "") +
     esc(
      (function (t) {
       return "me" === t
        ? G.state.name || "我"
        : t && t.startsWith("myth:")
          ? MONSTERS[t.slice(5)].name
          : NAMES[t] || t;
      })(t),
     )));
   const h = p || "narr" === t ? null : t,
    m = $("#dlgPortrait"),
    u = $$("#stageCast > div"),
    g = u.find((e) => e.dataset.id === ("me" === t ? "me" : t) || (p && e.dataset.id === t.slice(5)));
   (u.forEach((t) => {
    (t.classList.toggle("speaking", t === g), t.classList.toggle("listen", !!g && t !== g));
   }),
    (g && !$("#stage").classList.contains("hidden") && !$("#stage").classList.contains("manga")) || f.shot || (f.cine && "panel" !== f.cine.shot && Stage.cineCut)
     ? ((m.innerHTML = ""), (m.style.visibility = "hidden"))
     : h && !f.noPortrait
       ? ((m.innerHTML = Art.portrait("me" === h ? "me" : h, f.mood || "normal", G.fullLook())),
         (m.className = f.right ? "right" : ""),
         (m.style.visibility = "visible"))
       : p
         ? ((m.innerHTML = Art.portrait(t.slice(5), f.mood || "normal", G.fullLook())), (m.className = ""), (m.style.visibility = "visible"))
         : ((m.innerHTML = ""), (m.style.visibility = "hidden")));
   const y = G.fillName(i),
    b = $("#dlgText");
   ((b.innerHTML = ""), s && clearInterval(s));
   const w = rubyText(y),
    k = a < r;
   r = Math.max(r, a);
   const M = $("#dlgNext");
   (M.setAttribute("aria-disabled", "true"), M.classList.remove("ready"), $("#dlgBox").classList.remove("ready"));
   let x = !1,
    v = !0,
    L = k,
    R = !Settings.readaloud || k || G.fastText || !!window.__labCheat || !ReadAloud.usable();
   const RT = k || G.fastText ? 0 : Settings.readaloud && ReadAloud.usable() && !window.__labCheat ? c(y) : readMs(y);
   const E = () => {
     (x && v && !R && e[a] && G.fillName(e[a][1]) === y && micReady(y, () => ((R = !0), E())));
     x &&
      v &&
      L &&
      R &&
      e[a] &&
      G.fillName(e[a][1]) === y &&
      (M.removeAttribute("aria-disabled"), M.classList.add("ready"), $("#dlgBox").classList.add("ready"));
    },
    T = () => {
     if (x) return;
     (s && (clearInterval(s), (s = null)), (b.innerHTML = w), (x = !0));
     // 文字全部出現後才開始計算閱讀時間
     (n && clearTimeout(n),
      (o = Date.now() + RT),
      (n = setTimeout(() => ((L = !0), E()), RT)),
      R && !k && RT >= 800 && readBar(RT),
      E());
    };
   (n && clearTimeout(n), (o = Date.now() + 864e5), micReset(R, 0, k));
   if (Settings.zhuyin || k || G.fastText) T();
   else {
    let t = 0;
    s = setInterval(() => {
     ((t += 1), (b.textContent = y.slice(0, t)), t % 2 && Music.sfx("tick"), t >= y.length && T());
    }, 21);
   }
   l = T;
   const S = "me" === t ? ("g" === G.state.look.gender ? "me_g" : "me_b") : p ? "myth" : VOICE_OF[t] || "npc";
   (Voice.stop(),
    ($("#dlgPrev").style.visibility = a > 0 ? "visible" : "hidden"),
    (M.textContent = a === e.length - 1 ? "繼續" : "下一步"));
  }
  function h() {
   if (!d)
    if (s) l && l();
    else {
     if ($("#dlgNext").getAttribute("aria-disabled") && !G.fastText) {
      const t = $("#dlgBox");
      return (t.classList.remove("nudge"), t.offsetWidth, void t.classList.add("nudge"));
     }
     (Music.sfx("click"),
      a < e.length - 1
       ? (a++, f())
       : (function () {
          (Voice.stop(), s && clearInterval(s));
          ((s = null),
           $("#dlg").classList.add("hidden"),
           $("#app").classList.remove("talking"),
           i && (G.state.seen[i] = 1));
          const e = t;
          ((t = null), e && e());
         })());
    }
  }
  let m = Promise.resolve();
  return {
   init: function () {
    (ReadAloud.init(), $("#dlgMic") && ($("#dlgMic").onclick = micClick));
    (($("#dlgNext").onclick = h),
     ($("#dlgPrev").onclick = () => {
      a > 0 && (a--, f());
     }),

     $("#dlgBox").addEventListener("click", (t) => {
      t.target.closest("button") || h();
     }),
     window.addEventListener("keydown", (e) => {
      !t || ("Enter" !== e.key && " " !== e.key && "z" !== e.key) || (e.preventDefault(), h());
     }));
   },
   play: function (s, o) {
    const n = m.then(
     () =>
      new Promise((n) => {
       ((i = s),
        (e = o),
        (a = 0),
        (r = 0),
        (t = n),
        $("#dlg").classList.remove("hidden"),
        $("#app").classList.add("talking"),
        Engine.pause(),
        f());
      }),
    );
    return ((m = n.catch(() => {})), n);
   },
   get open() {
    return !!t;
   },
  };
 })();
const QB = (() => {
  let t = [];
  function e(e) {
   return t.find((t) => t.id === e);
  }
  function a(e) {
   let a = t.filter((t) => t.c === e);
   return (a.length < 1 && (a = t.filter((t) => t.act === e.split(":")[0])), a);
  }
  function s() {
   const e = G.state.asked,
    a = {};
   return (
    t.forEach((t) => {
     a[t.fam] = (a[t.fam] || 0) + (e[t.id] || 0);
    }),
    (t) => 100 * a[t.fam] + (e[t.id] || 0)
   );
  }
  const o = (t) => t[Math.floor(Math.random() * t.length)];
  return {
   setBank: function (e) {
    t = e.concat(EXTRA_Q, LAB_Q, MORE_Q);
    const a = new Set();
    ((t = t.filter((t) => !a.has(t.id) && a.add(t.id))),
     t.forEach((t) => {
      ((t.c = t.c || conceptOf(t)),
       (t.fam = t.fam || t.id),
       EXP_FIX[t.id] && (t.exp = EXP_FIX[t.id]),
       /^R[123]$/.test(t.id) && (t.lab = "石油的旅程"));
     }));
   },
   byId: e,
   pick: function (n, i, r) {
    const l = r || [],
     c = s(),
     d = (t) => Math.min(...t.map(c)),
     f = new Set(l.map((t) => (e(t) || {}).fam));
    let p = a(n).filter((t) => !l.includes(t.id) && !f.has(t.fam));
    p.length || (p = a(n));
    const h = (n || "").split(":")[0] || CH_ACT[G.state.ch];
    let m = t.filter((t) => t.act === h && !l.includes(t.id) && !f.has(t.fam));
    (m.length || (m = t.filter((t) => t.act === CH_ACT[G.state.ch])), m.length || (m = t));
    const u = (t) => Math.floor(d(t) / 100);
    (!p.length || u(p) > u(m)) && (p = m.filter((t) => Math.floor(c(t) / 100) === u(m)));
    const g = u(p);
    if (((p = p.filter((t) => Math.floor(c(t) / 100) === g)), i)) {
     const t = p.filter((t) => t.lv === i);
     t.length >= 1 && (p = t);
    }
    const y = d(p);
    return ((p = p.filter((t) => c(t) === y)), o(p));
   },
   pickLab: function (e, a) {
    const n = a || [],
     i = s();
    let r = t.filter((t) => t.lab && t.act === e && !n.includes(t.id));
    if (!r.length) return null;
    const l = Math.min(...r.map(i));
    return ((r = r.filter((t) => i(t) === l)), o(r));
   },
   pool: a,
   reasonOptions: function (e) {
    if (!e.exp) return null;
    const a = shuffle(t.filter((t) => t.act === e.act && t.c !== e.c && t.exp && t.exp !== e.exp))
     .slice(0, 2)
     .map((t) => t.exp);
    return a.length < 2 ? null : shuffle([{ t: e.exp, ok: 1 }, ...a.map((t) => ({ t: t, ok: 0 }))]);
   },
   get all() {
    return t;
   },
  };
 })();
const QFIG = FIG;
const Quiz = (() => {
  const t = { 易: "基礎", 中: "進階", 難: "挑戰" };
  function e(t) {
   if ("tf" === t.t) return t.a ? t.q : t.exp ? t.exp : `「${t.q}」這句話是錯的。`;
   if (!["single", "multi"].includes(t.t))
    return String(QZ.answerText(t)).replace(/<br>/g, "；") + (t.exp ? `　（${t.exp}）` : "");
   return (
    `${String(t.q)
     .replace(/[（(][　 ]*[)）]/g, "＿＿")
     .replace(/[？?。]\s*$/, "")}？　答案：${"single" === t.t ? t.o[t.a] : t.a.map((e) => t.o[e]).join("、")}` +
    (t.exp ? `　（${t.exp}）` : "")
   );
  }
  let a = null;
  return {
   ask: function (s, o) {
    return (
     (o = o || {}),
     new Promise((n) => {
      a = () => {
       (Voice.stop(), $("#quiz").classList.remove("active", "inbattle"), n({ ok: !0, aborted: !0 }));
      };
      const i = $("#quizCard");
      ($("#quiz").classList.add("active"), $("#quiz").classList.toggle("inbattle", !!o.battle));
      const r = `${o.banner ? `<div class="qbanner">${o.banner}</div>` : ""}<div class="qhead"><span class="tag">${esc(o.title || "知識挑戰")}</span>${s.lab ? `<span class="tag">🧪 ${esc(s.lab)}</span>` : ""}<span class="tag">活動 ${esc(s.act)}</span><span class="tag">${t[s.lv] || "基礎"}</span><span class="sp"></span><button class="btn small ghostbtn" id="qSay">🔊 唸題目</button></div>`;
      let l = "multi" === s.t ? new Set() : null,
       c = null,
       d =
        (s.pass ? `<div class="qpass">📖 ${rubyText(s.pass)}</div>` : "") +
        `<div class="qtext">${rubyText(s.q)}</div>` +
        (s.fig && QFIG[s.fig]
         ? `<div class="qimgw"><div class="qimg qfig">${QFIG[s.fig]()}</div><div class="muted" style="font-size:.8em">🔍 點圖可以放大</div></div>`
         : "");
      if (QZ.TYPE_NAME[s.t] && !["tf", "single", "multi"].includes(s.t))
       i.innerHTML = r + (s.pass ? `<div class="qpass">📖 ${rubyText(s.pass)}</div>` : "") + '<div class="qz" id="qzBox"></div><div id="qFb"></div>';
      else {
       "tf" === s.t
        ? (d +=
           '<div class="row"><button class="btn qopt" data-v="1" style="flex:1;text-align:center">○ 對</button><button class="btn qopt" data-v="0" style="flex:1;text-align:center">╳ 錯</button></div>')
        : ((c = shuffle(s.o.map((t, e) => e))),
          (d += c.map((t) => `<button class="btn qopt" data-v="${t}">${rubyText(s.o[t])}</button>`).join("")),
          "multi" === s.t &&
           (d +=
            '<div class="muted">可以選很多個，每一個都要判斷。</div><button class="btn blue" id="qSubmit" style="margin-top:8px">送出答案</button>'));
       i.innerHTML = r + d + '<div id="qFb"></div>';
      }
      const f = () =>
       Voice.say(
        s.q + ("tf" === s.t || !c ? "" : "。" + (c || []).map((t, e) => "選項" + (e + 1) + "，" + s.o[t]).join("。")),
        "narr",
       );
      (($("#qSay").onclick = f), o.autoRead && f());
      const p = (t, e) => {
        if (
         ($$(".qopt", i).forEach((t) => {
          t.disabled = !0;
         }),
         "tf" !== s.t
          ? $$(".qopt", i).forEach((t) => {
             const a = Number(t.dataset.v);
             ("single" === s.t ? a === s.a : s.a.includes(a))
              ? t.classList.add("right")
              : ("single" === s.t ? a === e : e.has(a)) && t.classList.add("wrong");
            })
          : $$(".qopt", i).forEach((t) => {
             ("1" === t.dataset.v) === s.a ? t.classList.add("right") : t.classList.add("wrong");
            }),
         t && o.reason)
        ) {
         const t = QB.reasonOptions(s);
         if (t)
          return (function (t, e, a) {
           const s = $("#qFb");
           ((s.innerHTML = `<div class="feedback ok"><b>答對了！再想一想：為什麼？</b>${e.map((t, e) => `<button class="btn qopt rsn" data-i="${e}">${rubyText(t.t)}</button>`).join("")}</div>`),
            $$(".rsn", s).forEach((t) => {
             t.onclick = () => {
              const o = e[Number(t.dataset.i)];
              ($$(".rsn", s).forEach((a, s) => {
               ((a.disabled = !0), e[s].ok ? a.classList.add("right") : a === t && a.classList.add("wrong"));
              }),
               setTimeout(() => a(!!o.ok), 700));
             };
            }));
          })(0, t, (t) => h(t, e, !0));
        }
        h(t, e);
       },
       h = (t, i, r) => {
        Music.sfx(t ? "right" : "wrong");
        const l = $("#qFb"),
         c = e(s);
        let d = t
         ? `<div class="feedback ok"><div class="correctfirst">✔ 答對了！${r ? "理由也選對了。" : ""}</div><div>正確觀念：${rubyText(c)}</div></div>`
         : `<div class="feedback no"><div class="correctfirst">正確觀念：${rubyText(c)}</div>${"tf" !== s.t || s.a ? "" : `<div class="mythline">${esc(s.q)}</div>`}<div class="muted">這題會變成「迷思殘影」，之後會再出現兩次幫你複習。</div></div>`;
        (o.noFeedback && (d = ""),
         (l.innerHTML =
          d +
          '<div class="row" style="margin-top:10px"><span class="sp"></span><button class="btn" id="qGo">繼續</button></div>'),
         o.noFeedback ||
          !Settings.voice ||
          (t && o.quick) ||
          Voice.say((t ? "答對了。" : "") + "正確觀念：" + c, "narr"));
        let f = !1;
        const p = () => {
         f ||
          ((f = !0),
          (a = null),
          Voice.stop(),
          $("#quiz").classList.remove("active", "inbattle", "stamp"),
          G.recordAnswer(s, t, o.ctx || "battle"),
          n({ ok: t }));
        };
        (($("#qGo").onclick = p),
         t &&
          o.quick &&
          (($("#qGo").textContent = "繼續 ▶"),
          o.battle && $("#quiz").classList.add("stamp"),
          setTimeout(p, G.fastText ? 60 : 850)));
       };
      window.__labCheat && setTimeout(() => p(!0, "multi" === s.t ? new Set(s.a) : "single" === s.t ? s.a : null), 40);
      QZ.TYPE_NAME[s.t] && !["tf", "single", "multi"].includes(s.t)
       ? window.__labCheat || QZ.render($("#qzBox"), s, (r) => p(!!r.ok, null), QB.all)
       : "tf" === s.t
       ? $$(".qopt", i).forEach((t) => {
          t.onclick = () => p(("1" === t.dataset.v) === s.a, null);
         })
       : "single" === s.t
         ? $$(".qopt", i).forEach((t) => {
            t.onclick = () => {
             const e = Number(t.dataset.v);
             p(e === s.a, e);
            };
           })
         : ($$(".qopt", i).forEach((t) => {
            t.onclick = () => {
             const e = Number(t.dataset.v);
             (l.has(e) ? l.delete(e) : l.add(e), t.classList.toggle("on"), Music.sfx("click"));
            };
           }),
           ($("#qSubmit").onclick = () => {
            if (!l.size) return toast("請至少選一個");
            const t = l.size === s.a.length && s.a.every((t) => l.has(t));
            ($("#qSubmit").remove(), p(t, l));
           }));
     })
    );
   },
   negotiate: function (t) {
    const e = MONSTERS[t],
     a = e.myth;
    return new Promise((t) => {
     const s = $("#quizCard");
     ($("#quiz").classList.add("active"), $("#quiz").classList.toggle("inbattle", !!Battle.active));
     const o = shuffle([
      { t: a.right, ok: 1 },
      { t: a.claim, ok: 0 },
      { t: a.alt, ok: 0 },
     ]);
     function n(s) {
      const o = document.createElement("div");
      ((o.innerHTML = `<div class="feedback ${s ? "ok" : "no"} chain"><div class="ch1"><span class="tag">現象</span>${rubyText(a.obs)}</div><div class="arrow">↓</div><div class="ch2"><span class="tag">原因</span>${rubyText(a.cause)}</div><div class="arrow">↓</div><div class="correctfirst"><span class="tag">正確觀念</span>${rubyText(a.right)}</div><div class="mythline">${esc(a.claim)}</div>${s ? `<div class="lvup">${esc(e.name)} 被說服了！</div>` : '<div class="muted">交涉失敗，牠不服氣地衝過來了！看清楚現象和原因，再試一次。</div>'}</div><div class="row" style="margin-top:8px"><span class="sp"></span><button class="btn" id="ngGo">繼續</button></div>`),
       $("#quizCard").appendChild(o),
       o.scrollIntoView({ block: "nearest" }),
       Settings.voice && Voice.say("現象：" + a.obs + "。原因：" + a.cause + "。所以，" + a.right, "narr"),
       ($("#ngGo").onclick = () => {
        (Voice.stop(), $("#quiz").classList.remove("active", "inbattle"), G.recordConcept(e.c, s), t(s));
       }));
     }
     ((s.innerHTML = `<div class="qhead"><span class="tag">交涉</span><span class="tag">${esc(e.name)}</span><span class="sp"></span><button class="btn small ghostbtn" id="ngSay">🔊</button></div>\n        <div class="row" style="align-items:flex-start"><div style="width:100px">${Art.monster(e.art)}</div><div class="col" style="flex:1">\n        <div class="feedback mythbox"><span class="mythtag">迷思</span>${rubyText(a.claim)}</div>\n        <div class="obsbox"><b>🔍 先看看這個現象</b><div>${rubyText(a.obs)}</div></div>\n        <b>① 從這個現象，可以知道哪一個說法才正確？</b>${o.map((t, e) => `<button class="btn qopt s1" data-i="${e}">${rubyText(t.t)}</button>`).join("")}</div></div><div id="ngFb"></div>`),
      ($("#ngSay").onclick = () => Voice.say("迷思怪說：" + a.claim + "。先看看這個現象：" + a.obs, "narr")),
      Settings.voice && Voice.say("先看看這個現象：" + a.obs, "narr"),
      $$(".s1", s).forEach((t) => {
       t.onclick = () => {
        const i = o[Number(t.dataset.i)];
        if (
         ($$(".s1", s).forEach((e, a) => {
          ((e.disabled = !0), o[a].ok ? e.classList.add("right") : e === t && e.classList.add("wrong"));
         }),
         !i.ok)
        )
         return (Music.sfx("wrong"), n(!1));
        (Music.sfx("right"),
         $$(".s1", s).forEach((t, e) => {
          o[e].ok || (t.style.display = "none");
         }));
        const r = shuffle([{ t: a.cause, ok: 1 }, ...a.wrongs.map((t) => ({ t: t, ok: 0 }))]);
        (($("#ngFb").innerHTML =
         `<div class="feedback ok"><b>② ${esc(e.name)}：「那你說，為什麼會這樣？」</b><div class="muted">選出造成這個現象的原因。</div>${r.map((t, e) => `<button class="btn qopt s2" data-i="${e}">${rubyText(t.t)}</button>`).join("")}</div>`),
         setTimeout(() => $("#ngFb").scrollIntoView({ block: "start", behavior: "smooth" }), 60),
         $$(".s2", s).forEach((t) => {
          t.onclick = () => {
           const e = r[Number(t.dataset.i)];
           ($$(".s2", s).forEach((e, a) => {
            ((e.disabled = !0), r[a].ok ? e.classList.add("right") : e === t && e.classList.add("wrong"));
           }),
            Music.sfx(e.ok ? "right" : "wrong"),
            n(!!e.ok));
          };
         }));
       };
      }));
    });
   },
   correctText: e,
   abort: function () {
    const t = a;
    ((a = null), t && t());
   },
  };
 })();
const Review = (() => {
  function t(t, e) {
   const a = Math.floor(t / 1e4),
    s = Math.floor(t / 100) % 100,
    o = new Date(a, s - 1, (t % 100) + e);
   return 1e4 * o.getFullYear() + 100 * (o.getMonth() + 1) + o.getDate();
  }
  return {
   wrong: function (t) {
    const e = G.state.mistakes,
     a = e[t.id] || { c: t.c, n: 0, stage: 0, due: 0 };
    (a.n++, (a.stage = 0), (a.due = 0), (e[t.id] = a));
   },
   first: async function (e) {
    if (!(e = e.filter((t) => G.state.mistakes[t] && 0 === G.state.mistakes[t].stage)).length) return;
    const a = e.map((t) => QB.byId(t)).filter(Boolean);
    await new Promise((t) => {
     (Panel.open(
      `<h2>📒 歲時筆記</h2><p>先看正確觀念，再重新挑戰剛剛答錯的題目（第 1 次複習）。</p>${a.map((t) => `<div class="note"><b>${esc(CONCEPT_NAMES[t.c] || t.c)}</b><br>正確觀念：${rubyText(Quiz.correctText(t))}</div>`).join("")}<div class="row"><span class="sp"></span><button class="btn" id="rvGo">開始複習</button></div>`,
     ),
      ($("#rvGo").onclick = () => {
       (Panel.close(), t());
      }));
    });
    for (const e of a) {
     const a = await Quiz.ask(e, { title: "殘影重現・第 1 次複習", ctx: "review1" }),
      s = G.state.mistakes[e.id];
     a.ok
      ? ((s.stage = 1), (s.due = t(todayKey(), 1)), toast("殘影變淡了！明天以後會再出現一次。"))
      : (s.n++, toast("別擔心，下次戰鬥結束後再試一次。"));
    }
    G.updateHud();
   },
   second: async function (t) {
    const e = G.state.mistakes[t];
    if (!e) return !0;
    const a = QB.byId(t),
     s = QB.pool(e.c).filter((e) => e.id !== t && !G.state.mistakes[e.id]),
     o = s.length ? s[Math.floor(Math.random() * s.length)] : a,
     n = await Quiz.ask(o, { title: "殘影再臨・第 2 次複習", reason: !0, ctx: "review2" });
    return (
     n.ok
      ? ((e.stage = 2), toast("迷思殘影消散了！這個觀念你真的學會了。"))
      : ((e.stage = 0), e.n++, o.id !== t && Review.wrong(o)),
     G.updateHud(),
     n.ok
    );
   },
   pending0: function () {
    return Object.keys(G.state.mistakes).filter((t) => 0 === G.state.mistakes[t].stage);
   },
   due1: function () {
    const t = todayKey();
    return Object.keys(G.state.mistakes).filter((e) => {
     const a = G.state.mistakes[e];
     return 1 === a.stage && a.due <= t;
    });
   },
   addDays: t,
  };
 })();
document.addEventListener(
 "click",
 (t) => {
  const e = t.target && t.target.closest && t.target.closest(".qimg");
  e && (t.stopPropagation(), e.classList.toggle("zoom"));
 },
 !0,
);


// ==== ui/13_lab.js ====
const Lab = (() => {
 function t(t) {
  const e = $("#quizCard");
  return ((e.innerHTML = t), $("#quiz").classList.add("active"), e);
 }
 function e() {
  $("#quiz").classList.remove("active");
 }
 let a = null;
 function s(s, o, n) {
  return (
   (n = n || {}),
   new Promise((i) => {
    a = () => {
     (Voice.stop(), e(), i({ ok: !0, aborted: !0 }));
    };
    const r = n.keep ? o : shuffle(o),
     l = t(
      `<div class="qhead"><span class="tag">${esc(n.tag || "實驗")}</span>${n.step ? `<span class="tag">${esc(n.step)}</span>` : ""}<span class="sp"></span><button class="btn small ghostbtn" id="lbSay">🔊</button></div>\n        <div class="qtext">${rubyText(s)}</div>${n.svg || ""}<div class="${r.some((t) => t.svg) ? "row" : ""}">${r.map((t, e) => `<button class="btn qopt lb" data-i="${e}" ${window.__labCheat && t.ok ? 'data-ok="1"' : ""} ${t.svg ? 'style="flex:1;text-align:center"' : ""}>${t.svg || ""}${rubyText(t.t)}</button>`).join("")}</div><div id="lbFb"></div>`,
     );
    (($("#lbSay").onclick = () => Voice.say(s, "narr")),
     !1 !== n.read && Voice.say(s, "narr"),
     $$(".lb", l).forEach((t) => {
      t.onclick = () => {
       const e = r[Number(t.dataset.i)];
       if (n.anyOk)
        return (
         Music.sfx("click"),
         $$(".lb", l).forEach((t) => {
          t.disabled = !0;
         }),
         t.classList.add("on"),
         Voice.stop(),
         setTimeout(() => i({ ok: !0, pick: e }), 250)
        );
       if ((Music.sfx(e.ok ? "right" : "wrong"), n.retry && !e.ok)) {
        $$(".lb", l).forEach((e) => {
         ((e.disabled = !0), e === t && e.classList.add("wrong"));
        });
        const a =
         "實驗失敗了！" +
         (n.hint || "再看一次實驗的現象，想一想原因。") +
         "這次的結果不會寫進歲時筆記，實驗要從頭再做一次。";
        return (
         ($("#lbFb").innerHTML =
          `<div class="feedback no">✘ ${rubyText(a)}</div><div class="row" style="margin-top:8px"><span class="sp"></span><button class="btn" id="lbGo">🔁 重新做實驗</button></div>`),
         Voice.say(a, "narr"),
         void ($("#lbGo").onclick = () => {
          (Voice.stop(), i({ ok: !1, pick: e }));
         })
        );
       }
       ($$(".lb", l).forEach((e, a) => {
        ((e.disabled = !0), r[a].ok ? e.classList.add("right") : e === t && e.classList.add("wrong"));
       }),
        ($("#lbFb").innerHTML =
         `<div class="feedback ${e.ok ? "ok" : "no"}">${e.ok ? "✔ " : ""}${rubyText(n.explain || "")}</div><div class="row" style="margin-top:8px"><span class="sp"></span><button class="btn" id="lbGo">繼續</button></div>`),
        n.explain && Voice.say(n.explain, "narr"),
        ($("#lbGo").onclick = () => {
         (Voice.stop(), i({ ok: !!e.ok, pick: e }));
        }));
      };
     }));
   })
  );
 }
 function o(e, a, s) {
  return new Promise((o) => {
   (t(
    `<div class="qtext">${rubyText(e)}</div><div class="pz">${a}</div><div class="row"><span class="sp"></span><button class="btn" id="lbGo">${s || "繼續"}</button></div>`,
   ),
    Voice.say(e, "narr"),
    ($("#lbGo").onclick = () => {
     (Voice.stop(), o());
    }));
  });
 }
 function n(t) {
  (G.state.notes.includes(t) || G.state.notes.push(t), toast("📒 實驗成功，寫進歲時筆記"));
 }
 async function i(t) {
  for (let e = 1; ; e++) {
   const a = await t(e);
   if ("abort" === a) return !1;
   if (a) return !0;
  }
 }
 const r = (t) => Object.assign({ retry: !0 }, t),
  l = (t) => (t.aborted ? "abort" : !!t.ok);
 // ===== 社會科「實驗室」：預測 → 觀察（動手分類／排序）→ 解釋 → 換個條件 =====
 const LABDEF = {
  faithLab: { title: "信仰小研究所", who: "pastor", kind: "sort", c: "3-1:respect",
   ask: "廣場上散落著各種信仰活動的卡片。先猜猜看：它們可以怎麼分類？",
   predict: ["照「在哪裡進行」分", "照「誰發明的」分", "照「顏色」分"], predictRight: 0,
   bins: ["廟宇", "教堂、教會", "原住民族部落"],
   items: [["拜土地公祈求豐收", 0], ["媽祖遶境", 0], ["做禮拜、唱詩歌", 1], ["禱告祈求家人平安", 1], ["排灣族五年祭", 2], ["鄒族戰祭", 2], ["泰雅族遵守祖訓", 2], ["點光明燈", 0]],
   why: "分完以後，三邊的人大多在祈求什麼？", whyOpts: [["平安、豐收、家人健康", 1], ["比誰的聲音大", 0], ["讓別人改信自己的宗教", 0]],
   explain: "不同的信仰有不同的場所和活動，但大多都是希望家人平安、人心安定。尊重彼此，才能好好相處。",
   note: "信仰小研究所：不同信仰的場所和活動不同，祈求的大多是平安與豐收，要互相尊重。" },
  streetLab: { title: "老街時光機", who: "cloth", kind: "order", c: "3-2:form",
   ask: "把老街的照片照時間排好。先猜猜看：老街大多是怎麼發展起來的？",
   predict: ["先有人潮和交易，才慢慢形成老街", "政府一次蓋好整條街", "先蓋大樓，後來變成老街"], predictRight: 0,
   items: ["廟口或港口附近人潮聚集", "攤販和市集出現", "蓋起店鋪街屋，形成商店街", "交通改變，部分老街沒落", "整修保存，成為觀光景點"],
   why: "老街為什麼常在廟口或港口附近？", whyOpts: [["那裡人潮多、交通方便，容易形成市集", 1], ["那裡的地比較便宜", 0], ["政府規定只能蓋在那裡", 0]],
   explain: "老街常在交通便利、人潮聚集的地方（像廟口、港口）發展起來。後來交通改變，有的老街沒落，經過整修保存，又成為家鄉的文化特色。",
   note: "老街時光機：人潮聚集→市集→商店街→交通改變而沒落→整修保存、活化。" },
  fieldLab: { title: "晨昏觀測站", who: "oldfarmer", kind: "sort", c: "4-1:solar",
   ask: "把這些生活作息分到「傳統」和「現代」。先猜猜看：兩者最大的差別是什麼？",
   predict: ["依照的時間（自然、農曆／陽曆、工作時間）不同", "傳統的人比較懶", "現代人不用睡覺"], predictRight: 0,
   bins: ["傳統作息", "現代作息"],
   items: [["日出而作，日入而息", 0], ["翻農民曆決定插秧的日子", 0], ["布農族看木刻畫曆安排祭典", 0], ["週休二日去旅行", 1], ["夜班工作，白天睡覺", 1], ["看陽曆行事曆安排開學", 1], ["依季節收割稻米", 0], ["便利商店 24 小時營業", 1]],
   why: "現代作息和傳統作息最大的不同是什麼？", whyOpts: [["現代多依陽曆和工作時間安排，生活更多元", 1], ["現代人不需要休息", 0], ["傳統作息完全不看季節", 0]],
   explain: "傳統作息依照自然變化、農曆或族群自己的曆法；現代作息多依陽曆和工作時間，生活方式更多元。",
   note: "晨昏觀測站：傳統作息配合自然與農曆；現代作息依陽曆、星期與工作時間。" },
  festLab: { title: "節慶時間輪", who: "keeper", kind: "order", c: "4-2:han",
   ask: "把漢人的傳統節慶照農曆時間排成一輪。先猜猜看：節慶為什麼大多照農曆？",
   predict: ["因為以前的生活和農事配合農曆", "因為農曆比較好記", "因為陽曆是最近才有的"], predictRight: 0,
   items: ["春節（一月一日）", "元宵節（一月十五日）", "端午節（五月五日）", "中元節（七月十五日）", "中秋節（八月十五日）", "除夕（十二月最後一天）"],
   why: "哪一個傳統節日不是照農曆日期過的？", whyOpts: [["清明節，配合國曆四月初", 1], ["端午節", 0], ["中秋節", 0]],
   explain: "漢人的傳統生活依照農曆安排農事，節慶也配合農曆，常在農閒時舉辦。清明節則是配合陽曆日期。",
   note: "節慶時間輪：春節→元宵→端午→中元→中秋→除夕（農曆）；清明節配合國曆。" },
  dayLab: { title: "節日分類館", who: "teacher", kind: "sort", c: "4-3:life",
   ask: "把現代的節日放進正確的分類。先猜猜看：現代節日可以怎麼分？",
   predict: ["依照節日的意義或對象分類", "依照放不放假分", "依照好不好玩分"], predictRight: 0,
   bins: ["國家紀念", "人生階段", "職業", "文化與宗教"],
   items: [["開國紀念日", 0], ["和平紀念日", 0], ["兒童節", 1], ["母親節", 1], ["教師節", 2], ["警察節", 2], ["耶誕節", 3], ["潑水節", 3]],
   why: "現代的節日大多依照哪一種曆法安排？", whyOpts: [["陽曆（國曆），所以日期每年固定", 1], ["農曆", 0], ["木刻畫曆", 0]],
   explain: "現代節日多依陽曆，有和國家歷史有關的、人生階段的、各行各業的，也有受不同文化影響的節日。",
   note: "節日分類館：現代節日依陽曆，分為國家紀念、人生階段、職業、文化與宗教。" },
 };
 function sortUI(d) {
  return new Promise((done) => {
   const items = shuffle(d.items.map((x, i) => i));
   const sel = {};
   const el = t(`<div class="qhead"><span class="tag">🧪 ${esc(d.title)}</span><span class="tag">觀察・動手分類</span></div><div class="qtext">${rubyText("點每一張卡片下面的分類，把它放進正確的籃子。")}</div><div class="lsort">${items
    .map((k) => `<div class="mrow" data-k="${k}"><div class="ml">${esc(d.items[k][0])}</div><div class="mr">${d.bins.map((b, j) => `<button class="mchip" data-j="${j}">${esc(b)}</button>`).join("")}</div></div>`)
    .join("")}</div><div id="lbFb"></div><div class="row"><span class="sp"></span><button class="btn blue" id="lbOk">分好了</button></div>`);
   $$(".mrow", el).forEach((row) =>
    $$(".mchip", row).forEach((b) => {
     b.onclick = () => {
      sel[row.dataset.k] = Number(b.dataset.j);
      $$(".mchip", row).forEach((x) => x.classList.toggle("on", x === b));
      Music.sfx("click");
     };
    }),
   );
   window.__labCheat && items.forEach((k) => (sel[k] = d.items[k][1]));
   $("#lbOk").onclick = () => {
    if (Object.keys(sel).length < items.length) return toast("還有卡片沒分好喔");
    const wrong = items.filter((k) => sel[k] !== d.items[k][1]);
    $$(".mrow", el).forEach((row) => row.classList.add(sel[row.dataset.k] === d.items[row.dataset.k][1] ? "right" : "wrong"));
    $("#lbOk").remove();
    done(!wrong.length);
   };
  });
 }
 function orderUI(d) {
  return new Promise((done) => {
   const idx = shuffle(d.items.map((x, i) => i)),
    seq = [];
   const el = t(`<div class="qhead"><span class="tag">🧪 ${esc(d.title)}</span><span class="tag">觀察・動手排序</span></div><div class="qtext">${rubyText("依照時間先後，一張一張點下去。")}</div><div class="olist">${idx
    .map((k) => `<button class="btn qopt ord" data-k="${k}"><span class="num"></span>${esc(d.items[k])}</button>`)
    .join("")}</div><div id="lbFb"></div><div class="row"><button class="btn ghostbtn" id="lbRe">重排</button><span class="sp"></span><button class="btn blue" id="lbOk">排好了</button></div>`);
   const draw = () => $$(".ord", el).forEach((b) => {
    const p = seq.indexOf(Number(b.dataset.k));
    b.querySelector(".num").textContent = p < 0 ? "" : p + 1 + "　";
    b.classList.toggle("on", p >= 0);
   });
   $$(".ord", el).forEach((b) => {
    b.onclick = () => {
     const k = Number(b.dataset.k);
     seq.includes(k) || (seq.push(k), Music.sfx("click"), draw());
    };
   });
   $("#lbRe").onclick = () => {
    seq.length = 0;
    draw();
   };
   window.__labCheat && idx.forEach((k, i) => (seq[i] = i));
   $("#lbOk").onclick = () => {
    if (seq.length < idx.length) return toast("還沒排完喔");
    const ok = seq.every((k, i) => k === i);
    $$(".ord", el).forEach((b) => {
     const k = Number(b.dataset.k);
     b.classList.add(seq.indexOf(k) === k ? "right" : "wrong");
    });
    $("#lbOk").remove();
    $("#lbRe").remove();
    done(ok);
   };
  });
 }
 async function runLab(key) {
  const d = LABDEF[key];
  await Dialog.play("lab_" + key + "0", [[d.who, d.ask, { mood: "happy" }]]);
  await s("【預測】" + d.ask.replace(/^.*?。/, ""), d.predict.map((x, i) => ({ t: x, ok: i === d.predictRight })), { tag: d.title, step: "預測", anyOk: !0, keep: !0 });
  const ok = await i(async (round) => {
   const good = await ("sort" === d.kind ? sortUI(d) : orderUI(d));
   if (!good) {
    $("#lbFb").innerHTML = `<div class="feedback no">✘ ${rubyText("實驗失敗了！有幾張放錯了。再看一次卡片上的內容，想一想它屬於哪裡。這次的結果不會寫進歲時筆記，要從頭再做一次。")}</div><div class="row" style="margin-top:8px"><span class="sp"></span><button class="btn" id="lbGo">🔁 重新做</button></div>`;
    Music.sfx("wrong");
    G.recordConcept(d.c, !1);
    return await new Promise((res) => {
     $("#lbGo").onclick = () => res(!1);
    });
   }
   Music.sfx("right");
   const w = await s("【解釋】" + d.why, d.whyOpts.map(([x, k]) => ({ t: x, ok: !!k })), r({ tag: d.title, step: "解釋", explain: d.explain }));
   if (w.aborted) return "abort";
   G.recordConcept(d.c, !!w.ok);
   return !!w.ok;
  });
  e();
  if (!ok) return !1;
  n(d.note);
  G.state.gold += 20;
  G.gainExp(30);
  toast("🧪 實驗成功！得到 20 銅錢、30 經驗值");
  return !0;
 }
 const API = {
  choice: s,
  show: o,
  close: e,
  untilOk: i,
  DEF: LABDEF,
  abort: function () {
   const t = a;
   ((a = null), t && t());
  },
 };
 Object.keys(LABDEF).forEach((k) => (API[k] = () => runLab(k)));
 return API;
})();


// ==== battle/15_battle.js ====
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
    : `（用「${ELEM[el]}」屬性的攻擊或技能清掉${r(e.md)}；也可以撐到牠剩一半體力，答對「關鍵推理」）`;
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
   let l = i.atk * s * (t.buff.atk > 0 ? 1.3 : 1) - 0.5 * r.def * (r.fuel && a.fuel > 0 ? 1.5 : 1);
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
  async function q(e, s, o, n, i) {
   const r = t.foes[e],
    l = "miss" !== o && "resist" !== o && s > 0 && Math.random() < (!0 === n ? 0.2 : !1 === n ? 0.04 : 0.1);
   (l && (s = Math.round(1.6 * s)),
    (r.hp = Math.max(0, r.hp - s)),
    Music.sfx(l || "weak" === o ? "weak" : "resist" === o || "miss" === o ? "null" : "hit"),
    l && Music.sfx("crit"),
    Engine.renderer && Battle3D.foeHit(e, l ? "crit" : o, i || "phys"));
   const d = 1.15 * (1 + Math.min(0.3, (s / r.max) * 1.2)) * (l ? 1.75 : "weak" === o ? 1.25 : 1);
   (k(
    e,
    "miss" === o ? "MISS" : "−" + s,
    (l ? "crithit " : "weak" === o ? "weakhit " : "resist" === o || "miss" === o ? "null " : "") +
     (!0 === n ? "good" : !1 === n ? "bad" : ""),
    "miss" === o ? 1.1 : d,
   ),
    l ? (k(e, "會心一擊！", "tagpop crittag"), b("💥 會心一擊！傷害大增！")) : "weak" === o && k(e, "WEAK!", "tagpop"),
    (G.state.dex[r.id] = G.state.dex[r.id] || "seen"),
    c(),
    r.md.boss && BOSS_PHASE[r.id] && !t.phased && r.hp > 0 && r.hp <= r.max / 2 && ((t.phased = !0), (t.phaseCue = r)),
    r.md.boss && !r.rage && !t.rageCue && r.hp > 0 && r.hp <= r.max * B && (t.rageCue = r),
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
       ((a.hp = Math.min(e.hp, a.hp + s)), Engine.renderer && Battle3D.heal(t, r.k));
      }),
      g(m(e, r.k), t.length > 1),
      Engine.renderer && Battle3D.active && Battle3D.focus(e, 4),
      c(),
      t.forEach((t) => M(t, "+回復", "heal")),
      Music.sfx("heal"),
      b(`${l} 使用 ${m(e, r.k)}。`),
      await a(900),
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
  const D = 2,
   B = 0.3,
   z = (t) => (t.md.boss ? 1.3 * (t.rage ? 1.3 : 1) : 1);
  async function A() {
   const s = t && t.rageCue;
   !s ||
    s.dead ||
    t.over ||
    ((t.rageCue = null),
    (s.rage = !0),
    (s.md.cd = 1),
    (s.cd = Math.min(null == s.cd ? 1 : s.cd, 1)),
    y(!0),
    e().classList.add("rage"),
    Music.sfx("charge"),
    g("狂暴化", !1, !0),
    b(`💢 ${s.md.name} 狂暴化了！身體發出可怕的紅光……`),
    c(),
    Engine.renderer && Battle3D.enrage ? await Battle3D.enrage(s.i) : await a(900),
    Music.sfx("crit"),
    b(`💢 ${s.md.name}：冷卻縮短（每次行動後就出手）、行動次數增加、攻擊力上升！快用弱點一口氣打倒牠！`),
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
    const t = Math.round(0.04 * e.max * e.fuel);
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
       await q(e.i, Math.round(0.15 * e.max), "weak", !0),
       b("弱點完全暴露了！牠的抵抗消失了！"))
     : ((e.md.atk = Math.round(1.15 * e.md.atk)),
       b(e.md.name + " 暴怒了！攻擊力上升……記住剛才的解析，用對的方法對付牠！"),
       await a(1200)),
    Music.play(t.opt.music || G.mapMusic(), "boss"),
    c());
  }
  async function F(a) {
   if (!t || t.over) return;
   t.over = !0;
   const s = t.opt,
    o = [...new Set(t.wrong)].slice(-4);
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
     (e().innerHTML = `<div class="b-result"><div class="win result"><h2>全員倒下了……</h2><p>沒關係，可以馬上重新挑戰。${s.boss ? "<br>提示：" + esc((BOSS_INFO[t.foes[0].id] ? BOSS_INFO[t.foes[0].id].trait + " 去商店準備：" + BOSS_INFO[t.foes[0].id].atk.label + "；" + BOSS_INFO[t.foes[0].id].def.label + "。" : "") || s.tip || "先找出首領的弱點，用對的觀念攻擊。") : ""}</p><div class="row"><span class="sp"></span><button class="mi" id="bDone">重新振作 ▶</button></div></div></div>`),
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
        (Battle3D.setup({ foes: o, boss: s.boss }), (Battle3D.onFrame = p), Transition.battleOut(!!s.boss)),
       Music.play(s.music || G.mapMusic(), s.boss ? "boss" : "battle"),
       c(),
       (async function () {
        const e = [...new Set(t.foes.map((t) => t.md.name))].join("、");
        (b((t.opt.boss ? "👑 " : "") + e + " 出現了！"), await a(900));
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


// ==== story/15a_lines.js ====
// ===== 劇情台詞（依小說《歲時群島：靜止的四時鐘》與逐句漫畫分鏡改編，第三人稱旁白：主角沈知時）=====
const SL = {"pro": [["narr", "【序章　靜止的一秒】　好雨知時節，當春乃發生。——杜甫", {"bg": "black", "music": "title"}], ["narr", "文化週的前一天，學校圖書館裡有十七個時鐘。"], ["narr", "知時數過。牆上一個，櫃臺一個，借書機螢幕角落一個，還有老師們捐來布置「世界的時間」展區的十四個小鐘。", {"bg": "library"}], ["narr", "各自掛著紙牌：東京、開羅、利馬、雷克雅維克。秒針此起彼落，像一群沒有排好隊的鞋子，在安靜的午後喀嗒喀嗒地走。"], ["narr", "她的工作是幫班上找一本「最有年紀的書」，放在文化週的展覽桌上。"], ["librarian", "舊的都在那裡，灰塵自己挑。"], ["narr", "管理員阿姨指了指最裡面那排沒人去的書架。知時就在那裡找到它。"], ["narr", "一本紅色封面的農民曆，邊角磨得發白，像被很多隻手摸過。封面印著一座知時不認識的塔，塔頂有一面大鐘。"], ["narr", "鐘面不是一圈數字，而是三圈：最外圈畫著山、雨、小米和飛魚；中間一圈寫著正月、二月、三月；最裡面一圈是知時熟悉的一到十二。"], ["narr", "她翻開第一頁。紙張發出一聲很輕的嘆息。"], ["narr", "然後，所有的鐘都停了。", {"fx": ["grey"]}], ["narr", "不是慢下來，是停住。十七根秒針同時卡在同一個位置，像一句話說到一半被人摀住嘴。"], ["narr", "窗外的風停在半空，一片榕樹葉懸在玻璃外面，一動也不動。管理員阿姨抬起的手停在鍵盤上方。"], ["narr", "連飲水機裡正要冒出來的氣泡，都凝成一顆透明的珠子。"], ["narr", "只有知時還能動。"], ["narr", "她聽見自己的心跳，咚，咚，咚，在這個沒有時間的房間裡大得嚇人。"], ["narr", "農民曆在她手中慢慢變熱，書頁一張一張自己翻動，最後停在一張空白的頁面。頁首印著四個字：歲時圖鑑。"], ["narr", "底下畫著十六個空格，每一格都是一片碎掉的鐘面。"], ["voice", "找到妳了。"], ["narr", "聲音從書裡傳來，沙沙的，像風吹過曬穀場。"], ["voice", "拜託，四時鐘停了。再不轉，大家會忘記自己為什麼要過日子。"], ["me", "你是誰？"], ["narr", "書頁翻起一陣光。光裡有雨的味道，有香火，有剛蒸好的糯米，有海。", {"fx": ["flash"]}], ["narr", "知時還來不及放手，整個人就往下墜，墜進一片深藍色的夜。", {"bg": "fall"}], ["narr", "她最後看見的，是頭頂那片懸在半空的榕樹葉，終於在她消失的那一瞬間，往下飄落了一公分。"], ["narr", "……"], ["narr", "……她醒來的時候，躺在一座鐘塔的臺階上。", {"bg": "tower"}], ["narr", "天空是奇怪的灰白色，沒有太陽，也沒有月亮，只有一層均勻的光，像所有時辰被攪成一碗沒有味道的粥。"], ["narr", "遠方海面上散落著幾座島嶼的影子，有的島被雲遮著，有的島冒著淡淡的炊煙，可是那些煙都停在半空，沒有往上飄。"], ["narr", "知時身後的鐘塔高得看不見頂。塔身上那面三圈的大鐘，指針全都指著同一個地方。"], ["narr", "鐘面裂成了好幾塊，最外圈畫著山與海的那一圈，裂得最碎，碎片不知去了哪裡。"], ["narr", "臺階最上面站著一個人。"], ["narr", "那是一個穿灰色長袍的老人，背對著她，手裡握著一把很長的黃銅鑰匙。"], ["narr", "他的長袍拖在地上，衣襬沾滿了灰，像好幾年沒有人跟他說過話。"], ["ji", "又一個迷路的。回去吧。這裡已經不需要日子了。"], ["narr", "老人沒有回頭，聲音平平的，聽不出生氣還是疲倦。"], ["me", "你把鐘停了？"], ["narr", "知時站起來，膝蓋還在發抖。"], ["ji", "我把吵架停了。從今以後，每座島都是同一個時辰，同一種日子，誰也不必等誰，誰也不必讓誰。"], ["ji", "不會再有人在同一天搶著辦慶典，不會再有人說別人的節日奇怪。妳不覺得，這樣比較安靜嗎？"], ["narr", "他終於轉過身。那是一張很瘦的臉，眼睛的顏色像放久了的茶。"], ["narr", "他看著知時懷裡發光的農民曆，眉頭第一次皺了起來。"], ["ji", "那本書……原來還有一本。"], ["narr", "他舉起黃銅鑰匙，往空中一轉。"], ["narr", "鐘塔發出一聲極深、極長的鳴響，那聲音不像鐘，比較像一扇很重的門被關上。", {"fx": ["shake"]}], ["narr", "知時腳下的臺階碎成光點，她又往下掉，掉向海上其中一座島。下墜的風裡，她聽見老人最後一句話，輕得像自言自語：", {"bg": "fall"}], ["ji", "去看看吧。等妳看完，妳也會想讓它們安靜的。"], ["narr", "手中的歲時圖鑑翻到第一頁，十六個空格黯淡無光。頁緣浮出一行小字："], ["book", "四時鐘，尚餘三十六刻。"]], "epi": [["narr", "【尾聲】　時間，正在走。", {"bg": "black", "music": "title"}], ["book", "滴答。", {"bg": "library"}], ["narr", "那片葉子落了下來，擦過窗框，落在窗台上。"], ["narr", "知時站在圖書室的書架前，手裡空空的。十七座時鐘全部在走，秒針一格一格地往前，聲音細細碎碎，像一場很小的雨。"], ["narr", "館員阿姨在櫃台後面翻報紙，翻到一半抬起頭來："], ["librarian", "沈知時，妳站在那裡發呆多久了？快上課囉。"], ["narr", "知時低頭看錶。和她走進圖書室時，只差了一秒。"], ["narr", "書架上，那本紅色的農民曆不見了。她蹲下去找，找遍了最底層，只在原本放它的地方摸到一點餘溫，像有人剛剛把手放在那裡。"], ["narr", "第二天是文化週。", {"bg": "classroom"}], ["narr", "導師在黑板上寫下題目：「我家的節日」。"], ["narr", "同學一個接一個上台，有人講除夕的圍爐，有人講外婆家的中秋烤肉，有人拿出媽媽家鄉的照片，說那是他們過年時穿的衣服。"], ["narr", "輪到坐在窗邊的那個男生。他平常很安靜，知時從來沒有聽他說過自己的事。"], ["narr", "他走上台，有點緊張地捏著衣角："], ["boy", "我們家是泰雅族。我阿嬤說，小米收割以後，部落會舉行祖靈祭……"], ["narr", "台下有人小聲笑了一下。"], ["narr", "知時舉起手。"], ["me", "可以請你多說一點嗎？祖靈祭的時候，大家要做什麼？外面的人可以去看嗎？要注意什麼？"], ["narr", "男生愣了一下，看著她。然後，他慢慢地站直了，開始說。"], ["narr", "知時聽著，忽然覺得口袋裡有東西輕輕震了一下。她把手伸進去，什麼也沒有摸到。"], ["narr", "可是她知道。"], ["narr", "在很遠很遠的地方，有一座鐘塔，三圈刻度正各走各的速度；塔下有一個穿灰袍的老人，正帶著一群遊客走過長街；"], ["narr", "有一個提著兔子燈的男孩，正在學一個部落祭典的規矩；還有一個揹著背簍的少年，在奶奶的織布機旁，等著下一個季節。"], ["narr", "窗外，風把葉子吹過操場。"], ["narr", "冬天要來了。然後是春天。"], ["narr", "時間，正在走。", {"bg": "@map"}]], "c1_intro": [["narr", "知時落在一片山坡上，臉頰貼著濕涼的草。"], ["narr", "空氣裡有木頭燃燒過的味道。知時撐起身子，看見山腰上錯落著幾間竹屋和石板屋。"], ["narr", "屋簷下掛著一串串曬乾的小米，金黃色的穗子垂著，可是沒有一根在風裡搖動。整座山安靜得過分，連鳥都沒有叫。"], ["narr", "草叢裡忽然湧出一團灰色的霧，霧裡傳來嘰嘰喳喳互相怪罪的聲音！"], ["narr", "先試試看用知識戰鬥吧：答對題目就能發動攻擊。"]], "c1_intro2": [["wadan", "妳是從天上掉下來的嗎？"], ["narr", "一個男孩蹲在不遠的石頭上看知時。他大概跟她一樣大，皮膚曬成深褐色，背著一只藤編的背簍。"], ["narr", "他身上那件背心的織紋是一格一格的菱形，紅色和白色交錯，像山稜線在夕陽裡反覆起伏。"], ["me", "好像是。這裡是哪裡？"], ["wadan", "千願之島。山上這邊是我們泰雅的部落，山下是稻田和小廟，再過去是鎮上。我叫瓦旦。"], ["wadan", "本來這個時候，奶奶應該在院子裡織布，機杼的聲音整座山都聽得到。"], ["wadan", "可是從三天前開始，她坐在織布機前面，手放在線上，就是不動。"], ["me", "三天前？"], ["wadan", "鐘塔那邊發出很大的聲音以後，然後山下就貼出了『靜默令』。"], ["narr", "瓦旦往海的方向抬了抬下巴。他帶知時走下山。"], ["narr", "一路上，知時看見更多停住的東西：一位老人正要點燃爐火，火柴舉在半空；一群孩子在溪邊玩，水花凝在空中像一把撒開的玻璃珠。"], ["narr", "只有一些人還能動，他們的臉色都很難看。"], ["narr", "山腳的廣場上，立著一座灰色石像。石像有三層樓高，沒有臉，只在本該是嘴巴的地方，刻著一道緊閉的直線。"], ["narr", "它的腳下釘著一塊木牌，字跡冷硬："], ["book", "奉寂鐘公之令：即日起，禁止一切祭典、廟會與禮拜。禁止喧嘩。禁止歌唱。禁止祈求。"], ["narr", "廣場三面各聚著一群人，彼此隔得遠遠的。"], ["narr", "東邊是從稻田那頭來的農人，圍著一座紅瓦小廟，廟門口的香爐冷冰冰的。南邊是鎮上的人，站在一座白牆教堂前面。北邊，是從山上下來的部落族人。"], ["farmer", "都是你們！是你們山上的人先亂來，才惹得鐘塔發脾氣！", {"mood": "happy"}], ["tribeman", "我們？是你們廟裡燒那麼多紙錢，燒得滿天灰，才把天弄成這個顏色。"], ["churchlady", "你們兩邊都一樣，整天敲鑼打鼓，吵吵鬧鬧……"], ["narr", "話還沒說完，石像那道直線的嘴微微張開吸了一口氣。三個說話的人同時摀住喉嚨，嘴巴開開合合，卻再也發不出一點聲音。", {"fx": ["shake"]}], ["wadan", "看到了嗎？只要有人吵架，它就把聲音吃掉。吃一個，它就長高一點。"], ["narr", "知時抬頭。石像的頭頂，確實比剛才更接近那片灰白色的天了。"], ["me", "它不是在禁止吵架，它是在吃大家怪罪別人的聲音。"], ["narr", "瓦旦加入隊伍！戰鬥中可以使用他的「山林之箭」、「祖靈之眼」和「小米糕分享」。"], ["narr", "操作：點一下地圖，角色就會走過去；走到人或發亮的東西旁邊再點一下就能互動。左上角的目標和地上的金色光點，會告訴你下一步要去哪裡。"]], "c1_pre": [["narr", "傍晚，知時站在廣場中央，站在噤聲石像的影子裡。"], ["me", "阿伯，你們拜土地公，是希望什麼？"], ["narr", "阿伯張開嘴，聲音竟然回來了："], ["temple", "希望……收成好，大家平安。"], ["me", "牧師，你們禱告，是希望什麼？"], ["pastor", "希望家人健康，鄰居和睦。"], ["me", "瓦旦，你奶奶講彩虹橋，是希望什麼？"], ["narr", "瓦旦看著她，又看看山上那排沉默的竹屋。"], ["wadan", "希望我們好好過日子，不要忘記祖先。"], ["narr", "廣場上安靜了很久。噤聲石像張開那道直線般的嘴，想把這片安靜裡最後一點聲音也吸走！"], ["narr", "用你學到的知識，讓問候的聲音蓋過怪罪的聲音！"]], "c1_win": [["narr", "然後，戴斗笠的阿伯第一個走過去，走到部落的大哥面前，有點彆扭地說："], ["farmer", "我們廟裡，以後少燒一點紙錢。其實……其實土地公也不在意燒多少，心意到了就好。"], ["narr", "部落大哥愣了愣，伸出手："], ["tribeman", "我們的祭典，到時候也請你們來看。不過要先學規矩。"], ["narr", "一聲、兩聲、三聲。問候的聲音從廣場三面升起，像清晨田裡的蛙鳴，一開始零零落落，後來連成一片。"], ["narr", "噤聲石像開始顫抖。它想張嘴吸氣，卻吸不進任何一句怪罪的話。", {"fx": ["shake"]}], ["narr", "那些互相問候的聲音太多、太亮，從它的石縫裡灌進去，把它撐得裂開。"], ["narr", "它巨大的身軀發出最後一聲沉悶的響，像一顆悶了很久的雷終於落下，碎成一地灰白的石屑。"], ["narr", "石屑之中，有一樣東西在發光。那是一片弧形的碎片，上面刻著山、雲，和一座細細的彩虹。", {"fx": ["flash"]}], ["narr", "知時把它撿起來，歲時圖鑑在她懷裡嘩地翻開，碎片落進第一個空格，空格亮了。"], ["book", "泰雅族｜彩虹橋的約定。"], ["narr", "第二格、第三格也跟著亮起："], ["book", "排灣族｜五年祭；鄒族｜戰祭。"], ["narr", "山上，傳來一陣喀噠喀噠的聲音，清脆、規律，像有人在山谷裡輕輕敲著木頭。"], ["narr", "瓦旦整個人僵住，接著拔腿往山上跑。知時跟在後面，跑進那個小院子。", {"bg": "loom"}], ["narr", "奶奶雅外的手正推著梭子，一來一回，一來一回。她抬起頭，看見滿頭大汗的孫子，笑了。"], ["grandma", "回來啦，坐下，奶奶教你分線。"], ["narr", "瓦旦在她身邊坐下。他沒有說話，只是很用力地點頭。"], ["narr", "那天夜裡，瓦旦收拾好背簍，站在知時面前。"], ["wadan", "我跟妳去。我想知道，那些老規矩到底還有沒有用。我想自己去找答案。"], ["narr", "知時翻開圖鑑。頁緣的小字悄悄改變了："], ["book", "四時鐘，尚餘三十刻。", {"bg": "@map"}]], "c1_s_grandma": [["narr", "那天晚上，瓦旦帶她回部落。奶奶雅外仍坐在織布機前，像一尊溫柔的雕像。", {"bg": "loom"}], ["narr", "瓦旦跪在她旁邊，把一塊烤好的地瓜放在她的膝上。"], ["wadan", "奶奶，我回來了。"], ["narr", "奶奶的手指，在經線上輕輕顫了一下。"], ["wadan", "她聽得到。她以前每天晚上都講彩虹橋的故事給我聽。"], ["wadan", "她說，我們泰雅人遵守祖先的訓誡，男生學會打獵，女生學會織布，好好過完這一生，走的時候，就能走過彩虹橋，到另一邊跟祖先相聚。"], ["wadan", "可是部落的哥哥姊姊都去城市了，沒人學打獵，也沒人學織布。我常常想，那些規矩是不是早就沒有用了。"], ["narr", "知時沒有回答。她看著織布機上那匹織到一半的布，紅白菱形一格接著一格，像一隻一隻睜著的眼睛。"], ["me", "這個圖案，我今天在山下的教堂牆上也看到了。"], ["narr", "瓦旦愣住。", {"bg": "@map"}]], "c1_s_pastor": [["narr", "第二天清晨，他們去了教堂。那是部落族人和鎮上的人一起蓋的，白牆上嵌著一排紅白的菱形紋。", {"bg": "church"}], ["narr", "瓦旦站在牆前看了很久。"], ["wadan", "奶奶說，菱形是祖先的眼睛，祖先在看著我們，保護我們。"], ["narr", "教堂裡有一位牧師還能動。他告訴他們，這座教堂的禮拜，一直是用泰雅族語進行的。"], ["pastor", "大家把祖先的眼睛刻在牆上，是因為信了新的宗教，也沒有忘記自己從哪裡來。"], ["narr", "知時心裡有什麼東西亮了一下。", {"bg": "@map"}]], "c1_s_temple": [["narr", "她跑回小廟。廟公阿伯正對著冷掉的香爐發愁，她問他廟裡拜的是誰。"], ["temple", "土地公啊，福德正神。保佑田裡收成好，保佑大家平安。"], ["me", "教堂的人，禱告的時候說什麼？"], ["temple", "我哪知道？"], ["narr", "阿伯沒好氣地揮手。"]], "c1_s_paiwan": [["narr", "知時又跑回部落，問了一位從南方來作客的排灣族大姊。"], ["paiwan", "我記得家鄉的五年祭。族人相信祖靈每五年會回到部落探望子孫，大家用刺球的儀式迎接，感謝祖先、思念祖先。"]], "c1_s_tsou": [["narr", "一位鄒族爺爺告訴知時："], ["tsou", "我們在男子聚會所庫巴舉行戰祭，祈求天神保佑，也讓族人團結在一起。"]], "c2_intro": [["narr", "渡船靠岸的時候，知時先聞到的是醬油。"], ["narr", "那是一種很老的味道，混著炒花生、香燭和潮濕的木頭，從碼頭一路往島裡鋪過去。"], ["narr", "碼頭邊的水很淺，淺得能看見底下的泥，幾艘舊漁船斜斜地擱在泥上，船身長滿了青苔，像睡著了很久很久。"], ["boatman", "這裡以前是大港。我阿公那時候，大船一艘接一艘進來，貨堆得比人還高。"], ["boatman", "後來河沙越積越多，大船進不來了，生意就跟著水一起退掉。"], ["narr", "撐船的老伯聲音低低的。他們往裡走，走進一條長長的老街。"], ["narr", "街兩旁的房子一間緊挨著一間，門面窄窄的，裡面卻很深，像一個個拉長的抽屜。"], ["narr", "每一間的一樓都往外伸出一段屋簷，屋簷下連成一條有頂的走廊，從街頭一直通到街尾。走廊的柱子是紅磚砌的，被幾代人的肩膀磨得發亮。"], ["yan", "這叫騎樓！下雨不濕鞋，出太陽不曬頭。"], ["narr", "一個細細的聲音從頭頂傳來。知時抬頭，看見一片屋簷在動。"], ["narr", "準確地說，是屋簷上坐著一個小東西。它只有巴掌大，身體是一片彎彎的紅瓦，兩隻腳是木頭的雀替，頭上頂著一小撮雜草。"], ["narr", "它正抱著膝蓋，用很不信任的眼神看著他們。"], ["yan", "……你們也是來拆房子的？"], ["me", "不是，我們在找四時鐘的碎片。"], ["yan", "那你們最好快走。它明天就要來了。"], ["narr", "小東西指了指街尾。它叫簷簷，是這條街最老的屋簷變成的精靈。"], ["narr", "它說，自從鐘塔停了以後，街尾的海上就站起一個灰色的巨人，手臂是兩支挖土機的鐵爪，胸口貼著一張大大的告示："], ["book", "拆除令。舊街無用，一律拆除，改建同一款灰色大樓。"], ["yan", "它每天晚上拆一間，已經拆到第十七號了！"], ["narr", "簷簷的聲音在發抖。"]], "c2_pre": [["narr", "傍晚，巨人又來了。這一次，它的鐵爪還沒舉起，就看見整條街亮著燈。", {"bg": "lantern"}], ["narr", "老店門口掛著燈籠，新住民小吃店飄著湯香，廟口的攤子一路擺到海邊，騎樓下坐滿了人。"], ["narr", "有阿公，有小孩，有說著不同語言的媽媽，大家擠在一起吃飯、吵嘴、大笑。"], ["narr", "巨人胸口那張「拆除令」，墨跡開始暈開。"], ["giant", "舊街，無用。"], ["narr", "它的聲音像混凝土攪拌機。"], ["yan", "舊街不是沒用！舊街只是需要新的人一起住進來！", {"mood": "happy"}], ["narr", "簷簷站在街中央，大聲地說。它張開雙手，屋簷伸了出去。"], ["narr", "這一次不是封住門窗，而是在所有人頭頂撐起一片長長的騎樓，像一面盾牌。巨人舉起鐵爪！", {"bg": "@map"}]], "c2_win": [["narr", "巨人的鐵爪敲下來，敲在騎樓上，騎樓沒有碎；騎樓底下的人也沒有逃，他們繼續吃飯、吵嘴、大笑。", {"fx": ["shake"]}], ["narr", "那些聲音沿著紅磚柱子往上爬，爬進巨人的鐵爪，爬進它灰色的身體。"], ["narr", "巨人搖晃了一下，兩下，終於跪在淺淺的港灣裡，變成一堆不再動的灰色石塊。"], ["narr", "石塊之間，冒出了一株小小的綠芽。"], ["narr", "簷簷落在知時肩上。它的瓦片身體重新變回暖暖的紅色。"], ["yan", "保存，不是凍結。"], ["narr", "它說，像在背一句剛學會的話。"], ["yan", "我要跟你們走，我想看看別的地方的人是怎麼把舊東西和新東西一起過下去的！"], ["narr", "簷簷跳回知時肩上，決定繼續跟著大家走遍下一座島！"], ["narr", "知時翻開圖鑑，這一章沒有新的碎片，可是在空格旁邊，多了一張小小的速寫：一條騎樓長街，街上的人說著不同的語言。"], ["book", "四時鐘，尚餘二十四刻。"]], "c2_s_yan": [["narr", "那天下午，簷簷帶他們走遍整條街。它說起每一間店，像在說自己的家人。"], ["yan", "街頭的布莊，前面賣布，後面是一家人吃飯的廳，樓上是睡覺的房間。一棟房子就是一整個家的一天。"], ["yan", "中間那間藥行，櫃子的抽屜有三百個，每一個都寫著藥名。"], ["yan", "街中段的廟口最熱鬧，因為大家都來拜拜。人一多，賣菜的、賣餅的、賣糖葫蘆的就跟著擺攤，一擺就擺了一百年。"], ["yan", "市集是長在人的腳步上的。人走到哪裡，市集就長到哪裡。"], ["narr", "瓦旦一路都很安靜。走到一半，他突然開口："], ["wadan", "我們部落不是這樣。"], ["me", "怎麼不一樣？"], ["wadan", "我們的生活分在不同的地方。住的地方在部落，種小米、種地瓜在山坡上的田，打獵在更深的山裡的獵場。每一塊地方，做每一種事。"], ["narr", "瓦旦用樹枝在泥地上畫。他看著騎樓："], ["wadan", "這裡把吃飯、睡覺、做生意，全部疊在同一棟房子裡。"], ["me", "因為這裡地小人多，大家都靠港口和廟口；你們那裡山大，要跟著山走。"], ["narr", "瓦旦想了想，點頭："], ["wadan", "……都是看自己住的地方，決定怎麼生活。"]], "c2_s_craft": [["narr", "街尾有一間小小的工藝店，牆上掛滿了布和木雕。店主是一位白頭髮的阿姨，她指著牆上的圖紋，一樣一樣介紹。"], ["craft", "排灣族和魯凱族常見的百步蛇紋，代表身分與地位；賽夏族像閃電的紋路，提醒人要勤勞。"], ["craft", "泰雅族和賽夏族的菱形紋，是祖先的眼睛；達悟族拼板舟上的大船之眼，保佑出海的人平安回家。"], ["craft", "這些不是隨便畫的花樣，是每一族說給自己聽的話。看可以，用心看。"], ["narr", "瓦旦站在那排菱形紋前面看了很久，久到知時以為他睡著了。"], ["narr", "那天夜裡，巨人來了。", {"bg": "lantern"}], ["narr", "它從海裡走上岸，每一步都讓整條街的瓦片跳一下。它的鐵爪舉得很高，對準第十八號——一間賣竹籃的老店。", {"fx": ["shake"]}], ["narr", "簷簷衝了出去。"], ["narr", "它張開雙手，整條街的屋簷突然一起往下伸長，伸得又低又密，像一張巨大的網把每一間房子的門窗都封住。"], ["narr", "巨人的鐵爪敲在屋簷上，發出噹的一聲巨響，卻怎麼也敲不進去。", {"fx": ["shake"]}], ["yan", "我不准！誰都不准動這條街！一片瓦都不准換！", {"mood": "happy"}], ["narr", "巨人退了一步，停了。", {"bg": "@map"}]], "c2_s_basket": [["narr", "第二天早上，知時醒來，發現街上的人在搬家。"], ["narr", "屋簷封住了門窗，店裡透不進光，客人進不來。竹籃店的老闆背著一大捆籃子站在街口，嘆氣說："], ["basket", "保住了房子，生意卻做不成，那還住在這裡做什麼？"], ["narr", "藥行老闆也在綁箱子，賣糖葫蘆的小攤早就不見了。"]], "c2_s_yan2": [["narr", "簷簷坐在最高的屋脊上，看著一個又一個人離開，瓦片身體一點一點地褪色。", {"bg": "roof"}], ["yan", "……我在保護它們。"], ["narr", "它小聲說，不知道是說給誰聽。知時爬上屋脊，在它旁邊坐下。"], ["me", "你知道我昨天最喜歡的是哪一段嗎？不是房子。是廟口那些攤子，是騎樓下面有人在下棋，是布莊老闆一邊量布一邊罵他孫子。"], ["me", "你把屋簷封起來，房子都還在，可是這些都不見了。"], ["narr", "簷簷沒有說話。"], ["me", "還有，你有沒有發現，那邊有一間店，你從來沒有介紹給我們？"], ["narr", "知時指向街尾。", {"bg": "@map"}]], "c2_s_soup": [["narr", "那是一間很小的店，門口掛著越南文和印尼文的招牌，鍋裡煮著香茅和魚露的湯。"], ["narr", "老闆娘是幾年前嫁到島上的，她跟街上的阿婆學會了包粽子，阿婆跟她學會了做春捲。"], ["narr", "屋簷封街以後，她是唯一沒有搬走的人，每天早上照樣把湯煮好，放在騎樓下給還沒走的鄰居喝。"], ["soup", "來，喝碗湯。香茅和魚露煮的。"], ["yan", "那是……新來的，不是老街的……"], ["me", "她每天早上都在幫老街的人煮湯。"], ["narr", "簷簷看著那鍋冒著熱氣的湯，看了很久很久。"], ["narr", "然後，它慢慢地，把屋簷一片一片收回去。"], ["narr", "陽光照進騎樓。竹籃店老闆在街口停下腳步。藥行老闆把箱子放下。", {"fx": ["flash"]}], ["narr", "布莊的孫子跑去叫賣糖葫蘆的。騎樓下面，有人搬出了棋盤。"]], "c3_intro": [["narr", "晨昏之田沒有晨昏。"], ["narr", "太陽釘在天頂，像一枚燒紅的圖釘，把整座島牢牢按在正午。"], ["narr", "梯田一層一層往山上疊，田裡的水被曬得發燙，秧苗擠在苗床裡黃黃瘦瘦的，沒有人敢把它們插下去。"], ["oldfarmer", "到底什麼時候才能插秧？"], ["narr", "田埂上的老農夫抓著斗笠，眼睛被曬得睜不開。"], ["oldfarmer", "我種了一輩子的田，從來沒有一天不知道今天該做什麼。天亮了下田，天黑了回家，冬天過了就整地，春天到了就插秧。"], ["oldfarmer", "現在……天不黑，季節不走，我連今天是幾號都不知道了。"], ["narr", "知時看向遠方。島的另一頭立著一座巨大的鐘，鐘面上沒有指針，只有一隻蜷伏著的獸。"], ["narr", "那隻獸全身是黃銅打的齒輪，尾巴盤成一個圓，張著大嘴，嘴裡咬著的正是那顆太陽。"], ["yan", "永晝鐘獸……它把時間咬住了！"], ["narr", "簷簷縮進知時的衣領。"]], "c3_pre": [["narr", "他們走到永晝鐘獸面前時，鐘獸咬著太陽，喉嚨裡發出齒輪摩擦的低吼。"], ["beast", "時間不需要走！只要永遠是正午，就永遠不會天黑，永遠不會有人在黑夜裡害怕；永遠是同一天，就永遠不會有人搞錯日子！"], ["narr", "小曆飛到半空中，嘩啦嘩啦地翻動書頁。"], ["li", "可是沒有天黑，就沒有休息；沒有冬天，就沒有春天！"], ["li", "沒有季節，種田的人不知道何時插秧，海邊的人等不到飛魚，山裡的人不知道何時上山。"], ["narr", "它的每一頁都亮起來，紅色的農曆與黑色的陽曆交錯旋轉，像一個巨大的轉盤！"], ["li", "節氣輪轉！", {"mood": "happy"}], ["narr", "瓦旦站上一塊大石頭，閉上眼睛。他想起長者的木刻畫曆，想起那些刻痕的順序：開墾、播種、除草、收割、打獵。"], ["narr", "他輕聲地，一項一項念出來，像在背奶奶教他的話。他每念一個，小曆的轉盤就跟著轉一格。"]], "c3_win": [["narr", "鐘獸咬著太陽的牙齒開始鬆動。"], ["oldfarmer", "春天整地！"], ["narr", "老農夫在田埂上大喊。"], ["tao", "二月，招魚祭！", {"mood": "happy"}], ["narr", "達悟族的叔叔站在拼板舟上喊。"], ["rukai", "冬天上山！", {"mood": "happy"}], ["narr", "魯凱族的獵人喊。"], ["narr", "每一聲呼喊，都像一隻手，把太陽往西邊推一點。鐘獸的齒輪卡住、發燙、冒煙，最後發出一聲長長的嘆息，張開了嘴。"], ["narr", "太陽滾落下去，滾向海的另一頭。", {"bg": "sunset"}], ["narr", "天空第一次出現了顏色——先是金黃，再是橘紅，然後是紫，然後是深藍。"], ["narr", "梯田裡的水映著晚霞，像一層一層打翻的顏料。老農夫站在田埂上，看著久違的黃昏，眼淚流了滿臉。"], ["oldfarmer", "天黑了，可以回家吃飯了。"], ["narr", "第二天清晨，太陽從東邊升起。農夫們把秧苗插進田裡。海面上，一尾銀色的飛魚躍出水面，在晨光裡畫出一道弧線。"], ["narr", "鐘獸碎裂的齒輪之間，散落著三片碎片。知時把它們放進圖鑑：", {"bg": "@map"}], ["book", "雅美族（達悟族）｜飛魚季。布農族｜木刻畫曆。魯凱族｜冬天的獵季。"], ["narr", "瓦旦看著亮起來的格子，忽然說："], ["wadan", "長者說，我要比山記得更清楚。"], ["wadan", "我以前覺得那些都是老人家的事。可是剛才，是那些老人家的事把太陽推下去的。"], ["narr", "知時沒有接話，只是把圖鑑遞給他，讓他自己看那三格光。"], ["narr", "圖鑑頁緣的小字，在晨光裡慢慢浮現。這一次，字的旁邊多了一行更小的字，像有人用顫抖的手寫上去的："], ["book", "四時鐘，尚餘十八刻。"], ["book", "守鐘人在看著你們。"]], "c3_s_li": [["narr", "他們在曆書屋找到小曆的時候，小曆正在哭。", {"bg": "calendar"}], ["narr", "曆書屋是一間堆滿紙張的小木屋，牆上貼滿了日曆，有撕一張過一天的那種，也有一整年印在一張大紙上的那種。"], ["narr", "小曆是其中一本日曆變成的精靈，薄薄的紙做的身體，此刻卻被撕成了兩半。"], ["narr", "左半邊印著紅色的農曆，正月初一、二月初二、八月十五；右半邊印著黑色的陽曆，一月一日、四月四日、十二月二十五日。"], ["narr", "兩半各自縮在房間的兩個角落，誰也不看誰。"], ["li", "鐘獸說，現在已經沒有人用農曆了，我是沒用的舊東西。"], ["narr", "左邊那半抽抽噎噎地說。"], ["li", "它也跟我說，我只會數日子，不知道什麼時候該播種、什麼時候該拜拜，我是沒有根的新東西。"], ["narr", "右邊那半說。"], ["li", "所以我們吵架了……然後就裂開了。"], ["narr", "兩半一起說。"], ["narr", "知時蹲下來。她想起家裡廚房牆上那本農民曆，奶奶每年都會買一本，誰家要結婚、要搬家，都會先翻一翻。"], ["narr", "知時也想起那本農民曆每一頁上，都印著兩種日期。"], ["me", "我不知道怎麼把你們黏回去，可是我知道有人可以教我們。"], ["narr", "知時老實說。", {"bg": "@map"}]], "c3_s_bunun": [["narr", "瓦旦帶他們上山。"], ["narr", "山的深處有一個布農族的部落，部落裡住著一位很老的長者。他沒有說太多話，只是把他們帶進屋裡，從牆上取下一塊長長的木板。"], ["narr", "木板上刻滿了圖形：一串小米、一個彎腰的人、一彎月亮、一條河、一隻山豬。"], ["bunun", "這是我們布農族的木刻畫曆。一年要做的事，都刻在上面。"], ["bunun", "什麼時候開墾，什麼時候播種小米，什麼時候除草、收割，什麼時候打獵、舉行祭儀。"], ["bunun", "以前我們沒有文字，祭典祭儀都是一代一代用嘴巴傳下來的，後來有人把它刻在木板上，讓族人照著過日子，也讓孩子記得。"], ["narr", "瓦旦伸手摸著那些刻痕，像在摸一個很老的朋友。"], ["bunun", "每個部落刻的符號不太一樣，但道理一樣：跟著季節走，跟著天氣走。山會告訴你時間。"], ["wadan", "可是現在山不說話了……太陽不動，季節就不走。"], ["narr", "長者看著他，眼睛裡有一點笑意："], ["bunun", "那你就要比山記得更清楚。"]], "c3_s_tao": [["narr", "從山上下來，他們沿著溪走到海邊。"], ["narr", "海邊的部落是達悟族的。沙灘上排著好幾艘拼板舟，船身漆著紅、白、黑三色，船頭畫著一圈一圈的大眼睛，像在注視著海面。"], ["narr", "一位達悟族叔叔坐在船邊，看著一動不動的海浪發呆。"], ["tao", "飛魚該來了。每年二月到九月是我們的飛魚季。"], ["tao", "飛魚要來之前舉行「招魚祭」，祈求漁獲豐收；捕到的飛魚晒乾收好，舉行「收藏祭」；到了最後一次吃飛魚乾，舉行「終食祭」，剩下的就不再吃了。"], ["yan", "為什麼不吃完？"], ["narr", "簷簷好奇地問。"], ["tao", "因為飛魚要留給明年。什麼時候能捕、什麼時候能吃都有規矩——除了尊敬飛魚，也是讓海裡的魚一直都有。"], ["narr", "他嘆了口氣。"], ["tao", "可是現在，海不知道今天是幾月，飛魚也不知道。"]], "c3_s_rukai": [["narr", "在回程的路上，他們遇見一位從南方山上來的魯凱族獵人。"], ["rukai", "我們打獵的季節是冬天，因為天氣冷，獵物可以保存得比較久；夏天是農忙季節，又常下雨，所以不上山打獵。"], ["narr", "獵人拍拍瓦旦的肩膀。"], ["rukai", "這些事，以後你都要告訴你的孩子。"]], "c3_s_li2": [["narr", "那天晚上，雖然天還是亮的，知時還是在曆書屋點起一盞燈。", {"bg": "calendar"}], ["narr", "她把今天聽到的全部寫下來：農夫看節氣插秧，布農族人看木刻畫曆，達悟族人看飛魚季，魯凱族人看冬天打獵。"], ["me", "你們發現了嗎？以前大家都看天、看山、看海過日子。種田的人用農曆，因為農曆跟著月亮和節氣走，告訴他們什麼時候該做什麼。"], ["narr", "左半邊的小曆抬起頭。"], ["me", "可是現在很多人在城市上班、上學，大家要約好同一天開會、同一天放假，所以用陽曆，一個星期七天，星期六、星期天休息。"], ["narr", "知時轉向右邊。右半邊的小曆也抬起頭。"], ["me", "我奶奶的農民曆每一頁都印著農曆，也印著國曆和星期——沒有人說只能用一種。"], ["me", "重要的日子，大家還是會翻農民曆；上班上學，大家看陽曆。你們兩個，本來就是同一本書。"], ["narr", "兩半小曆在燈光下看著彼此。過了很久，左半邊先爬過去，右半邊也爬過來，紙邊碰著紙邊。"], ["narr", "一道細細的金光沿著裂縫走過，像有人用最細的針線，把它們縫回同一本。", {"fx": ["flash"]}], ["narr", "小曆睜開眼睛，翻了一頁，頁面上寫著：今日，立春。"], ["li", "我知道現在該做什麼了！"], ["narr", "小曆終於縫回完整的一本！農曆與國曆的節氣之力完全覺醒。", {"bg": "@map"}]], "c4_intro": [["narr", "長夜之島的夜晚，每一個都一模一樣。"], ["narr", "同樣的月亮，掛在同樣的位置，不圓也不缺。同樣的風，從同樣的方向吹來，帶著同樣一點點海的鹹味。"], ["narr", "節慶大街兩旁掛滿了燈籠，可是一盞也沒亮。街上的人來來去去，吃同樣的晚飯，說同樣的話，然後回家睡覺，醒來又是同樣的夜。"], ["me", "今天是什麼日子？"], ["narr", "知時問一個賣湯圓的阿姨。阿姨想了很久，笑了笑："], ["tangyuan", "日子？每天都是日子啊。"], ["narr", "她鍋裡的湯圓煮得太久，全都糊在一起。"], ["narr", "就在這時，街尾傳來一陣吵鬧的聲音。一個男孩提著一盞兔子形狀的花燈，在大街上跑來跑去，大聲念著："], ["deng", "正月十五、正月十五！今天就是元宵節！大家快出來賞燈、猜燈謎、吃湯圓！", {"mood": "happy"}], ["narr", "他的花燈是整條街上唯一亮著的燈。"], ["tangyuan", "他是燈燈，每天都說今天是元宵節，沒人理他。"]], "c4_pre": [["narr", "黑影從四面八方湧過來，尖叫著：", {"bg": "dark"}], ["shadow", "每一天，都應該一樣。", {"mood": "happy"}], ["narr", "燈燈從打開的籠子裡衝出來，從知時手中接過他的兔子燈。燈是暗的，可是他提得很高，聲音很大："], ["deng", "才不一樣！正月十五是元宵，四月是邵族的播種祭，七月到九月是阿美族的豐年祭，十月是太魯閣族的感恩祭，十二月是卑南族的大獵祭！每一個都不一樣！", {"mood": "happy"}], ["narr", "他每念一個，兔子燈就亮一分。"]], "c4_win": [["narr", "念到最後，那盞小小的燈亮得像一顆太陽。"], ["deng", "千燈齊放——！", {"mood": "happy"}], ["narr", "光從兔子燈裡湧出來，分成一千盞、一萬盞，每一盞都是不一樣的形狀：有的是兔子，有的是飛魚，有的是一串小米，有的是一圈花環。", {"fx": ["flash"]}], ["narr", "無節之影淒叫著往後退，它的身體被那些各不相同的光照得千瘡百孔，最後散成一片片黑色的紙灰，飄落下來，消失了。"], ["narr", "黑暗散去了。他們站在節慶大街上，頭頂的月亮變圓了，整條街的燈籠一盞接一盞亮起來。", {"bg": "@map"}], ["narr", "賣湯圓的阿姨忽然拍了拍額頭："], ["tangyuan", "哎呀，今天是元宵！", {"mood": "happy"}], ["narr", "燈燈走到瓦旦面前，抓著兔子燈的竹棍，抓得指節都白了。"], ["deng", "對不起。我以前以為只有我們的節日才是節日。"], ["narr", "瓦旦看了他一會兒。"], ["wadan", "下次我們部落的祭典開放參觀，我帶你去。"], ["wadan", "但你要先學規矩，哪裡可以站，哪裡不可以，什麼時候可以拍照，什麼時候要安靜。"], ["narr", "燈燈用力點頭，用力得像要把頭點下來。"], ["narr", "知時翻開圖鑑。十六格都亮著，可是那些光很淡，像隨時會熄滅。頁緣的小字寫著："], ["book", "十六片刻度，已全。請將其送回四時之巔。"], ["book", "四時鐘，尚餘六刻。"]], "c4_hall2": [["narr", "整圈壁畫的灰色開始褪去，顏色一點一點滲回來。", {"bg": "hall"}], ["narr", "知時這才看見，在壁畫圈的深處，還有一條很長很長的走廊，走廊兩邊也掛著畫，畫的數量多得數不清。"], ["keeper", "那是我們的第二館。臺灣的原住民族有很多族，每一族有自己的祭典。你們想看，就慢慢看，不必全部背起來。"], ["narr", "他們沿著走廊慢慢走。"], ["narr", "泰雅族在小米收割後舉行祖靈祭，全村男子手持綁著祭品的竹棒；布農族的男子圍成一圈，唱著祈禱小米豐收歌，相信合音越和諧，小米就長得越好。"], ["narr", "魯凱族在小米收成後舉行收穫祭，頭目把收成分給需要的族人；邵族祖靈祭開始前，老人們以杵擊石，敲出清脆的舂石音。"], ["narr", "太魯閣族的祖靈祭由祭司主祭；賽夏族舉行矮靈祭，祈求平安。", {"bg": "@map"}]], "c4_taken": [["book", "走到走廊盡頭時，圖鑑上的十六格，全部亮了。", {"bg": "hall"}], ["narr", "就在那一瞬間，燈燈的兔子燈滅了。", {"fx": ["flash"]}], ["narr", "一片比夜還深的黑影從地板下湧上來。它沒有形狀，只有一個聲音，像一千個一模一樣的夜晚疊在一起：", {"bg": "dark"}], ["shadow", "節日，無用。每一天，都應該一樣。"], ["narr", "黑影捲住燈燈，往地底沉下去。燈燈只來得及喊了一聲，那聲音就被黑暗吞掉了。地板上只留下一個不亮的兔子燈。", {"fx": ["shake"]}], ["narr", "老奶奶臉色發白："], ["keeper", "是無節之影。它把他帶進「每天都一樣的夜晚」了。"], ["keeper", "那裡沒有月亮圓缺，沒有風向轉變，沒有任何可以辨認方向的東西。進去的人，沒有一個出得來。"], ["narr", "地板裂開的地方，露出一條往下的樓梯，樓梯的盡頭是一片沒有邊的黑。"], ["narr", "知時抿緊嘴唇往前踏一步，卻有人比她更快。"], ["wadan", "我帶路。"], ["narr", "知時回頭看他。他的臉很平靜，平靜得不像剛才被人嘲笑過的孩子。"], ["me", "他剛才那樣說你們的祭典……"], ["wadan", "我知道。所以更要讓他看到我們是怎麼走出來的。"], ["narr", "他們走進了黑暗。"], ["narr", "那裡的黑，是沒有任何變化的黑。前後左右都一樣，走一步跟走一百步也一樣。"], ["narr", "知時走了幾步就開始頭暈，她不知道自己是不是在繞圈子，甚至不知道自己有沒有在走。"], ["narr", "瓦旦停下來，閉上眼睛。"], ["wadan", "奶奶說，在山裡迷路的時候，不要靠眼睛。聽水的聲音，聞風的味道，用皮膚去感覺哪邊比較濕、哪邊比較暖。"], ["wadan", "就算是最一樣的夜，也不可能完全一樣。"], ["narr", "他伸出手，動也不動地站了很久。然後，他轉向左邊。"], ["wadan", "……這裡，有一點點糯米的味道。燈燈身上有湯圓的味道。"], ["narr", "他們跟著瓦旦一步一步走，黑暗裡開始出現機關。", {"bg": "@map"}]], "c4_s_deng": [["narr", "燈燈也看見了他們。他一眼就看見瓦旦背心上的菱形紋，哦了一聲，笑得很大聲："], ["deng", "你是山上來的？我知道你們，祭典都很奇怪，整晚圍成一圈跳來跳去，哪有我們元宵賞燈那麼漂亮。"], ["narr", "瓦旦的臉僵了一下，沒有回嘴，只是把背簍的帶子握得很緊。"], ["me", "燈燈，你想不想知道，為什麼這裡每天都一樣？"]], "c4_s_keeper": [["narr", "節慶大街的盡頭，是一座圓形的建築，叫做祭典月曆館。", {"bg": "hall"}], ["narr", "館裡的牆是一圈巨大的壁畫，從一月畫到十二月，每個月份下面都畫著屬於那個月的日子。"], ["narr", "可是現在，壁畫全部褪成了灰色，只剩下模糊的輪廓。"], ["narr", "小曆飛到壁畫前，翻開自己的書頁："], ["li", "要把日子放回去，它們才會亮。"], ["narr", "一位守館的老奶奶從陰影裡走出來，她是館裡唯一記得日子的人。"], ["keeper", "你們來了。壁畫從四月那一幅開始看吧。", {"bg": "@map"}]], "c4_m_thao": [["narr", "第一幅在國曆四月。壁畫上，一個大人牽著一個孩子往山上走。"], ["keeper", "這是邵族的播種祭。春天的時候，祈求作物順利成長。"], ["keeper", "第一天，家裡的大人會帶一個孩子上山，讓孩子第一個播下種子，象徵作物能像孩子一樣健康長大。"]], "c4_m_thao_after": [["narr", "壁畫上的孩子彎下腰，把一顆種子放進土裡。"]], "c4_m_amis": [["narr", "第二幅在七月到九月，壁畫上有很多人手牽著手，圍成大大的圓圈。"], ["keeper", "阿美族的豐年祭。感謝祖靈的庇佑，慶祝一年的豐收，是阿美族人的過年。各個部落一個接一個辦，整個夏天都聽得到歌聲。"], ["narr", "燈燈看著那些牽手跳舞的人，嘴角不自覺地彎了一下。他一跳，就想往壁畫裡的圓圈擠進去："], ["deng", "這個我也會！", {"mood": "happy"}], ["wadan", "不可以。"], ["narr", "瓦旦伸手拉住他。燈燈愣住，回頭瞪他："], ["deng", "為什麼？你們山上的人就是小氣……"], ["keeper", "不是小氣。豐年祭的歌舞，是族人感謝上天、感恩豐收的心意。外人沒有受到邀請，不可以隨意加入。"], ["keeper", "就像別人家吃團圓飯，你不會自己推門進去坐下來。"], ["narr", "燈燈的臉紅了，很想說什麼，最後什麼也沒說。"]], "c4_m_truku": [["narr", "十月的壁畫裡，太魯閣族人在小米收割後舉行感恩祭。"], ["keeper", "感謝祖靈一整年的庇佑，讓五穀豐收，也祈求來年家庭安康。"]], "c4_m_puyuma": [["narr", "十二月的壁畫裡，卑南族的長老帶著年輕男子到野地學習狩獵的技巧。"], ["narr", "完成考驗回到部落時，婦女和孩子盛裝列隊迎接，為他們戴上一層一層的花環。"], ["deng", "為什麼要戴花環？"], ["narr", "燈燈小聲問。這是他第一次問，而不是笑。"], ["keeper", "花環表達尊敬和情誼。戴得越多層，代表越受尊敬。"]], "c4_m_saisiyat": [["narr", "最後一幅壁畫很奇怪，它被分成兩半。"], ["narr", "左邊是一家人在神桌前拈香，桌上擺著三牲和水果；右邊是賽夏族的族人，用竹杯裝酒，用竹籤串著豬肉，還有剛打好的糯米糕，獻給祖靈。"], ["keeper", "這兩邊，在做什麼？"], ["narr", "燈燈看了很久。"], ["deng", "都在……拜祖先。只是拜的方法不一樣，東西不一樣。"], ["keeper", "心意呢？"], ["deng", "心意……是一樣的。"]], "c4_m_kavalan": [["narr", "再往裡走，是他們從來沒見過的畫。"], ["keeper", "春夏交替的時候，噶瑪蘭族人在部落附近的海邊舉行海祭。"]], "c4_m_sakizaya": [["keeper", "撒奇萊雅族人在火神祭裡追思祖先，祈求族人平安。"]], "c4_m_seediq": [["keeper", "賽德克族在小米收割後舉行祖靈祭。"]], "c4_m_hla": [["keeper", "拉阿魯哇族每年舉行聖貝祭，祈求平安與農獵豐收。"]], "c4_m_kana": [["keeper", "卡那卡那富族在收割小米之後舉行米貢祭，感謝傳說中教他們種小米的小矮人。"], ["narr", "燈燈一直沒有說話。他的兔子燈照著那些畫，照得很仔細。"]], "c4_p1_intro": [["narr", "第一道門上刻著四個空格，要依農曆的順序放進元宵、端午、中元、中秋。"], ["li", "交給我！", {"mood": "happy"}]], "c4_p1_win": [["narr", "小曆飛上去，正月十五、五月初五、七月十五、八月十五，一格一格放好，門就開了。"]], "c4_p2_intro": [["narr", "第二道門要把賞燈、划龍舟、吃月餅、吃團圓飯，配上它們的節日。"], ["yan", "老街廟口每一個節日都辦過什麼，我都記得！", {"mood": "happy"}]], "c4_p2_win": [["narr", "簷簷記得老街廟口每一個節日都辦過什麼。第二道門也開了。"]], "c4_p3_intro": [["narr", "第三道門後面，就是燈燈。"], ["narr", "他被關在一個籠子裡，籠門是一個圓圓的轉盤，外圈寫著農曆的月份，內圈寫著國曆的月份。轉盤旁邊漂著一個發光的字：清明。"], ["deng", "放進去就開了！清明也是傳統節日，放進農曆那一圈！", {"mood": "happy"}], ["narr", "簷簷伸出手，就要放下去。"], ["li", "等一下！清明是節氣，它跟著太陽走，每年都在國曆四月初。它是傳統節日，可是它不屬於農曆那一圈！", {"mood": "happy"}], ["narr", "知時屏住呼吸。"]], "c4_p3_win": [["narr", "知時把「清明」放進了國曆的那一圈。轉盤喀噠一聲，全部亮了。"], ["narr", "燈燈回到隊伍！他的「燈謎火花」和「千燈齊放」帶著節慶的力量。"]], "c5_intro": [["narr", "最後一座島，是一座港城。"], ["narr", "它和前面的島都不一樣。這裡有高樓，有車站，有貨櫃船停在港邊，有十幾種語言寫成的招牌。"], ["narr", "可是此刻，這座城也安靜得像一張照片。紅綠燈停在黃燈，鴿子停在半空，一個奔跑的送信員一腳懸著，信封從他的包裡探出一角。"], ["narr", "城的正中央，四時鐘塔直直插進雲裡。從這裡看上去，塔頂那面鐘只剩下一個灰白的圓，沒有指針，沒有刻度，像一隻閉起來的眼睛。"], ["li", "六刻。我們只剩六刻了。"], ["narr", "他們要穿過這座城，才能走到塔下。"]], "c5_pre": [["narr", "四時鐘塔的大門沒有鎖。", {"bg": "tower"}], ["narr", "他們走上旋轉的石階。每走一層，牆上就出現一扇窗，窗外不是港城，而是他們走過的島。"], ["narr", "千願之島上，三個社區的人正在一起修路；簷下長街的騎樓下，有人在擺攤；晨昏之田的稻浪起伏，夕陽正要落進海裡；長夜之島的大街上，花燈一盞一盞亮著。"], ["li", "他們在等。等鐘重新走起來。"], ["narr", "最後一層，是一間圓形的大廳。四時鐘的機芯就在大廳中央，巨大的齒輪一動也不動，最外圈原本該刻著刻度的地方，空了一大片。"], ["narr", "寂鐘公站在機芯前，背對著他們。他的灰袍拖在地上，手裡仍握著那把黃銅鑰匙。他沒有回頭，只是說："], ["ji", "你們走完了。"], ["me", "我們走完了。"], ["narr", "寂鐘公的聲音很疲倦，像一個人在同一個地方站了太久。"], ["ji", "那你們應該看見了。那些島，每一座都在吵。拜土地公的看不起去教堂的，去教堂的看不懂部落的祭典；"], ["ji", "老街的人說新房子沒有靈魂，蓋新房子的人說老街擋了路；過農曆的笑過國曆的，過國曆的忘了節氣；過元宵的，把別人的祭典叫做奇怪。"], ["narr", "燈燈的臉白了一下，然後抬起頭來，沒有躲開。"], ["wadan", "所以你就讓時間停下來？"], ["narr", "寂鐘公終於轉過身。他的臉很老，比知時想像的老得多，眼睛裡卻沒有兇狠，只有一種很深很深的累。"], ["ji", "很久以前，我是這座鐘的守鐘人。那時候群島上的節日，全靠這座鐘提醒。"], ["ji", "有一年，兩座島的節日撞在同一天，兩邊都要這座鐘只為自己敲響。"], ["ji", "我敲了東邊的鐘聲，西邊的人說我偏心；我敲了西邊的，東邊的人說我背叛。我兩邊都敲，兩邊都說我吵。"], ["narr", "他低頭看著手裡的鑰匙。"], ["ji", "他們吵了很多年。吵到後來，沒有人記得一開始為了什麼吵，只記得我。"], ["ji", "我就想，如果沒有節日，就沒有誰的節日比較大；如果時間不走，就不會再撞在同一天。"], ["narr", "他舉起鑰匙，對準機芯中央的鎖孔。"], ["ji", "只要再轉一圈，鐘就永遠不會醒來，不會再有吵架，不會再有誰被冷落。這樣不好嗎？"], ["narr", "大廳裡很安靜。知時聽得見自己的心跳，一下，一下，像一座還在走的鐘。"], ["narr", "知時想起千願之島上的噤聲石像。想起拆樓怪手巨人。想起永晝鐘獸，想起無節之影。"], ["narr", "它們說的話都不一樣，可是意思好像都一樣：把不同的東西消掉，就安靜了。"], ["narr", "知時也想起簷簷封住長街的那一刻。那時候，怪手巨人消失了，可是街上的人也走光了。"], ["me", "不好。"], ["narr", "她的聲音在發抖，可是她沒有停。"], ["me", "把不同的全部消掉，是錯的。可是什麼都不准改，也是錯的。"], ["narr", "知時看了簷簷一眼，簷簷低下頭，又抬起來，對她點點頭。"], ["me", "我們在每一座島都看到了。那些吵架，不是因為節日太多，是因為大家不知道別人的節日在做什麼。"], ["ji", "知道了，就不吵了？"], ["narr", "寂鐘公冷笑。"], ["me", "不一定。可是知道了，就會去問，而不是去笑。"]], "c5_win": [["narr", "燈燈往前走了一步，舉起兔子燈："], ["deng", "我以前就是笑的那個人。"], ["deng", "現在我知道阿美族的豐年祭沒有邀請不能亂跳，知道賽夏族祭祖和我們拜拜的心意一樣。我還是喜歡元宵，可是我也想看別人的祭典。"], ["narr", "瓦旦從背簍裡拿出一樣東西。是圖鑑。十六格亮著，每一格的光都不一樣。"], ["wadan", "奶奶說，我們的祖先看山、看月亮、看小米長到哪裡，就知道現在是什麼季節。"], ["wadan", "布農族把一年刻在木板上，達悟族跟著飛魚回來的日子，阿美族跟著收成。我們的時間，本來就跟山下的人不一樣。"], ["narr", "他把圖鑑舉向空蕩蕩的刻度圈。"], ["wadan", "可是不一樣，不代表要拆開。"], ["narr", "十六道光從圖鑑裡飛出去。", {"fx": ["flash"]}], ["narr", "泰雅族的彩虹橋，排灣族的五年祭，鄒族的戰祭；達悟族的飛魚季，布農族的木刻畫曆，魯凱族的冬日獵季；"], ["narr", "邵族的播種祭，阿美族的豐年祭，太魯閣族的感恩祭，卑南族的大獵祭，賽夏族的祖靈祭；"], ["narr", "噶瑪蘭族的海祭，撒奇萊雅族的火神祭，賽德克族的祖靈祭，拉阿魯哇族的聖貝祭，卡那卡那富族的米貢祭。"], ["narr", "十六片刻度，一片一片嵌進機芯的最外圈。每嵌進一片，那一圈就亮起一段，像山稜線上一個接一個點亮的火。"], ["narr", "就在這時，塔外傳來聲音。"], ["narr", "知時跑到窗邊。她看見那座停住的港城裡，有東西在動。不是城裡的人，是從海上來的船，一艘接著一艘。", {"bg": "ships"}], ["narr", "千願之島的船上，農人、牧師和部落的族人並肩站著；簷下長街的船上，湯店阿姨揮著勺子；"], ["narr", "晨昏之田的船上，布農老人抱著他的木刻板，達悟大叔站在船頭；長夜之島的船上，賣湯圓的阿姨和月曆館的老奶奶，帶著一整船的花燈。"], ["narr", "他們沒有喊口號，也沒有拿武器。他們只是在船上，過起自己的節日。"], ["narr", "有人唱歌，有人敲著杵，有人點燈，有人捧著一碗湯圓，有人舉起一串金黃的小米。那些聲音雜在一起，一點也不整齊，可是一點也不吵。"], ["narr", "聲音飛上塔頂，鑽進機芯。", {"bg": "tower"}], ["narr", "內圈的農曆刻度亮了，正月、五月、七月、八月，元宵、端午、中元、中秋。"], ["narr", "第二圈的國曆刻度亮了，四月的清明和兒童節，九月二十八日的教師節，還有那些為了感謝和提醒而定下的日子。"], ["narr", "最外圈，是十六族的季節刻度，跟著小米、飛魚和山的顏色流動。"], ["narr", "三圈刻度，各走各的速度。外圈慢，中圈穩，內圈跟著月亮忽快忽慢。它們不一樣，卻在同一個機芯裡咬合，發出一聲低沉而溫柔的——"], ["book", "喀。", {"fx": ["shake"]}], ["narr", "寂鐘公手裡的鑰匙掉在地上。"], ["narr", "他看著那座鐘，看了很久很久。三圈刻度在他眼前轉動，沒有一圈要求另外兩圈停下來，也沒有一圈被吞掉。"], ["ji", "原來，可以這樣敲。"], ["me", "以前你一次只敲一邊的鐘。可是它們本來就可以一起響。"], ["narr", "寂鐘公彎下腰，撿起鑰匙。他沒有把鑰匙插進鎖孔，而是把它掛回機芯旁邊的一根小釘子上。那根釘子很舊，像是等這把鑰匙等了很多年。"], ["ji", "我太久沒有下塔了。那些新的節日，那些我沒聽過的祭典……"], ["deng", "那你就去看啊！先問清楚規矩，再去看。"], ["narr", "寂鐘公笑了——那是知時第一次看見他笑，皺紋全部擠在一起，像一張揉過又攤平的舊紙。"], ["narr", "後來，群島上的人說，四時鐘塔下多了一位導覽員。他穿著灰袍，說話很慢，最喜歡帶著遊客從千願之島走到長夜之島，一邊走一邊說："], ["ji", "這是阿美族的豐年祭，要受邀才能加入；這是漢人的中元普渡；這是教師節，謝謝老師。"], ["narr", "有人問他為什麼知道得那麼多，他就說："], ["ji", "因為我以前，一個都不肯聽。"], ["narr", "小曆飛到知時面前，書頁嘩啦啦地翻到最後一頁。那一頁上寫著："], ["book", "四時鐘，已復位。"], ["book", "守鐘人，謝謝你們。"], ["narr", "知時還來不及說話，腳下的石階就亮了起來。光從腳底往上爬，爬過她的膝蓋，她的手。"], ["wadan", "妳要回去了。"], ["narr", "知時看著他，看著燈燈和簷簷，看著小曆。她有很多話想說，可是光爬得太快了。"], ["me", "我會記得。彩虹橋，還有奶奶的織布機。"], ["narr", "瓦旦笑了，朝她揮揮手，就像他們在千願之島第一次見面時那樣。"], ["narr", "然後，光淹沒了一切。", {"fx": ["flash"], "bg": "@map"}]], "c5_s_teacher5": [["narr", "第一條街叫職業街。街上每一戶門口都掛著一面小旗子，旗子上寫著一個日子。"], ["narr", "醫院門口寫著護士節，警察局門口寫著警察節，一間小學的校門口，旗子上寫著：教師節　國曆九月二十八日。"], ["deng", "為什麼老師有自己的節日？"], ["me", "因為大家想謝謝他們。"], ["narr", "知時想起學校裡的導師，想起每年九月底黑板上歪歪的「老師辛苦了」。"], ["me", "這些節日叫現代節日，是為了感謝、紀念，或是提醒大家重視某件事，才定下來的。它們大多跟著國曆走。"]], "c5_s_monument": [["narr", "第二條街盡頭是一座紀念廣場，廣場上的石碑刻著國家的紀念日。"]], "c5_s_vendor": [["narr", "再過去，是一片停著的市集。市集裡有越南的河粉攤、印尼的香料店、泰國的甜點鋪，還有一個攤位掛著聖誕樹，一個攤位掛著月亮形狀的燈。"], ["narr", "簷簷飄過去，用屋簷一樣的手輕輕碰了碰那些攤位的招牌："], ["yan", "原來不同地方來的人，也把自己的節日帶來了。"], ["wadan", "就像老街的湯店阿姨。"]], "c5_s_kid": [["narr", "廣場的另一頭，貼著一張停住的海報：四月二十二日，世界地球日，關燈一小時。"], ["narr", "海報旁邊，是一群停在半空中的孩子，手上拿著氣球，他們的衣服上別著一個小小的徽章：四月四日，兒童節。"], ["deng", "現代的節日，好像每一個都在說：別忘了這件事。"], ["me", "別忘了感謝，別忘了地球，別忘了小孩。"], ["me", "傳統節日在說：別忘了季節，別忘了祖先。原住民族的祭典在說：別忘了土地，別忘了一起生活的人。"], ["narr", "她說完這句話的時候，口袋裡的圖鑑輕輕震了一下，十六格同時亮得更清楚了。"]], "c1_e_grandma_talk": [["wadan", "奶奶，我回來了。"], ["narr", "雅外奶奶坐在織布機前，手指在經線上輕輕顫了一下。"], ["wadan", "她以前每天晚上都講彩虹橋的故事給我聽。我們泰雅人遵守祖先的訓誡，男生學打獵，女生學織布，走的時候就能走過彩虹橋，跟祖先相聚。"], ["wadan", "可是部落的哥哥姊姊都去城市了。我常常想，那些規矩是不是早就沒有用了。"], ["me", "這匹布上的紅白菱形……我好像在山下的教堂牆上也看過。"]], "c1_e_paiwan_talk": [["paiwan", "我是從南方來作客的。我的家鄉有五年祭，族人相信祖靈每五年會回到部落探望子孫，大家用刺球的儀式迎接，感謝祖先、思念祖先。"]], "c1_e_tsou_talk": [["tsou", "我們鄒族在男子聚會所舉行戰祭，祈求天神保佑，也讓族人團結在一起。"]], "c1_e_pastor_talk": [["narr", "教堂是部落族人和鎮上的人一起蓋的，白牆上嵌著一排紅白的菱形紋。"], ["wadan", "奶奶說，菱形是祖先的眼睛，祖先在看著我們、保護我們。"], ["pastor", "這座教堂的禮拜，一直是用泰雅族語進行的。大家把祖先的眼睛刻在牆上，是因為信了新的宗教，也沒有忘記自己從哪裡來。"], ["pastor", "我們禱告，是希望家人健康、鄰居和睦。"]], "c1_e_temple_talk": [["temple", "香爐冷冰冰的，唉。"], ["me", "阿伯，廟裡拜的是誰？"], ["temple", "土地公啊，福德正神。保佑田裡收成好，保佑大家平安。"]], "c1_e_argue1_talk": [["farmer", "都是山上的人先亂來，才惹得鐘塔發脾氣！", {"mood": "happy"}]], "c1_e_argue1_after": [["farmer", "……其實我也不知道該怪誰。"]], "c1_e_argue2_talk": [["tribeman", "是廟裡燒那麼多紙錢，燒得滿天灰，才把天弄成這個顏色。"]], "c1_e_argue3_talk": [["churchlady", "你們兩邊都一樣，整天敲鑼打鼓，吵吵鬧鬧……"]], "c1_e_boss1_lock": [["wadan", "石像只要聽到有人怪罪別人，就把聲音吃掉，然後長高一點。"], ["me", "我得先弄清楚：部落、教堂、小廟，大家各自在祈求什麼。也要先清掉附近的灰霧。"]], "c1_e_boss1_win": [["narr", "然後，戴斗笠的阿伯第一個走過去，走到部落的大哥面前，有點彆扭地說："], ["farmer", "我們廟裡，以後少燒一點紙錢。其實……其實土地公也不在意燒多少，心意到了就好。"], ["narr", "部落大哥愣了愣，伸出手："], ["tribeman", "我們的祭典，到時候也請你們來看。不過要先學規矩。"], ["narr", "一聲、兩聲、三聲。問候的聲音從廣場三面升起，像清晨田裡的蛙鳴，一開始零零落落，後來連成一片。"], ["narr", "噤聲石像開始顫抖。它想張嘴吸氣，卻吸不進任何一句怪罪的話。", {"fx": ["shake"]}], ["narr", "那些互相問候的聲音太多、太亮，從它的石縫裡灌進去，把它撐得裂開。"], ["narr", "它巨大的身軀發出最後一聲沉悶的響，像一顆悶了很久的雷終於落下，碎成一地灰白的石屑。"], ["narr", "石屑之中，有一樣東西在發光。那是一片弧形的碎片，上面刻著山、雲，和一座細細的彩虹。", {"fx": ["flash"]}], ["narr", "知時把它撿起來，歲時圖鑑在她懷裡嘩地翻開，碎片落進第一個空格，空格亮了。"], ["book", "泰雅族｜彩虹橋的約定。"], ["narr", "第二格、第三格也跟著亮起："], ["book", "排灣族｜五年祭；鄒族｜戰祭。"], ["narr", "山上，傳來一陣喀噠喀噠的聲音，清脆、規律，像有人在山谷裡輕輕敲著木頭。"], ["narr", "瓦旦整個人僵住，接著拔腿往山上跑。知時跟在後面，跑進那個小院子。", {"bg": "loom"}], ["narr", "奶奶雅外的手正推著梭子，一來一回，一來一回。她抬起頭，看見滿頭大汗的孫子，笑了。"], ["grandma", "回來啦，坐下，奶奶教你分線。"], ["narr", "瓦旦在知時身邊坐下。他沒有說話，只是很用力地點頭。"], ["narr", "那天夜裡，瓦旦收拾好背簍，站在知時面前。"], ["wadan", "我跟你去。我想知道，那些老規矩到底還有沒有用。我想自己去找答案。"], ["narr", "知時翻開圖鑑。頁緣的小字悄悄改變了："], ["book", "四時鐘，尚餘三十刻。", {"bg": "@map"}]], "c1_e_boss1_pre": [["narr", "傍晚，知時站在廣場中央，站在噤聲石像的影子裡。"], ["me", "阿伯，你們拜土地公，是希望什麼？"], ["narr", "阿伯張開嘴，聲音竟然回來了："], ["temple", "希望……收成好，大家平安。"], ["me", "牧師，你們禱告，是希望什麼？"], ["pastor", "希望家人健康，鄰居和睦。"], ["me", "瓦旦，你奶奶講彩虹橋，是希望什麼？"], ["narr", "瓦旦看著知時，又看看山上那排沉默的竹屋。"], ["wadan", "希望我們好好過日子，不要忘記祖先。"], ["narr", "廣場上安靜了很久。噤聲石像張開那道直線般的嘴，想把這片安靜裡最後一點聲音也吸走！"], ["narr", "用你學到的知識，讓問候的聲音蓋過怪罪的聲音！"]], "c2_e_boatman_talk": [["boatman", "我阿公那時候，大船一艘接一艘進來，貨堆得比人還高。港口淤積以後，老街就慢慢沒落了。"]], "c2_e_yan_talk": [["yan", "街頭的布莊，前面賣布，後面是一家人吃飯的廳，樓上是睡覺的房間。一棟房子就是一整個家的一天。"], ["yan", "街中段的廟口最熱鬧，大家都來拜拜，人一多，賣菜的、賣餅的就跟著擺攤，一擺就擺了一百年。市集是長在人的腳步上的。"], ["wadan", "我們部落不是這樣。住的地方在部落，種小米在山坡上的田，打獵在更深的山裡的獵場。這裡把吃飯、睡覺、做生意，全部疊在同一棟房子裡。"], ["me", "因為這裡地小人多，大家都要靠著港口和廟口。你們那裡山大，要跟著山走。"], ["wadan", "都是看自己住的地方，決定怎麼生活。"]], "c2_e_cloth_talk": [["cloth", "我們家布莊開了三代。前面做生意，後面和樓上住人，騎樓給客人遮陽避雨。"]], "c2_e_craft_talk": [["craft", "排灣族和魯凱族常見的百步蛇紋，代表身分與地位；賽夏族像閃電的紋路，提醒人要勤勞；泰雅族和賽夏族的菱形紋，是祖先的眼睛；達悟族拼板舟上的大船之眼，保佑出海的人平安回家。"], ["craft", "這些不是隨便畫的花樣，是每一族說給自己聽的話。看可以，用心看。"]], "c2_e_soup_talk": [["soup", "我是幾年前嫁到島上的。我跟街上的阿婆學會包粽子，阿婆跟我學會做春捲。"], ["soup", "來，喝碗湯。香茅和魚露煮的。"]], "c2_e_basket_talk": [["basket", "房子保住了，生意卻做不成，那還住在這裡做什麼？"], ["me", "老街要有人、有生意，才是活的。"]], "c2_e_boss2_lock": [["yan", "它的鐵爪好可怕……你們先多認識這條街吧：布莊、廟口、還有街上的人。"], ["me", "我想先聽簷簷、布莊老闆和湯店老闆娘說說這條街，也把灰霧清掉。"]], "c2_e_boss2_win": [["narr", "巨人的鐵爪敲下來，敲在騎樓上，騎樓沒有碎；騎樓底下的人也沒有逃，他們繼續吃飯、吵嘴、大笑。", {"fx": ["shake"]}], ["narr", "那些聲音沿著紅磚柱子往上爬，爬進巨人的鐵爪，爬進它灰色的身體。"], ["narr", "巨人搖晃了一下，兩下，終於跪在淺淺的港灣裡，變成一堆不再動的灰色石塊。"], ["narr", "石塊之間，冒出了一株小小的綠芽。"], ["narr", "簷簷落在知時肩上。它的瓦片身體重新變回暖暖的紅色。"], ["yan", "保存，不是凍結。"], ["narr", "它說，像在背一句剛學會的話。"], ["yan", "我要跟你們走。我想看看，別的地方的人是怎麼把舊東西和新東西一起過下去的。"], ["narr", "簷簷跳回知時肩上，決定繼續跟著大家走遍下一座島！"], ["narr", "知時翻開圖鑑。這一章沒有新的碎片，可是在空格旁邊，多了一張小小的速寫：一條騎樓長街，街上的人說著不同的語言。"], ["book", "四時鐘，尚餘二十四刻。"]], "c2_e_boss2_pre": [["narr", "傍晚，巨人又來了。這一次，它的鐵爪還沒舉起，就看見整條街亮著燈。", {"bg": "lantern"}], ["narr", "老店門口掛著燈籠，新住民小吃店飄著湯香，廟口的攤子一路擺到海邊，騎樓下坐滿了人。"], ["narr", "有阿公，有小孩，有說著不同語言的媽媽，大家擠在一起吃飯、吵嘴、大笑。"], ["narr", "巨人胸口那張「拆除令」，墨跡開始暈開。"], ["giant", "舊街，無用。"], ["narr", "它的聲音像混凝土攪拌機。"], ["yan", "舊街不是沒用，舊街只是需要新的人一起住進來！", {"mood": "happy"}], ["narr", "簷簷站在街中央，大聲地說。它張開雙手，屋簷伸了出去。"], ["narr", "這一次不是封住門窗，而是在所有人頭頂撐起一片長長的騎樓，像一面盾牌。巨人舉起鐵爪！", {"bg": "@map"}]], "c3_e_oldfarmer_talk": [["oldfarmer", "我種了一輩子的田，從來沒有一天不知道今天該做什麼。以前沒有電燈，日出而作、日入而息，跟著季節走。"]], "c3_e_li_talk": [["narr", "曆書屋裡貼滿日曆。小曆是一本日曆變成的精靈，此刻卻被撕成兩半：左半邊是紅色的農曆，右半邊是黑色的陽曆。"], ["li", "鐘獸說，現在已經沒有人用農曆了，我是沒用的舊東西。"], ["li", "它也跟我說，我只會數日子，不知道什麼時候該播種、什麼時候該拜拜，我是沒有根的新東西。所以我們吵架了，然後就裂開了。"], ["me", "我不知道怎麼把你們黏回去，可是我知道有人可以教我們。"]], "c3_e_li_after": [["li", "你們去問山上、海邊和獵人吧。"]], "c3_e_bunun_talk": [["bunun", "這是我們布農族的木刻畫曆。什麼時候開墾、播種小米、除草、收割、打獵、舉行祭儀，都刻在上面。以前我們沒有文字，祭典祭儀一代一代用嘴巴傳下來，後來有人把它刻在木板上，讓族人照著過日子。"], ["bunun", "每個部落刻的符號不太一樣，但道理一樣：跟著季節走，跟著天氣走。山會告訴你時間。"], ["wadan", "可是現在山不說話了。"], ["bunun", "那你就要比山記得更清楚。"]], "c3_e_tao_talk": [["narr", "沙灘上排著拼板舟，船頭畫著一圈一圈的大眼睛。"], ["tao", "每年二月到九月，是我們的飛魚季。飛魚要來之前舉行招魚祭，祈求漁獲豐收；捕到的飛魚晒乾收好，舉行收藏祭；最後一次吃飛魚乾，舉行終食祭。"], ["tao", "飛魚要留給明年。什麼時候能捕、什麼時候能吃，都有規矩。除了尊敬飛魚，也是讓海裡的魚一直都有。"]], "c3_e_rukai_talk": [["rukai", "我們魯凱族打獵的季節是冬天，因為天氣冷，獵物可以保存得比較久；夏天是農忙季節，又常下雨，所以不上山打獵。"], ["rukai", "這些事，以後你都要告訴你的孩子。"]], "c3_e_house3_talk": [["teacher", "我們家廚房牆上也有一本農民曆。誰家要結婚、要搬家，都會先翻一翻。"], ["teacher", "上班上學看陽曆，一個星期七天，星期六、星期天休息。"]], "c3_e_boss3_lock": [["li", "要先修好我……去問山上的布農族長者、海邊的達悟族叔叔，還有路上的魯凱族獵人吧。"], ["me", "先把灰霧清掉，再聽聽大家怎麼看季節。"]], "c3_e_boss3_win": [["narr", "鐘獸咬著太陽的牙齒開始鬆動。"], ["oldfarmer", "春天整地。"], ["narr", "老農夫在田埂上大喊。"], ["tao", "二月，招魚祭！", {"mood": "happy"}], ["narr", "達悟族的叔叔站在拼板舟上喊。"], ["rukai", "冬天上山！", {"mood": "happy"}], ["narr", "魯凱族的獵人喊。"], ["narr", "每一聲呼喊，都像一隻手，把太陽往西邊推一點。鐘獸的齒輪卡住、發燙、冒煙，最後發出一聲長長的嘆息，張開了嘴。"], ["narr", "太陽滾落下去，滾向海的另一頭。", {"bg": "sunset"}], ["narr", "天空第一次出現了顏色。先是金黃，再是橘紅，然後是紫，然後是深藍。"], ["narr", "梯田裡的水映著晚霞，像一層一層打翻的顏料。老農夫站在田埂上，看著久違的黃昏，眼淚流了滿臉。"], ["oldfarmer", "天黑了，可以回家吃飯了。"], ["narr", "第二天清晨，太陽從東邊升起。農夫們把秧苗插進田裡。海面上，一尾銀色的飛魚躍出水面，在晨光裡畫出一道弧線。"], ["narr", "鐘獸碎裂的齒輪之間，散落著三片碎片。知時把它們放進圖鑑：", {"bg": "@map"}], ["book", "雅美族（達悟族）｜飛魚季。布農族｜木刻畫曆。魯凱族｜冬天的獵季。"], ["narr", "瓦旦看著亮起來的格子，忽然說："], ["wadan", "長者說，我要比山記得更清楚。"], ["wadan", "我以前覺得那些都是老人家的事。可是剛才，是那些老人家的事把太陽推下去的。"], ["narr", "知時沒有接話，只是把圖鑑遞給他，讓他自己看那三格光。"], ["narr", "圖鑑頁緣的小字，在晨光裡慢慢浮現。這一次，字的旁邊多了一行更小的字，像有人用顫抖的手寫上去的："], ["book", "四時鐘，尚餘十八刻。"], ["book", "守鐘人在看著你們。"]], "c3_e_boss3_pre": [["narr", "他們走到永晝鐘獸面前時，鐘獸咬著太陽，喉嚨裡發出齒輪摩擦的低吼。"], ["beast", "時間不需要走。只要永遠是正午，就永遠不會天黑，永遠不會有人在黑夜裡害怕。永遠是同一天，就永遠不會有人搞錯日子。"], ["narr", "小曆飛到半空中，嘩啦嘩啦地翻動書頁。"], ["li", "可是沒有天黑，就沒有休息。沒有冬天，就沒有春天。"], ["li", "沒有季節，種田的人不知道何時插秧，海邊的人等不到飛魚，山裡的人不知道何時上山。"], ["narr", "它的每一頁都亮起來，紅色的農曆與黑色的陽曆交錯旋轉，像一個巨大的轉盤。"], ["li", "節氣輪轉！", {"mood": "happy"}], ["narr", "瓦旦站上一塊大石頭，閉上眼睛。他想起長者的木刻畫曆，想起那些刻痕的順序：開墾、播種、除草、收割、打獵。"], ["narr", "他輕聲地，一項一項念出來，像在背奶奶教他的話。他每念一個，小曆的轉盤就跟著轉一格。"]], "c4_e_tangyuan_talk": [["tangyuan", "以前啊，除夕圍爐、元宵吃湯圓、端午包粽子、中秋賞月……現在都想不起來是哪一天了。"]], "c4_e_deng_talk": [["deng", "正月十五、正月十五！今天就是元宵節！大家快出來賞燈、猜燈謎、吃湯圓！", {"mood": "happy"}], ["deng", "你是山上來的？我知道你們，祭典都很奇怪，整晚圍成一圈跳來跳去，哪有我們元宵賞燈那麼漂亮。"], ["narr", "瓦旦的臉僵了一下。他沒有回嘴，只是把背簍的帶子握得很緊。"], ["me", "燈燈，你想不想知道，為什麼這裡每天都一樣？跟我們去祭典月曆館吧。"]], "c4_e_keeper_talk": [["keeper", "這是祭典月曆館。壁畫從一月畫到十二月，現在全褪成灰色了。要把日子放回去，它們才會亮。"], ["keeper", "臺灣的原住民族有很多族，每一族有自己的祭典。你們想看，就慢慢看，不必全部背起來。"]], "c4_e_p1_win": [["narr", "小曆飛上去，正月十五、五月初五、七月十五、八月十五，一格一格放好，門就開了。"]], "c4_e_p1_intro": [["narr", "第一道門上刻著四個空格，要依農曆的順序放進元宵、端午、中元、中秋。"], ["li", "交給我！", {"mood": "happy"}]], "c4_e_p2_win": [["narr", "簷簷記得老街廟口每一個節日都辦過什麼。第二道門也開了。"]], "c4_e_p2_intro": [["narr", "第二道門要把賞燈、划龍舟、吃月餅、吃團圓飯，配上它們的節日。"], ["yan", "老街廟口每一個節日都辦過什麼，我都記得！", {"mood": "happy"}]], "c4_e_p3_win": [["narr", "知時把「清明」放進了國曆的那一圈。轉盤喀噠一聲，全部亮了。"], ["narr", "燈燈回到隊伍！他的「燈謎火花」和「千燈齊放」帶著節慶的力量。"]], "c4_e_p3_intro": [["narr", "第三道門後面，就是燈燈。"], ["narr", "他被關在一個籠子裡，籠門是一個圓圓的轉盤，外圈寫著農曆的月份，內圈寫著國曆的月份。轉盤旁邊漂著一個發光的字：清明。"], ["deng", "放進去就開了！清明也是傳統節日，放進農曆那一圈！", {"mood": "happy"}], ["narr", "簷簷伸出手，就要放下去。"], ["li", "等一下！清明是節氣，它跟著太陽走，每年都在國曆四月初。它是傳統節日，可是它不屬於農曆那一圈！", {"mood": "happy"}], ["narr", "知時屏住呼吸。"]], "c4_e_boss4_lock": [["me", "灰霧還太濃了，先清掉一些再前進。"]], "c4_e_boss4_win": [["narr", "念到最後，那盞小小的燈亮得像一顆太陽。"], ["deng", "千燈齊放！", {"mood": "happy"}], ["narr", "光從兔子燈裡湧出來，分成一千盞、一萬盞，每一盞都是不一樣的形狀：有的是兔子，有的是飛魚，有的是一串小米，有的是一圈花環。", {"fx": ["flash"]}], ["narr", "無節之影淒叫著往後退，它的身體被那些各不相同的光照得千瘡百孔，最後散成一片片黑色的紙灰，飄落下來，消失了。"], ["narr", "黑暗散去了。他們站在節慶大街上，頭頂的月亮變圓了，整條街的燈籠一盞接一盞亮起來。", {"bg": "@map"}], ["narr", "賣湯圓的阿姨忽然拍了拍額頭："], ["tangyuan", "哎呀，今天是元宵！", {"mood": "happy"}], ["narr", "燈燈走到瓦旦面前。他抓著兔子燈的竹棍，抓得指節都白了。"], ["deng", "對不起。我以前以為只有我們的節日才是節日。"], ["narr", "瓦旦看了他一會兒。"], ["wadan", "下次我們部落的祭典開放參觀，我帶你去。"], ["wadan", "但你要先學規矩，哪裡可以站，哪裡不可以，什麼時候可以拍照，什麼時候要安靜。"], ["narr", "燈燈用力點頭，用力得像要把頭點下來。"], ["narr", "知時翻開圖鑑。十六格都亮著，可是那些光很淡，像隨時會熄滅。頁緣的小字寫著："], ["book", "十六片刻度，已全。請將其送回四時之巔。"], ["book", "四時鐘，尚餘六刻。"]], "c4_e_boss4_pre": [["narr", "黑影從四面八方湧過來，尖叫著：", {"bg": "dark"}], ["shadow", "每一天，都應該一樣！", {"mood": "happy"}], ["narr", "燈燈從打開的籠子裡衝出來，從知時手中接過他的兔子燈。燈是暗的，可是他提得很高，聲音很大："], ["deng", "才不一樣。正月十五是元宵，四月是邵族的播種祭，七月到九月是阿美族的豐年祭，十月是太魯閣族的感恩祭，十二月是卑南族的大獵祭！每一個都不一樣！", {"mood": "happy"}], ["narr", "他每念一個，兔子燈就亮一分。"]], "c5_e_teacher5_talk": [["narr", "職業街上每一戶門口都掛著一面小旗子。小學校門口寫著：教師節　國曆九月二十八日。"], ["deng", "為什麼老師有自己的節日？"], ["me", "因為大家想謝謝他們。這些叫現代節日，是為了感謝、紀念，或是提醒大家重視某件事才定下來的，大多跟著國曆走。"]], "c5_e_nurse_talk": [["nurse", "醫院門口的旗子寫著護士節。每一種工作都有人在默默付出。"]], "c5_e_police_talk": [["police", "警察節是國曆六月十五日，因為警察法在這天公布施行。"]], "c5_e_monument_talk": [["narr", "紀念廣場上的石碑，刻著國家的紀念日：開國紀念日、和平紀念日、國慶日。"]], "c5_e_vendor_talk": [["narr", "市集裡有越南的河粉攤、印尼的香料店、泰國的甜點鋪，還有一個攤位掛著耶誕樹。"], ["yan", "原來不同地方來的人，也把自己的節日帶來了。"], ["wadan", "就像老街的湯店阿姨。"]], "c5_e_kid_talk": [["narr", "一張停住的海報：四月二十二日，世界地球日，關燈一小時。孩子的衣服上別著徽章：四月四日，兒童節。"], ["deng", "現代的節日，好像每一個都在說：別忘了這件事。"], ["me", "別忘了感謝，別忘了地球，別忘了小孩。傳統節日在說：別忘了季節，別忘了祖先。原住民族的祭典在說：別忘了土地，別忘了一起生活的人。"]], "c5_e_boss5_lock": [["me", "要先穿過這座城：職業街、紀念廣場、市集、還有地球日的海報，都去看看吧。也把遺忘霧清掉。"]], "c5_e_boss5_win": [["narr", "燈燈往前走了一步，舉起兔子燈："], ["deng", "我以前就是笑的那個人。"], ["deng", "現在我知道阿美族的豐年祭沒有邀請不能亂跳，知道賽夏族祭祖和我們拜拜的心意一樣。我還是喜歡元宵，可是我也想看別人的祭典。"], ["narr", "瓦旦從背簍裡拿出一樣東西。是圖鑑。十六格亮著，每一格的光都不一樣。"], ["wadan", "奶奶說，我們的祖先看山、看月亮、看小米長到哪裡，就知道現在是什麼季節。"], ["wadan", "布農族把一年刻在木板上，達悟族跟著飛魚回來的日子，阿美族跟著收成。我們的時間，本來就跟山下的人不一樣。"], ["narr", "他把圖鑑舉向空蕩蕩的刻度圈。"], ["wadan", "可是不一樣，不代表要拆開。"], ["narr", "十六道光從圖鑑裡飛出去。", {"fx": ["flash"]}], ["narr", "泰雅族的彩虹橋，排灣族的五年祭，鄒族的戰祭；達悟族的飛魚季，布農族的木刻畫曆，魯凱族的冬日獵季；"], ["narr", "邵族的播種祭，阿美族的豐年祭，太魯閣族的感恩祭，卑南族的大獵祭，賽夏族的祖靈祭；"], ["narr", "噶瑪蘭族的海祭，撒奇萊雅族的火神祭，賽德克族的祖靈祭，拉阿魯哇族的聖貝祭，卡那卡那富族的米貢祭。"], ["narr", "十六片刻度，一片一片嵌進機芯的最外圈。每嵌進一片，那一圈就亮起一段，像山稜線上一個接一個點亮的火。"], ["narr", "就在這時，塔外傳來聲音。"], ["narr", "知時跑到窗邊。她看見那座停住的港城裡，有東西在動。不是城裡的人，是從海上來的船，一艘接著一艘。", {"bg": "ships"}], ["narr", "千願之島的船上，農人、牧師和部落的族人並肩站著；簷下長街的船上，湯店阿姨揮著勺子；"], ["narr", "晨昏之田的船上，布農老人抱著他的木刻板，達悟大叔站在船頭；長夜之島的船上，賣湯圓的阿姨和月曆館的老奶奶，帶著一整船的花燈。"], ["narr", "他們沒有喊口號，也沒有拿武器。他們只是在船上，過起自己的節日。"], ["narr", "有人唱歌，有人敲著杵，有人點燈，有人捧著一碗湯圓，有人舉起一串金黃的小米。那些聲音雜在一起，一點也不整齊，可是一點也不吵。"], ["narr", "聲音飛上塔頂，鑽進機芯。", {"bg": "tower"}], ["narr", "內圈的農曆刻度亮了，正月、五月、七月、八月，元宵、端午、中元、中秋。"], ["narr", "第二圈的國曆刻度亮了，四月的清明和兒童節，九月二十八日的教師節，還有那些為了感謝和提醒而定下的日子。"], ["narr", "最外圈，是十六族的季節刻度，跟著小米、飛魚和山的顏色流動。"], ["narr", "三圈刻度，各走各的速度。外圈慢，中圈穩，內圈跟著月亮忽快忽慢。它們不一樣，卻在同一個機芯裡咬合，發出一聲低沉而溫柔的——"], ["book", "喀。", {"fx": ["shake"]}], ["narr", "寂鐘公手裡的鑰匙掉在地上。"], ["narr", "他看著那座鐘，看了很久很久。三圈刻度在他眼前轉動，沒有一圈要求另外兩圈停下來，也沒有一圈被吞掉。"], ["ji", "原來，可以這樣敲。"], ["me", "以前你一次只敲一邊的鐘。可是它們本來就可以一起響。"], ["narr", "寂鐘公彎下腰，撿起鑰匙。他沒有把鑰匙插進鎖孔，而是把它掛回機芯旁邊的一根小釘子上。那根釘子很舊，像是等這把鑰匙等了很多年。"], ["ji", "我太久沒有下塔了。那些新的節日，那些我沒聽過的祭典……"], ["deng", "那你就去看啊。先問清楚規矩，再去看。"], ["narr", "寂鐘公笑了。那是知時第一次看見他笑，皺紋全部擠在一起，像一張揉過又攤平的舊紙。"], ["narr", "後來，群島上的人說，四時鐘塔下多了一位導覽員。他穿著灰袍，說話很慢，最喜歡帶著遊客從千願之島走到長夜之島，一邊走一邊說："], ["ji", "這是阿美族的豐年祭，要受邀才能加入；這是漢人的中元普渡；這是教師節，謝謝老師。"], ["narr", "有人問他為什麼知道得那麼多，他就說："], ["ji", "因為我以前，一個都不肯聽。"], ["narr", "小曆飛到知時面前，書頁嘩啦啦地翻到最後一頁。那一頁上寫著："], ["book", "四時鐘，已復位。"], ["book", "守鐘人，謝謝你們。"], ["narr", "知時還來不及說話，腳下的石階就亮了起來。光從腳底往上爬，爬過她的膝蓋，她的手。"], ["wadan", "你要回去了。"], ["narr", "知時看著他，看著燈燈和簷簷，看著小曆。她有很多話想說，可是光爬得太快了。"], ["me", "我會記得。彩虹橋，還有奶奶的織布機。"], ["narr", "瓦旦笑了，朝知時揮揮手，就像他們在千願之島第一次見面時那樣。"], ["narr", "然後，光淹沒了一切。", {"fx": ["flash"], "bg": "@map"}]], "c5_e_boss5_pre": [["narr", "四時鐘塔的大門沒有鎖。", {"bg": "tower"}], ["narr", "他們走上旋轉的石階。每走一層，牆上就出現一扇窗，窗外不是港城，而是他們走過的島。"], ["narr", "千願之島上，三個社區的人正在一起修路；簷下長街的騎樓下，有人在擺攤；晨昏之田的稻浪起伏，夕陽正要落進海裡；長夜之島的大街上，花燈一盞一盞亮著。"], ["li", "他們在等。等鐘重新走起來。"], ["narr", "最後一層，是一間圓形的大廳。四時鐘的機芯就在大廳中央，巨大的齒輪一動也不動，最外圈原本該刻著刻度的地方，空了一大片。"], ["narr", "寂鐘公站在機芯前，背對著他們。他的灰袍拖在地上，手裡仍握著那把黃銅鑰匙。他沒有回頭，只是說："], ["ji", "你們走完了。"], ["me", "我們走完了。"], ["narr", "寂鐘公的聲音很疲倦，像一個人在同一個地方站了太久。"], ["ji", "那你們應該看見了。那些島，每一座都在吵。拜土地公的看不起去教堂的，去教堂的看不懂部落的祭典；"], ["ji", "老街的人說新房子沒有靈魂，蓋新房子的人說老街擋了路；過農曆的笑過國曆的，過國曆的忘了節氣；過元宵的，把別人的祭典叫做奇怪。"], ["narr", "燈燈的臉白了一下，然後抬起頭來，沒有躲開。"], ["wadan", "所以你就讓時間停下來？"], ["narr", "寂鐘公終於轉過身。他的臉很老，比知時想像的老得多，眼睛裡卻沒有兇狠，只有一種很深很深的累。"], ["ji", "很久以前，我是這座鐘的守鐘人。那時候群島上的節日，全靠這座鐘提醒。"], ["ji", "有一年，兩座島的節日撞在同一天，兩邊都要這座鐘只為自己敲響。"], ["ji", "我敲了東邊的鐘聲，西邊的人說我偏心；我敲了西邊的，東邊的人說我背叛。我兩邊都敲，兩邊都說我吵。"], ["narr", "他低頭看著手裡的鑰匙。"], ["ji", "他們吵了很多年。吵到後來，沒有人記得一開始為了什麼吵，只記得我。"], ["ji", "我就想，如果沒有節日，就沒有誰的節日比較大；如果時間不走，就不會再撞在同一天。"], ["narr", "他舉起鑰匙，對準機芯中央的鎖孔。"], ["ji", "只要再轉一圈，鐘就永遠不會醒來。不會再有吵架，不會再有誰被冷落。這樣不好嗎？"], ["narr", "大廳裡很安靜。知時聽得見自己的心跳，一下，一下，像一座還在走的鐘。"], ["narr", "知時想起千願之島上的噤聲石像。想起拆樓怪手巨人。想起永晝鐘獸，想起無節之影。"], ["narr", "它們說的話都不一樣，可是意思好像都一樣：把不同的東西消掉，就安靜了。"], ["narr", "知時也想起簷簷封住長街的那一刻。那時候，怪手巨人消失了，可是街上的人也走光了。"], ["me", "不好。"], ["narr", "知時的聲音在發抖，可是她沒有停。"], ["me", "把不同的全部消掉，是錯的。可是什麼都不准改，也是錯的。"], ["narr", "知時看了簷簷一眼，簷簷低下頭，又抬起來，對她點點頭。"], ["me", "我們在每一座島都看到了。那些吵架，不是因為節日太多，是因為大家不知道別人的節日在做什麼。"], ["ji", "知道了，就不吵了？"], ["narr", "寂鐘公冷笑。"], ["me", "不一定。可是知道了，就會去問，而不是去笑。"]]};
const NPCQ = {"grandma": {"kw": "泰雅|彩虹橋|祖靈|原住民族的傳統信仰|神靈", "intro": "瓦旦想考考你，看你聽懂了沒有。", "win": [["wadan", "你記得真快。"]], "item": null}, "paiwan": {"kw": "排灣|五年祭|祖靈", "intro": "", "win": [["paiwan", "說得好。送你一塊歲時糕帶在路上。"]], "item": 1}, "tsou": {"kw": "鄒族|戰祭|天神", "intro": "", "win": [["tsou", "年輕人，記住了，很好。"]], "item": 1}, "pastor": {"kw": "教會|教堂|禮拜|禱告|基督|天主|信仰與現代生活", "intro": "", "win": [["pastor", "願你們一路平安。"]], "item": null}, "temple": {"kw": "土地公|媽祖|廟|漢人的傳統信仰|神明|燒香", "intro": "", "win": [["temple", "{kid}懂得真多。"]], "item": null}, "boatman": {"kw": "沒落|淤積|港|老街的轉變|變遷", "intro": "", "win": [["boatman", "你比我孫子還懂。"]], "item": 1}, "yan": {"kw": "騎樓|市集|廟宇|老街的發展|店鋪", "intro": "", "win": [["yan", "你們是真的有在聽。"]], "item": null}, "cloth": {"kw": "住宅|樓上|店面|騎樓|特色", "intro": "", "win": [["cloth", "下次來買布，算你便宜。"]], "item": null}, "craft": {"kw": "觀光|導覽|保存|文化|老街", "intro": "", "win": [["craft", "用心看的人，才看得懂。"]], "item": 1}, "soup": {"kw": "新住民|移工|多元|不同文化|外國", "intro": "", "win": [["soup", "老街也是我們的家。"]], "item": null}, "oldfarmer": {"kw": "日出|農事|傳統生活|季節|節氣|插秧", "intro": "", "win": [["oldfarmer", "對，就是這樣過日子的。"]], "item": null}, "bunun": {"kw": "木刻|布農|畫曆|口耳相傳", "intro": "", "win": [["bunun", "記住了，很好。"]], "item": null}, "tao": {"kw": "飛魚|雅美|達悟|捕撈", "intro": "", "win": [["tao", "海會記得你的。"]], "item": null}, "rukai": {"kw": "狩獵|打獵|冬|原住民族|季節", "intro": "", "win": [["rukai", "好。"]], "item": 1}, "house3": {"kw": "農民曆|陽曆|星期|週休|行事曆", "intro": "", "win": [["teacher", "你真細心。"]], "item": 1}, "tangyuan": {"kw": "除夕|春節|元宵|端午|中秋|中元|清明|漢人的節慶", "intro": "", "win": [["tangyuan", "對對對！我想起來了！", {"mood": "happy"}]], "item": 1}, "p1": {"q": {"t": "order", "q": "依照農曆的先後順序，排出這四個節日。", "o": ["中秋節", "元宵節", "中元節", "端午節"], "a": [1, 3, 2, 0], "exp": "元宵（正月十五）→端午（五月初五）→中元（七月十五）→中秋（八月十五）。"}}, "p2": {"q": {"t": "match", "q": "把習俗配上它們的節日。", "left": ["賞花燈", "划龍舟", "吃月餅", "吃團圓飯"], "right": ["除夕", "元宵節", "端午節", "中秋節"], "a": [1, 2, 3, 0]}}, "p3": {"q": {"t": "single", "q": "「清明」應該放進轉盤的哪一圈？", "o": ["國曆那一圈：清明是節氣，每年在國曆四月初", "農曆那一圈：傳統節日都是農曆"], "a": 0, "exp": "清明是節氣，跟著太陽走，每年都在國曆四月初。它是傳統節日，但不屬於農曆那一圈。"}}, "teacher5": {"kw": "各行各業|教師節|勞動節|警察節|軍人節|行業", "intro": "", "win": [["teacher", "謝謝你們。"]], "item": null}, "nurse": {"kw": "人生不同階段|兒童節|母親節|父親節|青年節", "intro": "", "win": [["nurse", "答對了！", {"mood": "happy"}]], "item": 1}, "monument": {"kw": "國家重要|開國|國慶|和平紀念|紀念日", "intro": "", "win": [["monument", "記住歷史，才知道我們從哪裡來。"]], "item": null}, "vendor": {"kw": "外來文化|耶誕|潑水|萬聖|情人節", "intro": "", "win": [["vendor", "歡迎來我的家鄉過節！", {"mood": "happy"}]], "item": null}, "kid": {"kw": "議題|地球日|母語|洗手|移民", "intro": "", "win": [["kid", "我會關燈一小時！", {"mood": "happy"}]], "item": null}};
const MURAL_X = {"amis": [["deng", "這個我也會！", {"mood": "happy"}], ["wadan", "不可以。"], ["deng", "為什麼？你們山上的人就是小氣……"], ["keeper", "不是小氣。豐年祭的歌舞，是族人感謝上天、感恩豐收的心意。外人沒有受到邀請，不可以隨意加入。就像別人家吃團圓飯，你不會自己推門進去坐下來。"]], "puyuma": [["deng", "為什麼要戴花環？"], ["keeper", "花環表達尊敬和情誼。戴得越多層，代表越受尊敬。"]], "saisiyat": [["keeper", "這兩邊，一邊是一家人在神桌前拈香，一邊是賽夏族的祖靈祭。他們在做什麼？"], ["deng", "都在……拜祖先。只是拜的方法不一樣，東西不一樣。"], ["keeper", "心意呢？"], ["deng", "心意……是一樣的。"]]};
const DEX = [{"k": "atayal", "g": "泰雅族", "c": "彩虹橋", "src": "★", "ch": 1, "t": "泰雅族人遵守祖先的訓誡，男生學打獵、女生學織布；相信過世後能走過彩虹橋，與祖靈相聚。小米收割後舉行祖靈祭。", "q": {"t": "single", "q": "泰雅族人相信，過世後要通過什麼才能與祖靈相聚？", "o": ["彩虹橋", "大船之眼", "赤榕樹", "木刻畫曆"], "a": 0}}, {"k": "paiwan", "g": "排灣族", "c": "五年祭", "src": "★", "ch": 1, "t": "族人相信祖靈每五年會回到部落探訪子孫，所以每五年舉行一次五年祭，是排灣族規模最盛大的祭典。", "q": {"t": "single", "q": "排灣族為什麼每五年舉行一次五年祭？", "o": ["相信祖靈每五年回部落探訪子孫", "每五年小米才收成一次", "每五年飛魚才會回來", "五年換一次頭目"], "a": 0}}, {"k": "tsou", "g": "鄒族", "c": "戰祭", "src": "★", "ch": 1, "t": "戰祭在男子聚會所舉行，祈求天神的保佑與祝福，也有團結族人的意義。", "q": {"t": "single", "q": "鄒族的戰祭有什麼意義？", "o": ["祈求天神保佑、團結族人", "慶祝飛魚回來", "紀念孔子", "迎接新年煙火"], "a": 0}}, {"k": "tao", "g": "雅美族（達悟族）", "c": "飛魚季", "src": "★", "ch": 3, "t": "每年二到九月是飛魚季，依序舉行招魚祭、收藏祭、終食祭。除了感謝上天、祈求漁獲豐收，也規範捕撈時間，不過度捕撈。", "q": {"t": "single", "q": "達悟族規範捕撈飛魚的時間，主要是為了什麼？", "o": ["讓海裡的魚一直都有", "讓別族不能捕魚", "讓飛魚長得更大隻", "方便觀光客拍照"], "a": 0}}, {"k": "bunun", "g": "布農族", "c": "木刻畫曆", "src": "★", "ch": 3, "t": "布農族用刀子在木板上刻畫圖形符號，記錄一整年要做的事，提醒族人什麼時候該做什麼。小米播種祭時，男子圍成一圈合唱祈禱小米豐收歌。", "q": {"t": "single", "q": "布農族的木刻畫曆，功能最像現代的什麼？", "o": ["行事曆", "地圖", "字典", "存摺"], "a": 0}}, {"k": "rukai", "g": "魯凱族", "c": "冬日獵季", "src": "★", "ch": 3, "t": "冬天天氣冷，獵物比較能保存，所以魯凱族在冬天打獵；夏天農忙又多雨，不上山打獵。小米收穫祭時，頭目會把收成分給需要的族人。", "q": {"t": "single", "q": "魯凱族為什麼選在冬天打獵？", "o": ["天氣冷，獵物比較能保存", "冬天才有飛魚", "冬天要過元宵節", "冬天比較熱鬧"], "a": 0}}, {"k": "thao", "g": "邵族", "c": "播種祭", "src": "★", "ch": 4, "t": "邵族在國曆四月舉行播種祭，祈求作物順利成長。祖靈祭開始前，族人以杵擊石，敲出清脆的舂石音。", "q": {"t": "single", "q": "邵族的播種祭大約在國曆幾月？", "o": ["四月", "七月", "十月", "十二月"], "a": 0}}, {"k": "amis", "g": "阿美族", "c": "豐年祭", "src": "★", "ch": 4, "t": "國曆七到九月舉行，感謝祖靈庇佑、慶祝一年的豐收，是阿美族人的過年。祭典歌舞是族人的心意，外人沒有受邀，不可以隨意加入。", "q": {"t": "single", "q": "參觀阿美族豐年祭時，哪一個做法最恰當？", "o": ["沒有受邀不隨意加入歌舞", "直接衝進圓圈一起跳", "大聲取笑舞步", "隨意拿走祭品"], "a": 0}}, {"k": "truku", "g": "太魯閣族", "c": "感恩祭", "src": "★", "ch": 4, "t": "國曆十月小米收割後舉行感恩祭，感謝祖靈一整年的庇佑讓五穀豐收，也祈求來年家庭安康。祖靈祭由祭司主祭。", "q": {"t": "single", "q": "太魯閣族的感恩祭在什麼時候舉行？", "o": ["國曆十月小米收割後", "國曆一月一日", "農曆五月五日", "每五年一次"], "a": 0}}, {"k": "puyuma", "g": "卑南族", "c": "大獵祭", "src": "★", "ch": 4, "t": "國曆十二月舉行，長老帶年輕男子到野地學習狩獵技巧；回到部落時，婦女和孩子盛裝迎接，為他們戴上花環。", "q": {"t": "single", "q": "卑南族大獵祭的重要意義是什麼？", "o": ["傳承狩獵技巧", "慶祝國慶", "祈求飛魚回來", "比賽誰的燈籠最亮"], "a": 0}}, {"k": "saisiyat", "g": "賽夏族", "c": "祖靈祭", "src": "★", "ch": 4, "t": "祖靈祭時用竹杯裝酒、竹籤串豬肉，還有糯米糕，獻給祖靈；和漢人拜祖先的心意相同。另有矮靈祭，祈求平安。", "q": {"t": "single", "q": "賽夏族的祖靈祭和漢人的清明節，有什麼相同的意義？", "o": ["祭拜祖先", "慶祝新年", "划龍舟", "交換禮物"], "a": 0}}, {"k": "kavalan", "g": "噶瑪蘭族", "c": "海祭", "src": "☆", "ch": 4, "t": "每年春夏交替時，在部落附近的海邊舉行海祭，祭拜祖靈及掌管海洋的神靈。", "q": {"t": "single", "q": "噶瑪蘭族的海祭在哪裡舉行？", "o": ["部落附近的海邊", "高山的獵場", "城市的廣場", "廟宇裡"], "a": 0}}, {"k": "sakizaya", "g": "撒奇萊雅族", "c": "火神祭", "src": "☆", "ch": 4, "t": "火神祭是追思祖先的祭典，祈求族人順心平安。", "q": {"t": "single", "q": "撒奇萊雅族的火神祭，主要在做什麼？", "o": ["追思祖先、祈求平安", "慶祝小孩生日", "比賽划船", "販賣商品"], "a": 0}}, {"k": "seediq", "g": "賽德克族", "c": "祖靈祭", "src": "☆", "ch": 4, "t": "小米收割後舉行祖靈祭，由頭目或長老討論決定時間，族人把祭品綁在竹子上獻給祖靈。", "q": {"t": "single", "q": "賽德克族的祖靈祭在什麼時候舉行？", "o": ["小米收割之後", "飛魚季開始時", "農曆正月十五", "國曆十二月二十五日"], "a": 0}}, {"k": "hla", "g": "拉阿魯哇族", "c": "聖貝祭", "src": "☆", "ch": 4, "t": "每年舉行聖貝祭，祈求平安與農獵豐收。", "q": {"t": "single", "q": "拉阿魯哇族舉行聖貝祭，是為了祈求什麼？", "o": ["平安與農獵豐收", "考試順利", "生意興隆", "房子不被拆"], "a": 0}}, {"k": "kana", "g": "卡那卡那富族", "c": "米貢祭", "src": "★", "ch": 4, "t": "每年十月左右小米收割後舉行米貢祭，感謝傳說中給予小米種子、傳授農耕的小矮人。", "q": {"t": "single", "q": "卡那卡那富族的米貢祭是為了感謝誰？", "o": ["傳授農耕、給予小米的小矮人", "海上的守護神", "至聖先師孔子", "城市的市長"], "a": 0}}];
const MURAL_ORDER = ["thao", "amis", "truku", "puyuma", "saisiyat", "kavalan", "sakizaya", "seediq", "hla", "kana"];


// ==== art/15b_dexart.js ====
// ===== 歲時圖鑑拼圖：16 族歲時祭典組成一幅「四季歲時圖」 =====
const DexArt = (() => {
 const N = 4,
  C = 200,
  W = N * C,
  INK = "#4a3a2a";
 // ---- 拼圖邊緣（同一條邊兩側共用同一組點，所以一定拼得起來）----
 const TAB = [[0, 0], [0.34, 0], [0.4, 0.02], [0.38, 0.1], [0.34, 0.2], [0.4, 0.29], [0.5, 0.31], [0.6, 0.29], [0.66, 0.2], [0.62, 0.1], [0.6, 0.02], [0.66, 0], [1, 0]];
 function smooth(pts, n) {
  const out = [];
  for (let i = 0; i < pts.length - 1; i++) {
   const p0 = pts[Math.max(0, i - 1)],
    p1 = pts[i],
    p2 = pts[i + 1],
    p3 = pts[Math.min(pts.length - 1, i + 2)];
   for (let k = 0; k < n; k++) {
    const t = k / n,
     t2 = t * t,
     t3 = t2 * t;
    out.push([0, 1].map((j) => 0.5 * (2 * p1[j] + (-p0[j] + p2[j]) * t + (2 * p0[j] - 5 * p1[j] + 4 * p2[j] - p3[j]) * t2 + (-p0[j] + 3 * p1[j] - 3 * p2[j] + p3[j]) * t3)));
   }
  }
  return (out.push(pts[pts.length - 1]), out);
 }
 const SHAPE = smooth(TAB, 6).map(([u, v]) => [u, v * 0.78]);
 function edge(x0, y0, x1, y1, s) {
  // s=0 平邊；±1 凸出方向
  if (!s) return [[x0, y0], [x1, y1]];
  const dx = x1 - x0,
   dy = y1 - y0,
   L = Math.hypot(dx, dy),
   nx = (-dy / L) * s,
   ny = (dx / L) * s;
  return SHAPE.map(([u, v]) => [x0 + dx * u + nx * v * L, y0 + dy * u + ny * v * L]);
 }
 const hs = (r, c) => ((r * 7 + c * 3) % 2 ? 1 : -1),
  vs = (r, c) => ((r * 5 + c * 11) % 2 ? -1 : 1);
 const H = (r, c) => (r <= 0 || r >= N ? 0 : hs(r, c)),
  V = (r, c) => (c <= 0 || c >= N ? 0 : vs(r, c));
 const pathCache = {};
 function piecePath(i) {
  if (pathCache[i]) return pathCache[i];
  const r = Math.floor(i / N),
   c = i % N,
   x = c * C,
   y = r * C;
  const top = edge(x, y, x + C, y, H(r, c)),
   right = edge(x + C, y, x + C, y + C, V(r, c + 1)),
   bottom = edge(x, y + C, x + C, y + C, H(r + 1, c)).reverse(),
   left = edge(x, y, x, y + C, V(r, c)).reverse();
  const pts = top.concat(right.slice(1), bottom.slice(1), left.slice(1));
  return (pathCache[i] = "M" + pts.map((p) => p[0].toFixed(1) + " " + p[1].toFixed(1)).join("L") + "Z");
 }
 // ---- 共用小筆觸 ----
 const sun = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c || "#f6c45a"}" opacity=".9"/>`;
 const hill = (y, c, amp, ph) => {
  let d = `M0 ${y}`;
  for (let x = 0; x <= 200; x += 20) d += ` Q${x + 10} ${y - amp * Math.sin((x + ph) / 30)} ${x + 20} ${y}`;
  return `<path d="${d} V200 H0Z" fill="${c}"/>`;
 };
 const grass = (y) => hill(y, "#8fbf6a", 6, 10) + hill(y + 14, "#77a957", 5, 40);
 const sea = (y) => `<rect x="0" y="${y}" width="200" height="${200 - y}" fill="#6fa9c9"/>${[0, 1, 2].map((k) => `<path d="M0 ${y + 14 + k * 18} q25 -8 50 0 t50 0 t50 0 t50 0" stroke="#e8f4f8" stroke-width="3" fill="none" opacity=".7"/>`).join("")}`;
 const person = (x, y, s, body, head) =>
  `<g transform="translate(${x} ${y}) scale(${s || 1})"><circle cx="0" cy="-30" r="8" fill="${head || "#f2c9a0"}" stroke="${INK}" stroke-width="1.5"/><path d="M-9 -20 Q0 -24 9 -20 L12 6 H-12Z" fill="${body || "#c0392b"}" stroke="${INK}" stroke-width="1.5"/><path d="M-6 6v12M6 6v12" stroke="${INK}" stroke-width="3" stroke-linecap="round"/></g>`;
 const millet = (x, y, s) =>
  `<g transform="translate(${x} ${y}) scale(${s || 1})" stroke="#7a5a1a" stroke-width="2" fill="none"><path d="M0 0 Q2 -30 12 -48"/><path d="M0 0 Q-3 -26 -14 -44"/><path d="M0 0 V-50"/></g><g transform="translate(${x} ${y}) scale(${s || 1})" fill="#e9b949">${[[12, -50], [-14, -46], [0, -54]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="5" ry="12" transform="rotate(${a} ${a} ${b})"/>`).join("")}</g>`;
 const diamonds = (x, y, n, c) => Array.from({ length: n }, (_, k) => `<path d="M${x + k * 16} ${y} l7 -7 l7 7 l-7 7z" fill="${c || "#c0392b"}" stroke="${INK}" stroke-width="1"/>`).join("");
 // ---- 16 幅小畫（各 200×200）----
 const ART = {
  atayal: () =>
   `${hill(120, "#a9c7a0", 18, 0)}${hill(140, "#7fae7a", 14, 50)}${["#e5675a", "#f0a24e", "#f2d35b", "#8cc66d", "#5aa6d6", "#8a74c9"].map((c, k) => `<path d="M${30 + k * 6} 150 A${70 - k * 6} ${80 - k * 6} 0 0 1 ${170 - k * 6} 150" stroke="${c}" stroke-width="6" fill="none" opacity=".85"/>`).join("")}${person(100, 168, 0.8, "#fdf6e3")}${diamonds(70, 186, 4)}`,
  paiwan: () =>
   `${grass(150)}<g stroke="#8a6a2a" stroke-width="5" stroke-linecap="round"><path d="M50 190 L80 40"/><path d="M100 190 V30"/><path d="M150 190 L120 40"/></g><circle cx="100" cy="24" r="12" fill="#d9a35b" stroke="${INK}" stroke-width="2"/><path d="M90 18l20 12M90 30l20 -12M88 24h24" stroke="${INK}" stroke-width="1.5"/>${person(40, 190, 0.7, "#2c3e50")}${person(160, 190, 0.7, "#2c3e50")}`,
  tsou: () =>
   `${grass(160)}<path d="M40 110 L100 50 L160 110Z" fill="#c9a76a" stroke="${INK}" stroke-width="2"/><path d="M48 104 L100 58 L152 104" stroke="#a88648" stroke-width="3" fill="none"/><rect x="56" y="110" width="88" height="34" fill="#a2783c" stroke="${INK}" stroke-width="2"/>${[60, 80, 100, 120, 140].map((x) => `<path d="M${x} 144 v22" stroke="${INK}" stroke-width="3"/>`).join("")}<g fill="#d9473a"><circle cx="100" cy="46" r="6"/><circle cx="92" cy="40" r="4"/><circle cx="108" cy="40" r="4"/></g>`,
  tao: () =>
   `${sun(160, 40, 18)}${sea(110)}<path d="M30 112 Q100 150 170 112 L160 96 Q100 126 40 96Z" fill="#f4ecd8" stroke="${INK}" stroke-width="2"/><path d="M40 96 L28 76 M160 96 L172 76" stroke="${INK}" stroke-width="4" stroke-linecap="round"/>${[60, 100, 140].map((x) => `<circle cx="${x}" cy="114" r="6" fill="none" stroke="#c0392b" stroke-width="3"/><circle cx="${x}" cy="114" r="2" fill="${INK}"/>`).join("")}<g fill="#5b7fa8" stroke="${INK}" stroke-width="1"><path d="M40 60 q14 -8 28 0 q-14 6 -28 0z M52 58 l10 -12 l2 10z"/><path d="M110 72 q14 -8 28 0 q-14 6 -28 0z M122 70 l10 -12 l2 10z"/></g>`,
  bunun: () =>
   `<rect x="0" y="0" width="200" height="200" fill="#efe1c0"/><rect x="34" y="30" width="132" height="140" rx="8" fill="#b98a52" stroke="${INK}" stroke-width="3"/>${[0, 1, 2, 3, 4].map((k) => `<path d="M44 ${54 + k * 24} h112" stroke="#8a5f2c" stroke-width="2"/>`).join("")}<g stroke="${INK}" stroke-width="2.5" fill="none"><path d="M56 46 l8 -8 l8 8"/><circle cx="96" cy="42" r="6"/><path d="M120 38 v10 M116 43 h8"/><path d="M58 70 q8 -10 16 0"/><path d="M92 62 l8 14 l8 -14"/><path d="M128 64 h14 M135 64 v12"/><path d="M60 92 h12 v8 h-12z"/><path d="M100 88 q6 10 0 16"/><path d="M130 86 l8 8 l8 -8"/></g>${millet(170, 190, 0.6)}`,
  rukai: () =>
   `<rect x="0" y="0" width="200" height="200" fill="#dfe6ee"/>${sun(150, 40, 16, "#fdfaf0")}${hill(130, "#f4f7fb", 22, 0)}${hill(155, "#e3eaf2", 14, 60)}${Array.from({ length: 14 }, (_, k) => `<circle cx="${(k * 53) % 200}" cy="${(k * 37) % 120 + 10}" r="2.5" fill="#fff"/>`).join("")}<g transform="translate(70 120)"><path d="M0 50 V0" stroke="#5f8a46" stroke-width="3"/><path d="M0 0 q-16 -10 -22 -30 q14 6 22 20 q8 -14 22 -20 q-6 20 -22 30z" fill="#fff" stroke="${INK}" stroke-width="1.5"/></g><path d="M120 170 q20 -60 40 0" stroke="#8a5a2a" stroke-width="4" fill="none"/><path d="M120 170 h40" stroke="${INK}" stroke-width="1.5"/>`,
  thao: () =>
   `${hill(90, "#9cc28a", 16, 20)}<rect x="0" y="100" width="200" height="40" fill="#79b3c9"/>${grass(140)}<ellipse cx="100" cy="176" rx="40" ry="10" fill="#9a9a8a" stroke="${INK}" stroke-width="2"/>${[70, 100, 130].map((x, k) => `<rect x="${x - 5}" y="${110 + (k % 2) * 16}" width="10" height="56" rx="4" fill="#b98a52" stroke="${INK}" stroke-width="2"/>`).join("")}<g stroke="#f6c45a" stroke-width="2"><path d="M60 160 l-10 -6M140 160 l10 -6M100 150 v-8"/></g>`,
  amis: () =>
   `${grass(150)}${sun(100, 46, 22)}${[30, 60, 90, 120, 150, 175].map((x, k) => person(x, 176 - (k % 2) * 6, 0.8, "#d63b2f")).join("")}<path d="M30 160 Q100 150 175 160" stroke="#f2d35b" stroke-width="3" fill="none"/>`,
  truku: () =>
   `${hill(140, "#86b46c", 20, 30)}${sun(50, 46, 18)}${millet(80, 180, 1.1)}${millet(120, 182, 0.9)}<path d="M140 120 h40 l-6 50 h-28z" fill="#d7b98a" stroke="${INK}" stroke-width="2"/>${diamonds(144, 140, 2, "#a8322a")}`,
  puyuma: () =>
   `<rect x="0" y="0" width="200" height="200" fill="#f3e6c9"/>${[0, 1, 2].map((k) => `<ellipse cx="100" cy="${80 + k * 26}" rx="${62 - k * 10}" ry="${20 - k * 3}" fill="none" stroke="#6b9a4a" stroke-width="8"/>${Array.from({ length: 9 }, (_, j) => { const a = (j / 9) * Math.PI * 2; return `<circle cx="${100 + Math.cos(a) * (62 - k * 10)}" cy="${80 + k * 26 + Math.sin(a) * (20 - k * 3)}" r="5" fill="${["#e5675a", "#f2d35b", "#f6a6c1"][(j + k) % 3]}"/>`; }).join("")}`).join("")}`,
  saisiyat: () =>
   `${grass(160)}<path d="M100 186 V20" stroke="#7a5a2a" stroke-width="4"/><path d="M100 24 h44 l-8 20 l8 20 h-44z" fill="#f2f0e8" stroke="${INK}" stroke-width="2"/>${diamonds(106, 44, 2, "#c0392b")}<path d="M40 150 q20 -20 40 0" fill="#e9dcc0" stroke="${INK}" stroke-width="2"/>${[44, 52, 60, 68, 76].map((x) => `<path d="M${x} 146 v14" stroke="#8a6a2a" stroke-width="3"/><circle cx="${x}" cy="162" r="3" fill="#d9a35b"/>`).join("")}${person(150, 184, 0.8, "#c0392b")}`,
  kavalan: () =>
   `${sun(150, 40, 16)}${sea(90)}<path d="M40 100 h120 l-10 14 h-100z" fill="#c9a76a" stroke="${INK}" stroke-width="2"/>${[50, 70, 90, 110, 130, 150].map((x) => `<path d="M${x} 100 v14" stroke="#8a6a2a" stroke-width="2"/>`).join("")}<circle cx="100" cy="92" r="8" fill="#f2d35b" stroke="${INK}" stroke-width="1.5"/><path d="M80 94 h-14 M120 94 h14" stroke="${INK}" stroke-width="2"/>`,
  sakizaya: () =>
   `<rect x="0" y="0" width="200" height="200" fill="#2d3550"/>${Array.from({ length: 10 }, (_, k) => `<circle cx="${(k * 61) % 200}" cy="${(k * 29) % 90}" r="1.6" fill="#fff6d0"/>`).join("")}${hill(170, "#3c4a3a", 8, 0)}<path d="M100 170 V120" stroke="#6b4a2a" stroke-width="8"/><path d="M100 60 q-26 30 -10 56 q10 10 20 0 q16 -26 -10 -56z" fill="#f08a3c"/><path d="M100 82 q-12 16 -4 30 q4 6 8 0 q8 -14 -4 -30z" fill="#f6d35b"/>${person(50, 186, 0.7, "#a8322a")}${person(150, 186, 0.7, "#a8322a")}`,
  seediq: () =>
   `${hill(120, "#a9c7a0", 16, 40)}${grass(160)}<rect x="56" y="70" width="88" height="70" fill="#f6f0e0" stroke="${INK}" stroke-width="2"/>${[0, 1, 2].map((k) => diamonds(64, 86 + k * 20, 5, k % 2 ? "#2c3e50" : "#c0392b")).join("")}<path d="M50 140 h100" stroke="#8a6a2a" stroke-width="5"/>${sun(160, 40, 14)}`,
  hla: () =>
   `<rect x="0" y="0" width="200" height="200" fill="#efe1c0"/><rect x="30" y="70" width="140" height="90" rx="10" fill="#c9533f" stroke="${INK}" stroke-width="2"/>${[[70, 100], [100, 120], [130, 100], [85, 140], [115, 140]].map(([x, y]) => `<path d="M${x} ${y} q-12 -2 -12 -12 q0 -10 12 -14 q12 4 12 14 q0 10 -12 12z" fill="#fbf2e2" stroke="${INK}" stroke-width="1.5"/><path d="M${x} ${y} v-24" stroke="#c9a37a" stroke-width="1"/>`).join("")}${millet(40, 190, 0.6)}`,
  kana: () =>
   `${grass(150)}${sun(150, 44, 18)}${millet(70, 186, 1.2)}${millet(100, 188, 1)}${[140, 158].map((x) => person(x, 186, 0.45, "#7a5a3a")).join("")}<path d="M120 170 q20 -14 50 0" stroke="#f2d35b" stroke-width="2" fill="none" stroke-dasharray="3 4"/>`,
 };
 // ---- 整幅：四季底色 + 四時鐘大環 + 16 幅小畫 ----
 let full = null;
 function fullArt() {
  if (full) return full;
  const cells = DEX.map((d, i) => {
   const x = (i % N) * C,
    y = Math.floor(i / N) * C,
    f = ART[d.k];
   return `<g transform="translate(${x} ${y})"><g opacity=".93">${f ? f() : ""}</g><rect x="6" y="52" width="188" height="28" rx="14" fill="rgba(255,250,236,.86)"/><text x="100" y="72" font-size="16" font-weight="700" text-anchor="middle" fill="${INK}">${esc(d.g.replace(/（.*）/, ""))}・${esc(d.c)}</text></g>`;
  }).join("");
  const ring = Array.from({ length: 12 }, (_, k) => {
   const a = (k / 12) * Math.PI * 2 - Math.PI / 2;
   return `<text x="${400 + Math.cos(a) * 372}" y="${406 + Math.sin(a) * 372}" font-size="20" text-anchor="middle" fill="#7a5a2a" opacity=".55">${["一", "二", "三", "四", "五", "六", "七", "八", "九", "十", "十一", "十二"][k]}月</text>`;
  }).join("");
  full = `<defs><linearGradient id="dxS1" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9ecc4"/><stop offset=".5" stop-color="#f6e7c4"/><stop offset="1" stop-color="#d9d4ec"/></linearGradient><filter id="dxPaper"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="3"/><feColorMatrix values="0 0 0 0 .4  0 0 0 0 .3  0 0 0 0 .2  0 0 0 .07 0"/><feComposite in2="SourceGraphic" operator="in"/><feBlend in="SourceGraphic" mode="multiply"/></filter></defs><g id="dxFull"><rect width="${W}" height="${W}" fill="url(#dxS1)"/>${cells}<circle cx="400" cy="400" r="372" fill="none" stroke="#b98a52" stroke-width="10" opacity=".35"/>${ring}</g>`;
  return full;
 }
 // 拼圖板：on(i) 已取得；hide 指定不畫的格（動畫用）
 function board(onFn, opt) {
  opt = opt || {};
  const clips = DEX.map((_, i) => `<clipPath id="dxc${i}"><path d="${piecePath(i)}"/></clipPath>`).join("");
  const pieces = DEX.map((d, i) => {
   if (opt.hide === i) return `<path d="${piecePath(i)}" fill="#eadcc0" stroke="#b9a37f" stroke-width="2" stroke-dasharray="6 5"/>`;
   return onFn(d.k)
    ? `<g clip-path="url(#dxc${i})"><use href="#dxArt"/></g><path d="${piecePath(i)}" fill="none" stroke="rgba(74,58,42,.55)" stroke-width="2"/>`
    : `<path d="${piecePath(i)}" fill="#e9dcc2" stroke="#b9a37f" stroke-width="2"/><text x="${(i % N) * C + 100}" y="${Math.floor(i / N) * C + 118}" font-size="56" text-anchor="middle" fill="#c9b48e">？</text>`;
  }).join("");
  return `<svg class="dexBoard" viewBox="-20 -20 ${W + 40} ${W + 40}" xmlns="http://www.w3.org/2000/svg"><defs>${clips}<g id="dxArt">${fullArt()}</g></defs><rect x="-20" y="-20" width="${W + 40}" height="${W + 40}" rx="18" fill="#a77b4c"/><rect x="-8" y="-8" width="${W + 16}" height="${W + 16}" rx="10" fill="#d8c29a"/>${pieces}</svg>`;
 }
 function single(i) {
  return `<svg class="dexPiece" viewBox="-20 -20 ${W + 40} ${W + 40}" xmlns="http://www.w3.org/2000/svg"><defs><clipPath id="dxcp${i}"><path d="${piecePath(i)}"/></clipPath><g id="dxArtP">${fullArt().replace(/id="dx/g, 'id="dxP').replace(/url\(#dx/g, "url(#dxP")}</g></defs><g style="filter:drop-shadow(0 8px 10px rgba(0,0,0,.45))"><g clip-path="url(#dxcp${i})"><use href="#dxArtP"/></g><path d="${piecePath(i)}" fill="none" stroke="#fff8e0" stroke-width="4"/></g></svg>`;
 }
 // ---- 找到碎片的特寫動畫 ----
 function reveal(k, onFn) {
  const i = DEX.findIndex((d) => d.k === k);
  if (i < 0 || G.fastText) return Promise.resolve();
  const d = DEX[i],
   n = DEX.filter((x) => onFn(x.k)).length;
  return new Promise((res) => {
   const ov = document.createElement("div");
   ov.id = "dexFx";
   ov.innerHTML = `<div class="dxTitle">📖 找到歲時圖鑑的拼圖碎片！</div><div class="dxStage"><div class="dxZoom">${board(onFn, { hide: i })}<div class="dxFly">${single(i)}</div></div></div><div class="dxCap"><b>${esc(d.g)}・${esc(d.c)}</b><span>歲時圖鑑 ${n} / 16</span></div><div class="dxTap">點一下繼續</div>`;
   document.body.appendChild(ov);
   Music.sfx("magic");
   const zoom = ov.querySelector(".dxZoom"),
    fly = ov.querySelector(".dxFly"),
    cap = ov.querySelector(".dxCap"),
    tap = ov.querySelector(".dxTap");
   // 格子中心（以拼圖板 0~1 比例）
   const cx = ((i % N) * C + 100 + 20) / (W + 40),
    cy = (Math.floor(i / N) * C + 100 + 20) / (W + 40);
   const A = (el, kf, o) => (el.animate ? el.animate(kf, Object.assign({ fill: "forwards", easing: "cubic-bezier(.2,.8,.2,1)" }, o)).finished : Promise.resolve());
   let done = !1;
   const finish = () => {
    if (done) return;
    done = !0;
    A(ov, [{ opacity: 1 }, { opacity: 0 }], { duration: 300 }).then(() => (ov.remove(), res()));
   };
   (async () => {
    await A(ov, [{ opacity: 0 }, { opacity: 1 }], { duration: 300 });
    // 1) 碎片從下方旋轉飛入、落到正確位置
    await A(fly, [
     { transform: "translate(0,70%) rotate(-28deg) scale(1.5)", opacity: 0 },
     { transform: "translate(0,20%) rotate(10deg) scale(1.25)", opacity: 1, offset: 0.55 },
     { transform: "translate(0,0) rotate(0) scale(1)", opacity: 1 },
    ], { duration: 1100 });
    Music.sfx("right");
    fly.classList.add("snap");
    // 2) 鏡頭推近這一片
    zoom.style.transformOrigin = `${cx * 100}% ${cy * 100}%`;
    await A(zoom, [{ transform: "scale(1)" }, { transform: "scale(2.3)" }], { duration: 900, delay: 250 });
    cap.classList.add("on");
    await new Promise((r) => setTimeout(r, 1500));
    // 3) 拉遠看整幅圖鑑目前的樣子
    await A(zoom, [{ transform: "scale(2.3)" }, { transform: "scale(1)" }], { duration: 800 });
    tap.classList.add("on");
    setTimeout(finish, 2600);
   })();
   ov.onclick = () => tap.classList.contains("on") && finish();
  });
 }
 return { board: board, reveal: reveal, piecePath: piecePath };
})();


// ==== story/16_story.js ====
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
  "string" == typeof key && (await ASSET.story(key));
  opt = opt || {};
  let src = Array.isArray(key) ? key : SL[key];
  if (!src || !src.length) return;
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


// ==== cloud/18_cloud_ui.js ====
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
    s && s.token ? h(s) : m();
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


// ==== ui/19_main.js ====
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
    G.setHint(""),
    await sleep(120),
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
   t && ASSET.packed && (ASSET.prefetchChapter(t.ch || 0), ASSET.prefetchChapter((t.ch || 0) + 1));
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
    const ran = await G.runSpawnTrigger(t.x, t.y);
    (ran || repaired) && (await G.save(!0));
    ran || (Engine.resume(), toast("歡迎回來，" + (t.name || "") + "！"));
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
    Panel.close(),
    $("#login").classList.remove("active"),
    $("#hud").classList.remove("hidden"),
    Music.init(),
    Assets.prepare("map:" + a.map, "載入 " + ((MAPS[a.map] || {}).name || "")).then(() => {
     (Engine.load(a.map, a.x, a.y),
      Engine.start(),
      G.updateHud(),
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
 } else Cloud.loginScreen(t, e);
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
 ((window.__ygBooted = !0),
  null != window.YG_ASSET_BASE && (await Assets.boot(), await Assets.prepare("map:plaza", "載入標題畫面")),
  window.YG_PACKED && (await ASSET.boot(window.YG_PACKED_BASE || "")),
  window.Models3D && (await Models3D.preload(window.YG_PACKED_BASE || "")),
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
  }, 3e4),
  titleScreen());
 const t = () => {
  G.live && Music.init();
 };
 (["touchend", "click"].forEach((e) => document.addEventListener(e, t, { capture: !0, passive: !0 })),
  document.addEventListener("visibilitychange", () => {
   "visible" === document.visibilityState && t();
  }));
}
("loading" !== document.readyState ? boot() : document.addEventListener("DOMContentLoaded", boot),
 window.addEventListener("load", boot),
 (window.G = G));


// ==== teacher/20_teacher.js ====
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
   [2, "harborIntro", "簷下長街：渡船靠岸"],
   [2, "yanStreet", "簷簷登場／屋脊上的簷簷"],
   [2, "cloth", "布莊"],
   [2, "craft", "工藝店與族群圖紋"],
   [2, "basket", "竹籃店老闆要搬走"],
   [2, "soup", "新住民的湯店"],
   [2, "lair:demolish", "首領迷宮入口（拆除工地）"],
   [2, "seal:demolish", "替老屋點燈・鐵門打開"],
   [2, "boss2", "首領：拆樓怪手巨人＋簷簷加入"],
   [3, "fieldIntro", "晨昏之田：永遠的正午"],
   [3, "liField", "小曆：撕成兩半的日曆"],
   [3, "bunun", "布農族長者・木刻畫曆"],
   [3, "tao", "達悟族叔叔・飛魚季"],
   [3, "rukai", "魯凱族獵人・冬日獵季"],
   [3, "lair:noontower", "首領迷宮入口（正午鐘臺）"],
   [3, "seal:noontower", "讓日晷影子移動・門打開"],
   [3, "boss3", "首領：永晝鐘獸（劇情＋戰鬥）"],
   [4, "lanternIntro", "長夜無節：每晚都一樣"],
   [4, "dengMeet", "燈燈登場"],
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
        Engine.load(t, s[0], s[1]),
        Engine.resume());
      })(e, a)
    : a &&
      (function (t) {
       const e = Engine.player;
       if (!e) return;
       ((e.x = e.px = e.tx = e.fx = t[0]), (e.y = e.pz = e.tz = e.fz = t[1]), (e.path = []));
      })(a),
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
 const u = { shadowgiant: 1, oilbeast: 2, smokedragon: 3, opengolem: 4, twinserpent: 5, emberking: 6 };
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
   if ((G.live && G.state && G.state.ch === o ? Panel.close() : await d(o), G.healAll(), "boss" === e)) {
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
    a("首領", e.boss, "boss", "直接進入首領戰（含半血「關鍵推理」）。要看首領前的劇情，請到「劇情」分頁。") +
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
    if (!t || $("#ttTitle")) return;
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
     (o(), s());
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


