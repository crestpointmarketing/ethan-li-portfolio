// Generate crawler-readable HTML as well as client-side navigation metadata.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import path from 'node:path';
const pages = JSON.parse(readFileSync('shared/pageMetadata.json', 'utf8'));
const template = readFileSync('dist/index.html', 'utf8');
const origin = 'https://www.ethanli.ai';
const sitemapEntries = [];
const escape = value => value.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
for (const [route, meta] of Object.entries(pages)) {
  const canonical = origin + route;
  sitemapEntries.push(`  <url><loc>${escape(canonical)}</loc></url>`);
  const title = escape(meta.title), description = escape(meta.description);
  const html = template
    .replace(/<title>.*?<\/title>/, `<title>${title}</title>`)
    .replace(/<meta name="description"[^>]*>/, `<meta name="description" content="${description}" />`)
    .replace(/<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${title}" />`)
    .replace(/<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${description}" />`)
    .replace(/<meta property="og:image"[^>]*>/, '<meta property="og:image" content="https://www.ethanli.ai/logo.png" />')
    .replace('</head>', `<link rel="canonical" href="${canonical}" />\n<meta property="og:url" content="${canonical}" />\n<meta name="twitter:title" content="${title}" />\n<meta name="twitter:description" content="${description}" />\n</head>`);
  const output = route === '/' ? 'dist/index.html' : path.join('dist/page-metadata', route + '.html');
  mkdirSync(path.dirname(output), { recursive: true });
  writeFileSync(output, html);
}
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemapEntries.join('\n')}
</urlset>
`);
writeFileSync('dist/robots.txt', `User-agent: *
Disallow: /admin

Sitemap: ${origin}/sitemap.xml
`);
console.log(`Generated metadata and sitemap for ${sitemapEntries.length} public pages.`);
