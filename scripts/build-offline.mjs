/**
 * Ndërton versionin "offline" të webfaqes në dosjen offline/.
 * Çdo faqe bëhet një skedar HTML i vetëm (me CSS dhe JavaScript brenda),
 * që hapet me dopio-klik në shfletues pa pasur nevojë për server.
 */
import { rm } from 'node:fs/promises';
import { build } from 'vite';
import { pages } from '../vite.config.js';

await rm(new URL('../offline', import.meta.url), { recursive: true, force: true });

for (const page of Object.keys(pages)) {
  process.env.PAGE = page;
  await build({ mode: 'offline', logLevel: 'warn' });
  console.log(`✓ offline/${page}.html`);
}
