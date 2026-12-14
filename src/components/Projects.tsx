import { useEffect, useRef, useState } from 'react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import krishiHero from '../assets/projects/krishi-setu/krishi-hero.jpg';
import krishiMap from '../assets/projects/krishi-setu/krishi-map.jpg';
import krishiServices from '../assets/projects/krishi-setu/krishi-services.jpg';
import krishiPrograms from '../assets/projects/krishi-setu/krishi-programs.jpg';
import veriblueHome from '../assets/projects/veri-blue/veriblue-home.jpg';
import veribluePortals from '../assets/projects/veri-blue/veriblue-portals.png';
import veriblueCorporate from '../assets/projects/veri-blue/veriblue-corporate.png';
import veriblueNgo from '../assets/projects/veri-blue/veriblue-ngo.png';
import veribluePanchayat from '../assets/projects/veri-blue/veriblue-panchayat.jpg';
import nesyaFir from '../assets/projects/nesya-ai/nesya-fir.jpg';
import nesyaChat from '../assets/projects/nesya-ai/nesya-chat.jpg';
import filosStories from '../assets/projects/filos/filos-stories.png';
import filosExplore from '../assets/projects/filos/filos-explore.jpg';
import filosThoughts from '../assets/projects/filos/filos-thoughts.png';
import filosMessages from '../assets/projects/filos/filos-messages.png';
import filosProfile from '../assets/projects/filos/filos-profile.png';
import './Projects.css';

interface ProjectImage {
  src: string;
  label: string;
}

interface Project {
  id: string;
  index: string;
  name: string;
  tagline: string;
  description: string;
  bgColor: string;
  textColor: string;
  mutedColor: string;
  accentColor: string;
  isLight?: boolean;
  containGallery?: boolean;
  tech: string[];
  stats: { value: string; label: string }[];
  github: string;
  demo: string;
  images?: ProjectImage[];
}

/* 3 Vertical Reel Columns for Portfolio Zoom (enough repeated tiles to fill tall mobile & desktop screens) */
const REEL_COL_1 = [
  { src: veriblueCorporate, alt: 'Veri-Blue' },
  { src: krishiMap, alt: 'Krishi-Setu' },
  { src: filosThoughts, alt: 'FILOS' },
  { src: krishiPrograms, alt: 'Krishi-Setu' },
  { src: veriblueHome, alt: 'Veri-Blue' },
  { src: filosExplore, alt: 'FILOS' },
  { src: nesyaChat, alt: 'NESYA AI' },
  { src: veribluePortals, alt: 'Veri-Blue' },
  { src: krishiServices, alt: 'Krishi-Setu' },
  { src: filosStories, alt: 'FILOS' },
  { src: nesyaFir, alt: 'NESYA AI' },
];

const REEL_COL_2 = [
  { src: filosExplore, alt: 'FILOS', pos: -3 },
  { src: krishiPrograms, alt: 'Krishi-Setu', pos: -3 },
  { src: nesyaFir, alt: 'NESYA AI', pos: -2 },
  { src: veriblueNgo, alt: 'Veri-Blue', pos: -2 },
  { src: krishiMap, alt: 'Krishi-Setu Map', pos: -1 },
  { src: krishiHero, alt: 'Krishi-Setu', pos: 0, isCenter: true },
  { src: krishiServices, alt: 'Krishi-Setu Services', pos: 1 },
  { src: veribluePanchayat, alt: 'Veri-Blue', pos: 2 },
  { src: filosStories, alt: 'FILOS', pos: 2 },
  { src: nesyaChat, alt: 'NESYA AI', pos: 3 },
  { src: veriblueHome, alt: 'Veri-Blue', pos: 3 },
];

const REEL_COL_3 = [
  { src: filosStories, alt: 'FILOS' },
  { src: veribluePanchayat, alt: 'Veri-Blue' },
  { src: krishiMap, alt: 'Krishi-Setu' },
  { src: veriblueNgo, alt: 'Veri-Blue' },
  { src: nesyaFir, alt: 'NESYA AI' },
  { src: veriblueCorporate, alt: 'Veri-Blue' },
  { src: filosThoughts, alt: 'FILOS' },
  { src: krishiPrograms, alt: 'Krishi-Setu' },
  { src: nesyaChat, alt: 'NESYA AI' },
  { src: veriblueHome, alt: 'Veri-Blue' },
  { src: krishiServices, alt: 'Krishi-Setu' },
];

const PROJECTS: Project[] = [
  {
    id: 'krishi-setu',
    index: '01 / 04 · AI',
    name: 'Krishi-Setu',
    tagline: 'AI-Powered Agricultural Marketplace',
    description:
      'A full-stack digital marketplace enabling direct farmer-to-buyer oilseed transactions, eliminating intermediaries and improving price transparency across the agricultural supply chain.',
    bgColor: '#b20710',
    textColor: '#ffffff',
    mutedColor: 'rgba(255, 255, 255, 0.8)',
    accentColor: '#ffffff',
    tech: ['Next.js', 'React.js', 'TypeScript', 'Node.js', 'Express.js', 'MongoDB'],
    stats: [
      { value: '3', label: 'stakeholder roles' },
      { value: '12+', label: 'API endpoints' },
      { value: '5', label: 'AI models used' },
    ],
    github: 'https://github.com/ShashankVispute',
    demo: 'https://krishisetu-25.netlify.app/',
    images: [
      { src: krishiHero, label: 'AI Oilseed Trading Platform' },
      { src: krishiMap, label: 'India Oilseed Production Map' },
      { src: krishiServices, label: 'Market Analysis & Quality Grading' },
      { src: krishiPrograms, label: 'Farmer Support Programs' },
    ],
  },
  {
    id: 'veri-blue',
    index: '02 / 04 · WEB',
    name: 'Veri-Blue',
    tagline: 'Blockchain-Powered Blue Carbon MRV Platform',
    description:
      'A Blue Carbon Monitoring, Reporting & Verification (MRV) platform empowering NGOs, Panchayats, and Corporates to manage, verify, and trade carbon credit projects with full auditability.',
    bgColor: '#c5df48',
    textColor: '#111111',
    mutedColor: 'rgba(17, 17, 17, 0.78)',
    accentColor: '#111111',
    isLight: true,
    tech: ['MERN Stack', 'Python', 'Blockchain', 'MongoDB', 'IoT'],
    stats: [
      { value: '100%', label: 'tamper-proof records' },
      { value: 'IoT', label: 'real-time sensors' },
      { value: 'Audit', label: 'full trace trail' },
    ],
    github: 'https://github.com/ShashankVispute',
    demo: 'https://veri-blue.vercel.app/',
    images: [
      { src: veriblueHome, label: 'Blue Carbon MRV Platform' },
      { src: veribluePortals, label: 'Multi-Role Portals' },
      { src: veriblueCorporate, label: 'Corporate Carbon Marketplace' },
      { src: veriblueNgo, label: 'NGO Analytics Dashboard' },
      { src: veribluePanchayat, label: 'Panchayat GIS Land Verification' },
    ],
  },
  {
    id: 'nesya-ai',
    index: '03 / 04 · AI',
    name: 'NESYA AI',
    tagline: 'Neuro-Symbolic Generative AI Agent for FIR Drafting',
    description:
      'Built an AI legal-decision-support agent that drafts FIRs from complaints, combining LLM understanding with symbolic reasoning; designed a neural layer (NLP entity extraction) and a symbolic reasoning layer mapping inputs to legal sections.',
    bgColor: '#0f2d27',
    textColor: '#ffffff',
    mutedColor: 'rgba(255, 255, 255, 0.78)',
    accentColor: '#34d399',
    tech: ['Python', 'NLP', 'Prompt Engineering', 'Neuro-Symbolic AI', 'Entity Extraction'],
    stats: [
      { value: '2', label: 'reasoning layers' },
      { value: 'BNS', label: 'legal section map' },
      { value: 'PDF/JSON', label: 'FIR export formats' },
    ],
    github: 'https://github.com/ShashankVispute',
    demo: 'https://github.com/ShashankVispute',
    images: [
      { src: nesyaFir, label: 'Generated FIR & Legal Section Mapping' },
      { src: nesyaChat, label: 'NESYA Legal FIR Assistant Interface' },
    ],
  },
  {
    id: 'filos',
    index: '04 / 04 · MOBILE',
    name: 'FILOS',
    tagline: 'Social Media Mobile Application',
    description:
      'Developed a cross-platform social media app inspired by Instagram and TikTok, with reusable UI components, screen navigation and interactive content feeds. Focused on short-form video, user profiles, engagement features (likes, comments, sharing), authentication and secure permission handling.',
    bgColor: '#1d266b',
    textColor: '#ffffff',
    mutedColor: 'rgba(255, 255, 255, 0.78)',
    accentColor: '#60a5fa',
    containGallery: true,
    tech: ['React Native', 'JavaScript', 'Mobile Architecture', 'REST APIs', 'Authentication'],
    stats: [
      { value: '5+', label: 'core app screens' },
      { value: 'E2E', label: 'encrypted chats' },
      { value: 'Cross', label: 'iOS & Android' },
    ],
    github: 'https://github.com/ShashankVispute',
    demo: 'https://filos-global-connect.vercel.app/',
    images: [
      { src: filosStories, label: 'Stories & Global Feed' },
      { src: filosExplore, label: 'Explore Content Grid' },
      { src: filosThoughts, label: 'Thoughts & Engagement' },
      { src: filosMessages, label: 'E2E Messages & AI Companion' },
      { src: filosProfile, label: 'User Profile & Media Tabs' },
    ],
  },
];

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } },
};

function ProjectGallery({
  images,
  projectName,
  contain = false,
}: {
  images: ProjectImage[];
  projectName: string;
  contain?: boolean;
}) {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || images.length <= 1) return;
    const timer = setInterval(() => {
      setIdx((prev) => (prev + 1) % images.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [paused, images.length]);

  const current = images[idx];

  const prev = () => setIdx((i) => (i - 1 + images.length) % images.length);
  const next = () => setIdx((i) => (i + 1) % images.length);

  return (
    <div
      className="pcard__gallery"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="pcard__gallery-frame">
        <AnimatePresence mode="wait">
          <motion.img
            key={current.src}
            src={current.src}
            alt={`${projectName} — ${current.label}`}
            className={`pcard__gallery-img${contain ? ' pcard__gallery-img--contain' : ''}`}
            initial={{ opacity: 0, scale: 1.02 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            draggable={false}
          />
        </AnimatePresence>

        {images.length > 1 && (
          <>
            <button
              type="button"
              className="pcard__gallery-nav pcard__gallery-nav--prev"
              onClick={prev}
              aria-label="Previous screenshot"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              className="pcard__gallery-nav pcard__gallery-nav--next"
              onClick={next}
              aria-label="Next screenshot"
            >
              <ChevronRight size={16} />
            </button>
          </>
        )}
      </div>

      <div className="pcard__gallery-footer">
        <span className="pcard__gallery-caption">{current.label}</span>
        <div className="pcard__gallery-thumbs">
          {images.map((img, i) => (
            <button
              key={img.label}
              type="button"
              onClick={() => setIdx(i)}
              className={`pcard__gallery-thumb${i === idx ? ' pcard__gallery-thumb--active' : ''}`}
              aria-label={`View ${img.label}`}
              title={img.label}
            >
              <img src={img.src} alt="" draggable={false} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

function PortfolioZoomStage() {
  const zoomRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth <= 640 : false
  );

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth <= 640);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const { scrollYProgress } = useScroll({
    target: zoomRef,
    offset: ['start end', 'end end'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    mass: 0.35,
    restDelta: 0.0005,
  });

  /* Reel motion starts immediately when images enter from bottom ('start end'):
     Col 1 & Col 3 go DOWN, Col 2 goes UP into center */
  const sideColY = useTransform(smooth, [0, 0.56, 0.82], isMobile ? [-130, 20, 140] : [-220, 20, 220]);
  const sideColOpacity = useTransform(smooth, [0.50, 0.72], [1, 0]);
  const col1X = useTransform(smooth, [0.50, 0.78], isMobile ? [0, -70] : [0, -140]);
  const col3X = useTransform(smooth, [0.50, 0.78], isMobile ? [0, 70] : [0, 140]);

  const centerColY = useTransform(smooth, [0, 0.56], isMobile ? [130, 0] : [220, 0]);
  const centerTopY = useTransform(smooth, [0.52, 0.76], isMobile ? [0, -80] : [0, -120]);
  const centerBotY = useTransform(smooth, [0.52, 0.76], isMobile ? [0, 80] : [0, 120]);
  const centerSiblingOpacity = useTransform(smooth, [0.50, 0.70], [1, 0]);

  /* Center tile is rendered at full native resolution and scales DOWN (0.31 -> 1.0)
     so there is zero upscaling pixelation when zoomed in */
  const centerScale = useTransform(smooth, [0.54, 0.84], isMobile ? [0.30, 1] : [0.31, 1]);
  const centerRadius = useTransform(smooth, [0.54, 0.84], [38, 10]);

  /* Title drops / rises slowly from down to up over the zoomed-in center project */
  const titleOpacity = useTransform(smooth, [0.70, 0.92], [0, 1]);
  const titleY = useTransform(smooth, [0.70, 0.95], [72, 0]);
  const stripOpacity = useTransform(smooth, [0.74, 0.94], [0, 1]);

  return (
    <div ref={zoomRef} className="projects__zoom-stage">
      <div className="projects__zoom-sticky">
        <div className="projects__zoom-reels">
          {/* Column 1: Goes DOWN like a reel */}
          <motion.div
            className="projects__zoom-col"
            style={{ y: sideColY, x: col1X, opacity: sideColOpacity }}
          >
            {REEL_COL_1.map((tile, i) => (
              <div key={i} className="projects__zoom-tile">
                <img src={tile.src} alt={tile.alt} draggable={false} />
              </div>
            ))}
          </motion.div>

          {/* Column 2: Goes UP like a reel, then center card zooms in */}
          <motion.div
            className="projects__zoom-col projects__zoom-col--center"
            style={{ y: centerColY }}
          >
            {REEL_COL_2.map((tile, i) => {
              if (tile.isCenter) {
                return (
                  <div key={i} className="projects__zoom-tile-slot">
                    <motion.div
                      className="projects__zoom-tile projects__zoom-tile--center"
                      style={{
                        x: '-50%',
                        y: '-50%',
                        scale: centerScale,
                        borderRadius: centerRadius,
                      }}
                    >
                      <img src={tile.src} alt={tile.alt} draggable={false} />
                      <div className="projects__zoom-scrim" />
                    </motion.div>
                  </div>
                );
              }

              return (
                <motion.div
                  key={i}
                  className="projects__zoom-tile"
                  style={{
                    y: tile.pos < 0 ? centerTopY : centerBotY,
                    opacity: centerSiblingOpacity,
                  }}
                >
                  <img src={tile.src} alt={tile.alt} draggable={false} />
                </motion.div>
              );
            })}
          </motion.div>

          {/* Column 3: Goes DOWN like a reel */}
          <motion.div
            className="projects__zoom-col"
            style={{ y: sideColY, x: col3X, opacity: sideColOpacity }}
          >
            {REEL_COL_3.map((tile, i) => (
              <div key={i} className="projects__zoom-tile">
                <img src={tile.src} alt={tile.alt} draggable={false} />
              </div>
            ))}
          </motion.div>
        </div>

        {/* Slow rising title overlay over the zoomed-in first project */}
        <motion.div
          className="projects__zoom-overlay"
          style={{ opacity: titleOpacity, y: titleY }}
        >
          <span className="projects__zoom-kicker">01 · FEATURED PROJECT</span>
          <h3 className="projects__zoom-title">Krishi-Setu</h3>
          <p className="projects__zoom-sub">AI-Powered Agricultural Marketplace</p>
        </motion.div>

        {/* Bottom-right mini thumbnail strip matching reference */}
        <motion.div
          className="projects__zoom-strip"
          style={{ opacity: stripOpacity }}
          aria-hidden="true"
        >
          {[krishiHero, krishiMap, krishiServices, krishiPrograms, veriblueHome].map((src, idx) => (
            <div key={idx} className={`projects__zoom-thumb${idx === 0 ? ' is-active' : ''}`}>
              <img src={src} alt="" draggable={false} />
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
}

export default function Projects() {
  const stageRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ['start start', 'end start'],
  });

  const rawScale = useTransform(scrollYProgress, [0, 0.58], [0.016, 1.15]);
  const circleScale = useSpring(rawScale, { stiffness: 210, damping: 30, mass: 0.35, restDelta: 0.0005 });
  const subOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0.85]);

  return (
    <section id="projects" className="projects">

      {/* ── Sticky "Featured work." stage with expanding Netflix-red circle ── */}
      <div ref={stageRef} className="projects__stage">
        <div className="projects__header">
          <div className="projects__header-inner">
            <p className="projects__showcase-label">SHOWCASE</p>

            <h2 className="projects__featured-title">
              <span className="projects__title-line projects__title-line--top">Featured</span>
              <span className="projects__title-line projects__title-line--work">
                <span className="projects__work-word">work</span>
                <span className="projects__dot-anchor" aria-hidden="true">
                  <motion.span
                    className="projects__expanding-dot"
                    style={{ x: '-50%', y: '-50%', scale: circleScale }}
                  />
                </span>
              </span>
            </h2>

            <motion.p className="projects__featured-sub" style={{ opacity: subOpacity }}>
              {PROJECTS.length} featured projects across AI, full-stack and data.
            </motion.p>
          </div>
        </div>
      </div>

      {/* ── Portfolio Zoom: All projects collage -> dives into first project ── */}
      <PortfolioZoomStage />

      {/* ── Full-bleed stacked project cards ── */}
      <div className="projects__list">
        {PROJECTS.map((project, i) => (
          <motion.article
            key={project.id}
            className={`pcard${project.isLight ? ' pcard--light' : ''}`}
            style={{
              '--pcard-bg': project.bgColor,
              '--pcard-text': project.textColor,
              '--pcard-muted': project.mutedColor,
              '--pcard-accent': project.accentColor,
              zIndex: 10 + i,
            } as React.CSSProperties}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
            variants={cardVariants}
          >
            <div className="pcard__inner container">
              <div className="pcard__left">
                <p className="pcard__index">{project.index}</p>
                <h3 className="pcard__name">{project.name}</h3>
                <p className="pcard__tagline">{project.tagline}</p>
                <p className="pcard__desc">{project.description}</p>

                <div className="pcard__stats">
                  {project.stats.map(({ value, label }) => (
                    <div key={label} className="pcard__stat">
                      <span className="pcard__stat-value">{value}</span>
                      <span className="pcard__stat-label">{label}</span>
                    </div>
                  ))}
                </div>

                <p className="pcard__tech">
                  {project.tech.join(' · ')}
                </p>

                <div className="pcard__links">
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pcard__btn pcard__btn--primary"
                  >
                    Case study ↗
                  </a>
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pcard__btn"
                  >
                    GitHub ↗
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="pcard__btn"
                  >
                    Live ↗
                  </a>
                </div>
              </div>

              <div className={`pcard__visual${project.images ? ' pcard__visual--gallery' : ''}`}>
                {project.images ? (
                  <ProjectGallery
                    images={project.images}
                    projectName={project.name}
                    contain={project.containGallery}
                  />
                ) : (
                  <div className="pcard__visual-inner">
                    <span className="pcard__visual-name">{project.name}</span>
                  </div>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
