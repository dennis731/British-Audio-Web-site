import * as React from 'react';
import { ExternalLink, Sliders, Clock, User, ShieldCheck, Wrench, Bookmark, Calculator, Flame } from 'lucide-react';
import { Listing, Currency } from '@/src/types';
import { Badge } from '@/src/components/ui/badge';
import { Button } from '@/src/components/ui/button';
import { formatPrice, getDealEvaluation } from '@/src/lib/utils';

export interface ListingCardProps {
  key?: React.Key;
  listing: Listing;
  currency: Currency;
  onOpenSpecs: (listing: Listing) => void;
  onOpenFlipCalc: (listing?: Listing) => void;
  isBookmarked?: boolean;
  onToggleBookmark?: (sourceId: string) => void;
}

export function ListingCard({
  listing,
  currency,
  onOpenSpecs,
  onOpenFlipCalc,
  isBookmarked = false,
  onToggleBookmark,
}: ListingCardProps) {
  const dealEval = getDealEvaluation(listing);

  // Condition badges variant mapping
  const hasServiced = listing.condition_flags.some((f) => f === 'Serviced' || f === 'Recapped');
  const hasNeedsRepair = listing.condition_flags.includes('Needs Repair/Parts');
  const isMint = listing.condition_flags.includes('Mint');

  return (
    <article
      id={`listing-card-${listing.source_id}`}
      aria-labelledby={`listing-title-${listing.source_id}`}
      className="group relative flex flex-col justify-between rounded-xl border border-slate-800/90 bg-[#141923] text-slate-100 shadow-md shadow-black/40 hover:border-amber-500/40 hover:shadow-xl hover:shadow-black/70 transition-all duration-300 overflow-hidden"
    >
      {/* Top Image Container with Subtle Hover Zoom */}
      <div>
        <div className="relative h-48 w-full overflow-hidden bg-slate-950">
          <img
            src={listing.cover_image}
            alt={`${listing.brand} ${listing.model}`}
            className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
            loading="lazy"
            onError={(e) => {
              (e.target as HTMLImageElement).src =
                'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=800&q=80';
            }}
          />

          {/* Top Overlay Badges */}
          <div className="absolute top-2.5 left-2.5 flex flex-wrap gap-1.5 z-10">
            <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-md bg-slate-950/90 text-amber-300 border border-amber-500/40 backdrop-blur-sm shadow">
              {listing.brand}
            </span>
            <span className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-slate-900/90 text-slate-300 border border-white/10 backdrop-blur-sm">
              {listing.category}
            </span>
          </div>

          {/* Bookmark & Listing Type pill */}
          <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5 z-10">
            <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded-md bg-slate-950/80 text-slate-200 border border-white/10 backdrop-blur-sm">
              {listing.listing_type}
            </span>
            {onToggleBookmark && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleBookmark(listing.source_id);
                }}
                title={isBookmarked ? 'Remove bookmark' : 'Bookmark listing'}
                aria-label={isBookmarked ? 'Remove bookmark' : 'Bookmark listing'}
                className={`p-1.5 rounded-md backdrop-blur-sm border transition-colors ${
                  isBookmarked
                    ? 'bg-amber-500/90 text-slate-950 border-amber-400'
                    : 'bg-slate-950/70 text-slate-300 border-white/10 hover:text-amber-400'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" fill={isBookmarked ? 'currentColor' : 'none'} />
              </button>
            )}
          </div>

          {/* Deal Ribbon / Evaluation Badge */}
          {dealEval.isDeal && (
            <div className="absolute bottom-2 left-2.5 z-10">
              <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-emerald-500/95 text-slate-950 flex items-center gap-1 shadow-md">
                <Flame className="w-3 h-3" />
                {dealEval.label}
              </span>
            </div>
          )}
        </div>

        {/* Content Body */}
        <div className="p-4 space-y-3">
          {/* Title & Model */}
          <div>
            <h3
              id={`listing-title-${listing.source_id}`}
              className="text-sm sm:text-base font-semibold text-white leading-snug group-hover:text-amber-300 transition-colors line-clamp-2"
              title={listing.model}
            >
              {listing.model}
            </h3>

            {/* Condition Flags Bar */}
            <div className="flex flex-wrap items-center gap-1.5 mt-2">
              {listing.condition_flags.map((flag) => {
                let badgeClass = 'bg-slate-800/80 text-slate-300 border-slate-700/60';
                if (flag === 'Serviced' || flag === 'Recapped') {
                  badgeClass = 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40';
                } else if (flag === 'Needs Repair/Parts') {
                  badgeClass = 'bg-amber-500/20 text-amber-300 border-amber-500/50';
                } else if (flag === 'Mint' || flag === 'Original Box') {
                  badgeClass = 'bg-cyan-500/15 text-cyan-300 border-cyan-500/40';
                }

                return (
                  <span
                    key={flag}
                    className={`inline-flex items-center gap-1 text-[10px] font-medium px-2 py-0.5 rounded border ${badgeClass}`}
                  >
                    <ShieldCheck className="w-3 h-3" />
                    {flag}
                  </span>
                );
              })}
            </div>
          </div>

          {/* Metadata Row: Seller & Countdown */}
          <div className="flex items-center justify-between text-xs text-slate-400 pt-1 border-t border-slate-800/70">
            <span className="flex items-center gap-1 truncate max-w-[55%]" title={`Seller: ${listing.seller}`}>
              <User className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              <span className="truncate">{listing.seller}</span>
            </span>

            <span className="flex items-center gap-1 text-amber-300/90 font-mono text-[11px] shrink-0">
              <Clock className="w-3.5 h-3.5" />
              {listing.closes}
            </span>
          </div>

          {/* Pricing Row */}
          <div className="flex items-baseline justify-between pt-1">
            <div>
              <span className="text-[10px] text-slate-400 uppercase tracking-wide block font-mono">
                {listing.listing_type === 'Buy Now' ? 'Buy Now Price' : 'Current Bid / Reserve'}
              </span>
              <div className="flex items-baseline gap-1.5">
                <span className="text-xl font-bold font-mono text-amber-400">
                  {formatPrice(listing.price_nzd, currency)}
                </span>
                <span className="text-[10px] font-mono text-slate-500 uppercase">{currency}</span>
              </div>
            </div>

            {listing.benchmark_price_nzd && (
              <div className="text-right">
                <span className="text-[10px] text-slate-500 uppercase block font-mono">Market Ref</span>
                <span className="text-xs font-mono text-slate-400 line-through">
                  {formatPrice(listing.benchmark_price_nzd, currency)}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Primary Actions Footer */}
      <div className="p-4 pt-0 grid grid-cols-2 gap-2">
        <Button
          id={`view-deal-btn-${listing.source_id}`}
          variant="amber"
          size="sm"
          className="text-xs w-full flex items-center justify-center gap-1"
          onClick={() => window.open(listing.url, '_blank', 'noopener,noreferrer')}
        >
          <ExternalLink className="w-3.5 h-3.5" />
          View Deal
        </Button>

        <Button
          id={`specs-review-btn-${listing.source_id}`}
          variant="outline"
          size="sm"
          className="text-xs w-full flex items-center justify-center gap-1 border-slate-700 hover:border-amber-500/50 hover:text-amber-300"
          onClick={() => onOpenSpecs(listing)}
        >
          <Sliders className="w-3.5 h-3.5 text-amber-400" />
          Specs & Reviews
        </Button>
      </div>
    </article>
  );
}
