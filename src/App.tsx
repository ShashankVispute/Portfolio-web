import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import Navbar      from './components/Navbar';
import Hero        from './components/Hero';
import Skills      from './components/Skills';
import Experience  from './components/Experience';
import Projects    from './components/Projects';
import Achievements from './components/Achievements';
import Contact     from './components/Contact';
import Footer      from './components/Footer';
import DotWaveCanvas from './components/DotWaveCanvas';
import SideDots    from './components/SideDots';
import { useAntiGravity } from './components/antigravity/useAntiGravity';
import './components/antigravity/AntiGravity.css';

function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${e.clientX - 210}px, ${e.clientY - 210}px, 0)`;
      }
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return <div ref={glowRef} className="cursor-glow" />;
}

function ScrollDotWave() {
  const [vh, setVh] = useState(() => (typeof window !== 'undefined' ? window.innerHeight : 800));
  const { scrollY } = useScroll();

  useEffect(() => {
    const onResize = () => setVh(window.innerHeight);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  /* Hidden at the top (dots stay strictly inside Hero rectangle), fades in across whole page on scroll */
  const rawOpacity = useTransform(scrollY, [vh * 0.45, vh * 0.95], [0, 1]);
  const opacity = useSpring(rawOpacity, { stiffness: 200, damping: 30, mass: 0.35 });

  return (
    <motion.div
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 0,
        opacity,
      }}
      aria-hidden="true"
    >
      <DotWaveCanvas />
    </motion.div>
  );
}

export default function App() {
  const agRef = useAntiGravity({
    enabled:   true,
    liftDelay: 1800,
    maxBodies: 80,
  });

  return (
    <>
      <ScrollDotWave />
      <CursorGlow />
      <SideDots />
      <Navbar />

      <main ref={agRef} className="ag-container">
        <Hero />
        <Skills />
        <Experience />
        <Projects />
        <Achievements />
        <Contact />
      </main>

      <Footer />
    </>
  );
}
