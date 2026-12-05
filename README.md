# D3 Agency

A responsive website for Dhruv's independent digital studio, built with Astro. Every page is prerendered to plain HTML at build time (`output: 'static'`, no adapter and no server process), so crawlers, answer engines and visitors without JavaScript get the full content. Fonts are self-hosted.

```sh
npm install
npm run dev      # Astro dev server
npm run build    # writes dist/
npm run preview  # serves dist/
npm test         # contact form tests
npm run check    # verifies dist/ (run after build)
```

Node 22.23.4 or newer is required.

Deploy the generated `dist/` directory to any static host. The project enquiry form sends messages to D3CRM and includes a direct email link. The client project cards link to their case studies and include secondary links to the live sites.

## Contact form

“Discuss your project” scrolls to the contact form on the current page. It submits `name`, `email`, `message`, `_gotcha`, and the permitted `_context` metadata directly to the existing d3CRM form. Its browser key is publishable. The CRM schema and origin settings are unchanged.

Inputs use native browser editing and autocomplete. Name and message are limited to 120 and 3000 characters. Errors appear beside the fields and the status is announced to assistive technology. Submission disables only the send button; errors preserve the draft, and edits made while sending survive a successful response. No cookies or storage are used for attribution.

### Testing

- Run `npm test` for mocked submission checks: validation, payload/context constraints, duplicate prevention, 201/202 success, 422 inline errors, configuration errors, rate limits, network failures, timeouts, and edits during submission. These tests never contact d3CRM.
- Run `npm run build`, then open a service page and select “Discuss your project”. Check keyboard navigation, typing, selection, cut/paste, undo, and multiline messages on desktop and mobile. Pressing Send with empty fields should show inline errors without sending a request.
- Use d3CRM’s `/api/v1/forms/contact-form-ce9edd40/verify` endpoint for a connection check with the same headers and payload. This checks Live status, key, schema, and origin rules without creating a lead or sending notifications. Run it from the website’s origin to exercise browser CORS. The visitor form always posts to `/submissions`.
- A genuine message submitted on the website should show success and appear in the d3CRM Inbox. Live test enquiries require approval; none were sent during implementation.

## Structure

- `src/data/site.js` is the single source of truth for copy, services, pricing, FAQs and projects.
- `src/pages/` holds the homepage, the service page route (`services/[slug]`) and the generated `robots.txt`, `sitemap.xml`, `llms.txt` and `llm.txt` endpoints.
- `src/layouts/Layout.astro` renders the head metadata, JSON-LD and shared chrome. `src/lib/seo.js` builds the schema graph and the build date used for `dateModified` and sitemap `lastmod`.
- `src/components/` holds the section components. `src/styles/style.css` is imported once by the layout.
- `src/scripts/` holds the contact form module and the scroll reveal, bundled by Astro as one small client script.
- `public/` holds assets served at fixed URLs: fonts, images and Open Graph cards.

## Search metadata and crawler files

The canonical origin is `https://d3tech.agency`. The sitemap, robots file and `llms.txt` (with `llm.txt` as an identical copy) are generated from `src/data/site.js` at build time, so they never drift from the pages. The structured data describes the studio, its services and breadcrumbs, and the FAQ schema mirrors the visible questions. Each indexable page has its own 1200×630 PNG for Open Graph and X previews. On macOS, run `swift scripts/generate-social-images.swift --cards` to regenerate the interior page cards.

Run `npm test`, `npm run build` and `npm run check`. The check reads `dist/` and verifies canonical URLs, structured data, FAQ mirroring, sitemap lastmod, crawler allowances, the enquiry paths, image dimensions, duplicate IDs and internal links. See `deploy/README.md` for production and Search Console checks.
