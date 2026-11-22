import { photos, amenities, buildingAmenities, buildingNote, houseRules, airbnb } from '../data';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import Icon from '../components/Icon';

export default function PageAmenities({ openBooking }) {
  return (
    <div>
      <PageHeader image={photos[1]} tag="What's Included" title="Unit Amenities" height={380} />

      {/* UNIT INCLUSIONS */}
      <section style={{ padding: "90px 6%" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <Reveal className="center" style={{ textAlign: "center", marginBottom: 52 }}>
            <p className="tag">Inside the Unit</p>
            <div className="divider" style={{ margin: "14px auto 20px" }} />
            <h2 className="section-title">Everything <em>You Need</em></h2>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 14 }}>
            {amenities.map((a, i) => (
              <Reveal key={i} delay={(i % 4) * 90}>
                <div className="feature-card" style={{ padding: "26px 22px", display: "flex", alignItems: "center", gap: 16 }}>
                  <span className="icon-ring"><Icon name={a.icon} size={22} /></span>
                  <div style={{ fontSize: 13.5, color: "var(--muted)", lineHeight: 1.55 }}>{a.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* BUILDING AMENITIES */}
      <section style={{ background: "var(--sand)", padding: "80px 6%" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", textAlign: "center" }}>
          <Reveal className="center">
            <p className="tag">Building & Complex</p>
            <div className="divider" style={{ margin: "14px auto 20px" }} />
            <h2 className="section-title" style={{ marginBottom: 44 }}>Amenity Access</h2>
          </Reveal>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", justifyContent: "center" }}>
            {buildingAmenities.map((a, i) => (
              <Reveal key={i} variant="zoom" delay={i * 100}>
                <div className="feature-card" style={{ padding: "28px 30px", display: "flex", flexDirection: "column", alignItems: "center", gap: 14, minWidth: 160 }}>
                  <span className="icon-ring" style={{ width: 60, height: 60 }}><Icon name={a.icon} size={26} /></span>
                  <div style={{ fontSize: 13, color: "var(--muted)" }}>{a.label}</div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal as="p" delay={200} style={{ fontSize: 12.5, color: "var(--subtle)", maxWidth: 560, margin: "32px auto 0", lineHeight: 1.8 }}>
            {buildingNote}
          </Reveal>
        </div>
      </section>

      {/* KITCHEN */}
      <section style={{ padding: "90px 6%" }}>
        <div className="two-col" style={{ maxWidth: 1100, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
          <Reveal variant="fade" className="img-reveal" style={{ height: 380 }}>
            <img src="/photos/kitchen-bar.jpg" alt="Kitchen and breakfast bar" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </Reveal>
          <Reveal variant="right" delay={200}>
            <p className="tag">Fully Equipped Kitchen</p>
            <div className="divider" style={{ margin: "14px 0 20px" }} />
            <h2 className="section-title" style={{ fontSize: 40 }}>Cook, Relax,<br /><em>Feel at Home</em></h2>
            <p style={{ fontSize: 14, lineHeight: 1.9, color: "var(--muted)", marginTop: 18, marginBottom: 26 }}>
              Our kitchen is stocked with everything you need: induction cooker, rice cooker, electric kettle, refrigerator, and full kitchen utensils. No need to eat out every meal.
            </p>
            <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
              {["Induction Cooker", "Rice Cooker", "Electric Kettle", "Refrigerator", "Complete Utensils"].map(item => (
                <li key={item} style={{ fontSize: 13.5, color: "var(--muted)", display: "flex", alignItems: "center", gap: 12 }}>
                  <Icon name="check" size={16} stroke={2} style={{ color: "var(--gold)" }} /> {item}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* CHECK-IN INFO */}
      <section className="on-dark" style={{ background: "var(--ink-deep)", color: "#fff", padding: "80px 6%" }}>
        <div className="two-col" style={{ maxWidth: 900, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48 }}>
          {[
            {
              tag: "Schedule", title: "Check-in & Check-out", items: [
                ["clock", <>Check-in: <strong style={{ color: "#fff" }}>2:00 PM</strong></>],
                ["clockOut", <>Check-out: <strong style={{ color: "#fff" }}>11:00 AM</strong></>],
                ["key", "Self check-in available"],
              ], note: "Even if arrived late, check-out is still 11AM (12 noon maximum)",
            },
            {
              tag: "Requirements", title: "Booking Policy", items: [
                ["id", "1 Valid Government ID required"],
                ["wallet", "₱1,000 security deposit (refundable)"],
                ["card", "Balance settled upon check-in"],
                ["phone", "Pay via GCash, Maya, BDO, GoTyme or MariBank (InstaPay QR)"],
              ],
            },
          ].map((col, ci) => (
            <Reveal key={col.tag} delay={ci * 150}>
              <p className="tag" style={{ marginBottom: 14 }}>{col.tag}</p>
              <h3 className="serif" style={{ fontSize: 30, fontWeight: 400, marginBottom: 24 }}>{col.title}</h3>
              <div style={{ display: "flex", flexDirection: "column", gap: 16, fontSize: 14, color: "rgba(255,255,255,.78)" }}>
                {col.items.map(([icon, text], i) => (
                  <div key={i} style={{ display: "flex", alignItems: "center", gap: 14 }}>
                    <Icon name={icon} size={20} style={{ color: "var(--gold)", flexShrink: 0 }} />
                    <span>{text}</span>
                  </div>
                ))}
                {col.note && <div style={{ fontSize: 12, color: "rgba(255,255,255,.45)", marginTop: 4 }}>{col.note}</div>}
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* HOUSE RULES */}
      <section style={{ padding: "90px 6% 20px" }}>
        <div style={{ maxWidth: 1000, margin: "0 auto" }}>
          <Reveal className="center" style={{ textAlign: "center", marginBottom: 48 }}>
            <p className="tag">Before You Stay</p>
            <div className="divider" style={{ margin: "14px auto 20px" }} />
            <h2 className="section-title">House <em>Rules</em></h2>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))", gap: 14 }}>
            {houseRules.map((r, i) => (
              <Reveal key={i} delay={(i % 3) * 100}>
                <div className="feature-card" style={{ padding: "22px 22px", display: "flex", alignItems: "center", gap: 16 }}>
                  <span className="icon-ring"><Icon name={r.icon} size={20} /></span>
                  <div style={{ fontSize: 13.5, color: "var(--muted)", lineHeight: 1.6 }}>{r.text}</div>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal style={{ textAlign: "center", marginTop: 36 }}>
            <a href={airbnb.url} target="_blank" rel="noreferrer" className="btn-outline-gold">See Full Listing on Airbnb <Icon name="arrowRight" size={14} /></a>
          </Reveal>
        </div>
      </section>

      <Reveal style={{ padding: "70px 6%", textAlign: "center" }}>
        <button className="btn-gold" onClick={openBooking}>Book This Unit <Icon name="arrowRight" size={14} /></button>
      </Reveal>
    </div>
  );
}
