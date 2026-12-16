export default function StoryPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-16">
      <h1 className="text-3xl font-bold text-white mb-2">Our Story</h1>
      <p className="text-zinc-500 mb-12">40 years in British audio — from apprentice to industry founder.</p>

      {/* Timeline */}
      <div className="space-y-12">
        <section>
          <div className="text-xs text-amber-400/80 uppercase tracking-wider mb-2">1986 — The Beginning</div>
          <h2 className="text-lg font-semibold text-white mb-3">Trained by the Pioneers</h2>
          <p className="text-sm text-zinc-400 leading-relaxed">
            Dennis Wickstead entered the British audio industry at a pivotal moment. Trained directly by the engineers and founders who defined the golden age of analogue hi-fi — Roy Gandy at Rega, John Farlowe at Exposure Electronics, Richard Lord at REL Acoustics, Robert Watts at Chord Electronics and DPA, Alan O'Rourke at Ruark Acoustics, and Kevin Edwards at Talk Electronics. This was not classroom theory; it was hands-on apprenticeship with the people who designed the circuits, wound the coils, and voiced the speakers.
          </p>
        </section>

        <section>
          <div className="text-xs text-amber-400/80 uppercase tracking-wider mb-2">The Brands</div>
          <h2 className="text-lg font-semibold text-white mb-3">A Career in British Engineering</h2>
          <p className="text-sm text-zinc-400 leading-relaxed mb-4">
            Over four decades, Dennis has worked professionally with the most respected names in British audio:
          </p>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
            {["Rega", "Linn", "Naim", "Exposure Electronics", "REL Acoustics", "Chord Electronics", "Ruark Acoustics", "Acoustic Energy", "Roksan", "Well Tempered", "DPA Electronics", "Talk Electronics", "Cyrus", "Arcam", "Quad", "Meridian"].map((b) => (
              <span key={b} className="px-3 py-2 text-xs rounded-lg bg-zinc-900 border border-zinc-800 text-zinc-400 text-center hover:text-amber-400 hover:border-zinc-700 transition-colors">{b}</span>
            ))}
          </div>
        </section>

        <section>
          <div className="text-xs text-amber-400/80 uppercase tracking-wider mb-2">Industry Leadership</div>
          <h2 className="text-lg font-semibold text-white mb-3">Building the NZ Audio Dealers Association</h2>
          <p className="text-sm text-zinc-400 leading-relaxed">
            Recognising the need for professional standards in the New Zealand audio industry, Dennis founded the New Zealand Audio Dealers Association (NZADA). He also contributed to the development of the British Audio Dealers Association, helping establish the frameworks that still guide specialist audio retail today.
          </p>
        </section>

        <section>
          <div className="text-xs text-amber-400/80 uppercase tracking-wider mb-2">Beyond Hi-Fi</div>
          <h2 className="text-lg font-semibold text-white mb-3">Mission-Critical Audio Engineering</h2>
          <p className="text-sm text-zinc-400 leading-relaxed">
            Dennis's expertise extends into commercial and government environments. He has engineered audio systems for the New Zealand Police, the Samoan Parliament, and the New Zealand Parliament — environments where failure is not an option. As a certified Dante Audio Engineer, he bridges the gap between pure analogue tradition and modern networked audio distribution.
          </p>
        </section>

        <section>
          <div className="text-xs text-amber-400/80 uppercase tracking-wider mb-2">Today</div>
          <h2 className="text-lg font-semibold text-white mb-3">British Hi-Fi Vault</h2>
          <p className="text-sm text-zinc-400 leading-relaxed">
            This site brings together everything Dennis has learned: curating the finest pre-owned British equipment, offering expert consultations, and helping a new generation of listeners discover what makes British hi-fi special. Every piece listed here has been evaluated through the lens of 40 years of hands-on experience.
          </p>
          <div className="mt-6 bg-amber-500/5 border border-amber-500/10 rounded-xl p-5">
            <p className="text-sm text-zinc-300 italic leading-relaxed">
              "In an industry obsessed with doing everything adequately, we choose to do one thing flawlessly. The current market is flooded with installations that suffer from a lack of true expertise — we reject that compromise."
            </p>
            <p className="text-xs text-zinc-600 mt-2">— Dennis Wickstead</p>
          </div>
        </section>
      </div>
    </div>
  );
}