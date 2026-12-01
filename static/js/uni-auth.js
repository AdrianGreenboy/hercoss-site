/* HERCOSS University: register, confirm, sign in, password reset, account.
   The session lives in an HttpOnly cookie set by api.hercoss.com; this script never sees it.
   Everything from the server is inserted with textContent. */
(function () {
  "use strict";
  var root = document.getElementById("ua");
  if (!root) return;
  var API = root.dataset.api + "/api/university";
  var LANG = root.dataset.lang || "en";
  var T = {}; try { T = JSON.parse(document.getElementById("ua-i18n").textContent); } catch (e) {}
  function t(k) { return T[k] || k; }

  function call(method, path, body) {
    return fetch(API + path, {
      method: method,
      credentials: "include",
      headers: method === "GET" ? {} : { "Content-Type": "application/json", "X-Requested-With": "hercoss" },
      body: body ? JSON.stringify(body) : undefined
    }).catch(function () { var e = new Error(t("err_net")); e.status = 0; throw e; })
      .then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) {
          if (!r.ok) {
            var d = j.detail, msg;
            if (r.status === 429) msg = t("err_rate");
            else if (d && d.code && T["err_" + d.code]) msg = T["err_" + d.code];
            else if (d && d.message) msg = d.message;
            else if (r.status === 422) msg = t("err_email");
            else msg = t("err_net");
            var e = new Error(msg); e.status = r.status; e.code = d && d.code; throw e;
          }
          return j;
        });
      });
  }
  function msg(form, text, ok) {
    var m = form.querySelector(".ua-msg") || form;
    m.textContent = text; m.classList.toggle("ok", !!ok); m.classList.toggle("bad", !ok);
  }
  function val(form, name) { var el = form.elements[name]; return el ? (el.type === "checkbox" ? el.checked : el.value) : undefined; }
  function busy(form, on) { var b = form.querySelector("button[type=submit]"); if (b) b.disabled = on; }
  function token() {
    var tok = new URLSearchParams(location.search).get("token");
    if (tok) history.replaceState(null, "", location.pathname);   // the token does not stay in the address bar
    return tok;
  }
  function submit(form, fn) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      busy(form, true);
      Promise.resolve().then(fn).catch(function (err) { msg(form, err.message, false); })
        .then(function () { busy(form, false); });
    });
  }
  function samePw(form, a, b) {
    if (val(form, a) !== val(form, b)) { var e = new Error(t("pw_mismatch")); throw e; }
  }
  var page = root.dataset.page;

  if (page === "register") {
    var f = root.querySelector('[data-form="register"]');
    submit(f, function () {
      if (!val(f, "privacy")) throw new Error(t("err_privacy"));
      samePw(f, "password", "password2");
      return call("POST", "/auth/register", {
        full_name: val(f, "full_name"), email: val(f, "email"), phone: val(f, "phone"),
        password: val(f, "password"), locale: LANG, privacy: true, marketing: val(f, "marketing"),
        website: val(f, "website")
      }).then(function () { f.reset(); msg(f, t("ok_register"), true); });
    });
  }

  if (page === "login") {
    var lf = root.querySelector('[data-form="login"]');
    submit(lf, function () {
      return call("POST", "/auth/login", { email: val(lf, "email"), password: val(lf, "password") })
        .then(function () {
          var next = new URLSearchParams(location.search).get("next");
          location.href = next && next.charAt(0) === "/" && next.charAt(1) !== "/" ? next : root.dataset.course;
        });
    });
  }

  if (page === "confirm") {
    var box = root.querySelector("[data-confirm]"), tok = token();
    if (!tok) { box.textContent = t("no_token"); }
    else {
      box.textContent = t("confirming");
      call("POST", "/auth/confirm", { token: tok }).then(function () {
        box.textContent = t("ok_confirm"); box.classList.add("ok");
        root.querySelector("[data-after]").hidden = false;
      }).catch(function (e) { box.textContent = e.message; box.classList.add("bad"); });
    }
  }

  if (page === "forgot") {
    var ff = root.querySelector('[data-form="forgot"]');
    submit(ff, function () {
      return call("POST", "/auth/password/forgot", { email: val(ff, "email"), locale: LANG })
        .then(function () { msg(ff, t("ok_forgot"), true); });
    });
  }

  if (page === "reset") {
    var rf = root.querySelector('[data-form="reset"]'), rtok = token();
    if (!rtok) msg(rf, t("no_token"), false);
    submit(rf, function () {
      if (!rtok) throw new Error(t("no_token"));
      samePw(rf, "password", "password2");
      return call("POST", "/auth/password/reset", { token: rtok, password: val(rf, "password") })
        .then(function () { rf.reset(); msg(rf, t("ok_reset"), true); root.querySelector("[data-after]").hidden = false; });
    });
  }

  if (page === "account") {
    var acc = root.querySelector("[data-account]"), load = root.querySelector("[data-loading]");
    var pf = root.querySelector('[data-form="profile"]'), wf = root.querySelector('[data-form="password"]');
    var df = root.querySelector('[data-form="delete"]');
    function fill(me) {
      pf.elements.full_name.value = me.full_name; pf.elements.email.value = me.email;
      pf.elements.phone.value = me.phone || ""; pf.elements.locale.value = me.locale;
      pf.elements.marketing_opt_in.checked = !!me.marketing_opt_in;
      root.querySelector("[data-since]").textContent = new Date(me.confirmed_at || me.created_at)
        .toLocaleDateString({ en: "en-GB", es: "es-MX", de: "de-DE" }[LANG] || "en-GB", { year: "numeric", month: "long", day: "numeric" });
    }
    call("GET", "/auth/me").then(function (me) { fill(me); load.hidden = true; acc.hidden = false; })
      .catch(function (e) {
        if (e.status === 401) location.href = root.dataset.login + "?next=" + encodeURIComponent(location.pathname);
        else load.textContent = e.message;
      });
    submit(pf, function () {
      return call("PATCH", "/auth/me", { full_name: val(pf, "full_name"), phone: val(pf, "phone"),
        locale: val(pf, "locale"), marketing_opt_in: val(pf, "marketing_opt_in") })
        .then(function (me) { fill(me); msg(pf, t("ok_saved"), true); });
    });
    submit(wf, function () {
      samePw(wf, "new_password", "password2");
      return call("PATCH", "/auth/me", { current_password: val(wf, "current_password"), new_password: val(wf, "new_password") })
        .then(function () { wf.reset(); msg(wf, t("ok_pw"), true); });
    });
    root.querySelector("[data-export]").addEventListener("click", function () {
      fetch(API + "/auth/me/export", { credentials: "include" }).then(function (r) { return r.blob(); }).then(function (b) {
        var a = document.createElement("a"); a.href = URL.createObjectURL(b);
        a.download = "hercoss-university-data.json"; document.body.appendChild(a); a.click();
        setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
      });
    });
    root.querySelector("[data-logout]").addEventListener("click", function () {
      call("POST", "/auth/logout").then(function () { location.href = root.dataset.login; });
    });
    submit(df, function () {
      if (!window.confirm(t("confirm_delete"))) return;
      return call("DELETE", "/auth/me", { password: val(df, "password") }).then(function () {
        acc.hidden = true; load.hidden = false; load.textContent = t("ok_deleted");
      });
    });
  }
})();
