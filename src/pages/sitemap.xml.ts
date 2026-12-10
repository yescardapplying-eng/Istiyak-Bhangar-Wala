import type { APIRoute } from 'astro';
import { RESIDENTIAL_SERVICES } from '@/data/services';
import { SCRAP_MATERIALS } from '@/data/materials';
import { VERIFIED_LOCATIONS } from '@/data/locations';
import { ALL_BLOGS } from '@/data/blogs';

export const GET: APIRoute = ({ site }) => {
  const origin = (site?.toString() || 'https://example.com').replace(/\/+$/, '');

  const staticRoutes = [
    '/',
    '/about-us/',
    '/what-we-buy/',
    '/services/',
    '/scrap-prices/',
    '/service-areas/',
    '/blog/',
    '/contact-us/',
    '/privacy-policy/',
    '/terms-and-conditions/',
    ...RESIDENTIAL_SERVICES.map((s) => `/services/${s.slug}/`),
    ...SCRAP_MATERIALS.map((m) => `/scrap/${m.slug}/`),
    ...VERIFIED_LOCATIONS.map((l) => `/service-areas/${l.slug}/`),
    ...ALL_BLOGS.map((b) => `/blog/${b.slug}/`),
  ];

  const urlsXml = staticRoutes
    .map((route) => `  <url><loc>${origin}${route}</loc></url>`)
    .join('\n');

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlsXml}
</urlset>
`;

  return new Response(body, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
