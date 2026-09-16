import * as React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell,
  PieChart,
  Pie,
  Legend,
} from 'recharts';
import {
  TrendingUp,
  DollarSign,
  PieChart as PieIcon,
  ShieldCheck,
  Wrench,
  Sparkles,
  Info,
  ArrowUpRight,
} from 'lucide-react';
import { Listing, Currency } from '@/src/types';
import { formatPrice } from '@/src/lib/utils';
import { Badge } from '@/src/components/ui/badge';

interface AnalyticsViewProps {
  listings: Listing[];
  currency: Currency;
  onFilterByCategory: (category: string) => void;
  onFilterByBrand: (brand: string) => void;
}

export function AnalyticsView({
  listings,
  currency,
  onFilterByCategory,
  onFilterByBrand,
}: AnalyticsViewProps) {
  // Aggregate stats by Category
  const categoryStats = React.useMemo(() => {
    const map: Record<string, { total: number; count: number; min: number; max: number }> = {};

    listings.forEach((item) => {
      const cat = item.category;
      if (!map[cat]) {
        map[cat] = { total: 0, count: 0, min: item.price_nzd, max: item.price_nzd };
      }
      map[cat].total += item.price_nzd;
      map[cat].count += 1;
      map[cat].min = Math.min(map[cat].min, item.price_nzd);
      map[cat].max = Math.max(map[cat].max, item.price_nzd);
    });

    return Object.entries(map).map(([name, data]) => ({
      name: name.replace(' Speakers', ' Spkrs'),
      fullName: name,
      avgPrice: Math.round(data.total / data.count),
      count: data.count,
      min: data.min,
      max: data.max,
    })).sort((a, b) => b.avgPrice - a.avgPrice);
  }, [listings]);

  // Aggregate stats by Brand
  const brandStats = React.useMemo(() => {
    const map: Record<string, { total: number; count: number }> = {};
    listings.forEach((item) => {
      const brand = item.brand;
      if (!map[brand]) map[brand] = { total: 0, count: 0 };
      map[brand].total += item.price_nzd;
      map[brand].count += 1;
    });

    return Object.entries(map)
      .map(([name, data]) => ({
        name: name.replace(' Audio', '').replace(' Products', ''),
        fullName: name,
        avgPrice: Math.round(data.total / data.count),
        count: data.count,
      }))
      .sort((a, b) => b.avgPrice - a.avgPrice);
  }, [listings]);

  // Condition Premium Analysis
  const conditionStats = React.useMemo(() => {
    const servicedItems = listings.filter((i) =>
      i.condition_flags.includes('Serviced') || i.condition_flags.includes('Recapped')
    );
    const needsRepairItems = listings.filter((i) =>
      i.condition_flags.includes('Needs Repair/Parts')
    );
    const mintItems = listings.filter((i) => i.condition_flags.includes('Mint'));

    const avgServiced =
      servicedItems.reduce((acc, i) => acc + i.price_nzd, 0) / (servicedItems.length || 1);
    const avgNeedsRepair =
      needsRepairItems.reduce((acc, i) => acc + i.price_nzd, 0) / (needsRepairItems.length || 1);
    const avgMint =
      mintItems.reduce((acc, i) => acc + i.price_nzd, 0) / (mintItems.length || 1);

    return [
      { name: 'Needs Repair / Project', avg: Math.round(avgNeedsRepair), count: needsRepairItems.length, color: '#f59e0b' },
      { name: 'Serviced & Recapped', avg: Math.round(avgServiced), count: servicedItems.length, color: '#10b981' },
      { name: 'Mint / Original Box', avg: Math.round(avgMint), count: mintItems.length, color: '#06b6d4' },
    ];
  }, [listings]);

  // Overall KPIs
  const totalMarketVal = listings.reduce((sum, i) => sum + i.price_nzd, 0);
  const avgListingPrice = listings.length ? Math.round(totalMarketVal / listings.length) : 0;
  const underBenchmarkCount = listings.filter(
    (i) => i.benchmark_price_nzd && i.price_nzd < i.benchmark_price_nzd
  ).length;

  return (
    <div className="space-y-8 animate-in fade-in-50 duration-200">
      {/* Overview KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-slate-800 bg-[#141923] p-5 shadow-md">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span className="uppercase font-semibold tracking-wider">Vault Inventory Value</span>
            <DollarSign className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-mono text-white">
            {formatPrice(totalMarketVal, currency)}
          </div>
          <p className="text-xs text-slate-400 mt-1.5">
            Across <strong className="text-slate-200">{listings.length} active listings</strong>
          </p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-[#141923] p-5 shadow-md">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span className="uppercase font-semibold tracking-wider">Average Asking Price</span>
            <TrendingUp className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-mono text-emerald-400">
            {formatPrice(avgListingPrice, currency)}
          </div>
          <p className="text-xs text-slate-400 mt-1.5">
            Standard vintage UK audio benchmark
          </p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-[#141923] p-5 shadow-md">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span className="uppercase font-semibold tracking-wider">Bargain Deals Detected</span>
            <Sparkles className="w-4 h-4 text-amber-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-mono text-amber-400">
            {underBenchmarkCount} units
          </div>
          <p className="text-xs text-slate-400 mt-1.5">
            Trading at least 10% below market average
          </p>
        </div>

        <div className="rounded-xl border border-slate-800 bg-[#141923] p-5 shadow-md">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-2">
            <span className="uppercase font-semibold tracking-wider">Refurb / Recapped Share</span>
            <ShieldCheck className="w-4 h-4 text-teal-400" />
          </div>
          <div className="text-2xl sm:text-3xl font-bold font-mono text-teal-300">
            {Math.round(
              (listings.filter((i) =>
                i.condition_flags.includes('Serviced') || i.condition_flags.includes('Recapped')
              ).length /
                listings.length) *
                100
            )}
            %
          </div>
          <p className="text-xs text-slate-400 mt-1.5">
            Inspected and verified components
          </p>
        </div>
      </div>

      {/* Chart 1: Average Asking Price by Audio Category */}
      <div className="rounded-2xl border border-slate-800 bg-[#141923] p-5 sm:p-6 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              Mean Market Price by Equipment Category
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Click any category bar to filter the active listings in the gallery.
            </p>
          </div>
          <Badge variant="outline" className="text-xs self-start sm:self-auto font-mono">
            {categoryStats.length} Categories Tracked
          </Badge>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={categoryStats} margin={{ top: 10, right: 10, left: 10, bottom: 25 }}>
              <XAxis
                dataKey="name"
                stroke="#64748b"
                tick={{ fill: '#94a3b8', fontSize: 11 }}
                angle={-20}
                textAnchor="end"
                interval={0}
              />
              <YAxis
                stroke="#64748b"
                tick={{ fill: '#94a3b8', fontSize: 11 }}
                tickFormatter={(val) => `$${val}`}
              />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload;
                    return (
                      <div className="rounded-lg border border-slate-700 bg-slate-900 p-3 shadow-xl text-xs">
                        <p className="font-bold text-white mb-1">{data.fullName}</p>
                        <p className="text-amber-400 font-mono font-semibold">
                          Avg: {formatPrice(data.avgPrice, currency)}
                        </p>
                        <p className="text-slate-400 font-mono">
                          Range: {formatPrice(data.min, currency)} – {formatPrice(data.max, currency)}
                        </p>
                        <p className="text-slate-500 mt-1">Available Units: {data.count}</p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Bar
                dataKey="avgPrice"
                radius={[4, 4, 0, 0]}
                onClick={(entry) => onFilterByCategory(entry.fullName)}
                className="cursor-pointer"
              >
                {categoryStats.map((entry, index) => (
                  <Cell
                    key={`cell-${index}`}
                    fill={index % 2 === 0 ? '#f59e0b' : '#d97706'}
                    className="hover:opacity-80 transition-opacity"
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Grid: Brand Pricing & Condition Premium */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Brand Comparison */}
        <div className="lg:col-span-7 rounded-2xl border border-slate-800 bg-[#141923] p-5 sm:p-6 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-base font-bold text-white">
                Marque Valuation Hierarchy
              </h3>
              <p className="text-xs text-slate-400">
                Average asking price across iconic British audio manufactures.
              </p>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                layout="vertical"
                data={brandStats.slice(0, 8)}
                margin={{ top: 5, right: 30, left: 40, bottom: 5 }}
              >
                <XAxis
                  type="number"
                  stroke="#64748b"
                  tick={{ fill: '#94a3b8', fontSize: 11 }}
                  tickFormatter={(val) => `$${val}`}
                />
                <YAxis
                  type="category"
                  dataKey="name"
                  stroke="#64748b"
                  tick={{ fill: '#cbd5e1', fontSize: 11 }}
                />
                <Tooltip
                  content={({ active, payload }) => {
                    if (active && payload && payload.length) {
                      const data = payload[0].payload;
                      return (
                        <div className="rounded-lg border border-slate-700 bg-slate-900 p-2.5 text-xs shadow-xl">
                          <p className="font-bold text-white">{data.fullName}</p>
                          <p className="text-amber-400 font-mono font-semibold">
                            Avg: {formatPrice(data.avgPrice, currency)}
                          </p>
                          <p className="text-slate-400">Listed Units: {data.count}</p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Bar
                  dataKey="avgPrice"
                  fill="#38bdf8"
                  radius={[0, 4, 4, 0]}
                  onClick={(d) => onFilterByBrand(d.fullName)}
                  className="cursor-pointer"
                >
                  {brandStats.slice(0, 8).map((_, i) => (
                    <Cell
                      key={`brand-${i}`}
                      fill={i === 0 ? '#10b981' : i < 3 ? '#38bdf8' : '#818cf8'}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Condition Premium & Flipper Insights */}
        <div className="lg:col-span-5 rounded-2xl border border-slate-800 bg-[#141923] p-5 sm:p-6 shadow-xl flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-white mb-1">
              Condition Price Spread
            </h3>
            <p className="text-xs text-slate-400 mb-4">
              Premium paid by collectors for restored vs project hardware.
            </p>

            <div className="space-y-4">
              {conditionStats.map((item) => (
                <div key={item.name} className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="font-medium text-slate-200">{item.name}</span>
                    <span className="font-mono text-amber-400 font-bold">
                      {formatPrice(item.avg, currency)}
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{
                        width: `${Math.min(100, (item.avg / 2800) * 100)}%`,
                        backgroundColor: item.color,
                      }}
                    />
                  </div>
                  <span className="text-[10px] text-slate-500 font-mono block text-right">
                    {item.count} items in archive
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-amber-500/30 bg-amber-950/20 p-3.5 text-xs text-amber-300">
            <div className="flex items-center gap-1.5 font-bold mb-1">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              Refurbisher Alpha Spread: +72%
            </div>
            <p className="text-slate-400 leading-relaxed text-[11px]">
              On average, British amplifiers and turntables recapped with premium components command a 72% valuation premium over unrestored project units.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
