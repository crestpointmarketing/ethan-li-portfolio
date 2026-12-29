import { useRef, useState } from 'react';

const posters = [
  {
    phase: 'Phase 1',
    grades: 'Grades 10–11',
    title: 'Speech-Repair Prototype',
    description: 'Completed Phase 1: original science fair poster for the speech-repair prototype.',
    url: null,
  },
  {
    phase: 'Phase 2',
    grades: 'Grades 11–12',
    title: 'Child Speech Recognition Research',
    description: 'Completed Phase 2: summary of the existing research study. These results are not new December tests.',
    url: '/project-posters/speakwise-phase2-poster.png',
  },
  {
    phase: 'Phase 3',
    grades: 'Planned',
    title: 'Clinician Feedback & Practical Applications',
    description: 'Planning poster: professional feedback, observations, prototype refinement, and a possible supervised pilot. These steps have not been completed.',
    url: '/project-posters/speakwise-phase3-poster.png',
  },
];

export function SpeakWisePosters({ phase1Url }: { phase1Url: string }) {
  const [active, setActive] = useState(0);
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  const poster = posters[active];
  const url = poster.url ?? phase1Url;
  return (
    <section aria-label="SpeakWise Phase 1, Phase 2, and planned Phase 3 posters" className="mb-12">
      <div role="tablist" aria-label="Research phase" className="flex gap-1 p-1 mb-6 rounded-xl border border-[var(--border)] bg-[var(--card)] w-full sm:w-fit">
        {posters.map((item, index) => (
          <button key={item.phase} type="button" role="tab" ref={node => { buttons.current[index] = node; }}
            id={`speakwise-phase-tab-${index}`} aria-selected={active === index} aria-controls="speakwise-phase-panel" tabIndex={active === index ? 0 : -1}
            onClick={() => setActive(index)}
            onKeyDown={event => {
              let next: number;
              if (event.key === 'ArrowRight') next = (index + 1) % posters.length;
              else if (event.key === 'ArrowLeft') next = (index + posters.length - 1) % posters.length;
              else if (event.key === 'Home') next = 0;
              else if (event.key === 'End') next = posters.length - 1;
              else return;
              event.preventDefault(); setActive(next); buttons.current[next]?.focus();
            }}
            className={`flex-1 sm:flex-none px-3 sm:px-5 py-3 rounded-lg text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16A34A] ${active === index ? 'bg-[#08874a] dark:bg-[#16A34A] text-white' : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)]'}`}>
            {item.phase}
          </button>
        ))}
      </div>
      <div id="speakwise-phase-panel" role="tabpanel" aria-labelledby={`speakwise-phase-tab-${active}`} tabIndex={0}>
        <figure className="rounded-2xl overflow-hidden border border-[var(--border)] bg-[var(--card)]">
          <figcaption className="px-5 py-4">
            <h2 className="text-xl font-semibold text-[#08874a] dark:text-[#16A34A]">{poster.phase} · {poster.grades}</h2>
            <p className="mt-1 text-sm text-[var(--muted-foreground)]">{poster.title}</p>
          </figcaption>
          <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${poster.phase} poster at full size`}>
            <img src={url} alt={`SpeakWise ${poster.phase} — ${poster.title}`} width={2400} height={1800} className="w-full h-auto max-h-[65vh] object-contain block bg-white" />
          </a>
          <div className="px-5 py-4 text-sm text-[var(--muted-foreground)]">
            <p className="mb-3">{poster.description}</p>
            <a href={url} target="_blank" rel="noopener noreferrer" className="text-[#08874a] dark:text-[#16A34A] underline underline-offset-4">Open {poster.phase} poster</a>
          </div>
        </figure>
      </div>
    </section>
  );
}
