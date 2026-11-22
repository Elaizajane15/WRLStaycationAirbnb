import { useState } from 'react';
import { photos } from '../data';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import Icon from '../components/Icon';

const info = [
  { icon: "phone", label: "Phone / Viber / WhatsApp", val: "0915 557 2552" },
  { icon: "pin", label: "Location", val: "Royal Ocean Crest Mactan (ROMA), Basak Sudtungan, Lapu-Lapu City, Cebu" },
  { icon: "clock", label: "Check-in", val: "2:00 PM" },
  { icon: "clockOut", label: "Check-out", val: "11:00 AM" },
];

export default function PageContact({ openBooking }) {
  const [form, setForm] = useState({ name: "", email: "", msg: "" });
  const [sent, setSent] = useState(false);
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <div>
      <PageHeader image={photos[6]} tag="We'd Love to Hear From You" title="Contact Us" height={360} />

      <section style={{ padding: "90px 6%" }}>
        <div className="two-col" style={{ maxWidth: 1000, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72 }}>
          {/* Info */}
          <Reveal variant="left">
            <p className="tag">Get in Touch</p>
            <div className="divider" style={{ margin: "14px 0 24px" }} />
            <h2 className="section-title" style={{ fontSize: 40, marginBottom: 30 }}>Let's Plan<br /><em>Your Stay</em></h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {info.map((c, i) => (
                <div key={i} className="chip" style={{ display: "flex", gap: 16, alignItems: "center", padding: "14px 16px", border: "1px solid transparent", background: "transparent" }}>
                  <span className="icon-ring"><Icon name={c.icon} size={18} /></span>
                  <div>
                    <div style={{ fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: "var(--subtle)", marginBottom: 3 }}>{c.label}</div>
                    <div style={{ fontSize: 14, color: "var(--ink)", lineHeight: 1.6 }}>{c.val}</div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 32 }}>
              <button className="btn-gold" onClick={openBooking}>Book Now <Icon name="arrowRight" size={14} /></button>
            </div>
          </Reveal>

          {/* Contact form */}
          <Reveal variant="right" delay={150}>
            <p className="tag">Send a Message</p>
            <div className="divider" style={{ margin: "14px 0 28px" }} />
            {sent ? (
              <div style={{ padding: "40px 0", textAlign: "center" }}>
                <div className="success-check"><Icon name="mail" size={30} /></div>
                <h3 className="serif hero-fade" style={{ fontSize: 28, fontWeight: 400, marginBottom: 10, '--d': '300ms' }}>Message Sent</h3>
                <p className="hero-fade" style={{ fontSize: 14, color: "var(--muted)", '--d': '450ms' }}>We'll get back to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={e => { e.preventDefault(); setSent(true); }} style={{ display: "flex", flexDirection: "column", gap: 26 }}>
                <div className="field-wrap">
                  <label className="form-label" htmlFor="c-name">Your Name *</label>
                  <input id="c-name" name="name" required value={form.name} onChange={change} className="form-field" placeholder="Full name" />
                </div>
                <div className="field-wrap">
                  <label className="form-label" htmlFor="c-email">Email Address *</label>
                  <input id="c-email" name="email" type="email" required value={form.email} onChange={change} className="form-field" placeholder="your@email.com" />
                </div>
                <div className="field-wrap">
                  <label className="form-label" htmlFor="c-msg">Message *</label>
                  <textarea id="c-msg" name="msg" required value={form.msg} onChange={change} className="form-field" placeholder="Ask about availability, pricing, or anything else..." rows={5} style={{ resize: "vertical", display: "block" }} />
                </div>
                <button type="submit" className="btn-gold">Send Message <Icon name="arrowRight" size={14} /></button>
              </form>
            )}
          </Reveal>
        </div>
      </section>

      {/* Map link */}
      <section style={{ background: "var(--sand)", padding: "80px 6%" }}>
        <Reveal className="center" style={{ maxWidth: 1100, margin: "0 auto", textAlign: "center" }}>
          <span className="icon-ring" style={{ margin: "0 auto 18px", width: 60, height: 60 }}><Icon name="pin" size={24} /></span>
          <p className="tag" style={{ marginBottom: 12 }}>Find Us</p>
          <div className="divider" style={{ margin: "0 auto 20px" }} />
          <p style={{ fontSize: 14, color: "var(--muted)", marginBottom: 30, lineHeight: 1.8 }}>
            Royal Ocean Crest Mactan (ROMA) · Basak Sudtungan, Lapu-Lapu City<br />
            <em style={{ color: "var(--gold)" }}>In front of Benthel Asia School</em>
          </p>
          <a href="https://maps.google.com/?q=Royal+Ocean+Crest+Mactan+ROMA+Basak+Sudtungan+Lapu-lapu+City" target="_blank" rel="noreferrer" className="btn-outline-gold">
            Open in Google Maps <Icon name="arrowRight" size={14} />
          </a>
        </Reveal>
      </section>
    </div>
  );
}
