import { GENERATED_IMAGES, getCategoryImage, type Medicine } from '../types';

type SeedMedicine = Omit<Medicine, 'createdBy' | 'createdAt' | 'updatedAt'>;

const rawCatalog: Array<{
  id: string;
  name: string;
  category: Medicine['category'];
  country: string;
  pricePkr: number;
  stockStatus: Medicine['stockStatus'];
  description: string;
  featured?: boolean;
  cardTone: Medicine['cardTone'];
}> = [
  // ================= TABLETS (16) =================
  {
    id: 'global-tab-panadol-extra',
    name: 'Panadol Extra (500mg / 65mg)',
    category: 'Tablets',
    country: 'UK',
    pricePkr: 110,
    stockStatus: 'In Stock',
    description: 'Paracetamol + Caffeine tablets for fast headache, body ache, and fever relief. Pack of 10.',
    featured: true,
    cardTone: 'blue',
  },
  {
    id: 'global-tab-augmentin-625',
    name: 'Augmentin 625mg',
    category: 'Tablets',
    country: 'UK',
    pricePkr: 640,
    stockStatus: 'In Stock',
    description: 'Amoxicillin / Clavulanic acid broad-spectrum antibiotic tablets (GSK). Strip of 6.',
    featured: true,
    cardTone: 'green',
  },
  {
    id: 'global-tab-disprin-300',
    name: 'Disprin 300mg Soluble',
    category: 'Tablets',
    country: 'Pakistan',
    pricePkr: 65,
    stockStatus: 'In Stock',
    description: 'Soluble aspirin tablets for pain, fever, and mild inflammatory relief. Strip of 10.',
    cardTone: 'blue',
  },
  {
    id: 'global-tab-brufen-400',
    name: 'Brufen 400mg',
    category: 'Tablets',
    country: 'USA',
    pricePkr: 120,
    stockStatus: 'In Stock',
    description: 'Ibuprofen anti-inflammatory tablets (Abbott) for joint, dental, and muscle pain. Pack of 10.',
    cardTone: 'purple',
  },
  {
    id: 'global-tab-lipitor-20',
    name: 'Lipitor 20mg',
    category: 'Tablets',
    country: 'USA',
    pricePkr: 1180,
    stockStatus: 'In Stock',
    description: 'Atorvastatin calcium tablets (Pfizer) to support healthy cholesterol management. Pack of 10.',
    cardTone: 'blue',
  },
  {
    id: 'global-tab-glucophage-500',
    name: 'Glucophage 500mg',
    category: 'Tablets',
    country: 'Germany',
    pricePkr: 165,
    stockStatus: 'In Stock',
    description: 'Metformin HCl tablets (Merck) widely prescribed for blood sugar control. Strip of 10.',
    cardTone: 'green',
  },
  {
    id: 'global-tab-concor-5',
    name: 'Concor 5mg',
    category: 'Tablets',
    country: 'Germany',
    pricePkr: 380,
    stockStatus: 'In Stock',
    description: 'Bisoprolol fumarate tablets (Merck) for blood pressure and cardiac care. Pack of 14.',
    cardTone: 'purple',
  },
  {
    id: 'global-tab-nexium-40',
    name: 'Nexium 40mg',
    category: 'Tablets',
    country: 'Sweden',
    pricePkr: 1250,
    stockStatus: 'In Stock',
    description: 'Esomeprazole gastro-resistant tablets (AstraZeneca) for acid reflux relief. Pack of 14.',
    featured: true,
    cardTone: 'pink',
  },
  {
    id: 'global-tab-zyrtec-10',
    name: 'Zyrtec 10mg',
    category: 'Tablets',
    country: 'Belgium',
    pricePkr: 240,
    stockStatus: 'In Stock',
    description: 'Cetirizine HCl non-drowsy antihistamine for seasonal allergies and sneezing. Pack of 10.',
    cardTone: 'blue',
  },
  {
    id: 'global-tab-voltaren-50',
    name: 'Voltaren 50mg',
    category: 'Tablets',
    country: 'Switzerland',
    pricePkr: 460,
    stockStatus: 'In Stock',
    description: 'Diclofenac sodium enteric-coated tablets (Novartis) for pain and swelling. Pack of 10.',
    cardTone: 'green',
  },
  {
    id: 'global-tab-telfast-180',
    name: 'Telfast 180mg',
    category: 'Tablets',
    country: 'France',
    pricePkr: 540,
    stockStatus: 'In Stock',
    description: 'Fexofenadine HCl (Sanofi) allergy relief tablets for hives and rhinitis. Pack of 10.',
    cardTone: 'purple',
  },
  {
    id: 'global-tab-plavix-75',
    name: 'Plavix 75mg',
    category: 'Tablets',
    country: 'France',
    pricePkr: 1950,
    stockStatus: 'Low Stock',
    description: 'Clopidogrel bisulfate antiplatelet tablets (Sanofi). Strip of 14.',
    cardTone: 'pink',
  },
  {
    id: 'global-tab-ciproxin-500',
    name: 'Ciproxin 500mg',
    category: 'Tablets',
    country: 'Germany',
    pricePkr: 520,
    stockStatus: 'In Stock',
    description: 'Ciprofloxacin antibiotic tablets (Bayer). Pack of 10.',
    cardTone: 'blue',
  },
  {
    id: 'global-tab-crestor-10',
    name: 'Crestor 10mg',
    category: 'Tablets',
    country: 'UK',
    pricePkr: 980,
    stockStatus: 'In Stock',
    description: 'Rosuvastatin tablets (AstraZeneca) for lipid and cardiovascular support. Pack of 10.',
    cardTone: 'green',
  },
  {
    id: 'global-tab-nuberol-forte',
    name: 'Nuberol Forte',
    category: 'Tablets',
    country: 'Pakistan',
    pricePkr: 190,
    stockStatus: 'In Stock',
    description: 'Paracetamol + Orphenadrine citrate tablets for muscle spasm and pain. Strip of 10.',
    cardTone: 'purple',
  },
  {
    id: 'global-tab-loxoprofen-60',
    name: 'Loxonin 60mg',
    category: 'Tablets',
    country: 'Japan',
    pricePkr: 420,
    stockStatus: 'Low Stock',
    description: 'Loxoprofen sodium analgesic & anti-inflammatory tablets (Daiichi Sankyo). Pack of 10.',
    cardTone: 'pink',
  },

  // ================= CAPSULES (12) =================
  {
    id: 'global-cap-risek-20',
    name: 'Risek 20mg Capsules',
    category: 'Capsules',
    country: 'Pakistan',
    pricePkr: 310,
    stockStatus: 'In Stock',
    description: 'Omeprazole delayed-release capsules (Getz Pharma) for acidity and ulcers. Pack of 14.',
    featured: true,
    cardTone: 'blue',
  },
  {
    id: 'global-cap-amoxil-500',
    name: 'Amoxil 500mg Capsules',
    category: 'Capsules',
    country: 'UK',
    pricePkr: 280,
    stockStatus: 'In Stock',
    description: 'Amoxicillin antibiotic capsules (GSK) for bacterial infections. Strip of 10.',
    cardTone: 'green',
  },
  {
    id: 'global-cap-velosef-500',
    name: 'Velosef 500mg Capsules',
    category: 'Capsules',
    country: 'USA',
    pricePkr: 360,
    stockStatus: 'In Stock',
    description: 'Cephradine antibiotic capsules (GSK/BMS heritage formulation). Strip of 12.',
    cardTone: 'purple',
  },
  {
    id: 'global-cap-lyrica-75',
    name: 'Lyrica 75mg Capsules',
    category: 'Capsules',
    country: 'USA',
    pricePkr: 1450,
    stockStatus: 'Low Stock',
    description: 'Pregabalin capsules (Pfizer) prescribed for nerve pain support. Pack of 14.',
    cardTone: 'pink',
  },
  {
    id: 'global-cap-losec-20',
    name: 'Losec 20mg Capsules',
    category: 'Capsules',
    country: 'Sweden',
    pricePkr: 690,
    stockStatus: 'In Stock',
    description: 'Omeprazole enteric-coated capsules (AstraZeneca). Pack of 14.',
    cardTone: 'blue',
  },
  {
    id: 'global-cap-celebrex-200',
    name: 'Celebrex 200mg Capsules',
    category: 'Capsules',
    country: 'USA',
    pricePkr: 980,
    stockStatus: 'In Stock',
    description: 'Celecoxib COX-2 selective anti-inflammatory capsules (Pfizer). Pack of 10.',
    cardTone: 'green',
  },
  {
    id: 'global-cap-vibramycin-100',
    name: 'Vibramycin 100mg Capsules',
    category: 'Capsules',
    country: 'USA',
    pricePkr: 240,
    stockStatus: 'In Stock',
    description: 'Doxycycline hyclate antibiotic capsules (Pfizer). Strip of 10.',
    cardTone: 'purple',
  },
  {
    id: 'global-cap-imodium-2',
    name: 'Imodium 2mg Capsules',
    category: 'Capsules',
    country: 'Belgium',
    pricePkr: 150,
    stockStatus: 'In Stock',
    description: 'Loperamide HCl capsules (Janssen) for quick diarrhea relief. Pack of 6.',
    cardTone: 'pink',
  },
  {
    id: 'global-cap-enterogermina-prob',
    name: 'Florastor Probiotic 250mg',
    category: 'Capsules',
    country: 'France',
    pricePkr: 1650,
    stockStatus: 'In Stock',
    description: 'Saccharomyces boulardii probiotic capsules for gut balance and recovery. Bottle of 20.',
    cardTone: 'green',
  },
  {
    id: 'global-cap-diflucan-150',
    name: 'Diflucan 150mg Capsule',
    category: 'Capsules',
    country: 'USA',
    pricePkr: 480,
    stockStatus: 'In Stock',
    description: 'Fluconazole antifungal single-dose capsule (Pfizer). Pack of 1.',
    cardTone: 'blue',
  },
  {
    id: 'global-cap-xenical-120',
    name: 'Xenical 120mg Capsules',
    category: 'Capsules',
    country: 'Switzerland',
    pricePkr: 2850,
    stockStatus: 'Low Stock',
    description: 'Orlistat weight-management capsules (Roche). Pack of 21.',
    cardTone: 'purple',
  },
  {
    id: 'global-cap-zithromax-250',
    name: 'Azomax 250mg Capsules',
    category: 'Capsules',
    country: 'Pakistan',
    pricePkr: 490,
    stockStatus: 'In Stock',
    description: 'Azithromycin broad-spectrum macrolide antibiotic capsules. Pack of 6.',
    cardTone: 'pink',
  },

  // ================= SYRUPS (12) =================
  {
    id: 'global-syr-calpol-120',
    name: 'Calpol Suspension 120ml',
    category: 'Syrups',
    country: 'UK',
    pricePkr: 195,
    stockStatus: 'In Stock',
    description: 'Gentle paracetamol pediatric oral suspension for fever and pain relief.',
    featured: true,
    cardTone: 'pink',
  },
  {
    id: 'global-syr-ventolin-120',
    name: 'Ventolin Syrup 120ml',
    category: 'Syrups',
    country: 'UK',
    pricePkr: 175,
    stockStatus: 'In Stock',
    description: 'Salbutamol bronchodilator syrup (GSK) to help ease breathing and wheezing.',
    cardTone: 'blue',
  },
  {
    id: 'global-syr-brufen-120',
    name: 'Brufen Suspension 120ml',
    category: 'Syrups',
    country: 'USA',
    pricePkr: 210,
    stockStatus: 'In Stock',
    description: 'Ibuprofen oral suspension (Abbott) for pediatric fever and discomfort.',
    cardTone: 'green',
  },
  {
    id: 'global-syr-gaviscon-120',
    name: 'Gaviscon Liquid 120ml',
    category: 'Syrups',
    country: 'UK',
    pricePkr: 340,
    stockStatus: 'In Stock',
    description: 'Sodium alginate antacid liquid (Reckitt) for fast heartburn and indigestion relief.',
    cardTone: 'purple',
  },
  {
    id: 'global-syr-prospan-100',
    name: 'Prospan Ivy Leaf Syrup 100ml',
    category: 'Syrups',
    country: 'Germany',
    pricePkr: 690,
    stockStatus: 'In Stock',
    description: 'Alcohol-free herbal ivy leaf cough syrup (Engelhard) for productive coughs.',
    cardTone: 'green',
  },
  {
    id: 'global-syr-mucaine-120',
    name: 'Mucaine Oral Suspension 120ml',
    category: 'Syrups',
    country: 'Pakistan',
    pricePkr: 220,
    stockStatus: 'In Stock',
    description: 'Antacid + soothing suspension for stomach burning and acidity relief.',
    cardTone: 'blue',
  },
  {
    id: 'global-syr-rigix-60',
    name: 'Rigix Oral Solution 60ml',
    category: 'Syrups',
    country: 'Pakistan',
    pricePkr: 145,
    stockStatus: 'In Stock',
    description: 'Cetirizine anti-allergy syrup for children and adults.',
    cardTone: 'purple',
  },
  {
    id: 'global-syr-duphalac-120',
    name: 'Duphalac Syrup 120ml',
    category: 'Syrups',
    country: 'Netherlands',
    pricePkr: 430,
    stockStatus: 'In Stock',
    description: 'Lactulose oral solution (Abbott) for gentle constipation relief.',
    cardTone: 'pink',
  },
  {
    id: 'global-syr-benylin-125',
    name: 'Benylin Dry Cough 125ml',
    category: 'Syrups',
    country: 'UK',
    pricePkr: 560,
    stockStatus: 'In Stock',
    description: 'Soothing cough syrup formulation for persistent dry and tickly coughs.',
    cardTone: 'blue',
  },
  {
    id: 'global-syr-augmentin-156',
    name: 'Augmentin DS Suspension',
    category: 'Syrups',
    country: 'UK',
    pricePkr: 495,
    stockStatus: 'In Stock',
    description: 'Co-amoxiclav dry powder for oral suspension (GSK). 90ml bottle.',
    cardTone: 'green',
  },
  {
    id: 'global-syr-hydryllin-120',
    name: 'Hydryllin Syrup 120ml',
    category: 'Syrups',
    country: 'Pakistan',
    pricePkr: 165,
    stockStatus: 'In Stock',
    description: 'Classic cough relief syrup (Searle) for chest congestion and cough.',
    cardTone: 'purple',
  },
  {
    id: 'global-syr-mucosolvan-100',
    name: 'Mucosolvan Syrup 100ml',
    category: 'Syrups',
    country: 'Germany',
    pricePkr: 480,
    stockStatus: 'Low Stock',
    description: 'Ambroxol HCl mucolytic syrup for clearing thick respiratory mucus.',
    cardTone: 'pink',
  },

  // ================= INJECTIONS (12) =================
  {
    id: 'global-inj-rocephin-1g',
    name: 'Rocephin 1g IV/IM Injection',
    category: 'Injections',
    country: 'Switzerland',
    pricePkr: 980,
    stockStatus: 'In Stock',
    description: 'Ceftriaxone sodium sterile powder vial (Roche). Prescription use only.',
    cardTone: 'blue',
  },
  {
    id: 'global-inj-clexane-40',
    name: 'Clexane 40mg Pre-Filled Syringe',
    category: 'Injections',
    country: 'France',
    pricePkr: 1450,
    stockStatus: 'In Stock',
    description: 'Enoxaparin sodium anticoagulant injection (Sanofi). Single syringe.',
    cardTone: 'green',
  },
  {
    id: 'global-inj-lantus-solostar',
    name: 'Lantus SoloStar Insulin Pen',
    category: 'Injections',
    country: 'France',
    pricePkr: 2450,
    stockStatus: 'In Stock',
    description: 'Insulin glargine 100 units/ml long-acting pen (Sanofi). Keep refrigerated.',
    featured: true,
    cardTone: 'purple',
  },
  {
    id: 'global-inj-novorapid-flex',
    name: 'NovoRapid FlexPen 100U/ml',
    category: 'Injections',
    country: 'Denmark',
    pricePkr: 2150,
    stockStatus: 'In Stock',
    description: 'Insulin aspart rapid-acting prefilled pen (Novo Nordisk). Keep cold.',
    cardTone: 'blue',
  },
  {
    id: 'global-inj-humulin-7030',
    name: 'Humulin 70/30 Vial 10ml',
    category: 'Injections',
    country: 'USA',
    pricePkr: 1680,
    stockStatus: 'In Stock',
    description: 'Mixed human insulin suspension (Eli Lilly). Refrigeration required.',
    cardTone: 'pink',
  },
  {
    id: 'global-inj-voltaren-75',
    name: 'Voltaren 75mg/3ml Ampoule',
    category: 'Injections',
    country: 'Switzerland',
    pricePkr: 140,
    stockStatus: 'In Stock',
    description: 'Diclofenac sodium injectable ampoule (Novartis) for acute pain management.',
    cardTone: 'green',
  },
  {
    id: 'global-inj-lasix-20',
    name: 'Lasix 20mg/2ml Ampoule',
    category: 'Injections',
    country: 'France',
    pricePkr: 85,
    stockStatus: 'In Stock',
    description: 'Furosemide diuretic injection (Sanofi). Clinical use.',
    cardTone: 'blue',
  },
  {
    id: 'global-inj-neurobion-amp',
    name: 'Neurobion Injection 3ml',
    category: 'Injections',
    country: 'Germany',
    pricePkr: 110,
    stockStatus: 'In Stock',
    description: 'Vitamin B1, B6, and B12 injectable ampoule (Merck) for nerve care.',
    cardTone: 'purple',
  },
  {
    id: 'global-inj-risek-40-iv',
    name: 'Risek 40mg IV Vial',
    category: 'Injections',
    country: 'Pakistan',
    pricePkr: 410,
    stockStatus: 'In Stock',
    description: 'Omeprazole sodium sterile intravenous vial (Getz Pharma).',
    cardTone: 'pink',
  },
  {
    id: 'global-inj-avastin-check',
    name: 'Solu-Cortef 100mg Vial',
    category: 'Injections',
    country: 'USA',
    pricePkr: 380,
    stockStatus: 'In Stock',
    description: 'Hydrocortisone sodium succinate sterile vial (Pfizer). Prescription only.',
    cardTone: 'green',
  },
  {
    id: 'global-inj-tetagam',
    name: 'Tetanus Toxoid Vaccine 0.5ml',
    category: 'Injections',
    country: 'Switzerland',
    pricePkr: 320,
    stockStatus: 'Low Stock',
    description: 'Tetanus immunization ampoule for wound prophylaxis. Cold chain storage.',
    cardTone: 'blue',
  },
  {
    id: 'global-inj-bepanthen-inj',
    name: 'Meronem 1g IV Vial',
    category: 'Injections',
    country: 'UK',
    pricePkr: 2650,
    stockStatus: 'Low Stock',
    description: 'Meropenem broad-spectrum IV antibiotic vial (Pfizer/AstraZeneca). Hospital use.',
    cardTone: 'purple',
  },

  // ================= VITAMINS (12) =================
  {
    id: 'global-vit-centrum-silver',
    name: 'Centrum Silver Adults (100 Tabs)',
    category: 'Vitamins',
    country: 'USA',
    pricePkr: 4850,
    stockStatus: 'In Stock',
    description: 'Complete daily multivitamin & mineral formula tailored for adults 50+.',
    featured: true,
    cardTone: 'green',
  },
  {
    id: 'global-vit-surbex-z',
    name: 'Surbex-Z (30 Tablets)',
    category: 'Vitamins',
    country: 'USA',
    pricePkr: 420,
    stockStatus: 'In Stock',
    description: 'High-potency B-Complex, Vitamin C, Vitamin E, and Zinc (Abbott).',
    cardTone: 'blue',
  },
  {
    id: 'global-vit-sunnyd-200k',
    name: 'Sunny D 200,000 IU Softgel',
    category: 'Vitamins',
    country: 'Pakistan',
    pricePkr: 260,
    stockStatus: 'In Stock',
    description: 'High-strength Vitamin D3 (Cholecalciferol) capsule for bone & immune support.',
    cardTone: 'purple',
  },
  {
    id: 'global-vit-berocca-eff',
    name: 'Berocca Performance (15 Eff. Tabs)',
    category: 'Vitamins',
    country: 'Germany',
    pricePkr: 1650,
    stockStatus: 'In Stock',
    description: 'Bayer effervescent B vitamins, Vitamin C, Magnesium, and Zinc energy boost.',
    cardTone: 'pink',
  },
  {
    id: 'global-vit-cac-1000',
    name: 'CaC-1000 Plus Orange (20 Tabs)',
    category: 'Vitamins',
    country: 'Switzerland',
    pricePkr: 490,
    stockStatus: 'In Stock',
    description: 'Calcium, Vitamin D3, Vitamin C & B6 effervescent bone-strength tablets.',
    cardTone: 'green',
  },
  {
    id: 'global-vit-wellman-orig',
    name: 'Vitabiotics Wellman (30 Tabs)',
    category: 'Vitamins',
    country: 'UK',
    pricePkr: 2950,
    stockStatus: 'In Stock',
    description: 'Comprehensive 29-nutrient formula supporting men’s vitality and immunity.',
    cardTone: 'blue',
  },
  {
    id: 'global-vit-wellwoman-orig',
    name: 'Vitabiotics Wellwoman (30 Caps)',
    category: 'Vitamins',
    country: 'UK',
    pricePkr: 3100,
    stockStatus: 'In Stock',
    description: 'Evening primrose, starflower oil, iron & vitamins tailored for women.',
    cardTone: 'pink',
  },
  {
    id: 'global-vit-neurobion-tab',
    name: 'Neurobion Forte (30 Tablets)',
    category: 'Vitamins',
    country: 'Germany',
    pricePkr: 640,
    stockStatus: 'In Stock',
    description: 'B1, B6 & B12 neurotropic vitamins (Merck) supporting healthy nerve function.',
    cardTone: 'purple',
  },
  {
    id: 'global-vit-redoxon-c',
    name: 'Redoxon Double Action (30 Tabs)',
    category: 'Vitamins',
    country: 'Switzerland',
    pricePkr: 1850,
    stockStatus: 'In Stock',
    description: 'Vitamin C 1000mg + Zinc effervescent tablets (Bayer) for immune defense.',
    cardTone: 'green',
  },
  {
    id: 'global-vit-doppelherz-b12',
    name: 'Doppelherz Vitamin B12 + Folate',
    category: 'Vitamins',
    country: 'Germany',
    pricePkr: 2250,
    stockStatus: 'In Stock',
    description: 'German-quality energy metabolism and red blood cell support tablets. Pack of 30.',
    cardTone: 'blue',
  },
  {
    id: 'global-vit-naturemade-e',
    name: 'Nature Made Vitamin E 400 IU',
    category: 'Vitamins',
    country: 'USA',
    pricePkr: 3650,
    stockStatus: 'In Stock',
    description: 'Antioxidant softgels for skin, heart, and cellular protection. Bottle of 100.',
    cardTone: 'purple',
  },
  {
    id: 'global-vit-blackmores-d3',
    name: 'Blackmores Vitamin D3 1000 IU',
    category: 'Vitamins',
    country: 'Australia',
    pricePkr: 3450,
    stockStatus: 'Low Stock',
    description: 'Daily Vitamin D3 capsules supporting calcium absorption and muscle health. Pack of 60.',
    cardTone: 'pink',
  },

  // ================= SUPPLEMENTS (12) =================
  {
    id: 'global-sup-seven-seas',
    name: 'Seven Seas Cod Liver Oil (60 Caps)',
    category: 'Supplements',
    country: 'UK',
    pricePkr: 2850,
    stockStatus: 'In Stock',
    description: 'Rich in Omega-3 EPA/DHA plus Vitamins A & D for joint and heart wellness.',
    featured: true,
    cardTone: 'blue',
  },
  {
    id: 'global-sup-omega3-nm',
    name: 'Nature Made Fish Oil 1200mg',
    category: 'Supplements',
    country: 'USA',
    pricePkr: 4450,
    stockStatus: 'In Stock',
    description: 'Purified deep-ocean Omega-3 softgels supporting heart health. Bottle of 100.',
    cardTone: 'green',
  },
  {
    id: 'global-sup-caltrate-600',
    name: 'Caltrate 600+D3 (60 Tabs)',
    category: 'Supplements',
    country: 'USA',
    pricePkr: 3250,
    stockStatus: 'In Stock',
    description: 'Calcium carbonate with Vitamin D3 for strong bones and teeth.',
    cardTone: 'purple',
  },
  {
    id: 'global-sup-nutrifactor-biotin',
    name: 'Nutrifactor Biotin Plus (60 Tabs)',
    category: 'Supplements',
    country: 'Pakistan',
    pricePkr: 1350,
    stockStatus: 'In Stock',
    description: 'Biotin 2500mcg + Folic Acid for hair, skin, and nail strength.',
    cardTone: 'pink',
  },
  {
    id: 'global-sup-swisse-collagen',
    name: 'Swisse Hair Skin Nails (60 Tabs)',
    category: 'Supplements',
    country: 'Australia',
    pricePkr: 4950,
    stockStatus: 'In Stock',
    description: 'Silica, Biotin & Vitamin C beauty supplement formulated in Australia.',
    cardTone: 'green',
  },
  {
    id: 'global-sup-jamieson-mg',
    name: 'Jamieson Magnesium 250mg',
    category: 'Supplements',
    country: 'Canada',
    pricePkr: 3600,
    stockStatus: 'In Stock',
    description: 'Muscle relaxation, nerve function, and restful sleep mineral support. Pack of 60.',
    cardTone: 'blue',
  },
  {
    id: 'global-sup-osteocare-orig',
    name: 'Vitabiotics Osteocare (30 Tabs)',
    category: 'Supplements',
    country: 'UK',
    pricePkr: 1890,
    stockStatus: 'In Stock',
    description: 'Balanced Calcium, Magnesium, Vitamin D3, and Zinc bone formula.',
    cardTone: 'purple',
  },
  {
    id: 'global-sup-ginseng-korea',
    name: 'Korean Red Ginseng Extract Caps',
    category: 'Supplements',
    country: 'South Korea',
    pricePkr: 4650,
    stockStatus: 'Low Stock',
    description: '6-year-grown Panax ginseng capsules for natural stamina and focus. Pack of 60.',
    cardTone: 'pink',
  },
  {
    id: 'global-sup-coq10-now',
    name: 'NOW Foods CoQ10 100mg (50 Caps)',
    category: 'Supplements',
    country: 'USA',
    pricePkr: 5150,
    stockStatus: 'In Stock',
    description: 'Cellular energy and cardiovascular antioxidant supplement.',
    cardTone: 'blue',
  },
  {
    id: 'global-sup-doppel-zinc',
    name: 'Doppelherz Zinc + Histidine',
    category: 'Supplements',
    country: 'Germany',
    pricePkr: 2150,
    stockStatus: 'In Stock',
    description: 'Bioavailable zinc tablets supporting immune defense and skin recovery. Pack of 30.',
    cardTone: 'green',
  },
  {
    id: 'global-sup-feroglobin-b12',
    name: 'Feroglobin-B12 Liquid 200ml',
    category: 'Supplements',
    country: 'UK',
    pricePkr: 1950,
    stockStatus: 'In Stock',
    description: 'Gentle iron, folic acid, zinc & B-vitamins tonic for fatigue reduction.',
    cardTone: 'purple',
  },
  {
    id: 'global-sup-ensure-vanilla',
    name: 'Abbott Ensure Powder 400g',
    category: 'Supplements',
    country: 'Singapore',
    pricePkr: 3450,
    stockStatus: 'In Stock',
    description: 'Complete balanced adult nutrition shake with 28 vitamins & minerals.',
    cardTone: 'pink',
  },

  // ================= FIRST AID (12) =================
  {
    id: 'global-fa-dettol-250',
    name: 'Dettol Antiseptic Liquid 250ml',
    category: 'First Aid',
    country: 'UK',
    pricePkr: 480,
    stockStatus: 'In Stock',
    description: 'Trusted antiseptic disinfectant for minor cuts, scrapes, and hygiene.',
    featured: true,
    cardTone: 'green',
  },
  {
    id: 'global-fa-pyodine-sol',
    name: 'Pyodine Solution 120ml',
    category: 'First Aid',
    country: 'Pakistan',
    pricePkr: 240,
    stockStatus: 'In Stock',
    description: 'Povidone-iodine topical antiseptic solution for wound cleaning.',
    cardTone: 'blue',
  },
  {
    id: 'global-fa-hansaplast-strips',
    name: 'Hansaplast Classic Plasters (20s)',
    category: 'First Aid',
    country: 'Germany',
    pricePkr: 220,
    stockStatus: 'In Stock',
    description: 'Breathable adhesive wound strips (Beiersdorf) with strong hold.',
    cardTone: 'purple',
  },
  {
    id: 'global-fa-bepanthen-cream',
    name: 'Bepanthen First Aid Cream 30g',
    category: 'First Aid',
    country: 'Switzerland',
    pricePkr: 790,
    stockStatus: 'In Stock',
    description: 'Antiseptic healing cream (Bayer) for minor burns, grazes, and skin repair.',
    cardTone: 'pink',
  },
  {
    id: 'global-fa-omron-thermo',
    name: 'Omron Digital Thermometer',
    category: 'First Aid',
    country: 'Japan',
    pricePkr: 1450,
    stockStatus: 'In Stock',
    description: 'Fast, accurate waterproof clinical thermometer with buzzer & memory.',
    featured: true,
    cardTone: 'blue',
  },
  {
    id: 'global-fa-accucheck-bp',
    name: 'Omron M2 Automatic BP Monitor',
    category: 'First Aid',
    country: 'Japan',
    pricePkr: 9850,
    stockStatus: 'In Stock',
    description: 'Upper-arm digital blood pressure monitor with Intellisense technology.',
    cardTone: 'green',
  },
  {
    id: 'global-fa-3m-micropore',
    name: '3M Micropore Surgical Tape 1"',
    category: 'First Aid',
    country: 'USA',
    pricePkr: 185,
    stockStatus: 'In Stock',
    description: 'Gentle, breathable hypoallergenic paper tape for securing dressings.',
    cardTone: 'purple',
  },
  {
    id: 'global-fa-polyfax-oint',
    name: 'Polyfax Skin Ointment 20g',
    category: 'First Aid',
    country: 'UK',
    pricePkr: 215,
    stockStatus: 'In Stock',
    description: 'Topical antibiotic ointment (GSK) for minor cuts, burns, and skin infections.',
    cardTone: 'pink',
  },
  {
    id: 'global-fa-crepe-bandage',
    name: 'Elastic Crepe Bandage 4"',
    category: 'First Aid',
    country: 'Pakistan',
    pricePkr: 160,
    stockStatus: 'In Stock',
    description: 'Washable stretch support bandage for sprains, swelling, and joint care.',
    cardTone: 'blue',
  },
  {
    id: 'global-fa-ors-pack',
    name: 'Pedialyte / ORS Electrolyte Pack',
    category: 'First Aid',
    country: 'USA',
    pricePkr: 95,
    stockStatus: 'In Stock',
    description: 'Oral rehydration salts (WHO formula) for rapid hydration recovery.',
    cardTone: 'green',
  },
  {
    id: 'global-fa-burnol-20',
    name: 'Flamazine Burn Cream 50g',
    category: 'First Aid',
    country: 'UK',
    pricePkr: 620,
    stockStatus: 'Low Stock',
    description: 'Silver sulfadiazine soothing topical cream for minor burn care.',
    cardTone: 'purple',
  },
  {
    id: 'global-fa-pulse-ox',
    name: 'Fingertip Pulse Oximeter',
    category: 'First Aid',
    country: 'Germany',
    pricePkr: 3450,
    stockStatus: 'In Stock',
    description: 'Instant SpO2 blood oxygen saturation and pulse rate OLED display monitor.',
    cardTone: 'pink',
  },

  // ================= PERSONAL CARE (4) =================
  {
    id: 'global-pc-cerave-cleanser',
    name: 'CeraVe Hydrating Cleanser 236ml',
    category: 'Personal Care',
    country: 'USA',
    pricePkr: 4650,
    stockStatus: 'In Stock',
    description: 'Ceramides & hyaluronic acid gentle daily cleanser for normal to dry skin.',
    cardTone: 'blue',
  },
  {
    id: 'global-pc-laroche-spf50',
    name: 'La Roche-Posay Anthelios SPF 50+',
    category: 'Personal Care',
    country: 'France',
    pricePkr: 5950,
    stockStatus: 'In Stock',
    description: 'Ultra-light broad-spectrum dermatological sunscreen fluid. 50ml.',
    cardTone: 'purple',
  },
  {
    id: 'global-pc-sensodyne-rapid',
    name: 'Sensodyne Rapid Relief 75ml',
    category: 'Personal Care',
    country: 'UK',
    pricePkr: 640,
    stockStatus: 'In Stock',
    description: 'Clinically proven daily toothpaste for sensitive teeth protection.',
    cardTone: 'green',
  },
  {
    id: 'global-pc-bioderma-h2o',
    name: 'Bioderma Sensibio H2O 250ml',
    category: 'Personal Care',
    country: 'France',
    pricePkr: 3850,
    stockStatus: 'In Stock',
    description: 'Soothing dermatological micellar cleansing water for sensitive skin.',
    cardTone: 'pink',
  },
];

function resolveRealisticMedicineImage(
  item: (typeof rawCatalog)[number],
  index: number
): string {
  const lower = item.name.toLowerCase();

  // Specific iconic packaging styles
  if (
    lower.includes('panadol') ||
    lower.includes('disprin') ||
    lower.includes('brufen 400') ||
    lower.includes('voltaren 50') ||
    lower.includes('nuberol') ||
    lower.includes('loxonin')
  ) {
    return GENERATED_IMAGES.boxPanadol;
  }

  if (
    lower.includes('augmentin 625') ||
    lower.includes('ciproxin') ||
    lower.includes('amoxil') ||
    lower.includes('azomax')
  ) {
    return GENERATED_IMAGES.boxAugmentin;
  }

  if (
    lower.includes('nexium') ||
    lower.includes('risek 20') ||
    lower.includes('losec')
  ) {
    return GENERATED_IMAGES.boxNexium;
  }

  // Cardiac, cholesterol, blood pressure & diabetes tablets
  if (
    lower.includes('lipitor') ||
    lower.includes('crestor') ||
    lower.includes('concor') ||
    lower.includes('plavix') ||
    lower.includes('glucophage')
  ) {
    return GENERATED_IMAGES.realCardiacDiabetesTabs;
  }

  // Antihistamine / allergy relief tablets
  if (lower.includes('zyrtec') || lower.includes('telfast')) {
    return GENERATED_IMAGES.realAllergyReliefBlister;
  }

  if (
    item.category === 'Syrups' &&
    (lower.includes('calpol') ||
      lower.includes('brufen suspension') ||
      lower.includes('rigix') ||
      lower.includes('augmentin ds'))
  ) {
    return GENERATED_IMAGES.bottleCalpol;
  }

  if (lower.includes('dettol') || lower.includes('pyodine')) {
    return GENERATED_IMAGES.bottleDettol;
  }

  // First Aid creams, ointments, plasters, tapes & bandages
  if (
    lower.includes('bepanthen') ||
    lower.includes('polyfax') ||
    lower.includes('flamazine') ||
    lower.includes('hansaplast') ||
    lower.includes('micropore') ||
    lower.includes('crepe bandage')
  ) {
    return GENERATED_IMAGES.realFirstAidCreamKit;
  }

  // Medical devices (BP monitor, thermometer, pulse oximeter)
  if (
    lower.includes('thermometer') ||
    lower.includes('bp monitor') ||
    lower.includes('oximeter')
  ) {
    return GENERATED_IMAGES.realDevicesBpThermo;
  }

  // Dermatological skincare & personal care bottles
  if (item.category === 'Personal Care') {
    return GENERATED_IMAGES.realDermaSkincareBottles;
  }

  // Insulin pens & vaccines get the insulin pen & vial photo; other injections alternate realistically
  if (item.category === 'Injections') {
    if (
      lower.includes('lantus') ||
      lower.includes('novorapid') ||
      lower.includes('humulin') ||
      lower.includes('tetanus')
    ) {
      return GENERATED_IMAGES.realInsulinPenVial;
    }
    return GENERATED_IMAGES.realInjectionInsulin;
  }

  // Softgels, fish oil, omega-3, vitamin D3/E, CoQ10 & amber supplement bottles
  if (
    lower.includes('fish oil') ||
    lower.includes('cod liver') ||
    lower.includes('omega') ||
    lower.includes('sunny d') ||
    lower.includes('vitamin d') ||
    lower.includes('vitamin e') ||
    lower.includes('coq10') ||
    lower.includes('centrum') ||
    lower.includes('caltrate') ||
    lower.includes('biotin') ||
    lower.includes('swisse') ||
    lower.includes('magnesium') ||
    lower.includes('ginseng')
  ) {
    return GENERATED_IMAGES.realOmegaSoftgelsJar;
  }

  // Effervescent tablets & performance vitamins
  if (
    lower.includes('effervescent') ||
    lower.includes('eff.') ||
    lower.includes('redoxon') ||
    lower.includes('berocca') ||
    lower.includes('cac-1000')
  ) {
    return GENERATED_IMAGES.realVitaminsEffervescent;
  }

  // Liquid supplements / tonics
  if (lower.includes('liquid') && item.category === 'Supplements') {
    return GENERATED_IMAGES.realCoughSyrup;
  }

  // Alternate cleanly within Tablets so grids look varied and photographic
  if (item.category === 'Tablets') {
    const tabletPhotos = [
      GENERATED_IMAGES.realAntibioticBox,
      GENERATED_IMAGES.realCardiacDiabetesTabs,
      GENERATED_IMAGES.tabletsCapsules,
      GENERATED_IMAGES.realAllergyReliefBlister,
    ];
    return tabletPhotos[index % tabletPhotos.length];
  }

  if (item.category === 'Capsules') {
    return index % 3 === 0
      ? GENERATED_IMAGES.tabletsCapsules
      : GENERATED_IMAGES.realCapsulesJar;
  }

  if (item.category === 'Syrups') {
    return index % 3 === 0
      ? GENERATED_IMAGES.syrupsVitamins
      : GENERATED_IMAGES.realCoughSyrup;
  }

  if (item.category === 'Supplements') {
    return index % 2 === 0
      ? GENERATED_IMAGES.realOmegaSoftgelsJar
      : GENERATED_IMAGES.personalSupplements;
  }

  if (item.category === 'Vitamins') {
    return index % 2 === 0
      ? GENERATED_IMAGES.realVitaminsEffervescent
      : GENERATED_IMAGES.realOmegaSoftgelsJar;
  }

  return getCategoryImage(item.category);
}

export const GLOBAL_MEDICINES: Medicine[] = rawCatalog.map((item, idx) => ({
  ...item,
  featured: Boolean(item.featured),
  imageUrl: resolveRealisticMedicineImage(item, idx),
  createdBy: 'global-catalog',
}));

export const UNIQUE_COUNTRIES: string[] = Array.from(
  new Set(rawCatalog.map((item) => item.country))
).sort((a, b) => a.localeCompare(b));
