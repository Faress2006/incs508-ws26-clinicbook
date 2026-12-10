
/* F6 Rescheduling (member B: Ziad) — SRS v2.0
 * R19 patient can change the date/time of their own upcoming appointment online until the cutoff (BR-01)
 * R20 only free slots of the same appointment type within the booking window (BR-03) are offered
 * R21 book the new slot and free the old one (as in R11) in one step; if the new slot is no longer free (R02), nothing changes
 * R22 reminders only for the new time according to BR-02 (Adam's F3 listens to the "rescheduled" event)
 * R23 the booking reference stays the same
 * R25 after the cutoff (24 h) no online change: reception phone and opening hours are shown
 */
(function () {
  "use strict";
  var CB = window.ClinicBook;
  if (!CB || !CB.freeSlotsOfType) {
    console.warn("F6: core helpers missing (needs Fares's app.js)");
    return;
  }

  function slotIdFromHash() {
    return (location.hash.split("?slot=")[1] || "");
  }


document.addEventListener("click", function (e) {
  var btn = e.target.closest("[data-change]");
  if (!btn) return;

  location.hash = "#change-appointment?slot=" + btn.getAttribute("data-change");
});


CB.Views["change-appointment"] = function (u) {
  var old = CB.slotById(slotIdFromHash());

  if (!old || !old.booked || old.bookedBy !== u.id) {
    return "<h1>Change appointment " + CB.reqTag("R19") + "</h1>" +
      '<p class="note">Appointment not found. Go back to <a href="#my-appointments">My Appointments</a>.</p>';
  }

  if (!CB.canChangeOnline(old)) {
    setTimeout(function () {
      location.hash = "#cannot-change-online?slot=" + old.id;
    }, 0);
    return "";
  }

  var type = CB.typeOf(old);
  var clin = CB.clinicianOf(old);
  var options = CB.freeSlotsOfType(old.typeId).filter(function (s) {
    return s.id !== old.id;
  });

  var html = "<h1>Change appointment " + CB.reqTag("R19") + "</h1>" +
    '<div class="slot"><h2>Current appointment</h2>' +
    "<p>" + CB.esc(old.date) + " at " + CB.esc(old.time) + " · " +
    CB.esc(type ? type.name : "") + " · " +
    CB.esc(clin ? clin.name : "") + "</p>" +
    "<p><strong>Reference:</strong> " + CB.esc(old.bookingRef) +
    " (stays the same) " + CB.reqTag("R23") + "</p></div>" +
    "<h2>Choose a new time (" + CB.esc(type ? type.name : "") +
    " only) " + CB.reqTag("R20") + "</h2>";

  if (!options.length) {
    return html + '<p class="note">No other free slots of this type are currently available.</p>';
  }

  html += '<div class="table-wrap"><table><thead><tr><th>Date</th><th>Time</th><th>Clinician</th><th></th></tr></thead><tbody>';

  options.forEach(function (s) {
    var c = CB.clinicianOf(s);
    html += "<tr><td>" + CB.esc(s.date) + "</td><td>" +
      CB.esc(s.time) + "</td><td>" + CB.esc(c ? c.name : "") + "</td>" +
      '<td><button class="btn btn-quiet" data-reschedule-from="' +
      old.id + '" data-reschedule-to="' + s.id + '">Choose</button></td></tr>';
  });

  return html + "</tbody></table></div>" +
    '<p><a href="#my-appointments" class="btn btn-quiet">Keep my current appointment</a></p>';
};


document.addEventListener("click", function (e) {
  var btn = e.target.closest("[data-reschedule-to]");
  if (!btn) return;

  var user = CB.currentUser();
  var slots = CB.Store.get("slots", []);

  var find = function (id) {
    return slots.filter(function (s) {
      return s.id === id;
    })[0];
  };

  var old = find(btn.getAttribute("data-reschedule-from"));
  var nw = find(btn.getAttribute("data-reschedule-to"));

  if (!user || !old || !old.booked || old.bookedBy !== user.id) {
    CB.toast("Appointment not found.");
    return;
  }

  if (!CB.canChangeOnline(old)) {
    location.hash = "#cannot-change-online?slot=" + old.id;
    return;
  }

  if (!nw || nw.booked || nw.canceled || nw.typeId !== old.typeId) {
    CB.toast("This slot is no longer free. Your original appointment is unchanged.");
    CB.render();
    return;
  }

  if (!confirm("Change your appointment to " + nw.date + " at " + nw.time + "?")) {
    return;
  }

  var ref = old.bookingRef;

  nw.booked = true;
  nw.bookedBy = user.id;
  nw.bookingRef = ref;
  nw.bookedAt = CB.Clock.now().toISOString();

  old.booked = false;
  old.bookedBy = null;
  old.bookingRef = null;
  old.bookedAt = null;

  CB.saveSlots(slots);

  CB.emit("rescheduled", {
    oldSlot: old,
    newSlot: nw,
    user: user
  });

  CB.toast("Appointment changed to " + nw.date + " " + nw.time +
    ". Reference " + ref + " stays the same.");

  location.hash = "#my-appointments";
});

})();
