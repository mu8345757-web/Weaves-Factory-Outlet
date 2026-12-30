import { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Heart,
  MapPin,
  Minus,
  Package,
  Phone,
  Plus,
  ShoppingCart,
  Trash2,
  Truck,
  X,
} from 'lucide-react';
import { formatPKR, PRODUCTS } from '../data/catalog';
import { CartItem, InfoModalType, Order, Product } from '../types';
import { GarmentArt } from './GarmentArt';

/* ---------- Product Quick-View Modal ---------- */
interface QuickViewModalProps {
  product: Product | null;
  isWishlisted: boolean;
  onClose: () => void;
  onToggleWishlist: (id: string) => void;
  onAddToCart: (product: Product, size: string, color: string, quantity: number) => void;
}

export function QuickViewModal({
  product,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onAddToCart,
}: QuickViewModalProps) {
  const [selectedSize, setSelectedSize] = useState(product?.sizes[1] || product?.sizes[0] || 'M');
  const [selectedColor, setSelectedColor] = useState(product?.colors[0]?.name || '');
  const [qty, setQty] = useState(1);

  if (!product) return null;

  const activeSize = product.sizes.includes(selectedSize) ? selectedSize : product.sizes[0];
  const activeColor = product.colors.some((c) => c.name === selectedColor)
    ? selectedColor
    : product.colors[0].name;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0d1b31]/65 backdrop-blur-[2px] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="relative bg-white rounded-md shadow-2xl w-full max-w-[780px] overflow-hidden grid grid-cols-1 md:grid-cols-2 animate-fade-in max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product view"
          className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-white/95 border border-slate-200 text-[#0d1b31] hover:bg-[#0d1b31] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Image side */}
        <div className="relative bg-[#f4f5f7] min-h-[280px] md:min-h-[420px] flex items-center justify-center overflow-hidden">
          {product.image ? (
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top"
            />
          ) : (
            <div className="w-56 h-56 p-4">
              <GarmentArt
                kind={product.garment || 'shirt'}
                color={product.garmentColor || '#172744'}
              />
            </div>
          )}
          {product.discountPercent > 0 && (
            <span className="absolute top-3 left-3 w-11 h-11 rounded-full bg-[#0d1b31] text-white text-xs font-bold flex items-center justify-center tabular-nums">
              -{product.discountPercent}%
            </span>
          )}
        </div>

        {/* Details side */}
        <div className="p-6 flex flex-col justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500 capitalize">
              {product.category.replace('-', ' ')} · {product.fit}
            </p>
            <h2 className="mt-1 font-display text-2xl font-bold text-[#0d1b31]">
              {product.name}
            </h2>

            <div className="mt-2.5 flex items-baseline gap-2.5 tabular-nums">
              <span className="text-2xl font-extrabold text-[#dba532]">
                {formatPKR(product.price)}
              </span>
              <span className="text-sm font-medium text-slate-400 line-through">
                {formatPKR(product.originalPrice)}
              </span>
            </div>

            <p className="mt-3 text-sm text-slate-600 leading-relaxed">{product.description}</p>

            <p className="mt-2.5 text-xs text-slate-500">
              Fabric: <span className="font-semibold text-[#0d1b31]">{product.fabric}</span>
            </p>

            {/* Color selector */}
            <div className="mt-4">
              <p className="text-xs font-bold text-[#0d1b31] mb-2">
                Color: <span className="font-medium text-slate-600">{activeColor}</span>
              </p>
              <div className="flex items-center gap-2">
                {product.colors.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setSelectedColor(c.name)}
                    aria-label={c.name}
                    className={`w-7 h-7 rounded-full border-2 transition-all cursor-pointer ${
                      activeColor === c.name
                        ? 'border-[#e6b84c] scale-110 ring-2 ring-[#e6b84c]/40'
                        : 'border-slate-300'
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            </div>

            {/* Size selector */}
            <div className="mt-4">
              <p className="text-xs font-bold text-[#0d1b31] mb-2">Select Size</p>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[42px] h-9 px-3 rounded text-xs font-bold border transition-colors cursor-pointer ${
                      activeSize === size
                        ? 'bg-[#0d1b31] text-white border-[#0d1b31]'
                        : 'bg-white text-[#0d1b31] border-slate-300 hover:border-[#0d1b31]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-200 space-y-3">
            <div className="flex items-center gap-3">
              <div className="inline-flex items-center border border-slate-300 rounded">
                <button
                  type="button"
                  onClick={() => setQty((prev) => Math.max(1, prev - 1))}
                  aria-label="Decrease quantity"
                  className="w-9 h-10 flex items-center justify-center text-[#0d1b31] hover:bg-slate-100 cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-9 text-center text-sm font-bold tabular-nums">{qty}</span>
                <button
                  type="button"
                  onClick={() => setQty((prev) => prev + 1)}
                  aria-label="Increase quantity"
                  className="w-9 h-10 flex items-center justify-center text-[#0d1b31] hover:bg-slate-100 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, activeSize, activeColor, qty);
                  onClose();
                }}
                className="flex-1 h-10 bg-[#0d1b31] hover:bg-[#162a4a] text-white text-sm font-bold rounded flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>Add to Cart</span>
              </button>

              <button
                type="button"
                onClick={() => onToggleWishlist(product.id)}
                aria-label="Toggle wishlist"
                className={`w-10 h-10 rounded border flex items-center justify-center transition-colors cursor-pointer ${
                  isWishlisted
                    ? 'border-rose-300 bg-rose-50 text-rose-600'
                    : 'border-slate-300 text-[#0d1b31] hover:border-[#0d1b31]'
                }`}
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            <p className="flex items-center gap-1.5 text-xs text-slate-600">
              <Truck className="w-3.5 h-3.5 text-[#dba532]" />
              Free Delivery All Over Pakistan · Cash on Delivery Available
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Cart Slide-Over Drawer ---------- */
interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, size: string, color: string, delta: number) => void;
  onRemoveItem: (productId: string, size: string, color: string) => void;
  onPlaceOrder: (details: {
    customerName: string;
    phone: string;
    city: string;
    address: string;
    totalOverride?: number;
  }) => Order;
  onProceedToCheckout?: () => void;
  onSelectProduct?: (product: Product) => void;
}

export function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onPlaceOrder,
  onProceedToCheckout,
  onSelectProduct,
}: CartDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Faisalabad');
  const [address, setAddress] = useState('');
  const [formError, setFormError] = useState('');

  if (!open) return null;

  const resolved = items
    .map((item) => {
      const product = PRODUCTS.find((p) => p.id === item.productId);
      return product ? { ...item, product } : null;
    })
    .filter(Boolean) as Array<CartItem & { product: Product }>;

  const subtotal = resolved.reduce(
    (sum, entry) => sum + (entry.unitPrice ?? entry.product.price) * entry.quantity,
    0
  );

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !city.trim() || !address.trim()) {
      setFormError('Please fill in all delivery fields.');
      return;
    }
    setFormError('');
    const order = onPlaceOrder({
      customerName: name.trim(),
      phone: phone.trim(),
      city: city.trim(),
      address: address.trim(),
    });
    setConfirmedOrder(order);
    setStep('confirmed');
    setName('');
    setPhone('');
    setAddress('');
  };

  const handleClose = () => {
    onClose();
    window.setTimeout(() => setStep('cart'), 200);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#0d1b31]/55 flex justify-end" onClick={handleClose}>
      <aside
        className="w-full max-w-[420px] bg-white h-full shadow-2xl flex flex-col animate-slide-in-right"
        onClick={(e) => e.stopPropagation()}
        aria-label="Shopping Cart"
      >
        {/* Header */}
        <div className="px-5 py-4 bg-[#0d1b31] text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingCart className="w-5 h-5 text-[#e6b84c]" />
            <h2 className="text-base font-bold">
              {step === 'cart'
                ? 'Your Cart'
                : step === 'checkout'
                ? 'Cash on Delivery Checkout'
                : 'Order Confirmed'}
            </h2>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close cart"
            className="p-1 text-white hover:text-[#e6b84c] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5">
          {step === 'confirmed' && confirmedOrder ? (
            <div className="text-center py-8 space-y-4">
              <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto" />
              <div>
                <h3 className="text-xl font-bold text-[#0d1b31]">Thank you for your order!</h3>
                <p className="text-sm text-slate-600 mt-1">
                  Order <span className="font-bold text-[#0d1b31]">{confirmedOrder.id}</span> has
                  been confirmed and is preparing for dispatch.
                </p>
              </div>
              <div className="bg-[#f4f5f7] rounded-md p-4 text-left text-sm space-y-1.5">
                <p className="font-bold text-[#0d1b31]">{confirmedOrder.customerName}</p>
                <p className="text-slate-600">{confirmedOrder.phone}</p>
                <p className="text-slate-600">
                  {confirmedOrder.address}, {confirmedOrder.city}
                </p>
                <div className="pt-2 mt-2 border-t border-slate-200 flex justify-between font-bold text-[#0d1b31] tabular-nums">
                  <span>Cash on Delivery</span>
                  <span>{formatPKR(confirmedOrder.total)}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={handleClose}
                className="w-full h-10 bg-[#0d1b31] hover:bg-[#162a4a] text-white text-sm font-bold rounded cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          ) : step === 'checkout' ? (
            <form onSubmit={handleCheckoutSubmit} className="space-y-4">
              <div className="bg-[#f4f5f7] rounded-md p-3.5 text-sm flex items-center justify-between">
                <span className="text-slate-600 font-medium">
                  {resolved.reduce((n, r) => n + r.quantity, 0)} item(s) · Free Delivery
                </span>
                <span className="font-extrabold text-[#0d1b31] tabular-nums">
                  {formatPKR(subtotal)}
                </span>
              </div>

              {formError && (
                <p className="text-xs font-semibold text-rose-600 bg-rose-50 px-3 py-2 rounded">
                  {formError}
                </p>
              )}

              <div>
                <label className="block text-xs font-bold text-[#0d1b31] mb-1">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Muhammad Usman"
                  className="w-full h-10 px-3 text-sm border border-slate-300 rounded focus:outline-none focus:border-[#0d1b31]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0d1b31] mb-1">Phone Number</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="03XX-XXXXXXX"
                  className="w-full h-10 px-3 text-sm border border-slate-300 rounded focus:outline-none focus:border-[#0d1b31]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0d1b31] mb-1">City</label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Faisalabad, Lahore, Karachi..."
                  className="w-full h-10 px-3 text-sm border border-slate-300 rounded focus:outline-none focus:border-[#0d1b31]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#0d1b31] mb-1">
                  Complete Delivery Address
                </label>
                <textarea
                  rows={3}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House / Street / Sector / Landmark"
                  className="w-full p-3 text-sm border border-slate-300 rounded focus:outline-none focus:border-[#0d1b31]"
                />
              </div>

              <div className="flex gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setStep('cart')}
                  className="h-10 px-4 border border-slate-300 text-sm font-semibold text-[#0d1b31] rounded hover:bg-slate-50 cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="flex-1 h-10 bg-[#e6b84c] hover:bg-[#d9a738] text-[#0d1b31] text-sm font-bold rounded cursor-pointer"
                >
                  Confirm Order (COD)
                </button>
              </div>
            </form>
          ) : resolved.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-14 space-y-3">
              <ShoppingCart className="w-12 h-12 text-slate-300" />
              <p className="text-base font-bold text-[#0d1b31]">Your cart is empty</p>
              <p className="text-sm text-slate-500 max-w-[240px]">
                Add shirts, polos, tracksuits, or jackets to enjoy free delivery all over Pakistan.
              </p>
              <button
                type="button"
                onClick={handleClose}
                className="mt-2 px-5 h-9 bg-[#0d1b31] text-white text-sm font-semibold rounded cursor-pointer"
              >
                Browse Products
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              {resolved.map((entry) => (
                <div
                  key={`${entry.productId}-${entry.size}-${entry.color}`}
                  className="flex gap-3 pb-4 border-b border-slate-100"
                >
                  <div className="w-20 h-20 rounded bg-[#f4f5f7] overflow-hidden shrink-0 flex items-center justify-center">
                    {entry.product.image ? (
                      <img
                        src={entry.product.image}
                        alt={entry.product.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover object-top"
                      />
                    ) : (
                      <div className="w-14 h-14">
                        <GarmentArt
                          kind={entry.product.garment || 'shirt'}
                          color={entry.product.garmentColor || '#172744'}
                        />
                      </div>
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-sm font-bold text-[#0d1b31] truncate">
                        {entry.product.name}
                      </h3>
                      <button
                        type="button"
                        onClick={() =>
                          onRemoveItem(entry.productId, entry.size, entry.color)
                        }
                        aria-label={`Remove ${entry.product.name}`}
                        className="text-slate-400 hover:text-rose-600 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      Size {entry.size} · {entry.color}
                    </p>
                    <div className="mt-2.5 flex items-center justify-between">
                      <div className="inline-flex items-center border border-slate-200 rounded">
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQty(entry.productId, entry.size, entry.color, -1)
                          }
                          aria-label="Decrease quantity"
                          className="w-7 h-7 flex items-center justify-center hover:bg-slate-100 cursor-pointer"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-7 text-center text-xs font-bold tabular-nums">
                          {entry.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateQty(entry.productId, entry.size, entry.color, 1)
                          }
                          aria-label="Increase quantity"
                          className="w-7 h-7 flex items-center justify-center hover:bg-slate-100 cursor-pointer"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="text-sm font-extrabold text-[#dba532] tabular-nums">
                        {formatPKR((entry.unitPrice ?? entry.product.price) * entry.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {/* Complete your order upsell strip */}
              {(() => {
                const cartIds = new Set(resolved.map((r) => r.productId));
                const suggestions = PRODUCTS.filter(
                  (p) => !cartIds.has(p.id) && Boolean(p.image)
                ).slice(0, 3);
                if (suggestions.length === 0) return null;
                return (
                  <div className="pt-3 space-y-3">
                    <h3 className="text-[14px] font-bold text-[#0d1b31]">
                      Complete your order
                    </h3>
                    <div className="space-y-3">
                      {suggestions.map((suggestion) => (
                        <div
                          key={suggestion.id}
                          className="flex items-center gap-3"
                        >
                          <div className="w-14 h-16 rounded-md bg-[#f4f5f7] border border-slate-200 overflow-hidden shrink-0">
                            <img
                              src={suggestion.image}
                              alt={suggestion.name}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover object-top"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <p className="text-[12.5px] font-semibold text-[#0d1b31] line-clamp-2 leading-snug">
                              {suggestion.name}
                            </p>
                            <p className="text-[12px] font-bold text-slate-600 mt-0.5 tabular-nums">
                              {formatPKR(suggestion.price)}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => {
                              onClose();
                              onSelectProduct?.(suggestion);
                            }}
                            className="shrink-0 h-8 px-3 rounded-full border border-[#0d1b31] text-[#0d1b31] hover:bg-[#0d1b31] hover:text-white text-[11px] font-bold transition-colors cursor-pointer whitespace-nowrap"
                          >
                            View full details
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </div>
          )}
        </div>

        {/* Cart Footer */}
        {step === 'cart' && resolved.length > 0 && (
          <div className="p-5 border-t border-slate-200 bg-slate-50 space-y-3">
            <div className="flex items-center justify-between text-base font-extrabold text-[#0d1b31] tabular-nums">
              <span>Subtotal</span>
              <span>{formatPKR(subtotal)}</span>
            </div>
            <p className="text-[12px] text-slate-500">
              {subtotal >= 4000
                ? 'You unlocked Free Delivery all over Pakistan.'
                : `Add ${formatPKR(4000 - subtotal)} more for Free Delivery.`}
            </p>
            <button
              type="button"
              onClick={() => {
                if (onProceedToCheckout) {
                  onClose();
                  onProceedToCheckout();
                } else {
                  setStep('checkout');
                }
              }}
              className="w-full h-11 rounded-full bg-[#0d1b31] hover:bg-[#162a4a] text-white text-sm font-bold transition-colors cursor-pointer"
            >
              Checkout
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}

/* ---------- Wishlist Drawer ---------- */
interface WishlistDrawerProps {
  open: boolean;
  wishlistIds: string[];
  onClose: () => void;
  onRemove: (id: string) => void;
  onMoveToCart: (product: Product) => void;
}

export function WishlistDrawer({
  open,
  wishlistIds,
  onClose,
  onRemove,
  onMoveToCart,
}: WishlistDrawerProps) {
  if (!open) return null;

  const saved = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="fixed inset-0 z-50 bg-[#0d1b31]/55 flex justify-end" onClick={onClose}>
      <aside
        className="w-full max-w-[390px] bg-white h-full shadow-2xl flex flex-col animate-slide-in-right"
        onClick={(e) => e.stopPropagation()}
        aria-label="Saved Wishlist"
      >
        <div className="px-5 py-4 bg-[#0d1b31] text-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-[#e6b84c]" />
            <h2 className="text-base font-bold">Saved Items ({saved.length})</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close wishlist"
            className="p-1 text-white hover:text-[#e6b84c] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5">
          {saved.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-2.5">
              <Heart className="w-11 h-11 text-slate-300" />
              <p className="font-bold text-[#0d1b31]">No saved items yet</p>
              <p className="text-sm text-slate-500">
                Tap the heart icon on any product to save it for later.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {saved.map((product) => (
                <div
                  key={product.id}
                  className="flex gap-3 pb-4 border-b border-slate-100 items-center"
                >
                  <div className="w-16 h-16 rounded bg-[#f4f5f7] overflow-hidden shrink-0 flex items-center justify-center">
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
                    <h3 className="text-sm font-bold text-[#0d1b31] truncate">{product.name}</h3>
                    <p className="text-sm font-extrabold text-[#dba532] tabular-nums">
                      {formatPKR(product.price)}
                    </p>
                    <div className="mt-1.5 flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onMoveToCart(product)}
                        className="text-xs font-bold text-[#0d1b31] hover:text-[#dba532] underline cursor-pointer"
                      >
                        Add to Cart
                      </button>
                      <button
                        type="button"
                        onClick={() => onRemove(product.id)}
                        className="text-xs font-medium text-slate-400 hover:text-rose-600 cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}

/* ---------- Info / Account / Contact / Policy Modals ---------- */
interface InfoModalProps {
  modal: InfoModalType;
  orders: Order[];
  onClose: () => void;
  onShowToast: (msg: string) => void;
}

export function InfoModal({ modal, orders, onClose, onShowToast }: InfoModalProps) {
  const [contactName, setContactName] = useState('');
  const [contactPhone, setContactPhone] = useState('');
  const [contactMessage, setContactMessage] = useState('');

  if (!modal) return null;

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactMessage.trim()) {
      onShowToast('Please enter your name and message.');
      return;
    }
    setContactName('');
    setContactPhone('');
    setContactMessage('');
    onShowToast('Message received! Our Faisalabad team will contact you shortly.');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0d1b31]/65 backdrop-blur-[2px] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-md shadow-2xl w-full max-w-[560px] max-h-[85vh] overflow-y-auto animate-fade-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 bg-[#0d1b31] text-white flex items-center justify-between">
          <h2 className="font-display text-xl font-bold">
            {modal === 'about' && 'About Weaves Factory Outlet'}
            {modal === 'contact' && 'Contact Us'}
            {modal === 'account' && 'My Orders & Account'}
            {modal === 'privacy' && 'Privacy Policy'}
            {modal === 'terms' && 'Terms & Conditions'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="text-white hover:text-[#e6b84c] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 text-sm text-slate-700 leading-relaxed space-y-4">
          {modal === 'about' && (
            <>
              <p>
                Based in Faisalabad — Pakistan&apos;s textile capital —{' '}
                <strong className="text-[#0d1b31]">Weaves Factory Outlet</strong> brings factory-direct
                craftsmanship straight to your wardrobe. Every shirt, polo, tracksuit, jacket, and pair
                of denim is cut from carefully inspected cotton, pique, and twill fabrics.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="p-4 rounded bg-[#f4f5f7]">
                  <p className="font-bold text-[#0d1b31]">Visit Our Outlet</p>
                  <p className="text-xs text-slate-600 mt-1">
                    G455+HRX, Chak 117 Jb Dhanola, Faisalabad, Pakistan
                  </p>
                </div>
                <div className="p-4 rounded bg-[#f4f5f7]">
                  <p className="font-bold text-[#0d1b31]">Store Hours</p>
                  <p className="text-xs text-slate-600 mt-1">Open Daily · Closes 11 PM</p>
                </div>
              </div>
            </>
          )}

          {modal === 'contact' && (
            <>
              <div className="space-y-2 text-xs bg-[#f4f5f7] p-4 rounded">
                <p className="flex items-center gap-2 text-[#0d1b31] font-semibold">
                  <MapPin className="w-4 h-4 text-[#dba532]" />
                  G455+HRX, Chak 117 Jb Dhanola, Faisalabad, Pakistan
                </p>
                <p className="flex items-center gap-2 text-[#0d1b31] font-semibold">
                  <Clock className="w-4 h-4 text-[#dba532]" />
                  Open Daily · Closes 11 PM
                </p>
                <p className="flex items-center gap-2 text-[#0d1b31] font-semibold">
                  <Phone className="w-4 h-4 text-[#dba532]" />
                  Customer Support · Free Delivery All Over Pakistan
                </p>
              </div>
              <form onSubmit={handleContactSubmit} className="space-y-3">
                <input
                  type="text"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="Your Name"
                  className="w-full h-10 px-3 border border-slate-300 rounded text-sm focus:outline-none focus:border-[#0d1b31]"
                />
                <input
                  type="tel"
                  value={contactPhone}
                  onChange={(e) => setContactPhone(e.target.value)}
                  placeholder="Phone / WhatsApp Number"
                  className="w-full h-10 px-3 border border-slate-300 rounded text-sm focus:outline-none focus:border-[#0d1b31]"
                />
                <textarea
                  rows={3}
                  value={contactMessage}
                  onChange={(e) => setContactMessage(e.target.value)}
                  placeholder="How can we help you?"
                  className="w-full p-3 border border-slate-300 rounded text-sm focus:outline-none focus:border-[#0d1b31]"
                />
                <button
                  type="submit"
                  className="w-full h-10 bg-[#0d1b31] hover:bg-[#162a4a] text-white font-bold rounded cursor-pointer"
                >
                  Send Message
                </button>
              </form>
            </>
          )}

          {modal === 'account' && (
            <>
              {orders.length === 0 ? (
                <div className="text-center py-8 space-y-2">
                  <Package className="w-10 h-10 text-slate-300 mx-auto" />
                  <p className="font-bold text-[#0d1b31]">No orders placed yet</p>
                  <p className="text-xs text-slate-500">
                    Your Cash on Delivery orders will appear here after checkout.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {orders.map((order) => (
                    <div
                      key={order.id}
                      className="p-4 rounded border border-slate-200 bg-[#f9fafb] space-y-1.5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-[#0d1b31]">{order.id}</span>
                        <span className="text-xs font-semibold text-emerald-700">
                          {order.status}
                        </span>
                      </div>
                      <p className="text-xs text-slate-500">
                        {order.date} · {order.city}
                      </p>
                      <p className="text-xs text-slate-700">
                        {order.items
                          .map((i) => `${i.name} (${i.size} × ${i.quantity})`)
                          .join(', ')}
                      </p>
                      <p className="text-sm font-extrabold text-[#dba532] tabular-nums">
                        Total: {formatPKR(order.total)}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </>
          )}

          {modal === 'privacy' && (
            <>
              <p>
                Weaves Factory Outlet collects only the delivery details you provide (name, phone,
                city, and shipping address) to process and dispatch your orders across Pakistan.
              </p>
              <p>
                We do not sell, rent, or trade customer contact information to third parties. Order
                history is saved locally in your browser for quick reference.
              </p>
            </>
          )}

          {modal === 'terms' && (
            <>
              <p>
                All prices listed on Weaves Factory Outlet are in Pakistani Rupees (PKR). Free
                nationwide Cash on Delivery applies to all standard orders across Pakistan.
              </p>
              <p>
                Unworn items with original tags may be exchanged within 7 days of delivery. Contact
                our Faisalabad store team for sizing assistance or exchanges.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
