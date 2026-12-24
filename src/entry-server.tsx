/** Build vaqtida sahifalarni tayyor HTML'ga aylantiradi (scripts/build.mjs chaqiradi). Brauzerga yuborilmaydi. */
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import { emailDraftUrl, locale, telegramDraftUrl } from './data/content';
import { pageUrl } from './lib/locale';
import BlogPage from './pages/BlogPage';
import NotFoundPage from './pages/NotFoundPage';
import PostPage from './pages/PostPage';
import ProjectPage from './pages/ProjectPage';
import { alternates, headTags, pagePath, pages, type Page } from './seo';

export { alternates, emailDraftUrl, headTags, locale, pagePath, pages, pageUrl, telegramDraftUrl };

export function render(page: Page): string {
  const path = pagePath(page);
  const location = locale.basename === '/' ? path : locale.basename + (path === '/' ? '' : path);
  return renderToString(
    <StrictMode>
      <StaticRouter basename={locale.basename} location={location}>
        <App ProjectPage={ProjectPage} BlogPage={BlogPage} PostPage={PostPage} NotFoundPage={NotFoundPage} />
      </StaticRouter>
    </StrictMode>,
  );
}
