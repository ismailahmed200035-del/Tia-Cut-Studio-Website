(() => {
  // src/hourglass.js
  function hourglass(box, { still: still2, frame: turner = box } = {}) {
    const W = 57, H = 105, S2 = 4, cx = (W - 1) / 2, cy = (H - 1) / 2, half = (y) => {
      const d = Math.abs(y - cy) / cy;
      const e = Math.max(0, Math.min(1, (d - 0.012) / 0.6)), s = 0.7 * e + 0.3 * e * e * (3 - 2 * e);
      return 0.9 + 25.6 * s * (d > 0.86 ? Math.sqrt(1 - Math.pow((d - 0.86) / 0.2, 2)) : 1);
    };
    const inside = new Uint8Array(W * H), sand = new Uint8Array(W * H), at = (x, y) => y * W + x;
    for (let y = 1; y < H - 1; y++) for (let x = 0; x < W; x++) if (Math.abs(x - cx) <= half(y)) inside[at(x, y)] = 1;
    const DIR = Array.from({ length: 8 }, (_, i) => [Math.round(Math.cos(i * Math.PI / 4)), Math.round(Math.sin(i * Math.PI / 4))]), cells = [];
    for (let i = 0; i < W * H; i++) if (inside[i]) cells.push(i);
    const order2 = DIR.map(([dx, dy]) => cells.slice().sort((a, b) => b % W * dx + (b / W | 0) * dy - (a % W * dx + (a / W | 0) * dy)));
    let total = 0;
    {
      const want = Math.round(cells.length * 0.3);
      for (let y = cy | 0; y > 0 && total < want; y--) for (let x = 0; x < W && total < want; x++) if (inside[at(x, y)]) {
        sand[at(x, y)] = 1 + (x * 7 + y * 13 + x * y % 5) % 4;
        total++;
      }
    }
    let angle = 0, target = 0, frame = 0, seen2 = true, quiet = 0, last2 = 0, owed = 0;
    const free = (i) => inside[i] && !sand[i];
    function step() {
      frame++;
      const a = Math.PI / 2 - angle, g = (Math.round(a / (Math.PI / 4)) % 8 + 8) % 8, L2 = order2[g], [dx, dy] = DIR[g], [ax, ay] = DIR[(g + 1) % 8], [bx, by] = DIR[(g + 7) % 8];
      let moved = 0;
      for (let n = 0; n < L2.length; n++) {
        const i = L2[n];
        if (!sand[i]) continue;
        const x = i % W, y = i / W | 0;
        if (y === cy && frame % 2) continue;
        let j = i + dx + dy * W;
        if (!free(j)) {
          const l = x + y + frame & 1;
          j = l ? i + ax + ay * W : i + bx + by * W;
          if (!free(j)) j = l ? i + bx + by * W : i + ax + ay * W;
          if (!free(j)) continue;
        }
        sand[j] = sand[i];
        sand[i] = 0;
        moved++;
      }
      return moved;
    }
    const upper = () => {
      const up = Math.cos(angle) > 0;
      let n = 0;
      for (const i of cells) if (sand[i] && (i / W | 0) < cy === up) n++;
      return n / total;
    };
    const cv = document.createElement("canvas");
    cv.width = W * S2;
    cv.height = H * S2;
    const c = cv.getContext("2d"), COL = ["", "#ffd98a", "#ffc65c", "#f7ab3c", "#ffe7b0"];
    box.append(cv);
    const outline = (q, g = 0) => {
      q.beginPath();
      for (let y = 1; y < H - 1; y++) q.lineTo((cx + 0.5 + half(y) + g) * S2, (y + 0.5) * S2);
      for (let y = H - 2; y > 0; y--) q.lineTo((cx + 0.5 - half(y) - g) * S2, (y + 0.5) * S2);
      q.closePath();
    };
    const glass2 = document.createElement("canvas");
    glass2.width = cv.width;
    glass2.height = cv.height;
    {
      const q = glass2.getContext("2d");
      outline(q, 1.1);
      q.lineJoin = "round";
      q.strokeStyle = "rgba(214,196,255,.9)";
      q.lineWidth = 2.4;
      q.stroke();
      outline(q, 0.6);
      q.save();
      q.clip();
      const g = q.createLinearGradient(0, 0, cv.width, 0);
      g.addColorStop(0, "rgba(190,160,255,.34)");
      g.addColorStop(0.16, "rgba(190,160,255,.05)");
      g.addColorStop(0.84, "rgba(120,70,255,.05)");
      g.addColorStop(1, "rgba(120,70,255,.4)");
      q.fillStyle = g;
      q.fillRect(0, 0, cv.width, cv.height);
      q.lineCap = "round";
      q.strokeStyle = "rgba(255,255,255,.55)";
      q.lineWidth = 5;
      for (const [a, b] of [[12, 34], [72, 92]]) {
        q.beginPath();
        for (let y = a; y < b; y++) q.lineTo((cx + 0.5 - half(y) + 4.4) * S2, y * S2);
        q.stroke();
      }
      q.restore();
    }
    function draw() {
      c.clearRect(0, 0, cv.width, cv.height);
      outline(c, 0.6);
      c.fillStyle = "rgba(30,16,66,.5)";
      c.fill();
      for (const i of cells) if (sand[i]) {
        c.fillStyle = COL[sand[i]];
        c.fillRect(i % W * S2, (i / W | 0) * S2, S2, S2);
      }
      c.drawImage(glass2, 0, 0);
    }
    const show = () => {
      turner.style.transform = `rotate(${angle}rad)`;
    };
    const flip = () => {
      target += Math.PI;
      quiet = 0;
      if (still2) {
        angle = target;
        show();
        for (let i = 0; i < 700; i++) step();
        draw();
      }
    };
    function tick2(now) {
      requestAnimationFrame(tick2);
      const dt = Math.min(0.1, (now - last2) / 1e3 || 0);
      last2 = now;
      if (!seen2) return;
      if (angle !== target) {
        const d = target - angle;
        angle += Math.min(d, Math.max(0.02, Math.min(d * 5, 4.4) * dt));
        if (target - angle < 4e-3) {
          angle = target % (2 * Math.PI);
          target = angle;
        }
        show();
      }
      owed = Math.min(4, owed + dt * 60);
      let moved = 0;
      while (owed >= 1) {
        owed--;
        moved += step();
      }
      draw();
      if (target === angle && !moved) {
        quiet += dt;
        if (quiet > 1.6) flip();
      } else quiet = 0;
    }
    for (let i = 0; i < (still2 ? 700 : 90); i++) step();
    draw();
    if (!still2) {
      new IntersectionObserver((e) => seen2 = e[e.length - 1].isIntersecting).observe(box);
      requestAnimationFrame(tick2);
    }
    return { flip, upper, total: () => {
      let n = 0;
      for (const i of cells) if (sand[i]) n++;
      return [n, total];
    }, run: (n) => {
      let m = 0;
      for (let i = 0; i < n; i++) m = step();
      return m;
    } };
  }

  // src/app.js
  var { F, viral, glass, vfx, ICONS } = window.TiaText;
  var part = {};
  var need = (file, name) => part[name] = part[name] || new Promise((ok, no) => {
    const s = document.createElement("script");
    s.src = file;
    s.onload = () => ok(window[name]);
    s.onerror = no;
    document.head.append(s);
  });
  var S = window.SITE;
  {
    const e = window.EDITS || {};
    for (const k in e) if (k === "text" || k === "sales") Object.assign(S[k], e[k]);
    else S[k] = e[k];
  }
  var X = S.text;
  var $ = (s) => document.querySelector(s);
  var $$ = (s) => [...document.querySelectorAll(s)];
  var still = matchMedia("(prefers-reduced-motion:reduce)").matches;
  var keep = { get(k, d) {
    try {
      return JSON.parse(localStorage.getItem("tia." + k)) ?? d;
    } catch {
      return d;
    }
  }, set(k, v) {
    try {
      localStorage.setItem("tia." + k, JSON.stringify(v));
    } catch {
    }
  } };
  var L = keep.get("lang", "ar") === "en" ? 1 : 0;
  var T = (k) => X[k][L].replace(/\*/g, "");
  var tr = (a) => a[L];
  var el = (tag, o = {}, ...kids) => {
    const e = document.createElement(tag);
    for (const k in o) k in e && k !== "list" ? e[k] = o[k] : e.setAttribute(k, o[k]);
    e.append(...kids.filter((x) => x != null));
    return e;
  };
  var NS = "http://www.w3.org/2000/svg";
  var svg = (n) => {
    const s = document.createElementNS(NS, "svg");
    Object.entries({ viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": 1.9, "stroke-linecap": "round", "stroke-linejoin": "round", "aria-hidden": "true" }).forEach((a) => s.setAttribute(...a));
    (ICONS[n] || []).forEach(([t, a]) => {
      const p = document.createElementNS(NS, t);
      Object.entries(a).forEach((x) => p.setAttribute(...x));
      s.append(p);
    });
    return s;
  };
  var rich = (e, s) => e.replaceChildren(...s.split("*").map((x, i) => i % 2 ? el("em", {}, x) : x));
  var defs = (g) => Object.fromEntries(g.params.map((d) => [d.k, Array.isArray(d.def) ? d.def.slice() : d.def]));
  var pressed = (box, v) => [...box.children].forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.v === v)));
  var picker = (box, items, get, set) => {
    box.replaceChildren(...items.map(([v, n]) => {
      const b = el("button", { type: "button", onclick: () => {
        set(v);
        pressed(box, v);
      } }, n);
      b.dataset.v = v;
      return b;
    }));
    pressed(box, get());
  };
  var stages = {};
  var seen = new IntersectionObserver((es) => es.forEach((e) => {
    const s = Object.values(stages).find((x) => x.c === e.target);
    if (s) {
      s.vis = e.isIntersecting;
      if (s.vis && s.enter) {
        const f = s.enter;
        s.enter = null;
        f();
      }
      s.dirty = true;
    }
  }), { rootMargin: "200px 0px" });
  function stage(name, c, draw, D) {
    const s = stages[name] = { c, x: c.getContext("2d"), draw, D, t: still ? 1.6 : 0, on: !still, dirty: true };
    const b = $(`.pp[data-for=${name}]`);
    if (b) {
      const show = () => {
        b.replaceChildren(svg(s.on ? "pause" : "play"));
        b.setAttribute("aria-label", T(s.on ? "pause" : "play"));
      };
      b.onclick = () => {
        s.on = !s.on;
        show();
      };
      s.label = show;
      show();
    }
    seen.observe(c);
    return s;
  }
  var last = 0;
  function tick(now) {
    const dt = Math.min(0.06, (now - last) / 1e3);
    last = now;
    for (const k in stages) {
      const s = stages[k];
      if (!s.vis || !(s.on || s.dirty)) continue;
      if (s.on) s.t = (s.t + dt) % s.D;
      s.dirty = false;
      try {
        s.draw(s.x, s.t, s.c.width, s.c.height);
      } catch (e) {
        console.error(k, e);
        s.on = false;
      }
    }
    requestAnimationFrame(tick);
  }
  var again = (k, t = 0) => {
    const s = stages[k];
    if (s) {
      s.t = s.on ? t : 1.6;
      s.dirty = true;
    }
  };
  var back = (c, w, h) => {
    c.fillStyle = F.rg(c, w * 0.5, h * 0.46, w * 0.62, "#4a21b4", "#2a1268", "#170b38");
    c.fillRect(0, 0, w, h);
  };
  var HERO = ["amber", "fire", "script", "tubes", "mirror", "plate", "stamp", "synth", "bulbs", "liquid", "comic", "frozen", "medal", "holo", "ornament", "editor", "glitter", "board"];
  var hero = { id: "amber", p: defs(viral), store: {} };
  var nameOf = (g, id) => tr(g.templates.find((t) => t.id === id).name);
  function heroPick(id) {
    hero.id = id;
    hero.p = defs(viral);
    globalThis.TIA_LANG = L ? "en" : "ar";
    viral.onPick(id, hero.p);
    hero.store = {};
    heroText();
  }
  function heroText() {
    const n = Object.keys(viral.partsFor(hero.id)).length - 1, a = $("#w1").value.trim() || T("v_word"), b = $("#w2").value.trim();
    if (n > 1) {
      hero.p.t1 = b;
      hero.p.t2 = a;
    } else hero.p.t1 = a;
    $("#w2").parentElement.style.opacity = n > 1 ? 1 : 0.45;
    $("#w2").disabled = n < 2;
    hero.store = {};
    const fam = [hero.p.f1, hero.p.f2].filter(Boolean);
    Promise.all(fam.map((f) => F.ensureFont(f, a + b))).then(() => stages.text.dirty = true);
    if (!stages.text.on) stages.text.dirty = true;
  }
  stage("text", $("#cv_text"), (c, t, w, h) => {
    back(c, w, h);
    viral.draw({ ctx: c, w, h, D: 4.2, u: h / 1080, store: hero.store, m: {}, lang: L ? "en" : "ar" }, t, hero.p, hero.id);
  }, 4.2);
  $("#w1").oninput = $("#w2").oninput = () => {
    heroText();
    if (stages.text.t > 3.4 || stages.text.t < 0.9) stages.text.t = 1.2;
  };
  var G = { glass: { g: glass, ids: ["notify", "price", "ringstat", "lens", "rating", "timer", "person", "bento", "drop", "hexa"], text: {} }, msg: { ids: ["stack", "close", "tilt", "chat", "phone", "storm", "react", "drum"], text: {} }, car: { ids: ["belt", "halo", "ferris", "string", "gallery", "swarm", "phones", "balloons", "book", "road"], text: {} } };
  var EN = { notify: "New message\nA special offer for you", price: "Yearly plan\nwas 120\nOrder now", ringstat: "Happy clients", lens: "", rating: "Great, fast service", timer: "Offer ends", person: "Sara Ahmed\nDesigner and editor", bento: "Strong\nFaster than before\nWeekly growth", drop: "Glass text", hexa: "Glass text", stack: "Omar: Send me the file please\nSara: Did you see the video?\nMail: One new message", close: "Omar: You need to see this\nSara: Open the app now", tilt: "Send the final design\n> Done, on its way\nBest work so far\n> Trust the process", chat: "I need to tell you something\n> What?\nPromise you won't be mad\n> Just say it", phone: "I need to tell you something\n> What?\nWe got the project!\n> Amazing", storm: "Omar: Where are you?\nSara: Call me\nMail: New order", react: "Finally posted it\n> A million views!", drum: "Omar: Hello\nSara: Ready?\nMail: New order" };
  var tab = "glass";
  var pl = {};
  var three = null;
  var scene = null;
  var pics = [];
  async function need3() {
    if (!three) {
      three = await need("engine/three.js", "TiaThree");
      G.msg.g = three.messages;
      G.car.g = three.carousel;
    }
    return three;
  }
  function playPick(id) {
    const k = G[tab];
    k.id = id;
    const p = defs(k.g);
    if (k.g.onPick) k.g.onPick(id, p);
    p.dof = 0;
    if (tab === "glass") {
      p.size = id === "lens" ? 90 : 104;
    }
    if (tab === "msg") {
      p.size *= 1.12;
    }
    if (L && EN[id] !== void 0 && tab !== "car") {
      p.text = EN[id];
      if (tab === "msg") {
        p.app = "Messages";
      }
    }
    if (k.text[id + L] !== void 0) p.text = k.text[id + L];
    pl = { id, p, store: {} };
    $("#t_play").value = p.text || "";
    F.ensureFont("Readex Pro");
    again("play");
  }
  async function openTab(n) {
    tab = n;
    const k = G[n];
    $("#l_play").hidden = n === "car";
    $("#l_pics").hidden = n !== "car";
    $("#hint").hidden = n !== "glass";
    $("#cv_play").classList.toggle("drag", n === "glass");
    if (!k.g) {
      $(".wait").hidden = false;
      pl = {};
      await need3();
      if (tab !== n) return;
    }
    $(".wait").hidden = true;
    const cur = k.id || k.ids[0];
    picker($("#pick_play"), k.ids.map((i) => [i, nameOf(k.g, i)]), () => cur, playPick);
    playPick(cur);
  }
  stage("play", $("#cv_play"), (c, t, w, h) => {
    if (!pl.id) return;
    const g = G[tab].g;
    if (tab === "glass") {
      scene = scene || paintScene(w, h);
      c.clearRect(0, 0, w, h);
    } else back(c, w, h);
    g.draw({ ctx: c, w, h, u: h / 1080, D: 6, store: pl.store, bg: tab === "glass" ? scene : null, markers: [], lang: L ? "en" : "ar", m: { pic: null, pics: pics.map((p) => ({ at: () => p })) } }, t, pl.p, pl.id);
  }, 6);
  $("#t_play").oninput = (e) => {
    pl.p.text = e.target.value;
    G[tab].text[pl.id + L] = e.target.value;
    stages.play.dirty = true;
    if (stages.play.t < 1.5) stages.play.t = 1.8;
  };
  $("#pics").onchange = async (e) => {
    const l = [];
    for (const f of [...e.target.files].slice(0, 14)) try {
      l.push(await createImageBitmap(f, { resizeWidth: 640 }));
    } catch {
    }
    pics = l;
    pl.store = {};
    again("play");
  };
  {
    const c = $("#cv_play");
    let d = null;
    c.onpointerdown = (e) => {
      if (tab !== "glass") return;
      d = [e.clientX, e.clientY];
      c.setPointerCapture(e.pointerId);
    };
    c.onpointermove = (e) => {
      if (!d) return;
      const r = c.getBoundingClientRect();
      pl.p.x = F.clamp(pl.p.x + (e.clientX - d[0]) / r.width * 100, 8, 92);
      pl.p.y = F.clamp(pl.p.y + (e.clientY - d[1]) / r.height * 100, 8, 92);
      d = [e.clientX, e.clientY];
      stages.play.dirty = true;
      if (stages.play.t < 1 || stages.play.t > 5) stages.play.t = 1.2;
    };
    c.onpointerup = c.onpointercancel = () => d = null;
  }
  function paintScene(w, h) {
    const e = document.createElement("canvas");
    e.width = w;
    e.height = h;
    const c = e.getContext("2d"), R = F.rnd, Y = h * 0.6;
    c.fillStyle = F.lg(c, 0, 0, 0, Y, "#4b6fa8", "#8fa6c9", "#e8c3a0", "#f3d2a2");
    c.fillRect(0, 0, w, Y);
    const sx = w * 0.66, sy = Y - h * 0.13;
    c.fillStyle = F.rg(c, sx, sy, h * 0.55, "rgba(255,240,205,.95)", "rgba(255,214,150,.35)", "rgba(255,214,150,0)");
    c.fillRect(0, 0, w, Y);
    F.circ(c, sx, sy, h * 0.05, "#fff6df");
    for (let i = 0; i < 7; i++) {
      c.fillStyle = `rgba(255,244,232,${0.16 + R(i) * 0.2})`;
      for (let j = 0; j < 9; j++) {
        c.beginPath();
        c.ellipse(w * (R(i * 3) + (j - 4) * 0.028), h * (0.08 + R(i + 9) * 0.26) + Math.sin(j) * 5, w * 0.035, h * 0.012 + R(j + i) * h * 0.014, 0, 0, 7);
        c.fill();
      }
    }
    const ridge = (y, a, col, s, lit) => {
      const P = Array.from({ length: 61 }, (_, i) => [i / 60 * w, y - a * (Math.abs(F.noise(i * 0.17, s)) * 1.2 + Math.abs(F.noise(i * 0.47, s + 3)) * 0.35) * h]);
      c.beginPath();
      c.moveTo(0, Y);
      P.forEach((q) => c.lineTo(...q));
      c.lineTo(w, Y);
      c.closePath();
      c.fillStyle = col;
      c.fill();
      if (lit) {
        c.save();
        c.clip();
        P.forEach((q, i) => {
          if (!i) return;
          c.fillStyle = lit;
          c.beginPath();
          c.moveTo(...q);
          c.lineTo(q[0] - w * 0.02, q[1] + h * 0.09);
          c.lineTo(P[i - 1][0], P[i - 1][1]);
          c.fill();
        });
        c.restore();
      }
    };
    ridge(Y - h * 0.04, 0.36, "#8d9cba", 2, "rgba(255,225,190,.35)");
    ridge(Y - h * 0.02, 0.24, "#66789b", 7, "rgba(255,214,170,.28)");
    ridge(Y, 0.13, "#3f4f63", 12);
    for (let i = 0; i < 90; i++) {
      const x = R(i) * w, s = h * (0.03 + R(i + 5) * 0.05), k = Math.abs(x / w - 0.62) < 0.12 ? 0.4 : 1;
      c.fillStyle = i % 3 ? "#2c3b40" : "#35474a";
      c.beginPath();
      c.moveTo(x, Y - s * 2.1 * k);
      c.lineTo(x + s * 0.5, Y + 2);
      c.lineTo(x - s * 0.5, Y + 2);
      c.fill();
    }
    c.save();
    c.beginPath();
    c.rect(0, Y, w, h - Y);
    c.clip();
    c.translate(0, 2 * Y);
    c.scale(1, -1);
    c.drawImage(e, 0, Y - (h - Y), w, h - Y, 0, Y - (h - Y), w, h - Y);
    c.restore();
    c.fillStyle = F.lg(c, 0, Y, 0, h, "rgba(38,62,88,.25)", "rgba(18,36,58,.72)");
    c.fillRect(0, Y, w, h - Y);
    for (let i = 0; i < 130; i++) {
      const y = Y + Math.pow(R(i), 1.4) * (h - Y), q = (y - Y) / (h - Y), near = R(i + 40) > 0.5;
      c.fillStyle = near ? `rgba(255,226,176,${0.5 - q * 0.3})` : "rgba(190,212,235,.16)";
      c.fillRect((near ? sx + (R(i + 3) - 0.5) * w * (0.05 + q * 0.24) : R(i + 7) * w) - w * 0.02, y, w * (0.02 + R(i + 2) * 0.05), 1.5 + q * 3.5);
    }
    c.fillStyle = "#6b4a35";
    c.beginPath();
    c.moveTo(w * 0.08, h);
    c.lineTo(w * 0.29, Y + h * 0.1);
    c.lineTo(w * 0.34, Y + h * 0.1);
    c.lineTo(w * 0.36, h);
    c.fill();
    for (let i = 0; i < 14; i++) {
      const q = Math.pow(i / 14, 1.7), y = Y + h * 0.1 + q * (h * 0.3), a = F.lerp(w * 0.29, w * 0.08, q), b = F.lerp(w * 0.34, w * 0.36, q);
      c.fillStyle = "rgba(30,16,10,.6)";
      c.fillRect(a, y, b - a, 1 + q * 4);
    }
    const px = w * 0.315, py = Y + h * 0.115, u = h * 11e-4;
    c.save();
    c.translate(px, py);
    c.scale(u, u);
    c.fillStyle = "#26303f";
    c.fillRect(-19, -62, 15, 62);
    c.fillRect(4, -62, 15, 62);
    c.fillStyle = "#c8372f";
    c.beginPath();
    c.moveTo(-22, -150);
    c.quadraticCurveTo(0, -162, 22, -150);
    c.lineTo(32, -48);
    c.lineTo(-32, -48);
    c.fill();
    c.fillStyle = "rgba(255,190,140,.55)";
    c.beginPath();
    c.moveTo(12, -154);
    c.lineTo(22, -150);
    c.lineTo(32, -48);
    c.lineTo(20, -48);
    c.fill();
    F.circ(c, 0, -174, 19, "#d9a07c");
    c.fillStyle = "#2b1c1a";
    c.beginPath();
    c.arc(-2, -178, 20, 2.4, 6.1);
    c.lineTo(-14, -160);
    c.fill();
    c.restore();
    return e;
  }
  var AS = null;
  var run = 0;
  var TR = ["V3", "V2", "V1", "A1", "A2"];
  function track() {
    const box = $("#tl");
    box.replaceChildren(...TR.map(() => el("div")), el("i"));
    clip(2, 0, 92, "v", "clip");
    clip(3, 0, 92, "a", "voice");
  }
  function clip(r, l, w, cls, name = "") {
    const b = el("b", { className: cls + " new" }, name);
    b.style.left = l + "%";
    b.style.width = w + "%";
    $("#tl").children[r].append(b);
    requestAnimationFrame(() => requestAnimationFrame(() => b.classList.remove("new")));
    return b;
  }
  var SHOW = { cut() {
    [2, 3].forEach((r) => {
      const row = $("#tl").children[r];
      row.replaceChildren();
      const P = [[0, 20], [28, 24], [60, 14], [80, 12]].map(([l, w]) => {
        const b = clip(r, l, w, r === 2 ? "v" : "a");
        b.classList.remove("new");
        return b;
      });
      setTimeout(() => {
        let x = 0;
        P.forEach((b, i) => {
          b.style.left = x + "%";
          x += [20, 24, 14, 12][i] + 0.6;
        });
      }, 380);
    });
  }, captions() {
    [[2, 11], [14.5, 13], [29, 10], [41, 14], [57, 11]].forEach(([l, w], i) => setTimeout(() => clip(0, l, w, "t", L ? "word" : "كلمة"), i * 110));
  }, zoom() {
    $$("#tl .v").forEach((b) => b.classList.add("k"));
  }, tone(n) {
    clip(1, 0, 71, "g", n);
  }, text(n) {
    clip(0, 74, 18, "t", n);
    clip(4, 74, 8, "s");
  }, voice(n) {
    clip(4, 0, 62, "s", n);
  }, sound(n) {
    clip(4, 2, 10, "s", n);
  } };
  async function ask(q) {
    AS = AS || await need("engine/assist.js", "TiaAssist");
    const me = ++run, box = $("#steps"), st = AS.parse(q);
    track();
    if (!st.length) {
      box.replaceChildren(el("li", { className: "msg" }, T("ask_none")));
      return;
    }
    const extra = (s) => {
      const a = s.args || {};
      return a.text ? `«${a.text}»` : a.look ? tr(AS.TONES.find((x) => x.id === a.look).name) : a.move && s.act === "zoom" ? tr((AS.ZOOMS.find((x) => x.id === a.move) || { name: ["", ""] }).name) : "";
    };
    const rows = st.map((s) => el("li", {}, svg(AS.ACTS[s.act].i), el("span", {}, tr(AS.ACTS[s.act].n)), el("small", {}, extra(s))));
    box.replaceChildren(...rows);
    for (let i = 0; i < st.length; i++) {
      await new Promise((r) => setTimeout(r, still ? 0 : 750));
      if (me !== run) return;
      rows[i].classList.add("on");
      const f = SHOW[st[i].act] || SHOW[["message", "glass", "follow"].includes(st[i].act) ? "text" : ["nobg", "retouch", "flash", "frame", "speed"].includes(st[i].act) ? "tone" : "sound"];
      f(st[i].args.text || tr(AS.ACTS[st[i].act].n));
    }
  }
  $("#askf").onsubmit = (e) => {
    e.preventDefault();
    const q = $("#q").value.trim();
    if (q) ask(q);
  };
  var tone = { id: "teal", light: "none", k: 50, cur: null };
  stage("tone", $("#cv_tone"), (c, t, w, h) => {
    scene = scene || paintScene(w, h);
    if (!AS) {
      c.drawImage(scene, 0, 0, w, h);
      return;
    }
    if (!tone.cur) tone.cur = AS.looked(tone.id, { light: tone.light, li: 90 });
    AS.applyTone(c, scene, w, h, tone.cur, t);
    const x = w * tone.k / 100;
    c.drawImage(scene, 0, 0, x, h, 0, 0, x, h);
  }, 60);
  var toneSet = (o) => {
    Object.assign(tone, o, { cur: null });
    stages.tone.dirty = true;
    if (AS) $("#tname").textContent = tr(AS.TONES.find((x) => x.id === tone.id).name);
    stages.tone.on = tone.light !== "none" && !still;
  };
  $("#split").oninput = (e) => {
    tone.k = +e.target.value;
    $("#bar").style.left = tone.k + "%";
    stages.tone.dirty = true;
  };
  var ZM = ["punch", "crash", "push", "roll", "bounce", "whip", "heart", "dutch"];
  var zv = false;
  var zf = [];
  function looks() {
    if (!AS) return;
    picker($("#tones"), ["teal", "noir", "desert", "mauve", "film", "cold", "dream", "mono", "vivid", "drama"].map((i) => [i, tr(AS.TONES.find((x) => x.id === i).name)]), () => tone.id, (id) => toneSet({ id }));
    $("#lights").replaceChildren(...AS.LIGHTS.map(([v, n]) => el("option", { value: v, selected: v === tone.light }, tr(n))));
    $("#lights").onchange = (e) => toneSet({ light: e.target.value });
    toneSet({});
    zf = ZM.map((id) => {
      const m = AS.ZOOMS.find((z2) => z2.id === id), s = el("span", {}, el("img", { src: "assets/icon.png", alt: "", loading: "lazy" }));
      return { m, s, f: el("figure", {}, el("div", {}, s), el("figcaption", {}, tr(m.name))) };
    });
    $("#zooms").replaceChildren(...zf.map((z2) => z2.f));
    zoomAt(still ? 700 : 0);
  }
  function zoomAt(ms) {
    zf.forEach(({ m, s }) => {
      const H = m.whole ? 2.6 : 1.5, u = ms / 1e3 % (H + 0.6), v = u < H ? m.f(u, H) : m.whole ? m.f(H - 1e-3, H) : { k: 0 };
      s.style.transform = `translate(${(v.x || 0) * 16}%,${(v.y || 0) * 16}%) rotate(${v.r || 0}deg) scale(${1 + 0.62 * v.k + (m.cover || 0)})`;
    });
  }
  new IntersectionObserver((e) => zv = e[0].isIntersecting).observe($("#zooms"));
  if (!still) (function z(n) {
    if (zv) zoomAt(n);
    requestAnimationFrame(z);
  })(0);
  var cat = "all";
  var open = false;
  var LOOP = /* @__PURE__ */ new Set(["viral", "carousel", "messages", "glass", "social", "scenes", "map", "graphics", "titles", "docu", "vfx", "depth", "links", "script"]);
  var pic = (t) => el("img", { src: `assets/tiles/${t.id}${LOOP.has(t.id) ? ".still.jpg" : ".webp"}`, alt: "", loading: "lazy", width: 44, height: 44 });
  var RANK = ["assistant", "viral", "vfx", "captions", "cut", "carousel", "zoom", "tone", "messages", "bgremove", "glass", "enhance", "track", "ramp", "sfx", "retouch", "multicam"];
  var rank = (t) => {
    const i = RANK.indexOf(t.id);
    return i < 0 ? 99 : i;
  };
  var ranked = () => window.TOOLS.slice().sort((a, b) => rank(a) - rank(b));
  var mark = "";
  function tools() {
    const q = $("#find").value.trim().toLowerCase(), l = (cat === "all" && !q ? ranked() : window.TOOLS).filter((t) => (cat === "all" || t.c === cat) && (!q || (t.n.join(" ") + " " + t.d.join(" ")).toLowerCase().includes(q))), cut = !open && !q && cat === "all" ? 16 : 99;
    $("#list").replaceChildren(...l.slice(0, cut).map((t) => el("li", {}, el("div", { className: "tool" + (t.id === mark ? " on" : "") }, pic(t), el("b", {}, tr(t.n)), el("small", {}, tr(t.d)), t.k ? el("em", {}, T("keyed")) : null))));
    $("#none").hidden = l.length > 0;
    $("#more").hidden = l.length <= cut;
  }
  var goTool = (t) => {
    mark = t.id;
    cat = "all";
    $("#find").value = "";
    pressed($("#cats"), "all");
    tools();
    $("#tools").scrollIntoView();
  };
  var orb = [];
  var turn = 0;
  var spin = 0.16;
  function orbit() {
    orb = ranked().slice(0, 16).map((t, i) => {
      const b = el("button", { type: "button", tabIndex: -1, title: tr(t.n) }, pic(t));
      b.onclick = () => goTool(t);
      const out = i % 2 === 0;
      return { t, b, out, a: (out ? i / 2 : (i - 1) / 2) / 8 * F.TAU };
    });
    $("#orb").replaceChildren(...orb.map((o) => o.b));
    place();
  }
  function place() {
    const w = $(".orbit").clientWidth, h = $(".orbit").clientHeight;
    let best = null, top = -2;
    orb.forEach((o) => {
      const a = o.a + (o.out ? turn : -turn * 1.3 + 0.4), R = o.out ? 0.44 : 0.3, x = Math.cos(a) * R * w, y = Math.sin(a) * R * h * 0.52, tilt = o.out ? -0.2 : 0.42, d = Math.sin(a), X2 = x * Math.cos(tilt) - y * Math.sin(tilt), Y = x * Math.sin(tilt) + y * Math.cos(tilt), k = 0.78 + d * 0.3;
      o.b.style.transform = `translate(-50%,-50%) translate(${X2}px,${Y}px) scale(${k})`;
      o.b.style.opacity = 0.62 + (d + 1) * 0.19;
      o.b.style.zIndex = d > 0 ? 3 + Math.round(d * 5) : 1;
      if (o.out && d > top) {
        top = d;
        best = o;
      }
    });
    if (best) {
      const n = tr(best.t.n);
      if ($("#front").textContent !== n) $("#front").textContent = n;
      orb.forEach((o) => o.b.classList.toggle("near", o === best));
    }
  }
  $("#find").oninput = tools;
  $("#more").onclick = () => {
    open = true;
    tools();
  };
  var O = { term: 12, dev: 1, ...keep.get("order", {}) };
  function order() {
    const s = S.sales, base = s.price[O.term], price = base == null ? null : base + (O.dev - 1) * (s.extraDevice || 0);
    keep.set("order", O);
    $("#dev").textContent = O.dev;
    $("#sum").textContent = price == null ? T("tba") : new Intl.NumberFormat(L ? "en-US" : "ar-u-nu-latn", { style: "currency", currency: s.currency, maximumFractionDigits: 0 }).format(price);
    pressed($("#terms"), String(O.term));
    $("[data-t=p_price]").textContent = T(price == null ? "p_price" : "p_price2");
    const text = [T("o_head"), tr(S.product), `${T("q_term")}: ${T("m" + O.term)}`, `${T("q_dev")}: ${O.dev}`].join("\n");
    $("#otext").textContent = text;
    const B = [];
    if (s.open && s.checkout) {
      const u = new URL(s.checkout);
      Object.entries({ months: O.term, devices: O.dev }).forEach((a) => u.searchParams.set(...a));
      B.push(el("a", { className: "btn", href: u.href }, T("pay")));
    }
    if (s.whatsapp) B.push(el("a", { className: "btn", href: `https://wa.me/${s.whatsapp}?text=${encodeURIComponent(text)}`, target: "_blank", rel: "noopener" }, T("send")));
    if (!B.length) {
      const b = el("button", { type: "button", className: "btn" }, T("copy"));
      b.onclick = async () => {
        try {
          await navigator.clipboard.writeText(text);
          b.textContent = T("copied");
        } catch {
          getSelection().selectAllChildren($("#otext"));
          b.textContent = T("nocopy");
        }
        setTimeout(() => b.textContent = T("copy"), 2200);
      };
      B.push(b);
    }
    $("#obtn").replaceChildren(...B);
  }
  $("#less").onclick = () => {
    O.dev = Math.max(1, O.dev - 1);
    order();
  };
  $("#plus").onclick = () => {
    O.dev = Math.min(10, O.dev + 1);
    order();
  };
  $("#order").onsubmit = (e) => e.preventDefault();
  var chap = "text";
  var auto = !still;
  var prog = 0;
  var tourOn = false;
  var TILE = { text: "viral", ask: "assistant", glass: "glass", msg: "messages", car: "carousel", tone: "tone", zoom: "zoom" };
  async function needAS() {
    if (AS) return;
    AS = await need("engine/assist.js", "TiaAssist");
    looks();
  }
  async function chapter(id) {
    chap = id;
    prog = 0;
    [...$("#path").children].forEach((li) => li.firstChild.setAttribute("aria-pressed", String(li.dataset.v === id)));
    {
      const u = $("#path"), a = u.querySelector(`[data-v=${id}]`);
      if (u.scrollWidth > u.clientWidth) u.scrollBy({ left: a.getBoundingClientRect().left + a.offsetWidth / 2 - u.getBoundingClientRect().left - u.clientWidth / 2 });
    }
    const pane = G[id] ? "play" : id;
    $$("[data-pane]").forEach((p) => p.hidden = p.dataset.pane !== pane);
    if (G[id]) openTab(id);
    else if (id === "text") again("text", 0.9);
    else {
      await needAS();
      if (id === "ask") {
        const q = $("#q").value || tr(S.ready[0]);
        $("#q").value = q;
        ask(q);
      } else if (id === "tone") toneSet({});
    }
  }
  var vids = new IntersectionObserver((es) => es.forEach(({ target: v, isIntersecting: on }) => {
    if (on && !still && !$("#mar").classList.contains("off")) v.play().catch(() => {
    });
    else v.pause();
  }));
  function reels() {
    $("#mar").replaceChildren(...S.reels.map(([f, n]) => {
      const v = el("video", { src: `assets/reels/${f}.mp4`, poster: `assets/reels/${f}.jpg`, loop: true, playsInline: true, preload: "none" });
      v.muted = true;
      vids.observe(v);
      return el("figure", {}, v, el("figcaption", { dir: "auto" }, tr(n)));
    }));
    ring();
  }
  var ra = 0;
  var rv = 26;
  var rd = null;
  function ring() {
    const k = [...$("#mar").children], n = k.length, w = k[0].offsetWidth + 16;
    k.forEach((f, i) => {
      const o = ((i + ra / w) % n + n * 1.5) % n - n / 2, a = Math.abs(o);
      f.style.transform = `translateX(${o * w * (1 - a * 0.018)}px) translateZ(${a * a * 13 - 40}px) rotateY(${-o * 11}deg)`;
      f.style.opacity = F.clamp((n / 2 - a) * 3);
      f.classList.toggle("mid", a < 0.5);
    });
  }
  {
    const z2 = $(".ring");
    z2.onpointerdown = (e) => {
      rd = e.clientX;
      z2.setPointerCapture(e.pointerId);
    };
    z2.onpointermove = (e) => {
      if (rd == null) return;
      const d = e.clientX - rd;
      ra += d;
      rv = F.clamp(d * 45, -1400, 1400);
      rd = e.clientX;
      ring();
    };
    z2.onpointerup = z2.onpointercancel = () => rd = null;
  }
  var stopL = () => $("#stop").textContent = T($("#mar").classList.contains("off") ? "play" : "pause");
  $("#stop").onclick = () => {
    const off = $("#mar").classList.toggle("off");
    $$("#mar video").forEach((v) => off ? v.pause() : v.play().catch(() => {
    }));
    stopL();
  };
  if (still) $("#mar").classList.add("off");
  var theme = keep.get("theme", "dark");
  function paint() {
    document.documentElement.dataset.theme = theme;
    const d = theme === "dark";
    $("#theme").replaceChildren(svg(d ? "sun" : "moon"));
    $("#theme").setAttribute("aria-label", T(d ? "light_on" : "dark_on"));
  }
  $("#theme").onclick = () => {
    theme = theme === "dark" ? "light" : "dark";
    keep.set("theme", theme);
    paint();
  };
  function promo() {
    const p = S.promo, b = $("#promo"), ms = p ? new Date(p.until) - Date.now() : 0;
    b.hidden = !(ms > 0);
    if (b.hidden) return;
    const s = ms / 1e3 | 0, z2 = (n) => String(n).padStart(2, "0");
    b.replaceChildren(tr(p.text), el("b", {}, `${T("ends")} ${s / 86400 | 0}:${z2((s / 3600 | 0) % 24)}:${z2((s / 60 | 0) % 60)}:${z2(s % 60)}`));
  }
  if (S.promo) setInterval(promo, 1e3);
  var HG = hourglass($("#sand"), { still, frame: $(".hg") });
  $("#glass").onclick = () => HG.flip();
  window.TIA_SAND = HG;
  var clock = 0;
  function soon() {
    const p = S.launch ? new Date(S.launch.length === 10 ? S.launch + "T00:00" : S.launch) : null, ms = p ? p - Date.now() : 1, box = $("#until");
    $("#glass").setAttribute("aria-label", T("s_turn"));
    $("#glass").title = T("s_turn");
    $("#soon").hidden = S.sales.open || ms <= 0;
    clearTimeout(clock);
    if ($("#soon").hidden) return;
    if (!p || isNaN(p)) {
      box.replaceChildren(el("span", { className: "tba" }, T("s_tba")));
      return;
    }
    const s = ms / 1e3 | 0, V = [[s / 86400 | 0, "s_d"], [(s / 3600 | 0) % 24, "s_hr"], [(s / 60 | 0) % 60, "s_m"], [s % 60, "s_s"]];
    if (box.children.length !== 4) box.replaceChildren(...V.map(() => el("span", { className: "cd" }, el("b"), el("small"))));
    V.forEach(([n, k], i) => {
      const [b, l] = box.children[i].children, v = String(n).padStart(2, "0");
      if (b.textContent !== v) {
        b.textContent = v;
        if (!still && b.animate) b.animate([{ transform: "translateY(-35%)", opacity: 0.2 }, { transform: "none", opacity: 1 }], { duration: 260, easing: "cubic-bezier(.2,.8,.2,1)" });
      }
      l.textContent = T(k);
    });
    clock = setTimeout(soon, 1e3 - Date.now() % 1e3);
  }
  {
    const c = $("#dust"), x = c.getContext("2d");
    let on = false;
    const G2 = Array.from({ length: 46 }, (_, i) => [F.rnd(i), F.rnd(i + 50), 0.6 + F.rnd(i + 90) * 1.6, 0.2 + F.rnd(i + 130) * 0.8]);
    const paintDust = (t) => {
      const r = devicePixelRatio > 1 ? 1.5 : 1, w = c.clientWidth * r | 0, h = c.clientHeight * r | 0;
      if (c.width !== w || c.height !== h) {
        c.width = w;
        c.height = h;
      }
      x.clearRect(0, 0, w, h);
      G2.forEach(([a, b, s, v], i) => {
        const X2 = (a + t * 6e-3 * v) % 1 * w, Y = (b + t * 0.012 * v) % 1 * h;
        x.fillStyle = `rgba(255,${200 + i % 3 * 18},130,${(0.16 + 0.3 * Math.abs(Math.sin(t * v + i))).toFixed(2)})`;
        x.beginPath();
        x.arc(X2, Y, s * r, 0, 7);
        x.fill();
      });
    };
    new IntersectionObserver((e) => {
      on = e[e.length - 1].isIntersecting;
      if (on && still) paintDust(3);
    }).observe(c);
    if (!still) (function f(n) {
      if (on) paintDust(n / 1e3);
      requestAnimationFrame(f);
    })(0);
  }
  var PROG = [["pr", "Premiere Pro"], ["ae", "After Effects"], ["dv", "DaVinci Resolve"]];
  var prog1 = "pr";
  var hostT = 0;
  var strip = (l, w, cls, name = "") => {
    const b = el("b", { className: cls }, name);
    b.style.left = l + "%";
    b.style.width = w + "%";
    return b;
  };
  var LANE = {
    pr: () => [["V3", [18, 20, "t", "VFX"], [52, 16, "t", "VFX"]], ["V2", [6, 26, "g", "Glass"]], ["V1", [0, 30, "v", "clip"], [30.5, 27, "v", "clip"], [58, 34, "v", "clip"]], ["A1", [0, 30, "a"], [30.5, 27, "a"], [58, 34, "a"]], ["A2", [18, 6, "s"], [52, 6, "s"]]],
    ae: () => [["1", [12, 34, "t", "Tia Viral"], 27, 34, 42], ["2", [30, 40, "g", "Tia Adjustment"]], ["3", [0, 62, "v", "clip"], 14, 28, 46], ["4", [40, 52, "v", "clip"], 54, 67, 82], ["5", [0, 92, "a", "voice"]]],
    dv: () => [["V2", [14, 34, "g", "Glass"]], ["V1", [0, 44, "v", "clip"], [44.5, 46, "v", "clip"]], ["A1", [0, 44, "a"], [44.5, 46, "a"]]]
  };
  function hosts(id = prog1) {
    prog1 = id;
    const l = L ? "en" : "ar", name = PROG.find((x) => x[0] === id)[1];
    $("#hostt").replaceChildren(...PROG.map(([k, n]) => {
      const b = el("button", { type: "button", role: "tab", onclick: () => {
        hosts(k);
        hostT = -1;
        $(`#hostt [data-v=${k}]`).focus();
      } }, el("b", { dir: "ltr" }, n), el("small", {}, T(`x${k}_s`)));
      b.dataset.v = k;
      b.setAttribute("aria-selected", String(k === id));
      return b;
    }));
    const node = (n, i) => el("span", {}, el("i"), n), lanes = el("div", { className: "lanes " + id }, ...LANE[id]().map(([n, ...c]) => el("div", {}, el("u", {}, n), el("p", {}, ...c.filter(Array.isArray).map((x) => strip(...x)), ...c.filter(Number.isFinite).map((x) => {
      const q = el("s");
      q.style.left = x + "%";
      return q;
    })))), el("em"));
    $("#hostv").replaceChildren(el("div", { className: "app" }, el("div", { className: "tb" }, el("i"), el("i"), el("i"), el("b", {}, name)), el("div", { className: "mid" }, el("div", { className: "mon" }, el("img", { src: `assets/new/view-${id}-${l}.webp`, alt: "", width: 960, height: 540 })), el("div", { className: "dock" }, el("b", {}, "Tia Cut Studio Pro"), el("img", { src: `assets/new/panel-${l}.webp`, alt: "", width: 400, height: 700 }))), id === "dv" ? el("div", { className: "nodes" }, ...["Media", "Tia Motion", "Tia LUT", "Output"].map(node)) : null, lanes));
    $("#hostd").replaceChildren(...["v", "i", "r", "n"].flatMap((k) => [el("div", {}, el("dt", {}, T("x_" + k)), el("dd", { dir: "auto" }, T(`x${id}_${k}`)))]));
  }
  if (!still) {
    let vis = false;
    new IntersectionObserver((e) => vis = e[0].isIntersecting, { threshold: 0.4 }).observe($(".hosts"));
    $(".hosts").addEventListener("pointerenter", () => hostT = -1);
    setInterval(() => {
      if (vis && hostT >= 0 && ++hostT >= 6) {
        hostT = 0;
        hosts(PROG[(PROG.findIndex((x) => x[0] === prog1) + 1) % 3][0]);
      }
    }, 1e3);
  }
  var NEWS = [["caps", "captions"], ["glass", "glass"], ["explain", "script"], ["viral", "viral"], ["links", "links"], ["liquid", "glass"], ["update", ""]];
  function news() {
    $("#news").replaceChildren(...NEWS.map(([k]) => el("li", {}, el("img", { src: `assets/new/${k}-${L ? "en" : "ar"}.webp`, alt: T("n_" + k), loading: "lazy", width: 1120, height: 700 }), el("div", {}, el("h3", {}, T("n_" + k)), el("p", {}, T("d_" + k))))));
  }
  var V2 = { id: "stack", hi: null, words: [], blocks: [], p: null };
  function vfxSet(keep2) {
    const w = ($("#vq").value.trim() || T("v_vfx")).split(/\s+/).slice(0, 12).map((x, i) => ({ w: x, a: 0.03 + i * 0.36, b: 0.03 + i * 0.36 + 0.33 }));
    if (!keep2 || !V2.hi) V2.hi = vfx.pickHighlights(w, 4);
    V2.words = w.map((x, i) => ({ ...x, hi: V2.hi.has(i) }));
    V2.p = { ...vfx.VFX_PRESETS.find((x) => x.id === V2.id).p, y: 50 };
    V2.blocks = vfx.blocksOf(V2.words, V2.p.per);
    const s = stages.vfx, end = V2.blocks[V2.blocks.length - 1];
    end.b += 0.7;
    s.D = end.b + 0.04;
    s.t = still ? Math.max(0, V2.blocks[0].b - 0.3) : keep2 ? s.t % s.D : 0;
    s.dirty = true;
    $("#vwords").replaceChildren(...V2.words.map((x, i) => {
      const b = el("button", { type: "button", onclick: () => {
        V2.hi.has(i) ? V2.hi.delete(i) : V2.hi.add(i);
        vfxSet(true);
        const k = V2.blocks.find((q) => q.ws.some((z2) => z2.i === i));
        if (k) {
          s.t = Math.max(0, x.a - 0.1);
          s.dirty = true;
        }
        $("#vwords").children[i].focus({ preventScroll: true });
      } }, x.w);
      b.setAttribute("aria-pressed", String(V2.hi.has(i)));
      return b;
    }));
    const txt = w.map((x) => x.w).join(" ");
    Promise.all(["Readex Pro", "Cairo", "Changa", "Marhey", "Lalezar", "Rakkas", "Aref Ruqaa", "Amiri", "Unbounded"].map((f) => F.ensureFont(f, txt))).then(() => s.dirty = true);
  }
  stage("vfx", $("#cv_vfx"), (c, t, w, h) => {
    if (!V2.p) return;
    scene = scene || paintScene(w, h);
    c.drawImage(scene, 0, 0, w, h);
    c.fillStyle = "rgba(12,6,30,.5)";
    c.fillRect(0, 0, w, h);
    vfx.drawVfx(c, w, h, h / 1080 * 1.75, V2.blocks, t, V2.p, h * 0.52);
  }, 5);
  $("#vq").oninput = () => vfxSet();
  var vWas = -1;
  function vfxSpeak() {
    const q = $("#vq");
    if (!q.value || vWas >= 0 && q.value === X.v_vfx[vWas]) {
      q.value = T("v_vfx");
    }
    vWas = L;
    $("#cv_vfx").setAttribute("aria-label", T("n_vfx"));
    $("#vwords").setAttribute("aria-label", T("f_hi"));
    picker($("#vlooks"), vfx.VFX_PRESETS.map((p) => [p.id, tr(p.name)]), () => V2.id, (id) => {
      V2.id = id;
      vfxSet(true);
      stages.vfx.t = still ? stages.vfx.t : 0;
    });
    vfxSet();
  }
  ["pointerdown", "keydown", "focusin"].forEach((k) => $("#tour").addEventListener(k, () => {
    auto = false;
    $("#path").classList.remove("auto");
  }));
  var over = false;
  $(".screen").onpointerenter = () => over = true;
  $(".screen").onpointerleave = () => over = false;
  var onView = (q, f) => new IntersectionObserver((e) => f(e[0].isIntersecting)).observe($(q));
  var orbOn = true;
  var ringOn = false;
  onView(".orbit", (v) => orbOn = v);
  onView(".ring", (v) => ringOn = v);
  new IntersectionObserver((e) => tourOn = e[0].isIntersecting, { threshold: 0.45 }).observe($(".tour"));
  $(".orbit").onpointermove = (e) => {
    const r = $(".orbit").getBoundingClientRect();
    spin = ((e.clientX - r.left) / r.width - 0.5) * -1.1;
  };
  $(".orbit").onpointerleave = () => spin = 0.16;
  var mt = 0;
  var sv = 0.16;
  function motion(n) {
    const dt = Math.min(0.05, (n - mt) / 1e3);
    mt = n;
    if (orbOn) {
      sv += (spin - sv) * dt * 3;
      turn += sv * dt;
      place();
    }
    if (ringOn && rd == null && !$("#mar").classList.contains("off")) {
      rv += (26 - rv) * dt * 1.8;
      ra += rv * dt;
      ring();
    }
    if (auto && tourOn && !over) {
      prog += dt / 7;
      if (prog >= 1) {
        const l = S.tour.map((x) => x[0]);
        chapter(l[(l.indexOf(chap) + 1) % l.length]);
      }
      $("#path").style.setProperty("--p", prog);
    }
    requestAnimationFrame(motion);
  }
  if (still) auto = false;
  else {
    $("#path").classList.add("auto");
    requestAnimationFrame(motion);
  }
  addEventListener("scroll", () => $("#prog").style.transform = `scaleX(${scrollY / Math.max(1, document.body.scrollHeight - innerHeight)})`, { passive: true });
  addEventListener("resize", () => {
    place();
    ring();
  });
  if (!still) {
    const up = new IntersectionObserver((es, o) => es.forEach((e) => {
      if (!e.isIntersecting) return;
      o.unobserve(e.target);
      e.target.classList.add("in");
      if (e.target.id === "stats") count();
    }), { rootMargin: "0px 0px -12% 0px" });
    document.documentElement.classList.add("fx");
    $$(".lead, .hosts, .vfxd, #news, .tour, #ledger, #list, #howl, #order, #faql, .end, #stats").forEach((e) => {
      e.classList.add("up");
      up.observe(e);
    });
  }
  function count() {
    const t0 = performance.now();
    $$("#stats strong").forEach((e) => {
      const n = +e.textContent;
      if (!n) return;
      (function f(t) {
        const q = F.clamp((t - t0) / 1100);
        e.textContent = Math.round(n * (1 - Math.pow(1 - q, 3)));
        if (q < 1) requestAnimationFrame(f);
      })(t0);
    });
  }
  $("#list").addEventListener("pointermove", (e) => {
    const t = e.target.closest(".tool");
    if (!t) return;
    const r = t.getBoundingClientRect();
    t.style.setProperty("--x", e.clientX - r.left + "px");
    t.style.setProperty("--y", e.clientY - r.top + "px");
  });
  function speak(first) {
    const was = 1 - L, d = document.documentElement;
    d.lang = L ? "en" : "ar";
    d.dir = L ? "ltr" : "rtl";
    document.title = T("title");
    soon();
    hosts();
    news();
    vfxSpeak();
    $$("[data-t]").forEach((e) => rich(e, X[e.dataset.t][L]));
    $$("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.lang === L)));
    paint();
    stopL();
    promo();
    reels();
    orbit();
    [["w1", "v_word"], ["w2", "v_small"]].forEach(([i, k]) => {
      const e = $("#" + i);
      if (!e.value || e.value === X[k][was]) e.value = T(k);
    });
    $("#find").placeholder = T("f_find");
    $("#split").setAttribute("aria-label", T("split"));
    $("#cv_text").setAttribute("aria-label", T("h_hero"));
    $("#cv_play").setAttribute("aria-label", T("h_try"));
    $("#less").setAttribute("aria-label", T("less"));
    $("#plus").setAttribute("aria-label", T("plus"));
    $$("[data-l]").forEach((u) => u.replaceChildren(...T(u.dataset.l).split("|").map((x) => el("li", {}, x))));
    $("#stats").replaceChildren(...S.stats.map(([n, l], i) => el("li", {}, el("i", {}, svg(["layout-grid", "captions", "type", "monitor"][i])), el("div", {}, el("strong", {}, Array.isArray(n) ? tr(n) : n), el("span", {}, tr(l))))));
    $("#path").replaceChildren(...S.tour.map(([id, n, d2], i) => {
      const li = el("li", {}, el("button", { type: "button", onclick: () => chapter(id) }, pic({ id: TILE[id] }), el("div", {}, el("b", {}, tr(n)), el("small", {}, tr(d2)))));
      li.dataset.v = id;
      return li;
    }));
    $("#ledger").replaceChildren(...["l_off", "l_on"].flatMap((k, i) => T(k).split("|").map((x) => el("li", { className: i ? "net" : "" }, el("span", {}, x), el("b", {}, T(i ? "h_on" : "h_off"))))));
    $("#howl").replaceChildren(...X.how.map(([a, b]) => el("li", {}, el("h3", {}, tr(a)), el("p", {}, tr(b)))));
    $("#faql").replaceChildren(...X.faq.map(([a, b], i) => el("details", { open: i === 0 }, el("summary", {}, tr(a)), el("p", {}, tr(b)))));
    $("#ready").replaceChildren(...S.ready.map((r) => el("button", { type: "button", onclick: () => {
      $("#q").value = tr(r);
      ask(tr(r));
    } }, tr(r))));
    picker($("#cats"), [["all", T("all")], ...Object.entries(S.cats).map(([k, n]) => [k, tr(n)])], () => cat, (v) => {
      cat = v;
      tools();
    });
    tools();
    $("#pname").textContent = tr(S.product);
    $("#inc").replaceChildren(...Object.entries(S.cats).map(([k, n]) => el("li", {}, el("span", {}, tr(n)), el("b", {}, String(window.TOOLS.filter((t) => t.c === k).length)))));
    picker($("#terms"), [1, 6, 12].map((m) => [String(m), T("m" + m)]), () => String(O.term), (v) => {
      O.term = +v;
      order();
    });
    order();
    const s = S.sales;
    $("#fnav").replaceChildren(...[["new", "nav_new"], ["tour", "nav_try"], ["tools", "nav_tools"], ["price", "nav_price"], ["faq", "nav_faq"]].map(([i, k]) => el("a", { href: "#" + i }, T(k))), ...S.social.map(([n, u]) => el("a", { href: u }, n)), ...s.email ? [el("a", { href: "mailto:" + s.email }, s.email)] : []);
    picker($("#pick_text"), HERO.map((i) => [i, nameOf(viral, i)]), () => hero.id, (id) => {
      heroPick(id);
      again("text");
    });
    $("#pick_text").setAttribute("aria-label", T("nav_try"));
    heroPick(hero.id);
    Object.values(stages).forEach((x) => x.label && x.label());
    if (AS) looks();
    $("#q").value = tr(S.ready[0]);
    if (s.whatsapp) {
      $("#wa").hidden = false;
      $("#wa").href = `https://wa.me/${s.whatsapp}`;
      $("#wa").replaceChildren(svg("message-circle"));
      $("#wa").setAttribute("aria-label", T("send"));
    }
    chapter(chap);
    (S.hide || []).forEach((i) => {
      const e = $("#" + i);
      if (e) e.hidden = true;
      $$(`a[href="#${i}"]`).forEach((a) => a.hidden = true);
    });
  }
  $$("[data-lang]").forEach((b) => b.onclick = () => {
    if (+b.dataset.lang === L) return;
    L = 1 - L;
    keep.set("lang", L ? "en" : "ar");
    speak();
  });
  track();
  speak(true);
  requestAnimationFrame(tick);
  document.fonts.ready.then(() => {
    heroText();
    again("play");
  });
})();
