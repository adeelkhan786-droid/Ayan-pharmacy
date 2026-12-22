import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Eye,
  MessageCircle,
  Minus,
  Pill,
  Plus,
  ShoppingCart,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { CardTone, Medicine } from '../types';
import { formatPkr } from '../utils/whatsapp';

interface MedicineCardProps {
  medicine: Medicine;
  index?: number;
  onAddToCart: (medicine: Medicine, qty: number) => void;
  onOrderNow: (medicine: Medicine, qty: number) => void;
  onViewDetails?: (medicine: Medicine) => void;
}

const TONE_STYLES: Record<
  CardTone,
  { surface: string; accentText: string; softBg: string; topBar: string; glowHover: string }
> = {
  blue: {
    surface: 'bg-gradient-to-b from-[#EAF5FF] to-white',
    accentText: 'text-[#0878E8]',
    softBg: 'bg-[#DCEEFF]',
    topBar: 'from-[#063B75] via-[#0878E8] to-[#38BDF8]',
    glowHover: 'hover:shadow-blue-500/20',
  },
  green: {
    surface: 'bg-gradient-to-b from-[#E8FBF3] to-white',
    accentText: 'text-[#0F915D]',
    softBg: 'bg-[#D3F5E6]',
    topBar: 'from-[#0D915E] via-[#16B978] to-[#34D399]',
    glowHover: 'hover:shadow-emerald-500/20',
  },
  purple: {
    surface: 'bg-gradient-to-b from-[#F3EFFF] to-white',
    accentText: 'text-[#6D3FE8]',
    softBg: 'bg-[#E7DFFF]',
    topBar: 'from-[#5B21B6] via-[#8B5CF6] to-[#C084FC]',
    glowHover: 'hover:shadow-violet-500/20',
  },
  pink: {
    surface: 'bg-gradient-to-b from-[#FFF0F7] to-white',
    accentText: 'text-[#C8327A]',
    softBg: 'bg-[#FFE0EF]',
    topBar: 'from-[#BE185D] via-[#F472B6] to-[#FB7185]',
    glowHover: 'hover:shadow-pink-500/20',
  },
};

const STOCK_TEXT_COLOR: Record<Medicine['stockStatus'], string> = {
  'In Stock': 'text-[#0F915D]',
  'Low Stock': 'text-[#C26A12]',
  'Out of Stock': 'text-red-600',
};

const STOCK_DOT_COLOR: Record<Medicine['stockStatus'], string> = {
  'In Stock': 'bg-[#16B978]',
  'Low Stock': 'bg-[#FF9F43]',
  'Out of Stock': 'bg-red-500',
};

export function MedicineCard({
  medicine,
  index = 0,
  onAddToCart,
  onOrderNow,
  onViewDetails,
}: MedicineCardProps) {
  const [quantity, setQuantity] = useState(1);
  const [qtyDirection, setQtyDirection] = useState(1);
  const [imageError, setImageError] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);

  useEffect(() => {
    if (!addedFeedback) return;
    const timer = window.setTimeout(() => setAddedFeedback(false), 1200);
    return () => window.clearTimeout(timer);
  }, [addedFeedback]);

  const tone = TONE_STYLES[medicine.cardTone] || TONE_STYLES.blue;
  const isOutOfStock = medicine.stockStatus === 'Out of Stock';
  const entranceDelay = Math.min(index % 8, 7) * 0.055;

  const handleDecrement = () => {
    if (quantity <= 1) return;
    setQtyDirection(-1);
    setQuantity((q) => Math.max(1, q - 1));
  };

  const handleIncrement = () => {
    if (quantity >= 50) return;
    setQtyDirection(1);
    setQuantity((q) => Math.min(50, q + 1));
  };

  const handleAdd = () => {
    if (isOutOfStock) return;
    onAddToCart(medicine, quantity);
    setAddedFeedback(true);
  };

  return (
    <motion.article
      layout="position"
      initial={{ opacity: 0, y: 26, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92, y: 12 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{
        duration: 0.42,
        delay: entranceDelay,
        ease: [0.16, 1, 0.3, 1],
        layout: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
      }}
      whileHover={{
        y: -7,
        transition: { type: 'spring', stiffness: 360, damping: 24 },
      }}
      className={`group relative flex flex-col h-full rounded-2xl overflow-hidden shadow-md shadow-blue-950/6 hover:shadow-2xl ${tone.glowHover} transition-shadow duration-300 ${tone.surface}`}
    >
      {/* Animated gradient accent bar along top edge */}
      <div
        className={`h-1 w-full bg-gradient-to-r ${tone.topBar} origin-left scale-x-100 group-hover:h-1.5 transition-all duration-300`}
        aria-hidden="true"
      />

      <button
        type="button"
        onClick={() => onViewDetails?.(medicine)}
        className={`relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-[#F8FBFF] via-[#EBF4FF] to-[#DFEEFF] flex items-center justify-center text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0878E8] perspective-1000`}
        aria-label={`View full description for ${medicine.name}`}
      >
        {/* Synchronized floating studio floor shadow */}
        <span
          aria-hidden="true"
          className="animate-cube-shadow pointer-events-none absolute bottom-3 left-1/2 w-[44%] h-4 rounded-full bg-[#063B75]/35 blur-md"
          style={{ animationDelay: `${-(index % 8) * 1.25}s` }}
        />

        {/* True 6-Face Solid 3D Medicine Cube */}
        <div className="medicine-cube-card relative preserve-3d">
          <div
            className="relative w-full h-full preserve-3d animate-medicine-cube"
            style={{ animationDelay: `${-(index % 8) * 1.25}s` }}
          >
            {/* Face 1: FRONT (0°) */}
            <div className="absolute inset-0 cube-face-front backface-hidden overflow-hidden border border-white/80 bg-white shadow-[inset_0_0_14px_rgba(6,59,117,0.14)]">
              {!imageError ? (
                <img
                  src={medicine.imageUrl}
                  alt={medicine.name}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className={`w-full h-full flex flex-col items-center justify-center gap-1 ${tone.softBg} ${tone.accentText}`}>
                  <Pill className="w-7 h-7 opacity-85" />
                  <span className="text-[10px] font-semibold px-1 text-center">{medicine.category}</span>
                </div>
              )}
            </div>

            {/* Face 2: RIGHT (90°) */}
            <div className="absolute inset-0 cube-face-right backface-hidden overflow-hidden border border-white/70 bg-gradient-to-br from-[#063B75] to-[#0878E8] shadow-[inset_0_0_14px_rgba(0,0,0,0.2)]">
              {!imageError ? (
                <img
                  src={medicine.imageUrl}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover brightness-95"
                />
              ) : (
                <div className={`w-full h-full flex items-center justify-center ${tone.softBg} ${tone.accentText}`}>
                  <Pill className="w-7 h-7 opacity-80" />
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#063B75]/95 via-[#063B75]/65 to-transparent px-1.5 py-1.5 text-white text-center">
                <p className="text-[9px] font-semibold uppercase tracking-wide text-blue-100 truncate">
                  {medicine.country || 'Global'}
                </p>
              </div>
            </div>

            {/* Face 3: BACK (180°) */}
            <div className="absolute inset-0 cube-face-back backface-hidden overflow-hidden border border-white/70 bg-gradient-to-br from-[#063B75] via-[#0878E8] to-[#16B978] shadow-[inset_0_0_16px_rgba(0,0,0,0.18)]">
              {!imageError && (
                <img
                  src={medicine.imageUrl}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover opacity-35 scale-105"
                />
              )}
              <div className="absolute inset-0 flex flex-col items-center justify-center p-2 text-center text-white">
                <p className="font-display text-[11px] font-bold leading-tight line-clamp-2 drop-shadow-sm">
                  {medicine.name}
                </p>
                <span className="mt-1 font-mono text-[10px] font-bold text-emerald-200 tabular-nums">
                  {formatPkr(medicine.pricePkr)}
                </span>
              </div>
            </div>

            {/* Face 4: LEFT (270°) */}
            <div className="absolute inset-0 cube-face-left backface-hidden overflow-hidden border border-white/70 bg-gradient-to-br from-[#0D915E] to-[#0878E8] shadow-[inset_0_0_14px_rgba(0,0,0,0.2)]">
              {!imageError ? (
                <img
                  src={medicine.imageUrl}
                  alt=""
                  aria-hidden="true"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover brightness-95"
                />
              ) : (
                <div className={`w-full h-full flex items-center justify-center ${tone.softBg} ${tone.accentText}`}>
                  <Pill className="w-7 h-7 opacity-80" />
                </div>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0D915E]/95 via-[#0D915E]/60 to-transparent px-1.5 py-1.5 text-white text-center">
                <p className="text-[9px] font-semibold tracking-wide truncate">
                  {medicine.stockStatus}
                </p>
              </div>
            </div>

            {/* Face 5: TOP (+90° X) */}
            <div className="absolute inset-0 cube-face-top backface-hidden overflow-hidden border border-white/80 bg-gradient-to-br from-[#0878E8] via-[#2B9DFF] to-[#60B8FF] flex flex-col items-center justify-center p-2 text-center text-white shadow-[inset_0_0_14px_rgba(255,255,255,0.25)]">
              <Pill className="w-5 h-5 mb-1 drop-shadow-sm" />
              <span className="text-[10px] font-display font-bold uppercase tracking-wider leading-tight">
                {medicine.category}
              </span>
            </div>

            {/* Face 6: BOTTOM (-90° X) */}
            <div className="absolute inset-0 cube-face-bottom backface-hidden overflow-hidden border border-white/70 bg-gradient-to-br from-[#063B75] via-[#0A5EB2] to-[#16B978] flex flex-col items-center justify-center p-2 text-center text-white shadow-[inset_0_0_14px_rgba(0,0,0,0.25)]">
              <span className="font-mono text-xs font-bold text-emerald-200 tabular-nums">
                {formatPkr(medicine.pricePkr)}
              </span>
              <span className="text-[9px] font-semibold uppercase tracking-widest text-blue-100 mt-0.5">
                Ayan Store
              </span>
            </div>
          </div>
        </div>

        {/* Glossy diagonal shine sweep on hover */}
        <span
          aria-hidden="true"
          className="medicine-shine-sweep pointer-events-none absolute inset-y-0 left-0 w-1/2 -translate-x-[150%] bg-gradient-to-r from-transparent via-white/30 to-transparent"
        />

        {/* Slide-up view details overlay bar */}
        {onViewDetails && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-center justify-center gap-1.5 py-1.5 bg-gradient-to-t from-[#063B75]/85 via-[#063B75]/50 to-transparent text-white text-[11px] font-semibold opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300"
          >
            <Eye className="w-3.5 h-3.5" />
            3D Cube · Hover pauses
          </span>
        )}
      </button>

      <div className="flex flex-col flex-1 p-5 gap-3">
        <div className="flex items-center justify-between gap-2 text-xs font-medium text-slate-500">
          <div className="flex items-center gap-1.5 min-w-0 truncate">
            <span className={`${tone.accentText} shrink-0`}>{medicine.category}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate text-slate-600">{medicine.country || 'International'}</span>
          </div>
          <span className={`${STOCK_TEXT_COLOR[medicine.stockStatus]} shrink-0 inline-flex items-center gap-1.5`}>
            <span className="relative flex h-2 w-2" aria-hidden="true">
              {!isOutOfStock && (
                <span
                  className={`animate-stock-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${STOCK_DOT_COLOR[medicine.stockStatus]}`}
                />
              )}
              <span
                className={`relative inline-flex rounded-full h-2 w-2 ${STOCK_DOT_COLOR[medicine.stockStatus]}`}
              />
            </span>
            {medicine.stockStatus}
          </span>
        </div>

        <button
          type="button"
          onClick={() => onViewDetails?.(medicine)}
          className="text-left cursor-pointer hover:text-[#0878E8] transition-colors"
        >
          <h3 className="font-display text-lg font-bold text-[#172B4D] group-hover:text-[#063B75] leading-snug line-clamp-1 transition-colors">
            {medicine.name}
          </h3>
        </button>

        <div className="space-y-1.5">
          <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
            {medicine.description}
          </p>
          {onViewDetails && (
            <button
              type="button"
              onClick={() => onViewDetails(medicine)}
              className={`inline-flex items-center gap-1 text-xs font-semibold ${tone.accentText} hover:underline cursor-pointer`}
            >
              <span>Read full details</span>
              <ArrowRight className="w-3 h-3 transition-transform duration-200 group-hover:translate-x-1" />
            </button>
          )}
        </div>

        <div className="pt-2 mt-auto flex items-center justify-between gap-3 border-t border-slate-200/70">
          <div>
            <p className="text-xs text-slate-500">Price</p>
            <p className="font-mono text-base font-semibold text-[#063B75] tabular-nums transition-transform duration-200 origin-left group-hover:scale-105">
              {formatPkr(medicine.pricePkr)}
            </p>
          </div>

          <div
            className="inline-flex items-center gap-1 bg-white rounded-xl p-1 shadow-sm shadow-blue-950/8"
            aria-label={`Quantity for ${medicine.name}`}
          >
            <motion.button
              type="button"
              whileTap={{ scale: 0.85 }}
              disabled={quantity <= 1 || isOutOfStock}
              onClick={handleDecrement}
              className="w-7 h-7 rounded-lg flex items-center justify-center text-[#172B4D] hover:bg-[#EAF5FF] disabled:opacity-40 cursor-pointer transition-colors"
              aria-label="Decrease quantity"
            >
              <Minus className="w-3.5 h-3.5" />
            </motion.button>
            <div className="w-7 h-5 flex items-center justify-center overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={quantity}
                  initial={{ opacity: 0, y: qtyDirection > 0 ? 10 : -10, scale: 0.8 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: qtyDirection > 0 ? -10 : 10, scale: 0.8 }}
                  transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                  className="text-sm font-semibold tabular-nums"
                >
                  {quantity}
                </motion.span>
              </AnimatePresence>
            </div>
            <motion.button
              type="button"
              whileTap={{ scale: 0.85 }}
              disabled={quantity >= 50 || isOutOfStock}
              onClick={handleIncrement}
              className="w-7 h-7 rounded-lg flex items-center justify-center text-[#172B4D] hover:bg-[#EAF5FF] disabled:opacity-40 cursor-pointer transition-colors"
              aria-label="Increase quantity"
            >
              <Plus className="w-3.5 h-3.5" />
            </motion.button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2.5 pt-1">
          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            disabled={isOutOfStock}
            onClick={handleAdd}
            className={`inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl text-white text-xs sm:text-sm font-semibold hover:opacity-95 disabled:opacity-45 transition-all cursor-pointer whitespace-nowrap shadow-sm ${
              addedFeedback
                ? 'bg-gradient-to-r from-[#16B978] to-[#0878E8]'
                : 'bg-gradient-to-r from-[#063B75] to-[#0878E8]'
            }`}
          >
            <AnimatePresence mode="wait" initial={false}>
              {addedFeedback ? (
                <motion.span
                  key="added"
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.7 }}
                  transition={{ duration: 0.16 }}
                  className="inline-flex items-center gap-1.5"
                >
                  <Check className="w-3.5 h-3.5 shrink-0" />
                  <span>Added!</span>
                </motion.span>
              ) : (
                <motion.span
                  key="add"
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85 }}
                  transition={{ duration: 0.14 }}
                  className="inline-flex items-center gap-1.5"
                >
                  <ShoppingCart className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:-rotate-6" />
                  <span>Add to Cart</span>
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            disabled={isOutOfStock}
            onClick={() => onOrderNow(medicine, quantity)}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-gradient-to-r from-[#FF8C2A] via-[#F43F85] to-[#8B5CF6] animate-gradient text-white text-xs sm:text-sm font-bold hover:brightness-105 hover:shadow-lg hover:shadow-pink-500/35 disabled:opacity-45 transition-all cursor-pointer whitespace-nowrap shadow-md shadow-pink-500/25"
          >
            <MessageCircle className="w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:scale-110" />
            <span>Order Now</span>
          </motion.button>
        </div>
      </div>
    </motion.article>
  );
}
