import { AnimatePresence, motion } from 'framer-motion';
import {
  Globe,
  MessageCircle,
  Minus,
  Package,
  Pill,
  Plus,
  RotateCw,
  ShieldAlert,
  ShoppingCart,
  ThermometerSnowflake,
  X,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import type { Medicine } from '../types';
import { formatPkr } from '../utils/whatsapp';

interface MedicineDetailModalProps {
  medicine: Medicine | null;
  onClose: () => void;
  onAddToCart: (medicine: Medicine, qty: number) => void;
  onOrderNow: (medicine: Medicine, qty: number) => void;
}

function getStorageNote(medicine: Medicine): string {
  const lower = medicine.name.toLowerCase();
  if (lower.includes('insulin') || lower.includes('lantus') || lower.includes('novorapid') || lower.includes('humulin') || lower.includes('vaccine') || lower.includes('tetanus')) {
    return 'Store refrigerated between 2°C and 8°C. Do not freeze. Keep away from direct sunlight.';
  }
  switch (medicine.category) {
    case 'Syrups':
      return 'Store tightly closed at room temperature below 25°C. Shake well before measuring each dose.';
    case 'Injections':
      return 'Store in a cool, dry place below 25°C away from light. Administer only by a trained healthcare professional.';
    case 'First Aid':
      return 'Keep sealed in a clean, dry cabinet out of direct heat and out of reach of children.';
    case 'Personal Care':
      return 'Keep cap closed after use and store away from direct sunlight or excessive humidity.';
    case 'Vitamins':
    case 'Supplements':
      return 'Keep bottle tightly sealed in a cool, dry place below 25°C to protect potency.';
    default:
      return 'Store in original blister pack in a cool, dry place below 25°C away from moisture and children.';
  }
}

function getUsageGuidance(medicine: Medicine): string {
  switch (medicine.category) {
    case 'Injections':
      return 'Prescription / clinical product. Always follow your physician’s instructions and confirm cold-chain handling on WhatsApp.';
    case 'Tablets':
    case 'Capsules':
      return 'Verify dosage and course duration with a qualified doctor or pharmacist before use, especially if taking other medications.';
    case 'Syrups':
      return 'Use a clean graduated measuring cup or oral syringe for accurate dosing, especially for children.';
    case 'Vitamins':
    case 'Supplements':
      return 'Dietary supplements support general wellness and are not a substitute for a balanced diet or prescribed medical care.';
    case 'First Aid':
      return 'Follow packaging instructions carefully. Seek prompt medical attention for deep wounds, severe burns, or persistent fever.';
    case 'Personal Care':
      return 'For external use only unless specified. Discontinue use if skin irritation occurs.';
  }
}

export function MedicineDetailModal({
  medicine,
  onClose,
  onAddToCart,
  onOrderNow,
}: MedicineDetailModalProps) {
  const [quantity, setQuantity] = useState(1);
  const [isRotating, setIsRotating] = useState(true);
  const [activeSide, setActiveSide] = useState<string | null>(null);

  useEffect(() => {
    setQuantity(1);
    setIsRotating(true);
    setActiveSide(null);
  }, [medicine?.id]);

  useEffect(() => {
    if (!medicine) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [medicine, onClose]);

  const isOutOfStock = medicine?.stockStatus === 'Out of Stock';

  return (
    <AnimatePresence>
      {medicine && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-[#063B75]/55 backdrop-blur-xs"
            aria-hidden="true"
          />

          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 16 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              role="dialog"
              aria-modal="true"
              aria-label={`${medicine.name} details`}
              className="pointer-events-auto relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white rounded-3xl shadow-2xl shadow-blue-950/30 grid grid-cols-1 md:grid-cols-12"
            >
              <button
                type="button"
                onClick={onClose}
                aria-label="Close medicine details"
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/95 hover:bg-[#EAF5FF] text-[#063B75] shadow-md flex items-center justify-center cursor-pointer transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              {/* Image Column — True 6-Face 3D Tumbling Cube */}
              <div className="md:col-span-5 bg-gradient-to-br from-[#EAF5FF] via-white to-[#E8FBF3] flex flex-col items-center justify-center p-6 gap-5 perspective-1000">
                <div className="relative w-full aspect-square max-w-[270px] flex items-center justify-center perspective-1000">
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute bottom-4 left-1/2 w-[50%] h-5 rounded-full bg-[#063B75]/32 blur-md ${
                      activeSide === null ? 'animate-cube-shadow' : '-translate-x-1/2 opacity-30'
                    }`}
                  />
                  <div className="medicine-cube-modal relative preserve-3d">
                    <div
                      className={`relative w-full h-full preserve-3d transition-transform duration-700 ease-out ${
                        activeSide === null
                          ? `animate-medicine-cube ${!isRotating ? 'medicine-rotate-paused' : ''}`
                          : ''
                      }`}
                      style={
                        activeSide !== null
                          ? {
                              transform:
                                activeSide === 'Front'
                                  ? 'rotateX(-16deg) rotateY(-22deg)'
                                  : activeSide === 'Right'
                                  ? 'rotateX(-16deg) rotateY(-112deg)'
                                  : activeSide === 'Back'
                                  ? 'rotateX(-16deg) rotateY(-202deg)'
                                  : activeSide === 'Left'
                                  ? 'rotateX(-16deg) rotateY(-292deg)'
                                  : activeSide === 'Top'
                                  ? 'rotateX(-78deg) rotateY(-18deg)'
                                  : 'rotateX(78deg) rotateY(18deg)',
                            }
                          : undefined
                      }
                    >
                      {/* Face 1: Front */}
                      <div className="absolute inset-0 cube-face-front backface-hidden overflow-hidden border border-white/85 bg-white shadow-[inset_0_0_16px_rgba(6,59,117,0.12)]">
                        <img
                          src={medicine.imageUrl}
                          alt={medicine.name}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover"
                        />
                      </div>

                      {/* Face 2: Right */}
                      <div className="absolute inset-0 cube-face-right backface-hidden overflow-hidden border border-white/80 bg-[#063B75] shadow-[inset_0_0_16px_rgba(0,0,0,0.2)]">
                        <img
                          src={medicine.imageUrl}
                          alt=""
                          aria-hidden="true"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover brightness-95"
                        />
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#063B75]/95 via-[#063B75]/65 to-transparent p-2 text-white text-center">
                          <p className="text-[10px] font-semibold uppercase tracking-wide text-blue-100 truncate">
                            {medicine.category} · {medicine.country || 'Global'}
                          </p>
                        </div>
                      </div>

                      {/* Face 3: Back */}
                      <div className="absolute inset-0 cube-face-back backface-hidden overflow-hidden border border-white/80 bg-gradient-to-br from-[#063B75] via-[#0878E8] to-[#16B978] shadow-[inset_0_0_16px_rgba(0,0,0,0.18)]">
                        <img
                          src={medicine.imageUrl}
                          alt=""
                          aria-hidden="true"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover opacity-30 scale-105"
                        />
                        <div className="absolute inset-0 flex flex-col items-center justify-center p-2.5 text-center text-white">
                          <p className="font-display text-xs font-bold leading-tight line-clamp-3 drop-shadow-sm">
                            {medicine.name}
                          </p>
                          <span className="mt-1 font-mono text-xs font-bold text-emerald-200 tabular-nums">
                            {formatPkr(medicine.pricePkr)}
                          </span>
                        </div>
                      </div>

                      {/* Face 4: Left */}
                      <div className="absolute inset-0 cube-face-left backface-hidden overflow-hidden border border-white/80 bg-[#0F915D] shadow-[inset_0_0_16px_rgba(0,0,0,0.2)]">
                        <img
                          src={medicine.imageUrl}
                          alt=""
                          aria-hidden="true"
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover brightness-95"
                        />
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0D915E]/95 via-[#0D915E]/65 to-transparent p-2 text-white text-center">
                          <p className="text-[10px] font-semibold tracking-wide truncate">
                            {medicine.stockStatus} · {formatPkr(medicine.pricePkr)}
                          </p>
                        </div>
                      </div>

                      {/* Face 5: Top */}
                      <div className="absolute inset-0 cube-face-top backface-hidden overflow-hidden border border-white/85 bg-gradient-to-br from-[#0878E8] via-[#2B9DFF] to-[#60B8FF] flex flex-col items-center justify-center p-3 text-center text-white shadow-[inset_0_0_16px_rgba(255,255,255,0.25)]">
                        <Pill className="w-7 h-7 mb-1.5 drop-shadow-sm" />
                        <span className="text-xs font-display font-bold uppercase tracking-wider leading-tight">
                          {medicine.category}
                        </span>
                      </div>

                      {/* Face 6: Bottom */}
                      <div className="absolute inset-0 cube-face-bottom backface-hidden overflow-hidden border border-white/80 bg-gradient-to-br from-[#063B75] via-[#0A5EB2] to-[#16B978] flex flex-col items-center justify-center p-3 text-center text-white shadow-[inset_0_0_16px_rgba(0,0,0,0.25)]">
                        <span className="font-mono text-sm font-bold text-emerald-200 tabular-nums">
                          {formatPkr(medicine.pricePkr)}
                        </span>
                        <span className="text-[10px] font-semibold uppercase tracking-widest text-blue-100 mt-1">
                          Ayan Medical Store
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 6-Face Cube Controls + Auto-Tumble Toggle */}
                <div className="flex flex-col items-center gap-2.5 w-full">
                  <div className="flex flex-wrap items-center justify-center gap-1.5">
                    {(['Front', 'Right', 'Back', 'Left', 'Top', 'Bottom'] as const).map((label) => {
                      const isSelected = activeSide === label;
                      return (
                        <button
                          key={label}
                          type="button"
                          onClick={() => {
                            setActiveSide(label);
                            setIsRotating(false);
                          }}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer ${
                            isSelected
                              ? 'bg-[#0878E8] text-white shadow-sm'
                              : 'bg-white text-[#172B4D] hover:bg-[#EAF5FF] shadow-xs'
                          }`}
                        >
                          {label}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      if (activeSide !== null) {
                        setActiveSide(null);
                        setIsRotating(true);
                      } else {
                        setIsRotating((r) => !r);
                      }
                    }}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white text-[#063B75] text-xs font-semibold shadow-sm hover:bg-[#EAF5FF] transition-colors cursor-pointer"
                  >
                    <RotateCw className={`w-3.5 h-3.5 text-[#0878E8] ${activeSide === null && isRotating ? 'animate-spin [animation-duration:4s]' : ''}`} />
                    <span>{activeSide === null && isRotating ? 'Pause 3D Cube' : 'Auto 3D Cube'}</span>
                  </button>
                </div>
              </div>

              {/* Content Column */}
              <div className="md:col-span-7 p-6 sm:p-8 flex flex-col gap-5">
                <div className="pr-8">
                  <p className="text-xs font-semibold text-[#0878E8] mb-1.5">
                    {medicine.category} · {medicine.country || 'International'} ·{' '}
                    <span
                      className={
                        medicine.stockStatus === 'In Stock'
                          ? 'text-[#0F915D]'
                          : medicine.stockStatus === 'Low Stock'
                          ? 'text-[#C26A12]'
                          : 'text-red-600'
                      }
                    >
                      {medicine.stockStatus}
                    </span>
                  </p>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#063B75] leading-tight">
                    {medicine.name}
                  </h2>
                  <p className="font-mono text-xl font-bold text-[#0878E8] tabular-nums mt-2">
                    {formatPkr(medicine.pricePkr)}
                  </p>
                </div>

                {/* Full Description */}
                <div className="space-y-1.5">
                  <h3 className="font-display text-sm font-bold text-[#172B4D]">
                    Description & Key Uses
                  </h3>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {medicine.description}
                  </p>
                </div>

                {/* Structured Info */}
                <div className="grid grid-cols-2 gap-3 text-xs bg-[#F4F9FF] rounded-2xl p-4">
                  <div className="flex items-start gap-2">
                    <Package className="w-4 h-4 text-[#0878E8] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-slate-500">Department</p>
                      <p className="font-semibold text-[#172B4D]">{medicine.category}</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-2">
                    <Globe className="w-4 h-4 text-[#16B978] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-slate-500">Country of Origin</p>
                      <p className="font-semibold text-[#172B4D]">
                        {medicine.country || 'International'}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Storage & Safety Guidance */}
                <div className="space-y-3 text-xs text-slate-600 leading-relaxed">
                  <div className="flex items-start gap-2.5">
                    <ThermometerSnowflake className="w-4 h-4 text-[#0878E8] shrink-0 mt-0.5" />
                    <p>
                      <strong className="text-[#172B4D]">Storage:</strong>{' '}
                      {getStorageNote(medicine)}
                    </p>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <ShieldAlert className="w-4 h-4 text-[#FF9F43] shrink-0 mt-0.5" />
                    <p>
                      <strong className="text-[#172B4D]">Safety Note:</strong>{' '}
                      {getUsageGuidance(medicine)}
                    </p>
                  </div>
                </div>

                {/* Quantity & Actions */}
                <div className="pt-4 mt-auto border-t border-slate-100 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-[#172B4D]">Quantity</span>
                    <div className="inline-flex items-center gap-1.5 bg-[#F4F9FF] rounded-xl p-1">
                      <button
                        type="button"
                        disabled={quantity <= 1 || isOutOfStock}
                        onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                        className="w-8 h-8 rounded-lg flex items-center justify-center bg-white text-[#172B4D] hover:bg-[#EAF5FF] disabled:opacity-40 cursor-pointer shadow-xs"
                        aria-label="Decrease quantity"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="w-8 text-center text-sm font-bold tabular-nums">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        disabled={quantity >= 50 || isOutOfStock}
                        onClick={() => setQuantity((q) => Math.min(50, q + 1))}
                        className="w-8 h-8 rounded-lg flex items-center justify-center bg-white text-[#172B4D] hover:bg-[#EAF5FF] disabled:opacity-40 cursor-pointer shadow-xs"
                        aria-label="Increase quantity"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      disabled={isOutOfStock}
                      onClick={() => {
                        onAddToCart(medicine, quantity);
                        onClose();
                      }}
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-[#063B75] to-[#0878E8] text-white text-sm font-semibold hover:opacity-95 disabled:opacity-45 cursor-pointer"
                    >
                      <ShoppingCart className="w-4 h-4" />
                      <span>Add to Cart</span>
                    </button>

                    <button
                      type="button"
                      disabled={isOutOfStock}
                      onClick={() => {
                        onOrderNow(medicine, quantity);
                        onClose();
                      }}
                      className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-[#FF8C2A] via-[#F43F85] to-[#8B5CF6] animate-gradient text-white text-sm font-bold hover:brightness-105 hover:shadow-lg hover:shadow-pink-500/35 disabled:opacity-45 transition-all cursor-pointer shadow-md shadow-pink-500/25"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Order on WhatsApp</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  );
}
