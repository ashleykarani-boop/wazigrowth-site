# WaziGrowth website

A plain static site (HTML, CSS and JavaScript). No build step and no dependencies.

## After every change

Run `.venv/bin/python build.py` (see Local setup below). It pre-renders the page into `index.html` so search engines, AI tools and visitors without JavaScript can read the content. Commit the updated `index.html` with your change.

## Files

- `index.html`: page shell, title and description
- `styles.css`: brown and beige design
- `app.js`: all content and behaviour. The product list near the top is the only place you need to edit to change copy or add a product.
- `build.py`: pre-renders the page into index.html (run it after edits)
- `robots.txt`, `sitemap.xml`: for search engines
- `.nojekyll`: tells GitHub Pages to serve the files as they are

## Connect platforms

All platform IDs live in `config.js`. Leave a value empty to switch that platform off. No rebuild is needed after editing it.

- `formEndpoint`: where the audit-request form sends leads (for example a Formspree form URL). While empty, the form opens a pre-filled email to you instead.
- `ga4`, `googleAds` + `googleAdsLeadLabel`, `metaPixel`, `tiktokPixel`: analytics and ad pixels.

`tracking.js` loads these only after a visitor clicks Accept on the cookie banner (the banner appears only once at least one ID is set). It reports three conversions to every platform that is set: a form lead, a click on Book a time, and a click on an email link.

Search Console: verify the domain with a DNS TXT record in Squarespace (Domains, then DNS settings), then submit `https://wazigrowth.com/sitemap.xml`.

## Local setup for build.py

    python3 -m venv .venv
    .venv/bin/pip install playwright
    .venv/bin/python -m playwright install chromium
    .venv/bin/python build.py

## Add a product

Add one entry to the `PRODUCTS` list in `app.js`, copying the shape of an existing entry. The tab, hero, briefing, sections, chat options and the cross-link cards all come from it. Add `connectors` and `expSteps` to also show the Connect and Experiments sections.

## Publish on GitHub Pages

1. Create a public repository, for example `wazigrowth-site`, under the `ashleykarani-boop` account.
2. Upload these files to the root of the `main` branch.
3. Go to Settings, then Pages. Under Build and deployment choose "Deploy from a branch", branch `main`, folder `/ (root)`, then Save.
4. After a minute the site is live at `https://ashleykarani-boop.github.io/wazigrowth-site/`.

Deep links to a solution use `?solution=marketing` and `?solution=fraud`.

## Connect a Cloudflare domain

1. Buy the domain in Cloudflare Registrar.
2. In the repository, go to Settings, then Pages, and enter the domain under Custom domain. GitHub adds a `CNAME` file to the repository.
3. In Cloudflare DNS, add four `A` records for the apex name (`@`) pointing to `185.199.108.153`, `185.199.109.153`, `185.199.110.153` and `185.199.111.153`. Add a `CNAME` record for `www` pointing to `ashleykarani-boop.github.io`. Set each record to "DNS only" (grey cloud) until GitHub has issued its certificate.
4. When GitHub shows the domain as verified, tick "Enforce HTTPS". In Cloudflare, set SSL/TLS to "Full".
5. Check GitHub's current Pages documentation for the IP addresses before you add them.

## Before promoting the site

- Add a short privacy notice, since visitors will contact you by email.
- Confirm each social link opens the right profile.
- Replace the About text with your own bio if you prefer.
