/* Shared d3 helpers for the paper-post demos. ES5 only: the build minifies with uglifier.
   Demos register with (window.PPDQ = window.PPDQ || []).push(function (P, d3) { ... }). */
(function () {
  var d3 = window.d3, n = 0;
  if (!d3) return;
  var SKIN = ["#b67c5c", "#eabb9a", "#e1ad89", "#ad7456"], EDGE = "#7a4c34", NAIL = "#f0cfc0";
  // Index, middle, ring, pinky: x, base y, extended tip y, curled tip y, base width, tip width.
  var FING = [[0, 112, -11, 47, 24, 20], [27, 110, -18, 50, 24, 21], [52, 114, -8, 61, 22, 20], [74, 124, 26, 78, 19, 17]];
  // Poses for poseHand: index, middle, ring, pinky, thumb, three points each.
  var REST = [-4, -13, -4, -30, -5, -43, 4, -13, 5, -28, 6, -40, 12, -11, 14, -22, 16, -32];
  var POSE = {
    open: [-12, -12, -14, -28, -17, -40].concat(REST, [-16, 6, -28, -6, -33, -19]),
    pinch: [-12, -12, -18, -28, -26, -31].concat(REST, [-16, 6, -29, -10, -27, -29]),
    point: [-12, -12, -13, -30, -14, -47, -4, -13, -4, -22, -3, -16, 4, -13, 4, -21, 5, -15, 12, -11, 12, -18, 12, -13, -16, 6, -25, -4, -27, -14]
  };

  function clamp(t) { return t < 0 ? 0 : t > 1 ? 1 : t; }
  function lerp(a, b, t) { return a + (b - a) * t; }
  function mix(a, b, k) { return a.map(function (v, i) { return v + (b[i] - v) * k; }); }
  // Minimum-jerk profile: how a hand accelerates and settles during a reach.
  function minJerk(t) { t = clamp(t); return t * t * t * (10 + t * (6 * t - 15)); }
  // Tapered finger shape from base (yb) to a rounded tip (yt).
  function capsule(x, yb, yt, w0, w1) {
    var a = w0 / 2, b = w1 / 2;
    return "M" + (x - a) + "," + yb + "L" + (x - b) + "," + (yt + b) + "A" + b + "," + (b * 1.15) + " 0 0 1 " + (x + b) + "," + (yt + b) + "L" + (x + a) + "," + yb + "Z";
  }

  function defs(svg) {
    var id = "ppd" + (++n) + "-", d = svg.append("defs");
    function stops(g, list) {
      list.forEach(function (s) { g.append("stop").attr("offset", s[0]).attr("stop-color", s[1]).attr("stop-opacity", s[2] === undefined ? 1 : s[2]); });
    }
    function lin(name, x2, y2, list) {
      stops(d.append("linearGradient").attr("id", id + name).attr("x1", 0).attr("y1", 0).attr("x2", x2).attr("y2", y2), list);
    }
    function drop(name, dx, dy, sd, op, box) {
      d.append("filter").attr("id", id + name).attr("x", box[0]).attr("y", box[0]).attr("width", box[1]).attr("height", box[1])
        .append("feDropShadow").attr("dx", dx).attr("dy", dy).attr("stdDeviation", sd).attr("flood-color", "#000").attr("flood-opacity", op);
    }
    lin("skin", 1, 0, [[0, SKIN[0]], [0.3, SKIN[1]], [0.65, SKIN[2]], [1, SKIN[3]]]);
    lin("curl", 0, 1, [[0, "#3c1e0a", 0.38], [0.45, "#3c1e0a", 0]]);
    lin("bezel", 0, 1, [[0, "#3a3d44"], [1, "#17181c"]]);
    lin("gloss", 1, 1, [[0, "#fff", 0.1], [0.45, "#fff", 0], [1, "#fff", 0.03]]);
    stops(d.append("radialGradient").attr("id", id + "back").attr("gradientUnits", "userSpaceOnUse").attr("cx", 35).attr("cy", 140).attr("r", 150),
      [[0, SKIN[1]], [0.6, SKIN[2]], [1, SKIN[0]]]);
    // Lay over any flat circle to light it as a sphere.
    stops(d.append("radialGradient").attr("id", id + "shade").attr("cx", 0.35).attr("cy", 0.3).attr("r", 0.75),
      [[0, "#fff", 0.55], [0.45, "#fff", 0], [0.6, "#000", 0], [1, "#000", 0.38]]);
    drop("drop", 0, 5, 6, 0.3, ["-10%", "125%"]);
    drop("soft", 0.8, 1.4, 1.2, 0.4, ["-30%", "165%"]);
    return { id: id, defs: d, url: function (k) { return "url(#" + id + k + ")"; } };
  }

  // Tablet, phone or monitor seen face on. Returns the screen box; draw app content into .g.
  // o: x, y, w, h, bezel, r (corner radius), cam ("top", false, or left edge by default).
  function tablet(g, D, o) {
    var b = o.bezel || 14, r = o.r === undefined ? b + 8 : o.r, t = g.append("g");
    var s = { x: o.x + b, y: o.y + b, w: o.w - 2 * b, h: o.h - 2 * b }, sr = Math.max(1.5, r - b);
    function scr() { return t.append("rect").attr("x", s.x).attr("y", s.y).attr("width", s.w).attr("height", s.h).attr("rx", sr); }
    t.append("rect").attr("x", o.x).attr("y", o.y).attr("width", o.w).attr("height", o.h).attr("rx", r)
      .attr("fill", D.url("bezel")).attr("stroke", "#000").attr("stroke-opacity", 0.5).attr("filter", D.url("drop"));
    t.append("rect").attr("x", o.x + 1).attr("y", o.y + 1).attr("width", o.w - 2).attr("height", o.h - 2).attr("rx", Math.max(1, r - 1))
      .attr("fill", "none").attr("stroke", "#fff").attr("stroke-opacity", 0.18);
    if (o.cam !== false) {
      t.append("circle").attr("cx", o.cam === "top" ? o.x + o.w / 2 : o.x + b / 2 + 1).attr("cy", o.cam === "top" ? o.y + b / 2 + 1 : o.y + o.h / 2)
        .attr("r", Math.min(2.4, b / 4)).attr("fill", "#0b0c0e").attr("stroke", "#4a4e57");
    }
    scr().style("fill", "var(--global-bg-color)");
    s.g = t.append("g");
    scr().attr("fill", D.url("gloss")).style("pointer-events", "none");
    return s;
  }

  // Skin-coloured jointed limb (finger, thumb) through a flat list of points. Returns a setter.
  function limb(g, w, o) {
    var a = g.append("polyline"), b = g.append("polyline"), c = g.append("polyline"), nl = o && o.nail ? g.append("ellipse") : null;
    [a, b, c].forEach(function (e) { e.attr("fill", "none").attr("stroke-linecap", "round").attr("stroke-linejoin", "round"); });
    a.attr("stroke", EDGE).attr("stroke-opacity", 0.7).attr("stroke-width", w + 1.6);
    b.attr("stroke", SKIN[2]).attr("stroke-width", w);
    c.attr("stroke", SKIN[1]).attr("stroke-opacity", 0.8).attr("stroke-width", w * 0.36);
    if (nl) nl.attr("fill", NAIL).attr("stroke", "#b88972").attr("stroke-width", 0.6).attr("rx", w * 0.3).attr("ry", w * 0.36);
    return function (p) {
      var s = "", i, m = p.length, dx, dy, L;
      for (i = 0; i < m; i += 2) s += (i ? " " : "") + (+p[i]).toFixed(1) + "," + (+p[i + 1]).toFixed(1);
      a.attr("points", s); b.attr("points", s); c.attr("points", s);
      if (!nl) return;
      dx = p[m - 2] - p[m - 4]; dy = p[m - 1] - p[m - 3]; L = Math.sqrt(dx * dx + dy * dy) || 1;
      nl.attr("transform", "translate(" + (p[m - 2] - dx / L * w * 0.12).toFixed(1) + "," + (p[m - 1] - dy / L * w * 0.12).toFixed(1) +
        ")rotate(" + (Math.atan2(dy, dx) * 180 / Math.PI + 90).toFixed(1) + ")");
    };
  }

  // Small hand from a 30-number pose (palm at the origin, fingers up). Draw extras into .under or .over.
  function poseHand(g, D) {
    var h = g.append("g").attr("filter", D.url("soft")), under = h.append("g"), fs = [], api;
    h.append("rect").attr("x", -17).attr("y", -13).attr("width", 34).attr("height", 31).attr("rx", 9)
      .attr("fill", D.url("skin")).attr("stroke", EDGE).attr("stroke-opacity", 0.6);
    while (fs.length < 5) fs.push(limb(h, 6.6));
    api = { g: h, node: h.node(), under: under, over: h.append("g"), set: function (a) { fs.forEach(function (f, i) { f(a.slice(i * 6, i * 6 + 6)); }); return api; } };
    return api;
  }

  // Right hand seen from above: index fingertip pad at the origin, wrist toward +y.
  // set({x, y, rot, s, sx, lift, mid, curl, thumb, press, ext, spread}): lift 0 = touching, 1 = hovering;
  // mid extends the middle finger, curl turns the hand onto the knuckle, thumb presses the index,
  // ext sets how far each of the four fingers is extended, spread swings the thumb out.
  function hand(g, D, o) {
    o = o || {};
    var id = D.id + "hs" + (++n), arm = o.arm || 340;
    var fe = D.defs.append("filter").attr("id", id).attr("x", "-45%").attr("y", "-25%").attr("width", "190%").attr("height", "160%")
      .append("feDropShadow").attr("flood-color", "#000");
    var h = g.append("g").attr("filter", "url(#" + id + ")"), inner = h.append("g");
    function part(fill, to) {
      return (to || inner).append("path").attr("fill", fill || D.url("skin")).attr("stroke", EDGE).attr("stroke-opacity", 0.55)
        .attr("stroke-width", 1).attr("stroke-linejoin", "round");
    }
    function nail(to) { return to.append("path").attr("fill", NAIL).attr("stroke", "#b88972").attr("stroke-width", 0.6); }
    var thumb = inner.append("g");
    part(null, thumb).attr("d", capsule(0, 0, -88, 26, 20));
    nail(thumb).attr("d", capsule(-5, -66, -84, 9, 8));
    var fs = [3, 2, 1, 0].map(function (i) { return { i: i, p: part(), s: inner.append("path").attr("fill", D.url("curl")) }; });
    part(D.url("back")).attr("d", "M-13,96C-22,125 -25,160 -8,222L-22," + arm + "L94," + arm + "L82,222C94,185 93,150 86,116C70,98 28,89 -13,96Z");
    [[0, 101], [27, 97], [52, 103], [74, 114]].forEach(function (k) {
      inner.append("ellipse").attr("cx", k[0]).attr("cy", k[1] + 7).attr("rx", 9).attr("ry", 6).attr("fill", "#fff").attr("opacity", 0.13);
    });
    fs.forEach(function (f) {
      f.g = inner.append("g"); f.n = nail(f.g);
      f.c = f.g.append("path").attr("fill", "none").attr("stroke", EDGE).attr("stroke-opacity", 0.4).attr("stroke-linecap", "round");
    });
    function set(p) {
      var lift = p.lift || 0, rot = p.rot || 0, mid = p.mid || 0, curl = p.curl || 0, pr = p.press || 0, th = p.thumb || 0;
      var ext = p.ext || [1 - curl, mid * (1 - curl), 0, 0], k = (1 + 0.05 * lift) * (p.s || 1);
      var a = -rot * Math.PI / 180, sx = 3 + 15 * lift, sy = 4 + 19 * lift;
      // The light stays put while the hand turns, so rotate the shadow offset back into hand space.
      fe.attr("dx", sx * Math.cos(a) - sy * Math.sin(a)).attr("dy", sx * Math.sin(a) + sy * Math.cos(a))
        .attr("stdDeviation", 2 + 5 * lift).attr("flood-opacity", 0.4 - 0.16 * lift);
      h.attr("transform", "translate(" + p.x + "," + p.y + ")rotate(" + rot + ")scale(" + k * (p.sx || 1) + "," + k + ")");
      inner.attr("transform", (o.left ? "scale(-1,1)" : "") + "translate(" + (-13.5 * mid) + "," + (3.5 * mid - 57 * curl) + ")");
      fs.forEach(function (f) {
        var F = FING[f.i], e = ext[f.i], yt = lerp(F[3], F[2], e), len = F[1] - yt, c1 = yt + len * 0.3, c2 = yt + len * 0.56;
        var d = capsule(F[0], F[1], yt, F[4], F[5] + (f.i ? 0 : 3 * pr));
        f.p.attr("d", d); f.s.attr("d", d).attr("opacity", 1 - e); f.g.attr("opacity", e);
        f.n.attr("d", capsule(F[0], yt + 19, yt + 3, F[5] * 0.65, F[5] * 0.6)).attr("fill", f.i ? NAIL : d3.interpolateRgb(NAIL, "#fdf4ef")(pr));
        f.c.attr("d", "M" + (F[0] - 7) + "," + c1 + "q7,3 14,0M" + (F[0] - 8) + "," + c2 + "q8,3 16,0M" + (F[0] - 8) + "," + (c2 + 4) + "q8,3 16,0");
      });
      thumb.attr("transform", "translate(" + lerp(-2, -6, th) + "," + lerp(165, 150, th) + ")rotate(" +
        (p.spread ? lerp(-36, -78, p.spread) : lerp(-36, -9, th)) + ")");
    }
    return { g: h, set: set };
  }

  // Play/pause loop on d3.timer. Pauses off-screen and under reduced motion. ?t=ms freezes a frame.
  function loop(root, o) {
    var btn = o.btn, playing = true, visible = true, timer = null, off = 0, last = 0;
    var q = /[?&]t=(\d+)/.exec(location.search);
    function tick(el) { last = el; o.render((off + el) % o.total()); }
    function start() { if (!timer && playing && visible) { last = 0; timer = d3.timer(tick); } }
    function stop() { if (timer) { timer.stop(); timer = null; off = (off + last) % o.total(); } }
    function label() { if (btn) btn.textContent = playing ? "Pause" : "Play"; }
    if (q || (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) playing = false;
    label();
    if (btn) btn.addEventListener("click", function () { playing = !playing; label(); if (playing) start(); else stop(); });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible) start(); else stop(); }).observe(root);
    }
    return {
      restart: function (at) {
        stop(); off = at || 0;
        if (playing) start(); else { off = q ? +q[1] : o.still(); o.render(off); }
      }
    };
  }

  // Wires .pp-demo-tabs buttons that carry data-t. Calls cb with the pressed tab, or the one named by ?demo=.
  // Returns a function that selects a tab by name.
  function tabs(root, cb) {
    var bs = Array.prototype.slice.call(root.querySelectorAll(".pp-demo-tabs button[data-t]"));
    var q = /[?&]demo=([\w-]+)/.exec(location.search), first = null;
    function pick(name) {
      bs.forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-t") === name ? "true" : "false"); });
      cb(name);
    }
    bs.forEach(function (b) {
      var name = b.getAttribute("data-t");
      if (q && q[1] === name) first = name;
      b.addEventListener("click", function () { pick(name); });
    });
    if (!first) bs.forEach(function (b) { if (!first && b.getAttribute("aria-pressed") === "true") first = b.getAttribute("data-t"); });
    pick(first);
    return pick;
  }

  var P = { POSE: POSE, clamp: clamp, lerp: lerp, mix: mix, minJerk: minJerk, capsule: capsule, defs: defs, tablet: tablet, limb: limb,
    poseHand: poseHand, hand: hand, loop: loop, tabs: tabs };
  var queued = window.PPDQ || [];
  window.PPD = P;
  window.PPDQ = { push: function (f) {
    try { f(P, d3); } catch (e) {
      // Leave a trace that survives without devtools open.
      document.documentElement.setAttribute("data-ppd-error", String((e && e.stack) || e));
      if (window.console) console.error(e);
    }
  } };
  queued.forEach(window.PPDQ.push);
})();
