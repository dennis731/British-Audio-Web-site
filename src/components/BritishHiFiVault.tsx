import React, { useState, useMemo } from 'react';
import listingsData from '../data/listings.json';

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=800&q=80';

export default function BritishHiFiVault() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('All');

  const filteredListings = useMemo(() => {
    return listingsData.filter((item) => {
      const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                            item.brand.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesBrand = selectedBrand === 'All' || item.brand.toLowerCase() === selectedBrand.toLowerCase();
      return matchesSearch && matchesBrand;
    });
  }, [searchTerm, selectedBrand]);

  const brandsList = Array.from(new Set(listingsData.map((item) => item.brand)));

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6">
      <header className="max-w-7xl mx-auto mb-8 flex flex-col md:flex-row justify-between items-center gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-3xl font-bold text-amber-500">British Hi-Fi Vault</h1>
          <p className="text-sm text-slate-400 mt-1">
            Tracking {listingsData.length} active NZ marketplace listings
          </p>
        </div>
        <div className="flex gap-3 w-full md:w-auto">
          <input
            type="text"
            placeholder="Search Rega, Naim, Sondek LP12, speakers..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full md:w-80 h-10 px-4 rounded-xl border border-slate-800 bg-slate-900 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500"
          />
        </div>
      </header>

      <main className="max-w-7xl mx-auto">
        {/* Brand Filter Chips */}
        <div className="flex flex-wrap gap-2 mb-8">
          <button
            onClick={() => setSelectedBrand('All')}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
              selectedBrand === 'All' ? 'bg-amber-500 text-slate-950' : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
            }`}
          >
            All Marques
          </button>
          {brandsList.map((brand) => (
            <button
              key={brand}
              onClick={() => setSelectedBrand(brand)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                selectedBrand === brand ? 'bg-amber-500 text-slate-950' : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
              }`}
            >
              {brand}
            </button>
          ))}
        </div>

        {/* Listings Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredListings.map((item) => {
            const displayImg = item.images && item.images.length > 0 && item.images[0] !== '' 
              ? item.images[0] 
              : FALLBACK_IMAGE;

            return (
              <div 
                key={item.id} 
                className="bg-slate-900/90 border border-slate-800 rounded-xl overflow-hidden hover:border-amber-500/50 transition-all flex flex-col"
              >
                <div className="h-48 w-full bg-slate-950 overflow-hidden relative">
                  <img
                    src={displayImg}
                    alt={item.title}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = FALLBACK_IMAGE;
                    }}
                  />
                  <span className="absolute top-3 left-3 bg-slate-950/80 backdrop-blur-md border border-slate-700 text-amber-400 text-xs px-2.5 py-1 rounded-md font-semibold">
                    {item.brand}
                  </span>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-semibold text-slate-100 text-sm line-clamp-2 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-400 mb-3">{item.category}</p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-slate-800/80 mt-auto">
                    <span className="text-amber-500 font-bold text-base">{item.price}</span>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs bg-slate-800 hover:bg-slate-700 text-slate-200 px-3 py-1.5 rounded-lg transition-colors"
                    >
                      View Listing
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </main>
    </div>
  );
}
