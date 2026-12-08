import { Marked, TextRenderer } from 'marked';
import { createHighlighter } from 'shiki';
import { absoluteHref, escapeHtml, linkHref, localeRoot, siteHref } from './routes.ts';
import type { Labels, Link, Locale, SiteContext } from './types.ts';

const highlighter = await createHighlighter({
  themes: ['github-light', 'github-dark'],
  langs: ['bash', 'css', 'html', 'javascript', 'json', 'jsx', 'tsx', 'typescript', 'yaml'],
});
const languages = new Set<string>(highlighter.getLoadedLanguages());

export function renderCode(code: string, language: string, theme: 'github-light' | 'github-dark'): string {
  const lang = languages.has(language) ? language : 'text';
  return highlighter.codeToHtml(code.trimEnd(), {
    lang,
    theme,
    transformers: [{ pre(node) {
      delete node.properties.style;
      node.properties.tabindex = 0;
    } }],
  });
}

export function renderHomeMarkdown(context: SiteContext, locale: Locale): string {
  const { home } = locale;
  const { quickstart, features, ecosystem } = home;
  const text = (value: string) => value.trim().replace(/\s+/g, ' ').replace(/[\\`*_\[\]<>]/g, '\\$&');
  const link = (item: Link) => {
    const href = linkHref(context, locale, item);
    const target = href.startsWith('#') ? context.base + localeRoot(locale) + href : href;
    return `[${text(item.label)}](<${absoluteHref(context, target)}>)`;
  };
  const codeBlock = (code: string, language = '') => {
    const runs = [...code.matchAll(/`+/g)];
    const fence = '`'.repeat(Math.max(3, ...runs.map(([run]) => run.length + 1)));
    return `${fence}${language}\n${code.trimEnd()}\n${fence}`;
  };
  const parts = [`# ${text(context.site.name)} · ${text(home.headline)}`, text(home.description)];
  if (home.facts?.length) {
    parts.push(home.facts.map(({ label, value, href }) =>
      `- **${text(label)}** ${href ? link({ label: value, href }) : text(value)}`).join('\n'));
  }
  const destinations = [...home.actions, context.site.repository].flatMap((item) => item ? [`- ${link(item)}`] : []);
  parts.push(destinations.join('\n'));
  if (quickstart) {
    parts.push(`## ${text(quickstart.title)}`, text(quickstart.description));
    if (quickstart.install) parts.push(codeBlock(quickstart.install, 'sh'));
    parts.push(text(quickstart.filename), codeBlock(quickstart.code, quickstart.language), link(quickstart.link));
  }
  if (features?.cards.length) {
    parts.push(`## ${text(features.title)}`, features.cards.map((item) =>
      `- ${item.href ? link({ label: item.title, href: item.href }) : text(item.title)} — ${text(item.description)}`).join('\n'));
  }
  if (ecosystem?.links.length) {
    parts.push(`## ${text(ecosystem.title)}`, text(ecosystem.description), ecosystem.links.map((item) => `- ${link(item)}`).join('\n'));
    if (ecosystem.guide) parts.push(link(ecosystem.guide));
  }
  return parts.join('\n\n') + '\n';
}

export function renderMarkdown(context: SiteContext, source: string, labels: Labels) {
  const headings: { id: string; text: string; depth: number }[] = [];
  const ids = new Set<string>(['main']);
  const textRenderer = new TextRenderer();
  const markdown = new Marked({
    walkTokens(token) {
      if (token.type === 'link' || token.type === 'image') token.href = siteHref(context, token.href);
    },
    renderer: {
      html: ({ text }) => escapeHtml(text),
      heading({ depth, tokens }) {
        const text = this.parser.parseInline(tokens, textRenderer);
        const slug = text.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || 'section';
        let id = slug;
        for (let suffix = 2; ids.has(id); suffix++) id = `${slug}-${suffix}`;
        ids.add(id);
        const level = Math.max(2, depth);
        if (level <= 3) headings.push({ id, text, depth: level });
        return `<h${level} id="${id}">${this.parser.parseInline(tokens)}<a class="heading-anchor" href="#${id}" aria-label="${escapeHtml(text)}">#</a></h${level}>\n`;
      },
      code({ text, lang }) {
        const language = lang?.split(/\s+/)[0] ?? 'text';
        return `<div class="docs-code">
  <div class="docs-code-toolbar"><span>${escapeHtml(language)}</span><button type="button" data-copy-code data-copied="${escapeHtml(labels.copied)}" hidden>${escapeHtml(labels.copy)}</button></div>
  ${renderCode(text, language, 'github-light')}
</div>\n`;
      },
    },
  });
  return { html: markdown.parse(source, { async: false }), headings };
}
