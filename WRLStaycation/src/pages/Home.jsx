import { useState } from 'react';
import { photos, reviews, airbnb, buildingAmenities, initials, reviewSourceLabel } from '../data';
import RecommendBadge from '../components/RecommendBadge';
import GuestFavorite from '../components/GuestFavorite';
import Lightbox from '../components/Lightbox';
import Reveal from '../components/Reveal';
import Icon from '../components/Icon';
import { LeafBranch } from '../components/Decor';
import AvailabilityCalendar from '../components/AvailabilityCalendar';

const features = [
  { icon: "pin", title: "Prime Location", sub: "5–10 mins to the airport" },
  { icon: "users", title: "Up to 10 Guests", sub: "Double, pull-out & sofa bed" },
  { icon: "wifi", title: "Fast Wi-Fi", sub: "Perfect for work or play" },
  { icon: "building", title: "Condo Amenities", sub: "Pool, gym, and more" },
];

const homeAmenities = [
  ...buildingAmenities.slice(0, 2),
  { icon: "balcony", label: "Pool-View Balcony" },
  { icon: "wifi", label: "High-Speed Wi-Fi" },
  { icon: "utensils", label: "Full Kitchen" },
  { icon: "key", label: "Self Check-in" },
];

const faqs = [
  {
    q: "Is this listing on Airbnb?",
    a: <>Yes. WRL Staycation is a Guest Favorite on Airbnb, rated {airbnb.rating.toFixed(1)}. You can <a href={airbnb.url} target="_blank" rel="noreferrer" style={{ color: "var(--gold)", textDecoration: "underline" }}>view and book the listing here</a>.</>,
  },
  {
    q: "How much is the rate?",
    a: "Short term: ₱1,800 per night, good for 2 guests. Each extra guest is ₱300, and there is a ₱300 cleaning fee. Long term: ₱35,000 per month, not including monthly dues.",
  },
  {
    q: "What's the difference between booking on Airbnb and booking direct?",
    a: "Booking on Airbnb gives you Airbnb's guest protection and payment system. Booking direct means you reserve with us through the form on this site, with no platform service fees. A ₱1,000 refundable security deposit applies and the balance is settled upon check-in.",
  },
  { q: "What are the check-in and check-out times?", a: "Check-in is at 2:00 PM and check-out is at 11:00 AM (12 noon at the latest). Self check-in is available. Early check-in depends on availability and may have an extra fee." },
  { q: "How many guests can stay?", a: "Up to 10 guests. The unit has a double bed with a pull-out bed, a sofa bed, and 2 extra single foams." },
  { q: "What do I need to book?", a: "One valid government ID and a ₱1,000 security deposit, which is refunded after check-out if there is no damage." },
  { q: "How do I pay?", a: "We accept GCash, Maya, BDO, GoTyme and MariBank. All use InstaPay QR codes, so you can pay from almost any Philippine bank or e-wallet app. Once we confirm your booking, we send you the QR codes by email or message." },
  { q: "Is there parking?", a: "Yes, free parking is available on the premises in the open space area, subject to availability." },
];

function BookingButtons({ openBooking }) {
  return (
    <div className="hero-ctas">
      <a href={airbnb.url} target="_blank" rel="noreferrer" className="btn-gold btn-duo">
        <span className="duo-title"><Icon name="home" size={17} /> Book on Airbnb</span>
        <span className="duo-sub">With Airbnb's protection &amp; benefits</span>
      </a>
      <button className="btn-gold btn-tan btn-duo" onClick={openBooking}>
        <span className="duo-title"><Icon name="calendar" size={16} /> Book Direct &amp; Save</span>
        <span className="duo-sub">No platform service fees</span>
      </button>
    </div>
  );
}

function ReviewCard({ r, hidden }) {
  return (
    <figure className="ticker-card" aria-hidden={hidden || undefined}>
      <RecommendBadge review={r} />
      <blockquote>&ldquo;{r.text}&rdquo;</blockquote>
      <figcaption>
        <span className="avatar">{initials(r.name)}</span>
        <span>
          <strong>{r.name}</strong>
          <small>{r.date} · via {reviewSourceLabel(r)}</small>
        </span>
      </figcaption>
    </figure>
  );
}

// Reviews scroll continuously to the left; hovering (or touching) pauses them.
// The list is rendered twice so the loop is seamless; the copy is hidden from screen readers.
function ReviewTicker() {
  return (
    <div className="ticker" style={{ '--ticker-duration': `${reviews.length * 7}s` }}>
      <div className="ticker-track">
        {reviews.map(r => <ReviewCard key={`a-${r.name}`} r={r} />)}
        {reviews.map(r => <ReviewCard key={`b-${r.name}`} r={r} hidden />)}
      </div>
    </div>
  );
}

function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <div className="faq">
      {faqs.map((f, k) => (
        <Reveal key={f.q} delay={k * 70}>
          <div className={`faq-item${open === k ? " open" : ""}`}>
            <button className="faq-q" onClick={() => setOpen(open === k ? -1 : k)} aria-expanded={open === k}>
              {f.q}
              <span className="plus"><Icon name="plus" size={18} /></span>
            </button>
            <div className="faq-a"><div><p>{f.a}</p></div></div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}

export default function PageHome({ setPage, openBooking }) {
  const [lbIdx, setLbIdx] = useState(null);

  const go = (p) => { setPage(p); window.scrollTo(0, 0); };

  return (
    <div style={{ position: "relative", overflow: "hidden" }}>
      {/* HERO */}
      <section className="hero-card">
        <div className="hero-card-media" style={{ position: "absolute", inset: 0 }}>
          <div className="parallax-layer" data-parallax="0.2">
            <img className="hero-video" src="/photos/studio-wide.jpg" alt="Bright studio with bed, sofa, kitchen bar and balcony" fetchPriority="high" />
          </div>
        </div>
        <div className="hero-card-shade" />

        <div className="hero-card-content" data-scroll-fade>
          <p className="hero-eyebrow hero-fade" style={{ '--d': '200ms' }}>Welcome to</p>
          <h1 className="hero-name hero-line" style={{ '--d': '350ms' }}><span>WRL Staycation</span></h1>
          <p className="hero-kicker hero-fade" style={{ '--d': '600ms' }}>A pool-view condo<br />for your next getaway</p>
          <p className="hero-blurb hero-fade" style={{ '--d': '750ms' }}>
            A calm, stylish studio at Royal Ocean Crest, Lapu-Lapu City. Perfect for family weekends, couple's retreats, or a barkada staycation.
          </p>
          <div className="hero-fade" style={{ '--d': '900ms', width: "100%", display: "flex", justifyContent: "center" }}>
            <BookingButtons openBooking={openBooking} />
          </div>
        </div>
      </section>

      {/* FEATURE STRIP */}
      <section style={{ padding: "0 6%" }}>
        <Reveal className="feature-strip">
          {features.map(f => (
            <div key={f.title}>
              <Icon name={f.icon} size={26} />
              <strong>{f.title}</strong>
              <span>{f.sub}</span>
            </div>
          ))}
        </Reveal>
      </section>

      {/* THE SPACE */}
      <section style={{ position: "relative", padding: "70px 6% 90px" }}>
        <LeafBranch size={260} style={{ right: -40, bottom: -10, transform: "rotate(10deg)" }} />
        <div className="space-split" style={{ position: "relative", zIndex: 1 }}>
          <Reveal variant="fade" className="img-reveal">
            <img src={photos[0]} alt="Double bed with towel swan and lounge area" />
          </Reveal>
          <Reveal variant="right" delay={150}>
            <p className="tag" style={{ color: "var(--ink)", letterSpacing: 4 }}>The Space</p>
            <h2 className="section-title" style={{ marginTop: 14, fontWeight: 500 }}>A Homey Space<br />above the Pool</h2>
            <p style={{ fontSize: 14.5, lineHeight: 1.9, color: "var(--muted)", maxWidth: 440, margin: "22px 0 28px" }}>
              Thoughtfully designed with comfort in mind: a fully air-conditioned studio with a full kitchen, Smart TV, fast Wi-Fi and a private balcony overlooking the pool. Your relaxing home base in Mactan.
            </p>
            <div style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "center" }}>
              <button className="btn-outline-gold" onClick={() => go("About")}>Explore the Space <Icon name="arrowRight" size={14} /></button>
              <GuestFavorite size={30} />
            </div>
          </Reveal>
        </div>
      </section>

      {/* AMENITIES */}
      <section style={{ padding: "80px 6%", background: "var(--sand)" }}>
        <Reveal className="sec-head">
          <h2>Amenities &amp; Facilities</h2>
          <p>Enjoy convenient condo amenities that make your stay more comfortable and enjoyable.</p>
        </Reveal>
        <div className="amenity-row">
          {homeAmenities.map((a, k) => (
            <Reveal key={a.label} variant="zoom" delay={k * 80}>
              <div className="amenity-tile">
                <Icon name={a.icon} size={28} />
                {a.label}
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal style={{ textAlign: "center", marginTop: 34 }}>
          <button className="btn-outline-gold" onClick={() => go("Amenities")}>See All Amenities <Icon name="arrowRight" size={14} /></button>
        </Reveal>
      </section>

      {/* GALLERY */}
      <section style={{ padding: "90px 6%" }}>
        <Reveal className="sec-head">
          <h2>Gallery</h2>
          <p>Take a closer look at WRL Staycation.</p>
        </Reveal>
        <div className="gallery-grid">
          {photos.slice(0, 6).map((p, k) => (
            <Reveal key={p} variant="zoom" delay={(k % 3) * 110}>
              <div className="photo-tile" onClick={() => setLbIdx(k)}>
                <img src={p} alt="" loading="lazy" />
                <span className="tile-icon"><Icon name="expand" size={18} /></span>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal style={{ textAlign: "center", marginTop: 36 }}>
          <button className="btn-outline-gold" onClick={() => go("About")}>View Full Gallery <Icon name="arrowRight" size={14} /></button>
        </Reveal>
      </section>

      {/* REVIEWS */}
      <section style={{ position: "relative", padding: "20px 6% 90px" }}>
        <LeafBranch size={220} style={{ left: -50, top: 0, transform: "scaleX(-1) rotate(-10deg)" }} />
        <Reveal className="sec-head">
          <h2>Guest Reviews</h2>
          <p><strong style={{ color: "var(--gold)" }}>{airbnb.rating.toFixed(1)} on Airbnb</strong> · <strong style={{ color: "var(--gold)" }}>100% recommend</strong> on Facebook</p>
        </Reveal>
        <ReviewTicker />
        <Reveal style={{ textAlign: "center", marginTop: 30 }}>
          <button className="btn-outline-gold" onClick={() => go("Reviews")}>Read All Reviews <Icon name="arrowRight" size={14} /></button>
        </Reveal>
      </section>

      {/* AVAILABILITY */}
      <section id="availability" style={{ padding: "10px 6% 90px" }}>
        <Reveal className="sec-head">
          <h2>Check Availability</h2>
          <p>Pick your check-in and check-out dates. Striped dates are already booked.</p>
        </Reveal>
        <Reveal><AvailabilityCalendar openBooking={openBooking} /></Reveal>
      </section>

      {/* READY TO BOOK */}
      <section style={{ padding: "0 4%" }}>
        <Reveal variant="zoom" className="book-band">
          <LeafBranch size={240} style={{ right: -30, top: -30 }} />
          <LeafBranch size={200} style={{ left: -30, bottom: -40, transform: "rotate(180deg)" }} />
          <h2><Icon name="calendar" size={28} /> Ready to Book Your Stay?</h2>
          <p>Choose the option that works best for you.</p>
          <div style={{ position: "relative", display: "flex", justifyContent: "center" }}>
            <div className="hero-ctas">
              <a href={airbnb.url} target="_blank" rel="noreferrer" className="btn-ghost-light btn-duo">
                <span className="duo-title"><Icon name="home" size={17} /> Book on Airbnb</span>
                <span className="duo-sub">With Airbnb's protection &amp; benefits</span>
              </a>
              <button className="btn-gold btn-tan btn-duo" onClick={openBooking}>
                <span className="duo-title"><Icon name="calendar" size={16} /> Book Direct &amp; Save</span>
                <span className="duo-sub">No platform service fees</span>
              </button>
            </div>
          </div>
        </Reveal>
      </section>

      {/* FAQ */}
      <section style={{ padding: "90px 6% 100px" }}>
        <Reveal className="sec-head">
          <h2>Frequently Asked Questions</h2>
        </Reveal>
        <Faq />
      </section>

      {lbIdx !== null && <Lightbox index={lbIdx} onClose={() => setLbIdx(null)} onChange={setLbIdx} />}
    </div>
  );
}
