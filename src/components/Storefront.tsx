import { useState, useMemo } from "react";
import listingsRaw from "../data/listings.json";
import type { Listing, DisplayListing } from "../types";

const MARKUP = 1.15;
const MAX_PRICE = 50000; // ponytail: cap outlier listings (B&W Nautilus etc)

function parsePrice(price: string): number {
  const cleaned = price.replace(/[$,]/g, "").trim();
  const n = parseFloat(cleaned);
  return isNaN(n) ? 0 : n;
}

function cleanTitle(title: string): string {
  // ponytail: strip location prefix + closing date crud from TradeMe titles
  return title
    .replace(/^(Auckland|Wellington|Canterbury|Manawatu|Bay of Plenty|Waikato|Otago|Taranaki|Hawkes Bay|Northland|Southland|Nelson|Marlborough|West Coast|Gisborne|Tasman)\s+Closes:\s+\w+,\s+\d+\s+\w+\s*/i, "")
    .replace(/\bBuy Now\b/i, "")
    .replace(/\bNo reserve\b/i, "")
    .replace(/\b\$[\d,.]+/g, "")
    .replace(/\bShipping from\s+\$[\d,.]+\b/gi, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

function cleanDescription(desc: string): string {
  return desc
    .replace(/https?:\/\/[^\s]+/g, "")
    .replace(/Trade\s*Me/gi, "")
    .replace(/trademe/gi, "")
    .trim();
}

const BRANDS = [
  "Arcam", "ATC", "Audiolab", "Bowers & Wilkins", "Cambridge Audio", "Chord",
  "Creek", "Cyrus", "Harbeth", "KEF", "Linn", "Meridian", "Musical Fidelity",
  "Naim", "PMC", "ProAc", "Quad", "Rega", "Roksan", "Spendor", "Sugden",
];

export default function Storefront() {
  const [brandFilter, setBrandFilter] = useState<string>("All");
  const [sortBy, setSortBy] = useState<"price_asc" | "price_desc" | "brand" | "newest">("newest");
  const [search, setSearch] = useState("");

  const displayListings: DisplayListing[] = useMemo(() => {
    const raw = listingsRaw as Listing[];
    return raw
      .filter((l) => l.status === "active" && parsePrice(l.price) > 0 && parsePrice(l.price) <= MAX_PRICE)
      .map((l) => {
        const nzd = parsePrice(l.price);
        return {
          ...l,
          price_nzd: nzd,
          markup_price: Math.round(nzd * MARKUP * 100) / 100,
        };
      })
      .filter((l) => {
        if (brandFilter !== "All" && l.brand !== brandFilter) return false;
        if (search) {
          const q = search.toLowerCase();
          const haystack = `${l.title} ${l.brand} ${l.category}`.toLowerCase();
          if (!haystack.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        switch (sortBy) {
          case "price_asc": return a.markup_price - b.markup_price;
          case "price_desc": return b.markup_price - a.markup_price;
          case "brand": return a.brand.localeCompare(b.brand);
          case "newest": return (b.last_seen || "").localeCompare(a.last_seen || "");
          default: return 0;
        }
      });
  }, [brandFilter, sortBy, search]);

  const brandsInStock = useMemo(() => {
    const set = new Set<string>();
    (listingsRaw as Listing[])
      .filter((l) => l.status === "active")
      .forEach((l) => set.add(l.brand));
    return Array.from(set).sort();
  }, []);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans">
      {/* Header */}
      <header className="border-b border-zinc-800 bg-zinc-900/50 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white">
              British Hi-Fi Vault
            </h1>
            <p className="text-xs text-zinc-500 mt-0.5">
              Curated pre-owned British audio — {displayListings.length} pieces available
            </p>
          </div>
          <div className="flex items-center gap-3">
            <input
              type="text"
              placeholder="Search listings…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="px-3 py-2 text-sm bg-zinc-800 border border-zinc-700 rounded-lg text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-amber-500/50 w-48"
            />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-3 py-2 text-sm bg-zinc-800 border border-zinc-700 rounded-lg text-zinc-200 focus:outline-none focus:border-amber-500/50"
            >
              <option value="newest">Newest</option>
              <option value="price_asc">Price: Low → High</option>
              <option value="price_desc">Price: High → Low</option>
              <option value="brand">Brand A–Z</option>
            </select>
          </div>
        </div>
      </header>

      {/* Brand filter */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap gap-2">
        <button
          onClick={() => setBrandFilter("All")}
          className={`px-3 py-1 text-xs rounded-full border transition-colors ${
            brandFilter === "All"
              ? "bg-amber-500/20 border-amber-500/40 text-amber-300"
              : "border-zinc-700 text-zinc-400 hover:border-zinc-500 hover:text-zinc-300"
          }`}
        >
          All Brands
        </button>
        {brandsInStock.map((b) => (
          <button
            key={b}
            onClick={() => setBrandFilter(b)}
            className={`px-3 py-1 text-xs rounded-full border transition-colors ${
              brandFilter === b
                ? "bg-amber-500/20 border-amber-500/40 text-amber-300"
                : "border-zinc-700 text-zinc-400 hover:border-zinc-500 hover:text-zinc-300"
            }`}
          >
            {b}
          </button>
        ))}
      </div>

      {/* Grid */}
      <main className="max-w-7xl mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {displayListings.map((item) => {
            const title = cleanTitle(item.title);
            const desc = cleanDescription(
              (item as any).description || title
            );

            return (
              <div
                key={item.id}
                className="group bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden hover:border-zinc-700 transition-all duration-200 flex flex-col"
              >
                {/* Image placeholder */}
                <div className="aspect-[4/3] bg-zinc-800 flex items-center justify-center relative overflow-hidden">
                  <div className="text-zinc-600 text-4xl font-light select-none">
                    {item.brand.slice(0, 2).toUpperCase()}
                  </div>
                  {item.category && (
                    <span className="absolute top-2 left-2 px-2 py-0.5 text-[10px] uppercase tracking-wider bg-zinc-950/70 text-zinc-400 rounded">
                      {item.category}
                    </span>
                  )}
                </div>

                {/* Info */}
                <div className="p-4 flex flex-col flex-1">
                  <p className="text-[11px] uppercase tracking-wider text-amber-400/80 mb-1 font-medium">
                    {item.brand}
                  </p>
                  <h3 className="text-sm font-medium text-zinc-200 leading-snug line-clamp-2 mb-3 min-h-[2.5rem]">
                    {title || `${item.brand} ${item.category}`}
                  </h3>

                  {/* Price */}
                  <div className="mt-auto">
                    <div className="flex items-baseline gap-2">
                      <span className="text-xs text-zinc-500 line-through">
                        ${item.price_nzd.toLocaleString()}
                      </span>
                      <span className="text-lg font-bold text-white">
                        ${item.markup_price.toLocaleString()}
                      </span>
                      <span className="text-[10px] text-zinc-500">NZD</span>
                    </div>
                    <p className="text-[10px] text-zinc-600 mt-0.5">
                      incl. 15% service fee
                    </p>

                    {/* Action */}
                    <button
                      disabled
                      className="mt-3 w-full py-2 text-sm rounded-lg border border-zinc-700 text-zinc-500 cursor-not-allowed bg-zinc-800/50"
                      title="Payment coming soon"
                    >
                      Buy Now — Coming Soon
                    </button>
                  </div>

                  {/* Description snippet */}
                  {desc && desc !== title && (
                    <p className="text-[11px] text-zinc-600 leading-relaxed mt-3 line-clamp-2">
                      {desc}
                    </p>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {displayListings.length === 0 && (
          <div className="text-center py-20 text-zinc-600">
            <p className="text-lg">No listings match your filters</p>
            <button
              onClick={() => { setBrandFilter("All"); setSearch(""); }}
              className="mt-3 text-sm text-amber-500 hover:underline"
            >
              Clear all filters
            </button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-800 py-6 text-center text-xs text-zinc-600">
        <p>British Hi-Fi Vault · Curated pre-owned British audio equipment</p>
        <p className="mt-1">Stripe & Afterpay coming soon</p>
      </footer>
    </div>
  );
}