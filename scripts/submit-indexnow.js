#!/usr/bin/env node
/**
 * Submits all URLs from build/sitemap.xml to IndexNow so Bing, ChatGPT Search,
 * and other participating search engines pick up documentation updates quickly.
 */

const fs = require('fs');
const path = require('path');

const HOST = 'docs.autopi.io';
const KEY = 'a7f3c91d4b824e6fa209c8d5e13b7402';
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const SITEMAP_PATH = path.resolve(__dirname, '..', 'build', 'sitemap.xml');

async function main() {
  if (!fs.existsSync(SITEMAP_PATH)) {
    console.warn(`[indexnow] ${SITEMAP_PATH} not found; skipping.`);
    return;
  }

  const xml = fs.readFileSync(SITEMAP_PATH, 'utf8');
  const urls = Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), (m) => m[1].trim()).filter(
    (u) => u.startsWith(`https://${HOST}/`) && !u.endsWith('/search/')
  );

  if (!urls.length) {
    console.warn('[indexnow] No URLs found in sitemap.xml; skipping.');
    return;
  }

  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList: urls,
  };

  try {
    const res = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(payload),
    });
    console.log(`[indexnow] Submitted ${urls.length} URL(s); HTTP ${res.status}`);
  } catch (err) {
    console.warn(`[indexnow] Submission failed (non-fatal): ${err.message}`);
  }
}

main();
