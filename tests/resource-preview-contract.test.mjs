import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { test } from 'node:test';

const localeIds = ['en', 'ar', 'de', 'es', 'fr', 'hi', 'ja', 'pt', 'zh'];
const data = (name) => JSON.parse(readFileSync(new URL(`../src/data/preview-resources/${name}.json`, import.meta.url), 'utf8'));
const slugRE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const webDraftRE = /^https:\/\/wa\.me\/(8618802329491|919633061109)(?:\?text=.+)?$/;

for (const [kind, count] of [['guides', 12], ['compare', 6]]) {
  const indexes = data(kind);
  test(`${kind}: all locales link to the same unique details, each with resolvable anchors`, () => {
    assert.deepEqual(Object.keys(indexes).sort(), localeIds.slice().sort());
    const expected = indexes.en.cards.map(({path}) => path);
    assert.equal(new Set(expected).size, count);
    for (const locale of localeIds) {
      const { cards, cta } = indexes[locale];
      const articles = data(`${kind}-${locale}`);
      assert.deepEqual(cards.map(({ path }) => path), expected, locale);
      assert.equal(Object.keys(articles).length, count, locale);
      assert.match(cta.href, webDraftRE);
      for (const { path, copy } of cards) {
        assert.equal(copy.length, 5);
        assert.ok(copy.every((value) => value.trim()));
        const slug = path.slice(kind.length + 2);
        assert.match(slug, slugRE);
        assert.equal(path, `/${kind}/${slug}`);
        const a = articles[slug];
        assert.ok(a.heading.trim() && a.description.trim() && a.faqs.items.length, path);
        const anchors = [a.faqs.id, ...a.sections.map(({ id }) => id)];
        if (a.table) {
          anchors.push('comparison-table', 'verdict');
          assert.ok(a.table.headers.length >= 3 && a.table.rows.length, path);
          assert.ok(a.table.rows.every((row) => row.length === a.table.headers.length), path);
        }
        assert.equal(new Set(anchors).size, anchors.length, path);
        assert.ok(a.toc.every(({ id }) => anchors.includes(id)), path);
        assert.ok(a.cta.links.every(({ href }) => webDraftRE.test(href)), path);
        assert.ok(a.related.items.every(({ href }) => /^\/(?:[a-z0-9-]+\/)*[a-z0-9-]+$/.test(href)), path);
      }
    }
  });
}

test('every localized utility has visible FAQs; no registration statement copied from unverified preview', () => {
  const keys = ['tools', 'tools_fit-check', 'tools_cost-calculator', 'tools_document-checklist',
    'tools_scholarship-eligibility', 'tools_timeline-planner', 'tools_trade-cost-calculator', 'faq'];
  for (const key of keys) {
    const payload = data(key);
    assert.deepEqual(Object.keys(payload).sort(), localeIds.slice().sort());
    for (const locale of localeIds) {
      const page = payload[locale];
      const items = key === 'faq' ? page.groups.flatMap((g) => g.faqs) : page.faq.items;
      assert.ok(items.length >= 2, `${key} ${locale}`);
      assert.ok(items.every(({ question, answer }) => question.trim() && answer.trim()));
      assert.ok(items.every(({ answer }) => !/2026-002131071|92500107MAAC0EDW94/.test(answer)));
    }
  }
});
