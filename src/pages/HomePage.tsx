import { About } from '../components/sections/About';
import { Blog } from '../components/sections/Blog';
import { Contact } from '../components/sections/Contact';
import { Experience } from '../components/sections/Experience';
import { Faq } from '../components/sections/Faq';
import { Hero } from '../components/sections/hero/Hero';
import { Projects } from '../components/sections/Projects';
import { Services } from '../components/sections/Services';
import { Skills } from '../components/sections/Skills';
import { seo } from '../data/content';
import { useDocumentMeta } from '../hooks/useDocumentMeta';

/**
 * Bosh sahifa (DOM = vizual tartib): bosh, loyihalar, xizmatlar, men-haqimda (+ hozir), konikmalar,
 * tajriba (+ jarayon), blog, savol-javob, aloqa. Header va Footer — App.tsx da.
 */
export function HomePage() {
  useDocumentMeta(seo.title, seo.description, '/');
  return (
    <>
      <Hero />
      <Projects />
      <Services />
      <About />
      <Skills />
      <Experience />
      <Blog />
      <Faq />
      <Contact />
    </>
  );
}
