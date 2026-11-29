import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';
import DotWaveCanvas from './DotWaveCanvas';
import profileImg from '../assets/profile.png';
import './About.css';

export default function About() {
  const stageRef = useRef<HTMLElement>(null);
  const [dims, setDims] = useState({ w: 1280, h: 640, isMobile: false });

  useEffect(() => {
    const update = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      setDims({
        w: Math.min(vw * 0.94, 1360),
        h: Math.min(vh * 0.80, 680),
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

  /* SHASHANK / VISPUTE pass behind the photo in opposite directions */
  const line1X      = useTransform(smooth, [0.04, 0.6], [0, -320]);
  const line2X      = useTransform(smooth, [0.04, 0.6], [0, 320]);
  const nameOpacity = useTransform(smooth, [0.04, 0.42, 0.6], [1, 0.55, 0]);

  /* Left & Right About columns reveal as card settles in center */
  const leftOpacity  = useTransform(smooth, [0.54, 0.82], [0, 1]);
  const leftX        = useTransform(smooth, [0.54, 0.82], [-36, 0]);
  const rightOpacity = useTransform(smooth, [0.58, 0.86], [0, 1]);
  const rightX       = useTransform(smooth, [0.58, 0.86], [36, 0]);

  if (dims.isMobile) {
    return (
      <section id="about" className="about-mobile section">
        <div className="container about-mobile__inner">
          <div className="about__card about__card--mobile">
            <DotWaveCanvas contained opacity={0.38} />
            <div className="about__name-layer" aria-hidden="true">
              <span className="about__name-word">SHASHANK</span>
              <span className="about__name-word about__name-word--2">VISPUTE</span>
            </div>
            <div className="about__photo-wrap">
              <img src={profileImg} alt="Shashank Vispute" className="about__photo" draggable={false} />
            </div>
          </div>

          <h2 className="about__headline">
            Practical software, <span className="about__headline--em">built end to end.</span>
          </h2>
          <p className="about__right-title">Plus AI that actually learns.</p>
          <p className="about__desc">
            Building production-grade AI applications, LLM-powered solutions, and active
            open-source contributions. Focused on clean, scalable code and training efficient models.
          </p>
          <p className="about__availability">
            AVAILABLE FROM DEC 2026 (REMOTE) · JAN 2027 (ON-SITE)
          </p>
          <div className="about__cta-row">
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
    );
  }

  return (
    <section ref={stageRef} id="about" className="about-stage">
      <div className="about-sticky">
        <div className="about-sticky__frame container">
          {/* ── LEFT COLUMN ── */}
          <motion.div
            className="about__left"
            style={{ opacity: leftOpacity, x: leftX }}
          >
            <h2 className="about__headline">
              Practical software,{' '}
              <span className="about__headline--em">built end to end.</span>
            </h2>
          </motion.div>

          {/* ── CENTER MORPHING MAROON CARD ── */}
          <motion.div
            className="about__card"
            style={{
              width: cardWidth,
              height: cardHeight,
              borderRadius: cardRadius,
            }}
          >
            <motion.div className="about__dots-bg" style={{ opacity: nameOpacity }} aria-hidden="true">
              <DotWaveCanvas contained opacity={0.42} />
            </motion.div>

            {/* Giant name text passing behind the photo */}
            <motion.div
              className="about__name-layer"
              style={{ opacity: nameOpacity }}
              aria-hidden="true"
            >
              <motion.span className="about__name-word" style={{ x: line1X }}>
                SHASHANK
              </motion.span>
              <motion.span
                className="about__name-word about__name-word--2"
                style={{ x: line2X }}
              >
                VISPUTE
              </motion.span>
            </motion.div>

            {/* Cutout photo on top */}
            <div className="about__photo-wrap">
              <img
                src={profileImg}
                alt="Shashank Vispute"
                className="about__photo"
                draggable={false}
              />
            </div>
          </motion.div>

          {/* ── RIGHT COLUMN ── */}
          <motion.div
            className="about__right"
            style={{ opacity: rightOpacity, x: rightX }}
          >
            <p className="about__right-title">
              Plus AI that actually learns.
            </p>
            <p className="about__desc">
              Building production-grade AI applications, LLM-powered solutions, and
              active open-source contributions. Focused on clean, scalable code and
              training efficient models.
            </p>

            <p className="about__availability">
              AVAILABLE FROM DEC 2026 (REMOTE) · JAN 2027 (ON-SITE)
            </p>

            <div className="about__cta-row">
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
    </section>
  );
}
