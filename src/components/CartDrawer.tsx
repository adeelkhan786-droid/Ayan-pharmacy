import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Copy,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import type { User as FirebaseUser } from 'firebase/auth';
import { addDoc, collection, serverTimestamp } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../firebase';
import { type CartItem, LIMITS, type UserProfile } from '../types';
import {
  buildOrderSummaryText,
  buildWhatsAppOrderMessage,
  buildWhatsAppOrderUrl,
  formatPkr,
} from '../utils/whatsapp';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (medicineId: string, qty: number) => void;
  onRemoveItem: (medicineId: string) => void;
  onClearCart: () => void;
  user: FirebaseUser | null;
  profile: UserProfile | null;
  onToast: (msg: string) => void;
}

export function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  user,
  profile,
  onToast,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [copied, setCopied] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [savingOrder, setSavingOrder] = useState(false);

  useEffect(() => {
    if (profile) {
      setCustomerName((prev) => prev || profile.fullName || '');
      setPhone((prev) => prev || profile.phone || '');
      setAddress((prev) => prev || profile.address || '');
    } else if (user?.displayName) {
      setCustomerName((prev) => prev || user.displayName || '');
    }
  }, [profile, user]);

  const totalAmount = useMemo(
    () => items.reduce((sum, item) => sum + item.medicine.pricePkr * item.quantity, 0),
    [items]
  );

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const isDetailsValid =
    customerName.trim().length >= LIMITS.fullNameMin &&
    phone.trim().length >= LIMITS.phoneMin &&
    address.trim().length >= LIMITS.addressMin;

  const waMessage = useMemo(
    () =>
      buildWhatsAppOrderMessage({
        customerName: customerName || '[Customer Name]',
        phone: phone || '[Phone Number]',
        address: address || '[Address]',
        items,
        totalAmount,
      }),
    [customerName, phone, address, items, totalAmount]
  );

  const waUrl = useMemo(() => buildWhatsAppOrderUrl(waMessage), [waMessage]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(waMessage);
      setCopied(true);
      onToast('Order message copied to clipboard.');
      setTimeout(() => setCopied(false), 2000);
    } catch {
      onToast('Could not copy automatically. Please open WhatsApp directly.');
    }
  };

  const handleWhatsAppCheckoutClick = async () => {
    if (!isDetailsValid) {
      setErrorMsg('Please fill in your name, phone number, and delivery address first.');
      return;
    }
    setErrorMsg('');

    if (user && items.length > 0 && !savingOrder) {
      setSavingOrder(true);
      try {
        const itemsSummary = buildOrderSummaryText(items).slice(0, LIMITS.itemsSummaryMax);
        await addDoc(collection(db, 'orders'), {
          userId: user.uid,
          customerName: customerName.trim().slice(0, LIMITS.fullNameMax),
          phone: phone.trim().slice(0, LIMITS.phoneMax),
          address: address.trim().slice(0, LIMITS.addressMax),
          itemsSummary,
          itemCount: totalCount,
          totalAmount,
          status: 'WhatsApp Sent',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        onToast('Order saved to your history and opening WhatsApp!');
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, 'orders');
      } finally {
        setSavingOrder(false);
      }
    } else {
      onToast('Opening WhatsApp with your complete order details.');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 bg-[#063B75]/45 backdrop-blur-xs"
            aria-hidden="true"
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="fixed top-0 right-0 z-50 h-full w-full max-w-md bg-white shadow-2xl flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label="Shopping Cart and WhatsApp Checkout"
          >
            {/* Header */}
            <div className="px-6 py-5 bg-gradient-to-r from-[#063B75] to-[#0878E8] text-white flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="font-display text-lg font-bold leading-tight">Your Cart</h2>
                  <p className="text-xs text-blue-100 tabular-nums">
                    {totalCount} {totalCount === 1 ? 'item' : 'items'} selected
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="w-9 h-9 rounded-xl bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Close cart"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-6">
              {items.length === 0 ? (
                <div className="py-14 text-center space-y-3">
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-[#EAF5FF] text-[#0878E8] flex items-center justify-center">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#172B4D]">
                    Your cart is empty
                  </h3>
                  <p className="text-sm text-slate-600 max-w-xs mx-auto">
                    Add medicines from our catalog, or fill your details below to send a custom order inquiry directly on WhatsApp.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-semibold text-[#172B4D]">Selected Medicines</h3>
                    <button
                      type="button"
                      onClick={onClearCart}
                      className="text-xs font-medium text-red-600 hover:underline cursor-pointer"
                    >
                      Clear all
                    </button>
                  </div>

                  {items.map((item) => (
                    <div
                      key={item.medicine.id}
                      className="flex gap-3.5 p-3 rounded-2xl bg-[#F4F9FF]"
                    >
                      <img
                        src={item.medicine.imageUrl}
                        alt={item.medicine.name}
                        referrerPolicy="no-referrer"
                        className="w-16 h-16 rounded-xl object-cover shrink-0 bg-white"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-sm font-semibold text-[#172B4D] truncate">
                            {item.medicine.name}
                          </h4>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.medicine.id)}
                            className="text-slate-400 hover:text-red-500 p-0.5 cursor-pointer"
                            aria-label={`Remove ${item.medicine.name}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-xs text-slate-500 mb-2">
                          {item.medicine.category} · {formatPkr(item.medicine.pricePkr)}
                        </p>
                        <div className="flex items-center justify-between">
                          <div className="inline-flex items-center gap-1 bg-white rounded-lg p-0.5 shadow-xs">
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.medicine.id, item.quantity - 1)}
                              className="w-6 h-6 rounded flex items-center justify-center hover:bg-[#EAF5FF] cursor-pointer"
                              aria-label="Decrease item quantity"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="w-6 text-center text-xs font-semibold tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQty(item.medicine.id, item.quantity + 1)}
                              className="w-6 h-6 rounded flex items-center justify-center hover:bg-[#EAF5FF] cursor-pointer"
                              aria-label="Increase item quantity"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <span className="font-mono text-xs font-semibold text-[#063B75] tabular-nums">
                            {formatPkr(item.medicine.pricePkr * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Delivery Details */}
              <div className="pt-4 border-t border-slate-100 space-y-3.5">
                <h3 className="font-display text-base font-bold text-[#172B4D]">
                  Delivery Details for WhatsApp Order
                </h3>

                <div>
                  <label htmlFor="cart-name" className="block text-xs font-semibold text-slate-700 mb-1">
                    Customer Name
                  </label>
                  <input
                    id="cart-name"
                    type="text"
                    value={customerName}
                    maxLength={LIMITS.fullNameMax}
                    onChange={(e) => {
                      setCustomerName(e.target.value);
                      setErrorMsg('');
                    }}
                    placeholder="Enter your full name"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F9FF] text-sm text-[#172B4D] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0878E8]"
                  />
                </div>

                <div>
                  <label htmlFor="cart-phone" className="block text-xs font-semibold text-slate-700 mb-1">
                    Phone Number
                  </label>
                  <input
                    id="cart-phone"
                    type="tel"
                    value={phone}
                    maxLength={LIMITS.phoneMax}
                    onChange={(e) => {
                      setPhone(e.target.value);
                      setErrorMsg('');
                    }}
                    placeholder="e.g. 03079704182"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F9FF] text-sm text-[#172B4D] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0878E8] tabular-nums"
                  />
                </div>

                <div>
                  <label htmlFor="cart-address" className="block text-xs font-semibold text-slate-700 mb-1">
                    Delivery Address
                  </label>
                  <textarea
                    id="cart-address"
                    rows={2}
                    value={address}
                    maxLength={LIMITS.addressMax}
                    onChange={(e) => {
                      setAddress(e.target.value);
                      setErrorMsg('');
                    }}
                    placeholder="House / Street / Area near Rohillan Wali Bypass"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F9FF] text-sm text-[#172B4D] placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#0878E8] resize-none"
                  />
                </div>

                {errorMsg && (
                  <p className="text-xs font-medium text-red-600">{errorMsg}</p>
                )}
              </div>
            </div>

            {/* Footer */}
            <div className="p-6 bg-[#F4F9FF] border-t border-blue-100 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-600">Total Amount</span>
                <span className="font-mono text-xl font-bold text-[#063B75] tabular-nums">
                  {formatPkr(totalAmount)}
                </span>
              </div>

              {isDetailsValid ? (
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleWhatsAppCheckoutClick}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-gradient-to-r from-[#FF8C2A] via-[#F43F85] to-[#8B5CF6] animate-gradient text-white font-bold text-sm shadow-lg shadow-pink-500/35 hover:brightness-105 transition-all"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>{savingOrder ? 'Saving & Opening...' : 'Checkout on WhatsApp'}</span>
                </a>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    setErrorMsg('Please enter your name, phone number, and delivery address above.')
                  }
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-gradient-to-r from-[#FF8C2A] via-[#F43F85] to-[#8B5CF6] animate-gradient text-white font-bold text-sm shadow-md shadow-pink-500/25 opacity-90 hover:opacity-100 transition-opacity cursor-pointer"
                >
                  <MessageCircle className="w-5 h-5" />
                  <span>Checkout on WhatsApp</span>
                </button>
              )}

              <button
                type="button"
                onClick={handleCopy}
                className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white text-[#063B75] text-xs font-semibold hover:bg-[#EAF5FF] transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-[#16B978]" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Message Copied!' : 'Copy WhatsApp Order Message'}</span>
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
