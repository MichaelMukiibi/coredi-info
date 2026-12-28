# COREdi landing page

The public page that explains what COREdi does: COREdi Education, which works today, and COREdi Business, which is at the early pilot stage. The Education app itself lives in [coredi-app](https://github.com/MichaelMukiibi/coredi-app).

It uses React, Vite and TypeScript, and Cloudflare Workers serves the built files. There is no Worker script, database or secret. The build writes the full text into the HTML, so search engines and slow phones get it without waiting for JavaScript.

## Before launch

- **Set the contact for business enquiries** in `src/site.ts`. Until then the page shows a dashed box that says "Contact goes here".
- Confirm the name "COREdi Business".

## Run it

Needs Node.js 22 or newer and pnpm 11.

```bash
pnpm install --frozen-lockfile
pnpm dev          # edit with live reload
pnpm build        # check types and write dist/
pnpm worker:dev   # serve dist/ the way Cloudflare does
```

## Deploy it

From your computer: `pnpm build`, then `pnpm worker:deploy`.

To deploy on every push, connect this repository to a Worker named `coredi-info` in the Cloudflare dashboard, with build command `pnpm build` and deploy command `npx wrangler deploy`. Add your own domain in the Worker's settings.

## Change it

| What                                  | Where                                                                             |
| ------------------------------------- | --------------------------------------------------------------------------------- |
| Link to the app, business contact     | `src/site.ts`                                                                     |
| All wording                           | `src/App.tsx`                                                                     |
| The harvest book and its questions    | `src/RecordBook.tsx`. The answers are typed by hand from the rows, so change both |
| Colours, fonts and layout             | `src/style.css`                                                                   |
| Title and link preview text           | `index.html`                                                                      |
| Product screens, which show demo data | `public/img/`                                                                     |

Say only what is true today: Business is not built yet, so describe it as a pilot, and don't name a customer without their permission.
