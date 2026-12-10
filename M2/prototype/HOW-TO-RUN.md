# ClinicBook Prototype – How to run and demonstrate (Milestone 2)

This prototype matches the Itr2 SRS (`M2/SRS.md`, version 2.0): features F1, F3, F4, F5 and F6, requirements R01–R26.
F2 (Appointment Confirmation) was removed in version 2.0. Its requirements R04–R06 are kept in the SRS as `[deleted]` and are not shown in the prototype.

## Run it
1. Download or clone the repository and switch to the `Itr2` branch.
2. Open `M2/prototype/index.html` in any modern browser (Chrome, Firefox, Edge, Safari).
   No installation, server or internet connection is needed (internet only loads the font; without it a system font is used).
3. Click **Reset demo data** in the striped bar at the top before a demonstration.

## Log in
The real system would use the university login. The prototype simulates it: choose any demo account on the login page.
The login page also shows the data protection notice that names the Data Protection Officer (R13).

| Account | Role in prototype |
|---|---|
| Lena Fischer | Patient (student) |
| Markus Weber | Patient (university employee) |
| Jana Novak | Reception |
| Dr. Samir Haddad | Clinician (general physician) |
| Eva Lindgren | Clinician (psychologist) |
| UHC Nurse | Clinician (nurse) |
| Dr. Miriam Kessler | Clinician (head of UHC) |

## Demo tools (striped bar at the top)
These are for the demonstration only and are not part of ClinicBook itself.

- **Simulated time**: move the clock forward or back to show time-based behaviour (reminders, the 24-hour cutoff).
- **Use real time**: return to the current time.
- **Show requirement tags**: show or hide the small `R01`–`R26` labels that mark where each requirement is demonstrated.
- **Reset demo data**: clear everything and start fresh.

## Pages
| Menu item | Who sees it | What it shows |
|---|---|---|
| My appointments | Patients | Own upcoming appointments with reference; Cancel and Change buttons |
| Book appointment | Patients | Choose a type, pick a free slot, review and confirm |
| My reminders | Patients | Planned, sent and stopped reminders |
| Last cancellation | Patients | Result of the last cancellation |
| Today’s schedule | Reception | All appointments; counseling only as "Confidential" |
| My schedule | Clinicians | Own appointments only |
| Requirement traceability | Everyone | Every feature and requirement R01–R26 with its status and page |
| Sent messages (simulated) | Everyone | Emails the system would send to the signed-in user |

Two patient pages are opened from buttons, not from the menu: **Change appointment** (Change button) and **Cannot Cancel or Change Online** ("Contact reception" link).

## Business rules used by the prototype (SRS 5.1)
| Rule | Value |
|---|---|
| BR-01 Online cutoff | Cancel or change online until 24 hours before the appointment |
| BR-02 Reminder times | 48 hours and 2 hours before |
| BR-03 Booking window | 30 days ahead |
| BR-04 Opening hours | Mon–Fri, appointments start 08:00–16:00; reception (030) 123-4567, 08:00–16:00 |

## Simulated messages
No real emails are sent. Reminders the system would send appear under **Sent messages (simulated)**, and each user sees only their own messages.

## Demonstration walkthrough

### F1: Appointment Booking
1. Log in as **Lena Fischer** → **Book appointment** → choose **General Physician**. Only free GP slots for the next 30 days are listed (R01).
2. Pick a slot. The review panel shows date, time, type and clinician before confirming (R03).
3. Click **Confirm booking**. You go to **My appointments**, where the appointment is listed with date, time, type, clinician and a unique reference (R16, R24).
4. Two patients, same slot (R02): open the prototype in a second tab, log in as **Markus Weber** there and select the same slot. Confirm in the first tab, then in the second: Markus is told the slot is no longer free.

### F3: Appointment Reminders
1. Book an appointment at least 3 days ahead. **My reminders** shows two pending reminders (48 h and 2 h).
2. Set **Simulated time** to 47 hours before the appointment and wait about 2 seconds: the first reminder appears in **Sent messages** (R07).
3. Set it to 1 hour 59 minutes before: the second reminder is sent (R08).
4. Book another appointment only about 30 hours ahead: only the 2-hour reminder is planned, because the 48-hour time has already passed (R07).
5. Cancel an appointment that has pending reminders: in **My reminders** they show as stopped and nothing more is sent (R09).

### F4: Cancellation Management
1. In **My appointments**, click **Cancel** on an appointment more than 24 hours away and confirm. The **Appointment Canceled** page appears (R10).
2. Go to **Book appointment**: the slot is free again for other patients (R11).
3. Set **Simulated time** to less than 24 hours before an appointment. The Cancel button is replaced by **Contact reception**, which opens a page with the reception phone number and opening hours (R17).

### F5: Account Privacy
1. Log out and type `#book` at the end of the address: you are sent back to the login page (R12). The login page shows the data protection notice (R13).
2. Log in as **Lena**, book a **Psychologist (Counseling)** appointment, log out.
3. Log in as **Jana Novak** (reception): the counseling appointment shows only as booked, "Confidential" (R26).
4. Log in as **Eva Lindgren** (psychologist): she sees the patient's name and type of her own counseling appointment (R14).
5. Log in as **Dr. Samir Haddad**: he sees only his own appointments and no counseling details (R14). Staff pages note that medical records stay in MediDesk (R15).
6. Log in as **Markus**: he sees none of Lena's appointments or messages, and no page shows who booked a slot (R18).

### F6: Appointment Rescheduling
1. Log in as **Lena** and book a **General Physician** appointment more than 24 hours ahead.
2. In **My appointments**, click **Change** (R19). The **Change appointment** page shows the current appointment and only free slots of the same type within the next 30 days (R20).
3. Click **Choose** on a new slot and confirm. **My appointments** shows the new time with the **same reference** (R23), and the old slot is free again on **Book appointment** (R21).
4. **My reminders** shows the old reminders as stopped and new ones for the new time (R22).
5. Slot taken meanwhile (R21): open **Change appointment** in one tab; in a second tab, log in as Markus and book one of the listed slots; then choose that slot in the first tab. Lena is told the slot is no longer free and her original appointment stays unchanged.
6. Set **Simulated time** to less than 24 hours before the appointment: there is no Change button; **Contact reception** shows the reception phone number and opening hours (R25).

## Requirement → page
| Req | Page | How to see it |
|---|---|---|
| R01 | Book appointment | Free slots of the chosen type for the next 30 days |
| R02 | Book appointment | Second patient confirming the same slot is told it is no longer free |
| R03 | Book appointment | Review panel before confirming |
| R04–R06 | — | Deleted in version 2.0 (F2 removed); shown crossed out on the traceability page |
| R07 | Sent messages, My reminders | 48-hour reminder; none if booked later than that |
| R08 | Sent messages, My reminders | 2-hour reminder; none if booked later than that |
| R09 | My reminders, Sent messages | Reminders stopped after cancelling |
| R10 | My appointments | Cancel until 24 hours before |
| R11 | Book appointment | Canceled slot is free again |
| R12 | Login page | Every page needs a login first |
| R13 | Login page | Data protection notice naming the DPO |
| R14 | My schedule (Eva Lindgren) | Only the psychologist sees counseling patient and type |
| R15 | Today’s schedule, My schedule | No medical data; records stay in MediDesk |
| R16 | My appointments | Own upcoming appointments with reference |
| R17 | Cannot Cancel or Change Online | Reception phone and hours after the cutoff |
| R18 | My appointments, Sent messages | Patients see only their own data |
| R19 | My appointments, Change appointment | Change button more than 24 hours before |
| R20 | Change appointment | Only free slots of the same type |
| R21 | Change appointment, Book appointment | Old slot freed; original kept if the new slot was taken |
| R22 | My reminders, Sent messages | Reminders follow the new time |
| R23 | My appointments | Same reference after the change |
| R24 | My appointments | Each booking has its own reference |
| R25 | Cannot Cancel or Change Online | No online change after the cutoff; reception info |
| R26 | Today’s schedule | Counseling shown only as "Confidential" |
