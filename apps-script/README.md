# Booking → Google Calendar

The contact form on `index.html` sends everything to this Google Apps Script. Visitors either
just write a message, or pick a slot in the calendar for an online meeting (Strategický hovor or
První setkání). The script:

- **message only:** sends an e-mail "Nová zpráva z webu – Jméno" to the owner
- **online meeting:** creates a **yellow event** "Žádost: … – Jméno" in the calendar (yellow = not
  confirmed yet) with a **Google Meet link**, the client's details and message in the description
  and a popup reminder 1 h before, and sends an e-mail "Nová rezervace: …" with the Meet link
- in both cases Reply in the e-mail goes straight to the client
- tells the website which slots are already taken (any timed event in the calendar blocks the
  90-minute slot it overlaps), so nobody can book over an existing appointment

## Setup (once, ~5 minutes)

1. Sign in to the Google account whose calendar should receive bookings and open
   https://script.google.com → **New project**. Name it "AWA rezervace".
2. Replace the contents of `Code.gs` with this folder's `Code.gs`.
3. ⚙️ **Project Settings** → set the time zone to *(GMT+01:00) Central European Time – Prague*.
   In the left panel next to **Services** click **+** → *Google Calendar API* → **Add**
   (needed for the Google Meet link).
4. In the editor choose the `authorize` function → **Run** → allow access to Calendar and Gmail
   (on "Google hasn't verified this app": *Advanced → Go to AWA rezervace*, as it's your own script).
5. **Deploy → New deployment** → type *Web app*:
   - Execute as: **Me**
   - Who has access: **Anyone**
   → **Deploy** and copy the *Web app URL* (ends with `/exec`).
6. In `index.html` paste it into `const BOOKING_URL = '';`.

Test: open the site, book a slot, check the calendar and inbox.

## Later changes

- After editing `Code.gs`: **Deploy → Manage deployments → ✏️ → Version: New version → Deploy**
  (the URL stays the same).
- Different calendar: put its ID (Calendar settings → *Integrate calendar*) into `CALENDAR_ID`.
- Different notification address: `NOTIFY_EMAIL`.
- Changing times: edit `SLOTS` in **both** `Code.gs` and `index.html`.
- Vacation or a day off: add a timed (not all-day) event covering those hours, and the slots disappear
  from the website.

## Confirming a request

Open the yellow event → add the client's e-mail as a guest → Save → "Send" the invitation, and
change the colour. The client gets a regular calendar invitation with the Google Meet link.
