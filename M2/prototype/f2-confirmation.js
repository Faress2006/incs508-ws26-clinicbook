
/* F2: Appointment Confirmation — Ziad
 * R04: On-screen confirmation with details and reference
 * R05: Patient views upcoming appointments with details
 * R06: Booking stays confirmed even if email fails
 */
(function () {
  var CB = window.ClinicBook;
  if (!CB) return;

  // R04: Confirmation page after booking
  CB.Views["booking-confirmed"] = function (u) {
    var lastRef = CB.Store.get("lastBookingRef", null);
    var slots = CB.Store.get("slots", []);
    var booking = null;

    if (lastRef) {
      for (var i = 0; i < slots.length; i++) {
        if (slots[i].bookingRef === lastRef && slots[i].bookedBy === u.id) {
          booking = slots[i];
          break;
        }
      }
    }

    if (!booking) {
      return "<h1>Booking Confirmation " + CB.reqTag("R04") + "</h1>" +
        '<p class="note">No recent booking found. <a href="#book">Book an appointment</a> or check <a href="#my-appointments">My Appointments</a>.</p>';
    }

    var type = APPOINTMENT_TYPES.filter(function (t) { return t.id === booking.typeId; })[0];
    var clin = DEMO_ACCOUNTS.filter(function (a) { return a.id === booking.clinicianId; })[0];

    var emailFailed = CB.Store.get("emailFailed_" + lastRef, false);
    var emailBanner = "";
    if (emailFailed) {
      emailBanner = '<div style="background:var(--demo);color:var(--demo-ink);padding:.75rem 1rem;border-radius:var(--radius-s);margin-bottom:1rem">' +
        '<strong>Note:</strong> The confirmation email could not be sent. Your booking is still confirmed. ' + CB.reqTag("R06") +
        '</div>';
    }

    return "<h1>Booking Confirmed! " + CB.reqTag("R04") + "</h1>" +
      emailBanner +
      '<div class="slot" style="border-color:var(--accent)">' +
      "<h2>Your Appointment</h2>" +
      "<p><strong>Booking Reference:</strong> " + CB.esc(booking.bookingRef) + "</p>" +
      "<p><strong>Date:</strong> " + CB.esc(booking.date) + "</p>" +
      "<p><strong>Time:</strong> " + CB.esc(booking.time) + "</p>" +
      "<p><strong>Type:</strong> " + CB.esc(type ? type.name : booking.typeId) + "</p>" +
      "<p><strong>Clinician:</strong> " + CB.esc(clin ? clin.name : "To be assigned") + "</p>" +
      '</div>' +
      '<p style="margin-top:1rem">' +
      '<a href="#my-appointments" class="btn">View My Appointments</a> ' +
      '<a href="#book" class="btn btn-quiet">Book Another</a>' +
      '</p>';
  };

  // R06: Add email failure simulation checkbox
  var demoBar = document.querySelector(".demo-bar");
  if (demoBar) {
    var label = document.createElement("label");
    label.className = "demo-item demo-check";
    label.innerHTML = '<input type="checkbox" id="sim-email-fail"> Simulate email failure ' + CB.reqTag("R06");
    demoBar.appendChild(label);
  }

  // Add confirmation page to patient navigation
  CB.NAV.patient.push(["#booking-confirmed", "Last confirmation"]);

  // Redirect to confirmation page after booking
  document.addEventListener("click", function (e) {
    var confirmBtn = e.target.closest("[data-confirm-booking]");
    if (confirmBtn) {
      setTimeout(function () {
        var lastRef = CB.Store.get("lastBookingRef", null);
        if (lastRef) {
          location.hash = "#booking-confirmed";
        }
      }, 50);
    }
  });

  // Store latest booking reference and simulate email failure
  var prevSlots = JSON.stringify(CB.Store.get("slots", []));

  setInterval(function () {
    var currentSlots = JSON.stringify(CB.Store.get("slots", []));
    if (currentSlots !== prevSlots) {
      prevSlots = currentSlots;
      var slots = CB.Store.get("slots", []);
      var latest = null;

      slots.forEach(function (s) {
        if (s.booked && s.bookingRef) {
          if (!latest || s.bookingRef > latest.bookingRef) latest = s;
        }
      });

      if (latest) {
        CB.Store.set("lastBookingRef", latest.bookingRef);

        var emailFailCheckbox = document.getElementById("sim-email-fail");
        if (emailFailCheckbox && emailFailCheckbox.checked) {
          CB.Store.set("emailFailed_" + latest.bookingRef, true);
        }
      }
    }
  }, 200);

})();
