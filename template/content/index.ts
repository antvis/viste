import type { Locale, Site } from '../utils/index.ts';

const artwork = { src: '/sample/hero.webp', alt: '', width: 1440, height: 760 };
const code = `export const site: Site = {
  name: 'Example Project',
  locales: [{
    ...locale,
    home: {
      ...locale.home,
      headline: 'Convert files from a terminal',
      description: 'A CLI for converting Markdown to HTML.',
    },
  }],
};`;

const features = [
  { id: 'static', path: 'documentation/', zh: ['静态页面', '首页、文档与案例在构建时生成完整 HTML。'], en: ['Static pages', 'Build complete HTML for the home page, docs, and examples.'] },
  { id: 'search', path: 'documentation/discovery/#seo', zh: ['搜索发现', '从页面清单生成独立摘要、canonical 和站点地图。'], en: ['Search discovery', 'Generate page summaries, canonical URLs, and a sitemap from the route list.'] },
  { id: 'ai', path: 'documentation/discovery/#geo', zh: ['AI 可读', '用 Markdown 保留正文与代码，用 llms.txt 提供入口。'], en: ['Readable by AI', 'Expose text and code in Markdown and index it in llms.txt.'] },
  { id: 'docs', path: 'documentation/quickstart/', zh: ['紧凑文档', '用章节导航、页内目录和可复制代码呈现关键任务。'], en: ['Compact documentation', 'Surface key tasks through chapter links, a table of contents, and copyable code.'] },
  { id: 'gallery', path: 'examples/', zh: ['示例图集', '按类别浏览原型，在详情页并排查看画面与源码。'], en: ['Example gallery', 'Browse prototypes by category, with previews and source side by side.'] },
  { id: 'locales', path: 'api/#locale', zh: ['独立语言路由', '为实际翻译提供独立路径、导航和 hreflang。'], en: ['Localized routes', 'Give real translations their own paths, navigation, and hreflang.'] },
];
const examples = [
  {
    id: 'component-library',
    zh: { title: '组件库官网', description: '用组件预览、安装命令和 API 入口介绍虚构的 UI 工具包。', group: '项目官网' },
    en: { title: 'Component library site', description: 'Introduce a fictional UI kit with a preview, an install command, and an API entry.', group: 'Project sites' },
  },
  {
    id: 'cli',
    zh: { title: 'CLI 工具官网', description: '用一组示例命令和预期输出来说明工具的用法。', group: '项目官网' },
    en: { title: 'CLI tool site', description: 'Explain a command-line tool with example commands and their expected output.', group: 'Project sites' },
  },
  {
    id: 'sdk',
    zh: { title: 'SDK 参考文档', description: '把初始化、配置项和调用结果放在同一篇文档里。', group: '文档与案例' },
    en: { title: 'SDK reference', description: 'Put setup, options, and the API response in one reference page.', group: 'Docs and examples' },
  },
  {
    id: 'showcase',
    zh: { title: '示例图集', description: '让用户按类别筛选实例，再进入有代码和步骤的详情页。', group: '文档与案例' },
    en: { title: 'Example gallery', description: 'Filter examples by category and open details with code and steps.', group: 'Docs and examples' },
  },
  {
    id: 'bilingual',
    zh: { title: '双语文档', description: '让同一篇指南使用独立语言地址，并互相链接。', group: '内容结构' },
    en: { title: 'Bilingual docs', description: 'Give each translation a distinct URL and link it to its counterpart.', group: 'Content structure' },
  },
  {
    id: 'release',
    zh: { title: '项目更新页', description: '按版本组织新功能、修复和迁移信息。', group: '内容结构' },
    en: { title: 'Project release notes', description: 'Organize new features, fixes, and migration details by version.', group: 'Content structure' },
  },
];

const locales = (['zh', 'en'] as const).map((language): Locale => {
  const zh = language === 'zh';
  const overview = { label: zh ? '文档' : 'Documentation', href: 'documentation/' };
  const quickstart = { label: zh ? '快速开始' : 'Quick start', href: 'documentation/quickstart/' };
  const discovery = { label: 'SEO · GEO', href: 'documentation/discovery/' };
  const api = { label: 'API', href: 'api/' };
  const gallery = { label: zh ? '示例' : 'Examples', href: 'examples/' };
  const blog = { label: zh ? '更新日志' : 'Changelog', href: 'blog/' };
  return {
    lang: zh ? 'zh-CN' : 'en',
    prefix: zh ? '' : 'en',
    label: zh ? '简体中文' : 'English',
    labels: zh ? {
      home: '首页', skip: '跳转到正文', navigation: '主导航', menu: '菜单', languages: '语言',
      source: 'Markdown 源文', onThisPage: '本页内容', browse: '浏览章节', copy: '复制', copied: '已复制',
      copyPage: '复制页面', previous: '上一页', next: '下一页', all: '全部', categories: '示例分类',
      backToExamples: '返回示例',
    } : undefined,
    navigation: [overview, api, gallery, blog],
    home: {
      title: zh ? '面向 AI 的开源项目建站 Skill' : 'An AI-first skill for open-source websites',
      slogan: zh ? 'SEO · GEO · 高信息密度' : 'SEO · GEO · High information density',
      headline: zh ? '面向 AI 的开源项目建站 Skill' : 'An AI-first skill for open-source websites',
      description: zh
        ? 'Viste，一个面向 AI 的开源项目建站的 Skill，SEO、GEO 友好，信息密度高！'
        : 'Viste is an AI-first skill for building open-source websites with dense home pages, docs, and examples that are easy to find and read.',
      release: { label: zh ? '模板更新' : 'Template updates', href: blog.href },
      artwork,
      demoModule: '/sample/zoom.js',
      actions: [quickstart, { ...gallery, label: zh ? '浏览示例' : 'Explore examples' }],
      facts: [
        { label: zh ? '构建产物' : 'Output', value: 'Static HTML', href: overview.href },
        { label: zh ? '内容格式' : 'Content', value: 'Markdown', href: discovery.href + '#geo' },
        { label: zh ? '定制方式' : 'Configure', value: 'TypeScript', href: api.href },
      ],
      features: {
        title: zh ? '让开源项目更容易发现和使用' : 'Make open-source projects easier to find and use',
        cards: features.map((feature) => ({
          title: feature[language][0], description: feature[language][1], href: feature.path,
          image: { src: `/sample/features/${feature.id}.png`, alt: '', width: 440, height: 220 },
        })),
      },
      ecosystem: {
        title: zh ? '同一份内容，多种入口' : 'One source, multiple entry points',
        description: zh ? '让读者、搜索引擎和 AI 从适合自己的入口获取同一份项目资料。' : 'Give readers, search engines, and AI a useful entry point to the same project material.',
        guide: { label: zh ? '查看发现入口' : 'View discovery files', href: discovery.href },
        links: [
          { label: 'HTML', href: overview.href }, { label: 'Markdown', href: 'index.md' },
          { label: 'llms.txt', href: '/llms.txt' }, { label: 'sitemap.xml', href: discovery.href + '#seo' },
        ],
      },
      quickstart: {
        title: zh ? '从项目配置开始' : 'Start with your project configuration',
        description: zh ? '复制模板，填入项目定位、站点语言和页面，再一键构建。' : 'Copy the template, fill in project details and routes, then build the site.',
        link: quickstart, install: 'npm install && npm run build', filename: 'content/index.ts', language: 'typescript', code,
      },
    },
    footer: [
      { title: zh ? '开始使用' : 'Get started', links: [overview, quickstart, api] },
      { title: zh ? '浏览模板' : 'Explore', links: [gallery, blog] },
      { title: zh ? '内容入口' : 'Discovery', links: [discovery, { label: 'Markdown', href: 'index.md' }] },
    ],
    gallery: {
      title: gallery.label,
      description: zh ? '六组模拟项目页面，展示同一模板如何服务组件库、CLI、文档和多语言内容。' : 'Six mock project pages showing how the template adapts to libraries, CLI tools, docs, and translations.',
    },
    articles: [
      {
        id: 'overview', path: overview.href, kind: 'doc', source: `overview-${language}.md`, group: zh ? '开始使用' : 'Get started',
        title: zh ? '认识 Viste' : 'Introduction to Viste', description: zh ? '把项目资料组织成静态官网、文档和示例。' : 'Turn project material into a static website, documentation, and examples.',
      },
      {
        id: 'quickstart', path: quickstart.href, kind: 'doc', source: `quickstart-${language}.md`, group: zh ? '开始使用' : 'Get started',
        title: quickstart.label, description: zh ? '编辑项目配置，构建并预览站点。' : 'Edit the project configuration, build it, and preview the site.',
      },
      {
        id: 'discovery', path: discovery.href, kind: 'doc', source: `discovery-${language}.md`, group: zh ? '站点发现' : 'Discovery',
        title: discovery.label, description: zh ? '同一套路由如何生成 SEO 和 GEO 所需的页面与入口。' : 'See how one route list produces search and AI discovery artifacts.',
      },
      {
        id: 'api', path: api.href, kind: 'doc', source: `api-${language}.md`, group: zh ? '配置' : 'Configuration',
        title: zh ? '模板配置 API' : 'Template configuration API', description: zh ? '了解项目、语言、首页和文章的可配置字段。' : 'Inspect the fields for a project, locale, home page, or article.',
      },
      {
        id: 'changelog', path: blog.href, kind: 'page', source: `changelog-${language}.md`, group: zh ? '更新日志' : 'Changelog',
        title: blog.label, description: zh ? '用模拟条目展示更新日志的排版。' : 'Mock entries showing the changelog layout.',
      },
      ...examples.map((example) => ({
        id: example.id, path: `examples/${example.id}/`, source: `${example.id}-${language}.md`, kind: 'example' as const,
        image: { src: `/sample/examples/${example.id}.webp`, alt: '', width: 800, height: 480 },
        ...example[language],
      })),
    ],
  };
});

// Replace the mock content and assets when using this template for another project.
export const site: Site = {
  name: 'Viste',
  logo: { src: '/sample/viste.png', alt: '', width: 76, height: 68 },
  socialImage: { ...artwork, alt: 'Viste connects project sources to HTML, Markdown, and discovery files' },
  locales: [locales[0], ...locales.slice(1)],
};
