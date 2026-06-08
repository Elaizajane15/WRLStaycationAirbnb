import React, { useState, useEffect } from 'react';

export default function Navbar({ page, setPage, openBooking }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pages = ["Home", "About", "Amenities", "Reviews", "Contact"];

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const isHome = page === "Home";
  const navBg = scrolled || !isHome ? "rgba(250,248,245,0.97)" : "transparent";
  const navBorder = scrolled || !isHome ? "1px solid #e8e0d5" : "none";
  const textColor = scrolled || !isHome ? "#2c2419" : "#fff";

  const go = (p) => { setPage(p); setMobileOpen(false); window.scrollTo(0, 0); };

  return (
    <>
      <nav style={{ position: "fixed", top: 0, left: 0, right: 0, zIndex: 200, background: navBg, borderBottom: navBorder, backdropFilter: scrolled || !isHome ? "blur(10px)" : "none", height: 70, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 6%", transition: "all .35s" }}>
<<<<<<< HEAD
        <button onClick={() => go("Home")} style={{ background: "none", border: "none", fontFamily: "'Cormorant Garamond',serif", fontSize: 21, fontWeight: 500, letterSpacing: 1, color: textColor, transition: "color .35s" }}>
          Royal Ocean Crest
=======
        <button onClick={() => go("Home")} style={{ background: "none", border: "none", padding: 0, display: "flex", alignItems: "center" }}>
          <img src="/Logo.jpg" alt="WRL Condo Rent" style={{ height: 44, borderRadius: 6 }} />
>>>>>>> ccf38d8 (Update UI, assets, and restructure components)
        </button>
        <div className="hide-mobile" style={{ display: "flex", gap: 30, alignItems: "center" }}>
          {pages.map(p => (
            <button key={p} onClick={() => go(p)} style={{ background: "none", border: "none", fontFamily: "'Jost',sans-serif", fontSize: 12, letterSpacing: 2, textTransform: "uppercase", color: page === p ? "#b8956a" : textColor, transition: "color .35s", borderBottom: page === p ? "1px solid #b8956a" : "none", paddingBottom: 2 }}>
              {p}
            </button>
          ))}
          <button className="btn-gold" style={{ padding: "10px 24px", fontSize: 11 }} onClick={openBooking}>Book Now</button>
        </div>
        <button className="show-mobile" style={{ background: "none", border: "none", flexDirection: "column", gap: 5, padding: 8, display: "none" }} onClick={() => setMobileOpen(!mobileOpen)}>
          {[0,1,2].map(i => <span key={i} style={{ width: 24, height: 1.5, background: textColor, display: "block", transition: "all .3s" }} />)}
        </button>
      </nav>
      {mobileOpen && (
        <div style={{ position: "fixed", inset: 0, background: "#faf8f5", zIndex: 199, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 28 }}>
          <button onClick={() => setMobileOpen(false)} style={{ position: "absolute", top: 20, right: 24, background: "none", border: "none", fontSize: 28, color: "#2c2419" }}>×</button>
          {pages.map(p => (
            <button key={p} onClick={() => go(p)} style={{ background: "none", border: "none", fontFamily: "'Jost',sans-serif", fontSize: 15, letterSpacing: 2, textTransform: "uppercase", color: page === p ? "#b8956a" : "#2c2419" }}>{p}</button>
          ))}
          <button className="btn-gold" onClick={() => { openBooking(); setMobileOpen(false); }}>Book Now</button>
        </div>
      )}
    </>
  );
}
