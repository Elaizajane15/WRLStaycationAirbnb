import { useState, useEffect, useRef } from 'react';
import { BrandMark } from './Decor';

export default function Navbar({ page, setPage, openBooking }) {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const progressRef = useRef(null);
  const pages = ["Home", "About", "Amenities", "Reviews", "Contact"];

  useEffect(() => {
    let lastY = window.scrollY;
    const fn = () => {
      const y = window.scrollY;
      setScrolled(y > 50);
      setHidden(y > 300 && y > lastY);
      lastY = y;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) progressRef.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    };
    fn();
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
  }, [mobileOpen]);

  const solid = scrolled;
  const textColor = "var(--ink)";

  const go = (p) => { setPage(p); setMobileOpen(false); window.scrollTo(0, 0); };

  return (
    <>
      <div ref={progressRef} className="scroll-progress" />
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 200,
        background: solid ? "rgba(246,241,234,0.92)" : "var(--cream)",
        borderBottom: solid ? "1px solid var(--line)" : "1px solid transparent",
        backdropFilter: solid ? "blur(12px)" : "none",
        height: solid ? 68 : 88,
        display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 4%",
        transform: hidden && !mobileOpen ? "translateY(-100%)" : "translateY(0)",
        transition: "height .5s cubic-bezier(.22,1,.36,1), background .5s, transform .5s cubic-bezier(.22,1,.36,1), border-color .5s",
        animation: "fadeIn .8s ease both",
      }}>
        <button className="brand" onClick={() => go("Home")} style={{ position: "relative", zIndex: 210 }} aria-label="WRL Staycation home">
          <BrandMark size={solid ? 32 : 38} />
          <span>
            <span className="brand-name">WRL Staycation</span>
            <span className="brand-sub">Pool View Condo Stay</span>
          </span>
        </button>
        <div className="hide-mobile" style={{ display: "flex", gap: 34, alignItems: "center" }}>
          {pages.map(p => (
            <button key={p} onClick={() => go(p)} className={`nav-link link-line${page === p ? " active" : ""}`} style={{ color: page === p ? "var(--gold)" : textColor }}>
              {p}
            </button>
          ))}
          <button className="btn-gold" style={{ padding: "13px 24px", marginLeft: 6 }} onClick={openBooking}>Book a Stay</button>
        </div>
        <button className={`burger show-mobile${mobileOpen ? " open" : ""}`} style={{ display: "none" }} onClick={() => setMobileOpen(o => !o)} aria-label="Toggle menu">
          {[0, 1, 2].map(i => <span key={i} style={{ background: textColor }} />)}
        </button>
      </nav>

      <div className={`mobile-menu${mobileOpen ? " open" : ""}`} aria-hidden={!mobileOpen}>
        {pages.map((p, i) => (
          <button key={p} onClick={() => go(p)} className="m-item serif" style={{ '--i': i, background: "none", border: "none", fontSize: 36, fontWeight: 400, color: page === p ? "var(--gold)" : "var(--ink)" }}>
            {p}
          </button>
        ))}
        <div className="m-item" style={{ '--i': pages.length, marginTop: 12 }}>
          <button className="btn-gold" onClick={() => { openBooking(); setMobileOpen(false); }}>Book Now</button>
        </div>
      </div>
    </>
  );
}
