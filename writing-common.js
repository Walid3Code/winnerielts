/* Shared helpers for the Writing pages */
(function () {
  var W = window.WR = {};
  W.esc = function (s) { return String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); };
  W.words = function (s) { s = String(s || "").trim(); return s ? s.split(/\s+/).length : 0; };
  W.configured = function () { return !!window.WRITING_API && window.WRITING_API.indexOf("PASTE_") !== 0; };
  W.ls = {
    get: function (k) { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } },
    del: function (k) { try { localStorage.removeItem(k); } catch (e) {} }
  };
  W.getId = function () { try { var o = JSON.parse(W.ls.get("wr_identity") || "null"); return o && o.name && o.contact ? o : null; } catch (e) { return null; } };
  W.setId = function (o) { W.ls.set("wr_identity", JSON.stringify(o)); };
  W.clearId = function () { W.ls.del("wr_identity"); };
  /* POST as text/plain so the browser sends no CORS preflight (Apps Script cannot answer one). */
  W.api = function (payload, timeoutMs) {
    if (!W.configured()) return Promise.reject({ type: "config" });
    var ctl = typeof AbortController !== "undefined" ? new AbortController() : null;
    var t = ctl ? setTimeout(function () { ctl.abort(); }, timeoutMs || 25000) : null;
    return fetch(window.WRITING_API, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(payload), signal: ctl ? ctl.signal : undefined, redirect: "follow" })
      .then(function (r) { if (!r.ok) throw { type: "net" }; return r.json(); })
      .then(function (j) { if (t) clearTimeout(t); return j; })
      .catch(function (e) { if (t) clearTimeout(t); throw e && e.type ? e : { type: "net" }; });
  };
  W.fmtClock = function (ms) { var s = Math.max(0, Math.ceil(ms / 1000)), m = Math.floor(s / 60); return ("0" + m).slice(-2) + ":" + ("0" + (s % 60)).slice(-2); };
  W.fmtDate = function (ms) { var d = new Date(ms); return isNaN(d) ? "" : d.toLocaleString([], { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" }); };
  W.test = function (id) { var a = window.WRITING_TESTS || []; for (var i = 0; i < a.length; i++) if (a[i].id === id) return a[i]; return null; };
  W.header = function (active) {
    return '<header class="hdr"><div class="wrap"><a class="logo" href="index.html" aria-label="Winner IELTS home"><span class="w">Winner</span><span class="i">IELTS</span></a>' +
      '<nav><a href="writing-partial.html">Writing tests</a><a href="writing-results.html">My writing</a><a href="partial-skills.html">Partial Test</a></nav></div></header>';
  };
  W.identityForm = function (host, opts) {
    var id = W.getId() || {};
    host.innerHTML = '<form class="card" id="idf" novalidate style="max-width:520px;margin:24px auto"><h2 style="margin:0 0 6px;color:var(--navy)">' + W.esc(opts.title) + '</h2>' +
      '<p style="margin:0 0 16px">' + W.esc(opts.text) + '</p>' +
      '<div class="field"><label for="idn">Full name</label><input id="idn" type="text" autocomplete="name" maxlength="80" value="' + W.esc(id.name || "") + '"></div>' +
      '<div class="field"><label for="idc">Phone number or email</label><input id="idc" type="text" autocomplete="email" maxlength="120" value="' + W.esc(id.contact || "") + '"><div class="hint">Use the same name and phone/email every time. This is how we find your work.</div></div>' +
      '<div class="msg err" id="ide" hidden></div><button class="btn" type="submit">' + W.esc(opts.button) + '</button></form>';
    host.querySelector("#idf").onsubmit = function (e) {
      e.preventDefault();
      var n = host.querySelector("#idn").value.replace(/\s+/g, " ").trim(), c = host.querySelector("#idc").value.trim(), er = host.querySelector("#ide");
      if (n.length < 2) { er.textContent = "Please enter your full name."; er.hidden = false; return; }
      if (c.length < 3) { er.textContent = "Please enter your phone number or email."; er.hidden = false; return; }
      W.setId({ name: n, contact: c }); opts.done({ name: n, contact: c });
    };
  };
})();
