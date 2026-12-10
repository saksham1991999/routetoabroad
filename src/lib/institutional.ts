/**
 * Render committed, structured editorial data, not captured or remotely supplied
 * HTML. No style, event handlers, script tags, arbitrary URLs, or embeds are
 * admitted. Astro uses this only during static builds.
 */
type Attributes = Record<string, string>;
export type ContentNode = [string, number | Attributes | null, ...(string | number | ContentNode)[]];

const tags = new Set(
  'section div nav h1 h2 h3 h4 p span strong em b i ul ol li dl dt dd blockquote cite details summary article aside a time bdi br hr table thead tbody tr td th svg path circle line rect polyline polygon g'.split(' '),
);
const svgTags = new Set('svg path circle line rect polyline polygon g'.split(' '));
const general = new Set('class id lang dir role aria-label aria-labelledby aria-describedby aria-current aria-hidden tabindex'.split(' '));
const svgAttrs = new Set(
  'viewbox width height fill stroke stroke-linecap stroke-linejoin stroke-width d cx cy r x1 y1 x2 y2 x y rx ry points transform'.split(' '),
);
const externalHosts = new Set(['wa.me', 'wyobiz.wyo.gov', 'www.gsxt.gov.cn']);
const escapeText = (text: string) => text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const escapeAttr = (text: string) => escapeText(text).replace(/"/g, '&quot;');

export function isInstitutionalHref(url: string): boolean {
  if (/[\u0000-\u0020\\]/.test(url)) return false;
  if (url.startsWith('/') && !url.startsWith('//')) return true;
  if (/^#[A-Za-z0-9_-]+$/.test(url)) return true;
  if (/^tel:\+[0-9]{9,15}$/.test(url)) return true;
  try {
    const target = new URL(url);
    if (target.protocol === 'mailto:') {
      return ['info@routetoabroad.com', 'partnerships@routetoabroad.com'].includes(target.pathname)
        && [...target.searchParams.keys()].every(key => key === 'subject' || key === 'body')
        && !target.hash;
    }
    if (target.protocol !== 'https:' || !externalHosts.has(target.hostname) || target.username || target.password || target.port) return false;
    if (target.hostname === 'wa.me') {
      return ['/8618802329491', '/919633061109'].includes(target.pathname)
        && [...target.searchParams.keys()].every(key => key === 'text')
        && !target.hash;
    }
    return true;
  } catch {
    return false;
  }
}

export function renderInstitutional(sections: ContentNode[], vocab: Attributes[], textBank: string[] = []): string {
  function element([tag, ref, ...children]: ContentNode): string {
    if (!tags.has(tag)) throw new Error(`Invalid tag in institutional content: ${tag}`);
    const attributes = typeof ref === 'number' ? vocab[ref] : ref ?? {};
    if (!attributes) throw new Error('Unknown institutional attribute group');
    let markup = '<' + tag;
    for (const [key, value] of Object.entries(attributes)) {
      const allowed = general.has(key)
        || (tag === 'a' && (
          (key === 'href' && isInstitutionalHref(value))
          || (key === 'target' && value === '_blank')
          || (key === 'rel' && value === 'noopener noreferrer')
        ))
        || (tag === 'time' && key === 'datetime')
        || (tag === 'details' && key === 'open')
        || (svgTags.has(tag) && svgAttrs.has(key) && /^[\s0-9a-zA-Z+.,:/_#%()=-]*$/.test(value)
          && !/url\s*\(/i.test(value));
      if (!allowed) throw new Error(`Invalid attribute in institutional content: ${tag}.${key}`);
      markup += ` ${key === 'viewbox' ? 'viewBox' : key}="${escapeAttr(value)}"`;
    }
    if (tag === 'br' || tag === 'hr') return markup + '>';
    const contents = children.map(child => {
      if (Array.isArray(child)) return element(child);
      const value = typeof child === 'number' ? textBank[child] : child;
      if (typeof value !== 'string') throw new Error('Unknown institutional text entry');
      return escapeText(value);
    }).join('');
    return markup + '>' + contents + `</${tag}>`;
  }
  return sections.map(element).join('\n');
}
