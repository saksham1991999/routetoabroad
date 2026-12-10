import { readFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { test } from 'node:test';
for (const locale of ['en', 'ar', 'de', 'es', 'fr', 'hi', 'ja', 'pt', 'zh']) {
  test(`${locale}: both rendered privacy layouts disclose the enquiry processor and draft distinction`, async () => {
    const route = locale === 'en' ? 'privacy' : `${locale}/privacy`;
    const html = await readFile(new URL(`../dist/${route}/index.html`, import.meta.url), 'utf8');
    for (const [id, end] of [['processors', '</section>'], ['processors-mobile', '</details>']]) {
      const section = html.split(`id="${id}"`)[1]?.split(end)[0] ?? '';
      assert.match(section, /Formspree, Inc\./);
      assert.match(section, /WhatsApp|واتساب/);
      assert.doesNotMatch(section, /language-model provider|large language model/);
    }
  });
}
