import React, { useState } from 'react';

export default function BookingModal({ onClose }) {
  const [form, setForm] = useState({ name:"",address:"",contact:"",email:"",fb:"",g1:"",g2:"",g3:"",g4:"",g5:"",checkin:"",checkout:"",nights:"" });
  const [done, setDone] = useState(false);
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  return (
    <div className="overlay-bg" onClick={onClose}>
      <div className="modal fade-in" onClick={e => e.stopPropagation()}>
        <button onClick={onClose} style={{ position: "absolute", top: 18, right: 20, background: "none", border: "none", fontSize: 26, color: "#9a8a7a" }}>×</button>
        {done ? (
          <div style={{ textAlign: "center", padding: "40px 0" }}>
            <div style={{ fontSize: 52, marginBottom: 16 }}>✓</div>
            <h3 className="serif" style={{ fontSize: 30, fontWeight: 400, marginBottom: 14 }}>Reservation Received!</h3>
            <p style={{ fontSize: 14, color: "#6b5d4f", lineHeight: 1.9 }}>
              Thank you! We'll contact you at <strong>{form.contact}</strong> to confirm.<br /><br />
              <em style={{ color: "#b8956a" }}>Security deposit: ₱1,000 — refundable after checkout if no damage.</em>
            </p>
            <button className="btn-gold" style={{ marginTop: 32 }} onClick={onClose}>Close</button>
          </div>
        ) : (
          <>
            <p className="tag" style={{ marginBottom: 6 }}>Reservation Form</p>
            <h3 className="serif" style={{ fontSize: 30, fontWeight: 400, marginBottom: 8 }}>Book Your Stay</h3>
            <div className="divider" style={{ marginBottom: 8 }} />
            <p style={{ fontSize: 12, color: "#9a8a7a", marginBottom: 28, lineHeight: 1.7 }}>
              Complete all fields. Security deposit ₱1,000 (refundable). Balance settled upon check-in.<br />
              Requires: 1 Valid Government ID
            </p>
            <form onSubmit={e => { e.preventDefault(); setDone(true); }}>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 24px" }}>
                {[["name","Full Name","text",true],["contact","Contact No.","tel",true],["email","Email Address","email",false],["fb","Facebook Name","text",false]].map(([n,l,t,r]) => (
                  <div key={n} style={{ marginBottom: 22 }}>
                    <label className="form-label">{l}{r?" *":""}</label>
                    <input name={n} type={t} required={r} value={form[n]} onChange={change} className="form-field" placeholder={l} />
                  </div>
                ))}
              </div>
              <div style={{ marginBottom: 22 }}>
                <label className="form-label">Address</label>
                <input name="address" type="text" value={form.address} onChange={change} className="form-field" placeholder="Your address" />
              </div>
              <p className="tag" style={{ marginBottom: 14, marginTop: 8 }}>Full Names of Guests</p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0 24px" }}>
                {[["g1","Guest 1",true],["g2","Guest 2",false],["g3","Guest 3",false],["g4","Guest 4",false],["g5","Guest 5",false]].map(([n,l,r]) => (
                  <div key={n} style={{ marginBottom: 20 }}>
                    <label className="form-label">{l}{r?" *":""}</label>
                    <input name={n} type="text" required={r} value={form[n]} onChange={change} className="form-field" placeholder={`${l} full name`} />
                  </div>
                ))}
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "0 16px", marginTop: 8 }}>
                {[["checkin","Check-in","date"],["checkout","Check-out","date"],["nights","Nights","number"]].map(([n,l,t]) => (
                  <div key={n} style={{ marginBottom: 22 }}>
                    <label className="form-label">{l} *</label>
<<<<<<< HEAD
                    <input name={n} type={t} required value={form[n]} onChange={change} className="form-field" min={t==="date"?new Date().toISOString().split("T")[0]:"1"} />
=======
                    <input
                      name={n} type={t} required value={form[n]} onChange={change} className="form-field"
                      min={t==="date" ? new Date().toISOString().split("T")[0] : "1"}
                      max={t==="date" ? `${new Date().getFullYear()+1}-12-31` : undefined}
                    />
>>>>>>> ccf38d8 (Update UI, assets, and restructure components)
                  </div>
                ))}
              </div>
              <div style={{ background: "#f2ede5", padding: "14px 16px", borderLeft: "3px solid #b8956a", marginBottom: 28 }}>
                <p style={{ fontSize: 12, color: "#6b5d4f", lineHeight: 1.8 }}>
                  🕑 Check-in: <strong>2:00 PM</strong> &nbsp;·&nbsp; 🕚 Check-out: <strong>11:00 AM</strong><br />
                  <span style={{ color: "#9a8a7a" }}>Even if arrived late, checkout is still 11:00 AM (12 noon max)</span>
                </p>
              </div>
              <button type="submit" className="btn-gold" style={{ width: "100%" }}>Submit Reservation</button>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
