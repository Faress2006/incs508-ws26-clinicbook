# SRS

**for ClinicBook**

| Document | Details |
|---|---|
| Version | 1.1 |
| Date | 26 November 2026 |
| Members | (Fares, Ziad, Adam, Marwan, Mohamed Gamal) |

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
  - 2.2 User Classes and Characteristics
  - 2.3 Operating Environment
  - 2.4 Design and Implementation Constraints
  - 2.5 Assumptions and Dependencies
- 3\. External Interface Requirements
  - 3.1 User Interfaces
  - 3.2 Software Interfaces
  - 3.3 Communications Interfaces
- 4\. System Features & Requirements Specification
  - 4.1 Feature Breakdown & Stimulus/Response Sequences
    - Feature 1: Appointment Booking
    - Feature 2: Appointment Confirmation
    - Feature 3: Appointment Reminders
    - Feature 4: Cancellation Management
    - Feature 5: Account Privacy
  - 4.2 Consolidated Master Requirements Table (R01–R15)
- 5\. Other Nonfunctional Requirements
  - 5.1 Business Rules
- Appendix C: Requirements Traceability Matrices
  - C.1 Case Study Traceability Matrix
  - C.2 Prototype Traceability Matrix

## Revision History

| Name | Date | Reason for Changes | Version |
|---|---|---|---|
| ClinicBook Project Team | 26 Nov 2026 | First draft, based on the ClinicBook case study. | 1.0 |
| ClinicBook Project Team | 30 Nov 2026 | Removed sections 3.2, 5.1–5.4 and 6; fixed Appendix C and section numbering; added feature priorities; restored BG references in C.1. | 1.1 |

## 1. Introduction

### 1.1 Purpose

This SRS describes what ClinicBook needs to do and cover the requirments that should be in the clinic . clinic book is an online registration method  at university health care  the  features are un release 1.0  and how the system help other systems

We wrote it so that our team, the UHC, University IT, developers and testers all work from the same page.

### 1.2 Document Conventions

- Requirement Identifiers: the file have 15 requirment  from R01 to R015

- Requirement Types: the requirement have 3 categories ( functional , non functional ,constraint )

### 1.3 Intended Audience and Reading Suggestions

- UHC Management & Staff: Read sections 1 and 2 to know the scope, the users, the business goals and the rules.

- Developers: Read sections 2, 3 and 4 to know how the system works, the other systems it connects to, and R01 to R15.

- Testers & Evaluators: Read sections 4 and 5 and Appendix C to make test cases and check each requirement with the case study and the prototype.

- University IT & DPO: Read 2.5, 3.2 and 3.3 to know about the login, MediDesk and the privacy rules.

### 1.4 Product Scope

Clinic book ,students and the staff can choose the type of  appointment that they need and see the  slots for 30 days , They book, check their booking, and get a confirmation plus reminders 48 hours and 2 hours before. If they need to cancel, they can do it online , Reception staff and clinicians can see the parts of the schedule their role allows.

It helps the UHC with four business goals:

BG1: Less time for reception on routine booking calls.

BG2: Reduce No-Shows.

BG3: Patients can find and book a good appointment online without phoning.

BG4: Keep patient data private.

Not included: electronic medical records, clinical notes, prescriptions, billing and video calls.

### 1.5 References

| Ref ID | Details |
|---|---|
| R1 | Requirements Engineering case study: ClinicBook. GIU, , Winter 2026. |
| R2 | IEEE-style SRS template and the milestone grading criteria, , Winter 2026. |

## 2. Overall Description

### 2.1 Product Perspective

ClinicBook is a  website fo r registration at a university health care in berlin  patient call the clinic during short time in morning or just walk in wich make the clinic very busy and slots get wasted  so the clinic uses medidesk where clinicans keep their record   and their calenders  and the clinic book never shows medical records everyone open the website   and can log in with his university account

### 2.2 User Classes and Characteristics

| User Class | Characteristics |
|---|---|
| Patients (students and university staff) | They are the main users that use them every day it must to be easy to them to use it evey day because not all of them have an enough knowledge by technolgy |
| Reception Staff | They don’t see all important details they only see some cases that are related to them |
| Clinicians | Doctors who check the schedules they need for their work |
| Psychologist | Sees only their own important  schedule.. |
| UHC Management | Set the types of appointment and the opening hours |
| University IT | make sure we follow data protection law. |

### 2.3 Operating Environment

ClinicBook is a website that work on a mobiles and computer and you can open it through any  browser  and it connect all the systems (clinic book ,university service and medidesk )

### 2.4 Design and Implementation Constraints

- University Login : Users must log in with their university account..

- Privacy: ClinicBook must use role-based access control and only keep the data it needs. Patients only see their booking

- Working With MediDesk: ClinicBook must work next to MediDesk without copying or showing any medical records.

- Budget: it should match the it fixed budget

### 2.5 Assumptions and Dependencies

- All students and staff who use the system have a university account that works.

- The UHC gives us the right appointment types, how long each one is, the opening hours and when each clinician is free.

- MediDesk has a way to share free slots and booking changes with ClinicBook.

- We can use the university email service to send confirmations and the 48h and 2h reminders.

## 3. External Interface Requirements

### 3.1 User Interfaces

- ClinicBook is a systemwhere patients sign in with their university account to book, review, view, and cancel appointments while staff see a schedule limited to what their role permits,. The system also shows clear error messages that guide users on what to do next,  if there is no slots

### 3.2 Software Interfaces

ClinicBook uses the university login service to sign users in. The login service tells ClinicBook who the user is and what their role is. ClinicBook also connects with MediDesk to share free slots, clinician schedules, bookings and cancellations. How this connection works is still being agreed with IT and the vendor.

The university email service sends the booking confirmation and the 48h and 2h reminders to the patient's university email.

ClinicBook has its own database that saves booking numbers, reminder times and user roles. It also stops two patients from booking the same slot at the same time.

### 3.3 Communications Interfaces

All data between the browser, the server and our services must be sent over HTTPS. Emails go to the patient's university email. If an email fails, the booking still counts and the patient sees a message on the screen.

## 4. System Features & Requirements Specification

We have exactly 15 requirements (R01 to R15), devided  into five features, one per team member. Each has its own ID, a type (FR, NFR or C), and is written so it can be tested.

### 4.1 Feature Breakdown & Stimulus/Response Sequences

#### Feature 1: Appointment Booking

**Priority: High**

R01: When you login the patient should see the available slots for the next 30 days. [FR]

R02: The system must prevent 2 patient from registering the same time slot. [NFR]

R03: Before the patient confirm booking the system must show all details of the booking (date and type). [FR]

#### Feature 2: Appointment Confirmation

**Priority: High**

R04: Once a booking is successfully completed, the system should display an on-screen confirmation showing the booking details and reference number. The system shall also send a confirmation email to the patient. [FR]

R05: Once you logged in a patient should be able to view the next appointments along with the details of each one. [FR]

R06: If the confirmation email fails to send, the booking shall remain confirmed. [NFR]

#### Feature 3: Appointment Reminders

**Priority: Medium**

R07: The system shall send the patient a reminder email by 48 hours before their appointment. [FR]

R08: The system shall send a second reminder 2 hours before the appointment. [FR]

R09: When an appointment is canceled, any reminders should be stopped. [FR]

#### Feature 4: Cancellation Management

**Priority: Medium**

R10: The patient should be able to cancel 24 hour before the reservation after that you should contact them. [FR]

R11: If any one cancel the system must return the slot back to the system to make patients them book again. [FR]

#### Feature 5: Account Privacy

**Priority: High**

R12: Patients must log in with their university account before they can book or use. [C]

R13: ClinicBook must follow data protection rules patients should see only their own bookings. [C]

R14: Only staff with permission shall be able to see the details of psychologist and counseling appointments. [NFR]

R15: ClinicBook must work with the university login service and MediDesk without showing medical records. [C]

### 4.2 Consolidated Master Requirements Table (R01–R15)

| ID | Feature / Owner | Requirement Statement | Type |
|---|---|---|---|
| R01 | F1 | When you login the patient should see the available slots for the next 30 days | FR |
| R02 | F1 | The system must prevent 2 patient from registring te same time slot. | NFR |
| R03 | F1 | Before the patient confirm booking the system must show all details of the booking   (date and type ) | FR |
| R04 | F2 | once a booking is successfully completed, the system should  display an on-screen confirmation showing the booking details and reference number. The system shall also send a confirmation email to the patient. | FR |
| R05 | F2 | Once you logged in the  a patient should  be able to view the next  appointments along with the details of each one. | FR |
| R06 | F2 | If the confirmation email fails to send, the booking shall remain confirmed | NFR |
| R07 | F3 | the system shall send the patient a reminder email  by 48 hours before their appointment | FR |
| R08 | F3 | The system shall send a second reminder 2 hours before the appointment, | FR |
| R09 | F3 | When an appointment is canceled, any reminders should be stopped | FR |
| R10 | F4 | The patient should be able to cancel 24 hour before the reservation after that you should contact them | FR |
| R11 | F4 | If any one cancel the system  must return the slot back to the system to make patients  them book again | FR |
| R12 | F5 | Patients must log in with their university account before they can book or use | C |
| R13 | F5 | ClinicBook must follow data protection rules patients  should see only their own bookings,. | C |
| R14 | F5 | Only staff with permission shall be able to see the details of psychologist and counseling appointments.. | NFR |
| R15 | F5 | ClinicBook must work with the university login service and MediDesk without showing medical records | C |

## 5. Other Nonfunctional Requirements

### 5.1 Business Rules

- Cancellation  system : Patients can cancel online until 24 hours before the start time.

- Reminder Times: Reminder emails go out exactly 48 hours and 2 hours before every active appointment.

## Appendix C: Requirements Traceability Matrices

### C.1 Case Study Traceability Matrix (our requirements vs. Case Study R1)

| Req ID | Type | Case Study Reference (R1) | Why It Links Here |
|---|---|---|---|
| R01 | FR | The problem + online booking | you can only call in the morning  if you to register after that  you must go online |
| R02 | NFR | No clashes | Two patients can't get the same slot,. |
| R03 | FR | Booking Confirmation Flow | Patient -checks date, time, type and doctor before they confirm    the registration . |
| R04 | FR | Confirmation + emails | They get number and an email away (BG1). |
| R05 | FR | Patients managing their registration | Patients can check their appointment online instead of calling (BG1, BG3). |
| R06 | NFR | Reliability + email problems | If the email does not work, the booking is still saved. |
| R07 | FR | Business Goal BG2 (Reduce No-Shows) | The 48h reminder comes before the 24h cancel limit, so the patient still has time to cancel online and give the slot to someone else. |
| R08 | FR | Business Goal BG2 (Reduce No-Shows) | A last reminder on the same day for people who forget. |
| R09 | FR | Reminders vs. cancellations | If the patient cancels, they should not get a reminder for it. |
| R10 | FR | Cancel rule + reception workload (BG1) | Uses the 24h rule. After that, the patient has to go to reception. |
| R11 | FR | Using slots well (BG1, BG3) | When someone cancels, the slot is free again for another patient. |
| R12 | C | Case rule: university login | The case study says patients must use their university account, and this requirement is that rule. |
| R13 | C | User roles (BG4) | Each user (patient, reception, clinician) only sees what is for their role. |
| R14 | NFR | Counseling privacy (BG4) | Counseling appointments are private, so staff who don't need them can't see them. |
| R15 | C | Case rule: MediDesk + IT | The case says ClinicBook must work with MediDesk and the university login and not show medical records. |

### C.2 Prototype Traceability Matrix (our requirements vs. Prototype)

| Req ID | Type | Prototype Page | What You Will See in the Prototype |
|---|---|---|---|
| R01 | FR | Book Appointment | After login, the patient slots for the next 30 days. |
| R02 | NFR | Book Appointment | After  you register  your time disappear from the time slots |
| R03 | FR | Book Appointment, Last confirmation | Before confirming the patient sees    his registration details |
| R04 | FR | Last confirmation, Sent Messages | After you confirm an email will be send to you . |
| R05 | FR | My Appointments | The patient sees all his appointment in the next time |
| R06 | NFR | Last confirmation | A banner says the email could not be sent, but the booking is still confirmed. |
| R07 | FR | Sent Messages / My reminders | A reminder email is shown 48 hours before the appointment, |
| R08 | FR | Sent Messages / My reminders | A second reminder is shown 2 hours before the appointment. |
| R09 | FR | My Appointments, My reminders | After canceling, the appointment disappears from My Appointments. |
| R10 | FR | My Appointments → Last cancellation | The patient can cancel online until 24 hours before the appointment. After that, they should  told to contact reception. |
| R11 | FR | Book Appointment | After a cancellation, the slot is back in the list |
| R12 | C | Login page | The patient must sign in with a university login before they can book or use the system. |
| R13 | C | My Appointments | Each patient sees only their own bookings. |
| R14 | NFR | Reception Schedule, | Reception sees appointments as "Confidential" |
| R15 | C | Login page, MediDesk sync demo panel | ClinicBook connects to a simulated university login and a simulated MediDesk sync (demo panel), and no medical records are shown. |
