import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, FileText, ExternalLink, Mail, GitFork, Link2, Globe, Compass } from 'lucide-react';
import './Hero.css';

const ROLES = [
  'AI / GenAI',
  'LLM Applications',
  'Full Stack',
  'RAG & Python',
  'MERN Stack',
];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const current = ROLES[roleIdx];
    if (!isDeleting && displayed === current) {
      timeoutRef.current = setTimeout(() => setIsDeleting(true), 2400);
      return;
    }
    if (isDeleting && displayed === '') {
      setIsDeleting(false);
      setRoleIdx((i) => (i + 1) % ROLES.length);
      return;
    }
    const speed = isDeleting ? 38 : 72;
    timeoutRef.current = setTimeout(() => {
      setDisplayed((prev) =>
        isDeleting ? prev.slice(0, -1) : current.slice(0, prev.length + 1)
      );
    }, speed);
    return () => { if (timeoutRef.current) clearTimeout(timeoutRef.current); };
  }, [displayed, isDeleting, roleIdx]);

  const SOCIALS = [
    { icon: Link2, label: 'LinkedIn', href: 'https://linkedin.com/in/shashank-vispute-6527b5289' },
    { icon: GitFork, label: 'GitHub', href: 'https://github.com/ShashankVispute' },
    { icon: Mail, label: 'Email', href: 'mailto:shashankvispute100@gmail.com' },
    { icon: Globe, label: 'LinkTree', href: 'https://bio.link/shashankvispute?utm_source=ig&utm_medium=social&utm_content=link_in_bio&fbclid=PAcGRvZgJleHRuA2FlbQIxMQBzcnRjBmFwcF9pZA85MzY2MTk3NDMzOTI0NTkAAaeswrf_R_1j2Km8XdKAMmR6CqkC89UXK1BC53a3e0N5esTihks6SFw1PmwDrg_aem_weHmHE-BK7klw0B1GFpXdw' },
    { icon: FileText, label: 'View Resume', href: 'https://drive.google.com/file/d/1GUgGFqJ_INqqkEuUXCz4zTGD_SSoWOS7/view?usp=sharing' },
  ];

  return (
    <section id="hero" className="hero">
      {/* subtle radial ambient glow */}
      <div className="hero__glow" />

      <div className="container hero__content">
        {/* ── Massive name block matching Deepanshu's website typography ── */}
        <motion.div
          className="hero__name-block"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="hero__name-first">SHASHANK</span>
          <span className="hero__name-last">VISPUTE</span>
        </motion.div>

        {/* ── Subtitle / Description ── */}
        <motion.p
          className="hero__desc"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.35 }}
        >
          AI Engineer &amp; Full Stack Developer. Building scalable digital ecosystems
          through high-performance AI integration, LLM applications, RAG pipelines,
          and intelligent full-stack solutions.
        </motion.p>

        {/* ── Typing role indicator ── */}
        <motion.div
          className="hero__role-row"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.45 }}
        >
          <span className="hero__role-static">Specializing in&nbsp;</span>
          <span className="hero__role-typed">
            {displayed}
            <span className="hero__cursor" />
          </span>
        </motion.div>

        {/* ── CTA buttons ── */}
        <motion.div
          className="hero__actions"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
        >
          <a href="#projects" className="btn-primary">
            View Projects <ExternalLink size={14} />
          </a>
          <a href="#contact" className="btn-outline">
            Get in Touch
          </a>
        </motion.div>

        {/* ── Social / link pills row matching Deepanshu's screenshot ── */}
        <motion.div
          className="hero__socials"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.65 }}
        >
          {SOCIALS.map(({ icon: Icon, label, href, newTab }) => (
            <a
              key={label}
              href={href}
              className="hero__social-link"
              target={newTab || href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              aria-label={label}
            >
              <Icon size={15} />
              <span>{label}</span>
            </a>
          ))}
        </motion.div>

        {/* ── Stats ── */}
        <motion.div
          className="hero__stats"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.75 }}
        >
          {[
            { value: '2×', label: 'SIH National Winner' },
            { value: '3+', label: 'Years of Coding' },
            { value: '10+', label: 'Technologies' },
            { value: 'Top 10', label: 'National Rank — IDS 5.0' },
          ].map(({ value, label }) => (
            <div key={label} className="hero__stat">
              <span className="hero__stat-value gradient-text">{value}</span>
              <span className="hero__stat-label">{label}</span>
            </div>
          ))}
        </motion.div>
      </div>

      {/* ── Scroll cue ── */}
      <motion.a
        href="#about"
        className="hero__scroll-cue"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        aria-label="Scroll to About"
      >
        <ArrowDown size={20} />
      </motion.a>
    </section>
  );
}
