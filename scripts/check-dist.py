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
guides_index = '/guides/'
guide_paths = {'/guides/website-cost-ahmedabad/', '/guides/web-development-companies-ahmedabad/', '/guides/website-form-to-crm/'}
paths = {'/', case_studies, local_services, privacy, guides_index} | service_paths | guide_paths
# Pages whose FAQ schema must exist and mirror the visible questions.
faq_paths = {'/', local_services} | service_paths | guide_paths


class Page(HTMLParser):
    def __init__(self, source):
        super().__init__(convert_charrefs=True)
        self.tags = []
        self.ids = []
        self.jsons = []
        self.script = None
        self.h1 = None
        self.texts = []
        self.feed(source)

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        self.tags.append((tag, attrs))
        if 'id' in attrs:
            self.ids.append(attrs['id'])
        if tag == 'script' and attrs.get('type') == 'application/ld+json':
            self.script = ''
        if tag == 'h1':
            self.h1 = ''

    def handle_data(self, data):
        if self.script is not None:
            self.script += data
        if self.h1 is not None:
            self.h1 += data
        self.texts.append(data)

    def handle_endtag(self, tag):
        if tag == 'h1' and self.h1 is not None:
            self.heading = self.h1.strip()
            self.h1 = None
        if tag == 'script' and self.script is not None:
            self.jsons.append(json.loads(self.script))
            self.script = None


def links_of(page):
    return {attrs.get('href') for tag, attrs in page.tags if tag == 'a'}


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
    assert metas['og:type'] == ('article' if path in guide_paths else 'website'), path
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

    if path in guide_paths or path == guides_index:
        breadcrumbs = next(item for item in graph if item['@type'] == 'BreadcrumbList')
        trail = [origin + '/', origin + guides_index] + ([url] if path in guide_paths else [])
        assert [item['item'] for item in breadcrumbs['itemListElement']] == trail, path
        assert webpage['breadcrumb']['@id'] == breadcrumbs['@id'], path
        assert not services, path
    if path in guide_paths:
        organization = next(item for item in graph if item['@type'] == 'Organization')
        article = next(item for item in graph if item['@type'] == 'Article')
        assert article['headline'] == page.heading, (path, 'Article headline must match the h1')
        assert article['author']['@id'] == article['publisher']['@id'] == organization['@id'], path
        assert article['mainEntityOfPage']['@id'] == webpage['@id'] and article['url'] == url, path
        assert article['image']['url'] == metas['og:image'], path
        times = [attrs['datetime'] for tag, attrs in page.tags if tag == 'time']
        assert times[0] == article['datePublished'] == metas['article:published_time'], (path, 'published date must be visible')
        assert times[-1] == article['dateModified'] == webpage['dateModified'] == metas['article:modified_time'], path
        assert article['datePublished'] <= article['dateModified'], path
        assert guides_index in links_of(page) and '#hero-title' not in links_of(page), path
        sections = [attrs['id'] for tag, attrs in page.tags if tag == 'h2' and 'id' in attrs and 'class' not in attrs]
        toc = [attrs['href'][1:] for tag, attrs in page.tags if tag == 'a' and attrs.get('href', '').startswith('#') and attrs['href'][1:] in sections]
        assert sections and toc[:len(sections)] == sections, (path, 'the contents list must cover every section')
        assert '\u2014' not in html, (path, 'no em dashes in guide copy')
        assert guide_paths - {path} <= links_of(page), (path, 'link to the other guides')
    if path == guides_index:
        assert guide_paths <= links_of(page), path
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
    if path in faq_paths:
        faq = next(item for item in graph if item['@type'] == 'FAQPage')
        visible = [unescape(q) for q in re.findall(r'<dt>([^<]*)</dt>', html)]
        assert [item['name'] for item in faq['mainEntity']] == visible, (path, 'FAQPage must mirror visible questions')
        assert any(tag == 'dl' and 'answer-list' in attrs.get('class', '').split()
                   for tag, attrs in page.tags), path
    else:
        assert all(item['@type'] != 'FAQPage' for item in graph), (path, 'FAQ schema without visible questions')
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
    assert guides_index in links, (path, 'navigation must reach the guides')
    if path in {'/', local_services, '/services/website-design/', '/services/crm-automation/'}:
        assert links & guide_paths, (path, 'link to a relevant guide')
    if path == local_services:
        assert {'/guides/web-development-companies-ahmedabad/', '/guides/website-cost-ahmedabad/'} <= links, path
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
lastmods = {node.findtext('s:loc', namespaces=ns): node.findtext('s:lastmod', namespaces=ns) for node in xml.findall('s:url', ns)}
for path in guide_paths:
    article = next(item for item in pages[path].jsons[0]['@graph'] if item['@type'] == 'Article')
    assert lastmods[origin + path] == article['dateModified'], (path, 'sitemap lastmod must be the guide date')
assert lastmods[origin + guides_index] == max(lastmods[origin + path] for path in guide_paths)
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
shortlist = (root / 'guides/web-development-companies-ahmedabad/index.html').read_text()
intro = unescape(shortlist[shortlist.index('<h1'):shortlist.index('<article')])
assert 'd3tech wrote this list' in intro and 'small web studio' in intro, 'the shortlist must say who wrote it, at the top'
assert 'isn’t a ranking' in intro or "isn't a ranking" in intro
entries = re.findall(r'<h3 id="[^"]+">([^<]+)</h3>', shortlist)
assert entries and entries == sorted(entries, key=str.lower), 'shortlist entries must stay alphabetical'
assert 'd3tech' not in entries
cost = (root / 'guides/website-cost-ahmedabad/index.html').read_text()
assert 'quote websites after a call' in cost, 'the cost guide must not invent a d3tech website price'
assert all(f'{origin}{path}' in llms for path in guide_paths) and 'Is this list a ranking?' in llms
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
