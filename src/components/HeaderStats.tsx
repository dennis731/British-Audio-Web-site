import * as React from 'react';
import {
  Search,
  SlidersHorizontal,
  Calculator,
  BarChart3,
  Sparkles,
  Radio,
  Volume2,
  Disc,
  X,
  Layers,
  ArrowUpDown,
  Bookmark,
} from 'lucide-react';
import { Currency, SortOption } from '@/src/types';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { formatPrice } from '@/src/lib/utils';

interface HeaderStatsProps {
  totalListings: number;
  totalBrands: number;
  averagePriceNzd: number;
  refurbishedCount: number;
  searchTerm: string;
  onSearchChange: (value: string) => void;
  currency: Currency;
  onCurrencyChange: (currency: Currency) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  onOpenCalculator: () => void;
  currentView: 'gallery' | 'analytics';
  onViewChange: (view: 'gallery' | 'analytics') => void;
  onToggleMobileFilters: () => void;
  activeFilterCount: number;
  bookmarkedCount: number;
  isBookmarkedOnly: boolean;
  onToggleBookmarkedOnly: () => void;
}

export function HeaderStats({
  totalListings,
  totalBrands,
  averagePriceNzd,
  refurbishedCount,
  searchTerm,
  onSearchChange,
  currency,
  onCurrencyChange,
  sortBy,
  onSortChange,
  onOpenCalculator,
  currentView,
  onViewChange,
  onToggleMobileFilters,
  activeFilterCount,
  bookmarkedCount,
  isBookmarkedOnly,
  onToggleBookmarkedOnly,
}: HeaderStatsProps) {
  return (
    <header className="border-b border-slate-800/90 bg-[#0c1017]/95 backdrop-blur-md sticky top-0 z-40">
      {/* Top Gold Foil / Brass Ambient Line */}
      <div className="h-[2px] w-full bg-gradient-to-r from-amber-500/20 via-amber-400 to-amber-500/20" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 space-y-3.5">
        {/* Main Header Row */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          {/* Brand Logo & Tagline */}
          <div className="flex items-center justify-between">
            <div
              className="flex items-center gap-3 cursor-pointer group"
              onClick={() => onViewChange('gallery')}
            >
              {/* Stylized Vintage Audio Dial / Vacuum Tube Logo */}
              <div className="relative flex items-center justify-center w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 via-amber-600 to-yellow-700 text-slate-950 shadow-md shadow-amber-950/60 group-hover:scale-105 transition-transform duration-200">
                <Disc className="w-5 h-5 animate-spin-slow stroke-[2.2]" />
                <div className="absolute inset-0 rounded-xl border border-amber-300/40" />
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <span className="font-serif tracking-tight text-lg sm:text-xl font-bold text-white group-hover:text-amber-300 transition-colors">
                    British Hi-Fi Vault
                  </span>
                  <span className="text-[10px] font-mono font-semibold px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30 tracking-wider uppercase">
                    Archive
                  </span>
                </div>
                <p className="text-xs text-slate-400 hidden sm:block">
                  Curated Pre-Owned, Vintage & Refurbished UK Audio Marketplace
                </p>
              </div>
            </div>

            {/* Mobile Actions: Filter button */}
            <div className="flex items-center gap-2 md:hidden">
              <Button
                variant="outline"
                size="sm"
                onClick={onToggleMobileFilters}
                className="relative border-slate-700 text-xs"
              >
                <SlidersHorizontal className="w-3.5 h-3.5 mr-1 text-amber-400" />
                Filters
                {activeFilterCount > 0 && (
                  <span className="ml-1 px-1.5 py-0.2 rounded-full bg-amber-500 text-slate-950 font-bold text-[10px]">
                    {activeFilterCount}
                  </span>
                )}
              </Button>
            </div>
          </div>

          {/* Quick Stats Bar */}
          <div className="hidden lg:flex items-center gap-5 px-4 py-1.5 rounded-xl border border-slate-800 bg-slate-900/60 text-xs text-slate-300">
            <div className="flex items-center gap-2">
              <span className="text-slate-400">Live Listings:</span>
              <span className="font-mono font-bold text-amber-400">{totalListings}</span>
            </div>
            <span className="text-slate-700">•</span>
            <div className="flex items-center gap-2">
              <span className="text-slate-400">Marques Tracked:</span>
              <span className="font-mono font-bold text-slate-100">{totalBrands}</span>
            </div>
            <span className="text-slate-700">•</span>
            <div className="flex items-center gap-2">
              <span className="text-slate-400">Avg Deal Value:</span>
              <span className="font-mono font-bold text-emerald-400">
                {formatPrice(averagePriceNzd, currency)}
              </span>
            </div>
            <span className="text-slate-700">•</span>
            <div className="flex items-center gap-2">
              <span className="text-slate-400">Serviced/Recapped:</span>
              <span className="font-mono font-bold text-teal-300">{refurbishedCount}</span>
            </div>
          </div>

          {/* Tool Navigation & Currency Switcher */}
          <div className="flex items-center gap-2">
            {/* View Mode Switcher: Equipment vs Analytics */}
            <div className="inline-flex rounded-lg border border-slate-800 bg-slate-900/80 p-0.5 text-xs">
              <button
                type="button"
                id="view-mode-equipment-btn"
                onClick={() => onViewChange('gallery')}
                className={`px-3 py-1.5 rounded-md font-medium flex items-center gap-1.5 transition-colors ${
                  currentView === 'gallery'
                    ? 'bg-amber-500 text-slate-950 font-semibold shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Layers className="w-3.5 h-3.5" />
                Equipment
              </button>
              <button
                type="button"
                id="view-mode-analytics-btn"
                onClick={() => onViewChange('analytics')}
                className={`px-3 py-1.5 rounded-md font-medium flex items-center gap-1.5 transition-colors ${
                  currentView === 'analytics'
                    ? 'bg-amber-500 text-slate-950 font-semibold shadow-sm'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <BarChart3 className="w-3.5 h-3.5" />
                Market Analytics
              </button>
            </div>

            {/* Flipper Margin Calculator Button */}
            <Button
              variant="outline"
              size="sm"
              id="flipper-calculator-launch-btn"
              onClick={onOpenCalculator}
              className="text-xs border-amber-500/40 text-amber-300 hover:bg-amber-500/10 hover:border-amber-400 font-medium"
              title="Open Refurbishment & Flipping Margin Calculator"
            >
              <Calculator className="w-3.5 h-3.5 text-amber-400 mr-1" />
              Flip Calc
            </Button>

            {/* Currency Selector */}
            <div className="relative">
              <select
                id="currency-selector"
                aria-label="Select currency"
                value={currency}
                onChange={(e) => onCurrencyChange(e.target.value as Currency)}
                className="h-8 rounded-lg border border-slate-800 bg-slate-900/90 px-2 py-1 text-xs font-mono font-semibold text-amber-300 focus:outline-none focus:border-amber-500 cursor-pointer"
              >
                <option value="NZD">NZ$ (NZD)</option>
                <option value="GBP">£ (GBP)</option>
                <option value="AUD">A$ (AUD)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Secondary Bar: Instant Search & Sort Options */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-1 border-t border-slate-800/60">
          {/* Instant Search Bar */}
          <div className="relative w-full sm:max-w-md">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-500" />
            <Input
              id="hifi-search-input"
              value={searchTerm}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search Rega, Naim, Quad, Sondek LP12, tubes, speakers..."
              className="h-9 pl-9 pr-8 text-xs bg-slate-900/70 border-slate-800 focus:border-amber-500"
            />
            {searchTerm && (
              <button
                type="button"
                id="hifi-search-clear-btn"
                onClick={() => onSearchChange('')}
                className="absolute right-2.5 top-2.5 text-slate-500 hover:text-slate-200"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Sort & Bookmarks Row */}
          <div className="flex items-center justify-between sm:justify-end gap-2 w-full sm:w-auto text-xs">
            {/* Saved Bookmarks Toggle */}
            <button
              type="button"
              id="saved-bookmarks-toggle-btn"
              onClick={onToggleBookmarkedOnly}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs transition-colors ${
                isBookmarkedOnly
                  ? 'bg-amber-500 text-slate-950 font-semibold border-amber-400'
                  : 'bg-slate-900/70 text-slate-400 border-slate-800 hover:text-slate-200'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" fill={isBookmarkedOnly ? 'currentColor' : 'none'} />
              <span>Saved ({bookmarkedCount})</span>
            </button>

            {/* Sort Select */}
            <div className="flex items-center gap-1.5">
              <span className="text-slate-500 text-xs hidden md:inline">Sort:</span>
              <select
                id="equipment-sort-select"
                aria-label="Sort listings by"
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
                className="h-8 rounded-lg border border-slate-800 bg-slate-900/90 px-2.5 py-1 text-xs text-slate-200 focus:outline-none focus:border-amber-500 cursor-pointer"
              >
                <option value="deal_score">Highest Value Deals</option>
                <option value="price_asc">Price: Lowest First</option>
                <option value="price_desc">Price: Highest First</option>
                <option value="closes_soon">Ending Soonest</option>
                <option value="brand_asc">Brand (A–Z)</option>
              </select>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
