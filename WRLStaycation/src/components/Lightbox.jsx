import React, { useEffect } from 'react';
import { photos } from '../data';

export default function Lightbox({ index, onClose, onChange }) {
  useEffect(() => {
    const fn = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onChange((index - 1 + photos.length) % photos.length);
      if (e.key === "ArrowRight") onChange((index + 1) % photos.length);
    };
    window.addEventListener("keydown", fn);
    return () => window.removeEventListener("keydown", fn);
  }, [index, onClose, onChange]);

  return (
    <div className="gallery-lb" onClick={onClose}>
      <button className="lb-nav" style={{ left: 16 }} onClick={e => { e.stopPropagation(); onChange((index - 1 + photos.length) % photos.length); }}>‹</button>
      <img src={photos[index]} alt="" style={{ maxHeight: "85vh", maxWidth: "88vw", objectFit: "contain" }} onClick={e => e.stopPropagation()} />
      <button className="lb-nav" style={{ right: 16 }} onClick={e => { e.stopPropagation(); onChange((index + 1) % photos.length); }}>›</button>
      <button onClick={onClose} style={{ position: "absolute", top: 20, right: 20, background: "none", border: "1px solid rgba(255,255,255,.3)", color: "#fff", width: 40, height: 40, fontSize: 20 }}>×</button>
      <div style={{ position: "absolute", bottom: 20, fontFamily: "'Jost',sans-serif", fontSize: 12, color: "rgba(255,255,255,.45)", letterSpacing: 2 }}>{index + 1} / {photos.length}</div>
    </div>
  );
}
