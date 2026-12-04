# AI Use Log

This file records every use of AI in this project, as required by the Milestone 1 guidelines.

**Statement:** No AI tool was used to generate, draft, rewrite, or paraphrase any part of the SRS (M1/SRS.md). All features and requirements were written by the team members. AI was used for project planning, the prototype, a feedback-only review of the Milestone 1 SRS (approved by the TA), and converting the final Milestone 1 SRS from Word to Markdown.

| # | Date | Tool | Team member | Purpose | Output produced | How verified, tested, and modified |
|---|---|---|---|---|---|---|
| 1 | 2026-11-19 | Claude (claude.ai) | Fares Yasser | Understand the milestone: what an SRS is, the general process, and a project plan. Divided the project into tasks and assigned features (F1–F5) across 5 team members.  | Explanations, a generic SRS structure guide, an example SRS for an unrelated system (campus lost and found), work split table with feature assignments and review pairs. No ClinicBook SRS content. | Compared against the Week 7 template and Week 8 PDRE lecture. Team discussed and agreed on the split in a team meeting. Nothing was copied into the SRS. |
| 2 | 2026-11-19 | Claude (claude.ai) | Fares Yasser | Generate repository templates and the prototype foundation (plain HTML/CSS/JS): app shell, simulated university login, role views, demo tools, traceability page. | README.md and AI-USE.md templates; M1/prototype/ files: index.html, styles.css, data.js, app.js, HOW-TO-RUN.md | Opened in Chrome, tested each role login, logout, reset, simulated clock. |
| 3 | 2026-11-26 | Claude (claude.ai) | Fares Yasser | Built F1 Appointment Booking feature for the prototype (R01, R02, R03). Updated data.js with all 15 requirements and appointment types. | Booking page with slot picker, double-booking prevention, review panel, confirmation flow, cancellation logic in app.js and data.js | Tested in Chrome: logged in as patient, booked appointment, verified double-booking blocked, tested cancel >24h and <24h. |
| 4 | 2026-11-26 | ChatGPT (OpenAI) | Mohamed Gamal | Built F5 Account Privacy feature (R12, R13, R14, R15). Implementation, Git commands, debugging, integration testing. | f5-privacy.js with login enforcement, role-based views, counseling confidentiality, MediDesk sync indicator | Manually tested using different patient and staff accounts to verify login restrictions, appointment privacy, counseling confidentiality, and simulated MediDesk integration. |
| 5 | 2026-11-27 | Claude (claude.ai) | Adam Mohamed | Built F3 Appointment Reminders feature (R07, R08, R09). | f3-reminders.js with 48h/2h reminder system and cancellation suppression | Tested in browser using simulated clock, checked Sent Messages, verified cancel stops reminders. |
| 6 | 2026-11-27 | Cursor | Marwan | Built F4 Cancellation Management feature (R10, R11). | f4-cancellation.js and script tag in index.html. Commit 01dba77. | Tested as Lena Fischer: cancel >24h worked and slot released. Simulated clock <24h showed Contact Reception message. |
| 7 | 2026-11-29 | ChatGPT (OpenAI) | Ziad Mohamed | Built F2 Appointment Confirmation feature (R04, R05, R06). | f2-confirmation.js with booking confirmation screen and email failure handling | Tested by booking appointment, checking confirmation screen, viewing My Appointments, testing email failure simulation. Booking stays confirmed when email fails. |
| 8 | 2026-11-30 | Claude (claude.ai) | Fares Yasser | Fixed two bugs in F4 (f4-cancellation.js): cancellation page shown when the patient pressed "Cancel" in the confirm pop-up, and Last cancellation visible to other patients. | Small edits to f4-cancellation.js. | Tested: cancel with OK shows the cancellation page, cancel with "Cancel" keeps the appointment, another patient sees "No recent cancellation". |
| 9 | 2026-11-30 | Claude (claude.ai) | Fares Yasser | Feedback-only review of the Milestone 1 SRS (approved by the TA). | Comments on structure, typos, PDRE issues and traceability gaps. No SRS text was written or rewritten by AI. | The team made every fix in their own words. |
| 10 | 2026-11-30 | Claude (claude.ai) | Fares Yasser | Converted the final Milestone 1 SRS from Word to Markdown. | Format conversion only, no wording changed. | Checked SRS.md on GitHub against the Word file. |

## Milestone 2

| # | Date | Tool | Team member | Purpose | Output produced | How verified, tested, and modified |
|---|---|---|---|---|---|---|
| 1 | 2026-12-04 | Claude (Claude Code) | Fares Yasser | Created the Itr2 branch from Itr1 and renamed M1 to M2; updated this log. | Itr2 branch with M2/ folder; this AI-USE update. No SRS content was changed. | Checked on GitHub that Itr1 is unchanged and that M2/SRS.md is identical to M1/SRS.md. |
