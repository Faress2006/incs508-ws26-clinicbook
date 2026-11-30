/* F4: Cancellation Management — Marwan
 * R10: Cancel up to 24h before, otherwise contact reception
 * R11: Canceled slot goes back to available
 */
(function () {
  var CB = window.ClinicBook;
  if (!CB) return;

  // --- R10 & R11: Cancellation page ---
  CB.Views["cancel-result"] = function (u) {
    var lastCancel = CB.Store.get("lastCancel", null);

       if (!lastCancel || (lastCancel.userId && lastCancel.userId !== u.id)) {
      return "<h1>Cancellation " + CB.reqTag("R10") + "</h1>" +
        '<p class="note">No recent cancellation. Go to <a href="#my-appointments">My Appointments</a> to cancel an appointment.</p>';
    }

    if (lastCancel.blocked) {
      // R10: Less than 24 hours — contact reception
      return "<h1>Cannot Cancel Online " + CB.reqTag("R10") + "</h1>" +
        '<div class="slot" style="border-color:var(--danger)">' +
        "<h2>Less than 24 hours before your appointment</h2>" +
        "<p><strong>Date:</strong> " + CB.esc(lastCancel.date) + "</p>" +
        "<p><strong>Time:</strong> " + CB.esc(lastCancel.time) + "</p>" +
        "<p><strong>Reference:</strong> " + CB.esc(lastCancel.ref) + "</p>" +
        "<p>You cannot cancel online because there are less than 24 hours left. Please contact reception directly:</p>" +
        '<p><strong>Reception desk:</strong> Ms. Jana Novak<br>' +
        '<strong>Phone:</strong> (030) 123-4567<br>' +
        '<strong>Hours:</strong> Mon–Fri 08:00–16:00</p>' +
        '</div>' +
        '<p><a href="#my-appointments" class="btn btn-quiet">Back to My Appointments</a></p>';
    }

    // R10 + R11: Successful cancellation
    return "<h1>Appointment Canceled " + CB.reqTag("R10") + " " + CB.reqTag("R11") + "</h1>" +
      '<div class="slot" style="border-color:var(--accent)">' +
      "<h2>Cancellation Confirmed</h2>" +
      "<p><strong>Reference:</strong> " + CB.esc(lastCancel.ref) + "</p>" +
      "<p><strong>Date:</strong> " + CB.esc(lastCancel.date) + "</p>" +
      "<p><strong>Time:</strong> " + CB.esc(lastCancel.time) + "</p>" +
      "<p><strong>Type:</strong> " + CB.esc(lastCancel.type) + "</p>" +
      '<p style="color:var(--accent)">The time slot has been released and is now available for other patients to book. ' + CB.reqTag("R11") + '</p>' +
      '</div>' +
      '<p><a href="#my-appointments" class="btn btn-quiet">Back to My Appointments</a> ' +
      '<a href="#book" class="btn">Book New Appointment</a></p>';
  };

  // --- Add cancellation result page to patient navigation ---
  CB.NAV.patient.push(["#cancel-result", "Last cancellation"]);

  // --- Enhance cancel button to store cancel details and redirect ---
  document.addEventListener("click", function (e) {
    var cancelBtn = e.target.closest("[data-cancel]");
    if (!cancelBtn) return;

    var cancelId = cancelBtn.getAttribute("data-cancel");
    var slots = CB.Store.get("slots", []);
    var target = null;
    for (var i = 0; i < slots.length; i++) {
      if (slots[i].id === cancelId) { target = slots[i]; break; }
    }
    if (!target) return;

    var type = APPOINTMENT_TYPES.filter(function (t) { return t.id === target.typeId; })[0];
    var apptTime = new Date(target.date + "T" + target.time);
    var hoursLeft = (apptTime - CB.Clock.now()) / 3600000;

    // R10: Check 24h rule
    if (hoursLeft < 24) {
      CB.Store.set("lastCancel", {
        blocked: true,
        date: target.date,
        time: target.time,
        ref: target.bookingRef,
        type: type ? type.name : target.typeId
      });
      location.hash = "#cancel-result";
      CB.render();
      // Stop the default cancel handler
      e.stopImmediatePropagation();
      return;
    }

    // Store cancel info for the result page (the main handler does the actual cancel)
        var info = {
      blocked: false,
      userId: CB.currentUser().id,
      date: target.date,
      time: target.time,
      ref: target.bookingRef,
      type: type ? type.name : target.typeId
    };

    // Let the main handler run, then redirect only if the slot was really released
    setTimeout(function () {
      var now = CB.Store.get("slots", []).filter(function (s) { return s.id === cancelId; })[0];
      if (now && !now.booked) {
        CB.Store.set("lastCancel", info);
        location.hash = "#cancel-result";
        CB.render();
      }
    }, 100);
  }, true); // use capture so this runs before the main handler for blocked cases

})();
