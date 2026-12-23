/** Build vaqtida sahifalarni tayyor HTML'ga aylantiradi (scripts/build.mjs chaqiradi). Brauzerga yuborilmaydi. */
import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import App from './App';
import { emailDraftUrl, locale, telegramDraftUrl } from './data/content';
import { otherLanguagePath, pageUrl } from './lib/locale';
import NotFoundPage from './pages/NotFoundPage';
import ProjectPage from './pages/ProjectPage';
import { headTags, pagePath, pages, type Page } from './seo';

export { emailDraftUrl, headTags, locale, otherLanguagePath, pagePath, pages, pageUrl, telegramDraftUrl };

export function render(page: Page): string {
  const path = pagePath(page);
  const location = locale.basename === '/' ? path : locale.basename + (path === '/' ? '' : path);
  return renderToString(
    <StrictMode>
      <StaticRouter basename={locale.basename} location={location}>
        <App ProjectPage={ProjectPage} NotFoundPage={NotFoundPage} />
      </StaticRouter>
    </StrictMode>,
  );
}
