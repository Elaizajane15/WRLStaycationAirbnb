import { airbnb } from '../data';

// Laurel branch, mirrored for the right side.
function Laurel({ flip, size }) {
  return (
    <svg width={size * 0.55} height={size} viewBox="0 0 22 40" fill="currentColor" aria-hidden="true"
      style={{ transform: flip ? 'scaleX(-1)' : 'none', flexShrink: 0 }} className="laurel">
      <path d="M17 38C8 33 4 25 4.5 15 5 9 7.5 4.5 11 1.5" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <ellipse cx="13" cy="5" rx="1.8" ry="4" transform="rotate(35 13 5)" />
      <ellipse cx="3.5" cy="9" rx="1.8" ry="4" transform="rotate(-25 3.5 9)" />
      <ellipse cx="10" cy="12" rx="1.8" ry="4.2" transform="rotate(55 10 12)" />
      <ellipse cx="2" cy="17" rx="1.8" ry="4.2" transform="rotate(-10 2 17)" />
      <ellipse cx="9.5" cy="20" rx="1.8" ry="4.4" transform="rotate(65 9.5 20)" />
      <ellipse cx="3.5" cy="26" rx="1.8" ry="4.4" transform="rotate(15 3.5 26)" />
      <ellipse cx="12" cy="28" rx="1.8" ry="4.4" transform="rotate(75 12 28)" />
      <ellipse cx="8" cy="33.5" rx="1.8" ry="4.2" transform="rotate(40 8 33.5)" />
    </svg>
  );
}

// "Guest favorite" award, styled for the site. variant: light (on dark photos) | dark (on cream)
export default function GuestFavorite({ variant = 'dark', size = 44, showRating = true, className = '', style }) {
  const color = variant === 'light' ? '#fff' : 'var(--ink)';
  return (
    <a href={airbnb.url} target="_blank" rel="noreferrer" className={`guest-fav ${className}`} style={{ color, ...style }}
      aria-label={`Guest favorite on Airbnb, rated ${airbnb.rating.toFixed(1)} from ${airbnb.reviewCount} reviews`}>
      <Laurel size={size} />
      <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', lineHeight: 1.1 }}>
        <span className="serif" style={{ fontSize: size * 0.48, fontWeight: 500 }}>Guest favorite</span>
        <span style={{ fontSize: 10, letterSpacing: 2, textTransform: 'uppercase', opacity: .75, marginTop: 4 }}>
          {showRating ? `${airbnb.rating.toFixed(1)} · ${airbnb.reviewCount} reviews on Airbnb` : 'on Airbnb'}
        </span>
      </span>
      <Laurel size={size} flip />
    </a>
  );
}
