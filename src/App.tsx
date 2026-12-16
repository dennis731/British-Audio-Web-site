import { useState, useEffect, useCallback } from "react";
import Storefront from "./components/Storefront";
import ConsultPage from "./components/ConsultPage";
import StoryPage from "./components/StoryPage";
import BlogPage from "./components/BlogPage";

/* ------------------------------------------------------------------ */
/*  Simple hash router — ponytail: no react-router dep                 */
/* ------------------------------------------------------------------ */

type Page = "home" | "shop" | "consult" | "story" | "blog";

function useHashRoute(): [Page, (p: Page) => void] {
  const [page, setPage] = useState<Page>(() => {
    const h = window.location.hash.replace("#", "");
    if (h === "shop" || h === "consult" || h === "story" || h === "blog") return h;
    return "home";
  });

  useEffect(() => {
    const onHash = () => {
      const h = window.location.hash.replace("#", "");
      if (h === "shop" || h === "consult" || h === "story") setPage(h);
      else setPage("home");
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  const navigate = useCallback((p: Page) => {
    window.location.hash = p === "home" ? "" : p;
  }, []);

  return [page, navigate];
}

/* ------------------------------------------------------------------ */
/*  Shared nav                                                         */
/* ------------------------------------------------------------------ */

function Nav({ page, navigate }: { page: Page; navigate: (p: Page) => void }) {
  const links: { page: Page; label: string }[] = [
    { page: "home", label: "Home" },
    { page: "shop", label: "Shop" },
    { page: "consult", label: "Consultation" },
    { page: "story", label: "Our Story" },
    { page: "blog", label: "Journal" },
  ];

  return (
    <nav className="border-b border-zinc-800 bg-zinc-900/95 backdrop-blur sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <button onClick={() => navigate("home")} className="text-lg font-bold tracking-tight text-white hover:text-amber-400 transition-colors">
          British Hi-Fi Vault
        </button>
        <div className="flex items-center gap-1">
          {links.map((l) => (
            <button
              key={l.page}
              onClick={() => navigate(l.page)}
              className={`px-4 py-2 text-sm rounded-lg transition-colors ${
                page === l.page
                  ? "bg-amber-500/10 text-amber-300 font-medium"
                  : "text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800"
              }`}
            >
              {l.label}
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
}

/* ------------------------------------------------------------------ */
/*  Home page                                                          */
/* ------------------------------------------------------------------ */

function HomePage({ navigate }: { navigate: (p: Page) => void }) {
  return (
    <div>
      {/* Hero */}
      <section className="py-20 md:py-32 text-center px-4">
        <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white mb-6 max-w-3xl mx-auto leading-tight">
          Curated British Hi-Fi,{" "}
          <span className="text-amber-400">Backed by 40 Years</span> of Expertise
        </h1>
        <p className="text-lg text-zinc-400 max-w-xl mx-auto mb-10">
          Hand-selected pre-owned equipment from Rega, Linn, Naim, KEF, Chord, Bowers & Wilkins, and more. Every piece vetted by an analogue audio specialist who trained alongside the pioneers of British audio.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <button onClick={() => navigate("shop")} className="px-6 py-3 rounded-lg bg-amber-500 text-black font-medium hover:bg-amber-400 transition-colors">
            Browse Equipment
          </button>
          <button onClick={() => navigate("consult")} className="px-6 py-3 rounded-lg border border-zinc-600 text-zinc-300 font-medium hover:border-zinc-400 hover:text-white transition-colors">
            Book a Consultation
          </button>
        </div>
      </section>

      {/* Trust / Credibility */}
      <section className="max-w-6xl mx-auto px-4 py-16 border-t border-zinc-800">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { value: "40+", label: "Years Experience" },
            { value: "NZADA", label: "Founded NZ Audio Dealers Assn" },
            { value: "Dante", label: "Certified Audio Engineer" },
            { value: "100%", label: "British Audio Focus" },
          ].map((s) => (
            <div key={s.label}>
              <div className="text-2xl md:text-3xl font-bold text-amber-400 mb-1">{s.value}</div>
              <div className="text-xs text-zinc-500">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Brands worked with */}
      <section className="max-w-6xl mx-auto px-4 py-16 border-t border-zinc-800">
        <h2 className="text-sm uppercase tracking-widest text-zinc-500 text-center mb-8">Trained & Worked Alongside</h2>
        <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-zinc-400 text-sm">
          {["Rega", "Linn", "Naim", "Exposure Electronics", "REL Acoustics", "Chord Electronics", "Ruark Acoustics", "Acoustic Energy", "Roksan", "Well Tempered", "DPA Electronics", "Talk Electronics"].map((b) => (
            <span key={b} className="hover:text-amber-400 transition-colors">{b}</span>
          ))}
        </div>
        <p className="text-xs text-zinc-600 text-center mt-6 max-w-lg mx-auto">
          Trained directly by Roy Gandy (Rega), John Farlowe (Exposure), Richard Lord (REL), Robert Watts (Chord/DPA), Alan O'Rourke (Ruark), and Kevin Edwards (Talk Electronics).
        </p>
      </section>

      {/* FAQ for AI search */}
      <section className="max-w-3xl mx-auto px-4 py-16 border-t border-zinc-800">
        <h2 className="text-xl font-bold text-white mb-8 text-center">Common Questions</h2>
        <div className="space-y-6">
          {[
            { q: "What cartridge should I choose for my Rega turntable?", a: "Cartridge selection depends on your Rega model, tonearm, and phono stage. The Rega Exact is a natural match, while the Ortofon 2M series offers excellent alternatives. For serious performance, moving-coil cartridges from Hana or Audio-Technica pair beautifully with Rega's RB tonearms. Book a consultation and I'll match the perfect cartridge to your system." },
            { q: "How do I build a British hi-fi system from scratch?", a: "Start with your source — turntable, streamer, or CD player. Add an integrated amplifier from Rega, Naim, or Cyrus. Pair with British speakers from KEF, Bowers & Wilkins, or ProAc. The magic is in system matching: impedance, sensitivity, and room acoustics all matter. I've been building systems for 40 years — let me help you get it right." },
            { q: "What's the difference between MM and MC cartridges?", a: "Moving Magnet (MM) cartridges output ~3-5mV and work with any standard phono stage. Moving Coil (MC) cartridges output ~0.2-0.5mV and need a dedicated MC phono stage or step-up transformer, but reward you with superior detail retrieval, faster transients, and a wider soundstage. Your tonearm's effective mass determines which cartridge type will perform optimally." },
            { q: "Do you ship audio equipment within New Zealand?", a: "Yes — we ship nationwide. Every piece is professionally packed and insured. Local pickup is also available in the Northland area." },
          ].map((faq, i) => (
            <details key={i} className="group border border-zinc-800 rounded-xl">
              <summary className="px-5 py-4 cursor-pointer text-sm font-medium text-zinc-300 group-open:text-white select-none">{faq.q}</summary>
              <p className="px-5 pb-4 text-sm text-zinc-500 leading-relaxed">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="text-center py-16 px-4 border-t border-zinc-800">
        <h2 className="text-2xl font-bold text-white mb-4">Ready to Build Your System?</h2>
        <p className="text-zinc-500 mb-8 max-w-md mx-auto">Book a one-on-one consultation. Turntable setup, cartridge matching, system building — draw on 40 years of hands-on experience.</p>
        <button onClick={() => navigate("consult")} className="px-6 py-3 rounded-lg bg-amber-500 text-black font-medium hover:bg-amber-400 transition-colors">
          Book a Consultation
        </button>
      </section>

      {/* Newsletter */}
      <section className="max-w-xl mx-auto px-4 py-16 border-t border-zinc-800 text-center">
        <h2 className="text-xl font-bold text-white mb-2">New Listings, Straight to Your Inbox</h2>
        <p className="text-sm text-zinc-500 mb-6">Be the first to know when new British audio gear drops. We'll email you weekly — no spam, just hi-fi.</p>
        <form onSubmit={(e) => { e.preventDefault(); const el = document.getElementById("nl-email") as HTMLInputElement; if (el?.value) { const subs = JSON.parse(localStorage.getItem("british_hifi_subscribers") || "[]"); subs.push({ email: el.value, joined: new Date().toISOString() }); localStorage.setItem("british_hifi_subscribers", JSON.stringify(subs)); el.value = ""; el.placeholder = "Subscribed! 🎵"; } }} className="flex gap-3 max-w-md mx-auto">
          <input id="nl-email" type="email" placeholder="your@email.com" className="flex-1 px-4 py-2.5 text-sm bg-zinc-800 border border-zinc-700 rounded-lg text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-amber-500/50" />
          <button type="submit" className="px-5 py-2.5 rounded-lg bg-amber-500 text-black font-medium text-sm hover:bg-amber-400 transition-colors shrink-0">Subscribe</button>
        </form>
        <p className="text-[10px] text-zinc-600 mt-3">No spam. Unsubscribe anytime. Powered by Resend.</p>
      </section>

      <footer className="border-t border-zinc-800 py-6 text-center text-xs text-zinc-600">
        <p>British Hi-Fi Vault · Curated pre-owned British audio equipment</p>
        <p className="mt-1">Stripe & Afterpay available at checkout · Consultations by Dennis Wickstead — 40 years in audio</p>
      </footer>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  App                                                                */
/* ------------------------------------------------------------------ */

export default function App() {
  const [page, navigate] = useHashRoute();

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans">
      <Nav page={page} navigate={navigate} />
      {page === "home" && <HomePage navigate={navigate} />}
      {page === "shop" && <Storefront />}
      {page === "consult" && <ConsultPage />}
      {page === "story" && <StoryPage />}
      {page === "blog" && <BlogPage />}
    </div>
  );
}