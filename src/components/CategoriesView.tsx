import { useRef } from 'react';
import { ArrowRight, Award, ShieldCheck } from 'lucide-react';
import { PROMO_RACK_IMAGE, SHOP_HERO_IMAGE } from '../data/catalog';
import { CategoryId } from '../types';

interface CategoryCardConfig {
  id: CategoryId;
  title: string;
  description: string;
  image: string;
  objectPosition: string;
  imageScale?: string;
}

const CATEGORY_CARDS: CategoryCardConfig[] = [
  {
    id: 'shirts',
    title: 'Shirts',
    description: 'Classic & Modern Shirts for Men',
    image: '/src/assets/images/prod_navy_shirt_1798614636061.jpg',
    objectPosition: '50% 8%',
  },
  {
    id: 'polo-shirts',
    title: 'Polo Shirts',
    description: 'Stylish Polo Shirts for Every Occasion',
    image: '/src/assets/images/prod_white_polo_1798614636368.jpg',
    objectPosition: '46% 8%',
  },
  {
    id: 'tracksuits',
    title: 'Tracksuits',
    description: '2-Piece Fleece Tracksuits & Sets',
    image: '/assets/aistudio/image_baf620b1.png',
    objectPosition: '50% 25%',
  },
  {
    id: 't-shirts',
    title: 'T-Shirts',
    description: 'Trendy T-Shirts for Men',
    image: '/src/assets/images/prod_designer_tshirt_1798614854434.jpg',
    objectPosition: '50% 10%',
  },
  {
    id: 'jackets',
    title: 'Jackets',
    description: 'Premium Jackets for All Seasons',
    image: '/src/assets/images/prod_black_jacket_1798614637712.jpg',
    objectPosition: '48% 8%',
  },
  {
    id: 'jeans',
    title: 'Jeans',
    description: 'Trendy Jeans for Men',
    image: '/src/assets/images/cat_jeans_model_1798615027225.jpg',
    objectPosition: '50% 50%',
  },
  {
    id: 'trousers',
    title: 'Trousers',
    description: 'Soft Fleece & Casual Trousers',
    image: '/assets/aistudio/image_57aa2969.png',
    objectPosition: '50% 25%',
  },
  {
    id: 'caps',
    title: 'Caps',
    description: 'Classic & Washed Baseball Caps',
    image: '/assets/aistudio/image_360373d9.png',
    objectPosition: '50% 50%',
  },
];

interface CategoriesViewProps {
  onSelectCategory: (category: CategoryId) => void;
  onShopAll: () => void;
}

export function CategoriesView({ onSelectCategory, onShopAll }: CategoriesViewProps) {
  const gridRef = useRef<HTMLElement>(null);

  return (
    <div className="w-full bg-white">
      {/* Categories Hero Banner */}
      <section className="relative w-full overflow-hidden bg-[#12161d]" aria-label="Our Categories">
        <div className="relative h-[285px] sm:h-[330px] lg:h-[365px] w-full">
          <img
            src={SHOP_HERO_IMAGE}
            alt="Our Categories — Premium Men's Collection"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-[center_18%]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(8,14,22,0.88) 0%, rgba(10,16,24,0.72) 38%, rgba(10,16,24,0.1) 66%, rgba(10,16,24,0.3) 100%)',
            }}
          />

          <div className="relative z-10 h-full max-w-[1220px] mx-auto px-6 sm:px-14 flex items-center">
            <div className="max-w-[500px] text-white animate-fade-in">
              <h1 className="font-display font-extrabold text-white text-[36px] sm:text-[46px] lg:text-[52px] leading-[1.0] drop-shadow">
                Our
              </h1>
              <p className="font-script text-[#f0c45c] text-[56px] sm:text-[74px] lg:text-[88px] leading-[0.86] mt-0.5 drop-shadow-lg">
                Categories
              </p>
              <p className="text-slate-100 text-[15px] sm:text-[18px] lg:text-[20px] font-bold mt-4 drop-shadow">
                Explore Our Premium Men&apos;s Collection
              </p>
              <button
                type="button"
                onClick={() =>
                  gridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }
                className="mt-4 inline-flex items-center gap-2 bg-[#e6b84c] hover:bg-[#f0c965] text-[#0d1b31] font-bold text-[14px] sm:text-[15px] px-7 py-2.5 rounded-full shadow-lg transition-transform active:scale-[0.98] cursor-pointer"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-4 h-4 stroke-[2.4]" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 3x2 Category Showcase Grid */}
      <section
        ref={gridRef}
        className="max-w-[1220px] mx-auto px-4 sm:px-6 pt-6 pb-5 scroll-mt-32"
        aria-label="Category Showcase"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {CATEGORY_CARDS.map((card) => (
            <button
              key={card.id}
              type="button"
              onClick={() => onSelectCategory(card.id)}
              className="group relative h-[225px] sm:h-[248px] w-full rounded-xl overflow-hidden bg-[#eef0f3] border border-slate-200/80 hover:border-[#e6b84c]/80 shadow-[0_2px_8px_rgba(13,27,49,0.05)] hover:shadow-[0_10px_24px_rgba(13,27,49,0.1)] transition-all duration-200 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e6b84c]"
            >
              {/* Left Model Image fading smoothly into right #eef0f3 panel */}
              <div className="absolute inset-y-0 left-0 w-[68%] overflow-hidden">
                <img
                  src={card.image}
                  alt={card.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-300"
                  style={{ objectPosition: card.objectPosition }}
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(90deg, rgba(238,240,243,0) 64%, rgba(238,240,243,0.92) 92%, #eef0f3 100%)',
                  }}
                />
              </div>

              {/* Right Text & CTA Panel */}
              <div className="relative z-10 h-full flex flex-col items-end justify-center text-right pr-5 pl-[48%]">
                <h2 className="font-display font-extrabold text-[#0d1b31] text-[24px] sm:text-[26px] leading-tight">
                  {card.title}
                </h2>
                <p className="mt-1.5 text-[12.5px] sm:text-[13.5px] font-medium text-[#243247] leading-snug max-w-[140px]">
                  {card.description}
                </p>
                <span className="mt-3.5 inline-flex items-center gap-1.5 bg-[#e6b84c] group-hover:bg-[#f0c965] text-[#0d1b31] text-[12.5px] font-bold px-4 py-1.5 rounded-full shadow-sm transition-colors">
                  <span>Shop Now</span>
                  <ArrowRight className="w-3.5 h-3.5 stroke-[2.5] group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Bottom Horizontal Upgrade Your Style Promo & Trust Bar */}
      <section className="max-w-[1220px] mx-auto px-4 sm:px-6 pb-6">
        <div className="bg-[#0d1b31] rounded-xl overflow-hidden shadow-md grid grid-cols-1 lg:grid-cols-[1.05fr_0.75fr_1.35fr] items-stretch min-h-[118px]">
          {/* Left Headline */}
          <button
            type="button"
            onClick={onShopAll}
            className="px-6 sm:px-8 py-5 flex flex-col justify-center items-start text-left hover:bg-[#132542] transition-colors cursor-pointer"
          >
            <span className="font-display italic font-bold text-white text-[26px] sm:text-[30px] leading-tight">
              Upgrade Your Style
            </span>
            <span className="text-[#e6b84c] italic font-bold text-[15px] sm:text-[17px] mt-0.5">
              with Weaves Factory Outlet
            </span>
          </button>

          {/* Middle Shirt Rack Photo with diagonal gold trim */}
          <div className="relative h-[120px] lg:h-auto overflow-hidden hidden sm:block">
            <img
              src={PROMO_RACK_IMAGE}
              alt="Men's shirts rack"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover object-right scale-[1.06]"
            />
            {/* Diagonal gold stripe on left edge */}
            <div
              className="hidden lg:block absolute inset-y-0 -left-5 w-10 bg-[#0d1b31] border-r-[5px] border-[#e6b84c] -skew-x-[18deg]"
              aria-hidden="true"
            />
            <div
              className="hidden lg:block absolute inset-y-0 right-0 w-[1px] bg-white/30"
              aria-hidden="true"
            />
          </div>

          {/* Right 3-Column Trust Icons */}
          <div className="grid grid-cols-3 divide-x divide-white/25 py-4 lg:py-3 px-2 sm:px-4 items-center text-white text-center">
            <div className="flex flex-col items-center justify-center gap-1.5 px-2">
              <Award className="w-8 h-8 sm:w-9 sm:h-9 text-[#e6b84c]" strokeWidth={1.85} />
              <span className="text-[12px] sm:text-[13px] font-bold leading-tight">
                Premium
                <br />
                Quality
              </span>
            </div>

            <div className="flex flex-col items-center justify-center gap-1.5 px-2">
              <svg viewBox="0 0 120 76" fill="none" className="w-11 sm:w-12 h-auto" aria-hidden="true">
                <rect x="4" y="18" width="22" height="4.5" rx="2.25" fill="#e6b84c" />
                <rect x="12" y="29" width="18" height="4.5" rx="2.25" fill="#e6b84c" />
                <rect x="6" y="40" width="22" height="4.5" rx="2.25" fill="#e6b84c" />
                <rect x="16" y="51" width="14" height="4" rx="2" fill="#e6b84c" />
                <path d="M36 14h46c2.2 0 4 1.8 4 4v36H34V18c0-2.2.9-4 2-4z" fill="#e6b84c" />
                <path d="M89 24h13.5c2 0 3.7 1.1 4.5 2.9l6.5 13.8c.3.7.5 1.5.5 2.3V54H89V24z" fill="#e6b84c" />
                <path d="M93 29h8.8l4.4 9.5H93V29z" fill="#0d1b31" />
                <circle cx="52" cy="56" r="10.5" fill="#0d1b31" />
                <circle cx="52" cy="56" r="7.5" fill="#e6b84c" />
                <circle cx="52" cy="56" r="3.2" fill="#0d1b31" />
                <circle cx="99" cy="56" r="10.5" fill="#0d1b31" />
                <circle cx="99" cy="56" r="7.5" fill="#e6b84c" />
                <circle cx="99" cy="56" r="3.2" fill="#0d1b31" />
              </svg>
              <span className="text-[12px] sm:text-[13px] font-bold leading-tight">
                Free Delivery
                <br />
                All Over Pakistan
              </span>
            </div>

            <div className="flex flex-col items-center justify-center gap-1.5 px-2">
              <ShieldCheck className="w-8 h-8 sm:w-9 sm:h-9 text-[#e6b84c]" strokeWidth={1.85} />
              <span className="text-[12px] sm:text-[13px] font-bold leading-tight">
                Secure
                <br />
                Payments
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
