import { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  Clock,
  Heart,
  MapPin,
  Menu,
  Search,
  ShoppingCart,
  User,
  X,
} from 'lucide-react';
import { CATEGORIES } from '../data/catalog';
import { CategoryId, NavTab } from '../types';
import {
  BrandMark,
  FacebookGlyph,
  InstagramGlyph,
  TikTokGlyph,
  YouTubeGlyph,
} from './BrandMark';

interface HeaderProps {
  activeTab: NavTab;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSearchSubmit: (e: React.FormEvent) => void;
  cartCount: number;
  wishlistCount: number;
  onSelectTab: (tab: NavTab) => void;
  onSelectCategory: (cat: CategoryId) => void;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenAccount: () => void;
  onOpenSearch?: () => void;
  onShowToast: (msg: string) => void;
  isSignedIn?: boolean;
}

export function Header({
  activeTab,
  searchQuery,
  onSearchChange,
  onSearchSubmit,
  cartCount,
  wishlistCount,
  onSelectTab,
  onSelectCategory,
  onOpenCart,
  onOpenWishlist,
  onOpenAccount,
  onOpenSearch,
  onShowToast,
  isSignedIn = false,
}: HeaderProps) {
  const [catOpen, setCatOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setCatOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSocialClick = (platform: string) => {
    onShowToast(`Follow @weavesfactoryoutlet on ${platform}`);
  };

  return (
    <header className="w-full sticky top-0 z-40 shadow-sm bg-white">
      {/* Top Info Strip */}
      <div className="bg-[#0d1b31] text-white text-[12px]">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 min-w-0">
            <MapPin className="w-3.5 h-3.5 text-[#e6b84c] shrink-0" strokeWidth={2.2} />
            <span className="truncate font-medium">
              G455+HRX, Chak 117 Jb Dhanola, Faisalabad, Pakistan
            </span>
          </div>

          <div className="hidden md:flex items-center gap-3 whitespace-nowrap shrink-0">
            <span className="h-3.5 w-[1px] bg-white/30" aria-hidden="true" />
            <div className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#e6b84c] shrink-0" strokeWidth={2.2} />
              <span className="font-medium">Open · Closes 11 PM</span>
            </div>
          </div>

          <div className="hidden sm:flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => handleSocialClick('Facebook')}
              aria-label="Facebook"
              className="text-white hover:text-[#e6b84c] transition-colors cursor-pointer"
            >
              <FacebookGlyph className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => handleSocialClick('Instagram')}
              aria-label="Instagram"
              className="text-white hover:text-[#e6b84c] transition-colors cursor-pointer"
            >
              <InstagramGlyph className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => handleSocialClick('TikTok')}
              aria-label="TikTok"
              className="text-white hover:text-[#e6b84c] transition-colors cursor-pointer"
            >
              <TikTokGlyph className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => handleSocialClick('YouTube')}
              aria-label="YouTube"
              className="text-white hover:text-[#e6b84c] transition-colors cursor-pointer"
            >
              <YouTubeGlyph className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Main White Header */}
      <div className="bg-white border-b border-slate-100">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4 md:gap-8">
          {/* Brand Logo */}
          <button
            type="button"
            onClick={() => onSelectTab('home')}
            className="shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e6b84c] rounded"
            aria-label="Weaves Factory Outlet Home"
          >
            <div className="hidden sm:block">
              <BrandMark variant="light" />
            </div>
            <div className="sm:hidden">
              <BrandMark variant="light" compact />
            </div>
          </button>

          {/* Search Bar (Desktop & Tablet) */}
          <form
            onSubmit={(e) => {
              if (onOpenSearch) {
                e.preventDefault();
                onOpenSearch();
                return;
              }
              onSearchSubmit(e);
            }}
            className="hidden md:flex flex-1 max-w-[460px] items-stretch"
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              onClick={(e) => {
                if (onOpenSearch) {
                  e.currentTarget.blur();
                  onOpenSearch();
                }
              }}
              placeholder="Search for men's clothing..."
              aria-label="Search for men's clothing"
              className="flex-1 h-10 px-4 text-sm text-[#0d1b31] placeholder:text-slate-400 bg-white border border-slate-300 border-r-0 rounded-l-md focus:outline-none focus:border-[#0d1b31] cursor-pointer"
            />
            <button
              type="submit"
              aria-label="Search"
              className="h-10 w-12 bg-[#0d1b31] hover:bg-[#162a4a] text-white flex items-center justify-center rounded-r-md transition-colors cursor-pointer shrink-0"
            >
              <Search className="w-4 h-4" strokeWidth={2.2} />
            </button>
          </form>

          {/* Utility Icons */}
          <div className="flex items-center gap-2.5 sm:gap-5 shrink-0">
            <button
              type="button"
              onClick={onOpenAccount}
              aria-label={isSignedIn ? 'My account' : 'Log in'}
              className="flex flex-col items-center justify-center px-1 py-1 text-[#0d1b31] hover:text-[#b88920] transition-colors cursor-pointer leading-none"
            >
              <User className="w-5 h-5 sm:w-[22px] sm:h-[22px]" strokeWidth={1.8} />
              <span className="hidden sm:block text-[9.5px] font-medium text-slate-500 mt-0.5">
                Account
              </span>
              <span className="hidden sm:block text-[10px] font-bold text-[#0d1b31] -mt-[1px] whitespace-nowrap">
                {isSignedIn ? 'My account' : 'Log in'}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenWishlist}
              aria-label="Wishlist"
              className="relative p-1.5 text-[#0d1b31] hover:text-[#e6b84c] transition-colors cursor-pointer"
            >
              <Heart className="w-6 h-6" strokeWidth={1.75} />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#e6b84c] text-[#0d1b31] text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {wishlistCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label="Shopping Cart"
              className="relative p-1.5 text-[#0d1b31] hover:text-[#e6b84c] transition-colors cursor-pointer"
            >
              <ShoppingCart className="w-6 h-6" strokeWidth={1.75} />
              <span className="absolute -top-0.5 -right-1 min-w-[19px] h-[19px] px-1 rounded-full bg-[#0d1b31] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle Menu"
              className="md:hidden p-1.5 text-[#0d1b31] hover:text-[#e6b84c] transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Search Bar */}
        <div className="md:hidden px-4 pb-3">
          <form
            onSubmit={(e) => {
              if (onOpenSearch) {
                e.preventDefault();
                onOpenSearch();
                return;
              }
              onSearchSubmit(e);
            }}
            className="flex items-stretch"
          >
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              onClick={(e) => {
                if (onOpenSearch) {
                  e.currentTarget.blur();
                  onOpenSearch();
                }
              }}
              placeholder="Search for men's clothing..."
              aria-label="Search for men's clothing"
              className="flex-1 h-9 px-3 text-sm text-[#0d1b31] placeholder:text-slate-400 bg-white border border-slate-300 border-r-0 rounded-l-md focus:outline-none focus:border-[#0d1b31] cursor-pointer"
            />
            <button
              type="submit"
              aria-label="Search"
              className="h-9 w-11 bg-[#0d1b31] text-white flex items-center justify-center rounded-r-md cursor-pointer"
            >
              <Search className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      {/* Primary Dark Navy Nav Bar */}
      <nav className="hidden md:block bg-[#0d1b31] text-white" aria-label="Primary Navigation">
        <div className="max-w-[1220px] mx-auto px-6 h-11 flex items-center justify-center gap-8 lg:gap-10 text-[13px] font-bold tracking-[0.06em]">
          <button
            type="button"
            onClick={() => onSelectTab('home')}
            className={`relative h-full flex items-center whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              activeTab === 'home' ? 'text-[#e6b84c]' : 'text-white hover:text-[#e6b84c]'
            }`}
          >
            HOME
            {activeTab === 'home' && (
              <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#e6b84c]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('shop')}
            className={`relative h-full flex items-center whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              activeTab === 'shop' ? 'text-[#e6b84c]' : 'text-white hover:text-[#e6b84c]'
            }`}
          >
            SHOP
            {activeTab === 'shop' && (
              <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#e6b84c]" />
            )}
          </button>

          <div ref={dropdownRef} className="relative h-full flex items-center">
            <button
              type="button"
              onClick={() => onSelectTab('categories')}
              className={`relative h-full flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                activeTab === 'categories' ? 'text-[#e6b84c]' : 'text-white hover:text-[#e6b84c]'
              }`}
            >
              <span>CATEGORIES</span>
              {activeTab === 'categories' && (
                <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#e6b84c]" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setCatOpen((prev) => !prev)}
              aria-label="Toggle categories menu"
              aria-expanded={catOpen}
              className={`ml-0.5 p-1 cursor-pointer transition-colors ${
                activeTab === 'categories' || catOpen
                  ? 'text-[#e6b84c]'
                  : 'text-white hover:text-[#e6b84c]'
              }`}
            >
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform duration-150 ${
                  catOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {catOpen && (
              <div className="absolute left-1/2 -translate-x-1/2 top-full mt-0 w-52 bg-white text-[#0d1b31] rounded-b-md shadow-xl border border-slate-200 py-1.5 z-50 animate-fade-in">
                <button
                  type="button"
                  onClick={() => {
                    onSelectTab('categories');
                    setCatOpen(false);
                  }}
                  className="w-full text-left px-4 py-2 text-[13px] font-bold text-[#b88920] border-b border-slate-100 hover:bg-[#f4f5f7] transition-colors cursor-pointer"
                >
                  All Categories
                </button>
                {CATEGORIES.map((category) => (
                  <button
                    key={category.id}
                    type="button"
                    onClick={() => {
                      onSelectCategory(category.id);
                      setCatOpen(false);
                    }}
                    className="w-full text-left px-4 py-2 text-[13px] font-semibold hover:bg-[#f4f5f7] hover:text-[#b88920] transition-colors cursor-pointer"
                  >
                    {category.name}
                  </button>
                ))}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => onSelectTab('about')}
            className={`relative h-full flex items-center whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              activeTab === 'about' ? 'text-[#e6b84c]' : 'text-white hover:text-[#e6b84c]'
            }`}
          >
            ABOUT US
            {activeTab === 'about' && (
              <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#e6b84c]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('offers')}
            className={`relative h-full flex items-center whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              activeTab === 'offers' ? 'text-[#e6b84c]' : 'text-white hover:text-[#e6b84c]'
            }`}
          >
            OFFERS
            {activeTab === 'offers' && (
              <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#e6b84c]" />
            )}
          </button>

          <button
            type="button"
            onClick={() => onSelectTab('contact')}
            className={`relative h-full flex items-center whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
              activeTab === 'contact' ? 'text-[#e6b84c]' : 'text-white hover:text-[#e6b84c]'
            }`}
          >
            CONTACT US
            {activeTab === 'contact' && (
              <span className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-[#e6b84c]" />
            )}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#0d1b31] text-white border-t border-white/10 px-4 py-3 space-y-2 animate-fade-in">
          <div className="flex flex-col gap-1 text-sm font-bold tracking-wide">
            {(['home', 'shop', 'categories', 'offers', 'about', 'contact'] as NavTab[]).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  onSelectTab(tab);
                  setMobileMenuOpen(false);
                }}
                className={`text-left py-2 px-2 rounded cursor-pointer ${
                  activeTab === tab ? 'text-[#e6b84c] bg-white/5' : 'text-white'
                }`}
              >
                {tab === 'about'
                  ? 'ABOUT US'
                  : tab === 'contact'
                  ? 'CONTACT US'
                  : tab.toUpperCase()}
              </button>
            ))}
          </div>
          <div className="pt-2 border-t border-white/10">
            <p className="px-2 text-xs font-semibold text-[#e6b84c] mb-1.5">Categories</p>
            <div className="grid grid-cols-2 gap-1">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    onSelectCategory(cat.id);
                    setMobileMenuOpen(false);
                  }}
                  className="text-left text-xs font-medium py-1.5 px-2 text-slate-200 hover:text-[#e6b84c] cursor-pointer"
                >
                  {cat.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
