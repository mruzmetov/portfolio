import { lazy, StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { currentYear, locale } from './data/content';
import './index.css';

const loadProjectPage = () => import('./pages/ProjectPage');
const loadBlogPage = () => import('./pages/BlogPage');
const loadPostPage = () => import('./pages/PostPage');
const loadNotFoundPage = () => import('./pages/NotFoundPage');

const root = document.getElementById('root')!;
/** Build vaqtida tayyorlangan sahifa turi (scripts/build.mjs). Dev rejimida bo'sh. */
const page = root.dataset.page;

// Ichki sahifa to'g'ridan-to'g'ri ochilgan bo'lsa, kodi tayyor HTML'ga ulanishdan oldin yuklanadi
const ProjectPage = page === 'project' ? (await loadProjectPage()).default : lazy(loadProjectPage);
const BlogPage = page === 'blog' ? (await loadBlogPage()).default : lazy(loadBlogPage);
const PostPage = page === 'post' ? (await loadPostPage()).default : lazy(loadPostPage);
const NotFoundPage = page === 'not-found' ? (await loadNotFoundPage()).default : lazy(loadNotFoundPage);

const app = (
  <StrictMode>
    <BrowserRouter basename={locale.basename}>
      <App ProjectPage={ProjectPage} BlogPage={BlogPage} PostPage={PostPage} NotFoundPage={NotFoundPage} />
    </BrowserRouter>
  </StrictMode>
);

// Tayyor HTML'ga ulanamiz. Yangi yil kirib, sayt hali qayta yig'ilmagan bo'lsa (yil va tajriba o'zgargan) — noldan chizamiz
const fresh = root.dataset.year === String(currentYear);
if (page && page !== 'not-found' && fresh) hydrateRoot(root, app);
else createRoot(root).render(app);
