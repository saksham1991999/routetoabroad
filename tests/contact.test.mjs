import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import assert from 'node:assert/strict';
import { test } from 'node:test';
import { LOCALES } from '../src/lib/i18n.ts';
import { contactDraft, isContactReachValid } from '../src/lib/contact-draft.ts';
import { allowsLiveEnquiries } from '../src/lib/enquiry-deployment.ts';
import { CONTACT } from '../src/i18n/pages/contact.ts';
import { FOOTER } from '../src/i18n/pages/footer.ts';

test('accepts a valid email or at least seven actual phone digits with normal formatting', () => {
  for (const value of ['Jane@example.com', '1234567', ' 123-4567 ', '+1 (234) 567']) {
    assert.equal(isContactReachValid(value), true, value);
  }
  for (const value of ['', '+( 123 ) - 456', '12\n34567', 'no-reply@example.c', 'letters1234567']) {
    assert.equal(isContactReachValid(value), false, value);
  }
});

test('draft preserves the selected desk and user-entered reply route', () => {
  const { subject, body } = contactDraft('Partnerships', 'Partnership enquiry.', ' QA Visitor ', '+1 234-567', 'line one\nline two');
  assert.equal(subject, 'RouteToAbroad enquiry: Partnerships');
  assert.match(body, /Partnership enquiry\.\n\nDesk: Partnerships\nName: QA Visitor\nContact: \+1 234-567\nEnquiry: line one\nline two/);
});

const mode = process.env.CONTACT_BUILD_MODE;
const directory = process.env.CONTACT_BUILD_DIR;
if (directory && mode !== 'preview' && mode !== 'production') {
  throw new Error('CONTACT_BUILD_MODE must be preview or production when testing rendered HTML.');
}
test('allows outbound enquiries only in an explicit production build', () => {
  for (const context of [undefined, '', 'dev', 'deploy-preview', 'branch-deploy', 'Production']) {
    assert.equal(allowsLiveEnquiries(context), false);
  }
  assert.equal(allowsLiveEnquiries('production'), true);
});
for (const locale of LOCALES) test(`built ${locale} contact and footer share correct destinations`, { skip: !directory }, async () => {
  const html = await readFile(join(directory, locale === 'en' ? '' : locale, 'contact', 'index.html'), 'utf8');
  const footer = html.split('<footer id="contact"')[1]?.split('</footer>')[0] ?? '';
  const reach = html.split('class="reach-list"')[1]?.split('class="contact-social"')[0] ?? '';
  const form = html.split('data-contact-draft')[1]?.split('</form>')[0] ?? '';
  const contact = CONTACT[locale];
  assert.equal((footer.match(/https:\/\/wa\.me\/8618802329491\?text=/g) ?? []).length, 2);
  assert.equal((footer.match(/https:\/\/wa\.me\/919633061109\?text=/g) ?? []).length, 2);
  for (const [destination, label] of [
    ['https://wa.me/8618802329491?text=', '+86 188 0232 9491'],
    ['https://wa.me/919633061109?text=', '+91 96330 61109'],
    ['tel:+919633061109', '+91 96330 61109'],
    ['mailto:info@routetoabroad.com', 'info@routetoabroad.com'],
  ]) {
    assert.ok(footer.includes(destination), destination);
    assert.ok(reach.includes(destination), destination);
    assert.ok(reach.includes(label), label);
  }
  const explorePaths = ['/study-in-china', '/china-travel', '/china-sourcing',
    '/universities', '/cities', '/guides', '/compare', '/glossary', '/tools',
    '/about', '/contact', '/for-agents', '/faq'];
  const explore = [...footer.matchAll(/class="explore-list"[^>]*>(.*?)<\/ul>/gs)];
  assert.equal(explore.length, 2);
  for (const [, list] of explore) {
    const links = [...list.matchAll(/<a href="([^"]+)"[^>]*>([^<]+)<\/a>/g)];
    assert.deepEqual(links.map(([,href]) => href.replace(/\/$/, '')),
      explorePaths.map(path => locale === 'en' ? path : `/${locale}${path}`));
    assert.deepEqual(links.map(([, ,label]) => label), FOOTER[locale].nav);
  }
  assert.ok(form.includes(contact.validation.name));
  assert.ok(form.includes(contact.validation.reach));
  assert.ok(form.includes('inputmode="text"'));
  assert.equal((form.match(/type="submit"/g) ?? []).length, 2);
  assert.ok(!form.includes('href="https://wa.me/'));
  if (mode === 'preview') {
    assert.ok(!form.includes('data-email='));
    assert.ok(!form.includes('data-wa='));
    assert.ok(form.includes(contact.validation.preview));
    assert.match(form, /data-checked="[^"]+"/);
  } else if (mode === 'production') {
    assert.ok(form.includes('data-email="info@routetoabroad.com"'));
    assert.ok(form.includes('data-wa="https://wa.me/8618802329491"'));
    assert.ok(form.includes(contact.draftNote));
    assert.ok(!form.includes('data-draft-status'));
  }
});
