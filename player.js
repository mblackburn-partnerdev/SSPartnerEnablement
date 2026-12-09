/* Partner Training Camp player — renders COURSE, tracks progress via SCORM 1.2. */
(function () {
  "use strict";
  var C = window.COURSE;
  var S = window.SCORM;
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function range(n) { var a = []; for (var i = 0; i < n; i++) a.push(i); return a; }
  var LET = "ABCDEFGH";

  /* ---------- flatten course ---------- */
  var certMod = { id: "cert", short: "Certify", emoji: "🏆", minutes: 5, screens: [{ type: "final" }] };
  var mods = C.modules.concat([certMod]);
  var flat = [];
  mods.forEach(function (m, mi) { m.screens.forEach(function (s, si) { flat.push({ mi: mi, si: si, s: s, m: m }); }); });
  var FINAL_IDX = flat.length - 1;
  function firstIdx(mi) { for (var i = 0; i < flat.length; i++) if (flat[i].mi === mi) return i; return 0; }
  function lastIdx(mi) { var l = 0; for (var i = 0; i < flat.length; i++) if (flat[i].mi === mi) l = i; return l; }

  /* ---------- state ---------- */
  var st = { pos: 0, max: 0, att: [], done: {}, refl: {}, best: null, passed: false, name: "", date: "" };
  var fin = null; // live final-attempt state

  function load() {
    S.init();
    var raw = S.get("cmi.suspend_data");
    if (raw) {
      try {
        var d = JSON.parse(raw);
        st.pos = d.p || 0; st.max = d.x || 0; st.att = d.a || []; st.refl = d.r || {};
        (d.d || []).forEach(function (i) { st.done[i] = true; });
        st.best = d.b == null ? null : d.b; st.passed = !!d.ps; st.name = d.n || ""; st.date = d.dt || "";
      } catch (e) {}
    }
    if (S.get("cmi.core.lesson_status") === "passed") st.passed = true;
    if (!st.name) st.name = S.learnerName();
    st.pos = Math.min(st.pos, flat.length - 1); st.max = Math.min(Math.max(st.max, st.pos), flat.length - 1);
  }
  function save() {
    var refl = {}, budget = 2600;
    Object.keys(st.refl).forEach(function (k) {
      var v = String(st.refl[k] || "").slice(0, 400);
      if (v && budget - v.length > 0) { refl[k] = v; budget -= v.length; }
    });
    var d = { p: st.pos, x: st.max, a: st.att, d: Object.keys(st.done).map(Number), r: refl, b: st.best, ps: st.passed ? 1 : 0, n: st.name, dt: st.date };
    S.set("cmi.suspend_data", JSON.stringify(d));
    S.set("cmi.core.lesson_location", String(st.pos));
    S.commit();
  }

  /* ---------- mascot ---------- */
  function mascot(cls) {
    return '<svg class="mascot ' + (cls || "") + '" viewBox="0 0 240 240" aria-hidden="true">' +
      '<defs><linearGradient id="fur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E4C2FF"/><stop offset="1" stop-color="#B57BFF"/></linearGradient>' +
      '<linearGradient id="tailg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#D3A6FF"/><stop offset="1" stop-color="#8E3CF0"/></linearGradient>' +
      '<clipPath id="headclip"><circle cx="152" cy="92" r="34"/></clipPath></defs>' +
      '<ellipse class="shadow" cx="136" cy="214" rx="58" ry="8" fill="#000"/>' +
      '<g class="whole">' +
        '<g class="tail"><path d="M114 188 C 50 194, 22 140, 38 94 C 52 54, 98 38, 124 62 C 142 80, 132 110, 108 109 C 92 108, 86 92, 97 84 C 76 84, 68 108, 76 131 C 84 153, 104 168, 124 178 Z" fill="url(#tailg)"/>' +
        '<path d="M58 104 C 64 78, 88 64, 110 72" stroke="#EEDCFF" stroke-width="5" fill="none" stroke-linecap="round" opacity=".75"/></g>' +
        '<ellipse cx="118" cy="204" rx="17" ry="8" fill="#8E3CF0"/><ellipse cx="158" cy="204" rx="17" ry="8" fill="#8E3CF0"/>' +
        '<ellipse cx="138" cy="160" rx="38" ry="46" fill="url(#fur)"/>' +
        '<ellipse cx="146" cy="168" rx="24" ry="32" fill="#F7EEFF"/>' +
        '<path d="M127 124 Q146 142 168 122" stroke="#FFCB2E" stroke-width="3" fill="none"/>' +
        '<g transform="translate(139 134) rotate(-12)"><rect x="0" y="0" width="18" height="10" rx="4" fill="#FFCB2E"/><circle cx="19" cy="5" r="6.5" fill="#FFCB2E"/><circle cx="19" cy="5" r="2.6" fill="#B88A00"/></g>' +
        '<ellipse cx="113" cy="162" rx="8" ry="17" transform="rotate(18 113 162)" fill="#B57BFF"/>' +
        '<g class="wave"><ellipse cx="176" cy="122" rx="8.5" ry="19" transform="rotate(35 176 122)" fill="#C995FF"/></g>' +
        '<path d="M127 72 L118 36 L149 62 Z" fill="#C995FF"/><path d="M130 66 L124 46 L143 61 Z" fill="#F7EEFF"/>' +
        '<path d="M164 60 L186 30 L185 70 Z" fill="#C995FF"/><path d="M168 60 L182 40 L181 64 Z" fill="#F7EEFF"/>' +
        '<g class="band-tail"><path d="M122 80 L98 70 L103 86 Z" fill="#A1FF28"/><path d="M122 85 L100 96 L109 102 Z" fill="#86D916"/></g>' +
        '<circle cx="152" cy="92" r="34" fill="url(#fur)"/>' +
        '<rect x="104" y="64" width="100" height="13" fill="#A1FF28" transform="rotate(-10 152 92)" clip-path="url(#headclip)"/>' +
        '<ellipse cx="171" cy="106" rx="18" ry="13" fill="#F7EEFF"/>' +
        '<ellipse cx="186" cy="100" rx="5.5" ry="4.5" fill="#360061"/>' +
        '<path d="M176 113 Q181 117 187 112" stroke="#360061" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
        '<g class="eye"><ellipse cx="160" cy="89" rx="6" ry="7.5" fill="#12001c"/><circle cx="162" cy="86" r="2.3" fill="#fff"/></g>' +
        '<circle cx="164" cy="105" r="5" fill="#FF8678" opacity=".55"/>' +
      "</g></svg>";
  }

  /* ---------- block renderers (content cards) ---------- */
  var B = {
    lead: function (b) { return '<p class="lead">' + b.text + "</p>"; },
    p: function (b) { return "<p>" + b.text + "</p>"; },
    flip: function (b) {
      return '<div class="hint">👆 ' + esc(b.hint || "Tap to flip") + '</div><div class="flips">' + b.cards.map(function (c, i) {
        return '<button class="flip reveal" style="--i:' + (i + 2) + '" aria-label="' + esc(c.front) + ': tap to reveal"><div class="in"><div class="face front">' + c.front + '</div><div class="face back">' + c.back + "</div></div></button>";
      }).join("") + "</div>";
    },
    grid: function (b) {
      return '<div class="grid' + (b.items.length === 4 ? " c2" : "") + '">' + b.items.map(function (t, i) {
        return '<div class="tile reveal" style="--i:' + (i + 2) + '"><div class="ic">' + t.icon + "</div><h4>" + t.title + "</h4><p>" + t.text + "</p></div>";
      }).join("") + "</div>";
    },
    duo: function (b) {
      return '<div class="duo">' + b.items.map(function (t, i) {
        return '<div class="opt reveal" style="--i:' + (i + 2) + '"><span class="tag">' + t.tag + "</span><h4>" + t.title + "</h4><p>" + t.text + "</p></div>";
      }).join("") + "</div>";
    },
    callout: function (b) { return '<div class="callout"><span class="ic">' + b.icon + "</span><div>" + b.text + "</div></div>"; },
    stats: function (b) {
      return '<div class="stats">' + b.items.map(function (t, i) {
        return '<div class="stat reveal" style="--i:' + (i + 2) + '"><div class="v" data-count="' + esc(t.value) + '">' + t.value + '</div><div class="l">' + t.label + "</div></div>";
      }).join("") + "</div>";
    },
    stories: function (b) {
      return '<div class="stories">' + b.items.map(function (t, i) {
        return '<div class="story reveal" style="--i:' + (i + 5) + '"><div class="who">' + t.name + '</div><div class="m">' + t.metric + "</div><p>" + t.text + "</p></div>";
      }).join("") + "</div>";
    },
    signals: function (b) {
      return '<div class="signals">' + b.items.map(function (t, i) {
        return '<div class="signal reveal" style="--i:' + (i + 2) + '"><span class="ic">' + t.icon + "</span><div>" + t.text + "</div></div>";
      }).join("") + "</div>";
    },
    personas: function (b) {
      return '<div class="personas">' + b.items.map(function (t, i) {
        return '<div class="persona reveal" style="--i:' + (i + 2) + '"><div class="ic">' + t.icon + "</div><h4>" + t.title + "</h4><p>" + t.text + "</p></div>";
      }).join("") + "</div>";
    },
    beats: function (b) {
      return '<div class="beats">' + b.items.map(function (t, i) {
        return '<div class="beat reveal" style="--i:' + (i + 2) + '"><div class="n">' + t.n + "</div><h4>" + t.title + "</h4><p>" + t.text + "</p></div>";
      }).join("") + "</div>";
    },
    pitch: function (b) { return '<div class="pitch reveal" style="--i:5"><div class="lbl">' + esc(b.label) + '</div><span class="q">' + b.text + "</span></div>"; },
    numbered: function (b) {
      return '<ol class="numbered">' + b.items.map(function (t, i) { return '<li class="reveal" style="--i:' + (i + 2) + '">' + t + "</li>"; }).join("") + "</ol>";
    },
    compare: function (b) {
      return '<div class="compare">' + b.items.map(function (t, i) {
        return '<div class="cmp reveal" style="--i:' + (i + 2) + '"><div class="them">' + t.them + '</div><div class="us">' + t.us + "</div></div>";
      }).join("") + "</div>";
    },
    include: function (b) {
      return '<div class="include"><h4>📝 ' + b.title + "</h4><ul>" + b.items.map(function (t) { return "<li>" + t + "</li>"; }).join("") + "</ul></div>";
    },
    mail: function (b) {
      var href = "mailto:" + C.contactEmail + "?subject=" + encodeURIComponent(b.subject) + "&body=" + encodeURIComponent(b.body);
      return '<div class="mailrow"><a class="btn btn-primary" href="' + href + '" target="_blank" rel="noopener">✉️ ' + esc(b.label) + '</a><button class="btn btn-light" data-copy="' + esc(b.body) + '">📋 Copy the template</button></div>';
    },
    timeline: function (b) {
      return '<div class="timeline">' + b.items.map(function (t, i) {
        return '<div class="tl reveal" style="--i:' + (i + 2) + '"><div class="ic">' + t.icon + "</div><div><h4>" + t.title + "</h4><p>" + t.text + "</p></div></div>";
      }).join("") + "</div>";
    },
    basics: function (b) {
      return '<div class="basics">' + b.items.map(function (t, i) {
        return '<div class="basic reveal" style="--i:' + (i + 2) + '"><h4>' + t.title + "</h4><p>" + t.text + "</p></div>";
      }).join("") + "</div>";
    }
  };

  function cardHead(s) {
    return (s.kicker ? '<div class="kicker">' + s.kicker + "</div>" : "") + "<h2>" + s.title + "</h2>";
  }

  /* ---------- screen renderers ---------- */
  var R = {
    hero: function (s) {
      return '<div class="hero"><div>' +
        '<div class="kicker reveal">' + s.kicker + "</div>" +
        '<h1 class="reveal" style="--i:1">SingleStore<br><span class="grad">' + s.title + "</span></h1>" +
        '<p class="lead reveal" style="--i:2">' + s.lead + "</p>" +
        '<div class="facts reveal" style="--i:3">' + s.facts.map(function (f) { return '<span class="fact">' + f.icon + " " + f.label + "</span>"; }).join("") + "</div>" +
        '</div><div class="mascot-wrap reveal" style="--i:2"><div class="bubble">' + s.bubble + "</div>" + mascot() + "</div></div>";
    },
    requirements: function (s, idx) {
      return '<div class="card reveal">' + cardHead(s) + '<p class="lead">' + s.lead + "</p>" +
        '<div class="attest">' + s.attest.map(function (a, i) {
          var on = !!st.att[i];
          return '<label class="check-row' + (on ? " on" : "") + '"><input type="checkbox" data-att="' + i + '"' + (on ? " checked" : "") + '><span class="box"></span><span>' + a + "</span></label>";
        }).join("") + "</div>" +
        '<div class="rules-title">🚦 ' + s.rulesTitle + '</div><div class="rules">' + s.rules.map(function (r, i) {
          return '<div class="rule reveal" style="--i:' + (i + 3) + '"><div class="ic">' + r.icon + "</div><h4>" + r.title + "</h4><p>" + r.text + "</p></div>";
        }).join("") + "</div>" +
        '<div class="note">💬 ' + s.note.replace(C.contactEmail, '<a href="mailto:' + C.contactEmail + '">' + C.contactEmail + "</a>") + "</div></div>";
    },
    path: function (s) {
      return '<div class="card reveal">' + cardHead(s) + '<p class="lead">' + s.lead + '</p><div class="path">' + s.steps.map(function (p, i) {
        return '<div class="pstep reveal" style="--i:' + (i + 2) + '"><div class="bub">' + p.emoji + "</div><h4>" + p.title + "</h4><p>" + p.text + "</p></div>";
      }).join("") + "</div></div>";
    },
    intro: function (s, idx, m) {
      return '<div class="intro"><div>' +
        '<div class="mod-badge reveal"><div class="num">' + m.emoji + '</div><div class="lbl">Module ' + m.number + "<small>About " + m.minutes + " minutes</small></div></div>" +
        '<h1 class="reveal" style="--i:1">' + s.title + "</h1>" +
        '<p class="lead reveal" style="--i:2">' + s.lead + "</p>" +
        '<ul class="goals reveal" style="--i:3">' + s.goals.map(function (g) { return "<li>" + g + "</li>"; }).join("") + "</ul>" +
        '</div><div class="mascot-wrap reveal" style="--i:2"><div class="bubble">' + s.bubble + "</div>" + mascot("small") + "</div></div>";
    },
    content: function (s) {
      return '<div class="card reveal">' + cardHead(s) + s.blocks.map(function (b) {
        return '<div class="block">' + (B[b.t] ? B[b.t](b) : "") + "</div>";
      }).join("") + "</div>";
    },
    tabs: function (s) {
      return '<div class="card reveal">' + cardHead(s) + '<div class="tabbar">' + s.tabs.map(function (t, i) {
        return '<button class="tab' + (i === 0 ? " on seen" : "") + '" data-tab="' + i + '">' + t.emoji + " " + t.label + "</button>";
      }).join("") + '</div><div id="tabpanel"></div></div>';
    },
    scenario: function (s, idx) {
      var order = shuffle(range(s.options.length));
      return '<div class="card reveal">' + cardHead(s) + '<p class="lead">' + s.prompt + '</p><div class="scen">' + order.map(function (oi, k) {
        return '<button class="scen-opt reveal" style="--i:' + (k + 2) + '" data-o="' + oi + '"><span class="letter">' + LET[k] + "</span><span>" + s.options[oi].text + "</span></button>";
      }).join("") + '</div><div id="scenfb"></div></div>';
    },
    reflect: function (s) {
      return '<div class="card reveal">' + cardHead(s) + '<div class="reflect">' + s.prompts.map(function (p, i) {
        return '<div class="reveal" style="--i:' + (i + 2) + '"><label for="r_' + p.id + '">' + p.label + '</label><textarea id="r_' + p.id + '" data-r="' + p.id + '" placeholder="Type your thoughts…">' + esc(st.refl[p.id] || "") + '</textarea><div class="saved" data-saved="' + p.id + '">✓ Saved</div></div>';
      }).join("") + '</div><div class="note">🔒 ' + s.note + "</div></div>";
    },
    share: function (s) {
      var txt = notesText();
      return '<div class="card reveal">' + cardHead(s) + '<p class="lead">' + s.lead + "</p>" +
        (txt ? '<div class="share-box">' + esc(txt) + '</div><div class="block mailrow"><a class="btn btn-primary" id="shareMail" target="_blank" rel="noopener">✉️ Email my notes to ' + C.contactEmail + '</a><button class="btn btn-light" data-copy-notes="1">📋 Copy my notes</button></div>'
          : '<div class="share-box empty">You haven\'t written any notes yet. You can go back to the "Your turn" screens in Modules 2–4, or keep going and send them later.</div>') +
        "</div>";
    },
    check: function (s, idx, m) {
      var done = !!st.done[idx];
      return '<div class="card reveal"><div class="check-head"><div class="ic">🧠</div><div><div class="kicker">' + (m.number ? "Module " + m.number : "Quick check") + "</div><h2 style=\"margin:0\">" + s.title + "</h2></div></div>" +
        '<p style="margin-top:14px">Answer each question to continue. Not sure? Pick your best guess. You can try again until you get it.</p>' +
        s.questions.map(function (q, qi) {
          var order = shuffle(range(q.options.length));
          return '<div class="qcard reveal" style="--i:' + (qi + 2) + '" data-q="' + qi + '"><div class="qn">Question ' + (qi + 1) + " of " + s.questions.length + "</div><h4>" + q.q + '</h4><div class="qopts">' + order.map(function (oi, k) {
            var cls = done && oi === q.answer ? " right" : "";
            return '<button class="qopt' + cls + '" data-o="' + oi + '"' + (done ? " disabled" : "") + '><span class="letter">' + LET[k] + "</span><span>" + q.options[oi] + "</span></button>";
          }).join("") + '</div><div class="qfb">' + (done ? '<div class="fb good">✅ ' + q.why + "</div>" : "") + "</div></div>";
        }).join("") +
        '<div class="check-status' + (done ? " on" : "") + '">🎉 Nice work. Module check complete!</div></div>';
    },
    final: function () { return '<div class="final-wrap" id="finalWrap"></div>'; }
  };

  /* ---------- binders ---------- */
  function bind(entry, idx, root) {
    var s = entry.s;
    $$(".flip", root).forEach(function (f) { f.addEventListener("click", function () { f.classList.toggle("on"); }); });
    $$("[data-copy]", root).forEach(function (b) { b.addEventListener("click", function () { copy(b.getAttribute("data-copy")); }); });
    $$("[data-count]", root).forEach(countUp);

    if (s.type === "requirements") {
      $$("input[data-att]", root).forEach(function (inp) {
        inp.addEventListener("change", function () {
          var i = +inp.getAttribute("data-att");
          st.att[i] = inp.checked; inp.closest(".check-row").classList.toggle("on", inp.checked);
          if (st.att.filter(Boolean).length === s.attest.length) st.done[idx] = true; else delete st.done[idx];
          save(); updateNav();
        });
      });
    }
    if (s.type === "tabs") {
      var showTab = function (i) {
        var t = s.tabs[i];
        $$(".tab", root).forEach(function (b, k) { b.classList.toggle("on", k === i); if (k === i) b.classList.add("seen"); });
        $("#tabpanel", root).innerHTML = '<div class="tabpanel"><div class="tp-left"><div class="big">' + t.emoji + "</div><h4>" + t.label + '</h4><div class="who">' + t.who + "</div><dl><div><dt>What they do</dt><dd>" + t.does + "</dd></div><div><dt>Our goal together</dt><dd>" + t.goal + '</dd></div></dl></div><div class="tp-right"><h5>Ideas to package</h5><ul>' + t.ideas.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul></div></div>";
      };
      $$(".tab", root).forEach(function (b) { b.addEventListener("click", function () { showTab(+b.getAttribute("data-tab")); }); });
      showTab(0);
    }
    if (s.type === "scenario") {
      if (st.done[idx]) {
        var c = s.options.findIndex(function (o) { return o.correct; });
        var btn = $('.scen-opt[data-o="' + c + '"]', root); if (btn) btn.classList.add("right");
        $("#scenfb", root).innerHTML = '<div class="fb good">✅ ' + s.options[c].feedback + "</div>";
      }
      $$(".scen-opt", root).forEach(function (b) {
        b.addEventListener("click", function () {
          var o = s.options[+b.getAttribute("data-o")];
          b.classList.remove("wrong"); void b.offsetWidth;
          b.classList.add(o.correct ? "right" : "wrong");
          $("#scenfb", root).innerHTML = '<div class="fb ' + (o.correct ? "good" : "bad") + '">' + (o.correct ? "✅ " : "🤔 ") + o.feedback + "</div>";
          if (o.correct) { $$(".scen-opt", root).forEach(function (x) { x.disabled = true; }); st.done[idx] = true; save(); updateNav(); burst(b); }
        });
      });
    }
    if (s.type === "reflect") {
      $$("textarea[data-r]", root).forEach(function (ta) {
        var t;
        ta.addEventListener("input", function () {
          var id = ta.getAttribute("data-r"); st.refl[id] = ta.value;
          clearTimeout(t); t = setTimeout(function () { save(); var sv = $('[data-saved="' + id + '"]', root); sv.classList.add("on"); setTimeout(function () { sv.classList.remove("on"); }, 1400); }, 600);
        });
      });
    }
    if (s.type === "share") {
      var a = $("#shareMail", root);
      if (a) {
        var body = notesText(); if (body.length > 1800) body = body.slice(0, 1800) + "\n…(trimmed; full notes copied separately)";
        a.href = "mailto:" + C.contactEmail + "?subject=" + encodeURIComponent(s.subject + (st.name ? " (" + st.name + ")" : "")) + "&body=" + encodeURIComponent("Hi SingleStore Partners team,\n\nHere are my Training Camp notes:\n\n" + body + "\n\nThanks!");
      }
      $$("[data-copy-notes]", root).forEach(function (b) { b.addEventListener("click", function () { copy(notesText()); }); });
    }
    if (s.type === "check") {
      $$(".qcard", root).forEach(function (card) {
        var q = s.questions[+card.getAttribute("data-q")];
        $$(".qopt", card).forEach(function (b) {
          b.addEventListener("click", function () {
            var oi = +b.getAttribute("data-o");
            if (oi === q.answer) {
              b.classList.add("right"); $$(".qopt", card).forEach(function (x) { x.disabled = true; });
              $(".qfb", card).innerHTML = '<div class="fb good">✅ ' + q.why + "</div>";
              card.setAttribute("data-ok", "1");
              if ($$(".qcard", root).every(function (c) { return c.getAttribute("data-ok") === "1"; })) {
                st.done[idx] = true; save(); updateNav(); $(".check-status", root).classList.add("on"); confetti(60);
              }
            } else {
              b.classList.remove("wrong"); void b.offsetWidth; b.classList.add("wrong"); b.disabled = true;
              $(".qfb", card).innerHTML = '<div class="fb bad">🤔 Not quite. Give it another try.</div>';
            }
          });
        });
      });
      if (st.done[idx]) $$(".qcard", root).forEach(function (c) { c.setAttribute("data-ok", "1"); });
    }
    if (s.type === "final") renderFinal();
  }

  /* ---------- final certification ---------- */
  function renderFinal() {
    var w = $("#finalWrap");
    if (!fin) fin = { phase: st.passed ? "result" : "intro", score: st.passed ? st.best : null, justNow: false };
    if (fin.phase === "intro") {
      w.innerHTML = '<div class="card reveal"><div class="check-head"><div class="ic">🏆</div><div><div class="kicker">Final certification</div><h2 style="margin:0">Show what you know</h2></div></div>' +
        '<ul class="rules-list"><li><span>📝</span>' + C.final.length + ' questions, all drawn from the modules you just finished</li><li><span>🎯</span>Score 80% or higher (' + Math.ceil(C.final.length * C.passingScore / 100) + " of " + C.final.length + ') to pass</li><li><span>🔁</span>Didn\'t pass? Review and retake as many times as you need</li><li><span>📜</span>Pass to earn your certificate, valid for 12 months</li></ul>' +
        '<div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn btn-ghost" style="background:#f2ebfa;color:#360061" id="fBack">← Review modules</button><button class="btn btn-go" id="fStart">Start certification <span class="arrow">→</span></button></div></div>';
      $("#fStart").onclick = function () {
        fin = { phase: "q", order: shuffle(range(C.final.length)), cur: 0, ans: {}, opt: C.final.map(function (q) { return shuffle(range(q.options.length)); }) };
        renderFinal();
      };
      $("#fBack").onclick = function () { go(firstIdx(mods.length - 2)); };
    } else if (fin.phase === "q") {
      var n = C.final.length, qi = fin.order[fin.cur], q = C.final[qi], sel = fin.ans[qi];
      w.innerHTML = '<div class="card reveal"><div class="fprog"><div class="bar"><i style="width:' + Math.round((fin.cur) / n * 100) + '%"></i></div><span>Question ' + (fin.cur + 1) + " of " + n + "</span></div>" +
        "<h2 style=\"font-size:26px\">" + q.q + '</h2><div class="qopts" style="margin-top:16px">' + fin.opt[qi].map(function (oi, k) {
          return '<button class="qopt' + (sel === oi ? " sel" : "") + '" data-o="' + oi + '"><span class="letter">' + LET[k] + "</span><span>" + q.options[oi] + "</span></button>";
        }).join("") + '</div><div class="fnav"><button class="btn btn-ghost" style="background:#f2ebfa;color:#360061" id="fPrev"' + (fin.cur === 0 ? " disabled" : "") + '>← Previous</button>' +
        '<button class="btn ' + (fin.cur === n - 1 ? "btn-go" : "btn-primary") + '" id="fNext"' + (sel == null ? " disabled" : "") + ">" + (fin.cur === n - 1 ? "Submit answers 🏁" : 'Next <span class="arrow">→</span>') + "</button></div></div>";
      $$(".qopt", w).forEach(function (b) {
        b.onclick = function () { fin.ans[qi] = +b.getAttribute("data-o"); $$(".qopt", w).forEach(function (x) { x.classList.toggle("sel", x === b); }); $("#fNext").disabled = false; };
      });
      $("#fPrev").onclick = function () { fin.cur--; renderFinal(); };
      $("#fNext").onclick = function () { if (fin.cur < n - 1) { fin.cur++; renderFinal(); } else grade(); };
    } else {
      renderResult(w);
    }
    $("#stage").scrollTop = 0;
  }

  function grade() {
    var n = C.final.length, correct = 0, missed = {};
    C.final.forEach(function (q, i) { if (fin.ans[i] === q.answer) correct++; else missed[q.m] = true; });
    var pct = Math.round(correct / n * 100), passed = pct >= C.passingScore;
    fin = { phase: "result", score: pct, correct: correct, n: n, missed: Object.keys(missed), justNow: true };
    st.best = Math.max(st.best || 0, pct);
    S.set("cmi.core.score.min", "0"); S.set("cmi.core.score.max", "100"); S.set("cmi.core.score.raw", String(st.passed ? Math.max(st.best, pct) : pct));
    if (passed) {
      st.passed = true; st.date = new Date().toISOString().slice(0, 10);
      S.set("cmi.core.lesson_status", "passed");
    } else if (!st.passed) {
      S.set("cmi.core.lesson_status", "incomplete");
    }
    save(); renderFinal(); renderSidebar(); updateProgress();
  }

  function fmtDate(iso, addYears) {
    var d = iso ? new Date(iso + "T12:00:00") : new Date();
    if (addYears) d.setFullYear(d.getFullYear() + addYears);
    return d.toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
  }

  function renderResult(w) {
    var pct = fin.score == null ? st.best : fin.score;
    var passed = pct >= C.passingScore;
    var circ = 2 * Math.PI * 82;
    var ring = '<div class="ring"><svg viewBox="0 0 190 190"><defs><linearGradient id="ringgrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#D199FF"/><stop offset="1" stop-color="' + (passed ? "#A1FF28" : "#FF8678") + '"/></linearGradient></defs><circle class="bg" cx="95" cy="95" r="82" fill="none" stroke-width="14"/><circle class="fg" id="ringfg" cx="95" cy="95" r="82" fill="none" stroke-width="14" stroke-dasharray="' + circ + '" stroke-dashoffset="' + circ + '"/></svg><div class="val"><div><span id="ringval">0</span>%<small>Your score</small></div></div></div>';
    var html = '<div class="results reveal">' + ring;
    if (passed) {
      html += '<h1 style="font-size:44px">You\'re certified! 🎉</h1><p class="lead" style="margin:0 auto 6px">Welcome to the team. You\'re officially ready to sell SingleStore.</p>' +
        '<div class="cert" id="cert"><div class="seal">🐿️</div><div class="brandline">' + $(".brand svg").outerHTML + 'SingleStore</div>' +
        '<div class="ctitle">Certificate of completion</div>' +
        '<div class="cname">' + (st.name ? esc(st.name) : '<input id="certName" placeholder="Type your name" aria-label="Your name">') + "</div>" +
        '<p class="ctext">has completed <b>SingleStore Partner Training Camp</b><br>and is certified to sell SingleStore.</p>' +
        '<div class="cmeta"><div>Completed<b>' + fmtDate(st.date) + "</b></div><div>Valid through<b>" + fmtDate(st.date, 1) + "</b></div><div>Score<b>" + pct + "%</b></div></div></div>" +
        '<div class="next-steps"><div>🗂️<b>Your digital room</b>Watch your inbox. Your partner collateral comes next.</div><div>📅<b>Share your events</b>Send upcoming events to ' + C.contactEmail + " early so we can plan together.</div><div>🔁<b>Recertify yearly</b>Renew by " + fmtDate(st.date, 1) + " to keep selling.</div></div>" +
        '<div class="actions"><button class="btn btn-go" id="printCert">🖨️ Print or save certificate</button><button class="btn btn-ghost" id="reviewBtn">Review the course</button></div>';
    } else {
      var missedNames = (fin.missed || []).map(function (id) { var m = mods.filter(function (x) { return x.id === id; })[0]; return m ? m.emoji + " " + (m.number ? "Module " + m.number + ": " : "") + m.short : id; });
      html += '<h1 style="font-size:40px">So close. Let\'s run it back 💪</h1><p class="lead" style="margin:0 auto">You need ' + C.passingScore + "% to pass. You got " + (fin.correct != null ? fin.correct + " of " + fin.n : pct + "%") + " right.</p>" +
        (missedNames.length ? '<div class="missed"><p style="color:rgba(255,255,255,.7);margin:18px 0 8px">Worth a quick review:</p><ul>' + missedNames.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul></div>" : "") +
        '<div class="actions"><button class="btn btn-go" id="retake">🔁 Retake certification</button><button class="btn btn-ghost" id="reviewBtn">Review the modules</button></div>';
    }
    html += "</div>";
    w.innerHTML = html;
    var fg = $("#ringfg"); requestAnimationFrame(function () { setTimeout(function () { fg.style.strokeDashoffset = circ * (1 - pct / 100); }, 80); });
    animateNum($("#ringval"), pct, 1400);
    if (passed) {
      if (fin.justNow !== false) { setTimeout(function () { confetti(220); }, 500); fin.justNow = false; }
      $("#printCert").onclick = function () { window.print(); };
      var ni = $("#certName"); if (ni) ni.addEventListener("change", function () { st.name = ni.value.trim(); save(); });
    } else {
      $("#retake").onclick = function () { fin = { phase: "intro" }; renderFinal(); };
    }
    $("#reviewBtn").onclick = function () { go(firstIdx(1)); };
  }

  /* ---------- navigation ---------- */
  function canAdvance(i) {
    var t = flat[i].s.type;
    if (t === "requirements" || t === "check" || t === "scenario") return !!st.done[i];
    return i < FINAL_IDX;
  }
  function gateText(i) {
    var t = flat[i].s.type;
    if (st.done[i]) return "";
    if (t === "requirements") return "Confirm both agreements to continue";
    if (t === "check") return "Answer every question to continue";
    if (t === "scenario") return "Pick the best fit to continue";
    return "";
  }
  function go(i) {
    if (i < 0 || i >= flat.length) return;
    if (i > st.max + 1) return;
    if (i > st.max && !canAdvance(st.max)) return;
    st.pos = i; st.max = Math.max(st.max, i);
    if (flat[i].s.type !== "final") fin = fin && fin.phase === "q" ? null : fin;
    save(); render();
    $("#sidebar").classList.remove("open");
  }
  function updateNav() {
    var i = st.pos, t = flat[i].s.type;
    var next = $("#nextBtn"), back = $("#backBtn");
    $("#navbar").style.display = t === "final" ? "none" : "";
    back.style.visibility = i === 0 ? "hidden" : "visible";
    var ok = canAdvance(i);
    next.disabled = !ok;
    $("#gateHint").textContent = ok ? "" : gateText(i);
    var nextEntry = flat[i + 1];
    next.className = "btn " + (t === "hero" || (nextEntry && nextEntry.s.type === "final") ? "btn-go" : "btn-primary");
    var label = 'Next <span class="arrow">→</span>';
    if (t === "hero") label = 'Let\'s go <span class="arrow">→</span>';
    else if (t === "intro") label = 'Start module <span class="arrow">→</span>';
    else if (nextEntry && nextEntry.s.type === "final") label = 'On to certification 🏆';
    else if (nextEntry && nextEntry.mi !== flat[i].mi) label = 'Next module <span class="arrow">→</span>';
    next.innerHTML = label;
    // dots for current module
    var mi = flat[i].mi, a = firstIdx(mi), b = lastIdx(mi), d = "";
    for (var k = a; k <= b; k++) d += '<span class="' + (k === i ? "on" : k <= st.max ? "seen" : "") + '"></span>';
    $("#dots").innerHTML = d;
    if (ok && i === st.max && i < FINAL_IDX) { /* allow sidebar to show next as unlocked */ }
    renderSidebar(); updateProgress();
  }
  function renderSidebar() {
    var html = mods.map(function (m, mi) {
      var a = firstIdx(mi), b = lastIdx(mi);
      var unlocked = a <= st.max || (a === st.max + 1 && canAdvance(st.max));
      var done = m.id === "cert" ? st.passed : (st.max > b || (st.max === b && canAdvance(b)));
      var active = flat[st.pos].mi === mi;
      var cls = "mod" + (active ? " active" : "") + (done ? " done" : "") + (!unlocked ? " locked" : "");
      return '<button class="' + cls + '" data-mi="' + mi + '"' + (unlocked ? "" : " disabled") + '><span class="em">' + m.emoji + '</span><span class="meta"><span class="name">' + (m.number ? m.number + ". " : "") + m.short + '</span><span class="mins">' + m.minutes + ' min</span></span><span class="state">' + (done ? "✓" : "") + "</span></button>";
    }).join("");
    $("#modList").innerHTML = html;
    $$("#modList .mod").forEach(function (b) { b.onclick = function () { go(firstIdx(+b.getAttribute("data-mi"))); }; });
  }
  function updateProgress() {
    var pct = st.passed ? 100 : Math.min(97, Math.round(st.max / FINAL_IDX * 95));
    $("#progFill").style.width = pct + "%"; $("#progText").textContent = pct + "% complete";
  }
  function render() {
    var e = flat[st.pos], el = $("#screen");
    el.innerHTML = (R[e.s.type] || R.content)(e.s, st.pos, e.m);
    $("#stage").scrollTop = 0;
    bind(e, st.pos, el);
    updateNav();
  }

  /* ---------- helpers ---------- */
  function notesText() {
    var out = [];
    C.modules.forEach(function (m) {
      m.screens.forEach(function (s) {
        if (s.type !== "reflect") return;
        var lines = s.prompts.filter(function (p) { return (st.refl[p.id] || "").trim(); }).map(function (p) { return "• " + p.label + "\n  " + st.refl[p.id].trim(); });
        if (lines.length) out.push((m.number ? "Module " + m.number + ": " : "") + m.short + "\n" + lines.join("\n"));
      });
    });
    return out.join("\n\n");
  }
  function toast(msg) { var t = $("#toast"); t.textContent = msg; t.classList.add("on"); setTimeout(function () { t.classList.remove("on"); }, 1800); }
  function copy(text) {
    var done = function () { toast("Copied to clipboard ✓"); };
    try {
      if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(text).then(done, fallback); return; }
    } catch (e) {}
    fallback();
    function fallback() { var ta = document.createElement("textarea"); ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0"; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); done(); } catch (e) { toast("Select and copy manually"); } ta.remove(); }
  }
  function animateNum(el, to, ms, suffix) {
    if (!el) return; var t0 = performance.now();
    (function step(t) { var p = Math.min(1, (t - t0) / ms), e = 1 - Math.pow(1 - p, 3); el.textContent = Math.round(to * e) + (suffix || ""); if (p < 1) requestAnimationFrame(step); })(t0);
  }
  function countUp(el) {
    var m = String(el.getAttribute("data-count")).match(/^(\d+)(.*)$/);
    if (!m) return; el.textContent = "0" + m[2];
    setTimeout(function () { animateNum(el, +m[1], 1200, m[2]); }, 300);
  }

  /* confetti */
  var cv = $("#confetti"), cx = cv.getContext("2d"), parts = [], raf = null;
  var COLORS = ["#820DDF", "#D199FF", "#A1FF28", "#FFCB2E", "#4B47FF", "#ffffff", "#FF8678"];
  function sizeCv() { cv.width = innerWidth * devicePixelRatio; cv.height = innerHeight * devicePixelRatio; cx.setTransform(devicePixelRatio, 0, 0, devicePixelRatio, 0, 0); }
  addEventListener("resize", sizeCv); sizeCv();
  function confetti(n, ox, oy) {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    for (var i = 0; i < n; i++) {
      parts.push({ x: ox != null ? ox : innerWidth * (0.2 + Math.random() * 0.6), y: oy != null ? oy : innerHeight * 0.35, vx: (Math.random() - 0.5) * 12, vy: -Math.random() * 13 - 4, g: 0.32, s: 5 + Math.random() * 7, r: Math.random() * 6, vr: (Math.random() - 0.5) * 0.3, c: COLORS[i % COLORS.length], life: 0, shape: Math.random() > 0.5 });
    }
    if (!raf) tick();
  }
  function burst(el) { var r = el.getBoundingClientRect(); confetti(40, r.left + r.width / 2, r.top + r.height / 2); }
  function tick() {
    cx.clearRect(0, 0, innerWidth, innerHeight);
    parts = parts.filter(function (p) { return p.y < innerHeight + 40 && p.life < 260; });
    parts.forEach(function (p) {
      p.vy += p.g; p.vx *= 0.99; p.x += p.vx; p.y += p.vy; p.r += p.vr; p.life++;
      cx.save(); cx.translate(p.x, p.y); cx.rotate(p.r); cx.fillStyle = p.c;
      if (p.shape) cx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); else { cx.beginPath(); cx.arc(0, 0, p.s / 3, 0, 6.3); cx.fill(); }
      cx.restore();
    });
    raf = parts.length ? requestAnimationFrame(tick) : null;
    if (!raf) cx.clearRect(0, 0, innerWidth, innerHeight);
  }

  /* ---------- wire up ---------- */
  $("#nextBtn").onclick = function () { if (canAdvance(st.pos)) go(st.pos + 1); };
  $("#backBtn").onclick = function () { go(st.pos - 1); };
  $("#menuBtn").onclick = function () { $("#sidebar").classList.toggle("open"); };
  document.addEventListener("keydown", function (e) {
    var tag = (document.activeElement && document.activeElement.tagName) || "";
    if (/INPUT|TEXTAREA/.test(tag) || flat[st.pos].s.type === "final") return;
    if (e.key === "ArrowRight" && canAdvance(st.pos)) go(st.pos + 1);
    if (e.key === "ArrowLeft") go(st.pos - 1);
  });

  load();
  render();
})();
