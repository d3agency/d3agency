# D3 Agency

A responsive website for Dhruv's independent digital studio, built with Astro. Every page is prerendered to plain HTML at build time (`output: 'static'`, no adapter and no server process), so crawlers, answer engines and visitors without JavaScript get the full content. Fonts are self-hosted, and no request goes to a third-party font host.

```sh
npm install
npm run dev      # Astro dev server
npm run build    # writes dist/
npm run preview  # serves dist/
npm test         # contact form tests
npm run check    # verifies dist/ (run after build)
```

Node 22.23.4 or newer is required.

Deploy the generated `dist/` directory to any static host. The project enquiry form sends messages to D3CRM and includes a direct email link. The homepage links to each case study, where visitors can open the live project.

## Contact form

Use Contact to reach the enquiry forms. The general enquiry form submits `name`, `email`, `message`, `_gotcha`, and the permitted `_context` metadata directly to the existing d3CRM form. Its browser key is publishable. The CRM schema and origin settings are unchanged.

Inputs use native browser editing and autocomplete. Name and message are limited to 120 and 3000 characters. Errors appear beside the fields and the status is announced to assistive technology. Submission disables only the send button; errors preserve the draft, and edits made while sending survive a successful response. No cookies or storage are used for attribution.

### Testing

- Run `npm test` for mocked submission checks: validation, payload/context constraints, duplicate prevention, 201/202 success, 422 inline errors, configuration errors, rate limits, network failures, timeouts, and edits during submission. These tests never contact d3CRM.
- Run `npm run build`, then open a service page and select “Discuss your project”. Check keyboard navigation, typing, selection, cut/paste, undo, and multiline messages on desktop and mobile. Pressing Send with empty fields should show inline errors without sending a request.
- Use d3CRM’s `/api/v1/forms/contact-form-ce9edd40/verify` endpoint for a connection check with the same headers and payload. This checks Live status, key, schema, and origin rules without creating a lead or sending notifications. Run it from the website’s origin to exercise browser CORS. The visitor form always posts to `/submissions`.
- A genuine message submitted on the website should show success and appear in the d3CRM Inbox. Live test enquiries require approval; none were sent during implementation.

## Structure

- `src/data/site.js` is the single source of truth for copy, services, pricing, FAQs, projects, the call steps and the hero board routes (`service.board`).
- `src/pages/` holds the homepage, the service page route (`services/[slug]`), the guides (`guides/` and `guides/[slug]`) and the generated `robots.txt`, `sitemap.xml`, `llms.txt` and `llm.txt` endpoints.
- `src/data/guides.js` holds each guide's title, description, dates, FAQs and social card. The article body is `src/content/guides/<slug>.md`, starting at `##` because the page renders the `h1`. `published` and `updated` are the guide's real dates: change `updated` only when the article changes. They feed the visible byline, the Article schema and the sitemap `lastmod`. Facts about other companies or prices must link to the page they came from.
- `src/layouts/Layout.astro` renders the head metadata, JSON-LD, the theme script and the shared chrome: header, contact section (`#contact`, `#book-call`) and footer. `src/lib/seo.js` builds the schema graph and the build date used for `dateModified` and sitemap `lastmod`.
- `src/components/` holds the section components. `Band.astro` and `Hatch.astro` draw the frame grid: a 1200px container with hairline rails, corner marks and hatch strips between bands. `Board.astro` is the hero chessboard.
- `tokens.css` holds the colour, type and spacing tokens for the light and dark themes. `src/styles/style.css` is imported once by the layout.
- `src/scripts/` holds the contact form logic and `main.js` (theme toggle, mobile menu, board announcements), bundled by Astro as one small client script.
- `public/` holds assets served at fixed URLs: fonts, the brand logo (`brand/`), images and Open Graph cards.

## Design

The site uses a "frame grid": full-width bands inside a 1200px railed container, split into a white copy side and a light grey panel side. Accent colour is cobalt `#0339A0` (a lighter blue in dark mode). Signal yellow `#F4EB4F` is only used for the d3 square in the logo and on the board.

- **Themes.** Light and dark follow the system. The header toggle stores an explicit choice in `localStorage` (`theme`), and an inline head script applies it before first paint.
- **Fonts.** Inter and JetBrains Mono, variable, latin subset, self-hosted in `public/fonts/` with their SIL Open Font Licences in `public/licenses/`. A metric-matched fallback keeps the swap from moving the layout.
- **Hero board.** Each service is a chess piece making legal moves to d3; each square is one step from the first call to launch. Radio buttons pick the route and CSS shows it, so it works by keyboard and touch, with reduced motion, and without JavaScript.
- **No JavaScript.** Navigation links stay visible, the board still switches, and every FAQ answer is open. The theme toggle and menu button are hidden.

## Search metadata and crawler files

The canonical origin is `https://d3tech.agency`. The sitemap, robots file and `llms.txt` (with `llm.txt` as an identical copy) are generated from `src/data/site.js` at build time, so they never drift from the pages. The structured data describes the studio, its services and breadcrumbs, and the FAQ schema mirrors the visible questions. Each indexable page has its own 1200×630 PNG for Open Graph and X previews. On macOS, run `swift scripts/generate-social-images.swift --cards` to regenerate the interior page cards.

Each guide is an `Article` by the studio (author and publisher are the Organization), with a Home > Guides > guide breadcrumb and a FAQ schema that mirrors its visible questions. Guide social cards were rendered from the same layout as `scripts/generate-social-images.swift`, which lists them too.

Run `npm test`, `npm run build` and `npm run check`. `npm test` also checks guide metadata, dates, links and the shortlist's disclosure and order. The check reads `dist/` and verifies canonical URLs, structured data, FAQ mirroring, sitemap lastmod, crawler allowances, the enquiry paths, image dimensions, duplicate IDs and internal links. See `deploy/README.md` for production and Search Console checks.
