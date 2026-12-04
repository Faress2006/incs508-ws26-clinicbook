# ClinicBook Prototype – How to run and demonstrate

## Run it
1. Download or clone the repository and switch to the `Itr1` branch.
2. Open `M1/prototype/index.html` in any modern browser (Chrome, Firefox, Edge, Safari).
   No installation, server, or internet connection is needed (internet only loads the font; without it a system font is used).

## Log in
The real system would use the university login. The prototype simulates it:
choose any demo account on the login page.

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

- **Simulated time**: move the clock forward or back to show time-based behaviour.
- **Use real time**: return to the current time.
- **Show requirement tags**: show or hide the small `R01`–`R15` labels that mark where each requirement is demonstrated.
- **Reset demo data**: clear everything and start fresh.

## Traceability
Open **Requirement traceability** in the side menu. It lists every feature (F1–F5) and requirement (R01–R15) from `M1/SRS.md`,
with a link to the page that demonstrates it and a short note on how to demonstrate it.

## Simulated messages
No real emails or SMS are sent. Anything the system would send appears under **Sent messages (simulated)**.

## Demonstration walkthrough

### F1: Appointment Booking (Fares)
1. Log in as Lena Fischer
2. Click Book Appointment, select General Physician, pick a slot
3. Review panel shows date, time, type, clinician
4. Click Confirm Booking

### F2: Appointment Confirmation (Ziad)
1. After booking, confirmation screen shows reference number and details
2. Check Sent Messages for the confirmation email
3. Check "Simulate email failure" in demo bar, book again, yellow banner appears but booking stays

### F3: Appointment Reminders (Adam)
1. Book an appointment 3 days ahead
2. Change simulated time to 48 hours before the appointment, wait 2 seconds, check Sent Messages for reminder
3. Change simulated time to 2 hours before, second reminder appears

### F4: Cancellation Management (Marwan)
1. Go to My Appointments, click Cancel on an appointment more than 24 hours away, cancellation confirmed
2. Set simulated clock to less than 24 hours before, Cancel button shows "Contact reception"
3. After canceling, go to Book Appointment, the slot is available again

### F5: Account Privacy (Mohamed Gamal)
1. Try to open any page without logging in, redirected to login
2. Log in as Lena, book a psychologist appointment, log out
3. Log in as Jana Novak (reception), psychologist appointment shows "Confidential"
4. Log in as Eva Lindgren, sees full counseling details
5. Log in as Dr. Haddad, sees only his own appointments
