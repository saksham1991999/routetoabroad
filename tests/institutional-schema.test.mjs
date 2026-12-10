import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

for (const [path, kind, profile] of [
  ['universities/beijing-language-and-culture-university', 'CollegeOrUniversity', true],
  ['ar/cities/beijing', 'Place', true],
  ['fr/universities/fudan-university', 'CollegeOrUniversity', true],
  ['zh/universities', 'CollectionPage', false],
  ['fr/about', 'AboutPage', false],
  ['privacy', 'WebPage', false],
]) {
  test(path, async () => {
    const html = await readFile(new URL(`../dist/${path}/index.html`, import.meta.url), 'utf8');
    const data = [...html.matchAll(/<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)].map(match => JSON.parse(match[1]));
    const entity = data.find(node => node['@type'] === kind && typeof node.name === 'string');
    const breadcrumbs = data.filter(node => node['@type'] === 'BreadcrumbList');
    assert.ok(entity, kind);
    assert.equal(breadcrumbs.length, 1);
    assert.equal(breadcrumbs[0].itemListElement.length, profile ? 3 : 2);
    assert.equal(breadcrumbs[0].itemListElement.at(-1).item, `https://routetoabroad.com/${path}/`);
    const article = data.find(node => node['@type'] === 'Article');
    if (profile) {
      assert.equal(article?.about['@id'], entity['@id']);
      assert.equal(article?.headline, entity.name);
      assert.ok(!article.datePublished);
      assert.match(article.dateModified, /^\d{4}-\d{2}-\d{2}$/);
      assert.equal(article.author['@id'], 'https://routetoabroad.com/#org');
    } else {
      assert.equal(article, undefined);
    }
    if (path.startsWith('ar/')) assert.notEqual(breadcrumbs[0].itemListElement[0].name, 'Home');
    if (path === 'universities/beijing-language-and-culture-university') {
      const faq = data.find(node => node['@type'] === 'FAQPage');
      assert.ok(faq.mainEntity.some(entry => entry.name === 'Can absolute beginners start here with no Chinese?'));
    }
  });
}
