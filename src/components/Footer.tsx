import { MapPin, MessageCircle, Phone } from 'lucide-react';
import { type PageRoute, STORE_INFO } from '../types';
import { buildDirectWhatsAppInquiryUrl } from '../utils/whatsapp';
import { BrandLogo } from './Navbar';

interface FooterProps {
  onNavigate: (page: PageRoute) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const go = (page: PageRoute) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-gradient-to-br from-[#063B75] via-[#074C96] to-[#063363] text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-2">
            <div className="mb-4">
              <BrandLogo size="footer" onDark onClick={() => go('home')} />
            </div>
            <p className="text-blue-100/90 text-sm leading-relaxed max-w-md mb-5">
              {STORE_INFO.tagline}. Browse quality medicines and healthcare essentials online and place your order directly through WhatsApp with our friendly pharmacy team.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={buildDirectWhatsAppInquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#FF8C2A] via-[#F43F85] to-[#8B5CF6] animate-gradient text-white text-sm font-bold shadow-lg shadow-pink-600/30 hover:brightness-105 transition-all whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                Order on WhatsApp
              </a>
              <a
                href={STORE_INFO.phoneHref}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/12 hover:bg-white/20 text-white text-sm font-semibold transition-colors whitespace-nowrap"
              >
                <Phone className="w-4 h-4" />
                Call {STORE_INFO.phoneDisplay}
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2.5 text-sm text-blue-100/85">
              <li>
                <button type="button" onClick={() => go('home')} className="hover:text-white transition-colors cursor-pointer">
                  Home
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('medicines')} className="hover:text-white transition-colors cursor-pointer">
                  Medicines Catalog
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('about')} className="hover:text-white transition-colors cursor-pointer">
                  About Us
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('contact')} className="hover:text-white transition-colors cursor-pointer">
                  Contact Us
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('account')} className="hover:text-white transition-colors cursor-pointer">
                  Login & Orders
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-white mb-4">Store Details</h3>
            <ul className="space-y-3 text-sm text-blue-100/85">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-[#16B978]" />
                <span>{STORE_INFO.location}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 shrink-0 text-[#FF9F43]" />
                <a href={STORE_INFO.phoneHref} className="hover:text-white tabular-nums transition-colors">
                  {STORE_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 shrink-0 text-[#16B978]" />
                <a
                  href={STORE_INFO.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white tabular-nums transition-colors"
                >
                  {STORE_INFO.whatsappNumber}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-blue-200/85">
          <p>© {new Date().getFullYear()} {STORE_INFO.name}. All rights reserved.</p>
          <p>Rohillan Wali Bypass, Pakistan · Contact: {STORE_INFO.phoneDisplay}</p>
        </div>
      </div>
    </footer>
  );
}
