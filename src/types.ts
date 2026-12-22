export type PageRoute = 'home' | 'medicines' | 'about' | 'contact' | 'account';

export type MedicineCategory =
  | 'Tablets'
  | 'Capsules'
  | 'Syrups'
  | 'Injections'
  | 'Vitamins'
  | 'Supplements'
  | 'First Aid'
  | 'Personal Care';

export type StockStatus = 'In Stock' | 'Low Stock' | 'Out of Stock';

export type CardTone = 'blue' | 'green' | 'purple' | 'pink';

export type OrderStatus = 'WhatsApp Sent' | 'Confirmed' | 'Completed' | 'Cancelled';

export const STORE_INFO = {
  name: 'AYAN MEDICAL STORE',
  displayName: 'Ayan Medical Store',
  tagline: 'Your Health, Our Priority',
  location: 'Rohillan Wali Bypass, Pakistan',
  phoneDisplay: '03079704182',
  phoneHref: 'tel:03079704182',
  whatsappNumber: '+923079704182',
  whatsappBaseUrl: 'https://wa.me/923079704182',
  adminEmail: 'hamza5656561234@gmail.com',
} as const;

export const GENERATED_IMAGES = {
  brandLogo: '/src/assets/images/ayan_medical_logo_1797944875630.jpg',
  heroPharmacy: '/src/assets/images/hero_pharmacy_showcase_1797862119479.jpg',
  walkingPharmacyBg: '/src/assets/images/pharmacy_walking_clean_bg_1797944082843.jpg',
  aboutCare: '/src/assets/images/about_pharmacy_care_1797862120231.jpg',
  tabletsCapsules: '/src/assets/images/cat_tablets_capsules_1797862118471.jpg',
  syrupsVitamins: '/src/assets/images/cat_syrups_vitamins_1797862118293.jpg',
  firstAid: '/src/assets/images/cat_first_aid_care_1797862120251.jpg',
  personalSupplements: '/src/assets/images/cat_personal_supplements_1797862120188.jpg',
  realAntibioticBox: '/src/assets/images/med_real_antibiotic_box_1797862981874.jpg',
  realCapsulesJar: '/src/assets/images/med_real_capsules_jar_1797862983602.jpg',
  realCoughSyrup: '/src/assets/images/med_real_cough_syrup_1797862984068.jpg',
  realInjectionInsulin: '/src/assets/images/med_real_injection_insulin_1797862983018.jpg',
  realVitaminsEffervescent: '/src/assets/images/med_real_vitamins_effervescent_1797862983450.jpg',
  realDevicesBpThermo: '/src/assets/images/med_real_devices_bp_thermo_1797862984212.jpg',
  boxPanadol: '/src/assets/images/med_box_panadol_style_1797863363506.jpg',
  boxAugmentin: '/src/assets/images/med_box_augmentin_style_1797863363704.jpg',
  boxNexium: '/src/assets/images/med_box_nexium_style_1797863365017.jpg',
  bottleCalpol: '/src/assets/images/med_bottle_calpol_style_1797863362663.jpg',
  bottleDettol: '/src/assets/images/med_bottle_dettol_style_1797863364290.jpg',
  realCardiacDiabetesTabs: '/src/assets/images/med_cardiac_diabetes_tabs_1797943465865.jpg',
  realAllergyReliefBlister: '/src/assets/images/med_allergy_relief_blister_1797943466058.jpg',
  realInsulinPenVial: '/src/assets/images/med_insulin_pen_vial_1797943466761.jpg',
  realOmegaSoftgelsJar: '/src/assets/images/med_omega_softgels_jar_1797943466180.jpg',
  realFirstAidCreamKit: '/src/assets/images/med_first_aid_cream_kit_1797943467597.jpg',
  realDermaSkincareBottles: '/src/assets/images/med_derma_skincare_bottles_1797943467616.jpg',
} as const;

export const MEDICINE_CATEGORIES: MedicineCategory[] = [
  'Tablets',
  'Capsules',
  'Syrups',
  'Injections',
  'Vitamins',
  'Supplements',
  'First Aid',
  'Personal Care',
];

export const STOCK_STATUSES: StockStatus[] = ['In Stock', 'Low Stock', 'Out of Stock'];

export const CARD_TONES: CardTone[] = ['blue', 'green', 'purple', 'pink'];

export const IMAGE_PRESETS: Array<{ label: string; url: string; categories: MedicineCategory[] }> = [
  {
    label: 'Pain & Fever Box',
    url: GENERATED_IMAGES.boxPanadol,
    categories: ['Tablets'],
  },
  {
    label: 'Antibiotic Box',
    url: GENERATED_IMAGES.boxAugmentin,
    categories: ['Tablets'],
  },
  {
    label: 'Acid Reflux Box',
    url: GENERATED_IMAGES.boxNexium,
    categories: ['Tablets', 'Capsules'],
  },
  {
    label: 'Tablets & Cartons',
    url: GENERATED_IMAGES.realAntibioticBox,
    categories: ['Tablets'],
  },
  {
    label: 'Blister Tablets',
    url: GENERATED_IMAGES.tabletsCapsules,
    categories: ['Tablets'],
  },
  {
    label: 'Capsules & Jar',
    url: GENERATED_IMAGES.realCapsulesJar,
    categories: ['Capsules'],
  },
  {
    label: 'Pediatric Syrup',
    url: GENERATED_IMAGES.bottleCalpol,
    categories: ['Syrups'],
  },
  {
    label: 'Oral Syrup Bottle',
    url: GENERATED_IMAGES.realCoughSyrup,
    categories: ['Syrups'],
  },
  {
    label: 'Syrup & Vitamins',
    url: GENERATED_IMAGES.syrupsVitamins,
    categories: ['Syrups', 'Supplements'],
  },
  {
    label: 'Injections & Insulin',
    url: GENERATED_IMAGES.realInjectionInsulin,
    categories: ['Injections'],
  },
  {
    label: 'Vitamins & Softgels',
    url: GENERATED_IMAGES.realVitaminsEffervescent,
    categories: ['Vitamins', 'Supplements'],
  },
  {
    label: 'Antiseptic Liquid',
    url: GENERATED_IMAGES.bottleDettol,
    categories: ['First Aid'],
  },
  {
    label: 'Medical Devices',
    url: GENERATED_IMAGES.realDevicesBpThermo,
    categories: ['First Aid'],
  },
  {
    label: 'First Aid Kit',
    url: GENERATED_IMAGES.firstAid,
    categories: ['First Aid'],
  },
  {
    label: 'Personal Care',
    url: GENERATED_IMAGES.personalSupplements,
    categories: ['Personal Care', 'Supplements'],
  },
  {
    label: 'Cardiac & Diabetes Tablets',
    url: GENERATED_IMAGES.realCardiacDiabetesTabs,
    categories: ['Tablets'],
  },
  {
    label: 'Allergy Relief Blister',
    url: GENERATED_IMAGES.realAllergyReliefBlister,
    categories: ['Tablets'],
  },
  {
    label: 'Insulin Pen & Vial',
    url: GENERATED_IMAGES.realInsulinPenVial,
    categories: ['Injections'],
  },
  {
    label: 'Omega & Supplement Jars',
    url: GENERATED_IMAGES.realOmegaSoftgelsJar,
    categories: ['Vitamins', 'Supplements'],
  },
  {
    label: 'Ointment & Bandage Kit',
    url: GENERATED_IMAGES.realFirstAidCreamKit,
    categories: ['First Aid'],
  },
  {
    label: 'Derma Skincare Bottles',
    url: GENERATED_IMAGES.realDermaSkincareBottles,
    categories: ['Personal Care'],
  },
];

// Validation limits synced verbatim with firebase-blueprint.json & firestore.rules
export const LIMITS = {
  idMax: 128,
  idPattern: /^[a-zA-Z0-9_-]+$/,
  medicineNameMin: 2,
  medicineNameMax: 120,
  countryMin: 2,
  countryMax: 60,
  medicineDescMin: 4,
  medicineDescMax: 500,
  imageUrlMax: 500,
  imageUrlPattern: /^(\/src\/assets\/images\/|https:\/\/).+$/,
  priceMax: 1000000,
  fullNameMin: 2,
  fullNameMax: 100,
  emailMax: 160,
  phoneMin: 7,
  phoneMax: 24,
  addressMin: 5,
  addressMax: 300,
  itemsSummaryMax: 1500,
  messageMin: 5,
  messageMax: 1200,
} as const;

export interface Medicine {
  id: string;
  name: string;
  category: MedicineCategory;
  country: string;
  pricePkr: number;
  stockStatus: StockStatus;
  description: string;
  imageUrl: string;
  featured: boolean;
  cardTone: CardTone;
  createdBy: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface CartItem {
  medicine: Medicine;
  quantity: number;
}

export interface UserProfile {
  uid: string;
  fullName: string;
  email: string;
  phone: string;
  address: string;
  role: 'customer';
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface OrderRecord {
  id: string;
  userId: string;
  customerName: string;
  phone: string;
  address: string;
  itemsSummary: string;
  itemCount: number;
  totalAmount: number;
  status: OrderStatus;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ContactMessage {
  id: string;
  name: string;
  phone: string;
  email: string;
  message: string;
  status: 'New' | 'Read';
  createdAt?: unknown;
}

export function getCategoryImage(category: MedicineCategory): string {
  switch (category) {
    case 'Tablets':
      return GENERATED_IMAGES.realAntibioticBox;
    case 'Capsules':
      return GENERATED_IMAGES.realCapsulesJar;
    case 'Syrups':
      return GENERATED_IMAGES.realCoughSyrup;
    case 'Injections':
      return GENERATED_IMAGES.realInjectionInsulin;
    case 'Vitamins':
      return GENERATED_IMAGES.realVitaminsEffervescent;
    case 'Supplements':
      return GENERATED_IMAGES.syrupsVitamins;
    case 'First Aid':
      return GENERATED_IMAGES.firstAid;
    case 'Personal Care':
      return GENERATED_IMAGES.personalSupplements;
  }
}
