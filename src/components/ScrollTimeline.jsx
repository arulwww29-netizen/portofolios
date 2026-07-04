import { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import { Calendar } from 'lucide-react';
import './ScrollTimeline.css';

/* ─── Individual Timeline Card (isolates hooks per item) ── */
function TimelineCard({ event, index, smoothProgress, parallaxIntensity, isActive }) {
  const isLeft = index % 2 === 0;

  const yOffset = useTransform(
    smoothProgress,
    [0, 1],
    [parallaxIntensity * 80, -parallaxIntensity * 80]
  );

  const cardVariants = {
    initial: {
      opacity: 0,
      x: isLeft ? -80 : 80,
      y: 20,
    },
    whileInView: {
      opacity: 1,
      x: 0,
      y: 0,
      transition: {
        duration: 0.7,
        delay: 0.1,
        ease: [0.25, 0.1, 0.25, 1.0],
      },
    },
  };

  return (
    <div className={`scroll-tl__item ${isLeft ? 'scroll-tl__item--left' : 'scroll-tl__item--right'}`}>
      {/* Center dot */}
      <div className="scroll-tl__dot-wrapper">
        <motion.div
          className={`scroll-tl__dot ${isActive ? 'scroll-tl__dot--active' : ''}`}
          animate={
            isActive
              ? {
                  scale: [1, 1.3, 1],
                  boxShadow: [
                    '0 0 0px rgba(200, 255, 0, 0)',
                    '0 0 14px rgba(200, 255, 0, 0.6)',
                    '0 0 0px rgba(200, 255, 0, 0)',
                  ],
                }
              : {}
          }
          transition={{
            duration: 0.8,
            repeat: Infinity,
            repeatDelay: 4,
            ease: 'easeInOut',
          }}
        />
      </div>

      {/* Card */}
      <motion.div
        className="scroll-tl__card"
        variants={cardVariants}
        initial="initial"
        whileInView="whileInView"
        viewport={{ once: false, margin: '-80px' }}
        style={parallaxIntensity > 0 ? { y: yOffset } : undefined}
      >
        <div className="scroll-tl__card-inner">
          <div className="scroll-tl__card-date">
            <Calendar size={13} />
            <span>{event.year}</span>
          </div>
          <h3 className="scroll-tl__card-title">{event.title}</h3>
          {(event.company || event.subtitle) && (
            <span className="scroll-tl__card-subtitle">
              {event.company || event.subtitle}
            </span>
          )}
          <p className="scroll-tl__card-desc">{event.description}</p>
        </div>
      </motion.div>
    </div>
  );
}

/* ─── Main ScrollTimeline Component ───────────────────── */
export default function ScrollTimeline({ events = [], parallaxIntensity = 0.12 }) {
  const scrollRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(-1);

  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ['start center', 'end center'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  const progressHeight = useTransform(smoothProgress, [0, 1], ['0%', '100%']);

  useEffect(() => {
    const unsubscribe = scrollYProgress.on('change', (v) => {
      const newIndex = Math.floor(v * events.length);
      if (newIndex !== activeIndex && newIndex >= 0 && newIndex < events.length) {
        setActiveIndex(newIndex);
      }
    });
    return () => unsubscribe();
  }, [scrollYProgress, events.length, activeIndex]);

  if (!events.length) return null;

  return (
    <div ref={scrollRef} className="scroll-tl">
      {/* ─── Progress Track ─── */}
      <div className="scroll-tl__track">
        <div className="scroll-tl__track-bg" />

        {/* Filled progress line */}
        <motion.div
          className="scroll-tl__track-progress"
          style={{ height: progressHeight }}
        />

        {/* Traveling comet head */}
        <motion.div
          className="scroll-tl__comet-wrapper"
          style={{ top: progressHeight }}
        >
          <motion.div
            className="scroll-tl__comet"
            animate={{ scale: [1, 1.4, 1] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        </motion.div>
      </div>

      {/* ─── Timeline Items ─── */}
      <div className="scroll-tl__items">
        {events.map((event, index) => (
          <TimelineCard
            key={event.id || index}
            event={event}
            index={index}
            smoothProgress={smoothProgress}
            parallaxIntensity={parallaxIntensity}
            isActive={index <= activeIndex}
          />
        ))}
      </div>
    </div>
  );
}
