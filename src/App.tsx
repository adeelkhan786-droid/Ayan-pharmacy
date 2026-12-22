import { AnimatePresence, motion } from 'framer-motion';
import { onAuthStateChanged, type User as FirebaseUser } from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  limit,
  onSnapshot,
  orderBy,
  query,
} from 'firebase/firestore';
import { CheckCircle2 } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { CartDrawer } from './components/CartDrawer';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { MedicineDetailModal } from './components/MedicineDetailModal';
import { Navbar } from './components/Navbar';
import { WhatsAppFab } from './components/WhatsAppFab';
import { GLOBAL_MEDICINES } from './data/globalMedicines';
import { auth, db, handleFirestoreError, isVerifiedAdminEmail, OperationType } from './firebase';
import { AboutPage } from './pages/AboutPage';
import { AuthAccountPage } from './pages/AuthAccountPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { MedicinesPage } from './pages/MedicinesPage';
import {
  type CartItem,
  GENERATED_IMAGES,
  type Medicine,
  type MedicineCategory,
  type PageRoute,
  type UserProfile,
} from './types';

const CART_STORAGE_KEY = 'ayan_medical_store_cart_v1';

function loadStoredCart(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function AyanMedicalApp() {
  const [activePage, setActivePage] = useState<PageRoute>('home');
  const [selectedInitialCategory, setSelectedInitialCategory] = useState<MedicineCategory | 'All'>('All');
  const [cartOpen, setCartOpen] = useState(false);
  const [selectedMedicine, setSelectedMedicine] = useState<Medicine | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>(loadStoredCart);

  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);

  const [adminMedicines, setAdminMedicines] = useState<Medicine[]>([]);
  const [loadingMedicines, setLoadingMedicines] = useState(true);

  const medicines = useMemo(() => {
    const overriddenNames = new Set(adminMedicines.map((m) => m.name.trim().toLowerCase()));
    const mergedGlobal = GLOBAL_MEDICINES.filter(
      (g) => !overriddenNames.has(g.name.trim().toLowerCase())
    );
    return [...adminMedicines, ...mergedGlobal];
  }, [adminMedicines]);

  const [toast, setToast] = useState<string | null>(null);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  // Listen for Demo Key Google Maps quota events
  useEffect(() => {
    const onQuota = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuota);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuota);
  }, []);

  // Persist cart locally
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  const refreshProfile = useCallback(async () => {
    const current = auth.currentUser;
    if (!current) {
      setProfile(null);
      setIsAdmin(false);
      return;
    }

    try {
      const profileSnap = await getDoc(doc(db, 'users', current.uid));
      if (profileSnap.exists()) {
        setProfile(profileSnap.data() as UserProfile);
      } else {
        setProfile(null);
      }
    } catch (err) {
      handleFirestoreError(err, OperationType.GET, `users/${current.uid}`);
    }

    if (isVerifiedAdminEmail(current)) {
      setIsAdmin(true);
      return;
    }

    try {
      const adminSnap = await getDoc(doc(db, 'admins', current.uid));
      setIsAdmin(adminSnap.exists());
    } catch {
      setIsAdmin(false);
    }
  }, []);

  // Subscribe to Firebase Auth readiness
  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setAuthReady(true);
      if (currentUser) {
        void refreshProfile();
      } else {
        setProfile(null);
        setIsAdmin(false);
      }
    });
    return unsub;
  }, [refreshProfile]);

  // Subscribe to live public medicines catalog (bounded to 100 docs)
  useEffect(() => {
    if (!authReady) return;
    const medQuery = query(
      collection(db, 'medicines'),
      orderBy('createdAt', 'desc'),
      limit(100)
    );
    const unsub = onSnapshot(
      medQuery,
      (snapshot) => {
        const list: Medicine[] = snapshot.docs.map((d) => {
          const data = d.data() as Omit<Medicine, 'id' | 'country'> & { country?: string };
          return {
            id: d.id,
            ...data,
            country: data.country || 'Pakistan',
          };
        });
        setAdminMedicines(list);
        setLoadingMedicines(false);
      },
      (error) => {
        setLoadingMedicines(false);
        handleFirestoreError(error, OperationType.LIST, 'medicines');
      }
    );
    return unsub;
  }, [authReady]);

  const handleNavigate = useCallback((page: PageRoute, category?: MedicineCategory) => {
    if (category) {
      setSelectedInitialCategory(category);
    } else if (page === 'medicines' && !category) {
      setSelectedInitialCategory('All');
    }
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleAddToCart = useCallback(
    (medicine: Medicine, qty: number) => {
      setCartItems((prev) => {
        const existing = prev.find((i) => i.medicine.id === medicine.id);
        if (existing) {
          return prev.map((i) =>
            i.medicine.id === medicine.id
              ? { ...i, quantity: Math.min(50, i.quantity + qty) }
              : i
          );
        }
        return [...prev, { medicine, quantity: qty }];
      });
      showToast(`Added ${qty} × ${medicine.name} to cart.`);
    },
    [showToast]
  );

  const handleOrderNow = useCallback(
    (medicine: Medicine, qty: number) => {
      handleAddToCart(medicine, qty);
      setCartOpen(true);
    },
    [handleAddToCart]
  );

  const handleUpdateQty = useCallback((medicineId: string, qty: number) => {
    if (qty <= 0) {
      setCartItems((prev) => prev.filter((i) => i.medicine.id !== medicineId));
      return;
    }
    setCartItems((prev) =>
      prev.map((i) =>
        i.medicine.id === medicineId ? { ...i, quantity: Math.min(50, qty) } : i
      )
    );
  }, []);

  const handleRemoveItem = useCallback((medicineId: string) => {
    setCartItems((prev) => prev.filter((i) => i.medicine.id !== medicineId));
  }, []);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, i) => sum + i.quantity, 0),
    [cartItems]
  );

  return (
    <div className="relative min-h-screen flex flex-col bg-gradient-to-br from-[#063B75] via-[#0878E8] to-[#0D915E] text-[#172B4D]">
      {/* Rich blue-green real-world pharmacy background with walking shoppers */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        <img
          src={GENERATED_IMAGES.walkingPharmacyBg}
          alt=""
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center opacity-70 scale-[1.02]"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-[#063B75]/72 via-[#0878E8]/55 to-[#16B978]/68" />
      </div>

      {/* Google Maps Demo Key Quota Banner */}
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar
        activePage={activePage}
        onNavigate={(page) => handleNavigate(page)}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        user={user}
        isAdmin={isAdmin}
      />

      <main className="relative z-10 flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage + (activePage === 'medicines' ? `-${selectedInitialCategory}` : '')}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            {activePage === 'home' && (
              <HomePage
                medicines={medicines}
                loadingMedicines={loadingMedicines}
                onNavigate={handleNavigate}
                onAddToCart={handleAddToCart}
                onOrderNow={handleOrderNow}
                onViewDetails={setSelectedMedicine}
              />
            )}

            {activePage === 'medicines' && (
              <MedicinesPage
                medicines={medicines}
                loading={loadingMedicines}
                initialCategory={selectedInitialCategory}
                isAdmin={isAdmin}
                onAddToCart={handleAddToCart}
                onOrderNow={handleOrderNow}
                onViewDetails={setSelectedMedicine}
                onNavigate={(page) => handleNavigate(page)}
              />
            )}

            {activePage === 'about' && (
              <AboutPage
                catalogCount={medicines.length}
                onNavigate={(page) => handleNavigate(page)}
              />
            )}

            {activePage === 'contact' && (
              <ContactPage
                mapsQuotaHit={mapsQuotaExceeded}
                onToast={showToast}
              />
            )}

            {activePage === 'account' && (
              <AuthAccountPage
                user={user}
                profile={profile}
                isAdmin={isAdmin}
                medicines={adminMedicines}
                onRefreshProfile={refreshProfile}
                onToast={showToast}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <div className="relative z-10">
        <Footer onNavigate={(page) => handleNavigate(page)} />
      </div>

      <WhatsAppFab />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
        user={user}
        profile={profile}
        onToast={showToast}
      />

      <MedicineDetailModal
        medicine={selectedMedicine}
        onClose={() => setSelectedMedicine(null)}
        onAddToCart={handleAddToCart}
        onOrderNow={handleOrderNow}
      />

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="fixed bottom-20 left-1/2 -translate-x-1/2 z-50 inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-[#063B75] text-white text-sm font-semibold shadow-xl shadow-blue-950/25 max-w-[92vw]"
            role="status"
          >
            <CheckCircle2 className="w-4 h-4 text-[#16B978] shrink-0" />
            <span className="truncate">{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AyanMedicalApp />
    </ErrorBoundary>
  );
}
