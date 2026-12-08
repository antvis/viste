import { stat } from 'node:fs/promises';
import { resolve, sep } from 'node:path';
import type { SiteContext } from './types.ts';

export async function checkLinks(context: SiteContext, files: Map<string, string>, publicDir: string) {
  const origin = context.url?.origin ?? 'https://preview.invalid';
  const issues = new Set<string>();
  const publicFiles = new Map<string, boolean>();
  for (const [file, html] of files) {
    if (!file.endsWith('.html')) continue;
    const route = context.base + file.slice(0, -'index.html'.length);
    for (const match of html.matchAll(/(?:\s(?:href|src)|property="og:image" content)="([^"]*)"/g)) {
      const href = match[1].replaceAll('&amp;', '&').replaceAll('&quot;', '"').replaceAll('&#39;', "'");
      const target = new URL(href, origin + route);
      if (!['https:', 'http:', 'mailto:', 'tel:'].includes(target.protocol)) {
        issues.add(`${route} → ${href} (unsupported URL scheme)`);
        continue;
      }
      if (target.origin !== origin) continue;
      if (!target.pathname.startsWith(context.base)) {
        if (!/^(?:https?:)?\/\//i.test(href)) issues.add(`${route} → ${href} (outside site base)`);
        continue;
      }
      const path = decodeURIComponent(target.pathname.slice(context.base.length));
      const output = path.endsWith('/') || !path ? path + 'index.html' : path;
      const destination = files.get(output);
      if (destination !== undefined) {
        if (output.endsWith('.html') && target.hash && !destination.includes(` id="${decodeURIComponent(target.hash.slice(1))}"`)) {
          issues.add(`${route} → ${href} (missing anchor)`);
        }
        continue;
      }
      if (!publicFiles.has(output)) {
        const candidate = resolve(publicDir, output);
        const exists = candidate.startsWith(publicDir + sep) && await stat(candidate).then((item) => item.isFile(), () => false);
        publicFiles.set(output, exists);
      }
      if (!publicFiles.get(output)) issues.add(`${route} → ${href} (missing file)`);
    }
  }
  if (issues.size) throw new Error(`Broken internal links:\n${[...issues].join('\n')}`);
}
