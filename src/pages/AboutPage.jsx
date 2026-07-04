import { motion } from 'framer-motion';
import { MapPin, Calendar, Award, Coffee, Gamepad2, Music, Code2 } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import SectionReveal from '../components/SectionReveal';
import TextReveal from '../components/TextReveal';
import Marquee from '../components/Marquee';
import ScrollTimeline from '../components/ScrollTimeline';
import './AboutPage.css';

const timeline = [
  {
    year: '2025',
    title: 'Senior Fullstack Developer',
    company: 'Tech Innovators Inc.',
    description: 'Leading development of scalable web applications and mentoring junior developers.',
  },
  {
    year: '2023',
    title: 'Fullstack Developer',
    company: 'Digital Agency Co.',
    description: 'Built 20+ client projects from concept to deployment using React, Node.js, and cloud services.',
  },
  {
    year: '2021',
    title: 'Frontend Developer',
    company: 'StartupXYZ',
    description: 'Developed responsive web interfaces and implemented design systems for B2B SaaS products.',
  },
  {
    year: '2020',
    title: 'Junior Developer',
    company: 'CodeCraft Studio',
    description: 'Started professional journey building WordPress sites and learning modern JavaScript frameworks.',
  },
];

const funFacts = [
  { icon: Coffee, label: 'Coffee consumed', value: '2,000+ cups' },
  { icon: Code2, label: 'Lines of code', value: '500K+' },
  { icon: Gamepad2, label: 'Favorite game', value: 'Valorant' },
  { icon: Music, label: 'Coding playlist', value: 'Lo-fi Beats' },
];

export default function AboutPage() {
  return (
    <PageTransition>
      {/* Hero */}
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow">About Me</span>
          <TextReveal text="The Story Behind The Code" as="h1" className="page-hero__title" delay={0.2} />
          <p className="page-hero__subtitle">
            Passionate developer crafting digital experiences with attention to detail and clean code.
          </p>
        </div>
      </section>

      {/* Bio Section */}
      <section className="section">
        <div className="container">
          <div className="about-bio">
            <SectionReveal variant="fade-left" className="about-bio__image-wrap">
              <div className="about-bio__image">
                <img src="/profile.jpg" alt="Arul" className="about-bio__img" />
                <div className="about-bio__image-accent" />
              </div>
            </SectionReveal>

            <div className="about-bio__content">
              <SectionReveal variant="fade-right" delay={0.1}>
                <h2 className="about-bio__title">
                  Hi, I'm <span className="text-accent">Arul</span>
                </h2>
              </SectionReveal>

              <SectionReveal variant="fade-right" delay={0.2}>
                <p className="about-bio__text">
                  I'm a fullstack software developer with a passion for building digital experiences
                  that are both beautiful and functional. With over 5 years of experience in web
                  development, I specialize in creating modern, performant applications using React,
                  Node.js, and cloud technologies.
                </p>
              </SectionReveal>

              <SectionReveal variant="fade-right" delay={0.3}>
                <p className="about-bio__text">
                  My approach combines clean code practices with creative design thinking. I believe
                  that great software should not only work flawlessly but also provide an exceptional
                  user experience that delights and inspires.
                </p>
              </SectionReveal>

              <SectionReveal variant="fade-right" delay={0.4}>
                <div className="about-bio__info">
                  <div className="about-bio__info-item">
                    <MapPin size={16} />
                    <span>Indonesia</span>
                  </div>
                  <div className="about-bio__info-item">
                    <Calendar size={16} />
                    <span>Available for freelance</span>
                  </div>
                  <div className="about-bio__info-item">
                    <Award size={16} />
                    <span>5+ years experience</span>
                  </div>
                </div>
              </SectionReveal>
            </div>
          </div>
        </div>
      </section>

      {/* Tech Marquee */}
      <div className="marquee-section">
        <Marquee
          items={['REACT', 'NEXT.JS', 'NODE.JS', 'TYPESCRIPT', 'PYTHON', 'DOCKER', 'POSTGRESQL', 'FIGMA', 'AWS']}
          speed={30}
        />
      </div>

      {/* Career Timeline */}
      <section className="section">
        <div className="container">
          <SectionReveal>
            <div className="section-header">
              <span className="eyebrow">Journey</span>
              <h2 className="section-title">Career Timeline</h2>
            </div>
          </SectionReveal>

          <ScrollTimeline events={timeline} />
        </div>
      </section>

      {/* Fun Facts */}
      <section className="section" style={{ background: 'var(--color-bg-secondary)' }}>
        <div className="container">
          <SectionReveal>
            <div className="section-header">
              <span className="eyebrow">Beyond Code</span>
              <h2 className="section-title">Fun Facts</h2>
            </div>
          </SectionReveal>

          <div className="fun-facts-grid">
            {funFacts.map((fact, i) => (
              <SectionReveal key={i} delay={i * 0.1} variant="scale">
                <motion.div
                  className="fun-fact-card"
                  whileHover={{ y: -4, borderColor: 'var(--color-accent)' }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="fun-fact-card__icon">
                    <fact.icon size={24} />
                  </div>
                  <span className="fun-fact-card__value">{fact.value}</span>
                  <span className="fun-fact-card__label">{fact.label}</span>
                </motion.div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
