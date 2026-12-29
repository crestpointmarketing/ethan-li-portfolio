// Owner update corroborated by the organizer's December 24, 2026 letter.
// Presentation is complete; publication is forthcoming, not already on Xplore.
export const speakwisePublication = {
  title: 'SpeakWise: Repair-Ready Child Speech Recognition via Verbatim Evidence Preservation',
  heroLabel: 'IEEE BigData 2026 — Oral Presentation',
  presentationStatus: 'Presentation Completed',
  publicationStatus: 'Proceedings Forthcoming',
  confirmationUrl: '/research/hss2026-confirmation-sp19221.pdf',
  fields: [
    ['Author', 'Ethan Li (Sole Author)'],
    ['Affiliation', 'Highland Park High School'],
    ['Conference', 'IEEE BigData 2026 High School Symposium, part of the 2026 IEEE International Conference on Big Data'],
    ['Conference Organizing Body', 'IEEE'],
    ['Presentation', 'Oral Presentation, Session C2 — Speech and Audio'],
    ['Presentation Date', 'December 17, 2026'],
    ['Location', 'Phoenix, Arizona, USA'],
    ['Paper ID', 'SP19221'],
    ['Review Process', 'Reviewed by at least two Program Committee members'],
  ],
  publicationNote: 'Accepted for inclusion in the IEEE BigData 2026 conference proceedings; IEEE Xplore publication forthcoming.',
} as const;

// Existing public demo, checked against YouTube's title and player status.
// This is Version 1, not a newly recorded Phase 2 or clinical demonstration.
export const speakwiseDemo = {
  url: 'https://youtu.be/pudYGJvYWqk',
  embedId: 'pudYGJvYWqk',
} as const;

export const speakwiseMilestones = [
  {
    date: '2026-12-17',
    dateLabel: 'December 17, 2026',
    title: 'Research presented in Phoenix',
    description: 'Presented my sole-authored SpeakWise paper in Session C2 — Speech and Audio at the IEEE BigData 2026 High School Symposium.',
  },
  {
    date: '2026-12-24',
    dateLabel: 'December 24, 2026',
    title: 'Conference proceedings confirmed',
    description: 'The organizer’s signed letter confirms sole authorship, peer review, and inclusion in the forthcoming IEEE BigData 2026 proceedings.',
  },
] as const;
