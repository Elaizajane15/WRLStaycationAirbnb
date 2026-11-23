import { useState } from 'react';
import { photos, nearby, airbnb, rates } from '../data';
import Lightbox from '../components/Lightbox';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import CountUp from '../components/CountUp';
import Icon from '../components/Icon';

export default function PageAbout({ openBooking }) {
  const [lbIdx, setLbIdx] = useState(null);

  return (
    <div>
      <PageHeader image={photos[5]} tag="Royal Ocean Crest Mactan" title="About the Unit" />

      {/* STORY */}
      <section style={{ padding: "90px 6%" }}>
        <div className="two-col" style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 72, alignItems: "center" }}>
          <Reveal variant="left">
            <p className="tag">Our Story</p>
            <div className="divider" style={{ margin: "14px 0 22px" }} />
            <h2 className="section-title">Your Home Away<br /><em>from Home</em></h2>
            <p style={{ fontSize: 14, lineHeight: 1.9, color: "var(--muted)", marginTop: 22, marginBottom: 18 }}>
              Nestled in the heart of Royal Ocean Crest Mactan (ROMA), this beautifully furnished studio unit is designed to make you feel instantly at home. Every detail, from the warm ambient lighting to the curated décor, has been thoughtfully chosen for your comfort.
            </p>
            <p style={{ fontSize: 14, lineHeight: 1.9, color: "var(--muted)", marginBottom: 36 }}>
              Whether you're here for a romantic couple's retreat, a fun-filled family weekend, or a memorable barkada sleepover for up to 10 guests, this place is your sanctuary above the city.
            </p>
            <div style={{ display: "flex", gap: 44, flexWrap: "wrap" }}>
              {[
                { v: <CountUp to={10} />, l: "Max Guests" },
                { v: <CountUp to={airbnb.rating} decimals={1} />, l: "Rating" },
                { v: <><CountUp to={2} />PM</>, l: "Check-in" },
              ].map(s => (
                <div key={s.l}>
                  <div className="serif" style={{ fontSize: 42, fontWeight: 500, color: "var(--gold)", lineHeight: 1 }}>{s.v}</div>
                  <div style={{ fontSize: 11, letterSpacing: 2, textTransform: "uppercase", color: "var(--subtle)", marginTop: 8 }}>{s.l}</div>
                </div>
              ))}
            </div>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
            {photos.slice(0, 4).map((p, i) => (
              <Reveal key={i} variant="fade" className="img-reveal" delay={i * 150} style={{ height: i === 0 || i === 3 ? 260 : 180, marginTop: i === 1 ? 40 : i === 3 ? -40 : 0 }}>
                <div className="photo-tile" style={{ height: "100%" }} onClick={() => setLbIdx(i)}>
                  <img src={p} alt="" />
                  <span className="tile-icon"><Icon name="expand" size={18} /></span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* RATES */}
      <section style={{ background: "var(--sand)", padding: "80px 6%", marginBottom: 90 }}>
        <div style={{ maxWidth: 820, margin: "0 auto" }}>
          <Reveal className="center" style={{ textAlign: "center", marginBottom: 44 }}>
            <p className="tag">Stay With Us</p>
            <div className="divider" style={{ margin: "14px auto 20px" }} />
            <h2 className="section-title">Our <em>Rates</em></h2>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(260px,1fr))", gap: 20 }}>
            {rates.map((r, i) => (
              <Reveal key={r.label} delay={i * 140}>
                <div className="feature-card" style={{ padding: "36px 30px", textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
                  <span className="icon-ring"><Icon name={r.icon} size={20} /></span>
                  <p className="tag">{r.label}</p>
                  <div>
                    <span className="serif" style={{ fontSize: 46, fontWeight: 500, color: "var(--gold)", lineHeight: 1 }}>₱{r.price.toLocaleString()}</span>
                    <span style={{ fontSize: 13, color: "var(--subtle)" }}> / {r.per}</span>
                  </div>
                  <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 8 }}>
                    {r.notes.map(n => (
                      <li key={n} style={{ fontSize: 13, color: "var(--muted)", display: "flex", alignItems: "center", gap: 8, justifyContent: "center" }}>
                        <Icon name="check" size={13} style={{ color: "var(--gold)" }} />{n}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FULL GALLERY */}
      <section style={{ padding: "0 6% 90px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <Reveal className="center" style={{ textAlign: "center", marginBottom: 44 }}>
            <p className="tag">Photo Gallery</p>
            <div className="divider" style={{ margin: "14px auto 20px" }} />
            <h2 className="section-title">Every <em>Corner</em></h2>
          </Reveal>
          <div className="three-col" style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 12 }}>
            {photos.map((p, i) => (
              <Reveal key={i} variant="zoom" delay={(i % 3) * 110}>
                <div className="photo-tile" style={{ height: i === 0 || i === 5 ? 300 : 220 }} onClick={() => setLbIdx(i)}>
                  <img src={p} alt="" />
                  <span className="tile-icon"><Icon name="expand" size={18} /></span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* LOCATION */}
      <section style={{ background: "var(--sand)", padding: "80px 6%" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", textAlign: "center" }}>
          <Reveal className="center">
            <p className="tag">Where to Find Us</p>
            <div className="divider" style={{ margin: "14px auto 20px" }} />
            <h2 className="section-title" style={{ marginBottom: 16 }}>Location</h2>
            <p style={{ fontSize: 14, color: "var(--muted)", lineHeight: 1.9, maxWidth: 500, margin: "0 auto 36px" }}>
              Royal Ocean Crest Mactan (ROMA)<br />
              Basak Sudtungan, Lapu-Lapu City, Cebu<br />
              <em style={{ color: "var(--gold)" }}>In front of Benthel Asia School</em>
            </p>
          </Reveal>
          <Reveal variant="zoom" style={{ maxWidth: 820, margin: "0 auto 36px", border: "1px solid var(--line)", boxShadow: "0 20px 50px rgba(44,36,25,.08)" }}>
            <iframe
              title="Royal Ocean Crest Mactan location"
              src="https://maps.google.com/maps?q=Royal+Ocean+Crest+Mactan+ROMA+Basak+Sudtungan+Lapu-lapu+City&output=embed"
              width="100%" height="340" style={{ border: 0, display: "block" }}
              loading="lazy" referrerPolicy="no-referrer-when-downgrade"
            />
          </Reveal>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap", justifyContent: "center" }}>
            {nearby.map((n, i) => (
              <Reveal key={i} delay={i * 80}>
                <div className="chip" style={{ padding: "12px 20px 12px 12px", display: "flex", alignItems: "center", gap: 12 }}>
                  <span className="icon-ring"><Icon name={n.icon} size={18} /></span>
                  <span style={{ fontSize: 13, color: "var(--muted)" }}>{n.label}</span>
                  <span style={{ fontSize: 12, color: "var(--gold)" }}>· {n.dist}</span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <Reveal style={{ padding: "70px 6%", textAlign: "center" }}>
        <button className="btn-gold" onClick={openBooking}>Reserve This Unit <Icon name="arrowRight" size={14} /></button>
      </Reveal>

      {lbIdx !== null && <Lightbox index={lbIdx} onClose={() => setLbIdx(null)} onChange={setLbIdx} />}
    </div>
  );
}
