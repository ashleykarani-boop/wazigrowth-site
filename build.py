"""Pre-render the page into index.html so crawlers, AI tools and no-JS visitors see real content.
Run after any change to app.js or styles.css:  python3 build.py
(needs Python Playwright; app.js re-renders the same markup in the browser)."""
import re, pathlib
from playwright.sync_api import sync_playwright
root = pathlib.Path(__file__).parent
idx = root / 'index.html'
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={'width': 1300, 'height': 900})
    pg.route('**/fonts.g*', lambda r: r.abort())
    pg.goto('file://' + str(idx)); pg.wait_for_selector('h1')
    parts = {k: pg.inner_html('#' + k) for k in ('site-header', 'main', 'site-footer')}
    b.close()
h = idx.read_text()
for tag, key in (('header', 'site-header'), ('main', 'main'), ('footer', 'site-footer')):
    h = re.sub(r'(<%s id="%s">).*?(</%s>)' % (tag, key, tag), lambda m: m.group(1) + parts[key] + m.group(2), h, flags=re.S)
idx.write_text(h)
print('prerendered', {k: len(v) for k, v in parts.items()})
