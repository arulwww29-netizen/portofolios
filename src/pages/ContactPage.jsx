import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle, Mail, MapPin, MessageSquare } from 'lucide-react';
import { Github, Linkedin, Twitter } from '../components/BrandIcons';
import PageTransition from '../components/PageTransition';
import SectionReveal from '../components/SectionReveal';
import TextReveal from '../components/TextReveal';
import MagneticButton from '../components/MagneticButton';
import './ContactPage.css';

const socials = [
  { name: 'GitHub', href: 'https://github.com', icon: Github },
  { name: 'LinkedIn', href: 'https://linkedin.com', icon: Linkedin },
  { name: 'Twitter', href: 'https://twitter.com', icon: Twitter },
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState('idle'); // idle, sending, success, error
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!formData.name.trim()) errs.name = 'Name is required';
    if (!formData.email.trim()) errs.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) errs.email = 'Invalid email format';
    if (!formData.message.trim()) errs.message = 'Message is required';
    return errs;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: null }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setStatus('sending');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (data.success) {
        setStatus('success');
        setFormData({ name: '', email: '', subject: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <PageTransition>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Contact</span>
          <TextReveal text="Let's Talk" as="h1" className="page-hero__title" delay={0.2} />
          <p className="page-hero__subtitle">
            Have a project in mind or just want to say hello? I'd love to hear from you.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="contact-grid">
            {/* Contact Info */}
            <div className="contact-info">
              <SectionReveal variant="fade-left">
                <div className="contact-info__card">
                  <div className="contact-info__icon">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h3 className="contact-info__label">Email</h3>
                    <a href="mailto:hello@arul.dev" className="contact-info__value">
                      hello@arul.dev
                    </a>
                  </div>
                </div>
              </SectionReveal>

              <SectionReveal variant="fade-left" delay={0.1}>
                <div className="contact-info__card">
                  <div className="contact-info__icon">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="contact-info__label">Location</h3>
                    <span className="contact-info__value">Indonesia</span>
                  </div>
                </div>
              </SectionReveal>

              <SectionReveal variant="fade-left" delay={0.2}>
                <div className="contact-info__card">
                  <div className="contact-info__icon">
                    <MessageSquare size={24} />
                  </div>
                  <div>
                    <h3 className="contact-info__label">Availability</h3>
                    <span className="contact-info__value contact-info__value--available">
                      <span className="pulse-dot" />
                      Available for freelance
                    </span>
                  </div>
                </div>
              </SectionReveal>

              <SectionReveal variant="fade-left" delay={0.3}>
                <div className="contact-socials">
                  <h4 className="contact-socials__title">Find me on</h4>
                  <div className="contact-socials__links">
                    {socials.map(social => (
                      <MagneticButton key={social.name} strength={0.3}>
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="contact-social-btn"
                          aria-label={social.name}
                        >
                          <social.icon size={20} />
                        </a>
                      </MagneticButton>
                    ))}
                  </div>
                </div>
              </SectionReveal>
            </div>

            {/* Contact Form */}
            <SectionReveal variant="fade-right" delay={0.1}>
              <AnimatePresence mode="wait">
                {status === 'success' ? (
                  <motion.div
                    key="success"
                    className="contact-success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.2, type: 'spring', stiffness: 300, damping: 15 }}
                    >
                      <CheckCircle size={64} className="contact-success__icon" />
                    </motion.div>
                    <h3 className="contact-success__title">Message Sent!</h3>
                    <p className="contact-success__text">
                      Thank you for reaching out. I'll get back to you as soon as possible.
                    </p>
                    <button
                      className="btn-outline"
                      onClick={() => setStatus('idle')}
                    >
                      Send another message
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    className="contact-form"
                    onSubmit={handleSubmit}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="contact-form__row">
                      <div className="form-group">
                        <label htmlFor="name" className="form-label">Name *</label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          className={`form-input ${errors.name ? 'form-input--error' : ''}`}
                          placeholder="John Doe"
                          value={formData.name}
                          onChange={handleChange}
                        />
                        {errors.name && (
                          <motion.span
                            className="form-error"
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                          >
                            {errors.name}
                          </motion.span>
                        )}
                      </div>

                      <div className="form-group">
                        <label htmlFor="email" className="form-label">Email *</label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          className={`form-input ${errors.email ? 'form-input--error' : ''}`}
                          placeholder="john@example.com"
                          value={formData.email}
                          onChange={handleChange}
                        />
                        {errors.email && (
                          <motion.span
                            className="form-error"
                            initial={{ opacity: 0, y: -5 }}
                            animate={{ opacity: 1, y: 0 }}
                          >
                            {errors.email}
                          </motion.span>
                        )}
                      </div>
                    </div>

                    <div className="form-group">
                      <label htmlFor="subject" className="form-label">Subject</label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        className="form-input"
                        placeholder="What's this about?"
                        value={formData.subject}
                        onChange={handleChange}
                      />
                    </div>

                    <div className="form-group">
                      <label htmlFor="message" className="form-label">Message *</label>
                      <textarea
                        id="message"
                        name="message"
                        className={`form-input form-textarea ${errors.message ? 'form-input--error' : ''}`}
                        placeholder="Tell me about your project..."
                        rows={6}
                        value={formData.message}
                        onChange={handleChange}
                      />
                      {errors.message && (
                        <motion.span
                          className="form-error"
                          initial={{ opacity: 0, y: -5 }}
                          animate={{ opacity: 1, y: 0 }}
                        >
                          {errors.message}
                        </motion.span>
                      )}
                    </div>

                    <MagneticButton>
                      <button
                        type="submit"
                        className="contact-submit-btn"
                        disabled={status === 'sending'}
                      >
                        {status === 'sending' ? (
                          <>
                            <div className="spinner-small" />
                            <span>Sending...</span>
                          </>
                        ) : (
                          <>
                            <Send size={16} />
                            <span>Send Message</span>
                          </>
                        )}
                      </button>
                    </MagneticButton>

                    {status === 'error' && (
                      <motion.p
                        className="form-error-global"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                      >
                        Something went wrong. Please try again.
                      </motion.p>
                    )}
                  </motion.form>
                )}
              </AnimatePresence>
            </SectionReveal>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
