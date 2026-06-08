import React from 'react';

export default function Footer({ setPage, openBooking }) {
  return (
    <footer style={{ background: "#1c1510", color: "rgba(255,255,255,.55)", padding: "48px 6% 32px" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto", display: "flex", flexWrap: "wrap", gap: 32, justifyContent: "space-between", alignItems: "flex-start", marginBottom: 32 }}>
        <div>
          <div style={{ fontFamily: "'Cormorant Garamond',serif", fontSize: 20, color: "#fff", marginBottom: 8 }}>Royal Ocean Crest</div>
          <div style={{ fontSize: 12, lineHeight: 1.8, marginBottom: 14 }}>Basak Sudtungan, Lapu-Lapu City<br />Mactan, Cebu, Philippines</div>
          <div style={{ display: "flex", gap: 16 }}>
            <a href="https://www.facebook.com/profile.php?id=61570848771560" target="_blank" rel="noreferrer" style={{ color: "rgba(255,255,255,.55)", fontSize: 11, letterSpacing: 1, textTransform: "uppercase", transition: "color .2s" }}
              onMouseEnter={e => e.currentTarget.style.color = "#b8956a"}
              onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,.55)"}>Facebook</a>
            <a href="https://airbnb.com/h/wrlcondoforrent" target="_blank" rel="noreferrer" style={{ color: "rgba(255,255,255,.55)", fontSize: 11, letterSpacing: 1, textTransform: "uppercase", transition: "color .2s" }}
              onMouseEnter={e => e.currentTarget.style.color = "#b8956a"}
              onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,.55)"}>Airbnb</a>
          </div>
        </div>
        <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
          {["Home","About","Amenities","Reviews","Contact"].map(p => (
            <button key={p} onClick={() => { setPage(p); window.scrollTo(0,0); }} style={{ background: "none", border: "none", color: "rgba(255,255,255,.55)", fontFamily: "'Jost',sans-serif", fontSize: 11, letterSpacing: 2, textTransform: "uppercase", transition: "color .2s" }}
              onMouseEnter={e => e.currentTarget.style.color = "#b8956a"}
              onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,.55)"}>
              {p}
            </button>
          ))}
          <button onClick={openBooking} style={{ background: "none", border: "none", color: "#b8956a", fontFamily: "'Jost',sans-serif", fontSize: 11, letterSpacing: 2, textTransform: "uppercase" }}>Book Now</button>
        </div>
      </div>
      <div style={{ borderTop: "1px solid rgba(255,255,255,.08)", paddingTop: 24, display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "space-between", fontSize: 11 }}>
        <span>© 2025 Royal Ocean Crest Mactan · All rights reserved</span>
        <span>#RoyalOceanCrest · #StaycationGoals · #AirbnbExperience</span>
      </div>
    </footer>
  );
}
