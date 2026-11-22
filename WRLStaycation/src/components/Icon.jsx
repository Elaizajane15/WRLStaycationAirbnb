
// Minimal line-icon set (24x24, stroke based). No emoji anywhere in the UI.
const paths = {
  bed: <><path d="M2 18v-7a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v7" /><path d="M2 14h20" /><path d="M2 18v2M22 18v2" /><path d="M6 9V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3" /><path d="M12 9V6a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v3" /></>,
  sofa: <><path d="M4 11V8a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v3" /><path d="M2 13a2 2 0 0 1 4 0v2h12v-2a2 2 0 0 1 4 0v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2z" /><path d="M5 19v2M19 19v2" /></>,
  snowflake: <><path d="M12 2v20M4.9 7l14.2 10M4.9 17L19.1 7" /><path d="M9 4l3 2 3-2M9 20l3-2 3 2" /></>,
  tv: <><rect x="2" y="6" width="20" height="13" rx="2" /><path d="M8 2l4 4 4-4" /><path d="M8 22h8" /></>,
  wifi: <><path d="M2 8.8a15 15 0 0 1 20 0" /><path d="M5 12.6a10 10 0 0 1 14 0" /><path d="M8.5 16.3a5 5 0 0 1 7 0" /><circle cx="12" cy="20" r=".8" fill="currentColor" /></>,
  flame: <><path d="M12 22c4 0 7-2.7 7-6.8 0-3.5-2.4-6-4-7.7-.4 1.9-1.4 3-2.6 3.5.3-3.2-1.3-6.3-3.9-8 .2 3-1.4 5-3 6.9A8 8 0 0 0 5 15.2C5 19.3 8 22 12 22z" /></>,
  pot: <><path d="M4 10h16v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" /><path d="M2 10h20" /><path d="M9 6c0-1.5 1-1.5 1-3M14 6c0-1.5 1-1.5 1-3" /></>,
  fridge: <><rect x="5" y="2" width="14" height="20" rx="2" /><path d="M5 10h14" /><path d="M9 5v2M9 13v3" /></>,
  kettle: <><path d="M17 8H7l-2 11a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2z" /><path d="M9 8V6a3 3 0 0 1 6 0v2" /><path d="M18 11h1.5a2 2 0 0 1 0 4H18.6" /></>,
  utensils: <><path d="M4 2v7a3 3 0 0 0 6 0V2" /><path d="M7 2v20" /><path d="M20 15V2a5 5 0 0 0-5 5v6h5" /><path d="M20 15v7" /></>,
  shower: <><path d="M4 22V6a4 4 0 0 1 8 0" /><path d="M8 8h8a4 4 0 0 0-8 0z" /><path d="M10 13v1M14 13v1M12 16v1M10 19v1M14 19v1" /></>,
  towel: <><path d="M6 3h12v15a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3z" /><path d="M6 8h12" /><path d="M10 13h4" /></>,
  pool: <><path d="M2 18c1.7 0 1.7-1 3.3-1s1.7 1 3.4 1 1.6-1 3.3-1 1.7 1 3.3 1 1.7-1 3.4-1 1.6 1 2.3 1" /><path d="M2 22c1.7 0 1.7-1 3.3-1s1.7 1 3.4 1 1.6-1 3.3-1 1.7 1 3.3 1 1.7-1 3.4-1 1.6 1 2.3 1" /><path d="M8 14V5a2 2 0 0 1 4 0" /><path d="M16 14V5a2 2 0 0 1 4 0" /><path d="M8 8h8M8 11.5h8" /></>,
  dumbbell: <><path d="M6.5 6.5v11M17.5 6.5v11M6.5 12h11" /><path d="M3 9v6M21 9v6" /><path d="M3 9h3.5M3 15h3.5M17.5 9H21M17.5 15H21" /></>,
  child: <><circle cx="12" cy="4.5" r="2.5" /><path d="M12 7v7" /><path d="M7 10l5-1 5 1" /><path d="M9 21l3-7 3 7" /></>,
  parking: <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M9 17V7h4a3 3 0 0 1 0 6H9" /></>,
  building: <><rect x="4" y="2" width="16" height="20" rx="1" /><path d="M9 22v-4h6v4" /><path d="M8 6h.01M12 6h.01M16 6h.01M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01" strokeWidth="2.4" /></>,
  plane: <><path d="M17.8 19.2L16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" /></>,
  coffee: <><path d="M17 8h1a4 4 0 0 1 0 8h-1" /><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4z" /><path d="M7 2v2M11 2v2M15 2v2" /></>,
  cart: <><circle cx="9" cy="20" r="1.5" /><circle cx="18" cy="20" r="1.5" /><path d="M2 3h3l2.7 12.4a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 2-1.5L21 8H6" /></>,
  hospital: <><rect x="3" y="3" width="18" height="18" rx="3" /><path d="M12 8v8M8 12h8" /></>,
  store: <><path d="M3 9l1.5-5h15L21 9" /><path d="M3 9a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0" /><path d="M5 12v9h14v-9" /><path d="M10 21v-5h4v5" /></>,
  bridge: <><path d="M2 16h20" /><path d="M6 16V6M18 16V6" /><path d="M6 7c2 4 4 6 6 6s4-2 6-6" /><path d="M2 20h20" /><path d="M10 16v-3M14 16v-3" /></>,
  phone: <><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" /></>,
  pin: <><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z" /><circle cx="12" cy="10" r="3" /></>,
  clock: <><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></>,
  clockOut: <><circle cx="12" cy="12" r="10" /><path d="M12 6v6l-3 3" /></>,
  id: <><rect x="2" y="5" width="20" height="14" rx="2" /><circle cx="8" cy="12" r="2" /><path d="M5 16a3 3 0 0 1 6 0" /><path d="M14 10h5M14 14h3" /></>,
  wallet: <><path d="M20 7V5a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3v2a1 1 0 0 1-1 1H5a2 2 0 0 1-2-2V6" /></>,
  card: <><rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20M6 15h4" /></>,
  mail: <><rect x="2" y="4" width="20" height="16" rx="2" /><path d="M22 6l-10 7L2 6" /></>,
  check: <><path d="M20 6L9 17l-5-5" /></>,
  close: <><path d="M18 6L6 18M6 6l12 12" /></>,
  chevronLeft: <><path d="M15 18l-6-6 6-6" /></>,
  chevronRight: <><path d="M9 18l6-6-6-6" /></>,
  arrowRight: <><path d="M5 12h14M13 6l6 6-6 6" /></>,
  arrowDown: <><path d="M12 5v14M6 13l6 6 6-6" /></>,
  volume: <><path d="M11 5L6 9H2v6h4l5 4z" /><path d="M15.5 8.5a5 5 0 0 1 0 7M19 5a10 10 0 0 1 0 14" /></>,
  mute: <><path d="M11 5L6 9H2v6h4l5 4z" /><path d="M22 9l-6 6M16 9l6 6" /></>,
  expand: <><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" /></>,
  quote: <><path d="M3 21c3 0 7-1 7-8V5H3v7h4c0 3-1.5 5-4 5z" /><path d="M14 21c3 0 7-1 7-8V5h-7v7h4c0 3-1.5 5-4 5z" /></>,
  sparkle: <><path d="M12 3l1.9 5.8L20 10.5l-6.1 1.7L12 18l-1.9-5.8L4 10.5l6.1-1.7z" /></>,
  lock: <><rect x="4" y="11" width="16" height="11" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /><circle cx="12" cy="16" r="1.2" /></>,
  key: <><circle cx="7.5" cy="15.5" r="4.5" /><path d="M10.7 12.3L21 2" /><path d="M16 7l3 3M18.5 4.5l2 2" /></>,
  balcony: <><path d="M3 12h18" /><path d="M4 12v9M8 12v9M12 12v9M16 12v9M20 12v9" /><path d="M3 21h18" /><path d="M7 12V5a5 5 0 0 1 10 0v7" /></>,
  noSmoking: <><circle cx="12" cy="12" r="10" /><path d="M4.9 4.9l14.2 14.2" /><path d="M7 13h7M17 13h0.01" /></>,
  calendar: <><rect x="3" y="4.5" width="18" height="16.5" rx="1.5" /><path d="M3 9.5h18M8 2.5v4M16 2.5v4" /></>,
  chevronDown: <><path d="M6 9l6 6 6-6" /></>,
  foam: <><rect x="2" y="13" width="20" height="5" rx="1.5" /><rect x="3.5" y="8" width="17" height="5" rx="1.5" /><path d="M4 18v2M20 18v2" /></>,
  home: <><path d="M3 10.5L12 3l9 7.5" /><path d="M5 9v11a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9" /></>,
  heart: <><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z" /></>,
  plus: <><path d="M12 5v14M5 12h14" /></>,
  users: <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" /></>,
};

export default function Icon({ name, size = 22, stroke = 1.5, className = '', style }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={stroke}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      style={style}
      aria-hidden="true"
    >
      {paths[name]}
    </svg>
  );
}

export function Stars({ count = 5, size = 14, className = '' }) {
  return (
    <span className={`stars ${className}`} aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} width={size} height={size} viewBox="0 0 24 24" fill="currentColor" style={{ '--i': i }} aria-hidden="true">
          <path d="M12 2l3.1 6.3 6.9 1-5 4.9 1.2 6.8L12 17.8 5.8 21l1.2-6.8-5-4.9 6.9-1z" />
        </svg>
      ))}
    </span>
  );
}
