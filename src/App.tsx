/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CheckCircle2,
  Headphones,
  ShieldCheck,
  Store,
  Tag,
} from 'lucide-react';
import { AboutView } from './components/AboutView';
import { AccountView } from './components/AccountView';
import { CategoriesView } from './components/CategoriesView';
import { CheckoutView } from './components/CheckoutView';
import { ContactView } from './components/ContactView';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroCarousel } from './components/HeroCarousel';
import { OffersView } from './components/OffersView';
import { ProductCard } from './components/ProductCard';
import { ProductDetailView } from './components/ProductDetailView';
import { PromoBanners } from './components/PromoBanners';
import { SearchDrawer } from './components/SearchDrawer';
import { ShopView } from './components/ShopView';
import {
  CartDrawer,
  InfoModal,
  QuickViewModal,
  WishlistDrawer,
} from './components/StoreOverlays';
import { CATEGORIES, PRODUCTS } from './data/catalog';
import {
  CartItem,
  CategoryId,
  InfoModalType,
  NavTab,
  Order,
  Product,
  UserAccount,
} from './types';

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('shop');
  const [selectedCategory, setSelectedCategory] = useState<CategoryId | 'all'>('all');
  const [offersOnly, setOffersOnly] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [shopResetKey, setShopResetKey] = useState(0);

  const [cart, setCart] = useState<CartItem[]>(() => readStorage('weaves_cart_v1', []));
  const [wishlist, setWishlist] = useState<string[]>(() =>
    readStorage('weaves_wishlist_v1', [])
  );
  const [orders, setOrders] = useState<Order[]>(() => readStorage('weaves_orders_v1', []));
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(() =>
    readStorage('weaves_user_v1', null)
  );
  const [recentlyViewed, setRecentlyViewed] = useState<string[]>(() =>
    readStorage('weaves_recently_viewed_v1', [])
  );

  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [infoModal, setInfoModal] = useState<InfoModalType>(null);
  const [toast, setToast] = useState<string | null>(null);

  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem('weaves_cart_v1', JSON.stringify(cart));
    } catch {
      // ignore storage quota failures
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem('weaves_wishlist_v1', JSON.stringify(wishlist));
    } catch {
      // ignore
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      window.localStorage.setItem('weaves_orders_v1', JSON.stringify(orders));
    } catch {
      // ignore
    }
  }, [orders]);

  useEffect(() => {
    try {
      if (currentUser) {
        window.localStorage.setItem('weaves_user_v1', JSON.stringify(currentUser));
      } else {
        window.localStorage.removeItem('weaves_user_v1');
      }
    } catch {
      // ignore
    }
  }, [currentUser]);

  const showToast = (msg: string) => {
    setToast(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2800);
  };

  useEffect(() => {
    try {
      window.localStorage.setItem(
        'weaves_recently_viewed_v1',
        JSON.stringify(recentlyViewed)
      );
    } catch {
      // ignore
    }
  }, [recentlyViewed]);

  const recordRecentlyViewed = (productId: string) => {
    setRecentlyViewed((prev) =>
      [productId, ...prev.filter((id) => id !== productId)].slice(0, 10)
    );
  };

  const handleOpenProduct = (product: Product) => {
    recordRecentlyViewed(product.id);
    setActiveProduct(product);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenQuickViewModal = (product: Product) => {
    recordRecentlyViewed(product.id);
    setQuickViewProduct(product);
  };

  const handleSelectTab = (tab: NavTab) => {
    setActiveProduct(null);
    setActiveTab(tab);
    if (tab === 'contact') {
      setSelectedCategory('all');
      setOffersOnly(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (tab === 'about') {
      setSelectedCategory('all');
      setOffersOnly(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (tab === 'home') {
      setSelectedCategory('all');
      setOffersOnly(false);
      setSearchQuery('');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (tab === 'shop') {
      setSelectedCategory('all');
      setOffersOnly(false);
      setShopResetKey((k) => k + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (tab === 'categories') {
      setSelectedCategory('all');
      setOffersOnly(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (tab === 'offers') {
      setSelectedCategory('all');
      setOffersOnly(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectCategory = (cat: CategoryId) => {
    setActiveProduct(null);
    setActiveTab('shop');
    setOffersOnly(false);
    setSearchQuery('');
    setSelectedCategory(cat);
    setShopResetKey((k) => k + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleHeroCta = (action: 'shop' | 'offers' | CategoryId) => {
    if (action === 'shop') {
      handleSelectTab('shop');
    } else if (action === 'offers') {
      handleSelectTab('offers');
    } else {
      handleSelectCategory(action);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setActiveProduct(null);
      setActiveTab('shop');
      setSelectedCategory('all');
      setOffersOnly(false);
    }
  };

  const handleAddToCart = (
    product: Product,
    size?: string,
    color?: string,
    quantity = 1
  ) => {
    const chosenSize = size || product.sizes[1] || product.sizes[0] || 'M';
    const chosenColor = color || product.colors[0]?.name || 'Standard';

    setCart((prev) => {
      const idx = prev.findIndex(
        (i) =>
          i.productId === product.id &&
          i.size === chosenSize &&
          i.color === chosenColor
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity };
        return next;
      }
      return [
        ...prev,
        {
          productId: product.id,
          size: chosenSize,
          color: chosenColor,
          quantity,
          unitPrice: product.price,
        },
      ];
    });
    showToast(`${product.name} added to cart`);
  };

  const handleUpdateQty = (
    productId: string,
    size: string,
    color: string,
    delta: number
  ) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.size === size && item.color === color
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveCartItem = (productId: string, size: string, color: string) => {
    setCart((prev) =>
      prev.filter(
        (item) =>
          !(
            item.productId === productId &&
            item.size === size &&
            item.color === color
          )
      )
    );
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      showToast(exists ? 'Removed from wishlist' : 'Saved to wishlist');
      return next;
    });
  };

  const handlePlaceOrder = (details: {
    customerName: string;
    phone: string;
    city: string;
    address: string;
    totalOverride?: number;
  }): Order => {
    const orderItems = cart
      .map((item) => {
        const product = PRODUCTS.find((p) => p.id === item.productId);
        if (!product) return null;
        return {
          name: product.name,
          size: item.size,
          color: item.color,
          quantity: item.quantity,
          price: item.unitPrice ?? product.price,
        };
      })
      .filter(Boolean) as Order['items'];

    const itemsTotal = orderItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
    const total = details.totalOverride ?? itemsTotal;
    const orderNumber = `WFO-${1042 + orders.length}`;
    const newOrder: Order = {
      id: orderNumber,
      date: new Date().toLocaleDateString('en-PK', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
      customerName: details.customerName,
      phone: details.phone,
      city: details.city,
      address: details.address,
      items: orderItems,
      total,
      status: 'Confirmed — Preparing Shipment',
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    return newOrder;
  };

  const featuredProducts = useMemo(() => PRODUCTS.filter((p) => p.featured), []);
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  if (checkoutOpen) {
    return (
      <CheckoutView
        items={cart}
        onBackToShop={() => {
          setCheckoutOpen(false);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onPlaceOrder={handlePlaceOrder}
      />
    );
  }

  if (accountOpen) {
    return (
      <>
        <AccountView
          user={currentUser}
          orders={orders}
          wishlistCount={wishlist.length}
          onSignIn={(account) => {
            setCurrentUser(account);
          }}
          onUpdateProfile={(account) => {
            setCurrentUser(account);
          }}
          onSignOut={() => {
            setCurrentUser(null);
            showToast('Signed out successfully');
          }}
          onBackToStore={() => {
            setAccountOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenWishlist={() => {
            setAccountOpen(false);
            setWishlistOpen(true);
          }}
          onOpenModal={setInfoModal}
          onShowToast={showToast}
        />

        <InfoModal
          modal={infoModal}
          orders={orders}
          onClose={() => setInfoModal(null)}
          onShowToast={showToast}
        />

        {toast && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-5 right-5 z-50 bg-[#0d1b31] text-white px-4 py-2.5 rounded-md shadow-xl border border-[#e6b84c]/40 flex items-center gap-2 text-sm font-medium animate-fade-in"
          >
            <CheckCircle2 className="w-4 h-4 text-[#e6b84c] shrink-0" />
            <span>{toast}</span>
          </div>
        )}
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#0d1b31]">
      <Header
        activeTab={activeTab}
        searchQuery={searchQuery}
        onSearchChange={(q) => {
          setSearchQuery(q);
          if (q.trim()) {
            setActiveProduct(null);
            if (
              activeTab === 'home' ||
              activeTab === 'categories' ||
              activeTab === 'about' ||
              activeTab === 'offers' ||
              activeTab === 'contact'
            ) {
              setActiveTab('shop');
            }
          }
        }}
        onSearchSubmit={handleSearchSubmit}
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        onSelectTab={handleSelectTab}
        onSelectCategory={handleSelectCategory}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenAccount={() => {
          setAccountOpen(true);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenSearch={() => setSearchOpen(true)}
        onShowToast={showToast}
        isSignedIn={Boolean(currentUser)}
      />

      <main className="flex-1">
        {activeProduct ? (
          <ProductDetailView
            product={activeProduct}
            wishlist={wishlist}
            recentlyViewedIds={recentlyViewed}
            onToggleWishlist={handleToggleWishlist}
            onAddToCart={handleAddToCart}
            onOpenCart={() => setCartOpen(true)}
            onSelectProduct={handleOpenProduct}
            onQuickViewModal={handleOpenQuickViewModal}
            onGoHome={() => handleSelectTab('home')}
            onGoShop={() => handleSelectTab('shop')}
            onSelectCategory={handleSelectCategory}
          />
        ) : activeTab === 'home' ? (
          <>
            {/* Hero Banner Carousel */}
            <HeroCarousel onCtaAction={handleHeroCta} />

            {/* 8 Category Thumbnail Cards */}
            <section
              className="max-w-[1220px] mx-auto px-4 sm:px-6 pt-5 pb-2"
              aria-label="Shop by Category"
            >
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-3.5">
                {CATEGORIES.map((category) => (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => handleSelectCategory(category.id)}
                    className="group rounded-md border border-slate-200 bg-[#f4f5f7] hover:border-[#e6b84c]/80 hover:shadow-md overflow-hidden transition-all duration-200 cursor-pointer flex flex-col items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e6b84c]"
                  >
                    <div className="w-full h-[116px] sm:h-[126px] overflow-hidden bg-[#f4f5f7]">
                      <img
                        src={category.image}
                        alt={category.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-[1.06] transition-transform duration-200"
                        style={{
                          objectPosition: category.imageObjectPosition || '50% 50%',
                        }}
                      />
                    </div>
                    <div className="w-full py-2 px-2 bg-white border-t border-slate-100 text-center">
                      <span className="text-[13.5px] font-bold text-[#0d1b31] group-hover:text-[#b88920] transition-colors">
                        {category.name}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* Featured Products Section */}
            <section className="max-w-[1220px] mx-auto px-4 sm:px-6 pt-7 pb-2">
              <div className="flex items-center justify-center gap-4 sm:gap-6 mb-5">
                <span className="h-[1px] flex-1 max-w-[180px] bg-[#e6b84c]/70" aria-hidden="true" />
                <h2 className="text-[22px] sm:text-[26px] font-extrabold text-[#0d1b31] tracking-tight whitespace-nowrap">
                  Featured Products
                </h2>
                <span className="h-[1px] flex-1 max-w-[180px] bg-[#e6b84c]/70" aria-hidden="true" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {featuredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    isWishlisted={wishlist.includes(product.id)}
                    onToggleWishlist={handleToggleWishlist}
                    onQuickView={handleOpenProduct}
                    onQuickViewModal={handleOpenQuickViewModal}
                    onAddToCart={(p, size) => handleAddToCart(p, size)}
                  />
                ))}
              </div>
            </section>

            {/* Two-Column Promotional Banners */}
            <PromoBanners
              onViewOffers={() => handleSelectTab('offers')}
              onShopAll={() => handleSelectTab('shop')}
            />

            {/* Why Choose Weaves? Trust Strip */}
            <section className="max-w-[1220px] mx-auto px-4 sm:px-6 pt-3 pb-7">
              <div className="flex items-center justify-center gap-4 sm:gap-6 mb-5">
                <span className="h-[1px] flex-1 max-w-[200px] bg-[#e6b84c]/70" aria-hidden="true" />
                <h2 className="text-[22px] sm:text-[26px] font-extrabold text-[#0d1b31] tracking-tight whitespace-nowrap">
                  Why Choose Weaves?
                </h2>
                <span className="h-[1px] flex-1 max-w-[200px] bg-[#e6b84c]/70" aria-hidden="true" />
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-6 items-center">
                <div className="flex items-center justify-center gap-3 px-4">
                  <ShieldCheck className="w-9 h-9 text-[#0d1b31] shrink-0" strokeWidth={1.9} />
                  <span className="text-[14px] font-semibold text-[#0d1b31] leading-snug">
                    Premium Quality Fabrics
                  </span>
                </div>

                <div className="flex items-center justify-center gap-3 px-4 lg:border-l lg:border-[#e6b84c]/60">
                  <Tag className="w-8 h-8 text-[#0d1b31] shrink-0 -rotate-45" strokeWidth={1.9} />
                  <span className="text-[14px] font-semibold text-[#0d1b31] leading-snug">
                    Affordable Prices
                  </span>
                </div>

                <div className="flex items-center justify-center gap-3 px-4 lg:border-l lg:border-[#e6b84c]/60">
                  <Store className="w-8 h-8 text-[#0d1b31] shrink-0" strokeWidth={1.9} />
                  <span className="text-[14px] font-semibold text-[#0d1b31] leading-snug">
                    Trendy Styles
                  </span>
                </div>

                <div className="flex items-center justify-center gap-3 px-4 lg:border-l lg:border-[#e6b84c]/60">
                  <Headphones className="w-8 h-8 text-[#0d1b31] shrink-0" strokeWidth={1.9} />
                  <span className="text-[14px] font-semibold text-[#0d1b31] leading-snug">
                    Dedicated Support
                  </span>
                </div>
              </div>
            </section>
          </>
        ) : activeTab === 'categories' ? (
          <CategoriesView
            onSelectCategory={handleSelectCategory}
            onShopAll={() => handleSelectTab('shop')}
          />
        ) : activeTab === 'about' ? (
          <AboutView
            onGoHome={() => handleSelectTab('home')}
            onShopNow={() => handleSelectTab('shop')}
          />
        ) : activeTab === 'offers' ? (
          <OffersView
            onSelectOfferProduct={handleOpenProduct}
            onShopAllOffers={() => {
              setActiveProduct(null);
              setSelectedCategory('all');
              setOffersOnly(true);
              setShopResetKey((k) => k + 1);
              setActiveTab('shop');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        ) : activeTab === 'contact' ? (
          <ContactView onShowToast={showToast} />
        ) : (
          <ShopView
            key={`${shopResetKey}-${offersOnly ? 'offers' : 'all'}-${selectedCategory}`}
            initialCategories={selectedCategory === 'all' ? [] : [selectedCategory]}
            offersOnly={offersOnly}
            searchQuery={searchQuery}
            wishlist={wishlist}
            recentlyViewedIds={recentlyViewed}
            onToggleWishlist={handleToggleWishlist}
            onQuickView={handleOpenProduct}
            onQuickViewModal={handleOpenQuickViewModal}
            onAddToCart={(p, size) => handleAddToCart(p, size)}
            onClearExternalFilters={() => {
              setSelectedCategory('all');
              setOffersOnly(false);
              setSearchQuery('');
              setActiveTab('shop');
            }}
          />
        )}
      </main>

      <Footer
        onSelectTab={handleSelectTab}
        onOpenModal={setInfoModal}
        onShowToast={showToast}
      />

      {/* Interactive Drawers & Modals */}
      <QuickViewModal
        key={quickViewProduct?.id || 'closed'}
        product={quickViewProduct}
        isWishlisted={quickViewProduct ? wishlist.includes(quickViewProduct.id) : false}
        onClose={() => setQuickViewProduct(null)}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveCartItem}
        onPlaceOrder={handlePlaceOrder}
        onProceedToCheckout={() => {
          setCheckoutOpen(true);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onSelectProduct={handleOpenProduct}
      />

      <WishlistDrawer
        open={wishlistOpen}
        wishlistIds={wishlist}
        onClose={() => setWishlistOpen(false)}
        onRemove={handleToggleWishlist}
        onMoveToCart={(product) => {
          handleAddToCart(product);
          setWishlist((prev) => prev.filter((id) => id !== product.id));
        }}
      />

      <InfoModal
        modal={infoModal}
        orders={orders}
        onClose={() => setInfoModal(null)}
        onShowToast={showToast}
      />

      <SearchDrawer
        open={searchOpen}
        initialQuery={searchQuery}
        initialCategory={selectedCategory}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={handleOpenProduct}
        onViewAllResults={(query, category) => {
          setActiveProduct(null);
          setSearchQuery(query);
          setSelectedCategory(category);
          setOffersOnly(false);
          setShopResetKey((k) => k + 1);
          setActiveTab('shop');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      {/* Subtle Toast Confirmation */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 bg-[#0d1b31] text-white px-4 py-2.5 rounded-md shadow-xl border border-[#e6b84c]/40 flex items-center gap-2 text-sm font-medium animate-fade-in"
        >
          <CheckCircle2 className="w-4 h-4 text-[#e6b84c] shrink-0" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
