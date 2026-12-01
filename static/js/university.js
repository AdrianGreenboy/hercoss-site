/* HERCOSS University — lesson widgets. No dependencies.
   Tabs, syntax highlighting, copy, waveform viewer, circuit animations, quiz. */
(function () {
  "use strict";

  /* ------------------------------------------------------------ tabs
     Choosing a language in one tab group switches every group on the page. */
  function selectLang(id) {
    document.querySelectorAll("[data-hdl-tabs]").forEach(function (g) {
      var has = g.querySelector(':scope > .hdl-tabbar [data-tab="' + id + '"]');
      if (!has) return;
      g.querySelectorAll(":scope > .hdl-tabbar [data-tab]").forEach(function (b) {
        b.setAttribute("aria-selected", b.dataset.tab === id ? "true" : "false");
      });
      g.querySelectorAll(":scope > .hdl-pane").forEach(function (p) {
        p.hidden = p.dataset.pane !== id;
      });
    });
  }
  document.querySelectorAll("[data-hdl-tabs] > .hdl-tabbar [data-tab]").forEach(function (b) {
    b.addEventListener("click", function () { selectLang(b.dataset.tab); });
  });

  /* ------------------------------------------------------------ highlighting */
  var KW = {
    vhdl: "library use entity is port in out inout buffer end architecture of begin signal process wait for until loop while if then else elsif assert report severity type record array constant variable range when select with others downto to map generic component all function procedure return package body case null exit next and or xor not nand nor xnor rising_edge falling_edge",
    verilog: "module endmodule input output inout wire reg assign always initial begin end if else for while repeat forever integer posedge negedge or parameter localparam case casez casex endcase default generate endgenerate genvar function endfunction task endtask",
    systemverilog: "module endmodule input output inout wire reg logic bit byte int assign always always_comb always_ff always_latch initial begin end if else for foreach while repeat forever integer posedge negedge or parameter localparam case endcase default generate endgenerate genvar function endfunction task endtask assert property typedef enum struct packed unique priority interface endinterface modport package endpackage import"
  };
  var TYPES = {
    vhdl: "std_logic std_logic_vector std_ulogic unsigned signed natural integer boolean time string bit_vector bit",
    verilog: "", systemverilog: ""
  };
  function set(s) { var o = {}; s.split(" ").forEach(function (w) { if (w) o[w] = 1; }); return o; }
  var KWS = { vhdl: set(KW.vhdl), verilog: set(KW.verilog), systemverilog: set(KW.systemverilog) };
  var TYS = { vhdl: set(TYPES.vhdl), verilog: {}, systemverilog: {} };
  function esc(s) { return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function rx(lang) {
    if (lang === "vhdl")
      return /(--.*$)|("(?:[^"])*")|('[01UXZWLH-]')|(\b\d+(?:\.\d+)?\b)|([A-Za-z_][A-Za-z0-9_]*)/g;
    return /(\/\/.*$|\/\*.*?\*\/)|("(?:[^"\\]|\\.)*")|(\d*'[sS]?[bdhoBDHO][0-9a-fA-FxzXZ_?]+|\b\d+(?:\.\d+)?\b)|(`[A-Za-z_]\w*|\$[A-Za-z_]\w*)|([A-Za-z_][A-Za-z0-9_]*)/g;
  }
  function highlight(line, lang) {
    var out = "", last = 0, m, re = rx(lang);
    while ((m = re.exec(line))) {
      out += esc(line.slice(last, m.index));
      var t = m[0], cls = "";
      if (m[1]) cls = "c";
      else if (m[2]) cls = "s";
      else if (lang === "vhdl" ? m[3] : false) cls = "s";
      else if (lang === "vhdl" ? m[4] : m[3]) cls = "n";
      else if (lang !== "vhdl" && m[4]) cls = "d";
      else {
        var w = lang === "vhdl" ? t.toLowerCase() : t;
        if (KWS[lang][w]) cls = "k"; else if (TYS[lang][w]) cls = "t";
      }
      out += cls ? '<span class="' + cls + '">' + esc(t) + "</span>" : esc(t);
      last = re.lastIndex;
    }
    return out + esc(line.slice(last));
  }
  document.querySelectorAll("pre.hdl-code").forEach(function (pre) {
    var lang = pre.dataset.lang;
    pre.querySelectorAll("span.l").forEach(function (l) { l.innerHTML = highlight(l.textContent, lang); });
  });

  /* ------------------------------------------------------------ copy */
  document.querySelectorAll(".hdl-copy").forEach(function (b) {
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

  /* ------------------------------------------------------------ waveform viewer
     data: {unit, end, signals:[{name, changes:[[t, v], ...]}]} — v is "0","1","x","z" or a bus value */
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
    return v;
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
            if (v === "x") { el("rect", { x: x1, y: hi, width: x2 - x1, height: lo - hi, class: "wave-x" }, svg); continue; }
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
  document.querySelectorAll(".wave[data-wave]").forEach(function (b) {
    if (b.closest("[hidden]")) {
      // Draw when its tab becomes visible, so it gets a real width.
      var obs = new MutationObserver(function () { if (!b.closest("[hidden]")) { obs.disconnect(); drawWave(b); } });
      obs.observe(b.closest("[hidden]"), { attributes: true });
    } else drawWave(b);
  });

  /* ------------------------------------------------------------ animations */
  var ANIM = {
    "half-adder": function (root) {
      var st = { a: 0, b: 0 }, timer = null;
      function paint() {
        var v = { a: st.a, b: st.b, s: st.a ^ st.b, c: st.a & st.b };
        root.querySelectorAll("[data-sig]").forEach(function (e) {
          e.classList.toggle("on", v[e.dataset.sig] === 1);
        });
        root.querySelectorAll("[data-val]").forEach(function (e) { e.textContent = v[e.dataset.val]; });
        root.querySelectorAll("[data-row]").forEach(function (e) {
          e.classList.toggle("now", e.dataset.row === "" + st.a + st.b);
        });
      }
      root.querySelectorAll("[data-in]").forEach(function (b) {
        b.addEventListener("click", function () { stop(); st[b.dataset.in] ^= 1; paint(); });
        b.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); b.dispatchEvent(new Event("click")); } });
      });
      root.querySelectorAll("[data-row]").forEach(function (r) {
        r.addEventListener("click", function () { stop(); st.a = +r.dataset.row[0]; st.b = +r.dataset.row[1]; paint(); });
      });
      var play = root.querySelector("[data-play]");
      function stop() { if (timer) { clearInterval(timer); timer = null; play.textContent = play.dataset.play; } }
      play.addEventListener("click", function () {
        if (timer) return stop();
        var n = st.a * 2 + st.b;
        timer = setInterval(function () { n = (n + 1) % 4; st.a = n >> 1; st.b = n & 1; paint(); }, 1300);
        play.textContent = play.dataset.stop;
      });
      paint();
    }
  };
  document.querySelectorAll("[data-anim]").forEach(function (r) { var f = ANIM[r.dataset.anim]; if (f) f(r); });

  /* ------------------------------------------------------------ "Sign in" or the student's name */
  var me = document.querySelector("[data-uni-me]");
  if (me && window.fetch) {
    fetch(me.dataset.api + "/api/university/auth/session", { credentials: "include" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (s) {
        if (s && s.signed_in) { me.textContent = (s.full_name || "").split(" ")[0] || "✓"; me.href = me.dataset.account; }
      }).catch(function () {});
  }

  /* ------------------------------------------------------------ quiz */
  document.querySelectorAll("form[data-quiz]").forEach(function (f) {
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
    });
  });
})();
