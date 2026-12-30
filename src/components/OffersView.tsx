import { useState } from 'react';
import { ArrowRight, Gem, Headphones, ShieldCheck } from 'lucide-react';
import { formatPKR, PRODUCTS } from '../data/catalog';
import { Product } from '../types';

const OFFERS_HERO_IMAGE = '/src/assets/images/about_hero_sunglasses_1798615356168.jpg';

interface OfferCardItem {
  productId: string;
  titleLine1: string;
  titleLine2: string;
  discountPercent: number;
  originalPrice: number;
  salePrice: number;
  image: string;
  objectPosition: string;
}

const LATEST_OFFERS: OfferCardItem[] = [
  {
    productId: 'offer-black-shirt',
    titleLine1: 'Premium',
    titleLine2: 'Shirt',
    discountPercent: 50,
    originalPrice: 3999,
    salePrice: 1999,
    image: '/src/assets/images/offer_black_shirt_1798615590544.jpg',
    objectPosition: '50% 10%',
  },
  {
    productId: 'polo-tshirt-white',
    titleLine1: 'Polo',
    titleLine2: 'Shirt',
    discountPercent: 40,
    originalPrice: 2499,
    salePrice: 1499,
    image: '/src/assets/images/prod_white_polo_1798614636368.jpg',
    objectPosition: '46% 8%',
  },
  {
    productId: 'nike-rust-tracksuit',
    titleLine1: 'Fleece',
    titleLine2: 'Tracksuit',
    discountPercent: 30,
    originalPrice: 4999,
    salePrice: 3499,
    image: '/assets/aistudio/image_baf620b1.png',
    objectPosition: '50% 25%',
  },
  {
    productId: 'casual-jacket-black',
    titleLine1: 'Trendy',
    titleLine2: 'Jacket',
    discountPercent: 45,
    originalPrice: 4999,
    salePrice: 2749,
    image: '/src/assets/images/prod_black_jacket_1798614637712.jpg',
    objectPosition: '48% 8%',
  },
  {
    productId: 'offer-navy-tee',
    titleLine1: 'Casual',
    titleLine2: 'T-Shirt',
    discountPercent: 40,
    originalPrice: 1799,
    salePrice: 1079,
    image: '/src/assets/images/offer_navy_tee_1798615590399.jpg',
    objectPosition: '50% 10%',
  },
  {
    productId: 'premium-jeans-indigo',
    titleLine1: 'Premium',
    titleLine2: 'Jeans',
    discountPercent: 30,
    originalPrice: 3499,
    salePrice: 2449,
    image: '/src/assets/images/cat_jeans_model_1798615027225.jpg',
    objectPosition: '50% 48%',
  },
];

interface OffersViewProps {
  onSelectOfferProduct: (product: Product) => void;
  onShopAllOffers: () => void;
}

export function OffersView({ onSelectOfferProduct, onShopAllOffers }: OffersViewProps) {
  const [heroDot, setHeroDot] = useState(0);

  const handleCardClick = (offer: OfferCardItem) => {
    const base = PRODUCTS.find((p) => p.id === offer.productId);
    if (!base) return;
    // Open quick view with exact offer display values
    onSelectOfferProduct({
      ...base,
      name: `${offer.titleLine1} ${offer.titleLine2}`,
      price: offer.salePrice,
      originalPrice: offer.originalPrice,
      discountPercent: offer.discountPercent,
      image: offer.image,
    });
  };

  return (
    <div className="w-full bg-white">
      {/* Offers & Discounts Hero Banner */}
      <section className="relative w-full overflow-hidden bg-[#10141a]" aria-label="Offers and Discounts">
        <div className="relative h-[250px] sm:h-[290px] lg:h-[320px] w-full">
          <img
            src={OFFERS_HERO_IMAGE}
            alt="Offers and Discounts at Weaves Factory Outlet"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-[center_18%]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(10,13,18,0.94) 0%, rgba(12,16,22,0.84) 44%, rgba(12,16,22,0.18) 68%, rgba(12,16,22,0.28) 100%)',
            }}
          />

          <div className="relative z-10 h-full max-w-[1220px] mx-auto px-4 sm:px-6 flex items-center gap-6 lg:gap-12">
            {/* Tilted Special Offer Hang Tag SVG */}
            <div className="hidden sm:flex shrink-0 -rotate-12 drop-shadow-[0_12px_20px_rgba(0,0,0,0.45)]">
              <svg viewBox="0 0 210 132" className="w-[165px] lg:w-[205px] h-auto" aria-hidden="true">
                <path
                  d="M22 14 H148 C154 14 159 17 162 21 L194 58 C199 63 199 70 194 75 L162 111 C159 115 154 118 148 118 H22 C13 118 6 111 6 102 V30 C6 21 13 14 22 14 Z"
                  fill="#0b111b"
                  stroke="#e6b84c"
                  strokeWidth="4.5"
                />
                <circle cx="169" cy="66" r="7.5" fill="#0b111b" stroke="#e6b84c" strokeWidth="3.5" />
                <text
                  x="86"
                  y="56"
                  textAnchor="middle"
                  fill="#ffffff"
                  fontSize="28"
                  fontWeight="800"
                  letterSpacing="1"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  SPECIAL
                </text>
                <text
                  x="86"
                  y="95"
                  textAnchor="middle"
                  fill="#f0c45c"
                  fontSize="38"
                  fontWeight="900"
                  letterSpacing="1.5"
                  fontFamily="Plus Jakarta Sans, sans-serif"
                >
                  OFFER
                </text>
              </svg>
            </div>

            {/* Hero Copy */}
            <div className="text-white animate-fade-in">
              <h1 className="font-display font-extrabold text-white text-[42px] sm:text-[54px] lg:text-[62px] leading-[0.95] drop-shadow">
                Offers &amp;
              </h1>
              <p className="font-script text-[#f0c45c] text-[48px] sm:text-[64px] lg:text-[74px] leading-[0.9] mt-0.5 drop-shadow-lg">
                Discounts
              </p>
              <p className="text-white italic font-bold text-[18px] sm:text-[23px] lg:text-[26px] mt-1.5 drop-shadow">
                Shop More, Save More!
              </p>
              <svg
                viewBox="0 0 260 18"
                className="w-48 sm:w-60 h-4 -mt-0.5"
                aria-hidden="true"
              >
                <path
                  d="M4 13 Q130 2 256 6"
                  stroke="#e6b84c"
                  strokeWidth="4"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </div>
          </div>

          {/* Bottom-left subtle slide dots matching screenshot */}
          <div className="absolute bottom-3.5 left-4 sm:left-6 z-20 flex items-center gap-1.5">
            {[0, 1, 2, 3, 4].map((idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => setHeroDot(idx)}
                aria-label={`Banner highlight ${idx + 1}`}
                className={`h-2 rounded-full transition-all cursor-pointer ${
                  heroDot === idx
                    ? 'w-5 bg-[#f0c45c]'
                    : 'w-2 border border-white/80 bg-transparent hover:bg-white/40'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Our Latest Offers Heading */}
      <section className="max-w-[1220px] mx-auto px-4 sm:px-6 pt-5 pb-4">
        <div className="text-center">
          <div className="flex items-center justify-center gap-4 sm:gap-6">
            <span className="h-[1.5px] flex-1 max-w-[200px] bg-[#e6b84c]/80" aria-hidden="true" />
            <h2 className="font-display italic font-extrabold text-[#0d1b31] text-[26px] sm:text-[32px] leading-tight whitespace-nowrap">
              Our Latest Offers
            </h2>
            <span className="h-[1.5px] flex-1 max-w-[200px] bg-[#e6b84c]/80" aria-hidden="true" />
          </div>
          <p className="text-[14px] sm:text-[15.5px] font-semibold text-[#1f2d42] mt-1">
            Grab the best deals on premium men&apos;s fashion!
          </p>
        </div>

        {/* 3x2 Offers Showcase Grid */}
        <div className="mt-5 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {LATEST_OFFERS.map((offer) => (
            <article
              key={`${offer.productId}-${offer.discountPercent}`}
              onClick={() => handleCardClick(offer)}
              className="group relative h-[222px] sm:h-[238px] rounded-xl overflow-hidden bg-[#eef0f3] border border-slate-200 hover:border-[#e6b84c] shadow-[0_2px_8px_rgba(13,27,49,0.06)] hover:shadow-[0_10px_24px_rgba(13,27,49,0.12)] transition-all duration-200 cursor-pointer"
            >
              {/* Subtle diagonal background accent lines matching reference */}
              <div
                className="absolute inset-0 pointer-events-none opacity-60"
                style={{
                  backgroundImage:
                    'linear-gradient(128deg, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0.65) 28%, transparent 28.5%, transparent 52%, rgba(226,232,240,0.65) 52.5%, rgba(226,232,240,0.65) 68%, transparent 68.5%)',
                }}
              />

              {/* Circular Dark Navy + Gold % OFF Badge */}
              <div className="absolute top-2.5 left-2.5 z-20 w-14 h-14 rounded-full bg-[#0d1b31] border-2 border-[#e6b84c]/40 text-[#f0c45c] flex flex-col items-center justify-center leading-none shadow-md">
                <span className="text-[16px] font-extrabold tabular-nums">
                  {offer.discountPercent}%
                </span>
                <span className="text-[10.5px] font-extrabold tracking-wide mt-0.5">
                  OFF
                </span>
              </div>

              {/* Left Product Model Image */}
              <div className="absolute inset-y-0 left-0 w-[64%] overflow-hidden">
                <img
                  src={offer.image}
                  alt={`${offer.titleLine1} ${offer.titleLine2}`}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-300"
                  style={{ objectPosition: offer.objectPosition }}
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(238,240,243,0) 68%, rgba(238,240,243,0.92) 94%, #eef0f3 100%)',
                  }}
                />
              </div>

              {/* Right Title, Prices & CTA */}
              <div className="relative z-10 h-full flex flex-col items-end justify-center text-right pr-4 pl-[50%]">
                <h3 className="font-bold text-[#0d1b31] text-[20px] sm:text-[22px] leading-[1.08]">
                  {offer.titleLine1}
                  <br />
                  {offer.titleLine2}
                </h3>

                <div className="mt-2.5 flex flex-col items-end tabular-nums">
                  <span className="text-[13px] font-semibold text-slate-500 line-through">
                    {formatPKR(offer.originalPrice)}
                  </span>
                  <span className="text-[22px] sm:text-[24px] font-extrabold text-[#dba532] leading-tight">
                    {formatPKR(offer.salePrice)}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleCardClick(offer);
                  }}
                  className="mt-2.5 inline-flex items-center gap-1.5 bg-[#e6b84c] group-hover:bg-[#f0c965] text-[#0d1b31] text-[12.5px] font-bold px-4 py-1.5 rounded-full shadow-sm transition-colors cursor-pointer"
                >
                  <span>Shop Now</span>
                  <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Limited Time Offer Navy Banner with Stopwatch & Gold Brush Stroke */}
      <section className="max-w-[1220px] mx-auto px-4 sm:px-6 pt-1 pb-4">
        <div
          className="rounded-xl bg-[#0d1b31] text-white px-6 sm:px-10 py-5 flex flex-col lg:flex-row items-center justify-between gap-5 shadow-md overflow-hidden cursor-pointer"
          onClick={onShopAllOffers}
        >
          {/* Left Stopwatch + Headline */}
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 text-center sm:text-left">
            {/* Gold Stopwatch SVG */}
            <svg viewBox="0 0 88 92" fill="none" className="w-16 h-16 sm:w-[74px] sm:h-[74px] shrink-0" aria-hidden="true">
              <rect x="35" y="4" width="18" height="6" rx="2" fill="#e6b84c" />
              <rect x="41" y="10" width="6" height="8" fill="#e6b84c" />
              <rect x="66" y="18" width="10" height="5" rx="2" transform="rotate(42 66 18)" fill="#e6b84c" />
              <circle cx="44" cy="52" r="32" stroke="#e6b84c" strokeWidth="6" />
              <circle cx="44" cy="52" r="4" fill="#e6b84c" />
              <path d="M44 52 L44 33" stroke="#e6b84c" strokeWidth="5.5" strokeLinecap="round" />
              <path d="M44 52 L57 52" stroke="#e6b84c" strokeWidth="5.5" strokeLinecap="round" />
              {/* Motion dashes on left */}
              <path d="M2 40 H10 M1 52 H8 M3 64 H11" stroke="#e6b84c" strokeWidth="4" strokeLinecap="round" />
            </svg>

            <div>
              <h2 className="font-display italic font-extrabold text-[28px] sm:text-[36px] leading-tight">
                Limited Time <span className="text-[#f0c45c]">Offer!</span>
              </h2>
              <p className="text-[13.5px] sm:text-[15px] font-medium text-slate-100 mt-0.5">
                Hurry Up! Don&apos;t Miss This Amazing Opportunity.
              </p>
            </div>
          </div>

          <span className="hidden lg:block h-16 w-[1.5px] bg-white/30" aria-hidden="true" />

          {/* Right Tilted Gold Brush Stroke Badge */}
          <div className="relative shrink-0 px-8 py-3 -rotate-2">
            <svg
              viewBox="0 0 320 96"
              className="absolute inset-0 w-full h-full"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M12 18 L295 8 L312 24 L298 42 L310 62 L292 84 L18 90 L8 72 L22 50 L6 34 Z"
                fill="#e6b84c"
              />
            </svg>
            <div className="relative z-10 text-center text-[#0d1b31] leading-none">
              <p className="text-[15px] sm:text-[17px] font-bold">Save Up To</p>
              <p className="text-[32px] sm:text-[40px] font-extrabold tracking-tight mt-0.5 tabular-nums">
                50% OFF
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Shop During Our Offers? Trust Strip */}
      <section className="max-w-[1220px] mx-auto px-4 sm:px-6 pt-1 pb-6">
        <div className="flex items-center justify-center gap-4 sm:gap-6 mb-4">
          <span className="h-[1.5px] flex-1 max-w-[200px] bg-[#e6b84c]/80" aria-hidden="true" />
          <h2 className="font-display font-extrabold text-[#0d1b31] text-[20px] sm:text-[24px] whitespace-nowrap">
            Why Shop During Our Offers?
          </h2>
          <span className="h-[1.5px] flex-1 max-w-[200px] bg-[#e6b84c]/80" aria-hidden="true" />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-5 items-center py-1">
          <div className="flex items-center justify-center gap-3 px-3">
            <Gem className="w-9 h-9 text-[#0d1b31] shrink-0" strokeWidth={1.85} />
            <div>
              <p className="text-[13.5px] font-bold text-[#0d1b31] leading-tight">
                Premium Quality
              </p>
              <p className="text-[11.5px] text-slate-600">Fashion</p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 px-3 lg:border-l lg:border-[#e6b84c]/70">
            <svg viewBox="0 0 120 76" fill="none" className="w-11 h-auto shrink-0" aria-hidden="true">
              <rect x="4" y="18" width="22" height="4.5" rx="2.25" fill="#0d1b31" />
              <rect x="12" y="29" width="18" height="4.5" rx="2.25" fill="#0d1b31" />
              <rect x="6" y="40" width="22" height="4.5" rx="2.25" fill="#0d1b31" />
              <rect x="16" y="51" width="14" height="4" rx="2" fill="#0d1b31" />
              <path d="M36 14h46c2.2 0 4 1.8 4 4v36H34V18c0-2.2.9-4 2-4z" fill="#0d1b31" />
              <path d="M89 24h13.5c2 0 3.7 1.1 4.5 2.9l6.5 13.8c.3.7.5 1.5.5 2.3V54H89V24z" fill="#0d1b31" />
              <path d="M93 29h8.8l4.4 9.5H93V29z" fill="#ffffff" />
              <circle cx="52" cy="56" r="10.5" fill="#ffffff" />
              <circle cx="52" cy="56" r="7.5" fill="#0d1b31" />
              <circle cx="52" cy="56" r="3.2" fill="#ffffff" />
              <circle cx="99" cy="56" r="10.5" fill="#ffffff" />
              <circle cx="99" cy="56" r="7.5" fill="#0d1b31" />
              <circle cx="99" cy="56" r="3.2" fill="#ffffff" />
            </svg>
            <div>
              <p className="text-[13.5px] font-bold text-[#0d1b31] leading-tight">Free Delivery</p>
              <p className="text-[11.5px] text-slate-600">All Over Pakistan</p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 px-3 lg:border-l lg:border-[#e6b84c]/70">
            <ShieldCheck className="w-9 h-9 text-[#0d1b31] shrink-0" strokeWidth={1.85} />
            <div>
              <p className="text-[13.5px] font-bold text-[#0d1b31] leading-tight">
                Secure Payments
              </p>
              <p className="text-[11.5px] text-slate-600">Shop with Confidence</p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 px-3 lg:border-l lg:border-[#e6b84c]/70">
            <Headphones className="w-9 h-9 text-[#0d1b31] shrink-0" strokeWidth={1.85} />
            <div>
              <p className="text-[13.5px] font-bold text-[#0d1b31] leading-tight">24/7 Support</p>
              <p className="text-[11.5px] text-slate-600">Always Here to Help</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
