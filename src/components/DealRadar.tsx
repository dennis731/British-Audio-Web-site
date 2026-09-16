import * as React from 'react';
import { Sparkles, Flame, ArrowRight, ShieldCheck, Clock, ExternalLink, SlidersHorizontal } from 'lucide-react';
import { Listing, Currency } from '@/src/types';
import { Badge } from '@/src/components/ui/badge';
import { Button } from '@/src/components/ui/button';
import { formatPrice, getDealEvaluation } from '@/src/lib/utils';

interface DealRadarProps {
  listings: Listing[];
  currency: Currency;
  onSelectListing: (listing: Listing) => void;
  onViewAllDealsClick: () => void;
  isFilterActive: boolean;
}

export function DealRadar({
  listings,
  currency,
  onSelectListing,
  onViewAllDealsClick,
  isFilterActive,
}: DealRadarProps) {
  // Standout Deals: items under $1,000 NZD with Serviced or Mint flags
  const standoutDeals = React.useMemo(() => {
    return listings
      .filter((item) => {
        const isUnder1000 = item.price_nzd <= 1000;
        const hasGoodCondition =
          item.condition_flags.includes('Serviced') ||
          item.condition_flags.includes('Mint') ||
          item.condition_flags.includes('Recapped');
        return isUnder1000 && hasGoodCondition;
      })
      .sort((a, b) => {
        // Sort by biggest discount if benchmark available, otherwise lowest price
        const discA = a.benchmark_price_nzd ? (a.benchmark_price_nzd - a.price_nzd) : 0;
        const discB = b.benchmark_price_nzd ? (b.benchmark_price_nzd - b.price_nzd) : 0;
        return discB - discA;
      });
  }, [listings]);

  if (standoutDeals.length === 0) return null;

  return (
    <section aria-label="Bargain and Deal Radar" className="w-full mb-6">
      <div className="rounded-2xl border border-amber-500/30 bg-gradient-to-r from-amber-950/40 via-slate-900 to-slate-950 p-4 sm:p-5 shadow-lg shadow-black/40 relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute -right-16 -top-16 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4 relative z-10">
          <div className="flex items-center gap-2.5">
            <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-amber-500/20 border border-amber-500/40 text-amber-400 shadow-sm shadow-amber-950">
              <Flame className="w-4 h-4 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-sm sm:text-base font-bold text-white tracking-wide flex items-center gap-2">
                  Bargain & Deal Radar
                  <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                </h2>
                <Badge variant="amber" className="text-[10px] uppercase font-mono tracking-wider font-bold">
                  Under $1,000 NZD • Serviced / Mint
                </Badge>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Curated pre-inspected British audio bargains priced below market benchmark with verified condition.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onViewAllDealsClick}
            className={`text-xs font-medium flex items-center gap-1 transition-colors self-start sm:self-center px-3 py-1.5 rounded-lg border ${
              isFilterActive
                ? 'bg-amber-500 text-slate-950 font-semibold border-amber-400'
                : 'text-amber-400 hover:text-amber-300 border-amber-500/30 hover:bg-amber-500/10'
            }`}
          >
            <span>{isFilterActive ? 'Clear Deal Filter' : `Filter to ${standoutDeals.length} Radar Deals`}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Standout Deals Horizontal Scroller / Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 relative z-10">
          {standoutDeals.slice(0, 4).map((item) => {
            const dealEval = getDealEvaluation(item);
            return (
              <div
                key={item.source_id}
                onClick={() => onSelectListing(item)}
                className="group relative rounded-xl border border-slate-800/80 bg-slate-900/80 hover:bg-slate-850 hover:border-amber-500/40 transition-all duration-200 p-3 flex flex-col justify-between cursor-pointer hover:shadow-md hover:shadow-black/60"
              >
                <div>
                  <div className="relative h-28 w-full rounded-lg overflow-hidden mb-2.5 bg-slate-950">
                    <img
                      src={item.cover_image}
                      alt={item.model}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src =
                          'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=600&q=80';
                      }}
                    />
                    <div className="absolute top-1.5 left-1.5">
                      <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-slate-950/80 text-amber-300 border border-amber-500/30 backdrop-blur-sm">
                        {item.brand}
                      </span>
                    </div>
                    {dealEval.discountPercent > 0 && (
                      <div className="absolute bottom-1.5 right-1.5">
                        <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-emerald-500/90 text-slate-950 shadow">
                          -{dealEval.discountPercent}%
                        </span>
                      </div>
                    )}
                  </div>

                  <h3 className="text-xs font-semibold text-white line-clamp-1 group-hover:text-amber-300 transition-colors">
                    {item.model}
                  </h3>
                  <div className="flex items-center gap-1.5 mt-1 text-[11px] text-slate-400">
                    <span>{item.category}</span>
                    <span>•</span>
                    <span className="flex items-center gap-0.5 text-slate-400">
                      <Clock className="w-3 h-3 text-amber-400/80" />
                      {item.closes}
                    </span>
                  </div>
                </div>

                <div className="mt-2.5 pt-2 border-t border-slate-800/80 flex items-center justify-between">
                  <div>
                    <span className="text-sm font-bold font-mono text-amber-400">
                      {formatPrice(item.price_nzd, currency)}
                    </span>
                    {item.benchmark_price_nzd && (
                      <span className="text-[10px] font-mono text-slate-500 line-through ml-1.5">
                        {formatPrice(item.benchmark_price_nzd, currency)}
                      </span>
                    )}
                  </div>
                  <span className="text-[11px] text-slate-400 group-hover:text-white flex items-center gap-0.5">
                    Inspect
                    <ArrowRight className="w-3 h-3 ml-0.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
