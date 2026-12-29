import { mediaCoverage } from '../content/mediaCoverage';

export function MediaCoverage({ speakwiseOnly = false }: { speakwiseOnly?: boolean }) {
  const entries = speakwiseOnly ? mediaCoverage.filter(item => item.speakwise) : mediaCoverage;
  const headingId = speakwiseOnly ? 'speakwise-media-heading' : 'media-heading';

  return (
    <section aria-labelledby={headingId} className="mt-12">
      <h3 id={headingId} className="text-2xl font-semibold mb-6">Media &amp; Conference Mentions</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {entries.map(item => (
          <article key={item.id} className="flex flex-col min-w-0 bg-[var(--card)] border border-[var(--border)] rounded-xl p-6">
            <div className="flex flex-wrap justify-between gap-x-4 gap-y-2 mb-3 text-xs text-[var(--muted-foreground)]">
              <span className="text-[#08874a] dark:text-[#16A34A]">{item.kind}</span>
              <time dateTime={item.date}>{item.dateLabel}</time>
            </div>
            <p className="text-sm text-[var(--muted-foreground)] mb-2">{item.source}</p>
            <h4 className="text-lg font-semibold leading-snug mb-3">{item.title}</h4>
            <p className="text-sm text-[var(--muted-foreground)] leading-relaxed mb-5">{item.summary}</p>
            <a href={item.url} target="_blank" rel="noopener noreferrer" className="self-start mt-auto text-sm text-[#08874a] dark:text-[#16A34A] underline underline-offset-4">
              {item.linkLabel} →
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}
