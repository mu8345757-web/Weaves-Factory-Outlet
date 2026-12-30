import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  LayoutGrid,
  Maximize2,
  Minus,
  Plus,
  ShoppingCart,
  X,
} from 'lucide-react';
import { CATEGORIES, PRODUCTS, formatPKR } from '../data/catalog';
import { CategoryId, Product } from '../types';
import { GarmentArt } from './GarmentArt';
import { ProductCard } from './ProductCard';

interface GalleryFrame {
  id: string;
  label: string;
  objectPosition: string;
  scale: number;
  origin: string;
}

const DEFAULT_GALLERY_FRAMES: GalleryFrame[] = [
  { id: 'full', label: 'Full View', objectPosition: '50% 25%', scale: 1, origin: '50% 35%' },
  { id: 'upper', label: 'Upper Detail', objectPosition: '50% 12%', scale: 1.55, origin: '50% 18%' },
  { id: 'center', label: 'Fabric View', objectPosition: '50% 45%', scale: 1.75, origin: '50% 50%' },
  { id: 'lower', label: 'Hem & Fit', objectPosition: '50% 82%', scale: 1.45, origin: '50% 82%' },
];

interface ProductDetailViewProps {
  product: Product;
  wishlist: string[];
  recentlyViewedIds?: string[];
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product, size: string, color: string, quantity: number) => void;
  onOpenCart: () => void;
  onSelectProduct: (product: Product) => void;
  onQuickViewModal?: (product: Product) => void;
  onGoHome: () => void;
  onGoShop: () => void;
  onSelectCategory: (category: CategoryId) => void;
}

export function ProductDetailView({
  product,
  wishlist,
  recentlyViewedIds = [],
  onToggleWishlist,
  onAddToCart,
  onOpenCart,
  onSelectProduct,
  onQuickViewModal,
  onGoHome,
  onGoShop,
  onSelectCategory,
}: ProductDetailViewProps) {
  const [frameIndex, setFrameIndex] = useState(0);
  const [relatedOffset, setRelatedOffset] = useState(0);
  const [selectedSize, setSelectedSize] = useState(product.sizes[1] || product.sizes[0] || 'M');
  const [selectedColor, setSelectedColor] = useState(product.colors[0]?.name || 'Standard');
  const [quantity, setQuantity] = useState(1);

  // Hover zoom magnifier state (desktop)
  const [zoomActive, setZoomActive] = useState(false);
  const [cursorPct, setCursorPct] = useState({ x: 50, y: 50 });

  // Fullscreen lightbox & Added-to-Cart confirmation modal
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [addedModalOpen, setAddedModalOpen] = useState(false);
  const [justAddedCount, setJustAddedCount] = useState(1);
  const [isAdding, setIsAdding] = useState(false);

  const imgBoxRef = useRef<HTMLDivElement>(null);
  const addTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setFrameIndex(0);
    setRelatedOffset(0);
    setSelectedSize(product.sizes[1] || product.sizes[0] || 'M');
    setSelectedColor(product.colors[0]?.name || 'Standard');
    setQuantity(1);
    setZoomActive(false);
    setLightboxOpen(false);
    setAddedModalOpen(false);
  }, [product.id, product.sizes, product.colors]);

  useEffect(() => {
    return () => {
      if (addTimerRef.current) {
        window.clearTimeout(addTimerRef.current);
      }
    };
  }, []);

  const categoryMeta = useMemo(
    () => CATEGORIES.find((c) => c.id === product.category),
    [product.category]
  );

  const currentIndex = useMemo(
    () => PRODUCTS.findIndex((p) => p.id === product.id),
    [product.id]
  );

  const prevProduct = useMemo(() => {
    if (currentIndex < 0) return null;
    return PRODUCTS[(currentIndex - 1 + PRODUCTS.length) % PRODUCTS.length];
  }, [currentIndex]);

  const nextProduct = useMemo(() => {
    if (currentIndex < 0) return null;
    return PRODUCTS[(currentIndex + 1) % PRODUCTS.length];
  }, [currentIndex]);

  const relatedProducts = useMemo(() => {
    return PRODUCTS.filter(
      (p) => p.category === product.category && p.id !== product.id
    );
  }, [product.category, product.id]);

  const visibleRelated = useMemo(() => {
    if (relatedProducts.length <= 4) return relatedProducts;
    return relatedProducts.slice(relatedOffset, relatedOffset + 4);
  }, [relatedProducts, relatedOffset]);

  const recentlyViewedProducts = useMemo(() => {
    return recentlyViewedIds
      .filter((id) => id !== product.id)
      .map((id) => PRODUCTS.find((p) => p.id === id))
      .filter(Boolean)
      .slice(0, 5) as Product[];
  }, [recentlyViewedIds, product.id]);

  const sku = useMemo(() => {
    return `WFO-${product.id.toUpperCase().replace(/[^A-Z0-9]+/g, '-').slice(0, 18)}`;
  }, [product.id]);

  const frames = product.image ? DEFAULT_GALLERY_FRAMES : [DEFAULT_GALLERY_FRAMES[0]];
  const activeFrame = frames[frameIndex] || frames[0];
  const isWishlisted = wishlist.includes(product.id);
  const activeSize = product.sizes.includes(selectedSize) ? selectedSize : product.sizes[0];
  const activeColor = product.colors.some((c) => c.name === selectedColor)
    ? selectedColor
    : product.colors[0]?.name || 'Standard';

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!product.image || !imgBoxRef.current) return;
    const rect = imgBoxRef.current.getBoundingClientRect();
    const rawX = ((e.clientX - rect.left) / rect.width) * 100;
    const rawY = ((e.clientY - rect.top) / rect.height) * 100;
    const x = Math.max(0, Math.min(100, rawX));
    const y = Math.max(0, Math.min(100, rawY));
    setCursorPct({ x, y });
  };

  const handleAddToCartClick = () => {
    if (isAdding) return;
    setIsAdding(true);
    setJustAddedCount(quantity);
    onAddToCart(product, activeSize, activeColor, quantity);
    addTimerRef.current = window.setTimeout(() => {
      setIsAdding(false);
      setAddedModalOpen(true);
    }, 260);
  };

  const stepFrame = (delta: number) => {
    setFrameIndex((prev) => (prev + delta + frames.length) % frames.length);
  };

  return (
    <div className="w-full bg-white">
      {/* Top Breadcrumb + Prev/Next Product Navigation Bar */}
      <div className="border-b border-slate-200 bg-[#f8f9fb]">
        <div className="max-w-[1260px] mx-auto px-4 sm:px-6 h-12 flex items-center justify-between gap-4">
          <nav
            aria-label="Breadcrumb"
            className="flex items-center gap-1.5 text-[12.5px] sm:text-[13px] text-slate-500 min-w-0 overflow-hidden"
          >
            <button
              type="button"
              onClick={onGoHome}
              className="hover:text-[#0d1b31] transition-colors whitespace-nowrap cursor-pointer"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 shrink-0 text-slate-400" />
            <button
              type="button"
              onClick={onGoShop}
              className="hover:text-[#0d1b31] transition-colors whitespace-nowrap cursor-pointer"
            >
              Shop
            </button>
            <ChevronRight className="w-3.5 h-3.5 shrink-0 text-slate-400" />
            <button
              type="button"
              onClick={() => onSelectCategory(product.category)}
              className="hover:text-[#0d1b31] transition-colors whitespace-nowrap cursor-pointer"
            >
              {categoryMeta?.name || product.category}
            </button>
            <ChevronRight className="w-3.5 h-3.5 shrink-0 text-slate-400" />
            <span className="text-[#0d1b31] font-semibold truncate">{product.name}</span>
          </nav>

          <div className="flex items-center gap-1 shrink-0">
            {prevProduct && (
              <button
                type="button"
                onClick={() => onSelectProduct(prevProduct)}
                aria-label={`Previous product: ${prevProduct.name}`}
                className="w-8 h-8 rounded-full hover:bg-slate-200/70 text-[#0d1b31] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={() => onSelectCategory(product.category)}
              aria-label={`Back to ${categoryMeta?.name || 'shop'}`}
              className="w-8 h-8 rounded-full hover:bg-slate-200/70 text-[#0d1b31] flex items-center justify-center transition-colors cursor-pointer"
            >
              <LayoutGrid className="w-4 h-4" />
            </button>
            {nextProduct && (
              <button
                type="button"
                onClick={() => onSelectProduct(nextProduct)}
                aria-label={`Next product: ${nextProduct.name}`}
                className="w-8 h-8 rounded-full hover:bg-slate-200/70 text-[#0d1b31] flex items-center justify-center transition-colors cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Main Product Showcase */}
      <section className="max-w-[1260px] mx-auto px-4 sm:px-6 py-7 sm:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-[88px_minmax(0,1.08fr)_minmax(0,1fr)] gap-6 lg:gap-8 items-start">
          {/* Vertical Thumbnail Gallery Rail (horizontal below main image on mobile) */}
          <div className="order-2 lg:order-1 flex lg:flex-col gap-3 overflow-x-auto pb-1 lg:pb-0">
            {frames.map((frame, idx) => {
              const active = idx === frameIndex;
              return (
                <button
                  key={frame.id}
                  type="button"
                  onClick={() => setFrameIndex(idx)}
                  aria-label={frame.label}
                  className={`relative shrink-0 w-[72px] h-[88px] lg:w-full lg:h-[104px] rounded-md overflow-hidden border-2 bg-[#f4f5f7] transition-all cursor-pointer ${
                    active
                      ? 'border-[#0d1b31] shadow-sm'
                      : 'border-slate-200 opacity-75 hover:opacity-100 hover:border-slate-400'
                  }`}
                >
                  {product.image ? (
                    <img
                      src={product.image}
                      alt={`${product.name} - ${frame.label}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                      style={{
                        objectPosition: frame.objectPosition,
                        transform: `scale(${frame.scale})`,
                        transformOrigin: frame.origin,
                      }}
                    />
                  ) : (
                    <div className="w-full h-full p-2.5 flex items-center justify-center">
                      <GarmentArt
                        kind={product.garment || 'shirt'}
                        color={product.garmentColor || '#172744'}
                      />
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Primary Image Stage with Interactive Hover Zoom Lens */}
          <div className="order-1 lg:order-2 relative">
            <div
              ref={imgBoxRef}
              onMouseEnter={() => {
                if (product.image) setZoomActive(true);
              }}
              onMouseLeave={() => setZoomActive(false)}
              onMouseMove={handleMouseMove}
              className="relative aspect-[4/4.7] w-full rounded-md border border-slate-200 bg-[#f4f5f7] overflow-hidden select-none lg:cursor-crosshair"
            >
              {product.image ? (
                <img
                  src={product.image}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-300"
                  style={{
                    objectPosition: activeFrame.objectPosition,
                    transform: `scale(${activeFrame.scale})`,
                    transformOrigin: activeFrame.origin,
                  }}
                />
              ) : (
                <div className="w-full h-full p-14 flex items-center justify-center bg-gradient-to-b from-[#f8f9fb] to-[#eef0f4]">
                  <GarmentArt
                    kind={product.garment || 'shirt'}
                    color={product.garmentColor || '#172744'}
                  />
                </div>
              )}

              {/* Circular Discount Badge */}
              {product.discountPercent > 0 && (
                <span className="absolute top-3.5 left-3.5 z-10 w-11 h-11 rounded-full bg-[#0d1b31] text-white text-[12px] font-bold flex items-center justify-center shadow-md tabular-nums pointer-events-none">
                  -{product.discountPercent}%
                </span>
              )}

              {/* Translucent Cursor Lens Box (Desktop Only) */}
              {zoomActive && product.image && (
                <div
                  aria-hidden="true"
                  className="hidden lg:block absolute w-[38%] h-[38%] rounded-sm border border-[#0d1b31]/35 bg-white/25 backdrop-blur-[0.5px] shadow-[0_0_0_9999px_rgba(13,27,49,0.06)] pointer-events-none z-10"
                  style={{
                    left: `clamp(0%, ${cursorPct.x - 19}%, 62%)`,
                    top: `clamp(0%, ${cursorPct.y - 19}%, 62%)`,
                  }}
                />
              )}

              {/* Previous / Next Frame Overlay Arrows */}
              {frames.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      stepFrame(-1);
                    }}
                    aria-label="Previous image view"
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-white border border-slate-200 text-[#0d1b31] flex items-center justify-center shadow-sm transition-all cursor-pointer"
                  >
                    <ChevronLeft className="w-4.5 h-4.5" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      stepFrame(1);
                    }}
                    aria-label="Next image view"
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-white border border-slate-200 text-[#0d1b31] flex items-center justify-center shadow-sm transition-all cursor-pointer"
                  >
                    <ChevronRight className="w-4.5 h-4.5" />
                  </button>
                </>
              )}

              {/* Fullscreen Expand Button */}
              {product.image && (
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxOpen(true);
                  }}
                  aria-label="Expand image fullscreen"
                  className="absolute bottom-3.5 right-3.5 z-20 w-9 h-9 rounded-full bg-white/90 hover:bg-white border border-slate-200 text-[#0d1b31] flex items-center justify-center shadow-sm transition-all cursor-pointer"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              )}
            </div>

            {product.image && (
              <p className="hidden lg:block mt-2.5 text-center text-[12px] text-slate-400">
                Hover over the image to zoom in on fabric details
              </p>
            )}
          </div>

          {/* Right Column: Product Info + Side-by-Side Zoom Preview Overlay */}
          <div className="order-3 relative">
            {/* High-Resolution Magnifier Preview Panel (Desktop Hover) */}
            {zoomActive && product.image && (
              <div
                aria-hidden="true"
                className="hidden lg:block absolute inset-0 z-30 min-h-[500px] rounded-md border border-slate-200 bg-[#f4f5f7] shadow-2xl overflow-hidden pointer-events-none"
                style={{
                  backgroundImage: `url("${product.image}")`,
                  backgroundRepeat: 'no-repeat',
                  backgroundSize: '240%',
                  backgroundPosition: `${cursorPct.x}% ${cursorPct.y}%`,
                }}
              />
            )}

            <div className="flex flex-col">
              {product.offerTag && (
                <span className="self-start mb-2 px-2.5 py-0.5 rounded-full bg-[#e6b84c]/20 text-[#8a6510] text-[11px] font-bold uppercase tracking-wider">
                  {product.offerTag}
                </span>
              )}

              <h1 className="text-[24px] sm:text-[28px] font-extrabold text-[#0d1b31] leading-tight tracking-tight">
                {product.name}
              </h1>

              {/* Price Row */}
              <div className="mt-3 flex items-baseline gap-3 tabular-nums">
                {product.originalPrice > product.price && (
                  <span className="text-[18px] font-medium text-slate-400 line-through">
                    {formatPKR(product.originalPrice)}
                  </span>
                )}
                <span className="text-[24px] sm:text-[26px] font-extrabold text-[#dba532]">
                  {formatPKR(product.price)}
                </span>
                {product.discountPercent > 0 && (
                  <span className="text-[12px] font-bold text-[#0d1b31] bg-slate-100 px-2 py-0.5 rounded-full">
                    Save {product.discountPercent}%
                  </span>
                )}
              </div>

              {/* SKU & Availability */}
              <div className="mt-3.5 space-y-1 text-[13.5px] text-slate-500">
                <p>
                  SKU: <span className="text-[#0d1b31] font-medium">{sku}</span>
                </p>
                <p>
                  Availability:{' '}
                  <span className="text-emerald-700 font-semibold">
                    {product.inStock ? 'In Stock' : 'Out of Stock'}
                  </span>
                </p>
              </div>

              {/* Color Swatches */}
              {product.colors.length > 0 && (
                <div className="mt-5">
                  <div className="text-[13px] font-bold text-[#0d1b31] mb-2">
                    Color: <span className="font-medium text-slate-600">{activeColor}</span>
                  </div>
                  <div className="flex flex-wrap gap-2.5">
                    {product.colors.map((c) => {
                      const active = activeColor === c.name;
                      return (
                        <button
                          key={c.name}
                          type="button"
                          onClick={() => setSelectedColor(c.name)}
                          aria-label={`Select color ${c.name}`}
                          className={`w-8 h-8 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                            active
                              ? 'ring-2 ring-[#0d1b31] ring-offset-2'
                              : 'ring-1 ring-slate-300 hover:ring-slate-500'
                          }`}
                        >
                          <span
                            className="w-6.5 h-6.5 rounded-full border border-black/10"
                            style={{ backgroundColor: c.hex }}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Size Selector */}
              <div className="mt-5">
                <div className="text-[13px] font-bold text-[#0d1b31] mb-2">
                  Size: <span className="font-medium text-slate-600">{activeSize}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {product.sizes.map((size) => {
                    const active = activeSize === size;
                    return (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`min-w-[46px] h-9 px-3.5 rounded-full text-[13px] font-bold border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#0d1b31] text-white border-[#0d1b31]'
                            : 'bg-white text-[#0d1b31] border-slate-300 hover:border-[#0d1b31]'
                        }`}
                      >
                        {size}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity Stepper + ADD TO CART + Wishlist Heart */}
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <div className="inline-flex items-center h-11 rounded-full border border-slate-300 bg-white overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-10 h-full flex items-center justify-center text-[#0d1b31] hover:bg-slate-100 transition-colors cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="w-8 text-center text-[14px] font-bold text-[#0d1b31] tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="w-10 h-full flex items-center justify-center text-[#0d1b31] hover:bg-slate-100 transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAddToCartClick}
                  disabled={isAdding || !product.inStock}
                  className="flex-1 min-w-[170px] max-w-[240px] h-11 rounded-full bg-[#0d1b31] hover:bg-[#162a4a] disabled:opacity-75 text-white text-[13.5px] font-bold uppercase tracking-wider inline-flex items-center justify-center gap-2 transition-colors active:scale-[0.98] cursor-pointer"
                >
                  {isAdding ? (
                    <span className="w-4 h-4 rounded-full border-2 border-white/40 border-t-white animate-spin" />
                  ) : (
                    <>
                      <ShoppingCart className="w-4 h-4" />
                      <span>Add to Cart</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => onToggleWishlist(product.id)}
                  aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                  className={`w-11 h-11 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                    isWishlisted
                      ? 'border-rose-300 bg-rose-50 text-rose-600'
                      : 'border-slate-300 bg-white text-[#0d1b31] hover:border-[#0d1b31]'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} strokeWidth={1.8} />
                </button>
              </div>

              {/* Details Divider Section */}
              <div className="mt-7 pt-6 border-t border-slate-200">
                <span className="inline-block px-4 py-1.5 rounded-full border border-[#0d1b31] text-[#0d1b31] text-[12.5px] font-bold tracking-wide mb-4">
                  Details
                </span>

                <p className="text-[14px] text-slate-600 leading-relaxed mb-5">
                  {product.description}
                </p>

                <div className="space-y-2.5 text-[13.5px]">
                  <h2 className="text-[14px] font-bold text-[#0d1b31] underline underline-offset-4 mb-2">
                    Product Detail
                  </h2>
                  <div className="flex items-start gap-2">
                    <span className="font-semibold text-[#0d1b31] w-24 shrink-0">Category:</span>
                    <span className="text-slate-600">{categoryMeta?.name || product.category}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="font-semibold text-[#0d1b31] w-24 shrink-0">Fabric:</span>
                    <span className="text-slate-600">{product.fabric}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="font-semibold text-[#0d1b31] w-24 shrink-0">Fit:</span>
                    <span className="text-slate-600">{product.fit}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="font-semibold text-[#0d1b31] w-24 shrink-0">Color:</span>
                    <span className="text-slate-600">{activeColor}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="font-semibold text-[#0d1b31] w-24 shrink-0">Sizes:</span>
                    <span className="text-slate-600">{product.sizes.join(', ')}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <span className="font-semibold text-[#0d1b31] w-24 shrink-0">Delivery:</span>
                    <span className="text-slate-600">
                      Cash on Delivery all over Pakistan • Free shipping above Rs. 4,000
                    </span>
                  </div>
                </div>

                <p className="mt-5 text-[12px] text-slate-400 leading-relaxed">
                  <strong className="text-slate-500">Note:</strong> Product color may slightly vary
                  due to photographic lighting sources or your monitor settings.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products Row */}
      {relatedProducts.length > 0 && (
        <section className="max-w-[1260px] mx-auto px-4 sm:px-6 pt-4 pb-8 border-t border-slate-100">
          <div className="flex items-center justify-between gap-4 my-6">
            <h2 className="text-[20px] sm:text-[24px] font-extrabold text-[#0d1b31] tracking-tight">
              You may also like
            </h2>

            {relatedProducts.length > 4 && (
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setRelatedOffset((prev) => Math.max(0, prev - 1))}
                  disabled={relatedOffset === 0}
                  aria-label="Previous related products"
                  className="w-9 h-9 rounded-full border border-slate-300 bg-white text-[#0d1b31] disabled:opacity-40 hover:border-[#0d1b31] flex items-center justify-center transition-colors cursor-pointer disabled:cursor-default"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setRelatedOffset((prev) =>
                      Math.min(relatedProducts.length - 4, prev + 1)
                    )
                  }
                  disabled={relatedOffset >= relatedProducts.length - 4}
                  aria-label="Next related products"
                  className="w-9 h-9 rounded-full bg-[#0d1b31] text-white disabled:opacity-40 hover:bg-[#162a4a] flex items-center justify-center transition-colors cursor-pointer disabled:cursor-default"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {visibleRelated.map((related) => (
              <ProductCard
                key={related.id}
                product={related}
                isWishlisted={wishlist.includes(related.id)}
                onToggleWishlist={onToggleWishlist}
                onQuickView={onSelectProduct}
                onQuickViewModal={onQuickViewModal}
                onAddToCart={(p, size) =>
                  onAddToCart(p, size || p.sizes[1] || p.sizes[0] || 'M', p.colors[0]?.name || 'Standard', 1)
                }
              />
            ))}
          </div>
        </section>
      )}

      {/* Recently Viewed Products Row */}
      {recentlyViewedProducts.length > 0 && (
        <section className="max-w-[1260px] mx-auto px-4 sm:px-6 pt-4 pb-12 border-t border-slate-100">
          <div className="flex items-center justify-center gap-4 sm:gap-6 my-6">
            <span className="h-[1px] flex-1 max-w-[180px] bg-[#e6b84c]/70" aria-hidden="true" />
            <h2 className="text-[20px] sm:text-[24px] font-extrabold text-[#0d1b31] tracking-tight whitespace-nowrap">
              Recently viewed
            </h2>
            <span className="h-[1px] flex-1 max-w-[180px] bg-[#e6b84c]/70" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {recentlyViewedProducts.map((item) => (
              <ProductCard
                key={`recent-${item.id}`}
                product={item}
                isWishlisted={wishlist.includes(item.id)}
                onToggleWishlist={onToggleWishlist}
                onQuickView={onSelectProduct}
                onQuickViewModal={onQuickViewModal}
                onAddToCart={(p, size) =>
                  onAddToCart(p, size || p.sizes[1] || p.sizes[0] || 'M', p.colors[0]?.name || 'Standard', 1)
                }
              />
            ))}
          </div>
        </section>
      )}

      {/* Fullscreen Lightbox Modal */}
      {lightboxOpen && product.image && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={product.name}
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <button
            type="button"
            onClick={() => setLightboxOpen(false)}
            aria-label="Close fullscreen image"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white text-[#0d1b31] flex items-center justify-center shadow-lg cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] max-w-[90vw] object-contain rounded-md bg-white shadow-2xl"
          />
        </div>
      )}

      {/* Added to Cart Confirmation Modal */}
      {addedModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Added to shopping cart"
          onClick={() => setAddedModalOpen(false)}
          className="fixed inset-0 z-50 bg-[#0d1b31]/55 backdrop-blur-[2px] flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-[440px] bg-white rounded-md shadow-2xl border border-slate-200 p-5 sm:p-6"
          >
            <button
              type="button"
              onClick={() => setAddedModalOpen(false)}
              aria-label="Close confirmation"
              className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-[#0d1b31] text-white flex items-center justify-center shadow-md hover:bg-[#1a2f52] transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-start gap-4">
              <div className="w-[74px] h-[88px] rounded bg-[#f4f5f7] border border-slate-200 overflow-hidden shrink-0 flex items-center justify-center">
                {product.image ? (
                  <img
                    src={product.image}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top"
                  />
                ) : (
                  <div className="w-12 h-12">
                    <GarmentArt
                      kind={product.garment || 'shirt'}
                      color={product.garmentColor || '#172744'}
                    />
                  </div>
                )}
              </div>

              <div className="flex-1 min-w-0">
                <p className="text-[14px] text-slate-600 leading-snug">
                  <strong className="text-[#0d1b31]">{product.name}</strong>
                  {justAddedCount > 1 ? ` (×${justAddedCount})` : ''} is added to your shopping
                  cart.
                </p>
                <p className="mt-1 text-[12px] text-slate-500">
                  Size: {activeSize} • Color: {activeColor}
                </p>

                <div className="mt-4 flex flex-wrap gap-2.5">
                  <button
                    type="button"
                    onClick={() => setAddedModalOpen(false)}
                    className="flex-1 min-w-[130px] h-10 px-3 bg-[#0d1b31] hover:bg-[#162a4a] text-white text-[11.5px] font-bold uppercase tracking-wider rounded-[3px] transition-colors cursor-pointer"
                  >
                    Continue Shopping
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAddedModalOpen(false);
                      onOpenCart();
                    }}
                    className="flex-1 min-w-[110px] h-10 px-3 bg-white hover:bg-slate-50 text-[#0d1b31] border border-[#0d1b31] text-[11.5px] font-bold uppercase tracking-wider rounded-[3px] transition-colors cursor-pointer"
                  >
                    Go to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
