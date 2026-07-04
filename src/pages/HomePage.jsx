import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useSpring, useInView } from 'framer-motion';
import { ArrowUpRight, ArrowDown, Code2, Layers, Zap, Globe } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import SectionReveal from '../components/SectionReveal';
import TextReveal from '../components/TextReveal';
import Marquee from '../components/Marquee';
import MagneticButton from '../components/MagneticButton';
import './HomePage.css';

// Stats data
const stats = [
  { number: 5, suffix: '+', label: 'Years Experience' },
  { number: 50, suffix: '+', label: 'Projects Completed' },
  { number: 10, suffix: '+', label: 'Happy Clients' },
  { number: 99, suffix: '%', label: 'Code Quality' },
];

// Skills data
const skillCategories = [
  {
    title: 'Frontend',
    icon: Code2,
    skills: [
      { name: 'React / Next.js', level: 95 },
      { name: 'TypeScript', level: 90 },
      { name: 'Framer Motion', level: 85 },
      { name: 'CSS / Tailwind', level: 92 },
    ],
  },
  {
    title: 'Backend',
    icon: Layers,
    skills: [
      { name: 'Node.js / Express', level: 90 },
      { name: 'Python / Django', level: 80 },
      { name: 'PostgreSQL / MongoDB', level: 85 },
      { name: 'GraphQL / REST', level: 88 },
    ],
  },
  {
    title: 'DevOps',
    icon: Zap,
    skills: [
      { name: 'Docker / K8s', level: 78 },
      { name: 'CI/CD Pipelines', level: 82 },
      { name: 'AWS / GCP', level: 75 },
      { name: 'Git / GitHub', level: 95 },
    ],
  },
];

// Counter component
function AnimatedCounter({ target, suffix = '', duration = 2 }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const end = target;
    const incrementTime = (duration * 1000) / end;

    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= end) clearInterval(timer);
    }, incrementTime);

    return () => clearInterval(timer);
  }, [isInView, target, duration]);

  return (
    <span ref={ref}>
      {count}{suffix}
    </span>
  );
}

// Skill bar component
function SkillBar({ name, level, delay = 0 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <div className="skill-bar" ref={ref}>
      <div className="skill-bar__header">
        <span className="skill-bar__name">{name}</span>
        <span className="skill-bar__level">{level}%</span>
      </div>
      <div className="skill-bar__track">
        <motion.div
          className="skill-bar__fill"
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1.2, delay: delay * 0.1, ease: [0.16, 1, 0.3, 1] }}
        />
      </div>
    </div>
  );
}

export default function HomePage() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  const heroY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.5], [1, 0.95]);
  const [featuredProjects, setFeaturedProjects] = useState([]);

  useEffect(() => {
    fetch('/api/projects?featured=true')
      .then(res => res.json())
      .then(setFeaturedProjects)
      .catch(console.error);
  }, []);

  return (
    <PageTransition>
      {/* ═══════════════ HERO SECTION ═══════════════ */}
      <section className="hero" ref={heroRef}>
        <motion.div
          className="hero__content"
          style={{ y: heroY, opacity: heroOpacity, scale: heroScale }}
        >
          {/* Background Grid */}
          <div className="hero__grid-bg" />

          <div className="hero__inner container">
            <motion.div
              className="hero__eyebrow eyebrow"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              Software Developer
            </motion.div>

            <TextReveal
              text="ARUL"
              as="h1"
              className="hero__title"
              delay={0.4}
              stagger={0.06}
            />

            <motion.p
              className="hero__subtitle"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.9, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              Building digital experiences that blend<br />
              <span className="text-accent">creative design</span> with{' '}
              <span className="text-accent">clean code</span>
            </motion.p>

            <motion.div
              className="hero__actions"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              <MagneticButton>
                <Link to="/projects" className="hero__btn hero__btn--primary">
                  <span>View Projects</span>
                  <ArrowUpRight size={18} />
                </Link>
              </MagneticButton>
              <MagneticButton>
                <Link to="/contact" className="hero__btn hero__btn--secondary">
                  <span>Get in Touch</span>
                </Link>
              </MagneticButton>
            </motion.div>

            {/* Stats Bar */}
            <motion.div
              className="hero__stats"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            >
              {stats.map((stat, i) => (
                <div className="hero__stat" key={i}>
                  <span className="hero__stat-number">
                    <AnimatedCounter target={stat.number} suffix={stat.suffix} />
                  </span>
                  <span className="hero__stat-label">{stat.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Scroll Indicator */}
          <motion.div
            className="hero__scroll-indicator"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.8 }}
          >
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
            >
              <ArrowDown size={20} />
            </motion.div>
            <span>Scroll to explore</span>
          </motion.div>
        </motion.div>
      </section>

      {/* ═══════════════ MARQUEE ═══════════════ */}
      <section className="section marquee-section">
        <Marquee
          items={['REACT', 'NODE.JS', 'TYPESCRIPT', 'NEXT.JS', 'PYTHON', 'DOCKER', 'FIGMA', 'POSTGRESQL']}
          speed={35}
        />
      </section>

      {/* ═══════════════ FEATURED PROJECTS ═══════════════ */}
      <section className="section" id="featured-projects">
        <div className="container">
          <SectionReveal>
            <div className="section-header">
              <span className="eyebrow">Selected Work</span>
              <h2 className="section-title">Featured Projects</h2>
              <p className="section-subtitle">
                A curated selection of projects that showcase my skills and passion for building impactful digital products.
              </p>
            </div>
          </SectionReveal>

          <div className="projects-grid">
            {featuredProjects.map((project, i) => (
              <SectionReveal key={project.id} delay={i * 0.15} variant="fade-up">
                <motion.div
                  className="project-card"
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                >
                  <div className="project-card__image">
                    {project.image ? (
                      <img src={project.image} alt={project.title} className="project-card__img" />
                    ) : (
                      <div className="project-card__image-placeholder">
                        <Globe size={48} />
                      </div>
                    )}
                    <div className="project-card__overlay">
                      <span>View Project</span>
                      <ArrowUpRight size={20} />
                    </div>
                  </div>
                  <div className="project-card__content">
                    <div className="project-card__year">{project.year}</div>
                    <h3 className="project-card__title">{project.title}</h3>
                    <p className="project-card__desc">{project.shortDescription}</p>
                    <div className="project-card__tags">
                      {project.tech.slice(0, 3).map((t) => (
                        <span className="project-card__tag" key={t}>{t}</span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </SectionReveal>
            ))}
          </div>

          <SectionReveal delay={0.3}>
            <div className="section-cta">
              <MagneticButton>
                <Link to="/projects" className="btn-outline">
                  <span>View All Projects</span>
                  <ArrowUpRight size={16} />
                </Link>
              </MagneticButton>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* ═══════════════ SKILLS ═══════════════ */}
      <section className="section skills-section">
        <div className="container">
          <SectionReveal>
            <div className="section-header">
              <span className="eyebrow">Expertise</span>
              <h2 className="section-title">Skills & Technologies</h2>
              <p className="section-subtitle">
                A comprehensive toolkit spanning the full development stack.
              </p>
            </div>
          </SectionReveal>

          <div className="skills-grid">
            {skillCategories.map((category, catIndex) => (
              <SectionReveal key={category.title} delay={catIndex * 0.15} variant="fade-up">
                <div className="skill-category">
                  <div className="skill-category__header">
                    <div className="skill-category__icon">
                      <category.icon size={24} />
                    </div>
                    <h3 className="skill-category__title">{category.title}</h3>
                  </div>
                  <div className="skill-category__bars">
                    {category.skills.map((skill, skillIndex) => (
                      <SkillBar
                        key={skill.name}
                        name={skill.name}
                        level={skill.level}
                        delay={skillIndex}
                      />
                    ))}
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════ CTA ═══════════════ */}
      <section className="section cta-section">
        <div className="container">
          <SectionReveal variant="scale">
            <div className="cta-content">
              <span className="eyebrow">Let's Connect</span>
              <h2 className="cta-title">
                Have a project in mind?<br />
                <span className="gradient-text">Let's make it happen.</span>
              </h2>
              <MagneticButton>
                <Link to="/contact" className="cta-btn">
                  <span>Start a Conversation</span>
                  <ArrowUpRight size={20} />
                </Link>
              </MagneticButton>
            </div>
          </SectionReveal>
        </div>
      </section>
    </PageTransition>
  );
}
