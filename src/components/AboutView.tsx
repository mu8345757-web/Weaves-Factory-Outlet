import {
  ArrowRight,
  ChevronRight,
  Gem,
  Headphones,
  Home,
  ShieldCheck,
  Star,
  Users,
} from 'lucide-react';
import { PROMO_RACK_IMAGE } from '../data/catalog';

const ABOUT_HERO_IMAGE = '/src/assets/images/about_hero_sunglasses_1798615356168.jpg';
const ABOUT_STOREFRONT_IMAGE = '/src/assets/images/weaves_storefront_clean_1798630348108.jpg';
const ABOUT_JOURNEY_IMAGE = '/src/assets/images/about_journey_blazer_1798615356305.jpg';

interface AboutViewProps {
  onGoHome: () => void;
  onShopNow: () => void;
}

export function AboutView({ onGoHome, onShopNow }: AboutViewProps) {
  return (
    <div className="w-full bg-white">
      {/* About Us Hero Banner */}
      <section className="relative w-full overflow-hidden bg-[#11151b]" aria-label="About Us">
        <div className="relative h-[240px] sm:h-[290px] lg:h-[315px] w-full">
          <img
            src={ABOUT_HERO_IMAGE}
            alt="About Weaves Factory Outlet"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-[center_18%]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(10,14,20,0.92) 0%, rgba(12,16,22,0.72) 38%, rgba(12,16,22,0.18) 65%, rgba(12,16,22,0.3) 100%)',
            }}
          />

          <div className="relative z-10 h-full max-w-[1220px] mx-auto px-4 sm:px-6 flex flex-col justify-between py-6 sm:py-8">
            <div className="pt-3 sm:pt-7 max-w-[520px] text-white animate-fade-in">
              <h1 className="flex items-baseline gap-3 sm:gap-4 leading-none">
                <span className="font-display font-bold text-white text-[48px] sm:text-[64px] lg:text-[74px] tracking-tight drop-shadow">
                  About
                </span>
                <span className="font-script text-[#f0c45c] text-[52px] sm:text-[70px] lg:text-[82px] drop-shadow-lg">
                  Us
                </span>
              </h1>
              <p className="text-slate-100 text-[16px] sm:text-[20px] lg:text-[22px] font-medium tracking-[0.02em] mt-2 drop-shadow">
                Style. Quality. Confidence.
              </p>
              <div className="w-36 sm:w-44 h-[2px] bg-[#e6b84c] mt-2.5" aria-hidden="true" />
            </div>

            {/* Breadcrumb */}
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-2 text-[12.5px] sm:text-[13px] font-medium text-white"
            >
              <button
                type="button"
                onClick={onGoHome}
                className="inline-flex items-center gap-1 hover:text-[#e6b84c] transition-colors cursor-pointer"
                aria-label="Home"
              >
                <Home className="w-4 h-4 fill-current" />
              </button>
              <ChevronRight className="w-3.5 h-3.5 text-slate-300" />
              <span className="text-white font-semibold">About Us</span>
            </nav>
          </div>
        </div>
      </section>

      {/* Welcome Split Section */}
      <section className="max-w-[1220px] mx-auto px-4 sm:px-6 pt-7 pb-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-9 items-center">
          {/* Left Editorial Text */}
          <div className="lg:col-span-5">
            <h2 className="font-display font-extrabold text-[#0d1b31] text-[28px] sm:text-[34px] leading-[1.15] tracking-tight">
              Welcome to
              <br />
              Weaves Factory Outlet
            </h2>

            <div className="mt-4 space-y-3.5 text-[14px] sm:text-[14.5px] leading-[1.6] text-[#1f2c3f]">
              <p>
                Weaves Factory Outlet is your one-stop destination for premium men&apos;s fashion.
                We believe that clothing is more than just fabric — it&apos;s a statement of style,
                confidence and personality.
              </p>
              <p>
                Our mission is to bring high-quality, trendy and affordable men&apos;s clothing to
                every fashion lover. From classic shirts and tracksuits to modern t-shirts, jackets,
                jeans, trousers and caps, we offer a wide range of styles to suit every occasion.
              </p>
              <p>
                Shop with confidence at Weaves Factory Outlet, where quality meets style and
                customer satisfaction is our top priority.
              </p>
            </div>

            <button
              type="button"
              onClick={onShopNow}
              className="mt-5 inline-flex items-center gap-2 bg-[#0d1b31] hover:bg-[#162a4a] text-white text-[13.5px] font-bold px-6 py-2.5 rounded-full transition-colors cursor-pointer"
            >
              <span>Shop Now</span>
              <ArrowRight className="w-4 h-4 stroke-[2.3]" />
            </button>
          </div>

          {/* Right Storefront Image */}
          <div className="lg:col-span-7">
            <div className="rounded-xl overflow-hidden border border-slate-200 shadow-[0_6px_22px_rgba(13,27,49,0.08)] bg-[#f4f5f7]">
              <img
                src={ABOUT_STOREFRONT_IMAGE}
                alt="Weaves Factory Outlet Store"
                referrerPolicy="no-referrer"
                className="w-full h-[270px] sm:h-[340px] lg:h-[385px] object-cover object-center"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4-Column Light Gray Trust Strip */}
      <section className="max-w-[1220px] mx-auto px-4 sm:px-6 pb-5">
        <div className="bg-[#f4f5f7] border border-slate-200/80 rounded-lg py-4 px-3 grid grid-cols-2 lg:grid-cols-4 gap-y-4">
          <div className="flex items-center justify-center gap-3 px-3">
            <Gem className="w-9 h-9 text-[#0d1b31] shrink-0" strokeWidth={1.85} />
            <div>
              <p className="text-[14px] font-bold text-[#0d1b31] leading-tight">
                Premium Quality
              </p>
              <p className="text-[11.5px] text-slate-600 mt-0.5">Best Quality Products</p>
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
              <path d="M93 29h8.8l4.4 9.5H93V29z" fill="#f4f5f7" />
              <circle cx="52" cy="56" r="10.5" fill="#f4f5f7" />
              <circle cx="52" cy="56" r="7.5" fill="#0d1b31" />
              <circle cx="52" cy="56" r="3.2" fill="#f4f5f7" />
              <circle cx="99" cy="56" r="10.5" fill="#f4f5f7" />
              <circle cx="99" cy="56" r="7.5" fill="#0d1b31" />
              <circle cx="99" cy="56" r="3.2" fill="#f4f5f7" />
            </svg>
            <div>
              <p className="text-[14px] font-bold text-[#0d1b31] leading-tight">Free Delivery</p>
              <p className="text-[11.5px] text-slate-600 mt-0.5">All Over Pakistan</p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 px-3 lg:border-l lg:border-[#e6b84c]/70">
            <ShieldCheck className="w-9 h-9 text-[#0d1b31] shrink-0" strokeWidth={1.85} />
            <div>
              <p className="text-[14px] font-bold text-[#0d1b31] leading-tight">
                Secure Payments
              </p>
              <p className="text-[11.5px] text-slate-600 mt-0.5">Shop with Confidence</p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 px-3 lg:border-l lg:border-[#e6b84c]/70">
            <Headphones className="w-9 h-9 text-[#0d1b31] shrink-0" strokeWidth={1.85} />
            <div>
              <p className="text-[14px] font-bold text-[#0d1b31] leading-tight">24/7 Support</p>
              <p className="text-[11.5px] text-slate-600 mt-0.5">Always Here to Help</p>
            </div>
          </div>
        </div>
      </section>

      {/* Our Journey Dark Navy Stats Banner */}
      <section className="w-full bg-[#0d1b31] text-white overflow-hidden">
        <div className="max-w-[1220px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Left Portrait */}
          <div className="relative lg:col-span-4 h-[230px] lg:h-auto overflow-hidden">
            <img
              src={ABOUT_JOURNEY_IMAGE}
              alt="Our Journey at Weaves Factory Outlet"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover object-[50%_18%]"
            />
            <div
              className="hidden lg:block absolute inset-y-0 right-0 w-24 pointer-events-none"
              style={{
                background: 'linear-gradient(90deg, rgba(13,27,49,0) 0%, #0d1b31 100%)',
              }}
            />
          </div>

          {/* Center Story Copy */}
          <div className="lg:col-span-4 px-6 sm:px-8 py-8 flex flex-col justify-center">
            <h2 className="flex items-baseline gap-2.5 leading-none">
              <span className="font-bold text-white text-[30px] sm:text-[34px]">Our</span>
              <span className="font-script text-[#f0c45c] text-[42px] sm:text-[48px]">
                Journey
              </span>
            </h2>
            <p className="mt-3 text-[13.5px] leading-[1.6] text-slate-200">
              What started as a vision to provide better fashion choices for men has now grown into
              a trusted brand across Faisalabad and beyond. At Weaves Factory Outlet, we are
              committed to delivering the latest trends with unmatched quality and service.
            </p>
          </div>

          {/* Right 3 Stats with Gold Hairline Dividers */}
          <div className="lg:col-span-4 px-4 sm:px-6 pb-8 lg:py-8 flex items-center justify-center">
            <div className="w-full grid grid-cols-3 divide-x divide-[#e6b84c]/55 lg:border-l lg:border-[#e6b84c]/55">
              {/* Stat 1: 500+ Stylish Products */}
              <div className="px-2 sm:px-3 text-center flex flex-col items-center justify-center">
                <svg
                  viewBox="0 0 48 36"
                  fill="none"
                  className="w-10 h-8 text-[#e6b84c] mb-1.5"
                  aria-hidden="true"
                >
                  <path
                    d="M24 10c0-3 2.8-5 4.5-3.2 1.2 1.2.4 3.4-1.5 4.2L24 12.5"
                    stroke="currentColor"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                  <path
                    d="M24 12.5 L6 26.5 C4.2 28 5.2 30.8 7.5 30.8 H40.5 C42.8 30.8 43.8 28 42 26.5 Z"
                    stroke="currentColor"
                    strokeWidth="2.8"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="text-[26px] sm:text-[30px] font-extrabold text-[#e6b84c] leading-none tabular-nums">
                  500+
                </span>
                <span className="text-[11.5px] sm:text-[12px] font-medium text-slate-100 mt-1.5">
                  Stylish Products
                </span>
              </div>

              {/* Stat 2: 10K+ Happy Customers */}
              <div className="px-2 sm:px-3 text-center flex flex-col items-center justify-center">
                <Users className="w-9 h-9 text-[#e6b84c] mb-1.5 fill-[#e6b84c]/20" strokeWidth={2} />
                <span className="text-[26px] sm:text-[30px] font-extrabold text-[#e6b84c] leading-none tabular-nums">
                  10K+
                </span>
                <span className="text-[11.5px] sm:text-[12px] font-medium text-slate-100 mt-1.5">
                  Happy Customers
                </span>
              </div>

              {/* Stat 3: 4.8/5 Customer Rating */}
              <div className="px-2 sm:px-3 text-center flex flex-col items-center justify-center">
                <Star className="w-9 h-9 text-[#e6b84c] fill-[#e6b84c] mb-1.5" strokeWidth={1.6} />
                <span className="text-[26px] sm:text-[30px] font-extrabold text-[#e6b84c] leading-none tabular-nums">
                  4.8/5
                </span>
                <span className="text-[11.5px] sm:text-[12px] font-medium text-slate-100 mt-1.5">
                  Customer Rating
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Be a Part of Our Fashion Family Strip */}
      <section className="max-w-[1220px] mx-auto px-4 sm:px-6 py-4">
        <div className="relative rounded-lg overflow-hidden bg-[#0a172b] border border-slate-200/60 shadow-sm min-h-[62px] flex items-center justify-center">
          {/* Left decorative clothing rack edge */}
          <img
            src={PROMO_RACK_IMAGE}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="hidden md:block absolute left-0 top-0 h-full w-40 object-cover object-right opacity-55"
          />
          <div
            className="hidden md:block absolute left-0 top-0 h-full w-44 pointer-events-none"
            style={{
              background: 'linear-gradient(90deg, rgba(10,23,43,0.18) 0%, #0a172b 100%)',
            }}
          />

          {/* Right decorative clothing rack edge */}
          <img
            src={PROMO_RACK_IMAGE}
            alt=""
            aria-hidden="true"
            referrerPolicy="no-referrer"
            className="hidden md:block absolute right-0 top-0 h-full w-40 object-cover object-right opacity-55 -scale-x-100"
          />
          <div
            className="hidden md:block absolute right-0 top-0 h-full w-44 pointer-events-none"
            style={{
              background: 'linear-gradient(270deg, rgba(10,23,43,0.18) 0%, #0a172b 100%)',
            }}
          />

          <div className="relative z-10 px-5 py-3 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-5 text-center">
            <p className="font-display italic font-bold text-[19px] sm:text-[22px] text-white">
              Be a Part of Our <span className="text-[#e6b84c]">Fashion Family</span>
            </p>
            <span className="hidden sm:block h-6 w-[1px] bg-[#e6b84c]/70" aria-hidden="true" />
            <p className="text-[14px] sm:text-[15.5px] font-bold text-slate-100">
              Shop Now and Elevate Your Style!
            </p>
            <button
              type="button"
              onClick={onShopNow}
              className="inline-flex items-center gap-1.5 bg-[#e6b84c] hover:bg-[#f0c965] text-[#0d1b31] text-[13px] font-bold px-5 py-1.5 rounded-full transition-colors cursor-pointer shrink-0"
            >
              <span>Shop Now</span>
              <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
