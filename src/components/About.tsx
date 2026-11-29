import { motion, type Variants } from 'framer-motion';
import profileImg from '../assets/profile.png';
import './About.css';

const fadeUp: Variants = {
  hidden:  { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: 'easeOut' } },
};

const container: Variants = {
  hidden:  {},
  visible: { transition: { staggerChildren: 0.14 } },
};

export default function About() {
  return (
    <section id="about" className="about section">
      <div className="container">
        <motion.div
          className="about__grid"
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          {/* ── LEFT: big bold headline ── */}
          <motion.div className="about__left" variants={fadeUp}>
            <h2 className="about__headline">
              Practical software,{' '}
              <span className="about__headline--em">built end to end.</span>
            </h2>
          </motion.div>

          {/* ── CENTER: photo card with maroon bg ── */}
          <motion.div className="about__center" variants={fadeUp}>
            <div className="about__photo-card">
              <img
                src={profileImg}
                alt="Shashank Vispute"
                className="about__photo"
                draggable={false}
              />
            </div>
          </motion.div>

          {/* ── RIGHT: description + availability + CTAs ── */}
          <motion.div className="about__right" variants={fadeUp}>
            <p className="about__right-title accent-text">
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

            {/* Stats */}
            <div className="about__stats">
              {[
                { value: '2×',    label: 'SIH National Winner' },
                { value: '15+',   label: 'Projects Delivered' },
                { value: '10+',   label: 'Technologies' },
                { value: 'Top 10',label: 'National Rank' },
              ].map(({ value, label }) => (
                <div key={label} className="about__stat">
                  <span className="about__stat-value">{value}</span>
                  <span className="about__stat-label">{label}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
