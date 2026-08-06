import { motion, type Variants } from 'framer-motion';
import { ExternalLink, GitFork, Layers } from 'lucide-react';
import './Projects.css';

const PROJECTS = [
  {
    id: 'krishi-setu',
    index: '01',
    name: 'Krishi-Setu',
    tagline: 'AI-Powered Agricultural Marketplace',
    description:
      'A full-stack digital marketplace enabling direct farmer-to-buyer oilseed transactions, eliminating intermediaries and improving price transparency across the agricultural supply chain.',
    gradient: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 50%, #22d3ee 100%)',
    accentColor: '#6366f1',
    tech: ['Next.js', 'React.js', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB'],
    highlights: [
      'AI-driven quality assessment & scientific grading algorithms',
      'Real-time market trend analysis and predictive pricing insights',
      'Secure digital payment gateway with automated invoicing',
      'Scalable RESTful API architecture with high-concurrency support',
    ],
    github: 'https://github.com/ShashankVispute',
    demo: 'https://krishisetu-25.netlify.app/',
    featured: true,
  },
  {
    id: 'veri-blue',
    index: '02',
    name: 'Veri-Blue',
    tagline: 'Blockchain-Powered Blue Carbon MRV Platform',
    description:
      'A Blue Carbon Monitoring, Reporting & Verification (MRV) platform empowering NGOs, Panchayats, and Corporates to manage, verify, and trade carbon credit projects with full auditability.',
    gradient: 'linear-gradient(135deg, #0ea5e9 0%, #22d3ee 50%, #10b981 100%)',
    accentColor: '#22d3ee',
    tech: ['MERN Stack', 'Python', 'Blockchain', 'MongoDB', 'IoT'],
    highlights: [
      'Blockchain-based tamper-proof carbon credit issuance & verification',
      'Real-time IoT sensor data pipelines for environmental monitoring',
      'Transparent stakeholder reporting with end-to-end audit trails',
      'Financial compliance & regulatory transaction records',
    ],
    github: 'https://github.com/ShashankVispute',
    demo: 'https://veri-blue.vercel.app/',
    featured: true,
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
};

export default function Projects() {
  return (
    <section id="projects" className="projects section">
      <div className="projects__bg-orb" />
      <div className="container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <motion.p className="section-label" variants={cardVariants}>04 — Projects</motion.p>
          <motion.h2 className="section-title" variants={cardVariants}>
            Selected <span className="gradient-text">Works</span>
          </motion.h2>
          <motion.p className="projects__subtitle" variants={cardVariants}>
            Production-grade projects at the intersection of AI, Blockchain, and Full-Stack Engineering.
          </motion.p>

          <div className="projects__list">
            {PROJECTS.map((project) => (
              <motion.article
                key={project.id}
                className="project-card glass-card"
                variants={cardVariants}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.3 }}
                style={{ '--proj-color': project.accentColor } as React.CSSProperties}
              >
                <div className="project-card__inner">
                  <div className="project-card__left">
                    <div className="project-card__index-row">
                      <span className="project-card__index">{project.index}</span>
                      {project.featured && (
                        <span className="project-card__featured-badge">Featured</span>
                      )}
                    </div>
                    <h3 className="project-card__name">{project.name}</h3>
                    <p className="project-card__tagline">{project.tagline}</p>
                    <p className="project-card__desc">{project.description}</p>

                    <ul className="project-card__highlights">
                      {project.highlights.map((h) => (
                        <li key={h} className="project-card__highlight">
                          <span
                            className="project-card__highlight-dot"
                            style={{ background: project.accentColor }}
                          />
                          {h}
                        </li>
                      ))}
                    </ul>

                    <div className="project-card__footer">
                      <div className="project-card__tech">
                        {project.tech.map((t) => (
                          <span key={t} className="project-card__tech-pill">{t}</span>
                        ))}
                      </div>
                      <div className="project-card__links">
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-card__link"
                          aria-label={`${project.name} GitHub`}
                        >
                          <GitFork size={16} />
                          Code
                        </a>
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-card__link project-card__link--primary"
                          aria-label={`${project.name} Demo`}
                        >
                          <ExternalLink size={16} />
                          View Live
                        </a>
                      </div>
                    </div>
                  </div>

                  <div className="project-card__visual">
                    <div
                      className="project-card__gradient-box"
                      style={{ background: project.gradient }}
                    >
                      <div className="project-card__visual-overlay">
                        <Layers size={48} strokeWidth={1} color="rgba(255,255,255,0.4)" />
                        <div className="project-card__visual-name">{project.name}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
