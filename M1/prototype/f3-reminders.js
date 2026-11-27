/* F3: Appointment Reminders — Adam
 * R07: Email reminder 48 hours before
 * R08: Second reminder 2 hours before with date and time
 * R09: Cancel pending reminders when appointment is canceled
 */
(function () {
  var CB = window.ClinicBook;
  if (!CB) return;

  // --- Reminder checker: runs every 2 seconds using the simulated clock ---
  function checkReminders() {
    var reminders = CB.Store.get("reminders", []);
    var slots = CB.Store.get("slots", []);
    var now = CB.Clock.now();
    var changed = false;

    reminders.forEach(function (rem) {
      if (rem.sent) return;

      // Find the appointment slot
      var slot = null;
      for (var i = 0; i < slots.length; i++) {
        if (slots[i].id === rem.slotId) { slot = slots[i]; break; }
      }

      // R09: If appointment is canceled or no longer booked, skip
      if (!slot || !slot.booked || slot.canceled) {
        rem.sent = true; // mark as handled (suppressed)
        rem.suppressed = true;
        changed = true;
        return;
      }

      var apptTime = new Date(slot.date + "T" + slot.time);
      var hoursUntil = (apptTime - now) / 3600000;

      var type = APPOINTMENT_TYPES.filter(function (t) { return t.id === slot.typeId; })[0];
      var typeName = type ? type.name : slot.typeId;

      // R07: 48-hour reminder
      if (rem.type === "48h" && hoursUntil <= 48 && hoursUntil > 2) {
        CB.Outbox.send(
          rem.userId,
          "email",
          "Reminder: Appointment in 48 hours",
          "This is a reminder that you have a " + typeName + " appointment on " +
          slot.date + " at " + slot.time + ". If you need to cancel, please do so at least 24 hours before."
        );
        rem.sent = true;
        changed = true;
      }

      // R08: 2-hour reminder with date and time
      if (rem.type === "2h" && hoursUntil <= 2 && hoursUntil > 0) {
        CB.Outbox.send(
          rem.userId,
          "email",
          "Reminder: Appointment in 2 hours",
          "Your " + typeName + " appointment is today, " + slot.date + " at " + slot.time +
          ". Please arrive on time."
        );
        rem.sent = true;
        changed = true;
      }
    });

    if (changed) {
      CB.Store.set("reminders", reminders);
    }
  }

  // Run the checker every 2 seconds
  setInterval(checkReminders, 2000);

  // --- Add a Reminders page to patient navigation ---
  CB.NAV.patient.push(["#reminders", "My reminders"]);

  // --- Reminders view ---
  CB.Views["reminders"] = function (u) {
    var reminders = CB.Store.get("reminders", []);
    var slots = CB.Store.get("slots", []);
    var myReminders = reminders.filter(function (r) { return r.userId === u.id; });

    if (myReminders.length === 0) {
      return "<h1>My Reminders " + CB.reqTag("R07") + "</h1>" +
        '<p class="note">No reminders yet. Book an appointment first.</p>';
    }

    var rows = "";
    myReminders.forEach(function (rem) {
      var slot = null;
      for (var i = 0; i < slots.length; i++) {
        if (slots[i].id === rem.slotId) { slot = slots[i]; break; }
      }

      var status = "";
      if (rem.suppressed) {
        status = '<span style="color:var(--danger)">Canceled — reminder stopped ' + CB.reqTag("R09") + '</span>';
      } else if (rem.sent) {
        status = '<span style="color:var(--accent)">Sent ✓</span>';
      } else {
        status = '<span class="note">Pending</span>';
      }

      var tag = rem.type === "48h" ? CB.reqTag("R07") : CB.reqTag("R08");

      rows += "<tr>" +
        "<td>" + (slot ? CB.esc(slot.date) : "?") + "</td>" +
        "<td>" + (slot ? CB.esc(slot.time) : "?") + "</td>" +
        "<td>" + CB.esc(rem.type) + " reminder " + tag + "</td>" +
        "<td>" + status + "</td>" +
        "</tr>";
    });

    return "<h1>My Reminders " + CB.reqTag("R07") + " " + CB.reqTag("R08") + "</h1>" +
      "<p>Reminders are sent automatically by email. Use the simulated clock in the demo bar to test them.</p>" +
      '<div class="table-wrap"><table>' +
      "<thead><tr><th>Appointment date</th><th>Time</th><th>Reminder</th><th>Status</th></tr></thead>" +
      "<tbody>" + rows + "</tbody></table></div>" +
      '<p class="note">Check <a href="#outbox">Sent Messages</a> to see the actual reminder emails.</p>';
  };

})();