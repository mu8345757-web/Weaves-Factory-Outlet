import { PROMO_RACK_IMAGE } from '../data/catalog';
import { DeliveryTruckGraphic } from './BrandMark';

interface PromoBannersProps {
  onViewOffers: () => void;
  onShopAll: () => void;
}

function KraftBoxStack() {
  return (
    <div className="relative hidden sm:flex flex-col items-end justify-end shrink-0 w-[165px] lg:w-[195px] h-full select-none pointer-events-none">
      {/* Soft shadow behind stack */}
      <div className="absolute right-0 bottom-0 w-44 h-16 bg-black/45 blur-xl rounded-full" />

      {/* Top smaller kraft box */}
      <div
        className="relative z-20 w-[108px] h-[64px] mr-6 -mb-1 rounded-[2px] flex flex-col items-center justify-center border border-[#9f7b4f]/60 shadow-[0_6px_14px_rgba(0,0,0,0.4)]"
        style={{
          background:
            'linear-gradient(155deg, #d8bc93 0%, #c4a374 62%, #ab8859 100%)',
        }}
      >
        {/* Packing tape seam */}
        <div className="w-full h-[3px] bg-[#9c784d]/45 absolute top-2.5 left-0" />
        {/* Side shadow edge */}
        <div className="w-3.5 h-full absolute -left-3.5 top-0 bg-gradient-to-l from-[#a07c4f] to-[#87653e] origin-right skew-y-[18deg] opacity-90" />
        {/* Brand stamp */}
        <svg viewBox="0 0 88 46" className="h-4 w-auto mb-0.5" aria-hidden="true">
          <path d="M2 4 L14 4 L31 42 L21 42 Z" fill="#18273e" />
          <path d="M21 42 L39 8 L47 8 L29 42 Z" fill="#18273e" />
          <path d="M40 8 L49 8 L66 42 L56 42 Z" fill="#18273e" />
          <path d="M56 42 L74 4 L86 4 L66 42 Z" fill="#18273e" />
        </svg>
        <span className="font-display font-bold text-[#18273e] text-[12px] leading-none tracking-[0.06em]">
          WEAVES
        </span>
        <span className="text-[#18273e] text-[6px] font-bold tracking-[0.2em] mt-0.5">
          FACTORY OUTLET
        </span>
      </div>

      {/* Bottom larger kraft box */}
      <div
        className="relative z-10 w-[148px] h-[84px] mr-1 rounded-[2px] flex flex-col items-center justify-center border border-[#9f7b4f]/60 shadow-[0_10px_22px_rgba(0,0,0,0.5)]"
        style={{
          background:
            'linear-gradient(155deg, #d7ba90 0%, #c19e6e 60%, #a58253 100%)',
        }}
      >
        {/* Packing tape seam */}
        <div className="w-full h-[3.5px] bg-[#967247]/45 absolute top-3 left-0" />
        {/* 3D Left flank */}
        <div className="w-4 h-full absolute -left-4 top-0 bg-gradient-to-l from-[#9c794c] to-[#7e5e38] origin-right skew-y-[16deg] opacity-95" />
        {/* Brand stamp */}
        <svg viewBox="0 0 88 46" className="h-5 w-auto mb-0.5" aria-hidden="true">
          <path d="M2 4 L14 4 L31 42 L21 42 Z" fill="#18273e" />
          <path d="M21 42 L39 8 L47 8 L29 42 Z" fill="#18273e" />
          <path d="M40 8 L49 8 L66 42 L56 42 Z" fill="#18273e" />
          <path d="M56 42 L74 4 L86 4 L66 42 Z" fill="#18273e" />
        </svg>
        <span className="font-display font-bold text-[#18273e] text-[15px] leading-none tracking-[0.06em]">
          WEAVES
        </span>
        <span className="text-[#18273e] text-[7px] font-bold tracking-[0.22em] mt-1">
          FACTORY OUTLET
        </span>
      </div>
    </div>
  );
}

export function PromoBanners({ onViewOffers, onShopAll }: PromoBannersProps) {
  return (
    <section className="max-w-[1220px] mx-auto px-4 sm:px-6 pt-8 pb-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Left Banner: UP TO 50% OFF */}
        <div className="relative h-[196px] sm:h-[212px] rounded-md overflow-hidden bg-[#08162b] shadow-sm group">
          <img
            src={PROMO_RACK_IMAGE}
            alt="Pressed men's dress shirts on rack"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-right group-hover:scale-[1.03] transition-transform duration-500"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, #08162b 0%, rgba(8,22,43,0.96) 38%, rgba(8,22,43,0.3) 68%, rgba(8,22,43,0.08) 100%)',
            }}
          />

          <div className="relative z-10 h-full px-7 sm:px-10 flex flex-col justify-center items-start">
            <span className="text-white text-[15px] sm:text-[17px] font-bold tracking-[0.06em] leading-none">
              UP TO
            </span>
            <p className="text-[#e6b84c] font-extrabold text-[40px] sm:text-[50px] leading-[1.02] tracking-tight mt-0.5 tabular-nums">
              50% <span className="text-[36px] sm:text-[44px]">OFF</span>
            </p>
            <span className="text-slate-100 text-[13px] sm:text-[14px] font-medium mt-0.5">
              On Selected Items
            </span>
            <button
              type="button"
              onClick={onViewOffers}
              className="mt-3 bg-[#e6b84c] hover:bg-[#f0c965] text-[#0d1b31] font-bold text-[13px] px-5 py-1.5 rounded-[4px] transition-colors cursor-pointer"
            >
              Shop Now
            </button>
          </div>
        </div>

        {/* Right Banner: Free Delivery All Over Pakistan */}
        <div
          className="relative h-[196px] sm:h-[212px] rounded-md overflow-hidden shadow-sm flex items-center justify-between px-6 sm:px-8"
          style={{
            background:
              'linear-gradient(125deg, #071428 0%, #0d2140 58%, #102a4e 100%)',
          }}
        >
          {/* Subtle decorative floor highlight under boxes */}
          <div className="absolute right-0 bottom-0 w-1/2 h-14 bg-gradient-to-t from-[#1f3b61]/45 to-transparent pointer-events-none" />

          <div className="relative z-10 flex items-center gap-4 sm:gap-5">
            <DeliveryTruckGraphic className="w-[74px] sm:w-[92px] h-auto shrink-0" />

            <div className="flex flex-col items-start">
              <p className="text-white font-extrabold text-[22px] sm:text-[26px] leading-tight">
                Free Delivery
              </p>
              <p className="text-[#e6b84c] font-bold text-[16px] sm:text-[19px] leading-snug">
                All Over Pakistan
              </p>
              <button
                type="button"
                onClick={onShopAll}
                className="mt-3.5 bg-[#e6b84c] hover:bg-[#f0c965] text-[#0d1b31] font-bold text-[13px] sm:text-[14px] px-6 py-2 rounded-[4px] transition-colors cursor-pointer"
              >
                Shop Now
              </button>
            </div>
          </div>

          <KraftBoxStack />
        </div>
      </div>
    </section>
  );
}
