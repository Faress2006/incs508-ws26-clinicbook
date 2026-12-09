/* F3 Appointment Reminders (member C: Adam) — SRS v2.0
 * R07 reminder 48 h before (BR-02), not created if that time already passed at booking
 * R08 reminder 2 h before (BR-02), same rule
 * R09 reminders stop when the appointment is canceled
 * R22 after rescheduling, reminders only for the new time
 */
(function () {
  "use strict";
  var CB = window.ClinicBook;
  if (!CB) return;
  var INFO = window.CLINIC_INFO || { reminderHours: [48, 2] };
  if (!CB.on) { console.warn("F3: waiting for core events (Fares)"); }

  /* ---------- helpers (use Fares's helpers if present, else old way) ---------- */
  function slotById(id) {
    if (CB.slotById) return CB.slotById(id);
    var slots = CB.Store.get("slots", []);
    for (var i = 0; i < slots.length; i++) { if (slots[i].id === id) return slots[i]; }
    return null;
  }
  function slotDate(slot) {
    return CB.slotDate ? CB.slotDate(slot) : new Date(slot.date + "T" + slot.time);
  }
  function typeOf(slot) {
    if (CB.typeOf) return CB.typeOf(slot);
    if (typeof APPOINTMENT_TYPES !== "undefined") {
      return APPOINTMENT_TYPES.filter(function (t) { return t.id === slot.typeId; })[0] || null;
    }
    return null;
  }
  function clinicianOf(slot) { return CB.clinicianOf ? CB.clinicianOf(slot) : null; }
  function fmtDate(iso) {
    var d = new Date(iso);
    return CB.fmt ? CB.fmt(d) : d.toLocaleDateString() + " " + d.toLocaleTimeString();
  }

  /* ---------- R07 / R08: create reminders on "booked" ---------- */
  function schedule(slot, userId) {
    var list = CB.Store.get("reminders", []);
    var start = slotDate(slot), now = CB.Clock.now();
    INFO.reminderHours.forEach(function (h) {
      var sendAt = new Date(start.getTime() - h * 3600000);
      if (sendAt <= now) return; // that reminder time already passed at booking → no reminder
      list.push({
        id: slot.id + "-" + h + "-" + now.getTime(),
        slotId: slot.id, userId: userId, hours: h,
        sendAt: sendAt.toISOString(), status: "pending", reason: ""
      });
    });
    CB.Store.set("reminders", list);
  }

  /* ---------- R09 / R22: stop reminders (kept, not deleted) ---------- */
  function stopFor(slotId, reason) {
    var list = CB.Store.get("reminders", []);
    list.forEach(function (r) {
      if (r.slotId === slotId && r.status === "pending") { r.status = "stopped"; r.reason = reason; }
    });
    CB.Store.set("reminders", list);
  }

  if (CB.on) {
    CB.on("booked", function (d) { schedule(d.slot, d.user.id); });                 // R07, R08
    CB.on("canceled", function (d) { stopFor(d.slot.id, "canceled"); });            // R09
    CB.on("rescheduled", function (d) {                                             // R22
      stopFor(d.oldSlot.id, "rescheduled");
      schedule(d.newSlot, d.user.id);
    });
  }

  /* ---------- sending: runs every 2 s on the simulated clock ---------- */
  function checkReminders() {
    var list = CB.Store.get("reminders", []), now = CB.Clock.now(), changed = false;
    list.forEach(function (r) {
      if (r.status !== "pending" || !r.sendAt) return; // ignores old Milestone-1 reminders
      var slot = slotById(r.slotId);
      var gone = !slot || !slot.booked || slot.canceled ||
                 (slot.bookedBy !== undefined && slot.bookedBy !== r.userId);
      if (gone) { // safety net for R09
        r.status = "stopped"; r.reason = "canceled"; changed = true; return;
      }
      if (now >= new Date(r.sendAt)) {
        var type = typeOf(slot), clin = clinicianOf(slot);
        CB.Outbox.send(r.userId, "email", "Reminder: appointment in " + r.hours + " hours",
          "Your " + (type ? type.name : "") + " appointment is on " + slot.date + " at " + slot.time +
          (clin ? " with " + clin.name : "") +
          (slot.bookingRef ? ". Reference: " + slot.bookingRef : "") + ".");
        r.status = "sent"; changed = true;
      }
    });
    if (changed) CB.Store.set("reminders", list);
  }
  setInterval(checkReminders, 2000);

  /* ---------- "My reminders" page ---------- */
  CB.NAV.patient.push(["#reminders", "My reminders"]);

  function statusHtml(r) {
    if (r.status === "sent") return '<span style="color:var(--accent)">Sent ✓</span>';
    if (r.status === "stopped" && r.reason === "rescheduled") {
      return '<span style="color:var(--danger)">Stopped (rescheduled) ' + CB.reqTag("R22") + "</span>";
    }
    if (r.status === "stopped") {
      return '<span style="color:var(--danger)">Stopped (canceled) ' + CB.reqTag("R09") + "</span>";
    }
    return '<span class="note">Pending</span>';
  }

  CB.Views["reminders"] = function (u) {
    var mine = CB.Store.get("reminders", [])
      .filter(function (r) { return r.userId === u.id && r.sendAt; })
      .sort(function (a, b) { return new Date(a.sendAt) - new Date(b.sendAt); });

    var intro = "<p>Reminders are sent automatically by email " + INFO.reminderHours.join(" hours and ") + " hours before your appointment. "  +
      "If you book later than that, the reminder whose time has already passed is not sent.</p>" +
      '<p class="note">See <a href="#outbox">Sent Messages</a> for the actual reminder emails.</p>';

    if (!mine.length) {
      return "<h1>My Reminders</h1>" + intro +
        '<p class="note">No reminders yet. Book an appointment first.</p>';
    }

    var rows = "";
    mine.forEach(function (r) {
      var slot = slotById(r.slotId);
      var type = slot ? typeOf(slot) : null;
      var appt = slot ? CB.esc(slot.date + " " + slot.time + (type ? " · " + type.name : "")) : "—";
      var tag = r.hours === INFO.reminderHours[0] ? CB.reqTag("R07") : CB.reqTag("R08");
      rows += "<tr><td>" + appt + "</td><td>" + r.hours + " h before " + tag + "</td><td>" +
        CB.esc(fmtDate(r.sendAt)) + "</td><td>" + statusHtml(r) + "</td></tr>";
    });

    return "<h1>My Reminders</h1>" + intro +
      '<div class="table-wrap"><table>' +
      "<thead><tr><th>Appointment</th><th>Reminder</th><th>Planned for</th><th>Status</th></tr></thead>" +
      "<tbody>" + rows + "</tbody></table></div>";
  };
})();