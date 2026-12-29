// Upload presentation assets only; preserve the existing CMS product demo.
import { createClient } from '@supabase/supabase-js';
import { readFileSync, writeFileSync } from 'node:fs';
for (const line of readFileSync(new URL('../.env', import.meta.url), 'utf8').split('\n')) {
  const match = line.trim().match(/^([A-Z_]+)=(.*)$/);
  if (match && !process.env[match[1]]) process.env[match[1]] = match[2].trim().replace(/^(['"])(.*)\1$/, '$2');
}
const client = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_SERVICE_ROLE_KEY, { auth: { persistSession: false } });
const [video, poster] = process.argv.slice(2);
if (!video || !poster) throw new Error('Provide video and poster paths.');
const metadata = {};
for (const [file, key, storagePath, contentType] of [
  [video, 'src', 'videos/speakwise-research-presentation-web-v1.mp4', 'video/mp4'],
  [poster, 'poster', 'posters/speakwise-research-presentation-web-v1.jpg', 'image/jpeg'],
]) {
  const { error } = await client.storage.from('project-assets').upload(storagePath, readFileSync(file), { contentType, upsert: false });
  if (error) throw error;
  metadata[key] = client.storage.from('project-assets').getPublicUrl(storagePath).data.publicUrl;
}
writeFileSync(new URL('../src/app/content/speakwisePresentation.json', import.meta.url), JSON.stringify(metadata, null, 2) + '\n');
console.log('Uploaded presentation and cover; original product demo unchanged.');
