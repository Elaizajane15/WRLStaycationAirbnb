import { reviews, airbnb, facebook, initials, reviewSourceLabel } from '../data';
import RecommendBadge from '../components/RecommendBadge';
import GuestFavorite from '../components/GuestFavorite';
import PageHeader from '../components/PageHeader';
import Reveal from '../components/Reveal';
import CountUp from '../components/CountUp';
import Icon, { Stars } from '../components/Icon';

export default function PageReviews({ openBooking }) {
  return (
    <div>
      <PageHeader image="/photos/pool.jpg" tag="What Guests Say" title="Guest Reviews" height={360} />

      <section style={{ padding: "90px 6%" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          {/* Guest favorite */}
          <Reveal className="fav-banner">
            <GuestFavorite size={52} showRating={false} />
            <p style={{ fontSize: 13, color: "var(--muted)", lineHeight: 1.7, maxWidth: 340 }}>
              One of the most loved homes on Airbnb, based on ratings, reviews, and reliability.
            </p>
          </Reveal>

          {/* Rating summary */}
          <Reveal className="two-col" style={{ display: "grid", gridTemplateColumns: "auto 1fr", gap: 60, alignItems: "center", maxWidth: 760, margin: "0 auto 80px" }}>
            <div style={{ textAlign: "center" }}>
              <div className="serif" style={{ fontSize: 96, color: "var(--gold)", lineHeight: 1, fontWeight: 300 }}>
                <CountUp to={airbnb.rating} decimals={1} />
              </div>
              <Stars count={5} size={20} />
              <div style={{ fontSize: 12, color: "var(--subtle)", letterSpacing: 1, marginTop: 10 }}>{airbnb.reviewCount} reviews on Airbnb</div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {airbnb.categories.map(([l, v], i) => (
                <div key={l}>
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: 12, letterSpacing: 1.5, textTransform: "uppercase", color: "var(--muted)", marginBottom: 8 }}>
                    <span>{l}</span>
                    <span className="serif" style={{ fontSize: 18, color: "var(--gold)", letterSpacing: 0 }}>{v.toFixed(1)}</span>
                  </div>
                  <div className="bar"><span style={{ '--w': v / 5, '--d': `${300 + i * 110}ms` }} /></div>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Facebook recommendations */}
          <Reveal className="sec-head">
            <h2>What Our Guests Say</h2>
            <p>
              {reviews.filter(r => r.source === "airbnb").length} Airbnb reviews · <strong style={{ color: "var(--gold)" }}>100% recommend</strong> on Facebook ·{" "}
              <a href={facebook.reviewsUrl} target="_blank" rel="noreferrer" style={{ color: "var(--gold)", textDecoration: "underline" }}>See them on Facebook</a>
            </p>
          </Reveal>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))", gap: 20 }}>
            {reviews.map((r, i) => (
              <Reveal key={r.name} delay={(i % 3) * 120}>
                <div className="review-card" style={{ padding: 32 }}>
                  <Icon name="quote" size={54} className="quote-mark" />
                  <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
                    <div className="avatar" style={{ width: 46, height: 46 }}>{initials(r.name)}</div>
                    <div>
                      <div style={{ fontSize: 14, fontWeight: 500 }}>{r.name}</div>
                      <div style={{ fontSize: 12, color: "var(--subtle)" }}>{r.date} · via {reviewSourceLabel(r)}</div>
                    </div>
                  </div>
                  <RecommendBadge review={r} />
                  <p style={{ fontSize: 14, lineHeight: 1.85, color: "var(--muted)", fontStyle: "italic", marginTop: 14 }}>&ldquo;{r.text}&rdquo;</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section style={{ background: "var(--sand)", padding: "80px 6%", textAlign: "center" }}>
        <Reveal className="center">
          <p className="tag" style={{ marginBottom: 12 }}>Join Our Happy Guests</p>
          <div className="divider" style={{ margin: "0 auto 20px" }} />
          <h2 className="section-title" style={{ marginBottom: 16 }}>Ready to <em>Experience It?</em></h2>
          <p style={{ fontSize: 14, color: "var(--muted)", maxWidth: 420, margin: "0 auto 34px", lineHeight: 1.8 }}>
            Book your stay today and create your own memorable experience at Royal Ocean Crest Mactan.
          </p>
          <button className="btn-gold" onClick={openBooking}>Book Now <Icon name="arrowRight" size={14} /></button>
        </Reveal>
      </section>
    </div>
  );
}
