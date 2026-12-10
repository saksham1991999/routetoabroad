import { readdirSync, readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import test from 'node:test';
import { isInstitutionalHref, renderInstitutional } from '../src/lib/institutional.ts';

const dir = new URL('../src/data/institutional/', import.meta.url);
const data = name => JSON.parse(readFileSync(new URL(name, dir), 'utf8'));
const vocabulary = data('vocabulary.json');
const datasets = readdirSync(dir).filter(name => name.includes('--'));
const langs = ['ar', 'de', 'en', 'es', 'fr', 'hi', 'ja', 'pt', 'zh'];

test('all 261 localized pages retain safe, unique headings and navigation fragments', () => {
  assert.equal(datasets.length, 54);
  const count = Object.fromEntries(langs.map(locale => [locale, 0]));
  for (const name of datasets) {
    const [locale] = name.split('--');
    for (const [path, page] of Object.entries(data(name))) {
      count[locale] += 1;
      assert.ok(page.title && page.description, name + path);
      const rendered = renderInstitutional(page.sections, vocabulary, page.text);
      assert.equal((rendered.match(/<h1(?:\s|>)/g) ?? []).length, 1, name + path);
      assert.doesNotMatch(rendered, /<(?:script|style|iframe|object|form)\b/i);
      const ids = [...rendered.matchAll(/\sid="([^"]+)"/g)].map(x => x[1]);
      assert.equal(ids.length, new Set(ids).size, name + path);
      for (const link of rendered.matchAll(/href="#([^"]+)"/g)) {
        assert.ok(ids.includes(link[1]), name + path + link[0]);
      }
      if (page.bar) assert.ok(isInstitutionalHref(page.bar));
    }
  }
  assert.deepEqual(Object.values(count), Array(9).fill(29));
});

test('structured content rejects unexpected tags, attributes and link targets', () => {
  assert.throws(() => renderInstitutional([['script', null, 'unexpected']], []));
  assert.throws(() => renderInstitutional([['p', { style: 'display:none' }, 'unexpected']], []));
  assert.throws(() => renderInstitutional([['a', {href: '//example.invalid'}, 'unexpected']], []));
  assert.throws(() => renderInstitutional([['a', {href: 'https://example.invalid'}, 'unexpected']], []));
  assert.equal(isInstitutionalHref('https://wa.me/123?text=unexpected'), false);
  assert.equal(isInstitutionalHref('mailto:info@routetoabroad.com?cc=unexpected@example.invalid'), false);
  assert.throws(() => renderInstitutional([['svg', { fill: 'url(https://example.invalid)' }]], []));
  assert.equal(renderInstitutional([['p', null, 'Literal < and & syntax']], []), '<p>Literal &lt; and &amp; syntax</p>');
});
