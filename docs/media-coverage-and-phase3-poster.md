# Media coverage and Phase 3 planning poster

## Public sources verified before publication

All four owner-supplied URLs returned public HTTP 200 pages. Read the relevant public post/article text, and verified the LinkedIn dates from each page's `datePublished` metadata:

| Date | Source | Supported statement |
| --- | --- | --- |
| 2026-12-10 | [IEEE BigData LinkedIn post](https://www.linkedin.com/posts/ieeebigdata2026-share-7536777043150131200-8a0T/) | SpeakWise and Ethan are explicitly named among 12 example presentations. The post describes 97 presentations across 15 sessions. The website uses the 12 examples/97 presentations context, with no ranking, selection rate, or extra-award claim. LinkedIn timestamp: `2026-12-10T13:01:13.914Z`. |
| 2026-10-22 | [People Newspapers honors article](https://www.peoplenewspapers.com/schools/2026/10/hpisd-trustees-update-on-bond-projects-celebrate-national-merit-semifinalists/) | The report names Ethan among 16 Highland Park High School National Merit Semifinalists recognized by HPISD trustees. The count refers to that school, not national finalists. |
| 2026-03-25 | [People Newspapers LinkedIn post](https://www.linkedin.com/posts/people-newspapers_stem-highlandpark-peoplenewspapers-activity-7442611452684767232-tdJU/) | Official publisher post introducing Ethan/SpeakWise and linking to the March feature. This is the publisher sharing its own story, not an independent second research achievement. LinkedIn timestamp: `2026-03-25T16:40:47.336Z`. |
| 2026-03-20 | [People Newspapers feature](https://www.peoplenewspapers.com/schools/2026/03/weve-got-problems-these-high-schoolers-have-ideas-that-could-help/) | Feature profiles SpeakWise and reports technology-division first prize plus the Jay Ingram Award at the SciTech Festival Student Fair. The website uses a short paraphrase and an external link. |

The publisher's discussion of project inspiration is not used to overwrite the existing first-person account grounded in Ethan's application. No clinical-effectiveness claim, cost-of-therapy statistic, copied photo, full article, or third-party marketing language is imported. The Jay Ingram scholarship amount is not summed with or substituted for the separate Common App award figure.

## Website integration

`mediaCoverage.ts` is the shared, dated source list. The homepage's existing Research & Publications section displays all four records; SpeakWise's detail page displays its three relevant records. Media and conference mentions are visibly separate from paper publication and honors. External links open the original canonical URLs, without `utm_source=chatgpt.com`.

## Phase 3 poster

The owner asked for a new Phase 3 poster matching Phase 2. `scripts/create-speakwise-phase3-poster.mjs` generates the editable SVG using the established blue/white 2400 × 1800 poster layout. Render its SVG to the matching PNG for public display.

Content is based only on the previously supplied Phase 3 plan: seek professional feedback, arrange observations, refine/test the prototype, and explore a supervised pilot. The header prominently says **PLANNED**. The poster contains proposed questions and a future workflow, not new empirical or clinical results. No clinician, clinic, partner, completed shadowing, confirmed pilot, sample size, outcome statistic, or start date is invented.

Phase 1 and Phase 2 assets remain unchanged. Add a third poster card, labeled Phase 3 · Planned, with full-size access. The three cards sit side by side on desktop and stack on mobile.

The original Phase 2 metrics remain historical study results, not new December experiments. The prior conference confirmation and forthcoming-publication status remain unchanged. No new headshot or updated video is added; existing verified site media is preserved. January clinical updates remain conditional on actual progress; no automatic future publishing is scheduled.

## Verification

Render the Phase 3 poster and inspect it visually; check SVG text bounding boxes for overlaps and canvas clipping. Verify all three poster links/image dimensions, the four-versus-three media scopes, dates, canonical link destinations, retained research statistics/statuses, and responsive text layout. Repeat public-page checks after deployment.
