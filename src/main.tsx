import { lazy, StrictMode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import { currentYear, locale } from './data/content';
import './index.css';
import { loadPostBody } from './lib/postBody';

const loadProjectPage = () => import('./pages/ProjectPage');
const loadBlogPage = () => import('./pages/BlogPage');
const loadPostPage = () => import('./pages/PostPage');
const loadNotFoundPage = () => import('./pages/NotFoundPage');

// Sayt yangilanganda eski bo'laklar serverdan o'chadi: ochiq turgan sahifa oq bo'lib qolmasin, yangisini yuklasin.
// 10 soniyada bir martadan ko'p emas: internet uzilganda sahifa qayta-qayta yuklanaverib qolmaydi
window.addEventListener('vite:preloadError', () => {
  const key = 'mr-reload';
  if (Date.now() - Number(window.sessionStorage.getItem(key)) < 10_000) return;
  window.sessionStorage.setItem(key, String(Date.now()));
  window.location.reload();
});

const root = document.getElementById('root')!;
/** Build vaqtida tayyorlangan sahifa turi va maqola nomi (scripts/build.mjs). Dev rejimida bo'sh. */
const { page, slug } = root.dataset;

// Ichki sahifa to'g'ridan-to'g'ri ochilgan bo'lsa, kodi tayyor HTML'ga ulanishdan oldin yuklanadi
const ProjectPage = page === 'project' ? (await loadProjectPage()).default : lazy(loadProjectPage);
const BlogPage = page === 'blog' ? (await loadBlogPage()).default : lazy(loadBlogPage);
const PostPage = slug ? (await Promise.all([loadPostPage(), loadPostBody(slug)]))[0].default : lazy(loadPostPage);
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
