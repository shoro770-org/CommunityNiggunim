#!/usr/bin/env node
// Makes the share material for a niggun of the week (docs/processes/weekly-niggun.md):
//   public/weekly/<id>.png      square image (1080x1080) to send in WhatsApp
//   public/weekly/<id>-og.png   link-preview image (1200x630) for the landing page
//   weekly-out/<id>/message.txt the WhatsApp message (not committed)
// Usage: node tools/weekly/make-weekly.mjs <niggun-id>
// Needs Playwright with Chromium (pre-installed in Claude cloud sessions; locally: npx playwright install chromium).
import { spawn } from 'node:child_process';
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync, copyFileSync, existsSync } from 'node:fs';
import { setTimeout as sleep } from 'node:timers/promises';

const id = process.argv[2];
if (!id || !/^[a-z0-9]+(-[a-z0-9]+)*$/.test(id)) {
  console.error('Usage: node tools/weekly/make-weekly.mjs <niggun-id>  (the file name in content/niggunim without .md)');
  process.exit(1);
}
if (!existsSync(`content/niggunim/${id}.md`)) {
  console.error(`No such niggun: content/niggunim/${id}.md (run from the repository root)`);
  process.exit(1);
}

const require = createRequire(import.meta.url);
let chromium;
try {
  ({ chromium } = require('playwright'));
} catch {
  console.error('Playwright is not installed. Install it with: npm i -g playwright && npx playwright install chromium');
  process.exit(1);
}

const PORT = 4399;
const root = `http://localhost:${PORT}/CommunityNiggunim/week/${id}`;
const server = spawn('npx', ['astro', 'dev', '--port', String(PORT)], {
  env: { ...process.env, WEEKLY_CARDS: '1' },
  stdio: ['ignore', 'pipe', 'pipe'],
});
let log = '';
server.stdout.on('data', (d) => (log += d));
server.stderr.on('data', (d) => (log += d));

async function get(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url} answered ${res.status}. Does the niggun have a "weekly" block?`);
  return res.text();
}

try {
  // Wait for the dev server.
  for (let i = 0; ; i++) {
    try {
      await fetch(`http://localhost:${PORT}/CommunityNiggunim/`);
      break;
    } catch {
      if (i > 120) throw new Error(`The dev server did not start:\n${log}`);
      await sleep(500);
    }
  }

  const message = await get(`${root}/message.txt`);
  const browser = await chromium.launch();
  const shots = [
    { format: 'square', w: 1080, h: 1080, file: `public/weekly/${id}.png` },
    { format: 'og', w: 1200, h: 630, file: `public/weekly/${id}-og.png` },
  ];
  for (const s of shots) {
    const page = await browser.newPage({ viewport: { width: s.w, height: s.h }, deviceScaleFactor: 1 });
    await page.goto(`${root}/${s.format}/`, { waitUntil: 'networkidle' });
    // Hide the Astro dev toolbar, which only exists on the dev server.
    await page.addStyleTag({ content: 'astro-dev-toolbar { display: none !important; }' });
    await page.evaluate(() => document.fonts.ready);
    await page.locator('#card').screenshot({ path: s.file });
    await page.close();
  }
  await browser.close();

  const out = `weekly-out/${id}`;
  mkdirSync(out, { recursive: true });
  writeFileSync(`${out}/message.txt`, message);
  copyFileSync(`public/weekly/${id}.png`, `${out}/${id}.png`);
  console.log(`Images: public/weekly/${id}.png, public/weekly/${id}-og.png`);
  console.log(`Message and image to send: ${out}/\n`);
  console.log(message);
} finally {
  server.kill();
}
