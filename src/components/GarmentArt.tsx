import { GarmentKind } from '../types';

interface GarmentArtProps {
  kind: GarmentKind;
  color?: string;
  className?: string;
}

function shadeHex(hex: string, amount: number): string {
  const clean = hex.replace('#', '');
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  const num = parseInt(full, 16);
  const r = Math.max(0, Math.min(255, ((num >> 16) & 255) + amount));
  const g = Math.max(0, Math.min(255, ((num >> 8) & 255) + amount));
  const b = Math.max(0, Math.min(255, (num & 255) + amount));
  return `rgb(${r}, ${g}, ${b})`;
}

/**
 * Clean studio-lit vector garment illustrations used inside the 6 category tiles
 * and secondary catalog items for razor-sharp rendering at any display density.
 */
export function GarmentArt({ kind, color = '#172744', className = 'w-full h-full' }: GarmentArtProps) {
  const uid = `${kind}-${color.replace('#', '')}`;
  const base = color;
  const light = shadeHex(color, 26);
  const dark = shadeHex(color, -26);
  const deep = shadeHex(color, -44);

  if (kind === 'shirt') {
    return (
      <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
        <defs>
          <linearGradient id={`body-${uid}`} x1="0" y1="0" x2="1" y2="0.15">
            <stop offset="0%" stopColor={dark} />
            <stop offset="28%" stopColor={base} />
            <stop offset="52%" stopColor={light} />
            <stop offset="78%" stopColor={base} />
            <stop offset="100%" stopColor={dark} />
          </linearGradient>
          <linearGradient id={`collar-${uid}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={deep} />
            <stop offset="100%" stopColor={dark} />
          </linearGradient>
          <filter id={`sh-${uid}`} x="-20%" y="-10%" width="140%" height="140%">
            <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#0d1b31" floodOpacity="0.16" />
          </filter>
        </defs>
        <g filter={`url(#sh-${uid})`}>
          {/* Sleeves */}
          <path d="M35 20 L18 30 L12 86 L24 89 L32 45 Z" fill={`url(#body-${uid})`} />
          <path d="M85 20 L102 30 L108 86 L96 89 L88 45 Z" fill={`url(#body-${uid})`} />
          {/* Cuffs */}
          <path d="M12 86 L24 89 L23 94 L11 91 Z" fill={deep} />
          <path d="M108 86 L96 89 L97 94 L109 91 Z" fill={deep} />
          {/* Torso */}
          <path
            d="M35 20 L46 13 L74 13 L85 20 L88 45 L84 102 C72 106 48 106 36 102 L32 45 Z"
            fill={`url(#body-${uid})`}
          />
          {/* Subtle vertical drape shadows */}
          <path d="M40 42 C41 64 40 86 38 100" stroke={deep} strokeOpacity="0.3" strokeWidth="2.5" fill="none" />
          <path d="M80 42 C79 64 80 86 82 100" stroke={deep} strokeOpacity="0.3" strokeWidth="2.5" fill="none" />
          {/* Inner collar neck */}
          <path d="M47 13 C52 24 68 24 73 13 Z" fill={`url(#collar-${uid})`} />
          {/* Placket */}
          <rect x="57.5" y="21" width="5" height="82" fill={light} fillOpacity="0.18" />
          <line x1="57.5" y1="22" x2="57.5" y2="103" stroke={deep} strokeOpacity="0.45" strokeWidth="0.8" />
          <line x1="62.5" y1="22" x2="62.5" y2="103" stroke={deep} strokeOpacity="0.45" strokeWidth="0.8" />
          {/* Collar flaps */}
          <path d="M46 13 L60 22 L50 31 L42 20 Z" fill={light} />
          <path d="M74 13 L60 22 L70 31 L78 20 Z" fill={light} />
          {/* Chest pocket */}
          <path d="M68 42 h12 v11 l-6 3 l-6 -3 z" fill={dark} fillOpacity="0.28" stroke={deep} strokeOpacity="0.45" strokeWidth="0.7" />
          {/* Buttons */}
          {[28, 39, 50, 61, 72, 83, 94].map((y) => (
            <circle key={y} cx="60" cy={y} r="1.25" fill="#d9e0ea" />
          ))}
        </g>
      </svg>
    );
  }

  if (kind === 'polo') {
    return (
      <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
        <defs>
          <linearGradient id={`body-${uid}`} x1="0" y1="0" x2="1" y2="0.15">
            <stop offset="0%" stopColor={dark} />
            <stop offset="30%" stopColor={base} />
            <stop offset="52%" stopColor={light} />
            <stop offset="78%" stopColor={base} />
            <stop offset="100%" stopColor={dark} />
          </linearGradient>
          <filter id={`sh-${uid}`} x="-20%" y="-10%" width="140%" height="140%">
            <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#0d1b31" floodOpacity="0.16" />
          </filter>
        </defs>
        <g filter={`url(#sh-${uid})`}>
          {/* Short sleeves */}
          <path d="M35 20 L13 38 L24 54 L36 44 Z" fill={`url(#body-${uid})`} />
          <path d="M85 20 L107 38 L96 54 L84 44 Z" fill={`url(#body-${uid})`} />
          {/* Ribbed sleeve trim */}
          <path d="M13 38 L24 54 L26.5 52 L15.5 36 Z" fill={deep} />
          <path d="M107 38 L96 54 L93.5 52 L104.5 36 Z" fill={deep} />
          {/* Body */}
          <path
            d="M35 20 L46 14 L74 14 L85 20 L84 99 C72 102 48 102 36 99 Z"
            fill={`url(#body-${uid})`}
          />
          {/* Inner neck */}
          <path d="M47 14 C52 27 68 27 73 14 Z" fill={deep} />
          {/* Placket */}
          <rect x="57" y="21" width="6" height="26" rx="0.8" fill={light} fillOpacity="0.22" stroke={deep} strokeOpacity="0.4" strokeWidth="0.7" />
          {/* Collar */}
          <path d="M46 14 L60 22 L49 32 L39 20 Z" fill={light} />
          <path d="M74 14 L60 22 L71 32 L81 20 Z" fill={light} />
          {/* Two polo buttons */}
          <circle cx="60" cy="29" r="1.4" fill="#d9e0ea" />
          <circle cx="60" cy="39" r="1.4" fill="#d9e0ea" />
          {/* Small subtle emblem */}
          <circle cx="72" cy="43" r="2.2" fill="#e6b84c" opacity="0.85" />
          {/* Side slits */}
          <path d="M36 93 h4 v6 h-4 z M80 93 h4 v6 h-4 z" fill={deep} fillOpacity="0.5" />
        </g>
      </svg>
    );
  }

  if (kind === 'tracksuit') {
    return (
      <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
        <defs>
          <linearGradient id={`ts-${uid}`} x1="0" y1="0" x2="1" y2="0.15">
            <stop offset="0%" stopColor={dark} />
            <stop offset="28%" stopColor={base} />
            <stop offset="52%" stopColor={light} />
            <stop offset="78%" stopColor={base} />
            <stop offset="100%" stopColor={dark} />
          </linearGradient>
          <filter id={`sh-${uid}`} x="-20%" y="-10%" width="140%" height="140%">
            <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#0d1b31" floodOpacity="0.16" />
          </filter>
        </defs>
        <g filter={`url(#sh-${uid})`}>
          {/* Sweatshirt top */}
          <path d="M24 18 L10 28 L8 56 L16 58 L23 34 Z" fill={`url(#ts-${uid})`} />
          <path d="M56 18 L70 28 L72 56 L64 58 L57 34 Z" fill={`url(#ts-${uid})`} />
          <path d="M24 18 L33 13 C37 20 43 20 47 13 L56 18 L57 59 L23 59 Z" fill={`url(#ts-${uid})`} />
          {/* Crew neck rib */}
          <path d="M32 13 C37 22 43 22 48 13" fill="none" stroke={deep} strokeWidth="3.2" strokeLinecap="round" />
          {/* Sweatshirt hem rib */}
          <rect x="23" y="55" width="34" height="5" rx="1" fill={deep} />
          {/* Sleeve cuffs */}
          <rect x="7.5" y="55" width="9" height="4" rx="1" fill={deep} transform="rotate(14 12 57)" />
          <rect x="63.5" y="55" width="9" height="4" rx="1" fill={deep} transform="rotate(-14 68 57)" />
          {/* Matching jogger trousers slightly offset right */}
          <path d="M62 46 L100 46 L103 68 L98 109 L85 109 L81 74 L77 109 L64 109 L59 68 Z" fill={`url(#ts-${uid})`} />
          {/* Jogger elastic waist */}
          <rect x="61.5" y="46" width="39" height="6" rx="1.2" fill={deep} />
          {/* Drawstring */}
          <path d="M79 51 L78 63 M83 51 L84 63" stroke="#f8fafc" strokeWidth="1.4" strokeLinecap="round" />
          {/* Jogger ankle cuffs */}
          <rect x="64" y="106" width="13" height="4" rx="1" fill={deep} />
          <rect x="85" y="106" width="13" height="4" rx="1" fill={deep} />
        </g>
      </svg>
    );
  }

  if (kind === 'tshirt') {
    return (
      <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
        <defs>
          <linearGradient id={`body-${uid}`} x1="0" y1="0" x2="1" y2="0.15">
            <stop offset="0%" stopColor={dark} />
            <stop offset="30%" stopColor={base} />
            <stop offset="52%" stopColor={light} />
            <stop offset="76%" stopColor={base} />
            <stop offset="100%" stopColor={dark} />
          </linearGradient>
          <filter id={`sh-${uid}`} x="-20%" y="-10%" width="140%" height="140%">
            <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#0d1b31" floodOpacity="0.16" />
          </filter>
        </defs>
        <g filter={`url(#sh-${uid})`}>
          {/* Short sleeves */}
          <path d="M34 20 L10 38 L22 55 L35 45 Z" fill={`url(#body-${uid})`} />
          <path d="M86 20 L110 38 L98 55 L85 45 Z" fill={`url(#body-${uid})`} />
          {/* Main tee */}
          <path
            d="M34 20 L46 14 C52 24 68 24 74 14 L86 20 L85 101 L35 101 Z"
            fill={`url(#body-${uid})`}
          />
          {/* Crew neck rib */}
          <path
            d="M45 14 C52 28 68 28 75 14"
            fill="none"
            stroke={deep}
            strokeWidth="4.2"
            strokeLinecap="round"
          />
          <path
            d="M46 14 C52 24 68 24 74 14 Z"
            fill={deep}
          />
          {/* Soft fabric contour */}
          <path d="M41 44 C43 66 42 84 40 99" stroke={light} strokeOpacity="0.14" strokeWidth="3" fill="none" />
          <path d="M79 44 C77 66 78 84 80 99" stroke={deep} strokeOpacity="0.32" strokeWidth="2.5" fill="none" />
        </g>
      </svg>
    );
  }

  if (kind === 'jacket') {
    return (
      <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
        <defs>
          <linearGradient id={`body-${uid}`} x1="0" y1="0" x2="1" y2="0.15">
            <stop offset="0%" stopColor={dark} />
            <stop offset="28%" stopColor={base} />
            <stop offset="52%" stopColor={light} />
            <stop offset="76%" stopColor={base} />
            <stop offset="100%" stopColor={dark} />
          </linearGradient>
          <filter id={`sh-${uid}`} x="-20%" y="-10%" width="140%" height="140%">
            <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#0d1b31" floodOpacity="0.18" />
          </filter>
        </defs>
        <g filter={`url(#sh-${uid})`}>
          {/* Sleeves */}
          <path d="M34 21 L16 32 L11 86 L25 90 L35 46 Z" fill={`url(#body-${uid})`} />
          <path d="M86 21 L104 32 L109 86 L95 90 L85 46 Z" fill={`url(#body-${uid})`} />
          {/* Rib cuffs */}
          <path d="M11 86 L25 90 L24 95 L10 91 Z" fill={deep} />
          <path d="M109 86 L95 90 L96 95 L110 91 Z" fill={deep} />
          {/* Body */}
          <path
            d="M34 21 L47 13 L73 13 L86 21 L88 94 L32 94 Z"
            fill={`url(#body-${uid})`}
          />
          {/* Waistband */}
          <rect x="32" y="88" width="56" height="8" rx="1.5" fill={deep} />
          {/* Inner collar */}
          <path d="M47 13 C52 24 68 24 73 13 Z" fill={deep} />
          {/* Structured jacket collar */}
          <path d="M47 13 L59 23 L48 31 L39 20 Z" fill={light} />
          <path d="M73 13 L61 23 L72 31 L81 20 Z" fill={light} />
          {/* Center metallic zipper */}
          <rect x="58.8" y="21" width="2.4" height="75" fill="#8b95a5" />
          <line x1="60" y1="21" x2="60" y2="96" stroke="#2c313a" strokeWidth="0.9" strokeDasharray="2 1.5" />
          {/* Zipper pull */}
          <rect x="58.3" y="24" width="3.4" height="6" rx="0.8" fill="#cbd5e1" />
          {/* Side welt pockets */}
          <path d="M39 62 L46 78" stroke={deep} strokeWidth="2.4" strokeLinecap="round" />
          <path d="M81 62 L74 78" stroke={deep} strokeWidth="2.4" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  if (kind === 'trouser') {
    return (
      <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
        <defs>
          <linearGradient id={`tr-${uid}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor={dark} />
            <stop offset="28%" stopColor={base} />
            <stop offset="50%" stopColor={light} />
            <stop offset="76%" stopColor={base} />
            <stop offset="100%" stopColor={dark} />
          </linearGradient>
          <filter id={`sh-${uid}`} x="-20%" y="-10%" width="140%" height="140%">
            <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#0d1b31" floodOpacity="0.16" />
          </filter>
        </defs>
        <g filter={`url(#sh-${uid})`}>
          {/* Straight-leg fleece trouser silhouette */}
          <path
            d="M36 12 L84 12 L87 38 L83 108 L64 108 L60 47 L56 108 L37 108 L33 38 Z"
            fill={`url(#tr-${uid})`}
          />
          {/* Elastic ribbed waistband */}
          <rect x="35.5" y="12" width="49" height="8.5" rx="1.8" fill={dark} />
          <line x1="36" y1="15.2" x2="84" y2="15.2" stroke={deep} strokeOpacity="0.45" strokeWidth="0.9" />
          <line x1="36" y1="18" x2="84" y2="18" stroke={deep} strokeOpacity="0.45" strokeWidth="0.9" />
          {/* Drawstring cords with silver tips */}
          <path d="M57 18 C56 26 55.5 31 55.5 35" stroke="#1b1f27" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          <path d="M63 18 C64 26 64.5 31 64.5 35" stroke="#1b1f27" strokeWidth="1.8" strokeLinecap="round" fill="none" />
          <rect x="54.7" y="34" width="1.6" height="3.2" rx="0.5" fill="#e2e8f0" />
          <rect x="63.7" y="34" width="1.6" height="3.2" rx="0.5" fill="#e2e8f0" />
          {/* Vertical welt side pockets */}
          <rect x="38.5" y="24" width="2.4" height="16" rx="1" fill={deep} fillOpacity="0.5" />
          <rect x="79.1" y="24" width="2.4" height="16" rx="1" fill={deep} fillOpacity="0.5" />
          {/* Subtle fabric drape highlights */}
          <ellipse cx="47" cy="64" rx="4.5" ry="24" fill="#ffffff" opacity="0.08" />
          <ellipse cx="73" cy="64" rx="4.5" ry="24" fill="#ffffff" opacity="0.08" />
          {/* Open-hem stitching */}
          <line x1="37.5" y1="104.5" x2="55.5" y2="104.5" stroke={deep} strokeOpacity="0.5" strokeWidth="1" />
          <line x1="64.5" y1="104.5" x2="82.5" y2="104.5" stroke={deep} strokeOpacity="0.5" strokeWidth="1" />
        </g>
      </svg>
    );
  }

  if (kind === 'cap') {
    return (
      <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
        <defs>
          <linearGradient id={`cap-${uid}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={light} />
            <stop offset="48%" stopColor={base} />
            <stop offset="100%" stopColor={dark} />
          </linearGradient>
          <filter id={`sh-${uid}`} x="-20%" y="-10%" width="140%" height="140%">
            <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#0d1b31" floodOpacity="0.16" />
          </filter>
        </defs>
        <g filter={`url(#sh-${uid})`}>
          {/* Curved visor / brim */}
          <path
            d="M18 76 C22 65 44 62 72 68 L62 84 C44 89 24 85 18 76 Z"
            fill={dark}
          />
          <path
            d="M23 76 C33 81 47 82 58 79"
            stroke={deep}
            strokeOpacity="0.45"
            strokeWidth="1"
            fill="none"
          />
          {/* 6-panel rounded crown */}
          <path
            d="M28 69 C30 40 50 28 70 28 C90 28 103 44 103 69 C92 75 56 76 28 69 Z"
            fill={`url(#cap-${uid})`}
          />
          {/* Panel seams */}
          <path d="M70 28 C58 41 53 56 52 72" stroke={deep} strokeOpacity="0.28" strokeWidth="1.2" fill="none" />
          <path d="M70 28 C78 41 82 56 83 72" stroke={deep} strokeOpacity="0.28" strokeWidth="1.2" fill="none" />
          {/* Top button */}
          <ellipse cx="70" cy="28" rx="4.5" ry="2.5" fill={dark} />
          {/* Eyelets */}
          <circle cx="52" cy="43" r="1.4" fill={deep} fillOpacity="0.55" />
          <circle cx="80" cy="43" r="1.4" fill={deep} fillOpacity="0.55" />
        </g>
      </svg>
    );
  }

  // Jeans
  return (
    <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={`denim-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={dark} />
          <stop offset="26%" stopColor={base} />
          <stop offset="40%" stopColor={light} />
          <stop offset="50%" stopColor={dark} />
          <stop offset="62%" stopColor={light} />
          <stop offset="78%" stopColor={base} />
          <stop offset="100%" stopColor={dark} />
        </linearGradient>
        <filter id={`sh-${uid}`} x="-20%" y="-10%" width="140%" height="140%">
          <feDropShadow dx="0" dy="3" stdDeviation="2.5" floodColor="#0d1b31" floodOpacity="0.16" />
        </filter>
      </defs>
      <g filter={`url(#sh-${uid})`}>
        {/* Jeans silhouette */}
        <path
          d="M36 12 L84 12 L87 34 L82 108 L65 108 L60 46 L55 108 L38 108 L33 34 Z"
          fill={`url(#denim-${uid})`}
        />
        {/* Waistband */}
        <rect x="35.5" y="12" width="49" height="7.5" rx="1" fill={dark} />
        {/* Belt loops */}
        {[40, 52, 68, 80].map((x) => (
          <rect key={x} x={x - 1} y="12" width="2.4" height="7.5" fill={deep} />
        ))}
        {/* Whiskering wash fade highlights */}
        <ellipse cx="47" cy="54" rx="5.5" ry="22" fill="#ffffff" opacity="0.11" />
        <ellipse cx="73" cy="54" rx="5.5" ry="22" fill="#ffffff" opacity="0.11" />
        {/* Front curved pockets */}
        <path d="M35 20 C43 21 47 26 48 33" stroke="#e2b969" strokeOpacity="0.7" strokeWidth="1" fill="none" />
        <path d="M85 20 C77 21 73 26 72 33" stroke="#e2b969" strokeOpacity="0.7" strokeWidth="1" fill="none" />
        {/* Fly stitching */}
        <path d="M60 19.5 L60 36 C60 41 56 42 56 42" stroke="#e2b969" strokeOpacity="0.65" strokeWidth="1" fill="none" />
        {/* Button */}
        <circle cx="60" cy="15.7" r="1.8" fill="#d9c08e" />
        {/* Outer leg seams */}
        <path d="M35 34 L39 107 M85 34 L81 107" stroke={deep} strokeOpacity="0.35" strokeWidth="0.9" />
        {/* Bottom cuff hem */}
        <line x1="38" y1="105" x2="55" y2="105" stroke="#e2b969" strokeOpacity="0.65" strokeWidth="0.9" />
        <line x1="65" y1="105" x2="82" y2="105" stroke="#e2b969" strokeOpacity="0.65" strokeWidth="0.9" />
      </g>
    </svg>
  );
}
