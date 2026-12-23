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
  // ---- 對話人物頭像：排在一起，聚焦說話的人（直式：說話的人在上面放大，其他人在下面一排）----
  const cardOf = (id, mood, cls, e) => `<div class="lc ${cls || ""}" style="animation-delay:${0.08 * (e || 0)}s" data-id="${id}">${o(id, mood)}<b>${esc(id === "me" ? G.state.name || "我" : (MONSTERS[id] && MONSTERS[id].name) || NAMES[id] || "")}</b></div>`;
  function s(t) {
   const L = (t || []).map((t) => (Array.isArray(t) ? t : [t]));
   $("#stageCast").innerHTML = L.map((t, e) => cardOf(t[0], t[1], t[2], e)).join("");
   castFit(null);
  }
  function castFit(on) {
   const box = $("#stageCast"),
    cs = [...box.querySelectorAll(".lc")];
   if (!cs.length) return;
   const W = box.clientWidth || innerWidth,
    H = box.clientHeight || innerHeight,
    A = availA(H) - 10,
    n = cs.length,
    f = cs.findIndex((c) => c.dataset.id === on),
    g = Math.min(14, W * 0.02),
    put = (c, x, y, w) => ((c.style.left = x.toFixed(1) + "px"), (c.style.top = y.toFixed(1) + "px"), (c.style.width = w.toFixed(1) + "px"));
   cs.forEach((c, i) => (c.classList.toggle("speaking", i === f), c.classList.toggle("listen", f >= 0 && i !== f)));
   if (W < A * 0.95 && f >= 0 && n > 1) {
    const k = Math.max(3, n - 1),
     w = Math.min((W - g * (k + 1)) / k, A * 0.26),
     big = Math.min(W * 0.84, A - w - 4 * g - 20),
     y0 = Math.max(g, (A - big - w - 2 * g) / 2);
    put(cs[f], (W - big) / 2, y0, big);
    const r = cs.filter((c, i) => i !== f),
     x0 = (W - r.length * w - (r.length - 1) * g) / 2;
    r.forEach((c, i) => put(c, x0 + i * (w + g), y0 + big + 1.6 * g, w));
   } else {
    // 橫式（或還沒有人說話）：排成一排，說話的人比較大
    const q = f >= 0 && n > 1 ? 1.65 : 1,
     u = Math.min((W * 0.94 - g * (n - 1)) / (n - 1 + q), (A * 0.9) / q),
     tot = u * (n - 1 + q) + g * (n - 1);
    let x = (W - tot) / 2;
    const base = A / 2 + (u * q) / 2;
    cs.forEach((c, i) => {
     const w = i === f ? u * q : u;
     put(c, x, base - w, w);
     x += w + g;
    });
   }
  }
  function o(t, e, full) {
   return "me" === t
    ? Art.portrait("me", e || "normal", G.fullLook())
    : "ji" === t && !full
     ? Art.portrait("ji", e || "normal", G.state.look)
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
   `<div class="sb-pane ${a || ""}">${s || ""}<div class="sb-face ${MONSTERS[t] && "ji" !== t ? "mon" : ""} ${"yan" === t || "li" === t ? "c" : ""}">${o(t, e, /impact/.test(a || ""))}</div></div>`;
  function r() {
   $("#stage").classList.remove("lu");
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
   if (c.shot === "line") return;
   if (c.sb) {
    // 逐句分鏡插畫：遠景＝整張圖；推近時依臉的位置構圖，說話的人整張臉和上半身一定在畫面裡
    const p = SB[c.sb] || { w: 1024, h: 768 },
     ws = SB_WHO[c.sb] || {},
     fit = Math.min(W / p.w, A / p.h),
     px = (q) => ({ x: (q[0] / 100) * p.w, y: (q[1] / 100) * p.h, h: (q[2] / 100) * p.h }),
     body = (q) => ({ l: q.x - 1.15 * q.h, r: q.x + 1.15 * q.h, t: q.y - 0.95 * q.h, b: q.y + 1.9 * q.h });
    let s = fit * 0.985,
     cx = p.w / 2,
     cy = p.h / 2;
    const f = c.shot !== "wide" && c.on && ws[c.on] ? px(ws[c.on]) : null;
    if (f) {
     const b1 = body(f);
     let b = b1;
     const nb = c.near && ws[c.near] ? body(px(ws[c.near])) : null;
     if (c.shot === "med" && nb) b = { l: Math.min(b.l, nb.l), r: Math.max(b.r, nb.r), t: Math.min(b.t, nb.t), b: Math.max(b.b, nb.b) };
     const head = A * { med: 0.17, close: 0.23, xcu: 0.3 }[c.shot],
      inside = (q) => Math.min((W * 0.92) / (q.r - q.l), (A * 0.94) / (q.b - q.t));
     if (b !== b1 && inside(b) < fit * 1.05) b = b1;      // 兩個人離太遠：只拍說話的人
     s = Math.max(fit * 0.985, Math.min(head / f.h, inside(b), 2.1, fit * 3.4));
     cx = (b.l + b.r) / 2;
     cy = (b.t + b.b) / 2;
    }
    const place = (s, cx, cy) => {
     const w = p.w * s,
      h = p.h * s;
     return [w > W ? Math.min(0, Math.max(W - w, W / 2 - cx * s)) : (W - w) / 2, h > A ? Math.min(0, Math.max(A - h, A / 2 - cy * s)) : (A - h) / 2];
    };
    let [tx, ty] = place(s, cx, cy);
    if (f) {
     // 畫面邊緣不可以切到任何人的臉：臉要嘛完整在畫面裡，要嘛完全在外面。先左右挪，再慢慢拉遠
     const all = Object.keys(ws).filter((k) => k !== "book" && k !== "voice").map((k) => px(ws[k])),
      ok = (s, tx, ty) => {
       const at = (q) => [q.x * s + tx, q.y * s + ty, q.h * s * 0.7];
       const [X, Y, R] = at(f);
       if (X - R < 4 || X + R > W - 4 || Y - R < 0 || Y + R * 1.5 > A) return !1;
       return all.every((q) => {
        const [x, y, r] = at(q),
         gone = x + r * 0.8 < 0 || x - r * 0.8 > W || y - r * 0.8 > A;      // 臉在上緣外面、身體卻在畫面裡＝看起來沒有頭，也不行
        return gone || (x - r > -2 && x + r < W + 2 && y - r > -4 && y + r < A + 4);
       });
      };
     find: for (let z = s; ; z *= 0.95) {
      z = Math.max(z, fit * 0.985);
      for (const d of [0, 0.06, -0.06, 0.12, -0.12, 0.18, -0.18, 0.24, -0.24, 0.3, -0.3, 0.36, -0.36]) {
       const [a, b] = place(z, cx + (d * W) / z, cy);
       if (ok(z, a, b)) {
        ((s = z), (tx = a), (ty = b));
        break find;
       }
      }
      if (z <= fit * 0.99) {
       ((s = z), ([tx, ty] = place(z, cx, cy)));
       break;
      }
     }
    }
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
   (c.shot === "line" || ($("#stageCast").innerHTML = ""), (mgPage = null), (mgKey = null), (a = "cine"));
   if (!bg.querySelector(".cnbox"))
    ((bg.innerHTML = '<img class="cnbd" alt="" draggable="false"><div class="cnbox"><img class="cnbg" alt="" draggable="false"></div><div class="cnlis"></div><div class="cncut"></div><div class="cnvig"></div><div class="cnsfx"></div><div class="cntag"></div>'), (bg.style.background = "#0b0a08"), (bg.dataset.mk = ""));
   const img = bg.querySelector(".cnbg"),
    tag = bg.querySelector(".cntag");
   tag.textContent = window.YG_TEACHER ? "🎬 " + (c.label || "") : "";
   bg.classList.toggle("cntitle", c.shot === "title");
   st.classList.toggle("lu", c.shot === "line");
   if (c.shot === "line") lineShot(c, who, mood);
   if (c.shot === "line" && !c.sb) return ((bg.innerHTML = ""), (cnState = null), void 0);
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
  function lineShot(c, who, mood) {
   const box = $("#stageCast"),
    key = c.ids.join();
   if (box.dataset.k !== key || !box.querySelector(".lc")) ((box.dataset.k = key), (box.innerHTML = c.ids.map((id, e) => cardOf(id, id === who ? mood : "normal", "", e)).join("")));
   castFit(c.on);
  }
  window.addEventListener("resize", () => {
   cnState && $("#stage").classList.contains("cine") && cineFit(!0);
   const on = $("#stageCast .lc.speaking");
   castFit(on ? on.dataset.id : null);
  });

  return {
   mangaFit: mangaFit,
   cine: cineShot,
   cineFit: cineFit,
   get cineCut() {
    return !!(cnState && cnState.cut) || $("#stage").classList.contains("lu");
   },
   castFit: castFit,
   castAdd: (id, mood) => {
    const c = $$("#stageCast .lc");
    c.length >= 4 && c[c.length - 1].remove();
    $("#stageCast").insertAdjacentHTML("beforeend", cardOf(id, mood, "", 0));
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
    i.classList.remove("lu");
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
     (e.style.bottom = Math.max(0, a.clientHeight - availA(a.clientHeight) + 8) + "px"),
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
  // 這一句會用到的圖（分鏡、背景、人物、物品）：先下載、解碼好，畫面才不會先出現空框
  const IMG = new Map();
  function picsOf(line) {
   if (!line) return [];
   const [who, , o] = line,
    f = o || {},
    c = f.cine,
    l = [];
   c && "title" !== c.shot && "panel" !== c.shot && l.push(c.sb ? "sb/" + c.sb : "cine/" + c.sc);
   if (c && !c.sb) {
    const k = c.who && Director.cutKey(c.who);
    (k && l.push("art/" + k), c.item && l.push("art/i_" + c.item));
   }
   "string" == typeof f.bg && f.bg.startsWith("manga:") && l.push("manga/p" + f.bg.split(":")[1].padStart(2, "0"));
   const pk = who && "narr" !== who ? Director.cutKey(who) : null;
   pk && l.push("art/" + pk);
   return l.filter((k) => !(IMG.get(k) || {}).ok);
  }
  function fetchPic(k) {
   let r = IMG.get(k);
   if (r) return r.p;
   r = { ok: !1 };
   IMG.set(k, r);
   IMG.size > 14 && IMG.delete(IMG.keys().next().value);
   return (r.p = ASSET.ensure(k).then(() => {
    const u = ASSET.url(k);
    if (!u || u.startsWith("data:image/gif")) return void (r.ok = !0);
    const i = (r.i = new Image());
    i.src = u;
    return (i.decode ? i.decode() : Promise.resolve()).catch(() => {}).then(() => (r.ok = !0));
   }));
  }
  const need = (line) => {
   const l = picsOf(line);
   return l.length ? Promise.race([Promise.all(l.map(fetchPic)), sleep(6e3)]) : null;
  };
  function f() {
   if (d) return;
   const w = need(e[a]),
    go = () => {
     g0();
     Loader.release();     // 第一句的畫面排好了，載入畫面可以收掉
     [1, 2].forEach((k) => need(e[a + k]));     // 後面兩句先準備
    };
   if (!w) return go();
   const at = t;
   ((d = !0), w.then(() => ((d = !1), at === t && go())));
  }
  function g0() {
   // 圖都好了，對話框這時才出現
   $("#dlg").classList.remove("hidden");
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
   // 說話的人不在這一排頭像裡：補上他的頭像
   if (t !== "narr" && t !== "book" && !p && !f.cine && !$("#stage").classList.contains("hidden") && $("#stageCast .lc") && !$$("#stageCast .lc").some((e) => e.dataset.id === t)) Stage.castAdd(t, f.mood);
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
   (u.length && !$("#stage").classList.contains("lu") && Stage.castFit(g ? g.dataset.id : null),
    (g && !$("#stage").classList.contains("hidden") && !$("#stage").classList.contains("manga")) || f.shot || (f.cine && "panel" !== f.cine.shot && Stage.cineCut)
     ? ((m.innerHTML = ""), (m.style.visibility = "hidden"), (m.style.display = "none"))
     : ((m.style.display = ""), h && !f.noPortrait)
       ? ((m.innerHTML = Art.portrait("me" === h ? "me" : h, f.mood || "normal", G.fullLook())),
         (m.className = f.right ? "right" : ""),
         (m.style.visibility = "visible"))
       : p
         ? ((m.innerHTML = Art.portrait(t.slice(5), f.mood || "normal", G.fullLook())), (m.className = ""), (m.style.visibility = "visible"))
         : ((m.innerHTML = ""), (m.style.visibility = "hidden"), (m.style.display = "none")));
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
    let t = 1;
    b.textContent = y.slice(0, 1);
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
      a > 0 && !d && (a--, f());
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
        (d = !1),
        ($("#dlgText").innerHTML = ""),
        ($("#dlgName").innerHTML = ""),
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
