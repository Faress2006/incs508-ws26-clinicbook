# Software Requirements Specification

for

## ClinicBook

Version 2.0

Prepared by Fares, Ziad, Adam, Marwan, Mohamed Gamal

German International University (GIU)

10 December 2026

## Table of Contents

- Revision History
- 1\. Introduction
  - 1.1 Purpose
  - 1.2 Document Conventions
  - 1.3 Intended Audience and Reading Suggestions
  - 1.4 Product Scope
  - 1.5 References
- 2\. Overall Description
  - 2.1 Product Perspective
  - 2.2 Product Functions
  - 2.3 User Classes and Characteristics
  - 2.4 Operating Environment
  - 2.5 Design and Implementation Constraints
  - 2.6 Assumptions and Dependencies
- 3\. External Interface Requirements
  - 3.1 User Interfaces
  - 3.2 Software Interfaces
  - 3.3 Communications Interfaces
- 4\. System Features
  - 4.1 Feature Breakdown & Stimulus/Response Sequences
    - Feature 1: Appointment Booking
    - Feature 2: Appointment Confirmation (removed)
    - Feature 3: Appointment Reminders
    - Feature 4: Cancellation Management
    - Feature 5: Account Privacy
    - Feature 6: Appointment Rescheduling
  - 4.2 Consolidated Master Requirements Table (R01–R26)
- 5\. Other Nonfunctional Requirements
  - 5.1 Business Rules
  - 5.2 Security Requirements
- Appendix C: Requirements Traceability Matrices
  - C.1 Case Study Traceability Matrix
  - C.2 Prototype Traceability Matrix

## Revision History

| **Name**                | **Date**    | **Reason For Changes**                                                                                                            | **Version** |
|:------------------------|:------------|:----------------------------------------------------------------------------------------------------------------------------------|:------------|
| ClinicBook Project Team | 26 Nov 2026 | First draft, based on the ClinicBook case study.                                                                                  | 1.0         |
| ClinicBook Project Team | 30 Nov 2026 | Removed some sections; fixed Appendix C and section numbering; added feature priorities.                                          | 1.1         |
| ClinicBook Project Team | 10 Dec 2026 | Iteration 2: removed F2 (Appointment Confirmation) and its requirements; added F6 (Appointment Rescheduling) and its requirements | 2.0         |

## 1. Introduction

### 1.1 Purpose

This SRS describes what ClinicBook needs to do and cover the requirments that should be in the clinic . clinic book is an online registration method at university health care the features are un release 1.0 and how the system help other systems

We wrote it so that our team, the UHC, University IT, developers and testers all work from the same page.

### 1.2 Document Conventions

- Requirement Identifiers: the file has requirements from R01 to R26.

- Change tags (version 2.0): [new] = the requirement did not exist in version 1.1; [modified] = it changed in wording, meaning, classification or feature; [deleted] = it was removed and is kept with its original text. Unchanged requirements have no tag.

- Business rules have their own IDs (BR-01 to BR-04) in section 5.1, and requirements refer to them.

- Requirement Types: the requirement have 3 categories ( functional , non functional and constraint )

### 1.3 Intended Audience and Reading Suggestions

- UHC Management & Staff: Read sections 1 and 2 to know the scope, the users, the business goals and the rules.

- Developers: Read sections 2, 3 and 4 to know how the system works, the other systems it connects to, and R01 to R26.

- Testers & Evaluators: Read sections 4 and 5 and Appendix C to make test cases and check each requirement with the case study and the prototype.

- University IT & DPO: Read 2.5, 2.6, 3.2, 3.3 and 5.2 to know about the login, MediDesk and the privacy rules.

### 1.4 Product Scope

Clinic book ,students and the staff can choose the type of appointment that they need and see the slots for 30 days , They book, check their booking, and get reminders 48 hours and 2 hours before. If they need to change or cancel, they can do it online until 24 hours before the appointment, Reception staff and clinicians can see the parts of the schedule their role allows.

It helps the UHC with four business goals:

BG1: Less time for reception on routine booking calls.

BG2: Reduce No-Shows.

BG3: Patients can find and book a good appointment online without phoning.

BG4: Keep patient data private.

Not included: electronic medical records, clinical notes, prescriptions, billing and video calls.

### 1.5 References

| **Ref ID** | **Details**                                                                |
|:-----------|:---------------------------------------------------------------------------|
| R1         | Requirements Engineering case study: ClinicBook. GIU, , Winter 2026.       |
| R2         | IEEE-style SRS template and the milestone grading criteria, , Winter 2026. |

## 2. Overall Description

### 2.1 Product Perspective

ClinicBook is a website fo r registration at a university health care in berlin patient call the clinic during short time in morning or just walk in wich make the clinic very busy and slots get wasted so the clinic uses medidesk where clinicans keep their record and their calenders and the clinic book never shows medical records everyone open the website and can log in with his university account

### 2.2 (new ) Product Functions

- F1 Appointment Booking: choose a type, see the free slots, review and book; see your upcoming appointments.
- F3 Appointment Reminders: reminder emails before each appointment.
- F4 Cancellation Management: cancel online before the cutoff; the slot becomes free again.
- F5 Account Privacy: university login and role-based views of the schedule.
- F6 Appointment Rescheduling: move an appointment to another free slot before the cutoff.

F2 (Appointment Confirmation) was removed in version 2.0.

### 2.3 User Classes and Characteristics

| **User Class**                           | **Characteristics**                                                                                                                                         |
|:-----------------------------------------|:------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Patients (students and university staff) | They are the main users that use them every day it must to be easy to them to use it evey day because not all of them have an enough knowledge by technolgy |
| Reception Staff                          | See the appointments of all clinicians, but not the details of counseling appointments (R26). Handle cancellations and changes after the online cutoff.     |
| Clinicians                               | Doctors who check the schedules they need for their work                                                                                                    |
| Psychologist                             | Sees only their own important schedule..                                                                                                                    |
| UHC Management                           | Set the types of appointment and the opening hours                                                                                                          |
| University IT                            | Provides the university login and the connection to MediDesk.                                                                                               |
| Data Protection Officer (DPO)            | Approves how ClinicBook handles personal and health-related data (R13).                                                                                     |

### 2.4 Operating Environment

ClinicBook is a website that work on a mobiles and computer and you can open it through any browser and it connect all the systems (clinic book ,university service and medidesk )

### 2.5 Design and Implementation Constraints

- University Login : Users must log in with their university account..

- Privacy: ClinicBook must use role-based access control and only keep the data it needs. Patients only see their booking

- Data Protection: ClinicBook processes health-related data, so it must follow the GDPR. The DPO approves how ClinicBook handles this data (R13).

- Working With MediDesk: ClinicBook must work next to MediDesk without copying or showing any medical records.

- Budget: it should match the it fixed budget

### 2.6 Assumptions and Dependencies

- All students and staff who use the system have a university account that works.

- The UHC gives us the right appointment types, how long each one is, the opening hours and when each clinician is free.

- MediDesk has a way to share free slots and booking changes with ClinicBook.

- We can use the university email service to send the 48h and 2h reminders.

## 3. External Interface Requirements

### 3.1 User Interfaces

- ClinicBook is a systemwhere patients sign in with their university account to book, review, view, change and cancel appointments while staff see a schedule limited to what their role permits,. The system also shows clear error messages that guide users on what to do next, if there is no slots

### 3.2 Software Interfaces

ClinicBook uses the university login service to sign users in. The login service tells ClinicBook who the user is and what their role is. ClinicBook also connects with MediDesk to share free slots, clinician schedules, bookings, changes and cancellations. How this connection works is still being agreed with IT and the vendor.

The university email service sends the 48h and 2h reminders to the patient's university email.

ClinicBook has its own database that saves booking references, reminder times and user roles. It also stops two patients from booking the same slot at the same time.

### 3.3 Communications Interfaces

All data between the browser, the server and our services must be sent over HTTPS. Emails go to the patient's university email.

## 4. System Features

In version 2.0 we have 26 requirements R01 to R26 in five active features (F1, F3, F4, F5 and F6). F2 was removed, so its requirements are kept with the [deleted] tag. Each has its own ID, a type (FR, NFR or C), and is written so it can be tested.

### 4.1 Feature Breakdown & Stimulus/Response Sequences

#### Feature 1: Appointment Booking

**Priority: High**

[modified] R01 (FR, F1): After the patient chooses an appointment type, the system should show every free slot of that type from the current time to the end of the booking window in BR-03.

[modified] R02 (FR, F1): The system should let only one patient book each slot. If two patients confirm the same slot, only the first confirmation succeed, and the second patient should be told that the slot is no longer free.

[modified] R03 (FR, F1): Before the patient confirms a booking the date, time, appointment type and clinician of the selected slot must be appeared to him

[new] R16 (FR, F1): Th system shall show the patient a list of their own upcoming appointments, each with its date, time, appointment type, clinician and booking reference.

[new] R24 (FR, F1): When the patient confirms a booking, the system should give the appointment a unique booking reference.

#### Feature 2: Appointment Confirmation (removed)

**Status: Removed in version 2.0**

Reason: the case study does not ask for a confirmation email. Its scope lists booking, changing and canceling appointments, viewing slots, reminders and staff views. 
[deleted] R04 (FR, F2): Once a booking is successfully completed, the system should display an on-screen confirmation showing the booking details and reference number. The system shall also send a confirmation email to the patient.

[deleted] R05 (FR, F2): Once you logged in a patient should be able to view the next appointments along with the details of each one.

[deleted] R06 (NFR, F2): If the confirmation email fails to send, the booking shall remain confirmed.

#### Feature 3: Appointment Reminders

**Priority: Medium**

[modified] R07 (FR, F3): The system shall send the patient a first reminder

at the time set in BR-02. If the appointment is booked after that time has already passed, the first reminder shall not be sent.

[modified] R08 (FR, F3): The system shall send the patient a second

reminder at the time set in BR-02. If the appointment is booked after that time has already passed, the second reminder shall not be sent.

**R09:** When an appointment is canceled, any reminders should be stopped

#### Feature 4: Cancellation Management

**Priority: Medium**

[modified] R10 (FR, F4): The patient shall be able to cancel their own upcoming appointment online until the cutoff in BR-01.

**R11:** If any one cancel the system must return the slot back to the system to make patients them book again.

[new] R17 (FR, F4): After the cutoff, the system shall not offer online cancellation and shall instead show the reception phone number and opening hours

#### Feature 5: Account Privacy

**Priority: High**

[modified] R12 (C, F5): Every user shall sign in with their university account through the university login service before they can open any ClinicBook page other than the login page.

[modified] R13 (C, F5): The way ClinicBook handles personal and health-related data shall be approved by the university DPO before go-live.

[modified] R14 (FR, F5): For counseling appointments, the psychologist who holds the appointment shall be the only staff member who sees the patient's name and the appointment type. The patient still sees their own appointment (R16).

[modified] R15 (C, F5): ClinicBook shall not store or show medical records, clinical notes, diagnoses or prescriptions.

[new] R18 (FR, F5): A patient shall see only their own appointments and should never see which patient booked any other slot.

[new] R26 (FR, F5): For counseling appointments, reception shall see only that the time is booked, marked "Confidential".

#### Feature 6: Appointment Rescheduling

**Priority: Medium**

Patients move an upcoming appointment to another free slot of the same type, online and before the cutoff, instead of calling reception or not attending. To change the appointment type, the patient cancels (F4) and books again (F1). Based on the case scope "booking, changing, and canceling appointments" (BG1, BG2, BG3).

[new] R19 (FR, F6): The patient shall be able to change the date and time of their own upcoming appointment online

[new] R20 (FR, F6): When the patient changes an appointment, the system shall offer only free slots of the same appointment type

[new] R21 (FR, F6): When the patient confirms a change, the system shall book the new slot and free the old slot in one step. If the new slot is not free, the original appointment shall stay unchanged.

[new] R22 (FR, F6): After a change, the system shall send reminders for the new time and no reminders for the old time.

[new] R23 (FR, F6): A changed appointment shall keep its original booking reference.

[new] R25 (FR, F6): After the cutoff, the system shall not offer online changes and shall instead show the reception phone number and opening hours

### 4.2 Consolidated Master Requirements Table (R01–R26)

| **ID** | **Feature** | **Requirement Statement**                                                                                                                                                                                        | **Type** | **Status** |
|:-------|:------------|:-----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|:---------|:-----------|
| R01    | F1          | After the patient chooses an appointment type, the system should show every free slot of that type from the current time to the end of the booking window in BR-03.                                              | FR       | modified   |
| R02    | F1          | The system should let only one patient book each slot. If two patients confirm the same slot, only the first confirmation succeed, and the second patient should be told that the slot is no longer free.        | FR       | modified   |
| R03    | F1          | Before the patient confirms a booking the date, time, appointment type and clinician of the selected slot must be appeared to him                                                                                | FR       | modified   |
| R04    | F2          | Once a booking is successfully completed, the system should display an on-screen confirmation showing the booking details and reference number. The system shall also send a confirmation email to the patient.  | FR       | deleted    |
| R05    | F2          | Once you logged in a patient should be able to view the next appointments along with the details of each one.                                                                                                    | FR       | deleted    |
| R06    | F2          | If the confirmation email fails to send, the booking shall remain confirmed.                                                                                                                                     | NFR      | deleted    |
| R07    | F3          | The system shall send the patient a first reminder at the time set in BR-02. If the appointment is booked after that time has already passed, the first reminder shall not be sent.                              | FR       | modified   |
| R08    | F3          | The system shall send the patient a second reminder at the time set in BR-02. If the appointment is booked after that time has already passed, the second reminder shall not be sent.                            | FR       | modified   |
| R09    | F3          | When an appointment is canceled, any reminders should be stopped                                                                                                                                                 | FR       | unchanged  |
| R10    | F4          | The patient shall be able to cancel their own upcoming appointment online until the cutoff in BR-01.                                                                                                             | FR       | modified   |
| R11    | F4          | If any one cancel the system must return the slot back to the system to make patients them book again.                                                                                                           | FR       | unchanged  |
| R12    | F5          | Every user shall sign in with their university account through the university login service before they can open any ClinicBook page other than the login page.                                                  | C        | modified   |
| R13    | F5          | The way ClinicBook handles personal and health-related data shall be approved by the university DPO before go-live.                                                                                              | C        | modified   |
| R14    | F5          | For counseling appointments, the psychologist who holds the appointment shall be the only staff member who sees the patient's name and the appointment type. The patient still sees their own appointment (R16). | FR       | modified   |
| R15    | F5          | ClinicBook shall not store or show medical records, clinical notes, diagnoses or prescriptions.                                                                                                                  | C        | modified   |
| R16    | F1          | Th system shall show the patient a list of their own upcoming appointments, each with its date, time, appointment type, clinician and booking reference.                                                         | FR       | new        |
| R17    | F4          | After the cutoff, the system shall not offer online cancellation and shall instead show the reception phone number and opening hours                                                                             | FR       | new        |
| R18    | F5          | A patient shall see only their own appointments and should never see which patient booked any other slot.                                                                                                        | FR       | new        |
| R19    | F6          | The patient shall be able to change the date and time of their own upcoming appointment online                                                                                                                   | FR       | new        |
| R20    | F6          | When the patient changes an appointment, the system shall offer only free slots of the same appointment type                                                                                                     | FR       | new        |
| R21    | F6          | When the patient confirms a change, the system shall book the new slot and free the old slot in one step. If the new slot is not free, the original appointment shall stay unchanged.                            | FR       | new        |
| R22    | F6          | After a change, the system shall send reminders for the new time and no reminders for the old time.                                                                                                              | FR       | new        |
| R23    | F6          | A changed appointment shall keep its original booking reference.                                                                                                                                                 | FR       | new        |
| R24    | F1          | When the patient confirms a booking, the system should give the appointment a unique booking reference.                                                                                                          | FR       | new        |
| R25    | F6          | After the cutoff, the system shall not offer online changes and shall instead show the reception phone number and opening hours                                                                                  | FR       | new        |
| R26    | F5          | For counseling appointments, reception shall see only that the time is booked, marked "Confidential".                                                                                                            | FR       | new        |

## 5. Other Nonfunctional Requirements

### 5.1 Business Rules

- BR-01 Online Cutoff: Patients can cancel or change an appointment online until 24 hours before the start time. After that, only reception can cancel or change it.

- BR-02 Reminder Times: Reminder emails go out exactly 48 hours and 2 hours before every active appointment.

- BR-03 Booking Window: Patients can book slots up to 30 days ahead.

- BR-04 Opening Hours: Monday to Friday. Appointments start between 08:00 and 16:00. Reception (desk and phone (030) 123-4567) is open 08:00 to 16:00.

### 5.2 Security Requirements

Security in ClinicBook is covered by these requirements of Feature 5 R12, R13, R14, R15, R18 and R26, together with HTTPS for all communication

## Appendix C: Requirements Traceability Matrices

### C.1 Case Study Traceability Matrix (our requirements vs. Case Study R1)

| **Req ID** | **Type** | **Case Study Reference (R1)**                          | **Why It Links Here**                                                                                                                       |
|:-----------|:---------|:-------------------------------------------------------|:--------------------------------------------------------------------------------------------------------------------------------------------|
| R01        | FR       | The problem + online booking                           | Today patients can only book by phone in a short morning window; ClinicBook lets them see free slots online (BG3).                          |
| R02        | FR       | No clashes                                             | Two patients can't get the same slot (BG3).                                                                                                 |
| R03        | FR       | Booking flow (BG3)                                     | The patient checks date, time, type and clinician before confirming the booking (BG3).                                                      |
| R04        | FR       | Deleted with F2                                        | No longer part of the system.                                                                                                               |
| R05        | FR       | Deleted with F2                                        | No longer part of the system; viewing appointments is now R16.                                                                              |
| R06        | NFR      | Deleted with F2                                        | No longer part of the system.                                                                                                               |
| R07        | FR       | Reduce No-Shows                                        | The 48h reminder comes before the 24h cancel limit, so the patient still has time to cancel online and give the slot to someone else (BG2). |
| R08        | FR       | Reduce No-Shows                                        | A last reminder on the same day for people who forget (BG2).                                                                                |
| R09        | FR       | Reminders vs. cancellations                            | If the patient cancels, they should not get a reminder for it (BG2).                                                                        |
| R10        | FR       | Cancel rule + reception workload (BG1)                 | Uses the 24h rule. After that, the patient has to go to reception (BG1, BG2).                                                               |
| R11        | FR       | Using slots well                                       | When someone cancels, the slot is free again for another patient (BG2).                                                                     |
| R12        | C        | Case rule: university login                            | The case study says patients must use their university account, and this requirement is that rule (BG4).                                    |
| R13        | C        | Case rule: health-related data + DPO                   | The system processes health data, so the DPO must approve how ClinicBook handles it (BG4).                                                  |
| R14        | FR       | Counseling privacy                                     | Only the psychologist sees who has a counseling appointment (BG4).                                                                          |
| R15        | C        | Out of scope: medical records                          | Medical records stay in MediDesk and are never shown in ClinicBook (BG4).                                                                   |
| R16        | FR       | Patients managing their registration                   | Patients can check their appointments online instead of calling (BG1, BG3).                                                                 |
| R17        | FR       | Cancel rule + reception workload (BG1)                 | After the 24h cutoff the patient is shown how to contact reception (BG1).                                                                   |
| R18        | FR       | User roles                                             | Each patient only sees their own appointments (BG4).                                                                                        |
| R19        | FR       | Scope: changing appointments                           | Patients change their appointment online instead of calling (BG1, BG3).                                                                     |
| R20        | FR       | Scope: changing appointments                           | A change keeps the same appointment type, so its rules stay the same (BG3).                                                                 |
| R21        | FR       | Using slots well                                       | The old slot is freed and no appointment is lost (BG2).                                                                                     |
| R22        | FR       | Reduce No-Shows                                        | Reminders match the new time (BG2).                                                                                                         |
| R23        | FR       | Reception workload (BG1)                               | Reception can find a changed appointment by the same reference (BG1).                                                                       |
| R24        | FR       | Booking flow; reception workload (BG1)                 | Each booking gets a reference that patients and reception can use (BG1).                                                                    |
| R25        | FR       | Scope: changing appointments; reception workload (BG1) | After the 24h cutoff, changes go through reception, as cancellations do (BG1).                                                              |
| R26        | FR       | Counseling privacy                                     | Reception can plan the day without seeing counseling details (BG4).                                                                         |

### C.2 Prototype Traceability Matrix (our requirements vs. Prototype)

| **Req ID** | **Type** | **Prototype Page**                    | **What You Will See in the Prototype**                                                                                              |
|:-----------|:---------|:--------------------------------------|:------------------------------------------------------------------------------------------------------------------------------------|
| R01        | FR       | Book Appointment                      | After choosing a type, the patient sees the free slots for the next 30 days.                                                        |
| R02        | FR       | Book Appointment                      | A booked slot disappears from the list of free slots. Confirming a slot that was just taken shows "no longer free".                 |
| R03        | FR       | Book Appointment                      | Before confirming, the patient sees the date, time, type and clinician.                                                             |
| R04        | FR       | Deleted with F2                       | The confirmation page is removed from the prototype.                                                                                |
| R05        | FR       | Deleted with F2                       | Shown now by R16 (My Appointments).                                                                                                 |
| R06        | NFR      | Deleted with F2                       | The email-failure option is removed from the prototype.                                                                             |
| R07        | FR       | Sent Messages / My reminders          | A reminder email is shown 48 hours before the appointment. Booking less than 48 hours ahead sends no first reminder.                |
| R08        | FR       | Sent messages / My Reminders          | A second reminder is shown 2 hours before the appointment. Booking less than 2 hours ahead sends no second reminder.                |
| R09        | FR       | My Reminders, Sent messages           | After canceling, the reminders show as stopped and no further reminder appears in Sent messages.                                    |
| R10        | FR       | My Appointments, Cancellation         | The patient can cancel online until 24 hours before the appointment.                                                                |
| R11        | FR       | Book Appointment                      | After a cancellation, the slot is back in the list.                                                                                 |
| R12        | C        | Login page                            | Every user (patient or staff) must sign in with a university login before any page opens.                                           |
| R13        | C        | Login page                            | A process constraint, so it cannot be fully shown in a prototype. The login page shows a data protection notice that names the DPO. |
| R14        | FR       | My Schedule ()            | The psychologist sees the patient's name and type for her counseling appointments.                                                  |
| R15        | C        | Reception Schedule, My Schedule       | No medical data anywhere; a note says records stay in MediDesk.                                                                     |
| R16        | FR       | My Appointments                       | The patient sees all his upcoming appointments with date, time, type, clinician and reference.                                      |
| R17        | FR       | My Appointments, Cannot Cancel Online | Less than 24 hours before, "Contact reception" is shown with the phone number and hours.                                            |
| R18        | FR       | My Appointments                       | Each patient sees only their own bookings.                                                                                          |
| R19        | FR       | My Appointments, Change appointment   | A Change button is shown more than 24 hours before the appointment.                                                                 |
| R20        | FR       | Change appointment                    | Only free slots of the same type are offered.                                                                                       |
| R21        | FR       | Change appointment, Book Appointment  | The old slot is free again. If the new slot was taken, the original appointment stays.                                              |
| R22        | FR       | My reminders, Sent Messages           | Reminders follow the new time; none are sent for the old time.                                                                      |
| R23        | FR       | My Appointments                       | The reference is the same after the change.                                                                                         |
| R24        | FR       | My Appointments                       | Each new booking shows its own reference.                                                                                           |
| R25        | FR       | My Appointments, Change appointment   | Less than 24 hours before, there is no Change button; "Contact reception" is shown instead.                                         |
| R26        | FR       | Reception Schedule                    | Counseling appointments show only as "Confidential".                                                                                |
