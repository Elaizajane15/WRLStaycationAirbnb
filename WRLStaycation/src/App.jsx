import { useEffect, useState } from 'react';
import GlobalStyles from './components/GlobalStyles';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
import Icon from './components/Icon';
import ScrollEffects from './components/ScrollEffects';

import PageHome from './pages/Home';
import PageAbout from './pages/About';
import PageAmenities from './pages/Amenities';
import PageReviews from './pages/Reviews';
import PageContact from './pages/Contact';

export default function App() {
  const [page, setPage] = useState("Home");
  const [bookingOpen, setBookingOpen] = useState(false);
  const [prefill, setPrefill] = useState(null);
  const [footerVisible, setFooterVisible] = useState(false);

  // Hide the floating button while the footer (which has its own Book Now) is on screen.
  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer || !("IntersectionObserver" in window)) return;
    const io = new IntersectionObserver(([e]) => setFooterVisible(e.isIntersecting));
    io.observe(footer);
    return () => io.disconnect();
  }, []);

  // Also hide it while the home hero (which has its own booking buttons) is on screen,
  // so it never sits on top of them on phones.
  const [heroVisible, setHeroVisible] = useState(false);
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;
    let io;
    const raf = requestAnimationFrame(() => {
      const ctas = document.querySelector(".hero-card .hero-ctas");
      if (!ctas) { setHeroVisible(false); return; }
      io = new IntersectionObserver(([e]) => setHeroVisible(e.isIntersecting));
      io.observe(ctas);
    });
    return () => { cancelAnimationFrame(raf); if (io) io.disconnect(); };
  }, [page]);
  const hideFloat = footerVisible || heroVisible;

  // Accepts optional { checkin, checkout, guests } from the booking bar.
  // (When used directly as onClick it receives a click event, which is ignored.)
  const openBooking = (values) => {
    setPrefill(values && "checkin" in values ? values : null);
    setBookingOpen(true);
  };

  const pageMap = {
    Home: <PageHome setPage={setPage} openBooking={openBooking} />,
    About: <PageAbout openBooking={openBooking} />,
    Amenities: <PageAmenities openBooking={openBooking} />,
    Reviews: <PageReviews openBooking={openBooking} />,
    Contact: <PageContact openBooking={openBooking} />,
  };

  return (
    <>
      <GlobalStyles />
      <ScrollEffects page={page} />
      <Navbar page={page} setPage={setPage} openBooking={openBooking} />
      <main key={page} className="page-enter">{pageMap[page]}</main>
      <Footer setPage={setPage} openBooking={openBooking} />

      <button className={`btn-gold float-book${hideFloat ? " is-hidden" : ""}`} onClick={openBooking} aria-hidden={hideFloat} tabIndex={hideFloat ? -1 : 0}>
        <span className="pulse" />
        Book Now <Icon name="arrowRight" size={14} />
      </button>

      {bookingOpen && <BookingModal prefill={prefill} onClose={() => setBookingOpen(false)} />}
    </>
  );
}
