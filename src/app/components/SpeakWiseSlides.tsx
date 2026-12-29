import { useState } from 'react';

export function SpeakWiseSlides() {
  const [slide, setSlide] = useState(1);
  const count = 14;
  return (
    <div>
      <p className="mb-4 text-sm text-[var(--muted-foreground)]">Original presentation slides · November 13, 2026 version</p>
      <a href="/research/speakwise-presentation-slides.pdf" target="_blank" rel="noopener noreferrer" aria-label="Open presentation slides as PDF">
        <img src={`/research/speakwise-slides/slide-${String(slide).padStart(2, '0')}.jpg`} alt={`SpeakWise research presentation, slide ${slide} of ${count}`} width={1600} height={900} className="w-full h-auto block rounded-2xl border border-[var(--border)]" />
      </a>
      <div className="flex flex-wrap items-center justify-between gap-4 mt-4 text-sm">
        <div className="flex items-center gap-4">
          <button type="button" disabled={slide === 1} onClick={() => setSlide(n => n - 1)} className="px-3 py-2 rounded-lg border border-[var(--border)] disabled:opacity-40">Previous</button>
          <span aria-live="polite">{slide} / {count}</span>
          <button type="button" disabled={slide === count} onClick={() => setSlide(n => n + 1)} className="px-3 py-2 rounded-lg border border-[var(--border)] disabled:opacity-40">Next</button>
        </div>
        <a href="/research/speakwise-presentation-slides.pdf" target="_blank" rel="noopener noreferrer" className="text-[#08874a] dark:text-[#16A34A] underline underline-offset-4">View full slides · PDF</a>
      </div>
    </div>
  );
}
