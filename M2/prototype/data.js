/*
 * Demo data for the ClinicBook prototype.
 * ----------------------------------------------------------------
 * FEATURES and REQUIREMENTS below are copied from M1/SRS.md (same IDs, same text).
 * The Traceability page reads these lists automatically.
 */

// Demo accounts for the simulated university login.
// Staff names come from the ClinicBook case description; patients are fictional.
var DEMO_ACCOUNTS = [
  { id: "u-stu-1", name: "Lena Fischer",       role: "patient",   group: "Student",            uniId: "s1048233" },
  { id: "u-emp-1", name: "Markus Weber",       role: "patient",   group: "University employee", uniId: "e2207719" },
  { id: "u-rec-1", name: "Jana Novak",         role: "reception", group: "Lead receptionist",  uniId: "e1000101" },
  { id: "u-doc-1", name: "Dr. Samir Haddad",   role: "clinician", group: "General physician",  uniId: "e1000202" },
  { id: "u-psy-1", name: "Eva Lindgren",       role: "clinician", group: "Psychologist",       uniId: "e1000303" },
  { id: "u-nur-1", name: "UHC Nurse",          role: "clinician", group: "Nurse",              uniId: "e1000404" },
  { id: "u-head",  name: "Dr. Miriam Kessler", role: "clinician", group: "Head of UHC, physician", uniId: "e1000001" }
];

// F1–F5: from the team's SRS
var FEATURES = [
  { id: "F1", name: "Appointment Booking", description: "Patients pick an appointment type, see open slots for the next 30 days, and book." },
  { id: "F2", name: "Appointment Confirmation", description: "After booking, patients see a confirmation on screen and get a confirmation email." },
  { id: "F3", name: "Appointment Reminders", description: "The system emails reminders 48 hours and 2 hours before each appointment." },
  { id: "F4", name: "Cancellation Management", description: "Patients can cancel online up to 24 hours before. The slot goes back for others." },
  { id: "F5", name: "Account Privacy", description: "University login required. Each role sees only what it is allowed to see." }
];

// R01–R15: from the team's SRS
var REQUIREMENTS = [
  { id: "R01", text: "When you login the patient should see the available slots for the next 30 days.", type: "FR", feature: "F1", where: "#book", howToDemo: "Log in as a patient, click Book Appointment, see the slot calendar." },
  { id: "R02", text: "The system must prevent 2 patients from registering the same time slot.", type: "NFR", feature: "F1", where: "#book", howToDemo: "Book a slot as Lena, then try to book the same slot as Markus — it is greyed out." },
  { id: "R03", text: "Before the patient confirms booking the system must show all details of the booking (date and type).", type: "FR", feature: "F1", where: "#book", howToDemo: "Pick a slot — a review panel shows date, time, type and clinician before confirming." },
  { id: "R04", text: "Once a booking is successfully completed, the system should display an on-screen confirmation showing the booking details and a reference.", type: "FR", feature: "F2", where: "#my-appointments", howToDemo: "Complete a booking — confirmation screen appears with reference number." },
  { id: "R05", text: "Once you logged in a patient should be able to view the next appointments along with the details of each one.", type: "FR", feature: "F2", where: "#my-appointments", howToDemo: "Log in as a patient — My Appointments page lists all upcoming bookings." },
  { id: "R06", text: "If the confirmation email fails to send, the booking shall remain confirmed.", type: "NFR", feature: "F2", where: "#my-appointments", howToDemo: "Booking stays in the list even if email simulation fails." },
  { id: "R07", text: "The system shall send the patient a reminder email 48 hours before their appointment.", type: "FR", feature: "F3", where: "#outbox", howToDemo: "Set simulated clock to 48h before an appointment — check Sent Messages for the reminder." },
  { id: "R08", text: "The system shall send a second reminder 2 hours before the appointment.", type: "FR", feature: "F3", where: "#outbox", howToDemo: "Set simulated clock to 2h before — check Sent Messages for the second reminder." },
  { id: "R09", text: "When an appointment is canceled, any reminders should be stopped.", type: "FR", feature: "F3", where: "#outbox", howToDemo: "Cancel an appointment — no further reminders appear in Sent Messages." },
  { id: "R10", text: "The patient should be able to cancel 24 hours before the reservation, after that you should contact them.", type: "FR", feature: "F4", where: "#my-appointments", howToDemo: "Try to cancel more than 24h before — it works. Try under 24h — shows Contact Reception message." },
  { id: "R11", text: "If anyone cancels, the system must return the slot back to the system to make patients book again.", type: "FR", feature: "F4", where: "#book", howToDemo: "Cancel an appointment — the slot reappears as available on the booking page." },
  { id: "R12", text: "Patients must log in with their university account before they can book or use.", type: "C", feature: "F5", where: "#login", howToDemo: "Try to open any page without logging in — redirected to login." },
  { id: "R13", text: "ClinicBook must follow data protection rules, patients should see only their own bookings.", type: "C", feature: "F5", where: "#my-appointments", howToDemo: "Log in as Lena — only Lena's bookings shown. Log in as Markus — only his." },
  { id: "R14", text: "Only staff with permission shall be able to see the details of psychologist and counseling appointments.", type: "NFR", feature: "F5", where: "#reception-home", howToDemo: "Log in as reception — psychologist appointments show as Busy only. Log in as Eva Lindgren — full details visible." },
  { id: "R15", text: "ClinicBook must work with the university login service and MediDesk without showing medical records.", type: "C", feature: "F5", where: "#clinician-home", howToDemo: "Clinician schedule shows appointment info only, no medical records anywhere." }
];

// Appointment types offered by the UHC
var APPOINTMENT_TYPES = [
  { id: "gp", name: "General Physician", duration: 20, clinicians: ["u-doc-1", "u-head"] },
  { id: "nurse", name: "Nurse", duration: 15, clinicians: ["u-nur-1"] },
  { id: "psych", name: "Psychologist (Counseling)", duration: 45, clinicians: ["u-psy-1"], sensitive: true }
];

// Local date as YYYY-MM-DD (toISOString() would shift to UTC and give the previous day in Germany)
function localDateStr(d) {
  var m = d.getMonth() + 1, day = d.getDate();
  return d.getFullYear() + "-" + (m < 10 ? "0" : "") + m + "-" + (day < 10 ? "0" : "") + day;
}

// Generate demo slots for the next 30 days
// Each slot: { id, typeId, clinicianId, date (YYYY-MM-DD), time (HH:MM), booked: false, bookedBy: null, canceled: false }
function generateDemoSlots() {
  var existing = window.ClinicBook ? window.ClinicBook.Store.get("slots", null) : null;
  if (existing && existing.length > 0) return existing;

  var slots = [];
  var now = window.ClinicBook ? window.ClinicBook.Clock.now() : new Date();
  var id = 1;
  for (var d = 1; d <= 30; d++) {
    var day = new Date(now.getFullYear(), now.getMonth(), now.getDate() + d);
    if (day.getDay() === 0 || day.getDay() === 6) continue; // skip weekends
    var dateStr = localDateStr(day);

    APPOINTMENT_TYPES.forEach(function (type) {
      type.clinicians.forEach(function (cid) {
        var hours = type.id === "psych" ? [9, 10, 11, 14] : [8, 9, 10, 11, 13, 14, 15, 16];
        hours.forEach(function (h) {
          slots.push({
            id: "slot-" + (id++),
            typeId: type.id,
            clinicianId: cid,
            date: dateStr,
            time: (h < 10 ? "0" : "") + h + ":00",
            booked: false,
            bookedBy: null,
            bookingRef: null,
            canceled: false
          });
        });
      });
    });
  }
  return slots;
}
