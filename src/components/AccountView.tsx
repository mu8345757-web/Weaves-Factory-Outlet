import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  LogOut,
  Package,
  ShoppingBag,
  User,
} from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { InfoModalType, Order, UserAccount } from '../types';
import { BrandMark } from './BrandMark';

interface AccountViewProps {
  user: UserAccount | null;
  orders: Order[];
  wishlistCount: number;
  onSignIn: (account: UserAccount) => void;
  onUpdateProfile: (account: UserAccount) => void;
  onSignOut: () => void;
  onBackToStore: () => void;
  onOpenWishlist: () => void;
  onOpenModal: (modal: InfoModalType) => void;
  onShowToast: (msg: string) => void;
}

type DashboardTab = 'orders' | 'profile';

function deriveNameFromEmail(email: string): string {
  const local = email.split('@')[0] || 'Customer';
  const cleaned = local.replace(/[._-]+/g, ' ').replace(/\d+/g, '').trim();
  if (!cleaned) return 'Weaves Member';
  return cleaned
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
    .join(' ');
}

function getInitials(name: string, email: string): string {
  const source = name.trim() || email.trim() || 'W';
  const parts = source.split(/\s+/);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return source.slice(0, 2).toUpperCase();
}

export function AccountView({
  user,
  orders,
  wishlistCount,
  onSignIn,
  onUpdateProfile,
  onSignOut,
  onBackToStore,
  onOpenWishlist,
  onOpenModal,
  onShowToast,
}: AccountViewProps) {
  // Sign-in form state
  const [nameInput, setNameInput] = useState('');
  const [emailInput, setEmailInput] = useState('');
  const [emailError, setEmailError] = useState('');
  const [marketingOptIn, setMarketingOptIn] = useState(true);

  // Dashboard state
  const [activeTab, setActiveTab] = useState<DashboardTab>('orders');
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Editable profile state
  const [profileName, setProfileName] = useState(user?.name || '');
  const [profilePhone, setProfilePhone] = useState(user?.phone || '');
  const [profileCity, setProfileCity] = useState(user?.city || 'Faisalabad');
  const [profileAddress, setProfileAddress] = useState(user?.address || '');
  const [profileMarketing, setProfileMarketing] = useState(user?.marketingOptIn ?? true);

  useEffect(() => {
    if (user) {
      setProfileName(user.name);
      setProfilePhone(user.phone);
      setProfileCity(user.city || 'Faisalabad');
      setProfileAddress(user.address);
      setProfileMarketing(user.marketingOptIn);
    }
  }, [user]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const showcaseImages = useMemo(() => {
    return PRODUCTS.filter((p) => Boolean(p.image))
      .slice(0, 5)
      .map((p) => ({ id: p.id, name: p.name, image: p.image as string }));
  }, []);

  const isValidEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

  const handleSignInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isValidEmail(emailInput)) {
      setEmailError('Please enter a valid email address.');
      return;
    }
    setEmailError('');
    const cleanEmail = emailInput.trim().toLowerCase();
    const account: UserAccount = {
      name: nameInput.trim() || deriveNameFromEmail(cleanEmail),
      email: cleanEmail,
      phone: '',
      city: 'Faisalabad',
      address: '',
      marketingOptIn,
      signedInAt: new Date().toISOString(),
    };
    setActiveTab('orders');
    onSignIn(account);
    onShowToast(`Signed in as ${account.email}`);
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    const updated: UserAccount = {
      ...user,
      name: profileName.trim() || user.name,
      phone: profilePhone.trim(),
      city: profileCity.trim() || 'Faisalabad',
      address: profileAddress.trim(),
      marketingOptIn: profileMarketing,
    };
    onUpdateProfile(updated);
    onShowToast('Profile updated successfully');
  };

  // ========================
  // LOGGED-IN DASHBOARD VIEW
  // ========================
  if (user) {
    const initials = getInitials(user.name, user.email);

    return (
      <div className="min-h-screen bg-[#f4f5f7] text-[#0d1b31] flex flex-col">
        {/* Clean Account Top Header */}
        <header className="bg-white border-b border-slate-200 sticky top-0 z-30">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6 h-[64px] flex items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={onBackToStore}
                className="cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e6b84c] rounded"
                aria-label="Back to Weaves store"
              >
                <div className="hidden sm:block">
                  <BrandMark variant="light" />
                </div>
                <div className="sm:hidden">
                  <BrandMark variant="light" compact />
                </div>
              </button>

              <button
                type="button"
                onClick={onBackToStore}
                className="hidden sm:inline-flex items-center gap-1.5 text-[12.5px] font-semibold text-slate-500 hover:text-[#0d1b31] transition-colors cursor-pointer pl-3 border-l border-slate-200"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back to store</span>
              </button>
            </div>

            {/* User Avatar Dropdown */}
            <div ref={menuRef} className="relative">
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                className="flex items-center gap-2 rounded-full pl-1 pr-2.5 py-1 hover:bg-[#f4f5f7] transition-colors cursor-pointer"
              >
                <span className="w-8 h-8 rounded-full bg-[#0d1b31] text-[#e6b84c] text-[12px] font-bold flex items-center justify-center">
                  {initials}
                </span>
                <ChevronDown
                  className={`w-4 h-4 text-slate-500 transition-transform ${
                    menuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {menuOpen && (
                <div className="absolute right-0 top-full mt-2 w-60 bg-white rounded-xl shadow-xl border border-slate-200 overflow-hidden animate-fade-in z-40">
                  <div className="px-4 py-3 border-b border-slate-100 bg-[#f8f9fb]">
                    <p className="text-[13.5px] font-bold text-[#0d1b31] truncate">
                      {user.name}
                    </p>
                    <p className="text-[12px] text-slate-500 truncate">{user.email}</p>
                  </div>
                  <div className="py-1.5 text-[13px] font-medium">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab('orders');
                        setMenuOpen(false);
                      }}
                      className="w-full px-4 py-2 text-left hover:bg-[#f4f5f7] flex items-center gap-2.5 cursor-pointer"
                    >
                      <Package className="w-4 h-4 text-slate-500" />
                      <span>Orders</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab('profile');
                        setMenuOpen(false);
                      }}
                      className="w-full px-4 py-2 text-left hover:bg-[#f4f5f7] flex items-center gap-2.5 cursor-pointer"
                    >
                      <User className="w-4 h-4 text-slate-500" />
                      <span>Profile</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        onBackToStore();
                      }}
                      className="w-full px-4 py-2 text-left hover:bg-[#f4f5f7] flex items-center gap-2.5 cursor-pointer"
                    >
                      <ShoppingBag className="w-4 h-4 text-slate-500" />
                      <span>Continue shopping</span>
                    </button>
                  </div>
                  <div className="border-t border-slate-100 py-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        onSignOut();
                      }}
                      className="w-full px-4 py-2 text-left text-[13px] font-semibold text-red-600 hover:bg-red-50 flex items-center gap-2.5 cursor-pointer"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Sign out</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Account Main Grid */}
        <main className="flex-1 max-w-[1160px] w-full mx-auto px-4 sm:px-6 py-8 md:py-10 flex flex-col md:flex-row gap-8 md:gap-12">
          {/* Left Navigation Column */}
          <aside className="w-full md:w-[190px] shrink-0">
            <nav className="flex md:flex-col gap-1.5 overflow-x-auto pb-2 md:pb-0">
              <button
                type="button"
                onClick={() => setActiveTab('orders')}
                className={`px-3.5 py-2 rounded-lg text-left text-[14.5px] transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === 'orders'
                    ? 'font-bold text-[#0d1b31] bg-white shadow-sm md:shadow-none md:bg-white/80'
                    : 'font-medium text-slate-600 hover:text-[#0d1b31] hover:bg-white/50'
                }`}
              >
                Orders
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('profile')}
                className={`px-3.5 py-2 rounded-lg text-left text-[14.5px] transition-colors whitespace-nowrap cursor-pointer ${
                  activeTab === 'profile'
                    ? 'font-bold text-[#0d1b31] bg-white shadow-sm md:shadow-none md:bg-white/80'
                    : 'font-medium text-slate-600 hover:text-[#0d1b31] hover:bg-white/50'
                }`}
              >
                Profile
              </button>

              <button
                type="button"
                onClick={onOpenWishlist}
                className="px-3.5 py-2 rounded-lg text-left text-[14.5px] font-medium text-slate-600 hover:text-[#0d1b31] hover:bg-white/50 transition-colors whitespace-nowrap flex items-center justify-between gap-2 cursor-pointer"
              >
                <span>Wishlist</span>
                {wishlistCount > 0 && (
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#e6b84c]/25 text-[#0d1b31] tabular-nums">
                    {wishlistCount}
                  </span>
                )}
              </button>

              <button
                type="button"
                onClick={onSignOut}
                className="md:mt-4 px-3.5 py-2 rounded-lg text-left text-[14px] font-medium text-slate-500 hover:text-red-600 hover:bg-red-50/70 transition-colors whitespace-nowrap flex items-center gap-2 cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                <span>Sign out</span>
              </button>
            </nav>
          </aside>

          {/* Right Panel */}
          <section className="flex-1 min-w-0 space-y-6 animate-fade-in">
            {activeTab === 'orders' ? (
              <>
                {/* Welcome Ready to Shop Card */}
                <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-8 overflow-hidden">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h1 className="text-[20px] sm:text-[22px] font-bold text-[#0d1b31]">
                        Welcome{user.name ? `, ${user.name.split(' ')[0]}` : ''}
                      </h1>
                      <p className="text-[14px] text-slate-500 mt-0.5">
                        Ready to shop?
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={onBackToStore}
                      className="self-start sm:self-auto px-5 py-2.5 rounded-full bg-[#0d1b31] hover:bg-[#162a4a] text-white text-[13.5px] font-bold transition-colors cursor-pointer shadow-sm"
                    >
                      Shop now
                    </button>
                  </div>

                  {/* Product Showcase Strip */}
                  <div className="mt-7 -mb-2 flex items-center justify-center gap-3 sm:gap-5 px-2 overflow-hidden">
                    {showcaseImages.map((item, idx) => {
                      const rotateClasses = [
                        '-rotate-6 translate-y-2 hidden sm:block',
                        '-rotate-3',
                        'rotate-1 -translate-y-1',
                        'rotate-3',
                        'rotate-6 translate-y-2 hidden sm:block',
                      ];
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={onBackToStore}
                          className={`w-[100px] sm:w-[116px] h-[116px] sm:h-[132px] rounded-xl overflow-hidden bg-[#f4f5f7] border border-slate-200/90 shadow-md shrink-0 hover:scale-105 hover:rotate-0 transition-all duration-200 cursor-pointer ${
                            rotateClasses[idx] || ''
                          }`}
                          title={item.name}
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Order History */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h2 className="text-[16px] font-bold text-[#0d1b31]">
                      Order History
                    </h2>
                    <span className="text-[12.5px] font-medium text-slate-500 tabular-nums">
                      {orders.length} {orders.length === 1 ? 'order' : 'orders'}
                    </span>
                  </div>

                  {orders.length === 0 ? (
                    <div className="bg-white rounded-2xl border border-slate-200/80 p-8 text-center space-y-2">
                      <Package className="w-8 h-8 text-slate-300 mx-auto" strokeWidth={1.6} />
                      <p className="text-[14px] font-semibold text-[#0d1b31]">
                        No orders yet
                      </p>
                      <p className="text-[13px] text-slate-500 max-w-sm mx-auto">
                        When you place an order at Weaves Factory Outlet, it will show up right here.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {orders.map((order) => (
                        <div
                          key={order.id}
                          className="bg-white rounded-2xl border border-slate-200/80 p-5 sm:p-6 shadow-xs space-y-4"
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-100">
                            <div>
                              <p className="text-[14.5px] font-bold text-[#0d1b31] tabular-nums">
                                Order #{order.id}
                              </p>
                              <p className="text-[12px] text-slate-500">{order.date}</p>
                            </div>
                            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 text-[12px] font-semibold">
                              <Check className="w-3.5 h-3.5" />
                              {order.status}
                            </span>
                          </div>

                          <div className="space-y-2">
                            {order.items.map((item, idx) => (
                              <div
                                key={`${order.id}-${idx}`}
                                className="flex items-center justify-between gap-3 text-[13.5px]"
                              >
                                <span className="text-[#0d1b31] font-medium truncate">
                                  {item.name}{' '}
                                  <span className="text-slate-500 font-normal">
                                    ({item.size}, {item.color}) × {item.quantity}
                                  </span>
                                </span>
                                <span className="font-semibold text-[#0d1b31] tabular-nums shrink-0">
                                  Rs. {(item.price * item.quantity).toLocaleString('en-PK')}
                                </span>
                              </div>
                            ))}
                          </div>

                          <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-[13px]">
                            <span className="text-slate-500">
                              Deliver to: {order.customerName}, {order.city}
                            </span>
                            <span className="text-[15px] font-extrabold text-[#b88920] tabular-nums">
                              Total: Rs. {order.total.toLocaleString('en-PK')}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </>
            ) : (
              /* Profile Tab */
              <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 sm:p-8 space-y-6">
                <div className="flex items-center gap-4 pb-5 border-b border-slate-100">
                  <div className="w-12 h-12 rounded-full bg-[#0d1b31] text-[#e6b84c] text-[16px] font-bold flex items-center justify-center shrink-0">
                    {initials}
                  </div>
                  <div className="min-w-0">
                    <h1 className="text-[19px] font-bold text-[#0d1b31] truncate">
                      {user.name}
                    </h1>
                    <p className="text-[13px] text-slate-500 truncate">{user.email}</p>
                  </div>
                </div>

                <form onSubmit={handleSaveProfile} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="block space-y-1.5">
                      <span className="text-[12.5px] font-semibold text-[#0d1b31]">
                        Full name
                      </span>
                      <input
                        type="text"
                        value={profileName}
                        onChange={(e) => setProfileName(e.target.value)}
                        className="w-full h-10 px-3.5 rounded-lg border border-slate-300 text-[13.5px] focus:outline-none focus:border-[#0d1b31]"
                      />
                    </label>

                    <label className="block space-y-1.5">
                      <span className="text-[12.5px] font-semibold text-[#0d1b31]">
                        Email address
                      </span>
                      <input
                        type="email"
                        value={user.email}
                        readOnly
                        className="w-full h-10 px-3.5 rounded-lg border border-slate-200 bg-slate-50 text-slate-500 text-[13.5px] cursor-not-allowed"
                      />
                    </label>

                    <label className="block space-y-1.5">
                      <span className="text-[12.5px] font-semibold text-[#0d1b31]">
                        Phone number
                      </span>
                      <input
                        type="tel"
                        value={profilePhone}
                        onChange={(e) => setProfilePhone(e.target.value)}
                        placeholder="03XX-XXXXXXX"
                        className="w-full h-10 px-3.5 rounded-lg border border-slate-300 text-[13.5px] focus:outline-none focus:border-[#0d1b31]"
                      />
                    </label>

                    <label className="block space-y-1.5">
                      <span className="text-[12.5px] font-semibold text-[#0d1b31]">
                        City
                      </span>
                      <input
                        type="text"
                        value={profileCity}
                        onChange={(e) => setProfileCity(e.target.value)}
                        placeholder="Faisalabad"
                        className="w-full h-10 px-3.5 rounded-lg border border-slate-300 text-[13.5px] focus:outline-none focus:border-[#0d1b31]"
                      />
                    </label>
                  </div>

                  <label className="block space-y-1.5">
                    <span className="text-[12.5px] font-semibold text-[#0d1b31]">
                      Default shipping address
                    </span>
                    <textarea
                      value={profileAddress}
                      onChange={(e) => setProfileAddress(e.target.value)}
                      rows={2}
                      placeholder="House / Street / Area"
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 text-[13.5px] focus:outline-none focus:border-[#0d1b31] resize-none"
                    />
                  </label>

                  <label className="flex items-center gap-2.5 text-[13px] text-slate-600 cursor-pointer pt-1">
                    <input
                      type="checkbox"
                      checked={profileMarketing}
                      onChange={(e) => setProfileMarketing(e.target.checked)}
                      className="w-4 h-4 rounded accent-[#0d1b31]"
                    />
                    <span>Email me with news, new arrivals, and offers</span>
                  </label>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-full bg-[#0d1b31] hover:bg-[#162a4a] text-white text-[13.5px] font-bold transition-colors cursor-pointer"
                    >
                      Save changes
                    </button>
                  </div>
                </form>
              </div>
            )}
          </section>
        </main>

        <footer className="max-w-[1160px] w-full mx-auto px-4 sm:px-6 py-6 flex flex-wrap items-center gap-5 text-[12px] text-[#b88920]">
          <button
            type="button"
            onClick={() => onOpenModal('terms')}
            className="hover:underline cursor-pointer"
          >
            Terms and policies
          </button>
          <button
            type="button"
            onClick={() => onOpenModal('privacy')}
            className="hover:underline cursor-pointer"
          >
            Privacy policy
          </button>
        </footer>
      </div>
    );
  }

  // ========================
  // SIGN-IN PAGE (LOGGED OUT)
  // ========================
  return (
    <div className="min-h-screen bg-[#f4f5f7] text-[#0d1b31] flex flex-col justify-between px-4 py-8">
      {/* Top Bar with Back Link & Centered Brand */}
      <div className="max-w-[960px] w-full mx-auto flex flex-col items-center relative">
        <button
          type="button"
          onClick={onBackToStore}
          className="self-start sm:absolute sm:left-0 sm:top-1/2 sm:-translate-y-1/2 inline-flex items-center gap-1.5 text-[13px] font-semibold text-slate-600 hover:text-[#0d1b31] transition-colors cursor-pointer mb-4 sm:mb-0"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Store</span>
        </button>

        <button
          type="button"
          onClick={onBackToStore}
          className="cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e6b84c] rounded"
          aria-label="Weaves Factory Outlet Home"
        >
          <BrandMark variant="light" />
        </button>
      </div>

      {/* Centered Sign In Card (Direct local sign-in, no OTP) */}
      <main className="w-full max-w-[430px] mx-auto my-10">
        <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-7 sm:p-9 space-y-5">
          <div className="space-y-1">
            <h1 className="text-[24px] font-bold text-[#0d1b31] tracking-tight">
              Sign in
            </h1>
            <p className="text-[13.5px] text-slate-500">
              Enter your details to access your orders and profile
            </p>
          </div>

          <form onSubmit={handleSignInSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <label
                htmlFor="account-signin-name"
                className="text-[12.5px] font-semibold text-[#0d1b31]"
              >
                Full name (optional)
              </label>
              <input
                id="account-signin-name"
                type="text"
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                placeholder="e.g. Muhammad Usman"
                className="w-full h-11 px-4 rounded-xl bg-[#f8f9fb] border border-slate-300 text-[14px] text-[#0d1b31] placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#0d1b31] focus:ring-1 focus:ring-[#0d1b31] transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="account-signin-email"
                className="text-[12.5px] font-semibold text-[#0d1b31]"
              >
                Email address
              </label>
              <div className="relative">
                <input
                  id="account-signin-email"
                  type="email"
                  value={emailInput}
                  onChange={(e) => {
                    setEmailInput(e.target.value);
                    if (emailError) setEmailError('');
                  }}
                  placeholder="you@gmail.com"
                  className="w-full h-11 pl-4 pr-12 rounded-xl bg-[#f8f9fb] border border-slate-300 text-[14px] text-[#0d1b31] placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-[#0d1b31] focus:ring-1 focus:ring-[#0d1b31] transition-colors"
                />
                <button
                  type="submit"
                  aria-label="Continue"
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg hover:bg-slate-200/70 text-[#0d1b31] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ArrowRight className="w-4 h-4" strokeWidth={2.2} />
                </button>
              </div>
              {emailError && (
                <p className="text-[12px] text-red-600 mt-1 font-medium">{emailError}</p>
              )}
            </div>

            <label className="flex items-center gap-2.5 text-[13px] text-slate-600 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={marketingOptIn}
                onChange={(e) => setMarketingOptIn(e.target.checked)}
                className="w-4 h-4 rounded accent-[#e6b84c] cursor-pointer"
              />
              <span>Email me with news and offers</span>
            </label>

            <button
              type="submit"
              className="w-full h-12 rounded-xl bg-[#0d1b31] hover:bg-[#162a4a] text-white text-[14.5px] font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm"
            >
              <span>Continue to My Account</span>
              <ArrowRight className="w-4 h-4" strokeWidth={2.2} />
            </button>
          </form>

          <p className="text-[12px] text-slate-500 pt-1">
            By continuing, you agree to our{' '}
            <button
              type="button"
              onClick={() => onOpenModal('terms')}
              className="text-[#b88920] font-semibold hover:underline cursor-pointer"
            >
              Terms of service
            </button>
            .
          </p>
        </div>

        <p className="text-center text-[11.5px] text-slate-400 mt-4">
          Saved locally on this device — no external sign-in service is enabled.
        </p>
      </main>

      {/* Bottom Privacy Policy Link */}
      <footer className="text-center">
        <button
          type="button"
          onClick={() => onOpenModal('privacy')}
          className="text-[12.5px] font-medium text-[#b88920] hover:underline cursor-pointer"
        >
          Privacy policy
        </button>
      </footer>
    </div>
  );
}
