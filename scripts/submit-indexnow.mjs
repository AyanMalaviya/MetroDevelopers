import fs from 'node:fs';
import path from 'node:path';
import { SEO_ROUTES, SITE_BASE_URL } from '../src/data/seoRoutes.js';

const HOST = new URL(SITE_BASE_URL).hostname;
const KEY = '9aedce3339604d10ac7774021a1a50bd';
const KEY_LOCATION = `${SITE_BASE_URL}/${KEY}.txt`;
const keyFilePath = path.resolve(process.cwd(), 'public', `${KEY}.txt`);

if (!fs.existsSync(keyFilePath)) {
  console.error(`IndexNow key file missing: ${keyFilePath}`);
  process.exit(1);
}

const urlList = SEO_ROUTES.map((route) =>
  route.path === '/' ? `${SITE_BASE_URL}/` : `${SITE_BASE_URL}${route.path}`,
);

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  }),
});

console.log(`IndexNow response: HTTP ${res.status} (${urlList.length} URLs submitted)`);
if (!res.ok && res.status !== 202) {
  console.error(await res.text());
  process.exit(1);
}
