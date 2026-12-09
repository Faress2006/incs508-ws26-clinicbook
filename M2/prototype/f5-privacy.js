
/* F5 Account Privacy (member E) — SRS v2.0
 * R12: Sign in before any page except login
 * R13: Data-protection notice naming the DPO on the login page
 * R14: Only the psychologist holding the appointment sees patient name and type among staff
 * R15: Medical records stay in MediDesk
 * R18: Patients see only their own appointments
 * R26: Reception sees counseling only as booked and marked "Confidential"
 */

(function () {
  var CB = window.ClinicBook;
  if (!CB) return;

  // --- R26 + R15: Reception schedule view ---
  CB.Views["reception-home"] = function () {
    var slots = CB.Store.get("slots", []);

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

        // R26: Show only the booked time for counseling.
        var isSensitive = type && type.sensitive;

        var typeDisplay = isSensitive
          ? '<span class="note">Confidential ' + CB.reqTag("R26") + '</span>'
          : CB.esc(type ? type.name : s.typeId);

        var clinDisplay = isSensitive
          ? '<span class="note">—</span>'
          : CB.esc(clin ? clin.name : "");

        var patientDisplay = isSensitive
          ? '<span class="note">—</span>'
          : CB.esc(patient ? patient.name : "");

        var referenceDisplay = isSensitive
          ? '<span class="note">—</span>'
          : CB.esc(s.bookingRef || "");

        rows += "<tr>" +
          "<td>" + CB.esc(s.date) + "</td>" +
          "<td>" + CB.esc(s.time) + "</td>" +
          "<td>" + typeDisplay + "</td>" +
          "<td>" + clinDisplay + "</td>" +
          "<td>" + patientDisplay + "</td>" +
          "<td>" + referenceDisplay + "</td>" +
          "</tr>";
      });
    }

    return "<h1>Reception Schedule " + CB.reqTag("R26") + "</h1>" +
      '<p class="note">' + CB.fmt(CB.Clock.now()) + '</p>' +
      '<p>Counseling appointments are shown only as booked and confidential. ' + CB.reqTag("R26") + '</p>' +
      '<div class="table-wrap"><table>' +
      "<thead><tr><th>Date</th><th>Time</th><th>Type</th><th>Clinician</th><th>Patient</th><th>Reference</th></tr></thead>" +
      "<tbody>" + rows + "</tbody></table></div>" +
      '<p class="note">Medical records are managed in MediDesk and are not shown here. ' + CB.reqTag("R15") + '</p>';
  };

  // --- R14 + R15: Clinician schedule view ---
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

    return "<h1>My Schedule " + CB.reqTag("R14") + "</h1>" +
      "<p>" + CB.esc(u.name) + ", " + CB.esc(u.group) + "</p>" +
      '<p class="note">You see only your own appointments. Counseling details are visible only to the psychologist holding the appointment. ' + CB.reqTag("R14") + '</p>' +
      '<div class="table-wrap"><table>' +
      "<thead><tr><th>Date</th><th>Time</th><th>Type</th><th>Patient</th><th>Reference</th></tr></thead>" +
      "<tbody>" + rows + "</tbody></table></div>" +
      '<p class="note">Medical records and clinical notes are in MediDesk, not in ClinicBook. ' + CB.reqTag("R15") + '</p>' +
      '<div class="slot"><h2>MediDesk Sync ' + CB.reqTag("R15") + '</h2>' +
      '<p>Clinician availability is synced from MediDesk. The slots shown in the booking system match your MediDesk calendar.</p>' +
      '<p><strong>Status:</strong> <span style="color:var(--accent)">● Connected</span> (simulated)</p>' +
      '</div>';
  };

  // --- R12 + R13: Login and data-protection notices ---
  var origLogin = CB.Views.login;

  CB.Views.login = function () {
    var heading = "University account login (simulated)";
    var loginTag = CB.reqTag("R12");
    var html = origLogin();
    if (html.indexOf(heading) !== -1) {
      html = html.replace(heading, function () { return heading + " " + loginTag; });
    } else if (loginTag) {
      html += '<p class="note">' + loginTag + '</p>';
    }

    var info = window.CLINIC_INFO || {};
    var notice = '<p class="note">Data protection: your data is processed under the university\'s data protection rules. ' +
      "Data Protection Officer: " + CB.esc(info.dpoName || "") + ". " + CB.reqTag("R13") + "</p>";
    var closing = "</div></div></div>";
    return html.indexOf(closing) === -1
      ? html + notice
      : html.replace(closing, function () { return notice + closing; });
  };

  // --- R18: Patient ownership notice ---
  var origMyAppt = CB.Views["my-appointments"];

  if (origMyAppt) {
    CB.Views["my-appointments"] = function (u) {
      var html = origMyAppt(u);

      var notice = '<p class="note">You only see your own appointments. Other patients\' data is not accessible. ' + CB.reqTag("R18") + '</p>';
      var closing = "</tbody></table></div>";
      return html.indexOf(closing) === -1
        ? html + notice
        : html.replace(closing, function () { return closing + notice; });
    };
  }

})();
