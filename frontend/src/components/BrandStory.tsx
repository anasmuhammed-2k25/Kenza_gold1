'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import ImageReveal from './ImageReveal';
import AnimatedText from './AnimatedText';

export default function BrandStory() {
  return (
    <section className="section-padding" style={{ backgroundColor: 'var(--bg-pure)', position: 'relative' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }}>
          {/* Left Column: High Fashion Editorial Model Image */}
          <div>
            <ImageReveal
              src="/collection-model-dark.png"
              alt="Atelier Haute Couture Model Wearing Solitaire Diamond Jewelry"
              aspectRatio="aspect-[4/5]"
            />
          </div>

          {/* Right Column: Editorial Text Content */}
          <div>
            <span
              style={{
                fontSize: '0.8rem',
                letterSpacing: '3px',
                color: 'var(--secondary-color)',
                textTransform: 'uppercase',
                marginBottom: '1rem',
                display: 'block',
              }}
            >
              OUR HERITAGE & ATELIER
            </span>

            <AnimatedText
              text={`CRAFTED FOR\nDAILY SPLENDOR`}
              el="h2"
              className="section-title"
              style={{ textAlign: 'left', marginBottom: '1.5rem' }}
            />

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 0.9, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              style={{
                fontSize: '1.1rem',
                lineHeight: '1.8',
                color: 'var(--text-light)',
                marginBottom: '2rem',
              }}
            >
              Founded with an uncompromising commitment to pure hand-craftsmanship, Kenza Gold blends vintage solitaire diamond elegance with modern haute couture silhouettes. Every piece is modeled by fashion icons, hand-cast in 100% recycled 18K solid gold, and finished to micro-precision perfection.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <Link href="/about" className="btn-primary">
                DISCOVER OUR STORY
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
