/* global process */
/**
 * Prerender Script for CH Digital Solutions
 * 
 * This script generates static HTML snapshots of all routes after the Vite build.
 * It uses Puppeteer to visit each route and capture the fully-rendered HTML,
 * ensuring Google and AI crawlers can see the complete page content without
 * executing JavaScript.
 * 
 * Usage: node prerender.js (runs automatically after `npm run build`)
 */

import puppeteer from 'puppeteer';
import { createServer } from 'http';
import { readFileSync, writeFileSync, mkdirSync, existsSync, statSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

import { siteRoutes } from './routes.js';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DIST_DIR = join(__dirname, 'dist');
const PORT = 4173;

// Map the detailed route objects into an array of simple string paths
const ROUTES = siteRoutes.map(route => route.path);

/**
 * Simple static file server for the dist folder.
 * Falls back to index.html for SPA routes (mimics Vercel behavior).
 */
function startServer() {
  // Keep the original SPA shell in memory: dist/index.html is overwritten by
  // the homepage snapshot, and later routes must start from the clean shell.
  const shell = readFileSync(join(DIST_DIR, 'index.html'));

  return new Promise((resolve) => {
    const server = createServer((req, res) => {
      const urlPath = decodeURIComponent(req.url.split('?')[0]);
      const filePath = join(DIST_DIR, urlPath);

      // Real static files (JS, CSS, images) are served from dist; every other
      // path gets the SPA shell, like the production rewrite.
      if (urlPath === '/' || !existsSync(filePath) || statSync(filePath).isDirectory()) {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(shell);
        return;
      }

      // Determine content type
      const ext = filePath.split('.').pop();
      const contentTypes = {
        html: 'text/html',
        js: 'application/javascript',
        css: 'text/css',
        png: 'image/png',
        webp: 'image/webp',
        svg: 'image/svg+xml',
        json: 'application/json',
        xml: 'application/xml',
        txt: 'text/plain',
      };

      try {
        const content = readFileSync(filePath);
        res.writeHead(200, { 'Content-Type': contentTypes[ext] || 'text/html' });
        res.end(content);
      } catch {
        res.writeHead(404);
        res.end('Not found');
      }
    });

    server.listen(PORT, () => {
      console.log(`  📡 Preview server running on http://localhost:${PORT}`);
      resolve(server);
    });
  });
}

async function prerender() {
  console.log('\n🔄 Pre-rendering pages for SEO...\n');

  const server = await startServer();
  const browser = await puppeteer.launch({
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox'],
  });

  let successCount = 0;
  let errorCount = 0;

  // Render one URL to static HTML. Third-party requests (analytics, consent
  // banner, fonts) are blocked so their injected DOM is never baked into the
  // snapshot; their <script> tags stay in the HTML and run for real visitors.
  async function renderRoute(route) {
    const page = await browser.newPage();
    await page.setRequestInterception(true);
    page.on('request', (req) => {
      if (req.url().startsWith(`http://localhost:${PORT}`)) req.continue();
      else req.abort();
    });

    await page.goto(`http://localhost:${PORT}${route}`, {
      waitUntil: 'networkidle0',
      timeout: 30000,
    });
    // Every page renders exactly one <h1>; its presence means React finished.
    await page.waitForSelector('h1', { timeout: 15000 });
    await new Promise((r) => setTimeout(r, 300));

    // Mark the per-page head tags React rendered, so src/main.jsx can remove
    // them before React renders its own copy (otherwise the DOM ends up with
    // two titles, descriptions and canonicals).
    await page.evaluate(() => {
      document.head
        .querySelectorAll(
          'title, meta[name="description"], meta[name="keywords"], meta[name="robots"], ' +
          'meta[property^="og:"], meta[name^="twitter:"], meta[name^="geo."], link[rel="canonical"]'
        )
        .forEach((el) => el.setAttribute('data-prerender', ''));
    });

    const html = await page.content();
    await page.close();
    return html;
  }

  for (const route of ROUTES) {
    try {
      let html = await renderRoute(route);

      // dist/index.html is also what a host's SPA catch-all rewrite serves for
      // any path it can't match to a file, so it must not claim a canonical
      // URL: otherwise every such page would point Google at the homepage.
      // React still sets the correct canonical on every page after load.
      if (route === '/') {
        html = html
          .replace(/<link[^>]*rel="canonical"[^>]*>/g, '')
          .replace(/<meta[^>]*property="og:url"[^>]*>/g, '');
      }

      const outputDir = route === '/'
        ? DIST_DIR
        : join(DIST_DIR, ...route.split('/').filter(Boolean));
      if (!existsSync(outputDir)) {
        mkdirSync(outputDir, { recursive: true });
      }
      writeFileSync(join(outputDir, 'index.html'), html, 'utf-8');

      console.log(`  ✅ ${route}`);
      successCount++;
    } catch (err) {
      console.log(`  ❌ ${route} — ${err.message}`);
      errorCount++;
    }
  }

  // Static 404 page, served by the host for unknown URLs (real 404 status).
  try {
    const html = await renderRoute('/__prerender-404__');
    writeFileSync(join(DIST_DIR, '404.html'), html, 'utf-8');
    console.log('  ✅ 404.html');
  } catch (err) {
    console.log(`  ❌ 404.html — ${err.message}`);
    errorCount++;
  }

  await browser.close();
  server.close();

  console.log(`\n🏁 Pre-rendering complete: ${successCount} succeeded, ${errorCount} failed\n`);

  // Fail the build so a half-rendered site is never deployed.
  if (errorCount > 0) process.exit(1);
}

prerender().catch((err) => {
  console.error('Pre-rendering failed:', err);
  process.exit(1);
});
