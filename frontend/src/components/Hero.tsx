'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Gem, Sparkles } from 'lucide-react';
import AnimatedText from './AnimatedText';

export default function Hero() {
  return (
    <section className="hero-section" style={{ position: 'relative', width: '100%', minHeight: '100vh', overflow: 'hidden' }}>
      {/* Generated Premium Model Jewelry Background Image */}
      <motion.div
        initial={{ scale: 1.12, opacity: 0 }}
        animate={{ scale: 1.0, opacity: 1 }}
        transition={{ duration: 1.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url('/premium-model-jewelry.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center 20%',
        }}
      />

      {/* Dark Luxury Gradient Overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `
            linear-gradient(to right, rgba(5, 5, 5, 0.92) 0%, rgba(5, 5, 5, 0.58) 48%, rgba(5, 5, 5, 0.22) 100%),
            linear-gradient(to top, rgba(5, 5, 5, 0.94) 0%, transparent 40%)
          `,
        }}
      />

      {/* Hero Content Container - Premium Model Luxury Style */}
      <div className="container hero-container" style={{ position: 'relative', zIndex: 10 }}>
        <div className="hero-content" style={{ maxWidth: '780px' }}>
          {/* Eyebrow Tag for Premium Model */}
          <motion.div
            className="hero-eyebrow"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <Sparkles size={14} style={{ color: 'var(--secondary-color)' }} />
            <span className="hero-subtitle" style={{ letterSpacing: '4px', fontWeight: 600 }}>
              PREMIUM MODEL HAUTE COUTURE • EST. 1988
            </span>
          </motion.div>

          {/* Line-by-line Heading Reveal with New Bodoni / Cinzel Font Style */}
          <AnimatedText
            text={`CHARM FOR\nYOUR EVERYDAY`}
            el="h1"
            className="hero-title"
            delay={0.6}
            style={{
              fontFamily: 'var(--font-heading)',
              fontSize: 'clamp(3.2rem, 7vw, 5.8rem)',
              letterSpacing: '1px',
              textTransform: 'uppercase',
              lineHeight: '1.05',
              textShadow: '0 10px 30px rgba(0,0,0,0.8)',
            }}
          />

          {/* Minimal Luxury Model Tagline */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.0, ease: [0.25, 0.46, 0.45, 0.94] }}
            style={{
              marginTop: '1.8rem',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              color: 'var(--secondary-color)',
            }}
          >
            <Gem size={16} />
            <span
              style={{
                fontSize: '0.88rem',
                letterSpacing: '3px',
                textTransform: 'uppercase',
                fontFamily: 'var(--font-editorial)',
                fontWeight: 500,
              }}
            >
              SOLITAIRE DIAMOND & 18K SOLID GOLD
            </span>
          </motion.div>
        </div>
      </div>

      {/* Minimal Scroll Cue Indicator */}
      <motion.div
        className="hero-scroll-cue"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.4 }}
      >
        <span>SCROLL TO DISCOVER</span>
        <div className="line" />
      </motion.div>
    </section>
  );
}
