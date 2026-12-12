/**
 * AWA booking backend: Google Apps Script web app.
 *
 * GET  -> { busy: ["2026-12-08 9:00", ...] }  slots already taken in the calendar
 * POST with date + time -> online meeting request: calendar event with a Google Meet link + email
 * POST without a date   -> message only: email
 *
 * Needs the advanced "Google Calendar API" service (for the Meet link).
 * Setup: see apps-script/README.md. Keep SLOTS in sync with index.html.
 */

const CALENDAR_ID = 'primary';            // or a dedicated calendar's ID
const NOTIFY_EMAIL = '';                  // empty = the Google account running the script
const TZ = 'Europe/Prague';
const SLOTS = ['9:00', '10:30', '13:00', '14:30', '16:00'];
const SLOT_MINUTES = 90;                  // a slot is busy if anything overlaps this window
const DAYS_AHEAD = 100;
const DURATIONS = {                       // online meeting types and their length
  'Strategický hovor': 20,
  'První setkání': 90,
};

function doGet() {
  const cal = calendar_();
  const now = new Date();
  const until = new Date(now.getTime() + DAYS_AHEAD * 864e5);
  const events = cal.getEvents(now, until).filter(e => !e.isAllDayEvent()); // all-day events (birthdays, holidays) don't block
  const busy = [];
  for (let d = new Date(now); d <= until; d = new Date(d.getTime() + 864e5)) {
    const day = Utilities.formatDate(d, TZ, 'yyyy-MM-dd');
    SLOTS.forEach(t => {
      const s = slotStart_(day, t), e = new Date(s.getTime() + SLOT_MINUTES * 6e4);
      if (events.some(ev => ev.getStartTime() < e && ev.getEndTime() > s)) busy.push(`${day} ${t}`);
    });
  }
  return json_({ busy });
}

function doPost(e) {
  let data;
  try { data = JSON.parse(e.postData.contents); } catch (err) { return json_({ ok: false, error: 'bad_request' }); }
  if (data.website) return json_({ ok: true });            // honeypot: bots fill hidden fields

  const name = clip_(data.name, 120), email = clip_(data.email, 200), phone = clip_(data.phone, 60);
  const service = clip_(data.service, 80), message = clip_(data.message, 4000);
  if (!name || !/.+@.+\..+/.test(email)) return json_({ ok: false, error: 'invalid' });
  const contact = [`Jméno: ${name}`, `E-mail: ${email}`, phone && `Telefon: ${phone}`].filter(Boolean).join('\n');

  if (!data.date && !data.time) {                          // message only
    if (!message) return json_({ ok: false, error: 'invalid' });
    MailApp.sendEmail({
      to: notifyEmail_(), replyTo: email,
      subject: `Nová zpráva z webu – ${name}`,
      body: `${contact}\n\nZpráva:\n${message}`,
    });
    return json_({ ok: true });
  }

  const type = Object.keys(DURATIONS).find(k => service.indexOf(k) === 0);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(data.date) || SLOTS.indexOf(data.time) < 0 || !type) {
    return json_({ ok: false, error: 'invalid' });
  }
  const start = slotStart_(data.date, data.time);
  if (start <= new Date()) return json_({ ok: false, error: 'invalid' });

  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const cal = calendar_();
    if (cal.getEvents(start, new Date(start.getTime() + SLOT_MINUTES * 6e4)).some(ev => !ev.isAllDayEvent())) {
      return json_({ ok: false, error: 'taken' });
    }
    const minutes = DURATIONS[type];
    const end = new Date(start.getTime() + minutes * 6e4);
    const details = `Online schůzka: ${type} (${minutes} min)\n${contact}` + (message ? `\n\nZpráva:\n${message}` : '');

    // Advanced Calendar service: CalendarApp can't create a Google Meet link.
    const ev = Calendar.Events.insert({
      summary: `Žádost: ${type} – ${name}`,
      description: details,
      start: { dateTime: start.toISOString(), timeZone: TZ },
      end: { dateTime: end.toISOString(), timeZone: TZ },
      colorId: '5',                                         // yellow = not confirmed yet
      reminders: { useDefault: false, overrides: [{ method: 'popup', minutes: 60 }] },
      conferenceData: { createRequest: { requestId: Utilities.getUuid(), conferenceSolutionKey: { type: 'hangoutsMeet' } } },
    }, cal.getId(), { conferenceDataVersion: 1 });

    const when = Utilities.formatDate(start, TZ, 'd. M. yyyy, H:mm');
    MailApp.sendEmail({
      to: notifyEmail_(), replyTo: email,
      subject: `Nová rezervace: ${when} – ${name}`,
      body: `Termín: ${when}\n${details}\n\nGoogle Meet: ${ev.hangoutLink || '(odkaz najdete v události)'}\nUdálost: ${ev.htmlLink}`,
    });
    return json_({ ok: true });
  } finally {
    lock.releaseLock();
  }
}

function calendar_() {
  return CALENDAR_ID === 'primary' ? CalendarApp.getDefaultCalendar() : CalendarApp.getCalendarById(CALENDAR_ID);
}

function notifyEmail_() {
  return NOTIFY_EMAIL || Session.getEffectiveUser().getEmail();
}

function slotStart_(day, time) {
  return Utilities.parseDate(`${day} ${time}`, TZ, 'yyyy-MM-dd H:mm');
}

function clip_(v, n) {
  return String(v || '').trim().slice(0, n);
}

function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

// Run once from the editor to grant Calendar + Gmail permissions.
function authorize() {
  calendar_().getName();
  Calendar.Calendars.get('primary');
  MailApp.getRemainingDailyQuota();
}
