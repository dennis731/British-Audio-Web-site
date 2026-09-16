import * as React from 'react';
import {
  Calculator,
  TrendingUp,
  Percent,
  Wrench,
  DollarSign,
  AlertCircle,
  Sparkles,
  RotateCcw,
  CheckCircle2,
  Box,
} from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/src/components/ui/dialog';
import { Button } from '@/src/components/ui/button';
import { Input } from '@/src/components/ui/input';
import { Badge } from '@/src/components/ui/badge';
import { Listing, Currency } from '@/src/types';
import { formatPrice } from '@/src/lib/utils';

interface FlipCalculatorModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialListing?: Listing | null;
  currency: Currency;
}

const PRESETS = [
  {
    name: 'Quad 303 / 405 Electrolytic Recap',
    partsCost: 110,
    laborHours: 3.5,
    cosmeticsCost: 25,
    freightCost: 40,
    markupExpected: 350,
  },
  {
    name: 'Turntable Belt + Stylus + Motor Oil',
    partsCost: 85,
    laborHours: 1.5,
    cosmeticsCost: 20,
    freightCost: 30,
    markupExpected: 220,
  },
  {
    name: 'Speaker Foam Surround Rebuild',
    partsCost: 65,
    laborHours: 2.5,
    cosmeticsCost: 35,
    freightCost: 45,
    markupExpected: 300,
  },
  {
    name: 'Vintage DeoxIT Switch Clean + Calibrate',
    partsCost: 25,
    laborHours: 1.0,
    cosmeticsCost: 15,
    freightCost: 25,
    markupExpected: 180,
  },
];

export function FlipCalculatorModal({
  open,
  onOpenChange,
  initialListing,
  currency,
}: FlipCalculatorModalProps) {
  // State
  const [modelName, setModelName] = React.useState('');
  const [purchasePrice, setPurchasePrice] = React.useState<number>(500);
  const [partsCost, setPartsCost] = React.useState<number>(95);
  const [laborHours, setLaborHours] = React.useState<number>(2.5);
  const [laborRate, setLaborRate] = React.useState<number>(45); // DIY rate or tech fee
  const [cosmeticsCost, setCosmeticsCost] = React.useState<number>(25);
  const [freightCost, setFreightCost] = React.useState<number>(35);
  const [targetResale, setTargetResale] = React.useState<number>(950);
  const [platformFeePercent, setPlatformFeePercent] = React.useState<number>(7.9); // NZ TradeMe standard

  // Sync initial listing if passed
  React.useEffect(() => {
    if (initialListing) {
      setModelName(`${initialListing.brand} ${initialListing.model}`);
      setPurchasePrice(initialListing.price_nzd);
      const benchmark = initialListing.benchmark_price_nzd || initialListing.price_nzd * 1.35;
      setTargetResale(Math.round(benchmark));

      // Smart default costs depending on flags
      if (initialListing.condition_flags.includes('Needs Repair/Parts')) {
        setPartsCost(140);
        setLaborHours(4);
      } else if (initialListing.condition_flags.includes('Recapped')) {
        setPartsCost(30);
        setLaborHours(1);
      } else {
        setPartsCost(80);
        setLaborHours(2);
      }
    } else {
      setModelName('Rega Planar 3 or Quad 303 Refurb Project');
    }
  }, [initialListing, open]);

  // Calculations
  const laborCostTotal = laborHours * laborRate;
  const refurbishmentCostTotal = partsCost + laborCostTotal + cosmeticsCost + freightCost;
  const totalOutlay = purchasePrice + refurbishmentCostTotal;
  const platformFee = (targetResale * platformFeePercent) / 100;
  const netProceeds = targetResale - platformFee;
  const netProfit = netProceeds - totalOutlay;
  const profitMarginPercent = targetResale > 0 ? (netProfit / targetResale) * 100 : 0;
  const roiPercent = totalOutlay > 0 ? (netProfit / totalOutlay) * 100 : 0;

  // Feasibility tier
  let badgeVariant: 'emerald' | 'cyan' | 'amber' | 'destructive' = 'emerald';
  let badgeText = 'Prime Refurb Opportunity';
  if (netProfit < 0) {
    badgeVariant = 'destructive';
    badgeText = 'Deficit / Negative Return';
  } else if (profitMarginPercent < 15) {
    badgeVariant = 'amber';
    badgeText = 'Tight Spread / High Labor Risk';
  } else if (profitMarginPercent >= 30) {
    badgeVariant = 'emerald';
    badgeText = 'High Margin Vintage Flip (30%+)';
  } else {
    badgeVariant = 'cyan';
    badgeText = 'Healthy Refurb Margin';
  }

  const applyPreset = (preset: typeof PRESETS[0]) => {
    setPartsCost(preset.partsCost);
    setLaborHours(preset.laborHours);
    setCosmeticsCost(preset.cosmeticsCost);
    setFreightCost(preset.freightCost);
    setTargetResale(purchasePrice + preset.markupExpected);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[92vh] overflow-y-auto" onClose={() => onOpenChange(false)}>
        <DialogHeader>
          <div className="flex items-center gap-2 mb-1 text-amber-400">
            <Calculator className="w-5 h-5" />
            <span className="text-xs font-mono font-semibold uppercase tracking-wider">
              Audiophile Refurbisher Tool
            </span>
          </div>
          <DialogTitle className="text-xl sm:text-2xl font-bold text-white">
            Hi-Fi Flipping & Refurbishment Margin Calculator
          </DialogTitle>
          <DialogDescription className="text-slate-400">
            Analyze component acquisitions, recapping bill of materials, bench hours, and projected secondary market returns.
          </DialogDescription>
        </DialogHeader>

        {/* Preset chips */}
        <div className="my-3 flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
          <span className="text-slate-500 font-mono text-[11px] whitespace-nowrap">Service Presets:</span>
          {PRESETS.map((preset) => (
            <button
              key={preset.name}
              type="button"
              onClick={() => applyPreset(preset)}
              className="rounded-lg border border-slate-800 bg-slate-900/80 px-2.5 py-1 text-slate-300 hover:border-amber-500/50 hover:text-amber-300 text-xs whitespace-nowrap transition-colors"
            >
              {preset.name}
            </button>
          ))}
        </div>

        {/* Input Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 my-2">
          {/* Left Column: Cost Inputs */}
          <div className="md:col-span-7 space-y-4">
            <div className="space-y-1">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wide">
                Target Unit / Model
              </label>
              <Input
                value={modelName}
                onChange={(e) => setModelName(e.target.value)}
                placeholder="e.g. Naim NAIT 2 or Rega Planar 3"
                className="text-xs"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300 flex items-center justify-between">
                  <span>Purchase Price</span>
                  <span className="text-[10px] text-amber-400 font-mono">NZD</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-xs text-slate-500 font-mono">$</span>
                  <Input
                    type="number"
                    min={0}
                    step={10}
                    value={purchasePrice || ''}
                    onChange={(e) => setPurchasePrice(parseFloat(e.target.value) || 0)}
                    className="pl-7 font-mono text-sm"
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-slate-300 flex items-center justify-between">
                  <span>Target Resale Value</span>
                  <span className="text-[10px] text-emerald-400 font-mono">NZD</span>
                </label>
                <div className="relative">
                  <span className="absolute left-3 top-2.5 text-xs text-slate-500 font-mono">$</span>
                  <Input
                    type="number"
                    min={0}
                    step={10}
                    value={targetResale || ''}
                    onChange={(e) => setTargetResale(parseFloat(e.target.value) || 0)}
                    className="pl-7 font-mono text-sm font-semibold text-emerald-300"
                  />
                </div>
              </div>
            </div>

            {/* Bill of Materials / Refurb costs */}
            <div className="rounded-xl border border-slate-800 bg-slate-900/40 p-3.5 space-y-3">
              <div className="flex items-center justify-between text-xs font-semibold text-amber-400 border-b border-slate-800 pb-2">
                <span className="flex items-center gap-1.5">
                  <Wrench className="w-3.5 h-3.5" />
                  Service & Restoration Breakdown
                </span>
                <span className="font-mono text-slate-300">
                  Subtotal: {formatPrice(refurbishmentCostTotal, currency)}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] text-slate-400">Capacitors & Parts ($)</label>
                  <Input
                    type="number"
                    min={0}
                    value={partsCost || ''}
                    onChange={(e) => setPartsCost(parseFloat(e.target.value) || 0)}
                    className="h-8 text-xs font-mono mt-0.5"
                  />
                </div>

                <div>
                  <label className="text-[11px] text-slate-400">Cosmetics / Wood / DeoxIT ($)</label>
                  <Input
                    type="number"
                    min={0}
                    value={cosmeticsCost || ''}
                    onChange={(e) => setCosmeticsCost(parseFloat(e.target.value) || 0)}
                    className="h-8 text-xs font-mono mt-0.5"
                  />
                </div>

                <div>
                  <label className="text-[11px] text-slate-400">Tech Bench Time (Hours)</label>
                  <Input
                    type="number"
                    min={0}
                    step={0.5}
                    value={laborHours || ''}
                    onChange={(e) => setLaborHours(parseFloat(e.target.value) || 0)}
                    className="h-8 text-xs font-mono mt-0.5"
                  />
                </div>

                <div>
                  <label className="text-[11px] text-slate-400">Tech Rate ($/hour)</label>
                  <Input
                    type="number"
                    min={0}
                    value={laborRate || ''}
                    onChange={(e) => setLaborRate(parseFloat(e.target.value) || 0)}
                    className="h-8 text-xs font-mono mt-0.5"
                  />
                </div>

                <div>
                  <label className="text-[11px] text-slate-400">Freight & Packaging ($)</label>
                  <Input
                    type="number"
                    min={0}
                    value={freightCost || ''}
                    onChange={(e) => setFreightCost(parseFloat(e.target.value) || 0)}
                    className="h-8 text-xs font-mono mt-0.5"
                  />
                </div>

                <div>
                  <label className="text-[11px] text-slate-400">Platform Commission (%)</label>
                  <Input
                    type="number"
                    min={0}
                    max={25}
                    step={0.1}
                    value={platformFeePercent || ''}
                    onChange={(e) => setPlatformFeePercent(parseFloat(e.target.value) || 0)}
                    className="h-8 text-xs font-mono mt-0.5"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Analytics & Margin Card */}
          <div className="md:col-span-5 flex flex-col justify-between rounded-xl border border-slate-800 bg-gradient-to-b from-slate-900/90 to-slate-950 p-5 space-y-4">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs uppercase tracking-wider font-semibold text-slate-400">
                  Return Projection
                </span>
                <Badge variant={badgeVariant} className="text-[11px]">
                  {badgeText}
                </Badge>
              </div>

              {/* Net Profit Display */}
              <div className="rounded-xl border border-white/5 bg-slate-900/60 p-4 text-center">
                <span className="text-xs text-slate-400 block mb-1">Estimated Net Profit</span>
                <span
                  className={`text-3xl sm:text-4xl font-extrabold font-mono ${
                    netProfit >= 0 ? 'text-emerald-400' : 'text-rose-400'
                  }`}
                >
                  {netProfit >= 0 ? '+' : ''}
                  {formatPrice(netProfit, currency)}
                </span>
                <div className="flex items-center justify-center gap-3 mt-2 text-xs">
                  <span className="text-slate-400 font-mono">
                    Margin: <strong className={netProfit >= 0 ? 'text-emerald-300' : 'text-rose-300'}>{profitMarginPercent.toFixed(1)}%</strong>
                  </span>
                  <span className="text-slate-600">•</span>
                  <span className="text-slate-400 font-mono">
                    ROI: <strong className={roiPercent >= 0 ? 'text-emerald-300' : 'text-rose-300'}>{roiPercent.toFixed(1)}%</strong>
                  </span>
                </div>
              </div>
            </div>

            {/* Financial Ledger */}
            <div className="space-y-2 text-xs border-t border-slate-800 pt-3">
              <div className="flex justify-between text-slate-300">
                <span className="text-slate-400">Purchase Acquisition</span>
                <span className="font-mono">{formatPrice(purchasePrice, currency)}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span className="text-slate-400">Parts, Freight & Cosmetics</span>
                <span className="font-mono">
                  {formatPrice(partsCost + cosmeticsCost + freightCost, currency)}
                </span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span className="text-slate-400">Bench Labor ({laborHours}h @ ${laborRate}/h)</span>
                <span className="font-mono">{formatPrice(laborCostTotal, currency)}</span>
              </div>
              <div className="flex justify-between font-semibold text-slate-200 border-t border-slate-800/80 pt-1">
                <span>Total Capital Outlay</span>
                <span className="font-mono text-amber-400">{formatPrice(totalOutlay, currency)}</span>
              </div>
              <div className="flex justify-between text-slate-400 pt-1">
                <span>Platform Sale Fee ({platformFeePercent}%)</span>
                <span className="font-mono text-rose-400/80">-{formatPrice(platformFee, currency)}</span>
              </div>
              <div className="flex justify-between font-semibold text-emerald-400 pt-1 border-t border-slate-800/80">
                <span>Net Cash Inflow</span>
                <span className="font-mono">{formatPrice(netProceeds, currency)}</span>
              </div>
            </div>

            <Button
              variant="outline"
              size="sm"
              className="w-full text-xs text-slate-300"
              onClick={() => {
                setPurchasePrice(500);
                setPartsCost(95);
                setLaborHours(2.5);
                setCosmeticsCost(25);
                setFreightCost(35);
                setTargetResale(950);
              }}
            >
              <RotateCcw className="w-3.5 h-3.5 mr-1" />
              Reset to Standard Defaults
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
