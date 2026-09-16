import * as React from 'react';
import {
  Disc,
  Radio,
  Search,
  SlidersHorizontal,
  ExternalLink,
  Sliders,
  Calculator,
  RotateCcw,
  ShieldCheck,
  Wrench,
  Sparkles,
  Flame,
  Check,
  MapPin,
  Clock,
  DollarSign,
  TrendingUp,
  Tag,
  Layers,
  ArrowRight,
  Info,
  X,
  Volume2,
  Calendar,
  Box,
  Percent,
} from 'lucide-react';

export interface EquipmentItem {
  id: string;
  brand: string;
  model: string;
  category: 'Turntables' | 'Integrated Amps' | 'Pre/Power Amps' | 'Speakers' | 'Digital Sources';
  priceNZD: number;
  listingType: 'Buy Now' | 'Reserve Met' | 'No Reserve' | 'Classified';
  conditionTags: ('Serviced/Recapped' | 'Mint' | 'Original Box' | 'Needs Repair/Restoration')[];
  location: string;
  year: string;
  chassis: string;
  coverImage: string;
  listingUrl: string;
  description: string;
  specs: Record<string, string>;
  benchmarkPriceNZD?: number;
  seller: string;
  closes: string;
}

// 21 Iconic British Audiophile Brands
export const BRITISH_BRANDS = [
  'Rega',
  'Naim',
  'Linn',
  'Quad',
  'KEF',
  'PMC',
  'Sugden',
  'Meridian',
  'Cambridge Audio',
  'Bowers & Wilkins',
  'Arcam',
  'Cyrus',
  'Spendor',
  'Harbeth',
  'ProAc',
  'ATC',
  'Roksan',
  'Creek',
  'Audiolab',
  'Musical Fidelity',
  'Leak',
] as const;

export const CATEGORIES = [
  'All',
  'Turntables',
  'Integrated Amps',
  'Pre/Power Amps',
  'Speakers',
  'Digital Sources',
] as const;

export const CONDITIONS = [
  'Serviced/Recapped',
  'Mint',
  'Original Box',
  'Needs Repair/Restoration',
] as const;

// 8 Realistic Curated NZ Audiophile Listings
export const MOCK_EQUIPMENT_DATASET: EquipmentItem[] = [
  {
    id: 'BHV-01',
    brand: 'Rega',
    model: 'Planar 3 (RB300 Arm + Elys 2 MM)',
    category: 'Turntables',
    priceNZD: 850,
    listingType: 'Buy Now',
    conditionTags: ['Serviced/Recapped', 'Mint'],
    location: '📍 Auckland',
    year: '1998',
    chassis: 'High-Gloss Acrylic Plinth, Smoked Dustcover',
    coverImage:
      'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=800&q=80',
    listingUrl: 'https://www.trademe.co.nz/a/marketplace/electronics-photography/home-audio/turntables',
    description:
      'Classic British belt-drive turntable in immaculate condition. Fitted with the legendary Rega RB300 tonearm, precision glass platter, and newly installed Rega drive belt. Wow & flutter lab-tested at under 0.04%.',
    specs: {
      'Drive System': 'Belt Drive, 24V Low Noise Synchronous Motor',
      'Tonearm': 'Rega RB300 Hand-Assembled Precision Arm',
      'Platter': '12mm Optiwhite Floating Float Glass',
      'Cartridge': 'Rega Elys 2 Moving Magnet (Under 100 hrs)',
      'Dimensions': '447 x 117 x 360 mm (W x H x D)',
      'Weight': '6.0 kg',
    },
    benchmarkPriceNZD: 1150,
    seller: 'audio_purist_nz (100% feedback)',
    closes: '1 day 8 hrs',
  },
  {
    id: 'BHV-02',
    brand: 'Naim',
    model: 'NAIT 2 Integrated Amplifier (Chrome Bumper)',
    category: 'Integrated Amps',
    priceNZD: 1450,
    listingType: 'Reserve Met',
    conditionTags: ['Serviced/Recapped'],
    location: '📍 Wellington',
    year: '1989',
    chassis: 'Extruded Aluminium "Chrome Bumper" Shoe Box',
    coverImage:
      'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=800&q=80',
    listingUrl: 'https://www.trademe.co.nz/a/marketplace/electronics-photography/home-audio/amplifiers-tuners',
    description:
      'The holy grail of British integrated amplifiers from Salisbury. Fully recapped in 2024 using premium Kemet & Vishay audio capacitors. Signature rhythmic PRaT pacing with legendary transient response.',
    specs: {
      'Power Output': '21 Watts per channel into 8Ω (High Dynamic Current)',
      'Transformer': 'Custom Holden & Fisher Toroidal',
      'Inputs': '1x Dedicated Phono MM, 3x Line DIN (Aux/Tuner/Tape)',
      'Architecture': 'Discrete Transistor Quasi-Complementary',
      'Dimensions': '76 x 205 x 276 mm',
      'Weight': '4.8 kg',
    },
    benchmarkPriceNZD: 1950,
    seller: 'capital_hifi (548 trades)',
    closes: '2 days 3 hrs',
  },
  {
    id: 'BHV-03',
    brand: 'Linn',
    model: 'Sondek LP12 (Valhalla PSU + Ittok LVII Arm)',
    category: 'Turntables',
    priceNZD: 2250,
    listingType: 'Buy Now',
    conditionTags: ['Serviced/Recapped', 'Original Box'],
    location: '📍 Christchurch',
    year: '1986',
    chassis: 'Solid Fluted Afromosia Hardwood Plinth',
    coverImage:
      'https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=800&q=80',
    listingUrl: 'https://www.trademe.co.nz/a/marketplace/electronics-photography/home-audio/turntables',
    description:
      'Iconic Glasgow-crafted transcription turntable. Fitted with the celebrated Linn Ittok LVII tonearm. Re-sprung, tuned, and fresh oil installed by an accredited Linn technician. Includes original double box and packaging.',
    specs: {
      'Subchassis': '3-Point Spring Suspended Steel Subchassis',
      'Power Supply': 'Internal Valhalla Crystal Controlled PCB',
      'Tonearm': 'Linn Ittok LVII Magnesium Armtube',
      'Bearing': 'Hardened Stainless Steel Spindle & Mirror Thrust Pad',
      'Platter': 'Two-Piece Precision Machined Mazak 8',
      'Weight': '11.0 kg',
    },
    benchmarkPriceNZD: 2850,
    seller: 'cantab_collector (99.8%)',
    closes: '18 hrs left',
  },
  {
    id: 'BHV-04',
    brand: 'Cambridge Audio',
    model: 'CXA81 Integrated Stereo Amplifier & DAC',
    category: 'Integrated Amps',
    priceNZD: 980,
    listingType: 'Buy Now',
    conditionTags: ['Mint', 'Original Box'],
    location: '📍 Auckland',
    year: '2021',
    chassis: 'Lunar Grey Brushed Aluminium Facia',
    coverImage:
      'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80',
    listingUrl: 'https://www.trademe.co.nz/a/marketplace/electronics-photography/home-audio/amplifiers-tuners',
    description:
      'Multi-award-winning British amplifier. Class AB with generous toroidal power and integrated ESS Sabre DAC. Flawless cosmetic and electrical condition with remote, power cable, and original retail box.',
    specs: {
      'Power Output': '80W RMS into 8Ω, 120W RMS into 4Ω',
      'DAC Chipset': 'ESS Sabre ES9016K2M (32-bit / 384kHz PCM, DSD256)',
      'Bluetooth': 'aptX HD 24-bit Wireless Receiver Built-in',
      'Analogue Inputs': '1x Balanced XLR Pair, 4x Single-Ended RCA',
      'Digital Inputs': '2x TOSLINK Optical, 1x Coaxial S/PDIF, 1x USB Audio',
      'Weight': '8.7 kg',
    },
    benchmarkPriceNZD: 1400,
    seller: 'northshore_sound (212)',
    closes: '3 days 12 hrs',
  },
  {
    id: 'BHV-05',
    brand: 'Arcam',
    model: 'Alpha 9 High-Current Integrated Amplifier',
    category: 'Integrated Amps',
    priceNZD: 280,
    listingType: 'No Reserve',
    conditionTags: ['Needs Repair/Restoration'],
    location: '📍 Hamilton',
    year: '1998',
    chassis: 'Matte Charcoal Curved Composite Faceplate',
    coverImage:
      'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=800&q=80',
    listingUrl: 'https://www.trademe.co.nz/a/marketplace/electronics-photography/home-audio/amplifiers-tuners',
    description:
      'Cambridge-engineered powerhouse amplifier. Channel B exhibits intermittent low volume traced to mechanical input selector switch oxidation. Excellent high-profit restoration project for a solder-savvy enthusiast.',
    specs: {
      'Power Output': '70 Watts continuous into 8Ω (Both Channels Driven)',
      'Toroidal': 'Oversized 300VA Toroidal Transformer',
      'Features': 'Preamp Out / Power In Separable Links, Speaker A+B',
      'Defect Notes': 'Input selector switch requires cleaning or relay swap',
      'Dimensions': '430 x 330 x 85 mm',
      'Weight': '6.1 kg',
    },
    benchmarkPriceNZD: 750,
    seller: 'waikato_shed_finds (88)',
    closes: '1 day 4 hrs',
  },
  {
    id: 'BHV-06',
    brand: 'Quad',
    model: '303 Current-Limiting Power Amplifier',
    category: 'Pre/Power Amps',
    priceNZD: 650,
    listingType: 'Buy Now',
    conditionTags: ['Serviced/Recapped'],
    location: '📍 Dunedin',
    year: '1974',
    chassis: 'Cast Ribbed Alloy Heatsink Chassis',
    coverImage:
      'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=800&q=80',
    listingUrl: 'https://www.trademe.co.nz/a/marketplace/electronics-photography/home-audio/amplifiers-tuners',
    description:
      'Peter Walker legendary "Triples" circuit topology. Fully recapped with high-grade Vishay/Mundorf electrolytic capacitors, bias and mid-rail voltage calibrated to factory specifications. Sweet, fatigue-free tube-like sound.',
    specs: {
      'Power Output': '45W into 8Ω, unconditionally stable into any load',
      'Distortion': 'Under 0.03% THD at 1kHz full output',
      'Frequency Response': '30Hz to 35kHz (-1dB)',
      'Input Sensitivity': '0.5V RMS for full power output',
      'Dimensions': '120 x 159 x 324 mm',
      'Weight': '8.2 kg',
    },
    benchmarkPriceNZD: 950,
    seller: 'otago_audio_lab (430)',
    closes: '2 days 10 hrs',
  },
  {
    id: 'BHV-07',
    brand: 'KEF',
    model: 'LS50 50th Anniversary Studio Monitors',
    category: 'Speakers',
    priceNZD: 1150,
    listingType: 'Buy Now',
    conditionTags: ['Mint', 'Original Box'],
    location: '📍 Tauranga',
    year: '2015',
    chassis: 'High-Gloss Piano Black with Rose Gold Uni-Q',
    coverImage:
      'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=800&q=80',
    listingUrl: 'https://www.trademe.co.nz/a/marketplace/electronics-photography/home-audio/speakers',
    description:
      'Acclaimed British point-source studio monitor. Uni-Q driver array gives holographic soundstaging and pinpoint acoustic imaging. Kept in a pet-free, non-smoking dedicated listening room. Complete with original packaging.',
    specs: {
      'Driver Array': 'Uni-Q 130mm (5.25 in.) Magnesium/Aluminium Alloy Cone',
      'High-Frequency': '25mm (1 in.) Vented Aluminium Dome with Tangerine Waveguide',
      'Frequency Range': '47Hz - 45kHz (-6dB)',
      'Sensitivity': '85dB (2.83V/1m)',
      'Nominal Impedance': '8 Ohms (min. 3.2 Ohms)',
      'Weight': '7.2 kg each',
    },
    benchmarkPriceNZD: 1550,
    seller: 'bop_audiophile (164)',
    closes: '3 days 6 hrs',
  },
  {
    id: 'BHV-08',
    brand: 'Bowers & Wilkins',
    model: '606 Standmount Loudspeakers (Continuum)',
    category: 'Speakers',
    priceNZD: 790,
    listingType: 'Buy Now',
    conditionTags: ['Mint', 'Serviced/Recapped'],
    location: '📍 Nelson',
    year: '2020',
    chassis: 'Matte Black Textured Baffle with Flowport',
    coverImage:
      'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=800&q=80',
    listingUrl: 'https://www.trademe.co.nz/a/marketplace/electronics-photography/home-audio/speakers',
    description:
      'Worthing, West Sussex engineered standmount speakers equipped with B&W patented Continuum cone technology derived from the 800 Diamond series. Pristine highs and punchy, articulate bass.',
    specs: {
      'Bass/Midrange': '165mm (6.5 in) Continuum Cone',
      'Tweeter': '25mm (1 in) Decoupled Double Dome Aluminium',
      'Frequency Response': '52Hz - 28kHz (±3dB)',
      'Sensitivity': '88dB spl (2.83V, 1m)',
      'Crossover Tuning': 'Upgraded polypropylene bypass capacitors',
      'Weight': '6.9 kg each',
    },
    benchmarkPriceNZD: 1100,
    seller: 'sunny_nelson_hi_fi (76)',
    closes: '1 day 19 hrs',
  },
];

export function BritishHiFiVault() {
  // Required State Management
  const [searchQuery, setSearchQuery] = React.useState<string>('');
  const [selectedBrands, setSelectedBrands] = React.useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = React.useState<string>('All');
  const [priceRange, setPriceRange] = React.useState<[number, number]>([0, 5000]);
  const [selectedConditions, setSelectedConditions] = React.useState<string[]>([]);
  const [activeModal, setActiveModal] = React.useState<{
    type: 'review' | 'margin' | null;
    item: EquipmentItem | null;
  }>({ type: null, item: null });

  // Margin Calculator Inputs
  const [buyPriceInput, setBuyPriceInput] = React.useState<number>(850);
  const [refurbCostInput, setRefurbCostInput] = React.useState<number>(120);
  const [targetResaleInput, setTargetResaleInput] = React.useState<number>(1300);

  // Standout Deals (under $1,000 NZD flagged as Serviced or Mint)
  const standoutDeals = React.useMemo(() => {
    return MOCK_EQUIPMENT_DATASET.filter((item) => {
      const isUnder1000 = item.priceNZD <= 1000;
      const isGoodCondition =
        item.conditionTags.includes('Serviced/Recapped') || item.conditionTags.includes('Mint');
      return isUnder1000 && isGoodCondition;
    });
  }, []);

  // Filtered Equipment Pipeline
  const filteredListings = React.useMemo(() => {
    return MOCK_EQUIPMENT_DATASET.filter((item) => {
      // Search Query (brand, model, description, location)
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchModel = item.model.toLowerCase().includes(q);
        const matchBrand = item.brand.toLowerCase().includes(q);
        const matchDesc = item.description.toLowerCase().includes(q);
        const matchLoc = item.location.toLowerCase().includes(q);
        if (!matchModel && !matchBrand && !matchDesc && !matchLoc) {
          return false;
        }
      }

      // Brand Filter
      if (selectedBrands.length > 0 && !selectedBrands.includes(item.brand)) {
        return false;
      }

      // Category Filter
      if (selectedCategory !== 'All' && item.category !== selectedCategory) {
        return false;
      }

      // Price Range Filter
      if (item.priceNZD < priceRange[0] || item.priceNZD > priceRange[1]) {
        return false;
      }

      // Condition Filter
      if (selectedConditions.length > 0) {
        const hasMatch = selectedConditions.some((c) =>
          item.conditionTags.includes(c as any)
        );
        if (!hasMatch) return false;
      }

      return true;
    });
  }, [searchQuery, selectedBrands, selectedCategory, priceRange, selectedConditions]);

  // Quick Stats Calculations
  const totalLiveListings = MOCK_EQUIPMENT_DATASET.length;
  const totalBrandsCount = BRITISH_BRANDS.length;
  const averageDealValue = Math.round(
    MOCK_EQUIPMENT_DATASET.reduce((acc, curr) => acc + curr.priceNZD, 0) /
      (MOCK_EQUIPMENT_DATASET.length || 1)
  );

  // Filter Handlers
  const handleToggleBrand = (brand: string) => {
    setSelectedBrands((prev) =>
      prev.includes(brand) ? prev.filter((b) => b !== brand) : [...prev, brand]
    );
  };

  const handleToggleCondition = (cond: string) => {
    setSelectedConditions((prev) =>
      prev.includes(cond) ? prev.filter((c) => c !== cond) : [...prev, cond]
    );
  };

  const handleClearAllFilters = () => {
    setSearchQuery('');
    setSelectedBrands([]);
    setSelectedCategory('All');
    setPriceRange([0, 5000]);
    setSelectedConditions([]);
  };

  // Open Modals
  const handleOpenReviewModal = (item: EquipmentItem) => {
    setActiveModal({ type: 'review', item });
  };

  const handleOpenMarginModal = (item: EquipmentItem) => {
    setActiveModal({ type: 'margin', item });
    setBuyPriceInput(item.priceNZD);
    const estRefurb = item.conditionTags.includes('Needs Repair/Restoration') ? 140 : 60;
    setRefurbCostInput(estRefurb);
    const benchmark = item.benchmarkPriceNZD || Math.round(item.priceNZD * 1.35);
    setTargetResaleInput(benchmark);
  };

  const handleCloseModal = () => {
    setActiveModal({ type: null, item: null });
  };

  // Live Calculator Calculations
  const totalInvestment = buyPriceInput + refurbCostInput;
  const projectedNetProfit = targetResaleInput - totalInvestment;
  const projectedRoi =
    totalInvestment > 0 ? ((projectedNetProfit / totalInvestment) * 100).toFixed(1) : '0.0';

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-amber-500/25 selection:text-amber-200">
      {/* Subtle Top Brass Highlight Bar */}
      <div className="h-[2px] w-full bg-gradient-to-r from-amber-500/10 via-amber-500 to-amber-500/10" />

      {/* 1. HEADER & NAVIGATION BAR */}
      <header
        id="hifi-header"
        className="sticky top-0 z-30 border-b border-slate-800 bg-slate-950/90 backdrop-blur-md"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 space-y-3.5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            {/* Logo / Title */}
            <div className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 via-amber-600 to-yellow-700 text-slate-950 shadow-md shadow-amber-950/50">
                <Disc className="w-5 h-5 animate-spin-slow stroke-[2.2]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="font-serif tracking-tight text-lg sm:text-xl font-bold text-slate-100">
                    BRITISH HI-FI VAULT
                  </h1>
                  <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/30">
                    NZ CURATED
                  </span>
                </div>
                <p className="text-xs text-slate-400">
                  Pre-owned, Vintage & Refurbished UK Audiophile Equipment
                </p>
              </div>
            </div>

            {/* Quick Stats Bar (Horizontal Pill Group) */}
            <div
              id="quick-stats-bar"
              className="flex items-center gap-2 sm:gap-3 px-3 py-1.5 rounded-xl border border-slate-800 bg-slate-900/70 text-xs text-slate-300 overflow-x-auto"
            >
              <div className="flex items-center gap-1.5 whitespace-nowrap">
                <span className="text-slate-400">Live Listings:</span>
                <span className="font-mono font-bold text-amber-500">{totalLiveListings}</span>
              </div>
              <span className="text-slate-700">•</span>
              <div className="flex items-center gap-1.5 whitespace-nowrap">
                <span className="text-slate-400">Brands Tracked:</span>
                <span className="font-mono font-bold text-slate-200">21 Brands</span>
              </div>
              <span className="text-slate-700">•</span>
              <div className="flex items-center gap-1.5 whitespace-nowrap">
                <span className="text-slate-400">Average Deal Value:</span>
                <span className="font-mono font-bold text-emerald-400">
                  ${averageDealValue.toLocaleString()} NZD
                </span>
              </div>
            </div>
          </div>

          {/* Real-Time Search Bar */}
          <div className="relative w-full">
            <Search className="w-4 h-4 absolute left-3.5 top-3 text-slate-500 pointer-events-none" />
            <input
              id="hifi-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search Rega, Naim, LP12, Cambridge, speakers, tubes, or city (e.g. Auckland, Christchurch)..."
              className="w-full h-10 pl-10 pr-9 text-xs sm:text-sm rounded-xl border border-slate-800 bg-slate-900/80 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/50 transition-colors"
            />
            {searchQuery && (
              <button
                id="clear-search-btn"
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-2.5 text-slate-500 hover:text-slate-200 p-0.5"
                title="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </header>

      {/* MAIN CONTAINER */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* 2. BARGAIN RADAR HIGHLIGHT STRIP (Top Banner) */}
        <section
          id="bargain-radar-strip"
          aria-label="Standout Deals Radar"
          className="rounded-2xl border border-amber-500/40 bg-gradient-to-r from-amber-950/40 via-slate-900 to-slate-950 p-4 sm:p-5 shadow-lg shadow-amber-950/20 relative overflow-hidden"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3.5 relative z-10">
            <div className="flex items-center gap-2.5">
              <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/50 text-amber-500">
                <Flame className="w-4 h-4 animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-sm sm:text-base font-bold text-slate-100 flex items-center gap-1.5">
                    BARGAIN RADAR • STANDOUT DEALS
                  </h2>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-500 text-slate-950 uppercase">
                    Under $1,000 NZD
                  </span>
                </div>
                <p className="text-xs text-slate-400">
                  Pre-inspected British audio equipment verified as Serviced or Mint condition.
                </p>
              </div>
            </div>

            <span className="text-xs text-slate-400 font-mono self-start sm:self-auto">
              {standoutDeals.length} curated radar bargains detected
            </span>
          </div>

          {/* Horizontal Scroll / Grid of Standout Deals */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 relative z-10">
            {standoutDeals.map((item) => {
              const discount = item.benchmarkPriceNZD
                ? Math.round(
                    ((item.benchmarkPriceNZD - item.priceNZD) / item.benchmarkPriceNZD) * 100
                  )
                : 0;

              return (
                <div
                  key={item.id}
                  id={`radar-item-${item.id}`}
                  className="rounded-xl border border-amber-500/40 bg-slate-900/80 hover:bg-slate-900 hover:border-amber-500 transition-all duration-200 p-3 flex flex-col justify-between group shadow-md shadow-black/40"
                >
                  <div>
                    <div className="relative h-28 w-full rounded-lg overflow-hidden mb-2 bg-slate-950">
                      <img
                        src={item.coverImage}
                        alt={item.model}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-1.5 left-1.5">
                        <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-950/90 text-amber-400 border border-amber-500/40">
                          {item.brand}
                        </span>
                      </div>
                      {discount > 0 && (
                        <div className="absolute bottom-1.5 right-1.5">
                          <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-emerald-500 text-slate-950">
                            -{discount}% OFF
                          </span>
                        </div>
                      )}
                    </div>

                    <h3 className="text-xs font-semibold text-slate-100 line-clamp-1 group-hover:text-amber-400 transition-colors">
                      {item.model}
                    </h3>
                    <div className="flex items-center gap-1.5 text-[11px] text-slate-400 mt-0.5">
                      <span>{item.category}</span>
                      <span>•</span>
                      <span className="text-slate-400 font-mono">{item.location}</span>
                    </div>
                  </div>

                  <div className="mt-3 pt-2 border-t border-slate-800 flex items-center justify-between">
                    <div>
                      <span className="text-sm font-mono font-bold text-amber-500">
                        ${item.priceNZD.toLocaleString()} NZD
                      </span>
                      {item.benchmarkPriceNZD && (
                        <span className="text-[10px] font-mono text-slate-500 line-through ml-1.5">
                          ${item.benchmarkPriceNZD}
                        </span>
                      )}
                    </div>

                    <button
                      type="button"
                      onClick={() => handleOpenReviewModal(item)}
                      className="text-xs font-medium text-amber-400 hover:text-amber-300 flex items-center gap-0.5 group-hover:underline"
                    >
                      Inspect
                      <ArrowRight className="w-3 h-3 ml-0.5" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 3. MAIN WORKSPACE (2-Column Responsive Layout) */}
        <div className="flex flex-col lg:flex-row items-start gap-6">
          {/* A. MAIN CONTROLS SIDEBAR (Left Column - 1/4 Width) */}
          <aside
            id="filters-sidebar"
            aria-label="Filter Controls"
            className="w-full lg:w-1/4 shrink-0 rounded-2xl border border-slate-800 bg-slate-900/70 p-5 space-y-6 shadow-xl shadow-black/40"
          >
            {/* Sidebar Header with Clear All */}
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4 text-amber-500" />
                <span className="text-sm font-bold text-slate-100 uppercase tracking-wider">
                  Controls & Filters
                </span>
              </div>

              <button
                id="clear-all-filters-btn"
                type="button"
                onClick={handleClearAllFilters}
                className="text-xs text-slate-400 hover:text-amber-400 flex items-center gap-1 transition-colors"
                title="Clear all active filters"
              >
                <RotateCcw className="w-3 h-3" />
                Clear All
              </button>
            </div>

            {/* Category Filter: Tabs/Pills */}
            <div className="space-y-2.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 block">
                Category
              </label>
              <div className="flex flex-wrap gap-1.5">
                {CATEGORIES.map((cat) => {
                  const isSelected = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      id={`filter-cat-${cat.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`text-xs px-2.5 py-1.5 rounded-lg border transition-all ${
                        isSelected
                          ? 'bg-amber-500 text-slate-950 font-bold border-amber-500 shadow-sm'
                          : 'bg-slate-900/90 text-slate-300 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Price Range Filter: Quick Buckets & Slider */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Price Range (NZD)
                </label>
                <span className="text-xs font-mono font-bold text-amber-500">
                  ${priceRange[0]} – ${priceRange[1]}
                </span>
              </div>

              {/* Quick Bucket Buttons */}
              <div className="grid grid-cols-2 gap-1.5">
                {[
                  { label: '< $500', min: 0, max: 500 },
                  { label: '$500 – $1,500', min: 500, max: 1500 },
                  { label: '$1,500 – $3,000', min: 1500, max: 3000 },
                  { label: '$3,000+', min: 3000, max: 5000 },
                ].map((b) => {
                  const isActive = priceRange[0] === b.min && priceRange[1] === b.max;
                  return (
                    <button
                      key={b.label}
                      type="button"
                      onClick={() => setPriceRange([b.min, b.max])}
                      className={`text-xs py-1.5 px-2 rounded-lg border text-center transition-all ${
                        isActive
                          ? 'bg-amber-500/20 text-amber-400 border-amber-500/60 font-semibold'
                          : 'bg-slate-900/80 text-slate-300 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      {b.label}
                    </button>
                  );
                })}
              </div>

              {/* Dual Range inputs */}
              <div className="grid grid-cols-2 gap-2 pt-1">
                <div>
                  <span className="text-[10px] text-slate-500 font-mono uppercase">Min $</span>
                  <input
                    id="price-min-input"
                    type="number"
                    min={0}
                    max={5000}
                    step={50}
                    value={priceRange[0]}
                    onChange={(e) =>
                      setPriceRange([Math.max(0, parseInt(e.target.value) || 0), priceRange[1]])
                    }
                    className="w-full h-8 px-2 text-xs font-mono rounded-lg border border-slate-800 bg-slate-900/90 text-slate-200"
                  />
                </div>
                <div>
                  <span className="text-[10px] text-slate-500 font-mono uppercase">Max $</span>
                  <input
                    id="price-max-input"
                    type="number"
                    min={0}
                    max={5000}
                    step={100}
                    value={priceRange[1]}
                    onChange={(e) =>
                      setPriceRange([priceRange[0], Math.max(0, parseInt(e.target.value) || 5000)])
                    }
                    className="w-full h-8 px-2 text-xs font-mono rounded-lg border border-slate-800 bg-slate-900/90 text-slate-200"
                  />
                </div>
              </div>
            </div>

            {/* Condition Toggles */}
            <div className="space-y-2.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 block">
                Condition Verification
              </label>
              <div className="space-y-1.5">
                {CONDITIONS.map((cond) => {
                  const isChecked = selectedConditions.includes(cond);
                  return (
                    <label
                      key={cond}
                      id={`cond-checkbox-${cond.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                      className="flex items-center gap-2.5 px-2.5 py-1.5 rounded-lg hover:bg-slate-850 cursor-pointer text-xs group transition-colors select-none"
                    >
                      <div
                        className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                          isChecked
                            ? 'bg-amber-500 border-amber-500 text-slate-950'
                            : 'border-slate-700 bg-slate-900 group-hover:border-slate-500'
                        }`}
                      >
                        {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                      <span className={isChecked ? 'text-slate-100 font-medium' : 'text-slate-300'}>
                        {cond}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Brand Filter: 21 British Brands Multi-Select */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                  21 British Brands ({selectedBrands.length ? `${selectedBrands.length} Active` : 'All'})
                </label>
                <div className="flex items-center gap-1.5 text-[11px]">
                  <button
                    type="button"
                    onClick={() => setSelectedBrands([...BRITISH_BRANDS])}
                    className="text-amber-500 hover:underline"
                  >
                    All
                  </button>
                  <span className="text-slate-600">•</span>
                  <button
                    type="button"
                    onClick={() => setSelectedBrands([])}
                    className="text-slate-400 hover:underline"
                  >
                    Reset
                  </button>
                </div>
              </div>

              {/* Scrollable multi-select brand list */}
              <div className="max-h-56 overflow-y-auto space-y-1 pr-1 border border-slate-800 rounded-xl bg-slate-900/50 p-2">
                {BRITISH_BRANDS.map((brand) => {
                  const isChecked = selectedBrands.includes(brand);
                  // Count matches in dataset
                  const count = MOCK_EQUIPMENT_DATASET.filter((i) => i.brand === brand).length;

                  return (
                    <label
                      key={brand}
                      id={`brand-item-${brand.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                      className="flex items-center justify-between px-2 py-1.5 rounded-lg hover:bg-slate-800/60 cursor-pointer text-xs group transition-colors select-none"
                    >
                      <div className="flex items-center gap-2">
                        <div
                          className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                            isChecked
                              ? 'bg-amber-500 border-amber-500 text-slate-950'
                              : 'border-slate-700 bg-slate-900 group-hover:border-slate-500'
                          }`}
                        >
                          {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                        </div>
                        <span className={isChecked ? 'text-slate-100 font-medium' : 'text-slate-300'}>
                          {brand}
                        </span>
                      </div>
                      {count > 0 && (
                        <span className="text-[10px] font-mono text-amber-500 bg-amber-500/10 px-1.5 py-0.5 rounded border border-amber-500/20">
                          {count}
                        </span>
                      )}
                    </label>
                  );
                })}
              </div>
            </div>
          </aside>

          {/* B. EQUIPMENT GALLERY (Right Column - 3/4 Width Grid) */}
          <section
            id="equipment-gallery-section"
            aria-label="Equipment Listings Grid"
            className="flex-1 w-full"
          >
            {/* Grid Header / Summary Row */}
            <div className="flex items-center justify-between mb-4 px-1">
              <span className="text-xs font-mono text-slate-400">
                Displaying <strong className="text-slate-100">{filteredListings.length}</strong> of{' '}
                {MOCK_EQUIPMENT_DATASET.length} verified British units
              </span>
              <span className="text-[11px] font-mono text-slate-500">
                Currency: NZD ($) • New Zealand Nationwide
              </span>
            </div>

            {/* Empty State */}
            {filteredListings.length === 0 ? (
              <div
                id="empty-gallery-state"
                className="rounded-2xl border border-slate-800 bg-slate-900/70 p-12 text-center my-6 max-w-md mx-auto shadow-xl"
              >
                <div className="w-12 h-12 rounded-full bg-slate-900 border border-slate-800 text-amber-500 flex items-center justify-center mx-auto mb-4">
                  <Search className="w-6 h-6" />
                </div>
                <h3 className="text-base font-bold text-slate-100 mb-1">No Matching Hi-Fi Gear Found</h3>
                <p className="text-xs text-slate-400 mb-6">
                  No listings match your search criteria. Try adjusting your price parameters, clearing brand filters, or resetting all controls.
                </p>
                <button
                  id="reset-empty-filters-btn"
                  type="button"
                  onClick={handleClearAllFilters}
                  className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs inline-flex items-center gap-1.5 transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  Reset All Filters
                </button>
              </div>
            ) : (
              /* 3-Column Responsive Card Grid */
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredListings.map((item) => (
                  <article
                    key={item.id}
                    id={`equipment-card-${item.id}`}
                    className="group relative flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-900/70 text-slate-100 shadow-md shadow-black/40 hover:border-amber-500/50 hover:shadow-xl hover:shadow-black/70 transition-all duration-300 overflow-hidden"
                  >
                    <div>
                      {/* High-res cover image container with hover zoom */}
                      <div className="relative h-48 w-full overflow-hidden bg-slate-950">
                        <img
                          src={item.coverImage}
                          alt={`${item.brand} ${item.model}`}
                          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300 ease-out"
                          loading="lazy"
                        />

                        {/* Overlays: Brand & Category Tag */}
                        <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5 z-10">
                          <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-md bg-slate-950/90 text-amber-400 border border-amber-500/40 backdrop-blur-sm">
                            {item.brand}
                          </span>
                          <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-900/90 text-slate-300 border border-white/10 backdrop-blur-sm">
                            {item.category}
                          </span>
                        </div>

                        {/* Top Right Listing Type */}
                        <div className="absolute top-2.5 right-2.5 z-10">
                          <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md bg-slate-950/80 text-slate-300 border border-white/10 backdrop-blur-sm">
                            {item.listingType}
                          </span>
                        </div>

                        {/* Condition Badge Overlays */}
                        <div className="absolute bottom-2 left-2.5 flex flex-wrap gap-1 z-10">
                          {item.conditionTags.map((cond) => {
                            let badgeStyle =
                              'bg-slate-900/90 text-slate-200 border-slate-700';
                            if (cond === 'Serviced/Recapped') {
                              badgeStyle =
                                'bg-emerald-500 text-slate-950 font-bold border-emerald-400';
                            } else if (cond === 'Needs Repair/Restoration') {
                              badgeStyle =
                                'bg-amber-500 text-slate-950 font-bold border-amber-400';
                            } else if (cond === 'Mint' || cond === 'Original Box') {
                              badgeStyle =
                                'bg-cyan-500/20 text-cyan-300 border-cyan-500/40 backdrop-blur-sm';
                            }

                            return (
                              <span
                                key={cond}
                                className={`text-[10px] font-mono px-2 py-0.5 rounded border shadow-sm ${badgeStyle}`}
                              >
                                {cond}
                              </span>
                            );
                          })}
                        </div>
                      </div>

                      {/* Content Body */}
                      <div className="p-4 space-y-3">
                        {/* Model Title & Chassis/Year details */}
                        <div>
                          <h3
                            id={`title-${item.id}`}
                            className="text-sm sm:text-base font-semibold text-slate-100 leading-snug group-hover:text-amber-400 transition-colors line-clamp-2"
                            title={item.model}
                          >
                            {item.model}
                          </h3>
                          <p className="text-xs text-slate-400 mt-1 line-clamp-1">
                            Year {item.year} • {item.chassis}
                          </p>
                        </div>

                        {/* Location Tag & Closing Timeline */}
                        <div className="flex items-center justify-between text-xs text-slate-400 pt-1 border-t border-slate-800">
                          <span className="font-mono text-slate-300">{item.location}</span>
                          <span className="flex items-center gap-1 text-amber-400/90 font-mono text-[11px]">
                            <Clock className="w-3 h-3" />
                            {item.closes}
                          </span>
                        </div>

                        {/* Price Display in bold monospace */}
                        <div className="flex items-baseline justify-between pt-0.5">
                          <div>
                            <span className="text-[10px] text-slate-400 uppercase tracking-wide block font-mono">
                              {item.listingType === 'Buy Now' ? 'Buy Now' : 'Current Bid / Reserve'}
                            </span>
                            <span className="text-xl font-bold font-mono text-amber-500">
                              ${item.priceNZD.toLocaleString()} NZD
                            </span>
                          </div>

                          {item.benchmarkPriceNZD && (
                            <div className="text-right">
                              <span className="text-[10px] text-slate-500 uppercase block font-mono">
                                Market Ref
                              </span>
                              <span className="text-xs font-mono text-slate-400 line-through">
                                ${item.benchmarkPriceNZD} NZD
                              </span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* 3 Action Buttons */}
                    <div className="p-4 pt-0 space-y-1.5">
                      <div className="grid grid-cols-2 gap-2">
                        {/* 1. View Deal ↗ */}
                        <button
                          id={`view-deal-btn-${item.id}`}
                          type="button"
                          onClick={() => window.open(item.listingUrl, '_blank', 'noopener,noreferrer')}
                          className="h-8 px-2.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs flex items-center justify-center gap-1 transition-colors shadow-sm"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          View Deal ↗
                        </button>

                        {/* 2. Specs & Reviews 🔍 */}
                        <button
                          id={`specs-review-btn-${item.id}`}
                          type="button"
                          onClick={() => handleOpenReviewModal(item)}
                          className="h-8 px-2.5 rounded-lg border border-slate-700 bg-slate-900 hover:border-amber-500 hover:text-amber-400 text-slate-200 text-xs flex items-center justify-center gap-1 transition-colors"
                        >
                          <Sliders className="w-3.5 h-3.5 text-amber-500" />
                          Specs & Reviews 🔍
                        </button>
                      </div>

                      {/* 3. Flip Margin Calculator 💰 */}
                      <button
                        id={`flip-calc-btn-${item.id}`}
                        type="button"
                        onClick={() => handleOpenMarginModal(item)}
                        className="w-full h-7 rounded-lg border border-slate-800 bg-slate-900/60 hover:bg-slate-800/80 hover:border-amber-500/40 text-slate-300 hover:text-amber-300 text-xs flex items-center justify-center gap-1.5 transition-colors font-medium"
                      >
                        <Calculator className="w-3.5 h-3.5 text-amber-500" />
                        Flip Margin Calculator 💰
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      {/* 4. INTERACTIVE MODALS & DRAWERS */}

      {/* A. Specs & Review Search Modal */}
      {activeModal.type === 'review' && activeModal.item && (
        <div
          id="specs-review-modal-backdrop"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in-50 duration-200"
          onClick={handleCloseModal}
        >
          <div
            id="specs-review-modal-content"
            className="relative w-full max-w-2xl rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl text-slate-100 max-h-[90vh] overflow-y-auto space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-slate-800 pb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-xs font-mono font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 border border-amber-500/40">
                    {activeModal.item.brand}
                  </span>
                  <span className="text-xs font-medium text-slate-400">
                    {activeModal.item.category}
                  </span>
                </div>
                <h3 className="text-lg sm:text-xl font-bold text-slate-100">
                  {activeModal.item.model}
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Production Era: {activeModal.item.year} • {activeModal.item.location}
                </p>
              </div>

              <button
                id="close-specs-modal-btn"
                type="button"
                onClick={handleCloseModal}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Description & Chassis */}
            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block">
                Archival & Inspection Notes
              </span>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed bg-slate-950/60 p-3.5 rounded-xl border border-slate-800">
                {activeModal.item.description}
              </p>
            </div>

            {/* Technical Specifications Table */}
            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block">
                Technical Specifications
              </span>
              <div className="rounded-xl border border-slate-800 bg-slate-950/40 divide-y divide-slate-800 text-xs">
                {Object.entries(activeModal.item.specs).map(([specKey, specVal]) => (
                  <div key={specKey} className="flex justify-between px-3 py-2">
                    <span className="text-slate-400 font-medium">{specKey}</span>
                    <span className="font-mono text-slate-200 text-right max-w-[60%]">{specVal}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Pricing Summary */}
            <div className="flex items-center justify-between p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30">
              <div>
                <span className="text-xs text-slate-400 block">Asking Valuation</span>
                <span className="text-lg font-mono font-bold text-amber-500">
                  ${activeModal.item.priceNZD.toLocaleString()} NZD
                </span>
              </div>
              {activeModal.item.benchmarkPriceNZD && (
                <div className="text-right">
                  <span className="text-xs text-slate-400 block">Typical Market Reference</span>
                  <span className="text-sm font-mono text-slate-300">
                    ${activeModal.item.benchmarkPriceNZD.toLocaleString()} NZD
                  </span>
                </div>
              )}
            </div>

            {/* Prominent CTA: Search What Hi-Fi & Google Reviews ➔ */}
            <div className="pt-2 border-t border-slate-800 flex flex-col sm:flex-row gap-3">
              <a
                id="search-what-hifi-cta"
                href={`https://www.google.com/search?q=${encodeURIComponent(
                  `${activeModal.item.brand} ${activeModal.item.model} review what hifi`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 h-11 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-colors shadow-lg shadow-amber-950/50"
              >
                <span>Search What Hi-Fi & Google Reviews ➔</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <button
                type="button"
                onClick={() => {
                  const item = activeModal.item!;
                  handleCloseModal();
                  handleOpenMarginModal(item);
                }}
                className="h-11 px-4 rounded-xl border border-slate-700 bg-slate-800 hover:bg-slate-750 text-slate-200 text-xs sm:text-sm font-medium flex items-center justify-center gap-1.5 transition-colors"
              >
                <Calculator className="w-4 h-4 text-amber-500" />
                Open Margin Calc
              </button>
            </div>
          </div>
        </div>
      )}

      {/* B. Flipping Profit Margin Calculator Drawer/Modal */}
      {activeModal.type === 'margin' && activeModal.item && (
        <div
          id="margin-calculator-modal-backdrop"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in-50 duration-200"
          onClick={handleCloseModal}
        >
          <div
            id="margin-calculator-content"
            className="relative w-full max-w-lg rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-2xl text-slate-100 space-y-5"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Drawer Header */}
            <div className="flex items-start justify-between border-b border-slate-800 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="p-2 rounded-lg bg-amber-500/20 text-amber-500 border border-amber-500/40">
                  <Calculator className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-100">
                    Flipping Profit Margin Calculator
                  </h3>
                  <p className="text-xs text-slate-400">
                    {activeModal.item.brand} • {activeModal.item.model}
                  </p>
                </div>
              </div>

              <button
                id="close-margin-modal-btn"
                type="button"
                onClick={handleCloseModal}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Interactive Form Inputs */}
            <div className="space-y-4">
              {/* 1. Buy Price ($ NZD) */}
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 block mb-1">
                  1. Buy Price ($ NZD - Auto-Filled from Card)
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-xs text-slate-500 font-mono">$</span>
                  <input
                    id="calc-buy-price-input"
                    type="number"
                    min={0}
                    step={10}
                    value={buyPriceInput}
                    onChange={(e) => setBuyPriceInput(Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-full h-10 pl-8 pr-12 rounded-xl border border-slate-800 bg-slate-950 text-sm font-mono text-slate-100 focus:outline-none focus:border-amber-500"
                  />
                  <span className="absolute right-3 top-2.5 text-xs text-slate-500 font-mono">NZD</span>
                </div>
              </div>

              {/* 2. Estimated Refurbishment / Recapping Cost ($ NZD) */}
              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    2. Estimated Refurb / Recapping Parts ($ NZD)
                  </label>
                  <span className="text-[11px] text-amber-400 font-mono">Presets:</span>
                </div>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-xs text-slate-500 font-mono">$</span>
                  <input
                    id="calc-refurb-cost-input"
                    type="number"
                    min={0}
                    step={10}
                    value={refurbCostInput}
                    onChange={(e) => setRefurbCostInput(Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-full h-10 pl-8 pr-12 rounded-xl border border-slate-800 bg-slate-950 text-sm font-mono text-slate-100 focus:outline-none focus:border-amber-500"
                  />
                  <span className="absolute right-3 top-2.5 text-xs text-slate-500 font-mono">NZD</span>
                </div>

                {/* Quick Refurb Presets */}
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {[
                    { label: 'Belt & Stylus (+$75)', cost: 75 },
                    { label: 'Capacitor Kit (+$120)', cost: 120 },
                    { label: 'Full Overhaul (+$240)', cost: 240 },
                  ].map((p) => (
                    <button
                      key={p.label}
                      type="button"
                      onClick={() => setRefurbCostInput(p.cost)}
                      className="text-[11px] font-mono px-2 py-0.5 rounded-md border border-slate-800 bg-slate-900 text-slate-400 hover:text-amber-400 hover:border-amber-500/40"
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 3. Target Resale Value ($ NZD) */}
              <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-400 block mb-1">
                  3. Target Resale Value ($ NZD)
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-xs text-slate-500 font-mono">$</span>
                  <input
                    id="calc-target-resale-input"
                    type="number"
                    min={0}
                    step={25}
                    value={targetResaleInput}
                    onChange={(e) => setTargetResaleInput(Math.max(0, parseInt(e.target.value) || 0))}
                    className="w-full h-10 pl-8 pr-12 rounded-xl border border-slate-800 bg-slate-950 text-sm font-mono text-slate-100 focus:outline-none focus:border-amber-500"
                  />
                  <span className="absolute right-3 top-2.5 text-xs text-slate-500 font-mono">NZD</span>
                </div>
              </div>
            </div>

            {/* Live Calculation Readout */}
            <div className="rounded-xl border border-amber-500/40 bg-slate-950 p-4 space-y-3">
              <div className="flex justify-between items-center text-xs text-slate-400">
                <span>Total Capital Committed (Buy + Refurb):</span>
                <span className="font-mono text-slate-200 font-semibold">
                  ${totalInvestment.toLocaleString()} NZD
                </span>
              </div>

              <div className="pt-2 border-t border-slate-800 flex justify-between items-center">
                <div>
                  <span className="text-xs text-slate-400 block">Projected Net Profit Margin</span>
                  <span
                    className={`text-xl font-mono font-bold ${
                      projectedNetProfit >= 0 ? 'text-emerald-400' : 'text-rose-400'
                    }`}
                  >
                    {projectedNetProfit >= 0 ? '+' : ''}${projectedNetProfit.toLocaleString()} NZD
                  </span>
                </div>

                <div className="text-right">
                  <span className="text-xs text-slate-400 block">Projected Return (ROI)</span>
                  <span
                    className={`text-xl font-mono font-bold ${
                      parseFloat(projectedRoi) >= 0 ? 'text-amber-500' : 'text-rose-400'
                    }`}
                  >
                    {projectedRoi}%
                  </span>
                </div>
              </div>
            </div>

            {/* Drawer Footer Actions */}
            <div className="flex justify-end gap-2 pt-2 border-t border-slate-800">
              <button
                type="button"
                onClick={handleCloseModal}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs"
              >
                Close Calculator
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default BritishHiFiVault;
