import { useRef } from 'react';
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from 'framer-motion';
import { Briefcase, Calendar, MapPin, ArrowUpRight } from 'lucide-react';
import './Experience.css';

const EXPERIENCES = [
  {
    index: '01',
    role: 'Full Stack Developer Intern',
    company: 'OOEF (One Open Educare Federation)',
    type: 'EdTech Startup',
    period: 'Feb 2026 — Apr 2026',
    location: 'On-site, Nashik',
    color: '#e50914',
    accent: '#ff2a36',
    current: true,
    bullets: [
      'Built an AI-powered chatbot assistant by integrating an open-source LLM (Llama) with a Python FastAPI backend, enabling natural-language query handling for end users.',
      'Architected and delivered a full-featured Survey Application using the MERN Stack (MongoDB, Express.js, React.js, Node.js) with secure JWT-based authentication.',
      'Built a dynamic survey builder, real-time response tracking, and an analytics dashboard — increasing survey completion efficiency by streamlining the user workflow.',
      'Crafted fully responsive UI components using React.js and Tailwind CSS, ensuring seamless cross-device compatibility.',
      'Participated in code reviews, sprint planning, and collaborative debugging sessions.',
    ],
    tech: ['MERN Stack', 'Llama', 'FastAPI', 'JWT', 'React.js', 'Node.js', 'MongoDB'],
  },
  {
    index: '02',
    role: 'Stock Audit Intern',
    company: 'ABB India Limited',
    type: 'Multinational Corporation',
    period: 'Jan 2024',
    location: 'On-site, Nashik',
    color: '#b20710',
    accent: '#e50914',
    current: false,
    bullets: [
      'Executed end-to-end inventory audits reconciling physical stock against ERP system records, achieving near-zero discrepancy in reporting cycles.',
      'Prepared structured reconciliation reports and gained practical exposure to enterprise inventory management systems in a multinational manufacturing environment.',
      'Identified inventory anomalies supporting data-driven decision-making for supply chain management.',
    ],
    tech: ['ERP Systems', 'Inventory Management', 'Data Analysis', 'Audit Reporting'],
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.16 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
};

export default function Experience() {
  const stageRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end start'],
  });

  const rawScale = useTransform(scrollYProgress, [0, 0.58], [0.016, 1.15]);
  const circleScale = useSpring(rawScale, { stiffness: 140, damping: 26, restDelta: 0.0005 });
  const subOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0.85]);

  return (
    <section id="experience" className="experience">
      {/* ── Sticky "Where I've Built & Learned." stage with expanding circle ── */}
      <div ref={stageRef} className="experience__stage">
        <div className="experience__header">
          <div className="experience__header-inner">
            <p className="experience__showcase-label">03 — EXPERIENCE</p>

            <h2 className="experience__featured-title">
              <span className="experience__title-line experience__title-line--top">
                Where I&apos;ve
              </span>
              <span className="experience__title-line experience__title-line--bottom">
                <span className="experience__title-word">Built &amp; Learned</span>
                <span className="experience__dot-anchor" aria-hidden="true">
                  <motion.span
                    className="experience__expanding-dot"
                    style={{ x: '-50%', y: '-50%', scale: circleScale }}
                  />
                </span>
              </span>
            </h2>

            <motion.p className="experience__featured-sub" style={{ opacity: subOpacity }}>
              Hands-on engineering across AI-powered EdTech systems and enterprise operations.
            </motion.p>
          </div>
        </div>
      </div>

      {/* ── Rounded panel rising over the expanding circle ── */}
      <div className="experience__panel">
        <div className="container">
          <motion.div
            className="experience__timeline"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
          >
            {EXPERIENCES.map((exp, i) => (
              <motion.div
                key={exp.company}
                className="experience__item"
                variants={itemVariants}
              >
                {/* Timeline rail */}
                <div className="experience__line-col" aria-hidden="true">
                  <div
                    className={`experience__dot${exp.current ? ' experience__dot--pulse' : ''}`}
                    style={{
                      background: exp.color,
                      boxShadow: `0 0 18px ${exp.color}88`,
                    }}
                  />
                  {i < EXPERIENCES.length - 1 && (
                    <div className="experience__connector" />
                  )}
                </div>

                {/* Card */}
                <motion.div
                  className="experience__card glass-card"
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25 }}
                  style={
                    {
                      '--exp-color': exp.color,
                      '--exp-accent': exp.accent,
                    } as React.CSSProperties
                  }
                >
                  <div className="experience__card-glow" aria-hidden="true" />

                  <div className="experience__card-top">
                    <div className="experience__role-info">
                      <div className="experience__index-row">
                        <span className="experience__index">{exp.index}</span>
                        <span className="experience__company-type">{exp.type}</span>
                      </div>
                      <h3 className="experience__role">{exp.role}</h3>
                      <div className="experience__company">
                        <Briefcase size={14} />
                        <span>{exp.company}</span>
                        <ArrowUpRight size={13} className="experience__company-arrow" />
                      </div>
                    </div>

                    <div className="experience__meta">
                      <span className="experience__meta-pill">
                        <Calendar size={12} />
                        {exp.period}
                      </span>
                      <span className="experience__meta-pill experience__meta-pill--muted">
                        <MapPin size={12} />
                        {exp.location}
                      </span>
                    </div>
                  </div>

                  <ul className="experience__bullets">
                    {exp.bullets.map((b) => (
                      <li key={b} className="experience__bullet">
                        <span
                          className="experience__bullet-dot"
                          style={{ background: exp.accent }}
                        />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="experience__tech">
                    {exp.tech.map((t) => (
                      <span key={t} className="experience__tech-pill">
                        {t}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
