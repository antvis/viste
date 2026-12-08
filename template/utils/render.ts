import { renderCode, renderMarkdown } from './markdown.ts';
import { alternates, escapeHtml as h, linkHref, localeRoot, siteHref } from './routes.ts';
import { renderSeo } from './seo.ts';
import type { Card, Image, Labels, Link, Page, SiteContext } from './types.ts';

const english: Labels = {
  home: 'Home', skip: 'Skip to content', navigation: 'Main navigation', menu: 'Menu', languages: 'Languages',
  source: 'Markdown source', onThisPage: 'On this page', browse: 'Browse pages', copy: 'Copy', copied: 'Copied',
  copyPage: 'Copy page', previous: 'Previous', next: 'Next', all: 'All', categories: 'Example categories',
  backToExamples: 'All examples',
};
const globe = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></svg>';
const github = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.86c-2.78.6-3.36-1.18-3.36-1.18-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03a9.59 9.59 0 0 1 5.01 0c1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85v2.74c0 .27.18.58.69.48A10 10 0 0 0 12 2Z"/></svg>';

export function renderPage(context: SiteContext, page: Page, source?: string): string {
  const { site, base } = context;
  const { locale } = page;
  const t = { ...english, ...locale.labels };
  const { home } = locale;
  const { quickstart } = home;
  const root = base + localeRoot(locale);
  const href = (link: Link) => h(linkHref(context, locale, link));
  const publicHref = (path: string) => h(siteHref(context, path));
  const link = (item: Link, className = '', current = false) =>
    `<a href="${href(item)}"${className ? ` class="${className}"` : ''}${current ? ' aria-current="page"' : ''}>${h(item.label)}</a>`;
  const image = (item: Image, lazy = true) =>
    `<img src="${publicHref(item.src)}" alt="${h(item.alt)}" width="${item.width}" height="${item.height}"${lazy ? ' loading="lazy"' : ''} decoding="async">`;
  const heading = (text: string, id: string) => `<h2 id="${id}" class="section-title">${h(text)}</h2>`;
  const brand = `<a class="brand" href="${h(root)}">${site.logo ? image(site.logo, false) : ''}${h(site.name)}</a>`;
  const nav = locale.navigation.map((item) => {
    const target = linkHref(context, locale, item);
    return link(item, '', target === page.href || (target !== root && target.endsWith('/') && page.href.startsWith(target)));
  }).join('');
  const translations = alternates(context, page).filter((item) => item !== page);
  const languages = translations.map((item) => `<a href="${h(item.href)}" lang="${h(item.locale.lang)}" hreflang="${h(item.locale.lang)}">${h(item.locale.label)}</a>`).join('');
  const translation = translations[0];
  const languageNav = translations.length === 1
    ? `<a class="header-icon" href="${h(translation.href)}" lang="${h(translation.locale.lang)}" hreflang="${h(translation.locale.lang)}" aria-label="${h(translation.locale.label)}" title="${h(translation.locale.label)}">${globe}</a>`
    : translations.length ? `<details class="language-menu"><summary class="header-icon" aria-label="${h(t.languages)}">${globe}</summary><nav aria-label="${h(t.languages)}">${languages}</nav></details>` : '';
  const repo = site.repository;
  const header = `<a class="skip-link" href="#main">${h(t.skip)}</a>
<header class="site-header">
  <div class="header-inner container">
    ${brand}
    <nav class="desktop-nav" aria-label="${h(t.navigation)}">${nav}</nav>
    <div class="header-actions">
      ${languageNav}
      ${repo?.href.startsWith('https://github.com/') ? `<a class="header-icon" href="${href(repo)}" aria-label="${h(repo.label)}" title="${h(repo.label)}">${github}</a>` : repo ? link(repo) : ''}
      ${site.versionLink ? link(site.versionLink, 'header-version') : ''}
      <details class="mobile-nav"><summary class="header-icon" aria-label="${h(t.menu)}"><span aria-hidden="true"></span></summary><nav aria-label="${h(t.navigation)}">${nav}${site.versionLink ? link(site.versionLink) : ''}</nav></details>
    </div>
  </div>
</header>`;
  const footer = `<footer class="site-footer"><div class="container">
  <div class="footer-grid">
    <div>${brand}${home.slogan ? `<p>${h(home.slogan)}</p>` : ''}</div>
    ${(locale.footer ?? []).map((group) => `<nav aria-label="${h(group.title)}"><h2>${h(group.title)}</h2><ul>${group.links.map((item) => `<li>${link(item)}</li>`).join('')}</ul></nav>`).join('')}
  </div>
  <div class="footer-bottom"><a href="${publicHref('/llms.txt')}">llms.txt</a>${repo ? link(repo) : ''}</div>
</div></footer>`;
  const feature = (item: Card) => `<article class="feature-card">
  <div><h3>${item.href ? link({ label: item.title, href: item.href }) : h(item.title)}</h3><p>${h(item.description)}</p></div>
  ${item.image ? image(item.image) : ''}
</article>`;
  let body: string;
  if (page.kind === 'home') {
    body = `<main id="main">
  <section class="hero" aria-labelledby="hero-title">
    <div class="hero-art" data-hero-demo>${home.artwork ? image(home.artwork, false) : ''}</div>
    ${home.artworkCredit ? link(home.artworkCredit, 'hero-credit') : ''}
    <div class="hero-content container">
      ${home.release ? link(home.release, 'release') : ''}
      <h1 id="hero-title"><span class="hero-title-line"><strong>${h(home.version ?? site.name)}</strong>${home.slogan ? ` <span>${h(home.slogan)}</span>` : ''}</span> ${h(home.headline)}</h1>
      <p>${h(home.description)}</p>
      <div class="hero-actions">${home.actions.map((item, index) => item ? link(item, index ? 'button' : 'button primary') : '').join('')}</div>
      ${home.facts?.length ? `<dl class="hero-facts">${home.facts.map(({ label, value, href }) => `<div>
        <dt>${h(label)}</dt><dd>${href ? link({ label: value, href }) : h(value)}</dd>
      </div>`).join('')}</dl>` : ''}
    </div>
  </section>
  ${quickstart ? `<section class="integration" aria-labelledby="quickstart"><div class="container split">
    <div>${heading(quickstart.title, 'quickstart')}<p>${h(quickstart.description)}</p>${link(quickstart.link, 'text-link')}</div>
    <figure class="code-panel"><figcaption>${h(quickstart.filename)}</figcaption>
      ${quickstart.install ? `<pre class="install-command" tabindex="0"><code>${h(quickstart.install)}</code></pre>` : ''}
      ${renderCode(quickstart.code, quickstart.language ?? quickstart.filename.split('.').at(-1) ?? '', 'github-dark')}
    </figure>
  </div></section>` : ''}
  ${home.features?.cards.length ? `<section class="container features" aria-labelledby="features">
    ${heading(home.features.title, 'features')}
    <div class="feature-grid">${home.features.cards.map(feature).join('')}</div>
  </section>` : ''}
  ${home.ecosystem?.links.length ? `<section class="container split ecosystem" aria-labelledby="ecosystem">
    <div>${heading(home.ecosystem.title, 'ecosystem')}<p>${h(home.ecosystem.description)}</p>${home.ecosystem.guide ? link(home.ecosystem.guide, 'text-link') : ''}</div>
    <ul>${home.ecosystem.links.map((item) => `<li>${link(item)}</li>`).join('')}</ul>
  </section>` : ''}
</main>`;
  } else if (page.kind === 'gallery') {
    const cards = context.pages.flatMap((item) =>
      item.locale === locale && item.kind === 'article' && item.article.kind === 'example'
        ? [{ ...item.article, href: item.article.path }]
        : []);
    const categories = [...new Set(cards.flatMap((card) => card.group ? [card.group] : []))];
    body = `<main id="main" class="container gallery" data-gallery>
  <h1>${h(page.title)}</h1><p>${h(page.description)}</p>
  ${categories.length > 1 ? `<div class="gallery-filters" role="group" aria-label="${h(t.categories)}" hidden>
    <button type="button" data-filter="" aria-pressed="true">${h(t.all)}</button>
    ${categories.map((category) => `<button type="button" data-filter="${h(category)}" aria-pressed="false">${h(category)}</button>`).join('')}
  </div>` : ''}
  <div class="gallery-grid">${cards.map((item) => `<article class="gallery-card${item.image ? ' has-image' : ''}" data-category="${h(item.group ?? '')}">
    <a href="${href({ label: item.title, href: item.href })}">
      ${item.image ? image(item.image) : ''}
      <div class="gallery-copy"><h2>${h(item.title)}</h2><p>${h(item.description)}</p></div>
    </a>
  </article>`).join('')}</div>
</main>`;
  } else {
    const { article } = page;
    const markdown = renderMarkdown(context, source ?? '', t);
    const isExample = article.kind === 'example';
    const gallery = context.pages.find((item) => item.kind === 'gallery' && item.locale === locale);
    const stage = article.demo ? `<iframe class="example-preview" src="${href(article.demo)}" title="${h(article.demo.label)}" loading="lazy" sandbox="allow-scripts"></iframe>
      <p>${link(article.demo, 'text-link')}</p>` : isExample && article.image ? image(article.image, false) : '';
    const groups = new Map<string, Page[]>();
    const siblings: Page[] = [];
    for (const item of context.pages) {
      if (item.kind !== 'article' || item.locale !== locale || item.article.kind !== article.kind) continue;
      siblings.push(item);
      const group = item.article.group ?? '';
      groups.set(group, [...(groups.get(group) ?? []), item]);
    }
    const contents = markdown.headings.map(({ id, text, depth }) =>
      `<a href="#${id}"${depth === 3 ? ' class="nested"' : ''}>${h(text)}</a>`).join('');
    const position = siblings.indexOf(page);
    const pagination = [[siblings[position - 1], t.previous], [siblings[position + 1], t.next]] as const;
    const chapterHome = locale.navigation.find((item) => linkHref(context, locale, item) === siblings[0]?.href);
    body = `<div class="container docs-layout${isExample ? ' example-layout' : ''}">
  <aside class="chapter-sidebar">
    ${isExample && gallery ? `<a class="chapter-home" href="${h(gallery.href)}"><span aria-hidden="true">←</span> ${h(t.backToExamples)}</a>` : ''}
    ${!isExample && chapterHome ? `<a class="chapter-home" href="${href(chapterHome)}"><span class="chapter-icon" aria-hidden="true"></span> ${h(chapterHome.label)}</a>` : ''}
    <details open data-chapters><summary>${h(t.browse)}</summary>
      <nav aria-label="${h(t.browse)}">${[...groups.entries()].map(([group, items]) => `<div class="chapter-group">
        ${group ? `<p>${h(group)}</p>` : ''}
        ${items.map((item) => `<a href="${h(item.href)}"${item === page ? ' aria-current="page"' : ''}>${h(item.title)}</a>`).join('')}
      </div>`).join('')}</nav>
    </details>
  </aside>
  <main class="doc-main" id="main">
    <div class="doc-toolbar">
      ${article.group ? `<span class="doc-group">${h(article.group)}</span>` : ''}
      <div class="doc-actions"><a href="index.md">${h(t.source)}</a><button type="button" data-copy-markdown data-copied="${h(t.copied)}" hidden>${h(t.copyPage)}</button></div>
    </div>
    <h1>${h(page.title)}</h1>
    <p class="doc-description">${h(page.description)}</p>
    ${!isExample && contents ? `<details class="inline-toc"><summary>${h(t.onThisPage)}</summary><nav aria-label="${h(t.onThisPage)}">${contents}</nav></details>` : ''}
    ${isExample && stage ? `<div class="example-workbench"><div class="example-media">${stage}</div><article class="prose">${markdown.html}</article></div>` : `${stage}<article class="prose">${markdown.html}</article>`}
    ${siblings.length > 1 ? `<nav class="doc-pagination" aria-label="${h(t.browse)}">${pagination.map(([item, label]) =>
      item ? `<a href="${h(item.href)}"><span>${h(label)}</span><strong>${h(item.title)}</strong></a>` : '<span></span>').join('')}</nav>` : ''}
  </main>
  ${!isExample && contents ? `<aside class="page-toc"><nav aria-label="${h(t.onThisPage)}"><p>${h(t.onThisPage)}</p>${contents}</nav></aside>` : ''}
</div>`;
  }

  return `<!doctype html>
<html lang="${h(locale.lang)}" class="${page.kind === 'home' ? 'home-page' : 'inner-page'}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${renderSeo(context, page)}
${page.kind !== 'gallery' ? '<link rel="alternate" type="text/markdown" href="index.md">' : ''}
<link rel="stylesheet" href="${publicHref('/theme.css')}">
<link rel="stylesheet" href="${publicHref('/site.css')}">
<script type="module" src="${publicHref('/site.js')}"></script>
${site.logo ? `<link rel="icon" href="${publicHref(site.logo.src)}">` : ''}
${page.kind === 'home' && home.demoModule ? `<script type="module" src="${publicHref(home.demoModule)}"></script>` : ''}
</head>
<body>
${header}
${body}
${footer}
</body>
</html>\n`;
}
