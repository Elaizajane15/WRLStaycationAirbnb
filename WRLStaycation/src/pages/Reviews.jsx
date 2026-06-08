import React from 'react';
import { photos, reviews } from '../data';

export default function PageReviews({ openBooking }) {
  return (
    <div style={{ paddingTop: 70 }}>
      <div style={{ position: "relative", height: 340, overflow: "hidden" }}>
        <img src={photos[8]} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "rgba(20,15,10,.55)" }} />
        <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", color: "#fff" }}>
          <p className="tag" style={{ color: "rgba(255,255,255,.7)", marginBottom: 12 }}>What Guests Say</p>
          <h1 className="serif" style={{ fontSize: "clamp(36px,6vw,68px)", fontWeight: 300 }}>Guest Reviews</h1>
        </div>
      </div>

      <section style={{ padding: "80px 6%" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          {/* Rating summary */}
          <div style={{ textAlign: "center", marginBottom: 60 }}>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 20, flexWrap: "wrap" }}>
              <div className="serif" style={{ fontSize: 80, color: "#b8956a", lineHeight: 1 }}>4.9</div>
              <div>
                <div style={{ color: "#b8956a", fontSize: 24, letterSpacing: 3 }}>★★★★★</div>
                <div style={{ fontSize: 12, color: "#9a8a7a", letterSpacing: 1, marginTop: 6 }}>Based on recent guest stays</div>
                <div style={{ display: "flex", gap: 20, marginTop: 16, flexWrap: "wrap", justifyContent: "center" }}>
<<<<<<< HEAD
                  {[ ["Cleanliness","5.0" ],["Accuracy","5.0" ],["Location","4.9" ],["Value","4.8" ]].map(([l,v]) => (
=======
                  {[["Cleanliness","5.0"],["Accuracy","5.0"],["Location","4.9"],["Value","4.8"]].map(([l,v]) => (
>>>>>>> ccf38d8 (Update UI, assets, and restructure components)
                    <div key={l} style={{ textAlign: "center" }}>
                      <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 22, color: "#b8956a" }}>{v}</div>
                      <div style={{ fontSize: 11, color: "#9a8a7a", letterSpacing: 1 }}>{l}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 20 }}>
            {reviews.map((r, i) => (
              <div key={i} className="card" style={{ padding: 30 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 18 }}>
                  <div style={{ width: 44, height: 44, borderRadius: "50%", background: "#f2ede5", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 13, fontWeight: 500, color: "#b8956a", border: "1px solid #e8e0d5", flexShrink: 0 }}>{r.avatar}</div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 500 }}>{r.name}</div>
                    <div style={{ fontSize: 12, color: "#9a8a7a" }}>{r.date}</div>
                  </div>
                  <div style={{ marginLeft: "auto", color: "#b8956a", letterSpacing: 2, fontSize: 13 }}>{"★".repeat(r.rating)}</div>
                </div>
                <p style={{ fontSize: 13, lineHeight: 1.85, color: "#6b5d4f", fontStyle: "italic" }}>&quot;{r.text}&quot;</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: "#f2ede5", padding: "70px 6%", textAlign: "center" }}>
        <p className="tag" style={{ marginBottom: 12 }}>Join Our Happy Guests</p>
        <div className="divider" style={{ margin: "0 auto 20px" }} />
        <h2 className="section-title" style={{ marginBottom: 16 }}>Ready to Experience It?</h2>
        <p style={{ fontSize: 14, color: "#6b5d4f", marginBottom: 32, maxWidth: 420, margin: "0 auto 32px" }}>
          Book your stay today and create your own memorable experience at Royal Ocean Crest Mactan.
        </p>
        <button className="btn-gold" onClick={openBooking}>Book Now</button>
      </section>
    </div>
  );
}
