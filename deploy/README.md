# Server deployment

The production site is an Astro build with prerendered HTML (`output: 'static'`, no adapter), so there is no Node process to run. The build output is `dist/`. Caddy serves the build on `127.0.0.1:3001` and proxies `d3tech.agency` to that listener. The existing Caddy system service keeps both listeners running after reboot.

On the server, with Node.js 22.23.4+ or 24 installed:

```sh
git clone https://github.com/d3agency/d3agency.git /srv/d3agency
cd /srv/d3agency
npm ci
npm run build
```

Add this import to the existing `/etc/caddy/Caddyfile`, retaining its other configuration:

```caddyfile
import /srv/d3agency/deploy/Caddyfile
```

Validate before reloading:

```sh
caddy validate --config /etc/caddy/Caddyfile
systemctl reload caddy
curl --fail http://127.0.0.1:3001/
```

In the domain provider, set the root `@` A record for `d3tech.agency` to `187.126.120.197`. Remove any conflicting A or AAAA records for that hostname. Caddy will obtain the HTTPS certificate after DNS points to this server and ports 80/443 are reachable.

For later updates:

```sh
cd /srv/d3agency
git pull --ff-only
npm ci
npm run build
```

Reload Caddy only when its configuration changes. Run `npm run check` after a build to verify `dist/` before it goes live.

## Search and sharing launch checks

The canonical origin is `https://d3tech.agency`. If serving the `www` alias, point its DNS to the same server so Caddy can provision its certificate and redirect it to the canonical host. The Caddy configuration also redirects `/index.html` to `/`. Do not change other domains or DNS records that you do not own.

After deploying:

```sh
curl --fail https://d3tech.agency/robots.txt
curl --fail https://d3tech.agency/sitemap.xml
curl --fail --head https://d3tech.agency/services/website-design/
curl --fail --head https://d3tech.agency/services/mvp-development/
curl --fail --head https://d3tech.agency/services/crm-automation/
curl --fail https://d3tech.agency/llms.txt
curl --fail https://d3tech.agency/llm.txt
curl --fail --head https://d3tech.agency/og/home.png
```

Verify the domain in Google Search Console and Bing Webmaster Tools and submit `https://d3tech.agency/sitemap.xml`. Use URL Inspection on the homepage and service pages after launch. Check social previews in the destination platform’s debugger; existing shares may retain cached metadata. Run PageSpeed Insights against production for actual mobile performance and field data when available. No Search Console verification token has been invented or embedded.

The static server uses `dist/404.html` for missing URLs and preserves the HTTP 404 status. After changing the error page or its routing, verify both the status and the page content with `curl -i https://d3tech.agency/nonexistent-page/`. The reports directory is internal and is not copied into `dist`.
