# WaziGrowth website

A plain static site (HTML, CSS and JavaScript). No build step and no dependencies.

## After every change

Run `.venv/bin/python build.py` (see Local setup below). It pre-renders the homepage into `index.html` so search engines, AI tools and visitors without JavaScript can read the content. Commit the updated `index.html` with your change.

## Files

- `index.html`: homepage shell, title, description and the pre-rendered page
- `home.js`: all homepage content and behaviour. `TEMPLATE` holds the markup; `Component.renderVals` holds the data (verticals, insights, Wazi Chat questions, FAQs)
- `wg-runtime.js`: the small engine that draws `home.js` and redraws it on clicks
- `privacy.html`: the privacy notice (plain HTML)
- `site.css`: shared basics and the cookie banner
- `build.py`: pre-renders the homepage into index.html (run it after edits)
- `robots.txt`, `sitemap.xml`: for search engines
- `.nojekyll`: tells GitHub Pages to serve the files as they are

## Previous version

The site before the V2 redesign is saved as the git tag `site-v1-2026-12-14`. To look at it: `git checkout site-v1-2026-12-14` in a separate clone. To restore it on the live site, revert the redesign commit on `main`.

## Connect platforms

All platform IDs live in `config.js`. Leave a value empty to switch that platform off. No rebuild is needed after editing it.

- `formEndpoint`: where the audit-request form sends leads (for example a Formspree form URL). While empty, the form opens a pre-filled email to you instead.
- `ga4`, `googleAds` + `googleAdsLeadLabel`, `metaPixel`, `tiktokPixel`: analytics and ad pixels.

`tracking.js` loads these only after a visitor clicks Accept on the cookie banner (the banner appears only once at least one ID is set). Any link with `data-consent-open` reopens the banner. It reports conversions to every platform that is set: a click on a calendar booking link, a click on an email link and a click into the demo app. `formEndpoint` is unused while the site has no lead form.

Search Console: verify the domain with a DNS TXT record in Squarespace (Domains, then DNS settings), then submit `https://wazigrowth.com/sitemap.xml`.

## Local setup for build.py

    python3 -m venv .venv
    .venv/bin/pip install playwright
    .venv/bin/python -m playwright install chromium
    .venv/bin/python build.py

## Publish on GitHub Pages

1. Create a public repository, for example `wazigrowth-site`, under the `ashleykarani-boop` account.
2. Upload these files to the root of the `main` branch.
3. Go to Settings, then Pages. Under Build and deployment choose "Deploy from a branch", branch `main`, folder `/ (root)`, then Save.
4. After a minute the site is live at `https://ashleykarani-boop.github.io/wazigrowth-site/`.

## Connect a Cloudflare domain

1. Buy the domain in Cloudflare Registrar.
2. In the repository, go to Settings, then Pages, and enter the domain under Custom domain. GitHub adds a `CNAME` file to the repository.
3. In Cloudflare DNS, add four `A` records for the apex name (`@`) pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`. Add a `CNAME` record for `www` pointing to `ashleykarani-boop.github.io`. Set each record to "DNS only" (grey cloud) until GitHub has issued its certificate.
4. When GitHub shows the domain as verified, tick "Enforce HTTPS". In Cloudflare, set SSL/TLS to "Full".
5. Check GitHub's current Pages documentation for the IP addresses before you add them.

## Before promoting the site

- Confirm each social link opens the right profile.
- Replace the About text with your own bio if you prefer.
