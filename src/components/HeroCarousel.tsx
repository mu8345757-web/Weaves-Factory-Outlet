import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES } from '../data/catalog';
import { CategoryId } from '../types';

interface HeroCarouselProps {
  onCtaAction: (action: 'shop' | 'offers' | CategoryId) => void;
}

export function HeroCarousel({ onCtaAction }: HeroCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused]);

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const slide = HERO_SLIDES[activeIndex];

  return (
    <section
      className="relative w-full overflow-hidden bg-[#12161d]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Featured Campaigns"
    >
      <div className="relative h-[380px] sm:h-[430px] lg:h-[470px] w-full">
        {/* Background Photo */}
        <img
          src={slide.image}
          alt={`${slide.headline} ${slide.subheadline}`}
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover transition-all duration-700"
          style={{ objectPosition: slide.objectPosition }}
        />

        {/* Editorial Contrast Scrim matching reference */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(10,16,24,0.88) 0%, rgba(12,18,26,0.72) 34%, rgba(12,18,26,0.22) 60%, rgba(10,16,24,0.62) 100%)',
          }}
        />

        {/* Content Container */}
        <div className="relative z-10 h-full max-w-[1220px] mx-auto px-12 sm:px-16 flex items-center justify-between">
          {/* Left Copy Column */}
          <div className="max-w-[520px] text-white animate-fade-in" key={slide.id}>
            <p className="font-script text-[#f0c45c] text-[28px] sm:text-[38px] lg:text-[44px] leading-tight drop-shadow-md">
              {slide.scriptTop}
            </p>
            <h1 className="font-display font-extrabold text-white text-[48px] sm:text-[66px] lg:text-[78px] leading-[0.95] tracking-[0.04em] mt-1 drop-shadow-lg">
              {slide.headline}
            </h1>
            <p className="text-white font-extrabold text-[22px] sm:text-[30px] lg:text-[34px] leading-tight tracking-[0.05em] mt-1 drop-shadow">
              {slide.subheadline}
            </p>
            <p className="text-slate-100 text-[15px] sm:text-[18px] lg:text-[20px] font-medium tracking-[0.02em] mt-2.5 drop-shadow">
              {slide.tagline}
            </p>

            <button
              type="button"
              onClick={() => onCtaAction(slide.ctaAction)}
              className="mt-6 inline-flex items-center gap-2 bg-[#f0c45c] hover:bg-[#e2b243] text-[#0d1b31] font-bold text-[15px] sm:text-[16px] px-7 py-2.5 rounded-full shadow-lg transition-transform duration-150 active:scale-[0.98] cursor-pointer"
            >
              <span>{slide.ctaLabel}</span>
              <ChevronRight className="w-4 h-4 stroke-[2.6]" />
            </button>
          </div>

          {/* Right Script Callout ("Dress Better Live Better") */}
          {slide.showRightScript && (
            <div className="hidden lg:flex flex-col items-end text-right select-none pr-2 shrink-0">
              <span className="font-script text-white text-[46px] leading-[0.95] -rotate-6 drop-shadow-lg">
                Dress
              </span>
              <span className="font-script text-[#f0c45c] text-[52px] leading-[0.92] -rotate-6 pr-2 drop-shadow-lg">
                Better
              </span>
              <span className="font-script text-white text-[44px] leading-[0.95] -rotate-6 mt-1 drop-shadow-lg">
                Live <span className="text-[#f0c45c]">Better</span>
              </span>
              <svg
                viewBox="0 0 180 22"
                className="w-44 h-5 -mt-1 -rotate-6"
                aria-hidden="true"
              >
                <path
                  d="M6 16 Q88 2 174 8"
                  stroke="#f0c45c"
                  strokeWidth="4"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </div>
          )}
        </div>

        {/* Left Arrow Control */}
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Previous slide"
          className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-white/80 bg-black/25 hover:bg-black/50 text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Right Arrow Control */}
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Next slide"
          className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-white/80 bg-black/25 hover:bg-black/50 text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Pagination Dots */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5">
          {HERO_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Go to slide ${idx + 1}`}
              className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                idx === activeIndex
                  ? 'bg-[#f0c45c] scale-110'
                  : 'bg-white/90 hover:bg-white'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
