import { MotionConfig } from 'framer-motion';
import { lazy, Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { ScrollManager } from './components/layout/ScrollManager';
import { ScrollProgress } from './components/layout/ScrollProgress';
import { SkipLink } from './components/layout/SkipLink';
import { ThemeProvider } from './hooks/useTheme';
import { HomePage } from './pages/HomePage';

// Loyiha va "topilmadi" sahifalari alohida bo'lak sifatida kerak bo'lganda yuklanadi
const ProjectPage = lazy(() => import('./pages/ProjectPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));

export default function App() {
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
                <Route path="/loyiha/:slug" element={<ProjectPage />} />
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
