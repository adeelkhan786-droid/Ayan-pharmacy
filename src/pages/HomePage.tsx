import { motion } from 'framer-motion';
import {
  ArrowRight,
  HeartPulse,
  MessageCircle,
  Pill,
  ShieldCheck,
  ShoppingBag,
  Stethoscope,
  Syringe,
  Users,
} from 'lucide-react';
import { MedicineCard } from '../components/MedicineCard';
import {
  GENERATED_IMAGES,
  type Medicine,
  type MedicineCategory,
  type PageRoute,
  STORE_INFO,
} from '../types';
import { buildDirectWhatsAppInquiryUrl } from '../utils/whatsapp';

interface HomePageProps {
  medicines: Medicine[];
  loadingMedicines: boolean;
  onNavigate: (page: PageRoute, category?: MedicineCategory) => void;
  onAddToCart: (medicine: Medicine, qty: number) => void;
  onOrderNow: (medicine: Medicine, qty: number) => void;
  onViewDetails: (medicine: Medicine) => void;
}

const WHY_CHOOSE_ITEMS = [
  {
    title: 'Quality Healthcare Products',
    description: 'Genuine medicines, vitamins, first aid, and daily wellness essentials prepared with care.',
    icon: ShieldCheck,
    gradient: 'from-[#0878E8] to-[#063B75]',
    surface: 'from-[#EAF5FF] to-white',
  },
  {
    title: 'Easy WhatsApp Ordering',
    description: 'Select your items and send your complete order directly to our pharmacy on WhatsApp in one tap.',
    icon: MessageCircle,
    gradient: 'from-[#16B978] to-[#0D915E]',
    surface: 'from-[#E8FBF3] to-white',
  },
  {
    title: 'Customer Friendly Service',
    description: 'Helpful, respectful guidance for families and walk-in visitors at Rohillan Wali Bypass.',
    icon: Users,
    gradient: 'from-[#FF9F43] to-[#E67E22]',
    surface: 'from-[#FFF4E8] to-white',
  },
  {
    title: 'Convenient Medicine Shopping',
    description: 'Browse categories clearly from your phone or computer and confirm availability without hassle.',
    icon: ShoppingBag,
    gradient: 'from-[#8B5CF6] to-[#6D28D9]',
    surface: 'from-[#F3EFFF] to-white',
  },
];

const SHOWCASE_DEPARTMENTS: Array<{
  title: string;
  subtitle: string;
  category: MedicineCategory;
  image: string;
  surface: string;
  accent: string;
}> = [
  {
    title: 'Tablets & Capsules',
    subtitle: 'Daily prescription & OTC essentials',
    category: 'Tablets',
    image: GENERATED_IMAGES.tabletsCapsules,
    surface: 'from-[#EAF5FF] to-white',
    accent: 'text-[#0878E8]',
  },
  {
    title: 'Syrups & Vitamins',
    subtitle: 'Family care liquids & daily nutrition',
    category: 'Syrups',
    image: GENERATED_IMAGES.syrupsVitamins,
    surface: 'from-[#E8FBF3] to-white',
    accent: 'text-[#0F915D]',
  },
  {
    title: 'First Aid & Injections',
    subtitle: 'Home care kits & medical supplies',
    category: 'First Aid',
    image: GENERATED_IMAGES.firstAid,
    surface: 'from-[#FFF0F7] to-white',
    accent: 'text-[#C8327A]',
  },
  {
    title: 'Supplements & Personal Care',
    subtitle: 'Skincare, hygiene & wellness',
    category: 'Personal Care',
    image: GENERATED_IMAGES.personalSupplements,
    surface: 'from-[#F3EFFF] to-white',
    accent: 'text-[#6D3FE8]',
  },
];

export function HomePage({
  medicines,
  loadingMedicines,
  onNavigate,
  onAddToCart,
  onOrderNow,
  onViewDetails,
}: HomePageProps) {
  const featuredMedicines = medicines.filter((m) => m.featured).slice(0, 6);
  const displayMedicines = featuredMedicines.length > 0 ? featuredMedicines : medicines.slice(0, 6);

  return (
    <div className="space-y-16 sm:space-y-24 pb-20">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#063B75] text-white">
        {/* Real-world busy pharmacy background with walking customers */}
        <img
          src={GENERATED_IMAGES.walkingPharmacyBg}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-br from-[#063B75]/76 via-[#0878E8]/56 to-[#16B978]/66"
        />
        {/* Subtle floating medical icons */}
        <div className="pointer-events-none select-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <div className="absolute top-12 left-[6%] text-white/15 animate-float-slow">
            <Pill className="w-12 h-12" />
          </div>
          <div className="absolute bottom-14 left-[44%] text-white/12 animate-float-reverse">
            <HeartPulse className="w-14 h-14" />
          </div>
          <div className="absolute top-16 right-[5%] text-white/12 animate-float-reverse">
            <Stethoscope className="w-16 h-16" />
          </div>
          <div className="absolute bottom-10 right-[12%] text-white/10 animate-float-slow hidden lg:block">
            <Syringe className="w-11 h-11" />
          </div>
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#16B978]/20 blur-3xl" />
          <div className="absolute -bottom-32 -left-24 w-96 h-96 rounded-full bg-[#8B5CF6]/25 blur-3xl" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex flex-col justify-center"
            >
              <p className="text-sm font-semibold text-blue-100 mb-3 tracking-wide">
                {STORE_INFO.tagline} · {STORE_INFO.location}
              </p>

              <h1
                className="font-display font-extrabold tracking-tight leading-[1.08] text-white mb-5"
                style={{ fontSize: 'clamp(2.25rem, 4.4vw, 3.75rem)', textWrap: 'balance' }}
              >
                Welcome to Ayan Medical Store
              </h1>

              <p className="text-base sm:text-lg text-blue-50/95 leading-relaxed max-w-xl mb-8">
                Get quality medicines and healthcare products easily. Order your medicines online and connect directly with our pharmacy through WhatsApp.
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => onNavigate('medicines')}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-[#063B75] font-display font-bold text-sm sm:text-base shadow-lg shadow-blue-950/20 hover:bg-[#EAF5FF] hover:-translate-y-0.5 transition-all cursor-pointer whitespace-nowrap"
                >
                  <span>Shop Medicines</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={buildDirectWhatsAppInquiryUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#FF8C2A] via-[#F43F85] to-[#8B5CF6] animate-gradient text-white font-display font-bold text-sm sm:text-base shadow-lg shadow-pink-600/35 hover:brightness-105 hover:-translate-y-0.5 transition-all whitespace-nowrap"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Order on WhatsApp</span>
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex"
            >
              <div className="relative w-full rounded-3xl overflow-hidden shadow-2xl shadow-blue-950/35 bg-[#063B75]/40 min-h-[260px] sm:min-h-[340px] lg:min-h-[380px] ring-1 ring-white/25">
                <img
                  src={GENERATED_IMAGES.walkingPharmacyBg}
                  alt="Real-world modern pharmacy interior with customers walking down medicine aisles and pharmacists assisting shoppers at Ayan Medical Store"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#063B75]/75 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-3 text-white">
                  <div>
                    <p className="font-display font-bold text-lg leading-tight">
                      Direct Pharmacy Care
                    </p>
                    <p className="text-xs sm:text-sm text-blue-100">
                      Call or WhatsApp {STORE_INFO.phoneDisplay}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10">
          <p className="text-sm font-semibold text-emerald-200 mb-2 drop-shadow-sm">Why Choose Us</p>
          <h2
            className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight drop-shadow-sm"
            style={{ textWrap: 'balance' }}
          >
            Trusted Healthcare Shopping, Built Around You
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.38, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className={`group rounded-2xl p-6 bg-gradient-to-b ${item.surface} shadow-md shadow-blue-950/6 hover:shadow-xl hover:-translate-y-1 transition-all duration-200 flex flex-col`}
              >
                <div
                  className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${item.gradient} text-white flex items-center justify-center shadow-md mb-5 group-hover:scale-105 transition-transform`}
                >
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-display text-lg font-bold text-[#172B4D] mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* Featured Medicines / Departments */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-sm font-semibold text-emerald-200 mb-2 drop-shadow-sm">
              {displayMedicines.length > 0 ? 'Featured Medicines' : 'Browse Departments'}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight drop-shadow-sm">
              {displayMedicines.length > 0
                ? 'Available Healthcare Essentials'
                : 'Pharmacy Categories'}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('medicines')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-white bg-white/15 hover:bg-white/25 backdrop-blur-sm px-4 py-2.5 rounded-xl transition-colors cursor-pointer whitespace-nowrap self-start sm:self-auto"
          >
            <span>View All Medicines</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {loadingMedicines ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="rounded-2xl overflow-hidden bg-white shadow-sm"
              >
                <div className="aspect-[4/3] animate-shimmer" />
                <div className="p-5 space-y-3">
                  <div className="h-3 w-24 animate-shimmer rounded" />
                  <div className="h-5 w-3/4 animate-shimmer rounded" />
                  <div className="h-4 w-full animate-shimmer rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : displayMedicines.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayMedicines.map((medicine, idx) => (
              <MedicineCard
                key={medicine.id}
                medicine={medicine}
                index={idx}
                onAddToCart={onAddToCart}
                onOrderNow={onOrderNow}
                onViewDetails={onViewDetails}
              />
            ))}
          </div>
        ) : (
          <div className="space-y-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {SHOWCASE_DEPARTMENTS.map((dept, idx) => (
                <motion.button
                  key={dept.title}
                  type="button"
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.36, delay: idx * 0.05 }}
                  onClick={() => onNavigate('medicines', dept.category)}
                  className={`group text-left rounded-2xl overflow-hidden bg-gradient-to-b ${dept.surface} shadow-md shadow-blue-950/6 hover:shadow-xl hover:-translate-y-1 transition-all duration-200 cursor-pointer flex flex-col`}
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                    <img
                      src={dept.image}
                      alt={dept.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <p className={`text-xs font-semibold mb-1 ${dept.accent}`}>
                      {dept.category}
                    </p>
                    <h3 className="font-display text-lg font-bold text-[#172B4D] mb-1">
                      {dept.title}
                    </h3>
                    <p className="text-sm text-slate-600 mb-4">{dept.subtitle}</p>
                    <span className="mt-auto inline-flex items-center gap-1.5 text-sm font-semibold text-[#0878E8]">
                      Explore <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </span>
                  </div>
                </motion.button>
              ))}
            </div>

            <div className="rounded-3xl p-8 sm:p-10 bg-gradient-to-r from-[#063B75] via-[#0878E8] to-[#16B978] text-white flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-xl shadow-blue-900/15">
              <div className="max-w-xl">
                <h3 className="font-display text-2xl sm:text-3xl font-bold mb-2">
                  Need a Medicine Right Now?
                </h3>
                <p className="text-sm sm:text-base text-blue-50/95 leading-relaxed">
                  Our online catalog prices and live stock are managed directly by the Ayan Medical Store administrator. Message us on WhatsApp with your medicine list for verified pricing and immediate confirmation.
                </p>
              </div>
              <a
                href={buildDirectWhatsAppInquiryUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white text-[#063B75] font-display font-bold text-sm sm:text-base shadow-lg hover:bg-[#EAF5FF] transition-colors whitespace-nowrap shrink-0"
              >
                <MessageCircle className="w-5 h-5 text-[#16B978]" />
                Send List on WhatsApp
              </a>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
