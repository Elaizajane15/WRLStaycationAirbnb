import { useState } from 'react';
import Icon from './Icon';

// Arrival / Departure / Guests bar. Opens the booking form with these values filled in.
export default function BookingBar({ openBooking, className = '', style }) {
  const today = new Date().toISOString().split('T')[0];
  const [checkin, setCheckin] = useState('');
  const [checkout, setCheckout] = useState('');
  const [guests, setGuests] = useState('');

  const submit = (e) => {
    e.preventDefault();
    openBooking({ checkin, checkout, guests });
  };

  return (
    <form className={`booking-bar ${className}`} style={style} onSubmit={submit}>
      <label className="bb-field">
        <span className="bb-label">Arrival</span>
        <input type="date" min={today} value={checkin} onChange={e => { setCheckin(e.target.value); if (checkout && e.target.value >= checkout) setCheckout(''); }} aria-label="Arrival date" />
        <Icon name="calendar" size={18} className="bb-icon" />
      </label>
      <label className="bb-field">
        <span className="bb-label">Departure</span>
        <input type="date" min={checkin || today} value={checkout} onChange={e => setCheckout(e.target.value)} aria-label="Departure date" />
        <Icon name="calendar" size={18} className="bb-icon" />
      </label>
      <label className="bb-field">
        <span className="bb-label">Guests</span>
        <select value={guests} onChange={e => setGuests(e.target.value)} aria-label="Number of guests">
          <option value="">Select</option>
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => <option key={n} value={n}>{n} {n === 1 ? 'guest' : 'guests'}</option>)}
        </select>
        <Icon name="chevronDown" size={16} className="bb-icon" />
      </label>
      <button type="submit" className="btn-gold bb-submit">Book a Stay</button>
    </form>
  );
}
