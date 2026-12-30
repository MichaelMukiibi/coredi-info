import { App, Layout } from './App';
import { Privacy, Terms } from './legal';

/** Every page of the site. The build writes one HTML file for each. */
export const pages = [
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
];

export const pageAt = (path: string) =>
  pages.find((p) => p.path === path.replace(/(\.html|\/)$/, '')) ?? pages[0];
