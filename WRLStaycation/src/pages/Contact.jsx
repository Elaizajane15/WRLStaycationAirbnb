import React, { useState } from 'react';
import { photos } from '../data';

export default function PageContact({ openBooking }) {
  const [form, setForm] = useState({ name:"", email:"", msg:"" });
  const [sent, setSent] = useState(false);
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <div style={{ paddingTop: 70 }}>
      <div style={{ position: "relative", height: 340, overflow: "hidden" }}>
        <img src={photos[6]} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "rgba(20,15,10,.55)" }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", color: "#fff" }}>
          <p className="tag" style={{ color: "rgba(255,255,255,.7)", marginBottom: 12 }}>We'd Love to Hear From You</p>
          <h1 className="serif" style={{ fontSize: "clamp(36px,6vw,68px)", fontWeight: 300 }}>Contact Us</h1>
        </div>
      </div>

      <section style={{ padding: "80px 6%" }}>
        <div className="two-col" style={{ maxWidth: 1000, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72 }}>
          {/* Info */}
          <div>
            <p className="tag">Get in Touch</p>
            <div className="divider" style={{ margin: "14px 0 24px" }} />
            <h2 className="section-title" style={{ fontSize: 36, marginBottom: 24 }}>Let's Plan<br /><em>Your Stay</em></h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
              {[
                { icon: "📞", label: "Phone / Viber / WhatsApp", val: "0915 557 2552" },
                { icon: "📍", label: "Location", val: "Royal Ocean Crest Mactan (ROMA), Basak Sudtungan, Lapu-Lapu City, Cebu" },
                { icon: "🕑", label: "Check-in", val: "2:00 PM" },
                { icon: "🕚", label: "Check-out", val: "11:00 AM" },
              ].map((c, i) => (
                <div key={i} style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                  <div style={{ fontSize: 22, flexShrink: 0, marginTop: 2 }}>{c.icon}</div>
                  <div>
                    <div style={{ fontSize: 11, letterSpacing: 1.5, textTransform: "uppercase", color: "#9a8a7a", marginBottom: 4 }}>{c.label}</div>
                    <div style={{ fontSize: 14, color: "#2c2419", lineHeight: 1.7 }}>{c.val}</div>
                  </div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: 36 }}>
              <button className="btn-gold" onClick={openBooking}>Book Now</button>
            </div>
          </div>

          {/* Contact form */}
          <div>
            <p className="tag">Send a Message</p>
            <div className="divider" style={{ margin: "14px 0 24px" }} />
            {sent ? (
              <div style={{ padding: "40px 0", textAlign: "center" }}>
                <div style={{ fontSize: 44, marginBottom: 14 }}>✉️</div>
                <h3 className="serif" style={{ fontSize: 26, fontWeight: 400, marginBottom: 10 }}>Message Sent!</h3>
                <p style={{ fontSize: 14, color: "#6b5d4f" }}>We'll get back to you shortly.</p>
              </div>
            ) : (
              <form onSubmit={e => { e.preventDefault(); setSent(true); }} style={{ display: "flex", flexDirection: "column", gap: 22 }}>
                <div>
                  <label className="form-label">Your Name *</label>
                  <input name="name" required value={form.name} onChange={change} className="form-field" placeholder="Full name" />
                </div>
                <div>
                  <label className="form-label">Email Address *</label>
                  <input name="email" type="email" required value={form.email} onChange={change} className="form-field" placeholder="your@email.com" />
                </div>
                <div>
                  <label className="form-label">Message *</label>
                  <textarea name="msg" required value={form.msg} onChange={change} className="form-field" placeholder="Ask about availability, pricing, or anything else..." rows={5} style={{ resize: "vertical" }} />
                </div>
                <button type="submit" className="btn-gold">Send Message</button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Map placeholder */}
      <section style={{ background: "#f2ede5", padding: "70px 6%" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", textAlign: "center" }}>
          <p className="tag" style={{ marginBottom: 12 }}>Find Us</p>
          <div className="divider" style={{ margin: "0 auto 20px" }} />
          <p style={{ fontSize: 14, color: "#6b5d4f", marginBottom: 28 }}>
            Royal Ocean Crest Mactan (ROMA) · Basak Sudtungan, Lapu-Lapu City<br />
            <em style={{ color: "#b8956a" }}>In front of Benthel Asia School</em>
          </p>
          <a href="https://maps.google.com/?q=Royal+Ocean+Crest+Mactan+ROMA+Basak+Sudtungan+Lapu-lapu+City" target="_blank" rel="noreferrer" className="btn-outline-gold" style={{ display: "inline-block", padding: "14px 32px", fontSize: 11, letterSpacing: 3, textTransform: "uppercase", border: "1px solid #b8956a", color: "#b8956a", transition: "all .3s" }}
            onMouseEnter={e => { e.currentTarget.style.background = "#b8956a"; e.currentTarget.style.color = "#fff"; }}
            onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = "#b8956a"; }}>
            Open in Google Maps
          </a>
        </div>
      </section>
    </div>
  );
}
