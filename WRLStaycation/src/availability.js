import { useEffect, useState } from 'react';
import { availability } from './data';

// Dates are handled as local "YYYY-MM-DD" keys so time zones never shift a day.
export const toKey = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
export const fromKey = (k) => { const [y, m, d] = k.split('-').map(Number); return new Date(y, m - 1, d); };
export const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
export const todayKey = () => toKey(new Date());

const MONTHS = { jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5, jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11 };

const makeDate = (y, mo, d) => {
  const dt = new Date(y, mo, d);
  return dt.getFullYear() === y && dt.getMonth() === mo && dt.getDate() === d ? dt : null;
};

// Accepts 2026-12-24, 12/24/2026 (Sheets' default in the Philippines/US), or "Dec 24, 2026".
export function parseDate(raw) {
  const s = String(raw ?? '').trim();
  if (!s) return null;
  let m = s.match(/^(\d{4})-(\d{1,2})-(\d{1,2})/);
  if (m) return makeDate(+m[1], +m[2] - 1, +m[3]);
  m = s.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})/);
  if (m) return makeDate(+m[3], +m[1] - 1, +m[2]);
  m = s.match(/^([A-Za-z]{3,})\.?\s+(\d{1,2}),?\s+(\d{4})/);
  if (m && MONTHS[m[1].slice(0, 3).toLowerCase()] !== undefined) return makeDate(+m[3], MONTHS[m[1].slice(0, 3).toLowerCase()], +m[2]);
  return null;
}

// Minimal CSV parser (handles quoted cells such as "Dec 24, 2026").
export function parseCsv(text) {
  const rows = [];
  let row = [], cell = '', quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { cell += '"'; i++; }
      else if (c === '"') quoted = false;
      else cell += c;
    } else if (c === '"') quoted = true;
    else if (c === ',') { row.push(cell); cell = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && text[i + 1] === '\n') i++;
      row.push(cell); rows.push(row); row = []; cell = '';
    } else cell += c;
  }
  if (cell || row.length) { row.push(cell); rows.push(row); }
  return rows;
}

// Rows of [start, end?] -> Set of blocked date keys. Header/blank rows are skipped.
export function blockedFromRows(rows) {
  const set = new Set();
  for (const row of rows) {
    let start = parseDate(row[0]);
    if (!start) continue;
    let end = parseDate(row[1]) || start;
    if (end < start) [start, end] = [end, start];
    for (let d = start, i = 0; d <= end && i < 1000; d = addDays(d, 1), i++) set.add(toKey(d));
  }
  return set;
}

let pending = null;
function load() {
  if (pending) return pending;
  const local = blockedFromRows(availability.blockedDates.map(x => (Array.isArray(x) ? x : [x])));
  const { bookingScriptUrl, sheetCsvUrl } = availability;
  if (!bookingScriptUrl && !sheetCsvUrl) {
    pending = Promise.resolve({ blocked: local, error: false });
  } else {
    const fromScript = Boolean(bookingScriptUrl);
    const url = fromScript ? `${bookingScriptUrl}?action=availability` : sheetCsvUrl;
    pending = fetch(url, { cache: 'no-store' })
      .then(r => { if (!r.ok) throw new Error(`HTTP ${r.status}`); return fromScript ? r.json() : r.text(); })
      .then(data => {
        const blocked = fromScript
          ? new Set((data.blocked || []).filter(k => /^\d{4}-\d{2}-\d{2}$/.test(k)))
          : blockedFromRows(parseCsv(data));
        local.forEach(k => blocked.add(k));
        return { blocked, error: false };
      })
      .catch(() => {
        pending = null; // let a later visit retry
        return { blocked: local, error: true };
      });
  }
  return pending;
}

// { loading, blocked: Set<"YYYY-MM-DD">, error }
export function useAvailability() {
  const [state, setState] = useState({ loading: true, blocked: new Set(), error: false });
  useEffect(() => {
    let alive = true;
    load().then(s => { if (alive) setState({ loading: false, ...s }); });
    return () => { alive = false; };
  }, []);
  return state;
}

/*
  Sends a booking request to the Google Apps Script (which emails the owner).
  Sent as text/plain so the browser makes a "simple" request the script can accept without a CORS preflight.
  Resolves to { ok: true, id } or { ok: false, error, date? }.
*/
export async function submitBooking(payload) {
  const url = availability.bookingScriptUrl;
  if (!url) return { ok: false, error: 'not_configured' };
  try {
    const res = await fetch(url, { method: 'POST', body: JSON.stringify(payload), headers: { 'Content-Type': 'text/plain;charset=utf-8' } });
    const data = await res.json();
    if (data && data.error === 'dates_taken') pending = null; // calendar is stale; reload it next time
    return data && typeof data.ok === 'boolean' ? data : { ok: false, error: 'server_error' };
  } catch {
    return { ok: false, error: 'network' };
  }
}

export const bookingConfigured = () => Boolean(availability.bookingScriptUrl);

// A stay uses the nights checkin .. checkout-1; checking out on a booked day is fine.
export function firstBlockedNight(blocked, checkinKey, checkoutKey) {
  if (!checkinKey || !checkoutKey) return null;
  const end = fromKey(checkoutKey);
  for (let d = fromKey(checkinKey), i = 0; d < end && i < 1000; d = addDays(d, 1), i++) {
    const k = toKey(d);
    if (blocked.has(k)) return k;
  }
  return null;
}
