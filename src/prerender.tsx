// Runs at the end of the build. It writes each page's text into its own HTML file in dist/, so that
// search engines and slow phones get it without waiting for JavaScript.
import { readFileSync, writeFileSync } from 'node:fs';
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { pages } from './pages';

const template = readFileSync('dist/index.html', 'utf8');

function swap(html: string, from: RegExp | string, to: string) {
  const next = html.replace(from, () => to);
  if (next === html) throw new Error(`dist/index.html has no ${from} to fill`);
  return next;
}

for (const { file, title, description, view } of pages) {
  let html = swap(template, '<!--app-->', renderToString(<StrictMode>{view}</StrictMode>));
  if (title && description) {
    html = swap(html, /<title>[^<]*<\/title>/, `<title>${title}</title>`);
    html = swap(html, /(?<=name="description"\s+content=")[^"]*/, description);
    html = swap(html, /(?<=property="og:title"\s+content=")[^"]*/, title);
    html = swap(html, /(?<=property="og:description"\s+content=")[^"]*/, description);
  }
  writeFileSync(`dist/${file}`, html);
}
