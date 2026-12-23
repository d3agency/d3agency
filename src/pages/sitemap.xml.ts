import { caseStudiesPath, localServices, privacyPath, site, servicePath } from '../data/site.js';
import { guides, guidePath, guidesPath } from '../data/guides.js';
import { latestGuideDate } from '../lib/guides.js';
import { buildDate } from '../lib/seo.js';

// Generated here instead of @astrojs/sitemap so every URL carries a lastmod.
export function GET() {
  // Guides carry their own updated date; the index changes when any guide does.
  const entries = [
    ...['/', caseStudiesPath, localServices.path, ...site.services.map(servicePath), privacyPath].map(path => [path, buildDate]),
    [guidesPath, latestGuideDate()],
    ...guides.map(guide => [guidePath(guide), guide.updated]),
  ];
  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries.map(([path, lastmod]) => `  <url><loc>${site.origin}${path}</loc><lastmod>${lastmod}</lastmod></url>`).join('\n')}
</urlset>
`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
