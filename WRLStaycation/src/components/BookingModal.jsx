import { Fragment, useEffect, useState } from 'react';
import Icon from './Icon';
import { useAvailability, firstBlockedNight, todayKey, fromKey, submitBooking } from '../availability';

const PHONE = "0915 557 2552";
const longDate = (k) => fromKey(k).toLocaleDateString("en-US", { month: "long", day: "numeric" });
const ERRORS = {
  dates_taken: (d) => `Sorry, ${d ? longDate(d) : "one of those dates"} was just booked. Please choose different dates.`,
  bad_dates: () => "Please check your check-in and check-out dates.",
  too_long: () => `For stays longer than 30 nights, please message us at ${PHONE}.`,
  missing_fields: () => "Please fill in your name and contact number.",
  not_configured: () => `Online booking isn't connected yet. Please message us at ${PHONE} (Phone / Viber / WhatsApp) to book.`,
  network: () => `We couldn't send your request. Check your internet connection and try again, or message us at ${PHONE}.`,
  server_error: () => `Something went wrong sending your request. Please try again or message us at ${PHONE}.`,
};

const nightsBetween = (a, b) => {
  if (!a || !b) return "";
  const n = Math.round((new Date(b) - new Date(a)) / 86400000);
  return n > 0 ? String(n) : "";
};

export default function BookingModal({ onClose, prefill }) {
  const [form, setForm] = useState(() => ({
    name:"",address:"",contact:"",email:"",fb:"",guests: prefill?.guests || "1",
    checkin: prefill?.checkin || "", checkout: prefill?.checkout || "",
    nights: nightsBetween(prefill?.checkin, prefill?.checkout),
  }));
  const [done, setDone] = useState(false);
  const [sending, setSending] = useState(false);
  const [sendError, setSendError] = useState("");
  const [trap, setTrap] = useState(""); // spam trap: hidden from people, bots fill it in
  const { blocked } = useAvailability();
  const change = e => {
    setSendError("");
    const next = { ...form, [e.target.name]: e.target.value };
    if (e.target.name === "checkin" || e.target.name === "checkout") {
      const n = nightsBetween(next.checkin, next.checkout);
      if (n) next.nights = n;
    }
    setForm(next);
  };

  useEffect(() => {
    const fn = e => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", fn);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", fn); document.body.style.overflow = ""; };
  }, [onClose]);

  const field = ({ n, l, t = "text", r, ph, min }) => (
    <div className="field-wrap" style={{ marginBottom: 22 }}>
      <label className="form-label" htmlFor={`bk-${n}`}>{l}{r ? " *" : ""}</label>
      <input id={`bk-${n}`} name={n} type={t} required={r} value={form[n] ?? ""} onChange={change} className="form-field" placeholder={ph} min={min} />
    </div>
  );

  const today = todayKey();
  const clash = firstBlockedNight(blocked, form.checkin, form.checkout);
  const badOrder = form.checkin && form.checkout && form.checkout <= form.checkin;

  const submit = async (e) => {
    e.preventDefault();
    if (sending || clash || badOrder) return;
    setSending(true);
    setSendError("");
    const count = Number(form.guests) || 1;
    const result = await submitBooking({
      name: form.name, contact: form.contact, email: form.email, fb: form.fb, address: form.address,
      guests: count, checkin: form.checkin, checkout: form.checkout,
      guestNames: Array.from({ length: count }, (_, k) => form[`g${k + 1}`] || ""),
      website: trap,
    });
    setSending(false);
    if (result.ok) setDone(true);
    else setSendError((ERRORS[result.error] || ERRORS.server_error)(result.date));
  };

  return (
    <div className="overlay-bg" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()} role="dialog" aria-modal="true">
        <button className="icon-btn" onClick={onClose} aria-label="Close" style={{ position: "absolute", top: 14, right: 14 }}>
          <Icon name="close" size={20} />
        </button>
        {done ? (
          <div style={{ textAlign: "center", padding: "40px 0" }}>
            <div className="success-check"><Icon name="check" size={34} stroke={1.6} /></div>
            <h3 className="serif hero-fade" style={{ fontSize: 32, fontWeight: 400, marginBottom: 14, '--d': '300ms' }}>Request Sent</h3>
            <p className="hero-fade" style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.9, '--d': '450ms' }}>
              Thank you! Your request for <strong>{longDate(form.checkin)} → {longDate(form.checkout)}</strong> was sent.<br />
              We'll contact you at <strong>{form.contact}</strong> to confirm{form.email ? <> and email <strong>{form.email}</strong> once it's booked</> : null}.<br /><br />
              <em style={{ color: "var(--gold)" }}>Security deposit: ₱1,000, refundable after checkout if no damage.</em>
            </p>
            <button className="btn-gold hero-fade" style={{ marginTop: 32, '--d': '600ms' }} onClick={onClose}>Close</button>
          </div>
        ) : (
          <>
            <p className="tag" style={{ marginBottom: 6 }}>Reservation Form</p>
            <h3 className="serif" style={{ fontSize: 32, fontWeight: 400, marginBottom: 10 }}>Book Your Stay</h3>
            <div className="grow-line" style={{ marginTop: 0, marginBottom: 12, width: 48, '--d': '300ms' }} />
            <p style={{ fontSize: 12, color: "var(--subtle)", marginBottom: 28, lineHeight: 1.7 }}>
              Complete all fields. Security deposit ₱1,000 (refundable). Balance settled upon check-in.<br />
              Pay via <strong>GCash, Maya, BDO, GoTyme or MariBank</strong> (InstaPay QR). Payment details are sent once we confirm your booking.<br />
              Requires: 1 Valid Government ID · Maximum 10 guests
            </p>
            <form onSubmit={submit}>
              <input type="text" name="website" value={trap} onChange={e => setTrap(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true"
                style={{ position: "absolute", left: "-9999px", width: 1, height: 1, opacity: 0 }} />
              <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 24px" }}>
                {field({ n: "name", l: "Full Name", r: true, ph: "Full Name" })}
                {field({ n: "contact", l: "Contact No.", t: "tel", r: true, ph: "Contact No." })}
                {field({ n: "email", l: "Email Address", t: "email", ph: "For your booking confirmation" })}
                {field({ n: "fb", l: "Facebook Name", ph: "Facebook Name" })}
              </div>
              {field({ n: "address", l: "Address", ph: "Your address" })}
              <div className="field-wrap" style={{ marginBottom: 22 }}>
                <label className="form-label" htmlFor="bk-guests">Number of Guests *</label>
                <select id="bk-guests" name="guests" required value={form.guests} onChange={change} className="form-field">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => <option key={n} value={n}>{n} {n === 1 ? "guest" : "guests"}</option>)}
                </select>
              </div>
              <p className="tag" style={{ marginBottom: 14, marginTop: 8 }}>Full Names of Guests</p>
              <div className="grid-2" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 24px" }}>
                {Array.from({ length: Number(form.guests) || 1 }, (_, k) => k + 1).map(i => (
                  <Fragment key={i}>{field({ n: `g${i}`, l: `Guest ${i}`, r: i === 1, ph: `Guest ${i} full name` })}</Fragment>
                ))}
              </div>
              <div className="grid-3" style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0 16px", marginTop: 8 }}>
                {field({ n: "checkin", l: "Check-in", t: "date", r: true, min: today })}
                {field({ n: "checkout", l: "Check-out", t: "date", r: true, min: form.checkin || today })}
                {field({ n: "nights", l: "Nights", t: "number", r: true, min: "1" })}
              </div>
              <div style={{ background: "var(--sand)", padding: "16px 18px", borderLeft: "2px solid var(--gold)", marginBottom: 28, display: "flex", gap: 14, alignItems: "flex-start" }}>
                <Icon name="clock" size={20} style={{ color: "var(--gold)", flexShrink: 0, marginTop: 2 }} />
                <p style={{ fontSize: 12, color: "var(--muted)", lineHeight: 1.8 }}>
                  Check-in: <strong>2:00 PM</strong> &nbsp;·&nbsp; Check-out: <strong>11:00 AM</strong><br />
                  <span style={{ color: "var(--subtle)" }}>Even if arrived late, checkout is still 11:00 AM (12 noon max)</span>
                </p>
              </div>
              {sendError && !clash && !badOrder && (
                <p role="alert" style={{ fontSize: 13, color: "#9a4b32", marginBottom: 16, lineHeight: 1.6 }}>{sendError}</p>
              )}
              {(clash || badOrder) && (
                <p role="alert" style={{ fontSize: 13, color: "#9a4b32", marginBottom: 16, lineHeight: 1.6 }}>
                  {badOrder
                    ? "Check-out must be after check-in."
                    : `Sorry, ${fromKey(clash).toLocaleDateString("en-US", { month: "long", day: "numeric" })} is already booked. Please choose different dates.`}
                </p>
              )}
              <button type="submit" className="btn-gold" style={{ width: "100%" }} disabled={Boolean(clash || badOrder || sending)} aria-busy={sending}>
                {sending ? "Sending…" : <>Send Booking Request <Icon name="arrowRight" size={14} /></>}
              </button>
              <p style={{ fontSize: 11.5, color: "var(--subtle)", textAlign: "center", marginTop: 12, lineHeight: 1.6 }}>
                Your dates are reserved once we confirm your request.
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
