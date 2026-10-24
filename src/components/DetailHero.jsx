/** Shared editorial header for all detail pages (experience/project/certification/achievement). */
export default function DetailHero({ eyebrow, kicker, title, meta = [] }) {
  return (
    <header className="container-edit pb-16 pt-12 md:pt-16">
      <div className="flex items-center gap-3">
        <span className="h-px w-8 bg-signal" />
        <p className="archive-label">{eyebrow}</p>
      </div>
      {kicker && (
        <p className="mt-6 font-display text-xl text-muted md:text-2xl">{kicker}</p>
      )}
      <h1 className="mt-2 font-display text-4xl font-medium leading-[1.05] text-paper md:text-7xl">
        {title}
      </h1>
      {meta.length > 0 && (
        <div className="mt-10 flex flex-wrap gap-x-10 gap-y-4 border-t border-line pt-8">
          {meta.map((m) => (
            <div key={m.label}>
              <p className="label-meta">{m.label}</p>
              <p className="mt-1.5 max-w-xs text-paper">{m.value}</p>
            </div>
          ))}
        </div>
      )}
    </header>
  );
}
