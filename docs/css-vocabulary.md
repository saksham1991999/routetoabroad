# CSS vocabulary

The design foundation is plain CSS (no Tailwind). `src/styles/tokens.css` holds
the custom properties; `src/styles/global.css` holds base styles and the class
vocabulary below; `src/styles/rtl.css` holds Arabic-only overrides. Page-specific
styles live in each page component's scoped `<style>` block (or a namespaced
file such as `src/styles/tools.css`).

All colours, radii, type sizes and spacing come from tokens in
`src/styles/tokens.css`; never hardcode a hex value in a page.

## Token quick reference

- Surfaces: `--color-paper`, `--color-paper-2`, `--color-card`, `--color-white`.
- Ink: `--color-ink`, `--color-ink-2`, `--color-ink-3`.
- Accent: `--color-blue`, `--color-blue-deep`, `--color-sky`, `--color-stone`, `--color-line`.
- Status: `--color-ok-surface/ink`, `--color-info-surface`, `--color-err-surface/ink`,
  `--color-warn-surface/ink`.
- Type: `--font-sans`, `--font-sans-semibold`, `--font-mori`, `--font-mori-semibold`,
  `--font-mono`, `--font-locale` (set inline per locale by `BaseLayout`).
- Layout: `--container` (1280px), `--gutter`, `--section-pad`, `--header-h`, `--spacing`.
- Shape/motion: `--radius-card`, `--radius-pill`, `--shadow-card`, `--shadow-btn-primary`,
  `--ease-out-soft`.

The base `<h1>` is intentionally identical to `.h-display`, and `h2–h4` use the
semibold Mori family at weight 600 with -0.02em tracking.

---

## Layout

| Class | Purpose | Markup |
|---|---|---|
| `.wrap` | Page container: `max-width:1280px`, centred, 20px inline gutter (16px <390px, 40px ≥768px). | `<div class="wrap">…</div>` |
| `.reading-column` | Narrow reading column (~65ch) centred in the viewport. | `<article class="reading-column">…</article>` |
| `.section` | Vertical section rhythm: 72px block padding, 112px ≥1024px. | `<section class="section">…</section>` |
| `.section-alt` | Band on the alternate paper surface (`--color-paper-2`). | `<section class="section section-alt">…</section>` |
| `.stack` | Vertical flow with a uniform gap (`--stack-gap`, default 1rem). | `<div class="stack">…</div>` |

## Typography

| Class | Purpose | Markup |
|---|---|---|
| `.h-display` | Hero headline. `clamp(2.6rem, 6.2vw, 5.25rem)`, line-height .98, tracking -.035em, semibold Mori. | `<h1 class="h-display">…</h1>` |
| `.h-section` | Section headline. `clamp(2rem, 3.6vw, 3.25rem)`, lh 1.04, tracking -.03em. | `<h2 class="h-section">…</h2>` |
| `.h-card` | Card title. 1.375rem, lh 1.2, tracking -.015em. | `<h3 class="h-card">…</h3>` |
| `.lead` | Intro paragraph under a headline. 1.125rem (1.25rem ≥1024px), `ink-2`, max 60ch. | `<p class="lead">…</p>` |
| `.kicker` / `.eyebrow` | Uppercase blue label above a heading. 13px, 600, tracking .08em. | `<p class="kicker">Study in China</p>` |
| `.body` | Default body copy: 1rem, lh 1.625, `ink-2`. | `<p class="body">…</p>` |
| `.caption` | Small meta text, 14px, `ink-3`. | `<p class="caption">…</p>` |
| `.micro` | Smallest label text, 13px, `ink-3`. | `<span class="micro">…</span>` |
| `.num` / `.tnum` | Tabular numerals for stats, counters and step indices. | `<span class="tnum">01</span>` |
| `.section-head` | Header block for a section (max 44rem, bottom margin). Optional `.section-head--center`. | `<div class="section-head"><p class="eyebrow">…</p><h2>…</h2></div>` |
| `.sh-rail`, `.sh-rail-right`, `.sh-index`, `.sh-center-index` | Instrument rail / index bits inside `.section-head`. | `<div class="sh-rail"><span class="sh-index">03</span></div>` |

## Buttons & links

| Class | Purpose | Markup |
|---|---|---|
| `.btn` | Pill button base: 52px min-height (44px <40rem), 24px inline padding, 1rem 600. | `<a class="btn btn-primary">…</a>` |
| `.btn-primary` | Solid blue button, white label, soft inset highlight + blue glow. Hover `blue-deep`. | `<a class="btn btn-primary">Plan my route</a>` |
| `.btn-ghost` | Transparent with a 1.5px ink ring; inverts to ink fill on hover. | `<a class="btn btn-ghost">…</a>` |
| `.btn-quiet` | Card-coloured button with a hairline ring; ring thickens on hover. | `<a class="btn btn-quiet">WhatsApp this desk</a>` |
| `.btn-soft` | Transparent button with a 1px stone hairline ring; ring thickens to ink on hover. | `<a class="btn btn-soft">…</a>` |
| `.btn-lg` / `.btn-sm` | Size modifiers. | `<a class="btn btn-primary btn-lg">…</a>` |
| `.btn.is-loading` | Submit state: label hidden, spinner shown, width preserved. | `<button class="btn btn-primary is-loading">…</button>` |
| `.arrow` | Arrow icon inside a button; slides 3px on hover, flies out with `.is-flying`. | `<svg class="arrow">…</svg>` |
| `.rtl-arrow` | Mirrors a directional icon under `dir="rtl"`. | `<svg class="rtl-arrow">…</svg>` |
| `.link` | Inline blue link with underline; underline thickens on hover. | `<a class="link">…</a>` |
| `.link-arrow` | Inline blue link with a trailing arrow that nudges on hover. | `<a class="link-arrow">…</a>` |

## Cards, chips & badges

| Class | Purpose | Markup |
|---|---|---|
| `.card` | Surface: `card` background, 20px radius, hairline ring + soft shadow. | `<article class="card">…</article>` |
| `.card--pad` | Responsive card padding (`clamp(1.25rem, 3vw, 2rem)`). | `<div class="card card--pad">…</div>` |
| `.tag` | Outlined pill/tag (cities, industries, post tags). | `<span class="tag">Beijing</span>` |
| `.icon-chip` | Circular sky chip holding a blue icon (`.icon-chip--sm/md/lg` = 40/44/64px). | `<span class="icon-chip icon-chip--md"><svg/></span>` |
| `.badge` | Solid blue pill for counts/step numbers (`.badge--quiet` variant). | `<span class="badge">01</span>` |

## Stats

| Class | Purpose | Markup |
|---|---|---|
| `.stats` | Stat grid: 2 columns, 3 at ≥768px, wider gaps at ≥1024px. | `<dl class="stats">…</dl>` |
| `.stat` | One stat: top hairline rule, padding. | `<div class="stat">…</div>` |
| `.stat-value` | Big semibold tabular number, `clamp(2.75rem, …, 4.5rem)`, tracking -.04em. | `<dd><span class="stat-value">40+</span>…</dd>` |
| `.stat-label` | Small caption under the number (max 26ch, `ink-2`). | `<span class="stat-label">universities</span>` |

```html
<dl class="stats">
  <div class="stat">
    <dt class="sr-only">Universities</dt>
    <dd>
      <span class="stat-value">40+</span>
      <span class="stat-label">universities across China</span>
    </dd>
  </div>
</dl>
```

## FAQ / accordion

| Class | Purpose | Markup |
|---|---|---|
| `.faq` | `<details>` row with a hairline bottom border. | `<details class="faq"><summary>Question<span class="faq-icon">+</span></summary><div class="faq-body">…</div></details>` |
| `.faq-icon` | 36px round paper-2 chip with a plus; rotates 45° when open. | see above |
| `.faq-body` | Answer text: 16px, `ink-2`, max 65ch. | see above |

`details.faq` (element + class) is also supported for existing pages; the same
styles apply.

## Forms

| Class | Purpose | Markup |
|---|---|---|
| `.field` | Label + control + hint/error wrapper. | `<div class="field"><label>Name</label><input class="input"></div>` |
| `.field-label` | Standalone 15px semibold label. | `<label class="field-label">Your name</label>` |
| `.input` | Text input: 52px, 12px radius, paper fill, stone inset ring; blue 2px ring on focus. | `<input class="input">` |
| `.textarea` | Textarea variant (adds min-height + vertical padding). | `<textarea class="textarea"></textarea>` |
| `.choice` | Selectable card/button; `aria-pressed="true"` turns it sky with a blue ring. | `<button class="choice" aria-pressed="true">…</button>` |
| `.hint` | Helper text under a control. | `<p class="hint">…</p>` |
| `.req` | Required marker. | `<span class="req">*</span>` |
| `.error` / `.field-error` | Validation message (`field.invalid` shows `.error`). | `<p class="error">…</p>` |
| `.enquiry-form` | Grid wrapper for enquiry forms. | `<form class="enquiry-form">…</form>` |
| `.form-row` / `.form-row--single` | Two-column / single-column row. | `<div class="form-row">…</div>` |
| `.form-fineprint` | Small legal/consent text. | `<p class="form-fineprint">…</p>` |
| `.form-status` | Hidden by default; `.ok` / `.fail` reveal a tinted status panel. | `<div class="form-status" role="status"></div>` |

## Navigation & breadcrumbs

| Class | Purpose | Markup |
|---|---|---|
| `.breadcrumb` | Breadcrumb trail, 14px `ink-3`; works with inline links or an `<ol>`. | `<nav class="breadcrumb" aria-label="Breadcrumb"><a href="/">Home</a> / <span aria-current="page">About</span></nav>` |
| `.skip-link` | First focusable element; becomes a visible ink pill on focus. | `<a class="skip-link" href="#main">Skip to main content</a>` |

## Content blocks

| Class | Purpose | Markup |
|---|---|---|
| `.prose` | Long-form article typography (headings, lists, quotes, links, tables). | `<div class="prose">…</div>` |
| `.quick-answer` | AEO answer block with a blue start rule and `.qa-label`. | `<aside class="quick-answer"><p class="qa-label">Quick answer</p><p>…</p></aside>` |
| `.table-wrap` | Horizontal scroll wrapper for wide tables. | `<div class="table-wrap"><table class="compare">…</table></div>` |
| `table.compare` | Comparison table styling (sticky first column on mobile). | see above |
| `.divider-label` | Rule + uppercase label + rule. | `<p class="divider-label">or</p>` |
| `.scroll-progress` | Reading-progress bar for articles. | `<div class="scroll-progress"><span></span></div>` |
| `.bottom-bar` | Fixed mobile action bar (WhatsApp/Call), rendered once by `BaseLayout`. | `<div class="bottom-bar">…</div>` |

## Loading primitives

| Class | Purpose | Markup |
|---|---|---|
| `.skeleton` | Shimmering placeholder block. | `<span class="skeleton"></span>` |
| `.skeleton-text` | Text-line skeleton (`.w-40`, `.w-60`, `.w-80` width helpers). | `<span class="skeleton skeleton-text w-60"></span>` |

## Motion utilities

| Class / attr | Purpose | Markup |
|---|---|---|
| `[data-reveal]` | Fade-and-rise on scroll (18px, 700ms) once the `js-motion` class is present. Optional `--reveal-delay`. | `<div data-reveal>…</div>` |
| `html.js-motion` | Added by the reveal script; gates the hidden initial state so no-JS content is visible. | — |
| `.is-revealed` | Marks a revealed `[data-reveal]` element. | `<div data-reveal class="is-revealed">` |
| `.planner-step-in` | 350ms fade/rise for planner step changes. | `<div class="planner-step-in">…</div>` |

## Accessibility helpers

| Class | Purpose | Markup |
|---|---|---|
| `.sr-only` | Visually hidden but available to assistive tech. | `<span class="sr-only">Language</span>` |

## JavaScript hooks (styled, not vocabulary)

`[data-reveal]`, `[data-count]`/`[data-counter]`, `[data-suffix]`,
`[data-formspree]`, `[data-form-type]`, `[data-success-msg]` and `.is-loading`,
`.is-entering`, `.is-hidden` are state hooks driven by the scripts in
`BaseLayout.astro` and page components. Style them, but do not rename them
without updating the JS.
