import * as React from 'react';
import {
  Filter,
  RotateCcw,
  Search,
  Check,
  ChevronDown,
  ChevronUp,
  Wrench,
  Sparkles,
  ShieldCheck,
  Flame,
  Volume2,
  X,
} from 'lucide-react';
import { Category, ConditionFlag, FilterState, Currency } from '@/src/types';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { Badge } from '@/src/components/ui/badge';
import { formatPrice } from '@/src/lib/utils';

export const CORE_BRANDS = [
  'Rega',
  'Naim Audio',
  'Linn Products',
  'Quad',
  'KEF',
  'PMC',
  'Sugden Audio',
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
  'SME',
  'Tannoy',
  'Leak',
];

export const CATEGORIES: Category[] = [
  'Turntable',
  'Integrated Amplifier',
  'Pre-Amplifier',
  'Power Amplifier',
  'Bookshelf Speakers',
  'Floorstanding Speakers',
  'Digital / Source',
  'Component',
];

interface SidebarFilterProps {
  filters: FilterState;
  selectedBrands: string[];
  onChangeSelectedBrands: (brands: string[]) => void;
  onFilterChange: (updates: Partial<FilterState>) => void;
  onResetFilters: () => void;
  brandCounts: Record<string, number>;
  categoryCounts: Record<string, number>;
  currency: Currency;
  isOpenMobile?: boolean;
  onCloseMobile?: () => void;
  totalFilteredCount: number;
}

const PRICE_BUCKETS = [
  { label: 'All Prices', min: 0, max: 10000 },
  { label: 'Under $500', min: 0, max: 500 },
  { label: '$500 – $1,500', min: 500, max: 1500 },
  { label: '$1,500 – $3,000', min: 1500, max: 3000 },
  { label: '$3,000+', min: 3000, max: 10000 },
];

export function SidebarFilter({
  filters,
  selectedBrands,
  onChangeSelectedBrands,
  onFilterChange,
  onResetFilters,
  brandCounts,
  categoryCounts,
  currency,
  isOpenMobile = false,
  onCloseMobile,
  totalFilteredCount,
}: SidebarFilterProps) {
  const [brandSearch, setBrandSearch] = React.useState('');
  const [isBrandsExpanded, setIsBrandsExpanded] = React.useState(true);
  const [isCategoryExpanded, setIsCategoryExpanded] = React.useState(true);

  // Filtered list of brands matching search
  const filteredBrands = React.useMemo(() => {
    if (!brandSearch.trim()) return CORE_BRANDS;
    return CORE_BRANDS.filter((b) =>
      b.toLowerCase().includes(brandSearch.toLowerCase().trim())
    );
  }, [brandSearch]);

  const toggleBrand = (brand: string) => {
    if (selectedBrands.includes(brand)) {
      onChangeSelectedBrands(selectedBrands.filter((b) => b !== brand));
    } else {
      onChangeSelectedBrands([...selectedBrands, brand]);
    }
  };

  const selectAllBrands = () => {
    onChangeSelectedBrands([...CORE_BRANDS]);
  };

  const clearBrands = () => {
    onChangeSelectedBrands([]);
  };

  const toggleConditionFlag = (flag: ConditionFlag) => {
    const current = filters.conditionFlags;
    if (current.includes(flag)) {
      onFilterChange({ conditionFlags: current.filter((f) => f !== flag) });
    } else {
      onFilterChange({ conditionFlags: [...current, flag] });
    }
  };

  // Quick preset toggles
  const isRefurbServicedActive =
    filters.conditionFlags.includes('Serviced') && filters.conditionFlags.includes('Recapped');
  const isNeedsRepairActive =
    filters.conditionFlags.length === 1 && filters.conditionFlags.includes('Needs Repair/Parts');

  const toggleRefurbPreset = () => {
    if (isRefurbServicedActive) {
      onFilterChange({
        conditionFlags: filters.conditionFlags.filter(
          (f) => f !== 'Serviced' && f !== 'Recapped'
        ),
      });
    } else {
      const merged = Array.from(
        new Set([...filters.conditionFlags, 'Serviced' as ConditionFlag, 'Recapped' as ConditionFlag])
      );
      onFilterChange({ conditionFlags: merged });
    }
  };

  const toggleNeedsRepairPreset = () => {
    if (isNeedsRepairActive) {
      onFilterChange({ conditionFlags: [] });
    } else {
      onFilterChange({ conditionFlags: ['Needs Repair/Parts'] });
    }
  };

  const content = (
    <div className="space-y-6 text-slate-200">
      {/* Header of Sidebar */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <div className="flex items-center gap-2">
          <Filter className="w-4 h-4 text-amber-400" />
          <span className="text-sm font-bold uppercase tracking-wider text-white">
            Curated Filters
          </span>
        </div>
        <button
          type="button"
          onClick={onResetFilters}
          className="text-xs text-slate-400 hover:text-amber-400 flex items-center gap-1 transition-colors"
          title="Reset all filters"
        >
          <RotateCcw className="w-3 h-3" />
          Reset
        </button>
      </div>

      {/* Quick Condition Spotlight / Refurb Toggles */}
      <div className="space-y-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block">
          Equipment Condition Focus
        </span>
        <div className="grid grid-cols-1 gap-1.5">
          <button
            type="button"
            onClick={toggleRefurbPreset}
            className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium border flex items-center justify-between transition-all ${
              isRefurbServicedActive
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/50 shadow-sm'
                : 'bg-slate-900/80 text-slate-300 border-slate-800 hover:border-slate-700'
            }`}
          >
            <span className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Refurbished / Serviced Gear
            </span>
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800/80 text-slate-300">
              Recapped / Verified
            </span>
          </button>

          <button
            type="button"
            onClick={toggleNeedsRepairPreset}
            className={`w-full text-left px-3 py-2 rounded-lg text-xs font-medium border flex items-center justify-between transition-all ${
              isNeedsRepairActive
                ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 shadow-sm'
                : 'bg-slate-900/80 text-slate-300 border-slate-800 hover:border-slate-700'
            }`}
          >
            <span className="flex items-center gap-2">
              <Wrench className="w-4 h-4 text-amber-400" />
              Needs Repair / Project Units
            </span>
            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800/80 text-amber-400">
              High Flipper ROI
            </span>
          </button>
        </div>

        {/* Individual condition tag chips */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {(['Serviced', 'Recapped', 'Mint', 'Original Box', 'Needs Repair/Parts'] as ConditionFlag[]).map(
            (flag) => {
              const active = filters.conditionFlags.includes(flag);
              return (
                <button
                  key={flag}
                  type="button"
                  onClick={() => toggleConditionFlag(flag)}
                  className={`text-[11px] px-2.5 py-1 rounded-md border transition-all ${
                    active
                      ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 font-semibold'
                      : 'bg-slate-900/60 text-slate-400 border-slate-800 hover:text-slate-200'
                  }`}
                >
                  {flag}
                </button>
              );
            }
          )}
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
            Audio Category
          </span>
          <button
            type="button"
            onClick={() => onFilterChange({ category: 'All' })}
            className={`text-[11px] font-medium transition-colors ${
              filters.category === 'All' ? 'text-amber-400' : 'text-slate-500 hover:text-slate-300'
            }`}
          >
            View All
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => onFilterChange({ category: 'All' })}
            className={`text-xs px-2.5 py-1 rounded-lg border transition-all ${
              filters.category === 'All'
                ? 'bg-amber-500 text-slate-950 font-semibold border-amber-400 shadow-sm'
                : 'bg-slate-900/90 text-slate-300 border-slate-800 hover:border-slate-700'
            }`}
          >
            All Categories
          </button>

          {CATEGORIES.map((cat) => {
            const isSelected = filters.category === cat;
            const count = categoryCounts[cat] || 0;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onFilterChange({ category: cat })}
                className={`text-xs px-2.5 py-1 rounded-lg border flex items-center gap-1.5 transition-all ${
                  isSelected
                    ? 'bg-amber-500 text-slate-950 font-semibold border-amber-400 shadow-sm'
                    : 'bg-slate-900/90 text-slate-300 border-slate-800 hover:border-slate-700'
                }`}
              >
                <span>{cat}</span>
                {count > 0 && (
                  <span
                    className={`text-[10px] font-mono px-1 rounded ${
                      isSelected ? 'bg-slate-900 text-amber-300' : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {count}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Price Range Filter */}
      <div className="space-y-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block">
          Price Range ({currency})
        </span>

        {/* Quick Bucket Buttons */}
        <div className="grid grid-cols-2 gap-1.5">
          {PRICE_BUCKETS.map((bucket) => {
            const isSelected =
              filters.minPrice === bucket.min && filters.maxPrice === bucket.max;
            return (
              <button
                key={bucket.label}
                type="button"
                onClick={() =>
                  onFilterChange({ minPrice: bucket.min, maxPrice: bucket.max })
                }
                className={`text-xs py-1.5 px-2 rounded-lg border text-center transition-all ${
                  isSelected
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 font-semibold'
                    : 'bg-slate-900/80 text-slate-300 border-slate-800 hover:border-slate-700'
                }`}
              >
                {bucket.label}
              </button>
            );
          })}
        </div>

        {/* Custom Min / Max Inputs */}
        <div className="grid grid-cols-2 gap-2 pt-1">
          <div>
            <label className="text-[10px] text-slate-500 uppercase font-mono">Min ({currency})</label>
            <div className="relative mt-0.5">
              <span className="absolute left-2.5 top-2 text-xs text-slate-500 font-mono">$</span>
              <Input
                type="number"
                min={0}
                max={10000}
                step={50}
                value={filters.minPrice}
                onChange={(e) =>
                  onFilterChange({ minPrice: Math.max(0, parseInt(e.target.value) || 0) })
                }
                className="h-8 pl-6 text-xs font-mono"
              />
            </div>
          </div>

          <div>
            <label className="text-[10px] text-slate-500 uppercase font-mono">Max ({currency})</label>
            <div className="relative mt-0.5">
              <span className="absolute left-2.5 top-2 text-xs text-slate-500 font-mono">$</span>
              <Input
                type="number"
                min={0}
                max={10000}
                step={100}
                value={filters.maxPrice}
                onChange={(e) =>
                  onFilterChange({ maxPrice: Math.max(0, parseInt(e.target.value) || 10000) })
                }
                className="h-8 pl-6 text-xs font-mono"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Brand Checkbox Multi-Select (21 Core British Brands) */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
              British Brands ({selectedBrands.length ? `${selectedBrands.length} selected` : 'All'})
            </span>
          </div>
          <div className="flex items-center gap-2 text-[11px]">
            <button
              type="button"
              onClick={selectAllBrands}
              className="text-amber-400 hover:underline"
            >
              All
            </button>
            <span className="text-slate-600">•</span>
            <button
              type="button"
              onClick={clearBrands}
              className="text-slate-400 hover:underline"
            >
              Clear
            </button>
          </div>
        </div>

        {/* Brand search filter */}
        <div className="relative">
          <Search className="w-3.5 h-3.5 absolute left-2.5 top-2.5 text-slate-500" />
          <Input
            value={brandSearch}
            onChange={(e) => setBrandSearch(e.target.value)}
            placeholder="Search British marques..."
            className="h-8 pl-8 text-xs bg-slate-900/60"
          />
        </div>

        {/* Scrollable multi-select list */}
        <div className="max-h-56 overflow-y-auto space-y-1 pr-1 border border-slate-800/80 rounded-xl bg-slate-900/40 p-2">
          {filteredBrands.map((brand) => {
            const isSelected = selectedBrands.includes(brand);
            const count = brandCounts[brand] || 0;
            return (
              <label
                key={brand}
                className="flex items-center justify-between px-2 py-1.5 rounded-lg hover:bg-slate-800/60 cursor-pointer text-xs group transition-colors select-none"
              >
                <div className="flex items-center gap-2">
                  <div
                    className={`w-4 h-4 rounded border flex items-center justify-center transition-colors ${
                      isSelected
                        ? 'bg-amber-500 border-amber-500 text-slate-950'
                        : 'border-slate-700 bg-slate-900 group-hover:border-slate-500'
                    }`}
                  >
                    {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                  </div>
                  <span
                    className={
                      isSelected
                        ? 'text-white font-medium'
                        : count > 0
                        ? 'text-slate-300'
                        : 'text-slate-500'
                    }
                  >
                    {brand}
                  </span>
                </div>
                {count > 0 && (
                  <span className="text-[10px] font-mono text-slate-400 bg-slate-800 px-1.5 py-0.5 rounded">
                    {count}
                  </span>
                )}
              </label>
            );
          })}
        </div>
      </div>

      {/* Listing Type Filter */}
      <div className="space-y-2">
        <span className="text-xs font-semibold uppercase tracking-wider text-slate-400 block">
          Listing Format
        </span>
        <div className="grid grid-cols-2 gap-1.5">
          {['All', 'Buy Now', 'Reserve Met', 'No Reserve'].map((type) => {
            const isSelected = filters.listingType === type;
            return (
              <button
                key={type}
                type="button"
                onClick={() => onFilterChange({ listingType: type })}
                className={`text-xs py-1.5 px-2 rounded-lg border text-center transition-all ${
                  isSelected
                    ? 'bg-amber-500 text-slate-950 font-semibold border-amber-400'
                    : 'bg-slate-900/80 text-slate-300 border-slate-800 hover:border-slate-700'
                }`}
              >
                {type}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-72 shrink-0">
        <div className="sticky top-20 rounded-2xl border border-slate-800/90 bg-[#12161f] p-5 shadow-xl shadow-black/50">
          {content}
        </div>
      </aside>

      {/* Mobile Drawer */}
      {isOpenMobile && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-sm transition-opacity"
            onClick={onCloseMobile}
          />
          <div className="relative ml-auto h-full w-full max-w-xs bg-[#12161f] p-5 shadow-2xl overflow-y-auto border-l border-slate-800">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800">
              <span className="text-sm font-bold text-white uppercase tracking-wider">
                Filters ({totalFilteredCount} matching)
              </span>
              <button
                type="button"
                onClick={onCloseMobile}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            {content}
            <div className="mt-6 pt-4 border-t border-slate-800">
              <Button
                variant="amber"
                className="w-full font-bold"
                onClick={onCloseMobile}
              >
                Apply Filters ({totalFilteredCount})
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
