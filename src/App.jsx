import { lazy, Suspense, useEffect } from 'react';

// Three.js is large, so the 3D scene loads after the page content
const Scene3D = lazy(() => import('./components/Scene3D'));
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import CodeCube from './components/CodeCube';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  useEffect(() => {
    // Scroll progress bar
    const bar = document.getElementById('scroll-bar');
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // Reveal elements as they scroll in (3D flip-up)
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));

    // Links like /#projects: jump to the section once React has rendered it
    if (window.location.hash) {
      const target = document.getElementById(window.location.hash.slice(1));
      if (target) requestAnimationFrame(() => target.scrollIntoView());
    }

    return () => { window.removeEventListener('scroll', onScroll); io.disconnect(); };
  }, []);

  return (
    <>
      <Suspense fallback={null}><Scene3D /></Suspense>
      <div className="bg-glow" aria-hidden="true" />
      <div id="scroll-bar" className="scroll-bar" />
      <Header />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <CodeCube />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
