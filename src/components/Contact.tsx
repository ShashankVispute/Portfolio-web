import { useState } from 'react';
import { motion, type Variants } from 'framer-motion';
import { Mail, GitFork, Link2, Send, MapPin, ArrowUpRight } from 'lucide-react';
import './Contact.css';

const containerVariants: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, email, message } = form;
    const subject = encodeURIComponent(`Portfolio Contact from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);
    window.open(`mailto:shashankvispute100@gmail.com?subject=${subject}&body=${body}`, '_blank');
    setStatus('sent');
    setTimeout(() => setStatus('idle'), 3000);
  };

  const LINKS = [
    { icon: Mail, label: 'Email', value: 'shashankvispute100@gmail.com', href: 'mailto:shashankvispute100@gmail.com' },
    { icon: GitFork, label: 'GitHub', value: 'github.com/ShashankVispute', href: 'https://github.com/ShashankVispute' },
    { icon: Link2, label: 'LinkedIn', value: 'linkedin.com/in/shashank-vispute', href: 'https://linkedin.com/in/shashank-vispute-6527b5289' },
    { icon: MapPin, label: 'Location', value: 'Nashik, Maharashtra, India', href: undefined },
  ];

  return (
    <section id="contact" className="contact section">
      <div className="contact__bg" />
      <div className="container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
        >
          <motion.p className="section-label" variants={itemVariants}>06 — Contact</motion.p>
          <motion.h2 className="section-title" variants={itemVariants}>
            Let's build something <span className="gradient-text">exceptional</span>
          </motion.h2>
          <motion.p className="contact__intro" variants={itemVariants}>
            I'm actively looking for exciting opportunities in AI engineering, full-stack development,
            or anything at the intersection of both. Drop me a message!
          </motion.p>

          <div className="contact__grid">
            {/* Left: Info */}
            <motion.div className="contact__info" variants={itemVariants}>
              {LINKS.map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="contact__info-item glass-card">
                  <div className="contact__info-icon">
                    <Icon size={18} />
                  </div>
                  <div className="contact__info-content">
                    <div className="contact__info-label">{label}</div>
                    {href ? (
                      <a
                        href={href}
                        target={href.startsWith('http') ? '_blank' : undefined}
                        rel="noopener noreferrer"
                        className="contact__info-value contact__info-value--link"
                      >
                        {value}
                        <ArrowUpRight size={13} />
                      </a>
                    ) : (
                      <span className="contact__info-value">{value}</span>
                    )}
                  </div>
                </div>
              ))}

              <div className="contact__availability glass-card">
                <div className="contact__avail-dot" />
                <div>
                  <div className="contact__avail-title">Available for Work</div>
                  <div className="contact__avail-sub">Open to internships, full-time & freelance roles</div>
                </div>
              </div>
            </motion.div>

            {/* Right: Form */}
            <motion.form
              className="contact__form glass-card"
              onSubmit={handleSubmit}
              variants={itemVariants}
            >
              <div className="contact__field">
                <label htmlFor="contact-name" className="contact__label">Your Name</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                  className="contact__input"
                />
              </div>
              <div className="contact__field">
                <label htmlFor="contact-email" className="contact__label">Email Address</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="john@company.com"
                  required
                  className="contact__input"
                />
              </div>
              <div className="contact__field">
                <label htmlFor="contact-message" className="contact__label">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell me about the opportunity or project..."
                  required
                  rows={5}
                  className="contact__input contact__textarea"
                />
              </div>
              <motion.button
                type="submit"
                className="btn-primary contact__submit"
                disabled={status === 'sending'}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {status === 'sent' ? '✓ Message Sent!' : (
                  <>
                    <Send size={16} />
                    Send Message
                  </>
                )}
              </motion.button>
            </motion.form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
