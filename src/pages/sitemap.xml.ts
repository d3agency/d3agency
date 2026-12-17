import { caseStudiesPath, localServices, privacyPath, site, servicePath } from '../data/site.js';
import { buildDate } from '../lib/seo.js';

// Generated here instead of @astrojs/sitemap so every URL carries a lastmod.
export function GET() {
  const paths = ['/', caseStudiesPath, localServices.path, ...site.services.map(servicePath), privacyPath];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map(path => `  <url><loc>${site.origin}${path}</loc><lastmod>${buildDate}</lastmod></url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
