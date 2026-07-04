import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ExternalLink, Globe } from 'lucide-react';
import { Github } from '../components/BrandIcons';
import PageTransition from '../components/PageTransition';
import SectionReveal from '../components/SectionReveal';
import TextReveal from '../components/TextReveal';
import './ProjectsPage.css';

const categories = ['All', 'Web', 'Mobile', 'API'];

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/projects')
      .then(res => res.json())
      .then(data => {
        setProjects(data);
        setLoading(false);
      })
      .catch(console.error);
  }, []);

  const filtered = activeCategory === 'All'
    ? projects
    : projects.filter(p => p.category === activeCategory);

  return (
    <PageTransition>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">Portfolio</span>
          <TextReveal text="My Projects" as="h1" className="page-hero__title" delay={0.2} />
          <p className="page-hero__subtitle">
            Explore my latest work across web development, mobile apps, and API design.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* Filter Bar */}
          <SectionReveal>
            <div className="filter-bar">
              {categories.map((cat) => (
                <button
                  key={cat}
                  className={`filter-btn ${activeCategory === cat ? 'filter-btn--active' : ''}`}
                  onClick={() => setActiveCategory(cat)}
                >
                  {cat}
                  {activeCategory === cat && (
                    <motion.div
                      className="filter-btn__indicator"
                      layoutId="filter-indicator"
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </div>
          </SectionReveal>

          {/* Projects Grid */}
          <motion.div className="projects-page-grid" layout>
            <AnimatePresence mode="popLayout">
              {filtered.map((project, i) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.4, delay: i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                >
                  <motion.div
                    className="project-full-card"
                    whileHover={{ y: -6 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="project-full-card__image">
                      {project.image ? (
                        <img src={project.image} alt={project.title} className="project-full-card__img" />
                      ) : (
                        <div className="project-full-card__image-placeholder">
                          <Globe size={56} />
                        </div>
                      )}
                    </div>
                    <div className="project-full-card__body">
                      <div className="project-full-card__meta">
                        <span className="project-full-card__category">{project.category}</span>
                        <span className="project-full-card__year">{project.year}</span>
                      </div>
                      <h3 className="project-full-card__title">{project.title}</h3>
                      <p className="project-full-card__desc">{project.description}</p>
                      <div className="project-full-card__tags">
                        {project.tech.map(t => (
                          <span className="project-full-card__tag" key={t}>{t}</span>
                        ))}
                      </div>
                      <div className="project-full-card__links">
                        {project.liveUrl && (
                          <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="project-link">
                            <ExternalLink size={14} />
                            <span>Live Demo</span>
                          </a>
                        )}
                        {project.githubUrl && (
                          <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="project-link">
                            <Github size={14} />
                            <span>Source Code</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}
