// Copies ONLY the files the web page needs into .site/ for Cloudflare.
// A fixed list, so keys, notes and server files can never be published by accident.
import { cp, mkdir, rm } from 'node:fs/promises';
const root = new URL('../', import.meta.url), site = new URL('.site/', root);
await rm(site, { recursive: true, force: true });
await mkdir(site);
for (const name of ['index.html', 'story.html', 'app.js', 'byod.js', 'sim.js', 'story.js', 'app.css', 'style.css', 'lib']) {
  await cp(new URL(name, root), new URL(name, site), { recursive: true });
}
