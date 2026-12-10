/*
 * Demo data for the ClinicBook prototype.
 * ----------------------------------------------------------------
 * FEATURES and REQUIREMENTS below are copied from ClinicBook SRS v2.0.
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

// Business rules and contact details from the SRS (BR-01 to BR-04) and the case.
var CLINIC_INFO = {
  receptionName: "Ms. Jana Novak",
  phone: "(030) 123-4567",
  hoursText: "Mon–Fri 08:00–16:00",
  cutoffHours: 24,
  reminderHours: [48, 2],
  windowDays: 30,
  dpoName: "Mr. Tobias Brandt"
};

// F1–F6: from the team's SRS v2.0
var FEATURES = [
  { id: "F1", name: "Appointment Booking", description: "choose a type, see the free slots, review and book; see your upcoming appointments." },
  { id: "F2", name: "Appointment Confirmation", description: "F2 (Appointment Confirmation) was removed in version 2.0.", deleted: true },
  { id: "F3", name: "Appointment Reminders", description: "reminder emails before each appointment." },
  { id: "F4", name: "Cancellation Management", description: "cancel online before the cutoff; the slot becomes free again." },
  { id: "F5", name: "Account Privacy", description: "university login and role-based views of the schedule." },
  { id: "F6", name: "Appointment Rescheduling", description: "move an appointment to another free slot before the cutoff." }
];

// R01–R26: from the team's SRS v2.0
var REQUIREMENTS = [
  { id: "R01", text: "After the patient chooses an appointment type, the system should show every free slot of that type from the current time to the end of the booking window in BR-03.", type: "FR", feature: "F1", status: "modified", where: "Book Appointment", howToDemo: "Sign in as Lena, open Book Appointment, choose a type, and check the free slots through the end of the 30-day window." },
  { id: "R02", text: "The system should let only one patient book each slot. If two patients confirm the same slot, only the first confirmation succeed, and the second patient should be told that the slot is no longer free.", type: "FR", feature: "F1", status: "modified", where: "Book Appointment", howToDemo: "Open the same slot in two tabs and confirm it in both. Check that the second confirmation reports the slot is no longer free." },
  { id: "R03", text: "Before the patient confirms a booking the date, time, appointment type and clinician of the selected slot must be appeared to him", type: "FR", feature: "F1", status: "modified", where: "Book Appointment", howToDemo: "Select a slot and check the date, time, type and clinician before confirming." },
  { id: "R04", text: "Once a booking is successfully completed, the system should display an on-screen confirmation showing the booking details and reference number. The system shall also send a confirmation email to the patient.", type: "FR", feature: "F2", status: "deleted", where: "removed in v2.0", howToDemo: "Check that booking no longer opens a separate confirmation page or sends a confirmation email." },
  { id: "R05", text: "Once you logged in a patient should be able to view the next appointments along with the details of each one.", type: "FR", feature: "F2", status: "deleted", where: "removed in v2.0", howToDemo: "Open My Appointments to see the appointment list provided by R16." },
  { id: "R06", text: "If the confirmation email fails to send, the booking shall remain confirmed.", type: "NFR", feature: "F2", status: "deleted", where: "removed in v2.0", howToDemo: "Check that the confirmation email failure option is gone." },
  { id: "R07", text: "The system shall send the patient a first reminder at the time set in BR-02. If the appointment is booked after that time has already passed, the first reminder shall not be sent.", type: "FR", feature: "F3", status: "modified", where: "Sent Messages / My reminders", howToDemo: "Book more than 48 hours ahead. Move the clock across the 48-hour threshold and check Sent Messages. Book less than 48 hours ahead and verify no first reminder is sent." },
  { id: "R08", text: "The system shall send the patient a second reminder at the time set in BR-02. If the appointment is booked after that time has already passed, the second reminder shall not be sent.", type: "FR", feature: "F3", status: "modified", where: "Sent messages / My Reminders", howToDemo: "Book more than 2 hours ahead. Move the clock across the 2-hour threshold and check Sent Messages. Book less than 2 hours ahead and verify no second reminder is sent." },
  { id: "R09", text: "When an appointment is canceled, any reminders should be stopped.", type: "FR", feature: "F3", status: "unchanged", where: "My Reminders, Sent messages", howToDemo: "Cancel a booking with pending reminders, then advance the clock and check that no further reminder is sent." },
  { id: "R10", text: "The patient shall be able to cancel their own upcoming appointment online until the cutoff in BR-01.", type: "FR", feature: "F4", status: "modified", where: "My Appointments, Cancellation", howToDemo: "Open an upcoming booking at least 24 hours before it starts and cancel it online." },
  { id: "R11", text: "If any one cancel the system must return the slot back to the system to make patients them book again.", type: "FR", feature: "F4", status: "unchanged", where: "Book Appointment", howToDemo: "Cancel an appointment, then check that the same slot is available in Book Appointment." },
  { id: "R12", text: "Every user shall sign in with their university account through the university login service before they can open any ClinicBook page other than the login page.", type: "C", feature: "F5", status: "modified", where: "Login page", howToDemo: "Sign out and open #book directly. Check that the login page opens." },
  { id: "R13", text: "The way ClinicBook handles personal and health-related data shall be approved by the university DPO before go-live.", type: "C", feature: "F5", status: "modified", where: "Login page", howToDemo: "Check that the login page shows the data protection notice and names the DPO." },
  { id: "R14", text: "For counseling appointments, the psychologist who holds the appointment shall be the only staff member who sees the patient's name and the appointment type. The patient still sees their own appointment (R16).", type: "FR", feature: "F5", status: "modified", where: "My Schedule (Eva Lindgren)", howToDemo: "Book counseling as Lena. Sign in as Eva and check the patient name and type. Sign in as Dr. Samir and Dr. Kessler and check that neither sees the appointment." },
  { id: "R15", text: "ClinicBook shall not store or show medical records, clinical notes, diagnoses or prescriptions.", type: "C", feature: "F5", status: "modified", where: "Reception Schedule, My Schedule", howToDemo: "Open both staff schedules and check the MediDesk notes and the appointment-only details." },
  { id: "R16", text: "Th system shall show the patient a list of their own upcoming appointments, each with its date, time, appointment type, clinician and booking reference.", type: "FR", feature: "F1", status: "new", where: "My Appointments", howToDemo: "Book an appointment and check its date, time, type, clinician and reference in My Appointments." },
  { id: "R17", text: "After the cutoff, the system shall not offer online cancellation and shall instead show the reception phone number and opening hours", type: "FR", feature: "F4", status: "new", where: "My Appointments, Cannot Cancel Online", howToDemo: "Move the clock to less than 24 hours before the booking and check the reception phone number and hours in My Appointments." },
  { id: "R18", text: "A patient shall see only their own appointments and shall never see which patient booked any other slot.", type: "FR", feature: "F5", status: "new", where: "My Appointments", howToDemo: "Book as Lena and Markus, then sign in as each patient and check that each sees only their own bookings." },
  { id: "R19", text: "The patient shall be able to change the date and time of their own upcoming appointment online until the cutoff in BR-01.", type: "FR", feature: "F6", status: "new", where: "My Appointments, Change appointment", howToDemo: "Open a booking at least 24 hours before it starts, choose Change, and select a new time." },
  { id: "R20", text: "When the patient changes an appointment, the system shall offer only free slots of the same appointment type within the booking window in BR-03.", type: "FR", feature: "F6", status: "new", where: "Change appointment", howToDemo: "Open Change appointment and check that it lists only free slots of the original type." },
  { id: "R21", text: "When the patient confirms a change, the system shall book the new slot and free the old slot (as in R11) in one step. If the new slot is no longer free (R02), the original appointment shall stay unchanged.", type: "FR", feature: "F6", status: "new", where: "Change appointment, Book Appointment", howToDemo: "Change to a free slot and check that the old slot becomes available. Try again with a target taken in another tab and check that the original booking stays." },
  { id: "R22", text: "After a change, the system shall send reminders for the new time according to BR-02 and shall send no reminders for the old time.", type: "FR", feature: "F6", status: "new", where: "My reminders, Sent Messages", howToDemo: "Change a booking and advance the clock. Check that reminders follow the new time and none are sent for the old time." },
  { id: "R23", text: "A changed appointment shall keep its original booking reference.", type: "FR", feature: "F6", status: "new", where: "My Appointments", howToDemo: "Compare the booking reference in My Appointments before and after changing the time." },
  { id: "R24", text: "When the patient confirms a booking, the system should give the appointment a unique booking reference.", type: "FR", feature: "F1", status: "new", where: "My Appointments", howToDemo: "Make two bookings and check that My Appointments shows two different references." },
  { id: "R25", text: "After the cutoff, the system shall not offer online changes and shall instead show the reception phone number and opening hours", type: "FR", feature: "F6", status: "new", where: "My Appointments, Change appointment", howToDemo: "Move the clock to less than 24 hours before the booking and check that My Appointments shows reception contact details without a Change button." },
  { id: "R26", text: "For counseling appointments, reception shall see only that the time is booked, marked \"Confidential\".", type: "FR", feature: "F5", status: "new", where: "Reception Schedule", howToDemo: "Book counseling as Lena and sign in as Jana. Check that the slot says Confidential and reveals no patient name or appointment type." }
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
