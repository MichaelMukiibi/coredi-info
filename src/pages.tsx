import type { ReactNode } from 'react';
import { App, Layout, NotFound } from './App';
import { Privacy, Terms } from './legal';

interface Page {
  path: string;
  file: string;
  /** Without these two, the page keeps the ones in index.html. */
  title?: string;
  description?: string;
  view: ReactNode;
}

/** Cloudflare sends this one, with status 404, for any address that has no page. */
const notFound: Page = {
  path: '/404',
  file: '404.html',
  title: 'Page not found | COREdi',
  description: 'There is no page at this address.',
  view: (
    <Layout>
      <NotFound />
    </Layout>
  ),
};

/** Every page of the site. The build writes one HTML file for each. */
export const pages: Page[] = [
  { path: '/', file: 'index.html', view: <App /> },
  {
    path: '/privacy',
    file: 'privacy.html',
    title: 'Privacy Policy | COREdi',
    description: 'What personal data COREdi handles, why, and what you can ask us to do with it.',
    view: (
      <Layout>
        <Privacy />
      </Layout>
    ),
  },
  {
    path: '/terms',
    file: 'terms.html',
    title: 'Terms of Use | COREdi',
    description: 'The terms for using the COREdi website, COREdi Education and COREdi Business.',
    view: (
      <Layout>
        <Terms />
      </Layout>
    ),
  },
  notFound,
];

export const pageAt = (path: string) => {
  const plain = path.replace(/(\.html|\/)$/, '') || '/';
  return pages.find((p) => p.path === plain) ?? notFound;
};
