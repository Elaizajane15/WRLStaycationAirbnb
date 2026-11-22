import Reveal from './Reveal';
import Icon from './Icon';
import { BrandMark } from './Decor';

export default function Footer({ setPage, openBooking }) {
  const year = new Date().getFullYear();
  return (
    <footer className="on-dark" style={{ background: "var(--ink-deep)", color: "rgba(255,255,255,.55)", padding: "64px 4% 32px" }}>
      <Reveal style={{ display: "flex", flexWrap: "wrap", gap: 40, justifyContent: "space-between", alignItems: "flex-start", marginBottom: 40 }}>
        <div>
          <div className="brand" style={{ color: "#fff", marginBottom: 16 }}>
            <BrandMark size={36} />
            <span>
              <span className="brand-name">WRL Staycation</span>
              <span className="brand-sub" style={{ color: "rgba(255,255,255,.5)" }}>Pool View Condo Stay</span>
            </span>
          </div>
          <div style={{ fontSize: 12, lineHeight: 1.8, marginBottom: 18, display: "flex", gap: 8 }}>
            <Icon name="pin" size={16} style={{ color: "var(--gold)", flexShrink: 0, marginTop: 2 }} />
            <span>Basak Sudtungan, Lapu-Lapu City<br />Mactan, Cebu, Philippines</span>
          </div>
          <div style={{ display: "flex", gap: 20 }}>
            <a href="https://www.facebook.com/profile.php?id=61570848771560" target="_blank" rel="noreferrer" className="footer-link link-line">Facebook</a>
            <a href="https://airbnb.com/h/wrlcondoforrent" target="_blank" rel="noreferrer" className="footer-link link-line">Airbnb</a>
          </div>
        </div>
        <div style={{ display: "flex", gap: 24, flexWrap: "wrap", alignItems: "center" }}>
          {["Home", "About", "Amenities", "Reviews", "Contact"].map(p => (
            <button key={p} onClick={() => { setPage(p); window.scrollTo(0, 0); }} className="footer-link link-line">
              {p}
            </button>
          ))}
          <button onClick={openBooking} className="footer-link link-line" style={{ color: "var(--gold)" }}>Book Now</button>
        </div>
      </Reveal>
      <div style={{ borderTop: "1px solid rgba(255,255,255,.08)", paddingTop: 24, display: "flex", flexWrap: "wrap", gap: 16, justifyContent: "space-between", fontSize: 11 }}>
        <span>© {year} Royal Ocean Crest Mactan · All rights reserved</span>
        <span>#RoyalOceanCrest · #StaycationGoals · #AirbnbExperience</span>
      </div>
    </footer>
  );
}
