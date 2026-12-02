/* HERCOSS University — lesson widgets, sign-in state, protected lessons and progress. No dependencies.
   Widgets: tabs, syntax highlighting, copy, waveform viewer, circuit animations, quiz.
   Protected lessons arrive as HTML from api.hercoss.com (built by Hercoss from the private repository)
   and are initialised with the same widgets. */
(function () {
  "use strict";

  /* ============================================================ tabs
     Choosing a language in one tab group switches every group on the page. */
  function selectLang(id) {
    document.querySelectorAll("[data-hdl-tabs]").forEach(function (g) {
      if (!g.querySelector(':scope > .hdl-tabbar [data-tab="' + id + '"]')) return;
      g.querySelectorAll(":scope > .hdl-tabbar [data-tab]").forEach(function (b) {
        b.setAttribute("aria-selected", b.dataset.tab === id ? "true" : "false");
      });
      g.querySelectorAll(":scope > .hdl-pane").forEach(function (p) { p.hidden = p.dataset.pane !== id; });
    });
  }

  /* ============================================================ highlighting */
  var KW = {
    vhdl: "library use entity is port in out inout buffer end architecture of begin signal process wait for until loop while if then else elsif assert report severity type record array constant variable range when select with others downto to map generic component all function procedure return package body case null exit next and or xor not nand nor xnor rising_edge falling_edge",
    verilog: "module endmodule input output inout wire reg assign always initial begin end if else for while repeat forever integer posedge negedge or parameter localparam case casez casex endcase default generate endgenerate genvar function endfunction task endtask",
    systemverilog: "module endmodule input output inout wire reg logic bit byte int assign always always_comb always_ff always_latch initial begin end if else for foreach while repeat forever integer posedge negedge or parameter localparam case endcase default generate endgenerate genvar function endfunction task endtask assert property typedef enum struct packed unique priority interface endinterface modport package endpackage import"
  };
  var TYPES = { vhdl: "std_logic std_logic_vector std_ulogic unsigned signed natural integer boolean time string bit_vector bit" };
  function set(s) { var o = {}; (s || "").split(" ").forEach(function (w) { if (w) o[w] = 1; }); return o; }
  KW.spice = "tran op ac dc meas print let wrdata find at integ from to pulse sin pwl sw model control endc end title param include subckt ends foreach alter echo when max min avg pp tanh db linearize gt uic ic trig targ val rise fall cross deriv fourier cph ph mag while le floor sw";
  var KWS = { vhdl: set(KW.vhdl), verilog: set(KW.verilog), systemverilog: set(KW.systemverilog), spice: set(KW.spice) };
  var TYS = { vhdl: set(TYPES.vhdl), verilog: {}, systemverilog: {}, spice: {} };
  function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function rx(lang) {
    if (lang === "spice")   // SPICE netlist: "*" comment lines, ";" end-of-line comments, values with unit suffixes, .directives
      return /(^\s*\*.*$|;.*$)|("[^"]*")|(\b\d+(?:\.\d+)?(?:[eE][-+]?\d+)?(?:meg|[tgkmunpf])?\b)|(\.[A-Za-z]+\b)|([A-Za-z_][A-Za-z0-9_#]*)/gi;
    if (lang === "vhdl")
      return /(--.*$)|("(?:[^"])*")|('[01UXZWLH-]')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][A-Za-z0-9_]*)/g;
    return /(\/\/.*$|\/\*.*?\*\/)|("(?:[^"\\]|\\.)*")|(\d*'[sS]?[bdhoBDHO][0-9a-fA-FxzXZ_?]+|\b\d+(?:\.\d+)?\b)|(`[A-Za-z_]\w*|\$[A-Za-z_]\w*)|([A-Za-z_][A-Za-z0-9_]*)/g;
  }
  function highlight(line, lang) {
    var out = "", last = 0, m, re = rx(lang), v = lang === "vhdl";
    while ((m = re.exec(line))) {
      out += esc(line.slice(last, m.index));
      var t = m[0], cls = "";
      if (m[1]) cls = "c";
      else if (m[2] || (v && m[3])) cls = "s";
      else if (v ? m[4] : m[3]) cls = "n";
      else if (!v && m[4]) cls = "d";
      else {
        var w = (v || lang === "spice") ? t.toLowerCase() : t;
        if (KWS[lang][w]) cls = "k"; else if (TYS[lang][w]) cls = "t";
      }
      out += cls ? '<span class="' + cls + '">' + esc(t) + "</span>" : esc(t);
      last = re.lastIndex;
    }
    return out + esc(line.slice(last));
  }

  /* ============================================================ waveform viewer
     data: {unit, end, signals:[{name, changes:[[t, v], ...]}]}; v is "0","1","x","u","z" or a bus value */
  var NS = "http://www.w3.org/2000/svg";
  function el(tag, attrs, parent) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function niceStep(span, px) {
    var raw = span / Math.max(2, Math.floor(px / 90));
    var p = Math.pow(10, Math.floor(Math.log10(raw))), f = raw / p;
    return (f <= 1 ? 1 : f <= 2 ? 2 : f <= 5 ? 5 : 10) * p;
  }
  function valueAt(ch, t) {
    var v = ch[0][1];
    for (var i = 0; i < ch.length && ch[i][0] <= t; i++) v = ch[i][1];
    return String(v).toUpperCase() === "U" ? "U" : v;
  }
  function drawWave(box) {
    var d = JSON.parse(box.dataset.wave), zoom = 1;
    box.innerHTML = "";
    var tools = document.createElement("div"); tools.className = "wave-tools";
    var zin = document.createElement("button"), zout = document.createElement("button");
    zin.type = zout.type = "button"; zin.textContent = "+"; zout.textContent = "−";
    zin.title = box.dataset.zin || "Zoom in"; zout.title = box.dataset.zout || "Zoom out";
    var readout = document.createElement("span"); readout.className = "wave-readout";
    tools.append(zout, zin, readout);
    var scroller = document.createElement("div"); scroller.className = "wave-scroll";
    box.append(tools, scroller);

    function render() {
      scroller.innerHTML = "";
      var LBL = 86, ROW = 38, TOP = 26, H = TOP + ROW * d.signals.length + 8;
      var plot = Math.max(320, (box.clientWidth - LBL - 16) * zoom);
      var W = LBL + plot + 40, sx = function (t) { return LBL + (t / d.end) * plot; };
      var svg = el("svg", { width: W, height: H, viewBox: "0 0 " + W + " " + H, class: "wave-svg", role: "img" }, scroller);
      var step = niceStep(d.end, plot);
      for (var t = 0; t <= d.end + 1e-9; t += step) {
        el("line", { x1: sx(t), x2: sx(t), y1: TOP - 4, y2: H - 6, class: "wave-grid" }, svg);
        el("text", { x: sx(t) + 3, y: 14, class: "wave-tick" }, svg).textContent = (+t.toFixed(3)) + " " + d.unit;
      }
      d.signals.forEach(function (s, i) {
        var y0 = TOP + i * ROW, hi = y0 + 6, lo = y0 + ROW - 10, mid = (hi + lo) / 2;
        el("text", { x: 4, y: mid + 5, class: "wave-name" }, svg).textContent = s.name;
        var ch = s.changes.concat([[d.end, null]]);
        var path = "", bits = s.changes.every(function (c) { return String(c[1]).length === 1; });
        for (var k = 0; k < ch.length - 1; k++) {
          var x1 = sx(ch[k][0]), x2 = sx(ch[k + 1][0]), v = String(ch[k][1]).toLowerCase();
          if (bits) {
            if (v === "x" || v === "u") {
              if (path) { el("path", { d: path, class: "wave-line" }, svg); path = ""; }
              el("rect", { x: x1, y: hi, width: x2 - x1, height: lo - hi, class: v === "u" ? "wave-u" : "wave-x" }, svg);
              if (x2 - x1 > 14) el("text", { x: (x1 + x2) / 2, y: mid + 4, class: "wave-busv", "text-anchor": "middle" }, svg).textContent = v === "u" ? "U" : "X";
              continue;
            }
            var y = v === "1" ? hi : v === "z" ? mid : lo;
            path += (path ? " L" : "M") + x1 + "," + y + " L" + x2 + "," + y;
          } else {
            var e = Math.min(4, (x2 - x1) / 3);
            el("path", { d: "M" + x1 + "," + mid + " L" + (x1 + e) + "," + hi + " L" + (x2 - e) + "," + hi + " L" + x2 + "," + mid + " L" + (x2 - e) + "," + lo + " L" + (x1 + e) + "," + lo + " Z", class: "wave-bus" }, svg);
            if (x2 - x1 > 22) el("text", { x: (x1 + x2) / 2, y: mid + 4, class: "wave-busv", "text-anchor": "middle" }, svg).textContent = ch[k][1];
          }
        }
        if (path) el("path", { d: path, class: "wave-line" }, svg);
      });
      var cur = el("line", { x1: -10, x2: -10, y1: TOP - 4, y2: H - 6, class: "wave-cursor" }, svg);
      svg.addEventListener("mousemove", function (ev) {
        var r = svg.getBoundingClientRect(), x = ev.clientX - r.left;
        if (x < LBL) return;
        var t = Math.max(0, Math.min(d.end, ((x - LBL) / plot) * d.end));
        cur.setAttribute("x1", x); cur.setAttribute("x2", x);
        readout.textContent = "t = " + (+t.toFixed(2)) + " " + d.unit + "   " + d.signals.map(function (s) {
          return s.name + "=" + valueAt(s.changes, t);
        }).join("  ");
      });
    }
    zin.addEventListener("click", function () { zoom = Math.min(16, zoom * 2); render(); });
    zout.addEventListener("click", function () { zoom = Math.max(1, zoom / 2); render(); });
    render();
    var w = box.clientWidth;
    window.addEventListener("resize", function () { if (box.clientWidth !== w) { w = box.clientWidth; render(); } });
  }


  /* ============================================================ analog plot (ngspice results)
     data: {x:{name, unit}, xs:[...], series:[{name, unit, color, y:[...]}]}; one panel per series, shared x axis */
  function fmt(v) {
    var a = Math.abs(v);
    if (a !== 0 && (a < 1e-3 || a >= 1e5)) return v.toExponential(2);
    return String(+v.toPrecision(4));
  }
  function niceRange(lo, hi) {
    if (hi - lo < 1e-12) { var c = hi; lo = c - (Math.abs(c) || 1) * 0.5; hi = c + (Math.abs(c) || 1) * 0.5; }
    var pad = (hi - lo) * 0.08, lo0 = lo; lo -= pad; hi += pad;
    if (lo0 >= 0 && lo < 0) lo = 0;
    var st = niceStep(hi - lo, 90 * 3); lo = Math.floor(lo / st + 1e-9) * st; hi = Math.ceil(hi / st - 1e-9) * st;
    return [lo, hi, st];
  }
  function drawPlot(box) {
    var d = JSON.parse(box.dataset.plot);
    var readout = document.createElement("div"); readout.className = "plot-readout"; box.appendChild(readout);
    var holder = document.createElement("div"); box.appendChild(holder);
    var xs = d.xs, n = xs.length;
    function render() {
      holder.innerHTML = "";
      var W = Math.max(320, box.clientWidth), LBL = 70, R = 16, PH = 130, GAP = 22, TOP = 10;
      var panels = [];                          // series with the same "panel" share one frame and one scale
      d.series.forEach(function (s, k) {
        var key = s.panel != null ? s.panel : "s" + k, P = null;
        panels.forEach(function (q) { if (q.key === key) P = q; });
        if (!P) { P = { key: key, list: [] }; panels.push(P); }
        P.list.push(s);
      });
      var H = TOP + panels.length * (PH + GAP) + 18, pw = W - LBL - R;
      var x0 = xs[0], x1 = xs[n - 1], LOG = !!d.x.log;
      function lx(x) { return LOG ? Math.log10(x) : x; }
      function sx(x) { return LBL + (lx(x) - lx(x0)) / (lx(x1) - lx(x0)) * pw; }
      var svg = el("svg", { width: W, height: H, viewBox: "0 0 " + W + " " + H, class: "plot-svg", role: "img" }, holder);
      var xst = niceStep(x1 - x0, pw);
      panels.forEach(function (P, k) {
        var top = TOP + k * (PH + GAP), lo = Infinity, hi = -Infinity;
        P.list.forEach(function (s) { lo = Math.min(lo, Math.min.apply(null, s.y)); hi = Math.max(hi, Math.max.apply(null, s.y)); });
        var rg = niceRange(lo, hi); lo = rg[0]; hi = rg[1];
        function sy(v) { return top + PH - (v - lo) / (hi - lo) * PH; }
        el("rect", { x: LBL, y: top, width: pw, height: PH, class: "plot-bg" }, svg);
        for (var v = lo; v <= hi + rg[2] / 2; v += rg[2]) {
          el("line", { x1: LBL, x2: LBL + pw, y1: sy(v), y2: sy(v), class: "plot-grid" }, svg);
          el("text", { x: LBL - 6, y: sy(v) + 4, class: "plot-tick", "text-anchor": "end" }, svg).textContent = fmt(+v.toPrecision(6));
        }
        var ticks = [];
        if (LOG) { for (var e = Math.ceil(Math.log10(x0) - 1e-9); e <= Math.log10(x1) + 1e-9; e++) ticks.push(Math.pow(10, e)); }
        else { for (var t = Math.ceil(x0 / xst) * xst; t <= x1 + xst / 1e6; t += xst) ticks.push(t); }
        ticks.forEach(function (t) {
          el("line", { x1: sx(t), x2: sx(t), y1: top, y2: top + PH, class: "plot-grid" }, svg);
          var lab = LOG ? (t >= 1e6 ? t / 1e6 + " M" : t >= 1e3 ? t / 1e3 + " k" : t + " ") + d.x.unit : fmt(+t.toPrecision(6)) + " " + d.x.unit;
          if (k === panels.length - 1) el("text", { x: sx(t), y: top + PH + 16, class: "plot-tick", "text-anchor": "middle" }, svg).textContent = lab;
        });
        P.list.forEach(function (s, j) {
          el("text", { x: LBL + 8, y: d.legend === "bottom" ? top + PH - 8 - (P.list.length - 1 - j) * 16 : top + 16 + j * 16, class: "plot-name", fill: s.color }, svg).textContent = s.name + " [" + s.unit + "]";
          var pts = [];
          for (var i = 0; i < n; i++) pts.push((i ? "L" : "M") + sx(xs[i]).toFixed(1) + "," + sy(s.y[i]).toFixed(1));
          el("path", { d: pts.join(""), class: "plot-line", stroke: s.color }, svg);
          s._sy = sy;
        });
      });
      var cur = el("line", { x1: -10, x2: -10, y1: TOP, y2: H - 18, class: "wave-cursor" }, svg);
      var dots = d.series.map(function (s) { return el("circle", { r: 4, cx: -10, cy: -10, fill: s.color }, svg); });
      function show(px) {
        var x = LOG ? Math.pow(10, lx(x0) + (px - LBL) / pw * (lx(x1) - lx(x0))) : x0 + (px - LBL) / pw * (x1 - x0);
        var i = 0, a = 0, b = n - 1;
        while (b - a > 1) { var m = (a + b) >> 1; if (xs[m] <= x) a = m; else b = m; }
        i = (x - xs[a] < xs[b] - x) ? a : b;
        cur.setAttribute("x1", sx(xs[i])); cur.setAttribute("x2", sx(xs[i]));
        readout.textContent = d.x.name + " = " + fmt(xs[i]) + " " + d.x.unit + "    " + d.series.map(function (s, k) {
          dots[k].setAttribute("cx", sx(xs[i])); dots[k].setAttribute("cy", s._sy(s.y[i]));
          return s.name + " = " + fmt(s.y[i]) + " " + s.unit;
        }).join("    ");
      }
      svg.addEventListener("mousemove", function (ev) {
        var r = svg.getBoundingClientRect(), px = (ev.clientX - r.left) * (W / r.width);
        if (px >= LBL && px <= LBL + pw) show(px);
      });
      show(LBL + pw / 2);
    }
    render();
    var w = box.clientWidth;
    window.addEventListener("resize", function () { if (box.clientWidth !== w) { w = box.clientWidth; render(); } });
  }

  /* ============================================================ animations */
  function switches(root, st, paint, stop) {
    root.querySelectorAll("[data-in]").forEach(function (b) {
      b.addEventListener("click", function () { if (stop) stop(); st[b.dataset.in] ^= 1; paint(); });
      b.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); b.dispatchEvent(new Event("click")); }
      });
    });
  }
  function light(root, v) {
    root.querySelectorAll("[data-sig]").forEach(function (e) { e.classList.toggle("on", v[e.dataset.sig] === 1); });
  }
  var ANIM = {
    "half-adder": function (root) {
      var st = { a: 0, b: 0 }, timer = null, play = root.querySelector("[data-play]");
      function paint() {
        var v = { a: st.a, b: st.b, s: st.a ^ st.b, c: st.a & st.b };
        light(root, v);
        root.querySelectorAll("[data-val]").forEach(function (e) { e.textContent = v[e.dataset.val]; });
        root.querySelectorAll("[data-row]").forEach(function (e) { e.classList.toggle("now", e.dataset.row === "" + st.a + st.b); });
      }
      function stop() { if (timer) { clearInterval(timer); timer = null; play.textContent = play.dataset.play; } }
      switches(root, st, paint, stop);
      root.querySelectorAll("[data-row]").forEach(function (r) {
        r.addEventListener("click", function () { stop(); st.a = +r.dataset.row[0]; st.b = +r.dataset.row[1]; paint(); });
      });
      play.addEventListener("click", function () {
        if (timer) return stop();
        var n = st.a * 2 + st.b;
        timer = setInterval(function () { n = (n + 1) % 4; st.a = n >> 1; st.b = n & 1; paint(); }, 1300);
        play.textContent = play.dataset.stop;
      });
      paint();
    },
    "seatbelt": function (root) {
      var st = { seat: 0, belt: 0, engine: 0 };
      function paint() {
        var u = st.seat & (st.belt ^ 1);
        light(root, { seat: st.seat, belt: st.belt, nbelt: st.belt ^ 1, engine: st.engine, u: u, light: u, beep: u & st.engine });
        root.querySelectorAll("[data-txt]").forEach(function (e) { e.textContent = st[e.dataset.txt] ? e.dataset.v1 : e.dataset.v0; });
      }
      switches(root, st, paint);
      var btn = root.querySelector("[data-inside]");
      btn.addEventListener("click", function () {
        var open = root.classList.toggle("sb-open");
        btn.textContent = open ? btn.dataset.hide : btn.dataset.show;
      });
      paint();
    },
    "tv-selector": function (root) {
      var st = { s0: 0, s1: 0, s2: 0, s3: 0 }, sel = 0;
      var icons = Array.prototype.map.call(root.querySelectorAll("[data-pick]"), function (b) { return b.textContent.trim().split(" ")[0]; });
      function paint() {
        var y = st["s" + sel];
        light(root, { s0: st.s0, s1: st.s1, s2: st.s2, s3: st.s3, y: y, selw: 1 });
        root.querySelectorAll("[data-val]").forEach(function (e) { e.textContent = e.dataset.val === "y" ? y : st[e.dataset.val]; });
        root.querySelectorAll("[data-path]").forEach(function (e) {
          e.classList.toggle("sel", +e.dataset.path === sel); e.classList.toggle("on", +e.dataset.path === sel && y === 1);
        });
        root.querySelectorAll("[data-pick]").forEach(function (b) { b.classList.toggle("now", +b.dataset.pick === sel); });
        root.querySelector("[data-screen]").textContent = icons[sel];
        root.querySelector("[data-sel-bits]").textContent = (sel >> 1) + "" + (sel & 1);
      }
      switches(root, st, paint);
      root.querySelectorAll("[data-pick]").forEach(function (b) {
        b.addEventListener("click", function () { sel = +b.dataset.pick; paint(); });
      });
      paint();
    },
    "seven-seg": function (root) {
      var SEG = ["0111111", "0000110", "1011011", "1001111", "1100110", "1101101", "1111101", "0000111", "1111111", "1101111"];
      var n = 0;
      function paint() {
        var code = SEG[n] || "0000000", v = {};
        for (var b = 0; b < 4; b++) v["b" + b] = (n >> b) & 1;
        light(root, v);
        root.querySelectorAll("[data-bv]").forEach(function (e) { e.textContent = (n >> +e.dataset.bv) & 1; });
        root.querySelector("[data-dec]").textContent = n + (n > 9 ? "  →  " + root.dataset.dark : "");
        root.querySelector("[data-code]").textContent = code;
        root.querySelectorAll("[data-seg]").forEach(function (e) {
          e.classList.toggle("on", code["gfedcba".indexOf(e.dataset.seg)] === "1");
        });
      }
      root.querySelectorAll("[data-bit]").forEach(function (g) {
        function flip() { n ^= 1 << +g.dataset.bit; paint(); }
        g.addEventListener("click", flip);
        g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } });
      });
      root.querySelectorAll("[data-step]").forEach(function (b) {
        b.addEventListener("click", function () { n = (n + +b.dataset.step + 16) % 16; paint(); });
      });
      paint();
    },
    "testbench": function (root) {
      var run = root.querySelector("[data-run]"), broken = root.querySelector("[data-broken]");
      var timer = null, i = 0, errors = 0;
      function q(sel) { return root.querySelector(sel); }
      function reset() {
        i = 0; errors = 0;
        root.querySelectorAll("[data-row]").forEach(function (r) { r.classList.remove("ok", "bad"); r.querySelector("[data-rowt]").textContent = "—"; });
        q("[data-verdict]").textContent = ""; q("[data-verdict]").classList.remove("ok", "bad");
        q("[data-cmp]").classList.remove("ok", "bad"); q("[data-mark]").textContent = "=";
        q("[data-dutname]").textContent = broken.checked ? "DUT (!)" : "DUT";
      }
      function step() {
        var a = i & 1, b = (i >> 1) & 1, c = (i >> 2) & 1;
        var exp = (a + b + c) >= 2 ? 1 : 0;
        var dut = broken.checked ? ((a & b) | (b & c)) : ((a & b) | (a & c) | (b & c));
        var good = dut === exp;
        if (!good) errors++;
        q("[data-smoke]").textContent = "" + c + b + a;
        q("[data-step]").textContent = (i + 1) + " / 8";
        q("[data-dut]").textContent = "alarm = " + dut;
        q("[data-ref]").textContent = q("[data-ref]").textContent.replace(/[01]$/, exp);
        q("[data-cmp]").classList.toggle("ok", good); q("[data-cmp]").classList.toggle("bad", !good);
        q("[data-mark]").textContent = good ? "✓" : "✗";
        var row = root.querySelector('[data-row="' + i + '"]');
        row.classList.add(good ? "ok" : "bad");
        row.querySelector("[data-rowt]").textContent = (i * 10 + 15) + " ns  " + c + b + a + " → " + dut + (good ? "  " + root.dataset.ok : "  " + root.dataset.bad);
        q("[data-clkwave]").classList.toggle("tick");
        i++;
        if (i === 8) {
          clearInterval(timer); timer = null; run.textContent = run.dataset.again;
          var v = q("[data-verdict]");
          v.textContent = errors ? root.dataset.fail.replace("%d", errors) : root.dataset.pass;
          v.classList.toggle("ok", !errors); v.classList.toggle("bad", !!errors);
        }
      }
      run.addEventListener("click", function () {
        if (timer) return;
        reset(); run.textContent = run.dataset.play; step();
        timer = setInterval(step, 900);
      });
      broken.addEventListener("change", function () { if (timer) { clearInterval(timer); timer = null; } reset(); run.textContent = run.dataset.play; });
      reset();
    },
    "flashlight": function (root) {
      var V = 4.5, R = 15, closed = 0, elec = 0, off = 0, last = 0, raf = 0;
      var loop = root.querySelector("[data-loop]"), L = loop.getTotalLength(), N = 22, dots = [];
      var g = root.querySelector("[data-dots]");
      for (var i = 0; i < N; i++) dots.push(el("circle", { r: 4.5, class: "fl-dot" }, g));
      if ((document.documentElement.lang || "en").slice(0, 2) === "de")
        root.querySelectorAll("[data-bats] [data-v]").forEach(function (b) { b.textContent = b.textContent.replace(".", ","); });
      var dec = (document.documentElement.lang || "en").slice(0, 2) === "de" ? "," : ".";
      function num(x, d) { return x.toFixed(d).replace(".", dec); }
      function place() {
        for (var i = 0; i < N; i++) {
          var p = loop.getPointAtLength((((i / N) * L + off) % L + L) % L);
          dots[i].setAttribute("cx", p.x); dots[i].setAttribute("cy", p.y);
        }
      }
      function frame(t) {
        var dt = last ? Math.min(0.05, (t - last) / 1000) : 0; last = t;
        var I = closed ? V / R : 0;
        off += (elec ? -1 : 1) * I * 260 * dt;          // speed on screen ∝ current
        place();
        raf = closed ? requestAnimationFrame(frame) : 0;
        if (!raf) last = 0;
      }
      function paint() {
        var I = closed ? V / R : 0;
        root.querySelector("[data-vbat]").textContent = num(V, 1) + " V";
        root.querySelector("[data-rv]").textContent = num(V, 1) + " V";
        root.querySelector("[data-ri]").textContent = closed ? num(I * 1000, 0) + " mA" : "0 mA";
        root.querySelector("[data-rq]").textContent = closed ? num(I, 2) + " C/s" : "0";
        root.querySelector("[data-rq2]").textContent = closed ? "≈ " + num(I / 1.602e-19 / 1e18, 1) + "·10¹⁸ e⁻/s" : "";
        var lev = root.querySelector("[data-lever]");
        lev.setAttribute("x2", closed ? 368 : 364); lev.setAttribute("y2", closed ? 60 : 30);
        var st = root.querySelector("[data-swtxt]"); st.textContent = closed ? st.dataset.v1 : st.dataset.v0;
        root.querySelectorAll(".fl-w").forEach(function (w) { w.classList.toggle("on", !!closed); });
        var b = Math.min(1, (I * I * R) / 5.4);            // brightness from power, 9 V = full
        root.querySelector("[data-glow]").style.opacity = closed ? 0.15 + 0.85 * b : 0;
        root.querySelector("[data-fil]").classList.toggle("on", !!closed);
        var m = root.querySelector("[data-mode]"); m.textContent = elec ? m.dataset.elec : m.dataset.conv;
        var rd = root.querySelector("[data-rdir]"); rd.textContent = elec ? rd.dataset.v1 : rd.dataset.v0;
        root.classList.toggle("fl-elec", !!elec);
        root.querySelectorAll("[data-bats] [data-v]").forEach(function (x) { x.classList.toggle("secundario", +x.dataset.v !== V); });
        if (closed && !raf) raf = requestAnimationFrame(frame);
      }
      var sw = root.querySelector("[data-switch]");
      sw.addEventListener("click", function () { closed ^= 1; paint(); });
      sw.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); closed ^= 1; paint(); } });
      root.querySelectorAll("[data-bats] [data-v]").forEach(function (x) { x.addEventListener("click", function () { V = +x.dataset.v; paint(); }); });
      root.querySelector("[data-mode]").addEventListener("click", function () { elec ^= 1; paint(); });
      place(); paint();
    },
    "volt-stairs": function (root) {
      var Vn = { "0": 0, a: 1.5, b: 3, c: 4.5 }, Y = { "0": 290, a: 210, b: 130, c: 50 };
      var pick = { red: "c", black: "0" };
      if ((document.documentElement.lang || "en").slice(0, 2) === "de")
        root.querySelectorAll(".vs-levels text, .vs-cv").forEach(function (t) { t.textContent = t.textContent.replace(".", ","); });
      var jack = { red: [648, 240], black: [722, 240] };
      var dec = (document.documentElement.lang || "en").slice(0, 2) === "de" ? "," : ".";
      function paint() {
        ["red", "black"].forEach(function (k, j) {
          var x = 185 - 22, y = Y[pick[k]] + (j ? 12 : -12);
          var pr = root.querySelector('[data-probe="' + k + '"]'); pr.setAttribute("cx", x); pr.setAttribute("cy", y);
          var jx = jack[k][0], jy = jack[k][1];
          root.querySelector('[data-cable="' + k + '"]').setAttribute("d", "M" + x + "," + y + " C" + (x + 160) + "," + (y + 40) + " " + (jx - 60) + "," + (jy + 80) + " " + jx + "," + jy);
          root.querySelectorAll('[data-pick="' + k + '"] [data-k]').forEach(function (b) { b.classList.toggle("secundario", b.dataset.k !== pick[k]); });
        });
        var v = Vn[pick.red] - Vn[pick.black];
        root.querySelector("[data-read]").textContent = (v < 0 ? "−" : " ") + Math.abs(v).toFixed(2).replace(".", dec);
        root.querySelector("[data-formula]").textContent = "V(" + pick.red + ") − V(" + pick.black + ")";
        root.querySelectorAll("[data-node]").forEach(function (n) {
          n.classList.toggle("on", n.dataset.node === pick.red || n.dataset.node === pick.black);
        });
      }
      root.querySelectorAll("[data-pick] [data-k]").forEach(function (b) {
        b.addEventListener("click", function () { pick[b.parentNode.dataset.pick] = b.dataset.k; paint(); });
      });
      root.querySelectorAll("[data-node]").forEach(function (n) {
        n.addEventListener("click", function (e) { pick[e.shiftKey ? "black" : "red"] = n.dataset.node; paint(); });
      });
      paint();
    },
    "ohm-explorer": function (root) {
      var R = 100, V = 5, RS = [100, 220, 470, 1000];
      var dec = (document.documentElement.lang || "en").slice(0, 2) === "de" ? "," : ".";
      function num(x, d) { return x.toFixed(d).replace(".", dec); }
      function gx(v) { return v / 12 * 320; }
      function gy(ma) { return 250 - Math.min(125, ma) * 2; }
      var lines = root.querySelector("[data-lines]"), L = {};
      RS.forEach(function (r) {
        var vmax = Math.min(12, 0.125 * r);              // stay inside the 125 mA frame
        L[r] = el("line", { x1: 0, y1: 250, x2: gx(vmax), y2: gy(vmax / r * 1000), class: "oh-line" }, lines);
        var t = el("text", { x: gx(vmax) - 4, y: gy(vmax / r * 1000) - 6, class: "oh-ltag", "text-anchor": "end" }, lines);
        t.textContent = r >= 1000 ? "1 kΩ" : r + " Ω"; L[r].tag = t;
      });
      function paint() {
        var I = V / R, P = V * I;
        root.querySelector("[data-ov]").textContent = num(V, 1) + " V";
        root.querySelector("[data-oi]").textContent = num(I * 1000, I * 1000 < 10 ? 1 : 0) + " mA";
        root.querySelector("[data-or]").textContent = R >= 1000 ? "1 kΩ" : R + " Ω";
        root.querySelector("[data-op]").textContent = "P = " + num(P, P < 0.1 ? 3 : 2) + " W";
        root.querySelector("[data-warn]").style.opacity = P > 0.25 ? 1 : 0;
        root.querySelector("[data-heat]").style.opacity = Math.min(1, P / 0.5);
        root.querySelector("[data-resz]").classList.toggle("hot", P > 0.25);
        root.querySelectorAll("[data-ohmw]").forEach(function (w) { w.classList.toggle("on", V > 0); });
        RS.forEach(function (r) { L[r].classList.toggle("now", r === R); L[r].tag.classList.toggle("now", r === R); });
        var d = root.querySelector("[data-dot]");
        d.setAttribute("cx", gx(V)); d.setAttribute("cy", gy(I * 1000));
        d.classList.toggle("out", I * 1000 > 125);
        root.querySelectorAll("[data-rs] [data-r]").forEach(function (b) { b.classList.toggle("secundario", +b.dataset.r !== R); });
      }
      root.querySelectorAll("[data-rs] [data-r]").forEach(function (b) { b.addEventListener("click", function () { R = +b.dataset.r; paint(); }); });
      root.querySelector("[data-vin]").addEventListener("input", function (e) { V = +e.target.value; paint(); });
      paint();
    },
    "color-code": function (root) {
      var COL = [["#111418", "black"], ["#7a4a24", "brown"], ["#d93b2b", "red"], ["#f08a24", "orange"], ["#f2d33d", "yellow"],
                 ["#3aa655", "green"], ["#3d6fd9", "blue"], ["#8e5bc9", "violet"], ["#8a8f96", "grey"], ["#f4f4f4", "white"]];
      var TOL = { gold: ["#c9a43a", 5], silver: ["#c4c9cf", 10], brown: ["#7a4a24", 1] }, TK = ["gold", "silver", "brown"];
      var st = { d1: 2, d2: 2, m: 1, t: "gold" };
      var dec = (document.documentElement.lang || "en").slice(0, 2) === "de" ? "," : ".";
      function fmtR(v) {
        var u = "", x = v;
        if (v >= 1e6) { x = v / 1e6; u = "M"; } else if (v >= 1e3) { x = v / 1e3; u = "k"; }
        return String(+x.toPrecision(3)).replace(".", dec) + " " + u + "Ω";
      }
      function paint() {
        ["d1", "d2", "m"].forEach(function (k) { root.querySelector('[data-band="' + k + '"] rect').setAttribute("fill", COL[st[k]][0]); });
        root.querySelector('[data-band="t"] rect').setAttribute("fill", TOL[st.t][0]);
        var v = (st.d1 * 10 + st.d2) * Math.pow(10, st.m);
        root.querySelector("[data-ccval]").textContent = fmtR(v) + "  ±" + TOL[st.t][1] + " %";
        root.querySelector("[data-ccmath]").textContent = st.d1 + " " + st.d2 + " × 10^" + st.m + " = " + fmtR(v);
      }
      function cycle(k) {
        if (k === "t") st.t = TK[(TK.indexOf(st.t) + 1) % TK.length];
        else if (k === "d1") st.d1 = st.d1 % 9 + 1;          // the first digit is never black
        else st[k] = (st[k] + 1) % (k === "m" ? 7 : 10);
        paint();
      }
      root.querySelectorAll("[data-band]").forEach(function (b) {
        b.addEventListener("click", function () { cycle(b.dataset.band); });
        b.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); cycle(b.dataset.band); } });
      });
      root.querySelectorAll("[data-preset]").forEach(function (b) {
        b.addEventListener("click", function () { var p = b.dataset.preset.split(","); st = { d1: +p[0], d2: +p[1], m: +p[2], t: p[3] }; paint(); });
      });
      paint();
    },
    "series-parallel": function (root) {
      var mode = "series", R = { 1: 1000, 2: 2000 }, V = 12;
      var dec = (document.documentElement.lang || "en").slice(0, 2) === "de" ? "," : ".";
      function num(x, d) { return x.toFixed(d).replace(".", dec); }
      function kO(r) { return r >= 1000 ? String(+(r / 1000).toFixed(2)).replace(".", dec) + " kΩ" : Math.round(r) + " Ω"; }
      function mA(i) { return num(i * 1000, 2) + " mA"; }
      var law = root.querySelector("[data-lawname]");
      function paint() {
        root.querySelectorAll("[data-show]").forEach(function (g) { g.style.display = g.dataset.show === mode ? "" : "none"; });
        root.querySelectorAll("[data-rl]").forEach(function (t) { t.textContent = "R" + t.dataset.rl + " = " + kO(R[t.dataset.rl]); });
        var Rt, It;
        if (mode === "series") {
          Rt = R[1] + R[2]; It = V / Rt;
          var v1 = It * R[1], v2 = It * R[2];
          root.querySelector("[data-sv1]").textContent = "V1 = " + num(v1, 2) + " V";
          root.querySelector("[data-sv2]").textContent = "V2 = " + num(v2, 2) + " V";
          root.querySelector("[data-si]").textContent = "I = " + mA(It);
          law.textContent = root.dataset.kvl || "KVL";
          root.querySelector("[data-law1]").textContent = "12 V = V1 + V2";
          root.querySelector("[data-law2]").textContent = "12 = " + num(v1, 2) + " + " + num(v2, 2);
        } else {
          Rt = R[1] * R[2] / (R[1] + R[2]); It = V / Rt;
          var i1 = V / R[1], i2 = V / R[2];
          root.querySelector("[data-pi]").textContent = "I = " + mA(It);
          root.querySelector("[data-pi1]").textContent = "I1 = " + mA(i1);
          root.querySelector("[data-pi2]").textContent = "I2 = " + mA(i2);
          law.textContent = root.dataset.kcl || "KCL";
          root.querySelector("[data-law1]").textContent = "I = I1 + I2";
          root.querySelector("[data-law2]").textContent = num(It * 1000, 2) + " = " + num(i1 * 1000, 2) + " + " + num(i2 * 1000, 2);
        }
        root.querySelector("[data-rt]").textContent = kO(Rt);
        root.querySelector("[data-it]").textContent = mA(It);
        root.querySelectorAll("[data-mode] [data-m]").forEach(function (b) { b.classList.toggle("secundario", b.dataset.m !== mode); });
        [1, 2].forEach(function (k) {
          root.querySelectorAll('[data-pick="' + k + '"] [data-r]').forEach(function (b) { b.classList.toggle("secundario", +b.dataset.r !== R[k]); });
        });
      }
      root.querySelectorAll("[data-mode] [data-m]").forEach(function (b) { b.addEventListener("click", function () { mode = b.dataset.m; paint(); }); });
      root.querySelectorAll("[data-pick] [data-r]").forEach(function (b) {
        b.addEventListener("click", function () { R[b.parentNode.dataset.pick] = +b.dataset.r; paint(); });
      });
      paint();
    },
    "divider": function (root) {
      var a = 0.5, RL = 0, VIN = 10, RT = 10000;
      var dec = (document.documentElement.lang || "en").slice(0, 2) === "de" ? "," : ".";
      function num(x, d) { return x.toFixed(d).replace(".", dec); }
      function kO(r) { return r >= 1000 ? num(r / 1000, r % 1000 ? 1 : 0) + " kΩ" : Math.round(r) + " Ω"; }
      function paint() {
        var r2 = a * RT, r1 = RT - r2, rp = RL ? (r2 * RL) / (r2 + RL || 1) : r2;
        var vout = r1 + rp > 0 ? VIN * rp / (r1 + rp) : 0, ideal = VIN * a;
        var y = 280 - a * 220;
        root.querySelector("[data-wiper]").setAttribute("transform", "translate(0," + y + ")");
        root.querySelector("[data-topfill]").setAttribute("height", Math.max(0, y - 64));
        root.querySelector("[data-outv]").setAttribute("d", "M420," + y + " V170");
        root.querySelector("[data-r1]").textContent = "R1 = " + kO(r1);
        root.querySelector("[data-r2]").textContent = "R2 = " + kO(r2);
        root.querySelector("[data-vout]").textContent = num(vout, 2);
        root.querySelector("[data-videal]").textContent = (root.dataset.ideal || "ideal") + ": " + num(ideal, 2) + " V";
        root.querySelector("[data-vloss]").textContent = RL && ideal - vout > 0.005 ? "−" + num(ideal - vout, 2) + " V" : "";
        root.querySelector("[data-loadg]").style.display = RL ? "" : "none";
        root.querySelector("[data-lname]").textContent = RL ? "R_load = " + kO(RL) : "";
        root.querySelectorAll("[data-loads] [data-l]").forEach(function (b) { b.classList.toggle("secundario", +b.dataset.l !== RL); });
      }
      root.querySelector("[data-pos]").addEventListener("input", function (e) { a = +e.target.value / 100; paint(); });
      root.querySelectorAll("[data-loads] [data-l]").forEach(function (b) { b.addEventListener("click", function () { RL = +b.dataset.l; paint(); }); });
      paint();
    },
    "multimeter": function (root) {
      var mode = "V", where = "r2", power = 1;
      var dec = (document.documentElement.lang || "en").slice(0, 2) === "de" ? "," : ".";
      function num(x, d) { return x.toFixed(d).replace(".", dec); }
      var P = { r2: [[420, 112], [420, 240]], series: [[300, 290], [240, 290]], bat: [[150, 60], [150, 290]] };
      var J = { hi: [650, 250], a: [740, 250], com: [695, 250] };
      var T = root.dataset, txt = {};
      ["vr2", "vseries", "vbat", "ar2", "aseries", "abat", "ron", "rr2", "rseries", "rbat"].forEach(function (k) { txt[k] = root.dataset["t" + k] || k; });
      function outcome() {
        if (mode === "R" && power) return ["Err", "Ω", 0, "ron"];
        if (!power && mode !== "R") return ["0" + dec + "00", mode === "V" ? "V" : "mA", 0, "off"];
        if (mode === "V") {
          if (where === "r2") return [num(9 * (2000 * 1e7 / (2000 + 1e7)) / (1000 + 2000 * 1e7 / (2000 + 1e7)), 2), "V", 1, "vr2"];
          if (where === "series") return [num(9 - 9 / (3000 + 1e7) * 3000, 2), "V", 0, "vseries"];
          return ["9" + dec + "00", "V", 1, "vbat"];
        }
        if (mode === "A") {
          if (where === "r2") return [num(9 / 1001 * 1000, 2), "mA", 0, "ar2"];
          if (where === "series") return [num(9 / 3001 * 1000, 2), "mA", 1, "aseries"];
          return ["FUSE", "", 0, "abat"];
        }
        if (where === "r2") return ["2" + dec + "000", "kΩ", 1, "rr2"];
        if (where === "series") return ["OL", "", 1, "rseries"];
        return ["3" + dec + "000", "kΩ", 1, "rbat"];
      }
      function paint() {
        var o = outcome();
        var pts = P[where], jr = mode === "A" ? J.a : J.hi;
        [["red", pts[0], jr], ["black", pts[1], J.com]].forEach(function (c) {
          var pr = root.querySelector('[data-probe="' + c[0] + '"]'); pr.setAttribute("cx", c[1][0]); pr.setAttribute("cy", c[1][1]);
          var x = c[1][0], y = c[1][1], jx = c[2][0], jy = c[2][1];
          root.querySelector('[data-cable="' + c[0] + '"]').setAttribute("d", "M" + x + "," + y + " C" + (x + 120) + "," + (y + 60) + " " + (jx - 30) + "," + (jy + 40) + " " + jx + "," + jy);
        });
        var series = where === "series";
        root.querySelector("[data-gapwire]").style.display = series ? "none" : "";
        root.querySelectorAll("[data-gap]").forEach(function (g) { g.style.display = series ? "" : "none"; });
        root.querySelectorAll("[data-off]").forEach(function (g) { g.style.display = power ? "none" : ""; });
        var flowing = power && !(mode === "V" && series) && !(mode === "R");
        root.querySelectorAll("[data-mw]").forEach(function (w) { w.classList.toggle("on", !!flowing); });
        root.querySelector("[data-batv]").textContent = power ? "9 V" : "—";
        root.querySelector("[data-mread]").textContent = o[0];
        root.querySelector("[data-munit]").textContent = o[1];
        var ptr = root.querySelector("[data-ptr]"), pp = { V: [70, 118], A: [95, 108], R: [120, 118] }[mode];
        ptr.setAttribute("x2", pp[0]); ptr.setAttribute("y2", pp[1]);
        root.querySelector("[data-meterbox]").classList.toggle("bad", !o[2] && o[3] !== "off");
        var v = root.querySelector("[data-verdict]");
        v.textContent = o[3] === "off" ? (T.toff || "") : ((o[2] ? T.ok : T.bad) + " " + txt[o[3]]);
        v.classList.toggle("good", !!o[2]); v.classList.toggle("wrong", !o[2] && o[3] !== "off");
        root.querySelectorAll("[data-modes] [data-m]").forEach(function (b) { b.classList.toggle("secundario", b.dataset.m !== mode); });
        root.querySelectorAll("[data-wheres] [data-w]").forEach(function (b) { b.classList.toggle("secundario", b.dataset.w !== where); });
        var pb = root.querySelector("[data-power]"); pb.textContent = power ? pb.dataset.pon : pb.dataset.poff;
        pb.classList.toggle("secundario", !!power);
      }
      root.querySelectorAll("[data-modes] [data-m]").forEach(function (b) { b.addEventListener("click", function () { mode = b.dataset.m; paint(); }); });
      root.querySelectorAll("[data-wheres] [data-w]").forEach(function (b) { b.addEventListener("click", function () { where = b.dataset.w; paint(); }); });
      root.querySelector("[data-power]").addEventListener("click", function () { power ^= 1; paint(); });
      paint();
    },
    "battery-sag": function (root) {
      var Ri = 2, sl = 57, E = 9;
      var dec = (document.documentElement.lang || "en").slice(0, 2) === "de" ? "," : ".";
      function num(x, d) { return x.toFixed(d).replace(".", dec); }
      function rOf(t) { return 0.5 * Math.pow(200, t / 100); }
      function xOf(r) { return Math.log(r / 0.5) / Math.log(200) * 320; }
      function paint() {
        var R = rOf(sl), I = E / (Ri + R), V = I * R, Pw = V * I, Pmax = E * E / (4 * Ri), top = Pmax * 1.15;
        function yOf(p) { return 200 - p / top * 200; }
        var d = [];
        for (var k = 0; k <= 120; k++) { var r = rOf(k / 1.2), i = E / (Ri + r); d.push((k ? "L" : "M") + xOf(r).toFixed(1) + "," + yOf(i * i * r).toFixed(1)); }
        root.querySelector("[data-curve]").setAttribute("d", d.join(""));
        var m = root.querySelector("[data-mark]"); m.setAttribute("x1", xOf(Ri)); m.setAttribute("x2", xOf(Ri));
        var dot = root.querySelector("[data-pdot]"); dot.setAttribute("cx", xOf(R)); dot.setAttribute("cy", yOf(Pw));
        root.querySelector("[data-rint]").textContent = Ri + " Ω";
        root.querySelector("[data-rl]").textContent = "R = " + num(R, R < 10 ? 1 : 0) + " Ω";
        root.querySelector("[data-vt]").textContent = num(V, 2) + " V";
        root.querySelector("[data-pread]").textContent = "P = " + num(Pw, Pw < 1 ? 2 : 1) + " W";
        root.querySelector("[data-iread]").textContent = "I = " + num(I * 1000, 0) + " mA";
        root.querySelectorAll("[data-ages] [data-ri]").forEach(function (b) { b.classList.toggle("secundario", +b.dataset.ri !== Ri); });
      }
      root.querySelector("[data-rs]").addEventListener("input", function (e) { sl = +e.target.value; paint(); });
      root.querySelectorAll("[data-ages] [data-ri]").forEach(function (b) { b.addEventListener("click", function () { Ri = +b.dataset.ri; paint(); }); });
      paint();
    },
    "rc-charge": function (root) {
      var R = 10, C = 10e-6, vc = 0, target = 0, t = 0, pts = [], raf = 0, last = 0;
      var dec = (document.documentElement.lang || "en").slice(0, 2) === "de" ? "," : ".";
      function num(x, d) { return x.toFixed(d).replace(".", dec); }
      function tau() { return R * 1000 * C; }
      var g = root.querySelector("[data-charges]"), marks = [];
      for (var k = 0; k < 8; k++) {
        var p = el("text", { x: 306 + k * 7, y: 145, class: "rc-q rc-qp" }, g); p.textContent = "+";
        var m = el("text", { x: 306 + k * 7, y: 182, class: "rc-q rc-qm" }, g); m.textContent = "−";
        marks.push([p, m]);
      }
      function paint() {
        var i = (target * 5 - vc) / (R * 1000);
        root.querySelector("[data-vc]").textContent = num(vc, 2) + " V";
        root.querySelector("[data-ic]").textContent = num(i * 1000, 2) + " mA";
        var n = Math.round(vc / 5 * 8);
        marks.forEach(function (q, k) { q[0].style.opacity = q[1].style.opacity = k < n ? 1 : 0.08; });
        root.querySelector("[data-sw]").setAttribute("y2", target ? 54 : 106);
        root.querySelectorAll('[data-rcw="c"]').forEach(function (w) { w.classList.toggle("on", !!target && Math.abs(i) > 1e-5); });
        root.querySelectorAll('[data-rcw="d"]').forEach(function (w) { w.classList.toggle("on", !target && Math.abs(i) > 1e-5); });
        root.querySelectorAll('[data-rcw="a"]').forEach(function (w) { w.classList.toggle("on", Math.abs(i) > 1e-5); });
        var tx = tau() / 2.5 * 310;
        root.querySelector("[data-taul]").setAttribute("x1", tx); root.querySelector("[data-taul]").setAttribute("x2", tx);
        root.querySelector("[data-taut]").setAttribute("x", tx);
        root.querySelector("[data-taur]").textContent = "τ = R·C = " + Math.round(tau() * 1000) + " ms";
        root.querySelector("[data-rlbl]").textContent = R + " kΩ";
        root.querySelector("[data-trace]").setAttribute("d", pts.map(function (p, k) { return (k ? "L" : "M") + (p[0] / 2.5 * 310).toFixed(1) + "," + (240 - p[1] / 5 * 240).toFixed(1); }).join(""));
        root.querySelectorAll("[data-rs] [data-r]").forEach(function (b) { b.classList.toggle("secundario", +b.dataset.r !== R); });
        root.querySelectorAll("[data-go]").forEach(function (b) { b.classList.toggle("secundario", +b.dataset.go !== target); });
      }
      function frame(now) {
        var dt = last ? Math.min(0.05, (now - last) / 1000) : 0; last = now;
        vc += (target * 5 - vc) * (1 - Math.exp(-dt / tau()));
        t += dt; if (t <= 2.5) pts.push([t, vc]);
        paint();
        if (t < 2.5 || Math.abs(target * 5 - vc) > 0.005) raf = requestAnimationFrame(frame); else { raf = 0; last = 0; }
      }
      function run() { if (!raf) { last = 0; raf = requestAnimationFrame(frame); } }
      root.querySelectorAll("[data-go]").forEach(function (b) {
        b.addEventListener("click", function () { target = +b.dataset.go; t = 0; pts = [[0, vc]]; run(); });
      });
      root.querySelector("[data-reset]").addEventListener("click", function () { target = 0; vc = 0; t = 0; pts = []; paint(); });
      root.querySelectorAll("[data-rs] [data-r]").forEach(function (b) { b.addEventListener("click", function () { R = +b.dataset.r; paint(); }); });
      paint();
    },
    "coil-kick": function (root) {
      var closed = 0, i = 0, Rs = 1000, peak = null, raf = 0, last = 0, spark = 0;
      var dec = (document.documentElement.lang || "en").slice(0, 2) === "de" ? "," : ".";
      function num(x, d) { return x.toFixed(d).replace(".", dec); }
      var note = { on: root.dataset.non, snub: root.dataset.nsnub, none: root.dataset.nnone };
      function paint() {
        var v = closed ? 12 : (Rs ? -i * Rs : (i > 0.01 ? -9999 : 0));
        root.querySelector("[data-cki]").textContent = num(i, 2) + " A";
        root.querySelector("[data-ckv]").textContent = v <= -9999 ? "−∞ ?" : num(v, 0) + " V";
        root.querySelector("[data-ckp]").textContent = peak == null ? "—" : (peak === "spark" ? "⚡ kV" : num(peak, 0) + " V");
        root.querySelector("[data-cklever]").setAttribute("x2", closed ? 216 : 210);
        root.querySelector("[data-cklever]").setAttribute("y2", closed ? 50 : 22);
        root.querySelectorAll("[data-ckw]").forEach(function (w) { w.classList.toggle("on", closed && i > 0.01); });
        root.querySelector("[data-snub]").style.display = Rs ? "" : "none";
        root.querySelector("[data-snubl]").textContent = Rs + " Ω";
        root.querySelector("[data-spark]").style.opacity = spark;
        root.querySelector("[data-ckn]").textContent = closed ? note.on : (peak == null ? "" : (Rs ? note.snub : note.none));
        root.querySelectorAll("[data-snubs] [data-s]").forEach(function (b) { b.classList.toggle("secundario", +b.dataset.s !== Rs); });
      }
      function frame(now) {
        var dt = last ? Math.min(0.05, (now - last) / 1000) : 0; last = now;
        if (closed) i += (1.2 - i) * (1 - Math.exp(-dt / 1.0));        // τ = L/R = 1 ms, shown as 1 s
        else { var tau = Rs ? 0.01 / (10 + Rs) * 1000 : 0.002; i *= Math.exp(-dt / Math.max(tau, 0.03)); spark = Math.max(0, spark - dt * 2); }
        paint();
        if ((closed && i < 1.195) || (!closed && (i > 0.002 || spark > 0))) raf = requestAnimationFrame(frame); else { raf = 0; last = 0; }
      }
      function toggle() {
        closed ^= 1;
        if (!closed && i > 0.01) { peak = Rs ? -i * Rs : "spark"; spark = Rs ? 0 : 1; }
        if (closed) peak = null;
        if (!raf) { last = 0; raf = requestAnimationFrame(frame); }
        paint();
      }
      var sw = root.querySelector("[data-ckswitch]");
      sw.addEventListener("click", toggle);
      sw.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } });
      root.querySelectorAll("[data-snubs] [data-s]").forEach(function (b) { b.addEventListener("click", function () { Rs = +b.dataset.s; paint(); }); });
      paint();
    },
    "diode-iv": function (root) {
      var D = { si: { is: 2.52e-9, n: 1.752, rs: 0.568, name: "1N4148", c: "#5b9bd5", led: 0 },
                sch: { is: 3e-8, n: 1.05, rs: 2, name: "Schottky", c: "#b48ead", led: 0 },
                red: { is: 1e-21, n: 1.6, rs: 5, name: "LED", c: "#e5735f", led: "#ff5a4a" },
                blue: { is: 8e-33, n: 1.6, rs: 5, name: "LED", c: "#5b9bd5", led: "#4aa3ff" } };
      var t = "si", vs = 2;
      var dec = (document.documentElement.lang || "en").slice(0, 2) === "de" ? "," : ".";
      function num(x, d) { return x.toFixed(d).replace(".", dec); }
      function vd(m, i) { return m.n * 0.02585 * Math.log(i / m.is + 1) + i * m.rs; }
      function solve(m, v) {                       // v = 100·i + vd(i); bisection on i
        if (v <= 0) return [v, -m.is];
        var lo = 0, hi = v / 100;
        for (var k = 0; k < 60; k++) { var mid = (lo + hi) / 2; if (mid * 100 + vd(m, mid) > v) hi = mid; else lo = mid; }
        return [vd(m, lo), lo];
      }
      function gx(v) { return 64 + v * 64; }
      function gy(i) { return 240 - Math.min(i, 0.042) / 0.04 * 230; }
      function paint() {
        var m = D[t], r = solve(m, vs), v = r[0], i = r[1], d = [];
        for (var k = 0; k <= 200; k++) {
          var cur = Math.pow(10, -9 + k * 7.7 / 200); var vv = vd(m, cur);
          if (cur > 0.043) break; d.push((d.length ? "L" : "M") + gx(vv).toFixed(1) + "," + gy(cur).toFixed(1));
        }
        d.unshift("M" + gx(-1) + ",240 L" + gx(0) + ",240"); d[1] = d[1].replace("M", "L");
        var c = root.querySelector("[data-curve]"); c.setAttribute("d", d.join("")); c.style.stroke = m.c;
        var p = root.querySelector("[data-pt]"); p.setAttribute("cx", gx(Math.max(-1, v))); p.setAttribute("cy", gy(Math.max(0, i)));
        root.querySelector("[data-vs]").textContent = num(vs, 1) + " V";
        root.querySelector("[data-dname]").textContent = m.name;
        root.querySelector("[data-vd]").textContent = num(v, 2) + " V";
        root.querySelector("[data-id]").textContent = i > 1e-5 ? num(i * 1000, 1) + " mA" : (vs < 0 ? "≈ 0 (" + num(-i * 1e9, 1) + " nA)" : "≈ 0 mA");
        var g = root.querySelector("[data-glow]");
        g.style.fill = m.led || "transparent"; g.style.opacity = m.led ? Math.min(1, i / 0.02) : 0;
        root.querySelectorAll("[data-dw]").forEach(function (w) { w.classList.toggle("on", i > 1e-4); });
        var note = root.querySelector("[data-dnote]");
        note.textContent = vs < 0 ? root.dataset.rev : (i > 1e-3 ? root.dataset.fwd : root.dataset.knee);
        root.querySelectorAll("[data-types] [data-t]").forEach(function (b) { b.classList.toggle("secundario", b.dataset.t !== t); });
      }
      root.querySelectorAll("[data-types] [data-t]").forEach(function (b) { b.addEventListener("click", function () { t = b.dataset.t; paint(); }); });
      root.querySelector("[data-vin]").addEventListener("input", function (e) { vs = +e.target.value; paint(); });
      paint();
    },
    "led-resistor": function (root) {
      var M = { red: { is: 1e-21, n: 1.6, rs: 5, glow: "#ff5a4a", vf: 2.0 }, blue: { is: 8e-33, n: 1.6, rs: 5, glow: "#4aa3ff", vf: 3.0 } };
      var V = 5, R = 150, col = "red";
      var dec = (document.documentElement.lang || "en").slice(0, 2) === "de" ? "," : ".";
      function num(x, d) { return x.toFixed(d).replace(".", dec); }
      function vd(m, i) { return m.n * 0.02585 * Math.log(i / m.is + 1) + i * m.rs; }
      function solve(m) {
        var lo = 0, hi = 5, rr = Math.max(R, 0.05);      // "0 Ω" still has a little wire
        for (var k = 0; k < 80; k++) { var mid = (lo + hi) / 2; if (mid * rr + vd(m, mid) > V) hi = mid; else lo = mid; }
        return lo;
      }
      function paint() {
        var m = M[col], i = solve(m), v = vd(m, i), dead = i > 0.05;
        root.querySelector("[data-vs]").textContent = String(V).replace(".", dec) + " V";
        root.querySelector("[data-rname]").textContent = R ? (R >= 1000 ? "1 kΩ" : R + " Ω") : "0 Ω";
        root.querySelector("[data-rbody]").style.display = R ? "" : "none";
        root.querySelector("[data-rwire]").style.display = R ? "none" : "";
        root.querySelector("[data-li]").textContent = dead ? "> 50 mA" : num(i * 1000, 1) + " mA";
        root.querySelector("[data-lv]").textContent = num(v, 2) + " V";
        root.querySelector("[data-lp]").textContent = R ? num(i * i * R, 3) + " W" : "—";
        root.querySelector("[data-lf]").textContent = "R = (" + String(V).replace(".", dec) + " − " + num(m.vf, 1) + ") / 0" + dec + "02 = " + Math.round((V - m.vf) / 0.02) + " Ω";
        var g = root.querySelector("[data-glow]"); g.style.fill = m.glow; g.style.opacity = dead ? 0 : Math.min(1, i / 0.02);
        root.querySelector("[data-burnt]").style.display = dead ? "" : "none";
        root.querySelector("[data-rays]").style.opacity = !dead && i > 0.002 ? 1 : 0;
        root.querySelectorAll("[data-lw]").forEach(function (w) { w.classList.toggle("on", !dead && i > 1e-4); });
        var T = root.dataset, note = dead ? T.dead : (i > 0.03 ? T.hot : (i > 0.005 ? T.ok : (i > 1e-4 ? T.dim : T.off)));
        root.querySelector("[data-lnote]").textContent = note;
        root.querySelectorAll("[data-vss] [data-v]").forEach(function (b) { b.classList.toggle("secundario", +b.dataset.v !== V); });
        root.querySelectorAll("[data-rss] [data-r]").forEach(function (b) { b.classList.toggle("secundario", +b.dataset.r !== R); });
        root.querySelectorAll("[data-cols] [data-c]").forEach(function (b) { b.classList.toggle("secundario", b.dataset.c !== col); });
      }
      root.querySelectorAll("[data-vss] [data-v]").forEach(function (b) { b.addEventListener("click", function () { V = +b.dataset.v; paint(); }); });
      root.querySelectorAll("[data-rss] [data-r]").forEach(function (b) { b.addEventListener("click", function () { R = +b.dataset.r; paint(); }); });
      root.querySelectorAll("[data-cols] [data-c]").forEach(function (b) { b.addEventListener("click", function () { col = b.dataset.c; paint(); }); });
      paint();
    },
    "bridge": function (root) {
      var mode = "full", C = 0, k = 150, timer = null, N = 300, VP = 17, RL = 100;
      var dec = (document.documentElement.lang || "en").slice(0, 2) === "de" ? "," : ".";
      function num(x, d) { return x.toFixed(d).replace(".", dec); }
      var vin = [], vout = [], on = [];
      function compute() {
        vin = []; vout = []; on = []; var v = 0, dt = 0.06 / N;
        for (var i = 0; i <= N; i++) {
          var t = i * dt, a = VP * Math.sin(2 * Math.PI * 50 * t);
          var vr = mode === "full" ? Math.max(0, Math.abs(a) - 1.6) : Math.max(0, a - 0.8);
          var charging;
          if (C) { var dec2 = v * Math.exp(-dt / (RL * C * 1e-6)); charging = vr > dec2; v = Math.max(vr, dec2); }
          else { v = vr; charging = vr > 0; }
          vin.push(a); vout.push(v); on.push(charging ? (a > 0 ? 1 : -1) : 0);
        }
      }
      function gy(v) { return 125 - v / VP * 120; }
      function path(a) { return a.map(function (v, i) { return (i ? "L" : "M") + (i / N * 310).toFixed(1) + "," + gy(v).toFixed(1); }).join(""); }
      function paint() {
        root.querySelector("[data-win]").setAttribute("d", path(vin));
        root.querySelector("[data-wout]").setAttribute("d", path(vout));
        var x = k / N * 310, cur = root.querySelector("[data-cur]"); cur.setAttribute("x1", x); cur.setAttribute("x2", x);
        var st = on[k], full = mode === "full";
        var lit = { 1: st === 1, 4: full && st === 1, 2: full && st === -1, 3: full && st === -1 };
        root.querySelectorAll("[data-d]").forEach(function (d) {
          var n = d.dataset.d; d.style.display = full || n === "1" ? "" : "none"; d.classList.toggle("on", !!lit[n]);
        });
        root.querySelector("[data-halfwire]").style.display = full ? "none" : "";
        root.querySelector("[data-cap]").style.display = C ? "" : "none";
        root.querySelectorAll("[data-outw]").forEach(function (w) { w.classList.toggle("on", vout[k] > 0.1); });
        var last = vout.slice(Math.floor(N * 2 / 3)), mx = Math.max.apply(null, last), mn = Math.min.apply(null, last);
        root.querySelector("[data-rip]").textContent = (root.dataset.ripl || "ripple") + " " + num(mx - mn, 2) + " V";
        root.querySelectorAll("[data-modes] [data-m]").forEach(function (b) { b.classList.toggle("secundario", b.dataset.m !== mode); });
        root.querySelectorAll("[data-caps] [data-c]").forEach(function (b) { b.classList.toggle("secundario", +b.dataset.c !== C); });
      }
      root.querySelectorAll("[data-modes] [data-m]").forEach(function (b) { b.addEventListener("click", function () { mode = b.dataset.m; compute(); paint(); }); });
      root.querySelectorAll("[data-caps] [data-c]").forEach(function (b) { b.addEventListener("click", function () { C = +b.dataset.c; compute(); paint(); }); });
      var play = root.querySelector("[data-play]");
      play.addEventListener("click", function () {
        if (timer) { clearInterval(timer); timer = null; play.textContent = play.dataset.play; return; }
        timer = setInterval(function () { k = (k + 1) % (N + 1); paint(); }, 20); play.textContent = play.dataset.stop;
      });
      compute(); paint();
    },
    "linreg": function (root) {
      var vin = 9, I = 0.5;
      var dec = (document.documentElement.lang || "en").slice(0, 2) === "de" ? "," : ".";
      function num(x, d) { return x.toFixed(d).replace(".", dec); }
      function paint() {
        var vo = vin >= 7 ? 5 : Math.max(0, vin - 2), il = vo / 5 * I, P = (vin - vo) * il;
        root.querySelector("[data-lgin]").textContent = num(vin, 1) + " V";
        root.querySelector("[data-lgvo]").textContent = num(vo, 2) + " V";
        root.querySelector("[data-lgi]").textContent = num(il, 2) + " A";
        root.querySelector("[data-lgp]").textContent = "P = (" + num(vin, 1) + " − " + num(vo, 1) + ") × " + num(il, 2) + " = " + num(P, 2) + " W";
        root.querySelector("[data-lgeff]").textContent = (root.dataset.effl || "efficiency") + ": " + (vin > 0 ? Math.round(vo / vin * 100) : 0) + " %";
        root.querySelector("[data-heat]").style.opacity = Math.min(1, P / 6);
        root.querySelector("[data-lgout]").classList.toggle("on", vo > 0.1);
        var T = root.dataset;
        root.querySelector("[data-lgnote]").textContent = vin < 7 ? T.drop : (P > 2 ? T.hot : T.ok);
        root.querySelectorAll("[data-lgis] [data-i]").forEach(function (b) { b.classList.toggle("secundario", +b.dataset.i !== I); });
      }
      root.querySelector("[data-lgvin]").addEventListener("input", function (e) { vin = +e.target.value; paint(); });
      root.querySelectorAll("[data-lgis] [data-i]").forEach(function (b) { b.addEventListener("click", function () { I = +b.dataset.i; paint(); }); });
      paint();
    },
    "bjt-switch": function (root) {
      var vin = 3.3, Rb = 1000, B = 200, VCC = 12, RL = 120;
      var dec = (document.documentElement.lang || "en").slice(0, 2) === "de" ? "," : ".";
      function num(x, d) { return x.toFixed(d).replace(".", dec); }
      function paint() {
        var ib = Math.max(0, (vin - 0.7) / Rb), isat = (VCC - 0.15) / RL, ic = Math.min(B * ib, isat);
        var vce = VCC - ic * RL, P = vce * ic, region = ib < 1e-7 ? "cut" : (B * ib < isat ? "act" : "sat");
        root.querySelector("[data-bvin]").textContent = num(vin, 2) + " V";
        root.querySelector("[data-brb]").textContent = Rb >= 1000 ? Rb / 1000 + " kΩ" : Rb + " Ω";
        root.querySelector("[data-bib]").textContent = "I_B = " + (ib * 1000 < 0.1 ? num(ib * 1e6, 0) + " µA" : num(ib * 1000, 2) + " mA");
        root.querySelector("[data-bic]").textContent = num(ic * 1000, 1) + " mA";
        root.querySelector("[data-bvce]").textContent = num(vce, 2) + " V";
        root.querySelector("[data-bp]").textContent = num(P * 1000, 0) + " mW";
        root.querySelector("[data-bbeta]").textContent = ib > 1e-7 ? num(ic / ib, 0) : "—";
        var g = root.querySelector("[data-lglow]"); g.style.fill = "#f7d26a"; g.style.opacity = Math.pow(ic / isat, 2);
        root.querySelector("[data-lfil]").classList.toggle("on", ic > 0.005);
        root.querySelector("[data-bjheat]").style.fill = "rgba(229,115,95," + Math.min(0.85, P / 0.3) + ")";
        root.querySelectorAll("[data-bjc]").forEach(function (w) { w.classList.toggle("on", ic > 0.001); });
        root.querySelectorAll("[data-bjb]").forEach(function (w) { w.classList.toggle("on", ib > 1e-7); });
        root.querySelector("[data-bnote]").textContent = root.dataset[region];
        root.querySelectorAll("[data-brs] [data-r]").forEach(function (b) { b.classList.toggle("secundario", +b.dataset.r !== Rb); });
      }
      root.querySelector("[data-bvs]").addEventListener("input", function (e) { vin = +e.target.value; paint(); });
      root.querySelectorAll("[data-brs] [data-r]").forEach(function (b) { b.addEventListener("click", function () { Rb = +b.dataset.r; paint(); }); });
      paint();
    },
    "bjt-amp": function (root) {
      var bias = 2.05, amp = 0.1, N = 300;
      var dec = (document.documentElement.lang || "en").slice(0, 2) === "de" ? "," : ".";
      function num(x, d) { return x.toFixed(d).replace(".", dec); }
      function vc(vb) { var ve = Math.max(0, vb - 0.65), c = 12 - ve / 1000 * 4700, fl = ve + 0.2; return [Math.min(12, Math.max(c, fl)), ve, c < fl, ve <= 0]; }
      function paint() {
        var pin = [], pout = [], mx = -1, mn = 99, top = 0, bot = 0;
        for (var i = 0; i <= N; i++) {
          var t = i / N * 3, x = i / N * 700, v = amp * Math.sin(2 * Math.PI * t), r = vc(bias + v);
          pin.push((i ? "L" : "M") + x.toFixed(1) + "," + (35 - v / 1.4 * 32).toFixed(1));
          pout.push((i ? "L" : "M") + x.toFixed(1) + "," + (190 - r[0] / 12 * 190).toFixed(1));
          mx = Math.max(mx, r[0]); mn = Math.min(mn, r[0]); if (r[2]) bot = 1; if (r[3]) top = 1;
        }
        root.querySelector("[data-bain]").setAttribute("d", pin.join(""));
        root.querySelector("[data-baout]").setAttribute("d", pout.join(""));
        var q = vc(bias), yq = 190 - q[0] / 12 * 190, yf = 190 - (q[1] + 0.2) / 12 * 190;
        var ql = root.querySelector("[data-baq]"); ql.setAttribute("y1", yq); ql.setAttribute("y2", yq);
        var fl = root.querySelector("[data-bafloor]"); fl.setAttribute("y1", yf); fl.setAttribute("y2", yf);
        root.querySelector("[data-bainl]").textContent = "±" + num(amp * 1000, 0) + " mV";
        root.querySelector("[data-bagain]").textContent = amp > 0 ? (root.dataset.gl || "gain") + " " + num((mx - mn) / (2 * amp), 1) : "";
        root.querySelector("[data-banote]").textContent = top ? root.dataset.top : (bot ? root.dataset.bot : root.dataset.ok);
      }
      root.querySelector("[data-babias]").addEventListener("input", function (e) { bias = +e.target.value; paint(); });
      root.querySelector("[data-baamp]").addEventListener("input", function (e) { amp = +e.target.value; paint(); });
      paint();
    },
    "mosfet-switch": function (root) {
      var vgs = 0, type = "logic", T = { logic: { vt: 1.8, kp: 30 }, std: { vt: 3.5, kp: 30 } };
      var dec = (document.documentElement.lang || "en").slice(0, 2) === "de" ? "," : ".";
      function num(x, d) { return x.toFixed(d).replace(".", dec); }
      var chan = root.querySelector("[data-chan]"), dots = [];
      for (var k = 0; k < 24; k++) dots.push(el("circle", { cx: 178 + k * 8, cy: 156 + (k % 3) * 4, r: 3, class: "mo-e" }, chan));
      function idOf(m, vds) {
        var vov = vgs - m.vt; if (vov <= 0) return 0;
        return vds < vov ? m.kp * (vov * vds - vds * vds / 2) : m.kp / 2 * vov * vov;
      }
      function paint() {
        var m = T[type], lo = 0, hi = 12;
        for (var i = 0; i < 60; i++) { var vd = (lo + hi) / 2; if ((12 - vd) / 2.4 > idOf(m, vd)) lo = vd; else hi = vd; }
        var vds = (lo + hi) / 2, id = (12 - vds) / 2.4, P = vds * id;
        if (vgs <= m.vt) { vds = 12; id = 0; P = 0; }
        var fill = Math.max(0, Math.min(1, (vgs - m.vt) / 1.5));
        dots.forEach(function (d, k) { d.style.opacity = vgs > m.vt * 0.7 ? Math.min(1, fill + (vgs > m.vt ? 0.25 : 0.08)) * (k / 24 < fill + 0.3 ? 1 : 0.2) : 0; });
        root.querySelector("[data-mvg]").textContent = num(vgs, 1) + " V";
        root.querySelector("[data-mid]").textContent = num(id, 2) + " A";
        root.querySelector("[data-mvds]").textContent = num(vds, vds < 1 ? 3 : 2) + " V";
        root.querySelector("[data-mrds]").textContent = id > 0.01 ? (vds / id < 1 ? num(vds / id * 1000, 1) + " mΩ" : num(vds / id, 1) + " Ω") : "∞";
        root.querySelector("[data-mp]").textContent = num(P, 2) + " W";
        root.querySelector("[data-gatebar]").style.fill = "rgba(242,160,61," + Math.min(0.9, vgs / 6) + ")";
        root.querySelectorAll("[data-mow]").forEach(function (w) { w.classList.toggle("on", id > 0.05); });
        root.querySelectorAll("[data-mog]").forEach(function (w) { w.classList.toggle("on", vgs > 0.05); });
        var D = root.dataset;
        root.querySelector("[data-mnote]").textContent = id < 0.01 ? D.off : (P > 1 ? D.lin : D.full);
        root.querySelectorAll("[data-mtypes] [data-t]").forEach(function (b) { b.classList.toggle("secundario", b.dataset.t !== type); });
      }
      root.querySelector("[data-mvgs]").addEventListener("input", function (e) { vgs = +e.target.value; paint(); });
      root.querySelectorAll("[data-mtypes] [data-t]").forEach(function (b) { b.addEventListener("click", function () { type = b.dataset.t; paint(); }); });
      paint();
    },
    "gate-charge": function (root) {
      var Rg = 10, Cgs = 2e-9, Cgd = 0.5e-9, RL = 2.4, kp = 30, vt = 1.8;
      var dec = (document.documentElement.lang || "en").slice(0, 2) === "de" ? "," : ".";
      function num(x, d) { return x.toFixed(d).replace(".", dec); }
      function id(vg, vd) { var ov = vg - vt; if (ov <= 0 || vd <= 0) return 0; return vd < ov ? kp * (ov * vd - vd * vd / 2) : kp / 2 * ov * ov; }
      function sim() {
        var tend = Rg * (Cgs + Cgd) * 6 + Rg * Cgd * 12 * 2 / 3 + 30e-9, dt = tend / 6000, vg = 0, vd = 12, out = [], E = 0, ton = null, toff = null;
        var steps = Math.ceil(tend / dt), every = Math.max(1, Math.floor(steps / 600));
        for (var i = 0; i <= steps; i++) {
          var ig = (5 - vg) / Rg;
          // implicit step for the drain (the drain node is very fast); the gate follows from charge balance
          var lo = -vd, hi = 12 - vd, dv = 0, dg = 0;
          for (var it = 0; it < 40; it++) {
            dv = (lo + hi) / 2; dg = (ig * dt + Cgd * dv) / (Cgs + Cgd);
            var f = Cgd * (dv - dg) - ((12 - (vd + dv)) / RL - id(vg + dg, vd + dv)) * dt;
            if (f > 0) hi = dv; else lo = dv;
          }
          vg += dg; vd += dv;
          var idd = id(vg, vd);
          E += vd * idd * dt;
          if (ton === null && vd < 10.8) ton = i * dt; if (toff === null && vd < 1.2) toff = i * dt;
          if (i % every === 0) out.push([i * dt, vg, vd, vd * idd]);
        }
        return { out: out, tend: tend, E: E, tsw: (toff || tend) - (ton || 0) };
      }
      function paint() {
        var r = sim(), o = r.out, T = r.tend;
        function x(t) { return (t / T * 700).toFixed(1); }
        root.querySelector("[data-gvg]").setAttribute("d", o.map(function (p, k) { return (k ? "L" : "M") + x(p[0]) + "," + (110 - p[1] / 5 * 100).toFixed(1); }).join(""));
        root.querySelector("[data-gvd]").setAttribute("d", o.map(function (p, k) { return (k ? "L" : "M") + x(p[0]) + "," + (110 - p[2] / 12 * 100).toFixed(1); }).join(""));
        root.querySelector("[data-gp]").setAttribute("d", o.map(function (p, k) { return (k ? "L" : "M") + x(p[0]) + "," + (110 - Math.min(1, p[3] / 15) * 100).toFixed(1); }).join(""));
        var us = T * 1e6;
        root.querySelector("[data-gtend]").textContent = us < 1 ? num(T * 1e9, 0) + " ns" : num(us, 1) + " µs";
        var E = r.E, sw = r.tsw;
        root.querySelector("[data-gread]").textContent = (root.dataset.tsw || "switching") + ": " + (sw < 1e-6 ? num(sw * 1e9, 0) + " ns" : num(sw * 1e6, 2) + " µs") +
          "  ·  " + (root.dataset.eloss || "energy lost") + ": " + (E < 1e-6 ? num(E * 1e9, 0) + " nJ" : num(E * 1e6, 1) + " µJ") +
          "  ·  " + (root.dataset.at100 || "at 100 kHz") + ": " + num(E * 2 * 1e5, 2) + " W";
        root.querySelectorAll("[data-grs] [data-r]").forEach(function (b) { b.classList.toggle("secundario", +b.dataset.r !== Rg); });
      }
      root.querySelectorAll("[data-grs] [data-r]").forEach(function (b) { b.addEventListener("click", function () { Rg = +b.dataset.r; paint(); }); });
      paint();
    },
    "opamp-config": function (root) {
      var cfg = "fol", rf = 10, vin = 0.5, RAIL = 10.5;
      var dec = (document.documentElement.lang || "en").slice(0, 2) === "de" ? "," : ".";
      function num(x, d) { return (x < 0 ? "−" : "") + Math.abs(x).toFixed(d).replace(".", dec); }
      function paint() {
        var g, vp, vn, vo, sat = false, D = root.dataset, note;
        if (cfg === "cmp") { vp = vin; vn = 1; vo = vin > 1 ? RAIL : -RAIL; g = null; note = D.comp; }
        else {
          g = cfg === "fol" ? 1 : cfg === "non" ? 1 + rf / 10 : -rf / 10;
          var ideal = g * vin; vo = Math.max(-RAIL, Math.min(RAIL, ideal)); sat = Math.abs(ideal) > RAIL;
          if (cfg === "inv") { vp = 0; vn = sat ? (vin * rf + vo * 10) / (rf + 10) : 0; }
          else { vp = vin; vn = sat ? (cfg === "fol" ? vo : vo * 10 / (rf + 10)) : vin; }
          note = sat ? D.sat : D.rule;
        }
        root.querySelectorAll("[data-cfg]").forEach(function (e) { e.style.display = e.dataset.cfg === cfg ? "" : "none"; });
        root.querySelector("[data-oin]").textContent = num(vin, 2) + " V";
        root.querySelector("[data-oout]").textContent = num(vo, 2) + " V";
        root.querySelector("[data-ovp]").textContent = num(vp, 3) + " V";
        root.querySelector("[data-ovn]").textContent = num(vn, 3) + " V";
        root.querySelector("[data-ovo]").textContent = num(vo, 2) + " V";
        root.querySelector("[data-orf]").textContent = "R_F " + rf + " kΩ";
        root.querySelector("[data-orf2]").textContent = "R_F " + rf + " kΩ";
        root.querySelector("[data-ogain]").textContent = g === null ? "—" : (cfg === "fol" ? "1" : cfg === "non" ? "1 + " + rf + "/10 = " + num(g, 2) : "−" + rf + "/10 = " + num(g, 2));
        root.querySelector("[data-onote]").textContent = note;
        root.querySelector("[data-orfs]").style.visibility = cfg === "non" || cfg === "inv" ? "" : "hidden";
        root.querySelectorAll("[data-ocfgs] [data-c]").forEach(function (b) { b.classList.toggle("secundario", b.dataset.c !== cfg); });
        root.querySelectorAll("[data-orfs] [data-r]").forEach(function (b) { b.classList.toggle("secundario", +b.dataset.r !== rf); });
      }
      root.querySelectorAll("[data-ocfgs] [data-c]").forEach(function (b) { b.addEventListener("click", function () { cfg = b.dataset.c; paint(); }); });
      root.querySelectorAll("[data-orfs] [data-r]").forEach(function (b) { b.addEventListener("click", function () { rf = +b.dataset.r; paint(); }); });
      root.querySelector("[data-ovin]").addEventListener("input", function (e) { vin = +e.target.value; paint(); });
      paint();
    },
    "buffer-fix": function (root) {
      var mode = "direct";
      var dec = (document.documentElement.lang || "en").slice(0, 2) === "de" ? "," : ".";
      function paint() {
        root.querySelector("[data-bfdirect]").style.display = mode === "direct" ? "" : "none";
        root.querySelector("[data-bfbuf]").style.display = mode === "buf" ? "" : "none";
        root.querySelector("[data-bfv]").textContent = (mode === "direct" ? "3.33" : "5.00").replace(".", dec);
        root.querySelector("[data-bfnote]").textContent = root.dataset[mode];
        root.querySelectorAll("[data-bfm] [data-m]").forEach(function (b) { b.classList.toggle("secundario", b.dataset.m !== mode); });
      }
      root.querySelectorAll("[data-bfm] [data-m]").forEach(function (b) { b.addEventListener("click", function () { mode = b.dataset.m; paint(); }); });
      paint();
    },
    "cmos-inverter": function (root) {
      var VDD = 1.8, VT = 0.45, K = 400e-6, LAM = 0.1, vin = 0, D = root.dataset;   // K = Kp·W/L, equal for both (p is twice as wide)
      var dec = (document.documentElement.lang || "en").slice(0, 2) === "de" ? "," : ".";
      function num(x, d) { return x.toFixed(d).replace(".", dec); }
      function ids(vgs, vds) {                                   // level-1, as in ngspice
        var ov = vgs - VT; if (ov <= 0 || vds <= 0) return 0;
        return (vds < ov ? K * (ov * vds - vds * vds / 2) : K / 2 * ov * ov) * (1 + LAM * vds);
      }
      function solve(vi) {
        var lo = 0, hi = VDD;
        for (var i = 0; i < 60; i++) { var vo = (lo + hi) / 2; if (ids(vi, vo) > ids(VDD - vi, VDD - vo)) hi = vo; else lo = vo; }
        var v = (lo + hi) / 2; return [v, ids(vi, v)];
      }
      var W = 340, H = 240, IMAX = 50e-6, vtc = [], idd = [];
      for (var k = 0; k <= 180; k++) { var r = solve(k / 100); vtc.push((k ? "L" : "M") + (k / 180 * W).toFixed(1) + "," + (H - r[0] / VDD * H).toFixed(1)); idd.push((k ? "L" : "M") + (k / 180 * W).toFixed(1) + "," + (H - r[1] / IMAX * H).toFixed(1)); }
      root.querySelector("[data-cvtc]").setAttribute("d", vtc.join(""));
      root.querySelector("[data-cidd]").setAttribute("d", idd.join(""));
      function state(t, on, full) {
        var g = root.querySelector('[data-tr="' + t + '"]');
        g.classList.toggle("on", on); g.classList.toggle("part", on && !full);
        g.querySelector("[data-st]").textContent = !on ? D.offt : full ? D.ton : D.part;
      }
      function paint() {
        var r = solve(vin), vo = r[0], i = r[1], x = vin / VDD * W;
        var non = vin > VT, pon = VDD - vin > VT;
        state("n", non, !pon); state("p", pon, !non);
        root.querySelectorAll("[data-wu]").forEach(function (w) { w.classList.toggle("on", pon); });
        root.querySelectorAll("[data-wd]").forEach(function (w) { w.classList.toggle("on", non); });
        root.querySelector("[data-wo]").classList.toggle("on", vo > 0.9);
        var d1 = root.querySelector("[data-cdot]"); d1.setAttribute("cx", x); d1.setAttribute("cy", H - vo / VDD * H);
        var d2 = root.querySelector("[data-cdot2]"); d2.setAttribute("cx", x); d2.setAttribute("cy", H - i / IMAX * H);
        root.querySelector("[data-cvi]").textContent = num(vin, 2) + " V";
        root.querySelector("[data-cvo]").textContent = num(vo, 2) + " V";
        root.querySelector("[data-cid]").textContent = "I = " + num(i * 1e6, 1) + " µA";
        root.querySelector("[data-cnote]").textContent = vin < 0.77 ? D.lo : vin > 1.03 ? D.hi : D.mid;
      }
      root.querySelector("[data-cvin]").addEventListener("input", function (e) { vin = +e.target.value; paint(); });
      paint();
    },
    "cmos-gates": function (root) {
      var kind = "nand", a = 0, b = 0, D = root.dataset;
      var OUTY = { nand: 150, nor: 210 };
      function f(k, x, y) { return k === "nand" ? 1 - (x & y) : 1 - (x | y); }
      var tt = root.querySelector("[data-gtt]");
      function table() {
        tt.innerHTML = "";
        [[0, 0], [0, 1], [1, 0], [1, 1]].forEach(function (r, i) {
          [r[0], r[1], f(kind, r[0], r[1])].forEach(function (v, j) {
            el("text", { x: [0, 50, 110][j], y: 36 + i * 40, class: "ov" }, tt).textContent = v;
          });
        });
      }
      function paint() {
        var y = f(kind, a, b), g = root.querySelector('[data-gcfg="' + kind + '"]');
        root.querySelectorAll("[data-gcfg]").forEach(function (e) { e.style.display = e.dataset.gcfg === kind ? "" : "none"; });
        var on = { pa: !a, pb: !b, na: !!a, nb: !!b };
        Object.keys(on).forEach(function (t) {
          var e = g.querySelector('[data-tr="' + t + '"]'); e.classList.toggle("on", on[t]);
          e.querySelector("[data-st]").textContent = on[t] ? D.ton : D.offt;
        });
        g.querySelector("[data-pu]").classList.toggle("on", !!y);
        g.querySelector("[data-pd]").classList.toggle("on", !y);
        g.querySelector("[data-wo]").classList.toggle("on", !!y);
        var led = root.querySelector("[data-gled]"); led.setAttribute("cx", 400); led.setAttribute("cy", OUTY[kind]); led.classList.toggle("lit", !!y);
        var t = root.querySelector("[data-gout]"); t.setAttribute("x", 400); t.setAttribute("y", OUTY[kind] + 40); t.textContent = "= " + y;
        root.querySelector("[data-gname]").textContent = kind.toUpperCase();
        root.querySelector("[data-grow]").setAttribute("y", 12 + (a * 2 + b) * 40);
        root.querySelector("[data-gnote]").textContent = y ? D.up : D.dn;
        root.querySelectorAll("[data-gin]").forEach(function (bt) { var v = bt.dataset.gin === "a" ? a : b; bt.textContent = bt.dataset.gin.toUpperCase() + " = " + v; bt.classList.toggle("secundario", !v); });
        root.querySelectorAll("[data-gkinds] [data-k]").forEach(function (bt) { bt.classList.toggle("secundario", bt.dataset.k !== kind); });
      }
      root.querySelectorAll("[data-gin]").forEach(function (bt) { bt.addEventListener("click", function () { if (bt.dataset.gin === "a") a ^= 1; else b ^= 1; paint(); }); });
      root.querySelectorAll("[data-gkinds] [data-k]").forEach(function (bt) { bt.addEventListener("click", function () { kind = bt.dataset.k; table(); paint(); }); });
      table(); paint();
    },
    "fourier-sum": function (root) {
      var wave = "sq", N = 1, D = root.dataset;
      var dec = (document.documentElement.lang || "en").slice(0, 2) === "de" ? "," : ".";
      // amplitude of harmonic n (sine series, peak 1): square 4/(n pi) odd n; triangle 8/(pi^2 n^2) odd n, alternating; sawtooth 2/(n pi), alternating
      function amp(n) {
        if (wave === "sq") return n % 2 ? 4 / (Math.PI * n) : 0;
        if (wave === "tri") return n % 2 ? 8 / (Math.PI * Math.PI * n * n) * (((n - 1) / 2) % 2 ? -1 : 1) : 0;
        return 2 / (Math.PI * n) * (n % 2 ? 1 : -1);
      }
      function target(x) {                      // x in periods
        var u = x - Math.floor(x);
        if (wave === "sq") return u < 0.5 ? 1 : -1;
        if (wave === "tri") return u < 0.25 ? 4 * u : u < 0.75 ? 2 - 4 * u : 4 * u - 4;
        return u < 0.5 ? 2 * u : 2 * u - 2;
      }
      function harm() { var h = [], n = 1; while (h.length < N && n <= 40) { if (amp(n) !== 0) h.push(n); n++; } return h; }
      function X(i) { return 30 + i / 400 * 440; } function Y(v) { return 140 - v * 80; }
      function paint() {
        var hs = harm(), sum = [], tg = [], parts = "";
        for (var i = 0; i <= 400; i++) {
          var x = i / 200, v = 0;
          hs.forEach(function (n) { v += amp(n) * Math.sin(2 * Math.PI * n * x); });
          sum.push((i ? "L" : "M") + X(i).toFixed(1) + "," + Y(v).toFixed(1));
          tg.push((i ? "L" : "M") + X(i).toFixed(1) + "," + Y(target(x)).toFixed(1));
        }
        hs.slice(0, 6).forEach(function (n) {
          for (var i = 0; i <= 400; i += 2) parts += (i ? "L" : "M") + X(i).toFixed(1) + "," + Y(amp(n) * Math.sin(2 * Math.PI * n * i / 200)).toFixed(1);
        });
        root.querySelector("[data-fssum]").setAttribute("d", sum.join(""));
        root.querySelector("[data-fstarget]").setAttribute("d", tg.join(""));
        root.querySelector("[data-fsparts]").setAttribute("d", parts);
        var bars = root.querySelector("[data-fsbars]"); bars.innerHTML = "";
        for (var n = 1; n <= 30; n++) {
          var a = Math.abs(amp(n)), x = 520 + n * 8.6, h = a / 1.3 * 200, on = hs.indexOf(n) >= 0;
          if (a > 0) el("rect", { x: x - 3, y: 250 - h, width: 6, height: h, class: on ? "fs-bar on" : "fs-bar" }, bars);
          if (n === 1 || n % 5 === 0) el("text", { x: x, y: 262, class: "plot-tick", "text-anchor": "middle" }, bars).textContent = n;
        }
        var last = hs[hs.length - 1];
        root.querySelector("[data-fsread]").textContent = D.terms.replace("{n}", hs.length).replace("{f}", last);
        root.querySelector("[data-fsnote]").textContent = D[wave];
        root.querySelectorAll("[data-fswaves] [data-w]").forEach(function (b) { b.classList.toggle("secundario", b.dataset.w !== wave); });
      }
      root.querySelector("[data-fsn]").addEventListener("input", function (e) { N = +e.target.value; paint(); });
      root.querySelectorAll("[data-fswaves] [data-w]").forEach(function (b) { b.addEventListener("click", function () { wave = b.dataset.w; paint(); }); });
      paint();
    },
    "rc-bode": function (root) {
      var kind = "lp", lf = 2, FC = 1 / (2 * Math.PI * 1000 * 159e-9), D = root.dataset;
      var dec = (document.documentElement.lang || "en").slice(0, 2) === "de" ? "," : ".";
      function num(x, d) { return (x < 0 ? "−" : "") + Math.abs(x).toFixed(d).replace(".", dec); }
      function H(f) { var r = f / FC; return kind === "lp" ? { m: 1 / Math.sqrt(1 + r * r), p: -Math.atan(r) } : { m: r / Math.sqrt(1 + r * r), p: Math.PI / 2 - Math.atan(r) }; }
      function bx(f) { return 450 + (Math.log10(f) - 1) / 4 * 340; }
      function my(db) { return 30 + Math.min(40, -db) / 40 * 140; }
      function py(deg) { return 250 - deg / 90 * 50; }
      var g = root.querySelector("[data-rbgrid]");
      [10, 100, 1000, 10000, 100000].forEach(function (f, i) {
        el("line", { x1: bx(f), x2: bx(f), y1: 30, y2: 170, class: "plot-grid" }, g);
        el("line", { x1: bx(f), x2: bx(f), y1: 200, y2: 300, class: "plot-grid" }, g);
        el("text", { x: bx(f), y: 318, class: "plot-tick", "text-anchor": i === 4 ? "end" : i ? "middle" : "start" }, g).textContent = ["10 Hz", "100 Hz", "1 kHz", "10 kHz", "100 kHz"][i];
      });
      [0, -10, -20, -30, -40].forEach(function (d) {
        el("line", { x1: 450, x2: 790, y1: my(d), y2: my(d), class: "plot-grid" }, g);
        el("text", { x: 444, y: my(d) + 4, class: "plot-tick", "text-anchor": "end" }, g).textContent = d ? "−" + -d : "0";
      });
      [90, 0, -90].forEach(function (d) {
        el("line", { x1: 450, x2: 790, y1: py(d), y2: py(d), class: "plot-grid" }, g);
        el("text", { x: 444, y: py(d) + 4, class: "plot-tick", "text-anchor": "end" }, g).textContent = (d < 0 ? "−" : d > 0 ? "+" : "") + Math.abs(d);
      });
      el("line", { x1: bx(FC), x2: bx(FC), y1: my(-3), y2: my(-3), class: "plot-grid" }, g);
      function fstr(f) { return f >= 1000 ? num(f / 1000, f >= 10000 ? 1 : 2) + " kHz" : num(f, f >= 100 ? 0 : 1) + " Hz"; }
      function paint() {
        var mag = "", pha = "";
        for (var i = 0; i <= 200; i++) {
          var f = Math.pow(10, 1 + i / 50), h = H(f);
          mag += (i ? "L" : "M") + bx(f).toFixed(1) + "," + my(20 * Math.log10(h.m)).toFixed(1);
          pha += (i ? "L" : "M") + bx(f).toFixed(1) + "," + py(h.p * 180 / Math.PI).toFixed(1);
        }
        root.querySelector("[data-rbmag]").setAttribute("d", mag);
        root.querySelector("[data-rbpha]").setAttribute("d", pha);
        var f = Math.pow(10, lf), h = H(f), db = 20 * Math.log10(h.m), deg = h.p * 180 / Math.PI;
        var d1 = root.querySelector("[data-rbdot1]"); d1.setAttribute("cx", bx(f)); d1.setAttribute("cy", my(db));
        var d2 = root.querySelector("[data-rbdot2]"); d2.setAttribute("cx", bx(f)); d2.setAttribute("cy", py(deg));
        var c = root.querySelector("[data-rbcur]"); c.setAttribute("x1", bx(f)); c.setAttribute("x2", bx(f)); c.setAttribute("y1", 30); c.setAttribute("y2", 300);
        var pin = "", pout = "";
        for (var i = 0; i <= 200; i++) {
          var x = 30 + i / 200 * 340, t = i / 100 * 2 * Math.PI;
          pin += (i ? "L" : "M") + x.toFixed(1) + "," + (105 - 60 * Math.sin(t)).toFixed(1);
          pout += (i ? "L" : "M") + x.toFixed(1) + "," + (105 - 60 * h.m * Math.sin(t + h.p)).toFixed(1);
        }
        root.querySelector("[data-rbin]").setAttribute("d", pin);
        root.querySelector("[data-rbout]").setAttribute("d", pout);
        root.querySelector("[data-rbf]").textContent = fstr(f);
        root.querySelector("[data-rbg]").textContent = num(h.m, 3);
        root.querySelector("[data-rbdb]").textContent = (Math.abs(db) < 0.05 ? num(0, 1) : num(db, 1)) + " dB";
        root.querySelector("[data-rbph]").textContent = (deg > 0.05 ? "+" : "") + num(deg, 0) + "°";
        var r = f / FC, pass = kind === "lp" ? r < 0.5 : r > 2, block = kind === "lp" ? r > 2 : r < 0.5;
        root.querySelector("[data-rbnote]").textContent = pass ? D.pass : block ? D.block : D.corner;
        root.querySelectorAll("[data-rbkinds] [data-k]").forEach(function (b) { b.classList.toggle("secundario", b.dataset.k !== kind); });
      }
      root.querySelector("[data-rbfs]").addEventListener("input", function (e) { lf = +e.target.value; paint(); });
      root.querySelectorAll("[data-rbkinds] [data-k]").forEach(function (b) { b.addEventListener("click", function () { kind = b.dataset.k; paint(); }); });
      paint();
    },
    "adc-sampling": function (root) {
      var f = 1, N = 3, FS = 10, D = root.dataset;          // kHz
      var dec = (document.documentElement.lang || "en").slice(0, 2) === "de" ? "," : ".";
      function num(x, d) { return x.toFixed(d).replace(".", dec); }
      function X(t) { return 30 + t / 2 * 760; }             // t in ms, window 2 ms
      function Y(v) { return 130 - v * 85; }
      var g = root.querySelector("[data-asgrid]");
      for (var k = 0; k <= 20; k++) el("line", { x1: X(k / 10), x2: X(k / 10), y1: 30, y2: 230, class: "plot-grid" }, g);
      el("line", { x1: 30, x2: 790, y1: Y(0), y2: Y(0), class: "plot-grid" }, g);
      function quant(v) {
        var q = 2 / Math.pow(2, N), lv = (Math.floor(v / q) + 0.5) * q, m = 1 - q / 2;
        return Math.max(-m, Math.min(m, lv));
      }
      function paint() {
        var fa = f - Math.round(f / FS) * FS, pin = "", pal = "", ph = "", dots = root.querySelector("[data-asdots]");
        for (var i = 0; i <= 760; i++) {
          var t = i / 380;
          pin += (i ? "L" : "M") + X(t).toFixed(1) + "," + Y(Math.sin(2 * Math.PI * f * t)).toFixed(1);
          pal += (i ? "L" : "M") + X(t).toFixed(1) + "," + Y(Math.sin(2 * Math.PI * fa * t)).toFixed(1);
        }
        dots.innerHTML = "";
        for (var k = 0; k < 20; k++) {
          var t0 = k / FS, v = Math.sin(2 * Math.PI * f * t0), vq = quant(v);
          ph += (k ? "L" : "M") + X(t0).toFixed(1) + "," + Y(vq).toFixed(1) + "H" + X(t0 + 1 / FS).toFixed(1);
          el("circle", { cx: X(t0), cy: Y(v), r: 4, class: "as-dot" }, dots);
        }
        var aliasing = f > FS / 2 + 0.05;
        root.querySelector("[data-asin]").setAttribute("d", pin);
        root.querySelector("[data-ashold]").setAttribute("d", ph);
        var al = root.querySelector("[data-asalias]"); al.setAttribute("d", pal); al.style.display = aliasing ? "" : "none";
        root.querySelector("[data-asalbl]").style.display = aliasing ? "" : "none";
        root.querySelector("[data-asf]").textContent = num(f, 1) + " kHz";
        root.querySelector("[data-asfa]").textContent = num(Math.abs(fa), 1) + " kHz";
        root.querySelector("[data-asn]").textContent = N + " (" + Math.pow(2, N) + ")";
        var lsb = 2 / Math.pow(2, N);
        root.querySelector("[data-aslsb]").textContent = lsb >= 0.1 ? num(lsb, 2) + " V" : num(lsb * 1000, 1) + " mV";
        root.querySelector("[data-assnr]").textContent = num(6.02 * N + 1.76, 1) + " dB";
        root.querySelector("[data-asnote]").textContent = aliasing ? D.alias.replace("{fa}", num(Math.abs(fa), 1)) : f > FS / 2 - 0.5 ? D.nyq : D.ok;
      }
      root.querySelector("[data-asfs]").addEventListener("input", function (e) { f = +e.target.value; paint(); });
      root.querySelector("[data-asbits]").addEventListener("input", function (e) { N = +e.target.value; paint(); });
      paint();
    },
    "sar-search": function (root) {
      var vin = 1.8, code = 0, k = 0, hist = [], timer = null, D = root.dataset;
      var dec = (document.documentElement.lang || "en").slice(0, 2) === "de" ? "," : ".";
      function num(x, d) { return x.toFixed(d).replace(".", dec); }
      function X(i) { return 40 + i / 8 * 420; } function Y(v) { return 250 - v / 2.56 * 220; }
      var g = root.querySelector("[data-sargrid]");
      [0, 0.64, 1.28, 1.92, 2.56].forEach(function (v) {
        el("line", { x1: 40, x2: 460, y1: Y(v), y2: Y(v), class: "plot-grid" }, g);
        el("text", { x: 34, y: Y(v) + 4, class: "plot-tick", "text-anchor": "end" }, g).textContent = num(v, 2);
      });
      for (var i = 1; i <= 8; i++) el("text", { x: X(i), y: 262, class: "plot-tick", "text-anchor": "middle" }, g).textContent = i;
      var bits = root.querySelector("[data-sarbits]"), boxes = [];
      for (var b = 7; b >= 0; b--) {
        var x = 510 + (7 - b) * 36;
        var r = el("rect", { x: x, y: 60, width: 30, height: 40, rx: 4, class: "sar-bit" }, bits);
        var t = el("text", { x: x + 15, y: 87, class: "sar-bv", "text-anchor": "middle" }, bits);
        el("text", { x: x + 15, y: 118, class: "plot-tick", "text-anchor": "middle" }, bits).textContent = "b" + b;
        boxes.push({ r: r, t: t });
      }
      function step() {
        if (k >= 8) return;
        var b = 7 - k, trial = code | (1 << b), g = trial * 0.01, keep = g <= vin + 1e-9;
        if (keep) code = trial;
        hist.push({ g: g, keep: keep, b: b }); k++;
        var tpl = keep ? D.keep : D.clear;
        root.querySelector("[data-sarnote]").textContent = k === 8 ? D.done.replace("{c}", code).replace("{v}", num(code * 0.01, 2) + " V") :
          tpl.split("{b}").join(b).replace("{g}", num(g, 2) + " V").replace("{w}", num((1 << b) * 0.01, 2) + " V");
        paint();
      }
      function reset() { code = 0; k = 0; hist = []; root.querySelector("[data-sarnote]").textContent = D.start; paint(); }
      function paint() {
        var vl = root.querySelector("[data-sarvin]"); vl.setAttribute("x1", 40); vl.setAttribute("x2", 460); vl.setAttribute("y1", Y(vin)); vl.setAttribute("y2", Y(vin));
        root.querySelector("[data-sarvinl]").textContent = "V_in = " + num(vin, 3) + " V";
        var d = "", dots = root.querySelector("[data-sardots]"); dots.innerHTML = "";
        hist.forEach(function (h, i) {
          d += (i ? "L" : "M") + X(i + 1).toFixed(1) + "," + Y(h.g).toFixed(1);
          el("circle", { cx: X(i + 1), cy: Y(h.g), r: 6, class: h.keep ? "sar-keep" : "sar-clr" }, dots);
        });
        root.querySelector("[data-sarpath]").setAttribute("d", d);
        boxes.forEach(function (bx, i) {
          var b = 7 - i, done = 7 - b < k, cur = 7 - b === k - 1;
          bx.t.textContent = done ? (code >> b) & 1 : "–";
          bx.r.setAttribute("class", "sar-bit" + (cur ? " cur" : "") + (done && ((code >> b) & 1) ? " one" : ""));
        });
        root.querySelector("[data-sarcode]").textContent = k ? code : "–";
        root.querySelector("[data-sarv]").textContent = k ? num(code * 0.01, 2) + " V" : "–";
        root.querySelector("[data-sarstep]").disabled = k >= 8;
      }
      var auto = root.querySelector("[data-sarauto]");
      function stopAuto() { if (timer) { clearInterval(timer); timer = null; } auto.textContent = D.run; }
      root.querySelector("[data-sarstep]").addEventListener("click", function () { stopAuto(); step(); });
      root.querySelector("[data-sarreset]").addEventListener("click", function () { stopAuto(); reset(); });
      auto.addEventListener("click", function () {
        if (timer) { stopAuto(); return; }
        if (k >= 8) reset();
        timer = setInterval(function () { step(); if (k >= 8) stopAuto(); }, 700); auto.textContent = D.stop;
      });
      root.querySelector("[data-sarvins]").addEventListener("input", function (e) { stopAuto(); vin = +e.target.value; reset(); });
      reset();
    },
    "uart-frame": function (root) {
      var ch = "H", err = 0, D = root.dataset, X0 = 60, BW = 720 / 11, YH = 80, YL = 170;
      var dec = (document.documentElement.lang || "en").slice(0, 2) === "de" ? "," : ".";
      function hex(v) { return "0x" + (v < 16 ? "0" : "") + v.toString(16).toUpperCase(); }
      function show(v) { return v >= 32 && v < 127 ? "'" + String.fromCharCode(v) + "'" : "—"; }
      function paint() {
        var code = ch.length ? ch.charCodeAt(0) & 255 : 0, bits = [0];
        for (var i = 0; i < 8; i++) bits.push((code >> i) & 1);
        bits.push(1);
        function lvl(t) {                                // t in bit times from the start-bit edge; idle 1 outside
          if (t < 0 || t >= 10) return 1; return bits[Math.floor(t)];
        }
        var cells = root.querySelector("[data-ufcells]"); cells.innerHTML = "";
        var names = ["S", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "P"];
        for (var k = 0; k < 10; k++) {
          var x = X0 + (k + 0.5) * BW;
          el("line", { x1: x, x2: x, y1: 40, y2: 210, class: "plot-grid" }, cells);
          el("text", { x: x + BW / 2, y: 32, class: "plot-tick", "text-anchor": "middle" }, cells).textContent = k === 9 ? "stop" : names[k] === "S" ? "start" : names[k];
          el("text", { x: x + BW / 2, y: 62, class: "uf-bit", "text-anchor": "middle" }, cells).textContent = bits[k];
        }
        el("line", { x1: X0 + 10.5 * BW, x2: X0 + 10.5 * BW, y1: 40, y2: 210, class: "plot-grid" }, cells);
        var d = "M" + X0 + "," + YH, prev = 1;
        for (var k = 0; k <= 10; k++) {
          var x = X0 + (k + 0.5) * BW, v = k < 10 ? bits[k] : 1;
          if (v !== prev) d += "H" + x.toFixed(1) + "V" + (v ? YH : YL);
          prev = v;
        }
        d += "H" + (X0 + 720);
        root.querySelector("[data-ufwave]").setAttribute("d", d);
        var sm = root.querySelector("[data-ufsamples]"); sm.innerHTML = "";
        var got = 0, wrong = 0, r = 1 + err / 100, stopok = true;
        for (var k = 1; k <= 9; k++) {
          var t = (k + 0.5) * r, v = lvl(t), x = X0 + (0.5 + t) * BW, want = bits[k], bad = v !== want;
          if (k <= 8) { got |= v << (k - 1); if (bad) wrong++; } else stopok = v === 1;
          el("line", { x1: x, x2: x, y1: 40, y2: 210, class: bad ? "uf-smp bad" : "uf-smp" }, sm);
          el("circle", { cx: x, cy: v ? YH : YL, r: 6, class: bad ? "uf-dot bad" : "uf-dot" }, sm);
          el("text", { x: x, y: 228, class: bad ? "uf-rx bad" : "uf-rx", "text-anchor": "middle" }, sm).textContent = v;
        }
        root.querySelector("[data-ufsent]").textContent = D.sent + " " + show(code) + " = " + hex(code);
        root.querySelector("[data-ufgot]").textContent = D.got + " " + show(got) + " = " + hex(got);
        root.querySelector("[data-ufgot]").setAttribute("class", wrong || !stopok ? "sp-v uf-badtxt" : "sp-v");
        root.querySelector("[data-uferrv]").textContent = (err > 0 ? "+" : err < 0 ? "−" : "") + Math.abs(err).toFixed(1).replace(".", dec) + " %";
        root.querySelector("[data-ufnote]").textContent = wrong || !stopok ? D.bad : D.ok;
      }
      var inp = root.querySelector("[data-ufchar]");
      inp.addEventListener("input", function () { ch = inp.value || ""; paint(); });
      root.querySelector("[data-uferr]").addEventListener("input", function (e) { err = +e.target.value; paint(); });
      paint();
    },
    "bus-compare": function (root) {
      var kind = "spi", step = -1, timer = null, D = root.dataset, X0 = 110, W = 690;
      function bitsOf(v, n) { var a = []; for (var i = n - 1; i >= 0; i--) a.push((v >> i) & 1); return a; }
      function build() {                         // returns {rows:[{name,y}], slots:[{v:[...], who, ph}], nph}
        var S = [];
        if (kind === "i2c") {
          function sl(scl, sda, who, ph, bit) { S.push({ v: [scl, sda], who: who, ph: ph, bit: bit }); }
          sl(1, 1, "", -1); sl(1, 1, "", -1);
          sl(1, 0, "m", 0);
          var seq = [];
          bitsOf(0x48, 7).forEach(function (b) { seq.push([b, "m", 1]); });
          seq.push([0, "m", 2]); seq.push([0, "s", 3]);
          bitsOf(0x2A, 8).forEach(function (b) { seq.push([b, "m", 4]); });
          seq.push([0, "s", 5]);
          seq.forEach(function (q) { sl(0, q[0], q[1], q[2], null); sl(1, q[0], q[1], q[2], q[0]); });
          sl(0, 0, "m", 6); sl(1, 0, "m", 6); sl(1, 1, "", 6); sl(1, 1, "", -1);
          return { rows: [["SCL", 90], ["SDA", 180]], slots: S, nph: 7 };
        }
        var mo = bitsOf(0xA5, 8), mi = bitsOf(0x3C, 8);
        S.push({ v: [1, 0, 0, 0.5], ph: -1 }); S.push({ v: [1, 0, 0, 0.5], ph: -1 });
        S.push({ v: [0, 0, mo[0], mi[0]], ph: 0 });
        for (var i = 0; i < 8; i++) { S.push({ v: [0, 0, mo[i], mi[i]], ph: i + 1 }); S.push({ v: [0, 1, mo[i], mi[i]], ph: i + 1, bit: [mo[i], mi[i]] }); }
        S.push({ v: [0, 0, mo[7], mi[7]], ph: 9 }); S.push({ v: [1, 0, 0, 0.5], ph: 9 }); S.push({ v: [1, 0, 0, 0.5], ph: -1 });
        return { rows: [["CS", 50], ["SCLK", 105], ["MOSI", 160], ["MISO", 215]], slots: S, nph: 10 };
      }
      function paint() {
        var B = build(), n = B.slots.length, sw = W / n, g = root.querySelector("[data-bcwaves]"); g.innerHTML = "";
        B.rows.forEach(function (r, ri) {
          el("text", { x: 100, y: r[1] + 4, class: "bc-name", "text-anchor": "end" }, g).textContent = r[0];
          var hiY = r[1] - 18, loY = r[1] + 18;
          // split each row into runs by colour: master orange, slave green, idle grey
          for (var k = 0; k < n; k++) {
            var s = B.slots[k], v = s.v[ri], y = v === 0.5 ? r[1] : v ? hiY : loY, x = X0 + k * sw;
            var who = kind === "i2c" ? (ri === 1 ? s.who : (s.ph >= 0 ? "m" : "")) : (ri === 3 ? (v === 0.5 ? "" : "s") : (s.ph >= 0 ? "m" : ""));
            var cls = "bc-w" + (who === "m" ? " m" : who === "s" ? " s" : "");
            var d = "M" + x.toFixed(1) + "," + y + "H" + (x + sw).toFixed(1);
            if (k + 1 < n) { var nv = B.slots[k + 1].v[ri], ny = nv === 0.5 ? r[1] : nv ? hiY : loY; if (ny !== y) d += "V" + ny; }
            el("path", { d: d, class: cls }, g);
          }
        });
        B.slots.forEach(function (s, k) {
          if (s.bit === undefined || s.bit === null) return;
          var x = X0 + (k + 0.5) * sw;
          if (kind === "i2c") el("text", { x: x - sw / 2, y: 225, class: "bc-bit", "text-anchor": "middle" }, g).textContent = s.bit;
          else { el("text", { x: x - sw / 2, y: 145, class: "bc-bit", "text-anchor": "middle" }, g).textContent = s.bit[0]; el("text", { x: x - sw / 2, y: 252, class: "bc-bit", "text-anchor": "middle" }, g).textContent = s.bit[1]; }
        });
        var hl = root.querySelector("[data-bchl]"), first = -1, last = -1;
        B.slots.forEach(function (s, k) { if (s.ph === step) { if (first < 0) first = k; last = k; } });
        if (first >= 0) { hl.setAttribute("x", X0 + first * sw); hl.setAttribute("width", (last - first + 1) * sw); hl.style.display = ""; } else hl.style.display = "none";
        var note;
        if (step < 0) note = D.start;
        else if (kind === "i2c") note = D["i" + step];
        else note = step === 0 ? D.s0 : step === 9 ? D.s9 : D.sb.replace("{n}", step);
        root.querySelector("[data-bcnote]").textContent = note;
        root.querySelector("[data-bcwires]").textContent = kind === "i2c" ? D.wi2c : D.wspi;
        root.querySelectorAll("[data-bckinds] [data-k]").forEach(function (b) { b.classList.toggle("secundario", b.dataset.k !== kind); });
        root.querySelector("[data-bcstep]").disabled = step >= B.nph - 1;
        root._nph = B.nph;
      }
      var auto = root.querySelector("[data-bcauto]");
      function stopAuto() { if (timer) { clearInterval(timer); timer = null; } auto.textContent = D.run; }
      function next() { if (step < root._nph - 1) { step++; paint(); } }
      root.querySelector("[data-bcstep]").addEventListener("click", function () { stopAuto(); next(); });
      root.querySelector("[data-bcreset]").addEventListener("click", function () { stopAuto(); step = -1; paint(); });
      auto.addEventListener("click", function () {
        if (timer) { stopAuto(); return; }
        if (step >= root._nph - 1) step = -1;
        timer = setInterval(function () { next(); if (step >= root._nph - 1) stopAuto(); }, 1100); auto.textContent = D.stop;
      });
      root.querySelectorAll("[data-bckinds] [data-k]").forEach(function (b) { b.addEventListener("click", function () { stopAuto(); kind = b.dataset.k; step = -1; paint(); }); });
      paint();
    },
    "return-path": function (root) {
      var lf = 1, cut = false, D = root.dataset;
      var dec = (document.documentElement.lang || "en").slice(0, 2) === "de" ? "," : ".";
      function num(x, d) { return x.toFixed(d).replace(".", dec); }
      var SIG = [[150, 120], [400, 120], [400, 230], [640, 230]];
      var HF = [[680, 280], [646, 236], [406, 236], [406, 126], [150, 126], [110, 170]];
      var HFS = [[680, 280], [646, 236], [600, 262], [560, 279], [520, 282], [480, 279], [440, 262], [406, 236], [406, 126], [150, 126], [110, 170]];
      var DC = [[680, 280], [110, 170]];
      var DCS = [[680, 280], [520, 282], [110, 170]];
      function resample(P, n) {
        var L = [0]; for (var i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
        var out = [], tot = L[L.length - 1], j = 0;
        for (var k = 0; k < n; k++) {
          var d = tot * k / (n - 1); while (j < P.length - 2 && L[j + 1] < d) j++;
          var u = (d - L[j]) / (L[j + 1] - L[j] || 1); out.push([P[j][0] + u * (P[j + 1][0] - P[j][0]), P[j][1] + u * (P[j + 1][1] - P[j][1])]);
        }
        return out;
      }
      function paint() {
        var w = Math.max(0, Math.min(1, (lf - 3) / 3)), a = resample(cut ? DCS : DC, 80), b = resample(cut ? HFS : HF, 80), R = [];
        for (var k = 0; k < 80; k++) R.push([a[k][0] + w * (b[k][0] - a[k][0]), a[k][1] + w * (b[k][1] - a[k][1])]);
        root.querySelector("[data-rpret]").setAttribute("d", R.map(function (p, k) { return (k ? "L" : "M") + p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(""));
        var poly = SIG.concat(R);
        root.querySelector("[data-rploop]").setAttribute("points", poly.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" "));
        var A = 0; for (var i = 0; i < poly.length; i++) { var p = poly[i], q = poly[(i + 1) % poly.length]; A += p[0] * q[1] - q[0] * p[1]; }
        var mm2 = Math.abs(A) / 2 * Math.pow(100 / 740, 2);
        root.querySelector("[data-rpread]").textContent = D.area + " ≈ " + num(mm2 / 100, mm2 < 100 ? 2 : 1) + " cm²";
        root.querySelector("[data-rpslot]").style.display = cut ? "" : "none";
        var f = Math.pow(10, lf), u = ["Hz", "kHz", "MHz", "GHz"], e = Math.min(3, Math.floor(lf / 3));
        root.querySelector("[data-rpfv]").textContent = num(f / Math.pow(1000, e), f / Math.pow(1000, e) < 10 ? 1 : 0) + " " + u[e];
        root.querySelector("[data-rpnote]").textContent = lf < 3.5 ? D.dc : lf < 5.5 ? D.mid : cut ? D.slot : D.hf;
      }
      root.querySelector("[data-rpf]").addEventListener("input", function (e) { lf = +e.target.value; paint(); });
      root.querySelector("[data-rpcut]").addEventListener("change", function (e) { cut = e.target.checked; paint(); });
      paint();
    },
    "stackup": function (root) {
      var kind = "2", D = root.dataset;
      var S = {
        "2": ["mix", "core", "mix"],
        "4": ["sig", "prepreg", "gnd", "core", "pwr", "prepreg", "sig"],
        "4b": ["sig", "prepreg", "gnd", "core", "gnd", "prepreg", "sig"],
        "6": ["sig", "prepreg", "gnd", "core", "sig", "prepreg", "pwr", "core", "gnd", "prepreg", "sig"],
        "8": ["sig", "prepreg", "gnd", "core", "sig", "prepreg", "gnd", "core", "pwr", "prepreg", "sig", "core", "gnd", "prepreg", "sig"]
      };
      function paint() {
        var L = S[kind], g = root.querySelector("[data-sulayers]"); g.innerHTML = "";
        var hCu = 10, hD = kind === "2" ? 150 : (280 - L.filter(function (x) { return x !== "core" && x !== "prepreg"; }).length * hCu) / L.filter(function (x) { return x === "core" || x === "prepreg"; }).length;
        var y = 25, n = 0;
        L.forEach(function (t) {
          if (t === "core" || t === "prepreg") {
            el("rect", { x: 60, y: y, width: 470, height: hD, class: "su-" + t }, g);
            el("text", { x: 295, y: y + hD / 2 + 4, class: "plot-tick", "text-anchor": "middle" }, g).textContent = D[t];
            y += hD;
          } else {
            n++;
            el("rect", { x: 60, y: y, width: 470, height: hCu, class: "su-cu su-" + t }, g);
            el("text", { x: 550, y: y + hCu / 2 + 5, class: "su-lbl su-t" + t }, g).textContent = "L" + n + "  " + D[t];
            y += hCu;
          }
        });
        root.querySelector("[data-sunote]").textContent = D["n" + kind];
        root.querySelectorAll("[data-sukinds] [data-k]").forEach(function (b) { b.classList.toggle("secundario", b.dataset.k !== kind); });
      }
      root.querySelectorAll("[data-sukinds] [data-k]").forEach(function (b) { b.addEventListener("click", function () { kind = b.dataset.k; paint(); }); });
      paint();
    },
    "trace-width": function (root) {
      var I = 2, len = 10, dT = 20, oz = 1, lay = "ext", D = root.dataset;
      var dec = (document.documentElement.lang || "en").slice(0, 2) === "de" ? "," : ".";
      function num(x, d) { return x.toFixed(d).replace(".", dec); }
      function paint() {
        var k = lay === "ext" ? 0.048 : 0.024, tmil = 1.378 * oz;
        var A = Math.pow(I / (k * Math.pow(dT, 0.44)), 1 / 0.725);          // mil^2
        var wmil = A / tmil, wmm = wmil * 0.0254, tm = tmil * 25.4e-6;
        var R = 1.72e-8 * (len / 100) / (wmm / 1000 * tm), V = R * I, P = R * I * I;
        var px = Math.min(700, Math.max(2, wmm * 60));
        var bar = root.querySelector("[data-twbar]"); bar.setAttribute("width", 700); bar.setAttribute("height", Math.min(70, Math.max(2, wmm * 12))); bar.setAttribute("y", 85 - Math.min(70, Math.max(2, wmm * 12)) / 2);
        root.querySelector("[data-twscale]").textContent = "1 mm = 12 px · " + num(wmm, 2) + " mm";
        root.querySelector("[data-tww]").textContent = num(wmm, wmm < 1 ? 2 : 1) + " mm (" + Math.round(wmil) + " mil)";
        root.querySelector("[data-twr]").textContent = R < 1 ? num(R * 1000, 0) + " mΩ" : num(R, 2) + " Ω";
        root.querySelector("[data-twv]").textContent = V < 1 ? num(V * 1000, 0) + " mV" : num(V, 2) + " V";
        root.querySelector("[data-twp]").textContent = P < 1 ? num(P * 1000, 0) + " mW" : num(P, 2) + " W";
        root.querySelector("[data-twiv]").textContent = num(I, 1) + " A";
        root.querySelector("[data-twlv]").textContent = len + " cm";
        root.querySelector("[data-twnote]").textContent = V > 0.1 ? D.warn.replace("{v}", num(V * 1000, 0)) : D.ok;
        [["[data-twdts]", dT], ["[data-twozs]", oz], ["[data-twlays]", lay]].forEach(function (q) {
          root.querySelectorAll(q[0] + " [data-v]").forEach(function (b) { b.classList.toggle("secundario", String(b.dataset.v) !== String(q[1])); });
        });
      }
      root.querySelector("[data-twi]").addEventListener("input", function (e) { I = +e.target.value; paint(); });
      root.querySelector("[data-twl]").addEventListener("input", function (e) { len = +e.target.value; paint(); });
      root.querySelectorAll("[data-twdts] [data-v]").forEach(function (b) { b.addEventListener("click", function () { dT = +b.dataset.v; paint(); }); });
      root.querySelectorAll("[data-twozs] [data-v]").forEach(function (b) { b.addEventListener("click", function () { oz = +b.dataset.v; paint(); }); });
      root.querySelectorAll("[data-twlays] [data-v]").forEach(function (b) { b.addEventListener("click", function () { lay = b.dataset.v; paint(); }); });
      paint();
    },
    "tline-bounce": function (root) {
      var Rs = 10, RL = 1e9, Z0 = 50, VS = 3.3, t = 0, timer = null, D = root.dataset;
      var dec = (document.documentElement.lang || "en").slice(0, 2) === "de" ? "," : ".";
      function num(x, d) { return (x < 0 ? "−" : "") + Math.abs(x).toFixed(d).replace(".", dec); }
      function gam(R) { return R >= 1e8 ? 1 : (R - Z0) / (R + Z0); }
      function V(x, tt) {                         // voltage at position x (0 source .. 1 load) at time tt (in units of T)
        var gs = gam(Rs), gl = gam(RL), f = VS * Z0 / (Rs + Z0), v = 0;
        for (var k = 0; k < 40; k++) {
          if (tt >= 2 * k + x) v += f; else break;
          var b = f * gl; if (tt >= 2 * k + 1 + (1 - x)) v += b;
          f = b * gs;
        }
        return v;
      }
      var YL = 7, YH = -2.5;
      function py(v) { return 150 + (YL - v) / (YL - YH) * 170; }
      function px(tt) { return 60 + tt / 8 * 740; }
      var g = root.querySelector("[data-tbgrid]");
      for (var k = 0; k <= 8; k++) { el("line", { x1: px(k), x2: px(k), y1: 150, y2: 320, class: "plot-grid" }, g); el("text", { x: px(k), y: 338, class: "plot-tick", "text-anchor": "middle" }, g).textContent = k + "T"; }
      [0, 3.3, 6.6].forEach(function (v) { el("line", { x1: 60, x2: 800, y1: py(v), y2: py(v), class: "plot-grid" }, g); el("text", { x: 54, y: py(v) + 4, class: "plot-tick", "text-anchor": "end" }, g).textContent = num(v, 1); });
      function rstr(R) { return R >= 1e8 ? D.open : R + " Ω"; }
      function curves() {
        var a = "", b = "";
        for (var i = 0; i <= 800; i++) { var tt = i / 100; a += (i ? "L" : "M") + px(tt).toFixed(1) + "," + py(V(0, tt)).toFixed(1); b += (i ? "L" : "M") + px(tt).toFixed(1) + "," + py(V(1, tt)).toFixed(1); }
        root.querySelector("[data-tbvs]").setAttribute("d", a); root.querySelector("[data-tbvl]").setAttribute("d", b);
      }
      function frame() {
        var d = "";
        for (var i = 0; i <= 250; i++) { var x = i / 250, v = V(x, t); d += (i ? "L" : "M") + (160 + x * 500).toFixed(1) + "," + (80 - Math.max(-2.5, Math.min(7, v)) * 9).toFixed(1); }
        root.querySelector("[data-tbprof]").setAttribute("d", d);
        var c = root.querySelector("[data-tbcur]"); c.setAttribute("x1", px(t)); c.setAttribute("x2", px(t));
        root.querySelector("[data-tbt]").textContent = "t = " + num(t, 2) + " T   ·   V_s = " + num(V(0, t), 2) + " V   ·   V_L = " + num(V(1, t), 2) + " V";
        root.querySelector("[data-tbtime]").value = t;
      }
      function paint() {
        root.querySelector("[data-tbrs]").textContent = "R_s " + Rs + " Ω";
        root.querySelector("[data-tbrl]").textContent = "R_L " + rstr(RL);
        root.querySelector("[data-tbgs]").textContent = "Γ_s = " + num(gam(Rs), 2);
        root.querySelector("[data-tbgl]").textContent = "Γ_L = " + num(gam(RL), 2);
        var gl = gam(RL), gs = gam(Rs), note;
        if (Math.abs(gl) < 1e-9) note = D.match; else if (RL === 0) note = D.short; else if (Math.abs(gs) < 1e-9) note = D.series; else if (gl > 0 && gs < 0) note = D.ring; else note = D.other;
        root.querySelector("[data-tbnote]").textContent = note.replace("{v1}", num(VS * Z0 / (Rs + Z0), 2));
        root.querySelectorAll("[data-tbrss] [data-v]").forEach(function (b) { b.classList.toggle("secundario", +b.dataset.v !== Rs); });
        root.querySelectorAll("[data-tbrls] [data-v]").forEach(function (b) { b.classList.toggle("secundario", +b.dataset.v !== RL); });
        curves(); frame();
      }
      var play = root.querySelector("[data-tbplay]");
      function stop() { if (timer) { clearInterval(timer); timer = null; } play.textContent = D.play; }
      play.addEventListener("click", function () {
        if (timer) { stop(); return; }
        if (t >= 8) t = 0;
        timer = setInterval(function () { t = Math.min(8, t + 0.02); frame(); if (t >= 8) stop(); }, 30); play.textContent = D.pause;
      });
      root.querySelector("[data-tbtime]").addEventListener("input", function (e) { stop(); t = +e.target.value; frame(); });
      root.querySelectorAll("[data-tbrss] [data-v]").forEach(function (b) { b.addEventListener("click", function () { Rs = +b.dataset.v; paint(); }); });
      root.querySelectorAll("[data-tbrls] [data-v]").forEach(function (b) { b.addEventListener("click", function () { RL = +b.dataset.v; paint(); }); });
      paint();
    },
    "z0-calc": function (root) {
      var type = "ms", w = 0.3, h = 0.17, er = 4.3, tr = 1, T = 0.035, D = root.dataset;
      var dec = (document.documentElement.lang || "en").slice(0, 2) === "de" ? "," : ".";
      function num(x, d) { return x.toFixed(d).replace(".", dec); }
      function calc() {
        if (type === "sl") {
          var b = 2 * h + T, z = 60 / Math.sqrt(er) * Math.log(1.9 * b / (0.8 * w + T));
          return { z: z, e: er };
        }
        var u = w / h, e = (er + 1) / 2 + (er - 1) / 2 * (Math.pow(1 + 12 / u, -0.5) + (u < 1 ? 0.04 * (1 - u) * (1 - u) : 0));
        var z = u <= 1 ? 60 / Math.sqrt(e) * Math.log(8 / u + u / 4) : 120 * Math.PI / (Math.sqrt(e) * (u + 1.393 + 0.667 * Math.log(u + 1.444)));
        return { z: z, e: e };
      }
      function paint() {
        var r = calc(), dly = Math.sqrt(r.e) / 299.79 * 1000, crit = tr * 1000 / 6 / dly;   // ps/mm, mm
        var g = root.querySelector("[data-zcx]"); g.innerHTML = "";
        var S = 150, cx = 180, base = 200, hp = h * S, wp = w * S, tp = Math.max(3, T * S);
        el("rect", { x: 30, y: base, width: 300, height: 12, class: "zc-plane" }, g);
        el("rect", { x: 30, y: base - hp - (type === "sl" ? hp + tp : 0), width: 300, height: hp + (type === "sl" ? hp + tp : 0), class: "zc-diel" }, g);
        el("rect", { x: cx - wp / 2, y: base - hp - tp, width: wp, height: tp, class: "zc-cu" }, g);
        if (type === "sl") el("rect", { x: 30, y: base - 2 * hp - tp - 12, width: 300, height: 12, class: "zc-plane" }, g);
        el("text", { x: cx, y: base - hp - tp - 8 - (type === "sl" ? 0 : 0), class: "plot-tick", "text-anchor": "middle" }, g).textContent = "w = " + num(w, 2) + " mm";
        el("text", { x: 338, y: base - hp / 2 + 4, class: "plot-tick" }, g).textContent = "h = " + num(h, 2) + " mm";
        el("text", { x: 36, y: base + 30, class: "plot-tick" }, g).textContent = (type === "sl" ? "GND · ε_r " : "GND · ε_r ") + num(er, 2) + " · Cu 35 µm";
        root.querySelector("[data-zcz]").textContent = num(r.z, 1) + " Ω";
        root.querySelector("[data-zce]").textContent = num(r.e, 2);
        root.querySelector("[data-zcd]").textContent = num(dly, 2) + " ps/mm";
        root.querySelector("[data-zcv]").textContent = num(1000 / dly, 0) + " mm/ns";
        root.querySelector("[data-zcl]").textContent = num(crit, crit < 10 ? 1 : 0) + " mm";
        root.querySelector("[data-zcwv]").textContent = num(w, 2) + " mm";
        root.querySelector("[data-zchv]").textContent = num(h, 2) + " mm";
        root.querySelector("[data-zcerv]").textContent = num(er, 2);
        root.querySelector("[data-zctrv]").textContent = num(tr, 2) + " ns";
        root.querySelector("[data-zcnote]").textContent = D[type];
        root.querySelectorAll("[data-zctypes] [data-v]").forEach(function (b) { b.classList.toggle("secundario", b.dataset.v !== type); });
      }
      [["[data-zcw]", function (v) { w = v; }], ["[data-zch]", function (v) { h = v; }], ["[data-zcer]", function (v) { er = v; }], ["[data-zctr]", function (v) { tr = v; }]].forEach(function (q) {
        root.querySelector(q[0]).addEventListener("input", function (e) { q[1](+e.target.value); paint(); });
      });
      root.querySelectorAll("[data-zctypes] [data-v]").forEach(function (b) { b.addEventListener("click", function () { type = b.dataset.v; paint(); }); });
      paint();
    },
    "buck-anim": function (root) {
      var vin = 12, vo = 3.3, L = 10e-6, f = 500e3, C = 22e-6, Io = 1, ph = 0, D = root.dataset;
      var dec = (document.documentElement.lang || "en").slice(0, 2) === "de" ? "," : ".";
      function num(x, d) { return x.toFixed(d).replace(".", dec); }
      function calc() {
        var v = Math.min(vo, vin * 0.95), d = v / vin, di = (vin - v) * d / (L * f), dv = di / (8 * f * C);
        return { v: v, d: d, di: di, dv: dv, dcm: di / 2 > Io };
      }
      function X(t) { return 60 + t / 3 * 740; }                    // t in periods
      function paint() {
        var r = calc(), sw = "", il = "", imax = Io + r.di / 2, imin = Math.max(0, Io - r.di / 2), top = Math.max(2.2, imax * 1.15);
        function Ysw(v) { return 262 - v / vin * 50; } function Yil(i) { return 336 - i / top * 66; }
        for (var k = 0; k < 3; k++) {
          sw += (k ? "L" : "M") + X(k).toFixed(1) + "," + Ysw(vin) + "H" + X(k + r.d).toFixed(1) + "V" + Ysw(0) + "H" + X(k + 1).toFixed(1) + (k < 2 ? "V" + Ysw(vin) : "");
          il += (k ? "L" : "M") + X(k).toFixed(1) + "," + Yil(imin).toFixed(1) + "L" + X(k + r.d).toFixed(1) + "," + Yil(imax).toFixed(1) + "L" + X(k + 1).toFixed(1) + "," + Yil(imin).toFixed(1);
        }
        root.querySelector("[data-bkwsw]").setAttribute("d", sw);
        root.querySelector("[data-bkwil]").setAttribute("d", il);
        root.querySelector("[data-bkvin]").textContent = num(vin, 1) + " V";
        root.querySelector("[data-bkvo]").textContent = "V_out " + num(r.v, 2) + " V";
        root.querySelector("[data-bkl]").textContent = "L " + num(L * 1e6, 1) + " µH";
        root.querySelector("[data-bkd]").textContent = num(r.d * 100, 1) + " %";
        root.querySelector("[data-bkdi]").textContent = num(r.di * 1000, 0) + " mA";
        root.querySelector("[data-bkdv]").textContent = num(r.dv * 1000, 2) + " mV";
        root.querySelector("[data-bkfv]").textContent = f >= 1e6 ? num(f / 1e6, 2) + " MHz" : num(f / 1e3, 0) + " kHz";
        root.querySelector("[data-bknote]").textContent = r.dcm ? D.dcm : D.ccm;
        frame(r);
      }
      function frame(r) {
        r = r || calc();
        var on = (ph % 1) < r.d;
        root.querySelector("[data-bkhs]").setAttribute("y2", on ? 30 : 12);
        root.querySelector("[data-bkls]").setAttribute("x2", on ? 290 : 270);
        root.querySelectorAll("[data-bkp1]").forEach(function (e) { e.classList.toggle("on", on); });
        root.querySelectorAll("[data-bkp2]").forEach(function (e) { e.classList.toggle("on", !on); });
        var c = root.querySelector("[data-bkcur]"); c.setAttribute("x1", X(ph)); c.setAttribute("x2", X(ph));
      }
      setInterval(function () { if (!document.hidden && root.offsetParent !== null) { ph = (ph + 0.01) % 3; frame(); } }, 40);
      [["[data-bkvi]", function (v) { vin = v; }], ["[data-bkvos]", function (v) { vo = v; }], ["[data-bkls2]", function (v) { L = v * 1e-6; }], ["[data-bkf]", function (v) { f = v * 1e3; }]].forEach(function (q) {
        root.querySelector(q[0]).addEventListener("input", function (e) { q[1](+e.target.value); paint(); });
      });
      paint();
    },
    "pdn-z": function (root) {
      var n = { bulk: 1, mid: 0, hf: 2 }, plane = false, via = false, tgt = 15e-3, D = root.dataset;
      var dec = (document.documentElement.lang || "en").slice(0, 2) === "de" ? "," : ".";
      function num(x, d) { return x.toFixed(d).replace(".", dec); }
      var F0 = 3, F1 = 8, Z0 = -4, Z1 = 1;                           // log10 ranges: 1 kHz..100 MHz, 0.1 mOhm..10 Ohm
      function X(lf) { return 70 + (lf - F0) / (F1 - F0) * 720; } function Y(lz) { return 20 + (Z1 - lz) / (Z1 - Z0) * 250; }
      var g = root.querySelector("[data-pzgrid]");
      ["1 kHz", "10 kHz", "100 kHz", "1 MHz", "10 MHz", "100 MHz"].forEach(function (t, i) {
        el("line", { x1: X(3 + i), x2: X(3 + i), y1: 20, y2: 270, class: "plot-grid" }, g);
        el("text", { x: X(3 + i), y: 288, class: "plot-tick", "text-anchor": i === 5 ? "end" : i ? "middle" : "start" }, g).textContent = t;
      });
      ["0.1 mΩ", "1 mΩ", "10 mΩ", "100 mΩ", "1 Ω", "10 Ω"].forEach(function (t, i) {
        el("line", { x1: 70, x2: 790, y1: Y(-4 + i), y2: Y(-4 + i), class: "plot-grid" }, g);
        el("text", { x: 64, y: Y(-4 + i) + 4, class: "plot-tick", "text-anchor": "end" }, g).textContent = t;
      });
      function zcap(w, c, esr, esl) { return [esr, w * esl - 1 / (w * c)]; }
      function zof(fr) {
        var w = 2 * Math.PI * fr, br = [[1e-3, w * 80e-9]], yr = 0, yi = 0;
        if (n.bulk) br.push(zcap(w, 220e-6 * n.bulk, 36e-3 / n.bulk, 2e-9 / n.bulk));
        if (n.mid) br.push(zcap(w, 10e-6 * n.mid, 18e-3 / n.mid, (via ? 0.9e-9 : 1.6e-9) / n.mid));
        if (n.hf) br.push(zcap(w, 100e-9 * n.hf, 80e-3 / n.hf, (via ? 0.8e-9 : 1.5e-9) / n.hf));
        if (plane) br.push(zcap(w, 10e-9, 1e-3, 5e-12));
        br.forEach(function (z) { var m = z[0] * z[0] + z[1] * z[1]; yr += z[0] / m; yi -= z[1] / m; });
        var m = yr * yr + yi * yi; return Math.sqrt((yr / m) * (yr / m) + (yi / m) * (yi / m));
      }
      function paint() {
        var d = "", bad = "", zmax = 0, fmax = 0, inBad = false;
        for (var i = 0; i <= 500; i++) {
          var lf = F0 + i / 100, z = zof(Math.pow(10, lf)), lz = Math.max(Z0, Math.min(Z1, Math.log10(z)));
          d += (i ? "L" : "M") + X(lf).toFixed(1) + "," + Y(lz).toFixed(1);
          if (lf <= 7.7 && z > zmax) { zmax = z; fmax = Math.pow(10, lf); }
          if (lf <= 7.7 && z > tgt) { bad += (inBad ? "L" : "M") + X(lf).toFixed(1) + "," + Y(lz).toFixed(1); inBad = true; } else inBad = false;
        }
        root.querySelector("[data-pzz]").setAttribute("d", d);
        var pk = root.querySelector("[data-pzpkg]"); pk.setAttribute("x", X(7.7)); pk.setAttribute("width", X(8) - X(7.7));
        root.querySelector("[data-pzbad]").setAttribute("d", bad);
        var t = root.querySelector("[data-pzt]"), yt = Y(Math.log10(tgt));
        t.setAttribute("x1", 70); t.setAttribute("x2", 790); t.setAttribute("y1", yt); t.setAttribute("y2", yt);
        var tl = root.querySelector("[data-pztl]"); tl.setAttribute("y", yt - 6); tl.textContent = "Z_target " + num(tgt * 1000, 0) + " mΩ";
        var fs = fmax >= 1e6 ? num(fmax / 1e6, 1) + " MHz" : num(fmax / 1e3, 0) + " kHz";
        root.querySelector("[data-pzread]").textContent = "max |Z| = " + (zmax < 1 ? num(zmax * 1000, 1) + " mΩ" : num(zmax, 2) + " Ω") + " @ " + fs;
        root.querySelector("[data-pznote]").textContent = zmax <= tgt ? D.pass : D.fail.replace("{f}", fs);
        Object.keys(n).forEach(function (k) { root.querySelector('[data-pzv="' + k + '"]').textContent = "× " + n[k]; });
        root.querySelector("[data-pztv]").textContent = num(tgt * 1000, 0) + " mΩ";
      }
      root.querySelectorAll("[data-pzn]").forEach(function (s) { s.addEventListener("input", function () { n[s.dataset.pzn] = +s.value; paint(); }); });
      root.querySelector("[data-pzplane]").addEventListener("change", function (e) { plane = e.target.checked; paint(); });
      root.querySelector("[data-pzvia]").addEventListener("change", function (e) { via = e.target.checked; paint(); });
      root.querySelector("[data-pztg]").addEventListener("input", function (e) { tgt = +e.target.value / 1000; paint(); });
      paint();
    },
    "smith-chart": function (root) {
      var R = 10, X = 0, f = 435e6, Z0 = 50, CX = 215, CY = 215, RAD = 190, D = root.dataset;
      var dec = (document.documentElement.lang || "en").slice(0, 2) === "de" ? "," : ".";
      function num(x, d) { return (x < 0 ? "−" : "") + Math.abs(x).toFixed(d).replace(".", dec); }
      function gam(r, x) { var dr = (r + 1) * (r + 1) + x * x; return [((r * r - 1) + x * x) / dr, (2 * x) / dr]; }   // z = r + jx normalized
      function P(g) { return [CX + g[0] * RAD, CY - g[1] * RAD]; }
      var g = root.querySelector("[data-smgrid]");
      [0.2, 0.5, 1, 2, 5].forEach(function (r) {                               // constant-R circles
        el("circle", { cx: CX + r / (1 + r) * RAD, cy: CY, r: RAD / (1 + r), class: r === 1 ? "sm-g1" : "sm-g" }, g);
      });
      [0.2, 0.5, 1, 2, 5].forEach(function (x) {                               // constant-X arcs
        [x, -x].forEach(function (xx) { el("circle", { cx: CX + RAD, cy: CY - RAD / xx, r: Math.abs(RAD / xx), class: "sm-g" }, g); });
      });
      // labels on the real axis
      [0.2, 0.5, 1, 2, 5].forEach(function (r) { var q = P(gam(r, 0)); el("text", { x: q[0] + 3, y: q[1] - 4, class: "sm-lab" }, g).textContent = Math.round(r * Z0); });
      function path(pts) { return pts.map(function (z, i) { var q = P(gam(z[0], z[1])); return (i ? "L" : "M") + q[0].toFixed(1) + "," + q[1].toFixed(1); }).join(""); }
      function elem(isSeries, val) {                                            // val: normalized X (series) or B (shunt)
        var w = 2 * Math.PI * f;
        if (Math.abs(val) < 1e-6) return null;
        if (isSeries) return val > 0 ? [D.ind, val * Z0 / w * 1e9, "nH"] : [D.cap, 1 / (w * -val * Z0) * 1e12, "pF"];
        return val > 0 ? [D.cap, val / (Z0 * w) * 1e12, "pF"] : [D.ind, Z0 / (w * -val) * 1e9, "nH"];
      }
      function fmtEl(kind, e) { return e ? kind + ": " + e[0] + " " + num(e[1], e[1] < 10 ? 2 : 1) + " " + e[2] : kind + ": " + D.none; }
      function paint() {
        var r = R / Z0, x = X / Z0, G = gam(r, x), m = Math.hypot(G[0], G[1]), ang = Math.atan2(G[1], G[0]) * 180 / Math.PI;
        var q = P(G), pt = root.querySelector("[data-smpt]"); pt.setAttribute("cx", q[0]); pt.setAttribute("cy", q[1]);
        root.querySelector("[data-smz]").textContent = num(R, 0) + (X < 0 ? " − j" : " + j") + num(Math.abs(X), 0) + " Ω";
        root.querySelector("[data-smg]").textContent = num(m, 3) + " ∠ " + num(ang, 0) + "°";
        root.querySelector("[data-smv]").textContent = m > 0.999 ? "∞" : num((1 + m) / (1 - m), 2);
        root.querySelector("[data-smrl]").textContent = m < 1e-4 ? "∞" : num(-20 * Math.log10(m), 1) + " dB";
        root.querySelector("[data-smml]").textContent = num(-10 * Math.log10(1 - m * m), 2) + " dB";
        var p1 = [], p2 = [], s1, s2, N = 60;
        if (m < 0.005) { s1 = s2 = null; root.querySelector("[data-sms1]").textContent = D.matched; root.querySelector("[data-sms2]").textContent = ""; }
        else if (r <= 1) {                                                      // series first, then shunt
          var xt = Math.sqrt(r - r * r);
          for (var i = 0; i <= N; i++) p1.push([r, x + (xt - x) * i / N]);
          var y1r = r / (r * r + xt * xt), y1i = -xt / (r * r + xt * xt);       // admittance after the series element (g = 1)
          for (var i = 0; i <= N; i++) { var b = y1i * (1 - i / N), d = 1 + b * b; p2.push([1 / d, -b / d]); }
          s1 = fmtEl(D.ser, elem(true, xt - x)); s2 = fmtEl(D.sh, elem(false, -y1i));
        } else {                                                                // shunt first, then series
          var yd = r * r + x * x, gl = r / yd, bl = -x / yd, bp = Math.sqrt(gl - gl * gl);
          for (var i = 0; i <= N; i++) { var b = bl + (bp - bl) * i / N, d = gl * gl + b * b; p1.push([gl / d, -b / d]); }
          var dd = gl * gl + bp * bp, xp = -bp / dd;
          for (var i = 0; i <= N; i++) p2.push([1, xp * (1 - i / N)]);
          s1 = fmtEl(D.sh, elem(false, bp - bl)); s2 = fmtEl(D.ser, elem(true, -xp));
        }
        root.querySelector("[data-smpath1]").setAttribute("d", p1.length ? path(p1) : "");
        root.querySelector("[data-smpath2]").setAttribute("d", p2.length ? path(p2) : "");
        if (s1) { root.querySelector("[data-sms1]").textContent = "1. " + s1; root.querySelector("[data-sms2]").textContent = "2. " + s2; }
        root.querySelector("[data-smrv]").textContent = R + " Ω";
        root.querySelector("[data-smxv]").textContent = (X < 0 ? "−" : "+") + Math.abs(X) + " Ω";
        root.querySelector("[data-smfv]").textContent = f >= 1e9 ? num(f / 1e9, 2) + " GHz" : num(f / 1e6, 0) + " MHz";
        root.querySelector("[data-smnote]").textContent = D.note;
      }
      root.querySelector("[data-smr]").addEventListener("input", function (e) { R = +e.target.value; paint(); });
      root.querySelector("[data-smx]").addEventListener("input", function (e) { X = +e.target.value; paint(); });
      root.querySelector("[data-smf]").addEventListener("input", function (e) { f = +e.target.value * 1e6; paint(); });
      paint();
    },
    "link-budget": function (root) {
      var fr = 435e6, d = 1500, pt = 30, gt = 2, gr = 14, lrb = 4, MISC = 4, D = root.dataset;
      var dec = (document.documentElement.lang || "en").slice(0, 2) === "de" ? "," : ".";
      function num(x, k) { return (x < 0 ? "−" : "") + Math.abs(x).toFixed(k).replace(".", dec); }
      var TOP = 60, BOT = -160;
      function Y(v) { return 20 + (TOP - v) / (TOP - BOT) * 260; }
      var g = root.querySelector("[data-lbgrid]");
      for (var v = 40; v >= -160; v -= 40) { el("line", { x1: 60, x2: 520, y1: Y(v), y2: Y(v), class: "plot-grid" }, g); el("text", { x: 54, y: Y(v) + 4, class: "plot-tick", "text-anchor": "end" }, g).textContent = v + " dBm"; }
      function paint() {
        var fspl = 20 * Math.log10(d * 1e3) + 20 * Math.log10(fr) - 147.55, pr = pt + gt - fspl - MISC + gr;
        var n0 = -198.6 + 10 * Math.log10(500), rb = Math.pow(10, lrb), eb = pr - n0 - 10 * Math.log10(rb), mg = eb - 10;
        var steps = [[D.lpt, pt], [D.lgt, gt], [D.lfs, -fspl], [D.lmisc, -MISC], [D.lgr, gr]], lvl = 0, x = 70, w = 62, bars = root.querySelector("[data-lbbars]");
        bars.innerHTML = "";
        steps.forEach(function (s, i) {
          var a = lvl, b = lvl + s[1]; lvl = b;
          el("rect", { x: x, y: Math.min(Y(a), Y(b)), width: w, height: Math.max(1, Math.abs(Y(a) - Y(b))), class: s[1] >= 0 ? "lb-up" : "lb-dn" }, bars);
          el("text", { x: x + w / 2, y: 296, class: "plot-tick", "text-anchor": "middle" }, bars).textContent = s[0];
          el("text", { x: x + w / 2, y: Math.min(Y(a), Y(b)) - 4, class: "plot-tick", "text-anchor": "middle" }, bars).textContent = (s[1] >= 0 ? "+" : "") + num(s[1], 1);
          x += w + 12;
        });
        el("rect", { x: x, y: Y(pr), width: w, height: 3, class: "lb-pr" }, bars);
        el("text", { x: x + w / 2, y: 296, class: "plot-tick", "text-anchor": "middle" }, bars).textContent = D.lpr;
        el("text", { x: x + w / 2, y: Y(pr) - 6, class: "plot-tick", "text-anchor": "middle" }, bars).textContent = num(pr, 1);
        root.querySelector("[data-lbfs]").textContent = num(fspl, 1) + " dB";
        root.querySelector("[data-lbpr]").textContent = num(pr, 1) + " dBm";
        root.querySelector("[data-lbeb]").textContent = num(eb, 1) + " dB";
        var me = root.querySelector("[data-lbm]"); me.textContent = (mg >= 0 ? "+" : "") + num(mg, 1) + " dB"; me.setAttribute("class", mg < 0 ? "ov uf-badtxt" : "ov");
        root.querySelector("[data-lbdv]").textContent = d + " km";
        root.querySelector("[data-lbptv]").textContent = pt + " dBm (" + (Math.pow(10, pt / 10) >= 1000 ? num(Math.pow(10, pt / 10) / 1000, 1) + " W" : num(Math.pow(10, pt / 10), 0) + " mW") + ")";
        root.querySelector("[data-lbgtv]").textContent = num(gt, 1) + " dBi";
        root.querySelector("[data-lbgrv]").textContent = num(gr, 1) + " dBi";
        root.querySelector("[data-lbrbv]").textContent = rb >= 1e6 ? num(rb / 1e6, rb < 1e7 ? 1 : 0) + " Mbit/s" : num(rb / 1e3, rb < 1e4 ? 1 : 0) + " kbit/s";
        root.querySelector("[data-lbnote]").textContent = mg >= 3 ? D.ok : mg >= 0 ? D.thin : D.bad;
        root.querySelectorAll("[data-lbbands] [data-v]").forEach(function (b) { b.classList.toggle("secundario", +b.dataset.v !== fr); });
      }
      [["[data-lbd]", function (v) { d = v; }], ["[data-lbpt]", function (v) { pt = v; }], ["[data-lbgt]", function (v) { gt = v; }], ["[data-lbgr]", function (v) { gr = v; }], ["[data-lbrb]", function (v) { lrb = v; }]].forEach(function (q) {
        root.querySelector(q[0]).addEventListener("input", function (e) { q[1](+e.target.value); paint(); });
      });
      root.querySelectorAll("[data-lbbands] [data-v]").forEach(function (b) { b.addEventListener("click", function () { fr = +b.dataset.v; paint(); }); });
      paint();
    },
    "eye-diagram": function (root) {
      var P = { loss: 22.7, ffe: 0, ctle: 0, dfe: 0, pam4: 0, noise: 2, jit: 1 }, D = root.dataset, N = 32, M = 4096, dt = 40 / N, A = 400, Q = 7.03;
      var dec = (document.documentElement.lang || "en").slice(0, 2) === "de" ? "," : ".";
      function num(x, d) { return (x < 0 ? "−" : "") + Math.abs(x).toFixed(d).replace(".", dec); }
      function fft(re, im, inv) {
        var n = re.length, i, j, k, l;
        for (i = 1, j = 0; i < n; i++) { var bit = n >> 1; for (; j & bit; bit >>= 1) j ^= bit; j ^= bit; if (i < j) { var t = re[i]; re[i] = re[j]; re[j] = t; t = im[i]; im[i] = im[j]; im[j] = t; } }
        for (l = 2; l <= n; l <<= 1) {
          var ang = (inv ? 2 : -2) * Math.PI / l, wr = Math.cos(ang), wi = Math.sin(ang), hl = l / 2;
          for (i = 0; i < n; i += l) {
            var cr = 1, ci = 0;
            for (k = 0; k < hl; k++) {
              var u = i + k + hl, ar = re[u] * cr - im[u] * ci, ai = re[u] * ci + im[u] * cr;
              re[u] = re[i + k] - ar; im[u] = im[i + k] - ai; re[i + k] += ar; im[i + k] += ai;
              var t2 = cr * wr - ci * wi; ci = cr * wi + ci * wr; cr = t2;
            }
          }
        }
        if (inv) for (i = 0; i < n; i++) { re[i] /= n; im[i] /= n; }
      }
      function rnd(seed) { var s = seed; return function () { s = (s * 1103515245 + 12345) & 0x7fffffff; return s / 0x7fffffff; }; }
      function gauss(r) { var u = Math.max(1e-9, r()), v = r(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
      function compute() {
        // the transmitted unit pulse: one UI with linear edges, through channel and CTLE in the frequency domain
        var re = new Float64Array(M), im = new Float64Array(M), t0 = 64, rs = N / 4, i;   // 10 ps edges, 30 ps flat top, like the labs
        for (i = 0; i < M; i++) re[i] = Math.min(Math.min(1, Math.max(0, (i - t0) / rs)), Math.min(1, Math.max(0, (t0 + N + rs - i) / rs)));
        fft(re, im, false);
        var ks = P.loss / 7.578, fz = 1.206, fp1 = fz * Math.pow(10, P.ctle / 20), fp2 = 30;   // the seg and ctle models of the labs
        for (i = 0; i < M; i++) {
          var f = (i <= M / 2 ? i : i - M) / (M * dt) * 1000;                                  // GHz
          var lm = ks * 0.5 * Math.log((1 + Math.pow(f / 0.7234, 2)) / ((1 + Math.pow(f / 0.5930, 2)) * (1 + Math.pow(f / 7.4026, 2))));
          var lp = ks * (Math.atan(f / 0.7234) - Math.atan(f / 0.5930) - Math.atan(f / 7.4026));
          if (P.ctle > 0) {
            lm += 0.5 * Math.log((1 + Math.pow(f / fz, 2)) / ((1 + Math.pow(f / fp1, 2)) * (1 + Math.pow(f / fp2, 2)))) - P.ctle / 20 * Math.LN10;
            lp += Math.atan(f / fz) - Math.atan(f / fp1) - Math.atan(f / fp2);
          }
          var g = Math.exp(lm), hr = g * Math.cos(lp), hi = g * Math.sin(lp), xr = re[i], xi = im[i];
          re[i] = xr * hr - xi * hi; im[i] = xr * hi + xi * hr;
        }
        fft(re, im, true);
        var r = Math.pow(10, -P.ffe / 20), c1 = -(1 - r) / 2, c0 = 1 + c1, p = new Float64Array(M);   // TX FFE: de-emphasis
        for (i = 0; i < M; i++) p[i] = c0 * re[i] + (i >= N ? c1 * re[i - N] : 0);
        var pk = 0; for (i = 1; i < M / 2; i++) if (p[i] > p[pk]) pk = i;
        var h = {}; for (var k = -2; k <= 12; k++) h[k] = p[pk + k * N] || 0;
        var S = 420, sr = 0x7f, sym = [], lv = P.pam4 ? [-1, -1 / 3, 1 / 3, 1] : [-1, 1];   // PRBS7, x^7 + x^6 + 1
        function bit() { var nb = ((sr >> 6) ^ (sr >> 5)) & 1; sr = ((sr << 1) | nb) & 0x7f; return nb; }
        for (var n = 0; n < S; n++) sym.push(P.pam4 ? [0, 1, 3, 2][bit() * 2 + bit()] : bit());     // PAM4 with Gray coding
        var x = sym.map(function (v) { return lv[v] * A; }), L = S * N + 2 * N, y = new Float64Array(L), PL = Math.min(M / 2, pk + 14 * N);
        for (n = 0; n < S; n++) { var o = n * N - pk; for (i = Math.max(0, -o); i < PL; i++) { var q = o + i; if (q >= L) break; y[q] += x[n] * p[i]; } }
        function at(q) {                                    // the signal after the DFE: earlier decisions times h1, h2, ... subtracted
          var m = Math.round(q / N), v = y[q];
          for (var kk = 1; kk <= P.dfe; kk++) if (m - kk >= 0) v -= h[kk] * x[m - kk];
          return v;
        }
        var n0 = 24, n1 = S - 16, nl = lv.length;
        function eyeAt(phi) {
          var hi = [], lo = [], j;
          for (j = 0; j < nl; j++) { hi[j] = -1e9; lo[j] = 1e9; }
          for (var nn = n0; nn < n1; nn++) { var v = at(nn * N + phi); if (v > hi[sym[nn]]) hi[sym[nn]] = v; if (v < lo[sym[nn]]) lo[sym[nn]] = v; }
          var e = 1e9, th = []; for (j = 0; j + 1 < nl; j++) { e = Math.min(e, lo[j + 1] - hi[j]); th.push((lo[j + 1] + hi[j]) / 2); }
          return { e: e, th: th };
        }
        var e0 = eyeAt(0), open = 0;
        for (var phi = -N / 2; phi < N / 2; phi++) if (eyeAt(phi).e - 2 * Q * P.noise > 0) open++;
        return { h: h, eh: e0.e - 2 * Q * P.noise, th: e0.th, ew: Math.max(0, open / N * 100 - 2 * Q * P.jit), at: at, n0: n0, n1: n1 };
      }
      function X(phi) { return 60 + (phi + N) / (2 * N) * 460; }
      function paint() {
        var R = compute(), tr = root.querySelector("[data-edtr]"), gr = root.querySelector("[data-edgrid]"), th = root.querySelector("[data-edth]");
        var rn = rnd(7), ymax = 1, traces = [], n, phi;
        for (n = R.n0; n < R.n1; n++) {
          var js = gauss(rn) * P.jit / 100 * N, pts = [];
          for (phi = -N; phi <= N; phi += 2) { var v = R.at(n * N + phi) + gauss(rn) * P.noise; pts.push([phi + js, v]); if (Math.abs(v) > ymax) ymax = Math.abs(v); }
          traces.push(pts);
        }
        var step = ymax > 300 ? 200 : ymax > 150 ? 100 : ymax > 60 ? 50 : ymax > 30 ? 20 : 10, top = Math.ceil(ymax * 1.08 / step) * step;
        function Y(v) { return 150 - v / top * 130; }
        gr.innerHTML = ""; tr.innerHTML = ""; th.innerHTML = "";
        for (var v = -top; v <= top + 1e-9; v += step) {
          el("line", { x1: 60, x2: 520, y1: Y(v), y2: Y(v), class: "plot-grid" }, gr);
          el("text", { x: 54, y: Y(v) + 4, class: "plot-tick", "text-anchor": "end" }, gr).textContent = num(v, 0) + " mV";
        }
        [-40, -20, 0, 20, 40].forEach(function (t, i) {
          el("line", { x1: X(t / 40 * N), x2: X(t / 40 * N), y1: 20, y2: 280, class: "plot-grid" }, gr);
          el("text", { x: X(t / 40 * N), y: 296, class: "plot-tick", "text-anchor": i === 0 ? "start" : i === 4 ? "end" : "middle" }, gr).textContent = num(t, 0) + " ps";
        });
        traces.forEach(function (pts) {
          el("path", { d: pts.map(function (q, i) { return (i ? "L" : "M") + X(q[0]).toFixed(1) + "," + Y(q[1]).toFixed(1); }).join(""), class: "ed-tr" }, tr);
        });
        R.th.forEach(function (t) { el("line", { x1: 60, x2: 520, y1: Y(t), y2: Y(t), class: "ed-th" }, th); });
        root.querySelector("[data-edrate]").textContent = P.pam4 ? "50 Gb/s PAM4" : "25 Gb/s NRZ";
        var eh = root.querySelector("[data-edeh]"), ew = root.querySelector("[data-edew]");
        eh.textContent = R.eh > 0 ? num(R.eh, 0) + " mV" : D.shut; eh.setAttribute("class", R.eh > 0 ? "ov" : "ov uf-badtxt");
        var wv = R.eh > 0 ? R.ew : 0;
        ew.textContent = wv > 0 ? num(wv, 0) + " % UI" : D.shut; ew.setAttribute("class", wv > 0 ? "ov" : "ov uf-badtxt");
        root.querySelector("[data-edcur]").textContent = "h₋₁ " + num(2 * A * R.h[-1], 0) + " · h₀ " + num(2 * A * R.h[0], 0) + " · h₁ " + num(2 * A * R.h[1], 0) + " mV";
        root.querySelector("[data-ednote]").textContent = R.eh <= 0 || wv <= 0 ? D.closed : R.eh < 20 || wv < 25 ? D.thin : D.open;
        root.querySelector("[data-edlossv]").textContent = num(P.loss, 1) + " dB";
        root.querySelector("[data-edffev]").textContent = num(P.ffe, 1) + " dB";
        root.querySelector("[data-edctlev]").textContent = num(P.ctle, 1) + " dB";
        root.querySelector("[data-eddfev]").textContent = P.dfe;
        root.querySelector("[data-ednoisev]").textContent = num(P.noise, 1) + " mV";
        root.querySelector("[data-edjitv]").textContent = num(P.jit, 1) + " % UI";
        root.querySelectorAll("[data-edmode] [data-v]").forEach(function (b) { b.classList.toggle("secundario", +b.dataset.v !== P.pam4); });
      }
      ["loss", "ffe", "ctle", "dfe", "noise", "jit"].forEach(function (k) {
        root.querySelector("[data-ed" + k + "]").addEventListener("input", function (e) { P[k] = +e.target.value; paint(); });
      });
      root.querySelectorAll("[data-edmode] [data-v]").forEach(function (b) { b.addEventListener("click", function () { P.pam4 = +b.dataset.v; paint(); }); });
      paint();
    },
    "bathtub": function (root) {
      var rj = 15, dj = 200, fec = 0, D = root.dataset, RHO = 1;
      var FEC = [[1e-12, 0], [2.2e-5, 528 / 514 - 1], [2.3e-4, 544 / 514 - 1]];      // raw BER needed for 1e-12 (no FEC) or 1e-15 after FEC
      var dec = (document.documentElement.lang || "en").slice(0, 2) === "de" ? "," : ".";
      function num(x, d) { return (x < 0 ? "−" : "") + Math.abs(x).toFixed(d).replace(".", dec); }
      function erfc(x) {                                       // Numerical Recipes erfcc, relative error < 1.2e-7
        var z = Math.abs(x), t = 1 / (1 + 0.5 * z);
        var r = t * Math.exp(-z * z - 1.26551223 + t * (1.00002368 + t * (0.37409196 + t * (0.09678418 + t * (-0.18628806 + t * (0.27886807 + t * (-1.13520398 + t * (1.48851587 + t * (-0.82215223 + t * 0.17087277)))))))));
        return x >= 0 ? r : 2 - r;
      }
      function erfcinv(y) { var lo = 0, hi = 10; for (var i = 0; i < 80; i++) { var m = (lo + hi) / 2; if (erfc(m) > y) lo = m; else hi = m; } return lo; }
      function sci(b) { var e = Math.floor(Math.log10(b)), m = b / Math.pow(10, e); return (Math.abs(m - 1) < 0.05 ? "" : num(m, 1) + " × ") + "10" + String(e).replace("-", "⁻").replace(/\d/g, function (c) { return "⁰¹²³⁴⁵⁶⁷⁸⁹"[c]; }); }
      function X(u) { return 60 + u * 460; } function Y(lb) { return 20 + (-lb) / 16 * 260; }
      var g = root.querySelector("[data-bhgrid]");
      for (var e = 0; e <= 16; e += 4) {
        el("line", { x1: 60, x2: 520, y1: Y(-e), y2: Y(-e), class: "plot-grid" }, g);
        el("text", { x: 54, y: Y(-e) + 4, class: "plot-tick", "text-anchor": "end" }, g).textContent = e ? sci(Math.pow(10, -e)) : "1";
      }
      [0, 0.25, 0.5, 0.75, 1].forEach(function (u, i) {
        el("line", { x1: X(u), x2: X(u), y1: 20, y2: 280, class: "plot-grid" }, g);
        el("text", { x: X(u), y: 296, class: "plot-tick", "text-anchor": i === 0 ? "start" : i === 4 ? "end" : "middle" }, g).textContent = num(u, 2) + " UI";
      });
      function paint() {
        var s = rj / 1000, d = dj / 1000, pth = "";
        for (var i = 0; i <= 400; i++) {
          var u = i / 400, b = s > 0 ? RHO / 2 * (erfc((u - d / 2) / (Math.SQRT2 * s)) + erfc((1 - u - d / 2) / (Math.SQRT2 * s))) : ((u < d / 2 || u > 1 - d / 2) ? 0.5 : 0);
          var lb = Math.max(-16, Math.min(0, Math.log10(Math.min(0.5, Math.max(1e-30, b)))));
          pth += (i ? "L" : "M") + X(u).toFixed(1) + "," + Y(lb).toFixed(1);
        }
        root.querySelector("[data-bhc]").setAttribute("d", pth);
        var tgt = FEC[fec][0], q = Math.SQRT2 * erfcinv(2 * tgt / RHO), tj = d + 2 * q * s, op = 1 - tj;
        var t = root.querySelector("[data-bht]"), yt = Y(Math.log10(tgt));
        t.setAttribute("x1", 60); t.setAttribute("x2", 520); t.setAttribute("y1", yt); t.setAttribute("y2", yt);
        var ey = root.querySelector("[data-bheye]");
        if (op > 0) { ey.setAttribute("x1", X(tj / 2)); ey.setAttribute("x2", X(1 - tj / 2)); ey.setAttribute("y1", yt); ey.setAttribute("y2", yt); ey.style.display = ""; } else ey.style.display = "none";
        root.querySelector("[data-bhreq]").textContent = sci(tgt);
        var o = root.querySelector("[data-bhopen]"); o.textContent = op > 0 ? num(op * 100, 0) + " % UI" : D.none; o.setAttribute("class", op > 0 ? "ov" : "ov uf-badtxt");
        root.querySelector("[data-bhtj]").textContent = num(tj * 1000, 0) + " mUI";
        root.querySelector("[data-bhoh]").textContent = fec ? "+" + num(FEC[fec][1] * 100, 1) + " %" : "0 %";
        root.querySelector("[data-bhinfo]").textContent = "TJ = DJ + 2 · " + num(q, 2) + " · RJ";
        root.querySelector("[data-bhrjv]").textContent = num(rj, 1) + " mUI";
        root.querySelector("[data-bhdjv]").textContent = dj + " mUI";
        root.querySelector("[data-bhnote]").textContent = op >= 0.2 ? D.ok : D.bad;
        root.querySelectorAll("[data-bhfec] [data-v]").forEach(function (b) { b.classList.toggle("secundario", +b.dataset.v !== fec); });
      }
      root.querySelector("[data-bhrj]").addEventListener("input", function (e) { rj = +e.target.value; paint(); });
      root.querySelector("[data-bhdj]").addEventListener("input", function (e) { dj = +e.target.value; paint(); });
      root.querySelectorAll("[data-bhfec] [data-v]").forEach(function (b) { b.addEventListener("click", function () { fec = +b.dataset.v; paint(); }); });
      paint();
    },
    "seu-scrub": function (root) {
      var W = 32, NB = 22, ND = 16, D = root.dataset, mode = 1, lr = 1, mbu = 10, ls = 2.38, hour = 0, timer = null;
      var dec = (document.documentElement.lang || "en").slice(0, 2) === "de" ? "," : ".";
      function num(x, d) { return x.toFixed(d).replace(".", dec); }
      var g = root.querySelector("[data-scgrid]"), cells = [], st, cnt;
      for (var w = 0; w < W; w++) { cells.push([]); for (var b = 0; b < NB; b++) cells[w].push(el("rect", { x: 20 + b * 23 + (b >= ND ? 6 : 0), y: 20 + w * 8.5, width: 21, height: 7, rx: 1.5, class: b >= ND ? "sc-c sc-ck" : "sc-c" }, g)); }
      function reset() { st = []; for (var w = 0; w < W; w++) { st.push([]); for (var b = 0; b < NB; b++) st[w].push(0); } cnt = { hits: 0, fixed: 0, lost: 0 }; hour = 0; draw(); }
      function poisson(m) { var L = Math.exp(-m), k = 0, p = 1; do { k++; p *= Math.random(); } while (p > L); return k - 1; }
      function flip(w, b) {                                          // 0 ok, 1 flipped, 2 lost (uncorrectable or silent)
        if (b >= NB) return;
        cnt.hits++;
        if (mode === 0) { if (st[w][b] !== 2) { st[w][b] = 2; cnt.lost++; } return; }
        if (st[w][b] === 2) return;
        st[w][b] = 1;
        var n = 0; for (var k = 0; k < NB; k++) if (st[w][k] === 1) n++;
        if (n >= 2) { for (var k2 = 0; k2 < NB; k2++) if (st[w][k2] === 1) st[w][k2] = 2; cnt.lost++; }   // SECDED detects, cannot correct
      }
      function scrub() {
        if (mode === 0) return;                                      // without a code there is nothing to check against
        for (var w = 0; w < W; w++) for (var b = 0; b < NB; b++) {
          if (st[w][b] === 1) { cnt.fixed++; st[w][b] = 0; }
          else if (st[w][b] === 2) st[w][b] = 0;                     // the word was reported and reloaded by software
        }
      }
      function tick() {
        var n = poisson(Math.pow(10, lr) / 24);
        for (var i = 0; i < n; i++) {
          var w = Math.floor(Math.random() * W), b = Math.floor(Math.random() * NB);
          if (Math.random() < mbu / 100) {                          // two neighbouring cells hit by one ion
            if (mode === 2) { flip(w, b); flip((w + 1) % W, b); }     // interleaved: the neighbour belongs to another word
            else { flip(w, b); flip(w, b + 1 < NB ? b + 1 : b - 1); }
          } else flip(w, b);
        }
        hour++;
        var T = Math.max(1, Math.round(Math.pow(10, ls)));
        if (hour % T === 0) scrub();
        if (hour >= 24 * 3650) { clearInterval(timer); timer = null; }
        draw();
      }
      function fmtT(h) { return h < 48 ? num(h, 0) + " " + (h === 1 ? D.hour : D.hours) : num(h / 24, h < 240 ? 1 : 0) + " " + D.days; }
      function expected() {                                          // per year, independent random hits
        var lam = Math.pow(10, lr) * 365, m = mbu / 100, Ty = Math.max(1, Math.round(Math.pow(10, ls))) / 8760;
        if (mode === 0) return lam * (1 + m);
        var ls1 = mode === 2 ? lam * (1 + m) : lam * (1 - m), x = ls1 * Ty / W;
        var dbl = W / Ty * (1 - Math.exp(-x) * (1 + x));
        return dbl + (mode === 2 ? 0 : lam * m);
      }
      function draw() {
        for (var w = 0; w < W; w++) for (var b = 0; b < NB; b++) cells[w][b].setAttribute("class", (b >= ND ? "sc-c sc-ck" : "sc-c") + (st[w][b] === 1 ? " sc-f" : st[w][b] === 2 ? " sc-l" : ""));
        var dd = Math.floor(hour / 24); root.querySelector("[data-sctime]").textContent = dd + " " + (dd === 1 ? D.day : D.days);
        root.querySelector("[data-schits]").textContent = cnt.hits;
        root.querySelector("[data-scfixed]").textContent = mode ? cnt.fixed : "—";
        var lo = root.querySelector("[data-sclost]"); lo.textContent = cnt.lost; lo.setAttribute("class", cnt.lost ? "ov uf-badtxt" : "ov");
        var e = expected();
        root.querySelector("[data-scyear]").textContent = e >= 10 ? num(e, 0) : e >= 0.01 ? num(e, 2) : e > 0 ? e.toExponential(1).replace(".", dec) : "0";
        root.querySelector("[data-scratev]").textContent = num(Math.pow(10, lr), Math.pow(10, lr) < 10 ? 1 : 0) + " / " + D.day;
        root.querySelector("[data-scmbuv]").textContent = mbu + " %";
        root.querySelector("[data-scscrubv]").textContent = mode ? fmtT(Math.max(1, Math.round(Math.pow(10, ls)))) : D.none;
        root.querySelector("[data-scnote]").textContent = e < 0.1 ? D.ok : D.bad;
        root.querySelectorAll("[data-scmode] [data-v]").forEach(function (bt) { bt.classList.toggle("secundario", +bt.dataset.v !== mode); });
      }
      function start() { if (!timer) timer = setInterval(tick, 50); }
      root.querySelectorAll("[data-scmode] [data-v]").forEach(function (bt) { bt.addEventListener("click", function () { mode = +bt.dataset.v; reset(); start(); }); });
      root.querySelector("[data-screset]").addEventListener("click", function () { reset(); start(); });
      root.querySelector("[data-scrate]").addEventListener("input", function (e) { lr = +e.target.value; draw(); });
      root.querySelector("[data-scmbu]").addEventListener("input", function (e) { mbu = +e.target.value; draw(); });
      root.querySelector("[data-scscrub]").addEventListener("input", function (e) { ls = +e.target.value; draw(); });
      reset(); start();
    },
    "vacuum-thermal": function (root) {
      var P = 2, rest = 6, vias = 9, planes = 2, base = 50, eps = 0.8, D = root.dataset, LIM = 110, SIG = 5.67e-8, A = 0.02;
      var dec = (document.documentElement.lang || "en").slice(0, 2) === "de" ? "," : ".";
      function num(x, d) { return (x < 0 ? "−" : "") + Math.abs(x).toFixed(d).replace(".", dec); }
      var T0 = -20, T1 = 180, XS = [120, 240, 360, 470];
      function Y(t) { return 280 - (Math.max(T0, Math.min(T1, t)) - T0) / (T1 - T0) * 260; }
      var g = root.querySelector("[data-thgrid]");
      for (var t = -20; t <= 180; t += 40) { el("line", { x1: 70, x2: 510, y1: Y(t), y2: Y(t), class: "plot-grid" }, g); el("text", { x: 64, y: Y(t) + 4, class: "plot-tick", "text-anchor": "end" }, g).textContent = t + " °C"; }
      [0, 1, 2, 3].forEach(function (i) { el("text", { x: XS[i], y: 296, class: "plot-tick", "text-anchor": "middle" }, g).textContent = root.dataset["n" + i]; });
      function solve(air) {
        var Rth = 1 / (1 / 213 + vias / 174), Rcond = 36.6 / planes + 1.5, Rconv = 2, Tb0 = base + 273.15, Q = P + rest, lo = 0, hi = 400;
        for (var i = 0; i < 60; i++) {
          var x = (lo + hi) / 2, Tb = Tb0 + x;
          var q = x / Rcond + eps * SIG * A * (Math.pow(Tb, 4) - Math.pow(Tb0, 4)) + (air ? x / Rconv : 0);
          if (q > Q) hi = x; else lo = x;
        }
        var tb = base + lo, tc = tb + P * Rth, tj = tc + P * 3;
        return { t: [base, tb, tc, tj], rth: (tj - base) / P };
      }
      function line(sel, ptsSel, r, cls) {
        root.querySelector(sel).setAttribute("d", r.t.map(function (t, i) { return (i ? "L" : "M") + XS[i] + "," + Y(t).toFixed(1); }).join(""));
        var pg = root.querySelector(ptsSel); pg.innerHTML = "";
        r.t.forEach(function (t, i) { el("circle", { cx: XS[i], cy: Y(t), r: 4.5, class: cls }, pg); });
      }
      function paint() {
        var v = solve(false), a = solve(true);
        line("[data-thvac]", "[data-thvacp]", v, "th-vacp"); line("[data-thair]", "[data-thairp]", a, "th-airp");
        var l = root.querySelector("[data-thlim]"); l.setAttribute("x1", 70); l.setAttribute("x2", 510); l.setAttribute("y1", Y(LIM)); l.setAttribute("y2", Y(LIM));
        var lt = root.querySelector("[data-thlimt]"); lt.setAttribute("x", 76); lt.setAttribute("y", Y(LIM) - 6);
        var tv = root.querySelector("[data-thtjv]"); tv.textContent = num(v.t[3], 0) + " °C"; tv.setAttribute("class", v.t[3] > LIM ? "ov uf-badtxt" : "ov");
        var ta = root.querySelector("[data-thtja]"); ta.textContent = num(a.t[3], 0) + " °C"; ta.setAttribute("class", a.t[3] > LIM ? "ov uf-badtxt" : "ov");
        root.querySelector("[data-thtb]").textContent = num(v.t[1], 0) + " / " + num(a.t[1], 0) + " °C";
        root.querySelector("[data-thrth]").textContent = num(1 / (1 / 213 + vias / 174), 1) + " K/W";
        root.querySelector("[data-thpv]").textContent = num(P, 1) + " W";
        root.querySelector("[data-threstv]").textContent = num(rest, 1) + " W";
        root.querySelector("[data-thviasv]").textContent = vias;
        root.querySelector("[data-thbasev]").textContent = num(base, 0) + " °C";
        root.querySelector("[data-thepsv]").textContent = num(eps, 2);
        root.querySelector("[data-thnote]").textContent = v.t[3] <= LIM ? D.ok : a.t[3] <= LIM ? D.lab : D.bad;
        root.querySelectorAll("[data-thplanes] [data-v]").forEach(function (b) { b.classList.toggle("secundario", +b.dataset.v !== planes); });
      }
      [["[data-thp]", function (x) { P = x; }], ["[data-threst]", function (x) { rest = x; }], ["[data-thvias]", function (x) { vias = x; }], ["[data-thbase]", function (x) { base = x; }], ["[data-theps]", function (x) { eps = x; }]].forEach(function (q) {
        root.querySelector(q[0]).addEventListener("input", function (e) { q[1](+e.target.value); paint(); });
      });
      root.querySelectorAll("[data-thplanes] [data-v]").forEach(function (b) { b.addEventListener("click", function () { planes = +b.dataset.v; paint(); }); });
      paint();
    },
    "pushbutton-lamp": function (root) {
      var btn = 0, prev = 0, lamp = 0, t = 0, hist = [], timer = null;
      var auto = root.querySelector("[data-auto]");
      function paint(flash) {
        var pressed = btn & (prev ^ 1);
        light(root, { btn: btn, prev: prev, nprev: prev ^ 1, pressed: pressed, lamp: lamp, clk: flash ? 1 : 0 });
        var bt = root.querySelector("[data-btntxt]"); bt.textContent = btn ? bt.dataset.v1 : bt.dataset.v0;
        root.querySelector("[data-q1]").textContent = "Q = " + prev;
        root.querySelector("[data-q2]").textContent = "Q = " + lamp;
        root.querySelectorAll("[data-ff]").forEach(function (f) { f.classList.toggle("snap", !!flash); });
        for (var i = 0; i < 16; i++) {
          var h = hist[i];
          ["b", "p", "l"].forEach(function (k, j) {
            var c = root.querySelector('[data-cell="' + k + i + '"]');
            c.classList.toggle("on", !!h && h[j] === 1); c.classList.toggle("off", !!h && h[j] === 0);
          });
        }
        root.querySelector("[data-ticks]").textContent = "tick " + t;
      }
      function tick() {
        var pressed = btn & (prev ^ 1);
        lamp ^= pressed; prev = btn; t++;              // the photo: both flip-flops at the same instant
        hist.push([btn, pressed, lamp]); if (hist.length > 16) hist.shift();
        paint(true); setTimeout(function () { paint(false); }, 220);
      }
      function toggle() { btn ^= 1; paint(false); }
      var p = root.querySelector("[data-press]");
      p.addEventListener("click", toggle);
      p.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); } });
      root.querySelector("[data-hold]").addEventListener("click", toggle);
      root.querySelector("[data-tick]").addEventListener("click", tick);
      auto.addEventListener("click", function () {
        if (timer) { clearInterval(timer); timer = null; auto.textContent = auto.dataset.play; return; }
        timer = setInterval(tick, 1000); auto.textContent = auto.dataset.stop;
      });
      paint(false);
    },
    "people-counter": function (root) {
      var n = 0, wrap = root.querySelector("[data-nolimit]"), timer = null;
      function paint(ev) {
        root.querySelector("[data-dec]").textContent = n;
        root.querySelectorAll("[data-bit]").forEach(function (e) { e.classList.toggle("on", ((n >> +e.dataset.bit) & 1) === 1); });
        root.querySelectorAll("[data-bv]").forEach(function (e) { e.textContent = (n >> +e.dataset.bv) & 1; });
        root.querySelector("[data-full]").classList.toggle("on", n >= 9);
        light(root, { enter: ev === "E" ? 1 : 0, leave: ev === "L" ? 1 : 0 });
        var w = root.querySelector("[data-walker]");
        w.textContent = ev === "E" ? "🚶➡" : ev === "L" ? "⬅🚶" : "";
        clearTimeout(timer);
        timer = setTimeout(function () { light(root, { enter: 0, leave: 0 }); w.textContent = ""; }, 600);
      }
      root.querySelectorAll("[data-ev]").forEach(function (b) {
        b.addEventListener("click", function () {
          var e = b.dataset.ev;
          if (e === "R") n = 0;
          else if (e === "E") n = wrap.checked ? (n + 1) & 15 : Math.min(n + 1, 15);
          else n = wrap.checked ? (n + 15) & 15 : Math.max(n - 1, 0);
          paint(e);
        });
      });
      paint("");
    },
    "bits-value": function (root) {
      var v = 0;
      function paint() {
        var bits = {};
        for (var b = 0; b < 8; b++) bits["b" + b] = (v >> b) & 1;
        light(root, bits);
        root.querySelectorAll("[data-bv]").forEach(function (e) { e.textContent = (v >> +e.dataset.bv) & 1; });
        root.querySelector("[data-u]").textContent = v;
        root.querySelector("[data-s]").textContent = v > 127 ? v - 256 : v;
        root.querySelector("[data-h]").textContent = ("0" + v.toString(16).toUpperCase()).slice(-2);
      }
      root.querySelectorAll("[data-bit]").forEach(function (g) {
        function flip() { v ^= 1 << +g.dataset.bit; paint(); }
        g.addEventListener("click", flip);
        g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip(); } });
      });
      root.querySelectorAll("[data-set]").forEach(function (b) { b.addEventListener("click", function () { v = +b.dataset.set; paint(); }); });
      paint();
    },
    "crossing": function (root) {
      var st = 0, timer = 0, req = 0, btn = 0, clock = null;
      var auto = root.querySelector("[data-auto]");
      var T = [5, 2, 4, 2];   // GREEN_MIN, YELLOW_T, WALK_T, CLEAR_T
      function paint() {
        root.querySelectorAll("[data-st]").forEach(function (g) { g.classList.toggle("now", +g.dataset.st === st); });
        var on = { red: st >= 2, yellow: st === 1, green: st === 0, walk: st === 2, stop: st !== 2, wait: !!(req || btn) };
        root.querySelectorAll("[data-l]").forEach(function (e) { e.classList.toggle("on", !!on[e.dataset.l]); });
        root.querySelector("[data-timer]").textContent = "timer = " + timer;
        root.querySelector("[data-req]").textContent = "request = " + (req || btn ? 1 : 0);
      }
      function tick() {
        var next = st, t = Math.min(timer + 1, 15), r = req | btn;
        if (st === 0 && r && timer >= T[0] - 1) { next = 1; t = 0; }
        else if (st === 1 && timer === T[1] - 1) { next = 2; t = 0; r = 0; }
        else if (st === 2 && timer === T[2] - 1) { next = 3; t = 0; }
        else if (st === 3 && timer === T[3] - 1) { next = 0; t = 0; }
        st = next; timer = t; req = r; btn = 0;
        paint();
      }
      root.querySelector("[data-press]").addEventListener("click", function () { btn = 1; paint(); });
      root.querySelector("[data-tick]").addEventListener("click", tick);
      auto.addEventListener("click", function () {
        if (clock) { clearInterval(clock); clock = null; auto.textContent = auto.dataset.play; return; }
        clock = setInterval(tick, 800); auto.textContent = auto.dataset.stop;
      });
      paint();
    },
    "bar-graph": function (root) {
      var nin = root.querySelector("[data-nin]"), lin = root.querySelector("[data-lin]"), bar = root.querySelector("[data-bar]");
      function paint() {
        var n = +nin.value, lv = +lin.value, h = Math.min(20, 220 / n - 4), html = "";
        for (var i = 0; i < n; i++) {
          var y = 270 - (i + 1) * (h + 4), cls = lv > i ? (i >= n - 2 ? "bg-led on hi" : "bg-led on") : "bg-led";
          html += '<rect class="' + cls + '" x="410" y="' + y + '" width="180" height="' + h + '" rx="3"></rect>' +
                  '<text class="pl-lbl" x="600" y="' + (y + h / 2 + 4) + '">leds(' + i + ')</text>';
        }
        bar.innerHTML = html;
        root.querySelector("[data-n]").textContent = n;
        root.querySelector("[data-lv]").textContent = lv;
        var cp = root.querySelector("[data-copies]"); cp.textContent = cp.dataset.fmt.replace("%d", n);
        root.querySelector("[data-clipt]").textContent = "clip = " + (lv >= n ? 1 : 0);
        root.querySelector("[data-clip]").classList.toggle("on", lv >= n);
      }
      nin.addEventListener("input", paint); lin.addEventListener("input", paint);
      paint();
    },
    "fifo-belt": function (root) {
      var mem = ["", "", "", ""], wr = 0, rd = 0, count = 0, next = 1, out = [];
      var noprot = root.querySelector("[data-noprot]");
      function place(g, i, y) { g.setAttribute("transform", "translate(" + (175 + i * 130) + "," + y + ")"); }
      function paint() {
        root.querySelectorAll("[data-val]").forEach(function (e) { e.textContent = mem[+e.dataset.val]; });
        root.querySelectorAll("[data-box]").forEach(function (b) {
          var i = +b.dataset.box, used = ((i - rd + 4) % 4) < Math.min(count, 4);
          b.classList.toggle("used", used); b.classList.toggle("front", used && i === rd);
        });
        place(root.querySelector("[data-wrp]"), wr, 86);
        place(root.querySelector("[data-rdp]"), rd, 174);
        root.querySelector("[data-count]").textContent = "count = " + count;
        root.querySelector("[data-full]").classList.toggle("on", count >= 4);
        root.querySelector("[data-empty]").classList.toggle("on", count === 0);
        root.querySelector("[data-next]").textContent = next;
        root.querySelector("[data-out]").textContent = out.length ? root.dataset.outlbl + " " + out.join(", ") : "";
      }
      root.dataset.outlbl = root.querySelector("[data-pop]").dataset.outlbl;
      root.querySelector("[data-push]").addEventListener("click", function () {
        if (count >= 4 && !noprot.checked) return;
        mem[wr] = next++; wr = (wr + 1) % 4; count++;
        if (count > 4) { count = 4; rd = wr; }     // without protection: the oldest item is lost
        paint();
      });
      root.querySelector("[data-pop]").addEventListener("click", function () {
        if (count === 0) return;
        out.push(mem[rd]); if (out.length > 10) out.shift();
        rd = (rd + 1) % 4; count--; paint();
      });
      paint();
    },
    "car-wash": function (root) {
      var st = [0, 0, 0], next = 1, t = 0, nin = 0, nout = 0, done = [], clock = null;
      var want = root.querySelector("[data-want]"), block = root.querySelector("[data-block]"), auto = root.querySelector("[data-auto]");
      function q(s) { return root.querySelector(s); }
      function paint() {
        var ready = !block.checked, adv = !st[2] || ready;
        for (var i = 0; i < 3; i++) {
          root.querySelector('[data-car="' + i + '"]').textContent = st[i] ? "🚗" + st[i] : "";
          root.querySelector('[data-v="' + i + '"]').textContent = "v" + (i + 1) + " = " + (st[i] ? 1 : 0);
          root.querySelector('[data-st="' + i + '"]').classList.toggle("on", !!st[i]);
          root.querySelector('[data-st="' + i + '"]').classList.toggle("stall", !!st[i] && !adv);
        }
        q("[data-queue]").textContent = want.checked ? "🚗" + next : "";
        q("[data-inv]").textContent = "in_valid = " + (want.checked ? 1 : 0);
        q("[data-inr]").textContent = "in_ready = " + (adv ? 1 : 0);
        q("[data-outr]").textContent = "out_ready = " + (ready ? 1 : 0);
        q("[data-gate]").textContent = ready ? "✅" : "⛔";
        q("[data-exit]").classList.toggle("blocked", !ready);
        q("[data-stats]").textContent = "tick " + t + "   ·   in: " + nin + "   ·   out: " + nout;
        q("[data-done]").textContent = done.length ? "→ " + done.join("  ") : "";
      }
      function tick() {
        var ready = !block.checked, adv = !st[2] || ready;
        if (st[2] && ready) { done.push("🚗" + st[2]); if (done.length > 9) done.shift(); nout++; }
        if (adv) {
          st = [want.checked ? next : 0, st[0], st[1]];
          if (want.checked) { next++; nin++; }
        }
        t++; paint();
      }
      q("[data-tick]").addEventListener("click", tick);
      want.addEventListener("change", paint); block.addEventListener("change", paint);
      auto.addEventListener("click", function () {
        if (clock) { clearInterval(clock); clock = null; auto.textContent = auto.dataset.play; return; }
        clock = setInterval(tick, 900); auto.textContent = auto.dataset.stop;
      });
      paint();
    },
    "gray-photo": function (root) {
      var n = 7, slider = root.querySelector("[data-t]");
      function gray(v) { return v ^ (v >> 1); }
      function ungray(g) { var b = 0; for (var i = 3; i >= 0; i--) b |= (((b >> (i + 1)) & 1) ^ ((g >> i) & 1)) << i; return b; }
      function paint() {
        var from = n, to = (n + 1) & 15, t = +slider.value;
        // bit i has "arrived" when the photo moment passes 25*i %: wires of different length
        function photo(a, b) { var v = 0; for (var i = 0; i < 4; i++) v |= (((t >= 25 * i + 1) ? (b >> i) : (a >> i)) & 1) << i; return v; }
        var pb = photo(from, to), pg = photo(gray(from), gray(to)), rows = { b: [from, to, pb, pb], g: [gray(from), gray(to), pg, ungray(pg)] };
        root.querySelector("[data-title]").textContent = from + " → " + to;
        ["b", "g"].forEach(function (k) {
          var r = rows[k];
          for (var i = 0; i < 4; i++) {
            var e = root.querySelector('[data-bit="' + k + i + '"]'), changes = ((r[0] ^ r[1]) >> i) & 1;
            e.classList.toggle("chg", !!changes);
            e.classList.toggle("on", ((r[2] >> i) & 1) === 1);
            root.querySelector('[data-bt="' + k + i + '"]').textContent = (r[2] >> i) & 1;
          }
          var val = r[3], ok = val === from || val === to;
          root.querySelector('[data-photo="' + k + '"]').textContent = val;
          root.querySelector('[data-verdict="' + k + '"]').classList.toggle("bad", !ok);
          root.querySelector('[data-verdict="' + k + '"]').classList.toggle("ok", ok);
          root.querySelector('[data-vt="' + k + '"]').textContent = ok ? root.dataset.ok : root.dataset.bad;
        });
      }
      root.querySelector("[data-step]").addEventListener("click", function () { n = (n + 1) & 15; paint(); });
      root.querySelectorAll("[data-go]").forEach(function (b) { b.addEventListener("click", function () { n = +b.dataset.go; paint(); }); });
      slider.addEventListener("input", paint);
      paint();
    },
    "particle-hit": function (root) {
      var r = { a: 0, b: 0, c: 0, p: 0 }, truth = 0, last = null, flash = null;
      var scrub = root.querySelector("[data-scrub]");
      function voted() { return (r.a & r.b) | (r.a & r.c) | (r.b & r.c); }
      function paint() {
        var v = voted(), vals = { a: r.a, b: r.b, c: r.c, v: v, p: r.p };
        Object.keys(vals).forEach(function (k) {
          for (var i = 0; i < 8; i++) {
            var bit = (vals[k] >> i) & 1, cell = root.querySelector('[data-cell="' + k + i + '"]');
            cell.classList.toggle("on", bit === 1);
            cell.classList.toggle("bad", ((truth >> i) & 1) !== bit);
            cell.classList.toggle("hit", last === k + i || (k === "p" && last && last.slice(1) === "" + i && flash));
            root.querySelector('[data-ct="' + k + i + '"]').textContent = bit;
          }
          var d = root.querySelector('[data-dec="' + k + '"]');
          d.textContent = vals[k]; d.classList.toggle("bad", vals[k] !== truth);
        });
        root.querySelector("[data-mm]").classList.toggle("on", r.a !== r.b || r.b !== r.c);
        root.querySelector("[data-truth]").textContent = root.dataset.truthlbl + " " + truth;
      }
      root.dataset.truthlbl = root.querySelector("[data-hit]").dataset.truthlbl;
      function flip(copy, bit) { r[copy] ^= 1 << bit; r.p ^= 1 << bit; last = copy + bit; flash = true; paint(); }
      root.querySelector("[data-hit]").addEventListener("click", function () {
        flip("abc"[Math.floor(Math.random() * 3)], Math.floor(Math.random() * 8));
      });
      ["a", "b", "c"].forEach(function (k) {
        for (var i = 0; i < 8; i++) (function (i) {
          root.querySelector('[data-cell="' + k + i + '"]').addEventListener("click", function () { flip(k, i); });
        })(i);
      });
      root.querySelector("[data-tick]").addEventListener("click", function () {
        truth = (truth + 1) & 255;
        if (scrub.checked) { var n = (voted() + 1) & 255; r.a = r.b = r.c = n; }
        else { r.a = (r.a + 1) & 255; r.b = (r.b + 1) & 255; r.c = (r.c + 1) & 255; }
        r.p = (r.p + 1) & 255;
        last = null; flash = false; paint();
      });
      paint();
    }
  };

  /* ============================================================ quiz */
  var onQuiz = null;   // set when the student is signed in: saves the score
  function initQuiz(f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var qs = f.querySelectorAll(".uni-q"), ok = 0;
      qs.forEach(function (q) {
        var sel = q.querySelector("input:checked"), right = sel && sel.value === q.dataset.answer;
        if (right) ok++;
        q.classList.toggle("right", !!right);
        q.classList.toggle("wrong", !!sel && !right);
        var why = q.querySelector(".uni-why");
        if (sel) { why.hidden = false; why.dataset.verdict = right ? f.dataset.right : f.dataset.wrong; }
      });
      f.querySelector(".uni-score").textContent = f.dataset.score.replace("%d", ok).replace("%d", qs.length);
      if (onQuiz) onQuiz(ok, qs.length);
    });
  }

  /* ============================================================ initialise a part of the page */
  function initAll(scope) {
    scope.querySelectorAll("[data-hdl-tabs] > .hdl-tabbar [data-tab]").forEach(function (b) {
      b.addEventListener("click", function () { selectLang(b.dataset.tab); });
    });
    scope.querySelectorAll("pre.hdl-code").forEach(function (pre) {
      var lang = pre.dataset.lang;
      pre.querySelectorAll("span.l").forEach(function (l) { l.innerHTML = highlight(l.textContent, lang); });
    });
    scope.querySelectorAll(".hdl-copy").forEach(function (b) {
      b.addEventListener("click", function () {
        var pre = b.closest(".hdl-file").querySelector("pre");
        var text = Array.prototype.map.call(pre.querySelectorAll("span.l"), function (l) { return l.textContent; }).join("\n") + "\n";
        var label = b.textContent;
        (navigator.clipboard ? navigator.clipboard.writeText(text) : Promise.reject()).then(function () {
          b.textContent = b.dataset.done || "✓";
          setTimeout(function () { b.textContent = label; }, 1500);
        }).catch(function () {});
      });
    });
    scope.querySelectorAll(".wave[data-wave]").forEach(function (b) {
      var hid = b.closest("[hidden]");
      if (hid) {
        var obs = new MutationObserver(function () { if (!b.closest("[hidden]")) { obs.disconnect(); drawWave(b); } });
        obs.observe(hid, { attributes: true });
      } else drawWave(b);
    });
    scope.querySelectorAll(".plot[data-plot]").forEach(function (b) {
      var hid = b.closest("[hidden]");
      if (hid) {
        var obs = new MutationObserver(function () { if (!b.closest("[hidden]")) { obs.disconnect(); drawPlot(b); } });
        obs.observe(hid, { attributes: true });
      } else drawPlot(b);
    });
    scope.querySelectorAll("[data-anim]").forEach(function (r) { var f = ANIM[r.dataset.anim]; if (f) f(r); });
    scope.querySelectorAll("form[data-quiz]").forEach(initQuiz);
  }
  initAll(document);

  /* ============================================================ account: name in the menu, lessons, progress */
  var me = document.querySelector("[data-uni-me]");
  var page = document.querySelector("article.uni");
  var API = (me && me.dataset.api) || (page && page.dataset.api);
  if (!API || !window.fetch) return;
  function call(method, path, body) {
    return fetch(API + "/api/university" + path, {
      method: method, credentials: "include",
      headers: method === "GET" ? {} : { "Content-Type": "application/json", "X-Requested-With": "hercoss" },
      body: body ? JSON.stringify(body) : undefined
    }).then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { ok: r.ok, status: r.status, j: j }; }); });
  }

  var lessonEl = document.querySelector("article.uni-lesson[data-lesson]");
  var n = lessonEl ? +lessonEl.dataset.lesson : 0;
  var course = (lessonEl && lessonEl.dataset.course) || "hdl";
  var offset = lessonEl ? +(lessonEl.dataset.offset || 0) : 0;
  var cq = "course=" + encodeURIComponent(course);
  var body = lessonEl && lessonEl.querySelector("[data-lesson-body]");
  var shell = body && body.querySelector("[data-locked]");
  var done = lessonEl && lessonEl.querySelector("[data-uni-done]");

  function markProgress(list) {
    var fin = {};
    (list || []).forEach(function (p) { if (p.completed_at) fin[p.lesson] = 1; });
    document.querySelectorAll(".uni-step[data-n]").forEach(function (s) { s.classList.toggle("done", !!fin[offset + +s.dataset.n]); });
    document.querySelectorAll(".uni-row[data-n]").forEach(function (r) {
      var box = r.closest("[data-offset]"), off = box ? +box.dataset.offset : 0;
      var c = r.querySelector("[data-check]"); if (c) c.hidden = !fin[off + +r.dataset.n];
    });
    if (done) setDone(!!fin[offset + n]);
  }
  function setDone(isDone) {
    var b = done.querySelector("[data-done-btn]");
    b.textContent = isDone ? done.dataset.isDone : done.dataset.mark;
    b.classList.toggle("secundario", isDone);
    b.title = isDone ? done.dataset.undo : "";
    done.dataset.state = isDone ? "1" : "0";
  }

  call("GET", "/auth/session").then(function (s) {
    var signed = s.ok && s.j.signed_in;
    if (me && signed) { me.textContent = (s.j.full_name || "").split(" ")[0] || "✓"; me.href = me.dataset.account; }
    if (!signed) return;

    // A protected lesson: replace the "sign in" box with the lesson itself.
    var ready = Promise.resolve();
    if (shell) {
      shell.hidden = true;
      var loading = body.querySelector("[data-loading]"); loading.hidden = false;
      ready = call("GET", "/lessons/" + n + "?lang=" + encodeURIComponent(lessonEl.dataset.lang) + "&" + cq).then(function (r) {
        loading.hidden = true;
        if (!r.ok) { body.querySelector(r.status === 404 ? "[data-unpublished]" : "[data-locked]").hidden = false; return false; }
        var box = document.createElement("div");
        box.innerHTML = r.j.html;          // built by Hercoss from the private repository
        body.appendChild(box);
        initAll(box);
        return true;
      });
    }

    ready.then(function (ok) {
      if (ok === false) return;
      if (done) {
        done.hidden = false;
        done.querySelector("[data-done-btn]").addEventListener("click", function () {
          call("PUT", "/progress/" + n + "?" + cq, { completed: done.dataset.state !== "1" }).then(function (r) { if (r.ok) markProgress(r.j.lessons); });
        });
        onQuiz = function (score, total) {
          call("PUT", "/progress/" + n + "?" + cq, { quiz_score: score, quiz_total: total }).then(function (r) {
            if (r.ok) done.querySelector(".uni-done-msg").textContent = done.dataset.saved;
          });
        };
      }
      call("GET", "/progress").then(function (r) { if (r.ok) markProgress(r.j.lessons); });
    });
  }).catch(function () {});
})();
