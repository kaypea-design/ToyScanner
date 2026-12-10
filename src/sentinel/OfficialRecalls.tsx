// Figma: "Uploaded - Official Recalls" (component 6:4)
// Web (Tailwind) version of the uploaded Sentinel recalls registry screen.
// Photos are placeholders in this version.
type Recall = { severity: string; severityClass: string; date: string; title: string; body: string; jurisdiction: string };

const RECALLS: Recall[] = [
  {
    severity: 'Critical Danger',
    severityClass: 'bg-error-container text-on-error-container',
    date: 'October 24, 2023',
    title: 'Lumi-Soft Sleep Soother',
    body: 'Internal battery components may overheat when left charging for extended periods, posing a significant fire hazard in nursery environments.',
    jurisdiction: 'Canada, USA',
  },
  {
    severity: 'Moderate Risk',
    severityClass: 'bg-tertiary-fixed text-on-tertiary-fixed',
    date: 'September 12, 2023',
    title: 'Geo-Stacker Educational Sets',
    body: 'The blue triangular piece fails standard compression tests and may fracture into sharp fragments, creating a potential laceration risk.',
    jurisdiction: 'USA',
  },
  {
    severity: 'Safety Advisory',
    severityClass: 'bg-secondary-container text-on-secondary-container',
    date: 'August 29, 2023',
    title: 'Velvet-Touch Teething Rings',
    body: "Surface finish may peel after repeated sterilization cycles; while non-toxic, the material does not meet the brand's long-term durability standards.",
    jurisdiction: 'Canada',
  },
];

export function OfficialRecalls() {
  return (
    <div className="bg-background text-on-surface font-body min-h-screen">
      <header className="fixed top-0 w-full z-50 bg-[#fbf9f6]/80 backdrop-blur-md border-b border-[#051842]/10 shadow-sm">
        <div className="flex justify-between items-center px-6 py-4 w-full max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            <span className="material-symbols-outlined">menu</span>
            <h1 className="font-headline text-2xl italic font-semibold text-[#051842]">The Sentinel</h1>
          </div>
          <div className="w-8 h-8 rounded-full bg-surface-container-highest border border-outline-variant/20" />
        </div>
      </header>

      <main className="pt-24 pb-32 px-6 max-w-5xl mx-auto">
        <section className="mb-16 mt-8">
          <p className="font-label text-xs uppercase tracking-[0.2em] text-on-surface-variant mb-4">Registry of Hazards</p>
          <h2 className="font-headline text-5xl md:text-6xl font-medium tracking-tight text-on-primary-fixed mb-6">Official Recalls</h2>
          <div className="h-px w-24 bg-on-primary-fixed/20 mb-8" />
          <p className="font-headline text-xl italic text-on-surface-variant max-w-2xl leading-relaxed">
            A curated ledger of safety directives issued by national health authorities, meticulously verified for your family&apos;s protection.
          </p>
        </section>

        <section className="mb-12 flex flex-col gap-8 bg-surface-container-low p-8 rounded-lg">
          <div>
            <label className="font-label text-[10px] uppercase tracking-widest text-on-surface-variant/70 mb-2 block">Region of Jurisdiction</label>
            <div className="flex gap-4">
              <button className="px-5 py-2 text-sm font-medium bg-surface-container-highest border-b-2 border-primary text-primary">Both</button>
              <button className="px-5 py-2 text-sm font-medium text-on-surface-variant">Canada</button>
              <button className="px-5 py-2 text-sm font-medium text-on-surface-variant">USA</button>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <span className="flex items-center gap-2 px-4 py-2 bg-surface-container-lowest border border-outline-variant/10 shadow-sm text-xs font-semibold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-error" />Critical
            </span>
            <span className="flex items-center gap-2 px-4 py-2 bg-surface-container-lowest border border-outline-variant/10 shadow-sm text-xs font-semibold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-tertiary-fixed-dim" />Moderate
            </span>
            <span className="flex items-center gap-2 px-4 py-2 bg-surface-container-lowest border border-outline-variant/10 shadow-sm text-xs font-semibold uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-secondary-container" />Advisory
            </span>
          </div>
        </section>

        <div className="grid grid-cols-1 gap-16">
          {RECALLS.map((r) => (
            <article key={r.title} className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start pt-8 border-t border-outline-variant/10">
              <div className="md:col-span-7 space-y-4">
                <div className="flex items-center gap-4 mb-2">
                  <span className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-tighter rounded-sm ${r.severityClass}`}>{r.severity}</span>
                  <span className="text-on-surface-variant font-label text-xs uppercase">{r.date}</span>
                </div>
                <h3 className="font-headline text-3xl font-medium text-on-primary-fixed">{r.title}</h3>
                <p className="font-body text-on-surface-variant leading-relaxed text-lg">{r.body}</p>
                <div className="pt-4 flex items-center gap-6">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/50">Jurisdiction: {r.jurisdiction}</span>
                  <a className="text-xs font-bold uppercase tracking-widest text-secondary underline underline-offset-4" href="#">View Full Directive</a>
                </div>
              </div>
              <div className="md:col-span-5 aspect-[4/3] bg-surface-container-low flex items-center justify-center text-xs text-on-surface-variant/60">
                [Photo: image not transferred]
              </div>
            </article>
          ))}
        </div>

        <div className="mt-24 pt-12 border-t border-on-primary-fixed/10 flex justify-between items-center">
          <span className="font-headline italic text-lg text-on-surface-variant/50">Previous Page</span>
          <div className="flex gap-4">
            <span className="font-label text-sm text-on-primary-fixed font-bold">01</span>
            <span className="font-label text-sm text-on-surface-variant">02</span>
            <span className="font-label text-sm text-on-surface-variant">03</span>
          </div>
          <span className="font-headline italic text-lg text-on-primary-fixed underline underline-offset-8">Older Records</span>
        </div>
      </main>

      <nav className="md:hidden fixed bottom-0 w-full z-50 bg-[#fbf9f6] flex justify-around items-center px-8 pb-6 pt-2">
        <a className="flex flex-col items-center text-[#1b1c1a]/40 pt-2" href="#">Scanner</a>
        <a className="flex flex-col items-center text-[#4a5d4e] border-t-2 border-[#4a5d4e] pt-2" href="#">Recalls</a>
        <a className="flex flex-col items-center text-[#1b1c1a]/40 pt-2" href="#">Community</a>
      </nav>
    </div>
  );
}
