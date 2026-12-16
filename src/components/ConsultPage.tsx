import { useState } from "react";

/* ------------------------------------------------------------------ */
/*  Types                                                              */
/* ------------------------------------------------------------------ */

type Booking = {
  name: string;
  email: string;
  phone: string;
  topic: string;
  date: string;
  timeSlot: string;
  message: string;
  submittedAt: string;
};

const TOPICS = [
  "System Design & Matching",
  "Cartridge Selection & Setup",
  "Turntable Advice & Setup",
  "British Amplifier & Speaker Matching",
  "Vinyl Playback Optimisation",
  "Dante / Multi-Room Audio",
  "General Hi-Fi Consultation",
];

const TIME_SLOTS = [
  "09:00 – 10:00",
  "10:00 – 11:00",
  "11:00 – 12:00",
  "13:00 – 14:00",
  "14:00 – 15:00",
  "15:00 – 16:00",
  "16:00 – 17:00",
];

const inputClass = "w-full px-3 py-2.5 text-sm bg-zinc-800 border border-zinc-700 rounded-lg text-zinc-200 placeholder-zinc-500 focus:outline-none focus:border-amber-500/50";
const labelClass = "text-xs text-zinc-400 block mb-1.5";

/* ------------------------------------------------------------------ */
/*  ConsultPage                                                        */
/* ------------------------------------------------------------------ */

export default function ConsultPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", topic: TOPICS[0], date: "", timeSlot: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const update = (field: string, value: string) => setForm((f) => ({ ...f, [field]: value }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.date || !form.timeSlot) {
      setError("Please fill in all required fields.");
      return;
    }
    setError("");

    const booking: Booking = { ...form, submittedAt: new Date().toISOString() };

    // ponytail: store bookings in localStorage until backend is ready
    const existing = JSON.parse(localStorage.getItem("british_hifi_bookings") || "[]");
    existing.push(booking);
    localStorage.setItem("british_hifi_bookings", JSON.stringify(existing));

    setSubmitted(true);
  };

  /* ---- success state ---- */
  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-24 text-center">
        <div className="text-5xl mb-6">🎵</div>
        <h2 className="text-2xl font-bold text-white mb-4">Consultation Requested</h2>
        <p className="text-zinc-400 mb-2">Thank you, {form.name}. Dennis will be in touch within 24 hours to confirm your session.</p>
        <p className="text-sm text-zinc-600 mb-8">
          {form.topic} · {form.date} at {form.timeSlot}
        </p>
        <div className="bg-zinc-800/50 rounded-xl p-5 text-left text-sm text-zinc-500 space-y-2 max-w-md mx-auto">
          <p className="text-amber-400/80 text-xs uppercase tracking-wider mb-2">What to expect</p>
          <p>· 45–60 minute one-on-one video or phone call</p>
          <p>· Personalised recommendations based on your system and goals</p>
          <p>· Follow-up notes with specific product suggestions</p>
          <p>· No obligation — advice comes first, sales second</p>
        </div>
        <button onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", topic: TOPICS[0], date: "", timeSlot: "", message: "" }); }} className="mt-8 px-5 py-2.5 rounded-lg border border-zinc-600 text-zinc-300 hover:border-zinc-400 transition-colors text-sm">
          Book Another
        </button>
      </div>
    );
  }

  /* ---- form ---- */
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-3xl font-bold text-white mb-4">Book a Hi-Fi Consultation</h1>
        <p className="text-zinc-400 max-w-lg mx-auto">
          Draw on 40 years of hands-on experience with the world's finest British audio brands. Whether you're building a system from scratch, matching a cartridge, or optimising your vinyl playback — I'm here to help.
        </p>
      </div>

      <div className="grid md:grid-cols-5 gap-10">
        {/* Form */}
        <div className="md:col-span-3">
          <form onSubmit={handleSubmit} className="space-y-5">
            {error && <div className="bg-red-500/10 border border-red-500/20 rounded-lg px-4 py-3 text-sm text-red-400">{error}</div>}

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Full Name *</label>
                <input type="text" value={form.name} onChange={(e) => update("name", e.target.value)} placeholder="Your name" className={inputClass} required />
              </div>
              <div>
                <label className={labelClass}>Email *</label>
                <input type="email" value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="you@email.com" className={inputClass} required />
              </div>
            </div>

            <div>
              <label className={labelClass}>Phone</label>
              <input type="tel" value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="+64 21 123 4567" className={inputClass} />
            </div>

            <div>
              <label className={labelClass}>Consultation Topic</label>
              <select value={form.topic} onChange={(e) => update("topic", e.target.value)} className={inputClass}>
                {TOPICS.map((t) => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={labelClass}>Preferred Date *</label>
                <input type="date" value={form.date} onChange={(e) => update("date", e.target.value)} min={new Date().toISOString().split("T")[0]} className={inputClass} required />
              </div>
              <div>
                <label className={labelClass}>Preferred Time *</label>
                <select value={form.timeSlot} onChange={(e) => update("timeSlot", e.target.value)} className={inputClass} required>
                  <option value="">Select a time</option>
                  {TIME_SLOTS.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
            </div>

            <div>
              <label className={labelClass}>Tell me about your system or what you're looking for</label>
              <textarea value={form.message} onChange={(e) => update("message", e.target.value)} placeholder="E.g., I have a Rega Planar 3 with the standard cartridge and I'm looking to upgrade. I listen mostly to jazz and classical..." rows={4} className={inputClass} />
            </div>

            <button type="submit" className="w-full py-3 rounded-lg bg-amber-500 text-black font-medium hover:bg-amber-400 transition-colors text-sm">
              Request Consultation
            </button>

            <p className="text-[10px] text-zinc-600 text-center">No obligation. You'll receive a confirmation within 24 hours. Consultations are typically 45–60 minutes via phone or video call.</p>
          </form>
        </div>

        {/* Sidebar — expertise */}
        <div className="md:col-span-2 space-y-6">
          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
            <h3 className="text-sm font-medium text-amber-400/80 uppercase tracking-wider mb-3">Your Consultant</h3>
            <p className="text-sm text-zinc-300 font-medium">Dennis Wickstead</p>
            <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
              Analogue audio specialist with 40 years of hands-on experience. Trained alongside the pioneers of British hi-fi. Founded the NZ Audio Dealers Association and helped develop the British Audio Dealers Association.
            </p>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
            <h3 className="text-sm font-medium text-amber-400/80 uppercase tracking-wider mb-3">Brands I've Worked With</h3>
            <div className="flex flex-wrap gap-2">
              {["Rega", "Linn", "Naim", "Exposure", "REL", "Chord", "Ruark", "Acoustic Energy", "Roksan", "Well Tempered", "DPA", "Talk Electronics"].map((b) => (
                <span key={b} className="px-2 py-1 text-[11px] rounded bg-zinc-800 text-zinc-400">{b}</span>
              ))}
            </div>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-5">
            <h3 className="text-sm font-medium text-amber-400/80 uppercase tracking-wider mb-3">What I Can Help With</h3>
            <ul className="text-xs text-zinc-500 space-y-2">
              <li>· Turntable & tonearm setup and calibration</li>
              <li>· Cartridge matching (MM & MC) for any budget</li>
              <li>· British amplifier & speaker system design</li>
              <li>· Vinyl playback optimisation</li>
              <li>· Dante / multi-room audio engineering</li>
              <li>· Refurbished equipment sourcing & advice</li>
            </ul>
          </div>

          <div className="bg-amber-500/5 border border-amber-500/10 rounded-xl p-5">
            <p className="text-xs text-zinc-400 leading-relaxed italic">
              "In an industry obsessed with doing everything adequately, we choose to do one thing flawlessly. The current market is flooded with installations that suffer from a lack of true expertise — we reject that compromise."
            </p>
            <p className="text-[10px] text-zinc-600 mt-2">— Dennis Wickstead, Pacific Coast Audio</p>
          </div>
        </div>
      </div>
    </div>
  );
}