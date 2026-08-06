import { useEffect, useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Achievements from './components/Achievements';
import Contact from './components/Contact';
import Footer from './components/Footer';
import DotWaveCanvas from './components/DotWaveCanvas';
import { useAntiGravity } from './components/antigravity/useAntiGravity';
import './components/antigravity/AntiGravity.css';

function CursorGlow() {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (glowRef.current) {
        glowRef.current.style.left = `${e.clientX}px`;
        glowRef.current.style.top = `${e.clientY}px`;
      }
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  return <div ref={glowRef} className="cursor-glow" />;
}

export default function App() {
  const agRef = useAntiGravity({
    enabled: true,
    liftDelay: 1800,
    maxBodies: 80,
  });

  return (
    <>
      {/* 3D Dot Matrix Wave background active across the entire website */}
      <DotWaveCanvas />
      <CursorGlow />
      <Navbar />
      <main ref={agRef} className="ag-container">
        <Hero />
        <About />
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
