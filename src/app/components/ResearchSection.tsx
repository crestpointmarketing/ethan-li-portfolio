import { speakwisePublication as paper } from '../content/speakwisePublication';
import { MediaCoverage } from './MediaCoverage';

export function ResearchPublicationCard() {
  return (
    <article className="bg-[var(--card)] border border-[var(--border)] rounded-xl p-6 sm:p-8">
      <div className="flex flex-wrap gap-3 mb-6 text-xs sm:text-sm">
        {[paper.presentationStatus, paper.publicationStatus].map(status => (
          <span key={status} className="px-3 py-1.5 rounded-full border border-[#08874a]/25 dark:border-[#16A34A]/25 bg-[#08874a]/10 dark:bg-[#16A34A]/10 text-[#08874a] dark:text-[#16A34A]">
            {status}
          </span>
        ))}
      </div>
      <h3 className="text-xl sm:text-2xl font-semibold leading-snug mb-6">{paper.title}</h3>
      <dl className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-5">
        {paper.fields.map(([label, value]) => (
          <div key={label} className="min-w-0">
            <dt className="text-sm font-medium text-[#08874a] dark:text-[#16A34A] mb-1">{label}</dt>
            <dd className="text-sm sm:text-base text-[var(--muted-foreground)] leading-relaxed">{value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-6 text-[var(--muted-foreground)] leading-relaxed">{paper.publicationNote}</p>
      <p className="mt-3 text-sm text-[var(--muted-foreground)]">Conference confirmation issued December 24, 2026.</p>
      <a href={paper.confirmationUrl} target="_blank" rel="noopener noreferrer" className="inline-flex mt-6 px-5 py-3 bg-[#08874a] dark:bg-[#16A34A] text-white rounded-lg text-sm font-medium hover:bg-[#0a9d56] dark:hover:bg-[#15803D] transition-colors">
        View Official Conference Confirmation
      </a>
    </article>
  );
}

export default function ResearchSection() {
  return (
    <section id="research" aria-labelledby="research-heading" className="relative py-24 lg:py-32 border-t border-[var(--border)]">
      <div className="max-w-[1440px] mx-auto px-6 lg:px-16">
        <div className="mb-12">
          <h2 id="research-heading" className="text-3xl sm:text-4xl lg:text-5xl mb-4" style={{ fontFamily: "'Sora', sans-serif", fontWeight: 600, lineHeight: 1.1, letterSpacing: '-0.02em' }}>Research &amp; Publications</h2>
          <div className="w-20 h-1 bg-[#08874a] dark:bg-[#16A34A]" />
        </div>
        <ResearchPublicationCard />
        <MediaCoverage />
      </div>
    </section>
  );
}
