'use client';

import React from 'react';
import { motion, Variants } from 'framer-motion';

interface AnimatedTextProps {
  text: string;
  className?: string;
  el?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span';
  delay?: number;
  style?: React.CSSProperties;
}

export default function AnimatedText({
  text,
  className = '',
  el: Tag = 'h2',
  delay = 0,
  style,
}: AnimatedTextProps) {
  const lines = text.split('\n');

  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: delay,
      },
    },
  };

  const lineVariants: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.9,
      },
    },
  };

  return (
    <Tag className={className} style={style}>
      <motion.span
        style={{ display: 'inline-block', width: '100%' }}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-50px' }}
      >
        {lines.map((line, idx) => (
          <span
            key={idx}
            style={{
              display: 'block',
              overflow: 'hidden',
              lineHeight: '1.15',
            }}
          >
            <motion.span
              style={{ display: 'inline-block', width: '100%' }}
              variants={lineVariants}
            >
              {line}
            </motion.span>
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}
