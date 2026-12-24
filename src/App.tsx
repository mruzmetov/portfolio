import { MotionConfig } from 'framer-motion';
import { Suspense, type ComponentType } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { ScrollManager } from './components/layout/ScrollManager';
import { ScrollProgress } from './components/layout/ScrollProgress';
import { SkipLink } from './components/layout/SkipLink';
import { BLOG_PATH, postPath, projectPath } from './data/content';
import { useMarkLoaded } from './hooks/useReveal';
import { ThemeProvider } from './hooks/useTheme';
import { HomePage } from './pages/HomePage';

type AppProps = {
  /** Brauzerda — alohida bo'lak (lazy), serverda va shu sahifaning o'zi ochilganda — tayyor komponent */
  ProjectPage: ComponentType;
  BlogPage: ComponentType;
  PostPage: ComponentType;
  NotFoundPage: ComponentType;
};

export default function App({ ProjectPage, BlogPage, PostPage, NotFoundPage }: AppProps) {
  useMarkLoaded();
  return (
    <ThemeProvider>
      {/* reducedMotion="user": prefers-reduced-motion yoqilganda transform animatsiyalar o'chadi, fade qoladi */}
      <MotionConfig reducedMotion="user">
        <ScrollManager />
        <ScrollProgress />
        <div className="relative flex min-h-svh flex-col overflow-x-clip">
          <SkipLink />
          <Header />
          <main id="main" tabIndex={-1} data-focus-target className="flex-1">
            <Suspense fallback={<div className="min-h-svh" />}>
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path={projectPath(':slug')} element={<ProjectPage />} />
                <Route path={BLOG_PATH} element={<BlogPage />} />
                <Route path={postPath(':slug')} element={<PostPage />} />
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
            </Suspense>
          </main>
          <Footer />
        </div>
      </MotionConfig>
    </ThemeProvider>
  );
}
