import React from 'react';
import { photos, amenities, buildingAmenities } from '../data';

export default function PageAmenities({ openBooking }) {
  return (
    <div style={{ paddingTop: 70 }}>
      {/* HEADER */}
      <div style={{ position: "relative", height: 380, overflow: "hidden" }}>
        <img src={photos[1]} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "rgba(20,15,10,.5)" }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", color: "#fff" }}>
          <p className="tag" style={{ color: "rgba(255,255,255,.7)", marginBottom: 12 }}>What's Included</p>
          <h1 className="serif" style={{ fontSize: "clamp(36px,6vw,68px)", fontWeight: 300 }}>Unit Amenities</h1>
        </div>
      </div>

      {/* UNIT INCLUSIONS */}
      <section style={{ padding: "80px 6%" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <p className="tag" style={{ textAlign: "center" }}>Inside the Unit</p>
          <div className="divider" style={{ margin: "14px auto 48px" }} />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(210px,1fr))", gap: 12 }}>
            {amenities.map((a, i) => (
              <div key={i} className="card" style={{ padding: "22px 20px", transition: "box-shadow .2s" }}
                onMouseEnter={e => e.currentTarget.style.boxShadow = "0 4px 20px rgba(184,149,106,.15)"}
                onMouseLeave={e => e.currentTarget.style.boxShadow = "none"}>
                <div style={{ fontSize: 26, marginBottom: 10 }}>{a.icon}</div>
                <div style={{ fontSize: 13, color: "#6b5d4f", lineHeight: 1.55 }}>{a.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BUILDING AMENITIES */}
      <section style={{ background: "#f2ede5", padding: "70px 6%" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", textAlign: "center" }}>
          <p className="tag">Building & Complex</p>
          <div className="divider" style={{ margin: "14px auto 20px" }} />
          <h2 className="section-title" style={{ marginBottom: 40 }}>Amenity Access</h2>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
            {buildingAmenities.map((a, i) => (
              <div key={i} style={{ background: "#fff", border: "1px solid #e8e0d5", padding: "20px 28px", display: "flex", flexDirection: "column", alignItems: "center", gap: 10, minWidth: 140 }}>
                <div style={{ fontSize: 28 }}>{a.icon}</div>
                <div style={{ fontSize: 13, color: "#6b5d4f" }}>{a.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* KITCHEN PHOTO */}
      <section style={{ padding: "70px 6%" }}>
        <div className="two-col" style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 60, alignItems: "center" }}>
          <div style={{ overflow: "hidden" }}>
<<<<<<< HEAD
            <img src={photos[5]} alt="kitchen" style={{ width: "100%", height: 340, objectFit: "cover" }} />
=======
            <img src="/43.jpg" alt="kitchen" style={{ width: "100%", height: 340, objectFit: "cover" }} />
>>>>>>> ccf38d8 (Update UI, assets, and restructure components)
          </div>
          <div>
            <p className="tag">Fully Equipped Kitchen</p>
            <div className="divider" style={{ margin: "14px 0 20px" }} />
            <h2 className="section-title" style={{ fontSize: 36 }}>Cook, Relax,<br /><em>Feel at Home</em></h2>
            <p style={{ fontSize: 14, lineHeight: 1.9, color: "#6b5d4f", marginTop: 18, marginBottom: 24 }}>
              Our kitchen is stocked with everything you need — induction cooker, rice cooker, electric kettle, refrigerator, and full kitchen utensils. No need to eat out every meal!
            </p>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 8 }}>
              {["Induction Cooker","Rice Cooker","Electric Kettle","Refrigerator","Complete Utensils"].map(item => (
                <li key={item} style={{ fontSize: 13, color: "#6b5d4f", display: "flex", alignItems: "center", gap: 8 }}>
                  <span style={{ color: "#b8956a", fontSize: 10 }}>●</span> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* CHECK-IN INFO */}
      <section style={{ background: "#2c2419", color: "#fff", padding: "70px 6%" }}>
        <div style={{ maxWidth: 900, margin: "0 auto" }}>
          <div className="two-col" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48 }}>
            <div>
              <p className="tag" style={{ color: "#b8956a", marginBottom: 14 }}>Schedule</p>
              <h3 className="serif" style={{ fontSize: 28, fontWeight: 400, marginBottom: 20 }}>Check-in & Check-out</h3>
              <div style={{ fontSize: 14, lineHeight: 2.2, color: "rgba(255,255,255,.75)" }}>
                <div>🕑 Check-in: <strong style={{ color: "#fff" }}>2:00 PM</strong></div>
                <div>🕚 Check-out: <strong style={{ color: "#fff" }}>11:00 AM</strong></div>
                <div style={{ fontSize: 12, color: "rgba(255,255,255,.45)", marginTop: 8 }}>Even if arrived late, check-out is still 11AM (12 noon maximum)</div>
              </div>
            </div>
            <div>
              <p className="tag" style={{ color: "#b8956a", marginBottom: 14 }}>Requirements</p>
              <h3 className="serif" style={{ fontSize: 28, fontWeight: 400, marginBottom: 20 }}>Booking Policy</h3>
              <div style={{ fontSize: 14, lineHeight: 2, color: "rgba(255,255,255,.75)" }}>
                <div>📋 1 Valid Government ID required</div>
                <div>💰 ₱1,000 security deposit (refundable)</div>
                <div>💳 Balance settled upon check-in</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div style={{ padding: "60px 6%", textAlign: "center" }}>
        <button className="btn-gold" onClick={openBooking}>Book This Unit</button>
      </div>
    </div>
  );
}
