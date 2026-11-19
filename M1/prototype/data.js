/*
 * Demo data for the ClinicBook prototype.
 * ----------------------------------------------------------------
 * FEATURES and REQUIREMENTS are left empty on purpose.
 * After the team finishes M1/SRS.md, copy each feature and requirement
 * from the SRS into the lists below (same IDs, same text).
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

// F1–F5: fill from your SRS. Example shape: { id: "F1", name: "...", description: "..." }
var FEATURES = [
  { id: "F1", name: "", description: "" },
  { id: "F2", name: "", description: "" },
  { id: "F3", name: "", description: "" },
  { id: "F4", name: "", description: "" },
  { id: "F5", name: "", description: "" }
];

// R01–R15: fill from your SRS.
// type: "FR" | "NFR" | "C"   feature: "F1".."F5"
// where: the page that demonstrates it, e.g. "#patient-home" (filled when the feature is built)
var REQUIREMENTS = [];
for (var i = 1; i <= 15; i++) {
  REQUIREMENTS.push({ id: "R" + (i < 10 ? "0" + i : i), text: "", type: "", feature: "", where: "", howToDemo: "" });
}
