import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Globe,
  Mail,
  MapPin,
  Phone,
  Send,
  Store,
} from 'lucide-react';
import {
  FacebookGlyph,
  InstagramGlyph,
  TikTokGlyph,
  YouTubeGlyph,
} from './BrandMark';

const CONTACT_HERO_IMAGE = '/src/assets/images/contact_hero_phone_1798615809339.jpg';
const MAPS_URL =
  'https://www.google.com/maps/search/?api=1&query=G455%2BHRX%2C+Chak+117+Jb+Dhanola%2C+Faisalabad%2C+Pakistan';
const WHATSAPP_NUMBER = '923052713117';
const WHATSAPP_DISPLAY = '+92 305 2713117';

interface ContactViewProps {
  onShowToast: (msg: string) => void;
}

export function ContactView({ onShowToast }: ContactViewProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !email.includes('@') || !subject || !message.trim()) {
      setError('Please complete all required fields with a valid email address.');
      return;
    }
    setError('');

    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanMessage = message.trim();

    try {
      const existing = JSON.parse(
        window.localStorage.getItem('weaves_inquiries_v1') || '[]'
      ) as Array<Record<string, string>>;
      existing.unshift({
        name: cleanName,
        email: cleanEmail,
        subject,
        message: cleanMessage,
        date: new Date().toISOString(),
      });
      window.localStorage.setItem('weaves_inquiries_v1', JSON.stringify(existing.slice(0, 20)));
    } catch {
      // ignore storage errors
    }

    const formattedText = [
      'Assalam-o-Alaikum Weaves Factory Outlet!',
      '',
      `Name: ${cleanName}`,
      `Email: ${cleanEmail}`,
      `Subject: ${subject}`,
      `Message: ${cleanMessage}`,
    ].join('\n');

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(formattedText)}`;
    setWhatsappUrl(url);

    // Open WhatsApp in a new tab via anchor element (avoids popup blockers & window.open warnings)
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    setSubmitted(true);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
    onShowToast('Opening WhatsApp with your message...');
  };

  return (
    <div className="w-full bg-white">
      {/* Contact Us Hero Banner */}
      <section className="relative w-full overflow-hidden bg-[#10141a]" aria-label="Contact Us">
        <div className="relative h-[250px] sm:h-[295px] lg:h-[320px] w-full">
          <img
            src={CONTACT_HERO_IMAGE}
            alt="Contact Weaves Factory Outlet"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-[center_18%]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(10,13,18,0.92) 0%, rgba(12,16,22,0.74) 40%, rgba(12,16,22,0.12) 66%, rgba(12,16,22,0.18) 100%)',
            }}
          />

          <div className="relative z-10 h-full max-w-[1220px] mx-auto px-4 sm:px-6 flex items-center">
            <div className="max-w-[520px] text-white animate-fade-in">
              <h1 className="flex items-baseline gap-3 sm:gap-4 leading-none">
                <span className="font-display font-extrabold text-white text-[44px] sm:text-[60px] lg:text-[70px] drop-shadow">
                  Contact
                </span>
                <span className="font-script text-[#f0c45c] text-[50px] sm:text-[66px] lg:text-[78px] drop-shadow-lg">
                  Us
                </span>
              </h1>
              <p className="font-display font-bold text-white text-[20px] sm:text-[26px] lg:text-[30px] leading-tight mt-1.5 drop-shadow">
                We&apos;d Love to Hear From You
              </p>
              <svg
                viewBox="0 0 280 16"
                className="w-56 sm:w-72 h-3.5 mt-0.5"
                aria-hidden="true"
              >
                <path
                  d="M4 11 Q140 2 276 6"
                  stroke="#e6b84c"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
              <p className="text-slate-100 text-[13.5px] sm:text-[15.5px] font-medium leading-snug mt-3 max-w-[380px] drop-shadow">
                Have any questions, suggestions or need help?
                <br />
                Our team is here to assist you.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Two-Column Contact Info + Message Form */}
      <section className="max-w-[1220px] mx-auto px-4 sm:px-6 pt-6 pb-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Our Contact Info */}
          <div className="lg:col-span-4 space-y-3">
            <div className="flex items-center gap-3 mb-2">
              <h2 className="font-display font-extrabold text-[#0d1b31] text-[22px] sm:text-[24px] whitespace-nowrap">
                Our Contact Info
              </h2>
              <span className="h-[1.5px] flex-1 bg-[#e6b84c]/75" aria-hidden="true" />
            </div>

            {/* Info Card 1: Address */}
            <div className="bg-[#f8f9fb] border border-slate-200 rounded-lg px-4 py-3 flex items-center gap-3.5">
              <span className="w-11 h-11 rounded-full bg-[#0d1b31] text-[#e6b84c] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" strokeWidth={2.2} />
              </span>
              <div className="min-w-0">
                <p className="text-[13.5px] font-bold text-[#0d1b31]">Our Address</p>
                <p className="text-[12.5px] text-slate-700 leading-snug mt-0.5">
                  G455+HRX, Chak 117 Jb Dhanola,
                  <br />
                  Faisalabad, Pakistan
                </p>
              </div>
            </div>

            {/* Info Card 2: Business Hours */}
            <div className="bg-[#f8f9fb] border border-slate-200 rounded-lg px-4 py-3 flex items-center gap-3.5">
              <span className="w-11 h-11 rounded-full bg-[#0d1b31] text-[#e6b84c] flex items-center justify-center shrink-0">
                <Clock className="w-5 h-5" strokeWidth={2.2} />
              </span>
              <div>
                <p className="text-[13.5px] font-bold text-[#0d1b31]">Business Hours</p>
                <p className="text-[12.5px] text-slate-700 mt-0.5">
                  <span className="text-emerald-700 font-bold">Open</span> · Closes 11 PM
                </p>
              </div>
            </div>

            {/* Info Card 3: Phone Number */}
            <div className="bg-[#f8f9fb] border border-slate-200 rounded-lg px-4 py-3 flex items-center gap-3.5">
              <span className="w-11 h-11 rounded-full bg-[#0d1b31] text-[#e6b84c] flex items-center justify-center shrink-0">
                <Phone className="w-5 h-5" strokeWidth={2.2} />
              </span>
              <div>
                <p className="text-[13.5px] font-bold text-[#0d1b31]">Phone Number</p>
                <a
                  href="tel:+923052713117"
                  className="text-[13px] font-semibold text-[#0d1b31] hover:text-[#b88920] tabular-nums transition-colors"
                >
                  +92 305 2713117
                </a>
              </div>
            </div>

            {/* Info Card 4: Official Website */}
            <div className="bg-[#f8f9fb] border border-slate-200 rounded-lg px-4 py-3 flex items-center gap-3.5">
              <span className="w-11 h-11 rounded-full bg-[#0d1b31] text-[#e6b84c] flex items-center justify-center shrink-0">
                <Globe className="w-5 h-5" strokeWidth={2.2} />
              </span>
              <div>
                <p className="text-[13.5px] font-bold text-[#0d1b31]">Official Website</p>
                <p className="text-[12.5px] font-medium text-slate-700">
                  weavesfactoryoutlet.com
                </p>
              </div>
            </div>

            {/* Follow Us Row */}
            <div className="pt-2 flex items-center gap-3">
              <span className="font-display font-bold text-[15px] text-[#0d1b31]">
                Follow Us
              </span>
              <div className="flex items-center gap-2">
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
                    className="w-8 h-8 rounded-full bg-[#0d1b31] text-white hover:bg-[#e6b84c] hover:text-[#0d1b31] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    {social.icon}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Send Us a Message Card */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-xl border border-slate-200 shadow-[0_3px_14px_rgba(13,27,49,0.06)] overflow-hidden">
              {/* Navy Card Header */}
              <div className="bg-[#0d1b31] text-white px-5 py-3.5 flex items-center gap-3">
                <Mail className="w-7 h-7 text-[#e6b84c] shrink-0" strokeWidth={2.2} />
                <h2 className="text-[20px] sm:text-[22px] font-bold tracking-tight">
                  Send Us a Message
                </h2>
              </div>

              <div className="p-5 sm:p-6">
                {submitted ? (
                  <div className="py-9 text-center space-y-3.5 animate-fade-in">
                    <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto" />
                    <h3 className="text-xl font-bold text-[#0d1b31]">
                      Ready on WhatsApp!
                    </h3>
                    <p className="text-sm text-slate-600 max-w-[400px] mx-auto">
                      Your message is formatted and ready to send to{' '}
                      <strong className="text-[#0d1b31] tabular-nums">{WHATSAPP_DISPLAY}</strong>.
                      If WhatsApp did not open automatically, click the button below.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                      {whatsappUrl && (
                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-6 h-11 bg-[#25D366] hover:bg-[#1ebe5b] text-white text-sm font-bold rounded-md inline-flex items-center justify-center gap-2 shadow-sm transition-colors"
                        >
                          <Send className="w-4 h-4 fill-current" />
                          <span>Open WhatsApp Chat</span>
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => setSubmitted(false)}
                        className="px-6 h-11 bg-[#0d1b31] hover:bg-[#162a4a] text-white text-sm font-bold rounded-md cursor-pointer transition-colors"
                      >
                        Send Another Message
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    {error && (
                      <p className="text-xs font-semibold text-rose-700 bg-rose-50 border border-rose-200 px-3.5 py-2 rounded-md">
                        {error}
                      </p>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-name" className="sr-only">
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your Name *"
                          className="w-full h-11 px-4 text-sm text-[#0d1b31] placeholder:text-slate-500 bg-white border border-slate-200 rounded-md focus:outline-none focus:border-[#0d1b31]"
                        />
                      </div>

                      <div>
                        <label htmlFor="contact-email" className="sr-only">
                          Your Email
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Your Email *"
                          className="w-full h-11 px-4 text-sm text-[#0d1b31] placeholder:text-slate-500 bg-white border border-slate-200 rounded-md focus:outline-none focus:border-[#0d1b31]"
                        />
                      </div>
                    </div>

                    <div className="relative">
                      <label
                        htmlFor="contact-subject"
                        className="absolute top-1.5 left-4 text-[11px] font-medium text-slate-500 pointer-events-none"
                      >
                        Subject *
                      </label>
                      <select
                        id="contact-subject"
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full h-14 pt-5 pb-1.5 px-4 text-sm font-semibold text-[#0d1b31] bg-white border border-slate-200 rounded-md focus:outline-none focus:border-[#0d1b31] cursor-pointer"
                      >
                        <option value="">Select Subject</option>
                        <option value="Order Inquiry">Order Inquiry</option>
                        <option value="Sizing & Fit Help">Sizing &amp; Fit Help</option>
                        <option value="Delivery Status">Delivery Status</option>
                        <option value="Returns & Exchanges">Returns &amp; Exchanges</option>
                        <option value="Wholesale / Bulk Order">Wholesale / Bulk Order</option>
                        <option value="General Feedback">General Feedback</option>
                      </select>
                    </div>

                    <div className="relative">
                      <label
                        htmlFor="contact-message"
                        className="block text-[12px] font-medium text-slate-500 absolute top-2.5 left-4 pointer-events-none"
                      >
                        Your Message *
                      </label>
                      <textarea
                        id="contact-message"
                        rows={5}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Type your message here..."
                        className="w-full pt-7 pb-3 px-4 text-sm text-[#0d1b31] placeholder:text-slate-400 bg-white border border-slate-200 rounded-md focus:outline-none focus:border-[#0d1b31] resize-y"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full h-12 bg-[#f0c45c] hover:bg-[#e2b243] text-[#0d1b31] text-[15px] font-bold rounded-md inline-flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer"
                    >
                      <Send className="w-4 h-4 fill-current" />
                      <span>Send Message on WhatsApp</span>
                    </button>
                    <p className="text-center text-[11.5px] text-slate-500">
                      Opens directly in WhatsApp ({WHATSAPP_DISPLAY}) with your message pre-filled.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Map Preview + Visit Our Store Strip */}
      <section className="max-w-[1220px] mx-auto px-4 sm:px-6 pb-6">
        <div className="rounded-xl overflow-hidden border border-slate-200 shadow-sm grid grid-cols-1 lg:grid-cols-12 min-h-[168px]">
          {/* Left Stylized Dhanola Map Preview Card */}
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="relative lg:col-span-5 min-h-[168px] bg-[#eceee9] overflow-hidden block group"
            aria-label="Open Weaves Factory Outlet location on Google Maps"
          >
            <svg
              viewBox="0 0 460 190"
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
              preserveAspectRatio="xMidYMid slice"
              aria-hidden="true"
            >
              {/* Light park blocks */}
              <polygon points="210,12 260,30 238,76 190,62" fill="#d3ebd3" />
              <polygon points="315,96 362,116 334,162 292,140" fill="#cce8cc" />
              <polygon points="26,115 92,102 108,142 36,158" fill="#d8ecd8" />
              <polygon points="355,15 430,28 418,74 342,60" fill="#dcefd9" />

              {/* Secondary streets */}
              <g stroke="#ffffff" strokeWidth="5" fill="none" strokeLinecap="round">
                <path d="M-10 42 L470 154" />
                <path d="M22 198 L215 -10" />
                <path d="M128 196 L338 -10" />
                <path d="M275 198 L452 24" />
                <path d="M-10 112 L470 18" />
                <path d="M98 18 L195 194" />
                <path d="M210 16 L328 192" />
              </g>
              {/* Main highway road */}
              <path d="M-12 184 L468 62" stroke="#ffffff" strokeWidth="10" fill="none" />
              <path d="M-12 184 L468 62" stroke="#e4e6e1" strokeWidth="1.2" strokeDasharray="6 6" fill="none" />

              {/* Labels */}
              <text
                x="155"
                y="128"
                fill="#4d555e"
                fontSize="14"
                fontWeight="600"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                Dhanola
              </text>
              <text
                x="234"
                y="84"
                fill="#c92a2a"
                fontSize="13.5"
                fontWeight="700"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                Weaves Factory
              </text>
              <text
                x="234"
                y="100"
                fill="#c92a2a"
                fontSize="13.5"
                fontWeight="700"
                fontFamily="Plus Jakarta Sans, sans-serif"
              >
                Outlet
              </text>

              {/* Red Pin Drop */}
              <g transform="translate(200, 62)">
                <ellipse cx="14" cy="36" rx="9" ry="3.5" fill="#0d1b31" opacity="0.22" />
                <path
                  d="M14 0 C6.3 0 0 6.2 0 13.8 C0 24 14 36 14 36 C14 36 28 24 28 13.8 C28 6.2 21.7 0 14 0 Z"
                  fill="#ea4335"
                />
                <circle cx="14" cy="13.5" r="5.5" fill="#991b1b" />
              </g>
            </svg>
            <span className="sr-only">Dhanola, Faisalabad, Pakistan</span>
          </a>

          {/* Right Dark Navy Visit Our Store CTA Panel */}
          <div className="lg:col-span-7 bg-[#0d1b31] text-white px-6 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <Store className="w-11 h-11 text-[#e6b84c] shrink-0 mt-0.5" strokeWidth={1.85} />
              <div>
                <h2 className="text-[22px] sm:text-[25px] font-extrabold text-[#e6b84c] leading-tight">
                  Visit Our Store
                </h2>
                <p className="text-[13px] text-slate-200 leading-relaxed max-w-[270px] mt-1">
                  Drop by our outlet in Faisalabad and explore the latest men&apos;s fashion
                  collection.
                </p>
                <a
                  href={MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3.5 inline-flex items-center gap-1.5 border border-[#e6b84c] text-[#e6b84c] hover:bg-[#e6b84c] hover:text-[#0d1b31] text-[13px] font-bold px-4 py-1.5 rounded-full transition-colors"
                >
                  <span>Get Directions</span>
                  <ArrowRight className="w-3.5 h-3.5 stroke-[2.5]" />
                </a>
              </div>
            </div>

            <span className="hidden sm:block h-24 w-[1px] bg-white/25" aria-hidden="true" />

            <div className="text-center sm:text-right shrink-0 select-none">
              <p className="font-script text-white text-[36px] sm:text-[42px] leading-[0.95] -rotate-3">
                Fashion
              </p>
              <p className="font-script text-[#f0c45c] text-[32px] sm:text-[38px] leading-[0.95] -rotate-3">
                Closer to You
              </p>
              <svg
                viewBox="0 0 180 16"
                className="w-40 h-3.5 ml-auto -rotate-3 mt-1"
                aria-hidden="true"
              >
                <path
                  d="M6 12 Q90 2 174 7"
                  stroke="#e6b84c"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                  fill="none"
                />
              </svg>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
