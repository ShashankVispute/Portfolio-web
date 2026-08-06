import { motion, type Variants } from 'framer-motion';
import { GraduationCap, MapPin, Brain, Zap } from 'lucide-react';
import './About.css';

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function About() {
  return (
    <section id="about" className="about section">
      <div className="about__bg-grid" />

      <div className="container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <motion.p className="section-label" variants={itemVariants}>01 — About Me</motion.p>
          <motion.h2 className="section-title" variants={itemVariants}>
            Turning <span className="gradient-text">AI ideas</span>
            <br />into real products
          </motion.h2>

          <div className="about__grid">
            <motion.div className="about__bio" variants={itemVariants}>
              <p className="about__bio-text">
                I'm a B.Tech student in <strong>Artificial Intelligence & Data Science</strong> at
                K.K. Wagh Institute of Engineering, Nashik. I specialize in building
                production-grade AI applications — from LLM-powered chatbots and RAG pipelines
                to full-stack web platforms.
              </p>
              <p className="about__bio-text">
                I've won <strong>Smart India Hackathon twice</strong> (both Software & Hardware
                categories), built AI agricultural marketplaces, and developed blockchain-based
                carbon credit platforms. My work sits at the intersection of intelligent
                systems and meaningful real-world impact.
              </p>

              <div className="about__meta">
                <div className="about__meta-item">
                  <MapPin size={15} />
                  <span>Nashik, Maharashtra, India</span>
                </div>
                <div className="about__meta-item">
                  <Brain size={15} />
                  <span>Aspiring AI / Data Engineer</span>
                </div>
                <div className="about__meta-item">
                  <Zap size={15} />
                  <span>Open to remote / on-site roles</span>
                </div>
              </div>
            </motion.div>

            <motion.div className="about__right" variants={itemVariants}>
              <div className="about__education-card glass-card">
                <div className="about__edu-header">
                  <GraduationCap size={20} className="about__edu-icon" />
                  <span className="about__edu-title">Education</span>
                </div>

                <div className="about__edu-item">
                  <div className="about__edu-degree">B.Tech — AI & Data Science</div>
                  <div className="about__edu-school">K.K. Wagh Institute of Engineering Education & Research</div>
                  <div className="about__edu-meta">
                    <span className="about__edu-badge">Expected May 2027</span>
                    <span className="about__edu-loc">Nashik, India</span>
                  </div>
                </div>

                <div className="about__edu-divider" />

                <div className="about__edu-item">
                  <div className="about__edu-degree">Higher Secondary (HSC) — Science</div>
                  <div className="about__edu-school">Matoshri Junior College</div>
                  <div className="about__edu-meta">
                    <span className="about__edu-badge">2023</span>
                    <span className="about__edu-loc">Nashik, India</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* ── 4-Column Stat Metric Grid matching Deepanshu's site ── */}
          <motion.div className="about__stats-grid" variants={itemVariants}>
            {[
              { label: 'NATIONAL HACKATHON VICTORIES', value: '2×' },
              { label: 'PROJECTS DELIVERED',          value: '15+' },
              { label: 'SPECIALIZED TECH STACK',      value: '10+' },
              { label: 'COLLABORATIVE PROJECTS',      value: '5+' },
            ].map((stat) => (
              <div key={stat.label} className="about__stat-box glass-card">
                <span className="about__stat-box-label">{stat.label}</span>
                <span className="about__stat-box-value">{stat.value}</span>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
