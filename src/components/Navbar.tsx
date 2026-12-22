import { AnimatePresence, motion } from 'framer-motion';
import { Menu, ShoppingBag, User, X } from 'lucide-react';
import { useState } from 'react';
import type { User as FirebaseUser } from 'firebase/auth';
import { GENERATED_IMAGES, type PageRoute } from '../types';

interface NavbarProps {
  activePage: PageRoute;
  onNavigate: (page: PageRoute) => void;
  cartCount: number;
  onOpenCart: () => void;
  user: FirebaseUser | null;
  isAdmin: boolean;
}

const NAV_ITEMS: Array<{ id: Exclude<PageRoute, 'account'>; label: string }> = [
  { id: 'home', label: 'Home' },
  { id: 'medicines', label: 'Medicines' },
  { id: 'about', label: 'About Us' },
  { id: 'contact', label: 'Contact Us' },
];

export function BrandLogo({
  compact = false,
  size = 'nav',
  onDark = false,
  onClick,
}: {
  compact?: boolean;
  size?: 'nav' | 'footer';
  onDark?: boolean;
  onClick?: () => void;
}) {
  const [glowOn, setGlowOn] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  const handleClick = () => {
    setGlowOn((prev) => !prev);
    setBurstKey((k) => k + 1);
    onClick?.();
  };

  const imgBoxClass =
    size === 'footer'
      ? 'w-20 h-20 rounded-2xl p-1'
      : compact
      ? 'w-10 h-10 rounded-xl p-0.5'
      : 'w-12 h-12 rounded-xl p-0.5';

  return (
    <button
      type="button"
      onClick={handleClick}
      className="group relative inline-flex items-center gap-3 shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0878E8] rounded-2xl"
      aria-label="AYAN MEDICAL Home — click to toggle blue and green glow light"
    >
      <span className="relative inline-flex items-center justify-center shrink-0">
        {burstKey > 0 && (
          <span
            key={burstKey}
            aria-hidden="true"
            className="animate-logo-burst pointer-events-none absolute inset-0 rounded-2xl border-2 border-[#00AFA9] bg-gradient-to-tr from-[#0878E8]/55 to-[#16B978]/55"
          />
        )}
        <span
          className={`relative inline-flex items-center justify-center bg-white overflow-hidden transition-all duration-300 ${imgBoxClass} ${
            glowOn
              ? 'animate-logo-glow ring-2 ring-[#00AFA9] scale-105'
              : 'shadow-md shadow-blue-900/15 ring-1 ring-blue-100 group-hover:shadow-[0_0_16px_rgba(8,120,232,0.55),0_0_24px_rgba(22,185,120,0.4)]'
          }`}
        >
          <img
            src={GENERATED_IMAGES.brandLogo}
            alt="AYAN MEDICAL logo"
            referrerPolicy="no-referrer"
            className="w-full h-full object-contain rounded-lg"
          />
        </span>
      </span>

      <span className="flex flex-col items-start text-left leading-tight">
        <span
          className={`font-display font-extrabold tracking-tight whitespace-nowrap transition-all duration-300 ${
            size === 'footer' ? 'text-xl sm:text-2xl' : 'text-lg'
          } ${
            onDark
              ? glowOn
                ? 'text-emerald-200 drop-shadow-[0_0_12px_rgba(8,120,232,0.9)]'
                : 'text-white'
              : glowOn
              ? 'bg-gradient-to-r from-[#0878E8] via-[#00AFA9] to-[#16B978] bg-clip-text text-transparent drop-shadow-[0_0_8px_rgba(0,175,169,0.45)]'
              : 'text-[#062B63]'
          }`}
        >
          AYAN <span className={onDark ? 'text-[#5EEAD4]' : 'text-[#00AFA9]'}>MEDICAL</span>
        </span>
        <span
          className={`text-[10px] sm:text-[11px] font-medium whitespace-nowrap ${
            onDark ? 'text-blue-100/90' : 'text-slate-500'
          }`}
        >
          Your Health, Our Priority
        </span>
      </span>
    </button>
  );
}

export function Navbar({
  activePage,
  onNavigate,
  cartCount,
  onOpenCart,
  user,
  isAdmin,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (page: PageRoute) => {
    onNavigate(page);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-gradient-to-r from-[#FFFFFF]/95 via-[#EAF5FF]/95 to-[#FFFFFF]/95 backdrop-blur-md border-b border-blue-100/90 shadow-sm shadow-blue-900/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[76px] flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: Brand Logo with Click Blue-Green Light */}
        <BrandLogo onClick={() => handleNav('home')} />

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          className="hidden md:flex items-center gap-7 lg:gap-9"
          aria-label="Main navigation"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                data-active={isActive}
                className={`relative py-1.5 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer nav-underline ${
                  isActive
                    ? 'text-[#0878E8]'
                    : 'text-[#172B4D]/80 hover:text-[#0878E8]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-bar"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute left-0 right-0 -bottom-1 h-0.5 rounded-full bg-gradient-to-r from-[#0878E8] via-[#16B978] to-[#8B5CF6]"
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Cart & Primary Account Action */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenCart}
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white text-[#063B75] hover:bg-[#EAF5FF] hover:text-[#0878E8] transition-colors shadow-sm shadow-blue-900/10 cursor-pointer shrink-0"
            aria-label={`Open shopping cart with ${cartCount} items`}
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 min-w-[20px] h-5 px-1 rounded-full bg-[#16B978] text-white text-[11px] font-bold flex items-center justify-center tabular-nums shadow-sm">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => handleNav('account')}
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#063B75] via-[#0878E8] to-[#8B5CF6] animate-gradient shadow-md shadow-blue-600/25 hover:-translate-y-0.5 transition-transform whitespace-nowrap shrink-0 cursor-pointer"
          >
            <User className="w-4 h-4 shrink-0" />
            <span>{user ? (isAdmin ? 'Admin Panel' : 'Account') : 'Login'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white text-[#063B75] shadow-sm shadow-blue-900/10 cursor-pointer shrink-0"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden overflow-hidden bg-white/98 border-t border-blue-100"
          >
            <nav className="px-4 py-4 flex flex-col gap-1.5" aria-label="Mobile navigation">
              {NAV_ITEMS.map((item) => {
                const isActive = activePage === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item.id)}
                    className={`w-full text-left px-4 py-3 rounded-xl text-sm font-semibold transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#EAF5FF] text-[#0878E8]'
                        : 'text-[#172B4D] hover:bg-slate-50'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => handleNav('account')}
                className="mt-2 w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-[#063B75] via-[#0878E8] to-[#8B5CF6] shadow-md cursor-pointer"
              >
                <User className="w-4 h-4" />
                <span>{user ? (isAdmin ? 'Admin Panel' : 'My Account') : 'Login / Sign Up'}</span>
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
