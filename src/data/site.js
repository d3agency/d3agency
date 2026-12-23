export const site = {
  origin: 'https://d3tech.agency',
  name: 'd3tech',
  brandName: 'd3tech',
  email: 'contact@d3tech.agency',
  bookingUrl: 'https://cal.com/dhruvdabhi/30min',
  title: 'd3tech | Custom Websites, Web Apps & CRM Automation',
  description: 'd3tech is a studio in Gujarat, India. We design websites for service businesses, build first versions of web apps and connect enquiry forms to CRMs.',
  socialImage: { name: 'home', alt: 'd3tech. Custom websites, web apps, and CRM automation. A yellow d3 square on a cobalt chess diagram.' },
  headline: 'We build websites and web apps',
  heroIntro: 'We design websites for service businesses, build first versions of apps, and help teams get website enquiries into their CRM.',
  definition: 'd3tech is a studio for founders and service businesses. We design websites, build web apps and connect website forms to CRMs.',
  projectProcess: "Book a call and tell us about your business and what you need. We'll do our homework afterwards and come back with a written proposal and estimate before any work starts.",
  callSteps: [
    { title: 'On the call, we listen.', detail: "Tell us about your business and the problem you want to solve, or what you'd like to build. We'll ask how things work today, who's involved and what's getting in the way." },
    { title: 'After the call, we do our homework.', detail: 'We look into your business, your current setup and the options, so the plan fits how you actually work.' },
    { title: 'Then we propose a solution.', detail: "You get a written proposal: what we'd build, how long it will take and what it will cost." },
  ],
  // The hero board. Each service is a chess piece whose legal moves end on d3.
  // Every square is one step, from the first call (the start square) to launch (d3).
  boardIntro: 'Pick a project. The piece moves from the first call to launch on d3.',
  projects: [
    {
      id: 'elevora', name: 'Elevora Talent Partners', url: 'https://www.elevorapartners.pro/',
      blurb: 'A website for a recruitment and software firm, with a separate section for people looking for career support.',
      goal: 'Elevora needed a website for companies looking to hire or build software and for people looking for career support.',
      approach: 'We gave each audience a clear place to start. Companies can browse software services by project type, and job seekers have a dedicated career support page.',
    },
    {
      id: 'mankrruuti', name: 'Mankrruuti Design Studio', url: 'https://mankrruuti.com/',
      blurb: 'A portfolio for an Ahmedabad interiors studio. Customers can browse the work and send an enquiry on WhatsApp.',
      goal: 'Mankrruuti needed one place to show its interiors, curtains and made-to-order furniture.',
      approach: 'We built a page for each service and connected the enquiry form to WhatsApp. Customers can fill in their details on the site and send them as a message.',
    },
    {
      id: 'd3crm', name: 'D3CRM', url: 'https://d3crm.tech/',
      blurb: 'The CRM we built to keep track of enquiries. The contact form on this site sends messages to it.',
      goal: 'We wanted all our website enquiries in one inbox and a clear way for visitors to tell whether their message went through.',
      approach: "We built D3CRM and connected it to our contact form. When a message arrives, the form confirms it. If sending fails, the form keeps what the visitor typed.",
    },
  ],
  pricing: [
    { name: 'Small web app MVP', service: 'mvp-development', price: '$600 to $1,200', minPrice: 600, maxPrice: 1200, detail: 'The price depends on the users, screens and integrations you need in the first release.' },
    { name: 'CRM and automation', service: 'crm-automation', price: 'From $1,200', minPrice: 1200, detail: 'The price depends on which tools we connect and what you want to automate.' },
    { name: 'Websites and larger projects', price: 'Quoted after a call', detail: 'We write up the work and cost after we talk.' },
  ],
  services: [
    {
      slug: 'website-design',
      board: {
        label: 'Website', piece: 'Knight', letter: 'N', squares: ['b1', 'a3', 'c4', 'e5', 'd3'],
        steps: [
          { title: 'Call', detail: 'Tell us what you offer and where enquiries should go.' },
          { title: 'Page plan', detail: 'We agree the pages and, for a redesign, what to keep and redirect.' },
          { title: 'Design', detail: 'Pages designed and built for phones and desktops.' },
          { title: 'Details', detail: 'Page titles, share previews, a sitemap and your enquiry form.' },
          { title: 'Launch', detail: 'The site goes live with enquiries going to WhatsApp or your CRM.' },
        ],
      },
      name: 'Website design and development',
      title: 'Custom Website Design for Service Businesses | d3tech',
      heading: 'Custom websites for service businesses',
      description: 'We design and build websites for service businesses. Show your work and send customer enquiries to WhatsApp or your CRM.',
      socialImage: { name: 'website-design', alt: 'd3tech. Website design and development. A yellow path connects three squares on a cobalt grid.' },
      summary: 'New sites and redesigns for businesses that need to show their work and take enquiries.',
      intro: 'We build new websites and redesign existing ones. We work with you to decide what pages you need, what visitors should be able to do and where enquiries should go.',
      deliverables: [
        'A plan for your pages. For a redesign, we agree what to keep and set up redirects for URLs that change.',
        'Design and development for phones and desktops.',
        'Page titles, share previews, a sitemap and an enquiry form connected to WhatsApp or your CRM if needed.',
      ],
      work: [
        { id: 'elevora', name: 'Elevora Talent Partners', detail: 'We gave employers and job seekers separate parts of the site.' },
        { id: 'mankrruuti', name: 'Mankrruuti Design Studio', detail: 'We built an interiors portfolio with an enquiry form that opens WhatsApp.' },
      ],
      faqs: [
        { question: 'Can you redesign an existing website?', answer: 'Yes. Send us the link and tell us what visitors struggle to find or do. We can work out which pages to keep, rewrite or redirect.' },
        { question: 'What should I send for a website quote?', answer: 'Tell us what you offer, what visitors need to do and when you want to launch. If you already have a site, copy or photos, share those too.' },
        { question: 'Do you design websites for businesses in Ahmedabad?', answer: "Yes. We're a studio in Gujarat and work with businesses in Mahemdavad and Ahmedabad. One of them is Mankrruuti Design Studio, an Ahmedabad interiors studio whose portfolio site we built." },
        { question: 'How much does a website cost?', answer: "We quote websites after a call and send a written estimate before work starts. The price depends on the pages, whether you need to edit the site yourself and where enquiries should go." },
        { question: 'Can website enquiries go straight into my CRM?', answer: 'Yes, if your CRM supports a connection. We can also set up a confirmation email or let the right person know when a new enquiry comes in.' },
      ],
    },
    {
      slug: 'mvp-development',
      board: {
        label: 'Web app', piece: 'Bishop', letter: 'B', squares: ['f1', 'h3', 'e6', 'c4', 'd3'],
        steps: [
          { title: 'Call', detail: 'Tell us who will use it and what they need to do.' },
          { title: 'Scope', detail: 'An agreed list of what the first version needs to do.' },
          { title: 'Build', detail: 'A working app, with sign-in, permissions or integrations where needed.' },
          { title: 'Try it', detail: 'A release you can try with a small group.' },
          { title: 'Launch', detail: 'You decide what to add next from how people use it.' },
        ],
      },
      name: 'Web apps and MVP development',
      title: 'Web App & MVP Development for Founders | d3tech',
      heading: 'Web apps and MVP development',
      description: "We build first versions of web apps, customer portals and internal tools. See what's included and what a small app costs.",
      socialImage: { name: 'mvp-development', alt: 'd3tech. Web apps and MVP development. A stepped yellow path crosses a cobalt grid.' },
      summary: 'First versions of apps, customer portals and tools for your team.',
      intro: "If you're testing an app idea or your team has outgrown a spreadsheet, we can build the first version. We start with who's using it and what they need to do.",
      deliverables: [
        'An agreed list of what the first version needs to do.',
        'A working app, with sign-in, permissions or integrations where needed.',
        'A release you can try with a small group before deciding what to add.',
      ],
      work: [
        { id: 'd3crm', name: 'D3CRM', detail: 'We built an inbox for website enquiries and use it ourselves on this site.' },
      ],
      faqs: [
        { question: 'How much does a web app MVP cost?', answer: "A small MVP costs $600 to $1,200. The price depends on the users, screens and integrations you need. We'll give you a written estimate before work starts." },
        { question: 'What is a web app MVP?', answer: 'An MVP is a first version that people can use. For a customer portal, that might mean letting customers sign in and check the status of a request.' },
        { question: 'Do I need wireframes or a full specification?', answer: "No. Tell us who needs the app and what they should be able to do. If you have sketches or a spreadsheet your team works from, send those too." },
        { question: 'Can you build a tool for my team?', answer: 'Yes. Show us what your team does today, who does it and where the data lives.' },
      ],
    },
    {
      slug: 'crm-automation',
      board: {
        label: 'CRM', piece: 'Rook', letter: 'R', squares: ['a1', 'a5', 'g5', 'g3', 'd3'],
        steps: [
          { title: 'Call', detail: 'Show us the tools you use and how enquiries arrive today.' },
          { title: 'Plan', detail: 'What details to collect and who should handle each enquiry.' },
          { title: 'Connect', detail: 'Your website form connected to your CRM, with notifications if you need them.' },
          { title: 'Follow-up', detail: 'Confirmation emails or reminders where useful.' },
          { title: 'Launch', detail: 'Enquiries arrive in your CRM, with a way to spot failed submissions.' },
        ],
      },
      name: 'CRM and workflow automation',
      title: 'CRM Integration & Lead Follow-Up Automation | d3tech',
      heading: 'CRM integration and enquiry follow-up',
      description: 'Connect your website form to your CRM so your team can see new enquiries and follow up. We can add confirmations or reminders.',
      socialImage: { name: 'crm-automation', alt: 'd3tech. CRM and workflow automation. A yellow path branches across a cobalt grid.' },
      summary: 'Send website enquiries to your CRM and make it easier for your team to follow up.',
      intro: 'We connect your website forms to your CRM and other tools. Your team can see new enquiries without copying them out of email.',
      deliverables: [
        'A plan for what details to collect and who should handle each enquiry.',
        'A connection between your website form and CRM, including notifications if you need them.',
        'Confirmation emails or reminders where useful, plus a way to spot failed submissions.',
      ],
      work: [
        { id: 'd3crm', name: 'D3CRM', detail: 'Our contact form sends enquiries to D3CRM. Visitors get a confirmation when their message goes through.' },
      ],
      faqs: [
        { question: 'How much does CRM automation cost?', answer: "Projects start at $1,200. The price depends on the tools and what you want to automate. We'll send an estimate after we talk." },
        { question: 'Can you connect my existing website form to my CRM?', answer: "Yes, if the tools support a connection. Send us the names of the tools and the details you'd like to collect." },
        { question: 'Which parts of lead follow-up can I automate?', answer: 'You can create a lead, send a confirmation, notify a colleague or set a reminder when someone fills in a form.' },
        { question: 'Do I need to switch CRMs?', answer: "We'll check the one you already use first. It depends on what you need it to do and what it can connect to." },
      ],
    },
  ],
  faqs: [
    { question: 'Why is it called d3tech?', answer: "It's named after the d3 square on a chessboard." },
    { question: 'Can you work on a site I already have?', answer: 'Yes. Send us the link and tell us what you want to change.' },
    { question: 'What if I only have an idea?', answer: "Tell us who it's for and what you want them to be able to do. That's enough for a first conversation." },
  ],
};

export const servicePath = service => `/services/${service.slug}/`;
export const caseStudiesPath = '/case-studies/';
export const privacyPath = '/privacy/';
export const localServices = {
  path: '/software-development-mahemdavad-ahmedabad/',
  areas: ['Mahemdavad', 'Ahmedabad'],
  heading: 'Web development in Mahemdavad and Ahmedabad',
  title: 'Web Development & Website Design in Ahmedabad | d3tech',
  description: 'd3tech is a small studio in Gujarat. We design websites and build web apps and CRM integrations for businesses in Mahemdavad and Ahmedabad.',
  intro: "We're a small studio in Gujarat. We design and build websites, web apps and CRM integrations for businesses in Mahemdavad and Ahmedabad.",
  socialImage: { name: 'mahemdavad-ahmedabad', alt: 'd3tech. Web development in Mahemdavad and Ahmedabad. A yellow diagonal connects two squares on a cobalt grid.' },
  faqs: [
    { question: 'Do you work with businesses in Ahmedabad?', answer: "Yes. We build websites, web apps and CRM integrations for businesses in Mahemdavad and Ahmedabad. One example is the portfolio site we built for Mankrruuti Design Studio, an interiors studio in Ahmedabad." },
    { question: 'How much does a website cost?', answer: "We quote websites after a call, once we know what the site needs to do, and send a written estimate before work starts. Our guide to website costs in Ahmedabad lists the prices other studios publish and what to check in a quote." },
    { question: 'Can you redesign the website we already have?', answer: "Yes. Send us the link and tell us what isn't working. We'll suggest which pages to keep, rewrite or redirect so existing links keep working." },
    { question: 'Do you only build websites?', answer: 'No. We also build first versions of web apps, such as customer portals and tools for your team, and connect website forms to CRMs.' },
  ],
};
