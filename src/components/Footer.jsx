import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Github, Linkedin, Twitter } from './BrandIcons';
import SectionReveal from './SectionReveal';
import MagneticButton from './MagneticButton';
import './Footer.css';

const socialLinks = [
  { name: 'GitHub', href: 'https://github.com', icon: Github },
  { name: 'LinkedIn', href: 'https://linkedin.com', icon: Linkedin },
  { name: 'Twitter', href: 'https://twitter.com', icon: Twitter },
];

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Projects', path: '/projects' },
  { name: 'About', path: '/about' },
  { name: 'Blog', path: '/blog' },
  { name: 'Contact', path: '/contact' },
];

export default function Footer() {
  return (
    <footer className="footer-evolve">
      {/* ═══ CTA Hero Section ═══ */}
      <div className="footer-evolve__hero">
        <div className="footer-evolve__hero-bg">
          {/* Background crowd photo */}
          <img
            src="/footer-crowd.png"
            alt=""
            className="footer-evolve__hero-img"
            loading="lazy"
          />
          {/* Animated gradient orbs for visual interest */}
          <div className="footer-evolve__orb footer-evolve__orb--1" />
          <div className="footer-evolve__orb footer-evolve__orb--2" />
          <div className="footer-evolve__orb footer-evolve__orb--3" />
          {/* Noise / grain overlay */}
          <div className="footer-evolve__noise" />
          {/* Scanlines effect */}
          <div className="footer-evolve__scanlines" />
        </div>

        <div className="footer-evolve__hero-content">
          <SectionReveal variant="fade-up">
            <h2 className="footer-evolve__headline">
              Let's build something
              <br />
              <span className="gradient-text">amazing together.</span>
            </h2>
          </SectionReveal>

          <SectionReveal variant="fade-up" delay={0.15}>
            <a href="mailto:hello@arul.dev" className="footer-evolve__email">
              hello@arul.dev
            </a>
          </SectionReveal>

          <SectionReveal variant="fade-up" delay={0.3}>
            <MagneticButton>
              <Link to="/contact" className="footer-evolve__cta-btn">
                <span>Get in touch</span>
                <ArrowUpRight size={18} />
              </Link>
            </MagneticButton>
          </SectionReveal>
        </div>
      </div>

      {/* ═══ Bottom Info Grid ═══ */}
      <div className="footer-evolve__bottom">
        <div className="footer-evolve__grid container">
          {/* (a.) CONTACT */}
          <SectionReveal variant="fade-up" delay={0}>
            <div className="footer-evolve__col">
              <h4 className="footer-evolve__col-label">
                <span className="footer-evolve__col-index">(a.)</span> CONTACT
              </h4>
              <div className="footer-evolve__col-body">
                <a href="mailto:hello@arul.dev" className="footer-evolve__link">
                  hello@arul.dev
                </a>
                <span className="footer-evolve__meta">Indonesia</span>
                <span className="footer-evolve__availability">
                  <span className="pulse-dot" />
                  Available for freelance
                </span>
              </div>
            </div>
          </SectionReveal>

          {/* (b.) NAVIGATION */}
          <SectionReveal variant="fade-up" delay={0.08}>
            <div className="footer-evolve__col">
              <h4 className="footer-evolve__col-label">
                <span className="footer-evolve__col-index">(b.)</span> NAVIGATION
              </h4>
              <div className="footer-evolve__col-body">
                {navLinks.map((link) => (
                  <Link key={link.path} to={link.path} className="footer-evolve__link">
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>
          </SectionReveal>

          {/* (c.) CONNECT */}
          <SectionReveal variant="fade-up" delay={0.16}>
            <div className="footer-evolve__col">
              <h4 className="footer-evolve__col-label">
                <span className="footer-evolve__col-index">(c.)</span> CONNECT
              </h4>
              <div className="footer-evolve__col-body">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-evolve__social-link"
                  >
                    <social.icon size={14} />
                    <span>{social.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </SectionReveal>

          {/* (d.) ABOUT */}
          <SectionReveal variant="fade-up" delay={0.24}>
            <div className="footer-evolve__col">
              <h4 className="footer-evolve__col-label">
                <span className="footer-evolve__col-index">(d.)</span> ABOUT
              </h4>
              <div className="footer-evolve__col-body">
                <p className="footer-evolve__about-text">
                  Software Developer crafting digital experiences with clean code and creative design.
                </p>
              </div>
            </div>
          </SectionReveal>
        </div>

        {/* Copyright bar */}
        <div className="footer-evolve__copyright container">
          <span>© {new Date().getFullYear()} ARUL. All rights reserved.</span>
          <span className="footer-evolve__credit">
            Crafted with <span className="text-accent">♥</span> and lots of coffee
          </span>
        </div>
      </div>
    </footer>
  );
}
