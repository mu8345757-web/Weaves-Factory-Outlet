import { useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Award,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Filter,
  ShieldCheck,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  CATEGORIES,
  FILTER_COLORS,
  NEW_ARRIVAL_IDS,
  PRODUCTS,
  SHOP_HERO_SLIDES,
} from '../data/catalog';
import { CategoryId, Product } from '../types';
import { ProductCard } from './ProductCard';

type PriceRangeId = 'all' | 'under-1500' | '1500-2500' | '2500-4000' | 'above-4000';
type SortOption = 'default' | 'price-asc' | 'price-desc' | 'discount';

const SIZE_OPTIONS = ['S', 'M', 'L', 'XL', 'XXL'] as const;

const PRICE_RANGES: { id: PriceRangeId; label: string }[] = [
  { id: 'under-1500', label: 'Under Rs. 1,500' },
  { id: '1500-2500', label: 'Rs. 1,500 – Rs. 2,500' },
  { id: '2500-4000', label: 'Rs. 2,500 – Rs. 4,000' },
  { id: 'above-4000', label: 'Above Rs. 4,000' },
];

interface ShopViewProps {
  initialCategories: CategoryId[];
  offersOnly: boolean;
  searchQuery: string;
  wishlist: string[];
  recentlyViewedIds?: string[];
  onToggleWishlist: (id: string) => void;
  onQuickView: (product: Product) => void;
  onQuickViewModal?: (product: Product) => void;
  onAddToCart: (product: Product, size?: string) => void;
  onClearExternalFilters: () => void;
}

function matchesPriceRange(price: number, range: PriceRangeId): boolean {
  if (range === 'under-1500') return price < 1500;
  if (range === '1500-2500') return price >= 1500 && price <= 2500;
  if (range === '2500-4000') return price >= 2500 && price <= 4000;
  if (range === 'above-4000') return price > 4000;
  return true;
}

export function ShopView({
  initialCategories,
  offersOnly,
  searchQuery,
  wishlist,
  recentlyViewedIds = [],
  onToggleWishlist,
  onQuickView,
  onQuickViewModal,
  onAddToCart,
  onClearExternalFilters,
}: ShopViewProps) {
  const [heroIndex, setHeroIndex] = useState(0);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  // Accordion open state
  const [openCat, setOpenCat] = useState(true);
  const [openSize, setOpenSize] = useState(true);
  const [openColor, setOpenColor] = useState(true);

  // Pending sidebar selections (applied immediately when clicking Apply Filter, or synced with initialCategories)
  const [draftCategories, setDraftCategories] = useState<CategoryId[]>(initialCategories);
  const [draftSizes, setDraftSizes] = useState<string[]>([]);
  const [draftColor, setDraftColor] = useState<string | null>(null);
  const [draftPrice, setDraftPrice] = useState<PriceRangeId>('all');

  // Committed filters
  const [appliedCategories, setAppliedCategories] = useState<CategoryId[]>(initialCategories);
  const [appliedSizes, setAppliedSizes] = useState<string[]>([]);
  const [appliedColor, setAppliedColor] = useState<string | null>(null);
  const [appliedPrice, setAppliedPrice] = useState<PriceRangeId>('all');

  const [sortBy, setSortBy] = useState<SortOption>(offersOnly ? 'discount' : 'default');
  const [perPage, setPerPage] = useState<number>(8);
  const [currentPage, setCurrentPage] = useState<number>(1);

  const gridRef = useRef<HTMLDivElement>(null);

  const slide = SHOP_HERO_SLIDES[heroIndex];

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const cat of CATEGORIES) {
      counts[cat.id] = PRODUCTS.filter((p) => p.category === cat.id).length;
    }
    return counts;
  }, []);

  const sizeCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const size of SIZE_OPTIONS) {
      counts[size] = PRODUCTS.filter((p) => p.sizes.includes(size)).length;
    }
    return counts;
  }, []);

  const toggleDraftCategory = (id: CategoryId) => {
    const next = draftCategories.includes(id)
      ? draftCategories.filter((c) => c !== id)
      : [...draftCategories, id];
    setDraftCategories(next);
    setAppliedCategories(next);
    setCurrentPage(1);
  };

  const toggleDraftSize = (size: string) => {
    setDraftSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const handleApplyFilter = () => {
    setAppliedCategories(draftCategories);
    setAppliedSizes(draftSizes);
    setAppliedColor(draftColor);
    setAppliedPrice(draftPrice);
    setCurrentPage(1);
    setMobileFiltersOpen(false);
    gridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleResetFilters = () => {
    setDraftCategories([]);
    setDraftSizes([]);
    setDraftColor(null);
    setDraftPrice('all');
    setAppliedCategories([]);
    setAppliedSizes([]);
    setAppliedColor(null);
    setAppliedPrice('all');
    setSortBy('default');
    setCurrentPage(1);
    onClearExternalFilters();
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      if (appliedCategories.length > 0 && !appliedCategories.includes(product.category)) {
        return false;
      }
      if (
        appliedSizes.length > 0 &&
        !appliedSizes.some((size) => product.sizes.includes(size))
      ) {
        return false;
      }
      if (
        appliedColor &&
        !(product.colorTags || []).includes(appliedColor)
      ) {
        return false;
      }
      if (!matchesPriceRange(product.price, appliedPrice)) {
        return false;
      }
      if (offersOnly && product.discountPercent < 25) {
        return false;
      }
      if (
        q &&
        !product.name.toLowerCase().includes(q) &&
        !product.category.toLowerCase().includes(q) &&
        !product.fabric.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    if (sortBy === 'discount')
      sorted.sort((a, b) => b.discountPercent - a.discountPercent);
    return sorted;
  }, [appliedCategories, appliedColor, appliedPrice, appliedSizes, offersOnly, searchQuery, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / perPage));
  const safePage = Math.min(currentPage, totalPages);
  const startIdx = (safePage - 1) * perPage;
  const pagedProducts = filteredProducts.slice(startIdx, startIdx + perPage);

  const hasActiveFilters =
    appliedCategories.length > 0 ||
    appliedSizes.length > 0 ||
    Boolean(appliedColor) ||
    appliedPrice !== 'all' ||
    offersOnly ||
    Boolean(searchQuery.trim());

  const renderFilterSidebar = () => (
    <div className="bg-white rounded-md border border-slate-200 overflow-hidden shadow-[0_1px_4px_rgba(13,27,49,0.04)]">
      {/* Dark Navy Filter By Header */}
      <div className="bg-[#0d1b31] text-white px-4 py-2.5 flex items-center justify-between">
        <span className="text-[16px] font-bold tracking-tight">Filter By</span>
        {hasActiveFilters && (
          <button
            type="button"
            onClick={handleResetFilters}
            className="text-[11px] font-semibold text-[#e6b84c] hover:underline cursor-pointer"
          >
            Reset
          </button>
        )}
      </div>

      <div className="p-4 space-y-4">
        {/* Category Accordion */}
        <div className="border-b border-slate-200 pb-3.5">
          <button
            type="button"
            onClick={() => setOpenCat((prev) => !prev)}
            className="w-full flex items-center justify-between text-[14px] font-bold text-[#0d1b31] cursor-pointer"
          >
            <span>Category</span>
            {openCat ? (
              <ChevronUp className="w-4 h-4 text-[#0d1b31]" />
            ) : (
              <ChevronDown className="w-4 h-4 text-[#0d1b31]" />
            )}
          </button>
          {openCat && (
            <div className="mt-2.5 space-y-2">
              {CATEGORIES.map((cat) => {
                const checked = draftCategories.includes(cat.id);
                return (
                  <label
                    key={cat.id}
                    className="flex items-center gap-2.5 text-[13px] text-[#0d1b31] cursor-pointer select-none hover:text-[#b88920]"
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleDraftCategory(cat.id)}
                      className="w-3.5 h-3.5 rounded-[2px] border-slate-300 accent-[#0d1b31] cursor-pointer"
                    />
                    <span className="flex-1">
                      <span className="font-medium">{cat.name}</span>{' '}
                      <span className="text-slate-500 text-[12px] tabular-nums">
                        ({categoryCounts[cat.id] || 0})
                      </span>
                    </span>
                  </label>
                );
              })}
            </div>
          )}
        </div>

        {/* Size Accordion */}
        <div className="border-b border-slate-200 pb-3.5">
          <button
            type="button"
            onClick={() => setOpenSize((prev) => !prev)}
            className="w-full flex items-center justify-between text-[14px] font-bold text-[#0d1b31] cursor-pointer"
          >
            <span>Size</span>
            {openSize ? (
              <ChevronUp className="w-4 h-4 text-[#0d1b31]" />
            ) : (
              <ChevronDown className="w-4 h-4 text-[#0d1b31]" />
            )}
          </button>
          {openSize && (
            <div className="mt-2.5 space-y-2">
              {SIZE_OPTIONS.map((size) => (
                <label
                  key={size}
                  className="flex items-center gap-2.5 text-[13px] text-[#0d1b31] cursor-pointer select-none hover:text-[#b88920]"
                >
                  <input
                    type="checkbox"
                    checked={draftSizes.includes(size)}
                    onChange={() => toggleDraftSize(size)}
                    className="w-3.5 h-3.5 rounded-[2px] border-slate-300 accent-[#0d1b31] cursor-pointer"
                  />
                  <span>
                    <span className="font-medium">{size}</span>{' '}
                    <span className="text-slate-500 text-[12px] tabular-nums">
                      ({sizeCounts[size] || 0})
                    </span>
                  </span>
                </label>
              ))}
            </div>
          )}
        </div>

        {/* Color Accordion */}
        <div className="border-b border-slate-200 pb-4">
          <button
            type="button"
            onClick={() => setOpenColor((prev) => !prev)}
            className="w-full flex items-center justify-between text-[14px] font-bold text-[#0d1b31] cursor-pointer"
          >
            <span>Color</span>
            {openColor ? (
              <ChevronUp className="w-4 h-4 text-[#0d1b31]" />
            ) : (
              <ChevronDown className="w-4 h-4 text-[#0d1b31]" />
            )}
          </button>
          {openColor && (
            <div className="mt-3 flex flex-wrap items-center gap-2">
              {FILTER_COLORS.map((swatch) => {
                const selected = draftColor === swatch.id;
                return (
                  <button
                    key={swatch.id}
                    type="button"
                    onClick={() =>
                      setDraftColor((prev) => (prev === swatch.id ? null : swatch.id))
                    }
                    title={swatch.name}
                    aria-label={`Filter by ${swatch.name}`}
                    className={`w-6 h-6 rounded-full transition-all cursor-pointer border ${
                      selected
                        ? 'border-[#e6b84c] ring-2 ring-[#e6b84c]/60 scale-110'
                        : 'border-slate-300 hover:scale-105'
                    }`}
                    style={{ backgroundColor: swatch.hex }}
                  />
                );
              })}
            </div>
          )}
        </div>

        {/* Price Range Radio List */}
        <div className="pb-1">
          <p className="text-[14px] font-bold text-[#0d1b31] mb-2.5">Price Range</p>
          <div className="space-y-2">
            {PRICE_RANGES.map((range) => (
              <label
                key={range.id}
                className="flex items-center gap-2.5 text-[12.5px] text-[#0d1b31] cursor-pointer select-none hover:text-[#b88920]"
              >
                <input
                  type="radio"
                  name="price-range"
                  checked={draftPrice === range.id}
                  onChange={() => setDraftPrice(range.id)}
                  onClick={() => {
                    if (draftPrice === range.id) {
                      setDraftPrice('all');
                    }
                  }}
                  className="w-3.5 h-3.5 accent-[#0d1b31] cursor-pointer"
                />
                <span className="font-medium">{range.label}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Apply Filter Button */}
        <button
          type="button"
          onClick={handleApplyFilter}
          className="w-full h-9 bg-[#0d1b31] hover:bg-[#162a4a] text-white text-[13px] font-bold rounded-[4px] inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
        >
          <Filter className="w-3.5 h-3.5" />
          <span>Apply Filter</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="w-full bg-white">
      {/* Shop Collection Hero Banner */}
      <section className="relative w-full overflow-hidden bg-[#12161d]" aria-label="Shop Collection">
        <div className="relative h-[265px] sm:h-[310px] lg:h-[345px] w-full">
          <img
            src={slide.image}
            alt={`${slide.titleTop} ${slide.titleScript}`}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover transition-all duration-700"
            style={{ objectPosition: slide.objectPosition }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(8,14,22,0.88) 0%, rgba(10,16,24,0.7) 38%, rgba(10,16,24,0.12) 66%, rgba(10,16,24,0.35) 100%)',
            }}
          />

          <div className="relative z-10 h-full max-w-[1220px] mx-auto px-12 sm:px-16 flex items-center">
            <div className="max-w-[460px] text-white animate-fade-in" key={slide.id}>
              <h1 className="font-bold text-white text-[34px] sm:text-[42px] lg:text-[48px] leading-[1.02] drop-shadow">
                {slide.titleTop}
              </h1>
              <p className="font-script text-[#f0c45c] text-[52px] sm:text-[66px] lg:text-[78px] leading-[0.88] mt-1 drop-shadow-lg">
                {slide.titleScript}
              </p>
              <p className="text-slate-100 text-[15px] sm:text-[18px] lg:text-[20px] font-semibold mt-3 drop-shadow">
                {slide.subtitle}
              </p>

              <button
                type="button"
                onClick={() =>
                  gridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }
                className="mt-5 inline-flex items-center gap-2 bg-[#e6b84c] hover:bg-[#f0c965] text-[#0d1b31] font-bold text-[14px] sm:text-[15px] px-7 py-2.5 rounded-full shadow-lg transition-transform active:scale-[0.98] cursor-pointer"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-4 h-4 stroke-[2.4]" />
              </button>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              setHeroIndex((prev) => (prev - 1 + SHOP_HERO_SLIDES.length) % SHOP_HERO_SLIDES.length)
            }
            aria-label="Previous collection banner"
            className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full border border-white/80 bg-black/25 hover:bg-black/50 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={() => setHeroIndex((prev) => (prev + 1) % SHOP_HERO_SLIDES.length)}
            aria-label="Next collection banner"
            className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full border border-white/80 bg-black/25 hover:bg-black/50 text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </section>

      {/* Main Shop Grid + Left Filter Sidebar */}
      <section
        ref={gridRef}
        className="max-w-[1220px] mx-auto px-4 sm:px-6 pt-5 pb-6 scroll-mt-32"
      >
        {/* Mobile Filter Trigger */}
        <div className="lg:hidden mb-4 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="inline-flex items-center gap-2 bg-[#0d1b31] text-white text-xs font-bold px-4 py-2 rounded-[4px] cursor-pointer"
          >
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span>Filter By</span>
          </button>

          <span className="text-xs font-medium text-slate-600 tabular-nums">
            {filteredProducts.length} products
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[224px_1fr] gap-5 items-start">
          {/* Desktop Left Filter Sidebar */}
          <aside className="hidden lg:block sticky top-36">{renderFilterSidebar()}</aside>

          {/* Right Product Grid Column */}
          <div>
            {/* Top Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-3.5 text-[13px] text-[#0d1b31]">
              <p className="font-medium tabular-nums">
                {filteredProducts.length === 0 ? (
                  'Showing 0 products'
                ) : (
                  <>
                    Showing {startIdx + 1}–
                    {Math.min(startIdx + perPage, filteredProducts.length)} of{' '}
                    {filteredProducts.length} products
                  </>
                )}
                {searchQuery.trim() && (
                  <span className="ml-2 text-slate-500">
                    for &ldquo;{searchQuery.trim()}&rdquo;
                  </span>
                )}
              </p>

              <div className="flex items-center gap-2.5 flex-wrap">
                <div className="relative flex items-center">
                  <select
                    aria-label="Sort products"
                    value={sortBy}
                    onChange={(e) => {
                      setSortBy(e.target.value as SortOption);
                      setCurrentPage(1);
                    }}
                    className="h-8 pl-3 pr-7 text-[12.5px] font-medium text-[#0d1b31] bg-white border border-slate-300 rounded-[4px] focus:outline-none focus:border-[#0d1b31] cursor-pointer"
                  >
                    <option value="default">Sort by: Default Sorting</option>
                    <option value="price-asc">Sort by: Price Low to High</option>
                    <option value="price-desc">Sort by: Price High to Low</option>
                    <option value="discount">Sort by: Biggest Discount</option>
                  </select>
                </div>

                <select
                  aria-label="Products per page"
                  value={perPage}
                  onChange={(e) => {
                    setPerPage(Number(e.target.value));
                    setCurrentPage(1);
                  }}
                  className="h-8 pl-2.5 pr-6 text-[12.5px] font-medium text-[#0d1b31] bg-white border border-slate-300 rounded-[4px] focus:outline-none focus:border-[#0d1b31] cursor-pointer"
                >
                  <option value={8}>Show: 8</option>
                  <option value={12}>Show: 12</option>
                  <option value={24}>Show: 24</option>
                </select>
              </div>
            </div>

            {/* 4-Column Product Grid */}
            {pagedProducts.length === 0 ? (
              <div className="py-16 text-center bg-[#f4f5f7] rounded-md border border-slate-200">
                <p className="text-base font-bold text-[#0d1b31]">
                  No products match your selected filters
                </p>
                <p className="text-sm text-slate-500 mt-1">
                  Try clearing a category, size, color, or price range filter.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="mt-4 px-5 h-9 bg-[#0d1b31] text-white text-sm font-semibold rounded-[4px] cursor-pointer"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4">
                {pagedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    isWishlisted={wishlist.includes(product.id)}
                    alwaysShowWishlist
                    onToggleWishlist={onToggleWishlist}
                    onQuickView={onQuickView}
                    onQuickViewModal={onQuickViewModal}
                    onAddToCart={onAddToCart}
                  />
                ))}
              </div>
            )}

            {/* Pagination Strip */}
            {filteredProducts.length > 0 && (
              <div
                className="mt-6 flex items-center justify-center gap-1.5 flex-wrap"
                aria-label="Pagination"
              >
                {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((page) => (
                  <button
                    key={page}
                    type="button"
                    onClick={() => {
                      setCurrentPage(page);
                      gridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    className={`min-w-[34px] h-[34px] px-2.5 text-[13px] font-bold rounded-[4px] border transition-colors tabular-nums cursor-pointer ${
                      safePage === page
                        ? 'bg-[#0d1b31] text-white border-[#0d1b31]'
                        : 'bg-white text-[#0d1b31] border-slate-300 hover:border-[#0d1b31]'
                    }`}
                  >
                    {page}
                  </button>
                ))}

                {safePage < totalPages && (
                  <button
                    type="button"
                    onClick={() => {
                      setCurrentPage((prev) => Math.min(totalPages, prev + 1));
                      gridRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    className="h-[34px] px-3.5 text-[13px] font-bold rounded-[4px] border border-slate-300 bg-white text-[#0d1b31] hover:border-[#0d1b31] inline-flex items-center gap-1 transition-colors cursor-pointer"
                  >
                    <span>Next</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* New Arrivals Section (hidden whenever a category/search filter is active) */}
      {!hasActiveFilters && (
        <section
          className="max-w-[1220px] mx-auto px-4 sm:px-6 pt-2 pb-6"
          aria-label="New Arrivals"
        >
          <div className="flex items-center justify-center gap-4 sm:gap-6 mb-5">
            <span className="h-[1px] flex-1 max-w-[180px] bg-[#e6b84c]/75" aria-hidden="true" />
            <h2 className="text-[22px] sm:text-[26px] font-extrabold text-[#0d1b31] tracking-tight whitespace-nowrap">
              New Arrivals
            </h2>
            <span className="h-[1px] flex-1 max-w-[180px] bg-[#e6b84c]/75" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {PRODUCTS.filter((p) =>
              (NEW_ARRIVAL_IDS as readonly string[]).includes(p.id)
            ).map((product) => (
              <ProductCard
                key={`new-${product.id}`}
                product={product}
                isWishlisted={wishlist.includes(product.id)}
                alwaysShowWishlist
                onToggleWishlist={onToggleWishlist}
                onQuickView={onQuickView}
                onQuickViewModal={onQuickViewModal}
                onAddToCart={onAddToCart}
              />
            ))}
          </div>
        </section>
      )}

      {/* Recently Viewed Products Section */}
      {(() => {
        const recentProducts = recentlyViewedIds
          .map((id) => PRODUCTS.find((p) => p.id === id))
          .filter(Boolean)
          .slice(0, 5) as Product[];
        if (recentProducts.length === 0) return null;
        return (
          <section className="max-w-[1220px] mx-auto px-4 sm:px-6 pt-3 pb-7">
            <div className="flex items-center justify-center gap-4 sm:gap-6 mb-5">
              <span className="h-[1px] flex-1 max-w-[180px] bg-[#e6b84c]/75" aria-hidden="true" />
              <h2 className="text-[20px] sm:text-[24px] font-extrabold text-[#0d1b31] tracking-tight whitespace-nowrap">
                Recently viewed
              </h2>
              <span className="h-[1px] flex-1 max-w-[180px] bg-[#e6b84c]/75" aria-hidden="true" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {recentProducts.map((product) => (
                <ProductCard
                  key={`shop-recent-${product.id}`}
                  product={product}
                  isWishlisted={wishlist.includes(product.id)}
                  alwaysShowWishlist
                  onToggleWishlist={onToggleWishlist}
                  onQuickView={onQuickView}
                  onQuickViewModal={onQuickViewModal}
                  onAddToCart={onAddToCart}
                />
              ))}
            </div>
          </section>
        );
      })()}

      {/* 3-Column Trust Strip (Navy / Gold / Navy) matching reference screenshot */}
      <section className="max-w-[1220px] mx-auto px-4 sm:px-6 pt-1 pb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Card 1: Navy — High Quality Fabrics */}
          <div className="bg-[#0d1b31] text-white rounded-md px-6 py-5 flex items-center justify-center gap-4 shadow-sm">
            <Award className="w-12 h-12 text-[#e6b84c] shrink-0" strokeWidth={1.8} />
            <div>
              <p className="font-bold text-[19px] leading-tight">High Quality Fabrics</p>
              <p className="text-[12.5px] text-slate-200 mt-0.5">Feel the Difference</p>
            </div>
          </div>

          {/* Card 2: Gold — Free Delivery All Over Pakistan */}
          <div className="bg-[#e6b84c] text-[#0d1b31] rounded-md px-6 py-5 flex items-center justify-center gap-4 shadow-sm">
            <svg viewBox="0 0 120 76" fill="none" className="w-[74px] h-auto shrink-0" aria-hidden="true">
              <rect x="4" y="18" width="22" height="4.5" rx="2.25" fill="#0d1b31" />
              <rect x="12" y="29" width="18" height="4.5" rx="2.25" fill="#0d1b31" />
              <rect x="6" y="40" width="22" height="4.5" rx="2.25" fill="#0d1b31" />
              <rect x="16" y="51" width="14" height="4" rx="2" fill="#0d1b31" />
              <path d="M36 14h46c2.2 0 4 1.8 4 4v36H34V18c0-2.2.9-4 2-4z" fill="#0d1b31" />
              <path d="M89 24h13.5c2 0 3.7 1.1 4.5 2.9l6.5 13.8c.3.7.5 1.5.5 2.3V54H89V24z" fill="#0d1b31" />
              <path d="M93 29h8.8l4.4 9.5H93V29z" fill="#e6b84c" />
              <circle cx="52" cy="56" r="10.5" fill="#e6b84c" />
              <circle cx="52" cy="56" r="7.5" fill="#0d1b31" />
              <circle cx="52" cy="56" r="3.2" fill="#e6b84c" />
              <circle cx="99" cy="56" r="10.5" fill="#e6b84c" />
              <circle cx="99" cy="56" r="7.5" fill="#0d1b31" />
              <circle cx="99" cy="56" r="3.2" fill="#e6b84c" />
            </svg>
            <div>
              <p className="font-extrabold text-[20px] leading-tight">Free Delivery</p>
              <p className="text-[14px] font-bold text-[#0d1b31]/90 mt-0.5">
                All Over Pakistan
              </p>
            </div>
          </div>

          {/* Card 3: Navy — Secure Payments */}
          <div className="bg-[#0d1b31] text-white rounded-md px-6 py-5 flex items-center justify-center gap-4 shadow-sm">
            <ShieldCheck className="w-12 h-12 text-[#e6b84c] shrink-0" strokeWidth={1.8} />
            <div>
              <p className="font-bold text-[19px] leading-tight">Secure Payments</p>
              <p className="text-[12.5px] text-slate-200 mt-0.5">Shop with Confidence</p>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Filter Drawer */}
      {mobileFiltersOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0d1b31]/60 flex justify-start lg:hidden"
          onClick={() => setMobileFiltersOpen(false)}
        >
          <div
            className="w-[300px] max-w-[88vw] h-full bg-white overflow-y-auto p-4 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-3">
              <span className="font-bold text-[#0d1b31]">Filters</span>
              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                aria-label="Close filters"
                className="p-1 text-[#0d1b31]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {renderFilterSidebar()}
          </div>
        </div>
      )}
    </div>
  );
}
