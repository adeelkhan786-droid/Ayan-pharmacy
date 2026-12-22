import { motion } from 'framer-motion';
import {
  CheckCircle2,
  Compass,
  Eye,
  HeartHandshake,
  MapPin,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import {
  GENERATED_IMAGES,
  MEDICINE_CATEGORIES,
  type PageRoute,
  STORE_INFO,
} from '../types';
import { buildDirectWhatsAppInquiryUrl } from '../utils/whatsapp';

interface AboutPageProps {
  catalogCount: number;
  onNavigate: (page: PageRoute) => void;
}

const SERVICES = [
  'Prescription and over-the-counter medicine browsing',
  'Direct one-tap WhatsApp order confirmation',
  'Clear PKR pricing managed by the store administrator',
  'Organized categories from Tablets & Syrups to First Aid & Personal Care',
  'Friendly local assistance at Rohillan Wali Bypass',
];

export function AboutPage({ catalogCount, onNavigate }: AboutPageProps) {
  return (
    <div className="pb-20 space-y-16 sm:space-y-20">
      {/* Banner */}
      <section className="bg-gradient-to-br from-[#063B75]/80 via-[#0878E8]/64 to-[#16B978]/72 backdrop-blur-[2px] text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="lg:col-span-7 space-y-5"
            >
              <p className="text-sm font-semibold text-blue-100">
                {STORE_INFO.tagline}
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
                About Ayan Medical Store
              </h1>
              <p className="text-base sm:text-lg text-blue-50/95 leading-relaxed max-w-2xl">
                Ayan Medical Store is dedicated to providing a convenient and customer-friendly medicine shopping experience. We aim to make healthcare products accessible through simple online browsing and easy WhatsApp ordering.
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => onNavigate('medicines')}
                  className="px-6 py-3 rounded-xl bg-white text-[#063B75] font-display font-bold text-sm hover:bg-[#EAF5FF] transition-colors cursor-pointer"
                >
                  Browse Medicines
                </button>
                <a
                  href={buildDirectWhatsAppInquiryUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#16B978] text-white font-display font-bold text-sm hover:bg-[#13a068] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="lg:col-span-5"
            >
              <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl shadow-indigo-950/35">
                <img
                  src={GENERATED_IMAGES.aboutCare}
                  alt="Pharmacy care counter at Ayan Medical Store"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Verified Store Facts Strip (no fabricated metrics) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div className="rounded-2xl bg-gradient-to-br from-[#EAF5FF] to-white p-6 shadow-md shadow-blue-950/5">
            <p className="text-xs font-semibold text-[#0878E8] mb-1">Medicine Departments</p>
            <p className="font-display text-3xl font-bold text-[#063B75] tabular-nums">
              {MEDICINE_CATEGORIES.length}
            </p>
            <p className="text-sm text-slate-600 mt-1">
              From Tablets & Syrups to First Aid & Personal Care
            </p>
          </div>

          <div className="rounded-2xl bg-gradient-to-br from-[#E8FBF3] to-white p-6 shadow-md shadow-blue-950/5">
            <p className="text-xs font-semibold text-[#0F915D] mb-1">Live Catalog Entries</p>
            <p className="font-display text-3xl font-bold text-[#063B75] tabular-nums">
              {catalogCount}
            </p>
            <p className="text-sm text-slate-600 mt-1">
              Verified products currently published by admin
            </p>
          </div>

          <div className="rounded-2xl bg-gradient-to-br from-[#F3EFFF] to-white p-6 shadow-md shadow-blue-950/5">
            <p className="text-xs font-semibold text-[#6D3FE8] mb-1">Store Location</p>
            <p className="font-display text-xl font-bold text-[#063B75] flex items-center gap-2 mt-1">
              <MapPin className="w-5 h-5 text-[#8B5CF6] shrink-0" />
              Rohillan Wali Bypass
            </p>
            <p className="text-sm text-slate-600 mt-1">
              Pakistan · Direct Phone {STORE_INFO.phoneDisplay}
            </p>
          </div>
        </div>
      </section>

      {/* Who We Are, Mission, Vision */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-3 gap-7">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="rounded-3xl bg-white p-8 shadow-md shadow-blue-950/6 space-y-4"
        >
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#0878E8] to-[#063B75] text-white flex items-center justify-center">
            <HeartHandshake className="w-6 h-6" />
          </div>
          <h2 className="font-display text-2xl font-bold text-[#063B75]">Who We Are</h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Ayan Medical Store serves families and individuals at Rohillan Wali Bypass, Pakistan with approachable pharmacy care. We bridge reliable local service with a clear, modern online catalog so ordering essentials is always simple.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
          className="rounded-3xl bg-white p-8 shadow-md shadow-blue-950/6 space-y-4"
        >
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#16B978] to-[#0D915E] text-white flex items-center justify-center">
            <Compass className="w-6 h-6" />
          </div>
          <h2 className="font-display text-2xl font-bold text-[#063B75]">Our Mission</h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            To make everyday medicines and healthcare essentials effortless to find, honest in availability, and quick to order through direct WhatsApp communication with our pharmacy team.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.16 }}
          className="rounded-3xl bg-white p-8 shadow-md shadow-blue-950/6 space-y-4"
        >
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#8B5CF6] to-[#6D28D9] text-white flex items-center justify-center">
            <Eye className="w-6 h-6" />
          </div>
          <h2 className="font-display text-2xl font-bold text-[#063B75]">Our Vision</h2>
          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            To become the most dependable, customer-friendly digital pharmacy destination for our community — known for care, transparency, and personal attention on every order.
          </p>
        </motion.div>
      </section>

      {/* Our Services & Why Customers Choose Us */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="rounded-3xl bg-gradient-to-br from-[#EAF5FF] to-white p-8 sm:p-10 shadow-md shadow-blue-950/5">
          <div className="inline-flex items-center gap-2 text-[#0878E8] font-semibold text-sm mb-2">
            <ShieldCheck className="w-4 h-4" />
            Our Services
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#063B75] mb-6">
            How We Help Every Day
          </h2>
          <ul className="space-y-4">
            {SERVICES.map((service) => (
              <li key={service} className="flex items-start gap-3 text-sm sm:text-base text-[#172B4D]">
                <CheckCircle2 className="w-5 h-5 text-[#16B978] shrink-0 mt-0.5" />
                <span>{service}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-3xl bg-gradient-to-br from-[#063B75] to-[#0878E8] text-white p-8 sm:p-10 shadow-lg shadow-blue-900/15 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 text-blue-100 font-semibold text-sm">
              <Sparkles className="w-4 h-4 text-[#FF9F43]" />
              Why Customers Choose Us
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              Real People Behind Every Order
            </h2>
            <p className="text-blue-50/90 text-sm sm:text-base leading-relaxed">
              Unlike impersonal automated marketplaces, every online order at Ayan Medical Store connects directly to our team at {STORE_INFO.location}. You get quick confirmation, honest stock details, and respectful service over WhatsApp or phone.
            </p>
          </div>
          <div className="mt-8 pt-6 border-t border-white/20 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="px-5 py-3 rounded-xl bg-white text-[#063B75] font-semibold text-sm hover:bg-[#EAF5FF] transition-colors cursor-pointer"
            >
              Visit or Contact Us
            </button>
            <a
              href={STORE_INFO.phoneHref}
              className="px-5 py-3 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold text-sm transition-colors tabular-nums"
            >
              Call {STORE_INFO.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
