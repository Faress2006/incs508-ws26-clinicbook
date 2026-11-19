/* ClinicBook prototype – app shell (plain JS, no build step, works from file://). */
(function () {
  "use strict";

  /* ---------- Storage (browser storage with in-memory fallback) ---------- */
  var memory = {};
  var Store = {
    get: function (key, fallback) {
      try {
        var raw = localStorage.getItem("clinicbook:" + key);
        return raw === null ? fallback : JSON.parse(raw);
      } catch (e) { return key in memory ? memory[key] : fallback; }
    },
    set: function (key, value) {
      memory[key] = value;
      try { localStorage.setItem("clinicbook:" + key, JSON.stringify(value)); } catch (e) { /* memory only */ }
    },
    clear: function () {
      memory = {};
      try {
        Object.keys(localStorage).forEach(function (k) { if (k.indexOf("clinicbook:") === 0) localStorage.removeItem(k); });
      } catch (e) { /* ignore */ }
    }
  };

  /* ---------- Simulated clock (lets the TA jump ahead in time) ---------- */
  var Clock = {
    now: function () {
      var offset = Store.get("clockOffset", 0);
      return new Date(Date.now() + offset);
    },
    setTo: function (date) { Store.set("clockOffset", date.getTime() - Date.now()); },
    reset: function () { Store.set("clockOffset", 0); }
  };

  /* ---------- Simulated notifications (no real email/SMS is sent) ---------- */
  var Outbox = {
    send: function (toUserId, channel, subject, body) {
      var list = Store.get("outbox", []);
      list.unshift({ to: toUserId, channel: channel, subject: subject, body: body, at: Clock.now().toISOString() });
      Store.set("outbox", list);
      toast("Simulated " + channel + " sent");
    },
    all: function () { return Store.get("outbox", []); }
  };

  /* ---------- Session ---------- */
  function currentUser() {
    var id = Store.get("session", null);
    return DEMO_ACCOUNTS.filter(function (a) { return a.id === id; })[0] || null;
  }

  /* ---------- Helpers ---------- */
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  // reqTag("R04") → small label linking to the traceability page
  function reqTag(id) {
    return '<a class="req-tag" href="#trace" title="Requirement ' + id + '">' + id + "</a>";
  }
  function slot(title, who) {
    return '<section class="slot"><h2>' + esc(title) + "</h2>" +
      "<p class=\"note\">This area will hold the " + esc(who) +
      " features from the team’s SRS (F1–F5). It stays empty until the SRS is final.</p></section>";
  }
  var toastTimer;
  function toast(msg) {
    var t = document.getElementById("toast");
    t.textContent = msg; t.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove("show"); }, 2200);
  }
  function fmt(date) {
    return date.toLocaleString("en-GB", { weekday: "short", day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
  }

  /* ---------- Navigation per role ---------- */
  var NAV = {
    patient:   [["#patient-home", "My appointments"]],
    reception: [["#reception-home", "Today’s schedule"]],
    clinician: [["#clinician-home", "My schedule"]]
  };
  var SHARED_NAV = [["#trace", "Requirement traceability"], ["#outbox", "Sent messages (simulated)"]];

  function renderNav(user, route) {
    var nav = document.getElementById("sidenav");
    var items = NAV[user.role].map(link).join("") + '<div class="nav-sep" role="separator"></div>' + SHARED_NAV.map(link).join("");
    nav.innerHTML = items;
    function link(pair) {
      return '<a href="' + pair[0] + '"' + (pair[0] === route ? ' aria-current="page"' : "") + ">" + esc(pair[1]) + "</a>";
    }
  }

  /* ---------- Views ---------- */
  var Views = {
    login: function () {
      return '<div class="login"><div class="uni-frame">' +
        '<div class="uni-head">University account login (simulated)</div>' +
        '<div class="uni-body">' +
        "<p>Sign in with your university account to use ClinicBook.</p>" +
        '<p class="note">In this prototype, choose a demo account below. In the real system this page would be the university’s own login.</p>' +
        '<ul class="account-list">' +
        DEMO_ACCOUNTS.map(function (a) {
          return '<li><button type="button" data-login="' + a.id + '"><span>' + esc(a.name) +
            "</span><small>" + esc(a.group) + " · " + esc(a.uniId) + "</small></button></li>";
        }).join("") +
        "</ul></div></div></div>";
    },
    "patient-home": function (u) {
      return "<h1>My appointments</h1><p>Hello " + esc(u.name.split(" ")[0]) + ".</p>" + slot("Patient features", "patient");
    },
    "reception-home": function () {
      return "<h1>Today’s schedule</h1><p class=\"note\">" + fmt(Clock.now()) + "</p>" + slot("Reception features", "reception");
    },
    "clinician-home": function (u) {
      return "<h1>My schedule</h1><p>" + esc(u.name) + ", " + esc(u.group) + "</p>" + slot("Clinician features", "clinician");
    },
    trace: function () {
      var filled = REQUIREMENTS.filter(function (r) { return r.text; }).length;
      var rows = REQUIREMENTS.map(function (r) {
        return "<tr><td><strong>" + r.id + "</strong></td><td>" + (esc(r.text) || '<span class="status-open">From SRS</span>') +
          "</td><td>" + esc(r.type) + "</td><td>" + esc(r.feature) + "</td><td>" +
          (r.where ? '<a href="' + esc(r.where) + '">Open</a>' : '<span class="status-open">Not built yet</span>') +
          "</td><td>" + esc(r.howToDemo) + "</td></tr>";
      }).join("");
      var feats = FEATURES.map(function (f) {
        return "<tr><td><strong>" + f.id + "</strong></td><td>" + (esc(f.name) || '<span class="status-open">From SRS</span>') + "</td><td>" + esc(f.description) + "</td></tr>";
      }).join("");
      return "<h1>Requirement traceability</h1>" +
        "<p>Each requirement from the SRS, and where it is demonstrated in this prototype. " + filled + " of 15 filled in.</p>" +
        "<h2>Features</h2><div class=\"table-wrap\"><table><thead><tr><th>ID</th><th>Feature</th><th>Description</th></tr></thead><tbody>" + feats + "</tbody></table></div>" +
        "<h2>Requirements</h2><div class=\"table-wrap\"><table><thead><tr><th>ID</th><th>Requirement</th><th>Type</th><th>Feature</th><th>In prototype</th><th>How to demonstrate</th></tr></thead><tbody>" + rows + "</tbody></table></div>";
    },
    outbox: function () {
      var list = Outbox.all();
      if (!list.length) return "<h1>Sent messages (simulated)</h1><p>No messages yet. Messages the system sends (for example reminders) appear here instead of going to a real inbox or phone.</p>";
      return "<h1>Sent messages (simulated)</h1><div class=\"table-wrap\"><table><thead><tr><th>When</th><th>To</th><th>Channel</th><th>Message</th></tr></thead><tbody>" +
        list.map(function (m) {
          var who = DEMO_ACCOUNTS.filter(function (a) { return a.id === m.to; })[0];
          return "<tr><td>" + fmt(new Date(m.at)) + "</td><td>" + esc(who ? who.name : m.to) + "</td><td>" + esc(m.channel) +
            "</td><td><strong>" + esc(m.subject) + "</strong><br>" + esc(m.body) + "</td></tr>";
        }).join("") + "</tbody></table></div>";
    }
  };

  /* ---------- Router ---------- */
  function render() {
    var user = currentUser();
    var route = location.hash || "";
    var view = document.getElementById("view");
    var layout = document.getElementById("layout");

    document.getElementById("topbar").hidden = !user;
    document.getElementById("sidenav").hidden = !user;
    layout.classList.toggle("no-nav", !user);

    if (!user) { view.innerHTML = Views.login(); return; }

    var home = NAV[user.role][0][0];
    var allowed = NAV[user.role].concat(SHARED_NAV).map(function (p) { return p[0]; });
    if (allowed.indexOf(route) === -1) { location.replace(home); return; } // block other roles' pages

    document.getElementById("user-name").textContent = user.name;
    document.getElementById("user-role").textContent = user.group;
    renderNav(user, route);
    view.innerHTML = Views[route.slice(1)](user);
    view.focus();
  }

  /* ---------- Events ---------- */
  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-login]");
    if (btn) {
      Store.set("session", btn.getAttribute("data-login"));
      location.hash = "";
      render();
    }
  });
  document.getElementById("logout").addEventListener("click", function () {
    Store.set("session", null); location.hash = ""; render();
  });

  var clockInput = document.getElementById("sim-clock");
  function showClock() {
    var d = Clock.now();
    var local = new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16);
    clockInput.value = local;
  }
  clockInput.addEventListener("change", function () {
    if (clockInput.value) { Clock.setTo(new Date(clockInput.value)); toast("Simulated time changed"); render(); }
  });
  document.getElementById("clock-now").addEventListener("click", function () { Clock.reset(); showClock(); render(); toast("Using real time"); });

  var tagToggle = document.getElementById("toggle-tags");
  tagToggle.checked = Store.get("showTags", true);
  document.body.classList.toggle("hide-tags", !tagToggle.checked);
  tagToggle.addEventListener("change", function () {
    Store.set("showTags", tagToggle.checked);
    document.body.classList.toggle("hide-tags", !tagToggle.checked);
  });

  document.getElementById("reset-data").addEventListener("click", function () {
    if (!confirm("Reset all demo data and log out?")) return;
    Store.clear(); location.hash = ""; showClock(); render(); toast("Demo data reset");
  });

  window.addEventListener("hashchange", render);

  // Shared helpers for the feature code added after the SRS is final
  window.ClinicBook = { Store: Store, Clock: Clock, Outbox: Outbox, currentUser: currentUser, reqTag: reqTag, esc: esc, fmt: fmt, toast: toast, Views: Views, NAV: NAV, render: render };

  showClock();
  render();
})();
