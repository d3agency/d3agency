// Guides: metadata lives here, the article body in src/content/guides/<slug>.md.
// `published` and `updated` are the real dates the text was written or last
// changed. Change `updated` only when the article itself changes.
// `faqs` are rendered on the page and mirrored in the FAQPage schema.
export const guidesPath = '/guides/';
export const guidePath = guide => `${guidesPath}${guide.slug}/`;

export const guidesIndex = {
  title: 'Guides for Websites, Quotes and CRM Forms | d3tech',
  heading: 'Guides',
  description: 'Plain guides from d3tech on what a business website costs in Ahmedabad, how to choose a web developer and how to connect a form to a CRM.',
  intro: 'Practical notes for business owners planning a website or an enquiry form. Each guide links to its sources and says where we have an interest.',
  socialImage: { name: 'guides', alt: 'd3tech. Guides. Three stacked yellow bars on a cobalt grid.' },
};

export const guides = [
  {
    slug: 'website-cost-ahmedabad',
    crumb: 'Website cost',
    heading: 'What a business website costs in Ahmedabad',
    title: 'Website Cost in Ahmedabad: Prices, Quotes and Renewals | d3tech',
    description: 'Published website prices from Ahmedabad studios, what changes the price, how to read a quote and what a site costs each year after launch.',
    summary: 'Published prices from Ahmedabad studios, what drives the price, how to read a quote and the yearly costs after launch.',
    intro: 'Published prices from Ahmedabad studios, what makes one quote higher than another, and what you keep paying after launch.',
    note: 'Written by d3tech, a small web studio in Gujarat. We quote websites after a call and don\'t publish a website price, so every figure here comes from a linked source.',
    service: 'website-design',
    published: '2026-12-23',
    updated: '2026-12-23',
    socialImage: { name: 'guide-website-cost-ahmedabad', alt: 'd3tech guide. What a business website costs in Ahmedabad. A yellow path climbs a cobalt grid.' },
    faqs: [
      { question: 'How much does a small business website cost in Ahmedabad?', answer: 'Studios that publish prices start at around ₹8,000 to ₹12,000 for a few pages. Packages with an admin panel or more pages run from about ₹15,000 to ₹30,000, and custom design, online shops and integrations cost more.' },
      { question: 'Is GST included in website quotes?', answer: 'Not always. The GST Council gives the rate on IT services as 18%, and many published prices don\'t say whether it is included. Ask for the total with GST in writing.' },
      { question: 'Why does hosting cost more after the first year?', answer: 'Intro prices are often discounts that need a long prepayment, or a free first year bundled with the website. Renewals are charged at the regular price, so ask for the renewal price before you agree.' },
    ],
  },
  {
    slug: 'web-development-companies-ahmedabad',
    crumb: 'Companies in Ahmedabad',
    heading: 'Web development companies in Ahmedabad: a shortlist and how to choose',
    title: 'Web Development Companies in Ahmedabad: A Shortlist | d3tech',
    description: 'Ten Ahmedabad web development companies checked against their own websites, in alphabetical order, with how to compare them and what to ask.',
    summary: 'Ten Ahmedabad firms checked against their own websites, in alphabetical order, plus how to compare them.',
    intro: 'd3tech wrote this list. We are a small web studio in Gujarat working with businesses in Mahemdavad and Ahmedabad, so we compete with these firms. It isn\'t a ranking, and we left ourselves out.',
    note: 'Every entry comes from the company\'s own website, checked on 23 December 2026. Nobody paid to be included. Tell us if a detail is out of date and we\'ll correct it.',
    service: 'website-design',
    published: '2026-12-23',
    updated: '2026-12-23',
    socialImage: { name: 'guide-web-development-companies-ahmedabad', alt: 'd3tech guide. Web development companies in Ahmedabad. Six yellow squares spread across a cobalt grid.' },
    faqs: [
      { question: 'Is this list a ranking?', answer: 'No. The companies are in alphabetical order. We checked that each one has an Ahmedabad office on its own website and described what it lists, without judging which is better.' },
      { question: 'Why isn\'t d3tech on the list?', answer: 'We wrote it, so including ourselves wouldn\'t be neutral. If you want to talk to us as well, book a call.' },
      { question: 'Should I choose a large firm or a small studio?', answer: 'It depends on the project. Large firms suit complex platforms and long projects. For most business websites, a small studio means you work with the people building the site.' },
    ],
  },
  {
    slug: 'website-form-to-crm',
    crumb: 'Form to CRM',
    heading: 'Connecting a website enquiry form to a CRM',
    title: 'Connect a Website Form to a CRM: Fields, Failures, Tests | d3tech',
    description: 'How a website enquiry form sends leads to a CRM, what to collect, how to handle failures and duplicates, and how to test it, using our own form as the example.',
    summary: 'How a form reaches a CRM, what to collect, how to handle failures and how to test it, using our own form as the example.',
    intro: 'How enquiries get from your website into a CRM, and how to make sure none go missing. The worked example is the contact form on this site, which sends enquiries to D3CRM.',
    note: 'Written by d3tech. We built D3CRM and the contact form on this site, and connecting forms to CRMs is one of our services. The details of our form here match its code.',
    service: 'crm-automation',
    published: '2026-12-23',
    updated: '2026-12-23',
    socialImage: { name: 'guide-website-form-to-crm', alt: 'd3tech guide. Connecting a website form to a CRM. A yellow path splits in two on a cobalt grid.' },
    faqs: [
      { question: 'Is it safe to put a form key in the website code?', answer: 'Yes, if it is a publishable key that only identifies the form. Our form key lets the browser submit to one form. The CRM still checks the form status and every field before it accepts an enquiry.' },
      { question: 'What happens if the CRM is down when someone sends a message?', answer: 'The form should say that delivery could not be confirmed, keep what the visitor typed and offer another way to reach you, such as an email address. It should never show a success message without a confirmation.' },
      { question: 'Do I need Zapier to connect a form to a CRM?', answer: 'No. Most CRMs offer their own forms or a form API. A tool like Zapier helps when the form tool and CRM have no direct connection.' },
    ],
  },
];
