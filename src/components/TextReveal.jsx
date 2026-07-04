import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export default function TextReveal({
  text,
  as: Tag = 'h2',
  className = '',
  delay = 0,
  stagger = 0.03,
  once = true,
  style = {},
  charClassName = '',
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once, amount: 0.5 });

  const words = text.split(' ');

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: stagger,
        delayChildren: delay,
      },
    },
  };

  const charVariants = {
    hidden: {
      y: '100%',
      opacity: 0,
    },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <Tag ref={ref} className={className} style={{ ...style }}>
      <motion.span
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
        variants={containerVariants}
        style={{ display: 'flex', flexWrap: 'wrap', gap: '0 0.3em' }}
        aria-label={text}
      >
        {words.map((word, wordIndex) => (
          <span
            key={wordIndex}
            style={{ display: 'inline-flex', overflow: 'hidden' }}
          >
            {word.split('').map((char, charIndex) => (
              <motion.span
                key={charIndex}
                variants={charVariants}
                className={charClassName}
                style={{ display: 'inline-block' }}
              >
                {char}
              </motion.span>
            ))}
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
