import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import DotWaveCanvas from './DotWaveCanvas';
import profileImg from '../assets/profile.png';
import './Hero.css';

export default function Hero() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [dims, setDims] = useState({ w: 1280, h: 660, isMobile: false });

  useEffect(() => {
    const update = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      setDims({
        w: Math.min(vw * 0.94, 1360),
        h: Math.min(vh * 0.82, 700),
        isMobile: vw <= 900,
      });
    };
    update();
    window.addEventListener('resize', update, { passive: true });
    return () => window.removeEventListener('resize', update);
  }, []);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end end'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 26,
    restDelta: 0.0005,
  });

  /* Morphing maroon card dimensions */
  const cardWidth  = useTransform(smooth, [0.06, 0.62], [dims.w, 320]);
  const cardHeight = useTransform(smooth, [0.06, 0.62], [dims.h, 470]);
  const cardRadius = useTransform(smooth, [0.06, 0.62], [18, 22]);

  /* Name passes behind the photo in opposite horizontal directions */
  const line1X       = useTransform(smooth, [0.04, 0.6], [0, -320]);
  const line2X       = useTransform(smooth, [0.04, 0.6], [0, 320]);
  const nameOpacity  = useTransform(smooth, [0.04, 0.42, 0.6], [1, 0.5, 0]);

  /* Hero bottom-left subtitle fades out early */
  const subOpacity   = useTransform(smooth, [0, 0.22], [1, 0]);

  /* About left & right columns reveal as card settles in center */
  const leftOpacity  = useTransform(smooth, [0.54, 0.82], [0, 1]);
  const leftX        = useTransform(smooth, [0.54, 0.82], [-36, 0]);
  const rightOpacity = useTransform(smooth, [0.58, 0.86], [0, 1]);
  const rightX       = useTransform(smooth, [0.58, 0.86], [36, 0]);

  if (dims.isMobile) {
    return (
      <>
        <section id="hero" className="hero-mobile">
          <div className="hero__card hero__card--mobile">
            <div className="hero__ag-bg" aria-hidden="true">
              <DotWaveCanvas contained opacity={0.45} />
            </div>
            <div className="hero__name-layer" aria-hidden="true">
              <span className="hero__name-word">SHASHANK</span>
              <span className="hero__name-word hero__name-word--2">VISPUTE</span>
            </div>
            <div className="hero__photo-wrap">
              <img src={profileImg} alt="Shashank Vispute" className="hero__photo" draggable={false} />
            </div>
            <div className="hero__bottom-left">
              <p className="hero__subtitle">AI ENGINEER · NASHIK, MAHARASHTRA, INDIA</p>
              <a href="#about" className="hero__scroll-cue">SCROLL ↓</a>
            </div>
          </div>
        </section>

        <section id="about" className="about-mobile section">
          <div className="container about-mobile__inner">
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
      </>
    );
  }

  return (
    <div ref={stageRef} className="hero-stage">
      {/* Scroll spy & anchor sections */}
      <section id="hero" className="hero-anchor hero-anchor--top" aria-label="Hero" />
      <section id="about" className="hero-anchor hero-anchor--about" aria-label="About" />

      <div className="hero-sticky">
        <div className="hero-sticky__frame container">
          {/* ── LEFT COLUMN (About headline) ── */}
          <motion.div
            className="hero-about__left"
            style={{ opacity: leftOpacity, x: leftX }}
          >
            <h2 className="hero-about__headline">
              Practical software,{' '}
              <span className="hero-about__headline--em">built end to end.</span>
            </h2>
          </motion.div>

          {/* ── CENTER MORPHING MAROON CARD ── */}
          <motion.div
            className="hero__card"
            style={{
              width: cardWidth,
              height: cardHeight,
              borderRadius: cardRadius,
            }}
          >
            {/* Subtle 3D DotWave animation in background */}
            <motion.div
              className="hero__ag-bg"
              style={{ opacity: nameOpacity }}
              aria-hidden="true"
            >
              <DotWaveCanvas contained opacity={0.45} />
            </motion.div>

            {/* Giant name text passing behind the photo */}
            <motion.div
              className="hero__name-layer"
              style={{ opacity: nameOpacity }}
              aria-hidden="true"
            >
              <motion.span className="hero__name-word" style={{ x: line1X }}>
                SHASHANK
              </motion.span>
              <motion.span
                className="hero__name-word hero__name-word--2"
                style={{ x: line2X }}
              >
                VISPUTE
              </motion.span>
            </motion.div>

            {/* Cutout photo on top */}
            <div className="hero__photo-wrap">
              <img
                src={profileImg}
                alt="Shashank Vispute"
                className="hero__photo"
                draggable={false}
              />
            </div>

            {/* Bottom-left info */}
            <motion.div className="hero__bottom-left" style={{ opacity: subOpacity }}>
              <p className="hero__subtitle">
                AI ENGINEER · NASHIK, MAHARASHTRA, INDIA
              </p>
              <a href="#about" className="hero__scroll-cue">
                SCROLL ↓
              </a>
            </motion.div>
          </motion.div>

          {/* ── RIGHT COLUMN (About details) ── */}
          <motion.div
            className="hero-about__right"
            style={{ opacity: rightOpacity, x: rightX }}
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
              <a href="#projects" className="link-arrow">
                View my work ↓
              </a>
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
        </div>
      </div>
    </div>
  );
}
