import fs from 'node:fs';
import path from 'node:path';
import { SEO_ROUTES, SITE_BASE_URL } from '../src/data/seoRoutes.js';

const DEFAULT_LASTMOD = '2026-12-21';

const escapeXml = (value) =>
  String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');

const normalizeUrl = (value) => {
  if (!value) return '';
  if (value.startsWith('http://') || value.startsWith('https://')) {
    return value;
  }
  return `${SITE_BASE_URL}${value.startsWith('/') ? value : `/${value}`}`;
};

const xml = [];
xml.push('<?xml version="1.0" encoding="UTF-8"?>');
xml.push(
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">'
);

let totalImages = 0;
let totalVideos = 0;
const seenGlobalVideos = new Set();

const PRIMARY_VIDEO_ROUTES = new Set([
  '/',
  '/metro-industrial-park',
  '/metro-values',
]);

for (const route of SEO_ROUTES) {
  xml.push('  <url>');
  xml.push(`    <loc>${escapeXml(normalizeUrl(route.path))}</loc>`);
  xml.push(`    <lastmod>${escapeXml(route.lastmod || DEFAULT_LASTMOD)}</lastmod>`);
  xml.push(`    <changefreq>${route.changefreq}</changefreq>`);
  xml.push(`    <priority>${route.priority.toFixed(1)}</priority>`);

  if (Array.isArray(route.images)) {
    const seenImgs = new Set();
    for (const image of route.images) {
      const fullLoc = normalizeUrl(image.loc);
      if (!fullLoc || seenImgs.has(fullLoc)) continue;
      seenImgs.add(fullLoc);
      totalImages += 1;

      xml.push('    <image:image>');
      xml.push(`      <image:loc>${escapeXml(fullLoc)}</image:loc>`);

      if (image.title) {
        xml.push(`      <image:title>${escapeXml(image.title)}</image:title>`);
      }

      if (image.caption) {
        xml.push(`      <image:caption>${escapeXml(image.caption)}</image:caption>`);
      }

      xml.push('    </image:image>');
    }
  }

  if (Array.isArray(route.videos) && PRIMARY_VIDEO_ROUTES.has(route.path)) {
    for (const video of route.videos) {
      const contentLoc = normalizeUrl(video.videoUrl || video.contentUrl);
      const thumbLoc = normalizeUrl(video.poster || video.src);
      if (!contentLoc || !thumbLoc || seenGlobalVideos.has(contentLoc)) continue;
      seenGlobalVideos.add(contentLoc);
      totalVideos += 1;

      xml.push('    <video:video>');
      xml.push(`      <video:thumbnail_loc>${escapeXml(thumbLoc)}</video:thumbnail_loc>`);
      xml.push(`      <video:title>${escapeXml(String(video.title || '').slice(0, 100))}</video:title>`);
      xml.push(`      <video:description>${escapeXml(String(video.description || video.alt || '').slice(0, 2048))}</video:description>`);
      xml.push(`      <video:content_loc>${escapeXml(contentLoc)}</video:content_loc>`);
      if (Number.isFinite(video.durationSeconds)) {
        xml.push(`      <video:duration>${video.durationSeconds}</video:duration>`);
      }
      if (video.uploadDate) {
        xml.push(`      <video:publication_date>${escapeXml(video.uploadDate)}</video:publication_date>`);
      }
      xml.push('      <video:family_friendly>yes</video:family_friendly>');
      xml.push('      <video:live>no</video:live>');
      xml.push('    </video:video>');
    }
  }

  xml.push('  </url>');
}

xml.push('</urlset>');

const outputPath = path.join(process.cwd(), 'public', 'sitemap.xml');
fs.writeFileSync(outputPath, `${xml.join('\n')}\n`, 'utf8');

console.log(
  `Generated sitemap with ${SEO_ROUTES.length} URLs, ${totalImages} image entries, and ${totalVideos} video entries at ${outputPath}`
);
