import { motion, type Variants } from 'framer-motion';
import { Trophy, Users, Lightbulb } from 'lucide-react';
import './Achievements.css';

const ACHIEVEMENTS = [
  {
    id: 'sih-2025',
    year: "'25",
    icon: Trophy,
    color: '#f59e0b',
    title: 'Smart India Hackathon 2025',
    subtitle: 'National Winner — Software Category',
    description:
      'Secured first position among thousands of teams nationwide for delivering a high-impact, production-ready software innovation.',
    tag: '🏆 National Winner',
  },
  {
    id: 'sih-2023',
    year: "'23",
    icon: Trophy,
    color: '#6366f1',
    title: 'Smart India Hackathon 2023',
    subtitle: 'National Winner — Hardware Category',
    description:
      'Recognized for innovative hardware-software integrated solution in a nationally competitive field of engineering teams.',
    tag: '🏆 National Winner',
  },
  {
    id: 'ids',
    year: "'24",
    icon: Users,
    color: '#22d3ee',
    title: 'IDS 5.0 — SHARE Phase (Young Indians)',
    subtitle: 'Finalist & Team Leader — Top 10 National Ranking',
    description:
      'Led a cross-functional team to a Top 10 national ranking across India out of hundreds of participating teams.',
    tag: '🥇 Top 10 India',
  },
  {
    id: 'mic',
    year: "'24",
    icon: Lightbulb,
    color: '#10b981',
    title: 'Innovation Design Entrepreneurship Bootcamp',
    subtitle: 'MIC – AICTE, NIT Goa — Phase 3 Selection',
    description:
      'Selected to attend the prestigious national-level entrepreneurship and innovation bootcamp hosted by the Ministry of Education.',
    tag: '🎓 Ministry of Education',
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function Achievements() {
  return (
    <section id="achievements" className="achievements section">
      <div className="container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <motion.p className="section-label" variants={itemVariants}>05 — Achievements</motion.p>
          <motion.h2 className="section-title" variants={itemVariants}>
            Milestones &amp; <span className="gradient-text">Recognition</span>
          </motion.h2>

          <div className="achievements__list">
            {ACHIEVEMENTS.map((ach) => {
              const Icon = ach.icon;
              return (
                <motion.div
                  key={ach.id}
                  className="achievement-card glass-card"
                  variants={itemVariants}
                  whileHover={{ y: -4, borderColor: `${ach.color}50` }}
                  transition={{ duration: 0.25 }}
                  style={{ '--ach-color': ach.color } as React.CSSProperties}
                >
                  <div className="achievement-card__top">
                    <div className="achievement-card__left">
                      <span className="achievement-card__year">{ach.year}</span>
                      <div
                        className="achievement-card__icon-wrap"
                        style={{ background: `${ach.color}18`, border: `1px solid ${ach.color}40` }}
                      >
                        <Icon size={18} style={{ color: ach.color }} />
                      </div>
                    </div>

                    <div className="achievement-card__header">
                      <h3 className="achievement-card__title">{ach.title}</h3>
                      <p className="achievement-card__subtitle">{ach.subtitle}</p>
                    </div>

                    <span className="achievement-card__tag">{ach.tag}</span>
                  </div>

                  <p className="achievement-card__desc">{ach.description}</p>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
