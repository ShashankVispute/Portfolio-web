import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import DotWaveCanvas from './DotWaveCanvas';
import profileImg from '../assets/profile.png';
import './Hero.css';

const PORTFOLIO_LETTERS = ['P', 'O', 'R', 'T', 'F', 'O', 'L', 'I', 'O'];
const FIRST_NAME = 'SHASHANK'.split('');
const LAST_NAME  = 'VISPUTE.'.split('');

const TICKER_ITEMS = [
  'PYTHON',
  'TYPESCRIPT',
  'NEXT.JS',
  'FASTAPI',
  'LANGCHAIN',
  'LANGGRAPH',
  'REACT.JS',
  'MONGODB',
  'RAG & LLMS',
  'DOCKER',
];

interface ArrowDef {
  id: string;
  name?: string;
  task?: string;
  color: string;
  angle: number;
  radius: number;
  targetX: string;
  targetY: string;
}

const ARROWS: ArrowDef[] = [
  { id: 'a1',  name: 'UI_Engine',   task: 'Rendering', color: '#ef4444', angle: 0,   radius: 115, targetX: '15%', targetY: '42%' },
  { id: 'a2',  name: 'Vision_Node', task: 'Matting',   color: '#facc15', angle: 45,  radius: 130, targetX: '54%', targetY: '54%' },
  { id: 'a3',  name: 'Layout_Grid', task: 'Aligning',  color: '#3b82f6', angle: 90,  radius: 110, targetX: '56%', targetY: '82%' },
  { id: 'a4',  name: 'RAG_Core',    task: 'Indexing',  color: '#ec4899', angle: 135, radius: 135, targetX: '68%', targetY: '60%' },
  { id: 'a5',  name: 'API_Router',  task: 'Routing',   color: '#a855f7', angle: 180, radius: 120, targetX: '37%', targetY: '66%' },
  { id: 'a6',  name: 'Telemetry',   task: 'Syncing',   color: '#f97316', angle: 225, radius: 128, targetX: '83%', targetY: '75%' },
  { id: 'a7',  name: 'CI_Pipeline', task: 'Deploying', color: '#4ade80', angle: 270, radius: 112, targetX: '74%', targetY: '77%' },
  { id: 'a8',  name: 'DOM_Hydrate', task: 'Mounting',  color: '#38bdf8', angle: 315, radius: 132, targetX: '12%', targetY: '75%' },
  { id: 'a9',  color: '#fb7185', angle: 22,  radius: 165, targetX: '28%', targetY: '26%' },
  { id: 'a10', color: '#fde047', angle: 68,  radius: 175, targetX: '44%', targetY: '36%' },
  { id: 'a11', color: '#818cf8', angle: 112, radius: 160, targetX: '62%', targetY: '32%' },
  { id: 'a12', color: '#22d3ee', angle: 158, radius: 170, targetX: '48%', targetY: '62%' },
  { id: 'a13', color: '#f43f5e', angle: 202, radius: 162, targetX: '22%', targetY: '56%' },
  { id: 'a14', color: '#a3e635', angle: 248, radius: 178, targetX: '78%', targetY: '48%' },
  { id: 'a15', color: '#fb923c', angle: 292, radius: 168, targetX: '32%', targetY: '78%' },
  { id: 'a16', color: '#c084fc', angle: 338, radius: 172, targetX: '60%', targetY: '48%' },
];

export default function Hero() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<1 | 2 | 3 | 4>(1);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 900 : false
  );
  const [isAboutActive, setIsAboutActive] = useState(false);

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 900);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(2), 1150);
    const t2 = setTimeout(() => setPhase(3), 2350);
    const t3 = setTimeout(() => setPhase(4), 3850);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end end'],
  });

  const smooth = useSpring(scrollYProgress, { stiffness: 200, damping: 30, mass: 0.35, restDelta: 0.0005 });

  useMotionValueEvent(smooth, 'change', (v) => {
    setIsAboutActive(v >= 0.45);
  });

  /* Hero -> About scroll transforms (portrait stays constant in center) */
  const heroLayerOpacity = useTransform(smooth, [0.05, 0.42], [1, 0]);
  const heroTitleY       = useTransform(smooth, [0.05, 0.45], [0, -50]);
  const heroLeftX        = useTransform(smooth, [0.05, 0.42], [0, -40]);
  const heroRightX       = useTransform(smooth, [0.05, 0.42], [0, 40]);
  const marqueeOpacity   = useTransform(smooth, [0.02, 0.3], [1, 0]);
  const marqueeY         = useTransform(smooth, [0.02, 0.3], [0, 24]);

  /* Portrait card frame softly fades in around the constant portrait */
  const cardFrameOpacity = useTransform(smooth, [0.25, 0.62], [0, 1]);
  const portraitScale    = useTransform(smooth, [0.1, 0.65], [1, 0.96]);

  /* About Left & Right columns fade/slide in cleanly around the constant portrait */
  const aboutLeftOpacity  = useTransform(smooth, [0.46, 0.78], [0, 1]);
  const aboutLeftX        = useTransform(smooth, [0.46, 0.78], [-38, 0]);
  const aboutRightOpacity = useTransform(smooth, [0.5, 0.82], [0, 1]);
  const aboutRightX       = useTransform(smooth, [0.5, 0.82], [38, 0]);

  const showWireframe = phase === 2 || phase === 3;
  const showContent   = phase >= 2;
  const showPortrait  = phase >= 3;
  const showArrows    = phase >= 1 && phase <= 3;

  return (
    <div ref={stageRef} className={`hero-stage${isMobile ? ' hero-stage--mobile' : ''}`}>
      {/* Anchors for Navbar & SideDots */}
      <section id="hero" className="hero-anchor hero-anchor--top" aria-label="Hero" />
      {!isMobile && <section id="about" className="hero-anchor hero-anchor--about" aria-label="About" />}

      <div className="hero-landing">
        {/* Subtle radial maroon glow & 3D perspective floor grid */}
        <div className="hero-landing__glow" aria-hidden="true" />
        <div className="hero-landing__floor-grid" aria-hidden="true" />

        {/* Dot wave animation below the portrait */}
        <motion.div
          className="hero-landing__dots-below"
          initial={{ opacity: 0 }}
          animate={{ opacity: showPortrait ? 0.55 : 0 }}
          transition={{ duration: 0.9 }}
          aria-hidden="true"
        >
          <DotWaveCanvas contained opacity={1} />
        </motion.div>

        {/* Skip intro button while intro is playing */}
        {phase < 4 && (
          <button
            type="button"
            className="hero-landing__skip"
            onClick={() => setPhase(4)}
          >
            Skip Intro →
          </button>
        )}

        {/* ── PHASE 1: SRV Badge ── */}
        {phase < 4 && (
          <motion.div
            className="hero-srv-stage"
            initial={{ opacity: 1 }}
            animate={{
              opacity: phase === 1 ? 1 : 0,
              scale: phase === 1 ? 1 : 1.7,
              filter: phase === 1 ? 'blur(0px)' : 'blur(12px)',
            }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
          >
            <motion.div
              className="hero-srv-badge"
              initial={{ scale: 0.5, opacity: 0, filter: 'blur(8px)' }}
              animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            >
              <span>SRV</span>
            </motion.div>
          </motion.div>
        )}

        {/* ── Flying Arrows ── */}
        {showArrows && (
          <motion.div
            className="hero-arrows-layer"
            animate={{
              opacity: phase === 3 ? 0 : 1,
              scale: phase === 3 ? 0.96 : 1,
            }}
            transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
          >
            {ARROWS.map((a, idx) => {
              const rad = (a.angle * Math.PI) / 180;
              const ox = Math.cos(rad) * a.radius;
              const oy = Math.sin(rad) * a.radius;
              const rotDeg = a.angle + 90;

              return (
                <motion.div
                  key={a.id}
                  className="hero-arrow-item"
                  style={{ '--arrow-color': a.color } as React.CSSProperties}
                  initial={{
                    left: '50%',
                    top: '50%',
                    x: ox * 1.35,
                    y: oy * 1.35,
                    rotate: rotDeg,
                    opacity: 0,
                  }}
                  animate={
                    phase === 1
                      ? {
                          left: '50%',
                          top: '50%',
                          x: [ox, ox * 1.05, ox * 0.96],
                          y: [oy, oy * 0.96, oy * 1.05],
                          rotate: [rotDeg, rotDeg + 28],
                          opacity: 1,
                        }
                      : {
                          left: a.targetX,
                          top: a.targetY,
                          x: 0,
                          y: 0,
                          rotate: 0,
                          opacity: 0.92,
                        }
                  }
                  transition={{
                    duration: phase === 1 ? 1.05 : 1.25,
                    delay: idx * 0.028,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="hero-arrow-svg">
                    <path d="M4 2l16 9-7 2-3 8z" />
                  </svg>
                  {phase >= 2 && a.name && (
                    <span className="hero-arrow-pill">
                      {a.name}
                      {a.task && <em> · {a.task}</em>}
                    </span>
                  )}
                </motion.div>
              );
            })}
          </motion.div>
        )}

        {/* ── MAIN UNIFIED STAGE ── */}
        <motion.div
          className="hero-landing__inner container"
          initial={{ opacity: 0, scale: 0.96, filter: 'blur(8px)' }}
          animate={{
            opacity: showContent ? 1 : 0,
            scale: showContent ? 1 : 0.96,
            filter: showContent ? 'blur(0px)' : 'blur(8px)',
          }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Giant PORTFOLIO wordmark (fades out smoothly on scroll into About) */}
          <motion.div
            className={`hero-landing__wordmark-wrap hero-wf${showWireframe ? ' hero-wf--active' : ''}`}
            style={{ y: isMobile ? 0 : heroTitleY, opacity: isMobile ? 1 : heroLayerOpacity }}
          >
            <span className="hero-wf__tag">Title · 1280×220</span>
            <span className="hero-wf__c hero-wf__c--tl" />
            <span className="hero-wf__c hero-wf__c--tr" />
            <span className="hero-wf__c hero-wf__c--bl" />
            <span className="hero-wf__c hero-wf__c--br" />

            <div className="hero-landing__wordmark-letters">
              {PORTFOLIO_LETTERS.map((ch, i) => (
                <span key={i} className="hero-letter-slot">
                  <span className="hero-letter hero-letter--outline" aria-hidden="true">
                    {ch}
                  </span>
                  <motion.span
                    className="hero-letter hero-letter--fill"
                    initial={{ opacity: 0, scale: 1.32, y: -8, filter: 'blur(6px)' }}
                    animate={
                      showContent
                        ? {
                            opacity: 1,
                            scale: 1,
                            y: 0,
                            filter: phase === 2 ? 'blur(1.5px)' : 'blur(0px)',
                          }
                        : { opacity: 0, scale: 1.32, y: -8, filter: 'blur(6px)' }
                    }
                    transition={{
                      duration: 0.72,
                      delay: showContent ? i * 0.065 : 0,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    {ch}
                    {phase >= 3 && (
                      <span
                        className="hero-letter--sheen"
                        style={{ '--letter-idx': i } as React.CSSProperties}
                        aria-hidden="true"
                      >
                        {ch}
                      </span>
                    )}
                  </motion.span>
                </span>
              ))}
            </div>
          </motion.div>

          {/* 3-Column Content Area */}
          <div className="hero-landing__grid">
            {/* LEFT SLOT: Hero Bio fades out -> About Headline fades in */}
            <div className="hero-slot hero-slot--left">
              <motion.div
                className={`hero-landing__left hero-wf${showWireframe ? ' hero-wf--active' : ''}`}
                style={{
                  opacity: isMobile ? 1 : heroLayerOpacity,
                  x: isMobile ? 0 : heroLeftX,
                  pointerEvents: isAboutActive && !isMobile ? 'none' : 'auto',
                }}
              >
                <span className="hero-wf__tag">Hero_Bio</span>
                <span className="hero-wf__c hero-wf__c--tl" />
                <span className="hero-wf__c hero-wf__c--tr" />
                <span className="hero-wf__c hero-wf__c--bl" />
                <span className="hero-wf__c hero-wf__c--br" />

                <motion.p
                  className="hero-landing__hello"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: showContent ? 1 : 0, y: showContent ? 0 : 8 }}
                  transition={{ duration: 0.45, delay: 0.1 }}
                >
                  Hello, I&apos;m
                </motion.p>

                <h1 className="hero-landing__name" aria-label="Shashank Vispute.">
                  <span className="hero-name-line">
                    {FIRST_NAME.map((ch, i) => (
                      <motion.span
                        key={`f-${i}`}
                        className="hero-name-char"
                        initial={{ opacity: 0, scale: 1.3, y: 4, filter: 'blur(4px)' }}
                        animate={
                          showContent
                            ? { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }
                            : { opacity: 0, scale: 1.3, y: 4, filter: 'blur(4px)' }
                        }
                        transition={{
                          duration: 0.52,
                          delay: showContent ? 0.14 + i * 0.04 : 0,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        {ch}
                      </motion.span>
                    ))}
                  </span>
                  <span className="hero-name-line">
                    {LAST_NAME.map((ch, i) => (
                      <motion.span
                        key={`l-${i}`}
                        className={`hero-name-char${ch === '.' ? ' hero-name-char--dot' : ''}`}
                        initial={{ opacity: 0, scale: 1.3, y: 4, filter: 'blur(4px)' }}
                        animate={
                          showContent
                            ? { opacity: 1, scale: 1, y: 0, filter: 'blur(0px)' }
                            : { opacity: 0, scale: 1.3, y: 4, filter: 'blur(4px)' }
                        }
                        transition={{
                          duration: 0.52,
                          delay: showContent ? 0.46 + i * 0.04 : 0,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                      >
                        {ch}
                      </motion.span>
                    ))}
                  </span>
                </h1>

                <motion.p
                  className="hero-landing__role"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: showPortrait ? 1 : 0 }}
                  transition={{ duration: 0.45 }}
                >
                  AI ENGINEER &amp; FULL STACK BUILDER
                </motion.p>

                <motion.p
                  className="hero-landing__bio"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: showPortrait ? 1 : 0, y: showPortrait ? 0 : 8 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                >
                  Building scalable LLM applications, RAG pipelines, and intelligent full-stack
                  ecosystems.
                </motion.p>

                <motion.div
                  className="hero-landing__ctas"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: showPortrait ? 1 : 0, y: showPortrait ? 0 : 8 }}
                  transition={{ duration: 0.5, delay: 0.18 }}
                >
                  <a href="#projects" className="hero-landing__btn hero-landing__btn--primary">
                    View Projects →
                  </a>
                  <a href="#contact" className="hero-landing__btn hero-landing__btn--ghost">
                    Get in Touch
                  </a>
                </motion.div>
              </motion.div>

              {/* About Left Column (Desktop scroll overlay) */}
              {!isMobile && (
                <motion.div
                  className="hero-about-left"
                  style={{
                    opacity: aboutLeftOpacity,
                    x: aboutLeftX,
                    pointerEvents: isAboutActive ? 'auto' : 'none',
                  }}
                >
                  <h2 className="hero-about__headline">
                    Practical software,{' '}
                    <span className="hero-about__headline--em">built end to end.</span>
                  </h2>
                </motion.div>
              )}
            </div>

            {/* CENTER SLOT: Constant Portrait (never moves off-screen) */}
            <motion.div
              className={`hero-landing__center hero-wf${showWireframe ? ' hero-wf--active' : ''}`}
              style={{ scale: isMobile ? 1 : portraitScale }}
            >
              <span className="hero-wf__tag">Portrait · 420×520</span>
              <span className="hero-wf__c hero-wf__c--tl" />
              <span className="hero-wf__c hero-wf__c--tr" />
              <span className="hero-wf__c hero-wf__c--bl" />
              <span className="hero-wf__c hero-wf__c--br" />

              {/* Maroon portrait card backdrop that fades in gently on scroll */}
              <motion.div
                className="hero-landing__about-card-bg"
                style={{ opacity: isMobile ? 0 : cardFrameOpacity }}
                aria-hidden="true"
              />

              <div className="hero-landing__photo-glow" aria-hidden="true" />
              <motion.img
                src={profileImg}
                alt="Shashank Vispute"
                className="hero-landing__photo"
                initial={{ opacity: 0, scale: 0.95, y: 20, filter: 'blur(14px)' }}
                animate={
                  showPortrait
                    ? {
                        opacity: 1,
                        scale: 1,
                        y: 0,
                        filter: phase === 3 ? 'blur(2px)' : 'blur(0px)',
                      }
                    : { opacity: 0, scale: 0.95, y: 20, filter: 'blur(14px)' }
                }
                transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
                draggable={false}
              />
            </motion.div>

            {/* RIGHT SLOT: Hero Metrics fade out -> About Details fade in */}
            <div className="hero-slot hero-slot--right">
              <motion.div
                className={`hero-landing__right hero-wf${showWireframe ? ' hero-wf--active' : ''}`}
                style={{
                  opacity: isMobile ? 1 : heroLayerOpacity,
                  x: isMobile ? 0 : heroRightX,
                  pointerEvents: isAboutActive && !isMobile ? 'none' : 'auto',
                }}
              >
                <span className="hero-wf__tag">Metrics_Panel</span>
                <span className="hero-wf__c hero-wf__c--tl" />
                <span className="hero-wf__c hero-wf__c--tr" />
                <span className="hero-wf__c hero-wf__c--bl" />
                <span className="hero-wf__c hero-wf__c--br" />

                <motion.div
                  className="hero-landing__status-card"
                  initial={{ opacity: 0, y: 10, filter: 'blur(6px)' }}
                  animate={{
                    opacity: showPortrait ? 1 : 0.25,
                    y: showPortrait ? 0 : 6,
                    filter: phase >= 4 ? 'blur(0px)' : 'blur(2px)',
                  }}
                  transition={{ duration: 0.6 }}
                >
                  <div className="hero-landing__status-top">
                    <span>CURRENTLY</span>
                    <span>NASHIK, INDIA</span>
                  </div>
                  <p className="hero-landing__status-title">
                    Building AI agents, RAG pipelines &amp; scalable web apps
                  </p>
                  <p className="hero-landing__status-sub">
                    2× Smart India Hackathon Winner · B.Tech AI &amp; Data Science
                  </p>
                </motion.div>

                <motion.div
                  className="hero-landing__stats-row"
                  initial={{ opacity: 0, y: 10, filter: 'blur(6px)' }}
                  animate={{
                    opacity: showPortrait ? 1 : 0.25,
                    y: showPortrait ? 0 : 6,
                    filter: phase >= 4 ? 'blur(0px)' : 'blur(2px)',
                  }}
                  transition={{ duration: 0.6, delay: 0.12 }}
                >
                  <div className="hero-landing__stat-box">
                    <strong>2×</strong>
                    <span>SIH Winner</span>
                  </div>
                  <div className="hero-landing__stat-box">
                    <strong>15+</strong>
                    <span>Projects</span>
                  </div>
                  <div className="hero-landing__stat-box">
                    <strong>Top 10</strong>
                    <span>National Rank</span>
                  </div>
                </motion.div>
              </motion.div>

              {/* About Right Column (Desktop scroll overlay) */}
              {!isMobile && (
                <motion.div
                  className="hero-about-right"
                  style={{
                    opacity: aboutRightOpacity,
                    x: aboutRightX,
                    pointerEvents: isAboutActive ? 'auto' : 'none',
                  }}
                >
                  <p className="hero-about__right-title">
                    Plus AI that actually learns.
                  </p>
                  <p className="hero-about__desc">
                    Building production-grade AI applications, LLM-powered solutions, and
                    active open-source contributions. Focused on clean, scalable code and
                    training efficient models.
                  </p>
                  <p className="hero-about__availability">
                    AVAILABLE FROM DEC 2026 (REMOTE) · JAN 2027 (ON-SITE)
                  </p>
                  <div className="hero-about__cta-row">
                    <a href="#projects" className="link-arrow">View my work ↓</a>
                    <a
                      href="https://drive.google.com/file/d/1GUgGFqJ_INqqkEuUXCz4zTGD_SSoWOS7/view?usp=sharing"
                      className="link-arrow"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Preview resume ↗
                    </a>
                  </div>
                </motion.div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Bottom Tech Marquee (fades out gently on scroll into About) */}
        <motion.div
          className="hero-landing__marquee"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: showContent ? 1 : 0, y: showContent ? 0 : 16 }}
          style={{ opacity: isMobile ? 1 : marqueeOpacity, y: isMobile ? 0 : marqueeY }}
          transition={{ duration: 0.65 }}
        >
          <div className="hero-landing__marquee-track">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
              <span key={`${item}-${i}`} className="hero-landing__marquee-item">
                {item}
                <span className="hero-landing__marquee-star">✦</span>
              </span>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Mobile About fallback */}
      {isMobile && (
        <section id="about" className="hero-about-mobile section">
          <div className="container hero-about-mobile__inner">
            <h2 className="hero-about__headline">
              Practical software, <span className="hero-about__headline--em">built end to end.</span>
            </h2>
            <p className="hero-about__right-title">Plus AI that actually learns.</p>
            <p className="hero-about__desc">
              Building production-grade AI applications, LLM-powered solutions, and active
              open-source contributions. Focused on clean, scalable code and training efficient models.
            </p>
            <p className="hero-about__availability">
              AVAILABLE FROM DEC 2026 (REMOTE) · JAN 2027 (ON-SITE)
            </p>
            <div className="hero-about__cta-row">
              <a href="#projects" className="link-arrow">View my work ↓</a>
              <a
                href="https://drive.google.com/file/d/1GUgGFqJ_INqqkEuUXCz4zTGD_SSoWOS7/view?usp=sharing"
                className="link-arrow"
                target="_blank"
                rel="noopener noreferrer"
              >
                Preview resume ↗
              </a>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
