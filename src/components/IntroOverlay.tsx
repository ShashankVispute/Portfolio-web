import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import profileImg from '../assets/profile.png';
import './IntroOverlay.css';

interface CursorDef {
  id: string;
  name: string;
  task: string;
  color: string;
  /* Stage 1: orbit around SV badge (relative to center %) */
  orbitX: number;
  orbitY: number;
  /* Stage 2-3: position on wireframe canvas (% of container) */
  targetX: string;
  targetY: string;
}

const CURSORS: CursorDef[] = [
  { id: 'c1', name: 'Shashank', task: 'Hero',      color: '#ef4444', orbitX: -115, orbitY: -45,  targetX: '14%', targetY: '42%' },
  { id: 'c2', name: 'Aarav',    task: 'Portrait',  color: '#eab308', orbitX: 95,   orbitY: -55,  targetX: '56%', targetY: '54%' },
  { id: 'c3', name: 'Priya',    task: 'Layout',    color: '#3b82f6', orbitX: 120,  orbitY: 35,   targetX: '57%', targetY: '82%' },
  { id: 'c4', name: 'Rohan',    task: 'AI Stack',  color: '#ec4899', orbitX: -95,  orbitY: 50,   targetX: '67%', targetY: '60%' },
  { id: 'c5', name: 'Vikram',   task: 'Metrics',   color: '#a855f7', orbitX: -35,  orbitY: -85,  targetX: '37%', targetY: '68%' },
  { id: 'c6', name: 'Ananya',   task: 'Stats',     color: '#f97316', orbitX: 45,   orbitY: 78,   targetX: '84%', targetY: '74%' },
  { id: 'c7', name: 'Dev',      task: 'Deploying', color: '#22c55e', orbitX: -145, orbitY: 5,    targetX: '75%', targetY: '75%' },
  { id: 'c8', name: 'Karan',    task: 'Reviewing', color: '#06b6d4', orbitX: 145,  orbitY: -12,  targetX: '11%', targetY: '74%' },
];

const EXTRA_SWARM = [
  { x: -75, y: -70, color: '#f59e0b' },
  { x: 68,  y: -75, color: '#ec4899' },
  { x: -130, y: 38, color: '#38bdf8' },
  { x: 110, y: 65,  color: '#facc15' },
  { x: 15,  y: 88,  color: '#f43f5e' },
  { x: -20, y: -92, color: '#818cf8' },
  { x: 160, y: 12,  color: '#fb923c' },
  { x: -165, y: -20, color: '#4ade80' },
];

const TICKER_ITEMS = [
  'PYTHON',
  'TYPESCRIPT',
  'NEXT.JS',
  'FASTAPI',
  'LANGCHAIN',
  'REACT.JS',
  'MONGODB',
  'RAG & LLMS',
  'DOCKER',
];

export default function IntroOverlay() {
  const [phase, setPhase] = useState<1 | 2 | 3 | 4>(1);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(2), 900);
    const t2 = setTimeout(() => setPhase(3), 1950);
    const t3 = setTimeout(() => setPhase(4), 3250);
    const t4 = setTimeout(() => setVisible(false), 3850);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, []);

  if (!visible) return null;

  const isWireframe = phase >= 2;
  const isFilled    = phase >= 3;
  const isExiting   = phase === 4;

  return (
    <AnimatePresence>
      <motion.div
        className={`intro-overlay${isExiting ? ' intro-overlay--exit' : ''}`}
        initial={{ opacity: 1 }}
        animate={{ opacity: isExiting ? 0 : 1 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        aria-hidden="true"
      >
        {/* Ambient red glow */}
        <div className="intro-glow" />

        {/* 3D Perspective floor grid (fades in during wireframe/fill) */}
        <motion.div
          className="intro-floor-grid"
          initial={{ opacity: 0 }}
          animate={{ opacity: isWireframe ? 0.55 : 0 }}
          transition={{ duration: 0.7 }}
        />

        {/* Skip button */}
        <button
          type="button"
          className="intro-skip"
          onClick={() => setVisible(false)}
        >
          Skip Intro →
        </button>

        {/* ── STAGE 1: Center SV Badge + Swarm ── */}
        <motion.div
          className="intro-center-swarm"
          animate={{
            opacity: isWireframe ? 0 : 1,
            scale: isWireframe ? 1.45 : 1,
          }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div
            className="intro-sv-badge"
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: [0.4, 1.08, 1], opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            <span>SV</span>
          </motion.div>

          {EXTRA_SWARM.map((dot, idx) => (
            <motion.div
              key={idx}
              className="intro-cursor-arrow"
              style={{ color: dot.color }}
              initial={{ x: dot.x * 1.8, y: dot.y * 1.8, opacity: 0 }}
              animate={{
                x: [dot.x * 1.4, dot.x, dot.x * 0.92],
                y: [dot.y * 1.4, dot.y, dot.y * 1.06],
                opacity: 1,
              }}
              transition={{ duration: 0.85, delay: idx * 0.03, ease: 'easeOut' }}
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M4 2l16 9-7 2-3 8z" />
              </svg>
            </motion.div>
          ))}
        </motion.div>

        {/* ── STAGE 2 & 3: Figma Wireframe -> Full Color Canvas ── */}
        <motion.div
          className="intro-canvas"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{
            opacity: isWireframe ? 1 : 0,
            scale: isWireframe ? 1 : 0.96,
          }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Top Giant PORTFOLIO Wordmark */}
          <div className={`intro-frame intro-frame--title${isFilled ? ' intro-frame--filled' : ''}`}>
            <span className="intro-frame__tag">Title · 1280×220</span>
            <span className="intro-corner intro-corner--tl" />
            <span className="intro-corner intro-corner--tr" />
            <span className="intro-corner intro-corner--bl" />
            <span className="intro-corner intro-corner--br" />

            <div className="intro-wordmark-wrap">
              <span className="intro-wordmark intro-wordmark--outline">PORTFOLIO</span>
              <motion.span
                className="intro-wordmark intro-wordmark--fill"
                initial={{ opacity: 0 }}
                animate={{ opacity: isFilled ? 1 : 0 }}
                transition={{ duration: 0.55 }}
              >
                PORTFOLIO
              </motion.span>
            </div>
          </div>

          {/* 3-Column Wireframe Content */}
          <div className="intro-grid">
            {/* Left Frame: Name + Bio + CTAs */}
            <div className={`intro-frame intro-frame--left${isFilled ? ' intro-frame--filled' : ''}`}>
              <span className="intro-frame__tag">Hero_Bio</span>
              <span className="intro-corner intro-corner--tl" />
              <span className="intro-corner intro-corner--tr" />
              <span className="intro-corner intro-corner--bl" />
              <span className="intro-corner intro-corner--br" />

              <motion.div
                className="intro-left-content"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: isFilled ? 1 : 0.14, y: isFilled ? 0 : 8 }}
                transition={{ duration: 0.55 }}
              >
                <p className="intro-hello">Hello, I&apos;m</p>
                <h1 className="intro-hero-name">
                  SHASHANK<br />VISPUTE<span>.</span>
                </h1>
                <p className="intro-role">AI ENGINEER &amp; FULL STACK BUILDER</p>
                <p className="intro-bio">
                  Building scalable LLM applications, RAG pipelines, and intelligent full-stack ecosystems.
                </p>
                <div className="intro-ctas">
                  <span className="intro-cta intro-cta--primary">View Projects →</span>
                  <span className="intro-cta intro-cta--ghost">Get in Touch</span>
                </div>
              </motion.div>
            </div>

            {/* Center Frame: Portrait */}
            <div className={`intro-frame intro-frame--portrait${isFilled ? ' intro-frame--filled' : ''}`}>
              <span className="intro-frame__tag">Portrait · 420×520</span>
              <span className="intro-corner intro-corner--tl" />
              <span className="intro-corner intro-corner--tr" />
              <span className="intro-corner intro-corner--bl" />
              <span className="intro-corner intro-corner--br" />

              <motion.img
                src={profileImg}
                alt="Shashank Vispute"
                className="intro-portrait-img"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: isFilled ? 1 : 0, scale: isFilled ? 1 : 0.94 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                draggable={false}
              />
            </div>

            {/* Right Frame: Currently + Stats */}
            <div className={`intro-frame intro-frame--right${isFilled ? ' intro-frame--filled' : ''}`}>
              <span className="intro-frame__tag">Metrics_Panel</span>
              <span className="intro-corner intro-corner--tl" />
              <span className="intro-corner intro-corner--tr" />
              <span className="intro-corner intro-corner--bl" />
              <span className="intro-corner intro-corner--br" />

              <motion.div
                className="intro-right-content"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: isFilled ? 1 : 0.14, y: isFilled ? 0 : 8 }}
                transition={{ duration: 0.55, delay: 0.08 }}
              >
                <div className="intro-status-card">
                  <div className="intro-status-top">
                    <span>CURRENTLY</span>
                    <span>NASHIK, INDIA</span>
                  </div>
                  <p className="intro-status-title">
                    Building AI agents, RAG pipelines &amp; scalable web apps
                  </p>
                  <p className="intro-status-sub">
                    2× Smart India Hackathon Winner · B.Tech AI &amp; Data Science
                  </p>
                </div>

                <div className="intro-stats-row">
                  <div className="intro-stat-box">
                    <strong>2×</strong>
                    <span>SIH Winner</span>
                  </div>
                  <div className="intro-stat-box">
                    <strong>15+</strong>
                    <span>Projects</span>
                  </div>
                  <div className="intro-stat-box">
                    <strong>Top 10</strong>
                    <span>National Rank</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Bottom Tech Marquee */}
          <div className="intro-marquee-wrap">
            <div className="intro-marquee-track">
              {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
                <span key={`${item}-${i}`} className="intro-marquee-item">
                  {item}
                  <span className="intro-marquee-star">✦</span>
                </span>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ── Multiplayer Cursors (Swarm in Stage 1 -> Fly to Frames in Stage 2-3) ── */}
        {CURSORS.map((c, idx) => (
          <motion.div
            key={c.id}
            className="intro-mp-cursor"
            style={{ '--cursor-color': c.color } as React.CSSProperties}
            initial={{
              left: '50%',
              top: '50%',
              x: c.orbitX * 1.5,
              y: c.orbitY * 1.5,
              opacity: 0,
            }}
            animate={
              isWireframe
                ? {
                    left: c.targetX,
                    top: c.targetY,
                    x: 0,
                    y: 0,
                    opacity: isFilled ? 0.92 : 1,
                  }
                : {
                    left: '50%',
                    top: '50%',
                    x: [c.orbitX * 1.25, c.orbitX, c.orbitX * 0.94],
                    y: [c.orbitY * 1.25, c.orbitY, c.orbitY * 1.05],
                    opacity: 1,
                  }
            }
            transition={{
              duration: isWireframe ? 0.75 : 0.85,
              delay: isWireframe ? idx * 0.04 : idx * 0.03,
              ease: [0.16, 1, 0.3, 1],
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="intro-mp-arrow">
              <path d="M4 2l16 9-7 2-3 8z" />
            </svg>
            <span className="intro-mp-pill">
              {c.name}
              {isWireframe && <em className="intro-mp-task"> · {c.task}</em>}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </AnimatePresence>
  );
}
