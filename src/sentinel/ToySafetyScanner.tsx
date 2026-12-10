// Figma: "Uploaded - Toy Safety Scanner" (component 6:2)
// Web (Tailwind) version of the uploaded Sentinel scanner screen.
// Photos are placeholders in this version; the uploaded HTML used external image URLs.
export function ToySafetyScanner() {
  return (
    <div className="bg-surface font-body text-on-surface min-h-screen">
      <nav className="fixed top-0 w-full z-50 bg-[#fbf9f6]/80 backdrop-blur-md border-b border-[#051842]/10 shadow-sm flex justify-between items-center px-6 py-4">
        <div className="flex items-center gap-4">
          <span className="material-symbols-outlined text-[#051842]">menu</span>
          <span className="font-headline text-2xl italic font-semibold text-[#051842]">The Sentinel</span>
        </div>
        <div className="w-8 h-8 rounded-full bg-surface-container-highest border border-outline-variant/20" />
      </nav>

      <main className="pt-24 pb-32 px-6 max-w-2xl mx-auto min-h-screen relative">
        <header className="mb-12 relative z-10">
          <p className="font-label text-xs uppercase tracking-[0.2em] text-on-surface-variant mb-2">Digital Curator v2.4</p>
          <h1 className="font-headline text-4xl lg:text-5xl font-medium tracking-tight leading-tight">
            Identify &amp; <br />
            <span className="italic text-secondary">Protect.</span>
          </h1>
          <div className="w-12 h-[1px] bg-outline-variant/30 mt-6" />
        </header>

        <section className="space-y-10 relative z-10">
          <div className="relative aspect-[4/5] bg-surface-container-low overflow-hidden editorial-shadow">
            <div className="absolute inset-0 flex items-center justify-center text-xs text-on-surface-variant/60">
              [Product photo: image not transferred]
            </div>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <div className="w-64 h-40 border-2 border-surface-container-lowest/50 relative">
                <div className="absolute -top-1 -left-1 w-4 h-4 border-t-4 border-l-4 border-secondary" />
                <div className="absolute -top-1 -right-1 w-4 h-4 border-t-4 border-r-4 border-secondary" />
                <div className="absolute -bottom-1 -left-1 w-4 h-4 border-b-4 border-l-4 border-secondary" />
                <div className="absolute -bottom-1 -right-1 w-4 h-4 border-b-4 border-r-4 border-secondary" />
                <div className="absolute top-1/2 left-0 w-full h-[1px] bg-secondary/60" />
              </div>
              <p className="mt-8 font-label text-surface-container-lowest text-sm bg-primary/40 backdrop-blur-md px-4 py-1 tracking-widest uppercase">
                Align Barcode
              </p>
            </div>
            <div className="absolute bottom-6 left-6 right-6 flex justify-between items-center">
              <button className="bg-surface-container-lowest/90 backdrop-blur-sm p-3 text-on-surface">Flash</button>
              <button className="bg-surface-container-lowest px-6 py-3 font-label text-xs uppercase tracking-widest text-on-surface">
                Take Photos Instead
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8">
            <div className="p-8 bg-error-container/40 flex flex-col md:flex-row gap-6 items-start relative overflow-hidden">
              <div className="flex-shrink-0 w-12 h-12 bg-error text-on-error flex items-center justify-center">!</div>
              <div className="flex-1">
                <h3 className="font-headline text-2xl mb-2 text-on-error-container">RECALLED. Stop using this toy.</h3>
                <p className="font-body text-on-surface-variant leading-relaxed max-w-md">
                  Model #8821 detected. Recall issued Oct 2023 due to small parts hazard.
                </p>
                <button className="mt-6 px-6 py-3 bg-error text-on-error font-label text-xs uppercase tracking-widest">
                  What do I do?
                </button>
              </div>
            </div>

            <div className="p-8 bg-tertiary-fixed/30 border-l-4 border-tertiary-fixed-dim flex flex-col md:flex-row gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-tertiary-fixed-dim text-on-tertiary-container flex items-center justify-center">?</div>
              <div className="flex-1">
                <h3 className="font-headline text-2xl mb-2">Partial Match Found</h3>
                <p className="font-body text-on-surface-variant leading-relaxed">
                  A similar toy was recalled. Check the production date stamp near the battery compartment.
                </p>
                <button className="mt-6 font-label text-xs uppercase tracking-widest text-on-tertiary-fixed-variant border-b border-on-tertiary-fixed-variant/30 pb-1">
                  See details
                </button>
              </div>
            </div>

            <div className="p-8 bg-secondary-container/40 flex flex-col md:flex-row gap-6 items-start">
              <div className="flex-shrink-0 w-12 h-12 bg-secondary text-on-secondary flex items-center justify-center">OK</div>
              <div className="flex-1">
                <h3 className="font-headline text-2xl mb-2 text-on-secondary-container">No recall found.</h3>
                <p className="font-body text-on-surface-variant leading-relaxed">
                  This product currently meets all safety standards in our active database.
                </p>
                <div className="mt-6 flex gap-4">
                  <button className="px-6 py-3 bg-secondary text-on-secondary font-label text-xs uppercase tracking-widest">Save this toy</button>
                  <button className="px-6 py-3 border border-outline-variant/30 font-label text-xs uppercase tracking-widest">Add to Nursery</button>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-12 gap-6">
            <div className="col-span-12 md:col-span-7 bg-surface-container-low p-8">
              <h4 className="font-headline text-xl mb-4">Recent Ledger Entries</h4>
              <ul className="space-y-4">
                <li className="flex justify-between items-center border-b border-outline-variant/10 pb-2">
                  <span className="font-label text-sm">Plush Giraffe (Safe)</span>
                  <span className="font-label text-xs text-on-surface-variant/60">2m ago</span>
                </li>
                <li className="flex justify-between items-center border-b border-outline-variant/10 pb-2">
                  <span className="font-label text-sm">Blocks Set (Recalled)</span>
                  <span className="font-label text-xs text-on-surface-variant/60">1h ago</span>
                </li>
              </ul>
            </div>
            <div className="col-span-12 md:col-span-5 flex flex-col justify-center">
              <p className="italic text-on-surface-variant font-headline text-lg leading-relaxed">
                &ldquo;The safety of our children is a permanent record, not a temporary concern.&rdquo;
              </p>
            </div>
          </div>
        </section>
      </main>

      <nav className="fixed bottom-0 w-full z-50 bg-[#fbf9f6] border-t border-[#f5f3f0] flex justify-around items-center px-8 pb-6 pt-2">
        <a className="flex flex-col items-center text-[#4a5d4e] border-t-2 border-[#4a5d4e] pt-2" href="#">Scanner</a>
        <a className="flex flex-col items-center text-[#1b1c1a]/40 pt-2" href="#">Recalls</a>
        <a className="flex flex-col items-center text-[#1b1c1a]/40 pt-2" href="#">Community</a>
      </nav>
    </div>
  );
}
