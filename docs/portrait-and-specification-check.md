# Portrait integration and specification check

## Authorized portrait

Use the owner's selected, second retouched portrait, `exec-0e7865ce-feb6-4401-b29e-2c97ca77baae.png`. This is the approved retouch of the supplied studio photograph, not an invented conference photograph. Preserve the original generated output and the initial photograph.

The homepage Education section contains the image beside the existing school introduction. Keep the hero's established project visualization, the page palette, typography, academic text, and existing two-column Education/Certifications layout. The portrait stacks above the school introduction on small screens. The source image remains unchanged, with no additional reshaping or retouching. After reviewing the full-height portrait, the owner requested a 25% shorter display: retain the width and crop the lower suit area using object-fit cover with top alignment. The mobile frame is 160 × 180 pixels; the desktop frame is 176 × 198 pixels.

Public asset: `/images/ethan-li-portrait-retouched.webp`. Encode as lossless WebP and verify decoded RGB pixels match the selected PNG exactly. Dimensions 1024 × 1536; width/height attributes reserve image space; use lazy loading and asynchronous decoding. Original PNG: 2,048,047 bytes; public lossless asset: 1,269,014 bytes.

## Incoming specification

Reviewed `Ethan_Li_Portfolio_Website_Update_Specification.docx`, internally dated December 29, 2026, as reference material alongside the owner's existing requests. The original Word document is unchanged.

Already implemented: oral presentation completed, proceedings/Xplore forthcoming, paper ID and review information, original conference letter, verified media links, three phases with Phase 3 planned, and unchanged dated project metrics. Public education content is checked against its live API and rendered page, without newly exposing grades, scores, application status, or deferral information.

Small supported additions: affiliation and full conference venue on the publication record; View Project link on the homepage research card; dated December 17 oral-presentation and December 24 organizer-confirmation updates on SpeakWise's detail page.

The specification's alternative origin about Ethan's childhood Chinese-language expression differs from the previously owner-confirmed Common App account involving his younger brother and a friend. Keep the confirmed account rather than silently replacing it from reference prose. No new personal-origin claim is published.

## Existing video

The supplied `https://youtu.be/pudYGJvYWqk` is the same ID as the site's existing embedded demo. Its public watch page and oEmbed endpoint returned HTTP 200; YouTube's title is “Speakwise Project Demo (Version 1),” author 3than777, and its public player metadata reports playability status OK. Add a shortcut labeled Watch Video Demo · Version 1 only while the existing embed matches that ID. Do not describe it as a newly recorded Phase 2 demo or a clinical demonstration. This check is public access/player eligibility, not independent validation of the demonstration's scientific claims.

No external email was sent, no organizer/clinician was contacted, and no on-site event, therapy, or third-party photo was fabricated or imported. Future clinical collaboration, shadowing, pilot, newer Pomelo functionality, new academic results, and an IEEE Xplore DOI remain conditional on actual evidence.

## Checks

Production build and whitespace checks; decoded image pixel equivalence; homepage portrait loading, framing and text at seven viewport widths and in both themes; education/API availability; publication actions, two dated updates and matching Version 1 link/embed; existing public route/status/data checks; production verification after deployment.
