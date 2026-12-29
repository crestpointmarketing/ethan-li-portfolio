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
  return (
    <section aria-label="SpeakWise Phase 1, Phase 2, and planned Phase 3 posters" className="mb-12 grid grid-cols-1 lg:grid-cols-3 gap-6">
      {posters.map(poster => {
        const url = poster.url ?? phase1Url;
        return (
          <figure key={poster.phase} className="flex flex-col rounded-2xl overflow-hidden border border-[var(--border)] bg-[var(--card)]">
            <figcaption className="px-5 py-4 lg:min-h-[104px]">
              <h2 className="text-xl font-semibold text-[#08874a] dark:text-[#16A34A]">{poster.phase} · {poster.grades}</h2>
              <p className="mt-1 text-sm text-[var(--muted-foreground)]">{poster.title}</p>
            </figcaption>
            <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`Open ${poster.phase} poster at full size`}>
              <img src={url} alt={`SpeakWise ${poster.phase} — ${poster.title}`} width={2400} height={1800} className="w-full h-auto block bg-white" />
            </a>
            <div className="flex flex-col flex-1 items-start px-5 py-4 text-sm text-[var(--muted-foreground)]">
              <p className="mb-3">{poster.description}</p>
              <a href={url} target="_blank" rel="noopener noreferrer" className="mt-auto text-[#08874a] dark:text-[#16A34A] underline underline-offset-4">
                Open {poster.phase} poster
              </a>
            </div>
          </figure>
        );
      })}
    </section>
  );
}
