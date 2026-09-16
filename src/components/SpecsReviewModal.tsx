import * as React from 'react';
import { ExternalLink, Search, Calculator, ShieldCheck, Clock, User, Tag, Sparkles, Sliders } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/src/components/ui/dialog';
import { Badge } from '@/src/components/ui/badge';
import { Button } from '@/src/components/ui/button';
import { Listing, Currency } from '@/src/types';
import { formatPrice, getDealEvaluation } from '@/src/lib/utils';

interface SpecsReviewModalProps {
  listing: Listing | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  currency: Currency;
  onOpenFlipCalculator: (listing: Listing) => void;
}

export function SpecsReviewModal({
  listing,
  open,
  onOpenChange,
  currency,
  onOpenFlipCalculator,
}: SpecsReviewModalProps) {
  if (!listing) return null;

  const dealEval = getDealEvaluation(listing);
  const whatHiFiSearchUrl = `https://www.google.com/search?q=${encodeURIComponent(
    `${listing.brand} ${listing.model} review what hifi audiophile specs`
  )}`;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto" onClose={() => onOpenChange(false)}>
        <DialogHeader>
          <div className="flex flex-wrap items-center gap-2 mb-1.5">
            <span className="text-xs font-mono text-amber-400 font-semibold uppercase tracking-wider">
              {listing.brand} Archive Record
            </span>
            <span className="text-slate-600">•</span>
            <span className="text-xs font-mono text-slate-400">ID #{listing.source_id}</span>
            <span className="text-slate-600">•</span>
            <span className="text-xs text-slate-400 font-mono">Scraped {listing.date_scraped}</span>
          </div>
          <DialogTitle className="text-xl sm:text-2xl font-bold text-white leading-snug">
            {listing.model}
          </DialogTitle>
          <DialogDescription className="text-slate-400 flex items-center gap-2 pt-0.5">
            <span>Category: <strong className="text-slate-200">{listing.category}</strong></span>
            <span>•</span>
            <span>Seller: <strong className="text-slate-200">{listing.seller}</strong></span>
          </DialogDescription>
        </DialogHeader>

        {/* Top Media & Key Pricing Card */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 my-4">
          <div className="md:col-span-6 rounded-xl overflow-hidden border border-slate-800 bg-slate-900/80 relative group h-56 md:h-auto">
            <img
              src={listing.cover_image}
              alt={`${listing.brand} ${listing.model}`}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              onError={(e) => {
                // Fallback elegant audio placeholder
                (e.target as HTMLImageElement).src =
                  'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=1000&q=80';
              }}
            />
            <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
              <Badge variant="amber" className="bg-amber-500/90 text-slate-950 font-bold">
                {listing.listing_type}
              </Badge>
              {dealEval.isDeal && (
                <Badge variant="emerald" className="font-semibold shadow-sm">
                  {dealEval.label}
                </Badge>
              )}
            </div>
          </div>

          <div className="md:col-span-6 flex flex-col justify-between space-y-4">
            <div className="rounded-xl border border-slate-800 bg-slate-900/60 p-4 space-y-3">
              <div className="flex items-baseline justify-between">
                <span className="text-xs text-slate-400 uppercase tracking-wider font-medium">Asking Price</span>
                <span className="text-2xl sm:text-3xl font-bold font-mono text-amber-400">
                  {formatPrice(listing.price_nzd, currency)}
                </span>
              </div>

              {listing.benchmark_price_nzd && (
                <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-800/80">
                  <span className="text-slate-400">Historical Market Benchmark</span>
                  <span className="font-mono text-slate-300 font-medium">
                    {formatPrice(listing.benchmark_price_nzd, currency)}
                  </span>
                </div>
              )}

              <div className="flex items-center justify-between text-xs pt-1 border-t border-slate-800/80">
                <span className="text-slate-400">Listing Time Window</span>
                <span className="text-amber-300 font-medium flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  {listing.closes}
                </span>
              </div>
            </div>

            {/* Condition Flags */}
            <div className="space-y-1.5">
              <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider block">
                Condition & Provenance Verification
              </span>
              <div className="flex flex-wrap gap-1.5">
                {listing.condition_flags.map((flag) => {
                  let variant: 'emerald' | 'amber' | 'cyan' | 'secondary' = 'secondary';
                  if (flag === 'Serviced' || flag === 'Recapped') variant = 'emerald';
                  else if (flag === 'Needs Repair/Parts') variant = 'amber';
                  else if (flag === 'Mint' || flag === 'Original Box') variant = 'cyan';

                  return (
                    <Badge key={flag} variant={variant} className="py-1 px-3 text-xs">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      {flag}
                    </Badge>
                  );
                })}
              </div>
            </div>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2">
              <Button
                variant="amber"
                size="md"
                className="w-full flex items-center justify-center gap-1.5"
                onClick={() => window.open(listing.url, '_blank', 'noopener,noreferrer')}
              >
                <ExternalLink className="w-4 h-4" />
                View Original Listing
              </Button>

              <Button
                variant="outline"
                size="md"
                className="w-full flex items-center justify-center gap-1.5 text-amber-300 border-amber-500/40 hover:bg-amber-500/10"
                onClick={() => {
                  onOpenChange(false);
                  onOpenFlipCalculator(listing);
                }}
              >
                <Calculator className="w-4 h-4" />
                Flip Margin Calc
              </Button>
            </div>
          </div>
        </div>

        {/* Technical Specifications Sheet */}
        {listing.specs && Object.keys(listing.specs).length > 0 && (
          <div className="mt-4 rounded-xl border border-slate-800 bg-slate-900/40 p-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-3 flex items-center gap-1.5">
              <Sliders className="w-4 h-4" />
              Verified Engineering Specifications
            </h4>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs">
              {Object.entries(listing.specs).map(([key, val]) => (
                <div key={key} className="flex justify-between py-1 border-b border-slate-800/60">
                  <dt className="text-slate-400 capitalize">{key.replace(/_/g, ' ')}</dt>
                  <dd className="font-mono text-slate-200 font-medium text-right max-w-[60%]">{val}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        {/* Description */}
        {listing.description && (
          <div className="mt-4 rounded-xl border border-slate-800/80 bg-slate-900/30 p-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300 mb-2 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-400" />
              Curator & Seller Inspection Notes
            </h4>
            <p className="text-sm text-slate-300 leading-relaxed">{listing.description}</p>
          </div>
        )}

        {/* Automated Review / What Hi-Fi Button */}
        <div className="mt-6 pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-slate-400 text-center sm:text-left">
            Compare vintage audiophile reviews, user measurements, and historic awards.
          </p>
          <Button
            variant="secondary"
            size="md"
            className="w-full sm:w-auto text-xs flex items-center gap-2 border border-slate-700 hover:border-amber-500/50"
            onClick={() => window.open(whatHiFiSearchUrl, '_blank', 'noopener,noreferrer')}
          >
            <Search className="w-3.5 h-3.5 text-amber-400" />
            Search What Hi-Fi & Web Reviews
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
