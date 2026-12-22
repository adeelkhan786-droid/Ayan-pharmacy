import { motion } from 'framer-motion';
import {
  browserLocalPersistence,
  browserSessionPersistence,
  createUserWithEmailAndPassword,
  sendEmailVerification,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User as FirebaseUser,
} from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  Edit3,
  Eye,
  EyeOff,
  Inbox,
  LogOut,
  Package,
  Plus,
  Shield,
  ShoppingBag,
  Trash2,
  User,
} from 'lucide-react';
import { type FormEvent, useCallback, useEffect, useState } from 'react';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../firebase';
import {
  CARD_TONES,
  type CardTone,
  type ContactMessage,
  getCategoryImage,
  IMAGE_PRESETS,
  LIMITS,
  type Medicine,
  MEDICINE_CATEGORIES,
  type MedicineCategory,
  type OrderRecord,
  type OrderStatus,
  STOCK_STATUSES,
  type StockStatus,
  STORE_INFO,
  type UserProfile,
} from '../types';
import { formatFirestoreDate, formatPkr } from '../utils/whatsapp';

interface AuthAccountPageProps {
  user: FirebaseUser | null;
  profile: UserProfile | null;
  isAdmin: boolean;
  medicines: Medicine[];
  onRefreshProfile: () => Promise<void>;
  onToast: (msg: string) => void;
}

type AuthMode = 'login' | 'signup' | 'reset';
type DashboardTab = 'profile' | 'orders' | 'admin-products' | 'admin-orders' | 'admin-messages';

const ORDER_STATUSES: OrderStatus[] = ['WhatsApp Sent', 'Confirmed', 'Completed', 'Cancelled'];

function friendlyAuthError(err: unknown): string {
  const code = (err as { code?: string })?.code || '';
  if (code === 'auth/operation-not-allowed') {
    return 'Email/Password sign-in is not yet enabled in Firebase Console. Please use "Continue with Google" right below, or enable Email/Password under Firebase Console → Authentication → Sign-in method.';
  }
  if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
    return 'Incorrect email or password. Please check your details and try again.';
  }
  if (code === 'auth/email-already-in-use') {
    return 'An account with this email already exists. Try signing in instead.';
  }
  if (code === 'auth/weak-password') {
    return 'Please choose a stronger password (at least 6 characters).';
  }
  if (code === 'auth/popup-closed-by-user') {
    return 'Google sign-in popup was closed before completing.';
  }
  return 'Could not complete sign-in. Please try again.';
}

export function AuthAccountPage({
  user,
  profile,
  isAdmin,
  medicines,
  onRefreshProfile,
  onToast,
}: AuthAccountPageProps) {
  const [authMode, setAuthMode] = useState<AuthMode>('login');
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [authBusy, setAuthBusy] = useState(false);
  const [authError, setAuthError] = useState('');
  const [authNotice, setAuthNotice] = useState('');

  // Login / Signup inputs
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [fullNameInput, setFullNameInput] = useState('');
  const [phoneInput, setPhoneInput] = useState('');

  // Signed-in Dashboard
  const [activeTab, setActiveTab] = useState<DashboardTab>('profile');
  const [editName, setEditName] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [editAddress, setEditAddress] = useState('');
  const [savingProfile, setSavingProfile] = useState(false);

  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loadingMessages, setLoadingMessages] = useState(false);

  // Admin Medicine Form
  const [editingMedId, setEditingMedId] = useState<string | null>(null);
  const [medName, setMedName] = useState('');
  const [medCategory, setMedCategory] = useState<MedicineCategory>('Tablets');
  const [medCountry, setMedCountry] = useState('Pakistan');
  const [medPrice, setMedPrice] = useState('');
  const [medStock, setMedStock] = useState<StockStatus>('In Stock');
  const [medDesc, setMedDesc] = useState('');
  const [medImage, setMedImage] = useState<string>(IMAGE_PRESETS[0].url);
  const [medTone, setMedTone] = useState<CardTone>('blue');
  const [medFeatured, setMedFeatured] = useState(true);
  const [savingMed, setSavingMed] = useState(false);

  useEffect(() => {
    if (profile) {
      setEditName(profile.fullName || '');
      setEditPhone(profile.phone || '');
      setEditAddress(profile.address || '');
    } else if (user) {
      setEditName(user.displayName || '');
    }
  }, [profile, user]);

  const loadOrders = useCallback(async () => {
    if (!user) return;
    setLoadingOrders(true);
    try {
      const q = isAdmin && activeTab === 'admin-orders'
        ? query(collection(db, 'orders'), orderBy('createdAt', 'desc'), limit(50))
        : query(
            collection(db, 'orders'),
            where('userId', '==', user.uid),
            limit(50)
          );
      const snap = await getDocs(q);
      const rows: OrderRecord[] = snap.docs.map((d) => ({
        id: d.id,
        ...(d.data() as Omit<OrderRecord, 'id'>),
      }));
      setOrders(rows);
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'orders');
    } finally {
      setLoadingOrders(false);
    }
  }, [user, isAdmin, activeTab]);

  const loadMessages = useCallback(async () => {
    if (!user || !isAdmin) return;
    setLoadingMessages(true);
    try {
      const q = query(collection(db, 'messages'), orderBy('createdAt', 'desc'), limit(50));
      const snap = await getDocs(q);
      setMessages(
        snap.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<ContactMessage, 'id'>),
        }))
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.LIST, 'messages');
    } finally {
      setLoadingMessages(false);
    }
  }, [user, isAdmin]);

  useEffect(() => {
    if (user && (activeTab === 'orders' || activeTab === 'admin-orders')) {
      void loadOrders();
    }
    if (user && isAdmin && activeTab === 'admin-messages') {
      void loadMessages();
    }
  }, [user, isAdmin, activeTab, loadOrders, loadMessages]);

  const ensureProfileExists = async (signedInUser: FirebaseUser, name?: string, phone?: string) => {
    const userRef = doc(db, 'users', signedInUser.uid);
    try {
      await setDoc(userRef, {
        uid: signedInUser.uid,
        fullName: (name || signedInUser.displayName || 'Customer').slice(0, LIMITS.fullNameMax),
        email: (signedInUser.email || '').slice(0, LIMITS.emailMax),
        phone: (phone || '').slice(0, LIMITS.phoneMax),
        address: '',
        role: 'customer',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch {
      // Profile may already exist; ignore duplicate creation conflicts.
    }
    await onRefreshProfile();
  };

  const handleGoogleSignIn = async () => {
    setAuthError('');
    setAuthNotice('');
    setAuthBusy(true);
    try {
      await setPersistence(auth, rememberMe ? browserLocalPersistence : browserSessionPersistence);
      const cred = await signInWithPopup(auth, googleProvider);
      if (!profile) {
        await ensureProfileExists(cred.user);
      }
      onToast('Signed in successfully!');
    } catch (err) {
      setAuthError(friendlyAuthError(err));
    } finally {
      setAuthBusy(false);
    }
  };

  const handleEmailAuth = async (e: FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthNotice('');

    if (authMode === 'reset') {
      if (!emailInput.trim()) {
        setAuthError('Enter your email address first.');
        return;
      }
      setAuthBusy(true);
      try {
        await sendPasswordResetEmail(auth, emailInput.trim());
        setAuthNotice('Password reset link sent! Please check your email inbox.');
      } catch (err) {
        setAuthError(friendlyAuthError(err));
      } finally {
        setAuthBusy(false);
      }
      return;
    }

    if (authMode === 'signup') {
      if (fullNameInput.trim().length < 2) {
        setAuthError('Please enter your full name.');
        return;
      }
      if (passwordInput.length < 6) {
        setAuthError('Password must be at least 6 characters long.');
        return;
      }
      if (passwordInput !== confirmPassword) {
        setAuthError('Passwords do not match.');
        return;
      }
      setAuthBusy(true);
      try {
        await setPersistence(auth, rememberMe ? browserLocalPersistence : browserSessionPersistence);
        const cred = await createUserWithEmailAndPassword(auth, emailInput.trim(), passwordInput);
        await updateProfile(cred.user, { displayName: fullNameInput.trim() });
        await ensureProfileExists(cred.user, fullNameInput.trim(), phoneInput.trim());
        await sendEmailVerification(cred.user).catch(() => undefined);
        onToast('Account created! Welcome to Ayan Medical Store.');
      } catch (err) {
        setAuthError(friendlyAuthError(err));
      } finally {
        setAuthBusy(false);
      }
      return;
    }

    setAuthBusy(true);
    try {
      await setPersistence(auth, rememberMe ? browserLocalPersistence : browserSessionPersistence);
      await signInWithEmailAndPassword(auth, emailInput.trim(), passwordInput);
      onToast('Welcome back!');
    } catch (err) {
      setAuthError(friendlyAuthError(err));
    } finally {
      setAuthBusy(false);
    }
  };

  const handleSaveProfile = async (e: FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSavingProfile(true);
    try {
      const ref = doc(db, 'users', user.uid);
      if (profile) {
        await updateDoc(ref, {
          fullName: editName.trim().slice(0, LIMITS.fullNameMax),
          phone: editPhone.trim().slice(0, LIMITS.phoneMax),
          address: editAddress.trim().slice(0, LIMITS.addressMax),
          updatedAt: serverTimestamp(),
        });
      } else {
        await setDoc(ref, {
          uid: user.uid,
          fullName: (editName.trim() || 'Customer').slice(0, LIMITS.fullNameMax),
          email: (user.email || '').slice(0, LIMITS.emailMax),
          phone: editPhone.trim().slice(0, LIMITS.phoneMax),
          address: editAddress.trim().slice(0, LIMITS.addressMax),
          role: 'customer',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      await onRefreshProfile();
      onToast('Profile details saved.');
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `users/${user.uid}`);
    } finally {
      setSavingProfile(false);
    }
  };

  const resetMedicineForm = () => {
    setEditingMedId(null);
    setMedName('');
    setMedCategory('Tablets');
    setMedCountry('Pakistan');
    setMedPrice('');
    setMedStock('In Stock');
    setMedDesc('');
    setMedImage(IMAGE_PRESETS[0].url);
    setMedTone('blue');
    setMedFeatured(true);
  };

  const handleEditMedicine = (med: Medicine) => {
    setEditingMedId(med.id);
    setMedName(med.name);
    setMedCategory(med.category);
    setMedCountry(med.country || 'Pakistan');
    setMedPrice(String(med.pricePkr));
    setMedStock(med.stockStatus);
    setMedDesc(med.description);
    setMedImage(med.imageUrl);
    setMedTone(med.cardTone);
    setMedFeatured(med.featured);
  };

  const handleSaveMedicine = async (e: FormEvent) => {
    e.preventDefault();
    if (!user || !isAdmin) return;
    const numericPrice = Number(medPrice);
    if (!Number.isFinite(numericPrice) || numericPrice < 0 || numericPrice > LIMITS.priceMax) {
      onToast('Please enter a valid price in PKR.');
      return;
    }
    if (medName.trim().length < LIMITS.medicineNameMin) {
      onToast('Please enter a medicine name.');
      return;
    }
    if (medCountry.trim().length < LIMITS.countryMin) {
      onToast('Please enter the country of origin.');
      return;
    }
    if (medDesc.trim().length < LIMITS.medicineDescMin) {
      onToast('Please add a short product description.');
      return;
    }

    setSavingMed(true);
    try {
      const safeImage = LIMITS.imageUrlPattern.test(medImage.trim())
        ? medImage.trim().slice(0, LIMITS.imageUrlMax)
        : getCategoryImage(medCategory);

      if (editingMedId) {
        await updateDoc(doc(db, 'medicines', editingMedId), {
          name: medName.trim().slice(0, LIMITS.medicineNameMax),
          category: medCategory,
          country: medCountry.trim().slice(0, LIMITS.countryMax),
          pricePkr: numericPrice,
          stockStatus: medStock,
          description: medDesc.trim().slice(0, LIMITS.medicineDescMax),
          imageUrl: safeImage,
          featured: medFeatured,
          cardTone: medTone,
          updatedAt: serverTimestamp(),
        });
        onToast('Medicine updated.');
      } else {
        await addDoc(collection(db, 'medicines'), {
          name: medName.trim().slice(0, LIMITS.medicineNameMax),
          category: medCategory,
          country: medCountry.trim().slice(0, LIMITS.countryMax),
          pricePkr: numericPrice,
          stockStatus: medStock,
          description: medDesc.trim().slice(0, LIMITS.medicineDescMax),
          imageUrl: safeImage,
          featured: medFeatured,
          cardTone: medTone,
          createdBy: user.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        onToast('New medicine published to catalog.');
      }
      resetMedicineForm();
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'medicines');
    } finally {
      setSavingMed(false);
    }
  };

  const handleDeleteMedicine = async (medId: string) => {
    if (!isAdmin) return;
    try {
      await deleteDoc(doc(db, 'medicines', medId));
      if (editingMedId === medId) resetMedicineForm();
      onToast('Medicine removed from catalog.');
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `medicines/${medId}`);
    }
  };

  const handleUpdateOrderStatus = async (orderId: string, status: OrderStatus) => {
    try {
      await updateDoc(doc(db, 'orders', orderId), {
        status,
        updatedAt: serverTimestamp(),
      });
      setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
      onToast(`Order status updated to ${status}.`);
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `orders/${orderId}`);
    }
  };

  const handleToggleMessageRead = async (msg: ContactMessage) => {
    try {
      const nextStatus = msg.status === 'New' ? 'Read' : 'New';
      await updateDoc(doc(db, 'messages', msg.id), { status: nextStatus });
      setMessages((prev) => prev.map((m) => (m.id === msg.id ? { ...m, status: nextStatus } : m)));
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `messages/${msg.id}`);
    }
  };

  const handleDeleteMessage = async (msgId: string) => {
    try {
      await deleteDoc(doc(db, 'messages', msgId));
      setMessages((prev) => prev.filter((m) => m.id !== msgId));
      onToast('Inquiry deleted.');
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `messages/${msgId}`);
    }
  };

  // --- SIGNED-OUT VIEW ---
  if (!user) {
    return (
      <section className="min-h-[calc(100vh-140px)] bg-gradient-to-br from-[#063B75] via-[#0878E8] to-[#8B5CF6] animate-gradient py-14 sm:py-20 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-md mx-auto bg-white rounded-3xl shadow-2xl shadow-blue-950/30 p-7 sm:p-9"
        >
          <div className="text-center mb-6">
            <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-[#063B75] via-[#0878E8] to-[#16B978] flex items-center justify-center shadow-lg shadow-blue-600/25">
              <User className="w-7 h-7 text-white" />
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#063B75]">
              {authMode === 'login'
                ? 'Welcome Back'
                : authMode === 'signup'
                ? 'Create Account'
                : 'Reset Password'}
            </h1>
            <p className="text-sm text-slate-600 mt-1">
              {STORE_INFO.displayName} · {STORE_INFO.tagline}
            </p>
          </div>

          {authMode !== 'reset' && (
            <div className="grid grid-cols-2 gap-1.5 p-1 bg-[#EAF5FF] rounded-xl mb-6">
              <button
                type="button"
                onClick={() => {
                  setAuthMode('login');
                  setAuthError('');
                  setAuthNotice('');
                }}
                className={`py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                  authMode === 'login'
                    ? 'bg-white text-[#063B75] shadow-sm'
                    : 'text-slate-600 hover:text-[#063B75]'
                }`}
              >
                Login
              </button>
              <button
                type="button"
                onClick={() => {
                  setAuthMode('signup');
                  setAuthError('');
                  setAuthNotice('');
                }}
                className={`py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                  authMode === 'signup'
                    ? 'bg-white text-[#063B75] shadow-sm'
                    : 'text-slate-600 hover:text-[#063B75]'
                }`}
              >
                Sign Up
              </button>
            </div>
          )}

          {/* One-Click Google Sign-In */}
          <button
            type="button"
            disabled={authBusy}
            onClick={handleGoogleSignIn}
            className="w-full inline-flex items-center justify-center gap-3 px-4 py-3 rounded-xl bg-white border border-slate-200 hover:bg-[#EAF5FF] text-[#172B4D] text-sm font-semibold shadow-xs transition-colors cursor-pointer mb-5"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14A11.995 11.995 0 0 0 12 24Z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.24A7.12 7.12 0 0 1 4.9 12c0-.78.14-1.54.38-2.24V6.62H1.29A11.996 11.996 0 0 0 0 12c0 1.92.46 3.74 1.29 5.38l3.99-3.14Z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.25 2.69 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
              />
            </svg>
            <span>Continue with Google</span>
          </button>

          <div className="relative mb-5 text-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-slate-200" />
            </div>
            <span className="relative bg-white px-3 text-xs font-medium text-slate-400">
              or use email
            </span>
          </div>

          <form onSubmit={handleEmailAuth} className="space-y-4">
            {authMode === 'signup' && (
              <>
                <div>
                  <label htmlFor="auth-fullname" className="block text-xs font-semibold text-slate-700 mb-1">
                    Full Name
                  </label>
                  <input
                    id="auth-fullname"
                    type="text"
                    required
                    maxLength={LIMITS.fullNameMax}
                    value={fullNameInput}
                    onChange={(e) => setFullNameInput(e.target.value)}
                    placeholder="Muhammad Ayan"
                    className="w-full px-4 py-3 rounded-xl bg-[#F4F9FF] text-sm text-[#172B4D] focus:outline-none focus:ring-2 focus:ring-[#0878E8]"
                  />
                </div>
                <div>
                  <label htmlFor="auth-phone" className="block text-xs font-semibold text-slate-700 mb-1">
                    Phone Number
                  </label>
                  <input
                    id="auth-phone"
                    type="tel"
                    maxLength={LIMITS.phoneMax}
                    value={phoneInput}
                    onChange={(e) => setPhoneInput(e.target.value)}
                    placeholder="03079704182"
                    className="w-full px-4 py-3 rounded-xl bg-[#F4F9FF] text-sm text-[#172B4D] focus:outline-none focus:ring-2 focus:ring-[#0878E8] tabular-nums"
                  />
                </div>
              </>
            )}

            <div>
              <label htmlFor="auth-email" className="block text-xs font-semibold text-slate-700 mb-1">
                Email Address
              </label>
              <input
                id="auth-email"
                type="email"
                required
                maxLength={LIMITS.emailMax}
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="you@example.com"
                className="w-full px-4 py-3 rounded-xl bg-[#F4F9FF] text-sm text-[#172B4D] focus:outline-none focus:ring-2 focus:ring-[#0878E8]"
              />
            </div>

            {authMode !== 'reset' && (
              <div>
                <label htmlFor="auth-password" className="block text-xs font-semibold text-slate-700 mb-1">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="auth-password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-4 pr-11 py-3 rounded-xl bg-[#F4F9FF] text-sm text-[#172B4D] focus:outline-none focus:ring-2 focus:ring-[#0878E8]"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword((p) => !p)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#0878E8] cursor-pointer"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            )}

            {authMode === 'signup' && (
              <div>
                <label htmlFor="auth-confirm" className="block text-xs font-semibold text-slate-700 mb-1">
                  Confirm Password
                </label>
                <input
                  id="auth-confirm"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 rounded-xl bg-[#F4F9FF] text-sm text-[#172B4D] focus:outline-none focus:ring-2 focus:ring-[#0878E8]"
                />
              </div>
            )}

            {authMode === 'login' && (
              <div className="flex items-center justify-between text-xs">
                <label className="inline-flex items-center gap-2 text-slate-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="rounded accent-[#0878E8]"
                  />
                  Remember me
                </label>
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('reset');
                    setAuthError('');
                  }}
                  className="font-semibold text-[#0878E8] hover:underline cursor-pointer"
                >
                  Forgot password?
                </button>
              </div>
            )}

            {authError && (
              <p className="text-xs font-medium text-red-600 bg-red-50 rounded-xl px-3.5 py-2.5 leading-relaxed">
                {authError}
              </p>
            )}
            {authNotice && (
              <p className="text-xs font-medium text-emerald-700 bg-emerald-50 rounded-xl px-3.5 py-2.5 leading-relaxed">
                {authNotice}
              </p>
            )}

            <button
              type="submit"
              disabled={authBusy}
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[#063B75] via-[#0878E8] to-[#8B5CF6] animate-gradient text-white font-display font-bold text-sm shadow-lg shadow-blue-600/25 hover:opacity-95 disabled:opacity-60 transition-opacity cursor-pointer"
            >
              {authBusy
                ? 'Please wait...'
                : authMode === 'login'
                ? 'Login'
                : authMode === 'signup'
                ? 'Create Account'
                : 'Send Reset Link'}
            </button>

            {authMode === 'reset' && (
              <button
                type="button"
                onClick={() => {
                  setAuthMode('login');
                  setAuthError('');
                  setAuthNotice('');
                }}
                className="w-full text-xs font-semibold text-[#0878E8] hover:underline pt-1 cursor-pointer"
              >
                Back to Login
              </button>
            )}
          </form>
        </motion.div>
      </section>
    );
  }

  // --- SIGNED-IN DASHBOARD ---
  return (
    <div className="pb-20">
      <section className="bg-gradient-to-r from-[#063B75] via-[#0878E8] to-[#8B5CF6] animate-gradient text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs sm:text-sm font-semibold text-blue-100 mb-1">
              {isAdmin ? 'Store Administrator' : 'Customer Account'}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-extrabold">
              {profile?.fullName || user.displayName || 'Welcome'}
            </h1>
            <p className="text-sm text-blue-100/90 mt-1">{user.email}</p>
          </div>
          <button
            type="button"
            onClick={() => signOut(auth).then(() => onToast('Signed out.'))}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-sm font-semibold transition-colors cursor-pointer self-start sm:self-auto"
          >
            <LogOut className="w-4 h-4" />
            Sign Out
          </button>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-8">
        {/* Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab('profile')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
              activeTab === 'profile'
                ? 'bg-[#0878E8] text-white shadow-md'
                : 'bg-white text-[#172B4D] hover:bg-[#EAF5FF]'
            }`}
          >
            <User className="w-4 h-4" />
            Profile
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('orders')}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
              activeTab === 'orders'
                ? 'bg-[#0878E8] text-white shadow-md'
                : 'bg-white text-[#172B4D] hover:bg-[#EAF5FF]'
            }`}
          >
            <ShoppingBag className="w-4 h-4" />
            My Orders
          </button>

          {isAdmin && (
            <>
              <button
                type="button"
                onClick={() => setActiveTab('admin-products')}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  activeTab === 'admin-products'
                    ? 'bg-gradient-to-r from-[#16B978] to-[#0FA368] text-white shadow-md'
                    : 'bg-white text-[#172B4D] hover:bg-[#E8FBF3]'
                }`}
              >
                <Shield className="w-4 h-4" />
                Manage Medicines ({medicines.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('admin-orders')}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  activeTab === 'admin-orders'
                    ? 'bg-gradient-to-r from-[#FF9F43] to-[#E67E22] text-white shadow-md'
                    : 'bg-white text-[#172B4D] hover:bg-[#FFF4E8]'
                }`}
              >
                <Package className="w-4 h-4" />
                All Orders
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('admin-messages')}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                  activeTab === 'admin-messages'
                    ? 'bg-gradient-to-r from-[#8B5CF6] to-[#6D28D9] text-white shadow-md'
                    : 'bg-white text-[#172B4D] hover:bg-[#F3EFFF]'
                }`}
              >
                <Inbox className="w-4 h-4" />
                Messages
              </button>
            </>
          )}
        </div>

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <form
            onSubmit={handleSaveProfile}
            className="max-w-xl bg-white rounded-3xl p-7 sm:p-8 shadow-md shadow-blue-950/6 space-y-5"
          >
            <h2 className="font-display text-2xl font-bold text-[#063B75]">
              Profile & Default Delivery Info
            </h2>
            <div>
              <label htmlFor="prof-name" className="block text-xs font-semibold text-slate-700 mb-1">
                Full Name
              </label>
              <input
                id="prof-name"
                type="text"
                required
                maxLength={LIMITS.fullNameMax}
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-[#F4F9FF] text-sm text-[#172B4D] focus:outline-none focus:ring-2 focus:ring-[#0878E8]"
              />
            </div>
            <div>
              <label htmlFor="prof-phone" className="block text-xs font-semibold text-slate-700 mb-1">
                Phone Number
              </label>
              <input
                id="prof-phone"
                type="tel"
                maxLength={LIMITS.phoneMax}
                value={editPhone}
                onChange={(e) => setEditPhone(e.target.value)}
                placeholder="03079704182"
                className="w-full px-4 py-3 rounded-xl bg-[#F4F9FF] text-sm text-[#172B4D] focus:outline-none focus:ring-2 focus:ring-[#0878E8] tabular-nums"
              />
            </div>
            <div>
              <label htmlFor="prof-address" className="block text-xs font-semibold text-slate-700 mb-1">
                Delivery Address
              </label>
              <textarea
                id="prof-address"
                rows={3}
                maxLength={LIMITS.addressMax}
                value={editAddress}
                onChange={(e) => setEditAddress(e.target.value)}
                placeholder="Street, Mohalla, or landmark near Rohillan Wali Bypass"
                className="w-full px-4 py-3 rounded-xl bg-[#F4F9FF] text-sm text-[#172B4D] focus:outline-none focus:ring-2 focus:ring-[#0878E8] resize-none"
              />
            </div>
            <button
              type="submit"
              disabled={savingProfile}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#063B75] to-[#0878E8] text-white font-semibold text-sm hover:opacity-95 disabled:opacity-60 cursor-pointer"
            >
              {savingProfile ? 'Saving...' : 'Save Profile'}
            </button>
          </form>
        )}

        {/* Orders Tabs (Customer or Admin) */}
        {(activeTab === 'orders' || activeTab === 'admin-orders') && (
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#063B75]">
              {activeTab === 'admin-orders' ? 'Customer Orders' : 'Order History'}
            </h2>
            {loadingOrders ? (
              <div className="bg-white rounded-2xl p-8 text-center text-sm text-slate-500">
                Loading orders...
              </div>
            ) : orders.length === 0 ? (
              <div className="bg-white rounded-3xl p-10 text-center shadow-sm">
                <p className="font-display text-lg font-bold text-[#063B75] mb-1">
                  No orders recorded yet
                </p>
                <p className="text-sm text-slate-600">
                  When you check out through WhatsApp while signed in, your order details appear here automatically.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="bg-white rounded-2xl p-6 shadow-md shadow-blue-950/6 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="font-display text-base font-bold text-[#063B75]">
                          {order.customerName}
                        </p>
                        <p className="text-xs text-slate-500 tabular-nums">
                          {order.phone} · {formatFirestoreDate(order.createdAt)}
                        </p>
                      </div>
                      <span className="text-xs font-bold text-[#0878E8]">
                        {order.status}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600">{order.address}</p>
                    <pre className="text-xs bg-[#F4F9FF] rounded-xl p-3 font-sans whitespace-pre-wrap text-[#172B4D]">
                      {order.itemsSummary}
                    </pre>
                    <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                      <span className="font-mono text-sm font-bold text-[#063B75] tabular-nums">
                        {formatPkr(order.totalAmount)} ({order.itemCount} items)
                      </span>
                      {activeTab === 'admin-orders' && isAdmin ? (
                        <select
                          value={order.status}
                          onChange={(e) =>
                            handleUpdateOrderStatus(order.id, e.target.value as OrderStatus)
                          }
                          className="text-xs font-semibold bg-[#EAF5FF] text-[#063B75] px-2.5 py-1.5 rounded-lg cursor-pointer"
                        >
                          {ORDER_STATUSES.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      ) : (
                        order.status !== 'Completed' &&
                        order.status !== 'Cancelled' && (
                          <button
                            type="button"
                            onClick={() => handleUpdateOrderStatus(order.id, 'Cancelled')}
                            className="text-xs font-semibold text-red-600 hover:underline cursor-pointer"
                          >
                            Cancel Order
                          </button>
                        )
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Admin: Manage Medicines */}
        {isAdmin && activeTab === 'admin-products' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            <form
              onSubmit={handleSaveMedicine}
              className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-7 shadow-md shadow-blue-950/6 space-y-4 self-start"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display text-xl font-bold text-[#063B75]">
                  {editingMedId ? 'Edit Medicine' : 'Add New Medicine'}
                </h2>
                {editingMedId && (
                  <button
                    type="button"
                    onClick={resetMedicineForm}
                    className="text-xs font-semibold text-slate-500 hover:text-[#0878E8] cursor-pointer"
                  >
                    Cancel edit
                  </button>
                )}
              </div>

              <div>
                <label htmlFor="med-name" className="block text-xs font-semibold text-slate-700 mb-1">
                  Medicine Name *
                </label>
                <input
                  id="med-name"
                  type="text"
                  required
                  maxLength={LIMITS.medicineNameMax}
                  value={medName}
                  onChange={(e) => setMedName(e.target.value)}
                  placeholder="Enter exact product name & strength"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F9FF] text-sm focus:outline-none focus:ring-2 focus:ring-[#0878E8]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="med-cat" className="block text-xs font-semibold text-slate-700 mb-1">
                    Category
                  </label>
                  <select
                    id="med-cat"
                    value={medCategory}
                    onChange={(e) => {
                      const cat = e.target.value as MedicineCategory;
                      setMedCategory(cat);
                      if (!editingMedId) setMedImage(getCategoryImage(cat));
                    }}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#F4F9FF] text-sm focus:outline-none focus:ring-2 focus:ring-[#0878E8]"
                  >
                    {MEDICINE_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="med-price" className="block text-xs font-semibold text-slate-700 mb-1">
                    Price (PKR) *
                  </label>
                  <input
                    id="med-price"
                    type="number"
                    step="any"
                    min="0"
                    max={LIMITS.priceMax}
                    required
                    value={medPrice}
                    onChange={(e) => setMedPrice(e.target.value)}
                    placeholder="0"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F9FF] text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-[#0878E8]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label htmlFor="med-stock" className="block text-xs font-semibold text-slate-700 mb-1">
                    Stock Availability
                  </label>
                  <select
                    id="med-stock"
                    value={medStock}
                    onChange={(e) => setMedStock(e.target.value as StockStatus)}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#F4F9FF] text-sm focus:outline-none focus:ring-2 focus:ring-[#0878E8]"
                  >
                    {STOCK_STATUSES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="med-tone" className="block text-xs font-semibold text-slate-700 mb-1">
                    Card Color
                  </label>
                  <select
                    id="med-tone"
                    value={medTone}
                    onChange={(e) => setMedTone(e.target.value as CardTone)}
                    className="w-full px-3 py-2.5 rounded-xl bg-[#F4F9FF] text-sm capitalize focus:outline-none focus:ring-2 focus:ring-[#0878E8]"
                  >
                    {CARD_TONES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="med-country" className="block text-xs font-semibold text-slate-700 mb-1">
                  Country of Origin *
                </label>
                <input
                  id="med-country"
                  type="text"
                  required
                  maxLength={LIMITS.countryMax}
                  value={medCountry}
                  onChange={(e) => setMedCountry(e.target.value)}
                  placeholder="e.g. Pakistan, UK, Germany, USA, Switzerland"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F9FF] text-sm focus:outline-none focus:ring-2 focus:ring-[#0878E8]"
                />
              </div>

              <div>
                <label htmlFor="med-desc" className="block text-xs font-semibold text-slate-700 mb-1">
                  Description *
                </label>
                <textarea
                  id="med-desc"
                  rows={3}
                  required
                  maxLength={LIMITS.medicineDescMax}
                  value={medDesc}
                  onChange={(e) => setMedDesc(e.target.value)}
                  placeholder="Pack size, short usage note, or manufacturer"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-[#F4F9FF] text-sm focus:outline-none focus:ring-2 focus:ring-[#0878E8] resize-none"
                />
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-700 mb-2">Select Product Photo</p>
                <div className="grid grid-cols-5 gap-2 mb-2">
                  {IMAGE_PRESETS.map((preset) => (
                    <button
                      key={preset.url}
                      type="button"
                      onClick={() => setMedImage(preset.url)}
                      className={`rounded-xl overflow-hidden aspect-square border-2 transition-all cursor-pointer ${
                        medImage === preset.url
                          ? 'border-[#0878E8] scale-102 shadow-sm'
                          : 'border-transparent opacity-75 hover:opacity-100'
                      }`}
                      title={preset.label}
                    >
                      <img
                        src={preset.url}
                        alt={preset.label}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
                <input
                  type="text"
                  value={medImage}
                  maxLength={LIMITS.imageUrlMax}
                  onChange={(e) => setMedImage(e.target.value)}
                  placeholder="Or paste an https:// real medicine photo URL"
                  className="w-full px-3.5 py-2 rounded-xl bg-[#F4F9FF] text-xs text-slate-600 focus:outline-none focus:ring-2 focus:ring-[#0878E8]"
                />
                <p className="text-[11px] text-slate-500 mt-1">
                  Pick from 15 realistic pharmacy photos above, or paste your own HTTPS product image link.
                </p>
              </div>

              <label className="inline-flex items-center gap-2 text-sm text-[#172B4D] cursor-pointer">
                <input
                  type="checkbox"
                  checked={medFeatured}
                  onChange={(e) => setMedFeatured(e.target.checked)}
                  className="rounded accent-[#0878E8]"
                />
                Feature on Homepage
              </label>

              <button
                type="submit"
                disabled={savingMed}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#16B978] to-[#0FA368] text-white font-display font-bold text-sm shadow-md hover:opacity-95 disabled:opacity-60 cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                <span>{savingMed ? 'Saving...' : editingMedId ? 'Save Changes' : 'Publish Medicine'}</span>
              </button>
            </form>

            <div className="lg:col-span-7 space-y-4">
              <h2 className="font-display text-xl font-bold text-[#063B75]">
                Published Catalog ({medicines.length})
              </h2>
              {medicines.length === 0 ? (
                <div className="bg-white rounded-3xl p-10 text-center text-sm text-slate-600 shadow-sm">
                  Your catalog is currently empty. Add your first actual medicine using the form to show live PKR prices and stock availability to customers.
                </div>
              ) : (
                <div className="space-y-3">
                  {medicines.map((med) => (
                    <div
                      key={med.id}
                      className="bg-white rounded-2xl p-4 shadow-sm flex items-center gap-4"
                    >
                      <img
                        src={med.imageUrl}
                        alt={med.name}
                        className="w-16 h-16 rounded-xl object-cover shrink-0 bg-slate-100"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-display font-bold text-base text-[#172B4D] truncate">
                          {med.name}
                        </h3>
                        <p className="text-xs text-slate-500">
                          {med.category} · {med.country || 'Pakistan'} · {med.stockStatus}
                          {med.featured ? ' · Featured' : ''}
                        </p>
                        <p className="font-mono text-sm font-semibold text-[#0878E8] tabular-nums mt-0.5">
                          {formatPkr(med.pricePkr)}
                        </p>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => handleEditMedicine(med)}
                          className="p-2 rounded-lg bg-[#EAF5FF] text-[#0878E8] hover:bg-blue-100 cursor-pointer"
                          aria-label={`Edit ${med.name}`}
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDeleteMedicine(med.id)}
                          className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 cursor-pointer"
                          aria-label={`Delete ${med.name}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Admin: Contact Messages */}
        {isAdmin && activeTab === 'admin-messages' && (
          <div className="space-y-4">
            <h2 className="font-display text-2xl font-bold text-[#063B75]">Contact Inquiries</h2>
            {loadingMessages ? (
              <div className="bg-white rounded-2xl p-8 text-center text-sm text-slate-500">
                Loading messages...
              </div>
            ) : messages.length === 0 ? (
              <div className="bg-white rounded-3xl p-10 text-center text-sm text-slate-600 shadow-sm">
                No contact inquiries received yet.
              </div>
            ) : (
              <div className="space-y-3">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className="bg-white rounded-2xl p-5 shadow-sm flex flex-col sm:flex-row sm:items-start justify-between gap-4"
                  >
                    <div className="space-y-1.5 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                        <span className="font-display text-base font-bold text-[#063B75]">
                          {msg.name}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">{msg.phone}</span>
                        {msg.email && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{msg.email}</span>
                          </>
                        )}
                        <span aria-hidden="true">·</span>
                        <span className={msg.status === 'New' ? 'text-[#16B978] font-bold' : ''}>
                          {msg.status}
                        </span>
                      </div>
                      <p className="text-sm text-[#172B4D] whitespace-pre-wrap">{msg.message}</p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleToggleMessageRead(msg)}
                        className="px-3 py-1.5 rounded-lg bg-[#EAF5FF] text-[#063B75] text-xs font-semibold cursor-pointer"
                      >
                        Mark {msg.status === 'New' ? 'Read' : 'New'}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteMessage(msg.id)}
                        className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 cursor-pointer"
                        aria-label="Delete message"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
