<<<<<<< HEAD
import React, { useState } from 'react';
=======
import React, { useState, useRef } from 'react';
>>>>>>> ccf38d8 (Update UI, assets, and restructure components)
import { photos, reviews } from '../data';
import Lightbox from '../components/Lightbox';

export default function PageHome({ setPage, openBooking }) {
  const [lbIdx, setLbIdx] = useState(null);
<<<<<<< HEAD
=======
  const [muted, setMuted] = useState(true);
  const videoRef = useRef(null);

  const toggleSound = () => {
    setMuted(m => {
      const next = !m;
      if (videoRef.current) videoRef.current.muted = next;
      return next;
    });
  };
>>>>>>> ccf38d8 (Update UI, assets, and restructure components)

  return (
    <div>
      {/* HERO */}
      <section style={{ position: "relative", height: "100vh", minHeight: 600, overflow: "hidden" }}>
<<<<<<< HEAD
        <img src={photos[7]} alt="hero" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
=======
        <video ref={videoRef} src="/video.mp4" autoPlay loop muted={muted} playsInline style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        <button onClick={toggleSound} aria-label={muted ? "Unmute video" : "Mute video"} style={{ position: "absolute", bottom: 28, right: 28, zIndex: 2, background: "rgba(20,15,10,.45)", border: "1px solid rgba(255,255,255,.4)", borderRadius: "50%", width: 44, height: 44, display: "flex", alignItems: "center", justifyContent: "center", color: "#fff", fontSize: 18, cursor: "pointer", backdropFilter: "blur(6px)" }}>
          {muted ? "🔇" : "🔊"}
        </button>
>>>>>>> ccf38d8 (Update UI, assets, and restructure components)
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(160deg,rgba(20,15,10,.55) 0%,rgba(20,15,10,.25) 50%,rgba(20,15,10,.7) 100%)" }} />
        <div style={{ position: "relative", zIndex: 1, height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", alignItems: "center", textAlign: "center", padding: "0 24px", paddingTop: 70 }}>
          <p className="tag fade-up d1" style={{ color: "rgba(255,255,255,.75)", marginBottom: 14 }}>Royal Ocean Crest · Mactan, Cebu</p>
          <h1 className="fade-up d2 serif" style={{ fontSize: "clamp(42px,9vw,96px)", fontWeight: 300, color: "#fff", lineHeight: 1.04, letterSpacing: "-1px", maxWidth: 860 }}>
            A Cozy Escape<br /><em>Above the Pool</em>
          </h1>
          <p className="fade-up d3" style={{ fontSize: 15, fontWeight: 300, color: "rgba(255,255,255,.82)", marginTop: 20, marginBottom: 36, maxWidth: 480, lineHeight: 1.8 }}>
            Spacious studio with private balcony, pool view & everything you need for an unforgettable stay.
          </p>
          <div className="fade-up d3" style={{ display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center" }}>
            <button className="btn-gold" onClick={openBooking}>Book Your Stay</button>
            <button className="btn-outline-white" onClick={() => { setPage("About"); window.scrollTo(0,0); }}>Explore Unit</button>
          </div>
        </div>
        <div style={{ position: "absolute", bottom: 28, left: "50%", transform: "translateX(-50%)", color: "rgba(255,255,255,.5)", fontSize: 26, animation: "fadeUp 1s 1.1s ease forwards", opacity: 0 }}>↓</div>
      </section>

      {/* HIGHLIGHTS STRIP */}
      <section style={{ background: "#f2ede5", padding: "40px 6%" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
<<<<<<< HEAD
          {[ ["🛏️","Sleeps 6","Double beds + sofa" ],["🏊","Pool View","Private balcony" ],["🍳","Full Kitchen","Cook your meals" ],["📶","Free WiFi","Smart TV included" ],["✈️","Near Airport","20–25 min drive" ]].map(([icon, title, sub]) => (
            <div key={title} style={{ flex: "1 1 180px", background: "#fff", border: "1px solid #e8e0d5", padding: "24px 20px", textAlign: "center" }}>
              <div style={{ fontSize: 28, marginBottom: 8 }}>{icon}</div>
=======
          {[["🛏️","Maximum 10 pax","Double beds + sofa",["/23.jpg","/photo 4.jpg"]],["🏊","Pool View","Private balcony",["/32.jpg","/ds.jpg"]],["🍳","Full Kitchen","Cook your meals",["/photo5.jpg","/43.jpg"]],["📶","Free WiFi","Smart TV included"],["✈️","Near Airport","20–25 min drive"]].map(([icon, title, sub, images]) => (
            <div key={title} style={{ flex: "1 1 180px", background: "#fff", border: "1px solid #e8e0d5", padding: "24px 20px", textAlign: "center" }}>
              {images ? (
                <div style={{ display: "flex", gap: 6, marginBottom: 12 }}>
                  {images.map(src => (
                    <img key={src} src={src} alt="Pool view" style={{ flex: 1, height: 80, objectFit: "cover" }} />
                  ))}
                </div>
              ) : (
                <div style={{ fontSize: 28, marginBottom: 8 }}>{icon}</div>
              )}
>>>>>>> ccf38d8 (Update UI, assets, and restructure components)
              <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 18, fontWeight: 500, marginBottom: 4 }}>{title}</div>
              <div style={{ fontSize: 12, color: "#9a8a7a" }}>{sub}</div>
            </div>
          ))}
        </div>
      </section>

      {/* PREVIEW GALLERY */}
      <section style={{ padding: "90px 6%" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <p className="tag">A Peek Inside</p>
            <div className="divider" style={{ margin: "14px auto 20px" }} />
            <h2 className="section-title">Beautifully Curated<br /><em>for Your Comfort</em></h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 10 }}>
            {photos.slice(0, 6).map((p, i) => (
              <div key={i} className="photo-hover" style={{ overflow: "hidden", height: i < 2 ? 280 : 200, cursor: "pointer" }} onClick={() => setLbIdx(i)}>
                <img src={p} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 32 }}>
            <button className="btn-outline-gold" onClick={() => { setPage("About"); window.scrollTo(0,0); }}>View Full Gallery</button>
          </div>
        </div>
      </section>

      {/* CTA BANNER */}
      <section style={{ position: "relative", overflow: "hidden", padding: "90px 6%" }}>
        <img src={photos[8]} alt="" style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
        <div style={{ position: "absolute", inset: 0, background: "rgba(20,15,10,.65)" }} />
        <div style={{ position: "relative", zIndex: 1, textAlign: "center", color: "#fff" }}>
          <p className="tag" style={{ color: "#b8956a", marginBottom: 14 }}>Limited Slots Available</p>
          <h2 className="serif" style={{ fontSize: "clamp(30px,5vw,58px)", fontWeight: 300, marginBottom: 20, lineHeight: 1.1 }}>
            Perfect for Families,<br />Couples & Barkadas
          </h2>
          <p style={{ fontSize: 15, color: "rgba(255,255,255,.75)", marginBottom: 36, maxWidth: 440, margin: "0 auto 36px" }}>
            Up to 6 guests · Balcony with pool view · Fully equipped kitchen
          </p>
          <button className="btn-gold" onClick={openBooking}>Reserve Now — 0915 557 2552</button>
        </div>
      </section>

      {/* MINI REVIEWS */}
      <section style={{ padding: "90px 6%", background: "#faf8f5" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ textAlign: "center", marginBottom: 48 }}>
            <p className="tag">Guest Experiences</p>
            <div className="divider" style={{ margin: "14px auto 20px" }} />
            <h2 className="section-title">Loved by Every Guest</h2>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 16 }}>
            {reviews.slice(0, 3).map((r, i) => (
              <div key={i} className="card" style={{ padding: 28 }}>
                <div style={{ color: "#b8956a", letterSpacing: 2, fontSize: 14, marginBottom: 14 }}>{"★".repeat(r.rating)}</div>
                <p style={{ fontSize: 13, lineHeight: 1.85, color: "#6b5d4f", fontStyle: "italic", marginBottom: 18 }}>&quot;{r.text}&quot;</p>
                <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                  <div style={{ width: 38, height: 38, borderRadius: "50%", background: "#f2ede5", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, fontWeight: 500, color: "#b8956a", border: "1px solid #e8e0d5" }}>{r.avatar}</div>
                  <div>
                    <div style={{ fontSize: 13, fontWeight: 500 }}>{r.name}</div>
                    <div style={{ fontSize: 11, color: "#9a8a7a" }}>{r.date}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "center", marginTop: 32 }}>
            <button className="btn-outline-gold" onClick={() => { setPage("Reviews"); window.scrollTo(0,0); }}>Read All Reviews</button>
          </div>
        </div>
      </section>

      {lbIdx !== null && <Lightbox index={lbIdx} onClose={() => setLbIdx(null)} onChange={setLbIdx} />}
    </div>
  );
}
