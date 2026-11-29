# D3 Agency

A responsive static website for Dhruv's independent digital studio. Built with HTML, CSS and Vite. Fonts are self-hosted.

```sh
npm install
npm run dev
npm run build
```

Deploy the generated `dist/` directory to any static host. The project enquiry form sends messages to D3CRM and includes a direct email link. Project links open the client sites and D3CRM.

## Contact form

“Discuss your project” scrolls to the contact form on the current page. It submits `name`, `email`, `message`, `_gotcha`, and the permitted `_context` metadata directly to the existing d3CRM form. Its browser key is publishable. The CRM schema and origin settings are unchanged.

Inputs use native browser editing and autocomplete. Name and message are limited to 120 and 3000 characters. Errors appear beside the fields and the status is announced to assistive technology. Submission disables only the send button; errors preserve the draft, and edits made while sending survive a successful response. No cookies or storage are used for attribution.

### Testing

- Run `npm test` for mocked submission checks: validation, payload/context constraints, duplicate prevention, 201/202 success, 422 inline errors, configuration errors, rate limits, network failures, timeouts, and edits during submission. These tests never contact d3CRM.
- Run `npm run build`, then open a service page and select “Discuss your project”. Check keyboard navigation, typing, selection, cut/paste, undo, and multiline messages on desktop and mobile. Pressing Send with empty fields should show inline errors without sending a request.
- Use d3CRM’s `/api/v1/forms/contact-form-ce9edd40/verify` endpoint for a connection check with the same headers and payload. This checks Live status, key, schema, and origin rules without creating a lead or sending notifications. Run it from the website’s origin to exercise browser CORS. The visitor form always posts to `/submissions`.
- A genuine message submitted on the website should show success and appear in the d3CRM Inbox. Live test enquiries require approval; none were sent during implementation.

## Search metadata and crawler files

`content/site.js` holds the page metadata, service descriptions and buying questions. The canonical origin is `https://d3tech.agency`. `index.html` holds the homepage markup and the enquiry form shared with all service pages.

`npm run generate` updates the homepage and generates the three service pages and crawler files. Vite builds all four routes as static HTML. The sitemap lists their canonical URLs and the structured data describes the studio, its services and breadcrumbs. The pages present FAQs as visible text. Open Graph and Twitter previews use the checked-in 1200×630 PNG.

Run `npm test`, `npm run build` and `npm run check:seo`. The SEO check verifies that the built routes match the sitemap and checks canonical URLs, structured data, enquiry paths, image dimensions and internal links. See `deploy/README.md` for production and Search Console checks.
