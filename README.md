# COREdi landing page

The public page that explains what COREdi does: COREdi Education, which works today, and COREdi Business, whose first version is built and looking for its first pilots. The Education app itself lives in [coredi-app](https://github.com/MichaelMukiibi/coredi-app).

It uses React, Vite and TypeScript, and Cloudflare Workers serves the built files. There is no Worker script, database or secret. The build writes the full text into the HTML, so search engines and slow phones get it without waiting for JavaScript.

## Run it

Needs Node.js 22 or newer and pnpm 11.

```bash
pnpm install --frozen-lockfile
pnpm dev          # edit with live reload
pnpm build        # check types and write dist/
pnpm worker:dev   # serve dist/ the way Cloudflare does
```

## Deploy it

From your computer: `pnpm worker:deploy`. It builds the page first.

To deploy on every push, connect this repository to a Worker named `coredi-info` in the Cloudflare dashboard, with deploy command `npx wrangler deploy`. The build command can stay empty, because every deploy builds the page. Add your own domain in the Worker's settings.

## Change it

| What                                          | Where                                                                             |
| --------------------------------------------- | --------------------------------------------------------------------------------- |
| Link to the app, email for business enquiries | `src/site.ts`                                                                     |
| Privacy Policy and Terms of Use               | `src/legal.tsx`. Change `legalUpdated` in `src/site.ts` too                       |
| Scanners and plans                            | `src/Scanner.tsx`. Prices, costs and customers stay off the site                  |
| Page for addresses that don't exist           | `NotFound` in `src/App.tsx`                                                       |
| Short addresses, such as /login               | `public/_redirects`                                                               |
| Company name and copyright years              | `src/site.ts`                                                                     |
| All wording                                   | `src/App.tsx`                                                                     |
| The harvest book and its questions            | `src/RecordBook.tsx`. The answers are typed by hand from the rows, so change both |
| Colours, fonts and layout                     | `src/style.css`                                                                   |
| Title and link preview text                   | `index.html`                                                                      |
| Screens in the two carousels                  | `src/reels.ts`, with the pictures in `public/img/`. Use made-up records only      |

Say only what is true today. COREdi Business has a first version, but it has not been tested on real handwriting and no business uses it yet, so describe it as a pilot. Don't name a customer without their permission, and never say which AI model is used.

The Privacy Policy describes what the apps really do. Update it when an app starts to collect something new, keeps it somewhere else or sends it to another kind of company.
