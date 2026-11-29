import { useState } from 'react';
import { motion, AnimatePresence, type Variants } from 'framer-motion';
import { Trophy, Users, Lightbulb, X } from 'lucide-react';
import sihStage from '../assets/achievements/sih-2025/sih-stage.jpg';
import sihCheque from '../assets/achievements/sih-2025/sih-cheque.jpg';
import sihJury from '../assets/achievements/sih-2025/sih-jury.jpg';
import sih2023Winner from '../assets/achievements/sih-2023/sih-2023-winner.jpg';
import sih2023Cheque from '../assets/achievements/sih-2023/sih-2023-cheque.jpg';
import sih2023Jury from '../assets/achievements/sih-2023/sih-2023-jury.jpg';
import ideTeam from '../assets/achievements/ide-bootcamp/ide-team.jpg';
import ideCohort from '../assets/achievements/ide-bootcamp/ide-cohort.jpg';
import './Achievements.css';

interface AchievementPhoto {
  src: string;
  caption: string;
}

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
    photos: [
      { src: sihStage,  caption: 'Receiving the SIH 2025 Winner Trophy on Stage' },
      { src: sihCheque, caption: 'SIH 2025 Grand Finale Winner — Team AGRATAS (₹75,000)' },
      { src: sihJury,   caption: 'Live Solution Demo to the SIH 2025 Jury' },
    ] as AchievementPhoto[],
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
    photos: [
      { src: sih2023Winner, caption: 'SIH 2023 Grand Finale Winner — Team AGRATAS (₹1,00,000)' },
      { src: sih2023Cheque, caption: 'Winner Trophy, Certificate & ₹1,00,000 Prize Cheque' },
      { src: sih2023Jury,   caption: 'With Jury & Dignitaries at Chennai Institute of Technology' },
    ] as AchievementPhoto[],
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
    photos: [
      { src: ideTeam,   caption: 'Team with Mentors at NIT Goa — IDE Bootcamp (Phase 3)' },
      { src: ideCohort, caption: 'IDE Bootcamp Cohort & Certificate Ceremony, NIT Goa' },
    ] as AchievementPhoto[],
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
  const [lightbox, setLightbox] = useState<AchievementPhoto | null>(null);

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

                  {ach.photos && ach.photos.length > 0 && (
                    <div
                      className={`achievement-card__gallery${
                        ach.photos.length === 1
                          ? ' achievement-card__gallery--single'
                          : ach.photos.length === 2
                          ? ' achievement-card__gallery--two'
                          : ''
                      }`}
                    >
                      {ach.photos.map((photo) => (
                        <button
                          key={photo.caption}
                          type="button"
                          className="achievement-card__photo-btn"
                          onClick={() => setLightbox(photo)}
                          aria-label={`View ${photo.caption}`}
                        >
                          <img
                            src={photo.src}
                            alt={photo.caption}
                            className="achievement-card__photo"
                            loading="lazy"
                            draggable={false}
                          />
                          <span className="achievement-card__photo-caption">{photo.caption}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            className="ach-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
          >
            <motion.div
              className="ach-lightbox__inner"
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="ach-lightbox__close"
                onClick={() => setLightbox(null)}
                aria-label="Close photo"
              >
                <X size={20} />
              </button>
              <img
                src={lightbox.src}
                alt={lightbox.caption}
                className="ach-lightbox__img"
              />
              <p className="ach-lightbox__caption">{lightbox.caption}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
