import { caseStudiesPath, localServices, privacyPath, site, servicePath } from '../data/site.js';
import { guides, guidePath, guidesIndex, guidesPath } from '../data/guides.js';
import { buildDate, home } from './seo.js';

const qa = questions => questions.map(({ question, answer }) => `### ${question}\n\n${answer}`).join('\n\n');

export function llmsText() {
  return `# ${site.brandName}

> ${site.definition}

Website: ${home}
Book a call: ${site.bookingUrl}. On the call we learn about your business and the problem; afterwards we do our homework and send a written proposal.
Contact: ${site.email} or the enquiry form at ${home}#contact
Founder: Dhruv.
Alternate names: D3, D3 Tech, D3 Agency.
Privacy policy: ${site.origin}${privacyPath}

## Services

${site.services.map(service => `- [${service.name}](${site.origin}${servicePath(service)}): ${service.intro}`).join('\n')}

[${localServices.heading}](${site.origin}${localServices.path})

## Case studies

${site.projects.map(project => `- [${project.name}](${site.origin}${caseStudiesPath}#${project.id}): ${project.blurb}`).join('\n')}

## Guides

[${guidesIndex.heading}](${site.origin}${guidesPath}): ${guidesIndex.intro}

${guides.map(guide => `- [${guide.heading}](${site.origin}${guidePath(guide)}) (updated ${guide.updated}): ${guide.summary}`).join('\n')}

## Pricing (USD)

${site.pricing.map(plan => `- ${plan.name}: ${plan.price}. ${plan.detail}`).join('\n')}

## How a project works

${site.projectProcess}

## Questions

${qa(site.faqs)}

${site.services.map(service => `## ${service.name}\n\n${qa(service.faqs)}`).join('\n\n')}

## ${localServices.heading}

${qa(localServices.faqs)}

${guides.map(guide => `## ${guide.heading}\n\n${qa(guide.faqs)}`).join('\n\n')}

Last updated: ${buildDate}
`;
}
