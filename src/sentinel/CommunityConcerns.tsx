// Figma: "Uploaded - Community Concerns" (component 6:3)
// Web (Tailwind) version of the uploaded Sentinel community screen.
// Photos are placeholders in this version.
type Concern = { source: string; hub: string; title: string; quote: string; comments: string; action: string };

const CONCERNS: Concern[] = [
  {
    source: 'Amazon Verified',
    hub: 'Reporting Hub / Nursery Essentials',
    title: 'Everglow Timber Stacking Rings',
    quote: 'Reports of wood splinters appearing after two weeks of normal play. Several parents noted the adhesive failing on the smallest ring.',
    comments: '42 Comments',
    action: 'View Thread',
  },
  {
    source: 'r/ParentingTech',
    hub: 'Reporting Hub / Electronics',
    title: 'Lulla-By Smart Monitor Pro 2',
    quote: 'Users on r/ParentingTech reporting the battery unit overheating while plugged in overnight. Three reports of casing warping.',
    comments: '128 Comments',
    action: 'Analyze Risks',
  },
];

export function CommunityConcerns() {
  return (
    <div className="bg-background font-body text-on-background min-h-screen">
      <header className="fixed top-0 w-full z-50 bg-[#fbf9f6]/80 backdrop-blur-md border-b border-[#051842]/10 shadow-sm">
        <div className="flex justify-between items-center px-6 py-4 w-full">
          <span className="material-symbols-outlined">menu</span>
          <h1 className="font-headline text-2xl italic font-semibold text-[#051842]">The Sentinel</h1>
          <div className="w-10 h-10 rounded-full overflow-hidden border border-outline-variant/20" />
        </div>
      </header>

      <main className="pt-24 pb-32 px-6 max-w-4xl mx-auto">
        <header className="mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-tertiary-fixed text-on-tertiary-fixed-variant rounded-sm text-[0.7rem] uppercase tracking-[0.15em] font-semibold">
            Community Intelligence
          </div>
          <h2 className="font-headline text-4xl md:text-5xl text-on-surface font-medium leading-[1.1] tracking-tight">
            Not officially recalled &mdash; reported by parents online
          </h2>
          <p className="font-body text-on-surface-variant max-w-2xl text-lg leading-relaxed">
            An aggregate ledger of emerging safety concerns from Amazon, Reddit, and independent parenting forums. Verified by our editorial team for consistency.
          </p>
        </header>

        <div className="space-y-16">
          {CONCERNS.map((c) => (
            <article key={c.title} className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              <div className="md:col-span-5 relative">
                <div className="aspect-[4/5] bg-surface-container-high flex items-center justify-center text-xs text-on-surface-variant/60">
                  [Photo: image not transferred]
                </div>
                <div className="absolute -bottom-4 -right-4 bg-surface-container-lowest p-4 shadow-xl border border-outline-variant/10">
                  <span className="font-label text-xs font-bold tracking-widest uppercase text-on-tertiary-fixed-variant">{c.source}</span>
                </div>
              </div>
              <div className="md:col-span-7 pt-4 md:pt-12">
                <span className="font-label text-xs text-on-surface-variant/60 uppercase tracking-widest mb-3 block">{c.hub}</span>
                <h3 className="font-headline text-2xl mb-4 text-on-surface leading-snug">{c.title}</h3>
                <div className="p-5 bg-tertiary-fixed/30 border-l-4 border-tertiary-fixed-dim mb-6">
                  <p className="font-body text-on-tertiary-fixed italic text-lg leading-relaxed">&ldquo;{c.quote}&rdquo;</p>
                </div>
                <div className="flex items-center justify-between border-t border-outline-variant/15 pt-6">
                  <span className="font-label text-sm text-on-surface-variant">{c.comments}</span>
                  <button className="text-on-primary-fixed-variant font-label text-sm font-semibold hover:underline underline-offset-4">
                    {c.action}
                  </button>
                </div>
              </div>
            </article>
          ))}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-8">
            <article className="bg-surface-container-low p-8 border border-tertiary-fixed-dim/20">
              <div className="bg-tertiary-fixed px-2 py-0.5 rounded text-[0.6rem] font-bold uppercase tracking-tighter inline-block mb-6">Reported Today</div>
              <h3 className="font-headline text-xl mb-3">Soft-Breeze Portable Fan</h3>
              <p className="font-body text-sm text-on-surface-variant mb-6 leading-relaxed">
                Reports of finger guards being too wide for infants under 6 months. High frequency of reports on local parenting blogs.
              </p>
              <div className="text-xs font-label uppercase tracking-widest text-on-surface-variant">Source: Local Blogs &middot; 12 reports</div>
            </article>
            <article className="bg-surface-container-low p-8 border border-tertiary-fixed-dim/20">
              <div className="bg-tertiary-fixed px-2 py-0.5 rounded text-[0.6rem] font-bold uppercase tracking-tighter inline-block mb-6">Verified Link</div>
              <h3 className="font-headline text-xl mb-3">Aqua-Float Bath Seat</h3>
              <p className="font-body text-sm text-on-surface-variant mb-6 leading-relaxed">
                Suction cups failing on textured tile surfaces. Consensus reached in &ldquo;Moms of Seattle&rdquo; Facebook group and verified by 3 Amazon reviews.
              </p>
              <div className="text-xs font-label uppercase tracking-widest text-on-surface-variant">Source: FB Groups &middot; 89 reports</div>
            </article>
          </div>
        </div>

        <section className="mt-24 p-12 bg-on-primary-fixed text-surface text-center">
          <h4 className="font-headline text-3xl mb-4 italic">Have a concern we missed?</h4>
          <p className="font-body text-surface/70 mb-8 max-w-md mx-auto">
            Help protect the community by submitting a report of a faulty or dangerous product you&apos;ve encountered.
          </p>
          <button className="bg-surface text-on-primary-fixed px-8 py-4 font-label font-bold uppercase tracking-[0.2em] text-xs">Submit Report</button>
        </section>
      </main>

      <nav className="fixed bottom-0 w-full z-50 bg-[#fbf9f6] flex justify-around items-center px-8 pb-6 pt-2">
        <a className="flex flex-col items-center text-[#1b1c1a]/40 pt-2" href="#">Scanner</a>
        <a className="flex flex-col items-center text-[#1b1c1a]/40 pt-2" href="#">Recalls</a>
        <a className="flex flex-col items-center text-[#4a5d4e] border-t-2 border-[#4a5d4e] pt-2" href="#">Community</a>
      </nav>
    </div>
  );
}
