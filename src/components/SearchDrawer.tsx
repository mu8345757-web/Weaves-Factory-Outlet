import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Search, X } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/catalog';
import { CategoryId, Product } from '../types';
import { GarmentArt } from './GarmentArt';

interface SearchDrawerProps {
  open: boolean;
  initialQuery: string;
  initialCategory?: CategoryId | 'all';
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onViewAllResults: (query: string, category: CategoryId | 'all') => void;
}

function formatPrice(amount: number): string {
  return `Rs. ${amount.toLocaleString('en-PK')}`;
}

export function SearchDrawer({
  open,
  initialQuery,
  initialCategory = 'all',
  onClose,
  onSelectProduct,
  onViewAllResults,
}: SearchDrawerProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>(initialCategory);
  const [query, setQuery] = useState(initialQuery);
  const [isSwitching, setIsSwitching] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const switchTimerRef = useRef<number | null>(null);

  useEffect(() => {
    if (!open) return;
    setQuery(initialQuery);
    setSelectedCategory(initialCategory);

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 80);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.clearTimeout(focusTimer);
      window.removeEventListener('keydown', handleKeyDown);
      if (switchTimerRef.current) {
        window.clearTimeout(switchTimerRef.current);
      }
    };
  }, [open, initialQuery, initialCategory, onClose]);

  const categoryMap = useMemo(() => {
    const map: Record<string, string> = {};
    for (const c of CATEGORIES) {
      map[c.id] = c.name;
    }
    return map;
  }, []);

  const filteredProducts = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      if (selectedCategory !== 'all' && product.category !== selectedCategory) {
        return false;
      }
      if (!trimmed) return true;
      const catName = (categoryMap[product.category] || product.category).toLowerCase();
      return (
        product.name.toLowerCase().includes(trimmed) ||
        catName.includes(trimmed) ||
        product.fabric.toLowerCase().includes(trimmed) ||
        product.description.toLowerCase().includes(trimmed) ||
        (product.colorTags?.some((t) => t.toLowerCase().includes(trimmed)) ?? false)
      );
    });
  }, [query, selectedCategory, categoryMap]);

  const handleCategoryChange = (value: CategoryId | 'all') => {
    setSelectedCategory(value);
    setIsSwitching(true);
    if (switchTimerRef.current) {
      window.clearTimeout(switchTimerRef.current);
    }
    switchTimerRef.current = window.setTimeout(() => {
      setIsSwitching(false);
    }, 180);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onClose();
    onViewAllResults(query.trim(), selectedCategory);
  };

  if (!open) return null;

  const trimmedQuery = query.trim();
  const activeCategoryLabel =
    selectedCategory === 'all' ? 'All Categories' : categoryMap[selectedCategory] || selectedCategory;

  const footerLabel = trimmedQuery
    ? selectedCategory !== 'all'
      ? `Search for "${trimmedQuery}" in ${activeCategoryLabel}`
      : `Search for "${trimmedQuery}"`
    : selectedCategory !== 'all'
    ? `View all in ${activeCategoryLabel}`
    : 'View all products';

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end"
      role="dialog"
      aria-modal="true"
      aria-label="Search our site"
    >
      {/* Dimmed Backdrop */}
      <button
        type="button"
        aria-label="Close search drawer"
        onClick={onClose}
        className="absolute inset-0 bg-[#081324]/55 backdrop-blur-[1px] transition-opacity cursor-pointer"
      />

      {/* Right Slide-Over Drawer */}
      <aside className="relative w-full max-w-[420px] h-full bg-white shadow-2xl flex flex-col animate-slide-in-right z-10">
        {/* Top Dark Navy Header */}
        <div className="bg-[#0d1b31] text-white h-[56px] px-5 flex items-center justify-between shrink-0">
          <h2 className="text-[14px] font-bold tracking-[0.08em] uppercase">
            Search Our Site
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 -mr-1.5 text-white/90 hover:text-[#e6b84c] transition-colors cursor-pointer rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e6b84c]"
          >
            <X className="w-5 h-5" strokeWidth={2.2} />
          </button>
        </div>

        {/* Category Dropdown & Search Input */}
        <div className="px-5 pt-4 pb-4 border-b border-slate-200 space-y-3 shrink-0 bg-white">
          <div className="relative">
            <select
              value={selectedCategory}
              onChange={(e) => handleCategoryChange(e.target.value as CategoryId | 'all')}
              aria-label="Filter search by category"
              className="w-full h-[42px] pl-4 pr-10 rounded-full border border-slate-300 bg-white text-[13.5px] font-medium text-[#0d1b31] appearance-none cursor-pointer hover:border-[#0d1b31]/60 focus:outline-none focus:border-[#0d1b31] focus:ring-1 focus:ring-[#0d1b31] transition-colors"
            >
              <option value="all">All Categories</option>
              {CATEGORIES.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
            <ChevronDown
              className="w-4 h-4 text-slate-500 pointer-events-none absolute right-4 top-1/2 -translate-y-1/2"
              strokeWidth={2}
            />
          </div>

          <form onSubmit={handleFormSubmit} className="relative">
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for men's clothing..."
              aria-label="Search products"
              className="w-full h-[42px] pl-4 pr-16 rounded-full border border-slate-300 bg-white text-[13.5px] text-[#0d1b31] placeholder:text-slate-400 focus:outline-none focus:border-[#0d1b31] focus:ring-1 focus:ring-[#0d1b31] transition-colors"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  inputRef.current?.focus();
                }}
                aria-label="Clear search query"
                className="absolute right-10 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-[#0d1b31] transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" strokeWidth={2.2} />
              </button>
            )}
            <button
              type="submit"
              aria-label="Submit search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1.5 text-[#0d1b31] hover:text-[#b88920] transition-colors cursor-pointer"
            >
              <Search className="w-4 h-4" strokeWidth={2.2} />
            </button>
          </form>
        </div>

        {/* Results Subheader */}
        <div className="px-5 py-2.5 border-b border-slate-100 flex items-center justify-between shrink-0 bg-[#f8f9fb]">
          <span className="text-[13px] font-bold text-[#0d1b31]">Search results</span>
          {!isSwitching && (
            <span className="text-[12px] font-medium text-slate-500 tabular-nums">
              {filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'items'}
            </span>
          )}
        </div>

        {/* Scrollable Product Results List */}
        <div className="flex-1 overflow-y-auto px-5 py-2 divide-y divide-slate-100">
          {isSwitching ? (
            <div className="py-2 space-y-4">
              {Array.from({ length: 5 }).map((_, idx) => (
                <div key={idx} className="flex items-center gap-3.5 animate-pulse py-1.5">
                  <div className="w-[72px] h-[88px] rounded bg-slate-200 shrink-0" />
                  <div className="flex-1 space-y-2">
                    <div className="h-3.5 w-3/4 bg-slate-200 rounded" />
                    <div className="h-3 w-1/2 bg-slate-100 rounded" />
                    <div className="h-3.5 w-2/5 bg-slate-200 rounded" />
                  </div>
                </div>
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="py-14 px-4 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-[#f4f5f7] mx-auto flex items-center justify-center">
                <Search className="w-5 h-5 text-slate-400" />
              </div>
              <div className="space-y-1">
                <p className="text-[14px] font-bold text-[#0d1b31]">No products found</p>
                <p className="text-[12.5px] text-slate-500">
                  Try a different keyword or browse all categories.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  handleCategoryChange('all');
                }}
                className="inline-flex items-center justify-center px-4 py-2 rounded-full border border-[#0d1b31] text-[12.5px] font-semibold text-[#0d1b31] hover:bg-[#0d1b31] hover:text-white transition-colors cursor-pointer"
              >
                Reset search
              </button>
            </div>
          ) : (
            filteredProducts.map((product) => {
              const hasDiscount = product.originalPrice > product.price;
              const categoryName = categoryMap[product.category] || product.category;
              return (
                <button
                  key={product.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectProduct(product);
                  }}
                  className="group w-full py-3 flex items-center gap-3.5 text-left hover:bg-[#f8f9fb] -mx-2 px-2 rounded-md transition-colors cursor-pointer"
                >
                  <div className="w-[72px] h-[88px] rounded bg-[#f4f5f7] overflow-hidden shrink-0 border border-slate-200/70 flex items-center justify-center">
                    {product.image ? (
                      <img
                        src={product.image}
                        alt={product.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                      />
                    ) : (
                      <GarmentArt
                        kind={product.garment || 'shirt'}
                        color={product.garmentColor || '#172744'}
                        className="w-14 h-14 group-hover:scale-105 transition-transform duration-200"
                      />
                    )}
                  </div>

                  <div className="flex-1 min-w-0 space-y-1">
                    <h3 className="text-[13.5px] font-semibold text-[#0d1b31] group-hover:text-[#b88920] leading-snug line-clamp-2 transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-[11.5px] text-slate-500 truncate">
                      {categoryName} · {product.fabric}
                    </p>
                    <div className="flex items-center gap-2 pt-0.5 tabular-nums">
                      {hasDiscount && (
                        <span className="text-[12px] text-slate-400 line-through">
                          {formatPrice(product.originalPrice)}
                        </span>
                      )}
                      <span className="text-[13.5px] font-bold text-[#b88920]">
                        {formatPrice(product.price)}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Sticky Footer Action */}
        <div className="px-5 py-3.5 border-t border-slate-200 bg-white shrink-0">
          <button
            type="button"
            onClick={() => {
              onClose();
              onViewAllResults(trimmedQuery, selectedCategory);
            }}
            className="w-full flex items-center justify-between text-[13.5px] font-bold text-[#0d1b31] hover:text-[#b88920] transition-colors cursor-pointer group py-0.5"
          >
            <span className="truncate pr-3">{footerLabel}</span>
            <ArrowRight
              className="w-4 h-4 shrink-0 group-hover:translate-x-1 transition-transform"
              strokeWidth={2.2}
            />
          </button>
        </div>
      </aside>
    </div>
  );
}
