import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { site, servicePath } from '../content/site.js';

const esc = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const home = `${site.origin}/`;
const image = `${site.origin}/og/home.png`;
const imageAlt = 'D3 Agency. Websites, web apps and automation for founders and businesses.';
const organizationId = `${home}#organization`;
const websiteId = `${home}#website`;
const alternateName = ['D3', 'D3 Tech', 'd3tech', 'D3 Tech Agency'];
const organization = {
  '@type': 'Organization', '@id': organizationId, name: site.name, alternateName,
  description: site.description, url: home, email: site.email,
  logo: { '@type': 'ImageObject', url: `${site.origin}/logo.png`, width: 512, height: 512 },
  founder: { '@type': 'Person', name: 'Dhruv' },
  makesOffer: site.services.map(service => ({
    '@type': 'Offer', itemOffered: { '@id': `${site.origin}${servicePath(service)}#service` },
  })),
};
const website = {
  '@type': 'WebSite', '@id': websiteId, url: home, name: site.name, alternateName,
  publisher: { '@id': organizationId }, inLanguage: 'en',
};
const serviceEntity = service => {
  const url = `${site.origin}${servicePath(service)}`;
  return {
    '@type': 'Service', '@id': `${url}#service`, name: service.name, description: service.intro,
    url, provider: { '@id': organizationId },
  };
};

function metadata(page, service) {
  const url = service ? `${site.origin}${servicePath(service)}` : home;
  const graph = [organization, website, {
    '@type': 'WebPage', '@id': `${url}#webpage`, url, name: page.title, description: page.description,
    isPartOf: { '@id': websiteId }, inLanguage: 'en',
    about: { '@id': service ? `${url}#service` : organizationId },
    primaryImageOfPage: { '@type': 'ImageObject', url: image },
    ...(service ? { breadcrumb: { '@id': `${url}#breadcrumb` } } : {}),
  }];
  if (service) {
    graph.push(serviceEntity(service), {
      '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: home },
        { '@type': 'ListItem', position: 2, name: service.name, item: url },
      ],
    });
  } else {
    graph.push(...site.services.map(serviceEntity));
  }
  return `<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
<meta name="robots" content="index, follow, max-image-preview:large">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${site.name}">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:image" content="${image}">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${imageAlt}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(page.title)}">
<meta name="twitter:description" content="${esc(page.description)}">
<meta name="twitter:image" content="${image}">
<meta name="twitter:image:alt" content="${imageAlt}">
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c')}</script>`;
}

function fill(source, name, content) {
  const start = `<!-- ${name}:start -->`;
  const end = `<!-- ${name}:end -->`;
  if (!source.includes(start) || !source.includes(end)) throw new Error(`Homepage ${name} markers are missing.`);
  return source.replace(new RegExp(`${start}[\\s\\S]*?${end}`), () => `${start}\n${content}\n${end}`);
}

const serviceLink = service => `<a class="text-link" href="${servicePath(service)}">${esc(service.name)}</a>`;
const services = `<div class="service-list">
${site.services.map(service => `<article class="service" data-reveal><h3>${serviceLink(service)}</h3><p>${esc(service.description)}</p></article>`).join('\n')}
</div>`;
const faq = questions => `<dl class="answer-list">
${questions.map(({ question, answer }) => `<div><dt>${esc(question)}</dt><dd>${esc(answer)}</dd></div>`).join('\n')}
</dl>`;

let source = readFileSync('index.html', 'utf8');
source = fill(source, 'seo', metadata(site));
source = fill(source, 'services', services);
source = fill(source, 'faq', faq(site.faqs));
writeFileSync('index.html', source);

const header = source.slice(0, source.indexOf('<main id="main">'))
  .replace('href="#services"', 'href="/#services"')
  .replace('href="#work"', 'href="/#work"');
const footer = source.slice(source.indexOf('<footer class="ground"'));
for (const service of site.services) {
  const path = servicePath(service).slice(1);
  mkdirSync(path, { recursive: true });
  writeFileSync(`${path}index.html`, `${fill(header, 'seo', metadata(service, service))}<main id="main">
<section class="hero" aria-labelledby="hero-title">
<div class="wrap">
<nav class="breadcrumbs" aria-label="Breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">${esc(service.name)}</span></nav>
<h1 id="hero-title">${esc(service.heading)}</h1>
<p class="lede">${esc(service.intro)}</p>
<a class="button" href="#contact">Discuss your project</a>
</div>
</section>
<section class="section"><div class="wrap">
<h2>What we can build</h2>
<p class="service-note">${esc(service.when)}</p>
<ul class="scope-list">
${service.deliverables.map(item => `<li>${esc(item)}</li>`).join('\n')}
</ul>
</div></section>
<section class="section"><div class="wrap">
<h2>Related work</h2>
<dl class="answer-list">
${service.work.map(project => `<div><dt><a class="text-link" href="/#${project.id}">${esc(project.name)}</a></dt><dd>${esc(project.detail)}</dd></div>`).join('\n')}
</dl>
</div></section>
<section class="section"><div class="wrap">
<h2>Common questions</h2>
${faq(service.faqs)}
</div></section>
<section class="section"><div class="wrap">
<h2>Other services</h2>
<ul class="related-services">${site.services.filter(other => other !== service).map(other => `<li>${serviceLink(other)}</li>`).join('')}</ul>
</div></section>
</main>
${footer}`);
}

writeFileSync('public/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${['/', ...site.services.map(servicePath)].map(path => `  <url><loc>${site.origin}${path}</loc></url>`).join('\n')}
</urlset>
`);
writeFileSync('public/robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${site.origin}/sitemap.xml\n`);
const llms = `# D3 Agency

> ${site.description}

- [Homepage](${home}): About the studio, selected work and common questions.
${site.services.map(service => `- [${service.name}](${site.origin}${servicePath(service)}): ${service.description}`).join('\n')}
- [Project enquiries](${home}#contact): Contact Dhruv about a project.
`;
writeFileSync('public/llms.txt', llms);
writeFileSync('public/llm.txt', llms);
console.log('Generated homepage, service pages and crawl files.');
