import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Menu, X } from 'lucide-react';
import { useTheme } from '../hooks/useTheme.jsx';
import { useScrollDirection } from '../hooks/useScrollDirection';
import MagneticButton from './MagneticButton';
import './Navbar.css';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Projects', path: '/projects' },
  { name: 'About', path: '/about' },
  { name: 'Blog', path: '/blog' },
  { name: 'Contact', path: '/contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { scrollDirection, scrollY } = useScrollDirection();
  const location = useLocation();

  const isHidden = scrollDirection === 'down' && scrollY > 100 && !menuOpen;

  const toggleMenu = () => setMenuOpen(!menuOpen);

  const menuVariants = {
    closed: {
      clipPath: 'circle(0% at calc(100% - 3rem) 2.5rem)',
      transition: { duration: 0.6, ease: [0.65, 0, 0.35, 1] },
    },
    open: {
      clipPath: 'circle(150% at calc(100% - 3rem) 2.5rem)',
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const linkVariants = {
    closed: { opacity: 0, y: 30 },
    open: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.3 + i * 0.08,
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      },
    }),
  };

  return (
    <>
      <motion.nav
        className={`navbar ${isHidden ? 'navbar--hidden' : ''} ${scrollY > 50 ? 'navbar--scrolled' : ''}`}
        initial={{ y: -100 }}
        animate={{ y: isHidden ? -100 : 0 }}
        transition={{ duration: 0.4, ease: [0.65, 0, 0.35, 1] }}
      >
        <div className="navbar__inner container">
          <Link to="/" className="navbar__brand" onClick={() => setMenuOpen(false)}>
            <motion.span
              className="navbar__logo"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              ARUL
            </motion.span>
          </Link>

          <div className="navbar__links">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`navbar__link ${location.pathname === link.path ? 'navbar__link--active' : ''}`}
              >
                <span className="navbar__link-text">{link.name}</span>
                {location.pathname === link.path && (
                  <motion.div
                    className="navbar__link-indicator"
                    layoutId="nav-indicator"
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                  />
                )}
              </Link>
            ))}
          </div>

          <div className="navbar__actions">
            <MagneticButton strength={0.2}>
              <button
                className="navbar__theme-toggle"
                onClick={toggleTheme}
                aria-label="Toggle theme"
              >
                <motion.div
                  key={theme}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
                </motion.div>
              </button>
            </MagneticButton>

            <button
              className="navbar__menu-toggle"
              onClick={toggleMenu}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            >
              <AnimatePresence mode="wait">
                <motion.div
                  key={menuOpen ? 'close' : 'open'}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  {menuOpen ? <X size={22} /> : <Menu size={22} />}
                </motion.div>
              </AnimatePresence>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Fullscreen Menu Overlay */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="menu-overlay"
            variants={menuVariants}
            initial="closed"
            animate="open"
            exit="closed"
          >
            <div className="menu-overlay__content">
              <div className="menu-overlay__links">
                {navLinks.map((link, i) => (
                  <motion.div
                    key={link.path}
                    custom={i}
                    variants={linkVariants}
                    initial="closed"
                    animate="open"
                  >
                    <Link
                      to={link.path}
                      className={`menu-overlay__link ${location.pathname === link.path ? 'menu-overlay__link--active' : ''}`}
                      onClick={() => setMenuOpen(false)}
                    >
                      <span className="menu-overlay__link-number">0{i + 1}</span>
                      <span className="menu-overlay__link-text">{link.name}</span>
                      <span className="menu-overlay__link-line" />
                    </Link>
                  </motion.div>
                ))}
              </div>

              <motion.div
                className="menu-overlay__footer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
              >
                <div className="menu-overlay__socials">
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer">GitHub</a>
                  <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">LinkedIn</a>
                  <a href="https://twitter.com" target="_blank" rel="noopener noreferrer">Twitter</a>
                </div>
                <div className="menu-overlay__email">
                  <a href="mailto:hello@arul.dev">hello@arul.dev</a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
