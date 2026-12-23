import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { guides, guidePath, guidesIndex } from '../src/data/guides.js';
import { caseStudiesPath, localServices, privacyPath, site, servicePath } from '../src/data/site.js';

const body = guide => readFileSync(new URL(`../src/content/guides/${guide.slug}.md`, import.meta.url), 'utf8');
const iso = /^\d{4}-\d{2}-\d{2}$/;
const internalPaths = new Set(['/', caseStudiesPath, privacyPath, localServices.path, '/guides/', ...site.services.map(servicePath), ...guides.map(guidePath)]);

test('every guide has one markdown body and every body has metadata', () => {
  const files = readdirSync(new URL('../src/content/guides/', import.meta.url)).filter(name => name.endsWith('.md'));
  assert.deepEqual(files.sort(), guides.map(guide => `${guide.slug}.md`).sort());
  assert.equal(new Set(guides.map(guide => guide.slug)).size, guides.length);
});

test('guide metadata is complete, unique and honest about dates', () => {
  const titles = new Set([guidesIndex.title]);
  const descriptions = new Set([guidesIndex.description]);
  for (const guide of guides) {
    for (const key of ['heading', 'crumb', 'title', 'description', 'summary', 'intro', 'note']) assert.ok(guide[key]?.trim(), `${guide.slug}.${key}`);
    assert.ok(!titles.has(guide.title) && guide.title.length <= 70 && guide.title.endsWith('| d3tech'), guide.title);
    titles.add(guide.title);
    assert.ok(!descriptions.has(guide.description) && guide.description.length >= 90 && guide.description.length <= 180, guide.slug);
    descriptions.add(guide.description);
    assert.match(guide.published, iso);
    assert.match(guide.updated, iso);
    assert.ok(guide.published <= guide.updated, `${guide.slug} cannot be updated before it was published`);
    assert.ok(!Number.isNaN(Date.parse(guide.updated)));
    assert.ok(site.services.some(service => service.slug === guide.service), guide.slug);
    assert.ok(existsSync(new URL(`../public/og/${guide.socialImage.name}.png`, import.meta.url)), guide.slug);
    for (const { question, answer } of guide.faqs ?? []) assert.ok(question.endsWith('?') && answer.trim());
  }
});

test('guide copy has no em dashes and only checkable links', () => {
  for (const guide of guides) {
    const text = body(guide);
    assert.ok(!/\u2014/.test(text + JSON.stringify(guide)), `${guide.slug} uses an em dash`);
    assert.ok(!text.startsWith('#') || text.startsWith('## '), 'bodies start at h2; the page owns the h1');
    const links = [...text.matchAll(/\]\(([^)\s]+)\)/g)].map(match => match[1]);
    assert.ok(links.length > 0, guide.slug);
    for (const href of links) {
      if (href.startsWith('#')) continue;
      if (href.startsWith('/')) {
        const path = href.split('#')[0];
        assert.ok(internalPaths.has(path), `${guide.slug} links to unknown page ${href}`);
      } else {
        assert.match(href, /^https:\/\//, `${guide.slug} links to a non-HTTPS source ${href}`);
      }
    }
  }
});

test('the cost guide never states a d3tech website price', () => {
  const text = body(guides.find(guide => guide.slug === 'website-cost-ahmedabad'));
  const ours = site.pricing.find(plan => !plan.service);
  assert.equal(ours.price, 'Quoted after a call');
  assert.match(text, /doesn't publish a website price|don't sell website packages/);
});

test('the shortlist discloses its author first, stays alphabetical and leaves d3tech out', () => {
  const guide = guides.find(item => item.slug === 'web-development-companies-ahmedabad');
  assert.match(guide.intro, /^d3tech wrote this list\./);
  assert.match(guide.intro, /isn't a ranking/);
  const entries = [...body(guide).matchAll(/^### (.+)$/gm)].map(match => match[1]);
  assert.ok(entries.length >= 5);
  assert.deepEqual(entries, [...entries].sort((a, b) => a.localeCompare(b, 'en', { sensitivity: 'base' })));
  assert.ok(!entries.some(name => /d3/i.test(name)));
  assert.ok(!/\b(best|top|#1|leading)\b/i.test(entries.join(' ')));
});
