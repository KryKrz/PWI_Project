import { Suspense, lazy } from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { Footer } from './components/Footer';
import { LazySection } from './components/LazySection';

// Lazy load components below the fold
const Menu = lazy(() => import('./components/Menu').then(m => ({ default: m.Menu })));
const About = lazy(() => import('./components/About').then(m => ({ default: m.About })));
const Gallery = lazy(() => import('./components/Gallery').then(m => ({ default: m.Gallery })));
const Reservation = lazy(() => import('./components/Reservation').then(m => ({ default: m.Reservation })));

export default function App() {
  return (
    <div className="sw-page">
      <header>
        <Navigation />
      </header>
      <main>
        <Hero />
        <LazySection fallback={<div aria-hidden="true" className="sw-section-mid min-h-[80vh]" />}>
          <Menu />
        </LazySection>
        <LazySection fallback={<div aria-hidden="true" className="sw-section-light min-h-[90vh]" />}>
          <About />
        </LazySection>
        <LazySection fallback={<div aria-hidden="true" className="sw-section-dark min-h-[82vh]" />}>
          <Gallery />
        </LazySection>
        <LazySection fallback={<div aria-hidden="true" className="sw-section-dark min-h-[68vh]" />}>
          <Reservation />
        </LazySection>
      </main>
      <Footer />
    </div>
  );
}