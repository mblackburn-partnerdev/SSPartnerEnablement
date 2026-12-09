/* Minimal SCORM 1.2 runtime wrapper with a localStorage fallback for previewing outside an LMS. */
(function () {
  var api = null, live = false, started = Date.now(), finished = false;
  var KEY = "ss-partner-camp-preview";
  var mem = {};

  function findAPI(win) {
    var tries = 0;
    while (win && tries < 12) {
      try { if (win.API) return win.API; } catch (e) {}
      if (!win.parent || win.parent === win) break;
      win = win.parent; tries++;
    }
    return null;
  }
  function locate() {
    var a = findAPI(window);
    if (!a) { try { if (window.opener) a = findAPI(window.opener); } catch (e) {} }
    return a;
  }
  function loadPreview() {
    try { mem = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) { mem = {}; }
  }
  function savePreview() {
    try { localStorage.setItem(KEY, JSON.stringify(mem)); } catch (e) {}
  }
  function pad(n, w) { n = String(n); while (n.length < w) n = "0" + n; return n; }
  function sessionTime() {
    var s = Math.max(0, Math.round((Date.now() - started) / 1000));
    var h = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
    return pad(h, 4) + ":" + pad(m, 2) + ":" + pad(sec, 2);
  }

  var SCORM = {
    get live() { return live; },
    init: function () {
      api = locate();
      if (api) {
        try { live = String(api.LMSInitialize("")) === "true"; } catch (e) { live = false; }
      }
      if (!live) loadPreview();
      var status = this.get("cmi.core.lesson_status");
      if (!status || status === "not attempted") this.set("cmi.core.lesson_status", "incomplete");
      return live;
    },
    get: function (k) {
      if (live) { try { return String(api.LMSGetValue(k) || ""); } catch (e) { return ""; } }
      return mem[k] || "";
    },
    set: function (k, v) {
      if (live) { try { return String(api.LMSSetValue(k, String(v))) === "true"; } catch (e) { return false; } }
      mem[k] = String(v); savePreview(); return true;
    },
    commit: function () {
      if (live) { try { api.LMSCommit(""); } catch (e) {} }
      else savePreview();
    },
    learnerName: function () {
      var raw = this.get("cmi.core.student_name");
      if (!raw) return "";
      if (raw.indexOf(",") > -1) {
        var parts = raw.split(",");
        return (parts[1] || "").trim() + " " + (parts[0] || "").trim();
      }
      return raw.trim();
    },
    finish: function () {
      if (finished) return;
      finished = true;
      var status = this.get("cmi.core.lesson_status");
      this.set("cmi.core.exit", status === "passed" ? "" : "suspend");
      this.set("cmi.core.session_time", sessionTime());
      this.commit();
      if (live) { try { api.LMSFinish(""); } catch (e) {} }
    },
    resetPreview: function () { mem = {}; savePreview(); }
  };

  window.SCORM = SCORM;
  window.addEventListener("beforeunload", function () { SCORM.finish(); });
  window.addEventListener("pagehide", function () { SCORM.finish(); });
})();
