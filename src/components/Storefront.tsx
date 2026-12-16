import { useState, useMemo, useCallback } from "react";
import listingsRaw from "../data/listings.json";
import type { Listing, DisplayListing } from "../types";

const MARKUP = 1.15;
const MAX_PRICE = 50000; // ponytail: cap outlier listings (B&W Nautilus etc)

/* ------------------------------------------------------------------ */
/*  Helpers                                                            */
/* ------------------------------------------------------------------ */

function parsePrice(price: string): number {
  const cleaned = price.replace(/[$,]/g, "").trim();
  const n = parseFloat(cleaned);
  return isNaN(n) ? 0 : n;
}

function cleanTitle(title: string): string {
  return title
    .replace(/^(Auckland|Wellington|Canterbury|Manawatu|Bay of Plenty|Waikato|Otago|Taranaki|Hawkes Bay|Northland|Southland|Nelson|Marlborough|West Coast|Gisborne|Tasman)\s+Closes:\s+\w+,\s+\d+\s+\w+\s*/i, "")
    .replace(/\bBuy Now\b/i, "")
    .replace(/\bNo reserve\b/i, "")
    .replace(/\b\$[\d,.]+/g, "")
    .replace(/\bShipping from\s+\$[\d,.]+/gi, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

function cleanDescription(desc: string): string {
  return desc.replace(/https?:\/\/[^\s]+/g, "").replace(/Trade\s*Me/gi, "").replace(/trademe/gi, "").trim();
}

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

type CartItem = { listing: DisplayListing; qty: number };
type CheckoutStep = "cart" | "shipping" | "payment" | "confirm";

/* ------------------------------------------------------------------ */
/*  Storefront                                                         */
/* ------------------------------------------------------------------ */

export default function Storefront() {
  const [brandFilter, setBrandFilter] = useState("All");
  const [sortBy, setSortBy] = useState<"price_asc" | "price_desc" | "brand" | "newest">("newest");
  const [search, setSearch] = useState("");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selected, setSelected] = useState<DisplayListing | null>(null);
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [checkoutStep, setCheckoutStep] = useState<CheckoutStep>("cart");
  const [orderPlaced, setOrderPlaced] = useState(false);

  /* ---- derived data ---- */

  const displayListings: DisplayListing[] = useMemo(() => {
    const raw = listingsRaw as Listing[];
    return raw
      .filter((l) => l.status === "active" && parsePrice(l.price) <= MAX_PRICE)
      .map((l) => {
        const nzd = parsePrice(l.price);
        return { ...l, price_nzd: nzd, markup_price: Math.round(nzd * MARKUP * 100) / 100 };
      })
      .filter((l) => {
        if (brandFilter !== "All" && l.brand !== brandFilter) return false;
        if (search) {
          const q = search.toLowerCase();
          if (!`${l.title} ${l.brand} ${l.category}`.toLowerCase().includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        // ponytail: zero-price items always sort last
        if (a.markup_price === 0 && b.markup_price === 0) return 0;
        if (a.markup_price === 0) return 1;
        if (b.markup_price === 0) return -1;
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
    (listingsRaw as Listing[]).filter((l) => l.status === "active").forEach((l) => set.add(l.brand));
    return Array.from(set).sort();
  }, []);

  const cartTotal = cart.reduce((sum, ci) => sum + ci.listing.markup_price * ci.qty, 0);
  const cartCount = cart.reduce((sum, ci) => sum + ci.qty, 0);

  /* ---- recently sold (last 7 days, max 20) ---- */
  const recentSold = useMemo(() => {
    const raw = listingsRaw as Listing[];
    const weekAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString();
    return raw
      .filter((l) => l.status === "sold_or_removed" && l.sold_at && l.sold_at >= weekAgo)
      .map((l) => {
        const nzd = parsePrice(l.price);
        return { ...l, price_nzd: nzd, markup_price: Math.round(nzd * MARKUP * 100) / 100 };
      })
      .sort((a, b) => (b.sold_at || "").localeCompare(a.sold_at || ""))
      .slice(0, 20);
  }, []);

  /* ---- actions ---- */

  const selectItem = useCallback((item: DisplayListing) => {
    setGalleryIdx(0);
    setSelected(item);
  }, []);

  const addToCart = useCallback((item: DisplayListing) => {
    setCart((prev) => {
      const existing = prev.find((ci) => ci.listing.id === item.id);
      if (existing) return prev.map((ci) => (ci.listing.id === item.id ? { ...ci, qty: ci.qty + 1 } : ci));
      return [...prev, { listing: item, qty: 1 }];
    });
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCart((prev) => prev.filter((ci) => ci.listing.id !== id));
  }, []);

  const updateQty = useCallback((id: string, qty: number) => {
    if (qty <= 0) { removeFromCart(id); return; }
    setCart((prev) => prev.map((ci) => (ci.listing.id === id ? { ...ci, qty } : ci)));
  }, [removeFromCart]);

  const placeOrder = useCallback(() => {
    setOrderPlaced(true);
    setCart([]);
    // ponytail: keep on confirm step so user sees success; reset on manual close
  }, []);

  const closeCart = useCallback(() => {
    setCartOpen(false);
    if (orderPlaced) { setOrderPlaced(false); setCheckoutStep("cart"); }
  }, [orderPlaced]);

  /* ---- shared UI atoms ---- */

  const btnPrimary = "px-4 py-2.5 text-sm font-medium rounded-lg bg-amber-500 text-black hover:bg-amber-400 transition-colors disabled:opacity-40 disabled:cursor-not-allowed";
  const btnOutline = "px-4 py-2.5 text-sm rounded-lg border border-zinc-700 text-zinc-300 hover:border-zinc-500 hover:text-white transition-colors";
  const inputClass = "w-full px-3 py-2.5 text-sm bg-zinc-800 border border-zinc-700 rounded-lg text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-amber-500/50";

  /* ================================================================ */
  /*  RENDER                                                           */
  /* ================================================================ */

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans">
      {/* ===== HEADER ===== */}
      <header className="border-b border-zinc-800 bg-zinc-900/50 backdrop-blur sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between gap-3">
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white">British Hi-Fi Vault</h1>
            <p className="text-xs text-zinc-500 mt-0.5">Curated pre-owned British audio — {displayListings.length} pieces</p>
          </div>
          <div className="flex items-center gap-3">
            <input type="text" placeholder="Search…" value={search} onChange={(e) => setSearch(e.target.value)} className={`${inputClass} w-40`} />
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value as any)} className={`${inputClass} w-36`}>
              <option value="newest">Newest</option>
              <option value="price_asc">Price: Low → High</option>
              <option value="price_desc">Price: High → Low</option>
              <option value="brand">Brand A–Z</option>
            </select>
            {/* Cart button */}
            <button onClick={() => { setCartOpen(true); setCheckoutStep("cart"); setOrderPlaced(false); }} className="relative p-2 rounded-lg border border-zinc-700 hover:border-zinc-500 transition-colors">
              <svg className="w-5 h-5 text-zinc-300" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.993l1.263 12c.07.665-.45 1.243-1.119 1.243H4.25a1.125 1.125 0 01-1.12-1.243l1.264-12A1.125 1.125 0 015.513 7.5h12.974c.576 0 1.059.435 1.119 1.007zM8.625 10.5a.375.375 0 11-.75 0 .375.375 0 01.75 0zm7.5 0a.375.375 0 11-.75 0 .375.375 0 01.75 0z" />
              </svg>
              {cartCount > 0 && <span className="absolute -top-1.5 -right-1.5 bg-amber-500 text-black text-[10px] font-bold w-5 h-5 rounded-full flex items-center justify-center">{cartCount}</span>}
            </button>
          </div>
        </div>
      </header>

      {/* ===== BRAND FILTER ===== */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap gap-2">
        <button onClick={() => setBrandFilter("All")} className={`px-3 py-1 text-xs rounded-full border transition-colors ${brandFilter === "All" ? "bg-amber-500/20 border-amber-500/40 text-amber-300" : "border-zinc-700 text-zinc-400 hover:border-zinc-500 hover:text-zinc-300"}`}>All Brands</button>
        {brandsInStock.map((b) => (
          <button key={b} onClick={() => setBrandFilter(b)} className={`px-3 py-1 text-xs rounded-full border transition-colors ${brandFilter === b ? "bg-amber-500/20 border-amber-500/40 text-amber-300" : "border-zinc-700 text-zinc-400 hover:border-zinc-500 hover:text-zinc-300"}`}>{b}</button>
        ))}
      </div>

      {/* ===== PRODUCT GRID ===== */}
      <main className="max-w-7xl mx-auto px-4 pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {displayListings.map((item) => {
            const title = cleanTitle(item.title);
            const desc = cleanDescription((item as any).description || title);
            return (
              <div key={item.id} className="group bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden hover:border-zinc-700 transition-all duration-200 flex flex-col">
                {/* Image — real photo or brand placeholder */}
                <button onClick={() => selectItem(item)} className="aspect-[4/3] bg-zinc-800 flex items-center justify-center relative overflow-hidden w-full cursor-pointer">
                  {item.images?.length ? (
                    <img src={item.images[0]} alt={title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" loading="lazy" />
                  ) : (
                    <div className="text-zinc-600 text-4xl font-light select-none group-hover:scale-110 transition-transform">{item.brand.slice(0, 2).toUpperCase()}</div>
                  )}
                  {item.category && <span className="absolute top-2 left-2 px-2 py-0.5 text-[10px] uppercase tracking-wider bg-zinc-950/70 text-zinc-400 rounded">{item.category}</span>}
                </button>
                <div className="p-4 flex flex-col flex-1">
                  <p className="text-[11px] uppercase tracking-wider text-amber-400/80 mb-1 font-medium">{item.brand}</p>
                  <button onClick={() => selectItem(item)} className="text-left">
                    <h3 className="text-sm font-medium text-zinc-200 leading-snug line-clamp-2 mb-3 min-h-[2.5rem] hover:text-white transition-colors">{title || `${item.brand} ${item.category}`}</h3>
                  </button>
                  <div className="mt-auto">
                    {item.price_nzd > 0 ? (
                      <>
                        <div className="flex items-baseline gap-2">
                          <span className="text-lg font-bold text-white">${item.markup_price.toLocaleString()}</span>
                          <span className="text-[10px] text-zinc-500">NZD</span>
                        </div>
                        <button onClick={(e) => { e.stopPropagation(); addToCart(item); }} className="mt-3 w-full py-2 text-sm rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-300 hover:bg-amber-500/20 hover:border-amber-500/50 transition-colors font-medium">
                          Add to Cart
                        </button>
                      </>
                    ) : (
                      <>
                        <div className="flex items-baseline gap-2">
                          <span className="text-base font-medium text-zinc-400 italic">Price on request</span>
                        </div>
                        <button onClick={(e) => { e.stopPropagation(); setSelected(item); }} className="mt-3 w-full py-2 text-sm rounded-lg border border-zinc-600 text-zinc-400 hover:border-zinc-400 hover:text-zinc-200 transition-colors">
                          Enquire
                        </button>
                      </>
                    )}
                  </div>
                  {desc && desc !== title && <p className="text-[11px] text-zinc-600 leading-relaxed mt-3 line-clamp-2">{desc}</p>}
                </div>
              </div>
            );
          })}
        </div>
        {displayListings.length === 0 && (
          <div className="text-center py-20 text-zinc-600">
            <p className="text-lg">No listings match your filters</p>
            <button onClick={() => { setBrandFilter("All"); setSearch(""); }} className="mt-3 text-sm text-amber-500 hover:underline">Clear all filters</button>
          </div>
        )}
      </main>

      {/* ===== RECENTLY SOLD ===== */}
      {recentSold.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 pb-16">
          <div className="border-t border-zinc-800 pt-8 mb-6">
            <div className="flex items-center gap-3 mb-1">
              <h2 className="text-lg font-bold text-white">Recently Sold</h2>
              <span className="text-xs text-zinc-500 bg-zinc-800 px-2 py-0.5 rounded-full">{recentSold.length} sold this week</span>
            </div>
            <p className="text-xs text-zinc-600">These pieces found new homes — similar items may be available. Contact us for sourcing.</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {recentSold.map((item) => {
              const title = cleanTitle(item.title);
              return (
                <div key={item.id} className="relative bg-zinc-900/50 border border-zinc-800/50 rounded-xl overflow-hidden flex flex-col opacity-70 hover:opacity-90 transition-opacity">
                  {/* SOLD overlay */}
                  <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
                    <div className="bg-red-600/90 text-white text-sm font-bold px-6 py-2 rotate-[-15deg] shadow-lg">SOLD</div>
                  </div>
                  {/* Image */}
                  <div className="aspect-[4/3] bg-zinc-800 flex items-center justify-center relative">
                    {item.images?.length ? (
                      <img src={item.images[0]} alt={title} className="w-full h-full object-cover opacity-60" loading="lazy" />
                    ) : (
                      <div className="text-zinc-700 text-3xl font-light">{item.brand.slice(0, 2).toUpperCase()}</div>
                    )}
                    {item.category && <span className="absolute top-2 left-2 px-2 py-0.5 text-[10px] uppercase tracking-wider bg-zinc-950/70 text-zinc-500 rounded">{item.category}</span>}
                  </div>
                  {/* Info */}
                  <div className="p-4 flex flex-col flex-1">
                    <p className="text-[11px] uppercase tracking-wider text-zinc-500 mb-1">{item.brand}</p>
                    <h3 className="text-sm text-zinc-500 leading-snug line-clamp-2 mb-3 min-h-[2.5rem]">{title || `${item.brand} ${item.category}`}</h3>
                    <div className="mt-auto">
                      {item.price_nzd > 0 ? (
                        <div className="flex items-baseline gap-2">
                          <span className="text-xs text-zinc-600 line-through">${item.price_nzd.toLocaleString()}</span>
                          <span className="text-sm font-medium text-zinc-500">Sold</span>
                        </div>
                      ) : (
                        <span className="text-sm text-zinc-600 italic">Price on request</span>
                      )}
                      {item.sold_at && (
                        <p className="text-[10px] text-zinc-700 mt-1">
                          Sold {new Date(item.sold_at).toLocaleDateString("en-NZ", { day: "numeric", month: "short" })}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* ===== PRODUCT DETAIL MODAL ===== */}
      {selected && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4" onClick={() => setSelected(null)}>
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
          <div className="relative bg-zinc-900 border border-zinc-700 rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setSelected(null)} className="absolute top-3 right-3 text-zinc-500 hover:text-white transition-colors z-10 w-8 h-8 flex items-center justify-center rounded-full bg-zinc-800">✕</button>
            {/* Hero — image gallery */}
            <div className="aspect-[16/9] bg-zinc-800 flex items-center justify-center relative overflow-hidden">
              {selected.images?.length ? (
                <>
                  <img src={selected.images[galleryIdx]} alt={cleanTitle(selected.title)} className="w-full h-full object-cover" />
                  {selected.images.length > 1 && (
                    <>
                      <button onClick={(e) => { e.stopPropagation(); setGalleryIdx((galleryIdx - 1 + selected.images.length) % selected.images.length); }} className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 text-white hover:bg-black/80 flex items-center justify-center text-sm transition-colors z-10">‹</button>
                      <button onClick={(e) => { e.stopPropagation(); setGalleryIdx((galleryIdx + 1) % selected.images.length); }} className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-black/60 text-white hover:bg-black/80 flex items-center justify-center text-sm transition-colors z-10">›</button>
                      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
                        {selected.images.map((_, i) => (
                          <button key={i} onClick={(e) => { e.stopPropagation(); setGalleryIdx(i); }} className={`w-2 h-2 rounded-full transition-colors ${i === galleryIdx ? "bg-white" : "bg-white/40 hover:bg-white/70"}`} />
                        ))}
                      </div>
                      <span className="absolute top-2 right-2 px-2 py-0.5 text-[10px] bg-black/60 text-zinc-300 rounded z-10">{galleryIdx + 1} / {selected.images.length}</span>
                    </>
                  )}
                </>
              ) : (
                <div className="text-zinc-600 text-6xl font-light">{selected.brand.slice(0, 3).toUpperCase()}</div>
              )}
            </div>
            <div className="p-6">
              <p className="text-xs uppercase tracking-wider text-amber-400/80 mb-1">{selected.brand}</p>
              <h2 className="text-xl font-bold text-white mb-1">{cleanTitle(selected.title) || `${selected.brand} ${selected.category}`}</h2>
              <p className="text-sm text-zinc-500 mb-4">{selected.category} {selected.condition_flags?.length ? `· ${selected.condition_flags.join(", ")}` : ""}</p>
              {/* Price */}
              {selected.price_nzd > 0 ? (
                <div className="bg-zinc-800/50 rounded-xl p-4 mb-4 flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-white">${selected.markup_price.toLocaleString()}</span>
                  <span className="text-sm text-zinc-500">NZD</span>
                </div>
              ) : (
                <div className="bg-zinc-800/50 rounded-xl p-4 mb-4 text-center">
                  <p className="text-base font-medium text-zinc-400 italic">Price on request</p>
                  <p className="text-xs text-zinc-600 mt-1">Contact us for pricing and availability</p>
                </div>
              )}
              {/* Description */}
              <div className="mb-6">
                <h3 className="text-xs uppercase tracking-wider text-zinc-500 mb-2">Description</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{cleanDescription((selected as any).description || "No description available.")}</p>
              </div>
              {/* Actions */}
              <div className="flex gap-3">
                {selected.price_nzd > 0 ? (
                  <button onClick={() => { addToCart(selected); setSelected(null); }} className={`${btnPrimary} flex-1`}>Add to Cart — ${selected.markup_price.toLocaleString()}</button>
                ) : (
                  <button onClick={() => setSelected(null)} className={`${btnOutline} flex-1`}>Close — Enquire via Contact</button>
                )}
              </div>
              {selected.price_nzd > 0 && <p className="text-[10px] text-zinc-600 mt-3 text-center">Stripe & Afterpay available at checkout</p>}
            </div>
          </div>
        </div>
      )}

      {/* ===== CART + CHECKOUT DRAWER ===== */}
      {cartOpen && (
        <div className="fixed inset-0 z-[70] flex justify-end" onClick={closeCart}>
          <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
          <div className="relative w-full max-w-md bg-zinc-900 border-l border-zinc-800 h-full overflow-y-auto shadow-2xl flex flex-col" onClick={(e) => e.stopPropagation()}>
            {/* Header */}
            <div className="sticky top-0 bg-zinc-900/95 backdrop-blur border-b border-zinc-800 px-5 py-4 flex items-center justify-between z-10">
              <h2 className="text-lg font-bold text-white">
                {checkoutStep === "cart" && `Cart (${cartCount})`}
                {checkoutStep === "shipping" && "Shipping"}
                {checkoutStep === "payment" && "Payment"}
                {checkoutStep === "confirm" && "Confirm Order"}
              </h2>
              <button onClick={closeCart} className="text-zinc-500 hover:text-white transition-colors">✕</button>
            </div>

            {/* ---- CART STEP ---- */}
            {checkoutStep === "cart" && (
              <>
                <div className="flex-1 px-5 py-4 space-y-4">
                  {cart.length === 0 ? (
                    <div className="text-center py-16 text-zinc-600">
                      <div className="text-4xl mb-3">🎵</div>
                      <p className="text-sm">Your cart is empty</p>
                      <button onClick={closeCart} className="mt-3 text-sm text-amber-500 hover:underline">Browse listings</button>
                    </div>
                  ) : (
                    cart.map((ci) => (
                      <div key={ci.listing.id} className="flex gap-3 bg-zinc-800/50 rounded-xl p-3">
                        <div className="w-16 h-16 bg-zinc-700 rounded-lg flex items-center justify-center text-zinc-500 text-xs font-bold shrink-0">{ci.listing.brand.slice(0, 2)}</div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-amber-400/80 uppercase">{ci.listing.brand}</p>
                          <p className="text-sm text-zinc-200 truncate">{cleanTitle(ci.listing.title)}</p>
                          <div className="flex items-center gap-2 mt-1">
                            <button onClick={() => updateQty(ci.listing.id, ci.qty - 1)} className="w-6 h-6 rounded border border-zinc-600 text-zinc-400 hover:text-white text-xs flex items-center justify-center">−</button>
                            <span className="text-sm text-zinc-300 w-6 text-center">{ci.qty}</span>
                            <button onClick={() => updateQty(ci.listing.id, ci.qty + 1)} className="w-6 h-6 rounded border border-zinc-600 text-zinc-400 hover:text-white text-xs flex items-center justify-center">+</button>
                            <span className="ml-auto text-sm font-medium text-white">${(ci.listing.markup_price * ci.qty).toLocaleString()}</span>
                          </div>
                        </div>
                      </div>
                    ))
                  )}
                </div>
                {cart.length > 0 && (
                  <div className="border-t border-zinc-800 px-5 py-4 space-y-3">
                    <div className="flex justify-between text-sm"><span className="text-zinc-400">Subtotal</span><span className="text-zinc-200">${cartTotal.toLocaleString()}</span></div>
                    <div className="flex justify-between text-xs text-zinc-500"><span>Shipping</span><span>Calculated next step</span></div>
                    <div className="border-t border-zinc-700 pt-2 flex justify-between"><span className="font-medium text-white">Total</span><span className="font-bold text-white text-lg">${cartTotal.toLocaleString()} <span className="text-xs font-normal text-zinc-500">NZD</span></span></div>
                    <button onClick={() => setCheckoutStep("shipping")} className={`${btnPrimary} w-full`}>Proceed to Checkout</button>
                    <p className="text-[10px] text-zinc-600 text-center">Stripe & Afterpay available at payment</p>
                  </div>
                )}
              </>
            )}

            {/* ---- SHIPPING STEP ---- */}
            {checkoutStep === "shipping" && (
              <div className="flex-1 px-5 py-6 space-y-4 overflow-y-auto">
                <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-3 text-xs text-amber-300/80">🔒 Demo checkout — no real payment will be processed</div>
                <div><label className="text-xs text-zinc-400 block mb-1">Full Name</label><input type="text" placeholder="John Doe" className={inputClass} /></div>
                <div><label className="text-xs text-zinc-400 block mb-1">Email</label><input type="email" placeholder="john@example.com" className={inputClass} /></div>
                <div><label className="text-xs text-zinc-400 block mb-1">Address</label><input type="text" placeholder="123 Hi-Fi Street" className={inputClass} /></div>
                <div className="grid grid-cols-2 gap-3">
                  <div><label className="text-xs text-zinc-400 block mb-1">City</label><input type="text" placeholder="Auckland" className={inputClass} /></div>
                  <div><label className="text-xs text-zinc-400 block mb-1">Postcode</label><input type="text" placeholder="1010" className={inputClass} /></div>
                </div>
                <div className="flex gap-3 pt-2">
                  <button onClick={() => setCheckoutStep("cart")} className={`${btnOutline} flex-1`}>Back</button>
                  <button onClick={() => setCheckoutStep("payment")} className={`${btnPrimary} flex-1`}>Continue to Payment</button>
                </div>
              </div>
            )}

            {/* ---- PAYMENT STEP ---- */}
            {checkoutStep === "payment" && (
              <div className="flex-1 px-5 py-6 space-y-4 overflow-y-auto">
                <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-3 text-xs text-amber-300/80">🔒 Demo — no real charges. Use test card 4242 4242 4242 4242 when Stripe is live.</div>
                {/* Stripe placeholder */}
                <div className="border border-zinc-700 rounded-xl p-4 space-y-3">
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full border-2 border-amber-500 flex items-center justify-center"><div className="w-2.5 h-2.5 rounded-full bg-amber-500" /></div>
                    <span className="text-sm font-medium text-white">Credit / Debit Card</span>
                    <div className="ml-auto flex gap-1 text-[10px] text-zinc-500">💳</div>
                  </div>
                  <div><label className="text-xs text-zinc-400 block mb-1">Card Number</label><input type="text" placeholder="4242 4242 4242 4242" className={inputClass} /></div>
                  <div className="grid grid-cols-2 gap-3">
                    <div><label className="text-xs text-zinc-400 block mb-1">Expiry</label><input type="text" placeholder="MM/YY" className={inputClass} /></div>
                    <div><label className="text-xs text-zinc-400 block mb-1">CVC</label><input type="text" placeholder="123" className={inputClass} /></div>
                  </div>
                </div>
                {/* Afterpay placeholder */}
                <div className="border border-zinc-700 rounded-xl p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full border-2 border-zinc-600" />
                    <span className="text-sm text-zinc-400">Afterpay</span>
                    <span className="ml-auto text-[10px] text-zinc-500">4 payments of ${(cartTotal / 4).toLocaleString()}</span>
                  </div>
                </div>
                <div className="flex gap-3 pt-2">
                  <button onClick={() => setCheckoutStep("shipping")} className={`${btnOutline} flex-1`}>Back</button>
                  <button onClick={() => setCheckoutStep("confirm")} className={`${btnPrimary} flex-1`}>Review Order</button>
                </div>
              </div>
            )}

            {/* ---- CONFIRM STEP ---- */}
            {checkoutStep === "confirm" && (
              <div className="flex-1 px-5 py-6 space-y-4 overflow-y-auto">
                {orderPlaced ? (
                  /* SUCCESS */
                  <div className="text-center py-12">
                    <div className="text-5xl mb-4">🎉</div>
                    <h3 className="text-xl font-bold text-white mb-2">Order Confirmed!</h3>
                    <p className="text-sm text-zinc-400 mb-1">Order #BH-{Date.now().toString(36).toUpperCase().slice(-6)}</p>
                    <p className="text-xs text-zinc-600">A confirmation email will be sent (demo — no email sent).</p>
                    <button onClick={closeCart} className={`${btnPrimary} mt-6`}>Continue Shopping</button>
                  </div>
                ) : (
                  <>
                    <h3 className="text-sm font-medium text-zinc-400 uppercase tracking-wider">Order Summary</h3>
                    {cart.map((ci) => (
                      <div key={ci.listing.id} className="flex justify-between text-sm">
                        <span className="text-zinc-300 truncate mr-4">{cleanTitle(ci.listing.title)} ×{ci.qty}</span>
                        <span className="text-zinc-200 shrink-0">${(ci.listing.markup_price * ci.qty).toLocaleString()}</span>
                      </div>
                    ))}
                    <div className="border-t border-zinc-700 pt-3 space-y-1">
                      <div className="flex justify-between text-sm"><span className="text-zinc-400">Subtotal</span><span className="text-zinc-200">${cartTotal.toLocaleString()}</span></div>
                      <div className="flex justify-between text-sm"><span className="text-zinc-400">Shipping</span><span className="text-zinc-200">$0.00</span></div>
                      <div className="flex justify-between text-sm font-bold pt-1 border-t border-zinc-700"><span className="text-white">Total</span><span className="text-white">${cartTotal.toLocaleString()} NZD</span></div>
                    </div>
                    <div className="bg-zinc-800/50 rounded-xl p-3 text-xs text-zinc-500 space-y-1">
                      <p>💳 Payment: Credit Card (demo)</p>
                      <p>📦 Shipping: Standard (demo)</p>
                    </div>
                    <div className="flex gap-3 pt-2">
                      <button onClick={() => setCheckoutStep("payment")} className={`${btnOutline} flex-1`}>Back</button>
                      <button onClick={placeOrder} className={`${btnPrimary} flex-1`}>Place Order</button>
                    </div>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* ===== PRODUCT SCHEMA (JSON-LD for AI search) ===== */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org",
        "@type": "ItemList",
        "itemListElement": displayListings.filter(l => l.price_nzd > 0).slice(0, 50).map((item, i) => ({
          "@type": "ListItem",
          "position": i + 1,
          "item": {
            "@type": "Product",
            "name": cleanTitle(item.title) || `${item.brand} ${item.category}`,
            "brand": { "@type": "Brand", "name": item.brand },
            "category": item.category,
            "offers": {
              "@type": "Offer",
              "price": item.markup_price.toFixed(2),
              "priceCurrency": "NZD",
              "availability": "https://schema.org/InStock",
              "url": `https://britishhifivault.co.nz/#shop`
            },
            "description": cleanDescription((item as any).description || ""),
            "image": item.images?.[0] || undefined,
            "productID": item.id
          }
        }))
      })}} />

      {/* ===== FOOTER ===== */}
      <footer className="border-t border-zinc-800 py-6 text-center text-xs text-zinc-600">
        <p>British Hi-Fi Vault · Curated pre-owned British audio equipment</p>
        <p className="mt-1">Stripe & Afterpay — integrated at checkout</p>
      </footer>
    </div>
  );
}