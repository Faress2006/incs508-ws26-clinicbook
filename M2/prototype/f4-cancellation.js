/* F4 Cancellation Management (member D: Marwan) — SRS v2.0
 * R10 cancel online until the cutoff (BR-01, 24 h before)
 * R11 the canceled slot is free again for other patients
 * R17 after the cutoff: no online cancel, show reception phone and opening hours
 * Also hosts the "cannot change online" page used by F6 (R25)
 */
(function () {
  var CB = window.ClinicBook;
  if (!CB) return;

  // Until Mohamed's CLINIC_INFO is present, keep the same SRS values.
  var INFO = window.CLINIC_INFO || {
    cutoffHours: 24,
    receptionName: "Ms. Jana Novak",
    phone: "(030) 123-4567",
    hoursText: "Mon–Fri 08:00–16:00"
  };

  // --- R10 & R11: page shown after a successful cancellation ---
  CB.Views["cancel-result"] = function (u) {
    var lastCancel = CB.Store.get("lastCancel", null);

    if (!lastCancel || lastCancel.userId !== u.id) {
      return "<h1>Cancellation " + CB.reqTag("R10") + "</h1>" +
        '<p class="note">No cancellation yet. Go to <a href="#my-appointments">My Appointments</a> to cancel an appointment.</p>';
    }

    return "<h1>Appointment Canceled " + CB.reqTag("R10") + "</h1>" +
      '<div class="slot" style="border-color:var(--accent)">' +
      "<h2>Cancellation Confirmed</h2>" +
      "<p><strong>Reference:</strong> " + CB.esc(lastCancel.ref) + "</p>" +
      "<p><strong>Date:</strong> " + CB.esc(lastCancel.date) + "</p>" +
      "<p><strong>Time:</strong> " + CB.esc(lastCancel.time) + "</p>" +
      "<p><strong>Type:</strong> " + CB.esc(lastCancel.type) + "</p>" +
      '<p style="color:var(--accent)">The time slot is free again for other patients to book. ' + CB.reqTag("R11") + "</p>" +
      "</div>" +
      '<p><a href="#my-appointments" class="btn btn-quiet">Back to My Appointments</a> ' +
      '<a href="#book" class="btn">Book New Appointment</a></p>';
  };

  // --- R17 / R25: reception contact when the cutoff has passed (not in the menu) ---
  CB.Views["cannot-change-online"] = function (u) {
    var id = (location.hash.split("?slot=")[1] || "");
    var slot = CB.slotById(id);
    var mine = slot && slot.bookedBy === u.id;
    return "<h1>Cannot Cancel or Change Online " + CB.reqTag("R17") + " " + CB.reqTag("R25") + "</h1>" +
      (mine ? "<p><strong>Appointment:</strong> " + CB.esc(slot.date) + " at " + CB.esc(slot.time) +
              " · Reference " + CB.esc(slot.bookingRef) + "</p>" : "") +
      "<p>Online cancellation and changes are possible only until " + INFO.cutoffHours +
      " hours before the appointment. Please contact reception:</p>" +
      '<div class="slot"><p><strong>' + CB.esc(INFO.receptionName) + "</strong><br>" +
      "Phone: " + CB.esc(INFO.phone) + "<br>Opening hours: " + CB.esc(INFO.hoursText) + "</p></div>" +
      '<p><a href="#my-appointments" class="btn btn-quiet">Back to My Appointments</a></p>';
  };

  CB.NAV.patient.push(["#cancel-result", "Last cancellation"]);

  // --- R10 & R11: this file is the only cancel handler ---
  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-cancel]");
    if (!btn) return;
    var id = btn.getAttribute("data-cancel");
    var user = CB.currentUser();
    var slots = CB.Store.get("slots", []);
    var slot = slots.filter(function (s) { return s.id === id; })[0];
    if (!slot || !user || slot.bookedBy !== user.id) { CB.toast("Appointment not found."); return; }

    if (!CB.canChangeOnline(slot)) {                       // R10 / R17
      location.hash = "#cannot-change-online?slot=" + id; return;
    }
    if (!confirm("Cancel your appointment on " + slot.date + " at " + slot.time + "?")) return;

    var ref = slot.bookingRef, type = CB.typeOf(slot);
    slot.booked = false; slot.bookedBy = null; slot.bookingRef = null; slot.bookedAt = null;   // R11
    CB.saveSlots(slots);
    CB.emit("canceled", { slot: slot, user: user, ref: ref });                                // Adam stops reminders (R09)
    CB.Store.set("lastCancel", { userId: user.id, ref: ref, date: slot.date, time: slot.time, type: type ? type.name : slot.typeId });
    location.hash = "#cancel-result";
  });
})();
