"""Pre-render the homepage into index.html so crawlers, AI tools and no-JS visitors see real content.
Run after any change to home.js or wg-runtime.js:  .venv/bin/python build.py
(needs Python Playwright; home.js re-renders the same markup in the browser)."""
import re, pathlib
from playwright.sync_api import sync_playwright
root = pathlib.Path(__file__).parent
idx = root / 'index.html'
h = idx.read_text()
h = re.sub(r'(<div id="app">).*?(</div>\n<noscript>)', r'\1\2', h, flags=re.S)  # clear the old copy first
idx.write_text(h)
with sync_playwright() as p:
    b = p.chromium.launch()
    pg = b.new_page(viewport={'width': 1300, 'height': 900})
    pg.route('**/fonts.g*', lambda r: r.abort())
    pg.goto('file://' + str(idx)); pg.wait_for_selector('#app[data-ready] h1')
    html = pg.inner_html('#app')
    b.close()
h = re.sub(r'(<div id="app">)(</div>\n<noscript>)', lambda m: m.group(1) + html + m.group(2), h, count=1)
idx.write_text(h)
print('prerendered', len(html), 'characters')
