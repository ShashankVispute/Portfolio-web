import { motion, type Variants } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import './Experience.css';

const EXPERIENCES = [
  {
    role: 'Full Stack Developer Intern',
    company: 'OOEF (One Open Educare Federation)',
    type: 'EdTech Startup',
    period: 'Feb 2026 — Apr 2026',
    location: 'On-site, Nashik',
    color: '#6366f1',
    bullets: [
      'Built an AI-powered chatbot assistant by integrating an open-source LLM (Llama) with a Python FastAPI backend, enabling natural-language query handling for end users.',
      'Architected and delivered a full-featured Survey Application using the MERN Stack (MongoDB, Express.js, React.js, Node.js) with secure JWT-based authentication.',
      'Built a dynamic survey builder, real-time response tracking, and an analytics dashboard — increasing survey completion efficiency by streamlining the user workflow.',
      'Built fully responsive UI components using React.js and Tailwind CSS, ensuring cross-device compatibility.',
      'Participated in code reviews, sprint planning, and collaborative debugging sessions.',
    ],
    tech: ['MERN Stack', 'Llama', 'FastAPI', 'JWT', 'React.js', 'Node.js', 'MongoDB'],
  },
  {
    role: 'Stock Audit Intern',
    company: 'ABB India Limited',
    type: 'Multinational Corporation',
    period: 'Jan 2024',
    location: 'On-site, Nashik',
    color: '#22d3ee',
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
  visible: { transition: { staggerChildren: 0.15 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function Experience() {
  return (
    <section id="experience" className="experience section">
      <div className="container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <motion.p className="section-label" variants={itemVariants}>03 — Experience</motion.p>
          <motion.h2 className="section-title" variants={itemVariants}>
            Where I've <span className="gradient-text">Built & Learned</span>
          </motion.h2>

          <div className="experience__timeline">
            {EXPERIENCES.map((exp, i) => (
              <motion.div
                key={exp.company}
                className="experience__item"
                variants={itemVariants}
              >
                <div className="experience__line-col">
                  <div
                    className="experience__dot"
                    style={{ background: exp.color, boxShadow: `0 0 16px ${exp.color}60` }}
                  />
                  {i < EXPERIENCES.length - 1 && (
                    <div className="experience__connector" />
                  )}
                </div>

                <motion.div
                  className="experience__card glass-card"
                  whileHover={{ y: -4, borderColor: `${exp.color}40` }}
                  transition={{ duration: 0.25 }}
                  style={{ '--exp-color': exp.color } as React.CSSProperties}
                >
                  <div className="experience__card-top">
                    <div className="experience__role-info">
                      <div className="experience__role">{exp.role}</div>
                      <div className="experience__company">
                        <Briefcase size={13} />
                        {exp.company}
                        <span className="experience__company-type">{exp.type}</span>
                      </div>
                    </div>
                    <div className="experience__meta">
                      <div className="experience__meta-item">
                        <Calendar size={13} />
                        {exp.period}
                      </div>
                      <div className="experience__meta-item">
                        <MapPin size={13} />
                        {exp.location}
                      </div>
                    </div>
                  </div>

                  <ul className="experience__bullets">
                    {exp.bullets.map((b) => (
                      <li key={b} className="experience__bullet">
                        <span className="experience__bullet-dot" style={{ background: exp.color }} />
                        {b}
                      </li>
                    ))}
                  </ul>

                  <div className="experience__tech">
                    {exp.tech.map((t) => (
                      <span key={t} className="experience__tech-pill">{t}</span>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
