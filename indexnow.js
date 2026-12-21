/* global process */
// Tell IndexNow search engines (Bing, Yandex, Naver, Seznam) about our pages.
// Bing feeds ChatGPT search and Copilot. Google does not use IndexNow.
//
// Run AFTER a Render deploy is live:   npm run indexnow
// Optional: only some URLs:            npm run indexnow -- /about /custom-software-development-mumbai
//
// The key file public/<KEY>.txt proves we own the site. The key is public by design.
import { readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const HOST = 'chdigitalsolutions.in';
const BASE = `https://${HOST}`;
const KEY = 'dd43b8d4f4538a2efeff689fc6c5a32a';

function urlsFromSitemap() {
  const xml = readFileSync(join(__dirname, 'public', 'sitemap.xml'), 'utf8');
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
}

async function main() {
  const args = process.argv.slice(2);
  const urlList = args.length ? args.map((p) => (p.startsWith('http') ? p : BASE + p)) : urlsFromSitemap();

  // The key file must be live first, or IndexNow rejects the request.
  const keyRes = await fetch(`${BASE}/${KEY}.txt`);
  const keyText = keyRes.ok ? (await keyRes.text()).trim() : '';
  if (keyText !== KEY) {
    console.error(`❌ Key file not live at ${BASE}/${KEY}.txt (HTTP ${keyRes.status}). Deploy first, then run again.`);
    process.exitCode = 1; // exitCode, not exit(): exit() during fetch cleanup crashes Node on Windows
    return;
  }

  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `${BASE}/${KEY}.txt`, urlList }),
  });

  // 200 = accepted, 202 = accepted and key validation pending
  if (res.status === 200 || res.status === 202) {
    console.log(`✅ IndexNow accepted ${urlList.length} URLs (HTTP ${res.status}).`);
  } else {
    console.error(`❌ IndexNow returned HTTP ${res.status}: ${await res.text()}`);
    process.exitCode = 1;
  }
}

main();
