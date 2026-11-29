import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { site, servicePath } from '../content/site.js';

const esc = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
const home = `${site.origin}/`;
const image = `${site.origin}/og/home.png`;
const imageAlt = 'D3 Agency. Websites, web apps and automation for founders and businesses.';
const today = new Date().toISOString().slice(0, 10);
const organizationId = `${home}#organization`;
const websiteId = `${home}#website`;
const alternateName = ['D3', 'D3 Tech', 'd3tech', 'D3 Tech Agency'];
const organization = {
  '@type': 'Organization', '@id': organizationId, name: site.name, alternateName,
  description: site.description, slogan: site.slogan, url: home, email: site.email,
  knowsAbout: ['Website design', 'Web development', 'Web app MVP development', 'CRM integration', 'Lead follow-up automation'],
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
const priceFor = service => site.pricing.find(plan => plan.service === service.slug);
const serviceEntity = service => {
  const url = `${site.origin}${servicePath(service)}`;
  const plan = priceFor(service);
  return {
    '@type': 'Service', '@id': `${url}#service`, name: service.name, description: service.intro,
    url, provider: { '@id': organizationId }, areaServed: 'Worldwide',
    ...(plan ? { offers: { '@type': 'Offer', name: plan.name, description: plan.detail, priceCurrency: 'INR', priceSpecification: {
      '@type': 'PriceSpecification', priceCurrency: 'INR', minPrice: plan.minPrice, ...(plan.maxPrice ? { maxPrice: plan.maxPrice } : {}),
    } } } : {}),
  };
};

const faqPage = (url, questions) => ({
  '@type': 'FAQPage', '@id': `${url}#faq`, isPartOf: { '@id': `${url}#webpage` },
  mainEntity: questions.map(({ question, answer }) => ({
    '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
});

function metadata(page, service) {
  const url = service ? `${site.origin}${servicePath(service)}` : home;
  const graph = [organization, website, {
    '@type': 'WebPage', '@id': `${url}#webpage`, url, name: page.title, description: page.description,
    isPartOf: { '@id': websiteId }, inLanguage: 'en', dateModified: today,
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
  graph.push(faqPage(url, page.faqs));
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
const board = `<div class="board" aria-hidden="true">${[8, 7, 6, 5, 4, 3, 2, 1].map(rank =>
  [...'abcdefgh'].map((file, index) => `<span class="${(rank + index) % 2 ? 'sq dark' : 'sq'}${file === 'd' && rank === 3 ? ' d3' : ''}"></span>`).join('')).join('')}</div>`;
const hero = `<section class="hero" aria-labelledby="hero-title">
<div class="wrap hero-grid">
<div class="hero-copy">
<p class="eyebrow">${esc(site.name)} · ${esc(site.slogan)}</p>
<h1 id="hero-title">${esc(site.headline)}</h1>
<p class="lede">${esc(site.definition)}</p>
<div class="hero-actions"><a class="button" href="#contact">Discuss your project</a><a class="text-link" href="#work">See recent work</a></div>
</div>
<figure class="move" id="why-d3">
${board}
<figcaption><strong>Why “D3”?</strong> ${esc(site.nameStory)}</figcaption>
</figure>
</div>
<ul class="proof wrap" aria-label="D3 Agency in numbers">
${site.proof.map(({ value, label }) => `<li><span class="proof-value">${esc(value)}</span> ${esc(label)}</li>`).join('\n')}
</ul>
</section>`;
const process = `<ol class="process">
${site.process.map(({ name, detail }, index) => `<li data-reveal><span class="num">0${index + 1}</span><h3>${esc(name)}</h3><p>${esc(detail)}</p></li>`).join('\n')}
</ol>`;
const pricing = `<div class="pricing">
${site.pricing.map(plan => `<article class="plan" data-reveal><h3>${esc(plan.name)}</h3><p class="plan-price">${esc(plan.price)}</p><p>${esc(plan.detail)}</p>${plan.service ? `<a class="text-link" href="${servicePath(site.services.find(service => service.slug === plan.service))}">What’s included</a>` : '<a class="text-link" href="#contact">Start a conversation</a>'}</article>`).join('\n')}
</div>`;
const faq = questions => `<dl class="answer-list">
${questions.map(({ question, answer }) => `<div><dt>${esc(question)}</dt><dd>${esc(answer)}</dd></div>`).join('\n')}
</dl>`;

let source = readFileSync('index.html', 'utf8');
source = fill(source, 'seo', metadata(site));
source = fill(source, 'hero', hero);
source = fill(source, 'services', services);
source = fill(source, 'process', process);
source = fill(source, 'pricing', pricing);
source = fill(source, 'faq', faq(site.faqs));
writeFileSync('index.html', source);

const header = source.slice(0, source.indexOf('<main id="main">'))
  .replace('href="#services"', 'href="/#services"')
  .replace('href="#work"', 'href="/#work"')
  .replace('href="#process"', 'href="/#process"')
  .replace('href="#pricing"', 'href="/#pricing"');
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
${priceFor(service) ? `<p class="price-tag"><span>${esc(priceFor(service).name)}</span> ${esc(priceFor(service).price)}</p>` : ''}
<a class="button" href="#contact">Discuss your project</a>
</div>
</section>
<section class="section"><div class="wrap">
<h2>What’s included when D3 Agency builds ${esc(service.topic)}?</h2>
<p class="service-note">${esc(service.when)}</p>
<ul class="scope-list">
${service.deliverables.map(item => `<li>${esc(item)}</li>`).join('\n')}
</ul>
</div></section>
<section class="section"><div class="wrap">
<h2>Where has D3 Agency done this before?</h2>
<dl class="answer-list">
${service.work.map(project => `<div><dt><a class="text-link" href="/#${project.id}">${esc(project.name)}</a></dt><dd>${esc(project.detail)}</dd></div>`).join('\n')}
</dl>
</div></section>
<section class="section"><div class="wrap">
<h2>Questions about ${esc(service.topic)}</h2>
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
${['/', ...site.services.map(servicePath)].map(path => `  <url><loc>${site.origin}${path}</loc><lastmod>${today}</lastmod></url>`).join('\n')}
</urlset>
`);
const answerBots = ['OAI-SearchBot', 'ChatGPT-User', 'GPTBot', 'Claude-SearchBot', 'Claude-User', 'ClaudeBot', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Bingbot'];
writeFileSync('public/robots.txt', `User-agent: *\nAllow: /\n\n# Search and answer engines are welcome to read and cite this site.\n${answerBots.map(bot => `User-agent: ${bot}\nAllow: /\n`).join('\n')}\nSitemap: ${site.origin}/sitemap.xml\n`);
const qa = questions => questions.map(({ question, answer }) => `### ${question}\n\n${answer}`).join('\n\n');
const llms = `# ${site.name}

> ${site.definition}

${site.slogan} ${site.nameStory}

Website: ${home}
Contact: ${site.email} or the enquiry form at ${home}#contact
Founder: Dhruv, who designs and develops every project.
Alternate names: D3, D3 Tech, d3tech.

## Services

${site.services.map(service => `- [${service.name}](${site.origin}${servicePath(service)}): ${service.intro}`).join('\n')}

## Work

${[...new Map(site.services.flatMap(service => service.work).map(project => [project.id, project])).values()].map(project => `- ${project.name}: ${project.detail}`).join('\n')}

## Pricing (INR)

${site.pricing.map(plan => `- ${plan.name}: ${plan.price}. ${plan.detail}`).join('\n')}

## How a project works

${site.process.map(({ name, detail }, index) => `${index + 1}. ${name}: ${detail}`).join('\n')}

## Questions

${qa(site.faqs)}

${site.services.map(service => `## ${service.name}\n\n${qa(service.faqs)}`).join('\n\n')}

Last updated: ${today}
`;
writeFileSync('public/llms.txt', llms);
writeFileSync('public/llm.txt', llms);
console.log('Generated homepage, service pages and crawl files.');
