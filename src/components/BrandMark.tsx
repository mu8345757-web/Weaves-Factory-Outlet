interface BrandMarkProps {
  variant?: 'light' | 'dark';
  compact?: boolean;
}

/**
 * Woven geometric gold "W" logo emblem with stacked WEAVES / FACTORY OUTLET wordmark.
 */
export function BrandMark({ variant = 'light', compact = false }: BrandMarkProps) {
  const isDark = variant === 'dark';

  return (
    <div
      className={`inline-flex ${
        isDark ? 'flex-col items-center gap-1.5' : 'flex-row items-center gap-2.5'
      } select-none`}
    >
      <svg
        viewBox="0 0 88 52"
        className={compact ? 'h-9 w-auto' : isDark ? 'h-10 w-auto' : 'h-11 w-auto'}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="weavesGoldA" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f5d477" />
            <stop offset="55%" stopColor="#e2b243" />
            <stop offset="100%" stopColor="#bd8d29" />
          </linearGradient>
          <linearGradient id="weavesGoldB" x1="1" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fae299" />
            <stop offset="100%" stopColor="#c99832" />
          </linearGradient>
        </defs>
        {/* Outer left woven arm */}
        <path d="M2 6 L14 6 L31 46 L21 46 Z" fill="url(#weavesGoldA)" />
        {/* Inner left crossed arm */}
        <path d="M21 46 L39 10 L47 10 L29 46 Z" fill="url(#weavesGoldB)" />
        {/* Inner right crossed arm */}
        <path d="M40 10 L49 10 L66 46 L56 46 Z" fill="url(#weavesGoldA)" />
        {/* Outer right woven arm */}
        <path d="M56 46 L74 6 L86 6 L66 46 Z" fill="url(#weavesGoldB)" />
        {/* Crisp woven highlight ribbons */}
        <path
          d="M19 6 L29 6 L43 34 L38 43 Z"
          fill="#f2cc6c"
          opacity="0.9"
        />
        <path
          d="M60 6 L69 6 L55 34 L50 24 Z"
          fill="#f5d780"
          opacity="0.88"
        />
      </svg>

      <div className={`flex flex-col leading-none ${isDark ? 'items-center' : 'items-start'}`}>
        <span
          className={`font-display font-bold tracking-[0.06em] ${
            compact ? 'text-[22px]' : isDark ? 'text-[26px]' : 'text-[28px]'
          } ${isDark ? 'text-[#e6b84c]' : 'text-[#0d1b31]'}`}
        >
          WEAVES
        </span>
        <span
          className={`mt-1 text-[10px] font-semibold tracking-[0.26em] ${
            isDark ? 'text-white' : 'text-[#0d1b31]'
          }`}
        >
          FACTORY OUTLET
        </span>
      </div>
    </div>
  );
}

export function FacebookGlyph({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M13.5 22v-8.4h2.8l.4-3.3h-3.2V8.2c0-.95.27-1.6 1.65-1.6h1.75V3.65c-.3-.04-1.35-.13-2.55-.13-2.52 0-4.25 1.54-4.25 4.37v2.4H7.3v3.3h2.8V22h3.4z" />
    </svg>
  );
}

export function InstagramGlyph({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function TikTokGlyph({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.29 0 .58.04.86.12V9.4a6.33 6.33 0 0 0-.86-.06A6.34 6.34 0 0 0 3.14 15.7a6.34 6.34 0 0 0 10.82 4.48 6.27 6.27 0 0 0 1.86-4.48V8.76a8.26 8.26 0 0 0 4.8 1.54V6.86a4.85 4.85 0 0 1-1.03-.17z" />
    </svg>
  );
}

export function YouTubeGlyph({ className = 'w-4 h-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M21.58 7.19a2.75 2.75 0 0 0-1.94-1.95C17.93 4.78 12 4.78 12 4.78s-5.93 0-7.64.46a2.75 2.75 0 0 0-1.94 1.95A28.8 28.8 0 0 0 2 12a28.8 28.8 0 0 0 .42 4.81 2.75 2.75 0 0 0 1.94 1.95c1.71.46 7.64.46 7.64.46s5.93 0 7.64-.46a2.75 2.75 0 0 0 1.94-1.95A28.8 28.8 0 0 0 22 12a28.8 28.8 0 0 0-.42-4.81zM10 15.1V8.9l5.2 3.1-5.2 3.1z" />
    </svg>
  );
}

export function DeliveryTruckGraphic({ className = 'w-20 h-14' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 76" fill="none" className={className} aria-hidden="true">
      {/* Speed motion lines */}
      <rect x="4" y="18" width="22" height="4.5" rx="2.25" fill="#ffffff" opacity="0.95" />
      <rect x="12" y="29" width="18" height="4.5" rx="2.25" fill="#ffffff" opacity="0.95" />
      <rect x="6" y="40" width="22" height="4.5" rx="2.25" fill="#ffffff" opacity="0.95" />
      <rect x="16" y="51" width="14" height="4" rx="2" fill="#ffffff" opacity="0.85" />
      {/* Cargo container */}
      <path
        d="M36 14h46c2.2 0 4 1.8 4 4v36H34V18c0-2.2.9-4 2-4z"
        fill="#ffffff"
      />
      {/* Subtle panel seam */}
      <path d="M36 47h50v7H34v-7z" fill="#e5ebf3" />
      {/* Cab */}
      <path
        d="M89 24h13.5c2 0 3.7 1.1 4.5 2.9l6.5 13.8c.3.7.5 1.5.5 2.3V54H89V24z"
        fill="#ffffff"
      />
      {/* Cab window */}
      <path d="M93 29h8.8l4.4 9.5H93V29z" fill="#0d1b31" />
      {/* Wheels */}
      <circle cx="52" cy="56" r="10.5" fill="#0d1b31" />
      <circle cx="52" cy="56" r="7.5" fill="#ffffff" />
      <circle cx="52" cy="56" r="3.4" fill="#0d1b31" />
      <circle cx="99" cy="56" r="10.5" fill="#0d1b31" />
      <circle cx="99" cy="56" r="7.5" fill="#ffffff" />
      <circle cx="99" cy="56" r="3.4" fill="#0d1b31" />
      {/* Bumper highlight */}
      <rect x="109" y="47" width="6" height="4" rx="1.5" fill="#e6b84c" />
    </svg>
  );
}
