export const site = {
  origin: 'https://d3tech.agency',
  name: 'D3 Agency',
  email: 'dhruvdabhi101@gmail.com',
  title: 'D3 Agency: Websites, Web Apps & CRM Automation for Founders',
  description: 'D3 Agency is Dhruv’s one-person studio. It builds websites that win enquiries, web app MVPs and CRM automation for founders and service businesses.',
  slogan: 'Your next move, built.',
  headline: 'Websites that win enquiries, wired to your CRM.',
  definition: 'D3 Agency is Dhruv’s one-person studio for founders and service businesses. I design and build websites, web app MVPs and the CRM automation behind them, from the first call to launch.',
  nameStory: 'In chess, d3 is a quiet opening move. It commits to nothing flashy and opens a line for every piece that follows. D3 Agency builds the same way: the smallest version that works, live quickly, then the next move.',
  proof: [
    { value: '2', label: 'client websites live: Elevora and Mankrruuti' },
    { value: '1', label: 'in-house CRM, D3CRM, that receives every enquiry sent from this site' },
    { value: '1', label: 'developer you work with, from scope to launch' },
  ],
  process: [
    { name: 'Opening', detail: 'A call about what you want to build, who it is for and what a visitor or user should do first.' },
    { name: 'Plan', detail: 'An agreed scope and estimate for the first release, before any work starts.' },
    { name: 'Build', detail: 'Design and development with check-ins, so you see the work as it takes shape.' },
    { name: 'Next move', detail: 'Launch, then decide together what is worth building next based on real use.' },
  ],
  services: [
    {
      slug: 'website-design',
      topic: 'a custom website',
      name: 'Website design & development',
      title: 'Custom Website Design for Service Businesses | D3 Agency',
      heading: 'Custom websites for service businesses',
      description: 'Get a custom website that explains your services, shows your work and makes it easy to enquire. Dhruv handles design, development and launch.',
      intro: 'D3 Agency designs and builds websites for service businesses that need to explain what they do, show their work and turn interest into project enquiries. Work directly with Dhruv on a new site or a redesign.',
      when: 'This is a good fit if you’re launching a business, sending prospects to a site that no longer reflects your work, or relying on email and social messages to explain what you offer.',
      deliverables: [
        'Page structure built around your services, proof of work and the questions prospects ask before getting in touch.',
        'Responsive design and development for the pages agreed in scope. This could be one landing page or a site with separate service and project pages.',
        'Launch setup with descriptive page titles, share previews, a sitemap and an enquiry form connected to the destination we agree on.',
      ],
      work: [
        { id: 'mankrruuti', name: 'Mankrruuti Design Studio', detail: 'A portfolio website that brings together interiors, curtains and made-to-order furniture projects from an Ahmedabad design studio.' },
        { id: 'elevora', name: 'Elevora Talent Partners', detail: 'A website for a talent partner with distinct paths for employers and professionals.' },
      ],
      faqs: [
        { question: 'Can you redesign an existing website?', answer: 'Yes. Send your current URL and explain what prospects struggle to find or do. We can agree which content and pages to keep, which need rewriting, and which changed URLs need redirects.' },
        { question: 'What should I send for a website quote?', answer: 'Share your current site if you have one, the services you want to promote, what visitors should do, and any target launch date. Let me know if your copy, photos and branding are ready, since those affect the scope.' },
        { question: 'Can website enquiries go straight into my CRM?', answer: 'Yes. If your CRM supports an integration, the form can send new enquiries there. We can also scope a confirmation email or a notification so the right person can follow up.' },
      ],
    },
    {
      slug: 'mvp-development',
      topic: 'a web app MVP',
      name: 'Web apps & MVP development',
      title: 'Web App & MVP Development for Founders | D3 Agency',
      heading: 'Web app and MVP development for founders',
      description: 'Build a web app MVP, customer portal or internal tool with D3 Agency. Work with Dhruv to scope the first release and put it in front of real users.',
      intro: 'D3 Agency builds web app MVPs, customer portals, dashboards and internal tools. Dhruv works with you to define the first workflow, build it and get it in front of the people who will use it.',
      when: 'This is a good fit if you have a product idea with a clear first user, or your team is managing a recurring workflow across spreadsheets and email.',
      deliverables: [
        'A first-release scope that identifies the primary user, their main task and what they need to complete it.',
        'A working web app around the agreed workflow, with features such as sign-in, permissions, dashboards or integrations where the workflow calls for them.',
        'A release you can try with a small group and use to decide which features to build next.',
      ],
      work: [
        { id: 'd3crm', name: 'D3CRM', detail: 'D3 Agency’s own website-enquiry CRM captures form submissions and gives teams an inbox for following up. This site uses it for project enquiries.' },
      ],
      faqs: [
        { question: 'What is a web app MVP?', answer: 'A web app MVP is the smallest usable version of a product that lets real users complete its core task. For a customer portal, that might mean letting customers sign in and see the status of a request before adding messaging or reporting.' },
        { question: 'Do I need wireframes or a full specification?', answer: 'You can start with a description of who the app is for and what they should be able to do. Sketches, spreadsheets or examples of the current workflow can help Dhruv estimate the work and define the first release.' },
        { question: 'Can you build an internal tool for an existing business?', answer: 'Yes. Share a workflow your team repeats, who is involved and where the data lives today. We can scope a dashboard or tool around the steps that take the most time.' },
      ],
    },
    {
      slug: 'crm-automation',
      topic: 'CRM automation',
      name: 'CRM & workflow automation',
      title: 'CRM Integration & Lead Follow-Up Automation | D3 Agency',
      heading: 'CRM integration and lead follow-up automation',
      description: 'Send website enquiries to your CRM, notify the right person and automate acknowledgements or reminders. D3 Agency builds workflows around your tools.',
      intro: 'D3 Agency connects website forms, CRMs and the tools your team already uses. Dhruv builds workflows that capture enquiries, route them to the right person and help your team follow up.',
      when: 'This is a good fit if enquiries sit in an email inbox, someone retypes every lead into a CRM, or follow-up depends on remembering who needs a reply.',
      deliverables: [
        'A map of how an enquiry arrives, which fields your team needs and who should handle it.',
        'A connection between your form and CRM, with notifications or lead routing based on the agreed rules.',
        'Acknowledgement emails or follow-up reminders where useful, with checks for submissions that can’t reach their destination.',
      ],
      work: [
        { id: 'd3crm', name: 'D3 Agency’s enquiry workflow', detail: 'This website sends its contact form to D3CRM. The form gives visitors a confirmation when the enquiry is accepted and keeps their draft if sending fails.' },
      ],
      faqs: [
        { question: 'Can you connect my existing website form to my CRM?', answer: 'Yes, if the form and CRM provide a suitable integration, API or webhook. Share the tools and the fields you need to capture. Dhruv can check what the integration supports before scoping it.' },
        { question: 'Which parts of lead follow-up can I automate?', answer: 'A form submission can create a lead, send an acknowledgement, notify the person responsible and schedule a follow-up reminder. Your team can still review and reply to the enquiry personally.' },
        { question: 'Do I need to switch CRM tools?', answer: 'Start with the CRM you already use. Whether it can handle the workflow depends on the available integrations and what you want to automate.' },
      ],
    },
  ],
  faqs: [
    { question: 'Why is it called D3 Agency?', answer: 'd3 is a square on a chessboard. Moving a pawn to d3 is a quiet, solid opening that keeps options open for later. D3 Agency works the same way. It ships the smallest version of a website or web app that works, then builds the next move on real feedback.' },
    { question: 'What does D3 Agency do?', answer: 'D3 Agency is an independent studio run by Dhruv. It designs and builds custom websites, develops web app MVPs, and connects website enquiries to CRMs and follow-up workflows.' },
    { question: 'Who does D3 Agency work with?', answer: 'D3 Agency works with founders launching a first web app and service businesses that need a new website, a redesign or a better way to handle enquiries.' },
    { question: 'How does a project work?', answer: 'We start by talking through what you want to build and agreeing the scope. Dhruv designs and develops the project with check-ins along the way, then helps you launch it.' },
    { question: 'How much does a website or web app cost?', answer: 'Cost depends on the pages, features and integrations you need. Share your goal, target launch date and any budget range. Dhruv will discuss the scope and estimate with you before work begins.' },
  ],
};

export const servicePath = service => `/services/${service.slug}/`;
