import React, { useState } from 'react';
import { photos, nearby } from '../data';
import Lightbox from '../components/Lightbox';

export default function PageAbout({ openBooking }) {
  const [lbIdx, setLbIdx] = useState(null);

  return (
    <div style={{ paddingTop: 70 }}>
      {/* HEADER BANNER */}
      <div style={{ position: "relative", height: 420, overflow: "hidden" }}>
        <img src={photos[5]} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "rgba(20,15,10,.55)" }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", color: "#fff" }}>
          <p className="tag" style={{ color: "rgba(255,255,255,.7)", marginBottom: 12 }}>Royal Ocean Crest Mactan</p>
          <h1 className="serif" style={{ fontSize: "clamp(36px,6vw,68px)", fontWeight: 300, lineHeight: 1.05 }}>About the Unit</h1>
        </div>
      </div>

      {/* STORY */}
      <section style={{ padding: "80px 6%" }}>
        <div className="two-col" style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center" }}>
          <div>
            <p className="tag">Our Story</p>
            <div className="divider" style={{ margin: "14px 0 22px" }} />
            <h2 className="section-title">Your Home Away<br /><em>from Home</em></h2>
            <p style={{ fontSize: 14, lineHeight: 1.9, color: "#6b5d4f", marginTop: 22, marginBottom: 18 }}>
              Nestled in the heart of Royal Ocean Crest Mactan (ROMA), this beautifully furnished studio unit is designed to make you feel instantly at home. Every detail — from the warm ambient lighting to the curated décor — has been thoughtfully chosen for your comfort.
            </p>
            <p style={{ fontSize: 14, lineHeight: 1.9, color: "#6b5d4f", marginBottom: 32 }}>
              Whether you're here for a romantic couple's retreat, a fun-filled family weekend, or a memorable barkada sleepover for up to 6 guests — this place is your sanctuary above the city.
            </p>
            <div style={{ display: "flex", gap: 40, flexWrap: "wrap" }}>
              {[["10","Max Guests"],["4.9★","Rating"],["2PM","Check-in"]].map(([v, l]) => (
                <div key={l}>
                  <div className="serif" style={{ fontSize: 38, fontWeight: 500, color: "#b8956a" }}>{v}</div>
                  <div style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: "#9a8a7a", marginTop: 4 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {photos.slice(0, 4).map((p, i) => (
              <div key={i} className="photo-hover" style={{ height: i === 0 || i === 3 ? 260 : 180, overflow: "hidden", cursor: "pointer" }} onClick={() => setLbIdx(i)}>
                <img src={p} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FULL GALLERY */}
      <section style={{ padding: "0 6% 80px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 40 }}>
            <p className="tag">Photo Gallery</p>
            <div className="divider" style={{ margin: "14px auto" }} />
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
            {photos.map((p, i) => (
              <div key={i} className="photo-hover" style={{ height: i === 0 || i === 5 ? 300 : 210, overflow: "hidden", cursor: "pointer", position: "relative" }} onClick={() => setLbIdx(i)}>
                <img src={p} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
                <div style={{ position: "absolute", inset: 0, background: "rgba(20,15,10,0)", transition: "background .3s", display: "flex", alignItems: "center", justifyContent: "center" }}
                  onMouseEnter={e => e.currentTarget.style.background = "rgba(20,15,10,.22)"}
                  onMouseLeave={e => e.currentTarget.style.background = "rgba(20,15,10,0)"} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section style={{ background: "#f2ede5", padding: "70px 6%" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", textAlign: "center" }}>
          <p className="tag">Where to Find Us</p>
          <div className="divider" style={{ margin: "14px auto 20px" }} />
          <h2 className="section-title" style={{ marginBottom: 16 }}>Location</h2>
          <p style={{ fontSize: 14, color: "#6b5d4f", lineHeight: 1.9, maxWidth: 500, margin: "0 auto 32px" }}>
            Royal Ocean Crest Mactan (ROMA)<br />
            Basak Sudtungan, Lapu-Lapu City, Cebu<br />
            <em style={{ color: "#b8956a" }}>In front of Benthel Asia School</em>
          </p>
          <div style={{ maxWidth: 800, margin: "0 auto 32px", border: "1px solid #e8e0d5" }}>
            <iframe
              title="Royal Ocean Crest Mactan location"
              src="https://maps.google.com/maps?q=Royal+Ocean+Crest+Mactan+ROMA+Basak+Sudtungan+Lapu-lapu+City&output=embed"
              width="100%" height="340" style={{ border: 0, display: "block" }}
              loading="lazy" referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
            {nearby.map((n, i) => (
              <div key={i} style={{ background: "#fff", border: "1px solid #e8e0d5", padding: "14px 20px", display: "flex", alignItems: "center", gap: 8 }}>
                <span style={{ fontSize: 18 }}>{n.icon}</span>
                <span style={{ fontSize: 13, color: "#6b5d4f" }}>{n.label}</span>
                <span style={{ fontSize: 12, color: "#b8956a" }}>· {n.dist}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div style={{ padding: "60px 6%", textAlign: "center" }}>
        <button className="btn-gold" onClick={openBooking}>Reserve This Unit</button>
      </div>

      {lbIdx !== null && <Lightbox index={lbIdx} onClose={() => setLbIdx(null)} onChange={setLbIdx} />}
    </div>
  );
}
