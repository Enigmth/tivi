(() => {
  // src/js/util.js
  var $ = (sel, root) => (root || document).querySelector(sel);
  var isTizen = typeof window < "u" && !!window.tizen;
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  }
  function hash(str) {
    let h = 5381;
    for (let i2 = 0; i2 < str.length; i2++) h = (h << 5) + h + str.charCodeAt(i2) | 0;
    return (h >>> 0).toString(36);
  }
  function debounce(fn, ms) {
    let t;
    return function() {
      let args = arguments;
      clearTimeout(t), t = setTimeout(() => fn.apply(null, args), ms);
    };
  }
  var clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  function fmtTime(sec) {
    sec = Math.max(0, Math.floor(sec || 0));
    let h = Math.floor(sec / 3600), m = Math.floor(sec % 3600 / 60), s = sec % 60, pad2 = (n) => (n < 10 ? "0" : "") + n;
    return h ? h + ":" + pad2(m) + ":" + pad2(s) : m + ":" + pad2(s);
  }
  function fmtLeft(sec) {
    let m = Math.round(sec / 60);
    return m >= 60 ? Math.floor(m / 60) + "h " + m % 60 + "m left" : Math.max(1, m) + " min left";
  }
  function hhmm(ms) {
    let d = new Date(ms);
    return (d.getHours() < 10 ? "0" : "") + d.getHours() + ":" + (d.getMinutes() < 10 ? "0" : "") + d.getMinutes();
  }
  var DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"], MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function setDateLang(l) {
    l === "sq" && (DAYS = ["Die", "H\xEBn", "Mar", "M\xEBr", "Enj", "Pre", "Sht"], MONTHS = ["Jan", "Shk", "Mar", "Pri", "Maj", "Qer", "Kor", "Gus", "Sht", "Tet", "N\xEBn", "Dhj"]);
  }
  function dayLabel(ms) {
    let d = new Date(ms);
    return DAYS[d.getDay()] + " " + d.getDate() + " " + MONTHS[d.getMonth()];
  }
  function dayShort(ms) {
    let d = new Date(ms);
    return DAYS[d.getDay()] + " " + d.getDate();
  }
  function fmtNum(n) {
    return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  }
  function norm(s) {
    return String(s || "").toLowerCase().replace(/\[[^\]]*\]|\([^)]*\)/g, " ").replace(/\b(hd|fhd|uhd|4k|sd|hevc|h265|1080p|720p|multi|vip)\b/g, " ").replace(/[^a-z0-9À-ɏЀ-ӿ؀-ۿ]+/g, " ").trim();
  }
  function cleanName(s) {
    return String(s || "").replace(/^\s*[A-Z]{2,4}\s*[|:\-]\s+/, "").trim();
  }
  var PAL = [["#1B2A4A", "#E07A5F"], ["#0F3D3E", "#E9C46A"], ["#3A0CA3", "#F72585"], ["#22333B", "#C6AC8F"], ["#2B2D42", "#EF233C"], ["#1D3557", "#A8DADC"], ["#283618", "#DDA15E"], ["#432818", "#FFB703"], ["#023047", "#8ECAE6"], ["#3C096C", "#FF9E00"], ["#14213D", "#FCA311"], ["#2D3142", "#BFC0C0"]], LOGO_COLS = ["#C62828", "#1565C0", "#6A1B9A", "#F9A825", "#2E7D32", "#AD1457", "#00838F", "#EF6C00", "#5D4037", "#283593", "#0277BD", "#7B1FA2", "#455A64"];
  function palette(key) {
    let h = 0;
    key = String(key || "");
    for (let i2 = 0; i2 < key.length; i2++) h = h * 31 + key.charCodeAt(i2) | 0;
    return PAL[Math.abs(h) % PAL.length];
  }
  function logoColor(key) {
    let h = 0;
    key = String(key || "");
    for (let i2 = 0; i2 < key.length; i2++) h = h * 31 + key.charCodeAt(i2) | 0;
    return LOGO_COLS[Math.abs(h) % LOGO_COLS.length];
  }
  function initials(name) {
    let words = cleanName(name).replace(/\b(HD|FHD|UHD|4K|SD)\b/gi, "").trim().split(/\s+/).filter(Boolean);
    return words.length ? words.length === 1 ? words[0].slice(0, 6).toUpperCase() : (words[0].slice(0, 5) + " " + words[1].slice(0, 3)).toUpperCase() : "?";
  }
  function seeded(seed) {
    let s = seed % 2147483647;
    return s <= 0 && (s += 2147483646), () => (s = s * 16807 % 2147483647) / 2147483647;
  }
  function loadScript(src) {
    return new Promise((res, rej) => {
      let s = document.createElement("script");
      s.src = src, s.onload = res, s.onerror = rej, document.head.appendChild(s);
    });
  }
  function fetchText(url, opts) {
    return opts = opts || {}, new Promise((resolve, reject) => {
      let x2 = new XMLHttpRequest();
      x2.open("GET", url, !0), opts.binary && (x2.responseType = "arraybuffer"), x2.timeout = opts.timeout || 12e4, x2.onprogress = (e) => opts.onProgress && opts.onProgress(e.loaded, e.lengthComputable ? e.total : 0), x2.onload = () => {
        x2.status >= 200 && x2.status < 300 ? resolve(opts.binary ? x2.response : x2.responseText) : reject(new Error("The server answered " + x2.status + (x2.statusText ? " " + x2.statusText : "")));
      }, x2.onerror = () => reject(new Error("Could not reach the server")), x2.ontimeout = () => reject(new Error("The server took too long to answer")), x2.send();
    });
  }

  // src/js/icons.js
  var P = {
    home: '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    live: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 3l4 4 4-4"/>',
    guide: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18M9 4v16"/>',
    movies: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/>',
    series: '<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M6 5h12M9 2h6"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9L7 7M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1"/>',
    play: '<path d="M7 4l13 8-13 8z" fill="currentColor" stroke="none"/>',
    pause: '<path d="M7 4h3v16H7zM14 4h3v16h-3z" fill="currentColor" stroke="none"/>',
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    heartf: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z" fill="currentColor"/>',
    grip: '<path d="M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01" stroke-width="3.5"/>',
    up: '<path d="M12 19V5M5 12l7-7 7 7"/>',
    down: '<path d="M12 5v14M5 12l7 7 7-7"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    check: '<path d="M5 12l5 5 9-10"/>',
    back10: '<path d="M4 12a8 8 0 1 0 2.4-5.7L4 8.6M4 4v4.6h4.6"/>',
    fwd10: '<path d="M20 12a8 8 0 1 1-2.4-5.7L20 8.6M20 4v4.6h-4.6"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    refresh: '<path d="M20 11a8 8 0 0 0-14.6-4.4L4 8M4 4v4h4M4 13a8 8 0 0 0 14.6 4.4L20 16M20 20v-4h-4"/>',
    star: '<path d="M12 3l2.8 5.8 6.2.9-4.5 4.4 1 6.2L12 17.4 6.5 20.3l1-6.2L3 9.7l6.2-.9z" fill="currentColor" stroke="none"/>',
    sub: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 13h4M13 13h4M7 16h10"/>',
    audio: '<path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
    phone: '<rect x="7" y="2.5" width="10" height="19" rx="2"/><path d="M11 18h2"/>',
    bell: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/>',
    next: '<path d="M5 4l10 8-10 8zM19 4v16" />',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.01"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16zM14 6l4 4"/>',
    folder: '<path d="M3 6a1 1 0 0 1 1-1h5l2 2h9a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1z"/>',
    ball: '<circle cx="12" cy="12" r="9"/><path d="M12 7l4 3-1.5 4.5h-5L8 10zM12 3v4M16 10l4.5-1.5M14.5 14.5l2.5 4M9.5 14.5l-2.5 4M8 10L3.5 8.5"/>',
    news: '<rect x="3" y="5" width="15" height="15" rx="2"/><path d="M18 9h3v9a2 2 0 0 1-2 2M7 9h7M7 13h7M7 16h4"/>',
    kids: '<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5v.01M15 9.5v.01"/>',
    music: '<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    leaf: '<path d="M5 19c0-9 5-14 15-14 0 10-5 15-14 15M5 19l8-8"/>',
    moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
    bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
    pin: '<path d="M9 3h6l-1 6 3 3H7l3-3zM12 12v9"/>',
    drop: '<path d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z"/>',
    hd: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 9v6M11 9v6M7 12h4M14 9v6h1.5a3 3 0 0 0 0-6z"/>',
    restart: '<path d="M4 4v6h6M4.5 15a8 8 0 1 0 1.9-8.3L4 10"/>'
  };
  function ic(name, size, sw) {
    return size = size || 28, '<svg width="' + size + '" height="' + size + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="' + (sw || 2) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[name] || "") + "</svg>";
  }
  var LOGO = '<svg class="logo" width="56" height="56" viewBox="0 0 56 56" aria-hidden="true"><defs><linearGradient id="lgG" x1="0" y1="0" x2=".35" y2="1"><stop offset="0" stop-color="#FFF1C9"/><stop offset=".3" stop-color="#FFC861"/><stop offset=".65" stop-color="#F0A030"/><stop offset="1" stop-color="#B8691A"/></linearGradient></defs><path d="M20 6l8 6.5 8-6.5" stroke="url(#lgG)" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" fill="none"/><rect x="4" y="13" width="48" height="37" rx="11" fill="url(#lgG)"/><rect x="8.2" y="17" width="39.6" height="29" rx="7.5" fill="#0C0F17"/><path d="M24 25.2q0-2 1.8-1l9.4 5.8q1.6 1-0 2l-9.4 5.8q-1.8 1-1.8-1z" fill="url(#lgG)"/></svg>';

  // src/js/keys.js
  var MAP = {
    37: "left",
    38: "up",
    39: "right",
    40: "down",
    13: "ok",
    10009: "back",
    8: "back",
    27: "back",
    461: "back",
    10252: "playpause",
    415: "play",
    19: "pause",
    413: "stop",
    417: "ff",
    412: "rw",
    427: "chup",
    428: "chdown",
    33: "chup",
    34: "chdown",
    403: "red",
    404: "green",
    405: "yellow",
    406: "blue",
    457: "info",
    10073: "chlist",
    10190: "prech",
    10135: "tools",
    10133: "menu"
    // Android/Fire TV Menu key (sent by the Android shell)
  }, DESK = { 112: "red", 113: "green", 114: "yellow", 115: "blue", 82: "red", 71: "green", 89: "yellow", 66: "blue", 73: "info", 77: "menu" };
  typeof window < "u" && (window.tiviKey = function(code, repeat) {
    let e;
    try {
      e = new KeyboardEvent("keydown", { bubbles: !0, cancelable: !0, repeat: !!repeat });
    } catch (x2) {
      e = document.createEvent("Event"), e.initEvent("keydown", !0, !0);
    }
    try {
      Object.defineProperty(e, "keyCode", { get: () => code }), Object.defineProperty(e, "which", { get: () => code });
    } catch (x2) {
    }
    (document.activeElement || document.body).dispatchEvent(e);
  });
  function keyAction(e) {
    let c = e.keyCode;
    return MAP[c] ? MAP[c] : DESK[c] && !e.ctrlKey && !e.metaKey ? DESK[c] : c === 32 && !e.target.isContentEditable ? "playpause" : c >= 48 && c <= 57 || c >= 96 && c <= 105 ? "d" + (c >= 96 ? c - 96 : c - 48) : null;
  }
  function registerTizenKeys() {
    try {
      let t = window.tizen && tizen.tvinputdevice;
      if (!t) return;
      let want = [
        "MediaPlayPause",
        "MediaPlay",
        "MediaPause",
        "MediaStop",
        "MediaFastForward",
        "MediaRewind",
        "ChannelUp",
        "ChannelDown",
        "ColorF0Red",
        "ColorF1Green",
        "ColorF2Yellow",
        "ColorF3Blue",
        "Info",
        "0",
        "1",
        "2",
        "3",
        "4",
        "5",
        "6",
        "7",
        "8",
        "9",
        "ChannelList",
        "PreviousChannel",
        "Tools"
      ], supported = t.getSupportedKeys().map((k) => k.name), names = want.filter((k) => supported.indexOf(k) >= 0);
      t.registerKeyBatch ? t.registerKeyBatch(names) : names.forEach((n) => t.registerKey(n));
    } catch (e) {
      console.warn("key registration failed", e);
    }
  }

  // src/js/nav.js
  var DIRS = { up: 1, down: 1, left: 1, right: 1 };
  function visible(el2) {
    if (!el2.offsetParent && el2.style.position !== "fixed") return !1;
    let r = el2.getBoundingClientRect();
    return r.width > 0 && r.height > 0;
  }
  function ensureVisible(el2) {
    let p = el2.parentNode;
    for (; p && p.getAttribute; ) {
      let ax = p.getAttribute("data-scroll");
      if (ax) {
        let pr = p.getBoundingClientRect(), r = el2.getBoundingClientRect(), scale = pr.width / p.offsetWidth || 1, pad2 = +(p.getAttribute("data-pad") || 60) * scale;
        ax.indexOf("x") >= 0 && (r.right > pr.right - pad2 ? p.scrollLeft += (r.right - pr.right + pad2) / scale : r.left < pr.left + pad2 && (p.scrollLeft -= (pr.left + pad2 - r.left) / scale)), ax.indexOf("y") >= 0 && (r.bottom > pr.bottom - pad2 ? p.scrollTop += (r.bottom - pr.bottom + pad2) / scale : r.top < pr.top + pad2 && (p.scrollTop -= (pr.top + pad2 - r.top) / scale));
      }
      p = p.parentNode;
    }
  }
  var nav = {
    cur: null,
    layers: [],
    // stack of {el, handler}
    pushLayer(el2, handler2) {
      this.layers.push({ el: el2, handler: handler2, prev: this.cur });
    },
    popLayer() {
      let l = this.layers.pop();
      return l && l.prev && document.body.contains(l.prev) && this.focus(l.prev), l;
    },
    top() {
      return this.layers[this.layers.length - 1];
    },
    candidates() {
      let t = this.top();
      if (!t) return [];
      let all2 = t.el.querySelectorAll("[data-f]"), out = [];
      for (let i2 = 0; i2 < all2.length; i2++) visible(all2[i2]) && out.push(all2[i2]);
      return out;
    },
    focus(el2, o) {
      if (!el2) return;
      let vl = el2.closest && el2.closest("[data-vlist]");
      vl && vl._vlist && el2.hasAttribute("data-vi") && (el2 = vl._vlist._onFocusItem(+el2.getAttribute("data-vi")) || el2), this.cur && this.cur !== el2 && this.cur.classList.remove("focused"), this.cur = el2, el2.classList.add("focused");
      let z = el2.parentNode;
      for (; z && z.getAttribute; )
        z.hasAttribute("data-zone") && (z._last = el2), z = z.parentNode;
      o && o.noScroll || ensureVisible(el2);
      let t = this.top();
      t && t.handler.onFocus && !(o && o.silent) && t.handler.onFocus(el2);
    },
    first(root) {
      let t = root || this.top() && this.top().el;
      if (!t) return null;
      let all2 = t.querySelectorAll("[data-f]");
      for (let i2 = 0; i2 < all2.length; i2++) if (visible(all2[i2])) return all2[i2];
      return null;
    },
    focusFirst(root) {
      let el2 = this.first(root);
      return el2 && this.focus(el2), el2;
    },
    move(dir) {
      let cur2 = this.cur, list = this.candidates();
      if (!cur2 || !document.body.contains(cur2) || list.indexOf(cur2) < 0)
        return list[0] && this.focus(list[0]), !!list[0];
      let lock = (dir === "up" || dir === "down") && cur2.closest && cur2.closest("[data-vlock]");
      lock && (list = list.filter((x2) => lock.contains(x2)));
      let a = cur2.getBoundingClientRect(), acx = (a.left + a.right) / 2, acy = (a.top + a.bottom) / 2, best = null, bestScore = 1e12;
      for (let i2 = 0; i2 < list.length; i2++) {
        let el2 = list[i2];
        if (el2 === cur2) continue;
        let b = el2.getBoundingClientRect(), bcx = (b.left + b.right) / 2, bcy = (b.top + b.bottom) / 2, primary, ortho;
        if (dir === "right") {
          if (bcx <= acx + 1 || b.left < a.left + 4) continue;
          primary = Math.max(0, b.left - a.right), ortho = Math.max(0, Math.max(a.top, b.top) - Math.min(a.bottom, b.bottom)) ? Math.abs(bcy - acy) : 0;
        } else if (dir === "left") {
          if (bcx >= acx - 1 || b.right > a.right - 4) continue;
          primary = Math.max(0, a.left - b.right), ortho = Math.max(0, Math.max(a.top, b.top) - Math.min(a.bottom, b.bottom)) ? Math.abs(bcy - acy) : 0;
        } else if (dir === "down") {
          if (bcy <= acy + 1 || b.top < a.top + 4) continue;
          primary = Math.max(0, b.top - a.bottom), ortho = Math.max(0, Math.max(a.left, b.left) - Math.min(a.right, b.right)) ? Math.abs(bcx - acx) : Math.abs(bcx - acx) * 0.15;
        } else {
          if (bcy >= acy - 1 || b.bottom > a.bottom - 4) continue;
          primary = Math.max(0, a.top - b.bottom), ortho = Math.max(0, Math.max(a.left, b.left) - Math.min(a.right, b.right)) ? Math.abs(bcx - acx) : Math.abs(bcx - acx) * 0.15;
        }
        let score = primary + ortho * 2.5;
        score < bestScore && (bestScore = score, best = el2);
      }
      if (!best) return !1;
      let z = best.parentNode, target = best, t = this.top();
      for (; z && z !== t.el && z.getAttribute; ) {
        if (z.hasAttribute("data-zone") && !z.contains(cur2)) {
          z._vlist ? target = z._vlist.currentEl() || best : z._last && z.contains(z._last) && visible(z._last) && (target = z._last);
          break;
        }
        z = z.parentNode;
      }
      return this.focus(target), !0;
    },
    handle(action, e) {
      let t = this.top();
      if (!t) return;
      let h = t.handler;
      if (h.onKey && h.onKey(action, e)) return;
      let cur2 = this.cur;
      if (DIRS[action] || action === "chup" || action === "chdown") {
        let vl = cur2 && cur2.closest && cur2.closest("[data-vlist]");
        if (vl && vl._vlist && t.el.contains(vl) && vl._vlist.handleKey(action)) return;
        DIRS[action] && !this.move(action) && h.onEdge && h.onEdge(action);
        return;
      }
      if (action === "ok") {
        cur2 && document.body.contains(cur2) && h.onSelect && h.onSelect(cur2);
        return;
      }
      action === "back" && h.onBack && h.onBack();
    },
    init() {
      let lastBack = 0;
      document.addEventListener("keydown", (e) => {
        let t = this.top();
        if (t && t.handler.onRawKey && t.handler.onRawKey(e)) {
          e.preventDefault();
          return;
        }
        let a = keyAction(e);
        if (a) {
          if (e.preventDefault(), a === "back") {
            let now = Date.now();
            if (e.repeat || now - lastBack < 350) return;
            lastBack = now;
          }
          if (a === "menu" && window.tiviMenu) return window.tiviMenu();
          this.handle(a, e);
        }
      });
      let mx = -1, my = -1, moved = 0;
      document.addEventListener("mousemove", (e) => {
        (e.clientX !== mx || e.clientY !== my) && (mx = e.clientX, my = e.clientY, moved = Date.now());
      }), document.addEventListener("mouseover", (e) => {
        if (Date.now() - moved > 150) return;
        let el2 = e.target.closest && e.target.closest("[data-f]"), t = this.top();
        el2 && t && t.el.contains(el2) && el2 !== this.cur && this.focus(el2, { noScroll: !0 });
      }), document.addEventListener("click", (e) => {
        let el2 = e.target.closest && e.target.closest("[data-f]"), t = this.top();
        !el2 || !t || t.el.contains(el2) && (this.focus(el2, { noScroll: !0 }), t.handler.onSelect && t.handler.onSelect(el2));
      });
      let wheelT = 0;
      document.addEventListener("wheel", (e) => {
        let now = Date.now();
        now - wheelT < 90 || (wheelT = now, this.handle(e.deltaY > 0 ? "down" : "up", e));
      });
    }
  }, VList = class {
    constructor(el2, o) {
      this.el = el2, this.o = o, this.cols = o.cols || 1, this.rowH = o.rowH, this.colW = o.colW || 0, this.padTop = o.padTop || 0, this.count = o.count || 0, this.index = Math.min(o.index || 0, Math.max(0, this.count - 1)), this.top = 0, this.win = [-1, -1], el2.classList.add("vl"), el2.setAttribute("data-vlist", ""), el2.setAttribute("data-zone", ""), el2.innerHTML = '<div class="vl-in"></div>', this.inner = el2.firstChild, el2._vlist = this, this.h = o.height || el2.clientHeight || 600, this._scrollTo(this.index, !0), this.render(!0);
    }
    rows() {
      return Math.ceil(this.count / this.cols);
    }
    _scrollTo(i2, instant) {
      let rowTop = Math.floor(i2 / this.cols) * this.rowH, total = this.rows() * this.rowH + this.padTop, margin = this.o.margin != null ? this.o.margin : this.rowH, top = this.top;
      this.o.anchor != null ? top = rowTop - this.o.anchor : (rowTop - top < margin && (top = rowTop - margin), rowTop + this.rowH - top > this.h - margin && (top = rowTop + this.rowH - this.h + margin)), top = Math.max(0, Math.min(top, Math.max(0, total - this.h + (this.o.padBottom || 0)))), instant && this.el.classList.add("noanim"), this.top = top, this.inner.style.transform = "translateY(" + -top + "px)", instant && (this.el.offsetHeight, this.el.classList.remove("noanim"));
    }
    _range() {
      let ov = this.o.over != null ? this.o.over : 2, first = Math.max(0, Math.floor(this.top / this.rowH) - ov), last2 = Math.min(this.rows() - 1, Math.floor((this.top + this.h) / this.rowH) + ov);
      return [first, last2];
    }
    render(force) {
      let r = this._range();
      if (!force && r[0] === this.win[0] && r[1] === this.win[1]) return !1;
      if (this.o.keyed && !force && this.win[0] >= 0 && this.count) {
        let w = this.win;
        this.win = r, Array.prototype.slice.call(this.inner.children).forEach((k) => {
          let row = +k.getAttribute("data-row");
          (row < r[0] || row > r[1]) && this.inner.removeChild(k);
        });
        let html2 = "", rowsIn = [];
        for (let row = r[0]; row <= r[1]; row++) (row < w[0] || row > w[1]) && rowsIn.push(row);
        let tmp = document.createElement("div");
        if (rowsIn.forEach((row) => {
          let end2 = Math.min(this.count, (row + 1) * this.cols);
          for (let i2 = row * this.cols; i2 < end2; i2++) html2 += this.o.render(i2, this._style(i2));
        }), html2) {
          tmp.innerHTML = html2;
          let i2 = 0;
          for (rowsIn.forEach((row) => {
            let end2 = Math.min(this.count, (row + 1) * this.cols);
            for (let k = row * this.cols; k < end2; k++, i2++) tmp.children[i2] && tmp.children[i2].setAttribute("data-row", row);
          }); tmp.firstChild; ) this.inner.appendChild(tmp.firstChild);
        }
        return this.o.onRender && this.o.onRender(), !0;
      }
      this.win = r;
      let html = "", end = Math.min(this.count, (r[1] + 1) * this.cols);
      for (let i2 = r[0] * this.cols; i2 < end; i2++) html += this.o.render(i2, this._style(i2));
      !this.count && this.o.empty && (html = this.o.empty);
      let fv = nav.cur && this.inner.contains(nav.cur) ? nav.cur.getAttribute("data-vi") : null;
      if (this.inner.innerHTML = html, this.o.keyed && Array.prototype.forEach.call(this.inner.children, (k, n) => k.setAttribute("data-row", r[0] + Math.floor(n / this.cols))), fv != null) {
        let el2 = this.el_(fv);
        el2 && (nav.cur = el2, el2.classList.add("focused"));
      }
      return this.o.onRender && this.o.onRender(), !0;
    }
    _style(i2) {
      let row = Math.floor(i2 / this.cols), col = i2 % this.cols;
      return "top:" + (this.padTop + row * this.rowH) + "px;" + (this.cols > 1 || this.o.padLeft ? "left:" + ((this.o.padLeft || 0) + col * this.colW) + "px;" : "");
    }
    el_(i2) {
      return this.inner.querySelector('[data-vi="' + i2 + '"]');
    }
    currentEl() {
      return this.count ? (this._scrollTo(this.index), this.render(), this.el_(this.index)) : null;
    }
    _onFocusItem(i2) {
      this.index = i2, this._scrollTo(i2);
      let re = this.render();
      return this.o.onFocus && this.o.onFocus(i2), re ? this.el_(i2) : null;
    }
    focusIndex(i2) {
      this.count && (i2 = Math.max(0, Math.min(this.count - 1, i2)), this.index = i2, this._scrollTo(i2), this.render(), nav.focus(this.el_(i2)));
    }
    hasFocus() {
      return nav.cur && this.el.contains(nav.cur);
    }
    // Re-render after the data changed.
    refresh(count2, index2) {
      let had = this.hasFocus();
      if (count2 != null && (this.count = count2), index2 != null && (this.index = index2), this.index = Math.max(0, Math.min(this.index, this.count - 1)), this._scrollTo(this.index, !0), this.render(!0), had) {
        let el2 = this.el_(this.index);
        el2 && nav.focus(el2, { silent: !0 });
      }
    }
    handleKey(a) {
      let i2 = this.index, c = this.cols, col = i2 % c, n = -1, page = Math.max(1, Math.floor(this.h / this.rowH) - 1) * c;
      return a === "up" ? n = i2 - c >= 0 ? i2 - c : -1 : a === "down" ? i2 + c < this.count ? n = i2 + c : Math.floor(i2 / c) < this.rows() - 1 && (n = this.count - 1) : a === "left" ? n = c > 1 && col > 0 ? i2 - 1 : -1 : a === "right" ? n = c > 1 && col < c - 1 && i2 + 1 < this.count ? i2 + 1 : -1 : a === "chup" ? n = Math.max(0, i2 - page) : a === "chdown" && (n = Math.min(this.count - 1, i2 + page)), n < 0 || n === i2 ? a === "chup" || a === "chdown" : (this.focusIndex(n), !0);
    }
  };

  // src/js/i18n.js
  var SQ = {
    // menu
    Home: "Kryefaqja",
    "Live TV": "TV Live",
    "TV Guide": "Guida TV",
    Movies: "Filma",
    Series: "Seriale",
    Search: "K\xEBrko",
    Settings: "Cil\xEBsimet",
    // common
    All: "T\xEB gjitha",
    "All channels": "T\xEB gjitha kanalet",
    Favourites: "T\xEB preferuarat",
    "\u2605 Favourites": "\u2605 T\xEB preferuarat",
    Favourite: "E preferuar",
    "My list": "Lista ime",
    "Continue watching": "Vazhdo shikimin",
    "Recently added": "Shtuar s\xEB fundi",
    "Recently watched": "Shikuar s\xEB fundi",
    Recent: "T\xEB fundit",
    Play: "Luaj",
    Resume: "Vazhdo",
    "Start over": "Nga fillimi",
    Trailer: "Treileri",
    Watched: "Par\xEB",
    "Mark watched": "Sh\xEBno si t\xEB par\xEB",
    "Mark unwatched": "Sh\xEBno si t\xEB pa par\xEB",
    "Next episode": "Episodi tjet\xEBr",
    "Up next": "N\xEB vazhdim",
    "Up next for you": "N\xEB vazhdim p\xEBr ty",
    "Start watching": "Fillo shikimin",
    Subtitles: "Titrat",
    Audio: "Audio",
    Options: "Opsionet",
    "Picture size": "Madh\xEBsia e figur\xEBs",
    "Sleep timer": "Fikja automatike",
    "Language or sound track": "Gjuha ose z\xEBri",
    Off: "Fikur",
    On: "Ndezur",
    None: "Asnj\xEB",
    Never: "Asnj\xEBher\xEB",
    Always: "Gjithmon\xEB",
    Automatic: "Automatike",
    Other: "T\xEB tjera",
    "Other\u2026": "Tjet\xEBr\u2026",
    Unknown: "E panjohur",
    Cancel: "Anulo",
    Save: "Ruaj",
    Remove: "Hiq",
    Rename: "Riem\xEBrto",
    Create: "Krijo",
    Done: "Gati",
    Clear: "Pastro",
    Delete: "Fshi",
    Space: "Hap\xEBsir\xEB",
    Exit: "Dil",
    Stay: "Q\xEBndro",
    Choose: "Zgjidh",
    Move: "L\xEBviz",
    Page: "Faqe",
    Type: "Shkruaj",
    Time: "Ora",
    "Go back": "Kthehu",
    Dismiss: "Mbyll",
    Restore: "Rikthe",
    Backup: "Kopje rezerv\xEB",
    Show: "Shfaq",
    Info: "Info",
    "Exit Tivi?": "T\xEB dal\xEBsh nga Tivi?",
    "Close the browser tab to exit": "Mbyll sked\xEBn p\xEBr t\xEB dal\xEB",
    // live
    Channels: "Kanalet",
    "Channel list": "Lista e kanaleve",
    "Change channel": "Ndrysho kanalin",
    Folders: "Dosjet",
    "Channels \xB7 \u25C0\u25C0 Folders": "Kanalet \xB7 \u25C0\u25C0 Dosjet",
    Number: "Numri",
    "Reorder channels": "Rendit kanalet",
    "Choose folders": "Zgjidh dosjet",
    "Live now": "Live tani",
    Now: "Tani",
    NOW: "TANI",
    NEXT: "M\xCB PAS",
    Preview: "Parapamje",
    LIVE: "LIVE",
    "Pick a channel to preview it here": "Zgjidh nj\xEB kanal p\xEBr ta par\xEB k\xEBtu",
    "This channel is not available right now.": "Ky kanal nuk \xEBsht\xEB n\xEB dispozicion tani.",
    "No channels in this list yet": "Ende pa kanale n\xEB k\xEBt\xEB list\xEB",
    "Nothing here": "Asgj\xEB k\xEBtu",
    "This folder is empty.": "Kjo dosje \xEBsht\xEB bosh.",
    "This folder is empty": "Kjo dosje \xEBsht\xEB bosh",
    "Press the red button on any channel to add it here.": "Shtyp butonin e kuq mbi nj\xEB kanal p\xEBr ta shtuar k\xEBtu.",
    "No channels here yet.": "Ende pa kanale k\xEBtu.",
    "Open a folder to reorder its channels": "Hap nj\xEB dosje p\xEBr t\xEB renditur kanalet",
    "Channel order saved": "Renditja u ruajt",
    "Move one place": "L\xEBviz nj\xEB vend",
    "Jump to top or bottom": "Shko n\xEB krye ose n\xEB fund",
    "Type a position number": "Shkruaj numrin e pozicionit",
    "Drop here": "L\xEBre k\xEBtu",
    "Hide this channel": "Fshih k\xEBt\xEB kanal",
    "+ New list\u2026": "+ List\xEB e re\u2026",
    "For example Sport, Kids or News": "P\xEBr shembull Sport, F\xEBmij\xEB ose Lajme",
    "In this list \xB7 OK to remove": "N\xEB k\xEBt\xEB list\xEB \xB7 OK p\xEBr ta hequr",
    "OK to add": "OK p\xEBr ta shtuar",
    "Added to Favourites \xB7 red again for more lists": "U shtua te t\xEB preferuarat \xB7 e kuqja s\xEBrish p\xEBr m\xEB shum\xEB lista",
    "New favourite list": "List\xEB e re e preferuar",
    "Pick a different name": "Zgjidh nj\xEB em\xEBr tjet\xEBr",
    "List removed": "Lista u hoq",
    "Rename list": "Riem\xEBrto list\xEBn",
    "Reconnecting\u2026": "Po rilidhet\u2026",
    "This stream keeps dropping": "Ky transmetim nd\xEBrpritet vazhdimisht",
    "This stream could not be played": "Ky transmetim nuk mund t\xEB luhet",
    "Try another channel with CH \u25B2\u25BC, or press BACK.": "Provo nj\xEB kanal tjet\xEBr me CH \u25B2\u25BC, ose shtyp BACK.",
    "Press BACK to go back.": "Shtyp BACK p\xEBr t\u2019u kthyer.",
    "Added to favourites": "U shtua te t\xEB preferuarat",
    "Removed from favourites": "U hoq nga t\xEB preferuarat",
    "Favourite movies & series": "Filmat dhe serialet e preferuara",
    "Press RED on a poster to add it to your favourites.": "Shtyp t\xEB KUQEN mbi nj\xEB poster p\xEBr ta shtuar te t\xEB preferuarat.",
    "RED on a poster adds it to your favourites": "E KUQJA mbi nj\xEB poster e shton te t\xEB preferuarat",
    "Add to favourites": "Shto te t\xEB preferuarat",
    "Remove from favourites": "Hiq nga t\xEB preferuarat",
    Memory: "Memoria",
    "TV memory": "Memoria e televizorit",
    "Tivi is using": "Tivi po p\xEBrdor",
    Loaded: "T\xEB ngarkuara",
    "Tivi keeps trying every 30 seconds. Press OK to try now.": "Tivi vazhdon t\xEB provoj\xEB \xE7do 30 sekonda. Shtyp OK p\xEBr t\xEB provuar tani.",
    "No other channels watched yet": "Ende nuk ke par\xEB kanale t\xEB tjera",
    "This channel has one audio track": "Ky kanal ka vet\xEBm nj\xEB z\xEB",
    "This video has one audio track": "Kjo video ka vet\xEBm nj\xEB z\xEB",
    "No subtitles in this video": "Kjo video nuk ka titra",
    "This track could not be selected": "Ky zgjedhje nuk funksionoi",
    "Still watching?": "Ende po shikon?",
    "Sleep timer off": "Fikja automatike u \xE7aktivizua",
    "Sleep timer off \xB7 enjoy the rest": "Fikja automatike u \xE7aktivizua \xB7 shijoje",
    "Sleep timer: playback stopped": "Fikja automatike: shikimi u ndal",
    "Stop playing after:": "Ndal shikimin pas:",
    Fit: "P\xEBrshtat",
    Stretch: "Zgjat",
    Zoom: "Zmadho",
    "Whole picture, black bars if needed": "E gjith\xEB figura, me shirita t\xEB zinj n\xEBse duhet",
    "Fill the screen, may look wider": "Mbush ekranin, mund t\xEB duket m\xEB e gjer\xEB",
    "Fill the screen, edges cut off": "Mbush ekranin, skajet priten",
    "Whole picture": "E gjith\xEB figura",
    "Fill, may look wider": "Mbush, mund t\xEB duket m\xEB e gjer\xEB",
    "Fill, edges cut off": "Mbush, skajet priten",
    // guide
    Today: "Sot",
    Tomorrow: "Nes\xEBr",
    Yesterday: "Dje",
    Tonight: "Sonte",
    "Later today": "M\xEB von\xEB sot",
    "Jump to now": "Shko te tani",
    "Watch, catch up or remind": "Shiko, rishiko ose kujto",
    "Remind me": "M\xEB kujto",
    "Reminder set": "Kujtesa u vendos",
    "Reminder removed": "Kujtesa u hoq",
    "Watch now": "Shiko tani",
    "No information": "Pa informacion",
    "This programme has ended. This channel has no catch-up.": "Ky program ka mbaruar. Ky kanal nuk ka rishikim.",
    "This programme is too old for catch-up": "Ky program \xEBsht\xEB shum\xEB i vjet\xEBr p\xEBr rishikim",
    "Catch-up is not available for this channel": "Rishikimi nuk ofrohet p\xEBr k\xEBt\xEB kanal",
    // vod
    "Newest first": "M\xEB t\xEB rejat",
    "Playlist order": "Renditja e list\xEBs",
    "A\u2013Z": "A\u2013Z",
    Year: "Viti",
    "Suggested for you": "Sugjeruar p\xEBr ty",
    "Suggested movies": "Filma t\xEB sugjeruar",
    "Series for you": "Seriale p\xEBr ty",
    "Recently added movies": "Filma t\xEB shtuar s\xEB fundi",
    "Recently added series": "Seriale t\xEB shtuara s\xEB fundi",
    "Pick up where you left off": "Vazhdo aty ku e le",
    "More like this": "T\xEB ngjashme",
    "You might also like": "Mund t\xEB t\xEB p\xEBlqej\xEB",
    Cast: "Aktor\xEBt",
    Director: "Regjia",
    Episodes: "Episodet",
    Movie: "Film",
    "Tonight\u2019s pick": "Zgjedhja e sontme",
    "Series pick": "Seriali i zgjedhur",
    "Add titles with the heart button.": "Shto tituj me butonin e zemr\xEBs.",
    "Try another category.": "Provo nj\xEB kategori tjet\xEBr.",
    Welcome: "Mir\xEB se erdhe",
    "This series has no episodes yet.": "Ky serial nuk ka ende episode.",
    Back: "Kthehu",
    "Added to My list": "U shtua te Lista ime",
    "Removed from My list": "U hoq nga Lista ime",
    // profiles
    "Who\u2019s watching?": "Kush po shikon?",
    "Each profile has its own Continue watching and My list.": "\xC7do profil ka Vazhdo shikimin dhe List\xEBn e vet.",
    "Add profile": "Shto profil",
    "New profile": "Profil i ri",
    "Rename profile": "Riem\xEBrto profilin",
    "Keep at least one profile": "Mbaj t\xEB pakt\xEBn nj\xEB profil",
    "Their Continue watching and My list will be deleted.": "Vazhdo shikimin dhe Lista e tyre do t\xEB fshihen.",
    // settings
    "Start screen": "Ekrani fillestar",
    "Menu sections": "Seksionet e menys\xEB",
    Playlists: "Listat",
    Subscription: "Abonimi",
    "TV guide (EPG)": "Guida TV (EPG)",
    "Favourite lists": "Listat e preferuara",
    "Hidden channels": "Kanalet e fshehura",
    "Live TV folders": "Dosjet e TV Live",
    "Automatic updates": "P\xEBrdit\xEBsime automatike",
    Playback: "Luajtja",
    "Clock on screen": "Ora n\xEB ekran",
    "Live preview": "Parapamja live",
    "Backup to USB": "Kopje n\xEB USB",
    "Watch history": "Historiku",
    About: "Rreth",
    Language: "Gjuha",
    "Language \xB7 Gjuha": "Gjuha \xB7 Language",
    "Open the app on": "Hap aplikacionin te",
    "Featured, continue watching": "T\xEB ve\xE7anta, vazhdo shikimin",
    "Last channel": "Kanali i fundit",
    "Starts playing straight away": "Fillon menj\xEBher\xEB",
    "Programme grid": "Tabela e programeve",
    "Poster grid": "Rrjeta e posterave",
    "Use this one": "P\xEBrdor k\xEBt\xEB",
    Refresh: "Rifresko",
    Edit: "Ndrysho",
    Countries: "Shtetet",
    Active: "Aktive",
    "Not loaded": "E pangarkuar",
    "Not loaded yet": "Ende e pangarkuar",
    "No guide link added": "Pa lidhje guide",
    "Not checked yet": "Ende e pakontrolluar",
    Status: "Statusi",
    Ends: "Mbaron",
    "Days left": "Dit\xEB t\xEB mbetura",
    Connections: "Lidhje",
    Started: "Filloi",
    "No end date": "Pa dat\xEB mbarimi",
    "Subscription checked": "Abonimi u kontrollua",
    "Refresh guide now": "Rifresko guid\xEBn tani",
    "Change link": "Ndrysho lidhjen",
    "Add guide link": "Shto lidhje guide",
    "Keep past programmes for": "Mbaj programet e kaluara p\xEBr",
    Playlist: "Lista",
    "TV guide": "Guida TV",
    "Every day": "\xC7do dit\xEB",
    "Every 3 days": "\xC7do 3 dit\xEB",
    "Every week": "\xC7do jav\xEB",
    "12 hours": "12 or\xEB",
    "1 day": "1 dit\xEB",
    "2 days": "2 dit\xEB",
    "3 days": "3 dit\xEB",
    "7 days": "7 dit\xEB",
    Player: "Luajt\xEBsi",
    "Samsung player": "Luajt\xEBsi Samsung",
    "Web player": "Luajt\xEBsi web",
    "Hardware decoding, all TV formats (recommended)": "Dekodim nga TV, t\xEB gjitha formatet (rekomandohet)",
    "Browser video engine. Try it if a channel stutters or has no sound": "Motori i shfletuesit. Provoje n\xEBse nj\xEB kanal ngec ose s\u2019ka z\xEB",
    "Buffer before playing": "Buferi para luajtjes",
    "Preferred quality": "Cil\xEBsia e preferuar",
    "Every version": "\xC7do version",
    "Show HD, FHD, 4K... separately": "Shfaq HD, FHD, 4K... ve\xE7mas",
    "Full HD": "Full HD",
    Position: "Pozicioni",
    Style: "Stili",
    "While watching": "Gjat\xEB shikimit",
    "Top left": "Lart majtas",
    "Top right": "Lart djathtas",
    Simple: "E thjesht\xEB",
    Pill: "Kapsul\xEB",
    Amber: "Portokalli",
    Large: "E madhe",
    "With the date": "Me dat\xEBn",
    "Bright pill": "Kapsul\xEB e ndritshme",
    "Big time and date": "Ora dhe data t\xEB m\xEBdha",
    "Preview channels as you browse": "Parashiko kanalet gjat\xEB shfletimit",
    "Channels preview as you browse": "Kanalet shfaqen gjat\xEB shfletimit",
    "Clear watch history": "Fshi historikun",
    "Clear recent channels": "Fshi kanalet e fundit",
    "Clear watch history?": "T\xEB fshihet historiku?",
    "Watch history cleared": "Historiku u fshi",
    "Recent channels cleared": "Kanalet e fundit u fshin\xEB",
    "Back up now": "B\xEBj kopje tani",
    "Save your setup to a USB stick": "Ruaj gjith\xE7ka n\xEB USB",
    "No USB stick found. Plug one into the TV and try again.": "Nuk u gjet USB. Fute nj\xEB n\xEB TV dhe provo s\xEBrish.",
    "Backup saved to the USB stick": "Kopja u ruajt n\xEB USB",
    "Restore this backup?": "T\xEB riktheshet kjo kopje?",
    "Restored. Restarting\u2026": "U rikthye. Po rinis\u2026",
    "Which USB stick?": "Cili USB?",
    "Choose folders ": "Zgjidh dosjet",
    "Show all again": "Shfaqi t\xEB gjitha s\xEBrish",
    "No hidden channels.": "Asnj\xEB kanal i fshehur.",
    "New list": "List\xEB e re",
    "Favourites only": "Vet\xEBm t\xEB preferuarat",
    "Folders saved": "Dosjet u ruajt\xEBn",
    "Keep at least one section": "Mbaj t\xEB pakt\xEBn nj\xEB seksion",
    "Choose your folders": "Zgjidh dosjet",
    "Show / hide": "Shfaq / fshih",
    "Move folder": "L\xEBviz dosjen",
    "Show folder": "Shfaq dosjen",
    "Switch to All to move folders": "Kalo te T\xEB gjitha p\xEBr t\xEB l\xEBvizur dosjet",
    "Save and reload": "Ruaj dhe ringarko",
    // setup / import
    "Username & password": "P\xEBrdoruesi & fjal\xEBkalimi",
    "Full link": "Lidhja e plot\xEB",
    "M3U link (URL)": "Lidhje M3U (URL)",
    "Sign in with your provider details, or choose M3U link to type the full playlist address.": "Hyr me t\xEB dh\xEBnat e ofruesit, ose zgjidh Lidhje M3U p\xEBr t\xEB shkruar adres\xEBn e plot\xEB t\xEB list\xEBs.",
    Username: "P\xEBrdoruesi",
    Password: "Fjal\xEBkalimi",
    Server: "Serveri",
    "Load playlist": "Ngarko list\xEBn",
    Name: "Emri",
    "Playlist name": "Emri i list\xEBs",
    "Sign in with your provider details, or paste a full M3U link.": "Hyr me t\xEB dh\xEBnat e ofruesit, ose ngjit nj\xEB lidhje t\xEB plot\xEB M3U.",
    "Your account is saved. Press Load playlist, or pick another server.": "Llogaria \xEBsht\xEB ruajtur. Shtyp Ngarko list\xEBn, ose zgjidh nj\xEB server tjet\xEBr.",
    "Downloading your playlist": "Po shkarkohet lista",
    "Sorting channels, movies and series": "Po renditen kanalet, filmat dhe serialet",
    "Connecting to your provider": "Po lidhet me ofruesin",
    "Loading channels, movies and series": "Po ngarkohen kanalet, filmat dhe serialet",
    "Loading the TV guide": "Po ngarkohet guida TV",
    "All set": "Gati",
    "Starting\u2026": "Po fillon\u2026",
    "Reading your playlist and organising it. This only takes a moment.": "Po lexohet dhe organizohet lista. Zgjat vet\xEBm pak.",
    "We couldn\u2019t load this playlist": "Nuk mund\xEBm ta ngarkojm\xEB list\xEBn",
    "Try again": "Provo s\xEBrish",
    "Edit link": "Ndrysho lidhjen",
    "Edit on TV": "Ndrysho n\xEB TV",
    "Multi-view": "Shum\xEB kanale",
    "Up to 4 channels on screen at once": "Deri n\xEB 4 kanale nj\xEBher\xEBsh n\xEB ekran",
    "Add a channel": "Shto nj\xEB kanal",
    "Not available": "Nuk \xEBsht\xEB n\xEB dispozicion",
    "OK: full screen or add \xB7 RED: remove \xB7 BACK: leave multi-view \xB7 Sound follows the highlighted channel": "OK: ekran i plot\xEB ose shto \xB7 E KUQE: hiq \xB7 BACK: dil \xB7 Z\xEBri ndjek kanalin e theksuar",
    "Sports alerts": "Njoftime sportive",
    "Get told when your team plays": "Merr njoftim kur luan skuadra jote",
    "+ Add a team": "+ Shto nj\xEB skuad\xEBr",
    "Team name": "Emri i skuadr\xEBs",
    "Coming up": "S\xEB shpejti",
    "On now": "Tani",
    "No matches in the next 24 hours.": "Asnj\xEB ndeshje n\xEB 24 or\xEBt e ardhshme.",
    "Add a team to see its matches here.": "Shto nj\xEB skuad\xEBr p\xEBr t\xEB par\xEB ndeshjet k\xEBtu.",
    Watch: "Shiko",
    "Not now": "Jo tani",
    "Add your teams. Tivi looks through the TV guide, and when a match starts on any of your channels, a message pops up in the corner: press OK to watch. Needs a TV guide link for your playlist.": "Shto skuadrat e tua. Tivi k\xEBrkon n\xEB guid\xEBn TV dhe kur nis nj\xEB ndeshje n\xEB cilindo kanal, del nj\xEB mesazh n\xEB cep: shtyp OK p\xEBr ta par\xEB. K\xEBrkon lidhjen e guid\xEBs TV.",
    "Parental controls": "Kontrolli prind\xEBror",
    "Kids profiles and PIN": "Profile f\xEBmij\xEBsh dhe PIN",
    "Set a PIN": "Vendos PIN",
    "Change PIN": "Ndrysho PIN-in",
    "Remove PIN": "Hiq PIN-in",
    "Adult folders": "Dosjet p\xEBr t\xEB rritur",
    Hidden: "Fshehur",
    Shown: "Shfaqur",
    "Kids profiles": "Profile f\xEBmij\xEBsh",
    "Kids profile \xB7 no adult content": "Profil f\xEBmij\xEBsh \xB7 pa p\xEBrmbajtje p\xEBr t\xEB rritur",
    Everything: "Gjith\xE7ka",
    "Enter the PIN": "Shkruaj PIN-in",
    "New PIN": "PIN i ri",
    "Choose 4 digits": "Zgjidh 4 shifra",
    "Type the new PIN again": "Shkruaj s\xEBrish PIN-in e ri",
    "Wrong PIN": "PIN i gabuar",
    "PIN saved": "PIN-i u ruajt",
    "PIN removed": "PIN-i u hoq",
    "Unlock adult folders now": "Zhblloko tani dosjet p\xEBr t\xEB rritur",
    "Until Tivi restarts \xB7 needs the PIN": "Deri sa Tivi t\xEB rifilloj\xEB \xB7 k\xEBrkon PIN-in",
    "Unlocked until Tivi restarts.": "E zhbllokuar deri sa Tivi t\xEB rifilloj\xEB.",
    "Leaving a kids profile needs the parental PIN.": "P\xEBr t\xEB dal\xEB nga profili i f\xEBmij\xEBve duhet PIN-i prind\xEBror.",
    "Phone remote": "Telefoni si telekomand\xEB",
    "Use your phone as a remote": "P\xEBrdor telefonin si telekomand\xEB",
    "On \xB7 your phone controls the TV": "Ndezur \xB7 telefoni kontrollon TV-n\xEB",
    "Unpairs every phone that scanned the old one": "Shk\xEBput \xE7do telefon q\xEB skanoi kodin e vjet\xEBr",
    "Everything is encrypted on the phone. Only phones that scanned this code can control the TV.": "Gjith\xE7ka enkriptohet n\xEB telefon. Vet\xEBm telefonat q\xEB skanuan k\xEBt\xEB kod mund ta kontrollojn\xEB TV-n\xEB.",
    "Scan the code with your phone\u2019s camera. Your phone becomes a remote: arrows, OK, channels and colour keys, and you can type or dictate a search, or send a link to play. The phone stays paired, so you can add the page to its home screen.": "Skano kodin me kamer\xEBn e telefonit. Telefoni b\xEBhet telekomand\xEB: shigjeta, OK, kanale dhe ngjyra, dhe mund t\xEB shkruash ose t\xEB diktosh nj\xEB k\xEBrkim, ose t\xEB d\xEBrgosh nj\xEB lidhje p\xEBr ta luajtur. Telefoni mbetet i lidhur, ndaj mund ta shtosh faqen n\xEB ekranin kryesor.",
    "Channel health": "Gjendja e kanaleve",
    "Check which channels work": "Kontrollo cilat kanale punojn\xEB",
    "Check channels now": "Kontrollo kanalet tani",
    "Stop checking": "Ndalo kontrollin",
    "No problems found yet.": "Asnj\xEB problem ende.",
    "Checks your favourite channels and the folders you show, one at a time, to see which ones are working right now. It pauses while you watch, so it never cuts off your channel. Channels that don\u2019t work get a red dot.": "Kontrollon kanalet e preferuara dhe dosjet q\xEB shfaq, nj\xEB nga nj\xEB, p\xEBr t\xEB par\xEB cilat punojn\xEB tani. Ndalon kur shikon, q\xEB t\xEB mos ta nd\xEBrpres\xEB kanalin. Kanalet q\xEB nuk punojn\xEB marrin nj\xEB pik\xEB t\xEB kuqe.",
    "Tip: the number keys type letters too (2 = ABC, 3 = DEF\u2026), or type from your phone.": "K\xEBshill\xEB: tastet me numra shkruajn\xEB edhe shkronja (2 = ABC, 3 = DEF\u2026), ose shkruaj nga telefoni.",
    "Keep watching": "Vazhdo t\xEB shikosh",
    "your channels for this time of day, and what you started": "kanalet e tua p\xEBr k\xEBt\xEB or\xEB, dhe \xE7far\xEB ke filluar",
    Paused: "N\xEB pauz\xEB",
    "Press PLAY or OK to continue.": "Shtyp PLAY ose OK p\xEBr t\xEB vazhduar.",
    "Press PLAY or OK to continue from here \xB7 LEFT goes back 5 minutes.": "Shtyp PLAY ose OK p\xEBr t\xEB vazhduar nga k\xEBtu \xB7 MAJTAS kthehet 5 minuta pas.",
    "Rewind 5 minutes": "Kthehu 5 minuta pas",
    "From the provider\u2019s archive \xB7 BACK returns to live": "Nga arkivi i ofruesit \xB7 BACK kthehet te drejtp\xEBrdrejt",
    "Rewind works on channels with catch-up from your provider": "Kthimi pas punon te kanalet me arkiv nga ofruesi",
    "Opening the archive\u2026": "Po hapet arkivi\u2026",
    "Press BACK to return to live": "Shtyp BACK p\xEBr t\u2019u kthyer te drejtp\xEBrdrejt",
    "Stops the channel and shows the screensaver. Any button brings it back": "Ndalon kanalin dhe shfaq mbrojt\xEBsin e ekranit. \xC7do buton e kthen",
    "Background sound": "Tingull n\xEB sfond",
    "White noise": "Zhurm\xEB e bardh\xEB",
    "Pink noise": "Zhurm\xEB roz\xEB",
    "Dark noise": "Zhurm\xEB e err\xEBt",
    "Deep, soft rumble": "Gum\xEBzhim\xEB e thell\xEB dhe e but\xEB",
    Rain: "Shi",
    Thunderstorm: "Stuhi me bubullima",
    "Ocean waves": "Val\xEBt e detit",
    Wind: "Er\xEB",
    "Forest rain": "Shi n\xEB pyll",
    "Crackling logs": "Dru q\xEB k\xEBrcasin",
    Stream: "P\xEBrrua",
    "Running water": "Uj\xEB q\xEB rrjedh",
    Volume: "Z\xEBri",
    Quiet: "I ul\xEBt",
    Medium: "Mesatar",
    Loud: "I lart\xEB",
    "2 hours": "2 or\xEB",
    "Turn the sound off after": "Fike tingullin pas",
    "Fireplace crackle": "K\xEBrcitja e oxhakut",
    "Plays softly while the screensaver is on. Pick one to hear a short sample.": "Luhet but\xEB kur \xEBsht\xEB ndezur mbrojt\xEBsi i ekranit. Zgjidh nj\xEB p\xEBr ta d\xEBgjuar shkurt.",
    "Your playlist isn\u2019t loaded yet": "Lista jote nuk \xEBsht\xEB ngarkuar ende",
    "Your provider didn\u2019t answer last time. Try again now, or later in Settings \u2192 Playlists.": "Ofruesi nuk u p\xEBrgjigj her\xEBn e fundit. Provo s\xEBrish tani ose m\xEB von\xEB te Cil\xEBsimet \u2192 Listat.",
    "Try again now": "Provo s\xEBrish tani",
    "Open the app anyway": "Hap aplikacionin gjithsesi",
    "Showing the last saved copy \xB7 refresh it later in Settings \u2192 Playlists": "Po shfaqet kopja e fundit e ruajtur \xB7 rifreskoje m\xEB von\xEB te Cil\xEBsimet \u2192 Listat",
    "Playlist not loaded \xB7 try again later in Settings \u2192 Playlists": "Lista nuk u ngarkua \xB7 provo s\xEBrish m\xEB von\xEB te Cil\xEBsimet \u2192 Listat",
    "No answer yet \xB7 trying the servers again": "Ende pa p\xEBrgjigje \xB7 po provohen s\xEBrish server\xEBt",
    "The TV is not connected to the internet. Check the network in the TV settings, then try again.": "TV nuk \xEBsht\xEB i lidhur me internetin. Kontrollo rrjetin te cil\xEBsimet e TV-s\xEB dhe provo s\xEBrish.",
    "Your photos": "Fotot e tua",
    "Add from phone": "Shto nga telefoni",
    "Play slideshow": "Nis shfaqjen",
    "Remove all": "Hiqi t\xEB gjitha",
    "Photo deleted": "Foto u fshi",
    View: "Shiko",
    "Previous \xB7 next": "E m\xEBparshme \xB7 tjetra",
    "Next photo every": "Foto tjet\xEBr \xE7do",
    Order: "Renditja",
    Shuffle: "Rast\xEBsisht",
    "Scan a QR code, pick as many photos as you like, send": "Skano kodin QR, zgjidh sa foto t\xEB duash, d\xEBrgo",
    "Real fire with the clock": "Zjarr i v\xEBrtet\xEB me or\xEBn",
    "Rain on the window with the clock": "Shi n\xEB dritare me or\xEBn",
    "Fire and rain sound": "Tingulli i zjarrit dhe shiut",
    "Line and buttons": "Vija dhe butonat",
    "Yellow line to go back, pause, options": "Vija e verdh\xEB p\xEBr t\u2019u kthyer pas, pauz\xEB, opsione",
    "Same as CH \u25B2\u25BC": "Nj\xEBsoj si CH \u25B2\u25BC",
    "UP / DOWN while watching live": "LART / POSHT\xCB kur shikon drejtp\xEBrdrejt",
    Continue: "Vazhdo",
    "Back 5 min": "5 min pas",
    "This channel has no archive from your provider, so it can only be paused": "Ky kanal nuk ka arkiv nga ofruesi, ndaj mund vet\xEBm t\xEB pauzohet",
    "Loading the preview\u2026": "Po ngarkohet parapamja\u2026",
    "Open a country or turn on/off": "Hap nj\xEB shtet ose ndize/fike",
    "OK: choose \u203A": "OK: zgjidh \u203A",
    "turned on \xB7 BACK returns to the countries": "t\xEB ndezura \xB7 BACK kthehet te shtetet",
    Cyrillic: "Cirilike",
    Asian: "Aziatike",
    "Send again from phone": "D\xEBrgo s\xEBrish nga telefoni",
    "Send from phone": "D\xEBrgo nga telefoni",
    "Opening your playlist\u2026": "Po hapet lista\u2026",
    "Choose what to load": "Zgjidh \xE7far\xEB t\xEB ngarkohet",
    "Turn on or off": "Ndiz ose fik",
    "Live TV, Movies, Series tabs": "Skedat TV Live, Filma, Seriale",
    "Load everything": "Ngarko gjith\xE7ka",
    "Pick at least one": "Zgjidh t\xEB pakt\xEBn nj\xEB",
    "Pick at least one country or category": "Zgjidh t\xEB pakt\xEBn nj\xEB shtet ose kategori",
    "Getting the list of countries from your provider\u2026": "Po merret lista e shteteve nga ofruesi\u2026",
    "Fewer countries load faster and use less of the TV\u2019s memory. You can change this later in Settings \u2192 Playlists.": "M\xEB pak shtete ngarkohen m\xEB shpejt dhe p\xEBrdorin m\xEB pak memorie. Mund ta ndryshosh m\xEB von\xEB te Cil\xEBsimet \u2192 Listat.",
    "Text size": "Madh\xEBsia e tekstit",
    Normal: "Normale",
    "Extra large": "Shum\xEB e madhe",
    English: "English",
    Shqip: "Shqip",
    "Menus and buttons in English or Albanian. Channel, film and programme names stay as your provider sends them.": "Menyt\xEB dhe butonat n\xEB anglisht ose shqip. Emrat e kanaleve, filmave dhe programeve mbeten si\xE7 i d\xEBrgon ofruesi.",
    "Makes channel names, lists, details and messages easier to read from the sofa.": "I b\xEBn emrat e kanaleve, listat dhe mesazhet m\xEB t\xEB lexueshme nga divani.",
    "Shows the time in a corner of the screen, over menus and while you watch.": "Shfaq or\xEBn n\xEB nj\xEB cep t\xEB ekranit, mbi menyt\xEB dhe gjat\xEB shikimit.",
    "Used every time Tivi starts. Pick Live TV or Last channel if you mostly watch live.": "P\xEBrdoret sa her\xEB hapet Tivi. Zgjidh TV Live ose Kanali i fundit n\xEBse shikon kryesisht live.",
    "Hide what you don\u2019t use. Hidden sections leave the menu, Home and Search. With Home hidden, Tivi opens on the first section shown.": "Fshih at\xEB q\xEB nuk p\xEBrdor. Seksionet e fshehura dalin nga menyja, Kryefaqja dhe K\xEBrkimi. Kur Kryefaqja \xEBsht\xEB e fshehur, Tivi hapet te seksioni i par\xEB q\xEB shfaqet.",
    "Details your provider reports for this login. Tivi warns you a week before it ends.": "T\xEB dh\xEBnat q\xEB jep ofruesi p\xEBr k\xEBt\xEB llogari. Tivi t\xEB njofton nj\xEB jav\xEB para se t\xEB mbaroj\xEB.",
    "Continue watching and suggestions are based on what you play on this TV.": "Vazhdo shikimin dhe sugjerimet bazohen n\xEB at\xEB q\xEB shikon n\xEB k\xEBt\xEB TV.",
    "Hidden channels leave every list, the guide and search. To hide one, press RED on it and pick Hide this channel.": "Kanalet e fshehura dalin nga \xE7do list\xEB, guida dhe k\xEBrkimi. P\xEBr t\xEB fshehur nj\xEB, shtyp t\xEB KUQEN mbi t\xEB dhe zgjidh Fshih k\xEBt\xEB kanal.",
    "Choose which folders appear in Live TV, the TV Guide and Search, and put them in your order.": "Zgjidh cilat dosje shfaqen n\xEB TV Live, Guid\xEBn TV dhe K\xEBrkim, dhe vendosi n\xEB rendin t\xEBnd.",
    "A bigger buffer helps on a slow or unstable connection, but channels take longer to start.": "Nj\xEB bufer m\xEB i madh ndihmon me internet t\xEB ngadalt\xEB, por kanalet nisin m\xEB von\xEB.",
    "Remembered for this channel.": "Mbahet mend p\xEBr k\xEBt\xEB kanal.",
    "Remembered for this series.": "Mbahet mend p\xEBr k\xEBt\xEB serial.",
    "Remembered for this video.": "Mbahet mend p\xEBr k\xEBt\xEB video.",
    "Tivi remembers your choice for this channel.": "Tivi e mban mend zgjedhjen p\xEBr k\xEBt\xEB kanal.",
    "Tivi remembers your choice for this series.": "Tivi e mban mend zgjedhjen p\xEBr k\xEBt\xEB serial.",
    "A player for your own M3U playlists. Tivi doesn\u2019t provide any channels or videos.": "Luajt\xEBs p\xEBr listat e tua M3U. Tivi nuk ofron kanale apo video.",
    "Lists for": "Listat p\xEBr",
    Picture: "Figura",
    // keys
    // phone
    "Add a playlist": "Shto nj\xEB list\xEB",
    "from your phone": "nga telefoni",
    "Use my phone": "P\xEBrdor telefonin",
    Fireplace: "Oxhaku",
    "Warm fire with the clock": "Zjarr i ngroht\xEB me or\xEBn",
    "Photo frame": "Korniza e fotove",
    "Your photos from the phone": "Fotot e tua nga telefoni",
    "Art gallery": "Galeria e artit",
    "Famous paintings": "Piktura t\xEB famshme",
    "World clocks": "Or\xEBt e bot\xEBs",
    "Time and weather in other cities": "Ora dhe moti n\xEB qytete t\xEB tjera",
    "Changes every minute": "Ndryshon \xE7do minut\xEB",
    "Night dimming": "Err\xEBsimi nat\xEBn",
    Darker: "M\xEB e err\xEBt",
    "Darker + red": "M\xEB e err\xEBt + e kuqe",
    "Easy on the eyes": "E but\xEB p\xEBr syt\xEB",
    From: "Nga",
    Until: "Deri",
    "Add photos from your phone": "Shto foto nga telefoni",
    "No photos yet": "Ende pa foto",
    "Remove all photos": "Hiq t\xEB gjitha fotot",
    "Remove all photos?": "T\xEB hiqen t\xEB gjitha fotot?",
    "They are deleted from this TV.": "Fshihen nga ky TV.",
    "Press OK to remove": "Shtyp OK p\xEBr ta hequr",
    "+ Add a city": "+ Shto nj\xEB qytet",
    "Add a city": "Shto nj\xEB qytet",
    Add: "Shto",
    "Fireplace sound": "Z\xEBri i oxhakut",
    "Prayer times on the Nightstand": "Koh\xEBt e namazit n\xEB komodin\xEB",
    "Muslim World League": "Lidhja Bot\xEBrore Myslimane",
    "Calendar on the Nightstand": "Kalendari n\xEB komodin\xEB",
    "Calendar link added": "Lidhja e kalendarit u shtua",
    "Add a calendar link from your phone": "Shto lidhjen e kalendarit nga telefoni",
    "Remove calendar link": "Hiq lidhjen e kalendarit",
    "Sound only": "Vet\xEBm z\xEBri",
    "Screen shows the clock, sound keeps playing": "Ekrani shfaq or\xEBn, z\xEBri vazhdon",
    "Photos and calendar": "Fotot dhe kalendari",
    "Calendar link saved": "Lidhja e kalendarit u ruajt",
    "Scan the code with your phone camera.": "Skano kodin me kamer\xEBn e telefonit.",
    "Pick photos for the photo frame, or paste a calendar link.": "Zgjidh foto p\xEBr korniz\xEBn, ose ngjit lidhjen e kalendarit.",
    "From phone": "Nga telefoni",
    Screensaver: "Mbrojt\xEBsi i ekranit",
    "Start after": "Fillon pas",
    Temperature: "Temperatura",
    "Weather location": "Vendndodhja e motit",
    Nightstand: "Komodin\xEB",
    "Clock, weather, calendar": "Ora, moti, kalendari",
    Weather: "Moti",
    "Today and the next hours": "Sot dhe or\xEBt n\xEB vazhdim",
    Clock: "Ora",
    "Big time, dimmed": "Ora e madhe, e zbeht\xEB",
    Rotate: "Nd\xEBrro",
    "Nightstand and weather": "Komodin\xEB dhe moti",
    Celsius: "Celsius",
    Fahrenheit: "Fahrenheit",
    "Use automatic location": "P\xEBrdor vendndodhjen automatike",
    "Show it now": "Shfaqe tani",
    "Press OK to change the city": "Shtyp OK p\xEBr t\xEB ndryshuar qytetin",
    "City for the weather": "Qyteti p\xEBr motin",
    Find: "Gjej",
    "5 min": "5 min",
    "10 min": "10 min",
    "15 min": "15 min",
    "30 min": "30 min",
    "1 hour": "1 or\xEB",
    "When the TV stays on the menus with no button pressed, Tivi shows a nightstand clock with the live weather. Any button closes it. It never starts while you watch.": "Kur TV q\xEBndron n\xEB menu pa shtypur asnj\xEB buton, Tivi shfaq nj\xEB or\xEB komodine me motin live. \xC7do buton e mbyll. Nuk fillon kurr\xEB gjat\xEB shikimit.",
    "No extra options on this screen": "Nuk ka opsione t\xEB tjera k\xEBtu",
    "Red button": "Butoni i kuq",
    "Green button": "Butoni i gjelb\xEBr",
    "Yellow button": "Butoni i verdh\xEB",
    "Blue button": "Butoni blu",
    "New code": "Kod i ri",
    "Type on TV instead": "Shkruaj n\xEB TV",
    "Open the camera on your phone and scan the code.": "Hap kamer\xEBn e telefonit dhe skano kodin.",
    "Type your username and password, or paste an M3U link.": "Shkruaj emrin e p\xEBrdoruesit dhe fjal\xEBkalimin, ose ngjit nj\xEB link M3U.",
    "Waiting for your phone\u2026": "N\xEB pritje t\xEB telefonit\u2026",
    "Preparing\u2026": "Po p\xEBrgatitet\u2026",
    "Playlist received from your phone": "Lista u mor nga telefoni",
    Code: "Kodi",
    "Your details are encrypted on the phone. Only this TV has the key, and the code changes every time you open this screen.": "T\xEB dh\xEBnat enkriptohen n\xEB telefon. Vet\xEBm ky TV e ka \xE7el\xEBsin, dhe kodi ndryshon sa her\xEB e hap k\xEBt\xEB ekran.",
    BACK: "BACK",
    OK: "OK",
    // folders + cinema (2.9)
    Colour: "Ngjyra",
    Icon: "Ikona",
    "Top rated": "M\xEB t\xEB vler\xEBsuarit",
    Grid: "Rrjet\xEB",
    Cinema: "Kinema",
    Hide: "Fshih",
    Full: "E plot\xEB",
    Calm: "E qet\xEB",
    Layout: "Pamja",
    Animations: "Animacionet",
    "Pinned to the top": "U ngjit n\xEB krye",
    Unpinned: "U hoq nga kreu",
    "Pin to the top": "Ngjite n\xEB krye",
    "Unpin from the top": "Hiqe nga kreu",
    "Hide this folder": "Fshihe k\xEBt\xEB dosje",
    "Reset this folder": "Rikthe k\xEBt\xEB dosje",
    "Rename folder": "Riem\xEBrto dosjen",
    "No colour": "Pa ngjyr\xEB",
    Red: "E kuqe",
    Pink: "Roz\xEB",
    Purple: "Vjollc\xEB",
    Blue: "Blu",
    Teal: "Gurkali",
    Green: "Jeshile",
    White: "E bardh\xEB",
    Folder: "Dosje",
    Sport: "Sport",
    News: "Lajme",
    Kids: "F\xEBmij\xEB",
    Music: "Muzik\xEB",
    "Nature & docs": "Natyr\xEB & dokumentar\xEB",
    World: "Bota",
    Religion: "Fe",
    Star: "Yll",
    Heart: "Zem\xEBr",
    Action: "Aksion",
    "Give it a shorter or clearer name": "Jepi nj\xEB em\xEBr m\xEB t\xEB shkurt\xEBr ose m\xEB t\xEB qart\xEB",
    "Mark it so it stands out": "Sh\xEBnoje q\xEB t\xEB dallohet",
    "Always shown right after your favourites": "Shfaqet gjithmon\xEB menj\xEBher\xEB pas t\xEB preferuarave",
    "Goes back to its normal place": "Kthehet n\xEB vendin e vet",
    "Show it again with BLUE \u2192 Choose folders": "Shfaqe s\xEBrish me BLU \u2192 Zgjidh dosjet",
    "Original name, no colour or pin": "Emri origjinal, pa ngjyr\xEB dhe pa ngjitje",
    "Long folder names": "Emrat e gjat\xEB t\xEB dosjeve",
    "Two lines": "Dy rreshta",
    "Whole name shown": "Shfaqet i gjith\xEB emri",
    "One line": "Nj\xEB rresht",
    "More folders on screen": "M\xEB shum\xEB dosje n\xEB ekran",
    "Folder icons": "Ikonat e dosjeve",
    "Folder icon on every row": "Ikon\xEB n\xEB \xE7do rresht",
    "Country codes": "Kodet e shteteve",
    Tidy: "T\xEB rregullta",
    "As sent": "Si\xE7 vijn\xEB",
    "Channel counts": "Numri i kanaleve",
    "Rename, colour, icon, pin": "Riem\xEBrto, ngjyr\xEB, ikon\xEB, ngjit",
    "Favourite \xB7 folder options": "E preferuar \xB7 opsionet e dosjes",
    "Movies & Series": "Filma & Seriale",
    "Classic grid": "Rrjet\xEB klasike",
    "More posters on screen": "M\xEB shum\xEB postera n\xEB ekran",
    "Big picture and story of the title you are on": "Foto e madhe dhe historia e titullit ku je",
    "Moving backdrop, posters rise and tilt": "Sfond q\xEB l\xEBviz, posterat ngrihen dhe anohen",
    "Soft fades only": "Vet\xEBm zbehje t\xEB buta",
    "Nothing moves": "Asgj\xEB nuk l\xEBviz",
    Light: "E leht\xEB",
    "Quick fades, fastest on TVs (recommended)": "Zbehje t\xEB shpejta, m\xEB e shpejta n\xEB TV (e rekomanduar)",
    "light animations": "animacione t\xEB lehta",
    "full animations": "animacione t\xEB plota",
    "no animations": "pa animacione",
    "\u2713 The other device has your setup.": "\u2713 Pajisja tjet\xEBr i ka cil\xEBsimet e tua.",
    "Your playlist.": "Lista jote.",
    "Beautifully played.": "Luajtur bukur.",
    // 3.1: from the start, new episodes, categories, copy setup, online subtitles
    "From the start": "Nga fillimi",
    "Watch from the start": "Shiko nga fillimi",
    "Because you watched": "Sepse pe",
    "New episodes": "Episode t\xEB reja",
    "in series you watch": "te serialet q\xEB shikon",
    "A series you watch has new episodes": "Nj\xEB serial q\xEB shikon ka episode t\xEB reja",
    "A pick from your playlist, chosen for today.": "Nj\xEB zgjedhje nga lista jote, p\xEBr sot.",
    "A series from your playlist, chosen for today.": "Nj\xEB serial nga lista jote, p\xEBr sot.",
    "Press OK for details, trailer and cast.": "Shtyp OK p\xEBr detaje, treilerin dhe aktor\xEBt.",
    "Press OK for details, seasons and episodes.": "Shtyp OK p\xEBr detaje, sezonet dhe episodet.",
    "OK opens a category \xB7 RED to rename, hide or pin \xB7 YELLOW to move": "OK hap kategorin\xEB \xB7 E KUQJA: riem\xEBrto, fshih ose ngjit \xB7 E VERDHA: l\xEBviz",
    "Rename category": "Riem\xEBrto kategorin\xEB",
    "Pin to the front": "Ngjite p\xEBrpara",
    "Always shown first, after All": "Shfaqet gjithmon\xEB e para, pas T\xEB gjitha",
    "Unpin from the front": "Hiqe nga p\xEBrpara",
    "Then \u25C0 \u25B6 to move it, OK to drop": "Pastaj \u25C0 \u25B6 p\xEBr ta l\xEBvizur, OK p\xEBr ta l\xEBn\xEB",
    "Hide this category": "Fshihe k\xEBt\xEB kategori",
    "Its titles leave All, Recently added and Search too. RED on All shows hidden ones": "Titujt e saj hiqen edhe nga T\xEB gjitha, Shtuar s\xEB fundi dhe K\xEBrkimi. E KUQJA te T\xEB gjitha tregon t\xEB fshehurat",
    Reset: "Rikthe",
    "Original name, not pinned": "Emri origjinal, pa ngjitje",
    "Pinned to the front": "U ngjit p\xEBrpara",
    "Hidden categories": "Kategorit\xEB e fshehura",
    "OK shows one again.": "OK e shfaq s\xEBrish.",
    "No hidden categories. Press RED on a category to rename, hide, pin or move it.": "Nuk ka kategori t\xEB fshehura. Shtyp t\xEB KUQEN mbi nj\xEB kategori p\xEBr ta riem\xEBrtuar, fshehur, ngjitur ose l\xEBvizur.",
    "Backup & copy": "Kopje rezerv\xEB & kopjim",
    "Copy to another TV or Fire Stick": "Kopjo n\xEB nj\xEB TV tjet\xEBr ose Fire Stick",
    "Copy from another TV": "Kopjo nga nj\xEB TV tjet\xEBr",
    "Send from this TV": "D\xEBrgo nga ky TV",
    "Get from another device": "Merr nga nj\xEB pajisje tjet\xEBr",
    "Sends your playlists and logins, profiles, favourites and lists, folders and settings to another device with a 10-digit code. It is encrypted with the code, and the code works for one hour.": "D\xEBrgon listat dhe hyrjet, profilet, t\xEB preferuarat dhe listat, dosjet dhe cil\xEBsimet n\xEB nj\xEB pajisje tjet\xEBr me nj\xEB kod me 10 shifra. Gjith\xE7ka shifrohet me kodin, dhe kodi vlen nj\xEB or\xEB.",
    "On the other device, open Tivi and choose": "N\xEB pajisjen tjet\xEBr, hap Tivi dhe zgjidh",
    "Settings \u2192 Backup & copy \u2192 Get from another device": "Cil\xEBsimet \u2192 Kopje rezerv\xEB & kopjim \u2192 Merr nga nj\xEB pajisje tjet\xEBr",
    "(or": "(ose",
    "on the first screen), then type this code:": "n\xEB ekranin e par\xEB), pastaj shkruaj k\xEBt\xEB kod:",
    "Ready. The code works for one hour. Waiting for the other device\u2026": "Gati. Kodi vlen nj\xEB or\xEB. Po pret pajisjen tjet\xEBr\u2026",
    "Code from the other TV": "Kodi nga TV-ja tjet\xEBr",
    "Get setup": "Merr cil\xEBsimet",
    "Could not copy": "Kopjimi nuk u krye",
    "Could not reach the relay. Check that the TV is online.": "Nuk u lidh me sh\xEBrbimin. Kontrollo q\xEB TV-ja ka internet.",
    "Could not reach the relay. Check that this device is online.": "Nuk u lidh me sh\xEBrbimin. Kontrollo q\xEB kjo pajisje ka internet.",
    "Looking for your setup\u2026": "Po k\xEBrkohen cil\xEBsimet e tua\u2026",
    "Nothing found for this code. Check the number, and that the other TV is still showing it (codes work for an hour).": "Asgj\xEB p\xEBr k\xEBt\xEB kod. Kontrollo numrin, dhe q\xEB TV-ja tjet\xEBr ende e shfaq (kodet vlejn\xEB nj\xEB or\xEB).",
    "Setup copied. Starting again with it\u2026": "Cil\xEBsimet u kopjuan. Po rinis me to\u2026",
    "The code has 10 numbers. Try again.": "Kodi ka 10 shifra. Provo s\xEBrish.",
    "USB stick": "USB",
    "Plug the stick into the TV first. The file holds your provider login, so keep the stick somewhere safe. Playlists download again after a restore.": "Fute fillimisht USB-n\xEB n\xEB TV. Skedari mban hyrjen te ofruesi, prandaj ruaje USB-n\xEB n\xEB vend t\xEB sigurt. Listat shkarkohen s\xEBrish pas rikthimit.",
    "Albanian and other subtitles from OpenSubtitles": "Titra shqip dhe n\xEB gjuh\xEB t\xEB tjera nga OpenSubtitles",
    "API key": "\xC7el\xEBsi API",
    "Not set": "Pa vendosur",
    "Not set \xB7 without a login you get about 5 downloads a day": "Pa vendosur \xB7 pa hyrje merr rreth 5 shkarkime n\xEB dit\xEB",
    "While a movie or episode plays, press BLUE \u2192 Find subtitles online. Tivi searches OpenSubtitles in your languages and keeps each download on the TV. With the phone remote on, you can paste the key from your phone into the box.": "Kur luan nj\xEB film ose episod, shtyp BLU \u2192 Gjej titra online. Tivi k\xEBrkon n\xEB OpenSubtitles n\xEB gjuh\xEBt e tua dhe e ruan \xE7do shkarkim n\xEB TV. Me telekomand\xEBn e telefonit t\xEB ndezur, mund ta ngjit\xEBsh \xE7el\xEBsin nga telefoni n\xEB kuti.",
    "Check login": "Kontrollo hyrjen",
    "Signed in": "Je brenda",
    "Key saved \xB7 add your username and password for more downloads": "\xC7el\xEBsi u ruajt \xB7 shto p\xEBrdoruesin dhe fjal\xEBkalimin p\xEBr m\xEB shum\xEB shkarkime",
    "Add your API key first": "Shto fillimisht \xE7el\xEBsin API",
    "First language": "Gjuha e par\xEB",
    "Second language": "Gjuha e dyt\xEB",
    "Machine-translated subtitles": "Titra t\xEB p\xEBrkthyera nga makina",
    Include: "P\xEBrfshi",
    "Helps a lot for Albanian": "Ndihmon shum\xEB p\xEBr shqipen",
    "Leave out": "L\xEBri jasht\xEB",
    "Only made by people": "Vet\xEBm t\xEB b\xEBra nga njer\xEBz",
    "Load automatically": "Ngarko automatikisht",
    "Only when you ask (saves downloads)": "Vet\xEBm kur i k\xEBrkon (kursen shkarkime)",
    "When a movie starts": "Kur fillon nj\xEB film",
    "Any of mine": "Cil\xEBndo nga t\xEB miat",
    "Best match in either language": "M\xEB e mira n\xEB secil\xEBn gjuh\xEB",
    Small: "E vog\xEBl",
    Background: "Sfondi",
    "Shadow only": "Vet\xEBm hije",
    "Dark box": "Kuti e err\xEBt",
    "Easier to read on bright scenes": "Lexohet m\xEB leht\xEB n\xEB skena t\xEB ndritshme",
    "OpenSubtitles API key": "\xC7el\xEBsi API i OpenSubtitles",
    "OpenSubtitles username": "P\xEBrdoruesi n\xEB OpenSubtitles",
    "OpenSubtitles password": "Fjal\xEBkalimi n\xEB OpenSubtitles",
    "Find subtitles online\u2026": "Gjej titra online\u2026",
    "Add your OpenSubtitles key in Settings \u2192 Subtitles": "Shto \xE7el\xEBsin e OpenSubtitles te Cil\xEBsimet \u2192 Titrat",
    "Add your OpenSubtitles API key in Settings \u2192 Subtitles first": "Shto fillimisht \xE7el\xEBsin API t\xEB OpenSubtitles te Cil\xEBsimet \u2192 Titrat",
    "Subtitle timing\u2026": "Koha e titrave\u2026",
    "Subtitle timing": "Koha e titrave",
    "Words too early or too late? Fix it here": "Fjal\xEBt dalin her\xEBt ose von\xEB? Rregulloje k\xEBtu",
    "If the words come too late, pick an earlier time (minus).": "N\xEBse fjal\xEBt dalin von\xEB, zgjidh nj\xEB koh\xEB m\xEB t\xEB hershme (minus).",
    Earlier: "M\xEB her\xEBt",
    Later: "M\xEB von\xEB",
    "As downloaded": "Si\xE7 u shkarkua",
    "Subtitles online": "Titra online",
    "From OpenSubtitles \xB7 each new download counts towards your daily limit": "Nga OpenSubtitles \xB7 \xE7do shkarkim i ri hyn n\xEB limitin ditor",
    "Looking for subtitles\u2026": "Po k\xEBrkohen titrat\u2026",
    "Downloading\u2026": "Po shkarkohet\u2026",
    "Could not reach OpenSubtitles. Check the internet connection.": "Nuk u lidh me OpenSubtitles. Kontrollo internetin.",
    "The subtitle file was empty": "Skedari i titrave ishte bosh",
    "OpenSubtitles did not send a file": "OpenSubtitles nuk d\xEBrgoi skedar",
    "Download failed": "Shkarkimi d\xEBshtoi",
    "How the Movies and Series screens look and move.": "Si duken dhe l\xEBvizin ekranet Filma dhe Seriale.",
    "Full looks best but needs a fast TV or box. Pictures only load for the posters on screen, and categories load when you press OK on them. In Movies or Series, the Grid / Cinema chip at the top switches the layout too.": "E plota duket m\xEB bukur, por do nj\xEB TV ose kuti t\xEB shpejt\xEB. Fotot ngarkohen vet\xEBm p\xEBr posterat n\xEB ekran, dhe kategorit\xEB ngarkohen kur shtyp OK mbi to. Te Filma ose Seriale, butoni Rrjet\xEB / Kinema lart e nd\xEBrron pamjen gjithashtu.",
    "Choose which folders appear and in what order. In Live TV, press RED on a folder to rename it, give it a colour or an icon, or pin it to the top.": "Zgjidh cilat dosje shfaqen dhe me \xE7far\xEB radhe. Te TV Live, shtyp t\xEB KUQEN mbi nj\xEB dosje p\xEBr ta riem\xEBrtuar, p\xEBr t\u2019i dh\xEBn\xEB ngjyr\xEB ose ikon\xEB, ose p\xEBr ta ngjitur n\xEB krye.",
    "Exactly the provider\u2019s name": "Sakt\xEBsisht emri i ofruesit",
    "Folder rows also get bigger with Language \u2192 Text size.": "Rreshtat e dosjeve zmadhohen edhe me Gjuha \u2192 Madh\xEBsia e tekstit.",
    "Samsung TVs decode video and audio in hardware; the TV picks the decoder and the frame rate. You can choose the player engine and how much video to buffer before playing.": "Televizor\xEBt Samsung e dekodojn\xEB videon dhe z\xEBrin n\xEB harduer; TV-ja zgjedh dekoderin dhe numrin e kuadrove. Ti zgjedh motorin e luajt\xEBsit dhe sa video t\xEB mbushet para se t\xEB nis\xEB.",
    "When a channel comes in several versions (HD, FHD, 4K), show it once and play the one you prefer, or the closest one.": "Kur nj\xEB kanal vjen n\xEB disa versione (HD, FHD, 4K), shfaqe nj\xEB her\xEB dhe luaj at\xEB q\xEB preferon, ose m\xEB t\xEB af\xEBrtin.",
    "While watching, press GREEN for Options to change the picture size or set a sleep timer. A change there is remembered for that channel.": "Gjat\xEB shikimit, shtyp t\xEB GJELBR\xCBN p\xEBr Opsionet q\xEB t\xEB ndryshosh madh\xEBsin\xEB e figur\xEBs ose fikjen automatike. Ndryshimi mbahet mend p\xEBr at\xEB kanal.",
    // 3.2: app updates
    "App updates": "P\xEBrdit\xEBsimet e aplikacionit",
    "Restart now": "Rinis tani",
    "Looks when Tivi opens and twice a day, downloads quietly": "Kontrollon kur hapet Tivi dhe dy her\xEB n\xEB dit\xEB, shkarkon n\xEB heshtje",
    "Only when you press Check now": "Vet\xEBm kur shtyp Kontrollo tani",
    "Tivi downloads new versions by itself and keeps them on the TV, so you only install from Apps2Samsung once. If a new version ever fails to open, Tivi goes back to the one that worked.": "Tivi i shkarkon vet\xEB versionet e reja dhe i ruan n\xEB TV, k\xEBshtu q\xEB e instalon nga Apps2Samsung vet\xEBm nj\xEB her\xEB. N\xEBse nj\xEB version i ri nuk hapet, Tivi kthehet te ai q\xEB punonte.",
    "Press Check now to look for a new version.": "Shtyp Kontrollo tani p\xEBr t\xEB k\xEBrkuar nj\xEB version t\xEB ri.",
    "Updates work in the TV and Android apps.": "P\xEBrdit\xEBsimet punojn\xEB n\xEB aplikacionet p\xEBr TV dhe Android.",
    "Looking for a new version\u2026": "Po k\xEBrkohet nj\xEB version i ri\u2026",
    "Could not reach the update server. Check the internet connection.": "Nuk u lidh me serverin e p\xEBrdit\xEBsimeve. Kontrollo internetin.",
    "The download was incomplete. Try again.": "Shkarkimi nuk u plot\xEBsua. Provo s\xEBrish.",
    "The update information could not be read": "Informacioni i p\xEBrdit\xEBsimit nuk u lexua",
    "The update information is incomplete": "Informacioni i p\xEBrdit\xEBsimit \xEBsht\xEB i paplot\xEB",
    "There was no room to keep the update on this device": "Nuk pati vend p\xEBr ta ruajtur p\xEBrdit\xEBsimin n\xEB k\xEBt\xEB pajisje",
    // 3.2.1: screensaver brightness
    Brightness: "Ndri\xE7imi",
    Dim: "E zbeht\xEB",
    Lighter: "M\xEB e ndritshme",
    Summer: "Ver\xEB",
    "Dark room, very little light": "Dhom\xEB e err\xEBt, shum\xEB pak drit\xEB",
    "Half as bright": "Gjysma e ndri\xE7imit",
    "Full, as before": "E plot\xEB, si m\xEB par\xEB",
    "Extra bright for sunny rooms": "Shum\xEB e ndritshme p\xEBr dhoma me diell",
    "Between these hours it gets darker still, on top of the brightness above.": "N\xEB k\xEBto or\xEB err\xEBsohet edhe m\xEB shum\xEB, mbi ndri\xE7imin m\xEB lart.",
    "Turn it on to make the screen darker at night by itself.": "Ndize q\xEB ekrani t\xEB err\xEBsohet vet\xEB nat\xEBn.",
    // 3.2.2: open where you left off
    "Unfinished film or series": "Film ose serial i pap\xEBrfunduar",
    "Open it": "Hape at\xEB",
    "If it was the last thing you watched, Tivi opens Movies or Series on it": "N\xEBse ishte gj\xEBja e fundit q\xEB pe, Tivi hap Filma ose Seriale te ai",
    "Use the start screen": "P\xEBrdor ekranin fillestar",
    "Always open the screen above": "Hap gjithmon\xEB ekranin m\xEB lart",
    // 3.2.3: start with the TV (Android)
    "When the TV turns on": "Kur ndizet TV-ja",
    "Start Tivi": "Nis Tivi",
    "Opens by itself when the TV turns on": "Hapet vet\xEB kur ndizet TV-ja",
    "Don\u2019t start": "Mos e nis",
    "Open Tivi yourself": "E hap Tivi vet\xEB",
    "One more step on this Fire TV": "Edhe nj\xEB hap n\xEB k\xEBt\xEB Fire TV",
    "One more step on this TV box": "Edhe nj\xEB hap n\xEB k\xEBt\xEB kuti TV",
    "Android 10 and newer only let an app open by itself when it may \u201CDisplay over other apps\u201D. On Fire TV this can only be turned on from a computer, once:": "Android 10 e m\xEB i ri lejon nj\xEB aplikacion t\xEB hapet vet\xEB vet\xEBm kur ka lejen \u201CShfaq mbi aplikacionet e tjera\u201D. N\xEB Fire TV kjo ndizet vet\xEBm nga nj\xEB kompjuter, nj\xEB her\xEB:",
    "Android 10 and newer only let an app open by itself when it may \u201CDisplay over other apps\u201D. Press the button to turn it on for Tivi. If the button does nothing, your TV doesn\u2019t allow it.": "Android 10 e m\xEB i ri lejon nj\xEB aplikacion t\xEB hapet vet\xEB vet\xEBm kur ka lejen \u201CShfaq mbi aplikacionet e tjera\u201D. Shtyp butonin p\xEBr ta ndezur p\xEBr Tivi. N\xEBse butoni nuk b\xEBn asgj\xEB, TV-ja jote nuk e lejon.",
    "Allow \u201CDisplay over other apps\u201D": "Lejo \u201CShfaq mbi aplikacionet e tjera\u201D",
    "Tivi opens a few seconds after the TV starts.": "Tivi hapet disa sekonda pasi ndizet TV-ja.",
    "Tivi opens a few seconds after the TV starts, and comes back when the TV wakes up.": "Tivi hapet disa sekonda pasi ndizet TV-ja, dhe rikthehet kur TV-ja zgjohet.",
    "This TV has no setting for it, so Tivi can\u2019t open by itself here": "Kjo TV nuk e ka k\xEBt\xEB cil\xEBsim, ndaj Tivi nuk mund t\xEB hapet vet\xEB k\xEBtu",
    // playlist by code (3.2.9) and admin (3.3)
    "Add with a code": "Shto me kod",
    "Send with a code": "D\xEBrgo me kod",
    "Playlist code": "Kodi i list\xEBs",
    "Add playlist": "Shto list\xEB",
    "Playlist added": "Lista u shtua",
    "This TV": "Kjo TV",
    "Check now": "Kontrollo tani",
    "From your admin": "Nga administratori",
    "Getting an ID\u2026": "Po merret nj\xEB ID\u2026",
    "Checking\u2026": "Po kontrollohet\u2026",
    "Turned off by your admin": "E fikur nga administratori",
    "Your playlist has arrived": "Lista jote mb\xEBrriti",
    "Your playlist was updated": "Lista jote u p\xEBrdit\xEBsua",
    "That playlist was removed.": "Ajo list\xEB u hoq.",
    "Whoever manages your Tivi uses this ID to send you playlists. Tivi checks every 10 minutes.": "Kush e menaxhon Tivi-n t\xEBnd e p\xEBrdor k\xEBt\xEB ID p\xEBr t\xEB t\xEB d\xEBrguar lista. Tivi kontrollon \xE7do 10 minuta.",
    "Give it to whoever set up Tivi for you. Your playlist then arrives by itself.": "Jepja atij q\xEB ta rregulloi Tivi-n. Pastaj lista jote vjen vet\xEB.",
    // 3.4: My media, reminders, dashboard, kids
    "My media": "Media ime",
    "Add a media server": "Shto nj\xEB server mediash",
    "Jellyfin, Emby or a shared folder": "Jellyfin, Emby ose nj\xEB dosje e ndar\xEB",
    "Jellyfin or Emby": "Jellyfin ose Emby",
    "Shared folder (web)": "Dosje e ndar\xEB (web)",
    "Open \xB7 play": "Hap \xB7 luaj",
    "Remove a server": "Hiq nj\xEB server",
    "Up a folder": "Nj\xEB dosje lart",
    "Nothing to play in this folder.": "Asgj\xEB p\xEBr t\xEB luajtur n\xEB k\xEBt\xEB dosje.",
    "Pick a source on the left.": "Zgjidh nj\xEB burim majtas.",
    "Could not add it": "Nuk u shtua",
    "Signing in\u2026": "Po hyn\u2026",
    "Opening the folder\u2026": "Po hapet dosja\u2026",
    "User name on the server": "Emri i p\xEBrdoruesit n\xEB server",
    "Password (leave empty if there is none)": "Fjal\xEBkalimi (l\xEBre bosh n\xEBse s\u2019ka)",
    "Sign in": "Hyr",
    Next: "Tjetri",
    Reminders: "Kujtesat",
    "Set them in the TV guide": "Vendosi te guida TV",
    "No reminders yet.": "Ende pa kujtesa.",
    "OK to remove": "OK p\xEBr ta hequr",
    "Remind me this time": "M\xEB kujto k\xEBt\xEB her\xEB",
    "Remind me every time it\u2019s on": "M\xEB kujto sa her\xEB q\xEB jepet",
    "Remove all reminders for it": "Hiq t\xEB gjitha kujtesat p\xEBr t\xEB",
    "Only this one": "Vet\xEBm k\xEBt\xEB",
    Dashboard: "Paneli",
    "Calendar, news and football scores": "Kalendari, lajmet dhe rezultatet e futbollit",
    "Dashboard news": "Lajmet e panelit",
    "Near you \xB7 in Albanian": "Af\xEBr teje \xB7 n\xEB shqip",
    Kosovo: "Kosova",
    Albania: "Shqip\xEBria",
    "North Macedonia": "Maqedonia e Veriut",
    "\u201CNear you\u201D uses the weather location below.": "\u201CAf\xEBr teje\u201D p\xEBrdor vendndodhjen e motit m\xEB posht\xEB.",
    // 3.5: player sound modes, previews, skip intro
    Sound: "Z\xEBri",
    "Sound mode": "M\xEBnyra e z\xEBrit",
    Original: "Origjinal",
    "As the film was mixed": "Si\xE7 \xEBsht\xEB miksuar filmi",
    "Clear voice": "Z\xEB i qart\xEB",
    "Louder dialogue, softer music and effects": "Dialog m\xEB i fort\xEB, muzik\xEB dhe efekte m\xEB t\xEB buta",
    Night: "Nat\xEB",
    "Quiet explosions, clear whispers: for late evenings": "Shp\xEBrthime t\xEB qeta, p\xEBshp\xEBritje t\xEB qarta: p\xEBr mbr\xEBmjet von\xEB",
    Louder: "M\xEB fort",
    "Up to twice as loud, without distortion": "Deri dy her\xEB m\xEB fort, pa shtremb\xEBrim",
    "Bass boost": "M\xEB shum\xEB bas",
    "More low end for music and action": "M\xEB shum\xEB bas p\xEBr muzik\xEB dhe aksion",
    "Wider stereo and a little more bass": "Stereo m\xEB i gjer\xEB dhe pak m\xEB shum\xEB bas",
    "Voice boost strength": "Forca e z\xEBrit t\xEB qart\xEB",
    "A little": "Pak",
    Strong: "E fort\xEB",
    "Sound ahead of the picture?": "Z\xEBri para figur\xEBs?",
    "Delay the sound to match lips": "Vonoje z\xEBrin q\xEB t\xEB p\xEBrputhet me buz\xEBt",
    "If voices come before the lips move, delay the sound.": "N\xEBse z\xEBrat d\xEBgjohen para se t\xEB l\xEBvizin buz\xEBt, vonoje z\xEBrin.",
    "No delay": "Pa vones\xEB",
    "No sound delay": "Z\xEBri pa vones\xEB",
    "Not available for this film": "Nuk ofrohet p\xEBr k\xEBt\xEB film",
    "Its server doesn\u2019t let apps change the sound. Other films may work.": "Serveri i tij nuk lejon ndryshimin e z\xEBrit. Filmat e tjer\xEB mund t\xEB funksionojn\xEB.",
    "Use the web player for films": "P\xEBrdor luajt\xEBsin web p\xEBr filmat",
    "Needed for Clear voice, Night and the other sound modes. The film restarts where it is. Live TV stays on the Samsung player.": "Duhet p\xEBr Z\xEB i qart\xEB, Nat\xEB dhe m\xEBnyrat e tjera. Filmi rinis aty ku \xEBsht\xEB. TV Live mbetet te luajt\xEBsi Samsung.",
    "Tip: the TV\u2019s own Amplify mode": "K\xEBshill\xEB: m\xEBnyra Amplify e televizorit",
    "Samsung Settings \u2192 Sound \u2192 Sound Mode \u2192 Amplify also makes voices clearer": "Cil\xEBsimet e Samsung \u2192 Sound \u2192 Sound Mode \u2192 Amplify gjithashtu i qart\xEBson z\xEBrat",
    "Sound modes are for films": "M\xEBnyrat e z\xEBrit jan\xEB p\xEBr filmat",
    "Open a film or episode and press YELLOW": "Hap nj\xEB film ose episod dhe shtyp t\xEB VERDH\xCBN",
    "Sound modes don\u2019t work on this TV": "M\xEBnyrat e z\xEBrit nuk punojn\xEB n\xEB k\xEBt\xEB TV",
    "The TV doesn\u2019t let apps change the sound": "Televizori nuk lejon ndryshimin e z\xEBrit",
    "Back to the Samsung player for films": "Kthehu te luajt\xEBsi Samsung p\xEBr filmat",
    "Turns sound modes off; the film restarts where it is": "Fik m\xEBnyrat e z\xEBrit; filmi rinis aty ku \xEBsht\xEB",
    "Audio track": "Gjuha e z\xEBrit",
    "Needs the web player for films": "Duhet luajt\xEBsi web p\xEBr filmat",
    "Not on this TV": "Jo n\xEB k\xEBt\xEB TV",
    "Films now play in the web player. Pick a sound mode with YELLOW.": "Filmat tani luhen te luajt\xEBsi web. Zgjidh m\xEBnyr\xEBn e z\xEBrit me t\xEB VERDH\xCBN.",
    "Films play in the Samsung player again": "Filmat luhen s\xEBrish te luajt\xEBsi Samsung",
    "This film\u2019s server doesn\u2019t allow sound modes. Playing with normal sound.": "Serveri i k\xEBtij filmi nuk i lejon m\xEBnyrat e z\xEBrit. Po luhet me z\xEB normal.",
    "Sound modes don\u2019t work for this film here. Playing with normal sound.": "M\xEBnyrat e z\xEBrit nuk punojn\xEB p\xEBr k\xEBt\xEB film k\xEBtu. Po luhet me z\xEB normal.",
    "Playback speed": "Shpejt\xEBsia",
    "Normal speed": "Shpejt\xEBsi normale",
    "Skip intro": "Kap\xEBrce hyrjen",
    "Kids content only": "Vet\xEBm p\xEBr f\xEBmij\xEB",
    "Only cartoon and kids folders, movies and series": "Vet\xEBm dosje, filma dhe seriale p\xEBr f\xEBmij\xEB",
    "No adult content": "Pa p\xEBrmbajtje p\xEBr t\xEB rritur",
    "Everything except adult folders": "Gjith\xE7ka p\xEBrve\xE7 dosjeve p\xEBr t\xEB rritur"
  }, PRE = [
    ["Added to ", "U shtua te "],
    ["Removed from ", "U hoq nga "],
    ["Created ", "U krijua "],
    ["Watching as ", "Po shikon si "],
    ["Opens on ", "Hapet te "],
    ["Season ", "Sezoni "],
    ["Episode ", "Episodi "],
    ["EPISODE ", "EPISODI "],
    ["Channel ", "Kanali "],
    ["Load ", "Ngarko "],
    ["Resume from ", "Vazhdo nga "],
    ["Started at ", "Filloi n\xEB "],
    ["Starts at ", "Fillon n\xEB "],
    ["Updated ", "P\xEBrdit\xEBsuar "],
    ["Checked ", "Kontrolluar "],
    ["Last backup ", "Kopja e fundit "],
    ["Because you watched ", "Sepse pe "],
    ["More series like ", "M\xEB shum\xEB seriale si "],
    ["Lists for ", "Listat p\xEBr "],
    ["Remove ", "Hiq "],
    ["Sort: ", "Renditja: "],
    ["Next: ", "M\xEB pas: "],
    ["Catch-up \xB7 ", "Rishikim \xB7 "],
    ["Reorder \xB7 ", "Renditja \xB7 "],
    ["There is no channel ", "Nuk ka kanal "],
    ["Could not reach ", "Nuk u arrit "],
    ["The guide could not be loaded: ", "Guida nuk u ngarkua: "],
    ["Your subscription ends in ", "Abonimi mbaron pas "],
    ["Tivi will stop playing in ", "Tivi do ndaloj\xEB pas "],
    ["Stops in ", "Ndalon pas "],
    ["Setting up ", "Po p\xEBrgatitet "],
    ["Received ", "U mor "],
    ["Added ", "U shtua "],
    ["Weather for ", "Moti p\xEBr "],
    ["Looking for ", "Po k\xEBrkohet "],
    ["Could not find that city: ", "Qyteti nuk u gjet: "],
    ["Found from your internet connection", "Gjetur nga lidhja e internetit"],
    ["Pick the countries you watch from ", "Zgjidh shtetet q\xEB shikon nga "],
    ["Move to position ", "L\xEBviz n\xEB pozicionin "],
    ["Favourites + ", "T\xEB preferuarat + "],
    ["Play S", "Luaj S"],
    ["Resume S", "Vazhdo S"],
    ["All ", "T\xEB gjitha "]
  ], PAT = [
    [/^Clear voice · (a little|medium|strong)$/, (m, a) => "Z\xEB i qart\xEB \xB7 " + { "a little": "pak", medium: "mesatare", strong: "e fort\xEB" }[a]],
    [/^Sound delayed by (\d+) ms$/, "Z\xEBri vonohet $1 ms"],
    [/^Speed ([\d.]+)×$/, "Shpejt\xEBsia $1\xD7"],
    [/^(.+) · (\d+) tracks$/, "$1 \xB7 $2 z\xEBra"],
    [/^(.+) · not for this film(: its server doesn’t allow it)?$/, "$1 \xB7 jo p\xEBr k\xEBt\xEB film"],
    [/^This TV’s ID:$/, "ID e k\xEBsaj TV:"],
    [/^Checked (\S+) · (\d+) playlists? from your admin$/, "Kontrolluar $1 \xB7 $2 lista nga administratori"],
    [/^Could not reach the admin server at (\S+)$/, "Serveri i administratorit nuk u arrit n\xEB $1"],
    [/^That playlist was removed\. Switching to (.+)\.$/, "Ajo list\xEB u hoq. Po kalon te $1."],
    [/^New playlist: (.+)\. Find it in Settings → Playlists\.$/, "List\xEB e re: $1. E gjen te Cil\xEBsimet \u2192 Listat."],
    [/^Tivi (\S+) is downloaded and starts the next time you open Tivi\.$/, "Tivi $1 \xEBsht\xEB shkarkuar dhe nis her\xEBn tjet\xEBr q\xEB hap Tivi."],
    [/^Tivi (\S+) is ready · it starts the next time you open Tivi$/, "Tivi $1 \xEBsht\xEB gati \xB7 nis her\xEBn tjet\xEBr q\xEB hap Tivi"],
    [/^Tivi (\S+) is ready · restart to use it$/, "Tivi $1 \xEBsht\xEB gati \xB7 rinise p\xEBr ta p\xEBrdorur"],
    [/^Tivi (\S+) is ready$/, "Tivi $1 \xEBsht\xEB gati"],
    [/^Tivi (\S+) · updates itself$/, "Tivi $1 \xB7 p\xEBrdit\xEBsohet vet\xEB"],
    [/^Tivi (\S+) · automatic updates off$/, "Tivi $1 \xB7 p\xEBrdit\xEBsimet automatike t\xEB fikura"],
    [/^You have the newest version · checked (.+)$/, "Ke versionin m\xEB t\xEB ri \xB7 kontrolluar $1"],
    [/^Running Tivi (\S+)$/, "Po punon Tivi $1"],
    [/^· installed package (\S+)$/, "\xB7 paketa e instaluar $1"],
    [/^What’s new in (\S+)$/, "\xC7far\xEB ka t\xEB re n\xEB $1"],
    [/^Tivi (\S+) needs a new install from Apps2Samsung \(or the APK\) one time\. After that it updates itself again\.$/, "Tivi $1 duhet t\xEB instalohet nj\xEB her\xEB nga Apps2Samsung (ose APK). Pas k\xEBsaj p\xEBrdit\xEBsohet s\xEBrish vet\xEB."],
    [/^The update server answered (\d+)$/, "Serveri i p\xEBrdit\xEBsimeve u p\xEBrgjigj $1"],
    [/^(\d+) seconds?$/, "$1 sekonda"],
    [/^(.+) · from the start$/, "$1 \xB7 nga fillimi"],
    [/^(\d+) series you watch have new episodes$/, "$1 seriale q\xEB shikon kan\xEB episode t\xEB reja"],
    [/^New episodes · (\d+)$/, "Episode t\xEB reja \xB7 $1"],
    [/^\+(\d+) new$/, "+$1 t\xEB reja"],
    [/^Provider name: (.+)$/, "Emri nga ofruesi: $1"],
    [/^OpenSubtitles on · (.+)$/, "OpenSubtitles aktiv \xB7 $1"],
    [/^Signed in · (\d+) downloads a day$/, "Je brenda \xB7 $1 shkarkime n\xEB dit\xEB"],
    [/^No subtitles found in your languages for this (movie|episode)$/, (m, a) => "Nuk u gjet\xEBn titra n\xEB gjuh\xEBt e tua p\xEBr k\xEBt\xEB " + (a === "movie" ? "film" : "episod")],
    [/^(.+) subtitles on · (\d+) downloads left today$/, "Titrat $1 u ndez\xEBn \xB7 $2 shkarkime t\xEB mbetura sot"],
    [/^(.+) subtitles on$/, "Titrat $1 u ndez\xEBn"],
    [/^(.+) subtitles · (\d+) downloads left today$/, "Titrat $1 \xB7 $2 shkarkime t\xEB mbetura sot"],
    [/^OpenSubtitles refused the API key or login \((.*)\)\. Check them in Settings → Subtitles\.$/, "OpenSubtitles nuk e pranoi \xE7el\xEBsin ose hyrjen ($1). Kontrolloji te Cil\xEBsimet \u2192 Titrat."],
    [/^You’ve used today’s OpenSubtitles downloads\. (.*)$/, "I ke p\xEBrdorur shkarkimet e sotme t\xEB OpenSubtitles. $1"],
    [/^The stream (dropped|froze|stopped loading)\. Attempt (\d+) of (\d+)\.$/, (m, a, b, c) => "Transmetimi " + { dropped: "u nd\xEBrpre", froze: "ngriu", "stopped loading": "ndaloi s\xEB ngarkuari" }[a] + ". P\xEBrpjekja " + b + " nga " + c + "."],
    [/^([\d.,]+ MB) free of ([\d.,]+ MB)$/, "$1 t\xEB lira nga $2"],
    [/^([\d.,]+ MB) \(it may use up to ([\d.,]+ MB)\)$/, "$1 (mund t\xEB p\xEBrdor\xEB deri n\xEB $2)"],
    [/^([\d.,]+) channels · ([\d.,]+) movies · ([\d.,]+) series$/, "$1 kanale \xB7 $2 filma \xB7 $3 seriale"],
    [/^([\d.,]+) programmes$/, "$1 emisione"],
    [/^Tivi tried to reconnect (\d+) times\. Press OK to try again\.$/, "Tivi u p\xEBrpoq t\xEB rilidhet $1 her\xEB. Shtyp OK p\xEBr t\xEB provuar p\xEBrs\xEBri."],
    [/^It did not start after (\d+) tries\. Press OK to try again\.$/, "Nuk nisi pas $1 p\xEBrpjekjesh. Shtyp OK p\xEBr t\xEB provuar p\xEBrs\xEBri."],
    [/^(\d+) of (\d+) shown · names, colours, icons$/, "$1 nga $2 t\xEB shfaqura \xB7 emra, ngjyra, ikona"],
    [/^(Cinema|Classic grid) · (light|full|no) animations$/, (m, a, b) => (a === "Cinema" ? "Kinema" : "Rrjet\xEB klasike") + " \xB7 " + { light: "animacione t\xEB lehta", full: "animacione t\xEB plota", no: "pa animacione" }[b]],
    [/^(.+) · copy to another TV or Fire Stick$/, (m, a) => (a === "USB stick" ? "USB" : a.replace(/^Last USB backup /, "Kopja e fundit n\xEB USB ")) + " \xB7 kopjo n\xEB nj\xEB TV tjet\xEBr ose Fire Stick"],
    [/^Saves your playlists and logins, profiles, favourites and lists, channel order, folders and settings to a file called (\S+) on a USB stick\. Restore it after reinstalling Tivi, or on another Samsung TV\.$/, "Ruan listat dhe hyrjet, profilet, t\xEB preferuarat dhe listat, renditjen e kanaleve, dosjet dhe cil\xEBsimet n\xEB nj\xEB skedar $1 n\xEB USB. Riktheje pas riinstalimit t\xEB Tivi, ose n\xEB nj\xEB TV tjet\xEBr Samsung."],
    [/^Channel (\d+) · OK for full screen$/, "Kanali $1 \xB7 OK p\xEBr ekran t\xEB plot\xEB"],
    [/^(.+) · text (normal|large|extra large)$/, (m, a, b) => a + " \xB7 teksti " + { normal: "normal", large: "i madh", "extra large": "shum\xEB i madh" }[b]],
    [/^(\d[\d.,]*) channels$/, "$1 kanale"],
    [/^(\d[\d.,]*) titles$/, "$1 tituj"],
    [/^(\d+) categories$/, "$1 kategori"],
    [/^(\d+) category$/, "$1 kategori"],
    [/^(\d+) min$/, "$1 min"],
    [/^(\d+) minutes$/, "$1 minuta"],
    [/^(\d+) min left$/, "$1 min t\xEB mbetura"],
    [/^(\d+) seasons?$/, "$1 sezone"],
    [/^(\d+) episodes$/, "$1 episode"],
    [/^(\d+) of (\d+) shown$/, "$1 nga $2 t\xEB shfaqura"],
    [/^(\d+) of (\d+) folders shown$/, "$1 nga $2 dosje t\xEB shfaqura"],
    [/^(\d+) in use of (.+) allowed$/, "$1 n\xEB p\xEBrdorim nga $2 t\xEB lejuara"],
    [/^(\d+) hidden$/, "$1 t\xEB fshehura"],
    [/^(\d+) channels · built in$/, "$1 kanale \xB7 e integruar"],
    [/^Season (\d+) · (\d+) of (\d+) watched$/, "Sezoni $1 \xB7 $2 nga $3 t\xEB par\xEB"],
    [/^today (.+)$/, "sot $1"],
    [/ · refreshed today /, " \xB7 rifreskuar sot "],
    [/^Live TV · (\d+) of (\d+)$/, "TV Live \xB7 $1 nga $2"],
    [/^Movies · (\d+) of (\d+)$/, "Filma \xB7 $1 nga $2"],
    [/^Series · (\d+) of (\d+)$/, "Seriale \xB7 $1 nga $2"],
    [/^Load (\d+) categories$/, "Ngarko $1 kategori"]
  ], on = !1;
  function translate(t) {
    if (!on || !t) return t;
    let lead = /^\s*/.exec(t)[0], trail = /\s*$/.exec(t)[0], k = t.trim();
    if (!k || !/[A-Za-z]/.test(k)) return t;
    let r = SQ[k];
    if (r == null)
      for (let i2 = 0; i2 < PAT.length && r == null; i2++) PAT[i2][0].test(k) && (r = k.replace(PAT[i2][0], PAT[i2][1]));
    if (r == null) {
      for (let i2 = 0; i2 < PRE.length; i2++)
        if (k.indexOf(PRE[i2][0]) === 0) {
          let rest = k.slice(PRE[i2][0].length);
          r = PRE[i2][1] + (SQ[rest] || translate(rest).trim());
          break;
        }
    }
    r == null && (r = k);
    for (let i2 = 0; i2 < FRAG.length; i2++) r = r.replace(FRAG[i2][0], FRAG[i2][1]);
    return r === k ? t : lead + r + trail;
  }
  var FRAG = [
    [/ · starts with the TV$/, " \xB7 niset me TV-n\xEB"],
    [/ · or an unfinished film or series$/, " \xB7 ose nj\xEB film a serial i pap\xEBrfunduar"],
    [/ · machine translated/g, " \xB7 p\xEBrkthim nga makina"],
    [/ · for the hard of hearing/g, " \xB7 p\xEBr ata q\xEB d\xEBgjojn\xEB pak"],
    [/ · (\d+) downloads$/, " \xB7 $1 shkarkime"],
    [/ · started (\d)/, " \xB7 filloi $1"],
    [/ · from opensubtitles\.com\/consumers$/, " \xB7 nga opensubtitles.com/consumers"],
    [/^Not set · nga/, "Pa vendosur \xB7 nga"],
    [/\btoday (\d)/g, "sot $1"],
    [/(\d[\d.,]*) channels matched/g, "$1 kanale me guid\xEB"],
    [/(\d[\d.,]*) of (\d[\d.,]*) channels have guide data/g, "$1 nga $2 kanale kan\xEB guid\xEB"],
    [/ · refreshed /g, " \xB7 rifreskuar "],
    [/(\d[\d.,]*) live · (\d[\d.,]*) movies · (\d[\d.,]*) series/g, "$1 live \xB7 $2 filma \xB7 $3 seriale"],
    [/ · no end date/g, " \xB7 pa dat\xEB mbarimi"],
    [/ · ends /g, " \xB7 mbaron "],
    [/\((\d+) days?\)/g, "($1 dit\xEB)"],
    [/^(Home|Live TV|TV Guide|Movies|Series)((, (Home|Live TV|TV Guide|Movies|Series))*) shown$/, (m) => m.replace(/ shown$/, "").split(", ").map((x2) => SQ[x2] || x2).join(", ") + " t\xEB shfaqura"],
    [/(\d+) items · (\d+) favourite channels/g, "$1 tituj \xB7 $2 kanale t\xEB preferuara"],
    [/^Playlist: (.+) · TV guide: (.+)$/, (m, a, b) => "Lista: " + (SQ[a] || a) + " \xB7 Guida TV: " + (SQ[b] || b)],
    [/ · buffer (.+)$/, (m, a) => " \xB7 bufer " + (SQ[a.charAt(0).toUpperCase() + a.slice(1)] || a).toLowerCase()]
  ];
  function walk(node2) {
    if (node2.nodeType === 3) {
      let v = node2.nodeValue, n = translate(v);
      n !== v && (node2.nodeValue = n);
      return;
    }
    if (!(node2.nodeType !== 1 || node2.tagName === "SCRIPT" || node2.tagName === "STYLE"))
      for (let c = node2.firstChild; c; c = c.nextSibling) walk(c);
  }
  function initLang(lang) {
    if (on = lang === "sq", !on) return;
    setDateLang("sq"), document.documentElement.lang = "sq";
    let root = document.getElementById("root");
    walk(root), new MutationObserver((list) => {
      for (let i2 = 0; i2 < list.length; i2++) {
        let m = list[i2];
        if (m.type === "characterData") walk(m.target);
        else for (let j = 0; j < m.addedNodes.length; j++) walk(m.addedNodes[j]);
      }
    }).observe(root, { childList: !0, subtree: !0, characterData: !0 });
  }

  // src/js/osk.js
  var ROWS_LO = ["1234567890", "qwertyuiop", "asdfghjkl.", "zxcvbnm-_/"], ROWS_UP = ["1234567890", "QWERTYUIOP", "ASDFGHJKL.", "ZXCVBNM-_/"], ROWS_SYM = ["!@#$%^&*()", ":;=?+~|\\'\"", "[]{}<>,.`", "/-_ "], URL_SC = ["http://", "https://", "www.", ".com", ".net", ".tv", ":8080", "/", ":", "?", "=", "&", ".m3u", ".php", "username=", "password="], OSK = class {
    constructor(el2, o) {
      this.el = el2, this.o = o || {}, this.value = this.o.value || "", this.layout = "lo", this.render();
    }
    setMode(m) {
      this.o.mode !== m && (this.o.mode = m, this.render());
    }
    render(keepFocus) {
      let rows = this.layout === "up" ? ROWS_UP : this.layout === "sym" ? ROWS_SYM : ROWS_LO;
      this.o.compact && (rows = "abcdefghijklmnopqrstuvwxyz1234567890".match(/.{1,6}/g));
      let h = '<div class="osk">';
      this.o.mode === "url" && (h += '<div class="kr" style="white-space:normal;margin-bottom:2px">' + URL_SC.map((s) => '<span class="k sc" data-f data-k="' + esc(s) + '">' + esc(s) + "</span>").join("") + "</div>"), rows.forEach((r) => {
        h += '<div class="kr">';
        for (let i2 = 0; i2 < r.length; i2++) {
          let c = r[i2];
          h += '<span class="k" data-f data-k="' + esc(c) + '">' + (c === " " ? "\u2423" : esc(c)) + "</span>";
        }
        h += "</div>";
      }), this.o.compact ? h += '<div class="kr" style="margin-bottom:0"><span class="k wide" data-f data-k=" " style="width:140px">Space</span><span class="k wide" data-f data-k="#del" style="width:140px">Delete</span><span class="k wide" data-f data-k="#clr" style="width:132px' + (this.o.doneLabel ? "" : ";margin-right:0") + '">Clear</span>' + (this.o.doneLabel ? '<span class="k wide" data-f data-k="#done" style="width:132px;margin-right:0;background:var(--acc);color:var(--acc-ink);font-weight:600">' + esc(this.o.doneLabel) + "</span>" : "") + "</div></div>" : h += '<div class="kr" style="margin-bottom:0"><span class="k wide" data-f data-k="#shift">' + (this.layout === "up" ? "abc" : "ABC") + '</span><span class="k wide" data-f data-k="#sym">' + (this.layout === "sym" ? "abc" : "#+=") + '</span><span class="k wide" data-f data-k=" " style="width:200px">Space</span><span class="k wide" data-f data-k="#del">Delete</span><span class="k wide" data-f data-k="#clr">Clear</span>' + (this.o.doneLabel ? '<span class="k wide" data-f data-k="#done" style="background:var(--acc);color:var(--acc-ink);font-weight:600">' + esc(this.o.doneLabel) + "</span>" : "") + "</div></div>", this.el.innerHTML = h, this.el.setAttribute("data-zone", "");
    }
    set(v) {
      this.value = v, this.o.onChange && this.o.onChange(v);
    }
    // returns true if the element belonged to the keyboard
    select(el2) {
      let k = el2.getAttribute("data-k");
      return k == null || !this.el.contains(el2) ? !1 : k === "#shift" ? (this.layout = this.layout === "up" ? "lo" : "up", this._relayout(el2)) : k === "#sym" ? (this.layout = this.layout === "sym" ? "lo" : "sym", this._relayout(el2)) : (k === "#del" ? this.set(this.value.slice(0, -1)) : k === "#clr" ? this.set("") : k === "#done" ? this.o.onDone && this.o.onDone() : (this.set(this.value + k), this.layout === "up" && k.length === 1 && /[A-Z]/.test(k) && (this.layout = "lo", this._relayout(el2))), !0);
    }
    _relayout(el2) {
      let k = el2.getAttribute("data-k");
      this.render();
      let n = this.el.querySelector('[data-k="' + k + '"]');
      return n && this.o.refocus && this.o.refocus(n), !0;
    }
    // Physical keyboard (browser preview). Returns true when consumed.
    raw(e) {
      return e.ctrlKey || e.metaKey || e.altKey ? !1 : e.keyCode === 8 ? (this.set(this.value.slice(0, -1)), !0) : e.key && e.key.length === 1 ? (this.set(this.value + e.key), !0) : !1;
    }
  };

  // src/js/media.js
  var live = [];
  function track(el2) {
    return el2 && live.indexOf(el2) < 0 && live.push(el2), el2;
  }
  function untrack(el2) {
    let i2 = live.indexOf(el2);
    i2 >= 0 && live.splice(i2, 1);
  }
  function parkMedia() {
    live.forEach((el2) => {
      if (el2._park) return;
      let src = el2.getAttribute("src");
      if (src) {
        el2._park = { src, t: el2.currentTime || 0, play: !el2.paused, vol: el2.volume };
        try {
          el2.pause(), el2.removeAttribute("src"), el2.load();
        } catch (e) {
        }
      }
    }), closeTrailer();
  }
  function unparkMedia() {
    live.forEach((el2) => {
      let p = el2._park;
      if (p) {
        el2._park = null;
        try {
          if (el2.src = p.src, p.t && (el2.currentTime = p.t), el2.volume = p.vol, p.play) {
            let r = el2.play();
            r && r.catch && r.catch(() => {
            });
          }
        } catch (e) {
        }
      }
    });
  }
  function releaseAll() {
    parkMedia();
    try {
      let av = window.webapis && window.webapis.avplay;
      if (av) {
        try {
          av.stop();
        } catch (e) {
        }
        try {
          av.close();
        } catch (e) {
        }
      }
    } catch (e) {
    }
  }
  var trailerClose = null;
  function onTrailer(close) {
    trailerClose = close;
  }
  function closeTrailer() {
    let f = trailerClose;
    if (trailerClose = null, f) try {
      f();
    } catch (e) {
    }
  }

  // src/js/store.js
  var PREFIX = "lumina.", ls = {
    get(k, d) {
      try {
        let v = localStorage.getItem(PREFIX + k);
        return v == null ? d : JSON.parse(v);
      } catch (e) {
        return d;
      }
    },
    set(k, v) {
      try {
        localStorage.setItem(PREFIX + k, JSON.stringify(v));
      } catch (e) {
        console.warn("localStorage full", e);
      }
    },
    del(k) {
      localStorage.removeItem(PREFIX + k);
    }
  }, dbp = null;
  function db() {
    return dbp || (dbp = new Promise((resolve, reject) => {
      if (!window.indexedDB) return reject(new Error("no indexedDB"));
      let r = indexedDB.open("lumina", 1);
      r.onupgradeneeded = () => r.result.createObjectStore("kv"), r.onsuccess = () => resolve(r.result), r.onerror = () => reject(r.error);
    }), dbp);
  }
  var memCache = {}, idb = {
    async get(key) {
      try {
        let d = await db();
        return await new Promise((res, rej) => {
          let r = d.transaction("kv", "readonly").objectStore("kv").get(key);
          r.onsuccess = () => res(r.result), r.onerror = () => rej(r.error);
        });
      } catch (e) {
        return memCache[key];
      }
    },
    async set(key, val) {
      try {
        let d = await db();
        await new Promise((res, rej) => {
          let t = d.transaction("kv", "readwrite");
          t.objectStore("kv").put(val, key), t.oncomplete = res, t.onerror = () => rej(t.error);
        });
      } catch (e) {
        memCache[key] = val;
      }
    },
    async del(key) {
      try {
        (await db()).transaction("kv", "readwrite").objectStore("kv").delete(key);
      } catch (e) {
        delete memCache[key];
      }
    }
  }, DEFAULT_SETTINGS = {
    ssDelay: 0,
    // screensaver after N idle minutes (0 = off)
    ssStyle: "night",
    // night | weather | clock | cycle
    ssUnit: "c",
    // c | f
    ssCity: "",
    // '' = find automatically
    ssBright: "lighter",
    // dim | light | lighter (full, as before 3.2.1) | summer
    ssNight: "off",
    // off | dim | red
    ssNightFrom: 23,
    ssNightTo: 7,
    ssFireSound: "off",
    ssPhotoEvery: 20,
    ssPhotoOrder: "shuffle",
    ssSound: "off",
    ssSoundVol: "mid",
    ssSoundOff: 0,
    remoteOn: 0,
    pin: "",
    // parental PIN (4 digits) or empty
    adultLock: 1,
    // with a PIN: adult folders stay hidden until unlocked
    ssPrayer: "off",
    // off | Aladhan method id
    ssIcs: "",
    // iCal link for calendar events
    upDown: "controls",
    // controls | channels (UP/DOWN while watching live)
    startScreen: "home",
    // home | live | lastChannel | guide | movies | series
    resumeVod: 1,
    // open Movies/Series on an unfinished film or series when that was the last thing watched
    sections: { home: !0, live: !0, guide: !0, movies: !0, series: !0, media: !0 },
    autoRefreshHours: 0,
    // 0 = playlist is kept on the TV and only re-downloaded when the user asks
    epgRefreshHours: 24,
    // 0 = guide only re-downloaded when the user asks
    previewOnFocus: !0,
    bufferSec: 0,
    // 0 = automatic
    engine: "avplay",
    // 'avplay' (Samsung player) | 'web' (HTML5 video)
    epgPastDays: 1,
    pictureSize: "fit",
    // fit | fill | zoom
    clockShow: "off",
    // off | always | watching
    clockPos: "tr",
    // tr | tl
    clockStyle: "pill",
    // plain | pill | amber | big
    preferQuality: "all",
    // all | sd | hd | fhd | uhd
    hiddenNote: 0,
    lang: "en",
    // en | sq
    textSize: "n",
    // n | l | xl
    folderLines: 2,
    // 2 = long folder names wrap to two lines, 1 = one line
    folderIcons: "auto",
    // auto | all | off
    folderTidy: 1,
    // 'AL | Sport' shows as an AL badge + 'Sport'
    folderCounts: 1,
    vodFx: "light",
    // light | full | off (Movies & Series animations; light is quick on TVs)
    vodLayout: "cinema",
    // cinema | grid
    osKey: "",
    // OpenSubtitles API key (the user's own, entered on the TV)
    osUser: "",
    osPass: "",
    osLang1: "sq",
    osLang2: "en",
    osAi: 1,
    // include machine / AI translated subtitles
    osAuto: 0,
    // 0 off, 1 first language, 2 any of your languages
    subSize: "m",
    // s | m | l
    subBg: 0,
    dashNews: "local",
    // dashboard news: local (Albanian, about the weather town) | ks | al | mk | world | football | off
    kidsOnly: 1,
    // kids profiles see only kids folders and categories
    soundMode: "off",
    // off | voice | night | loud | bass | wide (web player, soundfx.js)
    voiceLvl: 2,
    // Clear voice strength 1..3
    audioDelay: 0,
    // ms the sound is held back (lip sync)
    vodWeb: 0,
    // Samsung: films in the web player (for sound modes)
    appUpdates: 1
    // look for new Tivi versions online (1) or only when asked (0)
  }, settings = Object.assign({}, DEFAULT_SETTINGS, ls.get("settings", {}));
  settings.sections = Object.assign({}, DEFAULT_SETTINGS.sections, settings.sections || {});
  function saveSettings() {
    ls.set("settings", settings);
  }
  function getPlaylists() {
    return ls.get("playlists", []);
  }
  function savePlaylists(list) {
    ls.set("playlists", list);
  }
  function activePlaylist() {
    let list = getPlaylists(), id = ls.get("activePlaylist", null);
    return list.find((p) => p.id === id) || list[0] || null;
  }
  function setActivePlaylist(id) {
    ls.set("activePlaylist", id);
  }
  function blankState() {
    return {
      hiddenGroups: null,
      // null = not chosen yet; [] = everything shown
      groupOrder: [],
      channelOrder: {},
      // group -> [channel ids]
      favorites: [],
      // live channel ids
      myList: [],
      // movie/series ids
      recentChannels: [],
      lastChannel: null,
      progress: {},
      // id -> {pos,dur,t,kind,sid,title}
      reminders: [],
      // {ch, start, title, chName}
      audioPref: {},
      // channel or series id -> audio track label
      picture: {},
      // channel/movie/series id -> fit | fill | zoom
      favLists: [],
      // {id, name, ids:[]} extra favourite lists
      hiddenCh: [],
      // channel ids hidden from every list
      folderMeta: {}
      // folder -> {name, color, icon, pin}
    };
  }
  var stateKey = null, state = blankState(), PROFILE_COLORS = ["#FFB547", "#4FB3FF", "#FF6B8B", "#5FD39B", "#B48CFF", "#FF8A4C"];
  function linkProfile() {
    (!state.profiles || !state.profiles.length) && (state.profiles = [{ id: "p1", name: "Me", color: PROFILE_COLORS[0] }], state.pp = { p1: { progress: state.progress || {}, myList: state.myList || [] } }, state.activeProfile = "p1"), state.pp || (state.pp = {}), state.profiles.some((p) => p.id === state.activeProfile) || (state.activeProfile = state.profiles[0].id);
    let d = state.pp[state.activeProfile] || (state.pp[state.activeProfile] = { progress: {}, myList: [] });
    d.favorites || (d.favorites = (state.sharedFav || state.favorites || []).slice(), d.favLists = JSON.parse(JSON.stringify(state.sharedLists || state.favLists || [])), d.recentChannels = (state.recentChannels || []).slice(), d.chHours = {}), state.sharedFav || (state.sharedFav = (state.favorites || []).slice(), state.sharedLists = JSON.parse(JSON.stringify(state.favLists || []))), state.progress = d.progress, state.myList = d.myList, state.favorites = d.favorites, state.favLists = d.favLists, state.recentChannels = d.recentChannels, state.chHours = d.chHours;
  }
  function activeProfile() {
    return state.profiles.filter((p) => p.id === state.activeProfile)[0];
  }
  function switchProfile(id) {
    state.activeProfile = id, linkProfile(), saveState(!0);
  }
  function addProfile(name) {
    let id = "p" + Date.now().toString(36);
    return state.profiles.push({ id, name, color: PROFILE_COLORS[state.profiles.length % PROFILE_COLORS.length] }), state.pp[id] = { progress: {}, myList: [], favorites: [], favLists: [], recentChannels: [], chHours: {} }, saveState(!0), id;
  }
  function removeProfile(id) {
    state.profiles.length < 2 || (state.profiles = state.profiles.filter((p) => p.id !== id), delete state.pp[id], linkProfile(), saveState(!0));
  }
  function serial() {
    let o = Object.assign({}, state);
    return delete o.progress, delete o.myList, delete o.favorites, delete o.favLists, delete o.recentChannels, delete o.chHours, o;
  }
  function loadState(pid) {
    return stateKey = "state." + pid, state = Object.assign(blankState(), ls.get(stateKey, {})), linkProfile(), state;
  }
  var flush = debounce(() => {
    stateKey && ls.set(stateKey, serial());
  }, 400);
  function saveState(now) {
    now ? stateKey && ls.set(stateKey, serial()) : flush();
  }
  function dropState(pid) {
    ls.del("state." + pid);
  }

  // src/js/ui.js
  var KEYCOL = { red: "#E5484D", green: "#30A46C", yellow: "#F5D90A", blue: "#3E63DD" };
  function hints(items) {
    return '<div class="kbd-hints">' + items.filter(Boolean).map((h) => KEYCOL[h[0]] ? '<span class="kh" data-key="' + h[0] + '"><i style="background:' + KEYCOL[h[0]] + '"></i>' + esc(h[1]) + "</span>" : '<span class="kh"><b>' + esc(h[0]) + "</b>" + esc(h[1]) + "</span>").join("") + "</div>";
  }
  function img(src, cls) {
    return src ? "<img" + (cls ? ' class="' + cls + '"' : "") + ' src="' + esc(src) + '" onerror="this.parentNode&&this.parentNode.removeChild(this)" alt="">' : "";
  }
  function art(name, w) {
    let p = palette(name), r = Math.round(w * 1.1);
    return '<div class="art" style="background:linear-gradient(165deg,' + p[0] + " 10%," + p[1] + ' 130%)"><div class="ring" style="width:' + r + "px;height:" + r + "px;top:" + -Math.round(w * 0.25) + "px;right:" + -Math.round(w * 0.35) + 'px"></div></div>';
  }
  function thumb(url, size) {
    return url ? String(url).replace(/(image\.tmdb\.org\/t\/p\/)[^\/]+\//, "$1" + (size || "w342") + "/") : "";
  }
  function loadVisible(root, margin) {
    if (!root) return;
    let m = margin == null ? 200 : margin, W4 = window.innerWidth || 1920, H3 = window.innerHeight || 1080, list = root.querySelectorAll("img[data-src]");
    for (let i2 = 0; i2 < list.length; i2++) {
      let im = list[i2], r = (im.parentNode || im).getBoundingClientRect();
      r.right < -m || r.left > W4 + m || r.bottom < -m || r.top > H3 + m || !r.width && !r.height || (im.src = im.getAttribute("data-src"), im.removeAttribute("data-src"));
    }
  }
  function poster(item, o) {
    let w = o.w, h = o.h, pic = thumb(item.logo), im = pic ? o.lazy ? '<img data-src="' + esc(pic) + '" onerror="this.parentNode&&this.parentNode.removeChild(this)" alt="">' : img(pic) : "", prog = o.prog ? '<div class="pb"><div class="bar"><i style="width:' + o.prog + '%"></i></div></div>' : "", favId = item.id && (item.eps || item.url) ? item.id : "", fav = favId && state.myList && state.myList.indexOf(favId) >= 0 ? '<span class="fav-h">' + ic("heartf", 22) + "</span>" : "";
    return '<div class="poster" data-f ' + (favId ? 'data-fav="' + esc(favId) + '" ' : "") + (o.attrs || "") + ' style="' + (o.style || "") + "width:" + w + "px;height:" + h + 'px">' + art(item.name, w) + '<div class="pt" style="font-size:' + (w < 200 ? 22 : 26) + 'px">' + esc(item.name) + "</div>" + im + (o.prog ? '<div class="shade"></div>' : "") + (o.tag ? '<span class="tag">' + esc(o.tag) + "</span>" : "") + prog + fav + "</div>";
  }
  window.lumLogoErr = function(im) {
    let p = im.parentNode;
    p && (p.className = "logo-t", p.style.background = p.getAttribute("data-c"), p.textContent = p.getAttribute("data-t"));
  };
  function logoTile(ch, size) {
    let s = size || 56;
    return ch.logo ? '<div class="logo-t img" data-c="' + logoColor(ch.name) + '" data-t="' + esc(initials(ch.name)) + '" style="width:' + s + "px;height:" + s + "px;font-size:" + Math.round(s * 0.22) + 'px"><img src="' + esc(ch.logo) + '" alt="" onerror="lumLogoErr(this)"></div>' : '<div class="logo-t" style="width:' + s + "px;height:" + s + "px;background:" + logoColor(ch.name) + ";font-size:" + Math.round(s * 0.22) + 'px">' + esc(initials(ch.name)) + "</div>";
  }
  function wideCard(o) {
    return '<div class="wide" data-f ' + (o.attrs || "") + '><div class="th">' + art(o.name, 380) + img(o.logo) + '<div class="play">' + ic("play", 26) + '</div></div><div class="bar"><i style="width:' + (o.pct || 0) + '%"></i></div><div class="wt"><div class="ell">' + esc(o.title) + '</div><div class="m ell" style="font-size:17px;margin-top:4px">' + esc(o.meta) + "</div></div></div>";
  }
  var toastT;
  function toast(text, icon, ms) {
    let t = $("#toast");
    t.innerHTML = (icon ? ic(icon, 28) : "") + "<span>" + esc(text) + "</span>", t.classList.add("on"), clearTimeout(toastT), toastT = setTimeout(() => t.classList.remove("on"), ms || 3200);
  }
  function dialog(o) {
    return new Promise((resolve) => {
      let m = $("#modal"), html = '<div class="dlg">' + (o.title ? "<h2>" + esc(o.title) + "</h2>" : "") + (o.text ? "<p>" + esc(o.text) + "</p>" : "") + (o.html || "");
      o.options && (html += '<div class="dlg-opts" data-scroll="y" data-pad="40" style="max-height:640px;overflow:hidden;padding:6px">', o.options.forEach((op, i2) => {
        html += '<div class="lrow' + (op.on ? " sel" : "") + '" data-f data-i="' + i2 + '" data-kind="opt"><div class="fill"><div class="t">' + esc(op.label) + "</div>" + (op.sub ? '<div class="s">' + esc(op.sub) + "</div>" : "") + "</div>" + (op.on ? '<span class="ic" style="margin:0">' + ic("check", 28) + "</span>" : "") + "</div>";
      }), html += "</div>"), o.buttons && (html += '<div class="row" style="margin-top:10px">', o.buttons.forEach((b, i2) => html += '<button class="btn' + (b.pri ? " pri" : "") + '" data-f data-i="' + i2 + '" data-kind="btn">' + (b.icon ? ic(b.icon, 24) : "") + esc(b.label) + "</button>"), html += "</div>"), html += "</div>", m.innerHTML = html, m.className = o.cls || "", m.classList.add("on");
      let autoT = o.timeout ? setTimeout(() => close(null), o.timeout) : 0, close = (v) => {
        clearTimeout(autoT), m.classList.contains("on") && (m.classList.remove("on"), m.innerHTML = "", nav.popLayer(), resolve(v));
      };
      nav.pushLayer(m, {
        onSelect(el2) {
          let i2 = +el2.getAttribute("data-i");
          el2.getAttribute("data-kind") === "opt" ? close(o.options[i2].value) : el2.getAttribute("data-kind") === "btn" ? close(o.buttons[i2].value) : o.onSelect && o.onSelect(el2, close);
        },
        onBack() {
          close(null);
        },
        onKey(a, e) {
          return o.onKey ? o.onKey(a, e, close) : !1;
        },
        onRawKey: o.onRawKey
      }), o.onReady && o.onReady(close);
      let first = null;
      o.options && (first = m.querySelector(".lrow.sel") || m.querySelector(".lrow")), !first && o.focus != null && (first = m.querySelectorAll("[data-f]")[o.focus]), nav.focus(first || nav.first(m));
    });
  }
  function confirm(title, text, yes, no) {
    return dialog({ title, text, buttons: [{ label: yes || "OK", value: !0, pri: !0 }, { label: no || "Cancel", value: !1 }] }).then((v) => !!v);
  }
  function promptText(title, value, label) {
    let osk = null, closeFn = null, p = dialog({
      title,
      html: '<div class="field editing" id="pt-field" style="height:70px;margin-bottom:18px;font-size:30px"></div><div id="pt-osk"></div>',
      onReady(close) {
        closeFn = close;
      },
      onSelect(el2) {
        osk && osk.select(el2);
      },
      onRawKey(e) {
        return osk ? e.keyCode === 13 && !(nav.cur && nav.cur.getAttribute("data-k")) ? (closeFn(osk.value.trim() || null), !0) : e.keyCode === 8 || e.key && e.key.length === 1 && !e.ctrlKey && !e.metaKey ? osk.raw(e) : !1 : !1;
      }
    }), m = $("#modal"), f = m.querySelector("#pt-field");
    return f.textContent = value || "", osk = new OSK(m.querySelector("#pt-osk"), {
      mode: "text",
      compact: !0,
      value: value || "",
      doneLabel: label || "Save",
      onChange: (v) => f.textContent = v,
      onDone: () => {
        closeFn(osk.value.trim() || null);
      },
      refocus: (n) => nav.focus(n)
    }), nav.focus(m.querySelector("#pt-osk .k")), window.tiviTextIn = (v) => {
      osk.set ? osk.set(String(v)) : (osk.value = String(v), f.textContent = osk.value), toast("Text from your phone", "phone");
    }, p.then(() => {
      window.tiviTextIn = null;
    }), p;
  }
  function playTrailer(id) {
    let d = document.createElement("div");
    d.id = "trailer", d.innerHTML = '<iframe src="https://www.youtube.com/embed/' + encodeURIComponent(id) + '?autoplay=1&rel=0&modestbranding=1&playsinline=1" allow="autoplay; encrypted-media" frameborder="0"></iframe><div class="tr-hint">BACK to close</div>', $("#root").appendChild(d);
    let close = () => {
      onTrailer(null), nav.top() && nav.top().el === d && nav.popLayer(), d.remove();
    };
    onTrailer(close), nav.pushLayer(d, {
      onBack() {
        close();
      },
      onKey(a) {
        return a === "stop" && close(), !0;
      }
    }), nav.cur = null;
  }
  function askPin(title, text) {
    let pin = "", dots = () => {
      let d = document.getElementById("pin-dots");
      d && (d.innerHTML = [0, 1, 2, 3].map((i2) => '<span class="pin-dot' + (i2 < pin.length ? " on" : "") + '"></span>').join(""));
    };
    return dialog({
      title,
      text: text || "",
      html: '<div id="pin-dots" class="pin-dots"></div><div class="pin-pad">' + ["1", "2", "3", "4", "5", "6", "7", "8", "9", "del", "0", "ok"].map((k) => '<button class="btn pin-k" data-f data-pin="' + k + '">' + (k === "del" ? "\u232B" : k === "ok" ? "OK" : k) + "</button>").join("") + "</div>",
      onReady() {
        dots();
      },
      onSelect(el2, close) {
        let k = el2.getAttribute("data-pin");
        if (k) {
          if (k === "del") pin = pin.slice(0, -1);
          else if (k === "ok") {
            pin.length === 4 && close(pin);
            return;
          } else pin.length < 4 && (pin += k);
          dots(), pin.length === 4 && setTimeout(() => close(pin), 150);
        }
      },
      onKey(a, e, close) {
        return /^d\d$/.test(a) ? (pin.length < 4 && (pin += a.charAt(1)), dots(), pin.length === 4 && setTimeout(() => close(pin), 150), !0) : !1;
      }
    });
  }

  // src/js/pair.js
  var RELAY = "https://ntfy.sh/", PHONE_PAGE = "https://enigmth.github.io/tivi/", K = [1116352408, 1899447441, 3049323471, 3921009573, 961987163, 1508970993, 2453635748, 2870763221, 3624381080, 310598401, 607225278, 1426881987, 1925078388, 2162078206, 2614888103, 3248222580, 3835390401, 4022224774, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, 2554220882, 2821834349, 2952996808, 3210313671, 3336571891, 3584528711, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, 2177026350, 2456956037, 2730485921, 2820302411, 3259730800, 3345764771, 3516065817, 3600352804, 4094571909, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, 2227730452, 2361852424, 2428436474, 2756734187, 3204031479, 3329325298];
  function sha256(bytes) {
    let l = bytes.length, bl = l + 9 + 63 >> 6 << 6, m = new Uint8Array(bl);
    m.set(bytes), m[l] = 128;
    let bits2 = l * 8;
    m[bl - 4] = bits2 >>> 24, m[bl - 3] = bits2 >>> 16 & 255, m[bl - 2] = bits2 >>> 8 & 255, m[bl - 1] = bits2 & 255;
    let H3 = [1779033703, 3144134277, 1013904242, 2773480762, 1359893119, 2600822924, 528734635, 1541459225], w = new Array(64);
    for (let o = 0; o < bl; o += 64) {
      for (let i2 = 0; i2 < 16; i2++) w[i2] = m[o + i2 * 4] << 24 | m[o + i2 * 4 + 1] << 16 | m[o + i2 * 4 + 2] << 8 | m[o + i2 * 4 + 3];
      for (let i2 = 16; i2 < 64; i2++) {
        let a2 = w[i2 - 15], b2 = w[i2 - 2], s0 = (a2 >>> 7 | a2 << 25) ^ (a2 >>> 18 | a2 << 14) ^ a2 >>> 3, s1 = (b2 >>> 17 | b2 << 15) ^ (b2 >>> 19 | b2 << 13) ^ b2 >>> 10;
        w[i2] = w[i2 - 16] + s0 + w[i2 - 7] + s1 | 0;
      }
      let [a, b, c, d, e, f, g, h] = H3;
      for (let i2 = 0; i2 < 64; i2++) {
        let S1 = (e >>> 6 | e << 26) ^ (e >>> 11 | e << 21) ^ (e >>> 25 | e << 7), t1 = h + S1 + (e & f ^ ~e & g) + K[i2] + w[i2] | 0, t2 = ((a >>> 2 | a << 30) ^ (a >>> 13 | a << 19) ^ (a >>> 22 | a << 10)) + (a & b ^ a & c ^ b & c) | 0;
        h = g, g = f, f = e, e = d + t1 | 0, d = c, c = b, b = a, a = t1 + t2 | 0;
      }
      H3[0] = H3[0] + a | 0, H3[1] = H3[1] + b | 0, H3[2] = H3[2] + c | 0, H3[3] = H3[3] + d | 0, H3[4] = H3[4] + e | 0, H3[5] = H3[5] + f | 0, H3[6] = H3[6] + g | 0, H3[7] = H3[7] + h | 0;
    }
    let out = new Uint8Array(32);
    for (let i2 = 0; i2 < 8; i2++)
      out[i2 * 4] = H3[i2] >>> 24, out[i2 * 4 + 1] = H3[i2] >>> 16 & 255, out[i2 * 4 + 2] = H3[i2] >>> 8 & 255, out[i2 * 4 + 3] = H3[i2] & 255;
    return out;
  }
  var cat2 = (...a) => {
    let n = a.reduce((s, x2) => s + x2.length, 0), o = new Uint8Array(n), p = 0;
    return a.forEach((x2) => {
      o.set(x2, p), p += x2.length;
    }), o;
  }, hex = (b) => Array.prototype.map.call(b, (x2) => (x2 < 16 ? "0" : "") + x2.toString(16)).join(""), unhex = (s) => new Uint8Array((s.match(/../g) || []).map((x2) => parseInt(x2, 16))), bstr = (b) => {
    let s = "";
    for (let i2 = 0; i2 < b.length; i2 += 8192) s += String.fromCharCode.apply(null, b.subarray(i2, i2 + 8192));
    return s;
  }, b64 = (b) => btoa(bstr(b)), unb64 = (s) => new Uint8Array(atob(s).split("").map((c) => c.charCodeAt(0))), utf8 = (s) => new Uint8Array(unescape(encodeURIComponent(s)).split("").map((c) => c.charCodeAt(0))), fromUtf8 = (b) => decodeURIComponent(escape(bstr(b)));
  function stream(key, nonce, data) {
    let out = new Uint8Array(data.length);
    for (let i2 = 0, ctr = 0; i2 < data.length; ctr++) {
      let ks = sha256(cat2(key, nonce, new Uint8Array([ctr >>> 24, ctr >>> 16 & 255, ctr >>> 8 & 255, ctr & 255])));
      for (let j = 0; j < 32 && i2 < data.length; j++, i2++) out[i2] = data[i2] ^ ks[j];
    }
    return out;
  }
  function rand(n) {
    let b = new Uint8Array(n);
    return crypto.getRandomValues(b), b;
  }
  function seal(keyHex, text) {
    let key = unhex(keyHex), nonce = rand(12), ct = stream(key, nonce, utf8(text)), tag = sha256(cat2(key, nonce, ct)).subarray(0, 16);
    return "tv1:" + b64(cat2(nonce, ct, tag));
  }
  function open(keyHex, msg) {
    if (!msg || msg.indexOf("tv1:") !== 0) return null;
    let key = unhex(keyHex), all2 = unb64(msg.slice(4));
    if (all2.length < 29) return null;
    let nonce = all2.subarray(0, 12), ct = all2.subarray(12, all2.length - 16), tag = all2.subarray(all2.length - 16);
    return hex(sha256(cat2(key, nonce, ct)).subarray(0, 16)) !== hex(tag) ? null : fromUtf8(stream(key, nonce, ct));
  }
  function newSession() {
    let abc = "abcdefghijkmnpqrstuvwxyz23456789", r = rand(20), topic = "tivi-";
    for (let i2 = 0; i2 < r.length; i2++) topic += abc[r[i2] % abc.length];
    return { topic, key: hex(rand(32)), since: Math.floor(Date.now() / 1e3) - 5 };
  }
  function sessionLink(s) {
    return PHONE_PAGE + "#" + s.topic + "." + s.key;
  }
  function poll(s) {
    return new Promise((resolve) => {
      let x2 = new XMLHttpRequest();
      x2.open("GET", RELAY + s.topic + "/json?poll=1&since=" + s.since, !0), x2.timeout = 15e3, x2.onload = () => {
        if (x2.status !== 200) return resolve(null);
        let lines = (x2.responseText || "").split("\n");
        for (let i2 = lines.length - 1; i2 >= 0; i2--)
          try {
            let m = JSON.parse(lines[i2]);
            if (m.event !== "message") continue;
            let t = open(s.key, m.message);
            if (t) return resolve(JSON.parse(t));
          } catch (e) {
          }
        resolve(null);
      }, x2.onerror = x2.ontimeout = () => resolve(null), x2.send();
    });
  }
  function pollAll(s, seen3) {
    return new Promise((resolve) => {
      let x2 = new XMLHttpRequest();
      x2.open("GET", RELAY + s.topic + "/json?poll=1&since=" + s.since, !0), x2.timeout = 15e3, x2.onload = async () => {
        if (x2.status !== 200) return resolve([]);
        let out = [];
        for (let line of (x2.responseText || "").split("\n")) {
          let m;
          try {
            m = JSON.parse(line);
          } catch (e) {
            continue;
          }
          if (m.event !== "message" || seen3.has(m.id)) continue;
          seen3.add(m.id);
          let body = m.message;
          m.attachment && m.attachment.url && (body = await fetchText2(m.attachment.url));
          let t = body && open(s.key, body.trim());
          if (t)
            try {
              out.push(JSON.parse(t));
            } catch (e) {
            }
        }
        resolve(out);
      }, x2.onerror = x2.ontimeout = () => resolve([]), x2.send();
    });
  }
  function fetchText2(url) {
    return new Promise((resolve) => {
      let x2 = new XMLHttpRequest();
      x2.open("GET", url, !0), x2.timeout = 6e4, x2.onload = () => resolve(x2.status === 200 ? x2.responseText : null), x2.onerror = x2.ontimeout = () => resolve(null), x2.send();
    });
  }
  function photoLink(s) {
    return PHONE_PAGE + "#" + s.topic + "." + s.key + ".p";
  }
  function ack(s, name) {
    try {
      let x2 = new XMLHttpRequest();
      x2.open("POST", RELAY + s.topic + "-ok", !0), x2.send(seal(s.key, JSON.stringify({ ok: !0, name: name || "" })));
    } catch (e) {
    }
  }
  function remoteLink(s) {
    return PHONE_PAGE + "#" + s.topic + "." + s.key + ".r";
  }

  // src/js/remote.js
  var KEYS = { up: 38, down: 40, left: 37, right: 39, ok: 13, back: 10009, chup: 427, chdown: 428, red: 403, green: 404, yellow: 405, blue: 406, playpause: 10252, rw: 412, ff: 417, stop: 413, info: 457, menu: 10133, prech: 10190 }, ws = null, pollT = 0, retry = 0, handler = null, seen = {}, sess = null, onPair = null;
  function remoteSession(renew) {
    return sess = !renew && ls.get("remoteSess", null), (!sess || !sess.topic) && (sess = newSession(), ls.set("remoteSess", sess)), sess;
  }
  function handle(text, time) {
    if (time && Date.now() / 1e3 - time > 90) return;
    let m;
    try {
      m = JSON.parse(open(sess.key, text));
    } catch (e) {
      return;
    }
    if (!(!m || !m.mode)) {
      if (onPair) {
        let cb = onPair;
        onPair = null, cb();
      }
      if (m.mode === "key") {
        if (/^d\d$/.test(m.k)) return window.tiviKey(48 + +m.k.charAt(1));
        KEYS[m.k] && window.tiviKey(KEYS[m.k]);
      } else handler && handler(m);
    }
  }
  function connect() {
    if (stop(), !settings.remoteOn) return;
    let s = remoteSession(), since = Math.floor(Date.now() / 1e3);
    try {
      ws = new WebSocket(RELAY.replace(/^http/, "ws") + s.topic + "/ws?since=" + since), ws.onopen = () => {
        retry = 0;
      }, ws.onmessage = (e) => {
        try {
          let m = JSON.parse(e.data);
          m.event === "message" && !seen[m.id] && (seen[m.id] = 1, handle(m.message, m.time));
        } catch (x2) {
        }
      }, ws.onclose = ws.onerror = () => {
        ws && (ws = null, retry++, retry > 2 && startPoll(since), setTimeout(() => {
          settings.remoteOn && !ws && connect();
        }, Math.min(6e4, 2e3 * retry)));
      };
    } catch (e) {
      startPoll(since);
    }
  }
  function startPoll(since) {
    clearInterval(pollT);
    let last2 = since;
    pollT = setInterval(() => {
      let x2 = new XMLHttpRequest();
      x2.open("GET", RELAY + sess.topic + "/json?poll=1&since=" + last2, !0), x2.timeout = 1e4, x2.onload = () => {
        (x2.responseText || "").split("\n").forEach((l) => {
          try {
            let m = JSON.parse(l);
            m.event === "message" && !seen[m.id] && (seen[m.id] = 1, last2 = m.time, handle(m.message, m.time));
          } catch (e) {
          }
        });
      }, x2.send();
    }, 5e3);
  }
  function stop() {
    if (clearInterval(pollT), ws) {
      let w = ws;
      ws = null;
      try {
        w.close();
      } catch (e) {
      }
    }
  }
  function startRemote(h) {
    h && (handler = h), connect();
  }
  function stopRemote() {
    stop();
  }
  function resetRemote() {
    ls.set("remoteSess", null), remoteSession(!0), connect();
  }

  // src/js/m3u.js
  var VOD_EXT = /\.(mp4|mkv|avi|mov|m4v|wmv|flv|webm|mpg|mpeg|divx|3gp)(\?|$)/i, EP_RE = /^(.*?)[\s._\-|]*(?:S|Season\s*)(\d{1,3})[\s._\-]*(?:E|Ep\.?\s*|Episode\s*)(\d{1,4})\b\s*[\-:|]?\s*(.*)$/i, EP_RE2 = /^(.*?)\s+(\d{1,2})x(\d{1,3})\b\s*[\-:]?\s*(.*)$/i, YEAR_RE = /[\(\[\s\-](19[3-9]\d|20[0-4]\d)[\)\]]?\s*$/, SERIES_GROUP = /(series|serie|shows?|tv\s*shows|séries|dizi|مسلسلات)/i, MOVIE_GROUP = /(movie|vod|film|cinema|kino|pel[ií]culas|filmes|أفلام)/i;
  function parseAttrs(s) {
    let out = {}, re = /([\w\-]+)\s*=\s*"([^"]*)"/g, m;
    for (; m = re.exec(s); ) out[m[1].toLowerCase()] = m[2];
    return out;
  }
  function splitExtinf(line) {
    let body = line.slice(line.indexOf(":") + 1), q = !1;
    for (let i2 = 0; i2 < body.length; i2++) {
      let c = body[i2];
      if (c === '"') q = !q;
      else if (c === "," && !q) return { attrs: parseAttrs(body.slice(0, i2)), name: body.slice(i2 + 1).trim() };
    }
    return { attrs: parseAttrs(body), name: "" };
  }
  function classify(url, group, name) {
    let u = url.toLowerCase();
    return u.indexOf("/series/") >= 0 ? "series" : u.indexOf("/movie/") >= 0 || u.indexOf("/movies/") >= 0 ? "movie" : u.indexOf("/live/") >= 0 ? "live" : VOD_EXT.test(u) ? EP_RE.test(name) || SERIES_GROUP.test(group) ? "series" : "movie" : SERIES_GROUP.test(group) && EP_RE.test(name) ? "series" : MOVIE_GROUP.test(group) && !/\.m3u8/.test(u) && !/live|24\/7/i.test(group) ? "movie" : "live";
  }
  function sniffEpgUrl(text) {
    let first = text.slice(0, 2e3).split(/\r?\n/)[0] || "";
    if (first.indexOf("#EXTM3U") !== 0) return "";
    let a = parseAttrs(first);
    return (a["url-tvg"] || a["x-tvg-url"] || a["tvg-url"] || "").split(",")[0].trim();
  }
  var own = (s) => s && s.length > 12 ? (" " + s).slice(1) : s;
  async function parseM3U(text, onProgress) {
    if (text.charCodeAt(0) === 65279 && (text = text.slice(1)), text.indexOf("#EXTM3U") < 0 && text.indexOf("#EXTINF") < 0)
      throw new Error("This link did not return an M3U playlist. Check the link and try again.");
    let lines = text.split(/\r?\n/), out = { epgUrl: sniffEpgUrl(text), live: [], movies: [], series: [], groups: { live: [], movies: [], series: [] } }, seenGroup = { live: {}, movies: {}, series: {} }, showMap = {}, seenIds = {}, cur2 = null, extgrp = "", G = {}, N = lines.length;
    for (let i2 = 0; i2 < N; i2++) {
      i2 % 5e3 === 0 && onProgress && (onProgress(i2 / N), await new Promise((r) => setTimeout(r, 0)));
      let line = lines[i2].trim();
      if (!line) continue;
      if (line.charAt(0) === "#") {
        line.indexOf("#EXTINF") === 0 ? (cur2 = splitExtinf(line), extgrp = "") : line.indexOf("#EXTGRP:") === 0 && (extgrp = line.slice(8).trim());
        continue;
      }
      cur2 || (cur2 = { attrs: {}, name: line.split("/").pop() });
      let a = cur2.attrs, url = own(line), rawName = own(cur2.name || a["tvg-name"] || url.split("/").pop()), g0 = (a["group-title"] || extgrp || "Other").trim() || "Other", group = G[g0] || (G[g0] = own(g0)), logo = own(a["tvg-logo"] || a.logo || ""), kind = classify(url, group, rawName), id = hash(url);
      if (seenIds[id] && (id = id + "_" + i2), seenIds[id] = 1, kind === "live")
        out.live.push({ id, name: rawName, logo, group, url, epgId: own(a["tvg-id"] || ""), tvgName: own(a["tvg-name"] || ""), catchup: +(a["catchup-days"] || a["tvg-rec"] || 0) || 0 }), seenGroup.live[group] || (seenGroup.live[group] = 1, out.groups.live.push(group));
      else if (kind === "movie") {
        let ym = rawName.match(YEAR_RE), title = cleanName(ym ? rawName.slice(0, ym.index) : rawName).replace(/[\s\-|]+$/, "");
        out.movies.push({ id, name: title || rawName, year: ym ? +ym[1] : 0, logo, group, url, n: out.movies.length }), seenGroup.movies[group] || (seenGroup.movies[group] = 1, out.groups.movies.push(group));
      } else {
        let m = rawName.match(EP_RE) || rawName.match(EP_RE2), show, s, e, et2;
        m ? (show = cleanName(m[1]).replace(/[\s\-|:.]+$/, ""), s = +m[2], e = +m[3], et2 = (m[4] || "").trim()) : (show = cleanName(rawName), s = 1, e = 0, et2 = rawName), show || (show = cleanName(rawName));
        let key = norm(show) + "|" + group, sh = showMap[key];
        sh || (sh = showMap[key] = { id: "s" + hash(key), name: show, logo, group, eps: [], n: out.series.length }, out.series.push(sh), seenGroup.series[group] || (seenGroup.series[group] = 1, out.groups.series.push(group))), !sh.logo && logo && (sh.logo = logo), sh.eps.push({ id, s, e: e || sh.eps.length + 1, t: et2, url, logo });
      }
      cur2 = null;
    }
    for (let k = 0; k < out.series.length; k++)
      out.series[k].eps.sort((x2, y) => x2.s - y.s || x2.e - y.e);
    if (onProgress && onProgress(1), !out.live.length && !out.movies.length && !out.series.length)
      throw new Error("The playlist loaded but had no channels or videos in it.");
    return out;
  }

  // src/js/xtream.js
  function parseLogin(url) {
    let m = /^(https?:\/\/[^\/?#]+)\/get\.php\?(.*)$/i.exec(url || "");
    if (!m) return null;
    let q = {};
    return m[2].split("&").forEach((kv) => {
      let i2 = kv.indexOf("=");
      if (i2 > 0) {
        let k = kv.slice(0, i2).toLowerCase();
        try {
          q[k] = decodeURIComponent(kv.slice(i2 + 1).replace(/\+/g, " "));
        } catch (e) {
          q[k] = kv.slice(i2 + 1);
        }
      }
    }), q.username == null || q.password == null ? null : { server: m[1], user: q.username, pass: q.password };
  }
  function cleanServer(s) {
    return s = (s || "").trim().replace(/\/+$/, ""), s && !/^https?:\/\//i.test(s) && (s = "http://" + s), s;
  }
  function loginUrl(server, user, pass) {
    return cleanServer(server) + "/get.php?username=" + encodeURIComponent(user.trim()) + "&password=" + encodeURIComponent(pass.trim()) + "&type=m3u_plus&output=ts";
  }
  function loginEpg(server, user, pass) {
    return cleanServer(server) + "/xmltv.php?username=" + encodeURIComponent(user.trim()) + "&password=" + encodeURIComponent(pass.trim());
  }
  function presetServers() {
    let p = window.LUMINA_PRESETS || {}, all2 = (p.servers || []).concat(...(p.accounts || []).map((a) => a.servers || [])), out = [];
    return all2.forEach((x2) => {
      let c = cleanServer(x2);
      c && out.indexOf(c) < 0 && out.push(c);
    }), out;
  }
  function enc(s) {
    return encodeURIComponent(s);
  }
  async function getJson(url) {
    let text;
    try {
      text = await fetchText(url);
    } catch (e) {
      if (!window.tizen && window.LUMINA_PROXY) text = await fetchText(window.LUMINA_PROXY + encodeURIComponent(url));
      else throw e;
    }
    try {
      return JSON.parse(text);
    } catch (e) {
      throw new Error("The server did not send valid data");
    }
  }
  function api(lg, action, extra2) {
    return getJson(lg.server + "/player_api.php?username=" + enc(lg.user) + "&password=" + enc(lg.pass) + (action ? "&action=" + action : "") + (extra2 || ""));
  }
  function arr(x2) {
    return Array.isArray(x2) ? x2 : x2 && typeof x2 == "object" ? Object.keys(x2).map((k) => x2[k]) : [];
  }
  async function loadCategories(lg) {
    let auth = await api(lg, "");
    if (auth && auth.user_info && String(auth.user_info.auth) === "0") throw Object.assign(new Error("The username or password was not accepted"), { auth: !0 });
    let out = {}, kinds = [["live", "get_live_categories"], ["movies", "get_vod_categories"], ["series", "get_series_categories"]];
    for (let i2 = 0; i2 < kinds.length; i2++) {
      let list = [];
      try {
        list = arr(await api(lg, kinds[i2][1]));
      } catch (e) {
        if (i2 === 0) throw e;
      }
      out[kinds[i2][0]] = list.map((c) => ({ id: String(c.category_id), name: String(c.category_name || "Other") }));
    }
    return out;
  }
  var NAMES = { AL: "Albania", ALB: "Albania", KS: "Kosovo", KOS: "Kosovo", MK: "North Macedonia", MKD: "North Macedonia", UK: "United Kingdom", GB: "United Kingdom", US: "United States", USA: "United States", DE: "Germany", GER: "Germany", IT: "Italy", ITA: "Italy", FR: "France", FRA: "France", ES: "Spain", TR: "Turkey", TUR: "Turkey", GR: "Greece", RS: "Serbia", HR: "Croatia", BA: "Bosnia", SI: "Slovenia", ME: "Montenegro", YU: "Ex-Yu", EXYU: "Ex-Yu", NL: "Netherlands", BE: "Belgium", PT: "Portugal", CH: "Switzerland", AT: "Austria", PL: "Poland", RO: "Romania", BG: "Bulgaria", HU: "Hungary", CZ: "Czechia", SK: "Slovakia", SE: "Sweden", NO: "Norway", DK: "Denmark", FI: "Finland", IE: "Ireland", AR: "Arabic", IN: "India", PK: "Pakistan", CA: "Canada", AU: "Australia", BR: "Brazil", MX: "Mexico", LAT: "Latino", RU: "Russia", UA: "Ukraine", IR: "Iran", KU: "Kurdish", AF: "Afghanistan", AFR: "Africa", EN: "English", KR: "Korea", VIP: "VIP", PPV: "PPV", "4K": "4K", XXX: "Adult" };
  function groupOf(name) {
    let n = String(name || "").trim(), m = /^[\s\[\(|▎┃#*]*([A-Za-z0-9]{2,4})\s*[\]\)|:▎┃\-–»]/.exec(n);
    if (m) {
      let c = m[1].toUpperCase();
      return { key: c, label: NAMES[c] ? c + " \xB7 " + NAMES[c] : c };
    }
    if (m = /^\s*([A-Za-z][A-Za-z .-]{2,18}?)\s*[|:▎┃]/.exec(n), m) return { key: m[1].toUpperCase(), label: m[1] };
    if (m = /[\s\[\(|\-–]([A-Za-z]{2,3})[\]\)|]?\s*$/.exec(n), m && NAMES[m[1].toUpperCase()] && m[1] === m[1].toUpperCase()) {
      let c = m[1].toUpperCase();
      return { key: c, label: c + " \xB7 " + NAMES[c] };
    }
    for (let i2 = 0; i2 < WORDS.length; i2++) if (WORDS[i2][0].test(n)) {
      let c = WORDS[i2][1];
      return { key: c, label: c + " \xB7 " + NAMES[c] };
    }
    for (let i2 = 0; i2 < SCRIPTS.length; i2++) if (SCRIPTS[i2][0].test(n)) return { key: SCRIPTS[i2][1], label: SCRIPTS[i2][2] };
    return { key: "~", label: "Other" };
  }
  var WORDS = [
    [/shqip|albania|shqiptar|seriale\s*shq|filma\s*shq|dublim\s*shq|me titra shq/i, "AL"],
    [/kosov|kosoves|kosova/i, "KS"],
    [/maqedon|makedon|macedon/i, "MK"],
    [/t[uü]rk|turkish|turske|turke|dizi/i, "TR"],
    [/deutsch|german|filme\b|serien\b/i, "DE"],
    [/ital(ian|iano|ia)\b/i, "IT"],
    [/fran[cç]ais|french/i, "FR"],
    [/espa[nñ]ol|spanish|latino/i, "ES"],
    [/arab|عرب/i, "AR"],
    [/\b(ex[- ]?yu|balkan|srpsk|hrvat|bosan)/i, "EXYU"],
    [/greek|ελλην/i, "GR"],
    [/hindi|bollywood|indian|tamil|telugu|punjabi/i, "IN"],
    [/korea|k-drama|kdrama/i, "KR"],
    [/persian|farsi|iran/i, "IR"],
    [/kurd/i, "KU"],
    [/russian|русск/i, "RU"],
    [/english|\bnetflix|\bhbo\b|disney|apple tv|amazon|prime video|paramount|\bmarvel|\bdc\b/i, "EN"],
    [/xxx|adult|\+18|18\+/i, "XXX"]
  ], SCRIPTS = [
    [/[\u0600-\u06FF\u0750-\u077F]/, "AR", "AR \xB7 Arabic"],
    [/[\u0400-\u04FF]/, "CYR", "Cyrillic"],
    [/[\u0370-\u03FF]/, "GR", "GR \xB7 Greece"],
    [/[\u0590-\u05FF]/, "HE", "Hebrew"],
    [/[\u0900-\u097F\u0B80-\u0BFF\u0C00-\u0C7F]/, "IN", "IN \xB7 India"],
    [/[\u4E00-\u9FFF\u3040-\u30FF\uAC00-\uD7AF]/, "ASIA", "Asian"]
  ];
  async function loadXtream(lg, onProgress, sel) {
    let step = (f) => onProgress && onProgress(f);
    step(0.02);
    let auth = await api(lg, "");
    if (auth && auth.user_info && String(auth.user_info.auth) === "0") throw new Error("The username or password was not accepted");
    if (auth && auth.user_info && auth.user_info.status && !/active/i.test(auth.user_info.status)) throw new Error("Your account status is " + auth.user_info.status);
    let base = lg.server, u = enc(lg.user), p = enc(lg.pass), catCalls = { live: "get_live_categories", movies: "get_vod_categories", series: "get_series_categories" }, itemCalls = { live: "get_live_streams", movies: "get_vod_streams", series: "get_series" }, cats = {};
    for (let k in catCalls)
      try {
        cats[k] = arr(await api(lg, catCalls[k]));
      } catch (e) {
        cats[k] = [];
      }
    let jobs = [];
    ["live", "movies", "series"].forEach((k) => {
      let want = sel && sel[k];
      want ? cats[k].forEach((c) => {
        want.indexOf(String(c.category_id)) >= 0 && jobs.push([k, String(c.category_id)]);
      }) : cats[k].length && cats[k].length <= 400 ? cats[k].forEach((c) => jobs.push([k, String(c.category_id)])) : jobs.push([k, null]);
    });
    let res = { live: [], movies: [], series: [] };
    for (let i2 = 0; i2 < jobs.length; i2++) {
      let j = jobs[i2];
      try {
        let list = arr(await api(lg, itemCalls[j[0]], j[1] ? "&category_id=" + enc(j[1]) : ""));
        for (let n = 0; n < list.length; n++) {
          let it = list[n];
          (it.category_id == null || it.category_id === "") && (it.category_id = j[1] || (Array.isArray(it.category_ids) && it.category_ids.length ? it.category_ids[0] : "")), res[j[0]].push(it);
        }
      } catch (e) {
        if (j[0] === "live" && !j[1]) throw e;
      }
      step(0.08 + (i2 + 1) / jobs.length * 0.88);
    }
    let catName2 = (list) => {
      let m = {};
      return list.forEach((c) => m[c.category_id] = c.category_name || "Other"), m;
    }, lc = catName2(cats.live), vc = catName2(cats.movies), sc = catName2(cats.series), out = { epgUrl: base + "/xmltv.php?username=" + u + "&password=" + p, live: [], movies: [], series: [], groups: { live: [], movies: [], series: [] }, source: "api" }, seen3 = { live: {}, movies: {}, series: {} }, addGroup = (k, g) => {
      seen3[k][g] || (seen3[k][g] = 1, out.groups[k].push(g));
    };
    return cats.live.forEach((c) => addGroup("live", c.category_name || "Other")), cats.movies.forEach((c) => addGroup("movies", c.category_name || "Other")), cats.series.forEach((c) => addGroup("series", c.category_name || "Other")), res.live.forEach((s) => {
      let g = lc[s.category_id] || "Other";
      addGroup("live", g), out.live.push({ id: "xl" + s.stream_id, name: s.name || "Channel", logo: s.stream_icon || "", group: g, url: base + "/live/" + u + "/" + p + "/" + s.stream_id + ".ts", epgId: s.epg_channel_id || "", tvgName: s.name || "", catchup: +s.tv_archive_duration || 0 });
    }), res.live = null, res.movies.forEach((s) => {
      let g = vc[s.category_id] || "Other";
      addGroup("movies", g);
      let ym = /\((19|20)\d{2}\)/.exec(s.name || "");
      out.movies.push({ id: "xv" + s.stream_id, name: (s.name || "Movie").replace(/\s*\((19|20)\d{2}\)\s*$/, ""), year: ym ? +ym[0].slice(1, 5) : +(s.year || 0) || 0, logo: s.stream_icon || "", group: g, url: base + "/movie/" + u + "/" + p + "/" + s.stream_id + "." + (s.container_extension || "mp4"), n: out.movies.length, added: +s.added || 0, rating: +s.rating || 0 });
    }), res.movies = null, res.series.forEach((s) => {
      let g = sc[s.category_id] || "Other";
      addGroup("series", g);
      let inf = normInfo(s);
      out.series.push({ id: "xs" + s.series_id, xid: s.series_id, lazy: !0, name: s.name || "Series", logo: s.cover || "", group: g, eps: [], n: out.series.length, added: +s.last_modified || 0, info: { rating: inf.rating, year: inf.year, genre: inf.genre.slice(0, 40) } });
    }), res.series = null, ["live", "movies", "series"].forEach((k) => {
      let used = {};
      out[k].forEach((c) => used[c.group] = 1), out.groups[k] = out.groups[k].filter((g) => used[g]);
    }), step(1), out;
  }
  function parseDur(d) {
    let m = /^(\d+):(\d+)/.exec(d || "");
    return m ? +m[1] * 60 + +m[2] : 0;
  }
  function ytId(t) {
    if (t = String(t || "").trim(), /^[\w-]{11}$/.test(t)) return t;
    let m = /(?:v=|youtu\.be\/|embed\/)([\w-]{11})/.exec(t);
    return m ? m[1] : "";
  }
  function normInfo(i2) {
    i2 = i2 || {};
    let bdA = arr(i2.backdrop_path), bd = bdA.length ? bdA[0] : typeof i2.backdrop_path == "string" ? i2.backdrop_path : "", rd = String(i2.releasedate || i2.releaseDate || i2.release_date || ""), rating = parseFloat(i2.rating_5based) ? parseFloat(i2.rating_5based) * 2 : parseFloat(i2.rating) || 0;
    return {
      plot: String(i2.plot || i2.description || "").trim(),
      cast: String(i2.cast || i2.actors || "").trim(),
      director: String(i2.director || "").trim(),
      genre: String(i2.genre || "").trim(),
      rating: Math.round(rating * 10) / 10,
      runtime: +i2.duration_secs ? Math.round(i2.duration_secs / 60) : parseDur(i2.duration) || +i2.episode_run_time || 0,
      year: /^\d{4}/.test(rd) ? +rd.slice(0, 4) : 0,
      backdrop: bd || "",
      poster: i2.movie_image || i2.cover_big || i2.cover || "",
      trailer: ytId(i2.youtube_trailer || i2.trailer || ""),
      tmdb: +i2.tmdb_id || +i2.tmdb || 0
    };
  }
  var VOD_RE = /^(https?:\/\/[^\/?#]+)\/movie\/([^\/]+)\/([^\/]+)\/(\d+)\./;
  function canGetInfo(pl, m) {
    return !!(m && (VOD_RE.test(m.url || "") || /^xv\d+$/.test(m.id) && parseLogin(pl && pl.url)));
  }
  async function movieInfo(pl, m) {
    if (m.info) return m.info;
    let r = VOD_RE.exec(m.url || ""), lg = r ? { server: r[1], user: decodeURIComponent(r[2]), pass: decodeURIComponent(r[3]) } : parseLogin(pl && pl.url), id = r ? r[4] : /^xv\d+$/.test(m.id) ? m.id.slice(2) : null;
    if (!lg || !id) return null;
    let res = await api(lg, "get_vod_info", "&vod_id=" + enc(id));
    return !res || !res.info || Array.isArray(res.info) ? m.info = { none: !0 } : (m.info = normInfo(res.info), m.info);
  }
  async function accountInfo(lg) {
    let r = await api(lg, ""), u = r && r.user_info || {};
    if (String(u.auth) === "0") throw Object.assign(new Error("The username or password was not accepted"), { auth: !0 });
    return {
      status: u.status || "",
      exp: +u.exp_date ? +u.exp_date * 1e3 : 0,
      // 0 = no end date
      maxCons: +u.max_connections || 0,
      activeCons: +u.active_cons || 0,
      trial: String(u.is_trial) === "1",
      created: +u.created_at ? +u.created_at * 1e3 : 0,
      checked: Date.now()
    };
  }
  async function loadSeriesEpisodes(lg, show) {
    let info = await api(lg, "get_series_info", "&series_id=" + enc(show.xid)), u = enc(lg.user), p = enc(lg.pass), eps = [], byS = info && info.episodes || {};
    if (Object.keys(byS).forEach((sk) => {
      arr(byS[sk]).forEach((e, i2) => {
        let inf = e.info || {};
        eps.push({ id: "xe" + e.id, s: +(e.season || sk) || 1, e: +e.episode_num || i2 + 1, t: e.title || "", url: lg.server + "/series/" + u + "/" + p + "/" + e.id + "." + (e.container_extension || "mp4"), logo: inf.movie_image || "", dur: +inf.duration_secs || 0 });
      });
    }), eps.sort((a, b) => a.s - b.s || a.e - b.e), show.eps = eps, show.lazy = !1, info && info.info && info.info.plot && !show.plot && (show.plot = info.info.plot), info && info.info && !Array.isArray(info.info)) {
      let a = normInfo(info.info), b = show.info || {};
      Object.keys(a).forEach((k) => {
        (!b[k] || k === "plot" && a[k].length > b[k].length) && (b[k] = a[k]);
      }), show.info = b;
    }
    return show;
  }
  function liveParts(url) {
    let m = /^(https?:\/\/[^\/?#]+)\/(?:live\/)?([^\/]+)\/([^\/]+)\/(\d+)(?:\.\w+)?(?:\?.*)?$/.exec(url || "");
    return m ? { server: m[1], user: m[2], pass: m[3], id: m[4] } : null;
  }
  function liveHls(url) {
    if (/\.m3u8(\?|$)/i.test(url || "")) return null;
    let p = liveParts(url);
    return p ? p.server + "/live/" + p.user + "/" + p.pass + "/" + p.id + ".m3u8" : null;
  }
  function canCatchup(ch) {
    return !!(ch && ch.catchup > 0 && liveParts(ch.url));
  }
  var tzCache = {};
  async function serverOffset(p) {
    if (tzCache[p.server] != null) return tzCache[p.server];
    let off = -(/* @__PURE__ */ new Date()).getTimezoneOffset() * 6e4;
    try {
      let r = await getJson(p.server + "/player_api.php?username=" + enc(p.user) + "&password=" + enc(p.pass)), si = r && r.server_info;
      if (si && si.time_now && si.timestamp_now) {
        let local = Date.parse(si.time_now.replace(" ", "T") + "Z");
        isNaN(local) || (off = Math.round((local - si.timestamp_now * 1e3) / 9e5) * 9e5);
      }
    } catch (e) {
    }
    return tzCache[p.server] = off, off;
  }
  async function catchupUrl(ch, prog) {
    let p = liveParts(ch.url);
    if (!p) return null;
    let off = await serverOffset(p), d = new Date(prog[0] + off), z = (n) => (n < 10 ? "0" : "") + n, start = d.getUTCFullYear() + "-" + z(d.getUTCMonth() + 1) + "-" + z(d.getUTCDate()) + ":" + z(d.getUTCHours()) + "-" + z(d.getUTCMinutes()), mins = Math.max(1, Math.ceil((prog[1] - prog[0]) / 6e4));
    return p.server + "/timeshift/" + enc(p.user) + "/" + enc(p.pass) + "/" + mins + "/" + start + "/" + p.id + ".ts";
  }

  // node_modules/fflate/esm/browser.js
  var u8 = Uint8Array, u16 = Uint16Array, i32 = Int32Array, fleb = new u8([
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    0,
    1,
    1,
    1,
    1,
    2,
    2,
    2,
    2,
    3,
    3,
    3,
    3,
    4,
    4,
    4,
    4,
    5,
    5,
    5,
    5,
    0,
    /* unused */
    0,
    0,
    /* impossible */
    0
  ]), fdeb = new u8([
    0,
    0,
    0,
    0,
    1,
    1,
    2,
    2,
    3,
    3,
    4,
    4,
    5,
    5,
    6,
    6,
    7,
    7,
    8,
    8,
    9,
    9,
    10,
    10,
    11,
    11,
    12,
    12,
    13,
    13,
    /* unused */
    0,
    0
  ]), clim = new u8([16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15]), freb = function(eb, start) {
    for (var b = new u16(31), i2 = 0; i2 < 31; ++i2)
      b[i2] = start += 1 << eb[i2 - 1];
    for (var r = new i32(b[30]), i2 = 1; i2 < 30; ++i2)
      for (var j = b[i2]; j < b[i2 + 1]; ++j)
        r[j] = j - b[i2] << 5 | i2;
    return { b, r };
  }, _a = freb(fleb, 2), fl = _a.b, revfl = _a.r;
  fl[28] = 258, revfl[258] = 28;
  var _b = freb(fdeb, 0), fd = _b.b, revfd = _b.r, rev = new u16(32768);
  for (i = 0; i < 32768; ++i)
    x = (i & 43690) >> 1 | (i & 21845) << 1, x = (x & 52428) >> 2 | (x & 13107) << 2, x = (x & 61680) >> 4 | (x & 3855) << 4, rev[i] = ((x & 65280) >> 8 | (x & 255) << 8) >> 1;
  var x, i, hMap = (function(cd, mb, r) {
    for (var s = cd.length, i2 = 0, l = new u16(mb); i2 < s; ++i2)
      cd[i2] && ++l[cd[i2] - 1];
    var le = new u16(mb);
    for (i2 = 1; i2 < mb; ++i2)
      le[i2] = le[i2 - 1] + l[i2 - 1] << 1;
    var co;
    if (r) {
      co = new u16(1 << mb);
      var rvb = 15 - mb;
      for (i2 = 0; i2 < s; ++i2)
        if (cd[i2])
          for (var sv = i2 << 4 | cd[i2], r_1 = mb - cd[i2], v = le[cd[i2] - 1]++ << r_1, m = v | (1 << r_1) - 1; v <= m; ++v)
            co[rev[v] >> rvb] = sv;
    } else
      for (co = new u16(s), i2 = 0; i2 < s; ++i2)
        cd[i2] && (co[i2] = rev[le[cd[i2] - 1]++] >> 15 - cd[i2]);
    return co;
  }), flt = new u8(288);
  for (i = 0; i < 144; ++i)
    flt[i] = 8;
  var i;
  for (i = 144; i < 256; ++i)
    flt[i] = 9;
  var i;
  for (i = 256; i < 280; ++i)
    flt[i] = 7;
  var i;
  for (i = 280; i < 288; ++i)
    flt[i] = 8;
  var i, fdt = new u8(32);
  for (i = 0; i < 32; ++i)
    fdt[i] = 5;
  var i;
  var flrm = /* @__PURE__ */ hMap(flt, 9, 1);
  var fdrm = /* @__PURE__ */ hMap(fdt, 5, 1), max = function(a) {
    for (var m = a[0], i2 = 1; i2 < a.length; ++i2)
      a[i2] > m && (m = a[i2]);
    return m;
  }, bits = function(d, p, m) {
    var o = p / 8 | 0;
    return (d[o] | d[o + 1] << 8) >> (p & 7) & m;
  }, bits16 = function(d, p) {
    var o = p / 8 | 0;
    return (d[o] | d[o + 1] << 8 | d[o + 2] << 16) >> (p & 7);
  }, shft = function(p) {
    return (p + 7) / 8 | 0;
  }, slc = function(v, s, e) {
    return (s == null || s < 0) && (s = 0), (e == null || e > v.length) && (e = v.length), new u8(v.subarray(s, e));
  };
  var ec = [
    "unexpected EOF",
    "invalid block type",
    "invalid length/literal",
    "invalid distance",
    "stream finished",
    "no stream handler",
    ,
    // determined by compression function
    "no callback",
    "invalid UTF-8 data",
    "invalid extra field",
    "date not in range 1980-2099",
    "filename too long",
    "stream finishing",
    "invalid zip data",
    // determined by unknown compression method
    "comment too long"
  ], err = function(ind, msg, nt) {
    var e = new Error(msg || ec[ind]);
    if (e.code = ind, Error.captureStackTrace && Error.captureStackTrace(e, err), !nt)
      throw e;
    return e;
  }, inflt = function(dat, st, buf, dict) {
    var sl = dat.length, dl = dict ? dict.length : 0, tbts = sl * 8, noBuf = !buf, fst = st.i, resize = noBuf || fst != 2, final = st.f || 0, pos = st.p || 0, bt = st.b || 0, lm = st.l, dm = st.d, lbt = st.m, dbt = st.n;
    if (!sl || final && !lm)
      return noBuf ? new u8(0) : buf.subarray(0, st.b || 0);
    noBuf && (buf = new u8(sl * 3));
    var cbuf = function(l2) {
      var bl = buf.length;
      if (l2 > bl) {
        var nbuf = new u8(Math.max(bl * 2, l2));
        nbuf.set(buf), buf = nbuf;
      }
    };
    do {
      if (!lm) {
        final = bits(dat, pos, 1);
        var type = bits(dat, pos + 1, 3);
        if (pos += 3, type)
          if (type == 1)
            lm = flrm, dm = fdrm, lbt = 9, dbt = 5;
          else if (type == 2) {
            var hLit = bits(dat, pos, 31) + 257, hcLen = bits(dat, pos + 10, 15) + 4, tl = hLit + bits(dat, pos + 5, 31) + 1;
            pos += 14;
            for (var ldt = new u8(tl), clt = new u8(19), i2 = 0; i2 < hcLen; ++i2)
              clt[clim[i2]] = bits(dat, pos + i2 * 3, 7);
            pos += hcLen * 3;
            for (var clb = max(clt), clbmsk = (1 << clb) - 1, clm = hMap(clt, clb, 1), i2 = 0; i2 < tl; ) {
              var r = clm[bits(dat, pos, clbmsk)];
              pos += r & 15;
              var s = r >> 4;
              if (s < 16)
                ldt[i2++] = s;
              else {
                var c = 0, n = 0;
                for (s == 16 ? (n = 3 + bits(dat, pos, 3), pos += 2, c = ldt[i2 - 1]) : s == 17 ? (n = 3 + bits(dat, pos, 7), pos += 3) : s == 18 && (n = 11 + bits(dat, pos, 127), pos += 7); n--; )
                  ldt[i2++] = c;
              }
            }
            var lt = ldt.subarray(0, hLit), dt = ldt.subarray(hLit);
            lbt = max(lt), dbt = max(dt), lm = hMap(lt, lbt, 1), dm = hMap(dt, dbt, 1);
          } else
            err(1);
        else {
          var s = shft(pos) + 4, l = dat[s - 4] | dat[s - 3] << 8, t = s + l;
          if (t > sl) {
            fst && err(0);
            break;
          }
          resize && cbuf(bt + l), buf.set(dat.subarray(s, Math.min(t, s + buf.length - bt)), bt), st.b = bt += l, st.p = pos = t * 8, st.f = final;
          continue;
        }
        if (pos > tbts) {
          fst && err(0);
          break;
        }
      }
      resize && cbuf(bt + 131072);
      for (var lms = (1 << lbt) - 1, dms = (1 << dbt) - 1, lpos = pos; ; lpos = pos) {
        var c = lm[bits16(dat, pos) & lms], sym = c >> 4;
        if (pos += c & 15, pos > tbts) {
          fst && err(0);
          break;
        }
        if (c || err(2), sym < 256)
          buf[bt++] = sym;
        else if (sym == 256) {
          lpos = pos, lm = null;
          break;
        } else {
          var add = sym - 254;
          if (sym > 264) {
            var i2 = sym - 257, b = fleb[i2];
            add = bits(dat, pos, (1 << b) - 1) + fl[i2], pos += b;
          }
          var d = dm[bits16(dat, pos) & dms], dsym = d >> 4;
          d || err(3), pos += d & 15;
          var dt = fd[dsym];
          if (dsym > 3) {
            var b = fdeb[dsym];
            dt += bits16(dat, pos) & (1 << b) - 1, pos += b;
          }
          if (pos > tbts) {
            fst && err(0);
            break;
          }
          resize && cbuf(bt + 131072);
          var end = bt + add;
          if (bt < dt) {
            var shift = dl - dt, dend = Math.min(dt, end);
            for (shift + bt < 0 && err(3); bt < dend; ++bt)
              buf[bt] = dict[shift + bt];
          }
          for (; bt < end; ++bt)
            buf[bt] = buf[bt - dt];
        }
      }
      st.l = lm, st.p = lpos, st.b = bt, st.f = final, lm && (final = 1, st.m = lbt, st.d = dm, st.n = dbt);
    } while (!final && (resize || bt < buf.length));
    return bt != buf.length && noBuf ? slc(buf, 0, bt) : buf.subarray(0, bt);
  };
  var et = /* @__PURE__ */ new u8(0);
  var gzs = function(d) {
    (d[0] != 31 || d[1] != 139 || d[2] != 8) && err(6, "invalid gzip data");
    var flg = d[3], st = 10;
    flg & 4 && (st += (d[10] | d[11] << 8) + 2);
    for (var zs = (flg >> 3 & 1) + (flg >> 4 & 1); zs > 0; zs -= !d[st++])
      ;
    return st + (flg & 2);
  }, gzl = function(d) {
    var l = d.length;
    return (d[l - 4] | d[l - 3] << 8 | d[l - 2] << 16 | d[l - 1] << 24) >>> 0;
  };
  var Inflate = /* @__PURE__ */ (function() {
    function Inflate2(opts, cb) {
      typeof opts == "function" && (cb = opts, opts = {}), this.ondata = cb;
      var dict = opts && opts.dictionary && opts.dictionary.subarray(-32768);
      this.s = { i: 0, b: dict ? dict.length : 0 }, this.o = new u8(32768), this.p = new u8(0), dict && this.o.set(dict);
    }
    return Inflate2.prototype.e = function(c) {
      if (this.ondata || err(5), this.d && err(4), !this.p.length)
        this.p = c;
      else if (c.length) {
        var n = new u8(this.p.length + c.length);
        n.set(this.p), n.set(c, this.p.length), this.p = n;
      }
    }, Inflate2.prototype.c = function(final) {
      this.s.i = +(this.d = final || !1);
      var bts = this.s.b, dt = inflt(this.p, this.s, this.o);
      if (this.ondata(slc(dt, bts, this.s.b), this.d), this.o = new u8(dt.buffer, dt.byteOffset), this.s.b > 262144) {
        var w = this.o.subarray(this.s.b - 32768, this.s.b);
        this.o.length > 1048575 && (this.o = new u8(524288)), this.o.set(w), this.s.b = 32768;
      }
      this.p = slc(this.p, this.s.p / 8 | 0), this.s.p &= 7;
    }, Inflate2.prototype.push = function(chunk, final) {
      this.e(chunk), this.c(final);
    }, Inflate2;
  })();
  var Gunzip = /* @__PURE__ */ (function() {
    function Gunzip2(opts, cb) {
      this.v = 1, this.r = 0, Inflate.call(this, opts, cb);
    }
    return Gunzip2.prototype.push = function(chunk, final) {
      for (; ; ) {
        if (Inflate.prototype.e.call(this, chunk), this.r += chunk.length, this.v) {
          var p = this.p.subarray(this.v - 1), s = p.length > 3 ? gzs(p) : 4;
          if (s > p.length) {
            if (!final)
              return;
          } else this.v > 1 && this.onmember && this.onmember(this.r - p.length);
          this.p = p.subarray(s), this.v = 0;
        }
        if (Inflate.prototype.c.call(this, 0), !this.s.f || this.s.l)
          break;
        this.v = shft(this.s.p) + 9, this.s = { i: 0 }, this.o = new u8(0), chunk = new u8(0);
      }
      final && Inflate.prototype.c.call(this, final);
    }, Gunzip2;
  })();
  function gunzipSync(data, opts) {
    var st = gzs(data), sc = data.length - st - 8, su = gzl(data);
    return (sc < 0 || su > sc * 1032) && err(6, "invalid gzip data"), inflt(data.subarray(st, -8), { i: 2 }, opts && opts.out || new u8(su), opts && opts.dictionary);
  }
  var td = typeof TextDecoder < "u" && /* @__PURE__ */ new TextDecoder(), tds = 0;
  try {
    td.decode(et, { stream: !0 }), tds = 1;
  } catch (e) {
  }

  // src/js/epg.js
  var KEEP_PAST = 24 * 36e5;
  function setKeepPastDays(d) {
    KEEP_PAST = Math.max(0.5, +d || 0) * 864e5;
  }
  var KEEP_FUTURE = 4 * 864e5;
  function xmlDecode(s) {
    return s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&#(\d+);/g, (m, n) => String.fromCharCode(+n)).replace(/&amp;/g, "&").trim();
  }
  function attr(s, name) {
    let m = s.match(new RegExp(name + '\\s*=\\s*"([^"]*)"'));
    return m ? m[1] : "";
  }
  function xmltvTime(s) {
    let m = /^(\d{4})(\d{2})(\d{2})(\d{2})(\d{2})(\d{2})?\s*([+\-]\d{4})?/.exec(s.trim());
    if (!m) return 0;
    let t = Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +(m[6] || 0));
    if (m[7]) {
      let sign = m[7][0] === "-" ? -1 : 1;
      t -= sign * (+m[7].slice(1, 3) * 60 + +m[7].slice(3, 5)) * 6e4;
    }
    return t;
  }
  async function loadEpg(url, live2, onProgress) {
    if (window.fetch && window.ReadableStream && window.TextDecoder) {
      let got = 0;
      try {
        return await streamEpg(url, live2, onProgress, (n) => got = n);
      } catch (e) {
        if (got) throw e;
      }
    }
    let buf = await fetchText(url, { binary: !0, timeout: 3e5, onProgress: (l, t) => onProgress && onProgress(t ? l / t * 0.5 : 0.25) }), bytes = new Uint8Array(buf);
    bytes[0] === 31 && bytes[1] === 139 && (bytes = gunzipSync(bytes));
    let text = new TextDecoder("utf-8").decode(bytes);
    if (bytes = null, text.indexOf("<tv") < 0) throw new Error("The guide link did not return XMLTV data.");
    let P2 = xmltvParser(live2);
    return await P2.push(text, (f) => onProgress && onProgress(0.5 + f * 0.5)), onProgress && onProgress(1), P2.end();
  }
  async function streamEpg(url, live2, onProgress, onBytes) {
    let ctl = window.AbortController ? new AbortController() : null, timer2 = setTimeout(() => ctl && ctl.abort(), 3e5);
    try {
      let r = await fetch(url, ctl ? { signal: ctl.signal } : {});
      if (!r.ok) throw Object.assign(new Error("The server answered " + r.status + (r.statusText ? " " + r.statusText : "")), { http: !0 });
      let total = +r.headers.get("content-length") || 0, reader = r.body.getReader(), P2 = xmltvParser(live2), dec = new TextDecoder("utf-8"), seen3 = 0, gz = null, first = !0, isXml = !1, pending = Promise.resolve(), feed = (txt) => {
        !isXml && txt.indexOf("<tv") >= 0 && (isXml = !0), pending = pending.then(() => P2.push(txt));
      };
      for (; ; ) {
        let x2 = await reader.read();
        if (x2.done) break;
        let u82 = x2.value;
        seen3 += u82.length, onBytes(seen3), first && (first = !1, u82[0] === 31 && u82[1] === 139 && (gz = new Gunzip((d, fin) => feed(dec.decode(d, { stream: !fin }))))), gz ? gz.push(u82, !1) : feed(dec.decode(u82, { stream: !0 })), await pending, onProgress && onProgress(total ? Math.min(0.98, seen3 / total) : 0.5);
      }
      if (gz ? gz.push(new Uint8Array(0), !0) : feed(dec.decode()), await pending, !isXml) throw new Error("The guide link did not return XMLTV data.");
      return onProgress && onProgress(1), P2.end();
    } catch (e) {
      throw e && e.http && onBytes(1), e;
    } finally {
      clearTimeout(timer2);
    }
  }
  function own2(s) {
    return s.length > 12 ? (" " + s).slice(1) : s;
  }
  function xmltvParser(live2) {
    let byId = {}, byName = {};
    for (let i2 = 0; i2 < live2.length; i2++) {
      let c = live2[i2];
      c.epgId && (byId[c.epgId.toLowerCase()] = byId[c.epgId.toLowerCase()] || []).push(c.id);
      let n = norm(c.tvgName || c.name);
      n && (byName[n] = byName[n] || []).push(c.id);
    }
    let target = {}, map = {}, now = Date.now(), from = now - KEEP_PAST, to = now + KEEP_FUTURE, rest = "", count2 = 0;
    function channel(head, body) {
      let xid = attr(head, "id");
      if (!xid) return;
      let ids = byId[xid.toLowerCase()];
      if (!ids) {
        let dn = /<display-name[^>]*>([\s\S]*?)<\/display-name>/g, d;
        for (; !ids && (d = dn.exec(body)); ) ids = byName[norm(xmlDecode(d[1]))];
      }
      ids || (ids = byName[norm(xid.replace(/\.[a-z]{2,3}$/i, ""))]), ids && (target[xid] = ids);
    }
    function programme(a, body) {
      let xid = attr(a, "channel"), ids = target[xid];
      if (!ids) {
        if (ids = byId[xid.toLowerCase()], !ids) return;
        target[xid] = ids;
      }
      let start = xmltvTime(attr(a, "start")), stop3 = xmltvTime(attr(a, "stop")) || start + 18e5;
      if (stop3 < from || start > to) return;
      let t = /<title[^>]*>([\s\S]*?)<\/title>/.exec(body), d = /<desc[^>]*>([\s\S]*?)<\/desc>/.exec(body), prog = [start, stop3, t ? own2(xmlDecode(t[1])) : "", d ? own2(xmlDecode(d[1]).slice(0, 400)) : ""];
      for (let i2 = 0; i2 < ids.length; i2++) (map[ids[i2]] = map[ids[i2]] || []).push(prog);
    }
    return {
      // onFrac(0..1) reports progress through this piece (used when the whole file comes at once).
      async push(txt, onFrac) {
        let s = rest ? rest + txt : txt, re = /<(channel|programme)\b([^>]*)>([\s\S]*?)<\/\1>/g, m, end = 0;
        for (; m = re.exec(s); )
          m[1] === "channel" ? channel(m[2], m[3]) : programme(m[2], m[3]), end = re.lastIndex, ++count2 % 2e4 === 0 && (onFrac && onFrac(m.index / s.length), await new Promise((r) => setTimeout(r, 0)));
        let tail = s.slice(end), k = Math.max(tail.lastIndexOf("<channel"), tail.lastIndexOf("<programme"));
        rest = k >= 0 ? tail.slice(k) : tail.slice(-12);
      },
      end() {
        rest = "";
        let matched = 0;
        for (let k in map)
          map[k].sort((x2, y) => x2[0] - y[0]), matched++;
        return { updated: now, matched, map };
      }
    };
  }
  function progsFor(epg, chId) {
    return epg && epg.map && epg.map[chId] || null;
  }
  function findIndex(list, t) {
    let lo = 0, hi = list.length - 1;
    for (; lo <= hi; ) {
      let mid = lo + hi >> 1;
      if (list[mid][1] <= t) lo = mid + 1;
      else if (list[mid][0] > t) hi = mid - 1;
      else return mid;
    }
    return -1;
  }
  function nowNext(epg, chId, t) {
    let list = progsFor(epg, chId);
    if (!list) return null;
    t = t || Date.now();
    let i2 = findIndex(list, t);
    if (i2 >= 0) return { now: list[i2], next: list[i2 + 1] || null };
    for (let k = 0; k < list.length; k++) if (list[k][0] > t) return { now: null, next: list[k] };
    return null;
  }
  function progsBetween(epg, chId, a, b) {
    let list = progsFor(epg, chId);
    if (!list) return [];
    let out = [];
    for (let i2 = 0; i2 < list.length; i2++)
      if (!(list[i2][1] <= a)) {
        if (list[i2][0] >= b) break;
        out.push(list[i2]);
      }
    return out;
  }

  // src/js/catalog.js
  var FAV = "\u2605 Favourites", RECENT = "Recently watched", ALL = "All channels", cat = {
    pl: null,
    data: null,
    // {live, movies, series, groups}
    epg: null,
    byId: {},
    byGroup: {},
    epById: {}
    // episode id -> {show, ep}
  };
  function indexData() {
    let by = {}, ep = {}, d = cat.data;
    d.live.forEach((c) => by[c.id] = c), d.movies.forEach((m) => by[m.id] = m), d.series.forEach((s) => {
      by[s.id] = s, s.eps.forEach((e) => ep[e.id] = { show: s, ep: e });
    }), cat.byId = by, cat.epById = ep;
    let bg = {};
    d.live.forEach((c) => (bg[c.group] || (bg[c.group] = [])).push(c)), cat.byGroup = bg, d.live.forEach((c, i2) => c.num = i2 + 1);
  }
  function openEmpty(pl) {
    cat.pl = pl, loadState(pl.id), cat.data = { epgUrl: "", live: [], movies: [], series: [], groups: { live: [], movies: [], series: [] } }, cat.epg = null, indexData(), cat.epgReady = Promise.resolve(null);
  }
  async function openPlaylist(pl) {
    return cat.pl = pl, loadState(pl.id), cat.data = await idb.get("pl." + pl.id), cat.epg = null, cat.data && indexData(), cat.epgReady = idb.get("epg." + pl.id).then((e) => (cat.pl === pl && (cat.epg = e || null), cat.onEpg && cat.onEpg(), cat.epg)), !!cat.data;
  }
  async function getM3UText(url, onProgress) {
    try {
      return await fetchText(url, { onProgress });
    } catch (e) {
      if (!window.tizen && window.LUMINA_PROXY) return fetchText(window.LUMINA_PROXY + encodeURIComponent(url), { onProgress });
      throw e;
    }
  }
  function hostOf(url) {
    let m = /^https?:\/\/([^\/?#:]+)/i.exec(url || "");
    return m ? m[1] : "the server";
  }
  function explain(e, url) {
    let msg = e && e.message || String(e);
    return /Could not reach the server/.test(msg) ? "Could not reach " + hostOf(url) + ". Check the server address, and that the TV is online." : msg;
  }
  async function loadFrom(url, pl, onStep, tag) {
    let lg = parseLogin(url), data = null, m3uErr = null;
    if (!(lg && (pl.source === "api" || pl.cats)))
      try {
        onStep && onStep("Downloading your playlist" + tag, 0.02);
        let text = await getM3UText(url, (l, t) => onStep && onStep("Downloading your playlist" + tag, t ? 0.02 + l / t * 0.38 : 0.2));
        if (onStep && onStep("Sorting channels, movies and series", 0.42), data = await parseM3U(text, (f) => onStep && onStep("Sorting channels, movies and series", 0.42 + f * 0.3)), !data.live.length && !data.movies.length && !data.series.length) throw new Error("The playlist is empty");
        return { data, source: "m3u" };
      } catch (e) {
        console.warn("M3U download failed", url, e), m3uErr = e;
      }
    if (!lg) throw new Error(explain(m3uErr, url));
    try {
      return onStep && onStep("Connecting to your provider" + tag, 0.05), data = await loadXtream(lg, (f) => onStep && onStep("Loading channels, movies and series", 0.05 + f * 0.67), pl.cats || null), { data, source: "api" };
    } catch (e) {
      console.warn("Provider API failed", url, e);
      let err2 = new Error(explain(m3uErr || e, url) + (m3uErr && e.message !== m3uErr.message ? " (" + explain(e, url) + ")" : ""));
      throw err2.auth = /not accepted|account status/i.test(e.message), err2;
    }
  }
  async function refreshPlaylist(pl, onStep) {
    let lg = parseLogin(pl.url), servers3 = [lg ? lg.server : null].concat(lg ? (pl.altServers || []).filter((x2) => x2 !== lg.server) : []), got = null, lastErr = null, usedUrl = pl.url, unreachable = 0;
    for (let round = 0; round < 2 && !got && !(lastErr && lastErr.auth); round++) {
      round && (onStep && onStep("No answer yet \xB7 trying the servers again", 0.03), await new Promise((r) => setTimeout(r, 4e3)), unreachable = 0);
      for (let i2 = 0; i2 < servers3.length && !got; i2++) {
        let url = i2 === 0 ? pl.url : loginUrl(servers3[i2], lg.user, lg.pass), tag = servers3.length > 1 ? " (server " + (i2 + 1) + " of " + servers3.length + ")" : "";
        try {
          got = await loadFrom(url, pl, onStep, tag), usedUrl = url;
        } catch (e) {
          if (lastErr = e, /Could not reach/.test(e.message) && unreachable++, e.auth) break;
        }
      }
    }
    if (!got) {
      if (servers3.length > 1 && unreachable === servers3.length) {
        let off = navigator.onLine === !1;
        throw new Error(off ? "The TV is not connected to the internet. Check the network in the TV settings, then try again." : "None of your provider\u2019s " + servers3.length + " servers answered (tried twice). The provider is probably down or busy right now: try again in a few minutes. If it keeps happening, check that the TV is online.");
      }
      throw lastErr;
    }
    let data = got.data, source = got.source;
    if (usedUrl !== pl.url) {
      let nl = parseLogin(usedUrl), oldAutoEpg = pl.epgUrl === loginEpg(lg.server, lg.user, lg.pass);
      pl.altServers = servers3.filter((x2) => x2 !== nl.server), (oldAutoEpg || !pl.epgUrl) && (pl.epgUrl = loginEpg(nl.server, nl.user, nl.pass)), pl.url = usedUrl;
    }
    pl.source = source, await idb.set("pl." + pl.id, data);
    let list = getPlaylists(), p = list.find((x2) => x2.id === pl.id);
    if (p && (p.updated = Date.now(), p.counts = { live: data.live.length, movies: data.movies.length, series: data.series.length, eps: data.series.reduce((a, s) => a + s.eps.length, 0), groups: data.groups.live.length }, !p.epgUrl && data.epgUrl && (p.epgUrl = data.epgUrl), p.source = source, p.url = pl.url, p.epgUrl = pl.epgUrl || p.epgUrl, p.altServers = pl.altServers || p.altServers, savePlaylists(list), Object.assign(pl, p)), cat.pl && cat.pl.id === pl.id && (cat.data = data, indexData()), pl.epgUrl)
      try {
        await refreshEpg(pl, (f) => onStep && onStep("Loading the TV guide", 0.74 + f * 0.26));
      } catch (e) {
        console.warn("EPG failed", e), pl.epgError = e.message;
      }
    return onStep && onStep("Done", 1), data;
  }
  function needsEpisodes(show) {
    return !!(show && show.lazy && !show.eps.length);
  }
  async function ensureEpisodes(show) {
    if (!needsEpisodes(show) || !cat.pl) return show;
    let lg = parseLogin(cat.pl.url);
    return lg && (await loadSeriesEpisodes(lg, show), show.eps.forEach((e) => cat.epById[e.id] = { show, ep: e }), idb.set("pl." + cat.pl.id, cat.data)), show;
  }
  async function refreshEpg(pl, onProgress) {
    let data = cat.pl && cat.pl.id === pl.id ? cat.data : await idb.get("pl." + pl.id);
    if (!data || !pl.epgUrl) return null;
    let epg;
    setKeepPastDays(settings.epgPastDays);
    try {
      epg = await loadEpg(pl.epgUrl, data.live, onProgress);
    } catch (e) {
      if (!window.tizen && window.LUMINA_PROXY) epg = await loadEpg(window.LUMINA_PROXY + encodeURIComponent(pl.epgUrl), data.live, onProgress);
      else throw e;
    }
    await idb.set("epg." + pl.id, epg);
    let list = getPlaylists(), p = list.find((x2) => x2.id === pl.id);
    return p && (p.epgUpdated = epg.updated, p.epgMatched = epg.matched, delete p.epgError, savePlaylists(list)), cat.pl && cat.pl.id === pl.id && (cat.epg = epg), epg;
  }
  function liveGroupsAll() {
    let g = cat.data ? cat.data.groups.live.filter((x2) => !lockedGroup(x2)) : [], order2 = state.groupOrder || [], fm = state.folderMeta || {}, pin = (x2) => fm[x2] && fm[x2].pin ? fm[x2].pin : 0, pos = {};
    order2.forEach((n, i2) => pos[n] = i2);
    let idx = {};
    return g.forEach((x2, i2) => idx[x2] = i2), g.slice().sort((a, b) => {
      let pa = pin(a), pb = pin(b);
      if (pa || pb) {
        if (!pa) return 1;
        if (!pb) return -1;
        if (pa !== pb) return pa - pb;
      }
      let oa = pos[a] == null ? 1e6 + idx[a] : pos[a], ob = pos[b] == null ? 1e6 + idx[b] : pos[b];
      return oa - ob;
    });
  }
  var ADULT = /(^|[^a-z])(adults?|xxx|18 ?\+|\+ ?18|porn\w*|erotic\w*|sex\w*|hot ?club|for adults)([^a-z]|$)/i, adultUnlocked = !1;
  function isAdultGroup(g) {
    return ADULT.test(g || "");
  }
  function adultLocked() {
    let p = state.profiles && state.profiles.filter((x2) => x2.id === state.activeProfile)[0];
    return p && p.kids ? !0 : !!(settings.pin && settings.adultLock && !adultUnlocked);
  }
  function unlockAdult(on2) {
    adultUnlocked = on2 !== !1;
  }
  function vodVisible(l) {
    let vc = state.vodCats || {}, hid = {}, any = !1;
    ["movies", "series"].forEach((k) => {
      let a = vc[k] || {};
      Object.keys(a).forEach((g) => {
        a[g].hide && (hid[(k === "series" ? "s|" : "m|") + g] = any = !0);
      });
    });
    let lock = adultLocked(), kid = kidsOnlyOn();
    return !lock && !any && !kid ? l : l.filter((x2) => !(lock && isAdultGroup(x2.group)) && !(kid && kidsHidden(x2.group)) && !(any && hid[(x2.eps ? "s|" : "m|") + x2.group]));
  }
  var KIDS = /kids|kid'?s|kinder|f[eë]mij|cartoon|junior|disney|nick|baby|anim|pixar|dreamworks|boomerang|cbeebies|minimax|duck ?tv|baby ?tv|jim ?jam|femije/i;
  function kidsOnlyOn() {
    let p = state.profiles && state.profiles.filter((x2) => x2.id === state.activeProfile)[0];
    return !!(p && p.kids && settings.kidsOnly);
  }
  function kidsHidden(g) {
    return kidsOnlyOn() && !KIDS.test(g || "");
  }
  function lockedGroup(g) {
    return isAdultGroup(g) && adultLocked() || kidsHidden(g);
  }
  function isGroupHidden(g) {
    return lockedGroup(g) ? !0 : (state.hiddenGroups || []).indexOf(g) >= 0;
  }
  function liveGroupsVisible() {
    let out = [];
    return (state.favorites.length || favLists().length) && out.push(FAV), favLists().forEach((l) => out.push(LIST_PREFIX + l.name)), state.recentChannels.length && out.push(RECENT), out.push(ALL), liveGroupsAll().forEach((g) => {
      isGroupHidden(g) || out.push(g);
    }), out;
  }
  var LIST_PREFIX = "\u2605 ";
  function favLists() {
    return state.favLists || (state.favLists = []);
  }
  function listByName(g) {
    return typeof g != "string" || g.indexOf(LIST_PREFIX) !== 0 ? null : favLists().filter((l) => LIST_PREFIX + l.name === g)[0] || null;
  }
  function isFavFolder(g) {
    return g === FAV || !!listByName(g);
  }
  function orderKey(g) {
    let l = listByName(g);
    return l ? "fl:" + l.id : g;
  }
  function cleanListName(name) {
    return name = String(name || "").replace(/\s+/g, " ").trim().slice(0, 24), !name || /^favou?rites$/i.test(name) || favLists().some((l) => l.name.toLowerCase() === name.toLowerCase()) ? null : name;
  }
  function addFavList(name) {
    if (name = cleanListName(name), !name) return null;
    let l = { id: Date.now().toString(36), name, ids: [] };
    return favLists().push(l), saveState(!0), l;
  }
  function renameFavList(id, name) {
    let l = favLists().filter((x2) => x2.id === id)[0];
    return name = cleanListName(name), !l || !name ? !1 : (l.name = name, saveState(!0), !0);
  }
  function removeFavList(id) {
    state.favLists = favLists().filter((x2) => x2.id !== id), delete state.channelOrder["fl:" + id], saveState(!0);
  }
  function toggleInList(listId, chId) {
    if (!listId) return toggleFav(chId);
    let l = favLists().filter((x2) => x2.id === listId)[0];
    if (!l) return !1;
    let i2 = l.ids.indexOf(chId);
    return i2 >= 0 ? l.ids.splice(i2, 1) : l.ids.push(chId), saveState(), i2 < 0;
  }
  function inList(listId, chId) {
    if (!listId) return state.favorites.indexOf(chId) >= 0;
    let l = favLists().filter((x2) => x2.id === listId)[0];
    return !!(l && l.ids.indexOf(chId) >= 0);
  }
  function applyOrder(list, key) {
    key = orderKey(key);
    let ord = state.channelOrder[key];
    if (!ord || !ord.length) return list.slice();
    let pos = {};
    return ord.forEach((id, i2) => pos[id] = i2), list.slice().sort((a, b) => (pos[a.id] == null ? 1e6 + a.num : pos[a.id]) - (pos[b.id] == null ? 1e6 + b.num : pos[b.id]));
  }
  function toggleHiddenCh(id) {
    let h = state.hiddenCh || (state.hiddenCh = []), i2 = h.indexOf(id);
    return i2 >= 0 ? h.splice(i2, 1) : h.push(id), saveState(!0), i2 < 0;
  }
  var QRANK = { sd: 1, hd: 2, fhd: 3, uhd: 4 }, Q_RE = [[/(^|[^a-z0-9])(4k|uhd|2160p?|ᵁᴴᴰ)([^a-z0-9]|$)/i, "uhd"], [/(^|[^a-z0-9])(fhd|1080p?|full ?hd|ᶠᴴᴰ)([^a-z0-9]|$)/i, "fhd"], [/(^|[^a-z0-9])(hd|720p?|ᴴᴰ)([^a-z0-9]|$)/i, "hd"], [/(^|[^a-z0-9])(sd|576p?|480p?)([^a-z0-9]|$)/i, "sd"]], STRIP = /(^|[^a-z0-9])(4k|uhd|2160p?|fhd|1080p?|full ?hd|hd|720p?|sd|576p?|480p?|hevc|h\.?26[45]|50 ?fps|60 ?fps|fps|ᵁᴴᴰ|ᶠᴴᴰ|ᴴᴰ|raw|backup|multi ?audio)(?=[^a-z0-9]|$)/gi;
  function qualityOf(c) {
    if (c._q === void 0) {
      c._q = null;
      for (let i2 = 0; i2 < Q_RE.length; i2++) if (Q_RE[i2][0].test(c.name)) {
        c._q = Q_RE[i2][1];
        break;
      }
    }
    return c._q;
  }
  function baseOf(c) {
    return c._b === void 0 && (c._b = c.name.toLowerCase().replace(STRIP, " ").replace(/[\[\](){}|:*•·_\-–]+/g, " ").replace(/\s+/g, " ").trim() || c.name.toLowerCase()), c._b;
  }
  function collapse(list) {
    let want = QRANK[settings.preferQuality];
    if (!want || list.length < 2) return list;
    let best = {}, order2 = [];
    for (let i2 = 0; i2 < list.length; i2++) {
      let c = list[i2], b = baseOf(c), r = QRANK[qualityOf(c)] || 2, score = r === want ? 0 : r < want ? want - r : 10 + r - want, cur2 = best[b];
      cur2 ? score < cur2.score && (best[b] = { c, score }) : (best[b] = { c, score }, order2.push(b));
    }
    return order2.length === list.length ? list : order2.map((b) => best[b].c);
  }
  function variantsOf(c) {
    let b = baseOf(c);
    return (cat.byGroup && cat.byGroup[c.group] || []).filter((x2) => x2 !== c && baseOf(x2) === b).slice(0, 4);
  }
  function keepWatchingChannels(n) {
    let h = (/* @__PURE__ */ new Date()).getHours(), hrs = state.chHours || {}, score = (id, i2) => {
      let a = hrs[id];
      return (a ? a[h] * 3 + a[(h + 23) % 24] + a[(h + 1) % 24] : 0) * 10 - i2;
    };
    return state.recentChannels.map((id, i2) => ({ c: cat.byId[id], s: score(id, i2) })).filter((x2) => x2.c && (state.hiddenCh || []).indexOf(x2.c.id) < 0).sort((a, b) => b.s - a.s).slice(0, n).map((x2) => x2.c);
  }
  function channelsIn(group) {
    let l = channelsIn_(group);
    group !== FAV && group !== RECENT && !listByName(group) && (l = collapse(l));
    let h = state.hiddenCh;
    return (group === FAV || group === RECENT || listByName(group)) && (kidsOnlyOn() || adultLocked()) && (l = l.filter((c) => !lockedGroup(c.group))), h && h.length ? l.filter((c) => h.indexOf(c.id) < 0) : l;
  }
  function channelsIn_(group) {
    if (!cat.data) return [];
    if (group === FAV) return applyOrder(state.favorites.map((id) => cat.byId[id]).filter(Boolean), FAV);
    if (group === RECENT) return state.recentChannels.map((id) => cat.byId[id]).filter(Boolean);
    let fl2 = listByName(group);
    if (fl2) return applyOrder(fl2.ids.map((id) => cat.byId[id]).filter(Boolean), group);
    if (group === ALL) {
      let hidden = {};
      (state.hiddenGroups || []).forEach((g) => hidden[g] = 1);
      let groups = liveGroupsAll().filter((g) => !hidden[g]), out = [];
      return groups.forEach((g) => {
        let l = channelsIn(g);
        for (let i2 = 0; i2 < l.length; i2++) out.push(l[i2]);
      }), out;
    }
    return applyOrder(cat.byGroup && cat.byGroup[group] || [], group);
  }
  function groupCount(group) {
    if (group === FAV) return state.favorites.length;
    if (group === RECENT) return state.recentChannels.length;
    let fl2 = listByName(group);
    return fl2 ? fl2.ids.length : !cat.data || !cat.byGroup ? 0 : group === ALL ? liveGroupsAll().reduce((n, g) => n + (isGroupHidden(g) ? 0 : (cat.byGroup[g] || []).length), 0) : (cat.byGroup[group] || []).length;
  }
  function setChannelOrder(group, ids) {
    state.channelOrder[orderKey(group)] = ids, saveState();
  }
  function isFav(id) {
    return state.favorites.indexOf(id) >= 0 || favLists().some((l) => l.ids.indexOf(id) >= 0);
  }
  function toggleFav(id) {
    let i2 = state.favorites.indexOf(id);
    return i2 >= 0 ? state.favorites.splice(i2, 1) : state.favorites.push(id), saveState(), i2 < 0;
  }
  function noteChannelWatched(id) {
    if (!cat.data) return;
    let r = state.recentChannels, i2 = r.indexOf(id);
    i2 >= 0 && r.splice(i2, 1), r.unshift(id), r.length > 30 && (r.length = 30), state.lastChannel = id;
    let hrs = state.chHours || (state.chHours = {}), hset = hrs[id] || (hrs[id] = new Array(24).fill(0));
    hset[(/* @__PURE__ */ new Date()).getHours()]++;
    let ids = Object.keys(hrs);
    ids.length > 80 && ids.filter((k) => r.indexOf(k) < 0).forEach((k) => delete hrs[k]), saveState();
    let c = cat.byId && cat.byId[id];
    if (c && cat.pl) try {
      localStorage.setItem("lumina.lastCh." + cat.pl.id, JSON.stringify({ id: c.id, name: c.name, url: c.url, logo: c.logo, group: c.group, num: c.num }));
    } catch (e) {
    }
  }
  function epgNow(ch) {
    return nowNext(cat.epg, ch.id);
  }
  function getProgress(id) {
    return state.progress[id] || null;
  }
  function setProgress(id, pos, dur, extra2) {
    if (!dur || dur < 30) return;
    let done = pos / dur > 0.95 || dur - pos < 60;
    state.progress[id] = Object.assign({ pos: done ? dur : pos, dur, t: Date.now(), done }, extra2 || {}), saveState();
  }
  function clearProgress() {
    for (let k in state.progress) delete state.progress[k];
    saveState(!0);
  }
  function pct(p) {
    return p && p.dur ? Math.min(100, Math.round(p.pos / p.dur * 100)) : 0;
  }
  function continueWatching() {
    let items = [], seenShow = {}, entries = Object.keys(state.progress).map((id) => Object.assign({ id }, state.progress[id]));
    return entries.sort((a, b) => b.t - a.t), entries.forEach((p) => {
      if (p.kind === "movie") {
        let m = cat.byId[p.id];
        m && !p.done && p.pos > 30 && items.push({ kind: "movie", item: m, p });
      } else if (p.kind === "ep") {
        let e = cat.epById[p.id];
        if (!e || seenShow[e.show.id]) return;
        if (seenShow[e.show.id] = 1, !p.done) items.push({ kind: "ep", item: e.show, ep: e.ep, p });
        else {
          let nx = nextEpisode(e.show, e.ep);
          nx && items.push({ kind: "ep", item: e.show, ep: nx, p: getProgress(nx.id) || { pos: 0, dur: 0 }, next: !0 });
        }
      }
    }), items.slice(0, 20);
  }
  function nextEpisode(show, ep) {
    let i2 = show.eps.indexOf(ep);
    return i2 >= 0 && i2 + 1 < show.eps.length ? show.eps[i2 + 1] : null;
  }
  function resumeEpisode(show) {
    let last2 = null, lt = 0;
    if (show.eps.forEach((e) => {
      let p2 = state.progress[e.id];
      p2 && p2.t > lt && (lt = p2.t, last2 = e);
    }), !last2) return { ep: show.eps[0] || null, p: null };
    let p = state.progress[last2.id];
    if (p && !p.done) return { ep: last2, p };
    let nx = nextEpisode(show, last2);
    return { ep: nx || last2, p: nx ? state.progress[nx.id] || null : p, again: !nx };
  }
  function inMyList(id) {
    return state.myList.indexOf(id) >= 0;
  }
  function toggleMyList(id) {
    let i2 = state.myList.indexOf(id);
    return i2 >= 0 ? state.myList.splice(i2, 1) : state.myList.unshift(id), saveState(), i2 < 0;
  }
  var STOP = { the: 1, a: 1, an: 1, of: 1, and: 1, in: 1, on: 1, to: 1, la: 1, le: 1, el: 1, de: 1, der: 1, die: 1, das: 1, part: 1, movie: 1 };
  function tokens(s) {
    return norm(s).split(" ").filter((w) => w.length > 2 && !STOP[w] && !/^\d+$/.test(w));
  }
  function seedToday() {
    let d = /* @__PURE__ */ new Date();
    return d.getFullYear() * 1e3 + d.getMonth() * 40 + d.getDate();
  }
  function similar(item, kind, n) {
    let list = kind === "series" ? cat.data.series : cat.data.movies, tk = tokens(item.name), rnd = seeded(seedToday() + list.length), scored = [];
    for (let i2 = 0; i2 < list.length; i2++) {
      let x2 = list[i2];
      if (x2.id === item.id) continue;
      let s = 0;
      if (x2.group === item.group && (s += 3), tk.length) {
        let xt = x2._tk || (x2._tk = tokens(x2.name));
        for (let k = 0; k < xt.length; k++) tk.indexOf(xt[k]) >= 0 && (s += 2.5);
      }
      item.year && x2.year && Math.abs(item.year - x2.year) <= 2 && (s += 1), s > 0 && scored.push([s + rnd() * 1.5, x2]);
    }
    return scored.sort((a, b) => b[0] - a[0]), scored.slice(0, n || 12).map((a) => a[1]);
  }
  var sugMemo = {};
  function suggestions(kind, n) {
    if (!cat.data) return { items: [], because: null };
    let ids = Object.keys(state.progress), last2 = 0;
    ids.forEach((id) => {
      state.progress[id].t > last2 && (last2 = state.progress[id].t);
    });
    let key = [kind, n, seedToday(), ids.length, last2, adultLocked(), state.activeProfile, (kind === "series" ? cat.data.series : cat.data.movies).length, cat.pl && cat.pl.id].join("|");
    if (sugMemo[kind] && sugMemo[kind].key === key) return sugMemo[kind].v;
    let v = suggestions_(kind, n);
    return sugMemo[kind] = { key, v }, v;
  }
  function suggestions_(kind, n) {
    let list = vodVisible(kind === "series" ? cat.data.series : cat.data.movies);
    if (!list.length) return { items: [], because: null };
    let watched = Object.keys(state.progress).map((id) => Object.assign({ id }, state.progress[id])).filter((p) => kind === "series" ? p.kind === "ep" : p.kind === "movie").sort((a, b) => b.t - a.t), seen3 = {};
    if (watched.forEach((p) => {
      let it = kind === "series" ? cat.epById[p.id] && cat.epById[p.id].show : cat.byId[p.id];
      it && (seen3[it.id] = 1);
    }), watched.length) {
      let top = watched[0], because = kind === "series" ? cat.epById[top.id] && cat.epById[top.id].show : cat.byId[top.id];
      if (because) {
        let groupsW = {};
        watched.slice(0, 15).forEach((p, i2) => {
          let it = kind === "series" ? cat.epById[p.id] && cat.epById[p.id].show : cat.byId[p.id];
          it && (groupsW[it.group] = (groupsW[it.group] || 0) + (15 - i2));
        });
        let sim = similar(because, kind, 40).filter((x2) => !seen3[x2.id]), rnd2 = seeded(seedToday() * 7 + 3), extra2 = list.filter((x2) => !seen3[x2.id] && groupsW[x2.group]).sort((a, b) => groupsW[b.group] - groupsW[a.group] + (rnd2() - 0.5) * 6).slice(0, 30), out2 = [], ids = {};
        if (sim.concat(extra2).forEach((x2) => {
          !ids[x2.id] && out2.length < (n || 16) && (ids[x2.id] = 1, out2.push(x2));
        }), out2.length >= 4) return { items: out2, because };
      }
    }
    let rnd = seeded(seedToday()), pool = list.filter((x2) => x2.logo && !seen3[x2.id]), src = pool.length > 8 ? pool : list, out = [], used = {};
    for (let k = 0; k < (n || 16) * 4 && out.length < (n || 16); k++) {
      let x2 = src[Math.floor(rnd() * src.length)];
      used[x2.id] || (used[x2.id] = 1, out.push(x2));
    }
    return { items: out, because: null };
  }
  function recentlyAdded(kind, n) {
    return vodVisible(kind === "series" ? cat.data.series : cat.data.movies).slice(-(n || 20)).reverse();
  }
  function hasAccount(pl) {
    return !!parseLogin(pl && pl.url);
  }
  async function checkAccount(pl) {
    let lg = parseLogin(pl && pl.url);
    if (!lg) return null;
    let a = await accountInfo(lg), list = getPlaylists(), x2 = list.find((p) => p.id === pl.id);
    return x2 && (x2.account = a, savePlaylists(list)), pl.account = a, a;
  }
  function daysLeft(a) {
    return a && a.exp ? Math.ceil((a.exp - Date.now()) / 864e5) : null;
  }
  async function fetchCategories(pl) {
    let lg = parseLogin(pl.url);
    if (!lg) throw new Error("This playlist has no login");
    let servers3 = [lg.server].concat((pl.altServers || []).filter((x2) => x2 !== lg.server)), last2 = null;
    for (let i2 = 0; i2 < servers3.length; i2++)
      try {
        let c = await loadCategories({ server: servers3[i2], user: lg.user, pass: lg.pass });
        return i2 > 0 && (pl.url = loginUrl(servers3[i2], lg.user, lg.pass), pl.altServers = servers3.filter((x2) => x2 !== servers3[i2])), c;
      } catch (e) {
        if (last2 = e, e.auth) break;
      }
    throw last2;
  }

  // src/js/sports.js
  var upcoming = [], scanning = !1, lastScan = 0, onAlert = null;
  function teams() {
    return settings.teams || [];
  }
  function addTeam(t) {
    return t = String(t || "").trim().slice(0, 40), !t || teams().some((x2) => norm(x2) === norm(t)) ? !1 : (settings.teams = teams().concat([t]), saveSettings(), scan(!0), !0);
  }
  function removeTeam(i2) {
    settings.teams = teams().filter((x2, k) => k !== i2), saveSettings(), scan(!0);
  }
  function upcomingMatches() {
    return upcoming;
  }
  function scan(force) {
    if (scanning || !cat.epg || !teams().length) {
      teams().length || (upcoming = []);
      return;
    }
    if (!force && Date.now() - lastScan < 30 * 6e4) return;
    scanning = !0, lastScan = Date.now();
    let words = teams().map((t) => ({ t, n: norm(t) })), list = channelsIn(ALL).filter((c) => cat.epg.map && cat.epg.map[c.id]), a = Date.now() - 2 * 36e5, b = Date.now() + 24 * 36e5, found = {}, i2 = 0;
    (function step() {
      let end = Math.min(list.length, i2 + 300);
      for (; i2 < end; i2++) {
        let c = list[i2], ps = progsBetween(cat.epg, c.id, a, b);
        for (let k = 0; k < ps.length; k++) {
          let p = ps[k], tn = p._n || (p._n = " " + norm(p[2]) + " ");
          for (let w = 0; w < words.length; w++) {
            if (tn.indexOf(" " + words[w].n + " ") < 0 && tn.indexOf(" " + words[w].n) < 0) continue;
            let key = p[0] + "|" + norm(p[2]);
            (found[key] || (found[key] = { key, start: p[0], end: p[1], title: p[2], team: words[w].t, chans: [] })).chans.push(c);
            break;
          }
        }
      }
      if (i2 < list.length) return setTimeout(step, 30);
      upcoming = Object.keys(found).map((k) => found[k]).filter((m) => m.end > Date.now()).sort((x2, y) => x2.start - y.start).slice(0, 40), upcoming.forEach((m) => m.chans.sort((x2, y) => (isFav(y.id) ? 2 : 0) + (/hd|fhd|4k/i.test(y.name) ? 1 : 0) - ((isFav(x2.id) ? 2 : 0) + (/hd|fhd|4k/i.test(x2.name) ? 1 : 0)))), scanning = !1;
    })();
  }
  function startSports(cb) {
    onAlert = cb, setInterval(() => {
      scan(!1);
      let now = Date.now(), done = ls.get("sportsSeen", {});
      upcoming.forEach((m) => {
        done[m.key] || m.start - now > 6e4 || now - m.start > 10 * 6e4 || (done[m.key] = now, onAlert && onAlert(m));
      }), Object.keys(done).forEach((k) => {
        now - done[k] > 2 * 864e5 && delete done[k];
      }), ls.set("sportsSeen", done);
    }, 3e4), cat.epgReady && cat.epgReady.then(() => scan(!0));
  }

  // src/js/neweps.js
  var EVERY = 12 * 36e5, running = !1;
  function seen2() {
    return state.epSeen || (state.epSeen = {});
  }
  function fresh() {
    return state.newEps || (state.newEps = {});
  }
  function followedShows(max2) {
    let out = [], ids = {}, add = (s) => {
      s && s.eps && !ids[s.id] && (ids[s.id] = 1, out.push(s));
    };
    return Object.keys(state.progress).map((id) => Object.assign({ id }, state.progress[id])).filter((p) => p.kind === "ep").sort((a, b) => b.t - a.t).forEach((p) => add(p.sid ? cat.byId[p.sid] : cat.epById[p.id] && cat.epById[p.id].show)), state.myList.forEach((id) => {
      let x2 = cat.byId[id];
      x2 && x2.eps && add(x2);
    }), out.slice(0, max2 || 20);
  }
  function newCount(show) {
    let n = show && fresh()[show.id];
    return n ? n.n : 0;
  }
  function newEpisodeShows() {
    let f = fresh();
    return Object.keys(f).map((id) => cat.byId[id]).filter(Boolean).sort((a, b) => f[b.id].t - f[a.id].t);
  }
  function markSeen(show) {
    !show || !show.eps || !show.eps.length || (seen2()[show.id] = show.eps.length, fresh()[show.id] && delete fresh()[show.id], saveState());
  }
  function note(show) {
    let s = seen2(), n = show.eps.length;
    return s[show.id] == null ? (s[show.id] = n, !1) : n > s[show.id] ? (fresh()[show.id] = { n: n - s[show.id], t: Date.now() }, !0) : !1;
  }
  async function checkNewEpisodes(force) {
    if (running || !cat.data || !cat.pl) return 0;
    let last2 = state.newEpsAt || 0;
    if (!force && Date.now() - last2 < EVERY) return 0;
    running = !0;
    let found = 0, changed = !1;
    try {
      let lg = parseLogin(cat.pl.url), shows = followedShows(15);
      for (let i2 = 0; i2 < shows.length; i2++) {
        let sh = shows[i2];
        if (sh.xid && lg) {
          try {
            let before = sh.eps.length;
            await loadSeriesEpisodes(lg, sh), sh.eps.forEach((e) => cat.epById[e.id] = { show: sh, ep: e }), sh.eps.length !== before && (changed = !0);
          } catch (e) {
            continue;
          }
          await new Promise((r) => setTimeout(r, 1e3));
        }
        note(sh) && found++;
      }
      state.newEpsAt = Date.now(), saveState(!0), changed && idb.set("pl." + cat.pl.id, cat.data), found && toast(found === 1 ? "A series you watch has new episodes" : found + " series you watch have new episodes", "bell", 5e3);
    } finally {
      running = !1;
    }
    return found;
  }
  function startNewEpisodeChecks() {
    setTimeout(() => checkNewEpisodes(!1), 45e3), setInterval(() => checkNewEpisodes(!1), 36e5);
  }

  // src/js/soundfx.js
  var SOUND = [
    ["off", "Original", "As the film was mixed"],
    ["voice", "Clear voice", "Louder dialogue, softer music and effects"],
    ["night", "Night", "Quiet explosions, clear whispers: for late evenings"],
    ["loud", "Louder", "Up to twice as loud, without distortion"],
    ["bass", "Bass boost", "More low end for music and action"],
    ["wide", "Cinema", "Wider stereo and a little more bass"]
  ], VOICE = [[1, "A little"], [2, "Medium"], [3, "Strong"]], SYNC = [-200, -100, 0, 100, 200, 300, 400], AC = typeof window < "u" && (window.AudioContext || window.webkitAudioContext), ctx = null;
  function fxSupported() {
    return !!AC;
  }
  function fxMode() {
    return settings.soundMode || "off";
  }
  function fxWanted() {
    return !!AC && (fxMode() !== "off" || !!settings.audioDelay) && !ls.get("fxBroken", 0);
  }
  function hostOf2(u) {
    let m = /^(https?:\/\/[^\/?#]+)/i.exec(u || "");
    return m ? m[1].toLowerCase() : "";
  }
  function noCors(u) {
    return (ls.get("noCors", []) || []).indexOf(hostOf2(u)) >= 0;
  }
  function markNoCors(u) {
    let h = hostOf2(u);
    if (!h) return;
    let l = (ls.get("noCors", []) || []).filter((x2) => x2 !== h);
    l.unshift(h), ls.set("noCors", l.slice(0, 40));
  }
  function sameOrigin(u) {
    return !/^https?:/i.test(u) || hostOf2(u) === hostOf2(location.href);
  }
  function node(kind, o) {
    let n = kind === "eq" ? ctx.createBiquadFilter() : kind === "gain" ? ctx.createGain() : kind === "comp" ? ctx.createDynamicsCompressor() : kind === "delay" ? ctx.createDelay(1) : ctx.createAnalyser();
    return Object.keys(o || {}).forEach((k) => {
      n[k] instanceof AudioParam ? n[k].value = o[k] : n[k] = o[k];
    }), n;
  }
  function attach(v) {
    if (!AC) return null;
    if (v._fx) return v._fx;
    try {
      ctx || (ctx = new AC());
      let src = ctx.createMediaElementSource(v), down = node("gain", { channelCount: 2, channelCountMode: "explicit", channelInterpretation: "speakers" }), split = ctx.createChannelSplitter(2), merge = ctx.createChannelMerger(2), ll = node("gain"), rl = node("gain"), lr = node("gain"), rr = node("gain"), low = node("eq", { type: "lowshelf", frequency: 150 }), mid = node("eq", { type: "peaking", frequency: 1e3, Q: 0.9 }), pres = node("eq", { type: "peaking", frequency: 2800, Q: 1 }), high = node("eq", { type: "highshelf", frequency: 8e3 }), comp = node("comp", { threshold: 0, ratio: 1, knee: 12, attack: 5e-3, release: 0.25 }), vol = node("gain"), lim = node("comp", { threshold: -1, knee: 0, ratio: 20, attack: 1e-3, release: 0.1 }), delay = node("delay"), an = node("an", { fftSize: 1024 });
      return src.connect(down), down.connect(split), split.connect(ll, 0), split.connect(rl, 1), split.connect(lr, 0), split.connect(rr, 1), ll.connect(merge, 0, 0), rl.connect(merge, 0, 0), lr.connect(merge, 0, 1), rr.connect(merge, 0, 1), merge.connect(low), low.connect(mid), mid.connect(pres), pres.connect(high), high.connect(comp), comp.connect(vol), vol.connect(lim), lim.connect(delay), delay.connect(ctx.destination), delay.connect(an), v._fx = { src, ll, rl, lr, rr, low, mid, pres, high, comp, vol, lim, delay, an, buf: new Float32Array(1024) }, apply(v), v._fx;
    } catch (e) {
      return null;
    }
  }
  function params(mode, k) {
    let P2 = { m: 1, s: 1, low: 0, lowF: 150, mid: 0, pres: 0, high: 0, th: 0, ratio: 1, vol: 1 };
    return mode === "voice" ? (k = k || 2, Object.assign(P2, { m: [1.25, 1.45, 1.7][k - 1], s: [0.75, 0.55, 0.38][k - 1], low: [-2, -4, -6][k - 1], mid: 1.5, pres: [3, 5, 7][k - 1], th: -26, ratio: 3, vol: [0.95, 0.95, 0.9][k - 1] })) : mode === "night" ? Object.assign(P2, { m: 1.15, s: 0.85, low: -3, pres: 3, th: -42, ratio: 8, vol: 2.4 }) : mode === "loud" ? Object.assign(P2, { th: -20, ratio: 4, vol: 2, pres: 1 }) : mode === "bass" ? Object.assign(P2, { low: 8, lowF: 120, vol: 0.8 }) : mode === "wide" ? Object.assign(P2, { m: 1, s: 1.5, low: 3, high: 2, vol: 0.85 }) : P2;
  }
  function apply(v) {
    let f = v && v._fx;
    if (!f) return;
    let p = params(fxMode(), +settings.voiceLvl || 2), t = ctx.currentTime, set2 = (a2, x2) => {
      try {
        a2.setTargetAtTime(x2, t, 0.08);
      } catch (e) {
        a2.value = x2;
      }
    }, a = (p.m + p.s) / 2, b = (p.m - p.s) / 2;
    set2(f.ll.gain, a), set2(f.rr.gain, a), set2(f.rl.gain, b), set2(f.lr.gain, b), set2(f.low.gain, p.low), f.low.frequency.value = p.lowF, set2(f.mid.gain, p.mid), set2(f.pres.gain, p.pres), set2(f.high.gain, p.high), f.comp.threshold.value = p.th, f.comp.ratio.value = p.ratio, set2(f.vol.gain, p.vol), set2(f.delay.delayTime, Math.max(0, +settings.audioDelay || 0) / 1e3), ctx.state === "suspended" && ctx.resume().catch(() => {
    });
  }
  function resume() {
    ctx && ctx.state === "suspended" && ctx.resume().catch(() => {
    });
  }
  function silent(v) {
    let f = v && v._fx;
    if (!f) return !1;
    try {
      f.an.getFloatTimeDomainData(f.buf);
      for (let i2 = 0; i2 < f.buf.length; i2++) if (f.buf[i2] !== 0) return !1;
      return !0;
    } catch (e) {
      return !1;
    }
  }

  // src/js/trick.js
  var W = 240, H = 135, MAX = 120, KEEP = 6, job = null;
  function direct(url) {
    let low = String(url || "").toLowerCase().split("?")[0];
    return /^https?:|^blob:|^file:|^\//.test(url || "") && !/\.(m3u8|ts)$/.test(low) && !/\/live\//.test(low);
  }
  function order(n) {
    let out = [], seen3 = new Uint8Array(n);
    for (let step = n; step >= 1; step = Math.floor(step / 2)) {
      for (let i2 = 0; i2 < n; i2 += step) seen3[i2] || (seen3[i2] = 1, out.push(i2));
      if (step === 1) break;
    }
    return out;
  }
  function prepare(id, url) {
    if (!(!id || !direct(url) || ls.get("trickOff", 0))) {
      if (job && job.id === id) {
        job.paused && go(job);
        return;
      }
      stop2(!0), job = { id, url, thumbs: [], dur: 0, done: !1, paused: !1, cors: !noCors(url), tries: 0 }, load(job);
    }
  }
  async function load(j) {
    try {
      let saved = await idb.get("trick:" + j.id);
      if (j !== job) return;
      if (saved && saved.list && saved.list.length && (j.dur = saved.dur, j.thumbs = saved.list.map((x2) => {
        let im = new Image();
        return im.src = x2[1], { t: x2[0], c: im };
      }), j.saved = !0, saved.done)) {
        j.done = !0;
        return;
      }
    } catch (e) {
    }
    go(j);
  }
  function open2(j) {
    let v = document.createElement("video");
    return v.muted = !0, v.preload = "auto", v.setAttribute("playsinline", ""), v.style.cssText = "position:absolute;left:-4000px;top:0;width:" + W + "px;height:" + H + "px;opacity:0;pointer-events:none", j.cors && (v.crossOrigin = "anonymous"), v.src = j.url, document.body.appendChild(v), j.v = v, v;
  }
  function once(v, ev, ms) {
    return new Promise((res) => {
      let t, done = (ok) => {
        clearTimeout(t), v.removeEventListener(ev, a), v.removeEventListener("error", b), res(ok);
      }, a = () => done(!0), b = () => done(!1);
      v.addEventListener(ev, a), v.addEventListener("error", b), t = setTimeout(() => done(!1), ms);
    });
  }
  function dark(c) {
    try {
      let d = c.getContext("2d").getImageData(0, 0, W, H).data, s = 0;
      for (let i2 = 0; i2 < d.length; i2 += 64) s += d[i2] + d[i2 + 1] + d[i2 + 2];
      return s / (d.length / 64) < 12;
    } catch (e) {
      return !1;
    }
  }
  async function go(j) {
    if (j.paused = !1, j.running || j.done) return;
    j.running = !0;
    let v = open2(j), ok = await once(v, "loadedmetadata", 15e3);
    if (j !== job || j.paused) return release(j);
    if (!ok && j.cors) {
      release(j), markNoCors(j.url), j.cors = !1, j.running = !0;
      let v2 = open2(j);
      if (ok = await once(v2, "loadedmetadata", 15e3), j !== job || j.paused) return release(j);
    }
    let vv = j.v, dur = isFinite(vv.duration) ? vv.duration : 0;
    if (!ok || !dur || isTizen && !j.cors)
      return j.done = !0, release(j);
    j.dur = dur;
    let n = Math.min(MAX, Math.max(20, Math.floor(dur / 30))), have = new Set(j.thumbs.map((x2) => Math.round(x2.t))), blacks = 0, made = 0;
    for (let i2 of order(n)) {
      if (j !== job || j.paused) return release(j);
      let t = Math.min(dur - 2, (i2 + 0.5) * (dur / n));
      if (have.has(Math.round(t))) continue;
      if (vv.currentTime = t, !await once(vv, "seeked", 12e3)) {
        if (++j.tries > 6) break;
        continue;
      }
      if (j !== job || j.paused) return release(j);
      await new Promise((r) => setTimeout(r, 60));
      let c = document.createElement("canvas");
      c.width = W, c.height = H;
      try {
        c.getContext("2d").drawImage(vv, 0, 0, W, H);
      } catch (e) {
        break;
      }
      if (j.cors && made < 4 && dark(c)) {
        if (++blacks >= 3 && made === 0) {
          ls.set("trickOff", isTizen ? 1 : 0);
          break;
        }
        continue;
      }
      made++, j.thumbs.push({ t, c }), j.thumbs.sort((a, b) => a.t - b.t), j.cors && made % 10 === 0 && save(j);
    }
    j.done = !0, j.cors && save(j), release(j);
  }
  function release(j) {
    j.running = !1;
    let v = j.v;
    if (j.v = null, !!v) {
      try {
        v.pause(), v.removeAttribute("src"), v.load();
      } catch (e) {
      }
      v.parentNode && v.parentNode.removeChild(v);
    }
  }
  async function save(j) {
    try {
      let list = j.thumbs.map((x2) => [Math.round(x2.t * 10) / 10, x2.c.toDataURL ? x2.c.toDataURL("image/jpeg", 0.6) : x2.c.src]);
      await idb.set("trick:" + j.id, { dur: j.dur, done: j.done, list });
      let keep = (ls.get("trickIds", []) || []).filter((x2) => x2 !== j.id);
      keep.unshift(j.id), keep.slice(KEEP).forEach((id) => idb.set("trick:" + id, null).catch(() => {
      })), ls.set("trickIds", keep.slice(0, KEEP));
    } catch (e) {
    }
  }
  function pause() {
    job && (job.paused = !0, release(job));
  }
  function stop2(forget) {
    job && (job.paused = !0, release(job), forget && (job = null));
  }
  function at(id, t) {
    if (!job || job.id !== id || !job.thumbs.length) return null;
    let a = job.thumbs, lo = 0, hi = a.length - 1;
    for (; lo < hi; ) {
      let m = lo + hi >> 1;
      a[m].t < t ? lo = m + 1 : hi = m;
    }
    let best = a[lo];
    return lo > 0 && Math.abs(a[lo - 1].t - t) < Math.abs(best.t - t) && (best = a[lo - 1]), job.dur && Math.abs(best.t - t) > job.dur / 12 ? null : best.c;
  }
  function count(id) {
    return job && job.id === id ? job.thumbs.length : 0;
  }

  // src/js/favs.js
  async function favMenu(ch) {
    let lists = favLists();
    if (!lists.length && !inList(null, ch.id))
      return toggleInList(null, ch.id), toast("Added to Favourites \xB7 red again for more lists", "heart"), !0;
    let opts = [{ label: "Favourites", value: "" }].concat(lists.map((l) => ({ label: l.name, value: l.id })));
    opts.forEach((o) => {
      o.on = inList(o.value || null, ch.id), o.sub = o.on ? "In this list \xB7 OK to remove" : "OK to add";
    }), opts.push({ label: "+ New list\u2026", sub: "For example Sport, Kids or News", value: "#new" }), opts.push({ label: "Hide this channel", sub: "Unhide it in Settings \u2192 Hidden channels", value: "#hide" });
    let v = await dialog({ title: "Lists for " + ch.name, options: opts });
    if (v == null) return !1;
    if (v === "#new") return newList(ch);
    if (v === "#hide")
      return toggleHiddenCh(ch.id), toast(ch.name + " is hidden", "eye"), !0;
    let on2 = toggleInList(v || null, ch.id), name = v ? lists.filter((l) => l.id === v)[0].name : "Favourites";
    return toast((on2 ? "Added to " : "Removed from ") + name, "heart"), !0;
  }
  async function newList(ch) {
    let name = await promptText("New favourite list", "", "Create");
    if (name == null) return !1;
    if (!cleanListName(name))
      return toast("Pick a different name"), !1;
    let l = addFavList(name);
    return ch && toggleInList(l.id, ch.id), toast("Created " + l.name + (ch ? " with " + ch.name : ""), "heart"), !0;
  }

  // src/js/folderui.js
  var FOLDER_COLORS = [
    ["", "No colour"],
    ["#FFB547", "Amber"],
    ["#FF6B6B", "Red"],
    ["#FF8FC8", "Pink"],
    ["#B48CFF", "Purple"],
    ["#4FB3FF", "Blue"],
    ["#3FD9D0", "Teal"],
    ["#5FD39B", "Green"],
    ["#E8E8E8", "White"]
  ], FOLDER_ICONS = [
    ["", "Automatic"],
    ["folder", "Folder"],
    ["ball", "Sport"],
    ["news", "News"],
    ["movies", "Movies"],
    ["series", "Series"],
    ["kids", "Kids"],
    ["music", "Music"],
    ["leaf", "Nature & docs"],
    ["globe", "World"],
    ["moon", "Religion"],
    ["hd", "HD / 4K"],
    ["star", "Star"],
    ["heart", "Heart"],
    ["bolt", "Action"]
  ], AUTO = [
    [/sport|futboll|football|soccer|arena|eurosport|bein|\bnba\b|\bnfl\b|tennis|golf|\bf1\b|formula|ufc|boxing|liga|league|super ?sport|dazn|match/i, "ball"],
    [/news|lajm|info|cnn|bbc news|al ?jazeera|sky news|euronews/i, "news"],
    [/kids|kid'?s|kinder|femij|fëmij|cartoon|junior|disney|nick|baby|anim/i, "kids"],
    [/music|muzik|muzikë|mtv|hits|radio|clubbing|concert/i, "music"],
    [/docu|dokument|nature|natyr|discovery|nat ?geo|history|planet|wild/i, "leaf"],
    [/movie|film|cinema|kino|vod|box ?office/i, "movies"],
    [/series|seriale|dizi|show/i, "series"],
    [/relig|islam|quran|kuran|church|christ|fe\b|iman/i, "moon"],
    [/\b(4k|uhd|fhd|hd|hevc|h265)\b/i, "hd"]
  ];
  function meta(g) {
    return (state.folderMeta || {})[g] || {};
  }
  function setFolderMeta(g, patch) {
    let all2 = state.folderMeta || (state.folderMeta = {}), m = Object.assign({}, all2[g] || {}, patch);
    Object.keys(m).forEach((k) => {
      (m[k] === "" || m[k] == null || m[k] === !1) && delete m[k];
    }), Object.keys(m).length ? all2[g] = m : delete all2[g], saveState(!0);
  }
  function isPinned(g) {
    return !!meta(g).pin;
  }
  function folderColor(g) {
    return meta(g).color || "";
  }
  var special = (g) => g === FAV || g === RECENT || g === ALL || typeof g == "string" && g.indexOf(LIST_PREFIX) === 0;
  function folderParts(g) {
    let m = meta(g);
    if (m.name) return { code: "", name: m.name };
    if (special(g) || !settings.folderTidy) return { code: "", name: g };
    let r = /^[\s\[\(|▎┃#*]*([A-Za-z0-9]{2,4})\s*[\]\)|:▎┃\-–»]+\s*(.+)$/.exec(g);
    return r && r[2].trim().length > 1 ? { code: r[1].toUpperCase(), name: r[2].trim() } : { code: "", name: g };
  }
  function folderName(g) {
    return folderParts(g).name;
  }
  function folderIcon(g) {
    if (g === FAV) return "heartf";
    if (g === RECENT) return "clock";
    if (g === ALL) return "list";
    if (typeof g == "string" && g.indexOf(LIST_PREFIX) === 0) return "star";
    let m = meta(g);
    if (m.icon) return m.icon;
    if (settings.folderIcons === "off") return "";
    for (let i2 = 0; i2 < AUTO.length; i2++) if (AUTO[i2][0].test(g)) return AUTO[i2][1];
    return settings.folderIcons === "all" ? "folder" : "";
  }
  function folderRowH() {
    let t = settings.textSize === "xl" ? 2 : settings.textSize === "l" ? 1 : 0;
    return (settings.folderLines !== 1 ? [74, 84, 96] : [60, 66, 74])[t];
  }
  function folderRow(g, i2, st, o) {
    o = o || {};
    let h = folderRowH() - 6, p = folderParts(g), col = folderColor(g), icon = folderIcon(g), two = settings.folderLines !== 1;
    return '<div class="cat fr' + (o.sel ? " sel" : "") + (two ? " two" : "") + (col ? " tinted" : "") + '" data-f data-vi="' + i2 + '" style="' + st + "height:" + h + "px" + (col ? ";--fc:" + col : "") + '">' + (col ? '<i class="fc-bar"></i>' : "") + (icon ? '<span class="fi">' + ic(icon, 24) + "</span>" : "") + '<span class="fn">' + (p.code ? '<b class="fcode">' + esc(p.code) + "</b>" : "") + esc(p.name) + "</span>" + (isPinned(g) ? '<span class="fpin">' + ic("pin", 18) + "</span>" : "") + (settings.folderCounts === 0 ? "" : '<span class="n">' + fmtNum(groupCount(g)) + "</span>") + "</div>";
  }
  async function folderMenu(g) {
    if (special(g))
      return toast("This folder is built in. Pick one of your provider\u2019s folders."), !1;
    let m = meta(g), v = await dialog({
      title: folderName(g),
      text: g !== folderName(g) ? "Provider name: " + g : "",
      options: [
        { label: "Rename", sub: m.name ? "Now \u201C" + m.name + "\u201D" : "Give it a shorter or clearer name", value: "name" },
        { label: "Colour", sub: m.color ? FOLDER_COLORS.filter((c) => c[0] === m.color).map((c) => c[1])[0] : "Mark it so it stands out", value: "color" },
        { label: "Icon", sub: m.icon ? FOLDER_ICONS.filter((c) => c[0] === m.icon).map((c) => c[1])[0] : "Automatic", value: "icon" },
        { label: m.pin ? "Unpin from the top" : "Pin to the top", sub: m.pin ? "Goes back to its normal place" : "Always shown right after your favourites", value: "pin" },
        { label: "Hide this folder", sub: "Show it again with BLUE \u2192 Choose folders", value: "hide" },
        m.name || m.color || m.icon || m.pin ? { label: "Reset this folder", sub: "Original name, no colour or pin", value: "reset" } : null
      ].filter(Boolean)
    });
    if (!v) return !1;
    if (v === "name") {
      let n = await promptText("Rename folder", m.name || folderName(g), "Save");
      return n == null ? !1 : (setFolderMeta(g, { name: n === g ? "" : n.slice(0, 40) }), toast("Renamed to " + (n || g), "edit"), !0);
    }
    if (v === "color") {
      let c = await dialog({
        title: "Colour for " + folderName(g),
        cls: "dlg-wide",
        html: '<div class="swatches">' + FOLDER_COLORS.map((c2, k) => '<span class="sw' + ((m.color || "") === c2[0] ? " on" : "") + '" data-f data-sw="' + k + '" style="--c:' + (c2[0] || "transparent") + '"><i></i><b>' + c2[1] + "</b></span>").join("") + "</div>",
        onSelect(el2, close) {
          el2.hasAttribute("data-sw") && close(FOLDER_COLORS[+el2.getAttribute("data-sw")][0] || "#none");
        }
      });
      return c == null ? !1 : (setFolderMeta(g, { color: c === "#none" ? "" : c }), !0);
    }
    if (v === "icon") {
      let c = await dialog({
        title: "Icon for " + folderName(g),
        cls: "dlg-wide",
        html: '<div class="swatches icons">' + FOLDER_ICONS.map((c2, k) => '<span class="sw' + ((m.icon || "") === c2[0] ? " on" : "") + '" data-f data-sw="' + k + '">' + (c2[0] ? ic(c2[0], 34) : '<span style="font-size:22px;font-weight:700">A</span>') + "<b>" + c2[1] + "</b></span>").join("") + "</div>",
        onSelect(el2, close) {
          el2.hasAttribute("data-sw") && close(FOLDER_ICONS[+el2.getAttribute("data-sw")][0] || "#auto");
        }
      });
      return c == null ? !1 : (setFolderMeta(g, { icon: c === "#auto" ? "" : c }), !0);
    }
    if (v === "pin")
      return setFolderMeta(g, { pin: m.pin ? "" : Date.now() }), toast(m.pin ? "Unpinned" : "Pinned to the top", "pin"), !0;
    if (v === "hide") {
      let h = state.hiddenGroups || (state.hiddenGroups = []);
      return h.indexOf(g) < 0 && h.push(g), saveState(!0), toast(folderName(g) + " is hidden", "eye"), !0;
    }
    return v === "reset" ? (setFolderMeta(g, { name: "", color: "", icon: "", pin: "" }), !0) : !1;
  }

  // src/js/sounds.js
  var SOUNDS = [
    ["off", "Off"],
    ["white", "White noise"],
    ["pink", "Pink noise"],
    ["brown", "Dark noise", "Deep, soft rumble"],
    ["rain", "Rain"],
    ["storm", "Thunderstorm"],
    ["forest", "Forest rain"],
    ["ocean", "Ocean waves"],
    ["wind", "Wind"],
    ["stream", "Stream", "Running water"],
    ["fire", "Fireplace", "Crackling logs"]
  ], SOUND_VOL = [["low", "Quiet"], ["mid", "Medium"], ["high", "Loud"]], SOUND_OFF = [[0, "Never"], [30, "30 min"], [60, "1 hour"], [120, "2 hours"]], VOL = { low: 0.4, mid: 0.7, high: 1 }, FADE = 2.5;
  function startSound(kind, vol) {
    if (!kind || kind === "off") return null;
    let target = VOL[vol || settings.ssSoundVol] || 0.7, src = "sounds/" + kind + ".mp3", a = [new Audio(src), new Audio(src)], cur2 = 0, dead = !1, master = 0;
    a.forEach((x2) => {
      x2.preload = "auto", x2.volume = 0, x2.loop = !1, track(x2);
    });
    function play(x2) {
      x2.currentTime = 0;
      let p = x2.play();
      p && p.catch && p.catch(() => {
      });
    }
    play(a[0]);
    let t = setInterval(() => {
      if (dead) return;
      master = Math.min(1, master + 0.04);
      let g = target * master, A = a[cur2], B = a[1 - cur2], d = A.duration;
      try {
        if (d && isFinite(d) && d > FADE * 3)
          if (d - A.currentTime < FADE && B.paused && play(B), B.paused)
            A.volume = g;
          else {
            let x2 = Math.min(1, B.currentTime / FADE);
            A.volume = g * (1 - x2), B.volume = g * x2, (x2 >= 1 || A.ended) && (A.pause(), cur2 = 1 - cur2);
          }
        else
          A.volume = g, A.ended && play(A);
      } catch (e) {
      }
    }, 100);
    return {
      kind,
      stop() {
        if (dead) return;
        dead = !0, clearInterval(t), a.forEach(untrack);
        let v = 1, f = setInterval(() => {
          v -= 0.15, a.forEach((x2) => {
            try {
              x2.volume = Math.max(0, x2.volume * Math.max(0, v));
            } catch (e) {
            }
          }), v <= 0 && (clearInterval(f), a.forEach((x2) => {
            x2.pause(), x2.removeAttribute("src");
            try {
              x2.load();
            } catch (e) {
            }
          }));
        }, 80);
      }
    };
  }
  var cur = null, offT = 0, sampleT = 0;
  function sampleSound(kind) {
    playBackground(kind), sampleT = setTimeout(stopBackground, 6e3);
  }
  function playBackground(kind) {
    stopBackground(), cur = startSound(kind || settings.ssSound);
    let mins = +settings.ssSoundOff || 0;
    return cur && mins && (offT = setTimeout(stopBackground, mins * 6e4)), !!cur;
  }
  function stopBackground() {
    clearTimeout(offT), clearTimeout(sampleT), cur && cur.stop(), cur = null;
  }

  // src/js/ss-fire.js
  var W2 = 200, H2 = 110, PAL2 = [[7, 7, 7], [31, 7, 7], [47, 15, 7], [71, 15, 7], [87, 23, 7], [103, 31, 7], [119, 31, 7], [143, 39, 7], [159, 47, 7], [175, 63, 7], [191, 71, 7], [199, 71, 7], [223, 79, 7], [223, 87, 7], [223, 87, 7], [215, 95, 7], [215, 95, 7], [215, 103, 15], [207, 111, 15], [207, 119, 15], [207, 127, 15], [207, 135, 23], [199, 135, 23], [199, 143, 23], [199, 151, 31], [191, 159, 31], [191, 159, 31], [191, 167, 39], [191, 167, 39], [191, 175, 47], [183, 175, 47], [183, 183, 47], [183, 183, 55], [207, 207, 111], [223, 223, 159], [239, 239, 199], [255, 255, 255]], LOGS = '<svg class="ss-logs" viewBox="0 0 1920 260" preserveAspectRatio="none"><defs><linearGradient id="lg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4a2a17"/><stop offset="1" stop-color="#1c0f08"/></linearGradient><radialGradient id="em" cx=".5" cy=".3" r=".6"><stop offset="0" stop-color="#ff8a2a" stop-opacity=".9"/><stop offset="1" stop-color="#ff3d00" stop-opacity="0"/></radialGradient></defs><ellipse cx="960" cy="150" rx="620" ry="70" fill="url(#em)"/><g transform="rotate(-7 760 170)"><rect x="380" y="130" width="760" height="78" rx="39" fill="url(#lg)"/><ellipse cx="1120" cy="169" rx="30" ry="39" fill="#7a4a2a"/><ellipse cx="1120" cy="169" rx="18" ry="24" fill="#a8693c"/></g><g transform="rotate(8 1160 180)"><rect x="800" y="140" width="760" height="82" rx="41" fill="url(#lg)"/><ellipse cx="820" cy="181" rx="32" ry="41" fill="#7a4a2a"/><ellipse cx="820" cy="181" rx="19" ry="25" fill="#a8693c"/></g><rect x="0" y="215" width="1920" height="45" fill="#0d0705"/></svg>';
  function fireplace(box, opts) {
    box.innerHTML = '<div class="ss-fire"><div class="ss-fire-glow"></div><canvas width="' + W2 + '" height="' + H2 + '"></canvas>' + LOGS + "</div>";
    let cv = box.querySelector("canvas"), cx = cv.getContext("2d"), img2 = cx.createImageData(W2, H2), px = new Uint8Array(W2 * H2);
    for (let x2 = 0; x2 < W2; x2++) px[(H2 - 1) * W2 + x2] = 36;
    let raf = 0, last2 = 0, dead = !1, t = 0;
    function step() {
      t++;
      for (let x2 = 0; x2 < W2; x2++) {
        let edge = Math.min(x2, W2 - 1 - x2) / (W2 * 0.18);
        px[(H2 - 1) * W2 + x2] = edge < 1 ? Math.floor(36 * Math.max(0, edge) * (0.7 + Math.random() * 0.3)) : Math.random() < 0.03 ? 30 : 36;
      }
      for (let x2 = 0; x2 < W2; x2++)
        for (let y = 1; y < H2; y++) {
          let src = y * W2 + x2, p = px[src];
          if (p === 0) {
            px[src - W2] = 0;
            continue;
          }
          let r = Math.random() * 3.2 | 0, dst = src - W2 - r + 1, v = p - (r & 1) - (Math.random() < 0.3 ? 1 : 0);
          px[dst < 0 ? 0 : dst] = v < 0 ? 0 : v;
        }
      let d = img2.data;
      for (let i2 = 0; i2 < px.length; i2++) {
        let c = PAL2[px[i2]], o = i2 * 4;
        d[o] = c[0], d[o + 1] = c[1], d[o + 2] = c[2], d[o + 3] = px[i2] === 0 ? 0 : 255;
      }
      cx.putImageData(img2, 0, 0);
    }
    function loop(ts) {
      dead || (raf = requestAnimationFrame(loop), !(ts - last2 < 45) && (last2 = ts, step()));
    }
    for (let i2 = 0; i2 < 140; i2++) step();
    raf = requestAnimationFrame(loop);
    let snd = opts && opts.sound && (!settings.ssSound || settings.ssSound === "off") ? startSound("fire") : null;
    return {
      destroy() {
        dead = !0, cancelAnimationFrame(raf), snd && snd.stop();
      }
    };
  }
  function videoScene(box, kind, opts) {
    if (window.webapis && window.webapis.avplay || window.TiviNative) return loopScene(box, kind, opts);
    box.innerHTML = '<div class="ss-vid"><video muted playsinline preload="auto"></video><video muted playsinline preload="auto"></video><div class="ss-vid-shade"></div></div>';
    let v = box.querySelectorAll("video"), src = "video/" + kind + ".mp4", cur2 = 0, dead = !1, fb = null, FADE2 = 0.3;
    function start(x2) {
      x2.currentTime = 0, x2.style.opacity = 1;
      let p = x2.play();
      p && p.catch && p.catch(() => {
      });
    }
    v.forEach((x2, i2) => {
      track(x2), x2.src = src, x2.style.opacity = i2 ? 0 : 1, x2.addEventListener("error", () => {
        dead || fb || !x2.getAttribute("src") || kind === "fire" && (fb = fireplace(box, opts));
      });
    }), start(v[0]);
    let t = setInterval(() => {
      if (dead) return;
      let A = v[cur2], B = v[1 - cur2], d = A.duration;
      if (!d || !isFinite(d)) return;
      let left = d - A.currentTime;
      if (left < FADE2 && B.paused && (start(B), B.style.opacity = 0), !B.paused) {
        let k = Math.max(0, Math.min(1, 1 - left / FADE2));
        B.style.opacity = k, (A.ended || left <= 0.05) && (A.pause(), A.style.opacity = 0, cur2 = 1 - cur2);
      }
    }, 50), snd = opts && opts.sound && (!settings.ssSound || settings.ssSound === "off") ? startSound(kind === "rain" ? "rain" : "fire") : null;
    return {
      destroy() {
        dead = !0, clearInterval(t), v.forEach((x2) => {
          untrack(x2);
          try {
            x2.pause(), x2.removeAttribute("src"), x2.load();
          } catch (e) {
          }
        }), snd && snd.stop(), fb && fb.destroy();
      }
    };
  }
  function loopScene(box, kind, opts) {
    box.innerHTML = '<div class="ss-vid"><video muted playsinline loop preload="auto"></video><div class="ss-vid-shade"></div></div>';
    let wrap = box.firstChild, x2 = track(box.querySelector("video")), src = "video/" + kind + ".mp4", dead = !1, fb = null, lastT = -1, okAt = Date.now(), fails = 0, nextTry = 0, play = () => {
      let p = x2.play();
      p && p.catch && p.catch(() => {
      });
    }, fallback = () => {
      if (fb || kind !== "fire") return;
      clearInterval(wd), untrack(x2);
      try {
        x2.pause(), x2.removeAttribute("src"), x2.load();
      } catch (e) {
      }
      let d = document.createElement("div");
      d.className = "ss-vid", wrap.parentNode && wrap.parentNode.replaceChild(d, wrap), fb = fireplace(d, opts);
    }, reload = () => {
      if (fails++, fails > 3 && kind === "fire") return fallback();
      try {
        x2.removeAttribute("src"), x2.load();
      } catch (e) {
      }
      x2.src = src, play(), okAt = Date.now(), nextTry = fails > 3 ? Date.now() + 3e4 : 0;
    };
    x2.addEventListener("error", () => {
      dead || fb || !x2.getAttribute("src") || reload();
    }), x2.addEventListener("ended", () => {
      !dead && !fb && (x2.currentTime = 0, play());
    });
    let wd = setInterval(() => {
      if (dead || fb || document.hidden || !x2.getAttribute("src")) {
        okAt = Date.now();
        return;
      }
      let t = x2.currentTime;
      if (t !== lastT) {
        lastT = t, t > 0 && (okAt = Date.now(), fails = 0);
        return;
      }
      x2.paused && Date.now() - okAt > 2500 && play(), Date.now() - okAt > 6e3 && Date.now() >= nextTry && reload();
    }, 2e3);
    x2.src = src, play();
    let snd = opts && opts.sound && (!settings.ssSound || settings.ssSound === "off") ? startSound(kind === "rain" ? "rain" : "fire") : null;
    return {
      destroy() {
        dead = !0, clearInterval(wd), untrack(x2);
        try {
          x2.pause(), x2.removeAttribute("src"), x2.load();
        } catch (e) {
        }
        snd && snd.stop(), fb && fb.destroy();
      }
    };
  }

  // src/js/ss-data.js
  function getText(url) {
    return new Promise((resolve, reject) => {
      let x2 = new XMLHttpRequest();
      x2.open("GET", url, !0), x2.timeout = 15e3, x2.onload = () => x2.status === 200 ? resolve(x2.responseText) : reject(new Error("HTTP " + x2.status)), x2.onerror = () => reject(new Error("No connection")), x2.ontimeout = () => reject(new Error("Timed out")), x2.send();
    });
  }
  var today = () => {
    let d = /* @__PURE__ */ new Date();
    return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
  }, ART_Q = ["impressionism", "landscape painting", "seascape", "still life", "portrait painting", "garden", "night painting", "snow landscape", "city painting", "flowers painting"];
  async function artList() {
    let c = ls.get("ssArt", null);
    if (c && c.day === today() && c.list && c.list.length) return c.list;
    let q = ART_Q[(Date.now() / 864e5 | 0) % ART_Q.length], page = 1 + (Date.now() / 864e5 | 0) % 5, list = ((await getJSON("https://api.artic.edu/api/v1/artworks/search?q=" + encodeURIComponent(q) + "&query[term][is_public_domain]=true&fields=id,title,artist_title,artist_display,date_display,image_id&limit=60&page=" + page)).data || []).filter((a) => a.image_id).map((a) => ({
      img: "https://www.artic.edu/iiif/2/" + a.image_id + "/full/1686,/0/default.jpg",
      small: "https://www.artic.edu/iiif/2/" + a.image_id + "/full/843,/0/default.jpg",
      title: a.title || "",
      artist: a.artist_title || (a.artist_display || "").split("\n")[0],
      date: a.date_display || ""
    }));
    if (!list.length) throw new Error("No paintings found");
    return ls.set("ssArt", { day: today(), list }), list;
  }
  var DEFAULT_CITIES = ["London", "New York", "Zurich"];
  function cities() {
    return Array.isArray(settings.ssCities) ? settings.ssCities : DEFAULT_CITIES;
  }
  async function cityWeather(place) {
    let unit = settings.ssUnit === "f" ? "&temperature_unit=fahrenheit" : "", r = await getJSON("https://api.open-meteo.com/v1/forecast?latitude=" + place.lat + "&longitude=" + place.lon + "&timezone=auto&current=temperature_2m,weather_code,is_day" + unit);
    return { name: place.name, off: r.utc_offset_seconds || 0, temp: Math.round(r.current.temperature_2m), code: r.current.weather_code, day: r.current.is_day };
  }
  async function worldData(force) {
    let key = cities().join("|") + "|" + settings.ssUnit, c = ls.get("ssWorld", null);
    if (!force && c && c.key === key && Date.now() - c.t < 30 * 6e4) return c.list;
    let places = ls.get("ssPlaces", {}), out = [];
    for (let name of cities())
      try {
        let p = places[name.toLowerCase()];
        p || (p = await findPlace(name), places[name.toLowerCase()] = p, ls.set("ssPlaces", places)), out.push(await cityWeather(p));
      } catch (e) {
        out.push({ name, err: !0 });
      }
    return ls.set("ssWorld", { key, t: Date.now(), list: out }), out;
  }
  var PRAYER_METHODS = [["off", "Off"], [13, "Diyanet", "Turkey \xB7 Balkans"], [3, "Muslim World League"], [2, "ISNA", "North America"]], P_EN = ["Fajr", "Sunrise", "Dhuhr", "Asr", "Maghrib", "Isha"], P_SQ = ["Sabahu", "Lindja", "Dreka", "Ikindia", "Akshami", "Jacia"];
  async function prayerTimes() {
    if (!settings.ssPrayer || settings.ssPrayer === "off") return null;
    let loc = await myPlace(), key = today() + "|" + settings.ssPrayer + "|" + loc.lat + "," + loc.lon, c = ls.get("ssPrayerT", null);
    if (c && c.key === key) return c.list;
    let d = /* @__PURE__ */ new Date(), t = (await getJSON("https://api.aladhan.com/v1/timings/" + d.getDate() + "-" + (d.getMonth() + 1) + "-" + d.getFullYear() + "?latitude=" + loc.lat + "&longitude=" + loc.lon + "&method=" + settings.ssPrayer)).data.timings, names = settings.lang === "sq" ? P_SQ : P_EN, list = P_EN.map((k, i2) => ({ name: names[i2], time: String(t[k]).slice(0, 5) }));
    return ls.set("ssPrayerT", { key, list }), list;
  }
  function icsDate(v, params2) {
    let m = /^(\d{4})(\d\d)(\d\d)(?:T(\d\d)(\d\d)(\d\d)?(Z)?)?/.exec(v);
    if (!m) return null;
    if (!m[4]) return { t: new Date(+m[1], +m[2] - 1, +m[3]).getTime(), allDay: !0 };
    let a = [+m[1], +m[2] - 1, +m[3], +m[4], +m[5], +(m[6] || 0)];
    return { t: m[7] ? Date.UTC.apply(null, a) : new Date(a[0], a[1], a[2], a[3], a[4], a[5]).getTime(), allDay: /VALUE=DATE(?!-)/.test(params2 || "") };
  }
  function parseIcs(text, from, to) {
    let lines = text.replace(/\r?\n[ \t]/g, "").split(/\r?\n/), out = [], ev = null;
    for (let l of lines)
      if (l === "BEGIN:VEVENT") ev = {};
      else if (l === "END:VEVENT") {
        if (ev && ev.start) {
          let step = /FREQ=DAILY/.test(ev.rrule || "") ? 864e5 : /FREQ=WEEKLY/.test(ev.rrule || "") ? 6048e5 : 0, t = ev.start.t, until = /UNTIL=(\d{8})/.exec(ev.rrule || ""), end = until ? icsDate(until[1]).t + 864e5 : 1 / 0;
          if (/FREQ=YEARLY/.test(ev.rrule || "")) {
            let d = new Date(t), n = new Date(from);
            d.setFullYear(n.getFullYear()), d.getTime() < from - 864e5 && d.setFullYear(n.getFullYear() + 1), t = d.getTime();
          } else step && t < from && (t += Math.ceil((from - t) / step) * step);
          t >= from - (ev.start.allDay ? 864e5 : 0) && t <= to && t <= end && out.push({ t, allDay: ev.start.allDay, title: ev.title || "" });
        }
        ev = null;
      } else if (ev) {
        let i2 = l.indexOf(":");
        if (i2 < 0) continue;
        let head = l.slice(0, i2), val = l.slice(i2 + 1), name = head.split(";")[0];
        name === "DTSTART" ? ev.start = icsDate(val, head) : name === "SUMMARY" ? ev.title = val.replace(/\\,/g, ",").replace(/\;/g, ";").replace(/\\n/g, " ") : name === "RRULE" && (ev.rrule = val);
      }
    return out.sort((a, b) => a.t - b.t);
  }
  async function calendarEvents() {
    if (!settings.ssIcs) return null;
    let c = ls.get("ssCal", null);
    if (c && c.url === settings.ssIcs && Date.now() - c.t < 30 * 6e4) return c.list.filter((e) => e.t > Date.now() - (e.allDay ? 864e5 : 36e5));
    let text = await getText(settings.ssIcs.replace(/^webcal:/i, "https:")), now = Date.now(), list = parseIcs(text, now, now + 7 * 864e5).slice(0, 12);
    return ls.set("ssCal", { url: settings.ssIcs, t: now, list }), list;
  }
  var NEWS = [
    ["local", "Near you \xB7 in Albanian", ""],
    ["ks", "Kosovo", "https://news.google.com/rss/search?q=Kosov%C3%AB&hl=sq&gl=AL&ceid=AL:sq"],
    ["al", "Albania", "https://news.google.com/rss?hl=sq&gl=AL&ceid=AL:sq"],
    ["mk", "North Macedonia", "https://news.google.com/rss?hl=mk&gl=MK&ceid=MK:mk"],
    ["world", "World (BBC)", "https://feeds.bbci.co.uk/news/world/rss.xml"],
    ["football", "Football (BBC)", "https://feeds.bbci.co.uk/sport/football/rss.xml"],
    ["off", "Off", ""]
  ], LEAGUES = [
    ["uefa.champions", "Champions League"],
    ["eng.1", "Premier League"],
    ["esp.1", "La Liga"],
    ["ita.1", "Serie A"],
    ["ger.1", "Bundesliga"],
    ["fra.1", "Ligue 1"],
    ["uefa.europa", "Europa League"],
    ["uefa.europa.conf", "Conference League"],
    ["tur.1", "S\xFCper Lig"]
  ], unent = (s) => s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1").replace(/&amp;/g, "&").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&#(\d+);/g, (m, n) => String.fromCharCode(+n)).replace(/<[^>]+>/g, "").trim();
  function parseRss(text) {
    let out = [], re = /<item[\s>][\s\S]*?<\/item>/gi, m;
    for (; (m = re.exec(text)) && out.length < 12; ) {
      let it = m[0], t = (it.match(/<title[^>]*>([\s\S]*?)<\/title>/i) || [])[1];
      if (!t) continue;
      let title = unent(t), src = unent((it.match(/<source[^>]*>([\s\S]*?)<\/source>/i) || [])[1] || "");
      src && title.slice(-src.length - 3) === " - " + src && (title = title.slice(0, -src.length - 3));
      let d = Date.parse(unent((it.match(/<pubDate>([\s\S]*?)<\/pubDate>/i) || [])[1] || "")) || 0;
      out.push({ title, src, t: d });
    }
    return out;
  }
  async function newsHeadlines() {
    let key = settings.dashNews || "local", n = NEWS.filter((x2) => x2[0] === key)[0];
    if (!n || key === "off") return null;
    let url = n[2];
    if (key === "local") {
      let wx2 = ls.get("ssWx", null), city = (settings.ssCity || wx2 && wx2.place || "").split(",")[0].trim();
      url = city ? "https://news.google.com/rss/search?q=" + encodeURIComponent('"' + city + '"') + "&hl=sq&gl=AL&ceid=AL:sq" : "https://news.google.com/rss?hl=sq&gl=AL&ceid=AL:sq", key += ":" + city;
    }
    let c = ls.get("dashNewsC", null);
    if (c && c.k === key && Date.now() - c.t < 20 * 6e4) return c.list;
    let list = parseRss(await getText(url));
    return key.indexOf("local:") === 0 && key !== "local:" && list.length < 6 && (list = list.concat(parseRss(await getText("https://news.google.com/rss?hl=sq&gl=AL&ceid=AL:sq")).slice(0, 8 - list.length))), ls.set("dashNewsC", { k: key, t: Date.now(), list }), list;
  }
  function espn(lg) {
    return getText("https://site.api.espn.com/apis/site/v2/sports/soccer/" + lg + "/scoreboard").then((t) => {
      let j = JSON.parse(t), name = (LEAGUES.filter((x2) => x2[0] === lg)[0] || [lg, j.leagues && j.leagues[0] && j.leagues[0].name || lg])[1];
      return (j.events || []).map((e) => {
        let c = e.competitions && e.competitions[0];
        if (!c) return null;
        let side = (h) => c.competitors.filter((x2) => x2.homeAway === h)[0] || {}, H3 = side("home"), A = side("away"), st = e.status && e.status.type || {};
        return {
          lg: name,
          t: Date.parse(e.date) || 0,
          home: H3.team && (H3.team.shortDisplayName || H3.team.displayName) || "",
          away: A.team && (A.team.shortDisplayName || A.team.displayName) || "",
          hs: H3.score,
          as: A.score,
          state: st.state || "pre",
          detail: st.shortDetail || ""
        };
      }).filter(Boolean);
    }, () => []);
  }
  async function footballScores() {
    let lgs = settings.dashLeagues || ["uefa.champions", "eng.1", "esp.1", "ita.1"];
    if (!lgs.length) return null;
    let c = ls.get("dashFootC", null), live2 = c && c.list.some((m) => m.state === "in");
    if (c && c.k === lgs.join() && Date.now() - c.t < (live2 ? 2 : 15) * 6e4) return c.list;
    let all2 = [].concat.apply([], await Promise.all(lgs.map(espn))), d0 = /* @__PURE__ */ new Date();
    d0.setHours(0, 0, 0, 0);
    let today2 = all2.filter((m) => m.t >= d0.getTime() - 6 * 36e5 && m.t < d0.getTime() + 864e5), pick2 = today2.length ? today2 : all2.filter((m) => m.state === "pre").slice(0, 10), rank = { in: 0, pre: 1, post: 2 };
    return pick2.sort((a, b) => rank[a.state] - rank[b.state] || a.t - b.t), ls.set("dashFootC", { k: lgs.join(), t: Date.now(), list: pick2.slice(0, 14) }), pick2.slice(0, 14);
  }

  // src/js/photos.js
  var MAX2 = 200, index = null;
  async function loadIndex() {
    if (index) return index;
    if (index = await idb.get("photoIdx") || null, !index) {
      let old = await idb.get("photos") || [];
      index = [];
      for (let p of old) await store(p.data, p.t, p.id);
      old.length && await idb.set("photos", []), await saveIndex();
    }
    return index;
  }
  async function saveIndex() {
    await idb.set("photoIdx", index), ls.set("photoN", index.length);
  }
  function thumb2(data) {
    return new Promise((res) => {
      let im = new Image();
      im.onload = () => {
        try {
          let s = Math.min(1, 360 / im.width, 240 / im.height), c = document.createElement("canvas");
          c.width = Math.max(1, Math.round(im.width * s)), c.height = Math.max(1, Math.round(im.height * s)), c.getContext("2d").drawImage(im, 0, 0, c.width, c.height), res({ th: c.toDataURL("image/jpeg", 0.7), w: im.width, h: im.height });
        } catch (e) {
          res({ th: data, w: im.width, h: im.height });
        }
      }, im.onerror = () => res(null), im.src = data;
    });
  }
  async function store(data, t, id) {
    let meta2 = await thumb2(data);
    return meta2 ? (id = id || Date.now().toString(36) + Math.random().toString(36).slice(2, 6), await idb.set("photo:" + id, data), index.push({ id, t: t || Date.now(), th: meta2.th, w: meta2.w, h: meta2.h, sig: data.length + ":" + data.slice(-40) }), !0) : !1;
  }
  async function addPhoto(data) {
    await loadIndex();
    let sig = data.length + ":" + data.slice(-40);
    if (index.some((p) => p.sig === sig) || !await store(data)) return index.length;
    for (; index.length > MAX2; ) {
      let o = index.shift();
      await idb.set("photo:" + o.id, null);
    }
    return await saveIndex(), index.length;
  }
  async function photoList() {
    return (await loadIndex()).slice();
  }
  async function photoData(id) {
    return idb.get("photo:" + id);
  }
  async function getPhotos() {
    return photoList();
  }
  async function removePhoto(id) {
    await loadIndex(), index = index.filter((p) => p.id !== id), await idb.set("photo:" + id, null), await saveIndex();
  }
  async function clearPhotos() {
    await loadIndex();
    for (let p of index) await idb.set("photo:" + p.id, null);
    index = [], await saveIndex();
  }
  var photoCount = () => ls.get("photoN", 0);

  // src/js/screensaver.js
  var WX_API = "https://api.open-meteo.com/v1/forecast", GEO_API = "https://geocoding-api.open-meteo.com/v1/search", IP_GEO = "https://get.geojs.io/v1/ip/geo.json", sq = () => settings.lang === "sq", DAYS2 = () => sq() ? ["E diel", "E h\xEBn\xEB", "E mart\xEB", "E m\xEBrkur\xEB", "E enjte", "E premte", "E shtun\xEB"] : ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"], MONTHS2 = () => sq() ? ["Janar", "Shkurt", "Mars", "Prill", "Maj", "Qershor", "Korrik", "Gusht", "Shtator", "Tetor", "N\xEBntor", "Dhjetor"] : ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"], WK = () => sq() ? ["H", "M", "M", "E", "P", "S", "D"] : ["M", "T", "W", "T", "F", "S", "S"];
  function cond(code) {
    let c = +code;
    return c === 0 ? ["clear", "Clear", "Kthjell\xEBt"] : c === 1 ? ["mostly", "Mostly clear", "Kryesisht kthjell\xEBt"] : c === 2 ? ["partly", "Partly cloudy", "Pjes\xEBrisht me re"] : c === 3 ? ["cloudy", "Cloudy", "Me re"] : c === 45 || c === 48 ? ["fog", "Fog", "Mjegull"] : c >= 51 && c <= 57 ? ["rain", "Drizzle", "Shi i im\xEBt"] : c >= 61 && c <= 67 || c >= 80 && c <= 82 ? ["rain", c >= 80 ? "Showers" : "Rain", c >= 80 ? "Rrebeshe" : "Shi"] : c >= 71 && c <= 77 || c === 85 || c === 86 ? ["snow", "Snow", "Bor\xEB"] : c >= 95 ? ["storm", "Thunderstorm", "Stuhi"] : ["cloudy", "Cloudy", "Me re"];
  }
  var condName = (code) => cond(code)[sq() ? 2 : 1], SUN = '<circle cx="32" cy="32" r="12" fill="#FFC53D"/><g stroke="#FFC53D" stroke-width="4" stroke-linecap="round"><path d="M32 6v7M32 51v7M6 32h7M51 32h7M13.6 13.6l5 5M45.4 45.4l5 5M13.6 50.4l5-5M45.4 18.6l5-5"/></g>', MOON = '<path d="M40 10a22 22 0 1 0 14 34A18 18 0 0 1 40 10z" fill="#E8E4FF"/>', CLOUD = (x2, y, s, c) => '<g transform="translate(' + x2 + " " + y + ") scale(" + s + ')"><path d="M18 46h28a12 12 0 0 0 0-24 16 16 0 0 0-30-4A13 13 0 0 0 18 46z" fill="' + (c || "#F2F5FA") + '"/></g>';
  function wxIcon(code, day, size) {
    let k = cond(code)[0], sz = size || 64, g;
    return k === "clear" ? g = day ? SUN : MOON : k === "mostly" || k === "partly" ? g = '<g transform="translate(-6 -6) scale(.8)">' + (day ? SUN : MOON) + "</g>" + CLOUD(8, 10, 0.78) : k === "cloudy" ? g = CLOUD(-4, -8, 0.8, "#C9D1DE") + CLOUD(4, 2, 0.85) : k === "fog" ? g = CLOUD(2, -6, 0.85, "#C9D1DE") + '<g stroke="#C9D1DE" stroke-width="4" stroke-linecap="round"><path d="M12 48h40M18 56h28"/></g>' : k === "rain" ? g = CLOUD(2, -8, 0.85) + '<g stroke="#5FB4FF" stroke-width="4" stroke-linecap="round"><path d="M22 46l-3 8M33 46l-3 8M44 46l-3 8"/></g>' : k === "snow" ? g = CLOUD(2, -8, 0.85) + '<g fill="#fff"><circle cx="21" cy="50" r="3"/><circle cx="32" cy="55" r="3"/><circle cx="43" cy="50" r="3"/></g>' : g = CLOUD(2, -8, 0.85, "#AEB6C4") + '<path d="M34 40l-8 12h7l-4 10 12-15h-7l4-7z" fill="#FFC53D"/>', '<svg width="' + sz + '" height="' + sz + '" viewBox="0 0 64 64">' + g + "</svg>";
  }
  function getJSON(url, ms) {
    return new Promise((resolve, reject) => {
      let x2 = new XMLHttpRequest();
      x2.open("GET", url, !0), x2.timeout = ms || 12e3, x2.onload = () => {
        if (x2.status !== 200) return reject(new Error("HTTP " + x2.status));
        try {
          resolve(JSON.parse(x2.responseText));
        } catch (e) {
          reject(e);
        }
      }, x2.onerror = () => reject(new Error("No connection")), x2.ontimeout = () => reject(new Error("Timed out")), x2.send();
    });
  }
  async function findPlace(name) {
    let r = await getJSON(GEO_API + "?count=1&language=" + (sq() ? "sq" : "en") + "&name=" + encodeURIComponent(name)), p = r && r.results && r.results[0];
    if (!p) throw new Error("City not found");
    return { lat: p.latitude, lon: p.longitude, name: p.name + (p.country_code ? ", " + p.country_code : ""), key: "city:" + name.toLowerCase(), t: Date.now() };
  }
  async function myPlace() {
    let key = settings.ssCity ? "city:" + settings.ssCity.toLowerCase() : "auto", c = ls.get("ssLoc", null);
    if (c && c.key === key && (key !== "auto" || Date.now() - c.t < 24 * 36e5)) return c;
    let loc;
    if (settings.ssCity) loc = await findPlace(settings.ssCity);
    else {
      let r = await getJSON(IP_GEO);
      if (!r || r.latitude == null) throw new Error("Location unknown");
      loc = { lat: +r.latitude, lon: +r.longitude, name: r.city || r.region || r.country || "", key: "auto", t: Date.now() };
    }
    return ls.set("ssLoc", loc), loc;
  }
  var wxBusy = null;
  function weather(force) {
    let c = ls.get("ssWx", null), unit = settings.ssUnit === "f" ? "f" : "c", key = (settings.ssCity || "auto") + "|" + unit;
    return !force && c && c.key === key && Date.now() - c.t < 20 * 6e4 ? Promise.resolve(c) : wxBusy || (wxBusy = (async () => {
      try {
        let loc = await myPlace(), u = WX_API + "?latitude=" + loc.lat + "&longitude=" + loc.lon + "&timezone=auto&timeformat=unixtime&forecast_days=2&current=temperature_2m,weather_code,is_day&hourly=temperature_2m,weather_code,is_day&daily=temperature_2m_max,temperature_2m_min" + (unit === "f" ? "&temperature_unit=fahrenheit" : ""), r = await getJSON(u), now = Date.now(), hours = [], ht = r.hourly && r.hourly.time || [], start = -1;
        for (let i2 = 0; i2 < ht.length; i2++) if (ht[i2] * 1e3 > now - 36e5) {
          start = i2;
          break;
        }
        for (let i2 = start; start >= 0 && i2 < ht.length && hours.length < 6; i2 += 2)
          hours.push({ t: ht[i2] * 1e3, temp: Math.round(r.hourly.temperature_2m[i2]), code: r.hourly.weather_code[i2], day: r.hourly.is_day ? r.hourly.is_day[i2] : 1 });
        let data = {
          key,
          t: now,
          unit,
          place: loc.name,
          temp: Math.round(r.current.temperature_2m),
          code: r.current.weather_code,
          day: r.current.is_day,
          hi: Math.round(r.daily.temperature_2m_max[0]),
          lo: Math.round(r.daily.temperature_2m_min[0]),
          hours
        };
        return ls.set("ssWx", data), data;
      } finally {
        wxBusy = null;
      }
    })(), wxBusy);
  }
  var el = null, inner = null, timer = null, wxT = null, style = "night", cycleN = 0, lastAct = Date.now(), wx = null, onClose = null, onKey = null, curName = null, curApi = null, extra = { prayer: null, events: null, world: null }, playing = null, pad = (n) => (n < 10 ? "0" : "") + n, deg = (v) => (v == null ? "--" : v) + "\xB0";
  function dateLine(d) {
    return DAYS2()[d.getDay()] + ", " + d.getDate() + " " + MONTHS2()[d.getMonth()];
  }
  function calendar(d) {
    let y = d.getFullYear(), m = d.getMonth(), today2 = d.getDate(), first = (new Date(y, m, 1).getDay() + 6) % 7, n = new Date(y, m + 1, 0).getDate(), h = '<div class="ss-cal-m">' + MONTHS2()[m].toUpperCase() + '</div><div class="ss-cal-g">' + WK().map((w) => "<b>" + w + "</b>").join("");
    for (let i2 = 0; i2 < first; i2++) h += "<span></span>";
    for (let i2 = 1; i2 <= n; i2++) h += "<span" + (i2 === today2 ? ' class="on"' : "") + ">" + i2 + "</span>";
    return h + "</div>";
  }
  function wxCard() {
    return wx ? '<div class="ss-card ss-wx"><div class="ss-wx-top">' + wxIcon(wx.code, wx.day, 92) + '<div class="ss-wx-t">' + deg(wx.temp) + '</div></div><div class="ss-wx-c">' + esc(condName(wx.code)) + '</div><div class="ss-wx-s">' + esc(wx.place || "") + " \xB7 H " + deg(wx.hi) + " L " + deg(wx.lo) + "</div></div>" : '<div class="ss-card ss-wx"><div class="ss-wx-none">' + (sq() ? "Moti po ngarkohet\u2026" : "Loading weather\u2026") + "</div></div>";
  }
  function prayerCard() {
    let p = extra.prayer;
    if (!p) return "";
    let now = hhmm(Date.now()), next = p.findIndex((x2) => x2.time > now);
    return next < 0 && (next = 0), '<div class="ss-card ss-pray">' + p.map((x2, i2) => "<div" + (i2 === next ? ' class="on"' : "") + "><b>" + esc(x2.name) + "</b><span>" + esc(x2.time) + "</span></div>").join("") + "</div>";
  }
  function eventsHtml() {
    let ev = (extra.events || []).filter((e) => e.t > Date.now() - (e.allDay ? 864e5 : 18e5)).slice(0, 3);
    if (!ev.length) return "";
    let d0 = /* @__PURE__ */ new Date();
    return d0.setHours(0, 0, 0, 0), '<div class="ss-events">' + ev.map((e) => {
      let days = Math.floor((e.t - d0.getTime()) / 864e5), when2 = (days <= 0 ? sq() ? "Sot" : "Today" : days === 1 ? sq() ? "Nes\xEBr" : "Tomorrow" : DAYS2()[new Date(e.t).getDay()]) + (e.allDay ? "" : " " + hhmm(e.t));
      return "<div><i></i><b>" + esc(when2) + "</b>" + esc(e.title) + "</div>";
    }).join("") + "</div>";
  }
  function nowPlaying() {
    return playing ? '<div class="ss-np"><svg width="30" height="30" viewBox="0 0 24 24"><path d="M9 18V5l12-2v13" stroke="#FFB547" stroke-width="2" fill="none"/><circle cx="6" cy="18" r="3" fill="#FFB547"/><circle cx="18" cy="16" r="3" fill="#FFB547"/></svg><span>' + esc(playing) + "</span></div>" : "";
  }
  function overlayClock(d) {
    return '<div class="ss-ov-t">' + hhmm(d.getTime()) + '</div><div class="ss-ov-d">' + esc(dateLine(d)) + (wx ? "<span>" + wxIcon(wx.code, wx.day, 40) + deg(wx.temp) + "</span>" : "") + "</div>";
  }
  var TEXT = {
    night(d) {
      return '<div class="ss-night"><div class="ss-left ss-drift"><div class="ss-time">' + hhmm(d.getTime()) + '</div><div class="ss-date">' + esc(dateLine(d)) + "</div>" + eventsHtml() + '</div><div class="ss-right ss-drift' + (extra.prayer ? " tight" : "") + '">' + wxCard() + prayerCard() + '<div class="ss-card ss-cal">' + calendar(d) + "</div></div></div>";
    },
    weather(d) {
      let k = cond(wx.code)[0];
      return '<div class="ss-weather sky-' + (wx.day ? k === "clear" || k === "mostly" ? "sun" : k === "partly" ? "part" : "grey" : "night") + '"><div class="ss-drift"><div class="ss-w-head"><div><div class="ss-w-c">' + wxIcon(wx.code, wx.day, 64) + "<span>" + esc(condName(wx.code)) + '</span></div><div class="ss-w-hl">H:' + deg(wx.hi) + " L:" + deg(wx.lo) + " \xB7 " + esc(wx.place || "") + '</div></div><div class="ss-w-time">' + hhmm(d.getTime()) + '</div></div><div class="ss-w-temp">' + deg(wx.temp) + '</div><div class="ss-w-hours">' + wx.hours.map((x2) => '<div><div class="hh">' + pad(new Date(x2.t).getHours()) + ":00</div>" + wxIcon(x2.code, x2.day, 70) + '<div class="ht">' + deg(x2.temp) + "</div></div>").join("") + "</div></div></div>";
    },
    // Dashboard: clock, weather and calendar on the left, news in the middle, football on the right.
    dash(d) {
      let ev = (extra.events || []).filter((e) => e.t > Date.now() - (e.allDay ? 864e5 : 18e5)).slice(0, 5), d0 = /* @__PURE__ */ new Date();
      d0.setHours(0, 0, 0, 0);
      let when2 = (e) => {
        let days = Math.floor((e.t - d0.getTime()) / 864e5);
        return (days <= 0 ? sq() ? "Sot" : "Today" : days === 1 ? sq() ? "Nes\xEBr" : "Tomorrow" : DAYS2()[new Date(e.t).getDay()]) + (e.allDay ? "" : " " + hhmm(e.t));
      }, news = extra.news || [], off = news.length > 6 ? Math.floor(d.getTime() / 3e4) * 3 % news.length : 0, shown = news.length > 6 ? news.slice(off).concat(news.slice(0, off)).slice(0, 6) : news, ago = (t) => {
        if (!t) return "";
        let m = Math.round((Date.now() - t) / 6e4);
        return m < 60 ? m + (sq() ? " min m\xEB par\xEB" : " min ago") : Math.round(m / 60) + (sq() ? " or\xEB m\xEB par\xEB" : " h ago");
      }, teams2 = (settings.teams || []).map((t) => t.toLowerCase()), mine = (m) => teams2.some((t) => (m.home + " " + m.away).toLowerCase().indexOf(t) >= 0), foot = extra.foot || [], score = (m) => m.state === "pre" ? '<span class="db-ko">' + hhmm(m.t) + "</span>" : '<span class="db-sc' + (m.state === "in" ? " live" : "") + '">' + esc(String(m.hs)) + " \u2013 " + esc(String(m.as)) + "</span>";
      return '<div class="ss-dash"><div class="db-col db-l"><div class="ss-time">' + hhmm(d.getTime()) + '</div><div class="ss-date">' + esc(dateLine(d)) + "</div>" + (wx ? '<div class="db-wx">' + wxIcon(wx.code, wx.day, 64) + "<b>" + deg(wx.temp) + "</b><span>" + esc(condName(wx.code)) + "<br>" + esc(wx.place || "") + " \xB7 H " + deg(wx.hi) + " L " + deg(wx.lo) + "</span></div>" : "") + '<div class="db-h">' + (sq() ? "Kalendari" : "Calendar") + "</div>" + (ev.length ? ev.map((e) => '<div class="db-ev"><b>' + esc(when2(e)) + "</b>" + esc(e.title) + "</div>").join("") : '<div class="db-none">' + (settings.ssIcs ? sq() ? "Asgj\xEB k\xEBto dit\xEB" : "Nothing in the next days" : sq() ? "Shto kalendarin nga telefoni te Cil\xEBsimet \u2192 Mbrojt\xEBsi i ekranit" : "Add your calendar from the phone in Settings \u2192 Screensaver") + "</div>") + '</div><div class="db-col db-c"><div class="db-h">' + (sq() ? "Lajme" : "News") + "</div>" + (shown.length ? shown.map((n) => '<div class="db-news"><div class="db-nt">' + esc(n.title) + '</div><div class="db-ns">' + esc([n.src, ago(n.t)].filter(Boolean).join(" \xB7 ")) + "</div></div>").join("") : '<div class="db-none">' + (settings.dashNews === "off" ? sq() ? "Lajmet jan\xEB fikur" : "News is off" : sq() ? "Po ngarkohen lajmet\u2026" : "Loading the news\u2026") + "</div>") + '</div><div class="db-col db-r"><div class="db-h">' + (sq() ? "Futboll sot" : "Football today") + "</div>" + (foot.length ? foot.map((m) => '<div class="db-m' + (mine(m) ? " mine" : "") + '"><div class="db-lg">' + esc(m.lg) + (m.state === "in" ? " \xB7 <i>" + esc(m.detail) + "</i>" : m.state === "post" ? " \xB7 " + (sq() ? "P\xEBrfundoi" : "Full time") : "") + '</div><div class="db-row"><span class="db-tm">' + esc(m.home) + "</span>" + score(m) + '<span class="db-tm r">' + esc(m.away) + "</span></div></div>").join("") : '<div class="db-none">' + (extra.foot ? sq() ? "Asnj\xEB ndeshje sot" : "No matches today" : sq() ? "Po ngarkohen rezultatet\u2026" : "Loading scores\u2026") + "</div>") + "</div></div>";
    },
    clock(d) {
      return '<div class="ss-clock ss-drift"><div class="ss-time">' + hhmm(d.getTime()) + '</div><div class="ss-date">' + esc(dateLine(d)) + (wx ? '<span class="ss-c-wx">' + wxIcon(wx.code, wx.day, 46) + deg(wx.temp) + "</span>" : "") + "</div></div>";
    },
    world(d) {
      let list = extra.world || [], all2 = [{ name: wx && wx.place || (sq() ? "K\xEBtu" : "Here"), off: -d.getTimezoneOffset() * 60, temp: wx && wx.temp, code: wx && wx.code, day: wx && wx.day, here: !0 }].concat(list.filter((c) => !c.err)).slice(0, 4), utc = d.getTime() + d.getTimezoneOffset() * 6e4, d0 = new Date(d);
      return d0.setHours(0, 0, 0, 0), '<div class="ss-world"><div class="ss-drift"><div class="ss-world-h">' + (sq() ? "Or\xEBt e bot\xEBs" : "World clocks") + '</div><div class="ss-world-g n' + all2.length + '">' + all2.map((c) => {
        let t = new Date(utc + c.off * 1e3), local = new Date(t.getFullYear(), t.getMonth(), t.getDate()).getTime(), dd = Math.round((local - d0.getTime()) / 864e5), diff = Math.round((c.off + d.getTimezoneOffset() * 60) / 3600), rel = c.here ? sq() ? "Ora jote" : "Your time" : (dd === 0 ? sq() ? "Sot" : "Today" : dd > 0 ? sq() ? "Nes\xEBr" : "Tomorrow" : sq() ? "Dje" : "Yesterday") + ", " + (diff >= 0 ? "+" : "") + diff + "h";
        return '<div class="ss-wc' + (t.getHours() < 6 || t.getHours() >= 20 ? " night" : "") + '"><div class="ss-wc-n">' + esc(c.name) + '</div><div class="ss-wc-t">' + pad(t.getHours()) + ":" + pad(t.getMinutes()) + '</div><div class="ss-wc-r">' + esc(rel) + "</div>" + (c.code != null ? '<div class="ss-wc-w">' + wxIcon(c.code, c.day, 48) + deg(c.temp) + "</div>" : "") + "</div>";
      }).join("") + "</div></div></div>";
    }
  };
  function pictureStyle(kind) {
    return function(box) {
      box.innerHTML = '<div class="ss-pic"><div class="ss-pic-l"></div><div class="ss-pic-l"></div><div class="ss-pic-shade"></div><div class="ss-ov ss-drift"></div><div class="ss-cap"></div></div>';
      let layers = box.querySelectorAll(".ss-pic-l"), ov = box.querySelector(".ss-ov"), cap = box.querySelector(".ss-cap"), list = [], idx = -1, front = 0, changeT = 0, dead = !1, every = kind === "art" ? 12e4 : (+settings.ssPhotoEvery || 20) * 1e3;
      function show() {
        if (dead || !list.length) return;
        idx = (idx + 1) % list.length;
        let it = list[idx];
        if (kind !== "art" && !it.data) {
          photoData(it.id).then((d) => {
            d ? (it.data = d, idx--, show()) : (list.splice(idx, 1), idx--, setTimeout(show, 100));
          });
          return;
        }
        let url = kind === "art" ? it.img : it.data, im = new Image();
        im.onload = () => {
          if (dead) return;
          let back = layers[1 - front], fill = kind !== "art" && im.width / im.height > 1.3;
          back.innerHTML = fill ? '<div class="kb kb' + idx % 4 + '" style="background-image:url(\'' + url + "')\"></div>" : '<div class="blur" style="background-image:url(\'' + url + '\')"></div><img src="' + url + '"' + (kind === "art" ? "" : ' class="ph"') + ">", kind !== "art" && list.forEach((p, k) => {
            k !== idx && p.data && delete p.data;
          }), back.classList.add("on"), layers[front].classList.remove("on"), front = 1 - front, cap.innerHTML = kind === "art" ? "<b>" + esc(it.title) + "</b>" + esc([it.artist, it.date].filter(Boolean).join(" \xB7 ")) : "";
        }, im.onerror = () => {
          kind === "art" && it.small && url !== it.small ? (it.img = it.small, idx--, show()) : setTimeout(show, 2e3);
        }, im.src = url;
      }
      return (kind === "art" ? artList() : getPhotos()).then((l) => {
        if (list = l.map((x2) => Object.assign({}, x2)), kind !== "art" && settings.ssPhotoOrder === "newest") list.reverse();
        else for (let i2 = list.length - 1; i2 > 0; i2--) {
          let j = Math.random() * (i2 + 1) | 0, t = list[i2];
          list[i2] = list[j], list[j] = t;
        }
        list.length || (cap.innerHTML = "<b>" + (kind === "art" ? sq() ? "Pikturat nuk u ngarkuan" : "Paintings could not be loaded" : sq() ? "Ende pa foto" : "No photos yet") + "</b>" + (kind === "art" ? "" : sq() ? "Shto foto te Cil\xEBsimet \u2192 Mbrojt\xEBsi i ekranit" : "Add photos in Settings \u2192 Screensaver")), show(), changeT = setInterval(show, every);
      }, () => {
        cap.innerHTML = "<b>" + (sq() ? "Pikturat nuk u ngarkuan" : "Paintings could not be loaded") + "</b>";
      }), {
        update(d) {
          ov.innerHTML = overlayClock(d);
        },
        destroy() {
          dead = !0, clearInterval(changeT);
        }
      };
    };
  }
  var PICTURE = {
    photos: pictureStyle("photos"),
    art: pictureStyle("art"),
    fire(box) {
      let f = videoScene(box, "fire", { sound: settings.ssFireSound === "on" }), ov = document.createElement("div");
      return ov.className = "ss-ov ss-fire-ov ss-drift", box.appendChild(ov), { update(d) {
        ov.innerHTML = overlayClock(d);
      }, destroy() {
        f.destroy();
      } };
    },
    rain(box) {
      let f = videoScene(box, "rain", { sound: settings.ssFireSound === "on" }), ov = document.createElement("div");
      return ov.className = "ss-ov ss-fire-ov ss-rain-ov ss-drift", box.appendChild(ov), { update(d) {
        ov.innerHTML = overlayClock(d);
      }, destroy() {
        f.destroy();
      } };
    }
  }, ROTATE = ["night", "weather", "art", "world", "photos"];
  function pick() {
    let s = style;
    if (s === "cycle") {
      let pool = ROTATE.filter((x2) => x2 !== "photos" || photoCount() > 0);
      s = pool[cycleN % pool.length];
    }
    return s === "weather" && !wx && (s = "night"), s;
  }
  function nightMode() {
    let m = settings.ssNight || "off";
    if (m === "off") return "";
    let h = (/* @__PURE__ */ new Date()).getHours(), from = +settings.ssNightFrom, to = +settings.ssNightTo;
    return (from > to ? h >= from || h < to : h >= from && h < to) ? m === "red" ? "red" : "dim" : "";
  }
  function render() {
    if (!el) return;
    let d = /* @__PURE__ */ new Date(), s = pick();
    s !== curName && (curApi && curApi.destroy && curApi.destroy(), curApi = null, curName = s, inner.innerHTML = "", PICTURE[s] && (curApi = PICTURE[s](inner))), TEXT[s] ? inner.innerHTML = TEXT[s](d) : curApi && curApi.update(d);
    let np = el.querySelector(".ss-np-wrap");
    np || (np = document.createElement("div"), np.className = "ss-np-wrap", el.appendChild(np)), np.innerHTML = nowPlaying();
    let m = d.getMinutes();
    Array.prototype.forEach.call(inner.querySelectorAll(".ss-drift"), (x2) => x2.style.transform = "translate(" + (m * 7 % 41 - 20) + "px," + (m * 11 % 31 - 15) + "px)"), applyLight();
  }
  var LEVEL = { dim: 0.22, light: 0.5, lighter: 1, summer: 1 };
  function applyLight() {
    let nm = nightMode(), k = LEVEL[settings.ssBright] || 1;
    nm && (k = Math.max(0.18, k * (nm === "red" ? 0.45 : 0.4)));
    let sh = el.querySelector(".ss-shade");
    sh || (sh = document.createElement("div"), sh.className = "ss-shade", el.appendChild(sh)), sh.style.opacity = String(Math.round((1 - k) * 100) / 100), el.classList.toggle("red", nm === "red"), el.classList.toggle("summer", settings.ssBright === "summer" && !nm);
  }
  function loadWx(force) {
    weather(force).then((w) => {
      wx = w, render();
    }, () => {
      render();
    }), prayerTimes().then((p) => {
      extra.prayer = p, render();
    }, () => {
    }), calendarEvents().then((e) => {
      extra.events = e, render();
    }, () => {
    }), style === "dash" && (newsHeadlines().then((n) => {
      extra.news = n || [], render();
    }, () => {
      extra.news = [], render();
    }), footballScores().then((f) => {
      extra.foot = f || [], render();
    }, () => {
      extra.foot = [], render();
    })), (style === "world" || style === "cycle") && worldData().then((w) => {
      extra.world = w, render();
    }, () => {
    });
  }
  function showScreensaver(o) {
    if (el) return;
    style = o && o.style || settings.ssStyle || "night", onClose = o && o.onClose, playing = o && o.playing || null, onKey = o && o.onKey || null, el = document.createElement("div"), el.id = "ss", el._t = Date.now(), inner = document.createElement("div"), inner.className = "ss-in", el.appendChild(inner), document.getElementById("root").appendChild(el), wx = ls.get("ssWx", null), wx && wx.key !== (settings.ssCity || "auto") + "|" + (settings.ssUnit === "f" ? "f" : "c") && (wx = null), curName = null, render(), loadWx();
    let tick = 0;
    timer = setInterval(() => {
      ++tick % 6 === 0 && cycleN++, render();
    }, 1e4), wxT = setInterval(() => loadWx(), (style === "dash" ? 2 : 20) * 6e4), setTimeout(() => el && el.classList.add("on"), 30), setSystemSaver(!1), !playing && settings.ssSound && settings.ssSound !== "off" && playBackground();
  }
  function hideScreensaver() {
    if (!el) return !1;
    clearInterval(timer), clearInterval(wxT), curApi && curApi.destroy && curApi.destroy(), curApi = null, curName = null;
    let e = el;
    el = null, e.classList.remove("on"), setTimeout(() => e.parentNode && e.parentNode.removeChild(e), 300), setSystemSaver(!0), stopBackground(), lastAct = Date.now();
    let cb = onClose;
    return onClose = null, onKey = null, playing = null, cb && cb(), !0;
  }
  function setPlaying(n) {
    playing = n, render();
  }
  function setSystemSaver(on2) {
    try {
      let ac = window.webapis && webapis.appcommon;
      ac && ac.setScreenSaver(on2 ? ac.AppCommonScreenSaverState.SCREEN_SAVER_ON : ac.AppCommonScreenSaverState.SCREEN_SAVER_OFF);
    } catch (e) {
    }
  }
  function initScreensaver(isBusy) {
    let mx = -1, my = -1, act = (e) => {
      if (e.type === "mousemove") {
        let moved = Math.abs(e.clientX - mx) + Math.abs(e.clientY - my) > 12;
        if (mx = e.clientX, my = e.clientY, !moved) return;
      }
      if (lastAct = Date.now(), el && e && e.type === "keydown" && onKey) {
        let a = keyAction(e);
        if (a && a !== "back" && onKey(a)) {
          e.preventDefault(), e.stopPropagation(), e.stopImmediatePropagation && e.stopImmediatePropagation();
          return;
        }
      }
      if (el && e) {
        if (e.type === "mousemove" && Date.now() - el._t < 800) return;
        hideScreensaver(), e.type !== "mousemove" && (e.preventDefault(), e.stopPropagation(), e.stopImmediatePropagation && e.stopImmediatePropagation());
      }
    };
    document.addEventListener("keydown", act, !0), document.addEventListener("click", act, !0), document.addEventListener("mousemove", act, !0), setInterval(() => {
      let min = +settings.ssDelay || 0;
      if (!(!min || el || Date.now() - lastAct < min * 6e4)) {
        if (isBusy && isBusy()) {
          lastAct = Date.now();
          return;
        }
        showScreensaver();
      }
    }, 15e3);
  }

  // src/js/resume.js
  function markWatching(k) {
    ls.set("lastWatch", { k, t: Date.now(), p: state.activeProfile || "" });
  }
  function lastWasVod() {
    let w = ls.get("lastWatch", null);
    return settings.resumeVod !== 0 && !!w && w.k === "vod";
  }
  function resumeTarget() {
    if (settings.resumeVod === 0) return null;
    let w = ls.get("lastWatch", null);
    if (!w || w.k !== "vod" || w.p && state.activeProfile && w.p !== state.activeProfile) return null;
    let id = null, p = null;
    for (let k in state.progress) {
      let x2 = state.progress[k];
      (x2.kind === "movie" || x2.kind === "ep") && (!p || x2.t > p.t) && (id = k, p = x2);
    }
    if (!p) return null;
    if (p.kind === "movie") {
      let m = cat.byId[id];
      return m && !p.done ? { screen: "movies", id: m.id } : null;
    }
    let e = cat.epById[id];
    return !e || p.done && !nextEpisode(e.show, e.ep) ? null : { screen: "series", id: e.show.id };
  }

  // src/js/vodfav.js
  var FAV_HEART = () => '<span class="fav-h">' + ic("heartf", 22) + "</span>";
  function toggleVodFav(id) {
    if (!id) return !1;
    let on2 = toggleMyList(id);
    return toast(on2 ? "Added to favourites" : "Removed from favourites", on2 ? "heartf" : "heart"), markPosters(id, on2), on2;
  }
  function isVodFav(id) {
    return inMyList(id);
  }
  function markPosters(id, on2) {
    Array.prototype.forEach.call(document.querySelectorAll("[data-fav]"), (p) => {
      if (p.getAttribute("data-fav") !== id) return;
      let h = p.querySelector(".fav-h");
      on2 && !h ? p.insertAdjacentHTML("beforeend", FAV_HEART()) : !on2 && h && h.parentNode.removeChild(h);
    });
  }

  // src/js/subs.js
  var API = "https://api.opensubtitles.com/api/v1", UA = "Tivi v3.1", SUB_LANGS = [["sq", "Shqip"], ["en", "English"], ["de", "Deutsch"], ["it", "Italiano"], ["tr", "T\xFCrk\xE7e"], ["fr", "Fran\xE7ais"], ["es", "Espa\xF1ol"], ["mk", "\u041C\u0430\u043A\u0435\u0434\u043E\u043D\u0441\u043A\u0438"], ["sr", "Srpski"], ["hr", "Hrvatski"], ["el", "\u0395\u03BB\u03BB\u03B7\u03BD\u03B9\u03BA\u03AC"], ["ar", "\u0627\u0644\u0639\u0631\u0628\u064A\u0629"], ["ru", "\u0420\u0443\u0441\u0441\u043A\u0438\u0439"]], langName = (c) => (SUB_LANGS.filter((l) => l[0] === c)[0] || [c, c.toUpperCase()])[1];
  function subsReady() {
    return !!settings.osKey;
  }
  function langs() {
    return [settings.osLang1 || "sq", settings.osLang2].filter(Boolean);
  }
  function req(method, path, body, token, base) {
    return new Promise((resolve, reject) => {
      let x2 = new XMLHttpRequest();
      x2.open(method, (base ? "https://" + base + "/api/v1" : API) + path, !0), x2.timeout = 2e4, x2.setRequestHeader("Api-Key", settings.osKey || ""), x2.setRequestHeader("Accept", "application/json"), x2.setRequestHeader("X-User-Agent", UA), body && x2.setRequestHeader("Content-Type", "application/json"), token && x2.setRequestHeader("Authorization", "Bearer " + token), x2.onload = () => {
        let j = null;
        try {
          j = JSON.parse(x2.responseText);
        } catch (e2) {
        }
        if (x2.status >= 200 && x2.status < 300) return resolve(j || {});
        let msg = j && (j.message || j.errors && j.errors.join(", ")) || "error " + x2.status, e = new Error(x2.status === 401 || x2.status === 403 ? "OpenSubtitles refused the API key or login (" + msg + "). Check them in Settings \u2192 Subtitles." : x2.status === 406 || /quota|limit/i.test(msg) ? "You\u2019ve used today\u2019s OpenSubtitles downloads. " + msg : "OpenSubtitles: " + msg);
        e.status = x2.status, reject(e);
      }, x2.onerror = x2.ontimeout = () => reject(new Error("Could not reach OpenSubtitles. Check the internet connection.")), x2.send(body ? JSON.stringify(body) : null);
    });
  }
  async function osLogin(force) {
    let saved = ls.get("osTok", null);
    if (!force && saved && saved.u === settings.osUser && Date.now() - saved.t < 20 * 36e5) return saved;
    if (!settings.osUser || !settings.osPass) return null;
    let r = await req("POST", "/login", { username: settings.osUser, password: settings.osPass }), tok = { tok: r.token, base: r.base_url || "", t: Date.now(), u: settings.osUser, allowed: r.user && r.user.allowed_downloads, vip: r.user && r.user.vip };
    return ls.set("osTok", tok), tok;
  }
  function clean(name) {
    return String(name || "").replace(/^[A-Z]{2,4}\s*[|:\-–]\s*/, "").replace(/\[[^\]]*\]|\([^)]*\)/g, " ").replace(/\b(4k|uhd|fhd|hd|sd|1080p|720p|multi|sub|dub(bed)?|x26[45]|hevc)\b/gi, " ").replace(/[._]/g, " ").replace(/\s+/g, " ").trim();
  }
  function queryFor(o) {
    if (o.kind === "ep") {
      let inf2 = o.item.info || {};
      return { type: "episode", query: clean(o.item.name), season_number: o.ep.s, episode_number: o.ep.e, parent_tmdb_id: inf2.tmdb || void 0, key: o.ep.id };
    }
    let inf = o.item.info || {};
    return { type: "movie", query: clean(o.item.name), year: o.item.year || inf.year || void 0, tmdb_id: inf.tmdb || void 0, key: o.item.id };
  }
  async function searchSubs(o) {
    let q = queryFor(o), p = { languages: langs().join(","), order_by: "download_count", type: q.type };
    q.tmdb_id ? p.tmdb_id = q.tmdb_id : q.parent_tmdb_id && (p.parent_tmdb_id = q.parent_tmdb_id), !q.tmdb_id && !q.parent_tmdb_id && (p.query = q.query.toLowerCase()), q.year && !q.tmdb_id && (p.year = q.year), q.type === "episode" && (p.season_number = q.season_number, p.episode_number = q.episode_number), settings.osAi !== 0 && (p.ai_translated = "include", p.machine_translated = "include");
    let qs = Object.keys(p).sort().filter((k) => p[k] != null && p[k] !== "").map((k) => k + "=" + encodeURIComponent(p[k])).join("&"), r = await req("GET", "/subtitles?" + qs), order2 = langs(), out = (r.data || []).map((d) => {
      let a = d.attributes || {}, f = (a.files || [])[0] || {};
      return { file: f.file_id, lang: a.language, name: a.release || f.file_name || "", dl: a.download_count || 0, ai: !!(a.ai_translated || a.machine_translated), hi: !!a.hearing_impaired, fps: a.fps };
    }).filter((x2) => x2.file);
    return out.sort((a, b) => (order2.indexOf(a.lang) < 0 ? 9 : order2.indexOf(a.lang)) - (order2.indexOf(b.lang) < 0 ? 9 : order2.indexOf(b.lang)) || a.ai - b.ai || b.dl - a.dl), out;
  }
  function getText2(url) {
    return new Promise((resolve, reject) => {
      let x2 = new XMLHttpRequest();
      x2.open("GET", url, !0), x2.timeout = 3e4, x2.onload = () => x2.status === 200 ? resolve(x2.responseText) : reject(new Error("Download failed (" + x2.status + ")")), x2.onerror = x2.ontimeout = () => reject(new Error("Download failed")), x2.send();
    });
  }
  async function downloadSub(o, hit) {
    let tok = await osLogin(), r = await req("POST", "/download", { file_id: hit.file, sub_format: "srt" }, tok && tok.tok, tok && tok.base);
    if (!r.link) throw new Error("OpenSubtitles did not send a file");
    let text = await getText2(r.link), cues = parseSubs(text);
    if (!cues.length) throw new Error("The subtitle file was empty");
    let saved = { cues, lang: hit.lang, name: hit.name, t: Date.now(), off: 0 };
    return idb.set("sub:" + queryFor(o).key, saved), { sub: saved, remaining: r.remaining };
  }
  function cachedSub(o) {
    return idb.get("sub:" + queryFor(o).key);
  }
  function saveSubOffset(o, sub) {
    idb.set("sub:" + queryFor(o).key, sub);
  }
  function forgetSub(o) {
    idb.set("sub:" + queryFor(o).key, null);
  }
  function parseSubs(text) {
    let t = String(text || "").replace(/\r/g, "").replace(/^﻿/, ""), out = [], re = /(\d{1,2}):(\d{2}):(\d{2})[,.](\d{1,3})\s*-->\s*(\d{1,2}):(\d{2}):(\d{2})[,.](\d{1,3})[^\n]*\n([\s\S]*?)(?=\n\s*\n|\n?$)/g, m, sec = (h, mi, s, ms) => +h * 3600 + +mi * 60 + +s + +(ms + "00").slice(0, 3) / 1e3;
    for (; m = re.exec(t); ) {
      let txt = m[9].replace(/<(?!\/?[ibu]>)[^>]+>/gi, "").replace(/\{\\[^}]*\}/g, "").trim();
      txt && out.push([sec(m[1], m[2], m[3], m[4]), sec(m[5], m[6], m[7], m[8]), txt]);
    }
    return out.sort((a, b) => a[0] - b[0]), out;
  }
  function cueAt(cues, t) {
    let lo = 0, hi = cues.length - 1, best = -1;
    for (; lo <= hi; ) {
      let mid = lo + hi >> 1;
      cues[mid][0] <= t ? (best = mid, lo = mid + 1) : hi = mid - 1;
    }
    let out = [];
    for (let i2 = best; i2 >= 0 && i2 > best - 3; i2--) cues[i2][1] > t && out.unshift(cues[i2][2]);
    return out.join("\n");
  }

  // src/js/player.js
  function originOf(u) {
    let m = /^(https?:\/\/[^\/]+)/i.exec(u || "");
    return m ? m[1] : "";
  }
  function servers() {
    let pl = cat.pl, lg = pl && /^(https?:\/\/[^\/?#]+)/i.exec(pl.url || "");
    return lg ? [lg[1]].concat(pl.altServers || []).map((x2) => x2.replace(/\/+$/, "")) : [];
  }
  function withHost(u) {
    let pl = cat.pl, o = originOf(u);
    return !pl || !pl.streamHost || !o || o === pl.streamHost ? u : servers().indexOf(o) >= 0 ? pl.streamHost + u.slice(o.length) : u;
  }
  function urlFor(ch) {
    let sub = state.chSub && state.chSub[ch.id] && cat.byId[state.chSub[ch.id]];
    return withHost((sub || ch).url);
  }
  function backupUrls(ch, first) {
    let out = [first], add = (u) => {
      u && out.indexOf(u) < 0 && out.push(u);
    };
    add(withHost(ch.url));
    let o = originOf(ch.url);
    servers().indexOf(o) >= 0 && servers().forEach((h2) => add(h2 + ch.url.slice(o.length))), variantsOf(ch).forEach((v) => add(withHost(v.url)));
    let h = liveHls(first), res = out.slice(0, 8);
    return h && res.indexOf(h) < 0 && res.push(h), res;
  }
  function rememberBackup(ch, url) {
    let pl = cat.pl, o = originOf(url);
    pl && servers().indexOf(o) >= 0 && o !== originOf(withHost(ch.url)) && (pl.streamHost = o, savePlaylists(getPlaylists().map((p) => p.id === pl.id ? Object.assign(p, { streamHost: o }) : p)));
    let v = variantsOf(ch).filter((x2) => withHost(x2.url) === url)[0];
    state.chSub = state.chSub || {}, v ? state.chSub[ch.id] = v.id : delete state.chSub[ch.id], saveState();
  }
  var RETRY_WAIT = [0, 2e3, 3e3, 5e3, 8e3, 12e3, 15e3, 2e4, 3e4, 3e4], SLOW_TRIES = 20;
  function niceErr(v) {
    let s = String(v || "").replace(/^\w*Error:\s*/, "");
    return /CONNECTION|NETWORK|TIMEOUT/i.test(s) ? "The connection to the stream was lost" : /UNSUPPORTED|NOT_SUPPORTED/i.test(s) ? "This TV can\u2019t play this stream format" : /UNKNOWN_ERROR_EVENT_FROM_PLAYER|PLAYER_ERROR/i.test(s) ? "The stream stopped sending video (" + s + ")" : s || "Unknown error";
  }
  var AVBackend = class {
    constructor() {
      this.av = webapis.avplay, this.obj = $("#av-player"), this.state = "idle";
    }
    open(url, start, ev0) {
      this.close();
      let gen = this.gen = (this.gen || 0) + 1, ev = (t, v) => {
        gen === this.gen && ev0(t, v);
      };
      this.ev = ev;
      let av = this.av;
      this.obj.style.display = "";
      try {
        av.open(url), av.setListener({
          onbufferingstart: () => ev("buffering", !0),
          onbufferingcomplete: () => ev("buffering", !1),
          oncurrentplaytime: (ms) => ev("time", ms / 1e3),
          onstreamcompleted: () => ev("ended"),
          onerror: (e) => ev("error", String(e)),
          onsubtitlechange: (d, text) => ev("subtitle", text),
          onevent: () => {
          }
        });
        try {
          av.setBufferingParam("PLAYER_BUFFER_FOR_PLAY", "PLAYER_BUFFER_SIZE_IN_SECOND", settings.bufferSec || 3), av.setBufferingParam("PLAYER_BUFFER_FOR_RESUME", "PLAYER_BUFFER_SIZE_IN_SECOND", settings.bufferSec || 5);
        } catch (e) {
        }
        this.rect ? av.setDisplayRect(this.rect[0], this.rect[1], this.rect[2], this.rect[3]) : av.setDisplayRect(0, 0, 1920, 1080), this.applyPicture(), ev("buffering", !0), av.prepareAsync(
          () => {
            if (gen !== this.gen) return;
            try {
              this.rect ? av.setDisplayRect(this.rect[0], this.rect[1], this.rect[2], this.rect[3]) : av.setDisplayRect(0, 0, 1920, 1080);
            } catch (e) {
            }
            this.applyPicture();
            let go2 = () => {
              av.play(), this.state = "playing", ev("buffering", !1), ev("playing");
            };
            start > 5 ? av.seekTo(Math.floor(start * 1e3), go2, go2) : go2();
          },
          (e) => {
            gen === this.gen && ev("error", String(e));
          }
        );
      } catch (e) {
        ev("error", e.message || String(e));
      }
    }
    setRect(r) {
      this.rect = r;
      let st = this.obj.style;
      r ? (st.left = r[0] + "px", st.top = r[1] + "px", st.width = r[2] + "px", st.height = r[3] + "px") : (st.left = "0", st.top = "0", st.width = "1920px", st.height = "1080px");
      try {
        r ? this.av.setDisplayRect(r[0], r[1], r[2], r[3]) : this.av.setDisplayRect(0, 0, 1920, 1080);
      } catch (e) {
      }
      this.applyPicture();
    }
    // fit = whole picture with black bars, fill = stretch to the screen, zoom = fill and crop
    setPicture(mode) {
      this.pic = mode, this.applyPicture();
    }
    applyPicture() {
      let mode = this.rect ? "fit" : this.pic || "fit", want = { fit: ["PLAYER_DISPLAY_MODE_LETTER_BOX"], fill: ["PLAYER_DISPLAY_MODE_FULL_SCREEN"], zoom: ["PLAYER_DISPLAY_MODE_CROPPED_FULL", "PLAYER_DISPLAY_MODE_FULL_SCREEN"] }[mode];
      for (let i2 = 0; i2 < want.length; i2++)
        try {
          this.av.setDisplayMethod(want[i2]);
          return;
        } catch (e) {
        }
    }
    play() {
      try {
        this.av.play(), this.state = "playing";
      } catch (e) {
      }
    }
    pause() {
      try {
        this.av.pause(), this.state = "paused";
      } catch (e) {
      }
    }
    get paused() {
      return this.state === "paused";
    }
    seek(sec) {
      try {
        this.av.seekTo(Math.max(0, Math.floor(sec * 1e3)));
      } catch (e) {
      }
    }
    get time() {
      try {
        return this.av.getCurrentTime() / 1e3;
      } catch (e) {
        return 0;
      }
    }
    get duration() {
      try {
        return this.av.getDuration() / 1e3;
      } catch (e) {
        return 0;
      }
    }
    tracks(type) {
      try {
        return this.av.getTotalTrackInfo().filter((t) => t.type === type).map((t) => {
          let info = {};
          try {
            info = JSON.parse(t.extra_info);
          } catch (e) {
          }
          return { id: t.index, label: info.language || info.track_lang || "Track " + (t.index + 1) };
        });
      } catch (e) {
        return [];
      }
    }
    videoInfo() {
      try {
        let v = this.av.getCurrentStreamInfo().filter((t) => t.type === "VIDEO")[0], x2 = JSON.parse(v.extra_info || "{}");
        return { w: +x2.Width || 0, h: +x2.Height || 0, fps: +x2.framerate ? Math.round(x2.framerate / (x2.framerate > 1e3 ? 1e3 : 1)) : 0 };
      } catch (e) {
        return null;
      }
    }
    currentTrack(type) {
      try {
        let c = this.av.getCurrentStreamInfo().filter((t) => t.type === type)[0];
        return c ? c.index : -1;
      } catch (e) {
        return -1;
      }
    }
    setTrack(type, id) {
      try {
        if (type === "TEXT") {
          if (id < 0) return this.av.setSilentSubtitle(!0);
          this.av.setSilentSubtitle(!1);
        }
        this.av.setSelectTrack(type, id);
      } catch (e) {
        toast("This track could not be selected");
      }
    }
    close() {
      this.gen = (this.gen || 0) + 1;
      try {
        this.av.stop();
      } catch (e) {
      }
      try {
        this.av.close();
      } catch (e) {
      }
      this.state = "idle";
    }
  }, HtmlBackend = class {
    constructor() {
      $("#av-player").style.display = "none", this.fresh();
    }
    // A new <video>. Needed when the old one is wired to the sound chain and the next film can't use it.
    fresh() {
      let old = this.v, v = this.v = document.createElement("video");
      v.setAttribute("playsinline", ""), v.autoplay = !0, old && old.parentNode ? (old.parentNode.replaceChild(v, old), v.muted = old.muted) : $("#video-layer").appendChild(v), this.rect !== void 0 && this.setRect(this.rect);
    }
    async open(url, start, ev) {
      this.close(), this.ev = ev, this.url = url, this.played = !1;
      let low = url.toLowerCase().split("?")[0], isHls = /\.m3u8$/.test(low) || /\/hls\//.test(low), isTs = /\.ts$/.test(low) || /\/live\//.test(low) && !/\.\w{2,4}$/.test(low), proxy = window.LUMINA_PROXY, mse = isHls && !this.v.canPlayType("application/vnd.apple.mpegurl") && !!window.MediaSource || isTs && !!window.MediaSource, want = this.main && fxWanted(), cors = want && !mse && !sameOrigin(url) && !noCors(url), safe = mse || sameOrigin(url) || cors;
      this.v._fx && !(want && safe) && this.fresh();
      let v = this.v;
      cors ? v.crossOrigin = "anonymous" : v.removeAttribute("crossorigin"), want && safe && (attach(v), resume()), this.fxOn = !!v._fx, v.style.display = "", v.playbackRate = 1;
      let on2 = (n, f) => {
        v["on" + n] = f;
      };
      on2("waiting", () => ev("buffering", !0)), on2("playing", () => {
        this.played = !0, ev("buffering", !1), ev("playing"), this.watchFx();
      }), on2("timeupdate", () => ev("time", v.currentTime)), on2("ended", () => ev("ended")), on2("error", () => {
        if (cors && !this.played)
          return markNoCors(url), toast("This film\u2019s server doesn\u2019t allow sound modes. Playing with normal sound.", "audio", 5e3), this.open(url, start, ev);
        ev("error", "This stream format is not supported in this browser");
      }), ev("buffering", !0);
      try {
        if (isHls && !v.canPlayType("application/vnd.apple.mpegurl") && (window.Hls || await loadScript("js/vendor/hls.min.js"), window.Hls.isSupported())) {
          let hls = this.hls = new window.Hls({ startPosition: start > 5 ? start : -1, maxBufferLength: settings.bufferSec || 30, startFragPrefetch: !0, initialLiveManifestSize: 1, xhrSetup: proxy ? (x2, u) => {
            u.indexOf(location.origin) !== 0 && x2.open("GET", proxy + encodeURIComponent(u), !0);
          } : void 0 });
          hls.on(window.Hls.Events.ERROR, (e, d) => {
            d.fatal && ev("error", "The stream could not be played (" + d.details + ")");
          }), hls.loadSource(url), hls.attachMedia(v), v.play().catch(() => {
          });
          return;
        }
        if (isTs && (window.mpegts || await loadScript("js/vendor/mpegts.js"), window.mpegts.isSupported())) {
          let p = this.ts = window.mpegts.createPlayer({ type: "mpegts", isLive: !0, url: proxy ? proxy + encodeURIComponent(url) : url }, { enableStashBuffer: !1, stashInitialSize: 131072, liveBufferLatencyChasing: !1, lazyLoad: !1 });
          p.on(window.mpegts.Events.ERROR, () => ev("error", "The stream could not be played")), p.attachMediaElement(v), p.load(), v.play().catch(() => {
          });
          return;
        }
        v.src = url, start > 5 && (v.currentTime = start), v.play().catch(() => {
        });
      } catch (e) {
        ev("error", e.message || "Playback failed");
      }
    }
    // A film whose sound the TV won't hand over plays as pure silence through the chain.
    // After 12 silent seconds of playing, Tivi plays it again without the chain and remembers.
    watchFx() {
      if (clearInterval(this.fxT), !this.v._fx) return;
      let quiet = 0, last2 = -1;
      this.fxT = setInterval(() => {
        let v = this.v;
        if (!v._fx || v.paused || v.muted || !v.volume || v.currentTime === last2) {
          last2 = v.currentTime;
          return;
        }
        last2 = v.currentTime, quiet = silent(v) ? quiet + 1 : 0, !(quiet < 12) && (clearInterval(this.fxT), isTizen || !/^https?:/i.test(v.currentSrc || "") || /^blob:/i.test(v.currentSrc || "") ? ls.set("fxBroken", 1) : markNoCors(this.url), toast("Sound modes don\u2019t work for this film here. Playing with normal sound.", "audio", 6e3), this.open(this.url, v.currentTime, this.ev));
      }, 1e3);
    }
    setSpeed(r) {
      this.v.playbackRate = r;
    }
    get speed() {
      return this.v.playbackRate || 1;
    }
    setRect(r) {
      this.rect = r;
      let s = this.v.style;
      r ? (s.left = r[0] + "px", s.top = r[1] + "px", s.width = r[2] + "px", s.height = r[3] + "px") : (s.left = "0", s.top = "0", s.width = "1920px", s.height = "1080px"), this.setPicture(this.pic);
    }
    setPicture(mode) {
      this.pic = mode, this.v.style.objectFit = this.rect ? "contain" : { fill: "fill", zoom: "cover" }[mode] || "contain";
    }
    play() {
      this.v.play().catch(() => {
      });
    }
    pause() {
      this.v.pause();
    }
    get paused() {
      return this.v.paused;
    }
    seek(sec) {
      try {
        this.v.currentTime = Math.max(0, sec);
      } catch (e) {
      }
    }
    get time() {
      return this.v.currentTime || 0;
    }
    get duration() {
      let d = this.v.duration;
      return isFinite(d) ? d : 0;
    }
    tracks(type) {
      return this.hls && type === "AUDIO" ? this.hls.audioTracks.map((t, i2) => ({ id: i2, label: t.name || t.lang || "Track " + (i2 + 1) })) : this.hls && type === "TEXT" ? this.hls.subtitleTracks.map((t, i2) => ({ id: i2, label: t.name || t.lang || "Track " + (i2 + 1) })) : type === "TEXT" ? Array.prototype.map.call(this.v.textTracks || [], (t, i2) => ({ id: i2, label: t.label || t.language || "Track " + (i2 + 1) })) : [];
    }
    videoInfo() {
      return this.v.videoHeight ? { w: this.v.videoWidth, h: this.v.videoHeight, fps: 0 } : null;
    }
    currentTrack(type) {
      return this.hls ? type === "AUDIO" ? this.hls.audioTrack : this.hls.subtitleTrack : -1;
    }
    setTrack(type, id) {
      if (this.hls) {
        type === "AUDIO" ? this.hls.audioTrack = id : this.hls.subtitleTrack = id;
        return;
      }
      Array.prototype.forEach.call(this.v.textTracks || [], (t, i2) => t.mode = i2 === id ? "showing" : "disabled");
    }
    close() {
      if (clearInterval(this.fxT), this.hls && (this.hls.destroy(), this.hls = null), this.ts) {
        try {
          this.ts.destroy();
        } catch (e) {
        }
        this.ts = null;
      }
      let v = this.v;
      v.onwaiting = v.onplaying = v.ontimeupdate = v.onended = v.onerror = null, v.pause(), v.removeAttribute("src");
      try {
        v.load();
      } catch (e) {
      }
    }
  }, PIC = [["fit", "Fit", "Whole picture, black bars if needed"], ["fill", "Stretch", "Fill the screen, may look wider"], ["zoom", "Zoom", "Fill the screen, edges cut off"]], SLEEP = [0, 15, 30, 45, 60, 90, 120], be = null, hasAV = () => !!(window.webapis && window.webapis.avplay);
  function backend(web) {
    if (web == null) {
      if (be) return be;
      web = !hasAV() || settings.engine === "web";
    }
    return be && be instanceof HtmlBackend != !!web && resetBackend(), be || (be = web ? new HtmlBackend() : new AVBackend(), be.main = !0), be;
  }
  var liveWeb = () => !hasAV() || settings.engine === "web", vodWeb = () => liveWeb() || !!settings.vodWeb;
  function resetBackend() {
    if (!be) return;
    try {
      be.close();
    } catch (e) {
    }
    be.v && be.v.parentNode && be.v.parentNode.removeChild(be.v), be = null;
    let o = document.getElementById("av-player");
    o && (o.style.display = "");
  }
  var ui = () => $("#player-ui"), spin = (on2) => $("#spin").classList[on2 ? "add" : "remove"]("on"), player = {
    mode: null,
    // 'preview' | 'live' | 'vod'
    cur: null,
    // channel (live) or {kind,item,ep}
    onClose: null,
    url: null,
    // ---- live preview inside the Live TV screen ----
    preview(ch, rect) {
      if (this.mode === "live" || this.mode === "vod") return;
      let b = backend(liveWeb());
      this.stopTimers(), pause(), b.setRect(rect), this.mode = "preview", !(this.url === urlFor(ch) && this.cur === ch) && (this.cur = ch, this.url = urlFor(ch), this.err = null, this.newWatch(), b.open(this.url, 0, (t, v) => this._ev(t, v)));
    },
    _be() {
      return backend();
    },
    // for tests
    // A new channel or film was picked: forget how the last one went.
    newWatch() {
      this.okRun = !1, this.slow = 0, this.slowOpen = !1, this.gaveUp = !1, this.retries = 0, this.earlyAt = null, clearTimeout(this.slowT);
    },
    // The player said a film ended, but it stopped well before its end (the connection closed).
    // The same early end three times in a row is taken as the real end of the file.
    endedEarly() {
      let d = backend().duration || this.dur, t = this.t || 0;
      return d > 0 && t > 0 && d - t > 90 ? (this.earlyN = this.earlyAt != null && Math.abs(t - this.earlyAt) < 60 ? (this.earlyN || 0) + 1 : 1, this.earlyAt = t, this.earlyN <= 3) : !1;
    },
    stopPreview() {
      this.mode === "preview" && this.close(!0);
    },
    // ---- full-screen live TV ----
    playLive(ch, list, onClose2, listName) {
      let b = backend(liveWeb());
      pause(), listName ? this.listName = listName : (!list || list !== this.list) && (this.listName = list && list.length && list[0] && list.every((c) => c.group === list[0].group) ? list[0].group : "Channels"), this.list = list && list.length ? list : [ch], this.zapList = null, this.ctl = !1, this.scrubCancel(), this.zapOpen = !1, this.zapFolders = !1, ui().classList.remove("zapping"), this.onClose = onClose2 || null;
      let same = this.mode === "preview" && this.url === urlFor(ch), cont = same || this.mode === "live" && this.fastBoot && this.url === urlFor(ch);
      this.cands = null, this.mode = "live", markWatching("live"), this.cur = ch, b.pic = this.picMode(), b.setRect(null), document.getElementById("app").classList.add("hidden"), this._openUI(), cont || (this.url = urlFor(ch), this.newWatch(), b.open(this.url, 0, (t, v) => this._ev(t, v))), this.fastBoot = !1, this.lastOpen = Date.now(), noteChannelWatched(ch.id), this.retries = 0, this.playingSince = cont ? this.playingSince || (same ? Date.now() : 0) : 0, this.startWatch(), this.renderLive(), this.showBanner();
    },
    zap(delta) {
      let i2 = this.list.indexOf(this.cur), n = this.list[(i2 + delta + this.list.length) % this.list.length];
      n && this.switchTo(n);
    },
    switchTo(ch) {
      this.livePaused && (this.livePaused = null, this.pauseBadge(!1)), this.prevCh = this.cur, this.cur = ch, backend().pic = this.picMode(), this.url = urlFor(ch), this.cands = null, this.err = null, clearTimeout(this.reconT), this.reconT = void 0, this.newWatch(), this.playingSince = 0, clearTimeout(this.zapOpenT);
      let now = Date.now();
      now - (this.lastOpen || 0) < 700 ? (backend().close(), spin(!0), this.zapOpenT = setTimeout(() => {
        this.cur === ch && this.mode === "live" && (this.lastOpen = Date.now(), backend().open(this.url, 0, (t, v) => this._ev(t, v)));
      }, 380)) : backend().open(this.url, 0, (t, v) => this._ev(t, v)), this.lastOpen = now, noteChannelWatched(ch.id), this.startWatch(), this.renderLive(), this.showBanner();
    },
    // ---- catch-up (programme from the past, played like a movie: pause, rewind, fast-forward) ----
    playCatchup(ch, prog, url, onClose2) {
      this.playVod({ kind: "catchup", item: { id: "cu", name: prog[2], url }, ch, prog, start: 0 }, onClose2);
    },
    // ---- TV turned off/on or app sent to background ----
    // Samsung TVs keep the app in memory; a stream left running comes back
    // without sound. Stop it when hidden and open it again when visible.
    suspend() {
      !this.mode || this.suspended || (this.mode === "vod" && this.saveProgress(), this.suspended = { mode: this.mode, t: this.mode === "vod" ? backend().time || this.t : 0 }, this.stopTimers(), backend().close());
    },
    resume() {
      let s = this.suspended;
      this.suspended = null, !(!s || !this.mode || !this.url) && setTimeout(() => {
        !this.mode || !this.url || (this.playingSince = 0, this.retries = 0, this.gaveUp = !1, this.slow = 0, this.slowOpen = !1, clearTimeout(this.slowT), backend().open(this.url, s.mode === "vod" ? s.t : 0, (t, v) => this._ev(t, v)), this.mode === "vod" && (this.saveT = setInterval(() => this.saveProgress(), 1e4)), this.startWatch());
      }, 600);
    },
    // ---- movies / episodes ----
    // o: {kind:'movie'|'ep', item (movie or show), ep, start}
    playVod(o, onClose2) {
      this.mode === "preview" && this.close(!0);
      let b = backend(vodWeb());
      this.mode = "vod", this.cur = o, (o.kind === "movie" || o.kind === "ep") && markWatching("vod"), this.onClose = onClose2 || null;
      let id = o.kind === "ep" ? o.ep.id : o.item.id, p = getProgress(id), start = o.start != null ? o.start : p && !p.done ? p.pos : 0;
      this.url = o.kind === "ep" ? o.ep.url : o.item.url, this.dur = p && p.dur ? p.dur : 0, this.t = start, this.seekTarget = null, this.err = null, b.pic = this.picMode(), b.setRect(null), document.getElementById("app").classList.add("hidden"), this._openUI(), this.renderVod(), this.newWatch(), this.playingSince = 0, b.open(this.url, start, (t, v) => this._ev(t, v)), this.showControls(), this.saveT = setInterval(() => this.saveProgress(), 1e4), this.startWatch(), this.extOff(), (o.kind === "movie" || o.kind === "ep") && this.extAuto(o), this.introDone = !1, direct(this.url) ? this.trickNow(o) ? (clearTimeout(this.trickT), this.trickT = setTimeout(() => {
        this.cur === o && this.mode === "vod" && prepare(id, this.url);
      }, 2e4)) : pause() : pause();
    },
    trickNow(o) {
      return o.kind === "media" ? !0 : !(backend() instanceof HtmlBackend) || isTizen ? !1 : this.spareConn();
    },
    // Scene previews open the film a second time. With a one-connection account that second
    // connection makes the provider cut off (or refuse) the film you start right after, and
    // providers keep counting a closed connection for a while. So previews need 2+ connections.
    spareConn() {
      let pl = cat.pl || {}, a = pl.account || (getPlaylists().filter((x2) => x2.id === pl.id)[0] || {}).account;
      return !!(a && a.maxCons >= 2);
    },
    // ---- Online subtitles (OpenSubtitles), drawn by Tivi over the picture ----
    extOn(sub) {
      this.ext = sub, clearInterval(this.extT);
      let last2 = null;
      this.extT = setInterval(() => {
        if (this.mode !== "vod" || !this.ext) return;
        let txt = cueAt(this.ext.cues, (backend().time || 0) + (this.ext.off || 0));
        if (txt === last2) return;
        last2 = txt;
        let el2 = $(".pl-sub", ui());
        el2 && (el2.innerHTML = txt ? "<span>" + esc(txt).replace(/&lt;(\/?[ibu])&gt;/g, "<$1>").replace(/\n/g, "<br>") + "</span>" : "");
      }, 200);
    },
    extOff() {
      clearInterval(this.extT), this.ext = null;
      let el2 = $(".pl-sub", ui());
      el2 && (el2.innerHTML = "");
    },
    async extAuto(o) {
      let saved = await cachedSub(o);
      if (this.cur === o) {
        if (saved && saved.cues) return this.extOn(saved);
        if (!(!settings.osAuto || !subsReady()))
          try {
            let hits = await searchSubs(o), best = hits.filter((h) => h.lang === (settings.osLang1 || "sq"))[0] || (settings.osAuto === 2 ? hits[0] : null);
            if (!best || this.cur !== o) return;
            let r = await downloadSub(o, best);
            if (this.cur !== o) return;
            this.extOn(r.sub), toast(langName(best.lang) + " subtitles" + (r.remaining != null ? " \xB7 " + r.remaining + " downloads left today" : ""), "sub", 4e3);
          } catch (e) {
          }
      }
    },
    async findSubs() {
      let o = this.cur;
      if (!subsReady()) return toast("Add your OpenSubtitles API key in Settings \u2192 Subtitles first", "sub", 5e3);
      toast("Looking for subtitles\u2026", "sub", 8e3);
      let hits;
      try {
        hits = await searchSubs(o);
      } catch (e) {
        return toast(e.message, "info", 6e3);
      }
      if (this.cur !== o) return;
      if ($("#toast").classList.remove("on"), !hits.length) return toast("No subtitles found in your languages for this " + (o.kind === "ep" ? "episode" : "movie"), "info", 5e3);
      let v = await dialog({
        title: "Subtitles online",
        text: "From OpenSubtitles \xB7 each new download counts towards your daily limit",
        options: hits.slice(0, 25).map((h2, i2) => ({ label: langName(h2.lang) + (h2.ai ? " \xB7 machine translated" : "") + (h2.hi ? " \xB7 for the hard of hearing" : ""), sub: (h2.name || "Subtitle").slice(0, 80) + " \xB7 " + h2.dl + " downloads", value: String(i2) }))
      });
      if (v == null || this.cur !== o) return;
      let h = hits[+v];
      toast("Downloading\u2026", "sub", 8e3);
      try {
        let r = await downloadSub(o, h);
        if (this.cur !== o) return;
        this.extOn(r.sub), toast(langName(h.lang) + " subtitles on" + (r.remaining != null ? " \xB7 " + r.remaining + " downloads left today" : ""), "check", 4500);
      } catch (e) {
        toast(e.message, "info", 6e3);
      }
    },
    async subTiming() {
      let o = this.cur, sub = this.ext;
      if (!sub) return;
      let v = await dialog({ title: "Subtitle timing", text: "If the words come too late, pick an earlier time (minus).", options: [-3, -2, -1, -0.5, 0, 0.5, 1, 2, 3].map((s) => ({ label: (s > 0 ? "+" : "") + s + " s", sub: s < 0 ? "Earlier" : s > 0 ? "Later" : "As downloaded", value: String(s), on: (sub.off || 0) === -s })) });
      v != null && (sub.off = -+v, saveSubOffset(o, sub));
    },
    saveProgress() {
      if (this.mode !== "vod" || this.cur.kind === "catchup") return;
      let o = this.cur, b = backend(), t = b.time || this.t, d = b.duration || this.dur;
      !d || t < 5 || (o.kind === "movie" || o.kind === "media" ? setProgress(o.item.id, t, d, { kind: o.kind }) : setProgress(o.ep.id, t, d, { kind: "ep", sid: o.item.id }));
    },
    close(silent2) {
      this.stopTimers(), clearTimeout(this.trickT), this.mode === "vod" && pause(), this.extOff(), (this.mode === "live" || this.mode === "vod") && this.setSleepSilent(), this.mode === "vod" && this.saveProgress(), backend().close();
      let wasFull = this.mode === "live" || this.mode === "vod";
      if (this.mode = null, this.url = null, spin(!1), wasFull) {
        ui().classList.remove("on", "zapping"), ui().innerHTML = "", document.getElementById("app").classList.remove("hidden"), nav.popLayer();
        let cb = this.onClose;
        this.onClose = null, cb && !silent2 && cb();
      }
    },
    stopTimers() {
      clearInterval(this.wdT), clearTimeout(this.reconT), this.reconT = void 0, clearTimeout(this.slowT), clearInterval(this.saveT), clearTimeout(this.hideT), clearTimeout(this.numT), clearTimeout(this.seekT), clearInterval(this.upT), clearInterval(this.clockT);
    },
    // ---- auto-reconnect: a channel or film that errors, ends early or freezes is reopened ----
    // (films and catch-up continue from the same moment)
    startWatch() {
      clearInterval(this.wdT), this.lastTick = Date.now(), this.bufSince = 0, this.wdT = setInterval(() => {
        if (this.mode !== "live" && this.mode !== "vod" || this.suspended || this.reconT || this.livePaused || this.gaveUp && !this.slowOpen) return;
        if (this.mode === "vod" && backend().paused) return this.lastTick = Date.now();
        let now = Date.now(), frozen = this.playingSince && now - this.lastTick > 15e3, stuck = this.bufSince && now - this.bufSince > (this.mode === "vod" && !this.playingSince ? 45e3 : 2e4);
        (frozen || stuck) && this.reconnect(frozen ? "frozen" : "buffering");
      }, 4e3);
    },
    // Where a film should continue from: the last moment it showed, not the player's (reset) clock.
    resumeAt() {
      if (this.mode !== "vod") return 0;
      let t = this.t || backend().time || 0;
      return t > 5 ? t : 0;
    },
    reconnect(why) {
      if (!this.url || this.mode !== "live" && this.mode !== "vod") return;
      this.playingSince && Date.now() - this.playingSince > 6e4 && (this.retries = 0, this.slow = 0), this.retries = (this.retries || 0) + 1;
      let at2 = this.resumeAt(), max2 = this.okRun ? RETRY_WAIT.length : 4;
      if (this.playingSince = 0, this.bufSince = 0, this.slowOpen = !1, this.retries > max2) return this.giveUp(at2);
      let wait = RETRY_WAIT[this.retries - 1], m = $(".pl-msg", ui());
      m && !m.classList.contains("recon") && (m.remove(), m = null), m || (m = document.createElement("div"), m.className = "pl-msg recon", ui().appendChild(m)), m.innerHTML = '<div class="h">Reconnecting\u2026</div><div class="m">The stream ' + (why === "frozen" ? "froze" : why === "buffering" ? "stopped loading" : "dropped") + ". Attempt " + this.retries + " of " + max2 + ".</div>", spin(!0), clearTimeout(this.reconT);
      let mode = this.mode, cur2 = this.cur;
      mode === "live" && cur2 && (this.cands || (this.cands = backupUrls(cur2, this.url)), this.retries >= 2 && this.cands.length > 1 && (this.url = this.cands[(this.retries - 1) % this.cands.length]));
      let url = this.url;
      wait && backend().close(), this.reconT = setTimeout(() => {
        this.reconT = null, !(this.url !== url || this.mode !== mode || this.suspended) && (this.lastTick = Date.now(), backend().open(url, at2, (t, v) => this._ev(t, v)));
      }, wait);
    },
    // Quick tries are used up. A stream that was playing keeps being tried every 30 s for 10 minutes.
    giveUp(at2) {
      clearTimeout(this.slowT), spin(!1), backend().close();
      let tries = this.retries - 1;
      if (this.retries = RETRY_WAIT.length, !this.okRun) {
        this.showMsg("This stream could not be played", "It did not start after " + tries + " tries. Press OK to try again."), this.gaveUp = !0;
        return;
      }
      if (this.okRun && (this.slow || 0) < SLOW_TRIES) {
        this.showMsg("This stream keeps dropping", "Tivi keeps trying every 30 seconds. Press OK to try now."), this.gaveUp = !0;
        let url0 = this.url, mode = this.mode;
        this.slowT = setTimeout(() => {
          if (!this.gaveUp || this.url !== url0 || this.mode !== mode || this.suspended) return;
          this.slow = (this.slow || 0) + 1, mode === "live" && this.cands && this.cands.length > 1 && (this.url = this.cands[this.slow % this.cands.length]);
          let url = this.url;
          this.slowOpen = !0, this.lastTick = Date.now(), spin(!0), backend().open(url, at2, (t, v) => this._ev(t, v));
        }, 3e4);
        return;
      }
      this.showMsg("This stream keeps dropping", "Tivi tried to reconnect " + (tries + (this.slow || 0)) + " times. Press OK to try again."), this.gaveUp = !0;
    },
    // OK on the message: try again now, with a fresh set of quick tries.
    retryNow() {
      clearTimeout(this.slowT), this.gaveUp = !1, this.retries = 0, this.slow = 0, this.reconnect("error");
    },
    _ev(type, v) {
      if (type === "buffering") {
        if (spin(!!(v && this.mode !== "preview")), this.mode === "preview") {
          let box = $("#live-prev-msg");
          box && v && (box.textContent = "Loading the preview\u2026");
        }
        this.bufSince = v ? this.bufSince || Date.now() : 0;
      } else if (type === "playing") {
        if (spin(!1), this.err = null, this.gaveUp = !1, this.mode === "preview") {
          let box = $("#live-prev-msg");
          box && (box.textContent = "");
        }
        this.playingSince = Date.now(), this.okRun = !0, this.slowOpen = !1, clearTimeout(this.slowT), this.mode === "live" && this.cur && this.cands && this.url !== this.cands[0] && this.url !== liveHls(this.cands[0]) && rememberBackup(this.cur, this.url), this.lastTick = Date.now(), this.bufSince = 0;
        let m = $(".pl-msg", ui());
        m && m.remove(), this.mode === "vod" && this.updateVod(), (this.mode === "live" || this.mode === "vod") && setTimeout(() => {
          this.applyAudioPref(), this.showRes();
        }, 300), this.mode === "live" && setTimeout(() => this.showRes(), 3e3);
      } else if (type === "time")
        v !== this.t && (this.lastTick = Date.now()), this.t = v, this.mode === "vod" && this.updateVod();
      else if (type === "ended")
        this.mode === "vod" && this.endedEarly() ? this.reconnect("ended") : this.mode === "vod" ? this.onEnded() : this.mode === "live" && this.reconnect("ended");
      else if (type === "error") {
        if (this.err = v, this.mode === "live" || this.mode === "vod")
          return this.reconT ? void 0 : (this.bufSince = 0, this.okRun || (this.retries || 0) < 2 ? this.reconnect("error") : (spin(!1), this.gaveUp = !0, backend().close(), this.showMsg("This stream could not be played", niceErr(v) + " \xB7 Press OK to try again.")));
        if (spin(!1), this.mode === "preview") {
          let box = $("#live-prev-msg");
          box && (box.textContent = "This channel is not available right now.");
        } else this.showMsg("This stream could not be played", niceErr(v));
      } else if (type === "subtitle" && !this.ext) {
        let s = $(".pl-sub", ui());
        s && (s.innerHTML = v ? "<span>" + esc(v).replace(/\n/g, "<br>") + "</span>" : "");
      }
    },
    showMsg(title, detail) {
      clearTimeout(this.reconT), this.reconT = void 0;
      let m = $(".pl-msg", ui());
      m || (m = document.createElement("div"), ui().appendChild(m)), m.className = "pl-msg", m.innerHTML = '<div class="h" style="font-size:32px;font-weight:700;margin-bottom:10px">' + esc(title) + '</div><div class="m">' + esc(detail || "") + '</div><div class="m" style="margin-top:16px;font-size:20px">' + (this.mode === "live" ? "Try another channel with CH \u25B2\u25BC, or press BACK." : "Press BACK to go back.") + "</div>";
    },
    _openUI() {
      let u = ui();
      u.classList.add("on"), u.classList.remove("sub-s", "sub-l", "sub-bg"), (settings.subSize === "s" || settings.subSize === "l") && u.classList.add("sub-" + settings.subSize), settings.subBg && u.classList.add("sub-bg"), (!nav.top() || nav.top().el !== u) && nav.pushLayer(u, this.handler()), clearInterval(this.clockT), this.clockT = setInterval(() => {
        let c = $(".pl-clock", u);
        c && (c.textContent = hhmm(Date.now()));
      }, 15e3);
    },
    // ------------------------------------------------------------ live UI
    renderLive() {
      let ch = this.cur, nn = epgNow(ch), now = nn && nn.now, next = nn && nn.next, p = now ? clamp((Date.now() - now[0]) / (now[1] - now[0]) * 100, 0, 100) : 0, zapOpen = this.zapOpen;
      ui().innerHTML = '<div class="pl-sub" style="position:absolute;left:0;right:0;bottom:120px;text-align:center;font-size:40px;text-shadow:0 2px 8px #000;z-index:1"></div><div class="pl-bot" id="pl-banner" style="padding-top:300px"><div class="row" style="margin-bottom:22px">' + logoTile(ch, 104) + '<div class="fill" style="margin-left:26px"><div class="row"><span class="h" style="font-size:30px;font-weight:600;color:var(--acc);margin-right:16px">' + ch.num + '</span><span class="h ell" style="font-size:44px;font-weight:700;margin-right:16px;max-width:900px">' + esc(ch.name) + '</span><span class="badge">LIVE</span><span class="badge out" id="pl-res" style="margin-left:10px;background:rgba(255,255,255,.12);border:0;display:none"></span>' + (isFav(ch.id) ? '<span style="color:var(--acc);margin-left:14px">' + ic("heartf", 30) + "</span>" : "") + '</div><div class="ell" style="font-size:26px;margin-top:6px">' + (now ? esc(now[2]) : '<span class="m">' + esc(ch.group) + "</span>") + '</div></div><div style="text-align:right"><div class="h pl-clock" style="font-size:44px;font-weight:600">' + hhmm(Date.now()) + '</div><div class="m" style="font-size:20px">' + dayLabel(Date.now()) + '</div></div></div><div class="row pl-tl" id="pl-tl" data-f data-act="tl" style="font-size:20px"><span class="m">' + (now ? hhmm(now[0]) : "Live") + '</span><div class="fill" style="position:relative;margin:0 20px"><div class="bar" style="height:8px"><i style="width:' + (now ? p : 100) + '%"></i></div><b id="pl-tl-mark" style="display:none"></b></div><span class="m" id="pl-tl-end">' + (now ? hhmm(now[1]) : "") + '</span><span id="pl-tl-lab" class="badge" style="display:none;margin-left:16px"></span></div>' + (next ? '<div style="font-size:21px;margin-bottom:26px"><span class="m" style="font-size:17px;font-weight:600;letter-spacing:.1em;margin-right:12px">NEXT</span>' + hhmm(next[0]) + " " + esc(next[2]) + "</div>" : "") + '<div class="row" id="pl-ctl" style="margin:4px 0 22px' + (this.ctl ? "" : ";display:none") + '"><button class="btn" data-f data-act="lpp">' + ic(this.livePaused ? "play" : "pause", 26) + (this.livePaused ? "Continue" : "Pause") + "</button>" + (canCatchup(ch) && now && Date.now() - now[0] > 6e4 ? '<button class="btn" data-f data-act="lstart">' + ic("restart", 24) + "From the start</button>" : "") + (canCatchup(ch) ? '<button class="btn" data-f data-act="lrw">' + ic("back10", 24) + "Back 5 min</button>" : "") + '<button class="btn" data-f data-act="lch">' + ic("list", 24) + 'Channels</button><button class="btn" data-f data-act="opts">' + ic("settings", 24) + 'Options</button><button class="btn" data-f data-act="audio">' + ic("audio", 24) + 'Audio</button><button class="btn" data-f data-act="subs">' + ic("sub", 24) + 'Subtitles</button><button class="btn" data-f data-act="fav" style="margin-right:0">' + ic(isFav(ch.id) ? "heartf" : "heart", 24) + 'Favourite</button></div><div style="position:relative;height:30px">' + hints([["CH \u25B2\u25BC", "Change channel"], settings.upDown === "channels" ? null : ["\u25B2\u25BC", "Line and buttons"], ["\u25C0", "Channels \xB7 \u25C0\u25C0 Folders"], ["\u25B6", "Recent"], ["red", "Favourites"], ["green", "Options"], ["yellow", "Audio"], ["blue", "Subtitles"]]).replace("kbd-hints", 'kbd-hints" style="left:0;bottom:0') + '</div></div><div class="zapf' + (zapOpen && this.zapFolders ? "" : " off") + '"><div class="eyebrow" style="padding:0 14px 12px">Folders</div><div id="zapf-list"></div></div><div class="zap' + (zapOpen ? "" : " off") + (zapOpen && this.zapFolders ? " shift" : "") + (this.zapRecent ? " right" : "") + '"><div class="eyebrow ell" id="zap-head" style="padding:0 14px 12px"></div><div id="zap-list"></div></div>', this.zapList || (this.zapList = this.list, this.zapName = this.listName), this.zapFolderList = liveGroupsVisible(), this.zapFvl = new VList($("#zapf-list", ui()), {
        count: this.zapFolderList.length,
        rowH: folderRowH(),
        height: 860,
        index: Math.max(0, this.zapFolderList.indexOf(this.zapName)),
        render: (i2, st) => folderRow(this.zapFolderList[i2], i2, st, { sel: this.zapFolderList[i2] === this.zapName })
      }), this.zapVl = new VList($("#zap-list", ui()), {
        count: this.zapList.length,
        rowH: 86,
        height: 860,
        index: Math.max(0, this.zapList.indexOf(ch)),
        render: (i2, st) => {
          let c = this.zapList[i2], nn2 = epgNow(c);
          return '<div class="chr' + (c === this.cur ? " playing" : "") + '" data-f data-vi="' + i2 + '" style="' + st + 'height:78px;padding:0 14px"><span class="num" style="width:50px">' + c.num + "</span>" + logoTile(c, 46) + '<div class="fill"><div class="nm ell" style="font-size:19px">' + esc(c.name) + '</div><div class="pg ell" style="font-size:15px">' + esc(nn2 && nn2.now ? nn2.now[2] : c.group) + "</div></div></div>";
        }
      }), this.zapHead(), this.showRes(), zapOpen && this.zapFolders ? this.zapFvl.focusIndex(this.zapFvl.index) : zapOpen ? this.zapVl.focusIndex(this.zapVl.index) : this.ctl ? nav.focus($("#pl-tl", ui())) : nav.cur = null, this.livePaused && this.pauseBadge(!0);
    },
    // Resolution of what is actually playing, e.g. "1080p · 50fps".
    resLabel() {
      let i2 = backend().videoInfo && backend().videoInfo();
      return !i2 || !i2.h ? "" : (i2.h >= 2e3 ? "4K" : i2.h >= 1e3 ? "1080p" : i2.h >= 700 ? "720p" : i2.h + "p") + (i2.fps ? " \xB7 " + i2.fps + "fps" : "");
    },
    showRes() {
      let b = $("#pl-res", ui());
      if (!b) return;
      let t = this.resLabel();
      b.textContent = t, b.style.display = t ? "" : "none";
    },
    zapHead() {
      let h = $("#zap-head", ui());
      h && (h.textContent = (this.zapName ? folderName(this.zapName) : "Channels") + " \xB7 " + this.zapList.length);
    },
    // Second press of LEFT: show the folder list next to the channels.
    openFolders(open3) {
      this.zapFolders = open3;
      let f = $(".zapf", ui()), z = $(".zap", ui());
      !f || !z || (f.classList[open3 ? "remove" : "add"]("off"), z.classList[open3 ? "add" : "remove"]("shift"), open3 ? (this.zapFolderList = liveGroupsVisible(), this.zapFvl.refresh(this.zapFolderList.length, Math.max(0, this.zapFolderList.indexOf(this.zapName))), this.zapFvl.focusIndex(this.zapFvl.index)) : this.zapVl.focusIndex(this.zapVl.index));
    },
    pickFolder(g) {
      this.zapName = g, this.zapList = channelsIn(g), this.zapFvl.refresh(), this.zapVl.refresh(this.zapList.length, Math.max(0, this.zapList.indexOf(this.cur))), this.zapHead(), this.zapList.length ? this.openFolders(!1) : toast("This folder is empty");
    },
    showBanner() {
      let u = ui();
      u.classList.remove("idle"), clearTimeout(this.hideT), !this.zapOpen && !this.ctl && (this.hideT = setTimeout(() => u.classList.add("idle"), 5e3));
    },
    openZap(open3, recent) {
      this.zapOpen = open3;
      let z = $(".zap", ui());
      if (z) {
        if (open3 && (this.zapRecent = !!recent, z.classList[recent ? "add" : "remove"]("right"), recent))
          return this.zapList = channelsIn(RECENT).filter((c) => c !== this.cur), this.zapList.length ? (this.zapName = "Recently watched", this.zapVl.refresh(this.zapList.length, 0), this.zapHead(), z.classList.remove("off"), ui().classList.add("zapping"), ui().classList.remove("idle"), clearTimeout(this.hideT), this.zapVl.focusIndex(0)) : (this.zapOpen = !1, this.zapRecent = !1, z.classList.remove("right"), toast("No other channels watched yet", "clock"));
        z.classList[open3 ? "remove" : "add"]("off"), open3 || this.openFolders(!1), ui().classList[open3 ? "add" : "remove"]("zapping"), open3 ? (ui().classList.remove("idle"), clearTimeout(this.hideT), (this.zapList !== this.list || this.zapStale) && (this.zapStale = !1, this.zapList = this.list, this.zapName = this.listName, this.zapVl.refresh(this.zapList.length, 0), this.zapHead()), this.zapVl.focusIndex(Math.max(0, this.list.indexOf(this.cur)))) : (nav.cur && nav.cur.classList.remove("focused"), nav.cur = null, this.zapRecent && (this.zapRecent = !1, setTimeout(() => {
          let zz = $(".zap", ui());
          zz && !this.zapOpen && zz.classList.remove("right");
        }, 320), this.zapList = this.list, this.zapName = this.listName, this.zapStale = !0), this.showBanner());
      }
    },
    numInput(d) {
      this.num = (this.num || "") + d;
      let box = $(".numbox", ui());
      box || (box = document.createElement("div"), box.className = "numbox", ui().appendChild(box)), box.textContent = this.num, clearTimeout(this.numT), this.numT = setTimeout(() => {
        let n = +this.num;
        this.num = "", box.remove();
        let ch = cat.data.live[n - 1];
        ch ? (this.list.indexOf(ch) < 0 && (this.list = cat.data.live), this.switchTo(ch)) : toast("There is no channel " + n);
      }, 1500);
    },
    // ------------------------------------------------------------ VOD UI
    renderVod() {
      let o = this.cur, title = (o.kind === "ep", o.item.name), eyebrow = o.kind === "catchup" ? "Catch-up \xB7 " + o.ch.name + " \xB7 " + dayLabel(o.prog[0]) + " " + hhmm(o.prog[0]) : o.kind === "ep" ? "S" + o.ep.s + " \xB7 E" + o.ep.e + (o.ep.t && o.ep.t !== o.item.name ? " \xB7 " + o.ep.t : "") : o.kind === "media" ? "My media" + (o.item.sub ? " \xB7 " + o.item.sub : "") : "Movie" + (o.item.year ? " \xB7 " + o.item.year : ""), hasNext = o.kind === "ep" && nextEpisode(o.item, o.ep);
      ui().innerHTML = '<div class="pl-sub" style="position:absolute;left:0;right:0;bottom:150px;text-align:center;font-size:42px;text-shadow:0 2px 8px #000;z-index:1"></div><div class="pl-skip" id="pl-skip">' + ic("next", 26) + '<span>Skip intro</span><kbd>OK</kbd></div><div class="pl-top"><div><div class="eyebrow ell" style="max-width:1300px">' + esc(eyebrow) + '</div><div class="h ell" style="font-size:48px;font-weight:700;margin-top:6px;max-width:1400px">' + esc(title) + '</div></div><div class="h pl-clock" style="font-size:40px;font-weight:600">' + hhmm(Date.now()) + '</div></div><div class="pl-bot"><div class="ptimes"><span id="pt-cur">0:00</span><span class="m" id="pt-left"></span></div><div class="seek" data-f id="pl-seek" data-act="seek"><i id="pl-fill"></i><b id="pl-knob"></b><div class="pl-prev" id="pl-prev"><canvas width="240" height="135"></canvas><span></span></div></div><div class="row" style="justify-content:space-between"><div class="row"><button class="btn icon" data-f data-act="rw" aria-label="Back 10 seconds">' + ic("back10", 34) + '</button><button class="btn pri icon" data-f data-act="pp" id="pl-pp" style="border-radius:50%;padding:24px" aria-label="Play or pause">' + ic("pause", 40) + '</button><button class="btn icon" data-f data-act="ff" aria-label="Forward 10 seconds">' + ic("fwd10", 34) + '</button></div><div class="row"><button class="btn" data-f data-act="subs">' + ic("sub", 26) + 'Subtitles</button><button class="btn" data-f data-act="sound">' + ic("audio", 26) + "Sound</button>" + (o.kind === "movie" ? '<button class="btn" data-f data-act="restart">' + ic("restart", 26) + "Start over</button>" : "") + '<button class="btn" data-f data-act="opts">' + ic("list", 24) + "Options</button>" + (hasNext ? '<button class="btn" data-f data-act="next" style="margin-right:0">' + ic("next", 24) + "Next episode</button>" : "") + "</div></div></div>", nav.focus($("#pl-pp", ui()));
    },
    updateVod() {
      let b = backend(), d = b.duration || this.dur;
      d && (this.dur = d);
      let t = this.seekTarget != null ? this.seekTarget : this.t, pc = d ? clamp(t / d * 100, 0, 100) : 0, f = $("#pl-fill"), k = $("#pl-knob");
      f && (f.style.width = pc + "%"), k && (k.style.left = pc + "%");
      let c = $("#pt-cur"), l = $("#pt-left");
      c && (c.textContent = fmtTime(t));
      let sp = b.speed || 1;
      l && (l.textContent = d ? "\u2212" + fmtTime(d - t) + " \xB7 ends " + hhmm(Date.now() + (d - t) / sp * 1e3) + (sp !== 1 ? " \xB7 " + sp + "\xD7" : "") : "");
      let pp = $("#pl-pp");
      pp && (pp.innerHTML = ic(b.paused ? "play" : "pause", 40)), this.drawPreview(pc), this.introCheck();
    },
    // Scene preview above the seek bar while jumping (pictures from trick.js).
    drawPreview(pc) {
      let box = $("#pl-prev");
      if (!box) return;
      if (this.seekTarget == null) {
        box.classList.remove("on");
        return;
      }
      let pic = at(this.vodId(), this.seekTarget), cv = box.firstChild, w = $("#pl-seek").offsetWidth || 1740;
      if (box.classList.toggle("on", !0), box.classList.toggle("nopic", !pic), pic)
        try {
          cv.getContext("2d").drawImage(pic, 0, 0, 240, 135);
        } catch (e) {
          box.classList.add("nopic");
        }
      box.lastChild.textContent = fmtTime(this.seekTarget);
      let half = pic ? 196 : 70;
      box.style.left = clamp(pc / 100 * w, half - 90, w - half + 90) + "px";
    },
    vodId() {
      let o = this.cur;
      return o ? o.kind === "ep" ? o.ep.id : o.item && o.item.id : null;
    },
    showControls() {
      let u = ui();
      u.classList.remove("idle"), clearTimeout(this.hideT), this.hideT = setTimeout(() => {
        backend().paused || u.classList.add("idle");
      }, 5e3);
    },
    seekBy(sec) {
      let now = Date.now();
      this.seekStreak = now - (this.seekLast || 0) < 700 ? (this.seekStreak || 0) + 1 : 0, this.seekLast = now;
      let step = this.seekStreak > 12 ? 120 : this.seekStreak > 6 ? 60 : this.seekStreak > 2 ? 30 : 10, base = this.seekTarget != null ? this.seekTarget : this.t;
      this.seekTarget = clamp(base + (sec > 0 ? step : -step), 0, Math.max(0, (this.dur || 1e9) - 3)), this.updateVod(), this.showControls(), clearTimeout(this.seekT), this.seekT = setTimeout(() => this.seekCommit(), count(this.vodId()) ? 1500 : 650);
    },
    seekCommit() {
      if (clearTimeout(this.seekT), this.seekTarget == null) return;
      let from = this.t, to = this.seekTarget;
      backend().seek(to), this.t = to, this.seekTarget = null, this.introLearn(from, to), this.updateVod();
    },
    seekCancel() {
      clearTimeout(this.seekT), this.seekTarget = null, this.updateVod();
    },
    // ---- Skip intro: Tivi learns it from you. Jump over the intro once in an episode, and the next
    // episodes of that series offer "Skip intro" at the same spot (OK skips it).
    introLearn(from, to) {
      let o = this.cur;
      !o || o.kind !== "ep" || from > 420 || to - from < 20 || to - from > 240 || (state.intro = state.intro || {}, state.intro[o.item.id] = [Math.max(0, Math.round(from) - 5), Math.round(to)], saveState());
    },
    introSpan() {
      let o = this.cur;
      return o && o.kind === "ep" && state.intro && state.intro[o.item.id];
    },
    introCheck() {
      let el2 = $("#pl-skip");
      if (!el2) return;
      let sp = this.introSpan(), t = this.t || 0, on2 = !!(sp && this.seekTarget == null && t >= sp[0] && t < sp[1] - 4 && !this.introDone);
      el2.classList.toggle("on", on2);
    },
    skipIntro() {
      let sp = this.introSpan();
      return sp ? (this.introDone = !0, backend().seek(sp[1]), this.t = sp[1], this.updateVod(), !0) : !1;
    },
    togglePause() {
      let b = backend();
      b.paused ? b.play() : b.pause(), setTimeout(() => this.updateVod(), 50), this.showControls(), b.paused && this.saveProgress();
    },
    async pickTrack(type) {
      let b = backend(), list = b.tracks(type);
      if (list.length < 2 && type === "AUDIO") return toast(this.mode === "live" ? "This channel has one audio track" : "This video has one audio track");
      let cur2 = b.currentTrack(type), online = type === "TEXT" && this.mode === "vod" && this.cur && (this.cur.kind === "movie" || this.cur.kind === "ep"), opts = (type === "TEXT" ? [{ label: "Off", value: -1, on: cur2 < 0 && !this.ext }] : []).concat(list.map((t) => ({ label: t.label, value: t.id, on: t.id === cur2 && !this.ext })));
      if (online && (this.ext && opts.push({ label: langName(this.ext.lang) + " (online)", sub: (this.ext.name || "").slice(0, 70), value: "#on", on: !0 }, { label: "Subtitle timing\u2026", sub: this.ext.off ? (this.ext.off < 0 ? "+" : "") + -this.ext.off + " s" : "Words too early or too late? Fix it here", value: "#time" }), opts.push({ label: "Find subtitles online\u2026", sub: subsReady() ? "OpenSubtitles \xB7 " + [settings.osLang1 || "sq", settings.osLang2].filter(Boolean).map(langName).join(", ") : "Add your OpenSubtitles key in Settings \u2192 Subtitles", value: "#find" })), opts.length <= 1 && type === "TEXT") return toast("No subtitles in this video");
      if (online) {
        let v2 = await dialog({ title: "Subtitles", options: opts });
        return v2 == null || v2 === "#on" ? void 0 : v2 === "#find" ? this.findSubs() : v2 === "#time" ? this.subTiming() : (this.ext && (forgetSub(this.cur), this.extOff()), b.setTrack(type, v2));
      }
      let k = this.prefKey(), v = await dialog({ title: type === "TEXT" ? "Subtitles" : "Audio", text: type === "AUDIO" && k ? "Tivi remembers your choice for this " + (this.mode === "live" ? "channel." : "series.") : "", options: opts });
      if (v != null && (b.setTrack(type, v), type === "AUDIO" && k)) {
        let t = list.filter((x2) => x2.id === v)[0];
        state.audioPref = state.audioPref || {}, v === list[0].id ? delete state.audioPref[k] : state.audioPref[k] = t ? t.label : v, saveState();
      }
    },
    // What a remembered audio language belongs to: the channel, or the series.
    prefKey() {
      return this.mode === "live" && this.cur ? this.cur.id : this.mode === "vod" && this.cur && this.cur.kind === "ep" ? this.cur.item.id : null;
    },
    applyAudioPref() {
      let k = this.prefKey(), want = k && state.audioPref && state.audioPref[k];
      if (!want) return;
      let b = backend(), t = b.tracks("AUDIO").filter((x2) => x2.label === want)[0];
      t && b.currentTrack("AUDIO") !== t.id && b.setTrack("AUDIO", t.id);
    },
    // Picture size, remembered per channel / movie / series.
    picKey() {
      let c = this.cur;
      return c ? this.mode === "live" ? c.id : c.kind === "catchup" ? c.ch.id : c.item.id : null;
    },
    picMode() {
      let k = this.picKey();
      return k && state.picture && state.picture[k] || settings.pictureSize || "fit";
    },
    applyPicture() {
      backend().setPicture(this.picMode());
    },
    async pickPicture() {
      let cur2 = this.picMode(), v = await dialog({ title: "Picture size", text: "Remembered for this " + (this.mode === "live" ? "channel." : this.cur.kind === "ep" ? "series." : "video."), options: PIC.map((p) => ({ label: p[1], sub: p[2], value: p[0], on: p[0] === cur2 })) });
      if (v == null) return;
      let k = this.picKey();
      state.picture = state.picture || {}, v === (settings.pictureSize || "fit") ? delete state.picture[k] : state.picture[k] = v, saveState(), this.applyPicture();
    },
    // ---- sleep timer ----
    setSleep(min) {
      clearInterval(this.sleepT), this.sleepAt = min ? Date.now() + min * 6e4 : 0, this.sleepWarned = !1;
      let w = $(".sleep-warn", ui());
      if (w && w.remove(), !min) return toast("Sleep timer off", "clock");
      toast("Tivi will stop playing in " + min + " minutes", "clock"), this.sleepT = setInterval(() => this.sleepTick(), 5e3);
    },
    sleepLeft() {
      return this.sleepAt ? Math.max(0, Math.ceil((this.sleepAt - Date.now()) / 6e4)) : 0;
    },
    sleepTick() {
      if (!this.sleepAt) return clearInterval(this.sleepT);
      if (this.mode !== "live" && this.mode !== "vod") return this.setSleepSilent();
      let left = this.sleepAt - Date.now();
      if (left <= 0) {
        this.setSleepSilent(), this.close(), toast("Sleep timer: playback stopped", "clock", 8e3);
        return;
      }
      if (left <= 6e4) {
        let w = $(".sleep-warn", ui());
        w || (w = document.createElement("div"), w.className = "pl-msg sleep-warn", ui().appendChild(w)), w.innerHTML = '<div class="h" style="font-size:32px;font-weight:700;margin-bottom:10px">Still watching?</div><div class="m">Playback stops in ' + Math.ceil(left / 1e3) + " seconds. Press OK to keep watching.</div>", this.sleepWarned = !0, clearInterval(this.sleepT), this.sleepT = setInterval(() => this.sleepTick(), 1e3);
      }
    },
    setSleepSilent() {
      clearInterval(this.sleepT), this.sleepAt = 0, this.sleepWarned = !1;
      let w = $(".sleep-warn", ui());
      w && w.remove();
    },
    async pickSleep() {
      let left = this.sleepLeft(), v = await dialog({ title: "Sleep timer", text: left ? "Stops in " + left + " min." : "Stop playing after:", options: SLEEP.map((m) => ({ label: m ? m + " minutes" : "Off", value: m, on: m === 0 && !left })) });
      v != null && this.setSleep(v);
    },
    soundLabel() {
      let m = SOUND.filter((x2) => x2[0] === (settings.soundMode || "off"))[0] || SOUND[0], b = backend();
      return b instanceof HtmlBackend ? m[1] + (m[0] === "voice" ? " \xB7 " + VOICE[(+settings.voiceLvl || 2) - 1][1].toLowerCase() : "") + (b.fxOn || m[0] === "off" ? "" : " \xB7 not for this film") : hasAV() && fxSupported() ? "Needs the web player for films" : "Not on this TV";
    },
    // Sound: modes (clear voice, night, louder, bass, cinema), voice strength, lip sync, audio track.
    async soundMenu() {
      let b = backend(), tracks = b.tracks("AUDIO"), web = b instanceof HtmlBackend, cur2 = settings.soundMode || "off", opts = [];
      web && fxSupported() && !ls.get("fxBroken", 0) ? (SOUND.forEach((m2) => opts.push({ label: m2[1], sub: m2[2], value: "m:" + m2[0], on: m2[0] === cur2 })), cur2 === "voice" && opts.push({ label: "Voice boost strength", sub: VOICE[(+settings.voiceLvl || 2) - 1][1], value: "lvl" }), opts.push({ label: "Sound ahead of the picture?", sub: settings.audioDelay ? "Sound delayed by " + settings.audioDelay + " ms" : "Delay the sound to match lips", value: "sync" }), !b.fxOn && (cur2 !== "off" || settings.audioDelay) && opts.unshift({ label: "Not available for this film", sub: "Its server doesn\u2019t let apps change the sound. Other films may work.", value: "x" })) : hasAV() && this.mode === "vod" && !web ? (opts.push({ label: "Use the web player for films", sub: "Needed for Clear voice, Night and the other sound modes. The film restarts where it is. Live TV stays on the Samsung player.", value: "web" }), opts.push({ label: "Tip: the TV\u2019s own Amplify mode", sub: "Samsung Settings \u2192 Sound \u2192 Sound Mode \u2192 Amplify also makes voices clearer", value: "x" })) : hasAV() && !web ? opts.push({ label: "Sound modes are for films", sub: "Open a film or episode and press YELLOW", value: "x" }) : opts.push({ label: "Sound modes don\u2019t work on this TV", sub: "The TV doesn\u2019t let apps change the sound", value: "x" }), hasAV() && this.mode === "vod" && web && settings.vodWeb && opts.push({ label: "Back to the Samsung player for films", sub: "Turns sound modes off; the film restarts where it is", value: "av" }), tracks.length > 1 && opts.push({ label: "Audio track", sub: (tracks.filter((t) => t.id === b.currentTrack("AUDIO"))[0] || tracks[0]).label + " \xB7 " + tracks.length + " tracks", value: "track" });
      let v = await dialog({ title: "Sound", options: opts });
      if (v == null || v === "x") return;
      if (v === "track") return this.pickTrack("AUDIO");
      if (v === "web" || v === "av") return this.switchVodEngine(v === "web");
      if (v === "lvl") {
        let l = await dialog({ title: "Voice boost strength", options: VOICE.map((x2) => ({ label: x2[1], value: x2[0], on: x2[0] === (+settings.voiceLvl || 2) })) });
        return l == null ? void 0 : (settings.voiceLvl = l, saveSettings(), apply(b.v), toast("Clear voice \xB7 " + VOICE[l - 1][1].toLowerCase(), "audio"));
      }
      if (v === "sync") {
        let d = await dialog({ title: "Sound ahead of the picture?", text: "If voices come before the lips move, delay the sound.", options: SYNC.map((ms) => ({ label: ms ? ms + " ms" : "No delay", value: ms, on: ms === (+settings.audioDelay || 0) })) });
        return d == null ? void 0 : (settings.audioDelay = d, saveSettings(), this.fxChanged(b, d ? "Sound delayed by " + d + " ms" : "No sound delay"));
      }
      let m = v.slice(2);
      settings.soundMode = m, saveSettings(), this.fxChanged(b, (SOUND.filter((x2) => x2[0] === m)[0] || SOUND[0])[1]);
    },
    // A film that isn't wired to the sound chain yet: open it again at the same spot so it is.
    fxChanged(b, msg) {
      if (b.v && b.v._fx)
        return apply(b.v), toast(msg, "audio");
      if (!fxWanted() || !b.url) return toast(msg, "audio");
      if (noCors(b.url) && !/\.m3u8|\/hls\/|\.ts(\?|$)/i.test(b.url)) return toast(msg + " \xB7 not for this film: its server doesn\u2019t allow it", "audio", 5e3);
      toast(msg, "audio");
      let t = this.mode === "vod" ? b.time || this.t : 0;
      b.open(b.url, t, (x2, y) => this._ev(x2, y));
    },
    switchVodEngine(web) {
      let t = backend().time || this.t;
      this.saveProgress(), settings.vodWeb = web ? 1 : 0, saveSettings();
      let o = Object.assign({}, this.cur, { start: t }), cb = this.onClose;
      this.stopTimers(), this.playVod(o, cb), toast(web ? "Films now play in the web player. Pick a sound mode with YELLOW." : "Films play in the Samsung player again", "audio", 5e3);
    },
    async pickSpeed() {
      let b = backend(), v = await dialog({ title: "Playback speed", options: [0.75, 1, 1.25, 1.5, 2].map((r) => ({ label: r === 1 ? "Normal" : r + "\xD7", value: r, on: r === (b.speed || 1) })) });
      v != null && (b.setSpeed(v), this.updateVod(), toast(v === 1 ? "Normal speed" : "Speed " + v + "\xD7", "clock"));
    },
    async options() {
      let left = this.sleepLeft(), opts = [
        { label: "Picture size", sub: PIC.filter((p) => p[0] === this.picMode())[0][1], value: "pic" },
        { label: "Sleep timer", sub: left ? left + " min left" : "Off", value: "sleep" },
        { label: "Audio", sub: "Language or sound track", value: "audio" },
        { label: "Sound mode", sub: this.soundLabel(), value: "sound" },
        { label: "Subtitles", value: "subs" },
        { label: "Sound only", sub: "Screen shows the clock, sound keeps playing", value: "soundonly" },
        { label: "Screensaver", sub: "Stops the channel and shows the screensaver. Any button brings it back", value: "saver" }
      ];
      if (this.mode === "live" && this.cur && canCatchup(this.cur)) {
        opts.unshift({ label: "Rewind 5 minutes", sub: "From the provider\u2019s archive \xB7 BACK returns to live", value: "rew" });
        let nn = epgNow(this.cur);
        nn && nn.now && Date.now() - nn.now[0] > 6e4 && opts.unshift({ label: "Watch from the start", sub: nn.now[2] + " \xB7 started " + hhmm(nn.now[0]), value: "start" });
      }
      this.mode === "live" && opts.push({ label: "Multi-view", sub: "Up to 4 channels on screen at once", value: "multi" }), this.mode === "vod" && backend().setSpeed && opts.splice(2, 0, { label: "Playback speed", sub: (backend().speed || 1) === 1 ? "Normal" : backend().speed + "\xD7", value: "speed" });
      let fid = this.mode === "vod" && this.cur && (this.cur.kind === "movie" || this.cur.kind === "ep") && this.cur.item ? this.cur.item.id : null;
      fid && opts.unshift(isVodFav(fid) ? { label: "Remove from favourites", sub: this.cur.item.name, value: "fav" } : { label: "Add to favourites", sub: this.cur.item.name, value: "fav" });
      let v = await dialog({ title: "Options", options: opts });
      if (v === "fav") return toggleVodFav(fid);
      v === "pic" ? this.pickPicture() : v === "sleep" ? this.pickSleep() : v === "audio" ? this.pickTrack("AUDIO") : v === "speed" ? this.pickSpeed() : v === "subs" ? this.pickTrack("TEXT") : v === "sound" ? this.soundMenu() : v === "soundonly" ? this.soundOnly() : v === "saver" ? this.toSaver() : v === "multi" ? this.multiView() : v === "rew" ? this.liveRewind() : v === "start" && this.fromStart();
    },
    // ---- Multi-view: 2 to 4 live channels at once (web player: Android TV, Fire TV, desktop) ----
    // Sound comes from the tile with the focus. OK makes a tile full screen, BACK keeps the focused one.
    multiView() {
      let sam = !(backend() instanceof HtmlBackend);
      if (this.mode !== "live" || this.mv) return;
      let RECTS = [[0, 0, 960, 540], [960, 0, 960, 540], [0, 540, 960, 540], [960, 540, 960, 540]], mv = this.mv = { ch: [this.cur, null, null, null], be: [backend(), null, null, null], focus: 0 };
      backend().setRect(RECTS[0]), ui().style.display = "none";
      let el2 = document.createElement("div");
      el2.id = "mv", document.getElementById("root").appendChild(el2);
      let draw = (f) => {
        el2.innerHTML = RECTS.map((r, i2) => '<div class="mv-t' + (mv.ch[i2] ? "" : " empty") + '" data-f data-mv="' + i2 + '" style="left:' + r[0] + "px;top:" + r[1] + "px;width:" + r[2] + "px;height:" + r[3] + 'px">' + (mv.ch[i2] ? '<div class="mv-n">' + esc(mv.ch[i2].name) + '<span class="mv-snd">' + ic("audio", 22) + '</span></div><div class="mv-msg" id="mv-msg' + i2 + '"></div>' : '<div class="mv-add">' + ic("plus", 50) + "<div>Add a channel</div></div>") + "</div>").join("") + '<div class="mv-hint">OK: full screen or add \xB7 RED: remove \xB7 BACK: leave multi-view \xB7 ' + (sam ? "Sound comes from the first channel" : "Sound follows the highlighted channel") + "</div>", nav.focus(el2.querySelector('[data-mv="' + (f == null ? mv.focus : f) + '"]'));
      }, sound = (i2) => {
        mv.focus = i2, mv.be.forEach((b, k) => {
          b && b.v && (b.v.muted = sam || k !== i2);
        });
      }, openTile = (i2, ch) => {
        if (!mv.be[i2] && (mv.be[i2] = new HtmlBackend(), sam)) {
          let av = document.getElementById("av-player");
          av && (av.style.display = "");
        }
        let b = mv.be[i2];
        mv.ch[i2] = ch, b.setRect(RECTS[i2]), b.v.muted = sam || i2 !== mv.focus, b.open(urlFor(ch), 0, (t, v) => {
          let m = document.getElementById("mv-msg" + i2);
          m && (m.textContent = t === "error" ? "Not available" : t === "buffering" && v ? "Loading\u2026" : t === "playing" ? "" : m.textContent);
        }), draw(i2), sound(i2);
      }, leave = (keep) => {
        nav.popLayer(), el2.remove(), mv.be.forEach((b, k) => {
          b && k > 0 && (b.close(), b.v.remove());
        }), this.mv = null, backend().setRect(null), backend().v && (backend().v.muted = !1), ui().style.display = "", keep && keep !== this.cur && this.switchTo(keep), this.showBanner();
      };
      nav.pushLayer(el2, {
        onFocus: (t) => {
          let i2 = +t.getAttribute("data-mv");
          mv.ch[i2] ? sound(i2) : mv.focus = i2;
        },
        onSelect: async (t) => {
          let i2 = +t.getAttribute("data-mv");
          if (mv.ch[i2]) return leave(mv.ch[i2]);
          let list = (this.list || []).filter((c) => mv.ch.indexOf(c) < 0).slice(0, 300), ch = await dialog({ title: "Add a channel", options: list.map((c) => ({ label: c.name, sub: c.group, value: c })) });
          ch && this.mv ? openTile(i2, ch) : this.mv && draw(i2);
        },
        onKey: (a) => {
          if (a === "red") {
            let i2 = mv.focus;
            return i2 === 0 || !mv.ch[i2] || (mv.be[i2].close(), mv.ch[i2] = null, draw(i2), sound(0)), !0;
          }
          return !1;
        },
        onBack: () => leave(mv.ch[mv.focus] || mv.ch[0])
      }), draw(0), sound(0), toast(sam ? "Multi-view on Samsung is new: if a tile stays black, this TV can\u2019t play that many at once. Each channel uses one provider connection." : "Multi-view: each channel uses one connection to your provider", "info", sam ? 7e3 : 4500);
    },
    // Radio mode: picture hidden behind the screensaver, sound keeps playing. CH/▲▼ change station; other keys bring the picture back.
    toSaver() {
      this.mode && (this.suspend(), showScreensaver({ onClose: () => this.resume() }));
    },
    soundOnly() {
      if (!this.cur) return;
      let name = () => this.cur && (this.cur.name || this.cur.title) || "";
      showScreensaver({
        style: settings.ssStyle === "cycle" ? "night" : settings.ssStyle,
        playing: name(),
        onKey: (a) => this.mode === "live" && (a === "chup" || a === "chdown" || a === "up" || a === "down") ? (this.zap(a === "chup" || a === "up" ? -1 : 1), setTimeout(() => setPlaying(name()), 50), !0) : !1
      });
    },
    onEnded() {
      let o = this.cur;
      if (this.saveProgress(), o.kind === "ep") {
        let n = nextEpisode(o.item, o.ep);
        if (n) return this.upNext(n);
      }
      this.close();
    },
    upNext(n) {
      let s = 10, box = document.createElement("div");
      box.className = "upnext";
      let draw = () => box.innerHTML = '<div class="eyebrow">Up next in ' + s + 's</div><div class="h" style="font-size:30px;font-weight:700;margin:8px 0 4px">S' + n.s + " \xB7 E" + n.e + '</div><div class="m ell">' + esc(n.t || "") + '</div><div class="m" style="font-size:18px;margin-top:12px">OK to play now \xB7 BACK to stop</div>';
      draw(), ui().appendChild(box), ui().classList.remove("idle"), this.upnext = n, this.upT = setInterval(() => {
        s--, draw(), s <= 0 && (clearInterval(this.upT), this.playNext());
      }, 1e3);
    },
    playNext() {
      let o = this.cur, n = this.upnext || nextEpisode(o.item, o.ep);
      if (this.upnext = null, clearInterval(this.upT), !n) return;
      this.saveProgress(), this.stopTimers();
      let cb = this.onClose;
      this.mode = "vod", this.playVod({ kind: "ep", item: o.item, ep: n, start: 0 }, cb);
    },
    // ------------------------------------------------------------ keys
    handler() {
      let self = this;
      return {
        onKey(a) {
          return self.sleepWarned ? (self.setSleepSilent(), toast("Sleep timer off \xB7 enjoy the rest", "clock"), !0) : a === "back" ? !1 : self.mode === "live" ? self.liveKey(a) : self.mode === "vod" ? self.vodKey(a) : !1;
        },
        onSelect(el2) {
          if (self.mode === "live") {
            let i2 = el2.getAttribute("data-vi");
            if (i2 != null && el2.closest("#zapf-list")) return self.pickFolder(self.zapFolderList[+i2]);
            if (i2 != null) {
              let ch = self.zapList[+i2];
              self.zapRecent ? self.list.indexOf(ch) < 0 && (self.list = channelsIn(ch.group), self.listName = ch.group) : self.zapList !== self.list && (self.list = self.zapList, self.listName = self.zapName), self.openZap(!1), ch !== self.cur && self.switchTo(ch);
            }
            let la = el2.getAttribute("data-act");
            la && self.ctlAct(la);
            return;
          }
          let act = el2.getAttribute("data-act");
          self.showControls(), act === "pp" ? self.togglePause() : act === "rw" ? self.seekBy(-1) : act === "ff" ? self.seekBy(1) : act === "subs" ? self.pickTrack("TEXT") : act === "audio" ? self.pickTrack("AUDIO") : act === "sound" ? self.soundMenu() : act === "next" ? self.playNext() : act === "opts" ? self.options() : act === "restart" ? (backend().seek(0), self.t = 0, self.updateVod()) : act === "seek" && (self.seekTarget != null ? self.seekCommit() : self.togglePause());
        },
        onBack() {
          if (self.mode === "live" && self.ctl) return self.ctlOpen(!1);
          if (self.mode === "live" && self.zapOpen && self.zapFolders) return self.openFolders(!1);
          if (self.mode === "live" && self.zapOpen) return self.openZap(!1);
          if (self.mode === "live" && !ui().classList.contains("idle")) {
            clearTimeout(self.hideT), ui().classList.add("idle");
            return;
          }
          if (self.upnext)
            return self.upnext = null, clearInterval(self.upT), self.close();
          if (self.mode === "vod" && self.seekTarget != null) return self.seekCancel();
          self.close();
        }
      };
    },
    liveKey(a) {
      if (a.charAt(0) === "d" && a.length === 2)
        return this.numInput(a.charAt(1)), !0;
      if (this.zapOpen) {
        let inF = nav.cur && nav.cur.closest && nav.cur.closest("#zapf-list");
        if (this.zapRecent) {
          if (a === "right")
            return this.openZap(!1), !0;
          if (a === "left")
            return this.zapRecent = !1, this.zapStale = !0, this.openZap(!0), !0;
        } else {
          if (a === "left")
            return inF || this.openFolders(!0), !0;
          if (a === "right")
            return inF ? this.openFolders(!1) : this.openZap(!1), !0;
        }
        if (a === "chup" || a === "chdown") return !1;
        let vl = inF ? this.zapFvl : this.zapVl;
        return a === "up" && vl.index === 0 && vl.count > 1 ? (vl.focusIndex(vl.count - 1), !0) : a === "down" && vl.index === vl.count - 1 && vl.count > 1 ? (vl.focusIndex(0), !0) : !1;
      }
      if (this.ctl) {
        this.ctlIdle();
        let onTl = nav.cur && nav.cur.id === "pl-tl";
        if (a === "up" || a === "down")
          return nav.focus(onTl ? $("#pl-ctl .btn", ui()) : $("#pl-tl", ui())), !0;
        if (onTl && (a === "left" || a === "right"))
          return this.scrub(a === "left" ? 1 : -1), !0;
        if (a === "left" || a === "right" || a === "ok") return !1;
        (a === "chup" || a === "chdown") && this.ctlOpen(!1);
      }
      if (this.livePaused) {
        if (a === "left" || a === "rw")
          return this.liveRewind(), !0;
        if (a === "ok" || a === "right")
          return this.livePause("play"), !0;
      }
      if (a === "ok" && this.gaveUp)
        return this.retryNow(), !0;
      if ((a === "up" || a === "down") && settings.upDown !== "channels")
        return this.ctlOpen(!0), !0;
      if (a === "up" || a === "chup")
        return this.zap(-1), !0;
      if (a === "down" || a === "chdown")
        return this.zap(1), !0;
      if (a === "right")
        return this.openZap(!0, !0), !0;
      if (a === "ok" || a === "left" || a === "chlist")
        return this.openZap(!0), !0;
      if (a === "info")
        return this.showBanner(), !0;
      if (a === "yellow")
        return this.pickTrack("AUDIO"), !0;
      if (a === "blue")
        return this.pickTrack("TEXT"), !0;
      if (a === "green" || a === "tools")
        return this.options(), !0;
      if (a === "prech" && this.prevCh)
        return this.switchTo(this.prevCh), !0;
      if (a === "red") {
        let ch = this.cur;
        return favMenu(ch).then(() => {
          this.mode === "live" && this.cur === ch && (this.renderLive(), this.showBanner());
        }), !0;
      }
      return a === "stop" ? (this.close(), !0) : a === "pause" || a === "playpause" || a === "play" ? (this.livePause(a), !0) : (a === "rw" && this.liveRewind(), !0);
    },
    // ---- controls over live TV (UP/DOWN) ----
    ctlOpen(on2) {
      this.ctl = on2, clearTimeout(this.ctlT);
      let c = $("#pl-ctl", ui());
      if (c && (c.style.display = on2 ? "" : "none"), on2)
        this.showBanner(), nav.focus($("#pl-tl", ui())), this.ctlIdle();
      else {
        this.scrubCancel(), nav.cur = null;
        let f = $(".focused", ui());
        f && f.classList.remove("focused"), this.showBanner();
      }
    },
    ctlIdle() {
      clearTimeout(this.ctlT), this.ctlT = setTimeout(() => {
        this.ctl && !this.scrubN && this.mode === "live" && this.ctlOpen(!1);
      }, 1e4);
    },
    ctlAct(a) {
      let ch = this.cur;
      if (a === "tl")
        return this.scrubN ? this.scrubGo() : this.livePause("playpause");
      if (a === "lpp")
        return this.livePause("playpause"), this.renderLive();
      if (a === "lrw")
        return this.ctl = !1, this.liveRewind();
      if (a === "lstart")
        return this.ctl = !1, this.fromStart();
      if (a === "lch")
        return this.ctlOpen(!1), this.openZap(!0);
      if (a === "opts") return this.options();
      if (a === "audio") return this.pickTrack("AUDIO");
      if (a === "subs") return this.pickTrack("TEXT");
      if (a === "fav") return favMenu(ch).then(() => {
        this.mode === "live" && this.cur === ch && this.renderLive();
      });
    },
    // LEFT/RIGHT on the yellow line: pick how far back to go; it opens the archive a moment after the last press.
    scrub(d) {
      let ch = this.cur;
      if (!canCatchup(ch)) {
        toast("This channel has no archive from your provider, so it can only be paused", "info", 4e3);
        return;
      }
      let n = this.scrubN || 0;
      n = d > 0 ? n + (n < 5 ? 1 : 5) : Math.max(0, n - (n <= 5 ? 1 : 5)), n = Math.min(n, 240), this.scrubN = n;
      let at2 = (this.livePaused ? this.livePaused.at : Date.now()) - n * 6e4;
      this.scrubAt = at2;
      let mark = $("#pl-tl-mark", ui()), lab2 = $("#pl-tl-lab", ui()), nn = epgNow(ch), now = nn && nn.now;
      if (mark) {
        let pct2 = now ? clamp((at2 - now[0]) / (now[1] - now[0]) * 100, 0, 100) : 100 - Math.min(100, n / 2.4);
        mark.style.left = pct2 + "%", mark.style.display = n ? "" : "none";
      }
      if (lab2 && (lab2.textContent = n ? "\u2212" + n + " min \xB7 " + hhmm(at2) : "Live", lab2.style.display = ""), clearTimeout(this.scrubT), !n) {
        this.scrubT = setTimeout(() => {
          lab2 && (lab2.style.display = "none");
        }, 1200);
        return;
      }
      this.scrubT = setTimeout(() => this.scrubGo(), 1400);
    },
    scrubGo() {
      clearTimeout(this.scrubT);
      let at2 = this.scrubAt, ch = this.cur;
      this.scrubN = 0, !(!at2 || this.mode !== "live") && (this.ctl = !1, this.livePaused = null, this.pauseBadge(!1), this.timeshift(ch, at2));
    },
    scrubCancel() {
      clearTimeout(this.scrubT), this.scrubN = 0, this.scrubAt = 0;
    },
    // ---- pause and rewind live TV ----
    // Channels with the provider's archive (catch-up) continue exactly where they were paused, and can rewind.
    // Others pause the picture and continue from the TV's buffer (or rejoin live if the provider dropped it).
    livePause(a) {
      let ch = this.cur;
      if (ch) {
        if (this.livePaused) {
          let at2 = this.livePaused.at;
          if (this.livePaused = null, this.pauseBadge(!1), canCatchup(ch) && Date.now() - at2 > 2e4) return this.timeshift(ch, at2);
          backend().play(), this.lastTick = Date.now();
          return;
        }
        a !== "play" && (backend().pause(), this.livePaused = { at: Date.now() }, this.pauseBadge(!0));
      }
    },
    // Joined late? Play the programme that is on now from its beginning (catch-up channels).
    fromStart() {
      let ch = this.cur;
      if (!ch) return;
      let nn = epgNow(ch), now = nn && nn.now;
      if (!canCatchup(ch)) return toast("This channel has no archive from your provider", "info");
      if (!now) return toast("No TV guide for this channel, so Tivi doesn\u2019t know when the programme started", "info", 4500);
      this.livePaused = null, this.pauseBadge(!1), this.timeshift(ch, now[0], now[2]);
    },
    liveRewind() {
      let ch = this.cur;
      if (!ch) return;
      if (!canCatchup(ch)) return toast("Rewind works on channels with catch-up from your provider", "info");
      let from = (this.livePaused ? this.livePaused.at : Date.now()) - 5 * 6e4;
      this.livePaused = null, this.pauseBadge(!1), this.timeshift(ch, from);
    },
    timeshift(ch, from, title) {
      let minute = Math.floor(from / 6e4) * 6e4, prog = [minute, minute + 4 * 36e5, title ? title + " \xB7 from the start" : ch.name + " \xB7 from " + hhmm(minute)], list = this.list, listName = this.listName, back = this.onClose;
      toast("Opening the archive\u2026", "guide"), catchupUrl(ch, prog).then((url) => {
        if (!url) return toast("This channel has no archive");
        this.onClose = null, this.playVod({ kind: "catchup", item: { id: "cu", name: prog[2], url }, ch, prog, start: Math.max(0, (from - minute) / 1e3), timeshift: !0 }, () => {
          setTimeout(() => this.playLive(ch, list, back, listName), 50);
        }), toast("Press BACK to return to live", "info");
      }, () => toast("The archive could not be opened"));
    },
    pauseBadge(on2) {
      let b = $(".pl-paused", ui());
      if (!on2) {
        b && b.remove();
        return;
      }
      b || (b = document.createElement("div"), b.className = "pl-msg pl-paused", ui().appendChild(b)), b.innerHTML = '<div class="h" style="font-size:30px;font-weight:700">' + ic("pause", 30) + ' Paused</div><div class="m" style="font-size:20px;margin-top:6px">' + (canCatchup(this.cur) ? "Press PLAY or OK to continue from here \xB7 LEFT goes back 5 minutes." : "Press PLAY or OK to continue.") + "</div>";
    },
    vodKey(a) {
      let hidden = ui().classList.contains("idle");
      return this.upnext && a === "ok" ? (this.playNext(), !0) : a === "ok" && this.gaveUp ? (this.retryNow(), !0) : a === "ok" && this.seekTarget != null ? (this.seekCommit(), !0) : a === "ok" && hidden && $("#pl-skip.on") ? (this.skipIntro(), !0) : a === "playpause" || a === "play" || a === "pause" ? (a === "play" && !backend().paused || a === "pause" && backend().paused || this.togglePause(), !0) : a === "ff" ? (this.seekBy(1), !0) : a === "rw" ? (this.seekBy(-1), !0) : a === "stop" ? (this.close(), !0) : a === "green" || a === "tools" ? (this.options(), !0) : a === "yellow" ? (this.soundMenu(), !0) : a === "blue" ? (this.pickTrack("TEXT"), !0) : hidden ? a === "left" || a === "right" ? (nav.focus($("#pl-seek")), this.seekBy(a === "right" ? 1 : -1), !0) : a === "ok" ? (this.togglePause(), !0) : (this.showControls(), a === "up" || a === "down") : (this.showControls(), nav.cur && nav.cur.id === "pl-seek" && (a === "left" || a === "right") ? (this.seekBy(a === "right" ? 1 : -1), !0) : !1);
    }
  };

  // src/js/screens/search.js
  var lastQuery = "";
  function setSearchQuery(q) {
    lastQuery = String(q || "").slice(0, 60);
  }
  var T9 = { 0: " 0", 1: "1", 2: "abc2", 3: "def3", 4: "ghi4", 5: "jkl5", 6: "mno6", 7: "pqrs7", 8: "tuv8", 9: "wxyz9" }, t9 = { d: null, t: 0, i: 0 };
  function searchScreen(app2) {
    let root, osk, q = lastQuery, filter = "all", res = { vod: [], live: [] };
    function find(list, nq, max2) {
      let a = [], b = [];
      for (let i2 = 0; i2 < list.length && a.length < max2; i2++) {
        let n = list[i2]._n || (list[i2]._n = norm(list[i2].name)), k = n.indexOf(nq);
        k === 0 || k > 0 && n.charAt(k - 1) === " " ? a.push(list[i2]) : k > 0 && b.length < max2 && b.push(list[i2]);
      }
      return a.concat(b).slice(0, max2);
    }
    function run2() {
      let nq = norm(q), S = settings.sections;
      if (res = { vod: [], live: [] }, nq.length >= 1) {
        let mv = S.movies && filter !== "series" && filter !== "live" ? find(vodVisible(cat.data.movies), nq, 40).map((x2) => ({ x: x2, k: "movie" })) : [], sr = S.series && filter !== "movies" && filter !== "live" ? find(vodVisible(cat.data.series), nq, 40).map((x2) => ({ x: x2, k: "show" })) : [];
        res.vod = mv.concat(sr), S.live && (filter === "all" || filter === "live") && (res.live = find(cat.data.live.filter((c) => !isGroupHidden(c.group) && !(state.hiddenCh && state.hiddenCh.indexOf(c.id) >= 0)), nq, 30));
      }
      draw();
    }
    let runDeb = debounce(run2, 250);
    function draw() {
      root.querySelector("#s-q").innerHTML = q ? '<span class="h" style="font-weight:600">' + esc(q) + '</span><span class="caret"></span>' : '<span class="m">Type to search</span><span class="caret"></span>';
      let h = "";
      q ? !res.vod.length && !res.live.length && (h = '<div class="empty-st" style="top:200px"><b>No results for \u201C' + esc(q) + "\u201D</b>Try fewer letters or another spelling.</div>") : h = '<div class="empty-st" style="top:200px"><b>Search everything</b>Movies, series and live channels in your playlist.</div>', res.vod.length && (h += '<h2 class="sect" style="font-size:30px">Movies &amp; Series</h2><div class="prow" data-scroll="x" data-zone data-pad="60" style="margin-bottom:20px">' + res.vod.map((r2, i2) => poster(r2.x, { w: 190, h: 285, attrs: 'data-act="vod" data-i="' + i2 + '"', tag: r2.k === "show" ? "Series" : "" })).join("") + "</div>"), res.live.length && (h += '<h2 class="sect" style="font-size:30px">Live channels</h2><div data-zone data-scroll="y" data-pad="40" style="height:' + (res.vod.length ? 300 : 720) + 'px;overflow:hidden;padding:10px;margin:-10px">' + res.live.map((c, i2) => {
        let nn = epgNow(c);
        return '<div class="chc" data-f data-act="ch" data-i="' + i2 + '" style="display:inline-flex!important;width:31.5%;margin:0 1.5% 16px 0;vertical-align:top">' + logoTile(c, 56) + '<div class="fill"><div class="ell" style="font-size:21px;font-weight:600">' + esc(c.name) + '</div><div class="m ell" style="font-size:17px">' + esc(nn && nn.now ? nn.now[2] : c.group) + "</div></div></div>";
      }).join("") + "</div>");
      let r = root.querySelector("#s-res"), had = nav.cur && r.contains(nav.cur);
      r.innerHTML = h, had && nav.focus(nav.first(r) || root.querySelector(".osk .k")), root.querySelector("#s-chips").innerHTML = [["all", "All"], ["movies", "Movies"], ["series", "Series"], ["live", "Live TV"]].map((c) => '<span class="chip' + (filter === c[0] ? " on" : "") + '" data-f data-filter="' + c[0] + '">' + c[1] + "</span>").join("");
    }
    return {
      sidebarKey: "search",
      mount(el2) {
        root = el2, el2.innerHTML = '<div class="scr"><div class="main" style="top:70px"><div style="position:absolute;left:0;top:0;width:470px"><div class="field editing" id="s-q" style="height:84px;font-size:34px;margin-bottom:22px"></div><div id="s-osk"></div><div class="m" style="font-size:18px;margin-top:14px">Tip: the number keys type letters too (2 = ABC, 3 = DEF\u2026), or type from your phone.</div><p class="m" style="font-size:19px;margin:18px 0 0;line-height:1.5">Tip: number keys on your remote type digits.</p></div><div style="position:absolute;left:530px;right:0;top:0;bottom:0"><div class="chips" id="s-chips" data-zone style="margin:0 -6px 20px"></div><div id="s-res" style="position:relative"></div></div></div></div>', osk = new OSK(el2.querySelector("#s-osk"), { compact: !0, value: q, onChange: (v) => {
          q = lastQuery = v, draw(), runDeb();
        }, refocus: (n) => nav.focus(n) }), run2(), nav.focus(el2.querySelector(".osk .k"));
      },
      onSelect(el2) {
        if (osk.select(el2)) return;
        let f = el2.getAttribute("data-filter");
        if (f) {
          filter = f, run2(), nav.focus(root.querySelector('[data-filter="' + f + '"]'));
          return;
        }
        let a = el2.getAttribute("data-act"), i2 = +el2.getAttribute("data-i");
        if (a === "vod") {
          let r = res.vod[i2];
          app2.go(r.k, { item: r.x }, { push: !0 });
        } else a === "ch" && player.playLive(res.live[i2], res.live, () => app2.refresh());
      },
      onKey(a) {
        if (/^d\d$/.test(a)) {
          let d = a.charAt(1), keys = T9[d], now = Date.now();
          return t9.d === d && now - t9.t < 1100 && osk.value.length ? (t9.i = (t9.i + 1) % keys.length, osk.set(osk.value.slice(0, -1) + keys.charAt(t9.i))) : (t9.i = 0, osk.set(osk.value + keys.charAt(0))), t9.d = d, t9.t = now, !0;
        }
        return !1;
      },
      onRawKey(e) {
        return e.keyCode === 8 || e.key && e.key.length === 1 && !e.ctrlKey && !e.metaKey && !/\d/.test(e.key) ? osk.raw(e) : !1;
      },
      onPaste(t) {
        osk.set(osk.value + t);
      },
      onBack() {
        return q && nav.cur && root.querySelector("#s-osk").contains(nav.cur) ? (osk.set(q.slice(0, -1)), !0) : !1;
      }
    };
  }

  // src/js/backup.js
  var FILE = "tivi-backup.json", KEY = "lumina.";
  function collect() {
    let data = {};
    for (let i2 = 0; i2 < localStorage.length; i2++) {
      let k = localStorage.key(i2);
      k.indexOf(KEY) === 0 && (data[k] = localStorage.getItem(k));
    }
    return JSON.stringify({ app: "tivi", v: 1, saved: Date.now(), data });
  }
  function apply2(text) {
    let o;
    try {
      o = JSON.parse(text);
    } catch (e) {
      throw new Error("The backup file is damaged");
    }
    if (!o || o.app !== "tivi" || !o.data) throw new Error("This is not a Tivi backup");
    return Object.keys(o.data).forEach((k) => {
      k.indexOf(KEY) === 0 && localStorage.setItem(k, o.data[k]);
    }), o;
  }
  var fs = () => window.tizen && tizen.filesystem;
  function usbDrives() {
    return new Promise((resolve) => {
      if (!fs()) return resolve([]);
      try {
        tizen.filesystem.listStorages((list) => resolve(list.filter((s) => s.type === "EXTERNAL" && s.state === "MOUNTED").map((s) => ({ label: s.label }))), () => resolve([]));
      } catch (e) {
        resolve([]);
      }
    });
  }
  function resolveDir(label) {
    return new Promise((res, rej) => {
      try {
        tizen.filesystem.resolve(label, res, (e) => rej(new Error(e.message || "The USB stick could not be opened")), "rw");
      } catch (e) {
        rej(e);
      }
    });
  }
  async function writeUsb(label, text) {
    try {
      if (tizen.filesystem.openFile) {
        let h = tizen.filesystem.openFile(label + "/" + FILE, "w");
        h.writeString(text), h.close();
        return;
      }
    } catch (e) {
    }
    let dir = await resolveDir(label), f;
    try {
      f = dir.resolve(FILE);
    } catch (e) {
      f = dir.createFile(FILE);
    }
    await new Promise((res, rej) => f.openStream("w", (s) => {
      try {
        s.write(text), s.close(), res();
      } catch (e) {
        rej(e);
      }
    }, (e) => rej(new Error(e.message)), "UTF-8"));
  }
  async function readUsb(label) {
    try {
      if (tizen.filesystem.openFile) {
        let h = tizen.filesystem.openFile(label + "/" + FILE, "r"), t = h.readString();
        return h.close(), t;
      }
    } catch (e) {
      if (/NotFound|not found/i.test(String(e && (e.name || e.message))))
        return null;
    }
    try {
      let f = (await resolveDir(label)).resolve(FILE);
      return await new Promise((res, rej) => f.readAsText(res, (e) => rej(new Error(e.message)), "UTF-8"));
    } catch (e) {
      return null;
    }
  }
  function download(text) {
    let a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([text], { type: "application/json" })), a.download = FILE, document.body.appendChild(a), a.click(), a.remove();
  }
  var BACKUP_FILE = FILE;

  // src/js/copysetup.js
  var SKIP = /^lumina\.(remoteSess|photoSess|lastBackup|lastCh\.)/, enc2 = (s) => new Uint8Array(unescape(encodeURIComponent(s)).split("").map((c) => c.charCodeAt(0))), hex2 = (b) => Array.prototype.map.call(b, (x2) => (x2 < 16 ? "0" : "") + x2.toString(16)).join("");
  function newCode() {
    let r = new Uint8Array(10);
    crypto.getRandomValues(r);
    let c = String(1 + r[0] % 9);
    for (let i2 = 1; i2 < 10; i2++) c += r[i2] % 10;
    return c;
  }
  function fmtCode(c) {
    return c.slice(0, 3) + " " + c.slice(3, 6) + " " + c.slice(6);
  }
  function derive(code) {
    let h = enc2("tivi-copy:" + code);
    for (let i2 = 0; i2 < 3e3; i2++) h = sha256(h);
    return { topic: "tivi-c" + hex2(h.subarray(0, 10)), key: hex2(sha256(new Uint8Array(Array.prototype.slice.call(h).concat([107, 101, 121])))) };
  }
  function payload() {
    let o = JSON.parse(collect());
    return Object.keys(o.data).forEach((k) => {
      SKIP.test(k) && delete o.data[k];
    }), o.copy = 1, JSON.stringify(o);
  }
  function xhr(method, url, body, timeout) {
    return new Promise((resolve) => {
      let x2 = new XMLHttpRequest();
      x2.open(method, url, !0), x2.timeout = timeout || 2e4, x2.onload = () => resolve(x2.status >= 200 && x2.status < 300 ? x2.responseText : null), x2.onerror = x2.ontimeout = () => resolve(null), x2.send(body);
    });
  }
  async function sendSetup(code) {
    let s = derive(code);
    saveState(!0);
    let body = seal(s.key, payload());
    if (await xhr("PUT", RELAY + s.topic + (body.length > 3900 ? "?filename=tivi-setup.txt" : ""), body, 6e4) == null) throw new Error("Could not reach the relay. Check that the TV is online.");
    return s;
  }
  async function waitAck(s, since) {
    let t = await xhr("GET", RELAY + s.topic + "-ok/json?poll=1&since=" + since);
    return t ? t.split("\n").some((l) => {
      try {
        let m = JSON.parse(l);
        return m.event === "message" && !!open(s.key, m.message);
      } catch (e) {
        return !1;
      }
    }) : !1;
  }
  async function receiveSetup(code) {
    let s = derive(code), t = await xhr("GET", RELAY + s.topic + "/json?poll=1&since=1h", null, 3e4);
    if (t == null) throw new Error("Could not reach the relay. Check that this device is online.");
    let lines = t.split("\n").filter(Boolean).reverse();
    for (let l of lines) {
      let m;
      try {
        m = JSON.parse(l);
      } catch (e) {
        continue;
      }
      if (m.event !== "message") continue;
      let body = m.message;
      m.attachment && m.attachment.url && (body = await xhr("GET", m.attachment.url, null, 6e4));
      let txt = body && open(s.key, body.trim());
      if (!txt) continue;
      let o = apply2(txt);
      return xhr("POST", RELAY + s.topic + "-ok", seal(s.key, JSON.stringify({ ok: !0 }))), o;
    }
    throw new Error("Nothing found for this code. Check the number, and that the other TV is still showing it (codes work for an hour).");
  }
  async function sendFlow() {
    let code = newCode(), done = !1, s = null, since = Math.floor(Date.now() / 1e3) - 5, p = dialog({
      title: "Copy to another TV or Fire Stick",
      html: '<p class="m" style="font-size:22px;line-height:1.5;margin:0 0 18px">On the other device, open Tivi and choose <b style="color:var(--tx)">Settings \u2192 Backup & copy \u2192 Get from another device</b> (or <b style="color:var(--tx)">Copy from another TV</b> on the first screen), then type this code:</p><div style="font:700 84px/1 Outfit,sans-serif;letter-spacing:.08em;color:var(--acc);text-align:center;margin:10px 0 18px">' + fmtCode(code) + '</div><div id="cp-st" class="m" style="text-align:center;font-size:22px">Getting your setup ready\u2026</div>',
      buttons: [{ label: "Done", value: !0, pri: !0 }]
    }), st = (t) => {
      let e = document.getElementById("cp-st");
      e && (e.innerHTML = t);
    };
    p.then(() => done = !0);
    try {
      s = await sendSetup(code), st("Ready. The code works for one hour. Waiting for the other device\u2026");
    } catch (e) {
      return st('<span style="color:#FF6B6B">' + e.message + "</span>"), p;
    }
    let t0 = Date.now();
    for (; !done && Date.now() - t0 < 36e5 && (await new Promise((r) => setTimeout(r, 5e3)), !done); )
      if (await waitAck(s, since)) {
        st('<span style="color:#5FD39B">\u2713 The other device has your setup.</span>');
        break;
      }
    return p;
  }
  async function getFlow() {
    let code = await promptText("Code from the other TV", "", "Get setup");
    if (code == null) return !1;
    let c = code.replace(/\D/g, "");
    if (c.length !== 10)
      return toast("The code has 10 numbers. Try again."), !1;
    toast("Looking for your setup\u2026", "refresh", 8e3);
    try {
      await receiveSetup(c);
    } catch (e) {
      return await dialog({ title: "Could not copy", text: e.message, buttons: [{ label: "OK", value: !0, pri: !0 }] }), !1;
    }
    return toast("Setup copied. Starting again with it\u2026", "check", 4e3), setTimeout(() => location.reload(), 1800), !0;
  }
  function derivePl(code) {
    let h = enc2("tivi-playlist:" + code);
    for (let i2 = 0; i2 < 3e3; i2++) h = sha256(h);
    return { topic: "tivi-p" + hex2(h.subarray(0, 10)), key: hex2(sha256(new Uint8Array(Array.prototype.slice.call(h).concat([112, 108])))) };
  }
  async function sendPlaylist(pl, code) {
    let s = derivePl(code), body = seal(s.key, JSON.stringify({ app: "tivi", playlist: { name: pl.name, url: pl.url, epgUrl: pl.epgUrl || "", altServers: pl.altServers || [] } }));
    if (await xhr("PUT", RELAY + s.topic + (body.length > 3900 ? "?filename=tivi-playlist.txt" : ""), body, 6e4) == null) throw new Error("Could not reach the relay. Check that the TV is online.");
    return s;
  }
  async function receivePlaylist(code) {
    let s = derivePl(code), t = await xhr("GET", RELAY + s.topic + "/json?poll=1&since=12h", null, 3e4);
    if (t == null) throw new Error("Could not reach the relay. Check that this device is online.");
    let lines = t.split("\n").filter(Boolean).reverse();
    for (let l of lines) {
      let m;
      try {
        m = JSON.parse(l);
      } catch (e) {
        continue;
      }
      if (m.event !== "message") continue;
      let body = m.message;
      m.attachment && m.attachment.url && (body = await xhr("GET", m.attachment.url, null, 6e4));
      let txt = body && open(s.key, body.trim());
      if (!txt) continue;
      let o;
      try {
        o = JSON.parse(txt);
      } catch (e) {
        continue;
      }
      if (!(!o || o.app !== "tivi" || !o.playlist || !/^https?:\/\//i.test(o.playlist.url || "")))
        return xhr("POST", RELAY + s.topic + "-ok", seal(s.key, JSON.stringify({ ok: !0 }))), o.playlist;
    }
    throw new Error("No playlist found for this code. Check the number. Codes work for about 12 hours.");
  }
  async function sendPlaylistFlow(pl) {
    let code = newCode(), done = !1, s = null, since = Math.floor(Date.now() / 1e3) - 5, p = dialog({
      title: "Send \u201C" + pl.name + "\u201D with a code",
      html: '<p class="m" style="font-size:22px;line-height:1.5;margin:0 0 18px">On the other TV, open Tivi and choose <b style="color:var(--tx)">Add with a code</b> (on the first screen, or in Settings \u2192 Playlists), then type:</p><div style="font:700 84px/1 Outfit,sans-serif;letter-spacing:.08em;color:var(--acc);text-align:center;margin:10px 0 18px">' + fmtCode(code) + '</div><div id="cp-st" class="m" style="text-align:center;font-size:22px">Getting the playlist ready\u2026</div>',
      buttons: [{ label: "Done", value: !0, pri: !0 }]
    }), st = (t) => {
      let e = document.getElementById("cp-st");
      e && (e.innerHTML = t);
    };
    p.then(() => done = !0);
    try {
      s = await sendPlaylist(pl, code), st("Ready. The code works for about 12 hours, also after you close this.");
    } catch (e) {
      return st('<span style="color:#FF6B6B">' + e.message + "</span>"), p;
    }
    let t0 = Date.now();
    for (; !done && Date.now() - t0 < 36e5 && (await new Promise((r) => setTimeout(r, 5e3)), !done); )
      if (await waitAck(s, since)) {
        st('<span style="color:#5FD39B">\u2713 The other TV has the playlist.</span>');
        break;
      }
    return p;
  }
  async function getPlaylistFlow() {
    let code = await promptText("Playlist code", "", "Add playlist");
    if (code == null) return null;
    let c = code.replace(/\D/g, "");
    if (c.length !== 10)
      return toast("The code has 10 numbers. Try again."), null;
    toast("Looking for the playlist\u2026", "refresh", 8e3);
    let got;
    try {
      got = await receivePlaylist(c);
    } catch (e) {
      return await dialog({ title: "Could not add the playlist", text: e.message, buttons: [{ label: "OK", value: !0, pri: !0 }] }), null;
    }
    let list = getPlaylists(), pl = list.find((x2) => x2.url === got.url);
    return pl || (pl = { id: "p" + Date.now().toString(36), name: got.name || "Playlist", url: got.url, epgUrl: got.epgUrl || "", altServers: got.altServers || [], added: Date.now() }, list.push(pl), savePlaylists(list)), setActivePlaylist(pl.id), toast("Playlist added", "check", 3e3), pl;
  }

  // src/js/updates.js
  var BUNDLE = "3.5.1", shell = () => window.tiviShell || null;
  function appVersion() {
    return shell() && shell().version || BUNDLE;
  }
  function canUpdate() {
    return !!shell();
  }
  function pendingVersion() {
    return shell() ? shell().pending() : null;
  }
  function lastCheck() {
    return shell() ? shell().last() : null;
  }
  function updateNotes() {
    return shell() ? shell().notes() : null;
  }
  function checkUpdate() {
    return new Promise((resolve, reject) => {
      if (!shell()) return reject(new Error("Updates work in the TV and Android apps"));
      shell().check((err2, r) => err2 ? reject(err2) : resolve(r));
    });
  }
  function restartNow() {
    shell() ? shell().apply() : location.reload();
  }
  var hiddenAt = 0;
  function startUpdates(isBusy) {
    if (!shell()) return;
    shell().booted();
    let auto = () => {
      settings.appUpdates !== 0 && checkUpdate().then((r) => {
        r.state === "ready" && toast("Tivi " + r.version + " is ready \xB7 it starts the next time you open Tivi", "refresh", 7e3);
      }, () => {
      });
    };
    setTimeout(auto, 3e4), setInterval(auto, 12 * 36e5), document.addEventListener("visibilitychange", () => {
      if (document.hidden) return hiddenAt = Date.now();
      hiddenAt && Date.now() - hiddenAt > 4 * 36e5 && pendingVersion() && !isBusy() && restartNow();
    });
  }

  // src/js/fleet.js
  var ADMIN = typeof window < "u" && window.TIVI_ADMIN != null ? window.TIVI_ADMIN : "https://tivi-admin.tivi15e703.workers.dev", EVERY2 = 10 * 6e4, hooks = null, busy = !1, fastT = 0, last = { t: 0, ok: !1, n: 0 }, subs = [], LOCAL = typeof location < "u" && /^(localhost|127\.0\.0\.1)$/.test(location.hostname) && (typeof window > "u" || window.TIVI_ADMIN == null);
  function enabled() {
    return !!ADMIN && !LOCAL && !/REPLACE/.test(ADMIN);
  }
  function tvId() {
    let r = ls.get("tvReg", null);
    return r && r.id ? r.id : "";
  }
  function fmtId(id) {
    return id ? id.slice(0, 3) + "-" + id.slice(3) : "";
  }
  function lastCheck2() {
    return last;
  }
  function onFleet(fn) {
    subs.push(fn);
  }
  function post(path, body, headers) {
    return new Promise((resolve) => {
      let x2 = new XMLHttpRequest();
      x2.open("POST", ADMIN + path, !0), x2.timeout = 2e4, x2.setRequestHeader("Content-Type", "application/json"), Object.keys(headers || {}).forEach((k) => x2.setRequestHeader(k, headers[k])), x2.onload = () => {
        let j = null;
        try {
          j = JSON.parse(x2.responseText);
        } catch (e) {
        }
        resolve({ status: x2.status, j });
      }, x2.onerror = x2.ontimeout = () => resolve({ status: 0, j: null }), x2.send(JSON.stringify(body || {}));
    });
  }
  function device() {
    let model = "", platform = "browser";
    try {
      window.webapis && webapis.productinfo && (model = "Samsung " + (webapis.productinfo.getRealModel ? webapis.productinfo.getRealModel() : webapis.productinfo.getModel()), platform = "tizen");
    } catch (e) {
    }
    try {
      window.TiviNative && (platform = "android", model || (model = (TiviNative.maker ? TiviNative.maker() : "") + (TiviNative.model ? " " + TiviNative.model() : "")));
    } catch (e) {
    }
    if (!model) {
      let m = navigator.userAgent.match(/\(([^;)]+);/);
      model = m ? m[1] : "";
    }
    return { model: model.trim().slice(0, 80), platform, ver: appVersion() };
  }
  function hostUser(url) {
    try {
      let m = url.match(/^(https?:\/\/[^/?#]+)/i), u = url.match(/[?&]username=([^&]*)/i);
      return { host: m ? m[1] : "", user: u ? decodeURIComponent(u[1]) : "" };
    } catch (e) {
      return { host: "", user: "" };
    }
  }
  async function register() {
    let r = await post("/api/tv/register", device());
    return r.status === 200 && r.j && r.j.id && r.j.key ? (ls.set("tvReg", { id: r.j.id, key: r.j.key }), !0) : !1;
  }
  function apply3(res) {
    let before = getPlaylists(), act = activePlaylist(), want = res.blocked ? [] : res.playlists || [], list = [], out = { added: [], removed: [], changed: [], activeChanged: !1, activeRemoved: !1, hadNone: !before.length };
    return before.forEach((p) => {
      if (!p.managed) return list.push(p);
      let s = want.find((w) => w.id === p.managed);
      if (!s) {
        out.removed.push(p), act && act.id === p.id && (out.activeRemoved = !0);
        return;
      }
      if (s.url !== p.url || (s.epgUrl || "") !== (p.epgUrl || "") || s.name !== p.name) {
        let urlChanged = s.url !== p.url, n = Object.assign({}, p, { name: s.name, url: s.url, epgUrl: s.epgUrl || "" });
        urlChanged && (delete n.source, delete n.cats, delete n.streamHost), list.push(n), out.changed.push(n), act && act.id === p.id && urlChanged && (out.activeChanged = !0);
      } else list.push(p);
    }), want.forEach((s) => {
      if (list.some((p) => p.managed === s.id)) return;
      let n = { id: "m" + s.id, managed: s.id, name: s.name, url: s.url, epgUrl: s.epgUrl || "", altServers: [], added: Date.now() };
      list.push(n), out.added.push(n);
    }), (out.added.length || out.removed.length || out.changed.length) && (savePlaylists(list), out.activeRemoved && setActivePlaylist(list.length ? list[0].id : null), out.hadNone && out.added.length && setActivePlaylist(out.added[0].id)), out;
  }
  async function syncNow() {
    if (!enabled() || busy) return null;
    busy = !0;
    try {
      if (!tvId() && !await register())
        return last = { t: Date.now(), ok: !1, n: last.n }, null;
      let reg = ls.get("tvReg", {}), act = activePlaylist(), local = getPlaylists().map((p) => Object.assign({ name: p.name, managed: p.managed ? 1 : 0 }, p.managed ? { host: "", user: "" } : hostUser(p.url))), body = Object.assign(device(), { local, active: act ? act.name : "" }), r = await post("/api/tv/sync", body, { "X-Tivi-Id": reg.id, "X-Tivi-Key": reg.key });
      if (r.status === 401 && (ls.del("tvReg"), await register())) {
        let g = ls.get("tvReg", {});
        r = await post("/api/tv/sync", body, { "X-Tivi-Id": g.id, "X-Tivi-Key": g.key });
      }
      if (r.status !== 200 || !r.j)
        return last = { t: Date.now(), ok: !1, n: last.n }, null;
      let out = apply3(r.j);
      return out.label = r.j.label || "", out.blocked = !!r.j.blocked, last = { t: Date.now(), ok: !0, n: (r.j.playlists || []).length, label: out.label, blocked: out.blocked }, hooks && hooks(out), subs.forEach((f) => {
        try {
          f(out);
        } catch (e) {
        }
      }), out;
    } finally {
      busy = !1;
    }
  }
  function fast(on2) {
    clearInterval(fastT), on2 && enabled() && (fastT = setInterval(syncNow, 15e3));
  }
  function startFleet(onChange) {
    enabled() && (hooks = onChange, setTimeout(syncNow, 4e3), setInterval(syncNow, EVERY2), document.addEventListener("visibilitychange", () => {
      !document.hidden && Date.now() - last.t > 6e4 && syncNow();
    }));
  }

  // src/js/screens/setup.js
  var DEFAULT_SERVER = "";
  function setupScreen(app2, params2) {
    let edit = params2 && params2.edit, lg = edit ? parseLogin(edit.url) : null, f = {
      mode: edit && !lg ? "url" : "login",
      name: edit ? edit.name : getPlaylists().length ? "Playlist " + (getPlaylists().length + 1) : "Home",
      url: edit ? edit.url : "",
      epg: edit && edit.epgUrl || "",
      server: lg ? lg.server : presetServers()[0] || DEFAULT_SERVER,
      user: lg ? lg.user : "",
      pass: lg ? lg.pass : ""
    }, SV = presetServers();
    !lg && !edit && SV.length && (f.server = SV[0]);
    let otherServer = !!(f.server && SV.length && SV.indexOf(cleanServer(f.server)) < 0), quick = !1;
    lg && f.epg === loginEpg(lg.server, lg.user, lg.pass) && (f.epg = "");
    let active = quick ? null : f.mode === "login" ? f.user ? "pass" : "user" : "url", osk, root, oskMode = (k) => k === "user" || k === "pass" || k === "name" ? "text" : "url", shown = (k) => k === "pass" && active !== "pass" && f.pass ? f.pass.replace(/./g, "\u2022") : f[k], fieldHtml = (k, ph) => '<div class="field' + (active === k ? " editing" : "") + '" data-f data-field="' + k + '">' + (f[k] ? "<span>" + esc(shown(k)) + "</span>" : '<span class="ph">' + esc(ph) + "</span>") + (active === k ? '<span class="caret"></span>' : "") + "</div>";
    function drawFields() {
      let box = root.querySelector("#fields"), fa = nav.cur && ["data-field", "data-mode", "data-acc", "data-srv"].filter((x2) => nav.cur.hasAttribute(x2))[0], foc = fa && nav.cur.getAttribute(fa), chip = (m, t) => '<span class="chip' + (f.mode === m ? " on" : "") + '" data-f data-mode="' + m + '">' + t + "</span>", h = '<div class="row setup-modes">' + chip("login", "Username &amp; password") + chip("url", "M3U link (URL)") + "</div>";
      if (h += '<div class="lbl">Playlist name</div>' + fieldHtml("name", "e.g. Home"), f.mode === "login" && SV.length) {
        let ch2 = (attr2, v, t, on2) => '<span class="chip' + (on2 ? " on" : "") + '" data-f ' + attr2 + '="' + v + '">' + esc(t) + "</span>";
        h += '<div class="lbl">Server</div><div class="row chips-wrap">' + SV.map((x2, i2) => ch2("data-srv", i2, x2.replace(/^http:\/\//, "").replace(/^https:\/\//, "https \xB7 ").replace(/:80$/, ""), !otherServer && cleanServer(f.server) === x2)).join("") + ch2("data-srv", "other", "Other\u2026", otherServer) + "</div>" + (otherServer ? fieldHtml("server", "http://provider.example:80") : ""), h += '<div class="two"><div><div class="lbl">Username</div>' + fieldHtml("user", "Username") + '</div><div><div class="lbl">Password</div>' + fieldHtml("pass", "Password") + "</div></div>";
      } else f.mode === "login" ? h += '<div class="lbl">Server</div>' + fieldHtml("server", "http://provider.example:80") + '<div class="two"><div><div class="lbl">Username</div>' + fieldHtml("user", "Username") + '</div><div><div class="lbl">Password</div>' + fieldHtml("pass", "Password") + "</div></div>" : h += '<div class="lbl">M3U link</div>' + fieldHtml("url", "http://provider.example/get.php?username=\u2026&type=m3u_plus") + '<div class="lbl">TV guide (EPG) link \xB7 optional</div>' + fieldHtml("epg", "Leave empty to use the guide link inside the playlist");
      box.innerHTML = h, Array.prototype.forEach.call(box.querySelectorAll(".field"), (el2) => {
        f[el2.getAttribute("data-field")] && (el2.scrollLeft = 99999);
      }), fa && nav.focus(box.querySelector("[" + fa + '="' + foc + '"]') || box.querySelector('[data-srv="other"]'), { silent: !0 });
    }
    function setActive(k) {
      active = k, osk.setMode(oskMode(k)), osk.value = f[k], drawFields();
    }
    function submit() {
      let url, epgUrl, alt = [];
      if (f.mode === "login") {
        if (!cleanServer(f.server) || !f.user.trim() || !f.pass.trim()) {
          toast("Enter the server, your username and your password", "link"), setActive(cleanServer(f.server) ? f.user.trim() ? "pass" : "user" : "server");
          return;
        }
        url = loginUrl(f.server, f.user, f.pass), epgUrl = loginEpg(f.server, f.user, f.pass), alt = SV.indexOf(cleanServer(f.server)) >= 0 ? SV.filter((x2) => x2 !== cleanServer(f.server)) : [];
      } else if (url = f.url.trim(), epgUrl = f.epg.trim(), !/^https?:\/\/\S+/i.test(url)) {
        toast("Enter a link that starts with http:// or https://", "link"), setActive("url");
        return;
      }
      let list = getPlaylists(), pl;
      edit ? (pl = list.find((p) => p.id === edit.id), pl.name = f.name.trim() || pl.name, pl.url = url, pl.epgUrl = epgUrl, pl.altServers = alt, delete pl.source, parseLogin(url) || delete pl.cats) : (pl = { id: hash(url + Date.now()), name: f.name.trim() || "Home", url, epgUrl, altServers: alt, added: Date.now() }, list.push(pl)), savePlaylists(list), setActivePlaylist(pl.id), app2.go("importing", { pl }, { reset: !0 });
    }
    function idLine() {
      let id = tvId();
      return 'This TV\u2019s ID: <b style="color:var(--acc);font:700 30px Outfit,sans-serif;letter-spacing:.08em">' + (id ? fmtId(id) : "\u2026") + '</b><br><span style="font-size:18px">Give it to whoever set up Tivi for you. Your playlist then arrives by itself.</span>';
    }
    return onFleet(() => {
      let e = root && root.querySelector("#tvid");
      e && (e.innerHTML = idLine());
    }), {
      noSidebar: !0,
      mount(el2) {
        root = el2, el2.innerHTML = '<div class="scr"><div class="glow" style="width:1400px;height:1400px;left:-500px;top:-700px"></div><div style="position:absolute;left:130px;top:60px;width:780px"><div class="row">' + LOGO + '<span class="h" style="font-size:40px;font-weight:700;margin-left:18px">Tivi</span></div>' + (edit ? '<h1 class="big" style="font-size:60px;margin:26px 0 8px">Edit playlist</h1>' : '<h1 class="big" style="font-size:60px;margin:26px 0 10px">Your playlist.<br><span style="color:var(--acc)">Beautifully played.</span></h1>') + '<p class="m" style="margin:0 0 18px;font-size:23px;line-height:1.4">' + (edit ? "Change the details, then load it again." : quick ? "Your account is saved. Press Load playlist, or pick another server." : "Sign in with your provider details, or choose M3U link to type the full playlist address.") + '</p><div id="fields"></div><div class="row" style="margin-top:26px"><button class="btn pri" data-f data-act="load">' + ic("play", 22) + (edit ? "Save and reload" : "Load playlist") + '</button><button class="btn" data-f data-act="phone">' + ic("phone", 22) + (edit ? "Send from phone" : "Use my phone") + "</button>" + (edit ? "" : '<button class="btn" data-f data-act="code-get">' + ic("link", 22) + 'Add with a code</button><button class="btn" data-f data-act="copy-get">' + ic("restart", 22) + "Copy from another TV</button>") + (getPlaylists().length ? '<button class="btn" data-f data-act="cancel">Cancel</button>' : "") + '</div></div><div id="osk" style="position:absolute;right:110px;top:160px;width:820px"></div>' + (!edit && enabled() ? '<div id="tvid" class="m" style="position:absolute;right:110px;bottom:56px;font-size:22px;text-align:right">' + idLine() + "</div>" : "") + (quick ? "" : hints([["OK", "Type"], ["\u25B2\u25BC\u25C0\u25B6", "Move"], ["BACK", "Delete letter"]]).replace('kbd-hints"', 'kbd-hints" style="left:130px"')) + "</div>", osk = new OSK(el2.querySelector("#osk"), {
          mode: oskMode(active),
          value: active ? f[active] : "",
          doneLabel: "Done",
          onChange: (v) => {
            active && (f[active] = v, drawFields());
          },
          onDone: () => {
            if (f.mode === "login" && active === "user" && f.user)
              return setActive("pass"), nav.focus(el2.querySelector(".osk .k"));
            if (f.mode === "login" && active === "pass" && f.pass && f.user || active === "url" && f.url) return submit();
            nav.focus(el2.querySelector('[data-act="load"]'));
          },
          refocus: (n) => nav.focus(n)
        }), drawFields(), nav.focus(el2.querySelector('[data-k="h"]') || el2.querySelector(".k")), !edit && enabled() && (fast(!0), tvId() || syncNow());
      },
      unmount() {
        fast(!1);
      },
      onSelect(el2) {
        if (osk.select(el2)) return;
        let sv = el2.getAttribute("data-srv");
        if (sv != null)
          return sv === "other" ? (otherServer = !0, setActive("server"), nav.focus(root.querySelector(".osk .k"))) : (otherServer = !1, f.server = SV[+sv], drawFields(), nav.focus(root.querySelector('[data-srv="' + sv + '"]')));
        let md = el2.getAttribute("data-mode");
        if (md)
          return f.mode = md, setActive(md === "login" ? f.user ? "pass" : "user" : "url"), nav.focus(root.querySelector('[data-mode="' + md + '"]'));
        let fk = el2.getAttribute("data-field");
        if (fk) {
          setActive(fk), nav.focus(root.querySelector(".osk .k:not(.sc)") || root.querySelector(".osk .k"));
          return;
        }
        let act = el2.getAttribute("data-act");
        if (act === "load" && submit(), act === "cancel" && app2.back(), act === "phone" && app2.go("phone", edit ? { replace: edit.id } : {}, { push: !0 }), act === "code-get") return getPlaylistFlow().then((pl) => {
          pl ? app2.go("importing", { pl }, { reset: !0 }) : root && nav.focus(root.querySelector('[data-act="code-get"]'));
        });
        if (act === "copy-get") return getFlow().then((ok) => {
          !ok && root && nav.focus(root.querySelector('[data-act="copy-get"]'));
        });
      },
      onRawKey(e) {
        return e.keyCode === 8 && document.activeElement === document.body || e.key && e.key.length === 1 && !e.ctrlKey && !e.metaKey ? osk.raw(e) : !1;
      },
      onPaste(text) {
        osk.set(osk.value + text.trim());
      },
      onBack() {
        return nav.cur && root.querySelector("#osk").contains(nav.cur) && f[active] ? (osk.set(f[active].slice(0, -1)), !0) : !(getPlaylists().length && cat.data);
      }
    };
  }
  function importingScreen(app2, params2) {
    let pl = params2.pl, root, dead = !1;
    async function run2() {
      if (parseLogin(pl.url) && !pl.cats && !params2.picked) return app2.go("pick", { pl }, { reset: !0 });
      let bar = root.querySelector("#imp-bar"), lab2 = root.querySelector("#imp-lab"), pc = root.querySelector("#imp-pc");
      try {
        await openPlaylist(pl);
        let data = await refreshPlaylist(pl, (label, f) => {
          dead || (bar.style.width = Math.round(f * 100) + "%", lab2.textContent = label + "\u2026", pc.textContent = Math.round(f * 100) + "%");
        });
        if (dead) return;
        await openPlaylist(pl);
        let eps = data.series.reduce((a, s) => a + s.eps.length, 0);
        root.querySelector("#imp-stats").innerHTML = stat(fmtNum(data.live.length), "Live channels in " + data.groups.live.length + " folders", "live") + stat(fmtNum(data.movies.length), "Movies", "movies") + stat(fmtNum(data.series.length), "Series \xB7 " + fmtNum(eps) + " episodes", "series");
        let epgNote = cat.epg ? "TV guide matched to " + fmtNum(cat.epg.matched) + " channels." : pl.epgUrl ? "The TV guide could not be loaded: " + (pl.epgError || "unknown error") + "." : "No TV guide link found. You can add one in Settings.";
        root.querySelector("#imp-note").textContent = epgNote, lab2.textContent = "All set", setTimeout(() => {
          dead || (state.hiddenGroups === null && data.groups.live.length > 6 ? app2.go("folders", { first: !0 }, { reset: !0 }) : app2.goStart());
        }, 1600);
      } catch (e) {
        if (dead) return;
        root.querySelector("#imp-err").innerHTML = '<div class="card" style="padding:30px 34px;border-color:rgba(229,72,77,.5)"><div class="h" style="font-size:32px;font-weight:700;margin-bottom:8px">We couldn\u2019t load this playlist</div><div class="m" style="font-size:22px;margin-bottom:24px">' + esc(e.message || String(e)) + '</div><div class="row"><button class="btn pri" data-f data-act="retry">' + ic("refresh", 24) + 'Try again</button><button class="btn" data-f data-act="phone">' + ic("phone", 24) + 'Send again from phone</button><button class="btn" data-f data-act="edit">' + ic("edit", 24) + 'Edit on TV</button><button class="btn" data-f data-act="open">' + ic("home", 24) + "Open the app anyway</button></div></div>", nav.focusFirst(root.querySelector("#imp-err"));
      }
    }
    let stat = (n, l, icon) => '<div class="card stat"><div class="row" style="justify-content:space-between;color:var(--acc)">' + ic(icon, 40) + '<span style="font-size:20px;font-weight:600">Ready</span></div><div class="n h">' + n + '</div><div class="m" style="font-size:24px">' + esc(l) + "</div></div>";
    return {
      noSidebar: !0,
      mount(el2) {
        root = el2, dead = !1, el2.innerHTML = '<div class="scr"><div class="glow" style="width:1600px;height:1600px;left:160px;top:-1000px"></div><div class="col" style="position:absolute;left:220px;right:220px;top:150px;align-items:center;text-align:center">' + LOGO + '<h1 class="h" style="margin:40px 0 14px;font-size:68px;font-weight:700">Setting up \u201C' + esc(pl.name) + '\u201D</h1><p class="m" style="margin:0 0 50px;font-size:28px">Reading your playlist and organising it. This only takes a moment.</p><div style="width:1100px"><div class="bar" style="height:10px;border-radius:5px"><i id="imp-bar" style="width:2%;transition:width .3s"></i></div><div class="row m" style="justify-content:space-between;margin-top:16px;font-size:22px"><span id="imp-lab">Starting\u2026</span><span id="imp-pc"></span></div></div><div class="row" id="imp-stats" style="width:1480px;margin-top:50px;text-align:left"></div><div class="m" id="imp-note" style="margin-top:30px;font-size:22px"></div><div id="imp-err" style="width:1100px;margin-top:20px;text-align:left"></div></div></div>', run2();
      },
      unmount() {
        dead = !0;
      },
      onSelect(el2) {
        let a = el2.getAttribute("data-act");
        if (a === "retry" && app2.go("importing", { pl }, { reset: !0 }), a === "open")
          return openAnyway(app2, pl);
        a === "edit" && app2.go("setup", { edit: pl }, { reset: !0 }), a === "phone" && app2.go("phone", { replace: pl.id, back: { name: "importing", params: { pl } } }, { reset: !0 });
      },
      onBack() {
        return !0;
      }
    };
  }
  function openAnyway(app2, pl) {
    return getPlaylists().some((x2) => x2.id === pl.id) && setActivePlaylist(pl.id), openPlaylist(pl).then((had) => {
      had || openEmpty(pl), toast(had ? "Showing the last saved copy \xB7 refresh it later in Settings \u2192 Playlists" : "Playlist not loaded \xB7 try again later in Settings \u2192 Playlists", "info", 6e3), app2.goStart();
    });
  }

  // src/js/screens/home.js
  function homeScreen(app2) {
    let root, rows = {}, hero = null, lastKey = null, ty = 0, imgT = 0;
    function build() {
      let d = cat.data, S = settings.sections;
      rows = {};
      let html = "", sugM = S.movies && d.movies.length ? suggestions("movies", 18) : { items: [] }, sugS = S.series && d.series.length ? suggestions("series", 18) : { items: [] };
      if (sugM.items.length) hero = { kind: "movie", item: sugM.items[0], because: sugM.because };
      else if (sugS.items.length) hero = { kind: "show", item: sugS.items[0], because: sugS.because };
      else {
        let ch = cat.byId[state.lastChannel] || channelsIn(liveGroupsVisible()[0])[0];
        hero = ch ? { kind: "ch", item: ch } : null;
      }
      html += heroHtml();
      let cw = continueWatching().filter((c) => c.kind === "movie" ? S.movies : S.series), kw = S.live && d.live.length ? keepWatchingChannels(cw.length ? 4 : 8) : [];
      (cw.length || kw.length) && (rows.cw = cw, rows.kw = kw, html += section("cw", "Keep watching", kw.length ? "your channels for this time of day, and what you started" : "", kw.map((c, i2) => {
        let nn = epgNow(c);
        return wideCard({ title: c.name, meta: "Live" + (nn && nn.now ? " \xB7 " + nn.now[2] : " \xB7 " + c.group), pct: nn && nn.now ? Math.round((Date.now() - nn.now[0]) / (nn.now[1] - nn.now[0]) * 100) : 0, logo: c.logo, name: c.name, attrs: 'data-act="kw" data-i="' + i2 + '" data-key="kw' + i2 + '"' });
      }).join("") + cw.map((c, i2) => {
        let left = c.p && c.p.dur ? fmtLeft(c.p.dur - c.p.pos) : "Up next", meta2 = c.kind === "ep" ? "S" + c.ep.s + " \xB7 E" + c.ep.e + " \xB7 " + (c.next ? "Next episode" : left) : left;
        return wideCard({ title: c.item.name, meta: meta2, pct: c.next ? 0 : pct(c.p), logo: c.kind === "ep" && c.ep.logo || c.item.logo, name: c.item.name, attrs: 'data-act="cw" data-i="' + i2 + '" data-key="cw' + i2 + '"' });
      }).join("")));
      let ne = S.series ? newEpisodeShows() : [];
      ne.length && (rows.ne = ne, html += section("ne", "New episodes", "in series you watch", ne.map((x2, i2) => poster(x2, { w: 200, h: 300, lazy: !0, tag: "+" + newCount(x2) + " new", attrs: 'data-act="show" data-row="ne" data-i="' + i2 + '" data-key="ne' + i2 + '"' })).join("")));
      let ml = state.myList.map((id) => cat.byId[id]).filter((x2) => x2 && (x2.eps ? S.series : S.movies));
      if (ml.length && (rows.ml = ml, html += section("ml", "Favourite movies & series", "", ml.map((x2, i2) => poster(x2, { w: 200, h: 300, lazy: !0, attrs: 'data-act="' + (x2.eps ? "show" : "movie") + '" data-row="ml" data-i="' + i2 + '" data-key="ml' + i2 + '"' })).join(""))), S.live && d.live.length) {
        let list = state.favorites.length ? channelsIn(FAV) : state.recentChannels.length ? channelsIn(RECENT) : channelsIn(liveGroupsVisible()[state.favorites.length ? 1 : 0]);
        list = list.slice(0, 20), rows.live = list, list.length && (html += section("live", "Live now", state.favorites.length ? "your favourite channels" : state.recentChannels.length ? "recently watched" : "", list.map((c, i2) => {
          let nn = epgNow(c);
          return '<div class="chc" data-f data-act="ch" data-i="' + i2 + '" data-key="ch' + i2 + '">' + logoTile(c, 60) + '<div class="fill"><div class="ell" style="font-size:20px;font-weight:600">' + esc(c.name) + '</div><div class="m ell" style="font-size:17px">' + esc(nn && nn.now ? nn.now[2] : c.group) + "</div></div></div>";
        }).join("")));
      }
      return sugM.items.length > 1 && (rows.sm = sugM.items.slice(1), html += section("sm", sugM.because ? "Because you watched " + sugM.because.name : "Suggested movies", "", posters(rows.sm, "movie", "sm"))), sugS.items.length && (rows.ss = hero && hero.kind === "show" ? sugS.items.slice(1) : sugS.items, rows.ss.length && (html += section("ss", sugS.because ? "More series like " + sugS.because.name : "Series for you", "", posters(rows.ss, "show", "ss")))), S.movies && d.movies.length && (rows.rm = recentlyAdded("movies", 20), html += section("rm", "Recently added movies", "", posters(rows.rm, "movie", "rm"))), S.series && d.series.length && (rows.rs = recentlyAdded("series", 20), html += section("rs", "Recently added series", "", posters(rows.rs, "show", "rs"))), html;
    }
    function posters(list, act, row) {
      return list.map((x2, i2) => poster(x2, { w: 200, h: 300, lazy: !0, attrs: 'data-act="' + act + '" data-row="' + row + '" data-i="' + i2 + '" data-key="' + row + i2 + '"', prog: act === "movie" ? pct(getProgress(x2.id)) : 0 })).join("");
    }
    function section(k, title, sub, inner2) {
      return '<section data-zone data-sec="' + k + '" style="margin-bottom:26px"><h2 class="sect">' + esc(title) + (sub ? '<span class="m" style="font-size:22px;font-weight:400;margin-left:14px">' + esc(sub) + "</span>" : "") + '</h2><div class="prow" data-scroll="x" data-pad="80">' + inner2 + "</div></section>";
    }
    function heroHtml() {
      let d = cat.data;
      if (!hero && d && !d.live.length && !d.movies.length && !d.series.length)
        return '<section data-sec="hero" style="height:520px"><div class="eyebrow">Welcome</div><h1 class="h" style="font-size:80px;margin:14px 0">Tivi</h1><div class="card" style="padding:30px 34px;max-width:1100px"><div class="h" style="font-size:30px;font-weight:700;margin-bottom:8px">Your playlist isn\u2019t loaded yet</div><div class="m" style="font-size:22px;margin-bottom:22px">Your provider didn\u2019t answer last time. Try again now, or later in Settings \u2192 Playlists.</div><div class="row"><button class="btn pri" data-f data-act="pl-retry">' + ic("refresh", 24) + 'Try again now</button><button class="btn" data-f data-act="pl-saver">' + ic("clock", 24) + 'Screensaver</button><button class="btn" data-f data-act="pl-settings">' + ic("settings", 24) + "Settings</button></div></div></section>";
      if (!hero) return '<section data-sec="hero" style="height:420px"><div class="eyebrow">Welcome</div><h1 class="h" style="font-size:80px;margin:14px 0">Tivi</h1></section>';
      let it = hero.item, eyebrow, meta2 = "", desc = "", btns = "";
      if (hero.kind === "movie") {
        let p = getProgress(it.id);
        eyebrow = hero.because ? "Suggested for you" : "Tonight\u2019s pick", meta2 = (it.year ? "<span>" + it.year + "</span>" : "") + "<span>" + esc(it.group) + "</span>" + (p && !p.done && p.pos > 30 ? "<span>" + fmtLeft(p.dur - p.pos) + "</span>" : ""), desc = hero.because ? 'Because you watched <b style="color:var(--tx)">' + esc(hero.because.name) + "</b>." : "A pick from your playlist, chosen for today.", btns = '<button class="btn pri" data-f data-act="hero-play" data-key="hp">' + ic("play", 22) + (p && !p.done && p.pos > 30 ? "Resume" : "Play") + '</button><button class="btn" data-f data-act="hero-info" data-key="hi">More info</button><button class="btn icon" data-f data-act="hero-list" data-key="hl" aria-label="Favourite">' + ic(inMyList(it.id) ? "heartf" : "heart", 26) + "</button>";
      } else if (hero.kind === "show" && !it.eps.length)
        eyebrow = hero.because ? "Suggested for you" : "Series pick", meta2 = "<span>" + esc(it.group) + "</span>", desc = hero.because ? 'Because you watched <b style="color:var(--tx)">' + esc(hero.because.name) + "</b>." : esc((it.plot || "A series from your playlist, chosen for today.").slice(0, 160)), btns = '<button class="btn pri" data-f data-act="hero-info" data-key="hp">' + ic("play", 22) + 'Episodes</button><button class="btn icon" data-f data-act="hero-list" data-key="hl" aria-label="Favourite">' + ic(inMyList(it.id) ? "heartf" : "heart", 26) + "</button>";
      else if (hero.kind === "show") {
        let r = resumeEpisode(it);
        eyebrow = hero.because ? "Suggested for you" : "Series pick", meta2 = "<span>" + esc(it.group) + "</span><span>" + countSeasons(it) + "</span>", desc = hero.because ? 'Because you watched <b style="color:var(--tx)">' + esc(hero.because.name) + "</b>." : "A series from your playlist, chosen for today.", btns = '<button class="btn pri" data-f data-act="hero-play" data-key="hp">' + ic("play", 22) + (r.p ? "Resume S" + r.ep.s + " E" + r.ep.e : "Play S" + r.ep.s + " E" + r.ep.e) + '</button><button class="btn" data-f data-act="hero-info" data-key="hi">Episodes</button><button class="btn icon" data-f data-act="hero-list" data-key="hl" aria-label="Favourite">' + ic(inMyList(it.id) ? "heartf" : "heart", 26) + "</button>";
      } else {
        let nn = epgNow(it);
        eyebrow = state.lastChannel === it.id ? "Pick up where you left off" : "Live TV", meta2 = '<span class="badge">LIVE</span><span>' + esc(it.group) + "</span>", desc = nn && nn.now ? 'Now: <b style="color:var(--tx)">' + esc(nn.now[2]) + "</b>" : "", btns = '<button class="btn pri" data-f data-act="hero-play" data-key="hp">' + ic("play", 22) + 'Watch</button><button class="btn" data-f data-act="go-live" data-key="hi">All channels</button>';
      }
      return '<section data-sec="hero" class="hero" style="height:' + (hero.kind === "ch" ? 460 : 560) + 'px;padding-top:20px"><div class="eyebrow">' + esc(eyebrow) + '</div><h1 class="ell">' + esc(it.name) + '</h1><div class="meta">' + meta2 + '</div><p class="desc">' + desc + '</p><div class="row">' + btns + "</div></section>";
    }
    function countSeasons(show) {
      if (!show.eps.length) return "Series";
      let s = {};
      show.eps.forEach((e) => s[e.s] = 1);
      let n = Object.keys(s).length;
      return n + (n === 1 ? " season" : " seasons") + " \xB7 " + show.eps.length + " episodes";
    }
    function heroBg() {
      if (!hero) return "";
      let it = hero.item;
      return hero.kind === "ch" ? '<div class="hero-bg" style="opacity:.6">' + art(it.name, 1300) + "</div>" : '<div class="hero-bg">' + art(it.name, 1300) + (it.logo ? img(thumb(it.logo, "w154"), "blur") + img(thumb(it.logo, "w500"), "post") : "") + "</div>";
    }
    function scrollTo(el2) {
      let sec = el2.closest("section");
      if (!sec) return;
      let vs = root.querySelector(".vscroll"), top = sec.offsetTop, bottom = top + sec.offsetHeight;
      sec.getAttribute("data-sec") === "hero" ? ty = 0 : bottom - ty > 994 ? ty = bottom - 994 : top - ty < 0 && (ty = Math.max(0, top - 10)), vs.style.transform = "translateY(" + -ty + "px)";
      let bg = root.querySelector(".hero-bg");
      bg && (bg.style.opacity = ty > 200 ? "0.25" : hero && hero.kind === "ch" ? ".6" : "1");
    }
    function playCw(c) {
      c.kind === "movie" ? player.playVod({ kind: "movie", item: c.item }, () => app2.refresh()) : player.playVod({ kind: "ep", item: c.item, ep: c.ep }, () => app2.refresh());
    }
    return {
      sidebarKey: "home",
      mount(el2) {
        root = el2, ty = 0;
        let body = build();
        el2.innerHTML = '<div class="scr">' + heroBg() + '<div class="hero-fade"></div><div class="main" style="overflow:hidden;top:0;bottom:0;left:160px"><div class="vscroll" style="padding-top:70px;padding-left:30px">' + body + "</div></div></div>";
        let back = lastKey && el2.querySelector('[data-key="' + lastKey + '"]');
        nav.focus(back || el2.querySelector('[data-act="hero-play"]') || nav.first(el2)), setTimeout(() => loadVisible(root), 60);
      },
      unmount() {
        clearTimeout(imgT), lastKey = nav.cur && nav.cur.getAttribute("data-key");
      },
      // RED on the big film or series at the top: favourite on/off.
      favItem() {
        let c = nav.cur, a = c && c.getAttribute("data-act");
        return hero && hero.kind !== "ch" && a && a.indexOf("hero-") === 0 ? hero.item.id : null;
      },
      onFavChange(id) {
        let b = root && hero && hero.item.id === id && root.querySelector('[data-act="hero-list"]');
        b && (b.innerHTML = ic(inMyList(id) ? "heartf" : "heart", 26));
      },
      onFocus(el2) {
        root.contains(el2) && scrollTo(el2), clearTimeout(imgT), imgT = setTimeout(() => loadVisible(root), 180);
      },
      onSelect(el2) {
        let a = el2.getAttribute("data-act"), i2 = +el2.getAttribute("data-i"), row = el2.getAttribute("data-row");
        if (a === "pl-retry") return app2.go("importing", { pl: cat.pl }, { reset: !0 });
        if (a === "pl-saver") return showScreensaver({ style: settings.ssStyle });
        if (a === "pl-settings") return app2.go("settings", {}, { reset: !0 });
        if (a === "hero-play")
          if (hero.kind === "movie") player.playVod({ kind: "movie", item: hero.item }, () => app2.refresh());
          else if (hero.kind === "show") {
            let r = resumeEpisode(hero.item);
            player.playVod({ kind: "ep", item: hero.item, ep: r.ep, start: r.again ? 0 : void 0 }, () => app2.refresh());
          } else player.playLive(hero.item, channelsIn(liveGroupsVisible()[0]), () => app2.refresh());
        else if (a === "hero-info") app2.go(hero.kind === "movie" ? "movie" : "show", { item: hero.item }, { push: !0 });
        else if (a === "hero-list") {
          let on2 = toggleVodFav(hero.item.id);
          el2.innerHTML = ic(on2 ? "heartf" : "heart", 26);
        } else a === "go-live" ? app2.go("live") : a === "cw" ? playCw(rows.cw[i2]) : a === "kw" ? player.playLive(rows.kw[i2], channelsIn(rows.kw[i2].group), () => app2.refresh(), rows.kw[i2].group) : a === "ch" ? player.playLive(rows.live[i2], rows.live, () => app2.refresh()) : a === "movie" ? app2.go("movie", { item: rows[row][i2] }, { push: !0 }) : a === "show" && app2.go("show", { item: rows[row][i2] }, { push: !0 });
      }
    };
  }

  // src/js/health.js
  var DAY = 864e5, run = null;
  function probe(url) {
    return new Promise((resolve) => {
      let x2 = new XMLHttpRequest(), done = !1, end = (ok) => {
        if (!done) {
          done = !0;
          try {
            x2.abort();
          } catch (e) {
          }
          resolve(ok);
        }
      };
      try {
        x2.open("GET", url, !0);
      } catch (e) {
        return resolve(!1);
      }
      x2.timeout = 8e3, x2.onprogress = (e) => {
        e.loaded > 8192 && x2.status >= 200 && x2.status < 400 && !/\.m3u8/i.test(url) && end(!0);
      }, x2.onload = () => end(x2.status >= 200 && x2.status < 400 && (!/\.m3u8/i.test(url) || /#EXT/.test(x2.responseText || ""))), x2.onerror = () => end(!1), x2.ontimeout = () => end(!1), x2.send();
    });
  }
  function health(id) {
    let h = state.health && state.health[id];
    return h && Date.now() - h[1] < 3 * DAY ? h[0] : null;
  }
  function targets() {
    let seen3 = {}, out = [], add = (c) => {
      c && !seen3[c.id] && (seen3[c.id] = 1, out.push(c));
    };
    return channelsIn(FAV).forEach(add), liveGroupsVisible().forEach((g) => channelsIn(g).forEach(add)), out.slice(0, 600);
  }
  function checkChannels(onStep, isBusy) {
    if (run)
      return run.onStep = onStep, run;
    let list = targets();
    run = { onStep, done: 0, total: list.length, ok: 0, bad: 0, stop: !1 };
    let me = run;
    return state.health = state.health || {}, (async function() {
      for (let i2 = 0; i2 < list.length && !me.stop; i2++) {
        for (; isBusy && isBusy() && !me.stop; ) await new Promise((r) => setTimeout(r, 3e3));
        if (me.stop) break;
        let ok = await probe(list[i2].url);
        state.health[list[i2].id] = [ok ? 1 : 0, Date.now()], me.done++, ok ? me.ok++ : me.bad++, me.done % 10 === 0 && saveState(), me.onStep && me.onStep(me.done, me.total, me.ok, me.bad);
      }
      saveState(), run === me && (run = null), me.onStep && me.onStep(me.done, me.total, me.ok, me.bad, !0);
    })(), run;
  }
  function stopCheck() {
    run && (run.stop = !0), run = null;
  }
  function checking() {
    return run;
  }
  function deadChannels() {
    return Object.keys(state.health || {}).filter((id) => health(id) === 0 && cat.byId[id]);
  }

  // src/js/screens/live.js
  var PREV = [1162, 148, 698, 393];
  function liveScreen(app2, params2) {
    let root, groups = [], gi = 0, chans = [], ci = 0, gvl, cvl, reorder = null, numBuf = "", numT, restore = { gi: null, ci: null, group: params2 && params2.group };
    function chRow(i2, st) {
      let c = chans[i2], nn = epgNow(c), now = nn && nn.now, p = now ? clamp((Date.now() - now[0]) / (now[1] - now[0]) * 100, 0, 100) : 0, lift = reorder && reorder.lift === i2, playing2 = player.mode === "preview" && player.cur === c;
      return '<div class="chr' + (lift ? " lift" : "") + (playing2 ? " playing" : "") + '" data-f data-vi="' + i2 + '" style="' + st + 'height:82px"><span class="num">' + (reorder ? i2 + 1 : c.num) + "</span>" + (health(c.id) === 0 ? '<span class="dead-dot" title="Not working"></span>' : "") + logoTile(c, 56) + '<div class="fill"><div class="nm ell row"><span class="ell">' + esc(c.name) + "</span>" + (playing2 ? '<span class="badge" style="margin-left:10px;font-size:13px">LIVE</span>' : "") + (isFav(c.id) ? '<span class="fav">' + ic("heartf", 20) + "</span>" : "") + '</div><div class="pg ell">' + esc(now ? now[2] : nn && nn.next ? "Next: " + nn.next[2] : c.group) + "</div>" + (now ? '<div class="bar"><i style="width:' + p + '%"></i></div>' : "") + "</div>" + (lift ? '<span style="color:var(--acc);display:flex;flex-direction:column">' + ic("up", 24) + ic("down", 24) + "</span>" : reorder ? '<span class="grip">' + ic("grip", 26) + "</span>" : "") + "</div>";
    }
    function grpRow(i2, st) {
      return folderRow(groups[i2], i2, st, { sel: i2 === gi });
    }
    function loadGroup(i2, keepCi) {
      gi = i2, chans = channelsIn(groups[gi]), ci = keepCi != null ? Math.min(keepCi, Math.max(0, chans.length - 1)) : 0, cvl.refresh(chans.length, ci), gvl.refresh(), root.querySelector("#live-count").textContent = fmtNum(chans.length) + " channels", info();
    }
    let loadGroupDeb = debounce((i2) => {
      i2 !== gi && loadGroup(i2);
    }, 280);
    function info() {
      let box = root.querySelector("#live-info");
      if (reorder) {
        let c2 = chans[reorder.lift];
        box.innerHTML = '<div class="card" style="padding:36px;border-color:rgba(255,181,71,.35)"><span style="color:var(--acc)">' + ic("grip", 40) + '</span><div class="h" style="font-size:38px;font-weight:700;line-height:1.1;margin:18px 0">Moving<br>' + esc(c2 ? c2.name : "") + '</div><p class="m" style="margin:0 0 22px;font-size:22px;line-height:1.5">Use \u25B2 \u25BC to move it. Press OK to drop it. Your order is saved for this folder and kept when the playlist refreshes.</p>' + [["\u25B2 \u25BC", "Move one place"], ["CH \u25B2\u25BC", "Jump to top or bottom"], ["0\u20139", "Type a position number"], ["OK", "Drop here"], ["BACK", "Cancel"]].map((r) => '<div class="row" style="font-size:21px;margin-bottom:12px"><b style="padding:6px 12px;border-radius:8px;background:var(--s2);font-size:17px;margin-right:16px">' + r[0] + "</b>" + r[1] + "</div>").join("") + "</div>";
        return;
      }
      let c = chans[ci];
      if (!c) {
        box.innerHTML = '<div class="card" style="padding:30px"><div class="h" style="font-size:30px;font-weight:600">' + (isFavFolder(groups[gi]) ? "No channels in this list yet" : "Nothing here") + '</div><p class="m" style="font-size:21px">' + (isFavFolder(groups[gi]) ? "Press the red button on any channel to add it here." : "This folder is empty.") + "</p></div>";
        return;
      }
      let nn = epgNow(c), h = '<div class="card" style="padding:26px 28px">';
      if (nn && nn.now) {
        let now = nn.now, p = clamp((Date.now() - now[0]) / (now[1] - now[0]) * 100, 0, 100);
        h += '<div class="row m" style="justify-content:space-between;font-size:18px"><span style="color:var(--acc);font-weight:600;letter-spacing:.1em">NOW</span><span>' + hhmm(now[0]) + " \u2013 " + hhmm(now[1]) + '</span></div><div class="h ell" style="font-size:32px;font-weight:600;margin:10px 0 14px">' + esc(now[2]) + '</div><div class="bar"><i style="width:' + p + '%"></i></div>' + (now[3] ? '<p class="m" style="margin:14px 0 0;font-size:19px;line-height:1.45;max-height:84px;overflow:hidden">' + esc(now[3]) + "</p>" : "");
      } else h += '<div class="h ell" style="font-size:30px;font-weight:600">' + esc(c.name) + '</div><div class="m" style="font-size:20px;margin-top:8px">' + esc(c.group) + (cat.epg ? " \xB7 No guide data for this channel" : " \xB7 Add a TV guide link in Settings to see what\u2019s on") + "</div>";
      nn && nn.next && (h += '<div style="height:1px;background:var(--line);margin:18px 0"></div><div class="row" style="justify-content:space-between;font-size:20px"><span class="ell" style="max-width:520px"><span class="m" style="font-weight:600;letter-spacing:.1em;font-size:17px;margin-right:14px">NEXT</span>' + esc(nn.next[2]) + '</span><span class="m">' + hhmm(nn.next[0]) + "</span></div>"), h += "</div>", box.innerHTML = h;
    }
    let previewDeb = debounce(() => {
      let c = chans[ci];
      !c || reorder || !settings.previewOnFocus || !root || cvl.hasFocus() && startPreview(c);
    }, 900);
    function startPreview(c) {
      if (!root || !root.querySelector("#live-prev-name")) return;
      let msg = root.querySelector("#live-prev-msg");
      msg && (msg.textContent = ""), root.querySelector("#live-prev-name").innerHTML = logoTile(c, 52) + '<div style="margin-left:16px"><div style="font-size:24px;font-weight:600">' + esc(c.name) + '</div><div style="font-size:18px;color:#D6E4F0">Channel ' + c.num + " \xB7 OK for full screen</div></div>", player.preview(c, PREV);
      let had = cvl.hasFocus();
      cvl.render(!0), had && cvl.el_(ci) && nav.focus(cvl.el_(ci), { silent: !0 });
    }
    function watch(c) {
      player.playLive(c, chans, () => {
        for (let k = 0; k < chans.length; k++) chans[k].id === state.lastChannel && (ci = k);
        app2.refresh();
      }, groups[gi]);
    }
    function startReorder() {
      let g = groups[gi];
      if (g === ALL || g === RECENT) return toast("Open a folder to reorder its channels", "grip");
      cvl.hasFocus() || cvl.focusIndex(ci), player.stopPreview(), reorder = { orig: chans.slice(), lift: ci }, root.querySelector("#live-title").textContent = "Reorder \xB7 " + g, info(), cvl.render(!0), nav.focus(cvl.el_(ci), { silent: !0 });
    }
    function moveLift(to) {
      let from = reorder.lift;
      if (to = clamp(to, 0, chans.length - 1), to === from) return;
      let c = chans.splice(from, 1)[0];
      chans.splice(to, 0, c), reorder.lift = ci = to, cvl.index = to, cvl.render(!0), cvl.focusIndex(to);
    }
    function endReorder(save2) {
      save2 ? (setChannelOrder(groups[gi], chans.map((c) => c.id)), toast("Channel order saved", "check")) : chans = reorder.orig, reorder = null, root.querySelector("#live-title").textContent = "Live TV", cvl.refresh(chans.length, save2 ? ci : Math.min(ci, chans.length - 1)), info();
    }
    return {
      sidebarKey: "live",
      mount(el2) {
        root = el2, document.getElementById("app").classList.add("hole"), document.body.classList.add("hole-on"), groups = liveGroupsVisible(), restore.group && groups.indexOf(restore.group) >= 0 ? gi = groups.indexOf(restore.group) : gi = groups.indexOf(ALL) >= 0 && !state.favorites.length ? groups.indexOf(ALL) : 0, gi < 0 && (gi = 0);
        let shown = liveGroupsAll().filter((g) => (state.hiddenGroups || []).indexOf(g) < 0).length;
        el2.innerHTML = '<div class="scr">' + // Four solid panels around the preview window (no box-shadow trick: some Samsung TVs fill it in).
        [[0, 0, 1920, PREV[1]], [0, PREV[1] + PREV[3], 1920, 1080 - PREV[1] - PREV[3]], [0, PREV[1], PREV[0], PREV[3]], [PREV[0] + PREV[2], PREV[1], 1920 - PREV[0] - PREV[2], PREV[3]]].map((r) => '<div style="position:absolute;left:' + r[0] + "px;top:" + r[1] + "px;width:" + r[2] + "px;height:" + r[3] + 'px;background:var(--bg);z-index:0"></div>').join("") + '<div class="main" style="z-index:1"><div class="row" style="justify-content:space-between;height:62px;margin-bottom:30px"><div class="row"><h1 class="title" id="live-title">Live TV</h1><span class="sub" id="live-count"></span></div><div class="row"><span class="chip" data-f data-act="folders">' + ic("eye", 22) + " " + shown + " of " + liveGroupsAll().length + ' folders shown</span><span class="chip" data-f data-act="guide" style="margin-right:0">' + ic("guide", 22) + ' TV Guide</span></div></div><div id="live-groups" style="position:absolute;left:0;top:92px;width:424px;height:800px"></div><div id="live-chans" style="position:absolute;left:452px;top:92px;width:500px;height:800px"></div><div style="position:absolute;left:' + (PREV[0] - 190) + "px;top:92px;width:" + PREV[2] + "px;height:" + PREV[3] + 'px;border-radius:22px;overflow:hidden"><div style="position:absolute;top:20px;left:20px" class="row"><span class="badge" style="margin-right:10px">LIVE</span><span class="badge out" style="background:rgba(7,9,14,.6);border:0">Preview</span></div><div id="live-prev-msg" class="m" style="position:absolute;left:0;right:0;top:170px;text-align:center;font-size:22px">Pick a channel to preview it here</div><div id="live-prev-name" class="row" style="position:absolute;left:24px;right:24px;bottom:20px;text-shadow:0 2px 8px rgba(0,0,0,.6)"></div></div><div id="live-info" style="position:absolute;left:' + (PREV[0] - 190) + "px;top:" + (92 + PREV[3] + 22) + "px;width:" + PREV[2] + 'px"></div></div>' + hints([["red", "Favourite \xB7 folder options"], ["yellow", "Reorder channels"], ["blue", "Choose folders"], ["green", "TV Guide"], ["CH \u25B2\u25BC", "Page"]]) + "</div>", gvl = new VList(el2.querySelector("#live-groups"), { count: groups.length, rowH: folderRowH(), height: 800, index: gi, render: grpRow, onFocus: (i2) => loadGroupDeb(i2) }), chans = channelsIn(groups[gi]), ci = restore.ci != null ? Math.min(restore.ci, Math.max(0, chans.length - 1)) : 0, player.mode === "preview" && chans.indexOf(player.cur) >= 0 && (ci = chans.indexOf(player.cur)), cvl = new VList(el2.querySelector("#live-chans"), {
          count: chans.length,
          rowH: 88,
          height: 800,
          index: ci,
          render: chRow,
          empty: '<div class="m" style="padding:30px;font-size:22px">No channels here yet.</div>',
          onFocus: (i2) => {
            ci = i2, reorder || (info(), previewDeb());
          }
        }), root.querySelector("#live-count").textContent = fmtNum(chans.length) + " channels", info(), !cat.epg && cat.epgReady && cat.epgReady.then(() => {
          root && cat.epg && !reorder && (info(), cvl.render(!0));
        }), player.mode === "preview" && player.cur && startPreview(player.cur), chans.length ? cvl.focusIndex(ci) : gvl.focusIndex(gi);
      },
      unmount() {
        restore.group = groups[gi], restore.ci = ci, reorder && endReorder(!1), player.stopPreview(), document.getElementById("app").classList.remove("hole"), document.body.classList.remove("hole-on"), root = null;
      },
      onKey(a) {
        if (reorder)
          return a === "up" ? (moveLift(reorder.lift - 1), !0) : a === "down" ? (moveLift(reorder.lift + 1), !0) : a === "chup" ? (moveLift(0), !0) : a === "chdown" ? (moveLift(chans.length - 1), !0) : a === "ok" || a === "yellow" ? (endReorder(!0), !0) : a === "back" ? (endReorder(!1), !0) : (/^d\d$/.test(a) && (numBuf += a.charAt(1), clearTimeout(numT), toast("Move to position " + numBuf), numT = setTimeout(() => {
            moveLift(+numBuf - 1), numBuf = "";
          }, 1200)), !0);
        if (a === "red" && gvl.hasFocus()) {
          let g = groups[gvl.index];
          return folderMenu(g).then((changed) => {
            if (!root || !changed) {
              root && gvl.focusIndex(gvl.index);
              return;
            }
            let cur2 = groups[gi];
            groups = liveGroupsVisible(), gi = Math.max(0, groups.indexOf(cur2)), gvl.refresh(groups.length, gi), groups[gi] !== cur2 && loadGroup(gi), gvl.focusIndex(Math.max(0, groups.indexOf(g) >= 0 ? groups.indexOf(g) : gi));
          }), !0;
        }
        return a === "red" && cvl.hasFocus() && chans[ci] ? (favMenu(chans[ci]).then((changed) => {
          if (!root) return;
          let g = groups[gi];
          groups = liveGroupsVisible(), gi = Math.max(0, groups.indexOf(g)), gvl.refresh(groups.length, gi), changed && isFavFolder(g) ? loadGroup(gi, ci) : cvl.render(!0), chans.length ? cvl.focusIndex(Math.min(ci, chans.length - 1)) : gvl.focusIndex(gi);
        }), !0) : a === "up" && cvl.hasFocus() && cvl.index === 0 && chans.length > 1 ? (cvl.focusIndex(chans.length - 1), !0) : a === "down" && cvl.hasFocus() && cvl.index === chans.length - 1 && chans.length > 1 ? (cvl.focusIndex(0), !0) : a === "up" && gvl.hasFocus() && gvl.index === 0 || a === "down" && gvl.hasFocus() && gvl.index === groups.length - 1 ? !0 : a === "yellow" ? (startReorder(), !0) : a === "blue" ? (app2.go("folders", {}, { push: !0 }), !0) : a === "green" ? (app2.go("guide", { group: groups[gi] }), !0) : a === "right" && gvl.hasFocus() ? (gvl.index !== gi && loadGroup(gvl.index), chans.length && cvl.focusIndex(ci), !0) : /^d\d$/.test(a) ? (numBuf += a.charAt(1), clearTimeout(numT), toast("Channel " + numBuf), numT = setTimeout(() => {
          let c = cat.data.live[+numBuf - 1];
          numBuf = "", c && player.playLive(c, cat.data.live, () => app2.refresh());
        }, 1300), !0) : !1;
      },
      onSelect(el2) {
        let act = el2.getAttribute("data-act");
        if (act === "folders") return app2.go("folders", {}, { push: !0 });
        if (act === "guide") return app2.go("guide", { group: groups[gi] });
        if (gvl.el.contains(el2)) {
          loadGroup(+el2.getAttribute("data-vi")), chans.length && cvl.focusIndex(0);
          return;
        }
        if (cvl.el.contains(el2)) {
          let c = chans[+el2.getAttribute("data-vi")];
          c && watch(c);
        }
      },
      onBack() {
        return cvl.hasFocus() ? (gvl.focusIndex(gi), !0) : !1;
      }
    };
  }

  // src/js/screens/folders.js
  function foldersScreen(app2, params2) {
    let first = params2 && params2.first, root, vl, order2, hidden, filter = "all", view = [], lift = -1, counts = {};
    function rebuildView() {
      view = order2.filter((g) => filter === "all" ? !0 : filter === "shown" ? !hidden[g] : hidden[g]);
    }
    function item(i2, st) {
      let g = view[i2], off = hidden[g], fp = folderParts(g), fic = folderIcon(g), fc = folderColor(g);
      return '<div class="fold' + (off ? " off" : "") + (lift === i2 ? " lift" : "") + '" data-f data-vi="' + i2 + '" style="' + st + "width:530px;height:84px" + (fc ? ";box-shadow:inset 5px 0 0 " + fc : "") + '"><span class="grip">' + ic(lift === i2 ? "up" : "grip", 24) + "</span>" + (fic ? '<span class="ffi" style="color:' + (fc || "#C9CFDA") + '">' + ic(fic, 26) + "</span>" : "") + '<div class="fill"><div class="t ell">' + (fp.code ? '<b class="fcode">' + esc(fp.code) + "</b>" : "") + esc(fp.name) + '</div><div class="s">' + (isPinned(g) ? "Pinned \xB7 " : "") + fmtNum(counts[g] || 0) + " channels" + (off ? " \xB7 hidden" : "") + '</div></div><span class="tog' + (off ? "" : " on") + '"></span></div>';
    }
    function summary() {
      let n = order2.filter((g) => !hidden[g]).length;
      root.querySelector("#fold-save").innerHTML = ic("check", 24) + "Save \xB7 " + n + " shown", root.querySelector("#fold-chips").innerHTML = [["all", "All " + order2.length], ["shown", "Shown " + n], ["hidden", "Hidden " + (order2.length - n)]].map((c) => '<span class="chip' + (filter === c[0] ? " on" : "") + '" data-f data-filter="' + c[0] + '">' + c[1] + "</span>").join("");
    }
    function save2() {
      state.hiddenGroups = order2.filter((g) => hidden[g]), state.groupOrder = order2.slice(), saveState(!0), toast("Folders saved", "check"), first ? app2.goStart() : app2.back();
    }
    return {
      sidebarKey: "live",
      noSidebar: first,
      mount(el2) {
        root = el2, order2 = liveGroupsAll(), hidden = {}, (state.hiddenGroups || []).forEach((g) => hidden[g] = 1), counts = {}, cat.data.live.forEach((c) => counts[c.group] = (counts[c.group] || 0) + 1), rebuildView();
        let left = first ? 130 : 190;
        el2.innerHTML = '<div class="scr"><div class="main" style="left:' + left + 'px"><div class="row" style="justify-content:space-between;align-items:flex-end"><div><h1 class="title">' + (first ? "Choose your folders" : "Live TV folders") + '</h1><p class="m" style="margin:10px 0 0;font-size:24px">Pick the live TV folders you want to see. Hidden ones stay out of the guide.</p></div><div class="row"><button class="btn" data-f data-act="all">Show all</button><button class="btn" data-f data-act="none">Hide all</button><button class="btn pri" data-f data-act="save" id="fold-save" style="margin-right:0"></button></div></div><div class="chips" id="fold-chips" style="margin:24px 0 10px"></div><div id="fold-grid" style="position:absolute;left:-30px;top:196px;width:' + (1920 - left) + 'px;height:770px"></div></div>' + hints([["OK", "Show / hide"], ["red", "Rename, colour, icon, pin"], ["yellow", "Move folder"], ["green", "Save"]]).replace('kbd-hints"', 'kbd-hints" style="left:' + left + 'px"') + "</div>", vl = new VList(el2.querySelector("#fold-grid"), { count: view.length, cols: 3, colW: 566, rowH: 104, height: 770, padTop: 14, padLeft: 30, render: item }), summary(), view.length ? vl.focusIndex(0) : nav.focus(el2.querySelector('[data-act="save"]'));
      },
      onKey(a) {
        if (lift >= 0) {
          let to = lift;
          if (a === "left") to = lift - 1;
          else if (a === "right") to = lift + 1;
          else if (a === "up") to = lift - 3;
          else if (a === "down") to = lift + 3;
          else return (a === "ok" || a === "yellow" || a === "back") && (lift = -1, vl.render(!0), nav.focus(vl.el_(vl.index), { silent: !0 })), !0;
          to = clamp(to, 0, order2.length - 1);
          let g = order2.splice(lift, 1)[0];
          return order2.splice(to, 0, g), lift = to, rebuildView(), vl.index = to, vl.render(!0), vl.focusIndex(to), !0;
        }
        if (a === "yellow" && vl.hasFocus())
          return filter !== "all" ? (toast("Switch to All to move folders"), !0) : (lift = vl.index, vl.render(!0), nav.focus(vl.el_(lift), { silent: !0 }), !0);
        if (a === "red" && vl.hasFocus()) {
          let g = view[vl.index];
          return folderMenu(g).then((ch) => {
            root && (ch && ((state.hiddenGroups || []).forEach((x2) => hidden[x2] = 1), order2 = order2.filter(isPinned).sort((a2, b) => state.folderMeta[a2].pin - state.folderMeta[b].pin).concat(order2.filter((x2) => !isPinned(x2))), rebuildView(), summary()), vl.refresh(view.length, Math.max(0, view.indexOf(g))), vl.focusIndex(Math.max(0, view.indexOf(g))));
          }), !0;
        }
        return a === "green" ? (save2(), !0) : !1;
      },
      onSelect(el2) {
        let act = el2.getAttribute("data-act"), f = el2.getAttribute("data-filter");
        if (f) {
          filter = f, rebuildView(), vl.refresh(view.length, 0), summary(), nav.focus(root.querySelector('[data-filter="' + f + '"]'));
          return;
        }
        if (act === "all" || act === "none") {
          order2.forEach((g) => hidden[g] = act === "none" ? 1 : 0), rebuildView(), vl.refresh(view.length), summary();
          return;
        }
        if (act === "save") return save2();
        if (vl.el.contains(el2)) {
          let g = view[+el2.getAttribute("data-vi")];
          hidden[g] = hidden[g] ? 0 : 1, vl.render(!0), nav.focus(vl.el_(vl.index), { silent: !0 }), summary();
        }
      },
      onBack() {
        return first ? (save2(), !0) : !1;
      }
    };
  }

  // src/js/reminders.js
  function hasReminder(chId, start) {
    return state.reminders.some((r) => r.ch === chId && r.start === start);
  }
  function nextShowing(chId, title, after) {
    let l = progsFor(cat.epg, chId) || [];
    for (let p of l) if (p[0] > after && p[2] === title) return p;
    return null;
  }
  function addReminder(ch, p, rep) {
    hasReminder(ch.id, p[0]) || (state.reminders.push({ ch: ch.id, start: p[0], title: p[2], chName: ch.name, rep: rep ? 1 : 0 }), state.reminders.sort((a, b) => a.start - b.start), saveState());
  }
  function removeReminder(chId, start, all2) {
    let r = state.reminders.find((x2) => x2.ch === chId && x2.start === start);
    state.reminders = state.reminders.filter((x2) => !(x2.ch === chId && (x2.start === start || all2 && r && x2.title === r.title))), saveState();
  }
  function rescheduled(r) {
    if (!r.rep) return null;
    let p = nextShowing(r.ch, r.title, r.start + 6e4);
    return p ? (state.reminders.push({ ch: r.ch, start: p[0], title: r.title, chName: r.chName, rep: 1 }), state.reminders.sort((a, b) => a.start - b.start), saveState(), p) : (state.reminders.push(Object.assign({}, r, { start: r.start + 7 * 864e5, guess: 1 })), saveState(), null);
  }

  // src/js/screens/guide.js
  var HALF = 18e5, SPAN = 3 * 36e5, W3 = 1390, ROWS = 6, ROWH = 90, PX = W3 / SPAN;
  function guideScreen(app2, params2) {
    let root, group = params2 && params2.group || ALL, list = [], ci = 0, rtop = 0, ft = Date.now(), win = 0, floorHalf = (t) => Math.floor(t / HALF) * HALF;
    function blocks(ch, a, b) {
      let ps = progsBetween(cat.epg, ch.id, a, b), out = [], t = a;
      if (ps.forEach((p) => {
        p[0] > t && out.push([t, p[0], "", "", !0]), out.push(p), t = p[1];
      }), t < b) {
        let s = t;
        for (; s < b; ) {
          let e = Math.min(b, floorHalf(s) + HALF);
          out.push([s, e, "", "", !0]), s = e;
        }
      }
      return out;
    }
    function progAt(row, t) {
      let ch = list[row];
      if (!ch) return null;
      let bl = blocks(ch, t - 6 * 36e5, t + 6 * 36e5);
      for (let i2 = 0; i2 < bl.length; i2++) if (bl[i2][0] <= t && t < bl[i2][1]) return bl[i2];
      return null;
    }
    function hasReminder2(ch, start) {
      return state.reminders.some((r) => r.ch === ch.id && r.start === start);
    }
    function draw() {
      let now = Date.now(), a = win, b = win + SPAN, h = '<div style="position:relative;height:36px;margin-left:280px">';
      for (let t = a; t < b; t += HALF) h += '<span class="gd-tick" style="left:' + Math.round((t - a) * PX) + 'px">' + hhmm(t) + "</span>";
      h += '</div><div style="position:relative;height:' + ROWS * ROWH + 'px">';
      let fp = progAt(ci, ft);
      for (let r = rtop; r < Math.min(list.length, rtop + ROWS); r++) {
        let ch = list[r];
        h += '<div class="gd-row" style="top:' + (r - rtop) * ROWH + 'px"><div class="gd-ch"><span class="num">' + ch.num + "</span>" + logoTile(ch, 52) + '<span class="n ell" style="max-width:150px">' + esc(ch.name) + '</span></div><div style="position:absolute;left:280px;top:0;width:' + W3 + 'px;height:90px;overflow:hidden">', blocks(ch, a, b).forEach((p) => {
          let s = Math.max(p[0], a), e = Math.min(p[1], b), x2 = Math.round((s - a) * PX), w = Math.round((e - s) * PX) - 6;
          if (w < 4) return;
          let isF = r === ci && fp && p[0] === fp[0], cls = p[4] ? "empty" : p[1] <= now ? "past" + (canCatchup(ch) && p[0] > now - ch.catchup * 864e5 ? " cu" : "") : p[0] <= now ? "now" : "";
          h += '<div class="gd-p ' + cls + (isF ? " focused" : "") + '" data-f data-ci="' + r + '" data-s="' + p[0] + '" data-e="' + p[1] + '" style="left:' + x2 + "px;width:" + w + 'px">' + (!p[4] && hasReminder2(ch, p[0]) ? '<span class="bell">' + ic("bell", 20) + "</span>" : "") + '<div class="t">' + (p[0] < a ? "\u25C0 " : "") + esc(p[4] ? progsFor(cat.epg, ch.id) ? "No information" : ch.group : p[2]) + "</div>" + (p[4] ? "" : '<div class="s">' + hhmm(p[0]) + " \xB7 " + Math.round((p[1] - p[0]) / 6e4) + " min</div>") + "</div>";
        }), h += "</div></div>";
      }
      if (h += "</div>", now >= a && now < b) {
        let nx = 280 + Math.round((now - a) * PX);
        h += '<div class="gd-now" style="left:' + nx + 'px"></div><span class="gd-nowt" style="left:' + (nx - 30) + 'px">' + hhmm(now) + "</span>";
      }
      let g = root.querySelector("#gd-grid");
      g.innerHTML = h;
      let f = g.querySelector(".gd-p.focused");
      f && nav.cur && (g.contains(nav.cur) || !document.body.contains(nav.cur)) && nav.focus(f, { silent: !0 }), detail(fp);
    }
    function detail(p) {
      let ch = list[ci], box = root.querySelector("#gd-info");
      if (!ch) return box.innerHTML = '<div class="h" style="font-size:30px">No channels in this folder</div>';
      let now = Date.now(), live2 = p && p[0] <= now && now < p[1], badge = "", act = "";
      !p || p[4] ? (badge = '<span class="badge">LIVE</span>', act = '<button class="btn pri" tabindex="-1">' + ic("play", 22) + "Watch</button>") : live2 ? (badge = '<span class="badge">ON NOW</span>', act = '<button class="btn pri" tabindex="-1">' + ic("play", 22) + "Watch</button>") : p[0] > now ? (badge = '<span class="badge out">' + (new Date(p[0]).toDateString() === (/* @__PURE__ */ new Date()).toDateString() ? "Later today" : dayShort(p[0])) + "</span>", act = '<button class="btn" tabindex="-1">' + ic("bell", 24) + (hasReminder2(ch, p[0]) ? "Reminder set" : "Remind me") + "</button>") : badge = '<span class="badge out">Ended</span>';
      let t = p && !p[4] ? p[2] : ch.name, sub = p && !p[4] ? ch.name + " \xB7 " + hhmm(p[0]) + " \u2013 " + hhmm(p[1]) + (live2 ? " \xB7 " + Math.round((p[1] - now) / 6e4) + " min left" : "") : ch.group;
      box.innerHTML = logoTile(ch, 96) + '<div class="fill" style="margin:0 34px"><div class="row" style="font-size:19px"><span style="margin-right:14px">' + badge + '</span><span class="m ell">' + esc(sub) + '</span></div><div class="h ell" style="font-size:38px;font-weight:700;margin:8px 0">' + esc(t) + '</div><div class="m ell" style="font-size:20px">' + esc(p && p[3] ? p[3] : "") + '</div></div><div class="row" style="pointer-events:none">' + act + '</div><div class="m" style="font-size:18px;margin-left:16px;white-space:nowrap">press OK</div>';
    }
    function ensureRow() {
      ci < rtop && (rtop = ci), ci >= rtop + ROWS && (rtop = ci - ROWS + 1);
    }
    function setWinFor(t) {
      t < win ? win = floorHalf(t) : t >= win + SPAN && (win = floorHalf(t) - SPAN + HALF);
    }
    function jump(t) {
      ft = t, win = floorHalf(t) - (t - floorHalf(t) < HALF / 2 ? HALF : 0), win > t && (win = floorHalf(t)), draw();
    }
    function load2(g) {
      group = g, list = channelsIn(g), ci = 0, rtop = 0, root.querySelector("#gd-folder").innerHTML = ic("folder", 20) + " " + esc(g) + " \u25BE";
    }
    function select() {
      let ch = list[ci];
      if (!ch) return;
      let p = progAt(ci, ft), now = Date.now();
      if (!p || p[4] || p[0] <= now && now < p[1]) return player.playLive(ch, list, () => app2.refresh());
      if (p[0] > now) {
        let r = state.reminders.find((x2) => x2.ch === ch.id && x2.start === p[0]);
        return r ? (removeReminder(ch.id, p[0], !!r.rep), toast(r.rep ? "Reminders for " + p[2] + " removed" : "Reminder removed", "bell"), draw()) : dialog({ title: p[2], text: "Starts " + hhmm(p[0]) + " on " + ch.name + ".", options: [{ label: "Remind me this time", value: 1, icon: "bell" }, { label: "Remind me every time it\u2019s on", sub: "Each time " + ch.name + " shows it", value: 2, icon: "restart" }] }).then((v) => {
          v && (addReminder(ch, p, v === 2), toast(v === 2 ? "We\u2019ll remind you every time " + p[2] + " is on" : "We\u2019ll remind you when " + p[2] + " starts", "bell")), draw(), root && nav.focus(root.querySelector(".focused") || root.querySelector("[data-f]"));
        });
      }
      if (canCatchup(ch) && p[0] > now - ch.catchup * 864e5) {
        catchupUrl(ch, p).then((url) => {
          url ? player.playCatchup(ch, p, url, () => app2.refresh()) : toast("Catch-up is not available for this channel");
        });
        return;
      }
      toast(ch.catchup > 0 ? "This programme is too old for catch-up" : "This programme has ended. This channel has no catch-up.");
    }
    return {
      sidebarKey: "guide",
      mount(el2) {
        root = el2, !cat.epg && cat.epgReady && cat.epgReady.then(() => {
          root && cat.epg && app2.refresh();
        });
        let now = Date.now(), days = (settings.epgPastDays >= 1 ? [["y1", "Yesterday"]] : []).concat([["now", "Now"], ["tonight", "Tonight"]]);
        for (let d = 1; d <= 3; d++) days.push(["d" + d, d === 1 ? "Tomorrow" : dayShort(now + d * 864e5)]);
        el2.innerHTML = '<div class="scr"><div class="main" style="bottom:30px"><div class="row" style="justify-content:space-between;height:62px;margin-bottom:22px"><h1 class="title">TV Guide</h1><div class="row" id="gd-chips">' + days.map((d) => '<span class="chip" data-f data-day="' + d[0] + '">' + d[1] + "</span>").join("") + '<span class="chip" data-f data-act="folder" id="gd-folder" style="margin:0 0 0 14px"></span></div></div><div class="row" id="gd-info" style="padding:24px 30px;border-radius:22px;background:linear-gradient(110deg,#13243C 0%,#121722 55%);height:150px;margin-bottom:22px"></div><div id="gd-grid" data-zone style="position:relative"></div>' + (cat.epg ? "" : '<div class="m" style="position:absolute;left:0;right:0;top:560px;text-align:center;font-size:24px">No TV guide loaded yet. Add a guide (EPG) link to your playlist in Settings.</div>') + "</div>" + hints([["\u25B2\u25BC", "Channels"], ["\u25C0 \u25B6", "Time"], ["CH \u25B2\u25BC", "Page"], ["OK", "Watch, catch up or remind"], ["green", "Jump to now"]]) + "</div>", liveGroupsVisible().indexOf(group) < 0 && (group = ALL), load2(group), player.cur && list.indexOf(player.cur) >= 0 && (ci = list.indexOf(player.cur)), ensureRow(), jump(Date.now());
        let f = root.querySelector(".gd-p.focused");
        nav.focus(f || nav.first(el2));
      },
      onFocus(el2) {
        if (el2.classList.contains("gd-p")) {
          let r = +el2.getAttribute("data-ci"), s = +el2.getAttribute("data-s"), e = +el2.getAttribute("data-e");
          (r !== ci || ft < s || ft >= e) && (ci = r, ft = Math.max(s, Math.min(ft, e - 1)), (ft < s || ft >= e) && (ft = s), Array.prototype.forEach.call(root.querySelectorAll(".gd-p.focused"), (x2) => x2 !== el2 && x2.classList.remove("focused")), detail(progAt(ci, ft)));
        }
      },
      onKey(a) {
        let inGrid = nav.cur && nav.cur.classList.contains("gd-p");
        if (a === "green")
          return jump(Date.now()), nav.focus(root.querySelector(".gd-p.focused")), !0;
        if (!inGrid) return !1;
        let p = progAt(ci, ft);
        if (a === "up" || a === "down" || a === "chup" || a === "chdown") {
          let d = a === "up" ? -1 : a === "down" ? 1 : a === "chup" ? -ROWS : ROWS, n = clamp(ci + d, 0, list.length - 1);
          return n === ci ? a === "down" || a === "chup" || a === "chdown" : (ci = n, ensureRow(), draw(), !0);
        }
        if (a === "right" && p) {
          let t = p[1] + 1e3;
          if (t > Date.now() + 4 * 864e5) return !0;
          ft = t, setWinFor(ft);
          let np = progAt(ci, ft);
          return np && np[1] > win + SPAN && np[0] >= win + SPAN - HALF && (win += HALF), draw(), !0;
        }
        if (a === "left" && p) {
          let t = p[0] - 1e3;
          return t < Date.now() - Math.max(0.5, settings.epgPastDays || 1) * 864e5 ? !1 : (ft = t, setWinFor(ft), draw(), !0);
        }
        return !1;
      },
      async onSelect(el2) {
        let day = el2.getAttribute("data-day");
        if (day) {
          let now = /* @__PURE__ */ new Date(), t = Date.now();
          if (day === "tonight") {
            let d = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 20, 0);
            t = d.getTime() > Date.now() ? d.getTime() : Date.now();
          } else day.charAt(0) === "d" ? t = Date.now() + +day.charAt(1) * 864e5 : day === "y1" && (t = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1, 20, 0).getTime());
          jump(t), nav.focus(root.querySelector(".gd-p.focused"));
          return;
        }
        if (el2.getAttribute("data-act") === "folder") {
          let v = await dialog({ title: "Show folder", options: liveGroupsVisible().map((g) => ({ label: g, value: g, on: g === group })) });
          v && (load2(v), jump(ft), nav.focus(root.querySelector(".gd-p.focused")));
          return;
        }
        el2.classList.contains("gd-p") && select();
      }
    };
  }

  // src/js/vodcats.js
  function all(kind) {
    let m = state.vodCats || (state.vodCats = {});
    return m[kind] || (m[kind] = {});
  }
  function catMeta(kind, g) {
    return all(kind)[g] || {};
  }
  function catName(kind, g) {
    return catMeta(kind, g).name || g;
  }
  function catHidden(kind, g) {
    return !!catMeta(kind, g).hide;
  }
  function hiddenCats(kind) {
    let a = all(kind);
    return Object.keys(a).filter((g) => a[g].hide);
  }
  function set(kind, g, patch) {
    let a = all(kind), m = Object.assign({}, a[g] || {}, patch);
    Object.keys(m).forEach((k) => {
      (m[k] === "" || m[k] == null || m[k] === !1 || m[k] === 0) && delete m[k];
    }), Object.keys(m).length ? a[g] = m : delete a[g], saveState(!0);
  }
  function orderCats(kind, groups) {
    let a = all(kind), ord = state.vodOrder && state.vodOrder[kind] || [], pos = {};
    ord.forEach((g, i2) => pos[g] = i2);
    let idx = {};
    return groups.forEach((g, i2) => idx[g] = i2), groups.filter((g) => !(a[g] && a[g].hide)).sort((x2, y) => {
      let px = a[x2] && a[x2].pin, py = a[y] && a[y].pin;
      if (px || py) {
        if (!px) return 1;
        if (!py) return -1;
        if (px !== py) return px - py;
      }
      return (pos[x2] == null ? 1e6 + idx[x2] : pos[x2]) - (pos[y] == null ? 1e6 + idx[y] : pos[y]);
    });
  }
  function saveOrder(kind, list) {
    let o = state.vodOrder || (state.vodOrder = {});
    o[kind] = list.slice();
    let a = all(kind);
    Object.keys(a).forEach((g) => {
      a[g].pin && (delete a[g].pin, Object.keys(a[g]).length || delete a[g]);
    }), saveState(!0);
  }
  async function catMenu(kind, g) {
    let m = catMeta(kind, g), v = await dialog({
      title: catName(kind, g),
      text: m.name ? "Provider name: " + g : "",
      options: [
        { label: "Rename", sub: "Give it a shorter or clearer name", value: "name" },
        { label: m.pin ? "Unpin from the front" : "Pin to the front", sub: m.pin ? "Goes back to its normal place" : "Always shown first, after All", value: "pin" },
        { label: "Move", sub: "Then \u25C0 \u25B6 to move it, OK to drop", value: "move" },
        { label: "Hide this category", sub: "Its titles leave All, Recently added and Search too. RED on All shows hidden ones", value: "hide" },
        m.name || m.pin ? { label: "Reset", sub: "Original name, not pinned", value: "reset" } : null
      ].filter(Boolean)
    });
    if (!v) return null;
    if (v === "name") {
      let n = await promptText("Rename category", m.name || g, "Save");
      return n == null ? null : (set(kind, g, { name: n === g ? "" : n.slice(0, 40) }), "changed");
    }
    return v === "pin" ? (set(kind, g, { pin: m.pin ? "" : Date.now() }), toast(m.pin ? "Unpinned" : "Pinned to the front", "pin"), "changed") : v === "hide" ? (set(kind, g, { hide: 1 }), toast(catName(kind, g) + " is hidden", "eye"), "changed") : v === "reset" ? (set(kind, g, { name: "", pin: "" }), "changed") : v;
  }
  async function hiddenMenu(kind) {
    let h = hiddenCats(kind);
    if (!h.length)
      return toast("No hidden categories. Press RED on a category to rename, hide, pin or move it.", "info", 4500), !1;
    let v = await dialog({ title: "Hidden categories", text: "OK shows one again.", options: [{ label: "Show all again", value: "#all" }].concat(h.map((g) => ({ label: catName(kind, g), value: g }))) });
    return v == null ? !1 : ((v === "#all" ? h : [v]).forEach((g) => set(kind, g, { hide: "" })), !0);
  }

  // src/js/screens/vod.js
  var SORTS = [["list", "Playlist order"], ["az", "A\u2013Z"], ["new", "Newest first"], ["year", "Year"], ["rating", "Top rated"]];
  function vodScreen(app2, params2) {
    let kind = params2.kind, cinema = settings.vodLayout !== "grid", motion = settings.vodFx || "light", full = motion === "full", PW = cinema ? 184 : 212, PH = cinema ? 276 : 318, COLS2 = cinema ? 8 : 7, COLW = cinema ? 207 : 238, GRID_TOP = cinema ? 530 : 150, root, vl, chips = [], cur2 = 0, items = [], sort = 0, idx = 0, enterUntil = 0, enterDir = 0, heroId = null, layer = 0, infoT = 0, kbN = 0;
    function source() {
      let l = kind === "series" ? cat.data.series : cat.data.movies, hid = {}, any = !1;
      cat.data.groups[kind].forEach((g) => {
        catHidden(kind, g) && (hid[g] = any = !0);
      });
      let lock = adultLocked(), kid = kidsOnlyOn();
      return lock || any || kid ? l.filter((x2) => !hid[x2.group] && !(lock && isAdultGroup(x2.group)) && !(kid && kidsHidden(x2.group))) : l;
    }
    function buildChips() {
      let c = [{ id: "_all", label: "All" }], list = source();
      return kind === "movies" ? list.some((m) => {
        let p = state.progress[m.id];
        return p && !p.done && p.pos > 30;
      }) && c.push({ id: "_cw", label: "Continue watching" }) : Object.keys(state.progress).some((id) => state.progress[id].kind === "ep") && c.push({ id: "_cw", label: "Continue watching" }), state.myList.some((id) => cat.byId[id] && (kind === "series" ? cat.byId[id].eps : !cat.byId[id].eps)) && c.push({ id: "_my", label: "Favourites" }), kind === "series" && newEpisodeShows().length && c.push({ id: "_newep", label: "New episodes \xB7 " + newEpisodeShows().length }), c.push({ id: "_new", label: "Recently added" }), list.some((x2) => rating(x2) >= 7) && c.push({ id: "_top", label: "Top rated" }), orderCats(kind, cat.data.groups[kind]).forEach((g) => {
        lockedGroup(g) || c.push({ id: g, label: catName(kind, g) });
      }), c;
    }
    function rating(x2) {
      return x2.info && x2.info.rating || x2.rating || 0;
    }
    function compute() {
      let ch = chips[cur2], list = source(), out;
      if (ch.id === "_all") out = list.slice();
      else if (ch.id === "_new") out = recentlyAdded(kind, 200);
      else if (ch.id === "_newep") out = newEpisodeShows();
      else if (ch.id === "_top") out = list.filter((x2) => rating(x2) >= 7).sort((a, b) => rating(b) - rating(a)).slice(0, 300);
      else if (ch.id === "_my") out = state.myList.map((id) => cat.byId[id]).filter((x2) => x2 && (kind === "series" ? x2.eps : !x2.eps));
      else if (ch.id === "_cw") {
        let ent = Object.keys(state.progress).map((id) => Object.assign({ id }, state.progress[id])).sort((a, b) => b.t - a.t), seen3 = {};
        out = [], ent.forEach((p) => {
          if (kind === "movies" && p.kind === "movie" && !p.done && cat.byId[p.id] && out.push(cat.byId[p.id]), kind === "series" && p.kind === "ep" && cat.epById[p.id]) {
            let s2 = cat.epById[p.id].show;
            seen3[s2.id] || (seen3[s2.id] = 1, out.push(s2));
          }
        });
      } else out = list.filter((x2) => x2.group === ch.id);
      let s = SORTS[sort][0];
      s === "az" ? out.sort((a, b) => a.name.localeCompare(b.name)) : s === "new" ? out.sort((a, b) => b.n - a.n) : s === "year" ? out.sort((a, b) => (yearOf(b) || 0) - (yearOf(a) || 0) || a.name.localeCompare(b.name)) : s === "rating" && out.sort((a, b) => rating(b) - rating(a)), items = out;
    }
    function yearOf(x2) {
      return x2.year || x2.info && +x2.info.year || 0;
    }
    function cell(i2, st) {
      let x2 = items[i2], prog = kind === "movies" ? pct(getProgress(x2.id)) : 0, r = rating(x2), meta2 = kind === "movies" ? (yearOf(x2) ? yearOf(x2) + " \xB7 " : "") + x2.group : x2.eps.length ? x2.eps.length + " episodes" : (yearOf(x2) ? yearOf(x2) + " \xB7 " : "") + x2.group, col = i2 % COLS2, row = Math.floor(i2 / COLS2), anim = "";
      if (full && Date.now() < enterUntil) {
        let first = vl ? Math.floor(vl.top / vl.rowH) : 0, d = (row - first) * 110 + col * 45;
        anim = "animation-delay:" + Math.max(0, d) + "ms;";
      }
      let ry = ((COLS2 - 1) / 2 - col) * 2.2;
      return '<div class="vcell' + (anim ? " in" + (enterDir > 0 ? " fr" : enterDir < 0 ? " fl" : "") : "") + '" style="' + st + anim + "position:absolute;width:" + PW + "px;height:" + (PH + 44) + "px;--ry:" + ry.toFixed(1) + 'deg" data-wrap>' + poster(x2, { w: PW, h: PH, attrs: 'data-vi="' + i2 + '"', prog, lazy: !0, tag: kind === "series" && newCount(x2) ? "+" + newCount(x2) + " new" : r >= 7.5 ? "\u2605 " + r.toFixed(1) : "" }).replace('class="poster"', 'class="poster vp"') + '<div class="pcap" style="left:0;width:' + PW + "px;top:" + (PH + 12) + 'px">' + esc(meta2) + "</div></div>";
    }
    function drawChips() {
      root.querySelector("#vod-chips").innerHTML = chips.map((c, i2) => '<span class="chip' + (i2 === cur2 ? " on" : "") + '" data-f data-chip="' + i2 + '">' + esc(c.label) + "</span>").join("");
    }
    function enter(dir) {
      enterDir = dir || 0, enterUntil = full ? Date.now() + 700 : 0;
      let g = root && root.querySelector("#vod-grid");
      g && motion === "light" && (g.classList.remove("fadein"), g.offsetWidth, g.classList.add("fadein"));
    }
    let imgT = 0;
    function loadImgs() {
      clearTimeout(imgT), imgT = setTimeout(() => {
        if (!root) return;
        let top = vl.top - 40, bot = vl.top + vl.h + 40;
        Array.prototype.forEach.call(root.querySelectorAll("#vod-grid img[data-src]"), (im) => {
          let cell2 = im.parentNode && im.parentNode.parentNode, y = cell2 ? parseInt(cell2.style.top, 10) : 0;
          y + PH < top || y > bot || (im.src = im.getAttribute("data-src"), im.removeAttribute("data-src"));
        });
      }, 140);
    }
    let pick2 = (i2) => {
      i2 === cur2 || !root || (enter(i2 > cur2 ? 1 : -1), cur2 = i2, compute(), vl.refresh(items.length, 0), Array.prototype.forEach.call(root.querySelectorAll("[data-chip]"), (el2, k) => el2.classList[k === cur2 ? "add" : "remove"]("on")), root.querySelector("#vod-count").textContent = fmtNum(items.length) + " titles", items[0] && hero(items[0], !0));
    }, moving = null;
    function firstCat() {
      for (let i2 = 0; i2 < chips.length; i2++) if (chips[i2].id.charAt(0) !== "_") return i2;
      return chips.length;
    }
    function startMove(i2) {
      moving = i2;
      let el2 = root.querySelector('[data-chip="' + i2 + '"]');
      el2 && (el2.classList.add("lift"), nav.focus(el2)), toast("\u25C0 \u25B6 to move \xB7 OK to drop", "grip");
    }
    function endMove() {
      let k = moving;
      moving = null, saveOrder(kind, chips.filter((c) => c.id.charAt(0) !== "_").map((c) => c.id)), drawChips(), root && nav.focus(root.querySelector('[data-chip="' + k + '"]'));
    }
    function rebuild(focusId) {
      let curId = chips[cur2] && chips[cur2].id;
      chips = buildChips(), cur2 = Math.max(0, chips.map((c) => c.id).indexOf(curId)), compute(), drawChips(), vl.refresh(items.length, Math.min(idx, Math.max(0, items.length - 1))), root.querySelector("#vod-count").textContent = fmtNum(items.length) + " titles";
      let fi = focusId ? chips.map((c) => c.id).indexOf(focusId) : -1;
      nav.focus(root.querySelector('[data-chip="' + (fi >= 0 ? fi : cur2) + '"]'));
    }
    function heroInfo(x2) {
      let inf = x2.info || {}, out = [], y = yearOf(x2), r = rating(x2);
      r && out.push('<span class="hr-rate">\u2605 ' + r.toFixed(1) + "</span>"), y && out.push("<span>" + y + "</span>"), kind === "series" && x2.eps && x2.eps.length && out.push("<span>" + x2.eps.length + " episodes</span>"), inf.runtime && out.push("<span>" + (inf.runtime >= 60 ? Math.floor(inf.runtime / 60) + " h " + inf.runtime % 60 + " min" : inf.runtime + " min") + "</span>");
      let p = kind === "movies" ? pct(getProgress(x2.id)) : 0;
      return p && out.push('<span class="hr-cw">' + Math.round(p) + "% watched</span>"), inMyList(x2.id) && out.push('<span class="hr-my">' + ic("heartf", 18) + " Favourite</span>"), out.join("");
    }
    function heroText(x2) {
      let inf = x2.info || {}, plot = inf.plot || x2.plot || "", genre = inf.genre || "";
      return '<div class="hx hx0 eyebrow">' + esc(kind === "series" ? "Series" : "Movie") + " \xB7 " + esc(x2.group) + '</div><div class="hx hx1 hr-title">' + esc(x2.name) + '</div><div class="hx hx2 hr-meta">' + heroInfo(x2) + (genre ? genre.split(/\s*[,/|]\s*/).slice(0, 3).map((g) => '<span class="hr-g">' + esc(g) + "</span>").join("") : "") + "</div>" + (plot ? '<p class="hx hx3 hr-plot">' + esc(plot) + "</p>" : '<p class="hx hx3 hr-plot hr-hint">Press OK for details' + (kind === "series" ? ", seasons and episodes" : ", trailer and cast") + ".</p>");
    }
    function hero(x2, force) {
      if (!cinema || !root || !x2 || !force && heroId === x2.id) return;
      heroId = x2.id;
      let t = root.querySelector("#hr-text");
      t && (t.innerHTML = heroText(x2)), backdrop2(x2), clearTimeout(infoT), kind === "movies" && !x2.info && canGetInfo(cat.pl, x2) && (infoT = setTimeout(() => {
        movieInfo(cat.pl, x2).then(() => {
          if (!root || heroId !== x2.id) return;
          let tt = root.querySelector("#hr-text");
          tt && (tt.innerHTML = heroText(x2), tt.classList.add("quiet"), setTimeout(() => tt && tt.classList.remove("quiet"), 50)), x2.info && x2.info.backdrop && backdrop2(x2);
        }, () => {
        });
      }, full ? 1400 : 2500));
    }
    function backdrop2(x2) {
      let box = root.querySelector("#hr-bg");
      if (!box) return;
      let src = full && x2.info && x2.info.backdrop ? thumb(x2.info.backdrop, "w780") : "", pal = palette(x2.name);
      layer = 1 - layer;
      let el2 = box.children[layer], old = box.children[1 - layer], kb = full ? " kb" + (kbN++ % 3 + 1) : "";
      el2.className = "hb" + (src ? " wide" : " tall"), el2.innerHTML = '<div class="hb-art' + kb + '" style="background:radial-gradient(120% 140% at 75% 20%,' + pal[1] + " 0%," + pal[0] + ' 55%,#07090E 100%)">' + (src ? img(src, "hb-img") : x2.logo ? (full ? '<div class="hb-blur">' + gone(thumb(x2.logo, "w92")) + "</div>" : "") + '<div class="hb-post">' + gone(thumb(x2.logo)) + "</div>" : "") + "</div>", requestAnimationFrame(() => requestAnimationFrame(() => {
        el2.classList.add("on"), old && old.classList.remove("on");
      }));
      let glow = root.querySelector("#hr-glow");
      glow && (glow.style.background = "radial-gradient(closest-side," + pal[1] + ",rgba(0,0,0,0))");
    }
    function gone(src) {
      return '<img src="' + esc(src) + '" alt="" onerror="var p=this.parentNode;if(p&&p.parentNode)p.parentNode.removeChild(p)">';
    }
    let heroDeb = debounce((i2) => hero(items[i2]), full ? 220 : 380);
    return {
      sidebarKey: kind,
      mount(el2) {
        if (root = el2, chips = buildChips(), cur2 >= chips.length && (cur2 = 0), params2.focusId) {
          let cw = chips.findIndex((c) => c.id === "_cw");
          cw >= 0 && (cur2 = cw), compute();
          let i2 = items.findIndex((x2) => x2.id === params2.focusId);
          i2 < 0 && (cur2 = 0, compute(), i2 = items.findIndex((x2) => x2.id === params2.focusId)), idx = i2 >= 0 ? i2 : 0, params2.focusId = null;
        }
        compute(), enter(0), heroId = null, document.body.classList.toggle("vod-full", full), document.body.classList.toggle("vod-still", motion === "off");
        let top = '<div class="row" style="justify-content:space-between;height:62px;position:relative;z-index:4"><div class="row"><h1 class="title">' + (kind === "series" ? "Series" : "Movies") + '</h1><span class="sub" id="vod-count">' + fmtNum(items.length) + ' titles</span></div><div class="row"><span class="chip" data-f data-act="sort">Sort: ' + SORTS[sort][1] + '</span><span class="chip" data-f data-act="layout">' + ic(cinema ? "list" : "movies", 20) + (cinema ? " Grid" : " Cinema") + '</span><span class="chip" data-f data-act="search" style="margin-right:0">' + ic("search", 20) + " Search</span></div></div>";
        el2.innerHTML = '<div class="scr vod' + (cinema ? " cinema" : " classic") + '">' + (cinema ? '<div id="hr-bg"><div class="hb"></div><div class="hb"></div></div><div id="hr-glow"></div><div class="hr-shade"></div>' : '<div class="vod-amb"></div>') + '<div class="main" style="bottom:0">' + top + (cinema ? '<div id="hr-text"></div>' : "") + '<div class="chips" id="vod-chips" data-scroll="x" data-zone style="' + (cinema ? "position:absolute;left:-6px;right:0;top:" + (GRID_TOP - 70) + "px;margin:0;z-index:4" : "margin:18px -6px 6px") + '"></div><div id="vod-grid" style="position:absolute;left:-30px;right:-40px;top:' + GRID_TOP + 'px;bottom:0;z-index:3"></div></div><div style="position:absolute;left:150px;right:0;bottom:0;height:110px;background:linear-gradient(0deg,#07090E,rgba(7,9,14,0));pointer-events:none;z-index:5"></div></div>', drawChips(), vl = new VList(el2.querySelector("#vod-grid"), {
          count: items.length,
          cols: COLS2,
          colW: COLW,
          rowH: PH + 66,
          height: 1080 - GRID_TOP,
          padTop: cinema ? 40 : 18,
          padBottom: 60,
          padLeft: 30,
          index: idx,
          margin: 40,
          render: cell,
          keyed: !0,
          over: 1,
          onRender: () => vl && loadImgs(),
          empty: '<div class="empty-st"><b>Nothing here yet</b>' + (chips[cur2].id === "_my" ? "Press RED on a poster to add it to your favourites." : "Try another category.") + "</div>",
          onFocus: (i2) => {
            idx = i2, heroDeb(i2);
          }
        }), loadImgs(), items.length ? (vl.focusIndex(Math.min(idx, items.length - 1)), hero(items[Math.min(idx, items.length - 1)], !0)) : nav.focus(el2.querySelector('[data-chip="' + cur2 + '"]'));
      },
      onFocus(el2) {
        el2.getAttribute("data-vi") != null && !window.__vodFavHint && ls.get("favHint", 0) < 3 && (window.__vodFavHint = 1, ls.set("favHint", ls.get("favHint", 0) + 1), toast("RED on a poster adds it to your favourites", "heart", 4e3)), el2.getAttribute("data-chip") != null && !window.__vodCatHint && (window.__vodCatHint = 1, toast("OK opens a category \xB7 RED to rename, hide or pin \xB7 YELLOW to move", "info", 4500));
      },
      onKey(a) {
        let f = nav.cur && nav.cur.getAttribute("data-chip");
        if (moving != null) {
          if (a === "left" || a === "right") {
            let k = moving, to = k + (a === "left" ? -1 : 1);
            if (to < firstCat() || to >= chips.length) return !0;
            let t = chips[k];
            chips[k] = chips[to], chips[to] = t, cur2 === k ? cur2 = to : cur2 === to && (cur2 = k), moving = to, drawChips();
            let el2 = root.querySelector('[data-chip="' + to + '"]');
            return el2.classList.add("lift"), nav.focus(el2), !0;
          }
          return (a === "ok" || a === "back" || a === "yellow") && endMove(), !0;
        }
        if ((a === "red" || a === "yellow") && f != null) {
          let ch = chips[+f];
          return ch.id === "_all" && a === "red" ? (hiddenMenu(kind).then((ok) => {
            ok ? rebuild() : nav.focus(root.querySelector('[data-chip="' + f + '"]'));
          }), !0) : ch.id.charAt(0) === "_" ? (toast("Built-in list \xB7 press RED on one of your provider\u2019s categories"), !0) : a === "yellow" ? (startMove(+f), !0) : (catMenu(kind, ch.id).then((r) => {
            if (root) {
              if (r === "move") return startMove(chips.indexOf(ch));
              r ? rebuild(ch.id) : nav.focus(root.querySelector('[data-chip="' + f + '"]'));
            }
          }), !0);
        }
        return !1;
      },
      // A title became a favourite (or stopped being one).
      onFavChange(id) {
        if (!root) return;
        if (!chips.some((c) => c.id === "_my")) {
          let curId = chips[cur2].id, nc = buildChips();
          nc.some((c) => c.id === "_my") && (chips = nc, cur2 = Math.max(0, chips.findIndex((c) => c.id === curId)), drawChips());
        }
        let x2 = items[idx], t = root.querySelector("#hr-text");
        cinema && t && x2 && x2.id === id && (t.innerHTML = heroText(x2));
      },
      unmount() {
        moving != null && endMove(), clearTimeout(infoT), root = null;
      },
      onSelect(el2) {
        let c = el2.getAttribute("data-chip");
        if (c != null) {
          pick2(+c), items.length && vl.focusIndex(0);
          return;
        }
        let act = el2.getAttribute("data-act");
        if (act === "sort") {
          sort = (sort + 1) % SORTS.length, el2.textContent = "Sort: " + SORTS[sort][1], enter(0), compute(), vl.refresh(items.length, 0), items[0] && hero(items[0], !0);
          return;
        }
        if (act === "layout")
          return settings.vodLayout = cinema ? "grid" : "cinema", saveSettings(), app2.refresh();
        if (act === "search") return app2.go("search", {});
        let vi = el2.getAttribute("data-vi");
        vi != null && (full && el2.classList.add("press"), setTimeout(() => app2.go(kind === "series" ? "show" : "movie", { item: items[+vi] }, { push: !0 }), full ? 140 : 0));
      }
    };
  }

  // src/js/screens/detail.js
  var trickT = 0;
  function trickSoon(id, url) {
    clearTimeout(trickT), trickT = setTimeout(() => {
      player.mode !== "vod" && player.mode !== "live" && player.spareConn() && prepare(id, url);
    }, 1500);
  }
  function infoHtml(inf, w, lines) {
    if (!inf || inf.none) return "";
    let h = "";
    inf.plot && (h += '<p class="plot" style="max-width:' + w + "px;-webkit-line-clamp:" + (lines || 3) + '">' + esc(inf.plot) + "</p>");
    let who = [];
    return inf.cast && who.push("<b>Cast</b> " + esc(inf.cast.split(",").slice(0, 4).join(","))), inf.director && who.push("<b>Director</b> " + esc(inf.director)), who.length && (h += '<div class="who ell" style="max-width:' + w + 'px">' + who.join('<span class="dot"></span>') + "</div>"), h;
  }
  function infoMeta(inf, dur, year, group) {
    inf = inf && !inf.none ? inf : {};
    let out = [];
    inf.rating && out.push('<span class="rate">\u2605 ' + inf.rating.toFixed(1) + "</span>"), (year || inf.year) && out.push("<span>" + (year || inf.year) + "</span>"), out.push("<span>" + esc(inf.genre ? inf.genre.split(/[,/]/).slice(0, 2).join(" \xB7 ") : group) + "</span>");
    let mins = dur ? Math.round(dur / 60) : inf.runtime;
    return mins && out.push("<span>" + (mins >= 60 ? Math.floor(mins / 60) + "h " + mins % 60 + "m" : mins + " min") + "</span>"), out.join("");
  }
  function backdrop(it, w) {
    return '<div class="hero-bg" style="width:' + (w || 1300) + 'px;height:1080px">' + art(it.name, 1300) + (it.logo ? img(thumb(it.logo, "w154"), "blur") + img(thumb(it.logo, "w500"), "post") : "") + '</div><div class="hero-fade"></div>';
  }
  function movieScreen(app2, params2) {
    let m = params2.item, root, more = [], lastKey = null;
    function metaHtml() {
      let p = getProgress(m.id);
      return infoMeta(m.info, p && p.dur, m.year, m.group) + (p && p.done ? '<span style="color:#30A46C;display:inline-flex;align-items:center">' + ic("check", 22) + "&nbsp;Watched</span>" : "");
    }
    function addTrailer() {
      let list = root.querySelector('[data-act="list"]');
      !m.info || !m.info.trailer || !list || root.querySelector('[data-act="trailer"]') || list.insertAdjacentHTML("beforebegin", '<button class="btn" data-f data-act="trailer" data-key="trailer">' + ic("play", 22) + "Trailer</button>");
    }
    function setBackdrop(url) {
      let a = root.querySelector(".hero-bg .art");
      a && !root.querySelector(".hero-bg .bd") && a.insertAdjacentHTML("afterend", img(thumb(url, "w1280"), "bd"));
    }
    return {
      sidebarKey: "movies",
      mount(el2) {
        root = el2;
        let p = getProgress(m.id), resumable = p && !p.done && p.pos > 30;
        more = similar(m, "movies", 14), el2.innerHTML = '<div class="scr det">' + backdrop(m) + '<div class="main hero" style="top:80px"><div class="eyebrow" style="color:var(--mut)">Movies \xB7 ' + esc(m.group) + '</div><h1 style="font-size:' + (m.name.length > 22 ? 64 : 80) + 'px;max-width:1050px">' + esc(m.name) + '</h1><div class="meta" id="mv-meta">' + metaHtml() + '</div><div id="mv-info">' + infoHtml(m.info, 1e3) + "</div>" + (resumable ? '<div style="max-width:520px;margin:18px 0 28px"><div class="row" style="justify-content:space-between;font-size:20px;margin-bottom:10px"><span>Resume from ' + fmtTime(p.pos) + '</span><span class="m">' + fmtLeft(p.dur - p.pos) + '</span></div><div class="bar"><i style="width:' + pct(p) + '%"></i></div></div>' : '<div style="height:20px"></div>') + '<div class="row"><button class="btn pri" data-f data-act="play" data-key="play">' + ic("play", 22) + (resumable ? "Resume" : "Play") + "</button>" + (resumable || p && p.done ? '<button class="btn" data-f data-act="restart" data-key="restart">' + ic("restart", 24) + "Start over</button>" : "") + '<button class="btn" data-f data-act="list" data-key="list">' + ic(inMyList(m.id) ? "heartf" : "heart", 24) + "Favourite</button>" + (p ? '<button class="btn" data-f data-act="unwatch" data-key="unwatch">' + (p.done ? "Mark unwatched" : "Mark watched") + "</button>" : "") + "</div>" + (more.length ? '<section data-zone style="position:absolute;left:0;right:-60px;top:600px"><h2 class="sect" style="font-size:30px">More like this</h2><div class="prow" data-scroll="x" data-pad="80">' + more.map((x2, i2) => poster(x2, { w: 180, h: 270, attrs: 'data-act="more" data-i="' + i2 + '" data-key="m' + i2 + '"', prog: pct(getProgress(x2.id)) })).join("") + "</div></section>" : "") + "</div></div>";
        let back = lastKey && el2.querySelector('[data-key="' + lastKey + '"]');
        nav.focus(back || el2.querySelector('[data-act="play"]')), trickSoon(m.id, m.url), !m.info && canGetInfo(cat.pl, m) ? movieInfo(cat.pl, m).then(() => {
          !root || !root.querySelector("#mv-info") || (root.querySelector("#mv-info").innerHTML = infoHtml(m.info, 1e3), root.querySelector("#mv-meta").innerHTML = metaHtml(), addTrailer(), m.info && m.info.backdrop ? setBackdrop(m.info.backdrop) : m.info && m.info.poster && !m.logo && root.querySelector(".hero-bg").insertAdjacentHTML("beforeend", img(thumb(m.info.poster, "w154"), "blur") + img(thumb(m.info.poster, "w500"), "post")));
        }).catch(() => {
        }) : (addTrailer(), m.info && m.info.backdrop && setBackdrop(m.info.backdrop));
      },
      unmount() {
        lastKey = nav.cur && nav.cur.getAttribute("data-key"), root = null, clearTimeout(trickT);
      },
      // RED anywhere on the page (except on another poster): this film is a favourite on/off.
      favItem() {
        return m.id;
      },
      onFavChange(id) {
        let b = root && id === m.id && root.querySelector('[data-act="list"]');
        b && (b.innerHTML = ic(inMyList(m.id) ? "heartf" : "heart", 24) + "Favourite");
      },
      onSelect(el2) {
        let a = el2.getAttribute("data-act");
        if (a === "trailer") return playTrailer(m.info.trailer);
        if (a === "play") player.playVod({ kind: "movie", item: m }, () => app2.refresh());
        else if (a === "restart") player.playVod({ kind: "movie", item: m, start: 0 }, () => app2.refresh());
        else if (a === "list") {
          let on2 = toggleVodFav(m.id);
          el2.innerHTML = ic(on2 ? "heartf" : "heart", 24) + "Favourite";
        } else if (a === "unwatch") {
          let p = getProgress(m.id);
          p.done ? delete state.progress[m.id] : setProgress(m.id, p.dur || 1e4, p.dur || 1e4, { kind: "movie" }), saveState(), app2.refresh();
        } else a === "more" && app2.go("movie", { item: more[+el2.getAttribute("data-i")] }, { push: !0 });
      }
    };
  }
  function showScreen(app2, params2) {
    let sh = params2.item, root, seasons = [], si = 0, eps = [], vl, more = [], epIdx = null, seenBefore = state.epSeen && state.epSeen[sh.id] != null ? state.epSeen[sh.id] : null, isNew = (e) => seenBefore != null && sh.eps.indexOf(e) >= seenBefore;
    function epRow(i2, st) {
      let e = eps[i2], p = getProgress(e.id), done = p && p.done, state_ = done ? "Watched" : p && p.pos > 30 ? fmtLeft(p.dur - p.pos) : p && p.dur ? Math.round(p.dur / 60) + " min" : "";
      return '<div class="ep" data-f data-vi="' + i2 + '" style="' + st + 'height:152px"><div class="th">' + art(sh.name + e.e, 220) + img(thumb(e.logo || sh.logo, "w300")) + '<div class="bar"><i style="width:' + (done ? 100 : pct(p)) + '%"></i></div></div><div class="fill"><div class="en">EPISODE ' + e.e + (isNew(e) ? ' <span class="new-b">NEW</span>' : "") + '</div><div class="et ell">' + esc(e.t && e.t !== sh.name ? e.t : "Episode " + e.e) + '</div><div class="es">' + esc(state_) + "</div></div>" + (done ? '<span class="ok">' + ic("check", 26) + "</span>" : "") + "</div>";
    }
    function loadSeason(i2, keepFocus) {
      si = i2, eps = sh.eps.filter((e) => e.s === seasons[si]);
      let watched = eps.filter((e) => {
        let p = getProgress(e.id);
        return p && p.done;
      }).length;
      root.querySelector("#sh-sum").textContent = "Season " + seasons[si] + " \xB7 " + watched + " of " + eps.length + " watched", Array.prototype.forEach.call(root.querySelectorAll("[data-season]"), (el2, k) => el2.classList[k === si ? "add" : "remove"]("on")), vl.refresh(eps.length, 0);
    }
    function upNextHtml() {
      let r = resumeEpisode(sh), p = r.p;
      return '<div class="card" style="padding:24px;margin:26px 0"><div class="eyebrow" style="font-size:18px">' + (p ? "Up next for you" : "Start watching") + '</div><div class="ell" style="font-size:24px;font-weight:600;margin:10px 0">S' + r.ep.s + " \xB7 E" + r.ep.e + (r.ep.t && r.ep.t !== sh.name ? " " + esc(r.ep.t) : "") + "</div>" + (p && !p.done && p.dur ? '<div class="bar"><i style="width:' + pct(p) + '%"></i></div><div class="m" style="font-size:19px;margin-top:10px">' + fmtLeft(p.dur - p.pos) + "</div>" : "") + "</div>";
    }
    return {
      sidebarKey: "series",
      // RED anywhere on the page (except on another poster): this series is a favourite on/off.
      favItem() {
        return sh.id;
      },
      onFavChange(id) {
        let b = root && id === sh.id && root.querySelector('[data-act="list"]');
        b && (b.innerHTML = ic(inMyList(sh.id) ? "heartf" : "heart", 26));
      },
      mount(el2) {
        if (root = el2, !sh.eps.length) {
          el2.innerHTML = '<div class="scr"><div class="main"><div class="empty-st" style="padding-top:260px;text-align:center"><h1 class="title">' + esc(sh.name) + '</h1><p class="m" style="font-size:24px">This series has no episodes yet.</p><button class="btn" data-f data-act="back-empty">Back</button></div></div></div>';
          return;
        }
        let s = {};
        sh.eps.forEach((e) => s[e.s] = 1), seasons = Object.keys(s).map(Number).sort((a, b) => a - b);
        let r = resumeEpisode(sh);
        if (epIdx == null && (si = Math.max(0, seasons.indexOf(r.ep.s))), more = similar(sh, "series", 8), markSeen(sh), el2.innerHTML = '<div class="scr det"><div class="hero-bg" style="width:1920px;height:600px">' + art(sh.name, 1920) + (sh.logo ? img(thumb(sh.logo, "w154"), "blur") : "") + '</div><div style="position:absolute;left:0;top:0;width:1920px;height:1080px;background:linear-gradient(90deg,#07090E 22%,rgba(7,9,14,.35) 70%),linear-gradient(0deg,#07090E 48%,rgba(7,9,14,0) 85%)"></div><div class="main"><section style="position:absolute;left:0;top:14px;width:620px"><div class="eyebrow" style="color:var(--mut)">Series \xB7 ' + esc(sh.group) + '</div><h1 class="h" style="margin:14px 0 14px;font-size:' + (sh.name.length > 16 ? 58 : 72) + 'px;font-weight:800;line-height:.98">' + esc(sh.name) + '</h1><div class="meta">' + (sh.info && sh.info.rating ? '<span class="rate">\u2605 ' + sh.info.rating.toFixed(1) + "</span>" : "") + (sh.info && sh.info.year ? "<span>" + sh.info.year + "</span>" : "") + "<span>" + seasons.length + (seasons.length === 1 ? " season" : " seasons") + "</span><span>" + sh.eps.length + " episodes</span></div>" + infoHtml(sh.info || (sh.plot ? { plot: sh.plot } : null), 600, 3) + upNextHtml() + '<div class="row"><button class="btn pri" data-f data-act="resume">' + ic("play", 22) + (r.p && !r.again ? "Resume" : "Play") + " S" + r.ep.s + " E" + r.ep.e + '</button><button class="btn icon" data-f data-act="list" aria-label="Favourite">' + ic(inMyList(sh.id) ? "heartf" : "heart", 26) + "</button></div>" + (more.length ? '<h2 class="h" style="margin:34px 0 14px;font-size:26px;font-weight:600">You might also like</h2><div class="prow" data-scroll="x" data-zone data-pad="40" style="margin:0 -20px;padding:12px 20px 30px">' + more.map((x2, i2) => poster(x2, { w: 130, h: 195, attrs: 'data-act="more" data-i="' + i2 + '"' })).join("") + "</div>" : "") + '</section><section style="position:absolute;left:680px;right:0;top:40px;bottom:0"><div class="chips" data-scroll="x" data-zone style="margin:0 -6px 6px">' + seasons.map((n, i2) => '<span class="chip' + (i2 === si ? " on" : "") + '" data-f data-season="' + i2 + '">Season ' + n + "</span>").join("") + '</div><div class="m" id="sh-sum" style="font-size:20px;margin:8px 0 14px"></div><div id="sh-eps" style="position:absolute;left:-10px;right:0;top:120px;bottom:0;padding:0 10px"></div></section></div></div>', vl = new VList(el2.querySelector("#sh-eps"), { count: 0, rowH: 166, height: 860, padTop: 8, padBottom: 40, margin: 20, render: epRow, onFocus: (i2) => {
          epIdx = i2, eps[i2] && trickSoon(eps[i2].id, eps[i2].url);
        } }), trickSoon(r.ep.id, r.ep.url), loadSeason(si), epIdx != null) vl.focusIndex(epIdx);
        else {
          let k = eps.indexOf(r.ep);
          k >= 0 ? vl.focusIndex(k) : nav.focus(el2.querySelector('[data-act="resume"]'));
        }
      },
      onFocus(el2) {
        let s = el2.getAttribute("data-season");
        s != null && +s !== si && loadSeason(+s);
      },
      onSelect(el2) {
        if (el2.getAttribute("data-act") === "back-empty") return app2.back();
        let a = el2.getAttribute("data-act"), s = el2.getAttribute("data-season");
        if (s != null) {
          loadSeason(+s), eps.length && vl.focusIndex(0);
          return;
        }
        if (a === "resume") {
          let r = resumeEpisode(sh);
          return player.playVod({ kind: "ep", item: sh, ep: r.ep, start: r.again ? 0 : void 0 }, () => app2.refresh());
        }
        if (a === "list") {
          let on2 = toggleVodFav(sh.id);
          el2.innerHTML = ic(on2 ? "heartf" : "heart", 26);
          return;
        }
        if (a === "more") return app2.go("show", { item: more[+el2.getAttribute("data-i")] }, { push: !0 });
        let vi = el2.getAttribute("data-vi");
        if (vi != null) {
          let e = eps[+vi], p = getProgress(e.id);
          player.playVod({ kind: "ep", item: sh, ep: e, start: p && p.done ? 0 : void 0 }, () => app2.refresh());
        }
      }
    };
  }

  // src/js/screens/settings.js
  var DASH_LG = ["uefa.champions", "eng.1", "esp.1", "ita.1"], START = [["home", "Home", "Featured, continue watching"], ["live", "Live TV", "Channel list"], ["lastChannel", "Last channel", "Starts playing straight away"], ["guide", "TV Guide", "Programme grid"], ["movies", "Movies", "Poster grid"], ["series", "Series", "Poster grid"]], SECT = [["home", "Home"], ["live", "Live TV"], ["guide", "TV Guide"], ["movies", "Movies"], ["series", "Series"], ["media", "My media"]], REFRESH = [[0, "Never"], [24, "Every day"], [72, "Every 3 days"], [168, "Every week"]], UPDOWN = [["controls", "Line and buttons", "Yellow line to go back, pause, options"], ["channels", "Change channel", "Same as CH \u25B2\u25BC"]], BUFFER = [[0, "Automatic"], [2, "2 seconds"], [5, "5 seconds"], [10, "10 seconds"], [20, "20 seconds"], [30, "30 seconds"]], ENGINE = [["avplay", "Samsung player", "Hardware decoding, all TV formats (recommended)"], ["web", "Web player", "Browser video engine. Try it if a channel stutters or has no sound"]], PICS = [["fit", "Fit", "Whole picture"], ["fill", "Stretch", "Fill, may look wider"], ["zoom", "Zoom", "Fill, edges cut off"]], CLK_SHOW = [["off", "Off"], ["always", "Always"], ["watching", "While watching"]], CLK_POS = [["tl", "Top left"], ["tr", "Top right"]], CLK_STYLE = [["plain", "Simple", "21:45"], ["pill", "Pill", "With the date"], ["amber", "Amber", "Bright pill"], ["big", "Large", "Big time and date"]], QUAL = [["all", "Every version", "Show HD, FHD, 4K... separately"], ["sd", "SD"], ["hd", "HD", "720p"], ["fhd", "Full HD", "1080p"], ["uhd", "4K"]], SS_DELAY = [[0, "Off"], [5, "5 min"], [10, "10 min"], [15, "15 min"], [30, "30 min"], [60, "1 hour"]], SS_STYLE = [
    ["night", "Nightstand", "Clock, weather, calendar"],
    ["weather", "Weather", "Today and the next hours"],
    ["clock", "Clock", "Big time, dimmed"],
    ["fire", "Fireplace", "Real fire with the clock"],
    ["rain", "Rain", "Rain on the window with the clock"],
    ["dash", "Dashboard", "Calendar, news and football scores"],
    ["photos", "Photo frame", "Your photos from the phone"],
    ["art", "Art gallery", "Famous paintings"],
    ["world", "World clocks", "Time and weather in other cities"],
    ["cycle", "Rotate", "Changes every minute"]
  ], SS_NIGHT = [["off", "Off"], ["dim", "Darker"], ["red", "Darker + red", "Easy on the eyes"]], SS_FROM = [[17, "17:00"], [18, "18:00"], [19, "19:00"], [20, "20:00"], [21, "21:00"], [22, "22:00"], [23, "23:00"], [0, "00:00"]], SS_BRIGHT = [["dim", "Dim", "Dark room, very little light"], ["light", "Light", "Half as bright"], ["lighter", "Lighter", "Full, as before"], ["summer", "Summer", "Extra bright for sunny rooms"]], SS_TO = [[5, "05:00"], [6, "06:00"], [7, "07:00"], [8, "08:00"]], ONOFF = [["off", "Off"], ["on", "On"]], SS_UNIT = [["c", "\xB0C", "Celsius"], ["f", "\xB0F", "Fahrenheit"]], LANGS = [["en", "English"], ["sq", "Shqip"]], TXT = [["n", "Normal"], ["l", "Large"], ["xl", "Extra large"]], PAST = [[0.5, "12 hours"], [1, "1 day"], [2, "2 days"], [3, "3 days"], [7, "7 days"]], lab = (list, v) => (list.filter((r) => r[0] === v)[0] || list[0])[1], NATIVE = () => window.TiviNative && window.TiviNative.setAutostart ? window.TiviNative : null;
  function autostartHtml() {
    let n = NATIVE();
    if (!n) return "";
    let on2 = n.autostart(), ok = n.canStartItself(), fire = /amazon/i.test(n.maker()), note2 = "";
    return on2 && !ok ? note2 = '<div class="card" style="padding:20px 24px;margin-top:14px;font-size:20px;line-height:1.55"><b>One more step on this ' + (fire ? "Fire TV" : "TV box") + '</b><br><span class="m">Android 10 and newer only let an app open by itself when it may \u201CDisplay over other apps\u201D.' + (fire ? " On Fire TV this can only be turned on from a computer, once:" : " Press the button to turn it on for Tivi. If the button does nothing, your TV doesn\u2019t allow it.") + "</span>" + (fire ? '<div style="font-family:monospace;font-size:18px;margin-top:10px;color:var(--tx)">adb shell appops set tv.tivi.app SYSTEM_ALERT_WINDOW allow</div>' : "") + "</div>" + (fire ? "" : '<div class="row" style="margin-top:12px"><button class="btn" data-f data-act="auto-perm">' + ic("settings", 22) + "Allow \u201CDisplay over other apps\u201D</button></div>") : on2 && (note2 = '<p class="m" style="font-size:19px;margin:12px 0 0">Tivi opens a few seconds after the TV starts, and comes back when the TV wakes up.</p>'), '<div class="eyebrow" style="margin:26px 0 12px">When the TV turns on</div><div class="opt' + (on2 ? " on" : "") + '" data-f data-act="auto-on" style="width:47%"><div class="o1">Start Tivi</div><div class="o2">Opens by itself when the TV turns on</div></div><div class="opt' + (on2 ? "" : " on") + '" data-f data-act="auto-off" style="width:47%"><div class="o1">Don\u2019t start</div><div class="o2">Open Tivi yourself</div></div>' + note2;
  }
  var optRow = (list, key, w) => list.map((r) => '<div class="opt' + (settings[key] === r[0] ? " on" : "") + '" data-f data-set="' + key + '" data-val="' + r[0] + '" style="width:' + (w || "31%") + '"><div class="o1">' + r[1] + "</div>" + (r[2] ? '<div class="o2">' + r[2] + "</div>" : "") + "</div>").join(""), rlabel = (v) => (REFRESH.filter((r) => r[0] === v)[0] || REFRESH[0])[1];
  function fullDate(t) {
    let d = new Date(t);
    return dayLabel(t) + " " + d.getFullYear();
  }
  function accSummary(a) {
    if (!a) return "Not checked yet";
    let d = daysLeft(a);
    return (a.status || "Unknown") + (a.exp ? " \xB7 ends " + fullDate(a.exp) + (d > 0 ? " (" + d + (d === 1 ? " day" : " days") + ")" : " (ended)") : " \xB7 no end date");
  }
  function when(t) {
    if (!t) return "never";
    let d = new Date(t), n = /* @__PURE__ */ new Date();
    return (d.toDateString() === n.toDateString() ? "today" : dayLabel(t)) + " " + hhmm(t);
  }
  function settingsScreen(app2) {
    let root, sel = "start", checking2 = !1, rows = () => {
      let pl = activePlaylist(), shown = liveGroupsAll().filter((g) => (state.hiddenGroups || []).indexOf(g) < 0).length;
      return [
        ["lang", "info", "Language \xB7 Gjuha", lab(LANGS, settings.lang) + " \xB7 text " + lab(TXT, settings.textSize).toLowerCase()],
        ["start", "home", "Start screen", "Opens on " + START.filter((s) => s[0] === settings.startScreen)[0][1] + (settings.resumeVod !== 0 ? " \xB7 or an unfinished film or series" : "") + (NATIVE() && NATIVE().autostart() ? " \xB7 starts with the TV" : "")],
        ["sections", "eye", "Menu sections", SECT.filter((s) => settings.sections[s[0]]).map((s) => s[1]).join(", ") + " shown"],
        ["playlists", "list", "Playlists", pl ? pl.name + " \xB7 refreshed " + when(pl.updated) : "None"],
        hasAccount(pl) ? ["account", "clock", "Subscription", accSummary(pl.account)] : null,
        ["epg", "guide", "TV guide (EPG)", pl && pl.epgUrl ? cat.epg ? "Updated " + when(cat.epg.updated) + " \xB7 " + fmtNum(cat.epg.matched) + " channels matched" : "Not loaded yet" : "No guide link added"],
        ["lists", "heart", "Favourite lists", favLists().length ? "Favourites + " + favLists().map((l) => l.name).join(", ") : "Favourites only"],
        ["reminders", "bell", "Reminders", state.reminders.length ? state.reminders.length + " set \xB7 next " + esc(state.reminders[0].title) : "Set them in the TV guide"],
        ["sports", "bell", "Sports alerts", teams().length ? teams().join(", ") : "Get told when your team plays"],
        ["parental", "eye", "Parental controls", settings.pin ? "PIN on" + (state.profiles.some((p) => p.kids) ? " \xB7 kids profile" : "") : "Kids profiles and PIN"],
        ["remote", "phone", "Phone remote", settings.remoteOn ? "On \xB7 your phone controls the TV" : "Use your phone as a remote"],
        ["health", "check", "Channel health", checking() ? "Checking\u2026" : deadChannels().length ? deadChannels().length + " not working" : "Check which channels work"],
        ["hidden", "eye", "Hidden channels", (state.hiddenCh || []).length ? state.hiddenCh.length + " hidden" : "None"],
        ["folders", "folder", "Live TV folders", shown + " of " + liveGroupsAll().length + " shown \xB7 names, colours, icons"],
        ["refresh", "refresh", "Automatic updates", "Playlist: " + rlabel(settings.autoRefreshHours) + " \xB7 TV guide: " + rlabel(settings.epgRefreshHours)],
        ["playback", "play", "Playback", lab(ENGINE, settings.engine) + " \xB7 buffer " + lab(BUFFER, settings.bufferSec).toLowerCase()],
        ["saver", "clock", "Screensaver", settings.ssDelay ? lab(SS_STYLE, settings.ssStyle) + " after " + lab(SS_DELAY, settings.ssDelay) + " \xB7 " + (settings.ssCity || "location found automatically") : "Off"],
        ["clock", "clock", "Clock on screen", settings.clockShow === "off" ? "Off" : lab(CLK_SHOW, settings.clockShow) + " \xB7 " + lab(CLK_POS, settings.clockPos).toLowerCase() + " \xB7 " + lab(CLK_STYLE, settings.clockStyle).toLowerCase()],
        ["subs", "sub", "Subtitles", settings.osKey ? "OpenSubtitles on \xB7 " + [settings.osLang1, settings.osLang2].filter(Boolean).join(", ") : "Albanian and other subtitles from OpenSubtitles"],
        ["vod", "movies", "Movies & Series", (settings.vodLayout === "grid" ? "Classic grid" : "Cinema") + " \xB7 " + { full: "full animations", light: "light animations", off: "no animations" }[settings.vodFx || "light"]],
        ["preview", "live", "Live preview", settings.previewOnFocus ? "Channels preview as you browse" : "Off"],
        ["backup", "folder", "Backup & copy", (ls.get("lastBackup") ? "Last USB backup " + when(ls.get("lastBackup")) : "USB stick") + " \xB7 copy to another TV or Fire Stick"],
        ["history", "clock", "Watch history", Object.keys(state.progress).length + " items \xB7 " + state.favorites.length + " favourite channels"],
        ["updates", "refresh", "App updates", pendingVersion() ? "Tivi " + pendingVersion() + " is ready \xB7 restart to use it" : "Tivi " + appVersion() + (settings.appUpdates === 0 ? " \xB7 automatic updates off" : " \xB7 updates itself")],
        ["about", "info", "About", "Tivi " + appVersion()]
      ].filter(Boolean);
    };
    function drawList() {
      let foc = nav.cur && nav.cur.getAttribute("data-row");
      root.querySelector("#st-list").innerHTML = rows().map((r) => '<div class="lrow' + (r[0] === sel ? " sel" : "") + '" data-f data-row="' + r[0] + '"><span class="ic">' + ic(r[1], 30) + '</span><div class="fill"><div class="t">' + esc(r[2]) + '</div><div class="s ell">' + esc(r[3]) + '</div></div><span class="chev">\u203A</span></div>').join(""), foc && nav.focus(root.querySelector('[data-row="' + foc + '"]'), { silent: !0 });
    }
    function drawRemoteQr() {
      let box = root && root.querySelector("#rm-qr");
      box && loadScript("js/vendor/qrcode.min.js").then(() => {
        let q = window.qrcode(0, "M");
        q.addData(remoteLink(remoteSession())), q.make();
        let n = q.getModuleCount(), m = 2, d = "";
        for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) q.isDark(r, c) && (d += "M" + (c + m) + " " + (r + m) + "h1v1h-1z");
        box.innerHTML = '<svg viewBox="0 0 ' + (n + m * 2) + " " + (n + m * 2) + '" width="300" height="300" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path d="' + d + '" fill="#07090E"/></svg>';
      }, () => {
        box.textContent = "QR code unavailable";
      });
    }
    function panel() {
      let p = root.querySelector("#st-panel"), pl = activePlaylist(), h = "", head = (t, s) => '<h2 class="h" style="margin:0 0 8px;font-size:34px;font-weight:600">' + t + "</h2>" + (s ? '<p class="m" style="margin:0 0 24px;font-size:21px;line-height:1.45">' + s + "</p>" : "");
      if (sel === "start")
        h = head("Open the app on", "Used every time Tivi starts. Pick Live TV or Last channel if you mostly watch live.") + START.map((s) => '<div class="opt' + (settings.startScreen === s[0] ? " on" : "") + '" data-f data-start="' + s[0] + '"><div class="o1">' + s[1] + '</div><div class="o2">' + s[2] + "</div></div>").join("") + '<div class="eyebrow" style="margin:26px 0 12px">Unfinished film or series</div>' + optRow([[1, "Open it", "If it was the last thing you watched, Tivi opens Movies or Series on it"], [0, "Use the start screen", "Always open the screen above"]], "resumeVod", "47%") + autostartHtml();
      else if (sel === "sections")
        h = head("Menu sections", "Hide what you don\u2019t use. Hidden sections leave the menu, Home and Search. With Home hidden, Tivi opens on the first section shown.") + SECT.map((s) => '<div class="lrow" data-f data-sect="' + s[0] + '"><div class="fill t">' + s[1] + '</div><span class="tog' + (settings.sections[s[0]] ? " on" : "") + '"></span></div>').join("");
      else if (sel === "playlists")
        h = '<div class="row" style="justify-content:space-between;margin-bottom:20px"><h2 class="h" style="margin:0;font-size:34px;font-weight:600">Playlists</h2><div class="row"><button class="btn" data-f data-act="pl-code" style="padding:16px 28px;font-size:22px;margin:0 16px 0 0">' + ic("link", 22) + 'Add with a code</button><button class="btn" data-f data-act="phone" style="padding:16px 28px;font-size:22px;margin:0 16px 0 0">' + ic("phone", 22) + 'From phone</button><button class="btn pri" data-f data-act="add" style="padding:16px 28px;font-size:22px;margin:0">' + ic("plus", 22) + "Add playlist</button></div></div>", getPlaylists().forEach((x2) => {
          let on2 = pl && x2.id === pl.id, c = x2.counts;
          h += '<div class="card" style="padding:24px 26px;margin-bottom:18px;' + (on2 ? "border-color:rgba(255,181,71,.45)" : "") + '"><div class="row" style="justify-content:space-between"><span class="h ell" style="font-size:30px;font-weight:600">' + esc(x2.name) + "</span><span>" + (x2.managed ? '<span style="padding:6px 14px;border-radius:999px;background:rgba(95,211,155,.14);color:#5FD39B;font-size:17px;font-weight:600;margin-right:10px">From your admin</span>' : "") + (on2 ? '<span style="padding:6px 14px;border-radius:999px;background:rgba(255,181,71,.15);color:var(--acc);font-size:17px;font-weight:600">Active</span>' : "") + '</span></div><div class="m" style="font-size:19px;margin:8px 0">' + (c ? fmtNum(c.live) + " live \xB7 " + fmtNum(c.movies) + " movies \xB7 " + fmtNum(c.series) + " series" : "Not loaded") + " \xB7 refreshed " + when(x2.updated) + '</div><div class="m ell" style="font-size:17px;font-family:monospace">M3U  ' + esc(x2.url.replace(/(password|pass|pwd)=[^&]*/i, "$1=\u2022\u2022\u2022")) + "</div>" + (x2.epgUrl ? '<div class="m ell" style="font-size:17px;font-family:monospace">EPG  ' + esc(x2.epgUrl.replace(/(password|pass|pwd)=[^&]*/i, "$1=\u2022\u2022\u2022")) + "</div>" : "") + '<div style="margin-top:16px">' + (on2 ? "" : '<span class="chip" data-f data-pl="use" data-id="' + x2.id + '">' + ic("play", 18) + " Use this one</span>") + '<span class="chip" data-f data-pl="refresh" data-id="' + x2.id + '">' + ic("refresh", 18) + ' Refresh</span><span class="chip" data-f data-pl="edit" data-id="' + x2.id + '">' + ic("edit", 18) + " Edit</span>" + (hasAccount(x2) ? '<span class="chip" data-f data-pl="countries" data-id="' + x2.id + '">' + ic("folder", 18) + " Countries</span>" : "") + '<span class="chip" data-f data-pl="send" data-id="' + x2.id + '">' + ic("phone", 18) + ' Send with a code</span><span class="chip" data-f data-pl="remove" data-id="' + x2.id + '">' + ic("trash", 18) + " Remove</span></div></div>";
        }), h += '<p class="m" style="margin:6px 0 0;font-size:19px;line-height:1.5">Tivi only plays the playlists you add. Links, favourites, channel order and watch progress stay on this TV.</p>';
      else if (sel === "account") {
        let a = pl && pl.account;
        !a && !checking2 && (checking2 = !0, checkAccount(pl).then(() => root && sel === "account" && (panel(), drawList()), () => {
        }));
        let d = daysLeft(a), warn = d != null && d <= 7, line = (k, v) => '<div class="row" style="justify-content:space-between;padding:14px 0;border-bottom:1px solid var(--line)"><span class="m">' + k + "</span><span>" + v + "</span></div>";
        h = head("Subscription", "Details your provider reports for this login. Tivi warns you a week before it ends.") + (a ? '<div class="card" style="padding:12px 28px 18px;margin-bottom:22px;font-size:23px;' + (warn ? "border-color:rgba(229,72,77,.55)" : "") + '">' + line("Status", esc(a.status || "Unknown") + (a.trial ? " \xB7 trial" : "")) + line("Ends", a.exp ? fullDate(a.exp) : "No end date") + (a.exp ? line("Days left", '<b style="color:' + (warn ? "#FF6B6B" : "var(--acc)") + '">' + Math.max(0, d) + "</b>") : "") + line("Connections", (a.activeCons || 0) + " in use of " + (a.maxCons || "?") + " allowed") + (a.created ? line("Started", fullDate(a.created)) : "") + '<div class="m" style="font-size:18px;margin-top:12px">Checked ' + when(a.checked) + "</div></div>" : '<div class="card" style="padding:24px;margin-bottom:22px;font-size:21px">Not checked yet.</div>') + '<button class="btn pri" data-f data-act="acc-check">' + ic("refresh", 24) + "Check now</button>";
      } else if (sel === "epg")
        h = head("TV guide (EPG)", pl && pl.epgUrl ? 'Guide link: <span style="font-family:monospace;font-size:18px">' + esc(pl.epgUrl.replace(/(password|pass|pwd)=[^&]*/i, "$1=\u2022\u2022\u2022")) + "</span>" : "Add an XMLTV guide link to see what\u2019s on now and next, and to use the TV Guide. Many playlists include one automatically."), cat.epg ? h += '<div class="card" style="padding:24px;margin-bottom:22px;font-size:22px">Updated ' + when(cat.epg.updated) + '<br><span class="m">' + fmtNum(cat.epg.matched) + " of " + fmtNum(cat.data.live.length) + " channels have guide data</span></div>" : pl && pl.epgError && (h += '<div class="card" style="padding:24px;margin-bottom:22px;font-size:21px;border-color:rgba(229,72,77,.5)">Last try failed: ' + esc(pl.epgError) + "</div>"), h += '<div class="eyebrow" style="margin:6px 0 14px">Keep past programmes for</div>' + optRow(PAST, "epgPastDays", "18%") + '<p class="m" style="margin:4px 0 20px;font-size:19px">Past programmes can be played as catch-up on channels that offer it.</p>', h += '<div class="row">' + (pl && pl.epgUrl ? '<button class="btn pri" data-f data-act="epg-refresh">' + ic("refresh", 24) + "Refresh guide now</button>" : "") + '<button class="btn" data-f data-act="epg-edit">' + ic("edit", 24) + (pl && pl.epgUrl ? "Change link" : "Add guide link") + "</button></div>";
      else if (sel === "lists")
        h = '<div class="row" style="justify-content:space-between;margin-bottom:12px"><h2 class="h" style="margin:0;font-size:34px;font-weight:600">Favourite lists</h2><button class="btn pri" data-f data-act="list-new" style="padding:16px 28px;font-size:22px;margin:0">' + ic("plus", 22) + 'New list</button></div><p class="m" style="margin:0 0 22px;font-size:21px;line-height:1.45">Each list is a folder at the top of Live TV with its own channel order. Press RED on a channel to add it to a list, and YELLOW in a list to reorder it.</p><div class="card" style="padding:20px 26px;margin-bottom:16px"><span class="h" style="font-size:28px;font-weight:600">\u2605 Favourites</span><div class="m" style="font-size:19px;margin-top:6px">' + state.favorites.length + " channels \xB7 built in</div></div>" + favLists().map((l) => '<div class="card" style="padding:20px 26px;margin-bottom:16px"><span class="h ell" style="font-size:28px;font-weight:600">\u2605 ' + esc(l.name) + '</span><div class="m" style="font-size:19px;margin:6px 0 14px">' + l.ids.length + ' channels</div><span class="chip" data-f data-fl="rename" data-id="' + l.id + '">' + ic("edit", 18) + ' Rename</span><span class="chip" data-f data-fl="remove" data-id="' + l.id + '">' + ic("trash", 18) + " Remove</span></div>").join("");
      else if (sel === "folders") {
        let eb = (t) => '<div class="eyebrow" style="margin:24px 0 12px">' + t + "</div>", sample = liveGroupsAll().filter((g) => (state.hiddenGroups || []).indexOf(g) < 0).sort((a, b) => b.length - a.length).slice(0, 3);
        h = head("Live TV folders", "Choose which folders appear and in what order. In Live TV, press RED on a folder to rename it, give it a colour or an icon, or pin it to the top.") + '<div class="row"><button class="btn pri" data-f data-act="folders">' + ic("folder", 24) + "Choose folders</button></div>" + (sample.length ? '<div class="card" id="fold-sample" style="position:relative;padding:10px;width:470px;margin-top:20px;height:' + (sample.length * folderRowH() + 20) + 'px">' + sample.map((g, i2) => folderRow(g, i2, "top:" + (10 + i2 * folderRowH()) + "px;left:10px;right:10px;", { sel: i2 === 0 })).join("").replace(/ data-f/g, "") + "</div>" : "") + eb("Long folder names") + optRow([[2, "Two lines", "Whole name shown"], [1, "One line", "More folders on screen"]], "folderLines", "47%") + eb("Folder icons") + optRow([["auto", "Automatic", "Sport, news, kids, music\u2026"], ["all", "Always", "Folder icon on every row"], ["off", "Off"]], "folderIcons", "31%") + eb("Country codes") + optRow([[1, "Tidy", "\u201CAL | Sport\u201D shows as AL Sport"], [0, "As sent", "Exactly the provider\u2019s name"]], "folderTidy", "47%") + eb("Channel counts") + optRow([[1, "Show"], [0, "Hide"]], "folderCounts", "31%") + '<p class="m" style="margin:16px 0 0;font-size:19px">Folder rows also get bigger with Language \u2192 Text size.</p>';
      } else if (sel === "subs") {
        let eb = (t) => '<div class="eyebrow" style="margin:24px 0 12px">' + t + "</div>", mask = (v) => v ? "\u2022\u2022\u2022\u2022 " + esc(String(v).slice(-4)) : "Not set", tok = ls.get("osTok", null);
        h = head("Subtitles", "While a movie or episode plays, press BLUE \u2192 Find subtitles online. Tivi searches OpenSubtitles in your languages and keeps each download on the TV. With the phone remote on, you can paste the key from your phone into the box.") + '<div class="lrow" data-f data-act="os-key"><div class="fill"><div class="t">API key</div><div class="s">' + mask(settings.osKey) + ' \xB7 from opensubtitles.com/consumers</div></div></div><div class="lrow" data-f data-act="os-user"><div class="fill"><div class="t">Username</div><div class="s">' + (settings.osUser ? esc(settings.osUser) : "Not set \xB7 without a login you get about 5 downloads a day") + '</div></div></div><div class="lrow" data-f data-act="os-pass"><div class="fill"><div class="t">Password</div><div class="s">' + (settings.osPass ? "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022" : "Not set") + '</div></div></div><div class="row" style="margin:14px 0 0"><button class="btn" data-f data-act="os-test">' + ic("check", 24) + 'Check login</button><span class="m" id="os-st" style="font-size:20px">' + (tok && tok.u === settings.osUser ? "Signed in" + (tok.allowed ? " \xB7 " + tok.allowed + " downloads a day" : "") : "") + "</span></div>" + eb("First language") + optRow(SUB_LANGS.slice(0, 8), "osLang1", "23%") + eb("Second language") + optRow([["", "None"]].concat(SUB_LANGS.slice(0, 7)), "osLang2", "23%") + eb("Machine-translated subtitles") + optRow([[1, "Include", "Helps a lot for Albanian"], [0, "Leave out", "Only made by people"]], "osAi", "47%") + eb("Load automatically") + optRow([[0, "Off", "Only when you ask (saves downloads)"], [1, "First language", "When a movie starts"], [2, "Any of mine", "Best match in either language"]], "osAuto", "31%") + eb("Text size") + optRow([["s", "Small"], ["m", "Medium"], ["l", "Large"]], "subSize", "31%") + eb("Background") + optRow([[0, "Shadow only"], [1, "Dark box", "Easier to read on bright scenes"]], "subBg", "47%");
      } else if (sel === "vod")
        h = head("Movies & Series", "How the Movies and Series screens look and move.") + '<div class="eyebrow" style="margin:6px 0 14px">Layout</div>' + optRow([["cinema", "Cinema", "Big picture and story of the title you are on"], ["grid", "Classic grid", "More posters on screen"]], "vodLayout", "47%") + '<div class="eyebrow" style="margin:26px 0 14px">Animations</div>' + optRow([["light", "Light", "Quick fades, fastest on TVs (recommended)"], ["full", "Full", "Moving backdrop, posters rise and tilt"], ["off", "Off", "Nothing moves"]], "vodFx", "31%") + '<p class="m" style="margin:16px 0 0;font-size:19px">Full looks best but needs a fast TV or box. Pictures only load for the posters on screen, and categories load when you press OK on them. In Movies or Series, the Grid / Cinema chip at the top switches the layout too.</p>';
      else if (sel === "refresh") {
        let opts = (attr2, cur2) => REFRESH.map((r) => '<div class="opt' + (cur2 === r[0] ? " on" : "") + '" data-f ' + attr2 + '="' + r[0] + '" style="width:23%"><div class="o1">' + r[1] + "</div></div>").join("");
        h = head("Automatic updates", "Your playlist and guide are saved on the TV and open from there. Never means they are only downloaded again when you press Refresh.") + '<div class="eyebrow" style="margin:6px 0 14px">Playlist</div>' + opts("data-refresh", settings.autoRefreshHours) + '<div class="eyebrow" style="margin:30px 0 14px">TV guide</div>' + opts("data-epgrefresh", settings.epgRefreshHours) + '<p class="m" style="margin:22px 0 0;font-size:20px">Guide data covers a few days ahead, so with Never you will need to refresh the guide now and then.</p>';
      } else if (sel === "playback")
        h = head("Playback", "Samsung TVs decode video and audio in hardware; the TV picks the decoder and the frame rate. You can choose the player engine and how much video to buffer before playing.") + '<div class="eyebrow" style="margin:6px 0 14px">Player</div>' + optRow(ENGINE, "engine", "47%") + '<div class="eyebrow" style="margin:26px 0 14px">UP / DOWN while watching live</div>' + optRow(UPDOWN, "upDown", "47%") + '<div class="eyebrow" style="margin:26px 0 14px">Buffer before playing</div>' + optRow(BUFFER, "bufferSec", "31%") + '<p class="m" style="margin:14px 0 0;font-size:19px">A bigger buffer helps on a slow or unstable connection, but channels take longer to start.</p><div class="eyebrow" style="margin:26px 0 14px">Preferred quality</div>' + optRow(QUAL, "preferQuality", "18.5%") + '<p class="m" style="margin:4px 0 0;font-size:19px">When a channel comes in several versions (HD, FHD, 4K), show it once and play the one you prefer, or the closest one.</p><div class="eyebrow" style="margin:26px 0 14px">Picture size</div>' + optRow(PICS, "pictureSize", "31%") + '<p class="m" style="margin:14px 0 0;font-size:19px">While watching, press GREEN for Options to change the picture size or set a sleep timer. A change there is remembered for that channel.</p>';
      else if (sel === "sports") {
        let up = upcomingMatches();
        h = head("Sports alerts", "Add your teams. Tivi looks through the TV guide, and when a match starts on any of your channels, a message pops up in the corner: press OK to watch. Needs a TV guide link for your playlist.") + teams().map((t, i2) => '<div class="lrow" data-f data-team="' + i2 + '"><div class="fill"><div class="t">' + esc(t) + '</div><div class="s">Press OK to remove</div></div></div>').join("") + (teams().length < 10 ? '<div class="lrow" data-f data-act="team-add"><div class="fill t">+ Add a team</div></div>' : "") + '<div class="eyebrow" style="margin:26px 0 12px">Coming up</div>' + (up.length ? up.slice(0, 12).map((m, i2) => '<div class="lrow" data-f data-match="' + i2 + '"><div class="fill"><div class="t ell">' + esc(m.title) + '</div><div class="s ell">' + (m.start <= Date.now() ? "On now" : dayLabel(m.start) + " " + hhmm(m.start)) + " \xB7 " + esc(m.chans[0].name) + (m.chans.length > 1 ? " +" + (m.chans.length - 1) : "") + "</div></div></div>").join("") : '<div class="card" style="padding:22px;font-size:20px">' + (teams().length ? cat.epg ? "No matches in the next 24 hours." : "The TV guide isn\u2019t loaded yet." : "Add a team to see its matches here.") + "</div>");
      } else if (sel === "parental") {
        let eb = (t) => '<div class="eyebrow" style="margin:22px 0 12px">' + t + "</div>";
        h = head("Parental controls", "Kids profiles never see adult folders, movies or series. With a PIN, adult folders stay hidden for everyone until you unlock them, and leaving a kids profile needs the PIN.") + eb("PIN") + (settings.pin ? '<div class="row"><button class="btn" data-f data-act="pin-set">Change PIN</button><button class="btn" data-f data-act="pin-off">Remove PIN</button></div>' + eb("Adult folders") + optRow([[1, "Hidden"], [0, "Shown"]], "adultLock", "31%") + (settings.adultLock && !adultLocked() ? '<p class="m" style="font-size:19px;margin:12px 0 0">Unlocked until Tivi restarts.</p>' : settings.adultLock ? '<div class="lrow" data-f data-act="pin-unlock" style="margin-top:14px"><div class="fill"><div class="t">Unlock adult folders now</div><div class="s">Until Tivi restarts \xB7 needs the PIN</div></div></div>' : "") : '<button class="btn pri" data-f data-act="pin-set">' + ic("plus", 24) + "Set a PIN</button>") + eb("Kids profiles") + optRow([[1, "Kids content only", "Only cartoon and kids folders, movies and series"], [0, "No adult content", "Everything except adult folders"]], "kidsOnly", "47%") + '<div style="height:14px"></div>' + state.profiles.map((p2) => '<div class="lrow" data-f data-kids="' + esc(p2.id) + '"><div class="fill"><div class="t">' + esc(p2.name) + '</div><div class="s">' + (p2.kids ? settings.kidsOnly ? "Kids profile \xB7 kids content only" : "Kids profile \xB7 no adult content" : "Everything") + '</div></div><span class="tog' + (p2.kids ? " on" : "") + '"></span></div>').join("");
      } else if (sel === "reminders")
        h = head("Reminders", "In the TV guide, press OK on a programme that hasn\u2019t started to be reminded, once or every time it\u2019s on. Tivi asks if you want to watch it when it starts.") + (state.reminders.length ? state.reminders.map((r) => '<div class="lrow" data-f data-rem="' + esc(r.ch) + "|" + r.start + '"><div class="fill"><div class="t">' + esc(r.title) + '</div><div class="s">' + (r.guess ? "Same time next week (not in the guide yet)" : dayLabel(r.start) + " " + hhmm(r.start)) + " \xB7 " + esc(r.chName) + (r.rep ? " \xB7 every time" : "") + '</div></div><span class="m" style="font-size:18px">OK to remove</span></div>').join("") : '<p class="m" style="font-size:21px">No reminders yet.</p>');
      else if (sel === "remote")
        h = head("Phone remote", "Scan the code with your phone\u2019s camera. Your phone becomes a remote: arrows, OK, channels and colour keys, and you can type or dictate a search, or send a link to play. The phone stays paired, so you can add the page to its home screen.") + '<div class="row" style="align-items:flex-start"><div id="rm-qr" style="width:300px;height:300px;border-radius:18px;overflow:hidden;background:#fff;flex:none;margin-right:30px"></div><div class="fill">' + optRow([[0, "Off"], [1, "On"]], "remoteOn", "47%") + '<p class="m" style="margin:16px 0;font-size:19px;line-height:1.5">Everything is encrypted on the phone. Only phones that scanned this code can control the TV.</p><div class="lrow" data-f data-act="rm-new"><div class="fill"><div class="t">New code</div><div class="s">Unpairs every phone that scanned the old one</div></div></div></div></div>', setTimeout(drawRemoteQr, 0);
      else if (sel === "health") {
        let run2 = checking(), dead = deadChannels();
        h = head("Channel health", "Checks your favourite channels and the folders you show, one at a time, to see which ones are working right now. It pauses while you watch, so it never cuts off your channel. Channels that don\u2019t work get a red dot.") + '<div class="row" style="margin-bottom:18px">' + (run2 ? '<button class="btn" data-f data-act="hl-stop">Stop checking</button>' : '<button class="btn pri" data-f data-act="hl-run">' + ic("refresh", 24) + "Check channels now</button>") + '</div><div class="card" id="hl-status" style="padding:22px 26px;font-size:22px;margin-bottom:18px">' + (run2 ? "Checking " + run2.done + " of " + run2.total + "\u2026" : dead.length ? dead.length + " channels are not working." : "No problems found yet.") + "</div>" + (!run2 && dead.length ? '<button class="btn" data-f data-act="hl-hide">' + ic("eye", 24) + "Hide the " + dead.length + " channels that don\u2019t work</button>" : "");
      } else if (sel === "hidden") {
        let hc = (state.hiddenCh || []).map((id) => cat.byId[id]).filter(Boolean);
        h = head("Hidden channels", "Hidden channels leave every list, the guide and search. To hide one, press RED on it and pick Hide this channel.") + (hc.length ? '<button class="btn" data-f data-act="unhide-all" style="margin-bottom:20px">' + ic("eye", 24) + "Show all again</button>" + hc.map((c) => '<div class="lrow" data-f data-unhide="' + esc(c.id) + '"><div class="fill"><div class="t ell">' + esc(c.name) + '</div><div class="s ell">' + esc(c.group) + '</div></div><span class="chip" style="margin:0">Show</span></div>').join("") : '<div class="card" style="padding:24px;font-size:21px">No hidden channels.</div>');
      } else if (sel === "lang")
        h = head("Language \xB7 Gjuha", "Menus and buttons in English or Albanian. Channel, film and programme names stay as your provider sends them.") + optRow(LANGS, "lang", "47%") + '<div class="eyebrow" style="margin:26px 0 14px">Text size</div>' + optRow(TXT, "textSize", "31%") + '<p class="m" style="margin:14px 0 0;font-size:19px">Makes channel names, lists, details and messages easier to read from the sofa.</p>';
      else if (sel === "saver") {
        let loc = ls.get("ssLoc", null), eb = (t) => '<div class="eyebrow" style="margin:22px 0 12px">' + t + "</div>";
        h = head("Screensaver", "When the TV stays on the menus with no button pressed, Tivi shows a nightstand clock with the live weather. Any button closes it. It never starts while you watch. For music or radio with the screen dark, choose Sound only in the GREEN Options while watching.") + '<div class="row" style="margin:0 0 6px"><button class="btn pri" data-f data-act="ss-show">' + ic("play", 22) + "Show it now</button></div>" + eb("Start after") + optRow(SS_DELAY, "ssDelay", "14.2%") + eb("Style") + optRow(SS_STYLE, "ssStyle", "23%") + (settings.ssStyle === "dash" ? eb("Dashboard news") + optRow(NEWS.map((n) => [n[0], n[1]]), "dashNews", "23%") + '<p class="m" style="font-size:18px;margin:8px 0 0">\u201CNear you\u201D uses the weather location below.</p>' + eb("Dashboard football \xB7 OK to turn a league on or off") + LEAGUES.map((l) => '<div class="lrow" data-f data-lg="' + l[0] + '"><div class="fill t">' + l[1] + '</div><span class="tog' + ((settings.dashLeagues || DASH_LG).indexOf(l[0]) >= 0 ? " on" : "") + '"></span></div>').join("") + '<p class="m" style="font-size:18px;margin:8px 0 0">Your teams from Sports alerts are highlighted. Scores come from ESPN.</p>' : "") + eb("Temperature") + optRow(SS_UNIT, "ssUnit", "23%") + eb("Weather location") + '<div class="lrow" data-f data-act="ss-city"><div class="fill"><div class="t">' + (settings.ssCity ? esc(settings.ssCity) : "Automatic") + '</div><div class="s">' + (settings.ssCity ? "Press OK to change the city" : "Found from your internet connection" + (loc && loc.key === "auto" && loc.name ? " \xB7 " + esc(loc.name) : "") + ". Press OK to type a city") + "</div></div></div>" + (settings.ssCity ? '<div class="lrow" data-f data-act="ss-auto"><div class="fill t">Use automatic location</div></div>' : "") + eb("Brightness") + optRow(SS_BRIGHT, "ssBright", "23%") + eb("Night dimming") + optRow(SS_NIGHT, "ssNight", "31%") + '<p class="m" style="font-size:19px;margin:10px 0 0">' + (settings.ssNight !== "off" ? "Between these hours it gets darker still, on top of the brightness above." : "Turn it on to make the screen darker at night by itself.") + "</p>" + (settings.ssNight !== "off" ? '<div class="m" style="font-size:19px;margin:12px 0 8px">From</div>' + optRow(SS_FROM, "ssNightFrom", "23%") + '<div class="m" style="font-size:19px;margin:12px 0 8px">Until</div>' + optRow(SS_TO, "ssNightTo", "23%") : "") + eb("Photo frame") + '<div class="lrow" data-f data-act="ss-photos-see"><div class="fill"><div class="t">Your photos</div><div class="s">' + (photoCount() ? photoCount() + " photos on this TV \xB7 look through, delete, add more" : "No photos yet \xB7 add them from your phone") + '</div></div><span class="m">\u203A</span></div><div class="lrow" data-f data-act="ss-photos"><div class="fill"><div class="t">Add photos from your phone</div><div class="s">Scan a QR code, pick as many photos as you like, send</div></div></div><div class="m" style="font-size:19px;margin:12px 0 8px">Next photo every</div>' + optRow([[10, "10 s"], [20, "20 s"], [60, "1 min"], [300, "5 min"]], "ssPhotoEvery", "23%") + '<div class="m" style="font-size:19px;margin:12px 0 8px">Order</div>' + optRow([["shuffle", "Shuffle"], ["newest", "Newest first"]], "ssPhotoOrder", "47%") + eb("World clocks") + cities().map((c, i2) => '<div class="lrow" data-f data-city="' + i2 + '"><div class="fill"><div class="t">' + esc(c) + '</div><div class="s">Press OK to remove</div></div></div>').join("") + (cities().length < 3 ? '<div class="lrow" data-f data-act="ss-city-add"><div class="fill t">+ Add a city</div></div>' : "") + eb("Background sound") + optRow(SOUNDS, "ssSound", "23%") + '<p class="m" style="margin:12px 0 0;font-size:19px">Plays softly while the screensaver is on. Pick one to hear a short sample.</p>' + (settings.ssSound !== "off" ? '<div class="m" style="font-size:19px;margin:12px 0 8px">Volume</div>' + optRow(SOUND_VOL, "ssSoundVol", "31%") + '<div class="m" style="font-size:19px;margin:12px 0 8px">Turn the sound off after</div>' + optRow(SOUND_OFF, "ssSoundOff", "23%") : "") + eb("Fire and rain sound") + optRow(ONOFF, "ssFireSound", "23%") + eb("Prayer times on the Nightstand") + optRow(PRAYER_METHODS, "ssPrayer", "23%") + eb("Calendar on the Nightstand") + '<div class="lrow" data-f data-act="ss-photos"><div class="fill"><div class="t">' + (settings.ssIcs ? "Calendar link added" : "Add a calendar link from your phone") + '</div><div class="s">Google or Apple calendar \u201CiCal\u201D link \xB7 shows your next events under the clock</div></div></div>' + (settings.ssIcs ? '<div class="lrow" data-f data-act="ss-ics-clear"><div class="fill t">Remove calendar link</div></div>' : "");
      } else if (sel === "clock")
        h = head("Clock on screen", "Shows the time in a corner of the screen, over menus and while you watch.") + '<div class="eyebrow" style="margin:6px 0 14px">Show</div>' + optRow(CLK_SHOW, "clockShow", "31%") + '<div class="eyebrow" style="margin:26px 0 14px">Position</div>' + optRow(CLK_POS, "clockPos", "47%") + '<div class="eyebrow" style="margin:26px 0 14px">Style</div>' + optRow(CLK_STYLE, "clockStyle", "23%");
      else if (sel === "preview")
        h = head("Live preview", "When on, the channel you stop on starts playing in the preview window after a second. Turn it off if your provider limits connections.") + '<div class="lrow" data-f data-act="preview"><div class="fill t">Preview channels as you browse</div><span class="tog' + (settings.previewOnFocus ? " on" : "") + '"></span></div>';
      else if (sel === "backup")
        h = head("Copy to another TV or Fire Stick", "Sends your playlists and logins, profiles, favourites and lists, folders and settings to another device with a 10-digit code. It is encrypted with the code, and the code works for one hour.") + '<div class="row" style="margin-bottom:34px"><button class="btn pri" data-f data-act="cp-send">' + ic("phone", 24) + 'Send from this TV</button><button class="btn" data-f data-act="cp-get">' + ic("restart", 24) + "Get from another device</button></div>" + head("Backup to USB", "Saves your playlists and logins, profiles, favourites and lists, channel order, folders and settings to a file called " + BACKUP_FILE + " on a USB stick. Restore it after reinstalling Tivi, or on another Samsung TV.") + '<div class="row"><button class="btn pri" data-f data-act="bk-save">' + ic("folder", 24) + 'Back up now</button><button class="btn" data-f data-act="bk-load">' + ic("restart", 24) + 'Restore</button></div><p class="m" style="margin:20px 0 0;font-size:19px;line-height:1.5">Plug the stick into the TV first. The file holds your provider login, so keep the stick somewhere safe. Playlists download again after a restore.</p>';
      else if (sel === "history")
        h = head("Watch history", "Continue watching and suggestions are based on what you play on this TV.") + '<button class="btn" data-f data-act="clear-progress">' + ic("trash", 24) + 'Clear watch history</button><button class="btn" data-f data-act="clear-recent">Clear recent channels</button>';
      else if (sel === "updates") {
        let pend = pendingVersion(), lc = lastCheck(), nt0 = updateNotes(), nt = nt0 && (nt0.version === pend || nt0.version === appVersion()) ? nt0 : null, sh = window.tiviShell, status = pend ? "Tivi " + pend + " is downloaded and starts the next time you open Tivi." : lc && lc.err ? lc.err : lc && lc.r && lc.r.state === "shell" ? "Tivi " + lc.r.version + " needs a new install from Apps2Samsung (or the APK) one time. After that it updates itself again." : lc ? "You have the newest version \xB7 checked " + hhmm(lc.t) : "";
        h = head("App updates", "Tivi downloads new versions by itself and keeps them on the TV, so you only install from Apps2Samsung once. If a new version ever fails to open, Tivi goes back to the one that worked.") + '<div class="card" style="padding:22px 26px;font-size:22px;line-height:1.6;margin-bottom:18px"><b>Running Tivi ' + esc(appVersion()) + "</b>" + (sh && sh.builtin !== appVersion() ? '<span class="m"> \xB7 installed package ' + esc(sh.builtin) + "</span>" : "") + '<div class="m" id="up-st" style="margin-top:6px">' + esc(status || (canUpdate() ? "Press Check now to look for a new version." : "Updates work in the TV and Android apps.")) + "</div>" + (nt && nt.text ? '<div class="m" style="margin-top:10px;font-size:19px"><b style="color:var(--tx)">What\u2019s new in ' + esc(nt.version) + "</b><br>" + esc(nt.text) + "</div>" : "") + '</div><div class="row" style="margin:0 0 8px">' + (pend ? '<button class="btn pri" data-f data-act="up-restart">' + ic("restart", 24) + "Restart now</button>" : "") + '<button class="btn" data-f data-act="up-check">' + ic("refresh", 24) + 'Check now</button></div><div class="eyebrow" style="margin:24px 0 12px">Automatic updates</div>' + optRow([[1, "On", "Looks when Tivi opens and twice a day, downloads quietly"], [0, "Off", "Only when you press Check now"]], "appUpdates", "47%");
      } else sel === "about" && (h = head("Tivi " + appVersion(), "A player for your own M3U playlists. Tivi doesn\u2019t provide any channels or videos.") + tvCard() + memoryCard() + '<div class="card" style="padding:24px;font-size:21px;line-height:1.7"><b>Remote shortcuts</b><br><span class="m">Red</span> favourite channel \xB7 <span class="m">Yellow</span> reorder channels \xB7 <span class="m">Blue</span> choose folders \xB7 <span class="m">Green</span> TV guide<br><span class="m">CH \u25B2\u25BC</span> change channel or page \xB7 <span class="m">0\u20139</span> channel number \xB7 <span class="m">\u25C0\u25C0 \u25B6\u25B6</span> seek faster</div><p class="m" style="margin:18px 0 0;font-size:18px;line-height:1.5">Background sounds from freesound.org: Fireplace by inchadney and Wind by felix.blume (CC0); Heavy Rain by D W, Forest Rain by Corsica_S, Stream by mystiscool and Thunderstorm by RHumphries (CC BY 3.0).</p>');
      p.innerHTML = h;
    }
    function tvCard() {
      if (!enabled()) return "";
      let id = tvId(), l = lastCheck2(), st = id ? l.t ? l.ok ? l.blocked ? "Turned off by your admin" : "Checked " + hhmm(new Date(l.t)) + " \xB7 " + l.n + " playlist" + (l.n === 1 ? "" : "s") + " from your admin" : "Could not reach the admin server at " + hhmm(new Date(l.t)) : "Not checked yet" : "Getting an ID\u2026";
      return '<div class="card" style="padding:22px 26px;font-size:21px;line-height:1.6;margin-bottom:18px"><div class="row" style="justify-content:space-between"><div><b>This TV</b><div style="font:700 46px/1.2 Outfit,sans-serif;letter-spacing:.08em;color:var(--acc)">' + (id ? fmtId(id) : "\u2026") + '</div><div class="m" id="tv-st">' + esc(st) + '</div></div><button class="btn" data-f data-act="tv-check">' + ic("refresh", 22) + 'Check now</button></div><div class="m" style="font-size:18px;margin-top:8px">Whoever manages your Tivi uses this ID to send you playlists. Tivi checks every 10 minutes.</div></div>';
    }
    function memoryCard() {
      let MB = (b) => fmtNum(Math.round(b / 1048576)) + " MB", tv = "";
      try {
        let si = window.tizen && tizen.systeminfo;
        si && si.getTotalMemory && (tv = MB(si.getAvailableMemory()) + " free of " + MB(si.getTotalMemory()));
      } catch (e) {
      }
      let pm = window.performance && performance.memory, d = cat.data, progs = 0;
      if (cat.epg && cat.epg.map) for (let k in cat.epg.map) progs += cat.epg.map[k].length;
      let rows2 = [];
      return tv && rows2.push(["TV memory", tv]), pm && pm.usedJSHeapSize && rows2.push(["Tivi is using", MB(pm.usedJSHeapSize) + (pm.jsHeapSizeLimit ? " (it may use up to " + MB(pm.jsHeapSizeLimit) + ")" : "")]), d && rows2.push(["Loaded", fmtNum(d.live.length) + " channels \xB7 " + fmtNum(d.movies.length) + " movies \xB7 " + fmtNum(d.series.length) + " series"]), progs && rows2.push(["TV guide", fmtNum(progs) + " programmes"]), rows2.length ? '<div class="card" style="padding:22px 26px;font-size:21px;line-height:1.7;margin-bottom:18px"><b>Memory</b>' + rows2.map((r) => '<div class="row" style="justify-content:space-between"><span class="m">' + esc(r[0]) + "</span><span>" + esc(r[1]) + "</span></div>").join("") + "</div>" : "";
    }
    async function pickDrive() {
      let d = await usbDrives();
      return d.length ? d.length === 1 ? d[0].label : dialog({ title: "Which USB stick?", options: d.map((x2) => ({ label: x2.label, value: x2.label })) }) : (toast("No USB stick found. Plug one into the TV and try again."), null);
    }
    async function backupAction(save2) {
      if (!window.tizen) {
        save2 ? (download(collect()), toast("Backup downloaded (preview)", "check")) : toast("Restore works on the TV with a USB stick");
        return;
      }
      let drive = await pickDrive();
      if (drive)
        try {
          if (save2)
            await writeUsb(drive, collect()), ls.set("lastBackup", Date.now()), toast("Backup saved to the USB stick", "check"), root && (panel(), drawList(), nav.focus(root.querySelector('[data-act="bk-save"]')));
          else {
            let t = await readUsb(drive);
            if (!t) return toast("No " + BACKUP_FILE + " on this USB stick");
            if (!await confirm("Restore this backup?", "Your current playlists, profiles, favourites and settings on this TV will be replaced.", "Restore")) return;
            apply2(t), toast("Restored. Restarting\u2026", "check"), setTimeout(() => location.reload(), 900);
          }
        } catch (e) {
          toast((save2 ? "Backup" : "Restore") + " failed: " + (e.message || e));
        }
    }
    async function plAction(act, id) {
      let list = getPlaylists(), x2 = list.find((p) => p.id === id);
      if (x2) {
        if (act === "send") return sendPlaylistFlow(x2).then(() => nav.focus(root.querySelector('[data-pl="send"][data-id="' + id + '"]')));
        if (act === "use")
          return setActivePlaylist(id), app2.reload();
        if (act === "refresh")
          return setActivePlaylist(id), app2.go("importing", { pl: x2 }, { reset: !0 });
        if (act === "edit") return app2.go("setup", { edit: x2 }, { push: !0 });
        if (act === "countries")
          return setActivePlaylist(id), app2.go("pick", { pl: x2, back: { name: "settings" } }, { reset: !0 });
        if (act === "remove") {
          if (!await confirm("Remove \u201C" + x2.name + "\u201D?", "Its favourites, channel order and watch history on this TV will be removed too.", "Remove")) return;
          if (savePlaylists(list.filter((p) => p.id !== id)), idb.del("pl." + id), idb.del("epg." + id), dropState(id), cat.pl && cat.pl.id === id) {
            let rest = getPlaylists();
            return rest[0] && setActivePlaylist(rest[0].id), app2.reload();
          }
          panel(), drawList();
        }
      }
    }
    function onBack() {
      if (document.hidden || !root || sel !== "start" || !NATIVE()) return;
      let f = nav.cur && nav.cur.getAttribute("data-act");
      panel();
      let el2 = f && root.querySelector('[data-act="' + f + '"]');
      el2 && nav.focus(el2);
    }
    return {
      sidebarKey: "settings",
      mount(el2) {
        root = el2, el2.innerHTML = '<div class="scr"><div class="main"><h1 class="title" style="margin-bottom:34px">Settings</h1><div id="st-list" data-vlock data-zone data-scroll="y" data-pad="80" style="position:absolute;left:-12px;top:84px;width:724px;bottom:0;overflow:hidden;padding:12px 12px 40px"></div><div id="st-panel" data-vlock data-zone data-scroll="y" data-pad="40" style="position:absolute;left:750px;right:0;top:96px;bottom:40px;overflow:hidden;padding:8px"></div></div></div>', drawList(), panel(), nav.focus(el2.querySelector('[data-row="' + sel + '"]')), document.addEventListener("visibilitychange", onBack);
      },
      unmount() {
        document.removeEventListener("visibilitychange", onBack);
      },
      onFocus(el2) {
        let r = el2.getAttribute("data-row");
        r && r !== sel && (sel = r, Array.prototype.forEach.call(root.querySelectorAll("[data-row]"), (x2) => x2.classList[x2.getAttribute("data-row") === sel ? "add" : "remove"]("sel")), panel());
      },
      async onSelect(el2) {
        if (el2.getAttribute("data-row")) {
          let f = nav.first(root.querySelector("#st-panel"));
          f && nav.focus(f);
          return;
        }
        let s = el2.getAttribute("data-start");
        if (s)
          return settings.startScreen = s, saveSettings(), panel(), drawList(), nav.focus(root.querySelector('[data-start="' + s + '"]'));
        let sec = el2.getAttribute("data-sect");
        if (sec) {
          let on2 = !settings.sections[sec];
          return !on2 && SECT.filter((x2) => settings.sections[x2[0]]).length === 1 ? toast("Keep at least one section") : (settings.sections[sec] = on2, saveSettings(), app2.drawSidebar(), panel(), drawList(), nav.focus(root.querySelector('[data-sect="' + sec + '"]')));
        }
        let sk = el2.getAttribute("data-set");
        if (sk) {
          let raw = el2.getAttribute("data-val");
          return settings[sk] = isNaN(+raw) ? raw : +raw, saveSettings(), sk === "lang" ? (toast(raw === "sq" ? "Po kalon n\xEB shqip\u2026" : "Switching to English\u2026", "check"), setTimeout(() => location.reload(), 700)) : (sk === "textSize" && window.lumina.applyTextSize(), sk === "remoteOn" && (settings.remoteOn ? startRemote() : stopRemote()), (sk === "ssSound" || sk === "ssSoundVol") && (settings.ssSound !== "off" ? sampleSound(settings.ssSound) : stopBackground()), sk.indexOf("clock") === 0 && (sk !== "clockShow" && settings.clockShow === "off" && (settings.clockShow = "always", saveSettings()), window.lumina && window.lumina.drawClock && window.lumina.drawClock(!0)), sk === "engine" && (player.close(!0), resetBackend()), sk === "epgPastDays" && activePlaylist() && activePlaylist().epgUrl && (toast("Updating the TV guide\u2026", "guide"), refreshEpg(activePlaylist()).then(() => toast("TV guide updated", "check"), (e) => toast("The guide could not be loaded: " + e.message))), panel(), drawList(), nav.focus(root.querySelector('[data-set="' + sk + '"][data-val="' + raw + '"]')));
        }
        for (let [attr2, key] of [["data-refresh", "autoRefreshHours"], ["data-epgrefresh", "epgRefreshHours"]]) {
          let rf = el2.getAttribute(attr2);
          if (rf != null)
            return settings[key] = +rf, saveSettings(), panel(), drawList(), nav.focus(root.querySelector("[" + attr2 + '="' + rf + '"]'));
        }
        let uh = el2.getAttribute("data-unhide");
        if (uh)
          return toggleHiddenCh(uh), panel(), drawList(), nav.focus(root.querySelector("[data-unhide]") || root.querySelector('[data-row="hidden"]'));
        if (el2.getAttribute("data-act") === "unhide-all")
          return state.hiddenCh = [], saveState(!0), panel(), drawList(), nav.focus(root.querySelector('[data-row="hidden"]'));
        let fl2 = el2.getAttribute("data-fl");
        if (fl2) {
          let id = el2.getAttribute("data-id"), l = favLists().filter((x2) => x2.id === id)[0];
          if (!l) return;
          if (fl2 === "rename") {
            let n = await promptText("Rename list", l.name);
            n != null && !renameFavList(id, n) && toast("Pick a different name");
          } else await confirm("Remove " + l.name + "?", "The channels stay in your playlist; only this list goes.", "Remove") && (removeFavList(id), toast("List removed", "check"));
          return root ? (panel(), drawList(), nav.focus(root.querySelector('[data-fl="' + fl2 + '"][data-id="' + id + '"]') || root.querySelector('[data-act="list-new"]'))) : void 0;
        }
        let pa = el2.getAttribute("data-pl");
        if (pa) return plAction(pa, el2.getAttribute("data-id"));
        let a = el2.getAttribute("data-act");
        if (a === "add") return app2.go("setup", {}, { push: !0 });
        if (a === "phone") return app2.go("phone", {}, { push: !0 });
        if (a === "pl-code") return getPlaylistFlow().then((pl) => {
          pl ? app2.go("importing", { pl }, { reset: !0 }) : nav.focus(root.querySelector('[data-act="pl-code"]'));
        });
        if (a === "ss-show") return showScreensaver({ style: settings.ssStyle });
        let tm = el2.getAttribute("data-team");
        if (tm != null)
          return removeTeam(+tm), panel(), drawList(), nav.focus(root.querySelector("[data-team]") || root.querySelector('[data-act="team-add"]'));
        if (a === "team-add") {
          let t = await promptText("Team name", "", "Add");
          return t && addTeam(t) && (toast("Added " + t + ". Looking for matches\u2026", "bell"), setTimeout(() => {
            root && sel === "sports" && (panel(), drawList());
          }, 1500)), panel(), drawList(), nav.focus(root.querySelector('[data-act="team-add"]') || root.querySelector("[data-team]"));
        }
        let mt = el2.getAttribute("data-match");
        if (mt != null) {
          let m = upcomingMatches()[+mt];
          if (m && m.start <= Date.now()) return player.playLive(m.chans[0], m.chans, () => app2.refresh());
          if (m)
            return state.reminders.push({ ch: m.chans[0].id, start: m.start, title: m.title, chName: m.chans[0].name }), saveState(!0), toast("Reminder set for " + hhmm(m.start), "bell");
        }
        let lg = el2.getAttribute("data-lg");
        if (lg) {
          let l = (settings.dashLeagues || DASH_LG).slice(), i2 = l.indexOf(lg);
          return i2 >= 0 ? l.splice(i2, 1) : l.push(lg), settings.dashLeagues = l, saveSettings(), ls.del("dashFootC"), panel(), nav.focus(root.querySelector('[data-lg="' + lg + '"]'));
        }
        let rem = el2.getAttribute("data-rem");
        if (rem) {
          let [rc, rs] = rem.split("|"), r = state.reminders.find((x2) => x2.ch === rc && x2.start === +rs), all2 = !1;
          if (r && r.rep) {
            let v = await dialog({ title: r.title, options: [{ label: "Remove all reminders for it", value: 2 }, { label: "Only this one", value: 1 }] });
            if (!v) return;
            all2 = v === 2;
          }
          return removeReminder(rc, +rs, all2), toast("Reminder removed", "bell"), panel(), drawList(), nav.focus(root.querySelector("[data-rem]") || root.querySelector('[data-row="reminders"]'));
        }
        let kid = el2.getAttribute("data-kids");
        if (kid) {
          let p = state.profiles.filter((x2) => x2.id === kid)[0];
          return p.kids && settings.pin && await askPin("Enter the PIN") !== settings.pin ? toast("Wrong PIN") : (p.kids = !p.kids, saveState(!0), panel(), drawList(), nav.focus(root.querySelector('[data-kids="' + kid + '"]')));
        }
        if (a === "pin-set" || a === "pin-off" || a === "pin-unlock") {
          if (settings.pin && await askPin("Enter the PIN") !== settings.pin) return toast("Wrong PIN");
          if (a === "pin-unlock")
            unlockAdult(!0), toast("Adult folders unlocked until Tivi restarts", "check");
          else if (a === "pin-off")
            settings.pin = "", saveSettings(), toast("PIN removed", "check");
          else {
            let p1 = await askPin("New PIN", "Choose 4 digits");
            if (!p1) return;
            let p2 = await askPin("Type the new PIN again");
            if (p1 !== p2) return toast("The two PINs were different. Try again.");
            settings.pin = p1, saveSettings(), unlockAdult(!1), toast("PIN saved", "check");
          }
          return panel(), drawList(), nav.focus(root.querySelector('[data-act="pin-set"]') || root.querySelector('[data-row="parental"]'));
        }
        if (a === "rm-new")
          return resetRemote(), toast("New code made. Scan it again on your phone.", "phone"), panel(), nav.focus(root.querySelector('[data-act="rm-new"]'));
        if (a === "hl-run" || a === "hl-stop")
          return a === "hl-stop" ? stopCheck() : checkChannels((done, total, ok, bad, fin) => {
            let st = root && root.querySelector("#hl-status");
            st && !fin && (st.textContent = "Checking " + done + " of " + total + "\u2026 " + ok + " working, " + bad + " not working"), fin && root && sel === "health" && (panel(), drawList(), nav.focus(root.querySelector('[data-act="hl-hide"]') || root.querySelector('[data-act="hl-run"]')));
          }, () => player.mode === "live" || player.mode === "vod"), panel(), drawList(), nav.focus(root.querySelector('[data-act="hl-stop"]') || root.querySelector('[data-act="hl-run"]'));
        if (a === "hl-hide") {
          let d = deadChannels();
          return state.hiddenCh = (state.hiddenCh || []).concat(d.filter((id) => (state.hiddenCh || []).indexOf(id) < 0)), saveState(!0), toast(d.length + " channels hidden. Undo in Hidden channels.", "eye"), panel(), drawList(), nav.focus(root.querySelector('[data-act="hl-run"]'));
        }
        if (a === "ss-photos") return app2.go("phone", { photos: !0 }, { push: !0 });
        if (a === "ss-photos-see") return app2.go("photos", {}, { push: !0 });
        let ci = el2.getAttribute("data-city");
        if (ci != null || a === "ss-photos-clear" || a === "ss-ics-clear" || a === "ss-city-add") {
          if (ci != null) {
            let list = cities().slice();
            list.splice(+ci, 1), settings.ssCities = list;
          } else if (a === "ss-photos-clear") {
            if (!await confirm("Remove all photos?", "They are deleted from this TV.")) return;
            await clearPhotos();
          } else if (a === "ss-ics-clear")
            settings.ssIcs = "", ls.del && ls.del("ssCal");
          else {
            let n = await promptText("Add a city", "", "Add");
            if (n == null || !n.trim()) return;
            try {
              let p = await findPlace(n.trim()), places = ls.get("ssPlaces", {});
              places[n.trim().toLowerCase()] = p, ls.set("ssPlaces", places), settings.ssCities = cities().concat([n.trim()]), toast("Added " + p.name, "check");
            } catch (e) {
              return toast("Could not find that city: " + e.message);
            }
          }
          return saveSettings(), (ci != null || a === "ss-city-add") && worldData(!0).catch(() => {
          }), root ? (panel(), drawList(), nav.focus(root.querySelector('[data-act="ss-city-add"]') || root.querySelector("[data-city]") || root.querySelector('[data-act="ss-photos"]'))) : void 0;
        }
        if (a === "ss-auto" || a === "ss-city") {
          if (a === "ss-auto")
            settings.ssCity = "";
          else {
            let n = await promptText("City for the weather", settings.ssCity || "", "Find");
            if (n == null || !n.trim()) return;
            toast("Looking for " + n.trim() + "\u2026", "search");
            try {
              let loc = await findPlace(n.trim());
              settings.ssCity = n.trim(), ls.set("ssLoc", loc), toast("Weather for " + loc.name, "check");
            } catch (e) {
              return toast("Could not find that city: " + e.message);
            }
          }
          return saveSettings(), weather(!0).catch(() => {
          }), root ? (panel(), drawList(), nav.focus(root.querySelector('[data-act="ss-city"]'))) : void 0;
        }
        if (a === "bk-save" || a === "bk-load") return backupAction(a === "bk-save");
        if (a === "os-key" || a === "os-user" || a === "os-pass") {
          let k = a === "os-key" ? "osKey" : a === "os-user" ? "osUser" : "osPass", v = await promptText(a === "os-key" ? "OpenSubtitles API key" : a === "os-user" ? "OpenSubtitles username" : "OpenSubtitles password", k === "osPass" ? "" : settings[k], "Save");
          return v != null && (settings[k] = v.trim(), saveSettings(), ls.set("osTok", null)), panel(), drawList(), nav.focus(root.querySelector('[data-act="' + a + '"]'));
        }
        if (a === "os-test") {
          let st = root.querySelector("#os-st");
          st.textContent = "Checking\u2026";
          try {
            let t = await osLogin(!0);
            st.textContent = t ? "Signed in" + (t.allowed ? " \xB7 " + t.allowed + " downloads a day" : "") : settings.osKey ? "Key saved \xB7 add your username and password for more downloads" : "Add your API key first";
          } catch (e) {
            st.textContent = e.message;
          }
          return;
        }
        if (a === "up-check") {
          let st = root.querySelector("#up-st");
          st.textContent = "Looking for a new version\u2026";
          try {
            let r = await checkUpdate();
            r.state === "ready" && toast("Tivi " + r.version + " is ready", "check");
          } catch (e) {
          }
          return root ? (panel(), drawList(), nav.focus(root.querySelector('[data-act="up-restart"]') || root.querySelector('[data-act="up-check"]'))) : void 0;
        }
        if (a === "tv-check") {
          let st = root.querySelector("#tv-st");
          return st && (st.textContent = "Checking\u2026"), await syncNow(), !root || !root.querySelector("#st-panel") ? void 0 : (panel(), nav.focus(root.querySelector('[data-act="tv-check"]')));
        }
        if (a === "up-restart") return restartNow();
        if ((a === "auto-on" || a === "auto-off") && NATIVE())
          return NATIVE().setAutostart(a === "auto-on"), panel(), drawList(), nav.focus(root.querySelector('[data-act="' + a + '"]'));
        if (a === "auto-perm" && NATIVE()) {
          NATIVE().openOverlaySettings() || toast("This TV has no setting for it, so Tivi can\u2019t open by itself here", "info", 6e3);
          return;
        }
        if (a === "cp-send") return sendFlow().then(() => nav.focus(root.querySelector('[data-act="cp-send"]')));
        if (a === "cp-get") return getFlow().then((ok) => {
          ok || nav.focus(root.querySelector('[data-act="cp-get"]'));
        });
        if (a === "list-new") {
          await newList(null), root && (panel(), drawList(), nav.focus(root.querySelector('[data-act="list-new"]')));
          return;
        }
        if (a === "folders") return app2.go("folders", {}, { push: !0 });
        if (a === "epg-edit") return app2.go("setup", { edit: activePlaylist() }, { push: !0 });
        if (a === "acc-check") {
          try {
            await checkAccount(activePlaylist()), toast("Subscription checked", "check");
          } catch (err2) {
            toast("Could not check: " + err2.message);
          }
          root && (panel(), drawList(), nav.focus(root.querySelector('[data-act="acc-check"]')));
          return;
        }
        if (a === "epg-refresh") {
          toast("Loading the TV guide\u2026", "guide");
          try {
            let e = await refreshEpg(activePlaylist());
            toast("TV guide updated \xB7 " + fmtNum(e.matched) + " channels matched", "check");
          } catch (err2) {
            toast("The guide could not be loaded: " + err2.message);
          }
          root && (panel(), drawList());
          return;
        }
        if (a === "preview")
          return settings.previewOnFocus = !settings.previewOnFocus, saveSettings(), panel(), drawList(), nav.focus(root.querySelector('[data-act="preview"]'));
        if (a === "clear-progress") {
          await confirm("Clear watch history?", "Continue watching and progress bars will be reset on this TV.", "Clear") && (clearProgress(), toast("Watch history cleared", "check"), drawList());
          return;
        }
        a === "clear-recent" && (state.recentChannels = [], saveState(!0), toast("Recent channels cleared", "check"), drawList());
      },
      onBack() {
        return nav.cur && root.querySelector("#st-panel").contains(nav.cur) ? (nav.focus(root.querySelector('[data-row="' + sel + '"]')), !0) : !1;
      }
    };
  }

  // src/js/media-src.js
  var VIDEO = /\.(mp4|mkv|avi|mov|m4v|ts|m2ts|webm|wmv|flv|mpg|mpeg|3gp)$/i, AUDIO = /\.(mp3|m4a|aac|flac|wav|ogg|opus|wma)$/i, PHOTO = /\.(jpe?g|png|gif|webp|bmp|heic)$/i, kindOf = (n) => VIDEO.test(n) ? "video" : AUDIO.test(n) ? "audio" : PHOTO.test(n) ? "photo" : null;
  function servers2() {
    return ls.get("mediaServers", []);
  }
  function saveServers(l) {
    ls.set("mediaServers", l);
  }
  function req2(method, url, body, headers) {
    return new Promise((resolve, reject) => {
      let x2 = new XMLHttpRequest();
      x2.open(method, url, !0), x2.timeout = 2e4, Object.keys(headers || {}).forEach((k) => x2.setRequestHeader(k, headers[k])), x2.onload = () => x2.status >= 200 && x2.status < 300 ? resolve(x2.responseText) : reject(new Error(x2.status === 401 ? "The server said the name or password is wrong" : "The server answered " + x2.status)), x2.onerror = () => reject(new Error("Could not reach " + url.replace(/^(https?:\/\/[^/]+).*/, "$1") + ". Is it on the same Wi-Fi and switched on?")), x2.ontimeout = () => reject(new Error("The server took too long to answer")), x2.send(body || null);
    });
  }
  function cleanAddr(a) {
    return a = (a || "").trim().replace(/\/+$/, ""), a && !/^https?:\/\//i.test(a) && (a = "http://" + a), a;
  }
  function devId() {
    let d = ls.get("mediaDev", "");
    return d || (d = "tivi" + Math.random().toString(36).slice(2, 12), ls.set("mediaDev", d)), d;
  }
  var authHdr = (token) => 'MediaBrowser Client="Tivi", Device="TV", DeviceId="' + devId() + '", Version="1"' + (token ? ', Token="' + token + '"' : "");
  async function jellyLogin(addr, user, pass) {
    addr = cleanAddr(addr);
    let base = addr, t, body = JSON.stringify({ Username: user, Pw: pass }), h = { "Content-Type": "application/json", "X-Emby-Authorization": authHdr() };
    try {
      t = await req2("POST", base + "/Users/AuthenticateByName", body, h);
    } catch (e) {
      if (/answered 404/.test(e.message))
        base = addr + "/emby", t = await req2("POST", base + "/Users/AuthenticateByName", body, h);
      else throw e;
    }
    let j = JSON.parse(t), name = "Media server";
    try {
      name = JSON.parse(await req2("GET", base + "/System/Info/Public")).ServerName || name;
    } catch (e) {
    }
    return { id: "j" + Date.now(), type: "jelly", name, base, token: j.AccessToken, uid: j.User.Id };
  }
  function jItem(s, i2) {
    let img2 = (id, tag) => s.base + "/Items/" + id + "/Images/Primary?maxHeight=360&quality=80" + (tag ? "&tag=" + tag : "") + "&api_key=" + s.token, kind = i2.IsFolder || /Folder|Series|Season|BoxSet|Playlist|CollectionFolder|UserView/.test(i2.Type) ? "dir" : i2.MediaType === "Video" ? "video" : i2.MediaType === "Audio" ? "audio" : i2.MediaType === "Photo" || i2.Type === "Photo" ? "photo" : null;
    if (!kind) return null;
    let o = { id: s.id + ":" + i2.Id, sid: i2.Id, name: i2.Name, kind, thumb: i2.ImageTags && i2.ImageTags.Primary ? img2(i2.Id, i2.ImageTags.Primary) : "" };
    return i2.ProductionYear && (o.sub = String(i2.ProductionYear)), i2.Type === "Episode" && i2.IndexNumber != null && (o.sub = (i2.ParentIndexNumber != null ? "S" + i2.ParentIndexNumber + " " : "") + "E" + i2.IndexNumber), (kind === "video" || kind === "audio") && (o.url = s.base + "/" + (kind === "audio" ? "Audio" : "Videos") + "/" + i2.Id + "/stream?static=true&api_key=" + s.token), kind === "video" && (o.alt = s.base + "/Videos/" + i2.Id + "/master.m3u8?MediaSourceId=" + i2.Id + "&VideoCodec=h264&AudioCodec=aac&api_key=" + s.token), kind === "photo" && (o.url = s.base + "/Items/" + i2.Id + "/Images/Primary?api_key=" + s.token), i2.RunTimeTicks && (o.dur = i2.RunTimeTicks / 1e7), o;
  }
  async function jellyList(s, parent) {
    let h = { "X-Emby-Authorization": authHdr(s.token) }, path = parent ? "/Users/" + s.uid + "/Items?ParentId=" + parent + "&SortBy=IsFolder,SortName&SortOrder=Descending,Ascending&Fields=ProductionYear&Limit=1000" : "/Users/" + s.uid + "/Views", out = (JSON.parse(await req2("GET", s.base + path, null, h)).Items || []).map((i2) => jItem(s, i2)).filter(Boolean);
    return parent && out.sort((a, b) => a.kind === "dir" == (b.kind === "dir") ? 0 : a.kind === "dir" ? -1 : 1), out;
  }
  async function webList(s, path) {
    let url = path || s.base + "/", t = await req2("GET", url), out = [], seen3 = {}, re = /<a\s[^>]*href\s*=\s*["']([^"'#?]+)["'][^>]*>/gi, m;
    for (; m = re.exec(t); ) {
      let href = m[1];
      if (/^(\.\.?\/?|\/)$/.test(href) || /^(mailto|javascript):/i.test(href)) continue;
      let abs;
      try {
        abs = new URL(href, url).href;
      } catch (e) {
        continue;
      }
      if (abs.indexOf(url) !== 0 || abs === url || seen3[abs]) continue;
      seen3[abs] = 1;
      let name = decodeURIComponent(abs.slice(url.length).replace(/\/$/, ""));
      if (!name || name.indexOf("/") >= 0) continue;
      let dir = /\/$/.test(abs), kind = dir ? "dir" : kindOf(name);
      kind && out.push({ id: s.id + ":" + abs, name, kind, url: dir ? void 0 : abs, path: dir ? abs : void 0, thumb: kind === "photo" ? abs : "" });
    }
    return out.sort((a, b) => a.kind === "dir" != (b.kind === "dir") ? a.kind === "dir" ? -1 : 1 : a.name.localeCompare(b.name, void 0, { numeric: !0 })), out;
  }
  var fs2 = () => window.tizen && tizen.filesystem;
  function usbSticks() {
    return new Promise((resolve) => {
      if (!fs2()) return resolve([]);
      try {
        tizen.filesystem.listStorages((l) => resolve(l.filter((s) => s.type === "EXTERNAL" && s.state === "MOUNTED").map((s) => ({ id: "usb:" + s.label, type: "usb", name: "USB \xB7 " + s.label, base: s.label }))), () => resolve([]));
      } catch (e) {
        resolve([]);
      }
    });
  }
  function usbList(s, path) {
    return new Promise((resolve, reject) => {
      let where = path || s.base;
      try {
        tizen.filesystem.resolve(where, (dir) => {
          dir.listFiles((files) => {
            let out = [];
            files.forEach((f) => {
              if (f.name.charAt(0) === ".") return;
              let kind = f.isDirectory ? "dir" : kindOf(f.name);
              if (!kind) return;
              let uri = f.toURI();
              out.push({ id: "usb:" + where + "/" + f.name, name: f.name, kind, path: f.isDirectory ? where + "/" + f.name : void 0, url: f.isDirectory ? void 0 : uri, thumb: kind === "photo" ? uri : "" });
            }), out.sort((a, b) => a.kind === "dir" != (b.kind === "dir") ? a.kind === "dir" ? -1 : 1 : a.name.localeCompare(b.name, void 0, { numeric: !0 })), resolve(out);
          }, (e) => reject(new Error(e.message || "The USB stick could not be read")));
        }, (e) => reject(new Error(e.message || "The USB stick could not be opened")), "r");
      } catch (e) {
        reject(e);
      }
    });
  }
  function listSource(s, where) {
    return s.type === "jelly" ? jellyList(s, where) : s.type === "web" ? webList(s, where) : s.type === "usb" ? usbList(s, where) : Promise.resolve([]);
  }

  // src/js/screens/media.js
  function mediaScreen(app2) {
    let root, srcs = [], src = null, stack = [], items = [], view = -1, busy2 = !1, isWeb = () => !(window.webapis && window.webapis.avplay);
    async function loadSources() {
      srcs = (await usbSticks()).concat(servers2()), drawSources();
    }
    function drawSources(focusId) {
      let el2 = root.querySelector("#md-src");
      el2.innerHTML = srcs.map((s) => '<div class="lrow' + (src && src.id === s.id ? " on" : "") + '" data-f data-src="' + esc(s.id) + '"><span class="md-ic">' + ic(s.type === "usb" ? "folder" : s.type === "jelly" ? "movies" : "globe", 26) + '</span><div class="fill"><div class="t ell">' + esc(s.name) + '</div><div class="s ell">' + esc(s.type === "usb" ? "USB stick" : s.type === "jelly" ? "Media server \xB7 " + s.base.replace(/^https?:\/\//, "") : "Web folder \xB7 " + s.base.replace(/^https?:\/\//, "")) + "</div></div></div>").join("") + '<div class="lrow" data-f data-act="add"><span class="md-ic">' + ic("plus", 26) + '</span><div class="fill"><div class="t">Add a media server</div><div class="s">Jellyfin, Emby or a shared folder</div></div></div>' + (window.tizen ? "" : '<p class="m" style="font-size:18px;line-height:1.45;margin:14px 6px 0">USB sticks show up here on Samsung TVs. On Android and Fire TV, use a media server or shared folder.</p>'), focusId && nav.focus(el2.querySelector('[data-src="' + focusId + '"]'));
    }
    function drawItems(focusIdx) {
      let el2 = root.querySelector("#md-items"), crumbs = src ? [src.name].concat(stack.map((s) => s.name)).join("  \u203A  ") : "";
      if (root.querySelector("#md-path").textContent = crumbs, !src) {
        el2.innerHTML = '<div class="card" style="padding:30px;font-size:23px;line-height:1.5">' + (srcs.length ? "Pick a source on the left." : "Plug a USB stick into the TV, or add a media server: <b>Jellyfin</b> or <b>Emby</b> on a computer or NAS, or any folder shared over the web on your home network.") + "</div>";
        return;
      }
      if (busy2) {
        el2.innerHTML = '<div class="m" style="font-size:24px;padding:20px">Loading\u2026</div>';
        return;
      }
      if (!items.length) {
        el2.innerHTML = '<div class="m" style="font-size:24px;padding:20px">Nothing to play in this folder.</div>';
        return;
      }
      el2.innerHTML = '<div class="md-grid">' + items.map((it, i2) => '<div class="md-t" data-f data-i="' + i2 + '"><div class="md-th">' + (it.thumb ? '<img src="' + esc(it.thumb) + '" loading="lazy">' : "<span>" + ic(it.kind === "dir" ? "folder" : it.kind === "audio" ? "music" : it.kind === "photo" ? "eye" : "play", 54) + "</span>") + '</div><div class="md-n ell">' + esc(it.name) + "</div>" + (it.sub ? '<div class="md-s ell">' + esc(it.sub) + "</div>" : "") + "</div>").join("") + "</div>", focusIdx != null && nav.focus(el2.querySelector('[data-i="' + focusIdx + '"]') || el2.querySelector("[data-i]"));
    }
    async function openFolder(where, name, focus) {
      busy2 = !0, items = [], drawItems();
      try {
        items = await listSource(src, where);
      } catch (e) {
        items = [], toast(e.message || "Could not open it", "info", 5e3);
      }
      busy2 = !1, root && drawItems(focus === !1 ? null : focus || 0);
    }
    function pickSource(id) {
      src = srcs.find((s) => s.id === id), stack = [], drawSources(), openFolder(null, src.name, 0);
    }
    function play(it) {
      if (it.kind === "photo") return showPhoto(items.indexOf(it));
      let url = isWeb() && it.alt ? it.alt : it.url;
      player.playVod({ kind: "media", item: { id: "media:" + it.id, name: it.name, url, sub: it.sub } }, () => app2.refresh && app2.refresh());
    }
    function showPhoto(i2) {
      let ph = items.filter((x2) => x2.kind === "photo");
      if (!ph.length) return;
      let it = items[i2];
      view = Math.max(0, ph.indexOf(it));
      let v = root.querySelector("#ph-view");
      v || (v = document.createElement("div"), v.id = "ph-view", root.appendChild(v));
      let p = ph[view];
      v.innerHTML = '<div class="blur" style="background-image:url(\'' + esc(p.url) + '\')"></div><img src="' + esc(p.url) + '"><div class="ph-v-bar">' + (view + 1) + " / " + ph.length + " \xB7 " + esc(p.name) + '</div><div style="position:absolute;left:0;right:0;bottom:40px">' + hints([["\u25C0 \u25B6", "Previous \xB7 next"], ["BACK", "Close"]]).replace("kbd-hints", 'kbd-hints" style="position:static;justify-content:center') + "</div>";
    }
    function closePhoto() {
      let v = root.querySelector("#ph-view");
      v && v.remove(), view = -1;
    }
    async function addServer() {
      let t = await dialog({ title: "Add a media server", options: [
        { label: "Jellyfin or Emby", sub: "Sign in once with your server name and password", value: "jelly", icon: "movies" },
        { label: "Shared folder (web)", sub: "A folder shared over http, for example from a NAS", value: "web", icon: "globe" }
      ] });
      if (!t) return nav.focus(root.querySelector('[data-act="add"]'));
      let addr = await promptText(t === "jelly" ? "Server address, for example 192.168.1.20:8096" : "Folder address, for example 192.168.1.20:8000/films", "http://", "Next");
      if (!addr || addr === "http://") return nav.focus(root.querySelector('[data-act="add"]'));
      let s;
      try {
        if (t === "jelly") {
          let user = await promptText("User name on the server", "", "Next");
          if (user == null) return nav.focus(root.querySelector('[data-act="add"]'));
          let pass = await promptText("Password (leave empty if there is none)", "", "Sign in");
          if (pass == null) return nav.focus(root.querySelector('[data-act="add"]'));
          toast("Signing in\u2026", "refresh", 6e3), s = await jellyLogin(addr, user, pass);
        } else {
          let base = cleanAddr(addr);
          s = { id: "w" + Date.now(), type: "web", name: base.replace(/^https?:\/\//, "").split("/").pop() || "Shared folder", base }, toast("Opening the folder\u2026", "refresh", 5e3), await listSource(s, null);
        }
      } catch (e) {
        return await dialog({ title: "Could not add it", text: e.message || "Something went wrong", buttons: [{ label: "OK", value: !0, pri: !0 }] }), nav.focus(root.querySelector('[data-act="add"]'));
      }
      saveServers(servers2().concat([s])), toast("Added " + s.name, "check"), srcs = srcs.concat([s]), pickSource(s.id), drawSources(s.id);
    }
    return {
      sidebarKey: "media",
      mount(el2) {
        root = el2, el2.innerHTML = '<div class="scr"><div class="main"><h1 class="title" style="margin-bottom:10px">My media</h1><div id="md-path" class="m ell" style="font-size:22px;height:30px;margin-bottom:20px"></div><div id="md-src" data-zone data-scroll="y" data-pad="60" style="position:absolute;left:-12px;top:120px;width:560px;bottom:70px;overflow:hidden;padding:12px"></div><div id="md-items" data-zone data-scroll="y" data-pad="60" style="position:absolute;left:580px;right:-10px;top:120px;bottom:70px;overflow:hidden;padding:12px"></div>' + hints([["OK", "Open \xB7 play"], ["red", "Remove a server"], ["BACK", "Up a folder"]]) + "</div></div>", drawItems(), loadSources().then(() => {
          root && (srcs.length === 1 && !src && pickSource(srcs[0].id), nav.focus(root.querySelector("[data-src]") || root.querySelector('[data-act="add"]')));
        }), nav.focus(root.querySelector('[data-act="add"]'));
      },
      unmount() {
        root = null;
      },
      async onSelect(el2) {
        let id = el2.getAttribute("data-src");
        if (id) return pickSource(id);
        if (el2.getAttribute("data-act") === "add") return addServer();
        let i2 = el2.getAttribute("data-i");
        if (i2 != null) {
          let it = items[+i2];
          return it ? it.kind === "dir" ? (stack.push({ where: it.path || it.sid, name: it.name, back: +i2 }), openFolder(it.path || it.sid, it.name, 0)) : play(it) : void 0;
        }
      },
      onKey(a) {
        if (view >= 0 && (a === "left" || a === "right")) {
          let ph = items.filter((x2) => x2.kind === "photo"), n = (view + (a === "right" ? 1 : -1) + ph.length) % ph.length;
          return showPhoto(items.indexOf(ph[n])), !0;
        }
        if (view >= 0 && a !== "back") return !0;
        if (a === "red" && nav.cur && nav.cur.getAttribute("data-src")) {
          let sid = nav.cur.getAttribute("data-src"), s = srcs.find((x2) => x2.id === sid);
          return !s || s.type === "usb" || confirm("Remove " + s.name + "?", "Only this link is removed. Nothing on the server changes.").then((ok) => {
            ok && (saveServers(servers2().filter((x2) => x2.id !== sid)), srcs = srcs.filter((x2) => x2.id !== sid), src && src.id === sid && (src = null, stack = [], items = [], drawItems()), drawSources(), nav.focus(root.querySelector("[data-src]") || root.querySelector('[data-act="add"]')));
          }), !0;
        }
        return !1;
      },
      onBack() {
        if (view >= 0)
          return closePhoto(), !0;
        if (stack.length && nav.cur && root.querySelector("#md-items").contains(nav.cur)) {
          let top = stack.pop(), up = stack.length ? stack[stack.length - 1].where : null;
          return openFolder(up, "", top.back), !0;
        }
        return nav.cur && root.querySelector("#md-items").contains(nav.cur) ? (nav.focus(root.querySelector("[data-src].on") || root.querySelector("[data-src]")), !0) : !1;
      },
      onResume() {
        src && drawItems(0);
      }
    };
  }

  // src/js/screens/profiles.js
  function profilesScreen(app2, params2) {
    let root, osk = null, editing = null, name = "", avatar = (p, size) => '<div class="pf-av" style="width:' + size + "px;height:" + size + "px;background:" + p.color + ";font-size:" + Math.round(size * 0.42) + 'px">' + esc((p.name || "?").charAt(0).toUpperCase()) + "</div>";
    function draw(focusKey) {
      let cards = state.profiles.map((p) => '<div class="pf-card' + (p.id === state.activeProfile ? " cur" : "") + '" data-f data-pf="' + p.id + '">' + avatar(p, 190) + '<div class="pf-n ell">' + esc(p.name) + "</div></div>").join("") + (state.profiles.length < 6 ? '<div class="pf-card" data-f data-pf="new"><div class="pf-av add" style="width:190px;height:190px">' + ic("plus", 70) + '</div><div class="pf-n">Add profile</div></div>' : "");
      root.querySelector("#pf-row").innerHTML = cards;
      let ed = root.querySelector("#pf-edit");
      root.querySelector(".scr").classList[editing ? "add" : "remove"]("pf-editing"), editing ? (ed.style.display = "", root.querySelector("#pf-field").innerHTML = (name ? esc(name) : '<span class="ph">Name</span>') + '<span class="caret"></span>', root.querySelector("#pf-edit-t").textContent = editing === "new" ? "New profile" : "Rename profile") : ed.style.display = "none", focusKey && nav.focus(root.querySelector('[data-pf="' + focusKey + '"]'));
    }
    function startEdit(id) {
      editing = id;
      let p = state.profiles.filter((x2) => x2.id === id)[0];
      name = p ? p.name : "", osk.set(name), draw(), nav.focus(root.querySelector("#pf-osk .k"));
    }
    function finishEdit() {
      let n = name.trim();
      if (!n) return toast("Type a name first");
      let key;
      if (editing === "new") key = addProfile(n.slice(0, 20));
      else {
        let p = state.profiles.filter((x2) => x2.id === editing)[0];
        p && (p.name = n.slice(0, 20)), saveState(!0), key = editing;
      }
      editing = null, draw(key), app2.drawSidebar();
    }
    async function pick2(id) {
      let cur2 = state.profiles.filter((p) => p.id === state.activeProfile)[0];
      if (cur2 && cur2.kids && id !== cur2.id && settings.pin && await askPin("Enter the PIN", "Leaving a kids profile needs the parental PIN.") !== settings.pin) return toast("Wrong PIN");
      if (switchProfile(id), toast("Watching as " + state.profiles.filter((p) => p.id === id)[0].name, "check"), params2.next === "start") return app2.goStart();
      app2.back() || app2.go(app2.homeName(), {}, { reset: !0 }), app2.drawSidebar();
    }
    return {
      noSidebar: !!params2.next,
      sidebarKey: "profiles",
      mount(el2) {
        root = el2, el2.innerHTML = '<div class="scr"><div class="glow" style="width:1200px;height:1200px;left:360px;top:-760px"></div><div class="pf-head" style="position:absolute;left:0;right:0;top:120px;text-align:center"><div class="row" style="justify-content:center">' + LOGO + '</div><h1 class="big" style="font-size:64px;margin:30px 0 8px">Who\u2019s watching?</h1><p class="m" style="font-size:23px;margin:0">Each profile has its own Continue watching and My list.</p></div><div id="pf-row" data-zone class="row" style="position:absolute;left:0;right:0;top:400px;justify-content:center"></div><div id="pf-edit" style="display:none;position:absolute;left:550px;top:440px;width:820px"><div class="row"><div id="pf-edit-t" class="eyebrow" style="margin-right:20px">New profile</div><div class="field editing fill" id="pf-field"></div></div><div id="pf-osk" style="margin-top:16px"></div></div>' + hints([["OK", "Choose"], ["yellow", "Rename"], ["red", "Remove"]]).replace('kbd-hints"', 'kbd-hints" style="left:0;right:0;justify-content:center"') + "</div>", osk = new OSK(el2.querySelector("#pf-osk"), {
          mode: "text",
          value: "",
          doneLabel: "Done",
          onChange: (v) => {
            name = v, draw();
          },
          onDone: finishEdit,
          refocus: (n) => nav.focus(n)
        }), draw(state.activeProfile);
      },
      onSelect(el2) {
        if (osk && osk.select(el2)) return;
        let id = el2.getAttribute("data-pf");
        if (id === "new") return startEdit("new");
        id && pick2(id);
      },
      onKey(a) {
        let id = nav.cur && nav.cur.getAttribute("data-pf");
        if (a === "yellow" && id && id !== "new")
          return startEdit(id), !0;
        if (a === "red" && id && id !== "new") {
          if (state.profiles.length < 2)
            return toast("Keep at least one profile"), !0;
          let p = state.profiles.filter((x2) => x2.id === id)[0];
          return confirm("Remove " + p.name + "?", "Their Continue watching and My list will be deleted.", "Remove").then((ok) => {
            ok && (removeProfile(id), draw(state.activeProfile), app2.drawSidebar());
          }), !0;
        }
        return !1;
      },
      onRawKey(e) {
        return editing && (e.keyCode === 8 || e.key && e.key.length === 1 && !e.ctrlKey && !e.metaKey) ? osk.raw(e) : !1;
      },
      onBack() {
        if (editing) {
          if (name)
            return osk.set(name.slice(0, -1)), !0;
          let k = editing === "new" ? "new" : editing;
          return editing = null, draw(k), !0;
        }
        return params2.next === "start" ? (app2.goStart(), !0) : !1;
      }
    };
  }

  // src/js/screens/pick.js
  var KINDS = [["live", "Live TV"], ["movies", "Movies"], ["series", "Series"]], HOME = ["AL", "ALB", "KS", "KOS", "MK", "MKD"];
  function pickScreen(app2, params2) {
    let pl = params2.pl, root, kind = "live", cats = null, groups = {}, sel = {}, err2 = null, open3 = null;
    function build() {
      KINDS.forEach((k) => {
        let map = {}, order2 = [];
        (cats[k[0]] || []).forEach((c) => {
          let g = groupOf(c.name);
          map[g.key] || (map[g.key] = { key: g.key, label: g.label, ids: [], names: [], cats: [] }, order2.push(map[g.key])), map[g.key].ids.push(c.id), map[g.key].cats.push(c), map[g.key].names.length < 4 && map[g.key].names.push(c.name);
        }), order2.sort((a, b) => (a.key === "~") - (b.key === "~")), groups[k[0]] = order2;
        let prev = pl.cats && pl.cats[k[0]], all2 = (cats[k[0]] || []).map((c) => c.id);
        pl.cats ? sel[k[0]] = prev ? prev.filter((id) => all2.indexOf(id) >= 0) : all2.slice() : (sel[k[0]] = [], order2.forEach((g) => {
          HOME.indexOf(g.key) >= 0 && (sel[k[0]] = sel[k[0]].concat(g.ids));
        }));
      });
    }
    let isOn = (k, g) => g.ids.every((id) => sel[k].indexOf(id) >= 0), isSome = (k, g) => g.ids.some((id) => sel[k].indexOf(id) >= 0);
    function draw(focusKey) {
      if (err2)
        return root.querySelector("#pk-body").innerHTML = '<div class="card" style="padding:30px 34px;border-color:rgba(229,72,77,.5);width:1100px"><div class="h" style="font-size:32px;font-weight:700;margin-bottom:8px">Couldn\u2019t get the category list</div><div class="m" style="font-size:22px;margin-bottom:24px">' + esc(err2) + '</div><div class="row"><button class="btn pri" data-f data-act="retry">' + ic("refresh", 24) + 'Try again</button><button class="btn" data-f data-act="phone">' + ic("phone", 24) + 'Send again from phone</button><button class="btn" data-f data-act="edit">' + ic("edit", 24) + "Edit on TV</button>" + (/not accepted|account status/i.test(err2) ? "" : '<button class="btn" data-f data-act="all">Load everything</button>') + '<button class="btn" data-f data-act="open">Open the app anyway</button></div></div>', nav.focusFirst(root.querySelector("#pk-body"));
      if (!cats) {
        root.querySelector("#pk-body").innerHTML = '<div class="m" style="font-size:26px;padding-top:120px">Getting the list of countries from your provider\u2026</div>';
        return;
      }
      let tabs = KINDS.map((k) => '<span class="chip' + (k[0] === kind ? " on" : "") + '" data-f data-tab="' + k[0] + '">' + k[1] + " \xB7 " + sel[k[0]].length + " of " + (cats[k[0]] || []).length + "</span>").join(""), tog = (on2, part) => '<span class="tog' + (on2 ? " on" : part ? " on part" : "") + '"></span>', og = open3 != null && groups[kind][open3], rows = og ? '<div class="lrow" data-f data-gall="1" style="padding:16px 24px;margin-bottom:14px;border:1px solid rgba(255,181,71,.35)"><div class="fill"><div class="t ell">' + ic("folder", 22) + " " + esc(og.label) + " \xB7 all " + og.ids.length + ' categories</div><div class="s ell">' + og.ids.filter((id) => sel[kind].indexOf(id) >= 0).length + " turned on \xB7 BACK returns to the countries</div></div>" + tog(isOn(kind, og), isSome(kind, og)) + "</div>" + og.cats.map((c) => '<div class="lrow" data-f data-c="' + esc(c.id) + '" style="padding:12px 24px;margin-bottom:8px"><div class="fill"><div class="t ell" style="font-size:24px">' + esc(c.name) + "</div></div>" + tog(sel[kind].indexOf(c.id) >= 0) + "</div>").join("") : groups[kind].map((g, i2) => '<div class="lrow" data-f data-g="' + i2 + '" style="padding:16px 24px;margin-bottom:10px"><div class="fill"><div class="t ell">' + esc(g.label) + '</div><div class="s ell">' + (isSome(kind, g) && !isOn(kind, g) ? g.ids.filter((id) => sel[kind].indexOf(id) >= 0).length + " of " : "") + g.ids.length + (g.ids.length === 1 ? " category" : " categories") + " \xB7 " + esc(g.names.join(", ")) + "</div></div>" + (g.ids.length > 1 ? '<span class="m" style="font-size:20px;margin-right:16px">OK: choose \u203A</span>' : "") + tog(isOn(kind, g), isSome(kind, g)) + "</div>").join("") || '<div class="m" style="font-size:22px">Your provider has nothing here.</div>', total = KINDS.reduce((n, k) => n + sel[k[0]].length, 0);
      root.querySelector("#pk-body").innerHTML = '<div class="chips" data-zone style="margin-bottom:18px">' + tabs + '</div><div id="pk-list" data-zone data-scroll="y" data-pad="60" style="position:absolute;left:0;top:90px;width:1060px;bottom:0;overflow:hidden;padding:8px"><div>' + rows + '</div></div><div data-zone style="position:absolute;left:1110px;right:0;top:96px"><div class="card" style="padding:26px 28px;margin-bottom:22px;font-size:22px;line-height:1.6">' + KINDS.map((k) => '<div class="row" style="justify-content:space-between"><span class="m">' + k[1] + "</span><span>" + fmtNum(sel[k[0]].length) + " categories</span></div>").join("") + '</div><button class="btn pri" data-f data-act="load" style="width:100%;justify-content:center;margin:0 0 14px">' + ic("play", 22) + (total ? "Load " + total + " categories" : "Pick at least one") + '</button><div class="row"><button class="btn" data-f data-act="selall" style="flex:1;justify-content:center">All ' + KINDS.filter((k) => k[0] === kind)[0][1] + '</button><button class="btn" data-f data-act="none" style="flex:1;justify-content:center;margin-right:0">None</button></div><p class="m" style="font-size:19px;line-height:1.5;margin-top:20px">Fewer countries load faster and use less of the TV\u2019s memory. You can change this later in Settings \u2192 Playlists.</p></div>';
      let f = focusKey && root.querySelector(focusKey);
      nav.focus(f || root.querySelector("[data-g]") || root.querySelector('[data-act="load"]'), { silent: !!f });
    }
    async function load2() {
      err2 = null, cats = null, draw();
      try {
        if (cats = await fetchCategories(pl), !root) return;
        build(), draw();
      } catch (e) {
        err2 = e.message || String(e), root && draw();
      }
    }
    function save2(all2) {
      let out = {};
      KINDS.forEach((k) => {
        let n = cats && cats[k[0]] || [];
        out[k[0]] = all2 || n.length && sel[k[0]].length === n.length ? null : sel[k[0]].slice();
      });
      let list = getPlaylists(), p = list.find((x2) => x2.id === pl.id);
      pl.cats = out, pl.source = "api", p && (p.cats = out, p.source = "api", p.url = pl.url, p.altServers = pl.altServers, savePlaylists(list)), app2.go("importing", { pl, picked: !0 }, { reset: !0 });
    }
    return {
      noSidebar: !0,
      mount(el2) {
        root = el2, el2.innerHTML = '<div class="scr"><div class="glow" style="width:1400px;height:1400px;left:300px;top:-1000px"></div><div style="position:absolute;left:120px;right:120px;top:70px"><div class="row">' + LOGO + '<div style="margin-left:24px"><h1 class="h" style="margin:0;font-size:52px;font-weight:700">Choose what to load</h1><p class="m" style="margin:6px 0 0;font-size:24px">Pick the countries you watch from \u201C' + esc(pl.name) + '\u201D.</p></div></div></div><div id="pk-body" style="position:absolute;left:120px;right:120px;top:230px;bottom:90px"></div>' + hints([["OK", "Open a country or turn on/off"], ["\u25B2", "Live TV, Movies, Series tabs"], ["BACK", "Go back"]]) + "</div>", cats ? draw() : load2();
      },
      unmount() {
        root = null;
      },
      onFocus(el2) {
        let t = el2.getAttribute("data-tab");
        t && t !== kind && (kind = t, open3 = null, draw('[data-tab="' + t + '"]'));
      },
      onSelect(el2) {
        let a = el2.getAttribute("data-act");
        if (a === "retry") return load2();
        if (a === "phone") return app2.go("phone", { replace: pl.id }, { reset: !0 });
        if (a === "edit") return app2.go("setup", { edit: pl }, { reset: !0 });
        if (a === "all") return save2(!0);
        if (a === "open") return openAnyway(app2, pl);
        let g = el2.getAttribute("data-g");
        if (g != null && groups[kind][+g].ids.length > 1)
          return open3 = +g, draw("[data-gall]");
        if (el2.hasAttribute("data-c")) {
          let id = el2.getAttribute("data-c"), i2 = sel[kind].indexOf(id);
          return i2 >= 0 ? sel[kind].splice(i2, 1) : sel[kind].push(id), draw('[data-c="' + id.replace(/"/g, "") + '"]');
        }
        if (el2.hasAttribute("data-gall")) {
          let grp = groups[kind][open3], on2 = isOn(kind, grp);
          return sel[kind] = sel[kind].filter((id) => grp.ids.indexOf(id) < 0), on2 || (sel[kind] = sel[kind].concat(grp.ids)), draw("[data-gall]");
        }
        if (g != null) {
          let grp = groups[kind][+g], on2 = isOn(kind, grp);
          return sel[kind] = sel[kind].filter((id) => grp.ids.indexOf(id) < 0), on2 || (sel[kind] = sel[kind].concat(grp.ids)), draw('[data-g="' + g + '"]');
        }
        if (a === "selall")
          return sel[kind] = (cats[kind] || []).map((c) => c.id), draw('[data-act="selall"]');
        if (a === "none")
          return sel[kind] = [], draw('[data-act="none"]');
        if (a === "load")
          return KINDS.some((k) => sel[k[0]].length) ? save2(!1) : toast("Pick at least one country or category");
      },
      onBack() {
        if (open3 != null) {
          let g = open3;
          return open3 = null, draw('[data-g="' + g + '"]'), !0;
        }
        return params2.back ? (app2.go(params2.back.name, params2.back.params || {}, { reset: !0 }), !0) : !1;
      }
    };
  }

  // src/js/screens/phone.js
  var DEFAULT_SERVER2 = "", LIFE = 900 * 1e3;
  function phoneScreen(app2, params2) {
    let photos = !!(params2 && params2.photos), root, s, timer2, dead = !1, started, busy2 = !1, seen3 = /* @__PURE__ */ new Set(), got = 0;
    function qrSvg(text) {
      let q = window.qrcode(0, "M");
      q.addData(text), q.make();
      let n = q.getModuleCount(), m = 2, d = "";
      for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) q.isDark(r, c) && (d += "M" + (c + m) + " " + (r + m) + "h1v1h-1z");
      return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + (n + m * 2) + " " + (n + m * 2) + '" width="520" height="520" shape-rendering="crispEdges"><rect width="100%" height="100%" fill="#fff"/><path d="' + d + '" fill="#07090E"/></svg>';
    }
    function fresh2(force) {
      let saved = photos && !force && ls.get("photoSess");
      s = saved ? { topic: saved.topic, key: saved.key, since: Math.floor(Date.now() / 1e3) - 120 } : newSession(), photos && ls.set("photoSess", { topic: s.topic, key: s.key }), started = Date.now();
      let link = photos ? photoLink(s) : sessionLink(s);
      seen3 = /* @__PURE__ */ new Set(), root.querySelector("#ph-qr").innerHTML = qrSvg(link), root.querySelector("#ph-code").textContent = s.topic.slice(5, 9).toUpperCase() + " " + s.topic.slice(9, 13).toUpperCase(), setStatus("Waiting for your phone\u2026");
    }
    function setStatus(t, err2) {
      let el2 = root.querySelector("#ph-status");
      el2.textContent = t, el2.style.color = err2 ? "#ff8a8a" : "";
    }
    function build(d) {
      let url, epgUrl, alt = [];
      if (d.mode === "login") {
        let user = String(d.user || "").trim(), pass = String(d.pass || "").trim(), server = cleanServer(d.server || ""), SV = presetServers();
        if (server || (server = SV[0] || DEFAULT_SERVER2), !server) throw new Error("Enter the server address");
        if (!user || !pass) throw new Error("Username and password are needed");
        url = loginUrl(server, user, pass), epgUrl = String(d.epg || "").trim() || loginEpg(server, user, pass), SV.indexOf(server) >= 0 && (alt = SV.filter((x2) => x2 !== server));
      } else if (url = String(d.url || "").trim(), epgUrl = String(d.epg || "").trim(), !/^https?:\/\/\S+/i.test(url)) throw new Error("The link must start with http:// or https://");
      let list = getPlaylists().filter((x2) => !(params2 && params2.replace && x2.id === params2.replace)), name = String(d.name || "").trim() || (list.length ? "Playlist " + (list.length + 1) : "Home"), pl = { id: hash(url + Date.now()), name, url, epgUrl, altServers: alt, added: Date.now(), from: "phone" };
      return list.push(pl), savePlaylists(list), setActivePlaylist(pl.id), pl;
    }
    async function tick() {
      if (dead || busy2) return;
      if (!photos && Date.now() - started > LIFE && fresh2(), busy2 = !0, photos) {
        let list = await pollAll(s, seen3);
        if (busy2 = !1, dead) return;
        for (let m of list)
          m.mode === "photo" && /^data:image\//.test(m.data || "") ? (await addPhoto(m.data), got++) : m.mode === "calendar" && /^(https?|webcal):\/\//i.test(m.url || "") && (settings.ssIcs = m.url, saveSettings(), ls.set("ssCal", null), toast("Calendar link saved", "check"));
        list.length && (ack(s, got + ""), started = Date.now()), got && setStatus(got === 1 ? "1 photo received. Send more, or press Done." : got + " photos received. Send more, or press Done.");
        return;
      }
      let d = await poll(s);
      if (busy2 = !1, !dead && d)
        try {
          let pl = build(d);
          ack(s, pl.name), setStatus("Received \u201C" + pl.name + "\u201D. Loading\u2026"), toast("Playlist received from your phone", "phone"), clearInterval(timer2), setTimeout(() => {
            dead || app2.go("importing", { pl }, { reset: !0 });
          }, 900);
        } catch (e) {
          setStatus(e.message, !0);
        }
    }
    return {
      noSidebar: !0,
      mount(el2) {
        root = el2, dead = !1, el2.innerHTML = '<div class="scr"><div class="glow" style="width:1400px;height:1400px;left:-500px;top:-700px"></div><div style="position:absolute;left:130px;top:70px;width:900px"><div class="row">' + LOGO + '<span class="h" style="font-size:40px;font-weight:700;margin-left:18px">Tivi</span></div>' + (photos ? '<h1 class="big" style="font-size:60px;margin:30px 0 14px">Photos and calendar<br><span style="color:var(--acc)">from your phone</span></h1><ol class="m" style="font-size:26px;line-height:1.7;padding-left:34px;margin:0 0 26px"><li>Scan the code with your phone camera.</li><li>Pick photos for the photo frame, or paste a calendar link.</li><li>Tap <b style="color:var(--fg)">Send to TV</b>. Photos are saved on this TV.</li></ol>' : '<h1 class="big" style="font-size:60px;margin:30px 0 14px">Add a playlist<br><span style="color:var(--acc)">from your phone</span></h1><ol class="m" style="font-size:26px;line-height:1.7;padding-left:34px;margin:0 0 26px"><li>Open the camera on your phone and scan the code.</li><li>Type your username and password, or paste an M3U link.</li><li>Tap <b style="color:var(--fg)">Send to TV</b>. It appears here in a few seconds.</li></ol>') + '<div class="m" style="font-size:21px;line-height:1.5;max-width:820px">Your details are encrypted on the phone. Only this TV has the key, and the code changes every time you open this screen.</div><div class="card" style="margin-top:30px;padding:22px 28px;display:inline-block"><div class="row" style="color:var(--acc)">' + ic("phone", 28) + '<span id="ph-status" style="margin-left:14px;font-size:24px;font-weight:600">Preparing\u2026</span></div></div><div class="row" style="margin-top:30px">' + (photos ? '<button class="btn pri" data-f data-act="cancel">' + ic("check", 22) + "Done</button>" : "") + '<button class="btn" data-f data-act="new">' + ic("refresh", 22) + "New code</button>" + (photos ? "" : '<button class="btn" data-f data-act="type">' + ic("edit", 22) + "Type on TV instead</button>") + (app2.stack.length && !photos ? '<button class="btn" data-f data-act="cancel">Back</button>' : "") + '</div></div><div style="position:absolute;right:170px;top:170px;text-align:center"><div id="ph-qr" style="width:560px;height:560px;padding:20px;background:#fff;border-radius:28px;box-sizing:border-box"></div><div class="m" style="font-size:22px;margin-top:22px">Code <span id="ph-code" class="h" style="color:var(--fg);letter-spacing:3px"></span></div></div></div>', nav.focus(el2.querySelector('[data-act="cancel"]') || el2.querySelector('[data-act="new"]')), loadScript("js/vendor/qrcode.min.js").then(() => {
          dead || (fresh2(), timer2 = setInterval(tick, 5e3));
        }, () => setStatus("Could not load the QR code helper", !0));
      },
      unmount() {
        dead = !0, clearInterval(timer2);
      },
      onSelect(el2) {
        let a = el2.getAttribute("data-act");
        if (a === "new" && window.qrcode && fresh2(!0), a === "type") {
          let prev = app2.stack[app2.stack.length - 2], old = params2 && params2.replace ? getPlaylists().filter((x2) => x2.id === params2.replace)[0] : null;
          prev && prev.name === "setup" ? app2.back() : app2.go("setup", old ? { edit: old } : {}, old ? { reset: !0 } : { push: app2.stack.length > 0 });
        }
        a === "cancel" && app2.back();
      },
      onBack() {
        if (app2.stack.length < 2 && params2 && params2.replace) {
          let old = getPlaylists().filter((x2) => x2.id === params2.replace)[0];
          if (old)
            return app2.go("setup", { edit: old }, { reset: !0 }), !0;
        }
        return app2.stack.length < 2;
      }
    };
  }

  // src/js/screens/photos.js
  function photosScreen(app2) {
    let root, list = [], view = -1, COLS2 = 5;
    function draw(focusSel) {
      let grid = list.map((p, i2) => '<div class="ph-t" data-f data-p="' + i2 + '"><img src="' + p.th + '"></div>').join("");
      root.querySelector("#ph-body").innerHTML = '<div class="row" data-zone style="margin-bottom:26px"><button class="btn pri" data-f data-act="add">' + ic("phone", 22) + "Add from phone</button>" + (list.length ? '<button class="btn" data-f data-act="play">' + ic("play", 22) + 'Play slideshow</button><button class="btn" data-f data-act="clear">' + ic("trash", 22) + "Remove all</button>" : "") + "</div>" + (list.length ? '<div id="ph-grid" data-zone data-scroll="y" data-pad="40" style="position:absolute;left:-10px;right:-10px;top:100px;bottom:0;overflow:hidden;padding:10px"><div class="ph-grid">' + grid + "</div></div>" : '<div class="card" style="padding:34px;font-size:24px;max-width:1000px">No photos yet. Press <b>Add from phone</b>, scan the code with your phone and pick as many photos as you like.</div>');
      let f = focusSel && root.querySelector(focusSel);
      nav.focus(f || root.querySelector("[data-p]") || root.querySelector('[data-act="add"]'));
    }
    async function load2(focusSel) {
      list = (await photoList()).slice().reverse(), root && (root.querySelector("#ph-count").textContent = list.length ? list.length + (list.length === 1 ? " photo" : " photos") + " on this TV" : "", draw(focusSel));
    }
    async function open3(i2) {
      view = (i2 + list.length) % list.length;
      let v = root.querySelector("#ph-view");
      v || (v = document.createElement("div"), v.id = "ph-view", root.appendChild(v));
      let p = list[view];
      v.innerHTML = '<div class="blur" style="background-image:url(\'' + p.th + '\')"></div><img src="' + p.th + '"><div class="ph-v-bar">' + (view + 1) + " / " + list.length + " \xB7 " + new Date(p.t).toLocaleDateString() + '</div><div style="position:absolute;left:0;right:0;bottom:40px">' + hints([["\u25C0 \u25B6", "Previous \xB7 next"], ["red", "Delete"], ["BACK", "Close"]]).replace("kbd-hints", 'kbd-hints" style="position:static;justify-content:center') + "</div>";
      let d = await photoData(p.id);
      d && view >= 0 && list[view] === p && (v.querySelector("img").src = d);
    }
    function close() {
      let v = root.querySelector("#ph-view");
      v && v.remove();
      let i2 = view;
      view = -1, draw('[data-p="' + Math.max(0, Math.min(i2, list.length - 1)) + '"]');
    }
    async function del(i2) {
      let p = list[i2];
      if (p) {
        if (await removePhoto(p.id), list.splice(i2, 1), root.querySelector("#ph-count").textContent = list.length ? list.length + (list.length === 1 ? " photo" : " photos") + " on this TV" : "", toast("Photo deleted", "trash"), view >= 0)
          return list.length ? open3(Math.min(i2, list.length - 1)) : close();
        draw('[data-p="' + Math.min(i2, list.length - 1) + '"]');
      }
    }
    return {
      sidebarKey: "settings",
      mount(el2) {
        root = el2, el2.innerHTML = '<div class="scr"><div class="main"><div class="row" style="height:62px;margin-bottom:30px"><h1 class="title">Your photos</h1><span class="sub" id="ph-count"></span></div><div id="ph-body" style="position:absolute;left:0;right:0;top:92px;bottom:80px"></div></div>' + hints([["OK", "View"], ["red", "Delete"], ["BACK", "Back"]]) + "</div>", load2();
      },
      unmount() {
        root = null;
      },
      onKey(a) {
        return view >= 0 ? a === "left" || a === "right" ? (open3(view + (a === "right" ? 1 : -1)), !0) : a === "red" ? (del(view), !0) : a === "ok" ? !0 : a !== "back" : a === "red" && nav.cur && nav.cur.hasAttribute("data-p") ? (del(+nav.cur.getAttribute("data-p")), !0) : !1;
      },
      async onSelect(el2) {
        let i2 = el2.getAttribute("data-p");
        if (i2 != null) return open3(+i2);
        let a = el2.getAttribute("data-act");
        if (a === "add") return app2.go("phone", { photos: !0 }, { push: !0 });
        if (a === "play") return showScreensaver({ style: "photos" });
        if (a === "clear")
          return await confirm("Remove all photos?", "They are deleted from this TV.") ? (await clearPhotos(), load2()) : void 0;
      },
      onBack() {
        return view >= 0 ? (close(), !0) : !1;
      },
      onResume() {
        load2();
      }
    };
  }

  // src/js/touch.js
  function isTouch() {
    try {
      return "ontouchstart" in window && window.matchMedia("(pointer: coarse)").matches;
    } catch (e) {
      return !1;
    }
  }
  function initTouch() {
    if (!isTouch()) return;
    document.body.classList.add("touch");
    let STEP = Math.max(40, Math.round(window.innerWidth / 20)), sx = 0, sy = 0, lx = 0, ly = 0, axis = "", moved = !1, holdT = 0, held = !1, kill = 0, key = (code) => {
      window.tiviKey && window.tiviKey(code, !1);
    }, playing2 = () => player.mode === "live" || player.mode === "vod";
    document.addEventListener("touchstart", (e) => {
      if (e.touches.length !== 1) return;
      let t = e.touches[0];
      sx = lx = t.clientX, sy = ly = t.clientY, axis = "", moved = !1, held = !1, clearTimeout(holdT), holdT = setTimeout(() => {
        if (!moved) {
          if (held = !0, navigator.vibrate) try {
            navigator.vibrate(15);
          } catch (er) {
          }
          window.tiviMenu && window.tiviMenu();
        }
      }, 650);
    }, { passive: !0 }), document.addEventListener("touchmove", (e) => {
      if (e.touches.length !== 1) return;
      let t = e.touches[0], dx = t.clientX - sx, dy = t.clientY - sy;
      if (!axis && Math.abs(dx) + Math.abs(dy) > 12 && (axis = Math.abs(dy) >= Math.abs(dx) ? "y" : "x", moved = !0, clearTimeout(holdT)), !!axis)
        if (e.cancelable && e.preventDefault(), axis === "y") {
          for (; t.clientY - ly <= -STEP; )
            ly -= STEP, nav.handle("down");
          for (; t.clientY - ly >= STEP; )
            ly += STEP, nav.handle("up");
        } else {
          for (; t.clientX - lx <= -STEP; )
            lx -= STEP, nav.handle("right");
          for (; t.clientX - lx >= STEP; )
            lx += STEP, nav.handle("left");
        }
    }, { passive: !1 }), document.addEventListener("touchend", (e) => {
      if (clearTimeout(holdT), moved || held) {
        kill = Date.now();
        return;
      }
      let el2 = e.target;
      playing2() && !(el2.closest && el2.closest("[data-f],.touch-btn,#modal")) && (kill = Date.now(), nav.handle("enter"));
    }, { passive: !0 }), document.addEventListener("click", (e) => {
      Date.now() - kill < 450 && (e.stopPropagation(), e.preventDefault());
    }, !0);
    let mk = (cls, label, svg, fn) => {
      let b = document.createElement("button");
      b.className = "touch-btn " + cls, b.setAttribute("aria-label", label), b.innerHTML = svg, b.addEventListener("click", (e) => {
        e.stopPropagation(), e.preventDefault(), fn();
      }), document.body.appendChild(b);
    };
    mk("tb-back", "Back", '<svg viewBox="0 0 24 24" width="22" height="22"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>', () => key(10009)), mk("tb-col", "Colour buttons", '<svg viewBox="0 0 24 24" width="24" height="24"><circle cx="7" cy="7" r="3.2" fill="#FF5A5A"/><circle cx="17" cy="7" r="3.2" fill="#4CD07D"/><circle cx="7" cy="17" r="3.2" fill="#FFD24A"/><circle cx="17" cy="17" r="3.2" fill="#4FA3FF"/></svg>', () => {
      window.tiviMenu && window.tiviMenu();
    });
  }

  // src/js/app.js
  var FACTORY = {
    setup: setupScreen,
    importing: importingScreen,
    pick: pickScreen,
    phone: phoneScreen,
    photos: photosScreen,
    home: homeScreen,
    live: liveScreen,
    folders: foldersScreen,
    guide: guideScreen,
    movies: (a, p) => vodScreen(a, Object.assign({ kind: "movies" }, p)),
    series: (a, p) => vodScreen(a, Object.assign({ kind: "series" }, p)),
    movie: movieScreen,
    show: showScreen,
    search: searchScreen,
    settings: settingsScreen,
    media: mediaScreen,
    profiles: profilesScreen
  }, MENU = [["home", "home", "Home"], ["live", "live", "Live TV"], ["guide", "guide", "TV Guide"], ["movies", "movies", "Movies"], ["series", "series", "Series"], ["media", "folder", "My media"], ["search", "search", "Search"], ["settings", "settings", "Settings"]], app = {
    stack: [],
    // [{name, screen}]
    get screen() {
      let t = this.stack[this.stack.length - 1];
      return t && t.screen;
    },
    menuItems() {
      let S = settings.sections, d = cat.data;
      return MENU.filter((m) => m[0] === "home" ? S.home !== !1 : m[0] === "live" ? S.live && (!d || d.live.length) : m[0] === "guide" ? S.guide && S.live !== !1 && (!d || d.live.length) : m[0] === "movies" ? S.movies && (!d || d.movies.length) : m[0] === "series" ? S.series && (!d || d.series.length) : m[0] === "media" ? S.media !== !1 : !0);
    },
    drawSidebar() {
      let s = this.screen, sb = $("#sidebar");
      if (!s || s.noSidebar) {
        sb.style.display = "none";
        return;
      }
      sb.style.display = "";
      let active = s.sidebarKey, pl = activePlaylist();
      sb.innerHTML = LOGO + this.menuItems().map((m) => '<div class="nav-i' + (m[0] === active ? " active" : "") + '" data-f data-nav="' + m[0] + '">' + ic(m[1], 32) + "<span>" + m[2] + "</span></div>").join("") + '<div class="spacer"></div>' + (state.profiles ? '<div class="avatar' + (active === "profiles" ? " active" : "") + '" data-f data-nav="profiles" title="Profiles" style="background:' + activeProfile().color + ';color:#1A1205">' + esc(activeProfile().name.charAt(0).toUpperCase()) + "</div>" : "");
    },
    // name, params, {push, reset}
    go(name, params2, o) {
      if (o = o || {}, name === "show" && params2 && needsEpisodes(params2.item)) {
        let spin2 = $("#spin");
        spin2.classList.add("on"), ensureEpisodes(params2.item).then(
          () => {
            spin2.classList.remove("on"), this.go(name, params2, o);
          },
          (e) => {
            spin2.classList.remove("on"), toast("Could not load the episodes: " + e.message);
          }
        );
        return;
      }
      (player.mode === "live" || player.mode === "vod") && player.close(!0);
      let cur2 = this.stack[this.stack.length - 1];
      cur2 && cur2.screen.unmount && cur2.screen.unmount();
      let screen2 = FACTORY[name](this, params2 || {});
      o.push || (this.stack = []), this.stack.push({ name, screen: screen2, params: params2 }), this.mount();
    },
    mount() {
      let s = this.screen, boot2 = document.getElementById("boot");
      boot2 && !boot2.classList.contains("gone") && (boot2.classList.add("gone"), setTimeout(() => boot2.parentNode && boot2.parentNode.removeChild(boot2), 500)), this.started || (this.started = !0, startUpdates(() => player.mode === "live" || player.mode === "vod")), this.drawSidebar();
      let el2 = $("#screen");
      if (el2.innerHTML = "", nav.cur = null, s.mount(el2), !nav.cur || !document.body.contains(nav.cur)) {
        let f = nav.first(el2) || nav.first($("#sidebar"));
        f && nav.focus(f);
      }
    },
    back() {
      if (this.stack.length < 2) return !1;
      let top = this.stack.pop();
      return top.screen.unmount && top.screen.unmount(), this.mount(), !0;
    },
    // Re-draw the current screen (after playback, so progress bars update).
    refresh() {
      let s = this.screen;
      s && (s.unmount && s.unmount(), this.mount());
    },
    async reload() {
      player.close(!0);
      let pl = activePlaylist();
      if (!pl) return this.go("setup", {}, { reset: !0 });
      if (!await openPlaylist(pl)) return this.go("importing", { pl }, { reset: !0 });
      this.goStart();
    },
    goStart() {
      let ss = settings.startScreen, S = settings.sections, has = (k) => this.menuItems().some((m) => m[0] === k), r = resumeTarget();
      if (r && has(r.screen)) return this.go(r.screen, { focusId: r.id }, { reset: !0 });
      if (ss === "lastChannel" && S.live) {
        let ch = cat.byId[state.lastChannel] || channelsIn(liveGroupsVisible()[0])[0];
        if (this.go("live", {}, { reset: !0 }), ch && player.mode === "live" && player.fastBoot) {
          player.fastBoot = !0, player.playLive(ch, channelsIn(ALL).indexOf(ch) >= 0 ? channelsIn(ALL) : [ch], () => this.refresh());
          return;
        }
        ch && setTimeout(() => {
          document.hidden || player.mode === "live" && player.cur === ch || player.playLive(ch, channelsIn(ALL).indexOf(ch) >= 0 ? channelsIn(ALL) : [ch], () => this.refresh());
        }, 1200);
        return;
      }
      if (ss !== "home" && has(ss)) return this.go(ss, {}, { reset: !0 });
      this.go(this.homeName(), {}, { reset: !0 });
    },
    // The first screen in the menu: Home, or the first section shown when Home is hidden.
    homeName() {
      let m = this.menuItems().filter((x2) => x2[0] !== "search" && x2[0] !== "settings");
      return m.length ? m[0][0] : "settings";
    },
    // nav handler for the main layer
    handler() {
      let self = this;
      return {
        onKey(a, e) {
          let s = self.screen;
          if (s && s.onKey && s.onKey(a, e)) return !0;
          if (a === "red") {
            let c = nav.cur, id = c && $("#screen").contains(c) ? c.getAttribute("data-fav") || (s && s.favItem ? s.favItem() : null) : null;
            if (id)
              return toggleVodFav(id), s && s.onFavChange && s.onFavChange(id), !0;
          }
          return !1;
        },
        onSelect(el2) {
          let n = el2.getAttribute("data-nav");
          if (n) {
            if (self.stack.length === 1 && self.stack[0].name === n) {
              let f = nav.first($("#screen"));
              f && nav.focus(f);
              return;
            }
            return self.go(n);
          }
          let s = self.screen;
          s && s.onSelect && s.onSelect(el2);
        },
        onFocus(el2) {
          let s = self.screen;
          s && s.onFocus && !$("#sidebar").contains(el2) && s.onFocus(el2);
        },
        onRawKey(e) {
          let s = self.screen;
          return s && s.onRawKey ? s.onRawKey(e) : !1;
        },
        async onBack() {
          let s = self.screen, sb = $("#sidebar");
          if (sb.contains(nav.cur))
            return self.stack.length > 1 ? self.back() : self.exit();
          if (s && s.onBack && await s.onBack() || self.back()) return;
          if (s && s.noSidebar) return self.exit();
          let act = sb.querySelector(".nav-i.active") || nav.first(sb);
          act && nav.focus(act);
        }
      };
    },
    async exit() {
      if (await dialog({ title: "Exit Tivi?", buttons: [{ label: "Exit", value: !0, pri: !0 }, { label: "Stay", value: !1 }], focus: 1 })) {
        player.close(!0);
        try {
          if (window.TiviNative && window.TiviNative.exit) return window.TiviNative.exit();
          if (window.tiviDesktop) return window.close();
          tizen.application.getCurrentApplication().exit();
        } catch (e) {
          toast("Close the browser tab to exit");
        }
      }
    }
  };
  function checkReminders() {
    let now = Date.now(), due = state.reminders.filter((r2) => r2.start - now < 6e4);
    if (!due.length) return;
    state.reminders = state.reminders.filter((r2) => r2.start - now >= 6e4), saveState(), due.forEach((r2) => rescheduled(r2));
    let r = due[due.length - 1];
    if (now - r.start > 30 * 6e4) return;
    let ch = cat.byId[r.ch];
    ch && dialog({ title: r.title, text: (r.start > now ? "Starts at " + hhmm(r.start) : "Started at " + hhmm(r.start)) + " on " + r.chName + ".", buttons: [{ label: "Watch now", value: !0, pri: !0, icon: "play" }, { label: "Dismiss", value: !1 }] }).then((v) => {
      v && player.playLive(ch, channelsIn(ALL), () => app.refresh());
    });
  }
  async function maybeRefresh() {
    let pl = activePlaylist();
    if (!pl) return;
    let h = settings.autoRefreshHours;
    if (h && Date.now() - (pl.updated || 0) >= h * 36e5) {
      try {
        await refreshPlaylist(pl), toast("Playlist updated", "refresh");
        let n = app.stack[app.stack.length - 1];
        n && (n.name === "home" || n.name === "movies" || n.name === "series") && !player.mode && app.refresh();
      } catch (e) {
        console.warn("background refresh failed", e);
      }
      return;
    }
    let eh = settings.epgRefreshHours;
    if (eh && pl.epgUrl && Date.now() - (pl.epgUpdated || 0) >= eh * 36e5 - 2 * 36e5)
      try {
        await refreshEpg(pl);
      } catch (e) {
        console.warn("guide refresh failed", e);
      }
  }
  async function checkSubscription() {
    let pl = activePlaylist();
    if (!pl || !hasAccount(pl)) return;
    let a = pl.account;
    if (!a || Date.now() - (a.checked || 0) > 12 * 36e5)
      try {
        a = await checkAccount(pl);
      } catch (e) {
        return console.warn("account check failed", e);
      }
    let d = daysLeft(a), today2 = (/* @__PURE__ */ new Date()).toDateString();
    d != null && d <= 7 && ls.get("expWarned") !== today2 && (ls.set("expWarned", today2), toast(d <= 0 ? "Your subscription has ended. Renew it with your provider." : "Your subscription ends in " + d + (d === 1 ? " day" : " days") + ", on " + dayLabel(a.exp), "bell", 9e3));
  }
  var clockSig = "";
  function drawClock(force) {
    let c = $("#clock");
    c || (c = document.createElement("div"), c.id = "clock", $("#root").appendChild(c));
    let watching = $("#app").classList.contains("hidden"), show = settings.clockShow === "always" || settings.clockShow === "watching" && watching, now = Date.now(), sig = [show, watching, settings.clockPos, settings.clockStyle, hhmm(now)].join("|");
    sig === clockSig && !force || (clockSig = sig, c.className = "clk-" + settings.clockStyle + " clk-" + settings.clockPos + (watching ? " clk-w" : "") + (show ? " on" : ""), c.innerHTML = "<b>" + hhmm(now) + "</b>" + (settings.clockStyle === "pill" || settings.clockStyle === "big" ? "<span>" + dayLabel(now) + "</span>" : ""));
  }
  setInterval(drawClock, 1500);
  var styleShim = !1;
  function applyStyle(el2) {
    let v = el2.getAttribute("style");
    v == null || el2.__ls === v || (el2.style.cssText = v, el2.__ls = el2.getAttribute("style"));
  }
  function enableStyleShim() {
    styleShim || (styleShim = !0, Array.prototype.forEach.call(document.querySelectorAll("[style]"), applyStyle), new MutationObserver((list) => {
      list.forEach((m) => {
        if (m.type === "attributes") return applyStyle(m.target);
        Array.prototype.forEach.call(m.addedNodes, (n) => {
          n.nodeType === 1 && (n.hasAttribute("style") && applyStyle(n), Array.prototype.forEach.call(n.querySelectorAll("[style]"), applyStyle));
        });
      });
    }).observe(document.body, { childList: !0, subtree: !0, attributes: !0, attributeFilter: ["style"] }));
  }
  document.addEventListener("securitypolicyviolation", (e) => {
    String(e.violatedDirective || e.effectiveDirective || "").indexOf("style-src") === 0 && enableStyleShim();
  });
  var COLS = [["red", "Red"], ["green", "Green"], ["yellow", "Yellow"], ["blue", "Blue"]], menuOpen = !1;
  window.tiviMenu = async function() {
    if (menuOpen || $("#modal").classList.contains("on")) return;
    let items = [];
    if (player.mode === "live") items = [["red", "Favourites"], ["green", "Options"], ["yellow", "Audio"], ["blue", "Subtitles"]];
    else if (player.mode === "vod") items = [["green", "Options"], ["yellow", "Audio"], ["blue", "Subtitles"]];
    else {
      let seen3 = {};
      Array.prototype.forEach.call(document.querySelectorAll("#screen .kh[data-key]"), (el2) => {
        let k = el2.getAttribute("data-key");
        !seen3[k] && el2.offsetParent !== null && (seen3[k] = 1, items.push([k, el2.textContent]));
      }), items.sort((a, b) => COLS.findIndex((c) => c[0] === a[0]) - COLS.findIndex((c) => c[0] === b[0]));
    }
    if (!items.length) return toast("No extra options on this screen");
    menuOpen = !0;
    let v = await dialog({ title: "Options", options: items.map((it) => ({ label: it[1], sub: COLS.find((c) => c[0] === it[0])[1] + " button", value: it[0] })) });
    menuOpen = !1, v && nav.handle(v);
  };
  function fit() {
    if (isTizen) return;
    document.body.classList.add("browser");
    let r = $("#root"), s = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
    r.style.transform = "translate(" + (window.innerWidth - 1920 * s) / 2 + "px," + (window.innerHeight - 1080 * s) / 2 + "px) scale(" + s + ")";
  }
  function applyTextSize() {
    document.body.classList.remove("txt-l", "txt-xl"), (settings.textSize === "l" || settings.textSize === "xl") && document.body.classList.add("txt-" + settings.textSize), document.body.classList.toggle("vod-full", settings.vodFx === "full"), document.body.classList.toggle("vod-still", settings.vodFx === "off");
  }
  async function boot() {
    initLang(settings.lang);
    try {
      isTouch() && Math.min(screen.width, screen.height) < 700 && !("textSize" in (ls.get("settings", {}) || {})) && (settings.textSize = "xl");
    } catch (e) {
    }
    if (applyTextSize(), registerTizenKeys(), nav.init(), initTouch(), fit(), window.addEventListener("resize", fit), !isTizen && location.protocol.indexOf("http") === 0)
      try {
        await loadScript("dev-config.js");
      } catch (e) {
      }
    document.addEventListener("paste", (e) => {
      let t = (e.clipboardData || window.clipboardData).getData("text"), s = app.screen;
      t && s && s.onPaste && s.onPaste(t);
    }), document.addEventListener("visibilitychange", () => {
      document.hidden ? (player.saveProgress(), saveState(!0), player.suspend(), parkMedia()) : (unparkMedia(), player.resume());
    });
    let leave = () => {
      try {
        player.saveProgress(), player.suspend();
      } catch (e) {
      }
      releaseAll();
    };
    window.addEventListener("pagehide", leave), window.addEventListener("beforeunload", leave), nav.pushLayer($("#app"), app.handler()), initScreensaver(() => player.mode === "live" || player.mode === "vod" ? !0 : (player.mode === "preview" && player.stopPreview(), !1)), window.lumina = { app, nav, player, cat, drawClock, applyTextSize, settings, checkNewEpisodes, refreshEpg, get state() {
      return state;
    } }, setTimeout(checkSubscription, 5e3), setInterval(checkSubscription, 30 * 6e4), startNewEpisodeChecks(), startSports((m) => {
      if (document.getElementById("modal").classList.contains("on")) return;
      let ch = m.chans[0];
      dialog({ cls: "corner", timeout: 25e3, title: m.title, text: "Starting now on " + ch.name + (m.chans.length > 1 ? " (and " + (m.chans.length - 1) + " more)" : "") + ".", buttons: [{ label: "Watch", value: !0, pri: !0, icon: "play" }, { label: "Not now", value: !1 }] }).then((v) => {
        v && player.playLive(ch, channelsIn(ALL), () => app.refresh());
      });
    }), startRemote((m) => {
      if (m.mode === "text" && m.v && window.tiviTextIn) return window.tiviTextIn(m.v);
      if (m.mode === "text" && m.v)
        (player.mode === "live" || player.mode === "vod") && player.close(), setSearchQuery(m.v), app.go("search", {}, { reset: !0 });
      else if (m.mode === "play" && /^https?:\/\//i.test(m.url || "")) {
        let ch = { id: "phone-link", name: m.name || "From your phone", url: m.url, group: "From phone", logo: "" };
        /\.(mp4|mkv|avi|mov)(\?|$)/i.test(m.url) ? player.playVod({ kind: "movie", item: { id: "phone-link", name: ch.name, url: m.url } }, () => app.refresh()) : player.playLive(ch, [ch], () => app.refresh());
      }
    }), startFleet((o) => {
      let top = app.stack[app.stack.length - 1], here = top && top.name, playing2 = player.mode === "live" || player.mode === "vod";
      if (o.hadNone && o.added.length)
        return fast(!1), toast("Your playlist has arrived", "check", 4e3), app.go("importing", { pl: activePlaylist() }, { reset: !0 });
      if (o.activeRemoved) {
        playing2 && player.close();
        let pl2 = activePlaylist();
        return toast(pl2 ? "That playlist was removed. Switching to " + pl2.name + "." : "That playlist was removed.", "info", 5e3), pl2 ? app.go("importing", { pl: pl2 }, { reset: !0 }) : app.go("setup", {}, { reset: !0 });
      }
      if (o.activeChanged && ls.set("fleetPending", 1), ls.get("fleetPending", 0) && !playing2 && here !== "importing" && activePlaylist())
        return ls.del("fleetPending"), toast("Your playlist was updated", "refresh", 4e3), app.go("importing", { pl: activePlaylist() }, { reset: !0 });
      o.added.length && toast("New playlist: " + o.added[0].name + ". Find it in Settings \u2192 Playlists.", "plus", 6e3);
    }), setInterval(checkReminders, 2e4);
    let pl = activePlaylist();
    if (!pl) return app.go("setup", {}, { reset: !0 });
    let snap = null;
    try {
      snap = JSON.parse(localStorage.getItem("lumina.lastCh." + pl.id) || "null");
    } catch (e) {
    }
    if (settings.startScreen === "lastChannel" && settings.sections.live && snap && snap.url && !lastWasVod() && setTimeout(() => {
      document.hidden || player.mode || (player.fastBoot = !0, player.playLive(snap, [snap], () => app.refresh()));
    }, 700), !await openPlaylist(pl)) return app.go("importing", { pl }, { reset: !0 });
    state.profiles && state.profiles.length > 1 && settings.startScreen !== "lastChannel" && settings.startScreen !== "live" && settings.startScreen !== "guide" ? app.go("profiles", { next: "start" }, { reset: !0 }) : app.goStart(), setTimeout(maybeRefresh, 8e3);
  }
  boot();
})();
