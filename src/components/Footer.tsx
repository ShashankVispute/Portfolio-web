import { GitFork, Link2, Mail, Heart } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer__top" />
      <div className="container footer__inner">
        <div className="footer__brand">
          <span className="footer__logo">
            <span className="footer__logo-bracket">&lt;</span>
            SV
            <span className="footer__logo-bracket">/&gt;</span>
          </span>
          <p className="footer__tagline">
            Building intelligent systems that matter.
          </p>
        </div>

        <div className="footer__links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#experience">Experience</a>
          <a href="#projects">Projects</a>
          <a href="#achievements">Achievements</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer__socials">
          <a href="https://github.com/ShashankVispute" target="_blank" rel="noopener noreferrer" aria-label="GitHub">
            <GitFork size={18} />
          </a>
          <a href="https://linkedin.com/in/shashank-vispute-6527b5289" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <Link2 size={18} />
          </a>
          <a href="mailto:shashankvispute100@gmail.com" aria-label="Email">
            <Mail size={18} />
          </a>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <span className="footer__copy">
            © {year} Shashank Vispute. All rights reserved.
          </span>
          <span className="footer__made">
            Made with <Heart size={12} fill="#ec4899" color="#ec4899" /> using React + Vite
          </span>
        </div>
      </div>
    </footer>
  );
}
