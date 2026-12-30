import { useState } from 'react';
import { Heart, ShoppingCart } from 'lucide-react';
import { formatPKR } from '../data/catalog';
import { Product } from '../types';
import { GarmentArt } from './GarmentArt';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  alwaysShowWishlist?: boolean;
  onToggleWishlist: (productId: string) => void;
  onQuickView: (product: Product) => void;
  onQuickViewModal?: (product: Product) => void;
  onAddToCart: (product: Product, size?: string) => void;
}

export function ProductCard({
  product,
  isWishlisted,
  alwaysShowWishlist = false,
  onToggleWishlist,
  onQuickView,
  onQuickViewModal,
  onAddToCart,
}: ProductCardProps) {
  const defaultSize = product.sizes[1] || product.sizes[0] || 'M';
  const [selectedSize, setSelectedSize] = useState<string>(defaultSize);
  const activeSize = product.sizes.includes(selectedSize) ? selectedSize : product.sizes[0];

  const handleOpenQuickViewModal = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.stopPropagation();
    if (onQuickViewModal) {
      onQuickViewModal(product);
    } else {
      onQuickView(product);
    }
  };

  return (
    <article className="group bg-white rounded-md border border-slate-200 hover:border-slate-300 shadow-[0_1px_4px_rgba(13,27,49,0.05)] hover:shadow-[0_8px_22px_rgba(13,27,49,0.1)] transition-all duration-200 flex flex-col overflow-hidden">
      {/* Product Visual Frame */}
      <div className="relative aspect-[1/1.02] w-full bg-[#f4f5f7] overflow-hidden">
        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="w-full h-full block cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#0d1b31]"
          aria-label={`View details for ${product.name}`}
        >
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full p-7 flex items-center justify-center bg-gradient-to-b from-[#f8f9fb] to-[#eef0f4] group-hover:scale-[1.04] transition-transform duration-300">
              <GarmentArt
                kind={product.garment || 'shirt'}
                color={product.garmentColor || '#172744'}
              />
            </div>
          )}
        </button>

        {/* Circular Dark Navy Discount Badge */}
        {product.discountPercent > 0 && (
          <span className="absolute top-2.5 left-2.5 w-10 h-10 rounded-full bg-[#0d1b31] text-white text-[11.5px] font-bold flex items-center justify-center shadow-sm tabular-nums pointer-events-none">
            -{product.discountPercent}%
          </span>
        )}

        {/* Wishlist Toggle Button */}
        <button
          type="button"
          onClick={() => onToggleWishlist(product.id)}
          aria-label={
            isWishlisted ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`
          }
          className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center transition-all cursor-pointer ${
            isWishlisted
              ? 'bg-white/95 text-rose-600 opacity-100 shadow-sm'
              : alwaysShowWishlist
              ? 'bg-white/75 text-[#0d1b31] opacity-100 hover:bg-white hover:text-rose-600'
              : 'bg-white/95 text-[#0d1b31] opacity-0 group-hover:opacity-100 focus:opacity-100 hover:text-rose-600 shadow-sm'
          }`}
        >
          <Heart className={`w-[18px] h-[18px] ${isWishlisted ? 'fill-current' : ''}`} strokeWidth={1.8} />
        </button>

        {/* Hover Slide-Up "Quick view" Pill Button */}
        <button
          type="button"
          onClick={handleOpenQuickViewModal}
          className="absolute left-1/2 -translate-x-1/2 bottom-3.5 px-5 h-9 rounded-full bg-white hover:bg-[#0d1b31] text-[#0d1b31] hover:text-white text-[13px] font-semibold shadow-[0_6px_18px_rgba(13,27,49,0.18)] border border-slate-200/80 whitespace-nowrap opacity-0 translate-y-2.5 group-hover:opacity-100 group-hover:translate-y-0 focus-visible:opacity-100 focus-visible:translate-y-0 transition-all duration-200 cursor-pointer z-10"
        >
          Quick view
        </button>
      </div>

      {/* Product Info, Inline Size Selector & Add to Cart */}
      <div className="px-3.5 pt-3.5 pb-4 flex flex-col items-center text-center flex-1">
        <button
          type="button"
          onClick={() => onQuickView(product)}
          className="text-[15px] font-bold text-[#0d1b31] hover:text-[#b88920] transition-colors cursor-pointer line-clamp-1"
        >
          {product.name}
        </button>

        <div className="mt-1 flex items-baseline justify-center gap-2 tabular-nums">
          <span className="text-[18px] font-extrabold text-[#dba532]">
            {formatPKR(product.price)}
          </span>
          {product.originalPrice > product.price && (
            <span className="text-[13px] font-medium text-slate-500 line-through">
              {formatPKR(product.originalPrice)}
            </span>
          )}
        </div>

        {/* Inline Size Selection Pills */}
        {product.sizes.length > 0 && (
          <div className="mt-2.5 flex flex-wrap items-center justify-center gap-1.5">
            {product.sizes.map((size) => {
              const active = activeSize === size;
              return (
                <button
                  key={size}
                  type="button"
                  onClick={() => setSelectedSize(size)}
                  aria-label={`Select size ${size} for ${product.name}`}
                  className={`min-w-[30px] h-6 px-2 rounded-full text-[11px] font-semibold border transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0d1b31] text-white border-[#0d1b31]'
                      : 'bg-[#f8f9fb] text-[#0d1b31] border-slate-200 hover:border-[#0d1b31]'
                  }`}
                >
                  {size}
                </button>
              );
            })}
          </div>
        )}

        <button
          type="button"
          onClick={() => onAddToCart(product, activeSize)}
          className="mt-3 w-full max-w-[162px] h-9 bg-[#0d1b31] hover:bg-[#162a4a] text-white text-[13px] font-semibold rounded-[4px] inline-flex items-center justify-center gap-1.5 transition-colors active:scale-[0.98] cursor-pointer"
        >
          <ShoppingCart className="w-3.5 h-3.5 stroke-[2.2]" />
          <span>Add to Cart</span>
        </button>
      </div>
    </article>
  );
}
