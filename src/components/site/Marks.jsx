// Brand marks, locked 2026-10: every Knord product shares one grammar — a dark rounded
// square, white strokes, and one coloured stroke that turns into a north-east arrow.
// Knord's arrow is orange; each product gets its own colour.

const INK = '#1C1917';
const WHITE = '#FAF9F6';

function Square({ size, label, children }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className="shrink-0"
    >
      <rect width="64" height="64" rx="16" fill={INK} />
      {children}
    </svg>
  );
}

// Knord: a K whose upper arm is the arrow.
export function KnordMark({ size = 32, label }) {
  return (
    <Square size={size} label={label}>
      <rect x="17" y="14" width="7" height="36" rx="3.5" fill={WHITE} />
      <path d="M25 34 L44 50" stroke={WHITE} strokeWidth="7" strokeLinecap="round" />
      <path d="M25 31 L44 14" stroke="#E8771A" strokeWidth="7" strokeLinecap="round" />
      <path d="M33 13.5 H44.5 V25" stroke="#E8771A" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </Square>
  );
}

// Nityavali: the 2026-11 logo (navy N with bars and an orange arrow), from the Nityavali brand files.
// `tone="dark"` = the version drawn for dark backgrounds. Sizes come from public/brand/nityavali.
export function NityavaliMark({ size = 32, label, tone = 'light' }) {
  const file = size <= 32 ? 64 : size <= 96 ? 192 : 512;
  return (
    <img
      src={`/brand/nityavali/nityavali-icon-${tone}-${file}.png`}
      width={size}
      height={size}
      alt={label ?? ''}
      aria-hidden={label ? undefined : true}
      className="shrink-0 object-contain"
      decoding="async"
    />
  );
}

// Placeholder for the next product (its colour is not decided yet).
export function NextProductMark({ size = 32 }) {
  return (
    <Square size={size}>
      <rect x="17" y="14" width="7" height="36" rx="3.5" fill={WHITE} opacity="0.35" />
      <path d="M28 44 L44 20" stroke="#8B6CF0" strokeWidth="7" strokeLinecap="round" />
      <path d="M34 19.5 H44.5 V30" stroke="#8B6CF0" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
    </Square>
  );
}
