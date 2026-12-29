import { useRef } from 'react';
import { SpeakWisePosters } from './SpeakWisePosters';
import { SpeakWiseSlides } from './SpeakWiseSlides';
import { speakwiseDemo } from '../content/speakwisePublication';
import presentation from '../content/speakwisePresentation.json';

export type SpeakWiseVideoTab = 'posters' | 'slides' | 'research' | 'demo';
const tabs = [
  { id: 'posters' as const, label: 'Research Posters' },
  { id: 'slides' as const, label: 'Presentation Slides' },
  { id: 'research' as const, label: 'Research Presentation' },
  { id: 'demo' as const, label: 'Project Demo' },
];

export function SpeakWiseVideos({ active, onChange, phase1Url }: { phase1Url: string; active: SpeakWiseVideoTab; onChange: (tab: SpeakWiseVideoTab) => void }) {
  const buttons = useRef<(HTMLButtonElement | null)[]>([]);
  return (
    <section id="research-presentation" aria-label="SpeakWise project materials" className="mb-16 scroll-mt-28">
      <p className="mb-6 text-sm text-[var(--muted-foreground)]">Phase 1: Speech-repair prototype → Phase 2: Child speech recognition research → Phase 3: Clinician feedback and practical applications (planned).</p>
      <div role="tablist" aria-label="Project materials" className="grid grid-cols-2 lg:flex gap-1 p-1 mb-6 rounded-xl border border-[var(--border)] bg-[var(--card)] w-full lg:w-fit">
        {tabs.map((tab, index) => (
          <button key={tab.id} ref={node => { buttons.current[index] = node; }} type="button" role="tab"
            id={`speakwise-video-tab-${tab.id}`} aria-selected={active === tab.id} aria-controls="speakwise-video-panel" tabIndex={active === tab.id ? 0 : -1}
            onClick={() => onChange(tab.id)}
            onKeyDown={event => {
              let next: number;
              if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
              else if (event.key === 'ArrowLeft') next = (index + tabs.length - 1) % tabs.length;
              else if (event.key === 'Home') next = 0;
              else if (event.key === 'End') next = tabs.length - 1;
              else return;
              event.preventDefault(); onChange(tabs[next].id); buttons.current[next]?.focus();
            }}
            className={`flex-1 lg:flex-none px-3 sm:px-5 py-3 rounded-lg text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#16A34A] ${active === tab.id ? 'bg-[#08874a] dark:bg-[#16A34A] text-white' : 'text-[var(--muted-foreground)] hover:text-[var(--foreground)]'}`}>
            {tab.label}
          </button>
        ))}
      </div>
      <div id="speakwise-video-panel" role="tabpanel" aria-labelledby={`speakwise-video-tab-${active}`} tabIndex={0}>
        {active === 'posters' ? <SpeakWisePosters phase1Url={phase1Url} /> : active === 'slides' ? <SpeakWiseSlides /> : <>
        <div className="relative w-full rounded-2xl overflow-hidden border border-[var(--border)] bg-black" style={{ paddingTop: '56.25%' }}>
          {active === 'research' ? (
            <video key="research" className="absolute inset-0 w-full h-full" src={presentation.src} poster={presentation.poster} title="SpeakWise research presentation — Ethan Li" controls playsInline preload="metadata" />
          ) : (
            <iframe key="demo" className="absolute inset-0 w-full h-full" src={`https://www.youtube.com/embed/${speakwiseDemo.embedId}`} title="SpeakWise Project Demo — Version 1" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
          )}
        </div>
        <p className="mt-4 text-sm text-[var(--muted-foreground)]">
          {active === 'research' ? 'My research talk on preserving the details of children’s speech, including the study methods, results, and limitations. Edited for pacing, with the original presentation audio.' : 'Version 1 product demo: an early SpeakWise speech-repair prototype.'}
        </p>
        </>}
      </div>
    </section>
  );
}
