// Arch-and-house line mark used next to the wordmark.
export function BrandMark({ size = 36 }) {
  return (
    <svg className="brand-mark" width={size} height={size} viewBox="0 0 40 40" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8 36V18a12 12 0 0 1 24 0v18" />
      <path d="M13 36V19a7 7 0 0 1 14 0v17" />
      <path d="M20 36V24M20 24c-2.5-2-2.5-5 0-7 2.5 2 2.5 5 0 7z" />
      <path d="M5 36h30" />
    </svg>
  );
}

// Soft leafy branch for corners of sections.
export function LeafBranch({ size = 220, style, className = '' }) {
  return (
    <svg className={`leaf-deco ${className}`} width={size} height={size} viewBox="0 0 100 100" fill="currentColor" aria-hidden="true" style={style}>
      <path d="M8 96C30 72 48 50 92 6" fill="none" stroke="currentColor" strokeWidth="1.2" />
      <ellipse cx="26" cy="68" rx="5" ry="13" transform="rotate(-50 26 68)" />
      <ellipse cx="38" cy="82" rx="5" ry="12" transform="rotate(40 38 82)" />
      <ellipse cx="44" cy="46" rx="5" ry="14" transform="rotate(-55 44 46)" />
      <ellipse cx="58" cy="60" rx="5" ry="13" transform="rotate(35 58 60)" />
      <ellipse cx="62" cy="28" rx="4.5" ry="13" transform="rotate(-50 62 28)" />
      <ellipse cx="76" cy="40" rx="4.5" ry="12" transform="rotate(40 76 40)" />
      <ellipse cx="84" cy="14" rx="4" ry="10" transform="rotate(-35 84 14)" />
    </svg>
  );
}
