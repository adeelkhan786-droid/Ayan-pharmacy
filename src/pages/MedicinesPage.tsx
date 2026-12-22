import { AnimatePresence, motion } from 'framer-motion';
import { Globe, HeartPulse, MessageCircle, Pill, Search, Settings, SlidersHorizontal, X } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { MedicineCard } from '../components/MedicineCard';
import {
  type Medicine,
  MEDICINE_CATEGORIES,
  type MedicineCategory,
  type PageRoute,
} from '../types';
import { buildDirectWhatsAppInquiryUrl } from '../utils/whatsapp';

interface MedicinesPageProps {
  medicines: Medicine[];
  loading: boolean;
  initialCategory?: MedicineCategory | 'All';
  isAdmin: boolean;
  onAddToCart: (medicine: Medicine, qty: number) => void;
  onOrderNow: (medicine: Medicine, qty: number) => void;
  onViewDetails: (medicine: Medicine) => void;
  onNavigate: (page: PageRoute) => void;
}

type PriceFilter = 'all' | 'under500' | '500to1500' | 'over1500';

const PRICE_OPTIONS: Array<{ id: PriceFilter; label: string }> = [
  { id: 'all', label: 'All Prices' },
  { id: 'under500', label: 'Under PKR 500' },
  { id: '500to1500', label: 'PKR 500 – 1,500' },
  { id: 'over1500', label: 'PKR 1,500+' },
];

export function MedicinesPage({
  medicines,
  loading,
  initialCategory = 'All',
  isAdmin,
  onAddToCart,
  onOrderNow,
  onViewDetails,
  onNavigate,
}: MedicinesPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<MedicineCategory | 'All'>(initialCategory);
  const [selectedCountry, setSelectedCountry] = useState<string>('All');
  const [priceFilter, setPriceFilter] = useState<PriceFilter>('all');
  const [visibleCount, setVisibleCount] = useState(24);

  useEffect(() => {
    setVisibleCount(24);
  }, [searchQuery, selectedCategory, selectedCountry, priceFilter]);

  const availableCountries = useMemo(() => {
    const set = new Set<string>();
    medicines.forEach((m) => {
      if (m.country) set.add(m.country);
    });
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [medicines]);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return medicines.filter((m) => {
      if (selectedCategory !== 'All' && m.category !== selectedCategory) return false;
      if (selectedCountry !== 'All' && m.country !== selectedCountry) return false;
      if (priceFilter === 'under500' && m.pricePkr >= 500) return false;
      if (priceFilter === '500to1500' && (m.pricePkr < 500 || m.pricePkr > 1500)) return false;
      if (priceFilter === 'over1500' && m.pricePkr <= 1500) return false;
      if (!q) return true;
      return (
        m.name.toLowerCase().includes(q) ||
        m.category.toLowerCase().includes(q) ||
        (m.country || '').toLowerCase().includes(q) ||
        m.description.toLowerCase().includes(q)
      );
    });
  }, [medicines, searchQuery, selectedCategory, selectedCountry, priceFilter]);

  return (
    <div className="pb-20">
      {/* Page Banner */}
      <section className="relative overflow-hidden bg-gradient-to-r from-[#063B75]/78 via-[#0878E8]/62 to-[#16B978]/72 backdrop-blur-[2px] text-white py-14 sm:py-16">
        <div className="pointer-events-none select-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute top-6 right-[8%] text-white/12 animate-float-slow">
            <Pill className="w-16 h-16" />
          </div>
          <div className="absolute bottom-4 right-[22%] text-white/10 animate-float-reverse hidden sm:block">
            <HeartPulse className="w-14 h-14" />
          </div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="max-w-2xl"
          >
            <p className="text-sm font-semibold text-emerald-100 mb-2">
              Online Pharmacy Catalog
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight mb-3">
              Medicines & Healthcare
            </h1>
            <p className="text-blue-50/95 text-sm sm:text-base leading-relaxed">
              Search by medicine name, filter by category or price in PKR, add items to your cart, and place your order directly on WhatsApp.
            </p>
          </motion.div>

          {/* Animated Search Bar */}
          <div className="mt-8 max-w-2xl relative">
            <Search className="w-5 h-5 text-[#0878E8] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search medicines, vitamins, syrups, or country (UK, USA, Germany, Pakistan)..."
              className="w-full pl-12 pr-12 py-4 rounded-2xl bg-white text-[#172B4D] placeholder:text-slate-400 text-sm sm:text-base font-medium shadow-xl shadow-blue-950/20 focus:outline-none focus:ring-4 focus:ring-white/35 transition-shadow"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg hover:bg-slate-100 text-slate-500 flex items-center justify-center cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </section>

      {/* Filters & Products */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          {/* Category Filter Buttons */}
          <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by category">
            {(['All', ...MEDICINE_CATEGORIES] as const).map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    active
                      ? 'text-white'
                      : 'bg-white text-[#172B4D] hover:bg-[#EAF5FF] hover:text-[#0878E8] shadow-xs'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="active-medicine-category"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#063B75] to-[#0878E8] shadow-md shadow-blue-600/20"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              );
            })}
          </div>

          {/* Country & Price Filters */}
          <div className="flex flex-wrap items-center gap-3 self-start lg:self-auto">
            <div className="inline-flex items-center gap-2 bg-white rounded-xl px-3 py-2 shadow-xs">
              <Globe className="w-4 h-4 text-[#16B978] shrink-0" />
              <label htmlFor="country-filter" className="text-xs font-semibold text-slate-500 whitespace-nowrap">
                Country:
              </label>
              <select
                id="country-filter"
                value={selectedCountry}
                onChange={(e) => setSelectedCountry(e.target.value)}
                className="text-sm font-semibold text-[#063B75] bg-transparent focus:outline-none cursor-pointer"
              >
                <option value="All">All Countries</option>
                {availableCountries.map((country) => (
                  <option key={country} value={country}>
                    {country}
                  </option>
                ))}
              </select>
            </div>

            <div className="inline-flex items-center gap-2 bg-white rounded-xl px-3 py-2 shadow-xs">
              <SlidersHorizontal className="w-4 h-4 text-[#0878E8] shrink-0" />
              <label htmlFor="price-filter" className="text-xs font-semibold text-slate-500 whitespace-nowrap">
                Price:
              </label>
              <select
                id="price-filter"
                value={priceFilter}
                onChange={(e) => setPriceFilter(e.target.value as PriceFilter)}
                className="text-sm font-semibold text-[#063B75] bg-transparent focus:outline-none cursor-pointer"
              >
                {PRICE_OPTIONS.map((opt) => (
                  <option key={opt.id} value={opt.id}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-slate-700 bg-white/92 backdrop-blur-md rounded-2xl px-5 py-3.5 shadow-md shadow-blue-950/10">
          <div className="space-y-0.5">
            <p className="tabular-nums">
              Showing <strong className="text-[#063B75]">{filtered.length}</strong>{' '}
              {filtered.length === 1 ? 'product' : 'products'}
              {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
              {selectedCountry !== 'All' ? ` · ${selectedCountry}` : ''}
            </p>
            <p className="text-xs text-slate-500">
              Global catalog prices in PKR are approximate reference rates; final retail price and stock are confirmed via WhatsApp or admin updates.
            </p>
          </div>
          {isAdmin && (
            <button
              type="button"
              onClick={() => onNavigate('account')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0878E8] hover:text-[#063B75] cursor-pointer"
            >
              <Settings className="w-4 h-4" />
              Manage Products in Admin Panel
            </button>
          )}
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
              <div key={n} className="rounded-2xl overflow-hidden bg-white shadow-sm">
                <div className="aspect-[4/3] animate-shimmer" />
                <div className="p-5 space-y-3">
                  <div className="h-3 w-20 animate-shimmer rounded" />
                  <div className="h-5 w-3/4 animate-shimmer rounded" />
                  <div className="h-4 w-full animate-shimmer rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : filtered.length > 0 ? (
          <div className="space-y-8">
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              <AnimatePresence mode="popLayout">
                {filtered.slice(0, visibleCount).map((medicine, idx) => (
                  <MedicineCard
                    key={medicine.id}
                    medicine={medicine}
                    index={idx}
                    onAddToCart={onAddToCart}
                    onOrderNow={onOrderNow}
                    onViewDetails={onViewDetails}
                  />
                ))}
              </AnimatePresence>
            </motion.div>
            {visibleCount < filtered.length && (
              <div className="text-center">
                <motion.button
                  type="button"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => setVisibleCount((prev) => prev + 24)}
                  className="inline-flex items-center justify-center px-7 py-3.5 rounded-xl bg-gradient-to-r from-[#063B75] to-[#0878E8] text-white font-display font-bold text-sm shadow-lg shadow-blue-600/20 hover:opacity-95 transition-opacity cursor-pointer"
                >
                  Show More ({filtered.length - visibleCount} remaining)
                </motion.button>
              </div>
            )}
          </div>
        ) : (
          <div className="rounded-3xl bg-white p-10 sm:p-14 text-center shadow-md shadow-blue-950/6 max-w-2xl mx-auto">
            <div className="w-16 h-16 mx-auto mb-5 rounded-2xl bg-gradient-to-br from-[#EAF5FF] to-[#E8FBF3] text-[#0878E8] flex items-center justify-center">
              <MessageCircle className="w-8 h-8" />
            </div>
            <h2 className="font-display text-2xl font-bold text-[#063B75] mb-3">
              {medicines.length === 0
                ? 'Live Catalog Awaiting Admin Updates'
                : 'No Matching Products Found'}
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed mb-7">
              {medicines.length === 0
                ? 'To ensure accurate pricing and real stock availability, products are published directly by the Ayan Medical Store administrator. You can request any medicine right now on WhatsApp.'
                : 'Try adjusting your search or filters, or ask our pharmacy team directly on WhatsApp for the medicine you need.'}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href={buildDirectWhatsAppInquiryUrl(
                  searchQuery.trim() ||
                    (selectedCategory !== 'All' ? `${selectedCategory} products` : undefined)
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#16B978] to-[#0FA368] text-white font-semibold text-sm shadow-lg shadow-emerald-600/25 hover:opacity-95 transition-opacity"
              >
                <MessageCircle className="w-5 h-5" />
                Request on WhatsApp
              </a>
              {(selectedCategory !== 'All' || selectedCountry !== 'All' || priceFilter !== 'all' || searchQuery) && (
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory('All');
                    setSelectedCountry('All');
                    setPriceFilter('all');
                    setSearchQuery('');
                  }}
                  className="px-5 py-3.5 rounded-xl bg-[#EAF5FF] text-[#063B75] font-semibold text-sm hover:bg-blue-100 transition-colors cursor-pointer"
                >
                  Reset Filters
                </button>
              )}
              {isAdmin && medicines.length === 0 && (
                <button
                  type="button"
                  onClick={() => onNavigate('account')}
                  className="px-5 py-3.5 rounded-xl bg-gradient-to-r from-[#063B75] to-[#0878E8] text-white font-semibold text-sm hover:opacity-95 transition-opacity cursor-pointer"
                >
                  Add First Medicine
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
