import { motion, type Variants } from 'framer-motion';
import './Skills.css';

const SKILL_CATEGORIES = [
  {
    id: 'ai',
    label: 'AI / GenAI & LLM',
    color: '#8b5cf6',
    glyph: '🧠',
    skills: ['GenAI', 'LLM APIs', 'Open-Source LLMs (Llama)', 'Prompt Engineering', 'RAG Concepts', 'Machine Learning', 'NLP', 'Artificial Intelligence'],
  },
  {
    id: 'lang',
    label: 'Languages',
    color: '#6366f1',
    glyph: '⌨️',
    skills: ['Python', 'TypeScript', 'JavaScript', 'C++', 'Java', 'C', 'SQL', 'HTML5', 'CSS3'],
  },
  {
    id: 'frameworks',
    label: 'Frameworks & Libraries',
    color: '#22d3ee',
    glyph: '⚙️',
    skills: ['FastAPI', 'Angular', 'React.js', 'Next.js', 'Node.js', 'Express.js', 'MERN Stack', 'Tailwind CSS', 'REST APIs'],
  },
  {
    id: 'cloud',
    label: 'Cloud & Data',
    color: '#f59e0b',
    glyph: '☁️',
    skills: ['AWS S3', 'Apache Spark', 'Power BI', 'Pandas', 'NumPy', 'MongoDB', 'MySQL'],
  },
  {
    id: 'tools',
    label: 'Tools & Platforms',
    color: '#10b981',
    glyph: '🛠️',
    skills: ['Git', 'GitHub', 'CI/CD Pipelines', 'Linux', 'Windows', 'Blockchain', 'IoT', 'Vibe Coding'],
  },
  {
    id: 'ai-automation',
    label: 'AI Integration & Automation',
    color: '#e50914',
    glyph: '⚡',
    skills: [
      'AI Agents',
      'n8n',
      'AI Workflow Automation',
      'API Integration',
      'Webhooks',
      'RAG Integration',
      'LLM Integration',
      'LangChain',
      'LangGraph',
      'Ollama',
      'MCP',
      'AI Evaluation',
    ],
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
};

export default function Skills() {
  return (
    <section id="skills" className="skills section">
      <div className="container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <motion.p className="section-label" variants={itemVariants}>02 — Technical Skills</motion.p>
          <motion.h2 className="section-title" variants={itemVariants}>
            CORE <span className="gradient-text">EXPERTISE</span>
          </motion.h2>
          <motion.p className="skills__subtitle" variants={itemVariants}>
            A full-spectrum skillset spanning AI/ML, full-stack development, cloud, and beyond.
          </motion.p>

          <div className="skills__grid">
            {SKILL_CATEGORIES.map((cat) => (
              <motion.div
                key={cat.id}
                className="skills__category glass-card"
                variants={itemVariants}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.25 }}
                style={{ '--cat-color': cat.color } as React.CSSProperties}
              >
                <div className="skills__cat-header">
                  <span className="skills__cat-glyph">{cat.glyph}</span>
                  <span className="skills__cat-label">{cat.label}</span>
                  <div className="skills__cat-line" />
                </div>
                <div className="skills__pills">
                  {cat.skills.map((skill) => (
                    <span key={skill} className="skills__pill">
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
