import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { site } from './content/index.ts';
import { checkLinks, createSite, discoveryFiles, renderHomeMarkdown, renderPage } from './utils/index.ts';

const root = import.meta.dirname;
const output = resolve(root, 'dist');
const publicDir = resolve(root, 'public');
const context = createSite(site);
const files = discoveryFiles(context);

for (const page of context.pages) {
  const folder = page.href.slice(context.base.length);
  const source = page.kind === 'article' ? await readFile(resolve(root, 'content', page.article.source), 'utf8') : undefined;
  if (page.kind === 'home') {
    files.set(folder + 'index.md', renderHomeMarkdown(context, page.locale));
  } else if (source !== undefined) {
    files.set(folder + 'index.md', `# ${page.title}\n\n${page.description}\n\n${source.trim()}\n`);
  }
  files.set(folder + 'index.html', renderPage(context, page, source));
}

await checkLinks(context, files, publicDir);
await rm(output, { recursive: true, force: true });
await cp(publicDir, output, { recursive: true });
await mkdir(resolve(output, 'fonts'), { recursive: true });
for (const family of ['dm-sans', 'jetbrains-mono']) {
  const font = `${family}-latin-wght-normal.woff2`;
  const packageName = `@fontsource-variable/${family}`;
  await cp(new URL(import.meta.resolve(`${packageName}/files/${font}`)), resolve(output, 'fonts', font));
  await cp(new URL(import.meta.resolve(`${packageName}/LICENSE`)), resolve(output, 'fonts', `${family}-LICENSE.txt`));
}
for (const [file, contents] of files) {
  const path = resolve(output, file);
  await mkdir(dirname(path), { recursive: true });
  await writeFile(path, contents);
}
console.log(`Built ${context.pages.length} pages at ${context.base} → dist/`);
