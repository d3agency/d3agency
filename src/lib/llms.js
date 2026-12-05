import { caseStudiesPath, localServices, site, servicePath } from '../data/site.js';
import { buildDate, home } from './seo.js';

const qa = questions => questions.map(({ question, answer }) => `### ${question}\n\n${answer}`).join('\n\n');

export function llmsText() {
  return `# ${site.brandName}

> ${site.definition}

${site.slogan} ${site.nameStory}

Website: ${home}
Contact: ${site.email} or the enquiry form at ${home}#contact
Founder: Dhruv. ${site.brandName} designs, builds and launches every project as a studio.
Alternate names: D3, D3 Tech, D3 Agency.

## Services

${site.services.map(service => `- [${service.name}](${site.origin}${servicePath(service)}): ${service.intro}`).join('\n')}

[${localServices.heading}](${site.origin}${localServices.path})

## Case studies

${site.projects.map(project => `- [${project.name}](${site.origin}${caseStudiesPath}#${project.id}): ${project.blurb}`).join('\n')}

## Pricing (INR)

${site.pricing.map(plan => `- ${plan.name}: ${plan.price}. ${plan.detail}`).join('\n')}

## How a project works

${site.process.map(({ name, detail }, index) => `${index + 1}. ${name}: ${detail}`).join('\n')}

## Questions

${qa(site.faqs)}

${site.services.map(service => `## ${service.name}\n\n${qa(service.faqs)}`).join('\n\n')}

Last updated: ${buildDate}
`;
}
