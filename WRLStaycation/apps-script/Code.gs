/**
 * WRL Staycation booking backend (Google Apps Script, bound to your Google Sheet).
 *
 *  - The website sends booking requests here. You get a Gmail with "Confirm & block dates" / "Decline" buttons.
 *  - Confirming adds the nights to the "Blocked" tab, so the website calendar shows them as booked.
 *  - The website reads booked dates from here (?action=availability), so the sheet itself can stay private.
 *
 * Setup steps: see SETUP.md in this folder.
 */

const BLOCKED_TAB = 'Blocked';    // columns: Start date | End date | Note
const REQUESTS_TAB = 'Requests';  // filled in automatically
const MAX_NIGHTS = 30;

const REQUEST_HEADERS = ['Received', 'ID', 'Status', 'Check-in', 'Check-out', 'Nights', 'Guests',
  'Name', 'Contact', 'Email', 'Facebook', 'Address', 'Guest names', 'Token'];

/* ---------------- Web endpoints ---------------- */

function doGet(e) {
  const p = (e && e.parameter) || {};
  if (p.action === 'availability') return json_({ ok: true, blocked: getBlockedKeys_() });
  if (p.action === 'confirm' || p.action === 'decline') return decide_(p);
  return json_({ ok: true, service: 'WRL Staycation bookings' });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const d = JSON.parse((e && e.postData && e.postData.contents) || '{}');
    if (d.website) return json_({ ok: true }); // spam trap field, real visitors leave it empty

    const name = clean_(d.name, 100);
    const contact = clean_(d.contact, 40);
    const checkin = clean_(d.checkin, 10);
    const checkout = clean_(d.checkout, 10);
    const guests = Math.max(1, Math.min(10, parseInt(d.guests, 10) || 1));
    if (!name || !contact) return json_({ ok: false, error: 'missing_fields' });
    if (!isKey_(checkin) || !isKey_(checkout) || checkout <= checkin) return json_({ ok: false, error: 'bad_dates' });
    if (checkin < todayKey_()) return json_({ ok: false, error: 'bad_dates' });
    const nights = nightsBetween_(checkin, checkout);
    if (nights > MAX_NIGHTS) return json_({ ok: false, error: 'too_long' });

    const clash = firstClash_(checkin, checkout);
    if (clash) return json_({ ok: false, error: 'dates_taken', date: clash });

    const id = Utilities.getUuid().slice(0, 8).toUpperCase();
    const token = Utilities.getUuid().replace(/-/g, '');
    const guestNames = (Array.isArray(d.guestNames) ? d.guestNames : []).map(g => clean_(g, 80)).filter(String).join(', ');
    const row = [new Date(), id, 'Pending', checkin, checkout, nights, guests, name, contact,
      clean_(d.email, 120), clean_(d.fb, 100), clean_(d.address, 200), guestNames, token];
    const sheet = requestsSheet_();
    sheet.getRange(sheet.getLastRow() + 1, 1, 1, row.length).setNumberFormat('@').setValues([row.map(String)]);

    notifyOwner_({ id, token, checkin, checkout, nights, guests, name, contact, email: row[9], fb: row[10], address: row[11], guestNames });
    return json_({ ok: true, id });
  } catch (err) {
    console.error(err);
    return json_({ ok: false, error: 'server_error' });
  } finally {
    lock.releaseLock();
  }
}

/* ---------------- Confirm / decline (links in your Gmail) ---------------- */

function decide_(p) {
  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sheet = requestsSheet_();
    const values = sheet.getDataRange().getDisplayValues();
    const col = (h) => REQUEST_HEADERS.indexOf(h);
    const r = values.findIndex((row, i) => i > 0 && row[col('ID')] === p.id);
    if (r < 0 || values[r][col('Token')] !== p.token) return page_('Link not valid', 'This booking link is invalid or has expired.');

    const row = values[r];
    const status = row[col('Status')];
    const info = `${row[col('Name')]} · ${fmt_(row[col('Check-in')])} → ${fmt_(row[col('Check-out')])} (${row[col('Nights')]} night${row[col('Nights')] === '1' ? '' : 's'})`;
    if (status !== 'Pending') return page_(`Already ${status.toLowerCase()}`, `Booking ${p.id} was already marked <b>${status}</b>.<br>${esc_(info)}`);

    const statusCell = sheet.getRange(r + 1, col('Status') + 1);
    if (p.action === 'decline') {
      statusCell.setValue('Declined');
      emailGuest_(row, col, false);
      return page_('Request declined', `${esc_(info)}<br>The dates stay open.`);
    }

    const checkin = row[col('Check-in')], checkout = row[col('Check-out')];
    const clash = firstClash_(checkin, checkout);
    if (clash) return page_('Dates no longer free', `${fmt_(clash)} is already blocked, so this request was not confirmed.<br>${esc_(info)}`);

    // Block the nights stayed: check-in through the night before check-out.
    const lastNight = addDaysKey_(checkout, -1);
    const blocked = blockedSheet_();
    blocked.getRange(blocked.getLastRow() + 1, 1, 1, 3).setNumberFormat('@').setValues([[checkin, lastNight, `Direct booking ${p.id}`]]);
    statusCell.setValue('Confirmed');
    emailGuest_(row, col, true);
    return page_('Booked and blocked ✓', `${esc_(info)}<br>These dates now show as booked on your website.`);
  } finally {
    lock.releaseLock();
  }
}

/* ---------------- Emails ---------------- */

function notifyOwner_(b) {
  const url = ScriptApp.getService().getUrl();
  const link = (action) => `${url}?action=${action}&id=${encodeURIComponent(b.id)}&token=${b.token}`;
  const rows = [
    ['Dates', `${fmt_(b.checkin)} → ${fmt_(b.checkout)} (${b.nights} night${b.nights === 1 ? '' : 's'})`],
    ['Guests', b.guests], ['Name', b.name], ['Contact', b.contact], ['Email', b.email], ['Facebook', b.fb],
    ['Address', b.address], ['Guest names', b.guestNames], ['Request ID', b.id],
  ].filter(([, v]) => v !== '' && v != null);
  const table = rows.map(([k, v]) => `<tr><td style="padding:6px 14px 6px 0;color:#8d8579">${k}</td><td style="padding:6px 0"><b>${esc_(String(v))}</b></td></tr>`).join('');
  const btn = (href, text, bg) => `<a href="${href}" style="display:inline-block;padding:12px 22px;border-radius:999px;background:${bg};color:#fff;text-decoration:none;font-weight:bold;margin:0 8px 8px 0">${text}</a>`;
  const html = `<div style="font-family:Arial,sans-serif;font-size:14px;color:#24211c">
    <h2 style="font-weight:normal">New booking request</h2>
    <table>${table}</table>
    <p style="margin:22px 0 8px">${btn(link('confirm'), 'Confirm &amp; block dates', '#424d33')}${btn(link('decline'), 'Decline', '#8c7558')}</p>
    <p style="color:#8d8579;font-size:12px">Confirming marks these nights as booked on your website calendar${b.email
      ? ' and emails the guest their confirmation with your payment details'
      : '. <b>This guest gave no email</b>, so send them the payment details by text or Messenger'}.</p></div>`;
  MailApp.sendEmail({
    to: Session.getEffectiveUser().getEmail(),
    subject: `New booking request: ${b.name}, ${fmt_(b.checkin)} → ${fmt_(b.checkout)}`,
    htmlBody: html,
    replyTo: b.email || undefined,
    name: 'WRL Staycation Website',
  });
}

function emailGuest_(row, col, confirmed) {
  const email = row[col('Email')];
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return;
  const dates = `${fmt_(row[col('Check-in')])} → ${fmt_(row[col('Check-out')])}`;
  const name = row[col('Name')];
  if (!confirmed) {
    MailApp.sendEmail({
      to: email, subject: 'About your WRL Staycation request', name: 'WRL Staycation',
      body: `Hi ${name},\n\nThank you for your interest in WRL Staycation. Unfortunately we can't accommodate your request for ${dates}.\nFeel free to check other dates on our website.\n\nWRL Staycation`,
    });
    return;
  }

  const qrs = paymentQrs_();
  const payment = paymentText_(qrs.length > 0);
  const intro = `Hi ${name},\n\nYour stay at WRL Staycation (Royal Ocean Crest, Lapu-Lapu City) is confirmed for ${dates}.\n\nCheck-in: 2:00 PM · Check-out: 11:00 AM\nPlease bring 1 valid government ID. Security deposit: ₱1,000 (refundable after check-out if there is no damage).`;
  const outro = 'See you soon!\nWRL Staycation';
  const toHtml = (t) => esc_(t).replace(/\n/g, '<br>');

  const inlineImages = {};
  const qrHtml = qrs.map(q => {
    inlineImages[q.cid] = q.blob;
    return `<div style="display:inline-block;text-align:center;margin:8px 16px 8px 0;vertical-align:top">
      <img src="cid:${q.cid}" alt="${q.label} QR code" width="220" style="width:220px;max-width:100%;border:1px solid #e2d8ca;border-radius:12px">
      <div style="font-size:13px;margin-top:6px"><b>Scan to pay with ${q.label}</b></div></div>`;
  }).join('');

  MailApp.sendEmail({
    to: email,
    subject: 'Your WRL Staycation booking is confirmed',
    name: 'WRL Staycation',
    body: `${intro}\n${payment ? `\n${payment}\n` : ''}${qrs.length ? '\n(Scan the attached QR codes to pay.)\n' : ''}\n${outro}`,
    htmlBody: `<div style="font-family:Arial,sans-serif;font-size:14px;line-height:1.7;color:#24211c">
      <p>${toHtml(intro)}</p>${payment ? `<p>${toHtml(payment)}</p>` : ''}${qrHtml ? `<div>${qrHtml}</div>` : ''}<p>${toHtml(outro)}</p></div>`,
    inlineImages,
  });
}

/*
  Payment details live in Script Properties (Project Settings → Script properties), never in this file,
  so they stay inside your Google account. Keys (fill in the ones you use):
    For each payment method (prefix GCASH, BDO, MARIBANK, GOTYME, MAYA):
      <PREFIX>_QR      the Google Drive link (or file ID) of the QR image. Keep the files private.
      <PREFIX>_NAME    account name (optional)
      <PREFIX>_NUMBER  account or mobile number (optional; BDO_ACCOUNT also works)
    PAYMENT_NOTE       extra instructions, e.g. deposit deadline and where to send the screenshot
  They are only included in the email a guest receives after you confirm their booking.
*/
const PAYMENT_METHODS = [
  { key: 'GCASH', label: 'GCash' },
  { key: 'MAYA', label: 'Maya' },
  { key: 'BDO', label: 'BDO' },
  { key: 'GOTYME', label: 'GoTyme' },
  { key: 'MARIBANK', label: 'MariBank' },
];

function paymentText_(hasQr) {
  const p = PropertiesService.getScriptProperties().getProperties();
  const lines = [];
  PAYMENT_METHODS.forEach(({ key, label }) => {
    const number = p[`${key}_NUMBER`] || (key === 'BDO' ? p.BDO_ACCOUNT : '');
    const name = p[`${key}_NAME`];
    if (number) lines.push(`${label}: ${number}${name ? ` (${name})` : ''}`);
    else if (name && p[`${key}_QR`]) lines.push(`${label}: ${name} (scan the QR below)`);
  });
  if (!lines.length && !hasQr) return '';
  const instapay = hasQr ? '\nAll QR codes are InstaPay, so you can scan any of them from your GCash, Maya or bank app.' : '';
  return `HOW TO PAY${lines.length ? `\n${lines.join('\n')}` : ''}${instapay}${p.PAYMENT_NOTE ? `\n${p.PAYMENT_NOTE}` : ''}`;
}

// Loads the QR images from your Drive. A missing or unreadable file is skipped (the email still sends).
function paymentQrs_() {
  const p = PropertiesService.getScriptProperties().getProperties();
  return PAYMENT_METHODS.map(({ key, label }) => [`${key}_QR`, label, `${key.toLowerCase()}Qr`])
    .map(([key, label, cid]) => {
      const id = driveId_(p[key]);
      if (!id) return null;
      try {
        return { label, cid, blob: DriveApp.getFileById(id).getBlob().setName(`${label}-QR.png`) };
      } catch (err) {
        console.error(`Could not load ${key}: ${err}`);
        return null;
      }
    })
    .filter(Boolean);
}

// Accepts a Drive share link (…/file/d/ID/view, …?id=ID) or a bare file ID.
function driveId_(v) {
  const s = String(v || '').trim();
  if (!s) return '';
  const m = s.match(/\/d\/([\w-]{20,})/) || s.match(/[?&]id=([\w-]{20,})/);
  return m ? m[1] : (/^[\w-]{20,}$/.test(s) ? s : '');
}

/* ---------------- Sheet helpers ---------------- */

function blockedSheet_() {
  const ss = SpreadsheetApp.getActive();
  let s = ss.getSheetByName(BLOCKED_TAB);
  if (!s) { s = ss.insertSheet(BLOCKED_TAB, 0); s.appendRow(['Start date', 'End date', 'Note']); }
  return s;
}

function requestsSheet_() {
  const ss = SpreadsheetApp.getActive();
  let s = ss.getSheetByName(REQUESTS_TAB);
  if (!s) { s = ss.insertSheet(REQUESTS_TAB); s.appendRow(REQUEST_HEADERS); s.setFrozenRows(1); }
  return s;
}

// All blocked nights as "YYYY-MM-DD" strings.
function getBlockedKeys_() {
  const tz = SpreadsheetApp.getActive().getSpreadsheetTimeZone();
  const rows = blockedSheet_().getDataRange().getValues();
  const set = {};
  rows.forEach(r => {
    let a = toKey_(r[0], tz);
    if (!a) return; // header or blank row
    let b = toKey_(r[1], tz) || a;
    if (b < a) { const t = a; a = b; b = t; }
    for (let k = a, i = 0; k <= b && i < 1000; k = addDaysKey_(k, 1), i++) set[k] = true;
  });
  return Object.keys(set).sort();
}

function firstClash_(checkin, checkout) {
  const blocked = {};
  getBlockedKeys_().forEach(k => { blocked[k] = true; });
  for (let k = checkin, i = 0; k < checkout && i < 1000; k = addDaysKey_(k, 1), i++) if (blocked[k]) return k;
  return null;
}

/* ---------------- Small utilities ---------------- */

// Accepts a Date cell, 2026-12-24, 12/24/2026, or "Dec 24, 2026".
function toKey_(v, tz) {
  if (v instanceof Date && !isNaN(v)) return Utilities.formatDate(v, tz, 'yyyy-MM-dd');
  const s = String(v || '').trim();
  let m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (m) return ymd_(+m[1], +m[2], +m[3]);
  m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  if (m) return ymd_(+m[3], +m[1], +m[2]);
  const d = new Date(s);
  return s && !isNaN(d) ? Utilities.formatDate(d, tz, 'yyyy-MM-dd') : null;
}
function ymd_(y, m, d) {
  const dt = new Date(Date.UTC(y, m - 1, d));
  if (dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) return null;
  return `${y}-${String(m).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
}
function isKey_(k) { return /^\d{4}-\d{2}-\d{2}$/.test(k) && !!ymd_(+k.slice(0, 4), +k.slice(5, 7), +k.slice(8, 10)); }
function addDaysKey_(k, n) {
  const dt = new Date(Date.UTC(+k.slice(0, 4), +k.slice(5, 7) - 1, +k.slice(8, 10) + n));
  return dt.toISOString().slice(0, 10);
}
function nightsBetween_(a, b) { return Math.round((Date.parse(b) - Date.parse(a)) / 86400000); }
function todayKey_() { return Utilities.formatDate(new Date(), SpreadsheetApp.getActive().getSpreadsheetTimeZone(), 'yyyy-MM-dd'); }
function fmt_(k) {
  if (!isKey_(k)) return k;
  return Utilities.formatDate(new Date(Date.UTC(+k.slice(0, 4), +k.slice(5, 7) - 1, +k.slice(8, 10), 12)), 'UTC', 'MMM d, yyyy');
}
function clean_(v, max) { return String(v == null ? '' : v).replace(/[\u0000-\u001f]/g, ' ').trim().slice(0, max); }
function esc_(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function json_(obj) { return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON); }
function page_(title, html) {
  return HtmlService.createHtmlOutput(`<div style="font-family:Arial,sans-serif;max-width:520px;margin:60px auto;padding:0 20px;color:#24211c">
    <h2 style="font-weight:normal">${esc_(title)}</h2><p style="line-height:1.7">${html}</p></div>`).setTitle(title);
}

// Run once from the editor (select "setup" and press Run) to create the tabs and grant permissions.
function setup() {
  blockedSheet_();
  requestsSheet_();
  MailApp.getRemainingDailyQuota();
  DriveApp.getRootFolder(); // asks for Drive permission so the QR images can be attached
  const qrs = paymentQrs_();
  console.log(qrs.length ? `QR codes found: ${qrs.map(q => q.label).join(', ')}` : 'No QR codes set (GCASH_QR, MAYA_QR, BDO_QR, GOTYME_QR, MARIBANK_QR).');
}
