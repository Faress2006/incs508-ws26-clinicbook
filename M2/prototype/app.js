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
  // reqTag("R01") → small label linking to the traceability page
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
    patient:   [["#my-appointments", "My appointments"], ["#book", "Book appointment"]],
    reception: [["#reception-home", "Today’s schedule"]],
    clinician: [["#clinician-home", "My schedule"]]
  };
  var SHARED_NAV = [["#trace", "Requirement traceability"], ["#outbox", "Sent messages (simulated)"]];
  // Pages a role may open by link even though they are not in its menu (B: change, D: reception info)
  var EXTRA_ROUTES = { patient: ["#change-appointment", "#cannot-change-online"] };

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
    "my-appointments": function (u) {
      // R16: the signed-in patient's upcoming bookings only
      var now = Clock.now();
      var myBookings = Store.get("slots", []).filter(function (s) {
        return s.booked && s.bookedBy === u.id && !s.canceled && slotDate(s) > now;
      }).sort(function (a, b) { return (a.date + a.time).localeCompare(b.date + b.time); });

      var rows = "";
      if (myBookings.length === 0) {
        rows = '<tr><td colspan="6" class="note">No upcoming appointments. <a href="#book">Book one now</a>.</td></tr>';
      } else {
        myBookings.forEach(function (s) {
          var type = typeOf(s), clin = clinicianOf(s);
          // ≥ cutoff: Cancel (D handles data-cancel) and Change (B handles data-change); < cutoff: reception info (D)
          var action = canChangeOnline(s)
            ? '<button class="btn btn-quiet" data-cancel="' + s.id + '">Cancel</button> ' + reqTag("R10") +
              ' <button class="btn btn-quiet" data-change="' + s.id + '">Change</button> ' + reqTag("R19")
            : '<a href="#cannot-change-online?slot=' + encodeURIComponent(s.id) + '">Contact reception</a> ' +
              reqTag("R17") + " " + reqTag("R25");
          rows += "<tr>" +
            "<td>" + esc(s.date) + "</td>" +
            "<td>" + esc(s.time) + "</td>" +
            "<td>" + esc(type ? type.name : s.typeId) + "</td>" +
            "<td>" + esc(clin ? clin.name : "") + "</td>" +
            "<td>" + esc(s.bookingRef) + "</td>" +
            "<td>" + action + "</td></tr>";
        });
      }

      return "<h1>My Appointments " + reqTag("R16") + "</h1>" +
        '<p><a href="#book" class="btn">Book new appointment</a></p>' +
        '<div class="table-wrap"><table>' +
        "<thead><tr><th>Date</th><th>Time</th><th>Type</th><th>Clinician</th><th>Reference " + reqTag("R24") + "</th><th>Action</th></tr></thead>" +
        "<tbody>" + rows + "</tbody></table></div>";
    },

    "book": function (u) {
      var CB = window.ClinicBook;
      var slots = CB.Store.get("slots", []);
      if (!slots || slots.length === 0) {
        slots = generateDemoSlots();
        CB.Store.set("slots", slots);
      }

      var selectedType = CB.Store.get("selectedType", "");
      var selectedSlot = CB.Store.get("selectedSlot", "");

      // Step 1: Choose type
      var typeButtons = APPOINTMENT_TYPES.map(function (t) {
        var cls = t.id === selectedType ? "btn" : "btn btn-quiet";
        return '<button class="' + cls + '" data-select-type="' + t.id + '">' + CB.esc(t.name) + ' (' + t.duration + ' min)</button>';
      }).join(" ");

      var html = "<h1>Book Appointment " + CB.reqTag("R01") + "</h1>" +
        "<h2>1. Choose appointment type</h2>" +
        '<div style="display:flex;gap:.5rem;flex-wrap:wrap;margin-bottom:1rem">' + typeButtons + "</div>";

      if (!selectedType) return html + '<p class="note">Select an appointment type above to see available slots.</p>';

      // Step 2: free slots of the chosen type from now until CLINIC_INFO.windowDays ahead (R01, BR-03)
      var type = APPOINTMENT_TYPES.filter(function (t) { return t.id === selectedType; })[0];
      var available = freeSlotsOfType(selectedType);

      // Group by date
      var byDate = {};
      available.forEach(function (s) {
        if (!byDate[s.date]) byDate[s.date] = [];
        byDate[s.date].push(s);
      });
      var dates = Object.keys(byDate).sort();

      html += "<h2>2. Pick a slot " + CB.reqTag("R01") + " " + CB.reqTag("R02") + "</h2>";

      if (dates.length === 0) {
        html += '<p class="note">No free slots for this type in the next ' + CLINIC_INFO.windowDays + " days.</p>";
      } else {
        html += '<div class="table-wrap"><table><thead><tr><th>Date</th><th>Time</th><th>Clinician</th><th></th></tr></thead><tbody>';
        dates.forEach(function (date) {
          byDate[date].forEach(function (s) {
            var clin = clinicianOf(s);
            var isSelected = s.id === selectedSlot;
            html += "<tr" + (isSelected ? ' style="background:var(--accent-soft)"' : "") + ">" +
              "<td>" + CB.esc(s.date) + "</td>" +
              "<td>" + CB.esc(s.time) + "</td>" +
              "<td>" + CB.esc(clin ? clin.name : "") + "</td>" +
              '<td><button class="' + (isSelected ? "btn" : "btn btn-quiet") + '" data-select-slot="' + s.id + '">' + (isSelected ? "Selected" : "Select") + "</button></td>" +
              "</tr>";
          });
        });
        html += "</tbody></table></div>";
      }

      // Step 3: Review (date, time, type, clinician) and confirm (R03)
      if (selectedSlot) {
        var chosen = slotById(selectedSlot);
        if (chosen && chosen.booked) {
          html += '<p class="note">' + SLOT_TAKEN_MSG + " " + CB.reqTag("R02") + "</p>";   // R02
        } else if (chosen) {
          var chosenClin = clinicianOf(chosen);
          html += "<h2>3. Review and confirm " + CB.reqTag("R03") + "</h2>" +
            '<div class="slot" style="border-color:var(--accent)">' +
            "<p><strong>Date:</strong> " + CB.esc(chosen.date) + "</p>" +
            "<p><strong>Time:</strong> " + CB.esc(chosen.time) + "</p>" +
            "<p><strong>Type:</strong> " + CB.esc(type ? type.name : "") + "</p>" +
            "<p><strong>Clinician:</strong> " + CB.esc(chosenClin ? chosenClin.name : "To be assigned") + "</p>" +
            '<p><button class="btn" data-confirm-booking="' + chosen.id + '">Confirm Booking</button></p>' +
            "</div>";
        }
      }

      return html;
    },
    "reception-home": function () {
      return "<h1>Today’s schedule</h1><p class=\"note\">" + fmt(Clock.now()) + "</p>" + slot("Reception features", "reception");
    },
    "clinician-home": function (u) {
      return "<h1>My schedule</h1><p>" + esc(u.name) + ", " + esc(u.group) + "</p>" + slot("Clinician features", "clinician");
    },
    trace: function () {
      // SRS v2.0 status per requirement (filled by E in data.js): new / modified / unchanged / deleted
      var DELETED_ROW = ' style="color:var(--ink-soft)"';
      var STRIKE = ' style="text-decoration:line-through"';
      var LABEL = 'display:inline-block;font-size:.75rem;font-weight:700;border-radius:4px;padding:0 .35rem;';
      function statusCell(status) {
        if (status === "deleted") return '<span style="' + LABEL + 'border:1px solid var(--ink-soft)">deleted in v2.0</span>';
        if (status === "new") return '<span style="' + LABEL + 'background:var(--accent-soft);color:var(--accent);border:1px solid var(--accent)">new</span>';
        return esc(status);
      }
      function strikeIf(deleted, html) { return deleted ? "<span" + STRIKE + ">" + html + "</span>" : html; }

      var active = REQUIREMENTS.filter(function (r) { return (r.status || "") !== "deleted"; }).length;
      var rows = REQUIREMENTS.map(function (r) {
        var status = r.status || "", del = status === "deleted";
        return "<tr" + (del ? DELETED_ROW : "") + "><td><strong>" + strikeIf(del, esc(r.id)) + "</strong></td>" +
          "<td>" + strikeIf(del, esc(r.text) || '<span class="status-open">From SRS</span>') + "</td>" +
          "<td>" + esc(r.type) + "</td><td>" + esc(r.feature) + "</td><td>" + statusCell(status) + "</td>" +
          "<td>" + (r.where ? esc(r.where) : '<span class="status-open">Not built yet</span>') + "</td>" +
          "<td>" + esc(r.howToDemo) + "</td></tr>";
      }).join("");
      var feats = FEATURES.map(function (f) {
        return "<tr" + (f.deleted ? DELETED_ROW : "") + "><td><strong>" + strikeIf(f.deleted, esc(f.id)) + "</strong></td>" +
          "<td>" + strikeIf(f.deleted, esc(f.name) || '<span class="status-open">From SRS</span>') +
          (f.deleted ? " " + statusCell("deleted") : "") + "</td><td>" + esc(f.description) + "</td></tr>";
      }).join("");
      return "<h1>Requirement traceability</h1>" +
        "<p>Each requirement from the SRS v2.0, its status in this version, and where it is demonstrated in this prototype. " +
        REQUIREMENTS.length + " requirements, " + active + " active.</p>" +
        "<h2>Features</h2><div class=\"table-wrap\"><table><thead><tr><th>ID</th><th>Feature</th><th>Description</th></tr></thead><tbody>" + feats + "</tbody></table></div>" +
        "<h2>Requirements</h2><div class=\"table-wrap\"><table><thead><tr><th>ID</th><th>Requirement</th><th>Type</th><th>Feature</th><th>Status (v2.0)</th><th>In prototype</th><th>How to demonstrate</th></tr></thead><tbody>" + rows + "</tbody></table></div>";
    },
    outbox: function (u) {
      // R18 (and R14): show only messages sent to the signed-in user
      var list = Outbox.all().filter(function (m) { return u && m.to === u.id; });
      var head = "<h1>Sent messages (simulated)</h1>" +
        '<p class="note">Only messages sent to you are shown. ' + reqTag("R18") + "</p>";
      if (!list.length) return head + "<p>No messages yet. Messages the system sends (for example reminders) appear here instead of going to a real inbox or phone.</p>";
      return head + "<div class=\"table-wrap\"><table><thead><tr><th>When</th><th>To</th><th>Channel</th><th>Message</th></tr></thead><tbody>" +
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
    var route = (location.hash || "").split("?")[0];   // "#change-appointment?slot=x" → "#change-appointment"
    var view = document.getElementById("view");
    var layout = document.getElementById("layout");

    document.getElementById("topbar").hidden = !user;
    document.getElementById("sidenav").hidden = !user;
    layout.classList.toggle("no-nav", !user);

    if (!user) { view.innerHTML = Views.login(); return; }
    if (!route || route === "#" || route === "#patient-home") {
      if (user.role === "patient") { location.replace("#my-appointments"); return; }
    }

    var home = NAV[user.role][0][0];
    var allowed = NAV[user.role].concat(SHARED_NAV).map(function (p) { return p[0]; })
      .concat(EXTRA_ROUTES[user.role] || []);
    if (allowed.indexOf(route) === -1 || typeof Views[route.slice(1)] !== "function") {
      location.replace(home); return;                  // block other roles' pages and pages not loaded
    }

    document.getElementById("user-name").textContent = user.name;
    document.getElementById("user-role").textContent = user.group;
    renderNav(user, route);
    view.innerHTML = Views[route.slice(1)](user);
    view.focus();
  }

  /* ---------- Events ---------- */
  document.addEventListener("click", function (e) {
    // Login
    var loginBtn = e.target.closest("[data-login]");
    if (loginBtn) {
      Store.set("session", loginBtn.getAttribute("data-login"));
      location.hash = "";
      render();
      return;
    }

    // Select appointment type (F1)
    var typeBtn = e.target.closest("[data-select-type]");
    if (typeBtn) {
      Store.set("selectedType", typeBtn.getAttribute("data-select-type"));
      Store.set("selectedSlot", "");
      render();
      return;
    }

    // Select a slot (F1)
    var slotBtn = e.target.closest("[data-select-slot]");
    if (slotBtn) {
      Store.set("selectedSlot", slotBtn.getAttribute("data-select-slot"));
      render();
      return;
    }

    // Confirm booking (F1 → R02, R03, R24)
    var confirmBtn = e.target.closest("[data-confirm-booking]");
    if (confirmBtn) {
      var slotId = confirmBtn.getAttribute("data-confirm-booking");
      var user = currentUser();
      if (!user) { render(); return; }
      var slots = Store.get("slots", []);               // re-read: another tab may have booked it (R02)
      var slot = slots.filter(function (s) { return s.id === slotId; })[0];
      if (!slot) { toast("Slot not found"); return; }

      // R02: only the first confirmation succeeds
      if (slot.booked) {
        toast(SLOT_TAKEN_MSG);
        Store.set("selectedSlot", "");
        render();
        return;
      }

      slot.booked = true;
      slot.bookedBy = user.id;
      slot.bookingRef = newReference();                 // R24
      slot.bookedAt = Clock.now().toISOString();
      saveSlots(slots);
      Store.set("selectedType", "");
      Store.set("selectedSlot", "");
      emit("booked", { slot: slot, user: user });       // F3 (C) creates the reminders
      toast("Appointment booked. Reference: " + slot.bookingRef);
      location.hash = "#my-appointments";               // hashchange renders the page
      return;
    }
    // Cancel (data-cancel) is handled by f4-cancellation.js (D), Change (data-change) by f6-rescheduling.js (B).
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

  /* ---------- Event bus: the only way features talk to each other ---------- */
  // "booked" { slot, user } (A) · "canceled" { slot, user, ref } (D) · "rescheduled" { oldSlot, newSlot, user } (B)
  var listeners = {};
  function on(name, fn) { (listeners[name] = listeners[name] || []).push(fn); }
  function emit(name, data) {
    (listeners[name] || []).forEach(function (fn) {
      try { fn(data); } catch (err) { console.error("[ClinicBook] listener for " + name + " failed", err); }
    });
  }

  /* ---------- Slot helpers (shared by F1, F3, F4, F6) ---------- */
  function slotById(id) { return Store.get("slots", []).filter(function (s) { return s.id === id; })[0] || null; }
  function saveSlots(slots) { Store.set("slots", slots); }
  function slotDate(s) { return new Date(s.date + "T" + s.time); }
  function hoursUntil(s) { return (slotDate(s) - Clock.now()) / 3600000; }
  function canChangeOnline(s) { return hoursUntil(s) >= CLINIC_INFO.cutoffHours; }        // BR-01
  function freeSlotsOfType(typeId) {                                                       // R01 + BR-03
    var now = Clock.now(), limit = new Date(now.getTime() + CLINIC_INFO.windowDays * 86400000);
    return Store.get("slots", []).filter(function (s) {
      var at = slotDate(s);
      return s.typeId === typeId && !s.booked && !s.canceled && at > now && at <= limit;
    }).sort(function (a, b) { return (a.date + a.time).localeCompare(b.date + b.time); });
  }
  function typeOf(s) { return APPOINTMENT_TYPES.filter(function (t) { return t.id === s.typeId; })[0] || null; }
  function clinicianOf(s) { return DEMO_ACCOUNTS.filter(function (a) { return a.id === s.clinicianId; })[0] || null; }

  /* ---------- Booking (F1) ---------- */
  var SLOT_TAKEN_MSG = "This slot is no longer free. Please choose another one.";   // R02
  function newReference() {                                                          // R24: unique reference
    var base = "CB-" + Date.now().toString(36).toUpperCase(), ref = base, n = 2;
    var used = Store.get("slots", []).map(function (s) { return s.bookingRef; });
    while (used.indexOf(ref) !== -1) { ref = base + "-" + n++; }
    return ref;
  }

  // Shared helpers for the feature files
  window.ClinicBook = { Store: Store, Clock: Clock, Outbox: Outbox, currentUser: currentUser, reqTag: reqTag,
    esc: esc, fmt: fmt, toast: toast, Views: Views, NAV: NAV, render: render,
    on: on, emit: emit, slotById: slotById, saveSlots: saveSlots, slotDate: slotDate, hoursUntil: hoursUntil,
    canChangeOnline: canChangeOnline, freeSlotsOfType: freeSlotsOfType, typeOf: typeOf, clinicianOf: clinicianOf };

  showClock();
  document.addEventListener("DOMContentLoaded", render);   // draw after all <script> files (data, features) have run
})();
