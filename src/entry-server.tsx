/** Build vaqtida sahifalarni tayyor HTML'ga aylantiradi (scripts/build.mjs chaqiradi). Brauzerga yuborilmaydi. */
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import { emailDraftUrl, locale, posts, telegramDraftUrl } from './data/content';
import { pageUrl } from './lib/locale';
import { loadPostBody } from './lib/postBody';
import BlogPage from './pages/BlogPage';
import NotFoundPage from './pages/NotFoundPage';
import PostPage from './pages/PostPage';
import ProjectPage from './pages/ProjectPage';
import { alternates, headTags, pageDate, pagePath, pages, type Page } from './seo';

export { alternates, emailDraftUrl, headTags, locale, pageDate, pagePath, pages, pageUrl, posts, telegramDraftUrl };

export async function render(page: Page): Promise<string> {
  // Matn oldindan yuklab qo'yiladi: renderToString kutib turmaydi
  if (page.kind === 'post') await loadPostBody(page.slug);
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
