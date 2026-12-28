// Runs at the end of the build. It writes the page's text into dist/index.html, so that search
// engines and slow phones get it without waiting for JavaScript.
import { readFileSync, writeFileSync } from 'node:fs';
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App';

const file = 'dist/index.html';
const slot = '<!--app-->';
const page = readFileSync(file, 'utf8');
if (!page.includes(slot)) throw new Error(`${file} has no ${slot} to fill`);
const html = renderToString(
  <StrictMode>
    <App />
  </StrictMode>,
);
writeFileSync(
  file,
  page.replace(slot, () => html),
);
