
/* F5: Account Privacy — Mohamed Gamal
 * R12: University login required
 * R13: Patients see only their own bookings, staff see only their role's data
 * R14: Psychologist appointments hidden from unauthorized staff
 * R15: MediDesk integration without exposing medical records
 */

(function () {
  var CB = window.ClinicBook;
  if (!CB) return;

  // --- R13 + R14 + R15: Reception schedule view ---
  CB.Views["reception-home"] = function () {
    var slots = CB.Store.get("slots", []);
    var now = CB.Clock.now();
    var today = now.toISOString().slice(0, 10);

    var booked = slots.filter(function (s) {
      return s.booked && !s.canceled;
    });

    booked.sort(function (a, b) {
      return (a.date + a.time).localeCompare(b.date + b.time);
    });

    var rows = "";

    if (booked.length === 0) {
      rows = '<tr><td colspan="6" class="note">No appointments booked yet.</td></tr>';
    } else {
      booked.forEach(function (s) {
        var type = APPOINTMENT_TYPES.filter(function (t) {
          return t.id === s.typeId;
        })[0];

        var clin = DEMO_ACCOUNTS.filter(function (a) {
          return a.id === s.clinicianId;
        })[0];

        var patient = DEMO_ACCOUNTS.filter(function (a) {
          return a.id === s.bookedBy;
        })[0];

        // R14: Hide confidential appointments
        var isSensitive = type && type.sensitive;

        var typeDisplay = isSensitive
          ? '<span class="note">Confidential ' + CB.reqTag("R14") + '</span>'
          : CB.esc(type ? type.name : s.typeId);

        var clinDisplay = isSensitive
          ? '<span class="note">—</span>'
          : CB.esc(clin ? clin.name : "");

        var patientDisplay = isSensitive
          ? '<span class="note">Patient (hidden)</span>'
          : CB.esc(patient ? patient.name : "");

        rows += "<tr>" +
          "<td>" + CB.esc(s.date) + "</td>" +
          "<td>" + CB.esc(s.time) + "</td>" +
          "<td>" + typeDisplay + "</td>" +
          "<td>" + clinDisplay + "</td>" +
          "<td>" + patientDisplay + "</td>" +
          "<td>" + CB.esc(s.bookingRef || "") + "</td>" +
          "</tr>";
      });
    }

    return "<h1>Reception Schedule " + CB.reqTag("R13") + "</h1>" +
      '<p class="note">' + CB.fmt(CB.Clock.now()) + '</p>' +
      '<p>You can see all appointments except counseling details, which are confidential. ' + CB.reqTag("R14") + '</p>' +
      '<div class="table-wrap"><table>' +
      "<thead><tr><th>Date</th><th>Time</th><th>Type</th><th>Clinician</th><th>Patient</th><th>Reference</th></tr></thead>" +
      "<tbody>" + rows + "</tbody></table></div>" +
      '<p class="note">Medical records are managed in MediDesk and are not shown here. ' + CB.reqTag("R15") + '</p>';
  };

  // --- R13 + R14 + R15: Clinician schedule view ---
  CB.Views["clinician-home"] = function (u) {
    var slots = CB.Store.get("slots", []);

    // Clinician sees only their own appointments
    var mySlots = slots.filter(function (s) {
      return s.clinicianId === u.id && s.booked && !s.canceled;
    });

    mySlots.sort(function (a, b) {
      return (a.date + a.time).localeCompare(b.date + b.time);
    });

    var rows = "";

    if (mySlots.length === 0) {
      rows = '<tr><td colspan="5" class="note">No appointments scheduled.</td></tr>';
    } else {
      mySlots.forEach(function (s) {
        var type = APPOINTMENT_TYPES.filter(function (t) {
          return t.id === s.typeId;
        })[0];

        var patient = DEMO_ACCOUNTS.filter(function (a) {
          return a.id === s.bookedBy;
        })[0];

        var isSensitive = type && type.sensitive;

        rows += "<tr>" +
          "<td>" + CB.esc(s.date) + "</td>" +
          "<td>" + CB.esc(s.time) + "</td>" +
          "<td>" + CB.esc(type ? type.name : s.typeId) +
          (isSensitive ? ' <span class="note">(confidential)</span> ' + CB.reqTag("R14") : "") + "</td>" +
          "<td>" + CB.esc(patient ? patient.name : "") + "</td>" +
          "<td>" + CB.esc(s.bookingRef || "") + "</td>" +
          "</tr>";
      });
    }

    return "<h1>My Schedule " + CB.reqTag("R13") + "</h1>" +
      "<p>" + CB.esc(u.name) + ", " + CB.esc(u.group) + "</p>" +
      '<p class="note">You see only your own appointments. ' + CB.reqTag("R13") + '</p>' +
      '<div class="table-wrap"><table>' +
      "<thead><tr><th>Date</th><th>Time</th><th>Type</th><th>Patient</th><th>Reference</th></tr></thead>" +
      "<tbody>" + rows + "</tbody></table></div>" +
      '<p class="note">Medical records and clinical notes are in MediDesk, not in ClinicBook. ' + CB.reqTag("R15") + '</p>' +
      '<div class="slot"><h2>MediDesk Sync ' + CB.reqTag("R15") + '</h2>' +
      '<p>Clinician availability is synced from MediDesk. The slots shown in the booking system match your MediDesk calendar.</p>' +
      '<p><strong>Status:</strong> <span style="color:var(--accent)">● Connected</span> (simulated)</p>' +
      '</div>';
  };

  // --- R12: Login enforcement notice ---
  var origLogin = CB.Views.login;

  CB.Views.login = function () {
    var html = origLogin();

    html = html.replace(
      'University account login (simulated)',
      'University account login (simulated) ' + CB.reqTag("R12")
    );

    return html;
  };

  // --- R13: Patient ownership notice ---
  var origMyAppt = CB.Views["my-appointments"];

  if (origMyAppt) {
    CB.Views["my-appointments"] = function (u) {
      var html = origMyAppt(u);

      html = html.replace(
        '</tbody></table></div>',
        '</tbody></table></div>' +
        '<p class="note">You can only see your own appointments. Other patients\' data is not accessible. ' + CB.reqTag("R13") + '</p>'
      );

      return html;
    };
  }

})();
