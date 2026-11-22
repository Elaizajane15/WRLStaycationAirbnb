import { useEffect } from 'react';
import { photos } from '../data';
import Icon from './Icon';

export default function Lightbox({ index, onClose, onChange }) {
  const prev = () => onChange((index - 1 + photos.length) % photos.length);
  const next = () => onChange((index + 1) % photos.length);

  useEffect(() => {
    const fn = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onChange((index - 1 + photos.length) % photos.length);
      if (e.key === "ArrowRight") onChange((index + 1) % photos.length);
    };
    window.addEventListener("keydown", fn);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", fn); document.body.style.overflow = ""; };
  }, [index, onClose, onChange]);

  return (
    <div className="gallery-lb" onClick={onClose}>
      <button className="lb-nav" style={{ left: 16 }} aria-label="Previous photo" onClick={e => { e.stopPropagation(); prev(); }}>
        <Icon name="chevronLeft" size={22} />
      </button>
      <img key={index} className="lb-img" src={photos[index]} alt="" style={{ maxHeight: "76vh", maxWidth: "84vw", objectFit: "contain" }} onClick={e => e.stopPropagation()} />
      <button className="lb-nav" style={{ right: 16 }} aria-label="Next photo" onClick={e => { e.stopPropagation(); next(); }}>
        <Icon name="chevronRight" size={22} />
      </button>
      <button className="icon-btn lb-close" aria-label="Close" onClick={onClose}>
        <Icon name="close" size={20} />
      </button>
      <div style={{ position: "absolute", top: 30, left: 24, fontSize: 12, color: "rgba(255,255,255,.55)", letterSpacing: 3 }}>
        {String(index + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
      </div>
      <div className="lb-thumbs" onClick={e => e.stopPropagation()}>
        {photos.map((p, i) => (
          <button key={i} className={i === index ? "active" : ""} onClick={() => onChange(i)} aria-label={`Photo ${i + 1}`}>
            <img src={p} alt="" />
          </button>
        ))}
      </div>
    </div>
  );
}
