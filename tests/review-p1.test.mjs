import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { test } from 'node:test';
const page = path => readFile(new URL(`../dist/${path}/index.html`, import.meta.url), 'utf8');
for (const prefix of ['', 'de/', 'ja/', 'ar/']) {
  test(`${prefix || 'en/'}glossary retains the canonical inventory and legacy links`, async () => {
    const html = await page(prefix + 'glossary');
    assert.ok((html.match(/class="card term-card"/g) ?? []).length >= 24);
    for (const id of ['jw202-form', 'intake-september-march', '240-hour-visa-free-transit']) {
      assert.equal((html.match(new RegExp(`id="${id}"`, 'g')) ?? []).length, 1);
    }
  });
}
test('timeline emits FAQ and HowTo concurrently', async () => {
  const html = await page('tools/timeline-planner');
  for (const kind of ['FAQPage', 'HowTo']) assert.match(html, new RegExp(`"@type":"${kind}"`));
});
test('production share declares the fixed shared China WhatsApp destination', async () => {
  const html = await page('tools/cost-calculator');
  assert.match(html, /data-resource-share[^>]+data-whatsapp-base="https:\/\/wa.me\/8618802329491"/);
});
