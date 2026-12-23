import { execSync } from 'node:child_process';
import { localServices, site, servicePath } from '../data/site.js';

export const home = `${site.origin}/`;
export function socialImage({ name, alt }) {
  return { url: `${site.origin}/og/${name}.png`, width: 1200, height: 630, type: 'image/png', alt };
}
// One date for every page and crawl file in a build. It is the date of the last
// commit that touched the site's content, so a redeploy without changes does not
// tell crawlers that every page changed. Falls back to today outside a git checkout.
function lastContentCommit() {
  try {
    const date = execSync('git log -1 --format=%cs -- src public', { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
    return /^\d{4}-\d{2}-\d{2}$/.test(date) ? date : null;
  } catch {
    return null;
  }
}
export const buildDate = lastContentCommit() ?? new Date().toISOString().slice(0, 10);

const organizationId = `${home}#organization`;
const websiteId = `${home}#website`;
const alternateName = ['D3 Agency', 'D3', 'D3 Tech', 'D3 Tech Agency'];

export const serviceUrl = service => `${site.origin}${servicePath(service)}`;
export const planFor = service => site.pricing.find(plan => plan.service === service.slug);

const organization = {
  '@type': 'Organization', '@id': organizationId, name: site.name, alternateName,
  description: site.description, url: home, email: site.email,
  knowsAbout: ['Website design', 'Web development', 'Web app MVP development', 'CRM integration', 'Lead follow-up automation'],
  logo: { '@type': 'ImageObject', url: `${site.origin}/logo.png`, width: 512, height: 512 },
  founder: { '@type': 'Person', name: 'Dhruv' },
  areaServed: localServices.areas.map(name => ({ '@type': 'City', name, containedInPlace: { '@type': 'State', name: 'Gujarat' } })),
  makesOffer: site.services.map(service => ({ '@type': 'Offer', itemOffered: { '@id': `${serviceUrl(service)}#service` } })),
};

const website = {
  '@type': 'WebSite', '@id': websiteId, url: home, name: site.name, alternateName,
  publisher: { '@id': organizationId }, inLanguage: 'en',
};

function serviceEntity(service) {
  const url = serviceUrl(service);
  const plan = planFor(service);
  return {
    '@type': 'Service', '@id': `${url}#service`, name: service.name, description: service.intro,
    url, provider: { '@id': organizationId }, areaServed: 'Worldwide',
    ...(plan ? { offers: { '@type': 'Offer', name: plan.name, description: plan.detail, priceCurrency: 'USD', priceSpecification: {
      '@type': 'PriceSpecification', priceCurrency: 'USD', minPrice: plan.minPrice, ...(plan.maxPrice ? { maxPrice: plan.maxPrice } : {}),
    } } } : {}),
  };
}

const faqPage = (url, questions) => ({
  '@type': 'FAQPage', '@id': `${url}#faq`, isPartOf: { '@id': `${url}#webpage` },
  mainEntity: questions.map(({ question, answer }) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })),
});

export function structuredData(page, url, service, image) {
  const graph = [organization, website, {
    '@type': 'WebPage', '@id': `${url}#webpage`, url, name: page.title, description: page.description,
    isPartOf: { '@id': websiteId }, inLanguage: 'en', dateModified: buildDate,
    about: { '@id': service ? `${url}#service` : organizationId },
    primaryImageOfPage: { '@type': 'ImageObject', url: image.url, width: image.width, height: image.height },
    ...(service ? { breadcrumb: { '@id': `${url}#breadcrumb` } } : {}),
  }];
  if (service) {
    graph.push(serviceEntity(service), {
      '@type': 'BreadcrumbList', '@id': `${url}#breadcrumb`, itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: home },
        { '@type': 'ListItem', position: 2, name: service.name, item: url },
      ],
    });
  } else if (url === home) {
    graph.push(...site.services.map(serviceEntity));
  }
  if (page.faqs?.length) graph.push(faqPage(url, page.faqs));
  // "<" is escaped so no string in the data can close the script tag.
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c');
}
