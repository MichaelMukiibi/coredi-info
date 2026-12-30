import { StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import '@fontsource-variable/inter';
import '@fontsource-variable/schibsted-grotesk';
import '@fontsource/kalam/400.css';
import './style.css';
import { pageAt } from './pages';

const root = document.getElementById('root')!;
const app = <StrictMode>{pageAt(location.pathname).view}</StrictMode>;
// The built page already holds the HTML. In development the root is empty.
if (root.firstElementChild) hydrateRoot(root, app);
else createRoot(root).render(app);
