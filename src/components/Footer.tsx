import { useState } from 'react';
import { InfoModalType, NavTab } from '../types';
import {
  BrandMark,
  FacebookGlyph,
  InstagramGlyph,
  TikTokGlyph,
  YouTubeGlyph,
} from './BrandMark';

interface FooterProps {
  onSelectTab: (tab: NavTab) => void;
  onOpenModal: (modal: InfoModalType) => void;
  onShowToast: (msg: string) => void;
}

export function Footer({ onSelectTab, onOpenModal, onShowToast }: FooterProps) {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@')) {
      onShowToast('Please enter a valid email address.');
      return;
    }
    setEmail('');
    onShowToast('Thank you for subscribing to Weaves Factory Outlet!');
  };

  return (
    <footer className="w-full mt-2">
      {/* Main Deep Navy Footer */}
      <div className="bg-[#0d1b31] text-white">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-0 items-start">
            {/* Col 1: Logo */}
            <div className="lg:col-span-3 lg:pr-6 flex justify-start lg:justify-center">
              <button
                type="button"
                onClick={() => onSelectTab('home')}
                className="cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e6b84c] rounded"
              >
                <BrandMark variant="dark" />
              </button>
            </div>

            {/* Col 2: Tagline */}
            <div className="lg:col-span-2 lg:px-6 lg:border-l lg:border-white/25 lg:min-h-[110px] flex items-center">
              <p className="text-[13.5px] leading-relaxed text-slate-100 max-w-[190px]">
                Your trusted destination for premium men&apos;s fashion.
              </p>
            </div>

            {/* Col 3: Quick Links */}
            <div className="lg:col-span-2 lg:px-6 lg:border-l lg:border-white/25 lg:min-h-[110px]">
              <h3 className="text-[14px] font-bold text-white mb-2.5">Quick Links</h3>
              <ul className="space-y-1.5 text-[13px] text-slate-200">
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectTab('home')}
                    className="hover:text-[#e6b84c] transition-colors cursor-pointer"
                  >
                    Home
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectTab('shop')}
                    className="hover:text-[#e6b84c] transition-colors cursor-pointer"
                  >
                    Shop
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectTab('about')}
                    className="hover:text-[#e6b84c] transition-colors cursor-pointer"
                  >
                    About Us
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onSelectTab('contact')}
                    className="hover:text-[#e6b84c] transition-colors cursor-pointer"
                  >
                    Contact Us
                  </button>
                </li>
              </ul>
            </div>

            {/* Col 4: Follow Us */}
            <div className="lg:col-span-2 lg:px-6 lg:border-l lg:border-white/25 lg:min-h-[110px]">
              <h3 className="text-[14px] font-bold text-white mb-3">Follow Us</h3>
              <div className="flex items-center gap-2.5">
                {[
                  { label: 'Facebook', icon: <FacebookGlyph className="w-4 h-4" /> },
                  { label: 'Instagram', icon: <InstagramGlyph className="w-4 h-4" /> },
                  { label: 'TikTok', icon: <TikTokGlyph className="w-4 h-4" /> },
                  { label: 'YouTube', icon: <YouTubeGlyph className="w-4 h-4" /> },
                ].map((social) => (
                  <button
                    key={social.label}
                    type="button"
                    onClick={() =>
                      onShowToast(`Connect with @weavesfactoryoutlet on ${social.label}`)
                    }
                    aria-label={social.label}
                    className="w-8 h-8 rounded-full bg-white text-[#0d1b31] hover:bg-[#e6b84c] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    {social.icon}
                  </button>
                ))}
              </div>
            </div>

            {/* Col 5: Newsletter */}
            <div className="lg:col-span-3 lg:pl-6 lg:border-l lg:border-white/25 lg:min-h-[110px]">
              <h3 className="text-[14px] font-bold text-white mb-3">
                Let&apos;s Stay Connected
              </h3>
              <form onSubmit={handleSubscribe} className="flex items-stretch">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  aria-label="Email address for newsletter"
                  className="flex-1 min-w-0 h-10 px-3 text-[13px] text-[#0d1b31] placeholder:text-slate-400 bg-white rounded-l-[4px] focus:outline-none"
                />
                <button
                  type="submit"
                  className="h-10 px-4 bg-[#e6b84c] hover:bg-[#f0c965] text-[#0d1b31] text-[13px] font-bold rounded-r-[4px] transition-colors shrink-0 cursor-pointer"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Strip */}
      <div className="bg-[#081324] text-slate-200 border-t border-white/10">
        <div className="max-w-[1220px] mx-auto px-4 sm:px-6 py-3 flex flex-col sm:flex-row items-center justify-between gap-2 text-[12px]">
          <p>© 2026 Weaves Factory Outlet. All Rights Reserved.</p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => onOpenModal('privacy')}
              className="hover:text-[#e6b84c] transition-colors cursor-pointer"
            >
              Privacy Policy
            </button>
            <span className="text-slate-500" aria-hidden="true">
              |
            </span>
            <button
              type="button"
              onClick={() => onOpenModal('terms')}
              className="hover:text-[#e6b84c] transition-colors cursor-pointer"
            >
              Terms &amp; Conditions
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
