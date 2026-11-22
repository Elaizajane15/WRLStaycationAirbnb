import { useState } from 'react';
import Icon from './Icon';
import { useAvailability, toKey, fromKey, addDays, todayKey } from '../availability';

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const MAX_MONTHS_AHEAD = 12;

const fmt = (k, opts = { month: 'short', day: 'numeric' }) => fromKey(k).toLocaleDateString('en-US', opts);

function Month({ year, month, dayState, onPick, onHover }) {
  const first = new Date(year, month, 1);
  const days = new Date(year, month + 1, 0).getDate();
  const cells = [];
  for (let i = 0; i < first.getDay(); i++) cells.push(<span key={`e${i}`} />);
  for (let d = 1; d <= days; d++) {
    const key = toKey(new Date(year, month, d));
    const s = dayState(key);
    const cls = ['cal-day', s.past && 'past', s.blocked && 'blocked', s.inRange && 'in-range', s.start && 'start', s.end && 'end', s.today && 'today']
      .filter(Boolean).join(' ');
    const status = s.past ? 'unavailable' : s.blocked ? 'booked' : 'available';
    cells.push(
      <button key={key} type="button" className={cls} disabled={!s.clickable}
        onClick={() => onPick(key)} onMouseEnter={() => onHover(key)}
        aria-label={`${fmt(key, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}, ${status}`}
        aria-pressed={s.start || s.end}>
        {d}
      </button>
    );
  }
  return (
    <div className="cal-month">
      <div className="cal-title">{first.toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}</div>
      <div className="cal-grid">
        {WEEKDAYS.map(w => <span key={w} className="cal-wd">{w}</span>)}
        {cells}
      </div>
    </div>
  );
}

export default function AvailabilityCalendar({ openBooking }) {
  const { loading, blocked, error } = useAvailability();
  const now = new Date();
  const [view, setView] = useState(() => new Date(now.getFullYear(), now.getMonth(), 1));
  const [start, setStart] = useState(null);
  const [end, setEnd] = useState(null);
  const [hover, setHover] = useState(null);
  const today = todayKey();

  // Latest possible check-out for the chosen check-in: the first booked night after it.
  const maxCheckout = (() => {
    if (!start || end) return null;
    for (let d = addDays(fromKey(start), 1), i = 0; i < 400; d = addDays(d, 1), i++) {
      const k = toKey(d);
      if (blocked.has(k)) return k;
    }
    return null;
  })();

  const choosingEnd = start && !end;
  const rangeEnd = end || (choosingEnd && hover && hover > start && (!maxCheckout || hover <= maxCheckout) ? hover : null);

  const dayState = (k) => {
    const past = k < today;
    const isBlocked = blocked.has(k);
    const validCheckout = choosingEnd && k > start && (!maxCheckout || k <= maxCheckout);
    return {
      past, blocked: isBlocked, today: k === today,
      start: k === start, end: k === end,
      inRange: start && rangeEnd && k > start && k < rangeEnd,
      clickable: !past && !loading && (!isBlocked || validCheckout),
    };
  };

  const pick = (k) => {
    if (choosingEnd && k > start && (!maxCheckout || k <= maxCheckout)) { setEnd(k); return; }
    if (blocked.has(k)) return;
    setStart(k); setEnd(null);
  };

  const clear = () => { setStart(null); setEnd(null); };
  const firstMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const lastMonth = new Date(now.getFullYear(), now.getMonth() + MAX_MONTHS_AHEAD, 1);
  const next = new Date(view.getFullYear(), view.getMonth() + 1, 1);
  const nights = start && end ? Math.round((fromKey(end) - fromKey(start)) / 86400000) : 0;

  return (
    <div className="avail" onMouseLeave={() => setHover(null)}>
      <div className="avail-nav">
        <button type="button" className="carousel-arrow" aria-label="Previous month" disabled={view <= firstMonth}
          onClick={() => setView(new Date(view.getFullYear(), view.getMonth() - 1, 1))}>
          <Icon name="chevronLeft" size={18} />
        </button>
        <div className="avail-legend">
          <span><i className="lg-free" /> Available</span>
          <span><i className="lg-booked" /> Booked</span>
          <span><i className="lg-picked" /> Your dates</span>
        </div>
        <button type="button" className="carousel-arrow" aria-label="Next month" disabled={view >= lastMonth}
          onClick={() => setView(next)}>
          <Icon name="chevronRight" size={18} />
        </button>
      </div>

      <div className={`avail-months${loading ? ' is-loading' : ''}`}>
        <Month year={view.getFullYear()} month={view.getMonth()} dayState={dayState} onPick={pick} onHover={setHover} />
        <Month year={next.getFullYear()} month={next.getMonth()} dayState={dayState} onPick={pick} onHover={setHover} />
      </div>

      {error && (
        <p className="avail-note">We couldn't load the latest availability. Please message us to confirm your dates.</p>
      )}

      <div className="avail-summary">
        <div className="avail-picked">
          {!start && <span>{loading ? 'Loading availability…' : 'Select your check-in date'}</span>}
          {start && !end && <span><strong>Check-in {fmt(start)}</strong> · now select your check-out date</span>}
          {start && end && (
            <span>
              <strong>{fmt(start)} → {fmt(end)}</strong> · {nights} {nights === 1 ? 'night' : 'nights'}
              <span className="avail-times"> · Check-in 2:00 PM, check-out 11:00 AM</span>
            </span>
          )}
        </div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          {start && <button type="button" className="btn-outline-gold" style={{ padding: '11px 22px' }} onClick={clear}>Clear</button>}
          <button type="button" className="btn-gold" style={{ padding: '11px 24px' }} disabled={!end}
            onClick={() => openBooking({ checkin: start, checkout: end, guests: '' })}>
            Request these dates <Icon name="arrowRight" size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
