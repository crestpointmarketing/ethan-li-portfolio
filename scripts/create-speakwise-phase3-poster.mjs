// Planning poster based only on the owner's supplied Phase 3 direction.
// Matches the existing editable Phase 2 SVG poster system; no new results.
import fs from 'node:fs';
import path from 'node:path';

const escape = value => String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const parts = [];
function text(x, y, value, size = 30, weight = 400, color = '#27364C') {
  parts.push(`<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${color}">${escape(value)}</text>`);
}
function paragraph(x, y, value, maxChars = 43, size = 29, lineHeight = 38, color = '#27364C') {
  let line = '';
  for (const word of value.split(/\s+/)) {
    if (line && `${line} ${word}`.length > maxChars) {
      text(x, y, line, size, 400, color); y += lineHeight; line = word;
    } else line = line ? `${line} ${word}` : word;
  }
  if (line) text(x, y, line, size, 400, color);
  return y + lineHeight;
}
function box(x, y, w, h, title) {
  parts.push(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="#FFFFFF" stroke="#C9D5E7" stroke-width="2"/>`);
  parts.push(`<path d="M${x + 14} ${y}H${x + w - 14}Q${x + w} ${y} ${x + w} ${y + 14}V${y + 68}H${x}V${y + 14}Q${x} ${y} ${x + 14} ${y}Z" fill="#5D7FB5"/>`);
  text(x + 24, y + 45, title, 31, 700, '#FFFFFF');
}
function step(y, number, title, body) {
  parts.push(`<rect x="850" y="${y}" width="700" height="170" rx="16" fill="#EFF4FB" stroke="#BDCEE6" stroke-width="2"/>`);
  parts.push(`<circle cx="895" cy="${y + 43}" r="24" fill="#12376D"/>`);
  text(887, y + 53, number, 28, 700, '#FFFFFF');
  text(935, y + 53, title, 30, 700, '#12376D');
  paragraph(883, y + 100, body, 45, 28, 35);
}

parts.push('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2400 1800" width="2400" height="1800" role="img" aria-labelledby="title description">');
parts.push('<title id="title">SpeakWise Phase 3 — Clinician Feedback and Practical Applications (Planned)</title>');
parts.push('<desc id="description">A planning poster for seeking professional feedback, observing communication needs, refining a prototype, and exploring a supervised pilot. No clinical collaboration, observation, pilot, or clinical validation is presented as completed.</desc>');
parts.push('<style>text{font-family:Arial,Helvetica,sans-serif}</style><rect width="2400" height="1800" fill="#F5F7FB"/>');
parts.push('<rect x="30" y="26" width="2340" height="190" rx="12" fill="#06245B"/>');
text(70, 102, 'SpeakWise: Learning from Clinical Perspectives', 59, 700, '#FFFFFF');
text(72, 158, 'PHASE 3  |  Clinician Feedback & Practical Applications — PLANNED', 36, 700, '#D8E7FF');
text(72, 194, 'Ethan Li · Highland Park High School, Dallas, Texas', 27, 400, '#D8E7FF');

box(30, 244, 750, 308, 'Why I Want a Third Phase');
text(57, 365, 'What would be useful in practice?', 34, 700, '#12376D');
paragraph(57, 411, 'After building speech repair and studying faithful recognition, I want to learn from speech-language pathologists before choosing practical applications.', 46, 29, 38);

box(30, 580, 750, 420, 'Questions for Clinicians');
let y = 685;
for (const [question, body] of [
  ['What should the tool preserve?', 'Which speech details matter for your work?'],
  ['Where might a transcript mislead?', 'What information would you need to check?'],
  ['Which controls would be useful?', 'How should a speaker inspect or change edits?'],
  ['What would a pilot require?', 'What purpose, oversight, and scope would fit?'],
]) {
  text(57, y, question, 29, 700, '#12376D');
  paragraph(57, y + 37, body, 48, 26, 34);
  y += 86;
}

box(30, 1028, 750, 455, 'Starting from Existing Work');
text(57, 1144, 'Phase 1 — Completed', 31, 700, '#12376D');
paragraph(57, 1187, 'Adjustable speech repair and voice synthesis.', 46, 28, 38);
text(57, 1268, 'Phase 2 — Completed', 31, 700, '#12376D');
paragraph(57, 1311, 'Child speech recognition that preserves words, repetitions, and fillers.', 46, 28, 38);
paragraph(57, 1420, 'Existing research results do not establish clinical effectiveness.', 48, 25, 33, '#52627A');

box(810, 244, 780, 1239, 'A Planned Feedback-to-Prototype Cycle');
step(341, '1', 'Seek professional feedback', 'Demonstrate the prototype and ask speech-language pathologists for advice.');
step(571, '2', 'Observe communication needs', 'Seek appropriately arranged speech therapy observations and learn from practice.');
step(801, '3', 'Refine and test the prototype', 'Connect proposed changes to feedback and test how the changes behave.');
step(1031, '4', 'Explore a supervised pilot', 'Discuss feasibility and professional oversight with an interested organization.');
for (const y of [511, 741, 971]) {
  parts.push(`<path d="M1200 ${y + 6}v42m-10-10 10 10 10-10" stroke="#5D7FB5" stroke-width="4" fill="none"/>`);
}
text(851, 1312, 'Professional guidance at each step', 30, 700, '#12376D');
paragraph(851, 1363, 'The sequence depends on access, professional guidance, and appropriate permissions.', 44, 28, 38);

box(1620, 244, 750, 570, 'What I Would Document');
y = 365;
for (const [heading, body] of [
  ['Feedback questions', 'What did I ask? What advice did I get?'],
  ['Prototype changes', 'Which suggestion led to each design choice?'],
  ['Technical checks', 'What should I retest after a change?'],
  ['Open questions', 'What remains unclear or untested?'],
]) {
  text(1647, y, heading, 30, 700, '#12376D');
  paragraph(1647, y + 42, body, 44, 28, 38);
  y += 110;
}

box(1620, 840, 750, 643, 'Before Any Pilot');
y = paragraph(1647, 961, 'A pilot would need an organization’s agreement and professional supervision.', 43, 29, 39);
text(1647, y + 25, 'Permissions and data handling', 30, 700, '#12376D');
y = paragraph(1647, y + 69, 'Agree the permissions and data arrangements with the host professionals.', 44, 28, 38);
text(1647, y + 25, 'Purpose and scope', 30, 700, '#12376D');
y = paragraph(1647, y + 69, 'Define who would use the prototype and what would be evaluated.', 44, 28, 38);
text(1647, y + 25, 'Evaluation questions', 30, 700, '#12376D');
paragraph(1647, y + 69, 'Agree what would help judge usefulness and what would remain untested.', 44, 28, 38);

parts.push('<rect x="30" y="1513" width="2340" height="163" rx="14" fill="#E5EEF9"/>');
text(65, 1565, 'What I Hope to Learn', 34, 700, '#12376D');
paragraph(65, 1617, 'I want to understand what would be useful in a real communication setting and what needs to change, while keeping the child’s voice and choices central.', 130, 31, 42);
text(35, 1722, 'Research direction: clinician feedback and practical applications. The steps above are planned.', 25, 400, '#52627A');
text(35, 1760, 'Planning poster · No confirmed clinical partnership, therapy observation, pilot, or clinical validation is claimed.', 25, 400, '#52627A');
parts.push('</svg>');

const dir = path.resolve('public/project-posters');
fs.mkdirSync(dir, { recursive: true });
fs.writeFileSync(path.join(dir, 'speakwise-phase3-poster.svg'), parts.join('\n'));
console.log('Created public/project-posters/speakwise-phase3-poster.svg');
