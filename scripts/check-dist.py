"""Check discovery, metadata and enquiry links in the built dist/ folder."""
import json
import re
from html import unescape
import struct
import xml.etree.ElementTree as ET
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import unquote, urlparse

root = Path('dist')
origin = 'https://d3tech.agency'
service_paths = {'/services/website-design/', '/services/mvp-development/', '/services/crm-automation/'}
case_studies = '/case-studies/'
local_services = '/software-development-mahemdavad-ahmedabad/'
privacy = '/privacy/'
paths = {'/', case_studies, local_services, privacy} | service_paths


class Page(HTMLParser):
    def __init__(self, source):
        super().__init__(convert_charrefs=True)
        self.tags = []
        self.ids = []
        self.jsons = []
        self.script = None
        self.feed(source)

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        self.tags.append((tag, attrs))
        if 'id' in attrs:
            self.ids.append(attrs['id'])
        if tag == 'script' and attrs.get('type') == 'application/ld+json':
            self.script = ''

    def handle_data(self, data):
        if self.script is not None:
            self.script += data

    def handle_endtag(self, tag):
        if tag == 'script' and self.script is not None:
            self.jsons.append(json.loads(self.script))
            self.script = None


pages = {path: Page((root / path.lstrip('/') / 'index.html').read_text()) for path in paths}
titles = set()
descriptions = set()
image_urls = set()
image_alts = set()
image_files = set()
for path, page in pages.items():
    html = (root / path.lstrip('/') / 'index.html').read_text()
    assert len(page.ids) == len(set(page.ids)), f'Duplicate IDs: {path}'
    assert sum(tag == 'h1' for tag, _ in page.tags) == 1, path
    metas = {attrs.get('property', attrs.get('name')): attrs.get('content')
             for tag, attrs in page.tags if tag == 'meta'}
    canonical = [attrs['href'] for tag, attrs in page.tags if tag == 'link' and attrs.get('rel') == 'canonical']
    url = origin + path
    assert canonical == [url], path
    assert metas['og:url'] == url
    assert metas['twitter:card'] == 'summary_large_image'
    assert metas['og:type'] == 'website'
    assert metas['og:site_name'] == 'd3tech'
    assert metas['og:locale'] == 'en_IN'
    assert 'noindex' not in metas['robots']
    assert 90 <= len(metas['description']) <= 180, (path, len(metas['description']))
    assert metas['description'] not in descriptions, path
    descriptions.add(metas['description'])
    assert metas['og:title'] not in titles, path
    titles.add(metas['og:title'])
    assert [unescape(title) for title in re.findall(r'<title>([^<]*)</title>', html)] == [metas['og:title']], path
    assert metas['og:title'] == metas['twitter:title'], path
    assert metas['og:description'] == metas['twitter:description'] == metas['description'], path
    assert metas['og:image'] == metas['twitter:image'] and metas['og:image'] not in image_urls, path
    image_urls.add(metas['og:image'])
    assert metas['og:image:alt'] == metas['twitter:image:alt'] and metas['og:image:alt'].strip(), path
    assert metas['og:image:alt'] not in image_alts, path
    image_alts.add(metas['og:image:alt'])
    image = urlparse(metas['og:image'])
    assert f'{image.scheme}://{image.netloc}' == origin
    data = (root / image.path.lstrip('/')).read_bytes()
    assert metas['og:image:type'] == 'image/png' and data[:8] == b'\x89PNG\r\n\x1a\n', path
    assert (int(metas['og:image:width']), int(metas['og:image:height'])) == struct.unpack('>II', data[16:24]) == (1200, 630), path
    assert data not in image_files, path
    image_files.add(data)

    assert len(page.jsons) == 1
    graph = page.jsons[0]['@graph']
    assert {'Organization', 'WebSite', 'WebPage'} <= {item['@type'] for item in graph}
    website = next(item for item in graph if item['@type'] == 'WebSite')
    assert {'D3', 'D3 Tech'} <= set(website['alternateName'])
    webpage = next(item for item in graph if item['@type'] == 'WebPage')
    assert webpage['url'] == url
    assert webpage['name'] == metas['og:title'] and webpage['description'] == metas['description']
    assert webpage['primaryImageOfPage']['url'] == metas['og:image'], path
    services = [item for item in graph if item['@type'] == 'Service']
    if path == '/':
        assert {item['url'] for item in services} == {origin + p for p in service_paths}
    elif path in service_paths:
        assert [item['url'] for item in services] == [url]
        assert webpage['about']['@id'] == services[0]['@id']
        breadcrumbs = next(item for item in graph if item['@type'] == 'BreadcrumbList')
        assert [item['item'] for item in breadcrumbs['itemListElement']] == [origin + '/', url]

    if path == case_studies:
        assert not services and all(item['@type'] != 'FAQPage' for item in graph), path
        articles = {attrs.get('id') for tag, attrs in page.tags if tag == 'article'}
        assert articles == {'elevora', 'mankrruuti', 'd3crm'}, path
    elif path == local_services:
        organization = next(item for item in graph if item['@type'] == 'Organization')
        assert {area['name'] for area in organization['areaServed']} == {'Mahemdavad', 'Ahmedabad'}
        assert all(area['containedInPlace']['name'] == 'Gujarat' for area in organization['areaServed'])
    elif path == privacy:
        assert not services and all(item['@type'] != 'FAQPage' for item in graph), path
        assert 'cookies' in html and 'Cal.com' in html, path
    else:
        faq = next(item for item in graph if item['@type'] == 'FAQPage')
        visible = [unescape(q) for q in re.findall(r'<dt>([^<]*)</dt>', html)]
        assert [item['name'] for item in faq['mainEntity']] == visible, (path, 'FAQPage must mirror visible questions')
        assert any(tag == 'dl' and 'answer-list' in attrs.get('class', '').split()
                   for tag, attrs in page.tags), path
    assert re.fullmatch(r'\d{4}-\d{2}-\d{2}', webpage['dateModified']), path

    links = {attrs.get('href') for tag, attrs in page.tags if tag == 'a'}
    assert '#contact' in links and 'contact-form' in page.ids, path
    assert 'mailto:contact@d3tech.agency' in links, path
    assert case_studies in links, path
    if path == '/':
        assert local_services in links, path
    if path == local_services:
        assert f'{case_studies}#mankrruuti' in links and '/#pricing' in links, path
    assert privacy in links, path
    if path not in {case_studies, privacy}:
        assert service_paths - {path} <= links, path
    for tag, attrs in page.tags:
        attr = {'a': 'href', 'link': 'href', 'script': 'src', 'img': 'src'}.get(tag)
        if attr is None or attr not in attrs:
            continue
        value = attrs[attr]
        parsed = urlparse(value)
        if parsed.scheme or parsed.netloc:
            continue
        target = unquote(parsed.path) or path
        if target.endswith('/'):
            assert target in pages, (path, value)
            if parsed.fragment:
                assert unquote(parsed.fragment) in pages[target].ids, (path, value)
        else:
            assert (root / target.lstrip('/')).is_file(), (path, value)

xml = ET.parse(root / 'sitemap.xml')
ns = {'s': 'http://www.sitemaps.org/schemas/sitemap/0.9'}
locations = [node.text for node in xml.findall('s:url/s:loc', ns)]
assert sorted(locations) == sorted(origin + path for path in paths)
assert len(xml.findall('s:url/s:lastmod', ns)) == len(locations), 'every sitemap URL needs lastmod'
assert {file.parent.relative_to(root).as_posix() for file in root.rglob('index.html')} == {
    path.strip('/') or '.' for path in paths
}
robots = (root / 'robots.txt').read_text()
assert 'User-agent: *\nAllow: /' in robots and f'Sitemap: {origin}/sitemap.xml' in robots
llms = (root / 'llms.txt').read_text()
assert (root / 'llm.txt').read_text() == llms
assert all(url in llms for url in locations)
not_found = Page((root / '404.html').read_text())
assert sum(tag == 'h1' for tag, _ in not_found.tags) == 1
assert any(tag == 'meta' and attrs.get('name') == 'robots' and 'noindex' in attrs['content']
           for tag, attrs in not_found.tags)
assert not any(tag == 'link' and attrs.get('rel') == 'canonical' for tag, attrs in not_found.tags)
assert {'/', case_studies, '/#contact'} <= {attrs.get('href') for tag, attrs in not_found.tags if tag == 'a'}
assert f'{origin}{privacy}' in llms
bots = ('OAI-SearchBot', 'ChatGPT-User', 'GPTBot', 'Claude-SearchBot', 'Claude-User', 'ClaudeBot',
        'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Bingbot')
for bot in bots:
    assert f'User-agent: {bot}\nAllow: /' in robots, f'{bot} must be allowed'
assert 'Why is it called d3tech?' in llms and 'a studio for founders' in llms
assert 'one-person' not in llms.lower() and 'one-person' not in (root / 'index.html').read_text().lower()
for file in root.rglob('*'):
    if file.suffix in {'.html', '.txt', '.xml', '.css', '.js'}:
        assert '@gmail' not in file.read_text(), f'Personal address found in {file}'
for path, page in pages.items():
    html = (root / path.lstrip('/') / 'index.html').read_text()
    assert '<noscript>' in html, path
    for tag, attrs in page.tags:
        if tag == 'img':
            assert int(attrs.get('width', 0)) > 0 and int(attrs.get('height', 0)) > 0, (path, attrs)
            assert attrs.get('loading') == 'lazy' or attrs.get('fetchpriority') == 'high', (path, attrs)
    assert 'theme-color' in html and 'apple-touch-icon' in html, path
print(f'Verified {len(pages)} built pages, custom 404, service schema, enquiry paths, sharing metadata and crawl files.')
