import React, { useState } from 'react';
import GlobalStyles from './components/GlobalStyles';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import BookingModal from './components/BookingModal';
<<<<<<< HEAD

import PageHome from './pages/Home';
import PageAbout from './pages/About';
import PageAmenities from './pages/Amenities';
import PageReviews from './pages/Reviews';
import PageContact from './pages/Contact';

export default function App() {
  const [page, setPage] = useState("Home");
  const [bookingOpen, setBookingOpen] = useState(false);

  const openBooking = () => setBookingOpen(true);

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
      <Navbar page={page} setPage={setPage} openBooking={openBooking} />
      <main>{pageMap[page]}</main>
      <Footer setPage={setPage} openBooking={openBooking} />

      {/* Floating Book Button */}
      <button className="btn-gold" onClick={openBooking}
        style={{ position: "fixed", bottom: 28, right: 28, zIndex: 90, boxShadow: "0 6px 24px rgba(184,149,106,.4)", fontSize: 11, letterSpacing: 2, padding: "13px 22px", transition: "all .3s" }}
        onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 10px 32px rgba(184,149,106,.5)"; }}
        onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 6px 24px rgba(184,149,106,.4)"; }}>
        Book Now
      </button>

      {bookingOpen && <BookingModal onClose={() => setBookingOpen(false)} />}
    </>
  );
}
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
=======
>>>>>>> ccf38d8 (Update UI, assets, and restructure components)

import PageHome from './pages/Home';
import PageAbout from './pages/About';
import PageAmenities from './pages/Amenities';
import PageReviews from './pages/Reviews';
import PageContact from './pages/Contact';

export default function App() {
  const [page, setPage] = useState("Home");
  const [bookingOpen, setBookingOpen] = useState(false);

  const openBooking = () => setBookingOpen(true);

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
      <Navbar page={page} setPage={setPage} openBooking={openBooking} />
      <main>{pageMap[page]}</main>
      <Footer setPage={setPage} openBooking={openBooking} />

      {/* Floating Book Button */}
      <button className="btn-gold" onClick={openBooking}
        style={{ position: "fixed", bottom: 28, right: 28, zIndex: 90, boxShadow: "0 6px 24px rgba(184,149,106,.4)", fontSize: 11, letterSpacing: 2, padding: "13px 22px", transition: "all .3s" }}
        onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 10px 32px rgba(184,149,106,.5)"; }}
        onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "0 6px 24px rgba(184,149,106,.4)"; }}>
        Book Now
      </button>

      {bookingOpen && <BookingModal onClose={() => setBookingOpen(false)} />}
    </>
  );
}
