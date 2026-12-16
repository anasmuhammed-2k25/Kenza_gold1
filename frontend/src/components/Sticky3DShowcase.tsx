'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Gem, Award, ShieldCheck, Sparkles, ArrowRight } from 'lucide-react';
import AnimatedText from './AnimatedText';

export default function Sticky3DShowcase() {
  const stickySectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: stickySectionRef,
    offset: ['start start', 'end end'],
  });

  // Dramatic parallax zoom (1.0 to 1.42 scale) and rotation transforms for the signature solitaire image
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.0, 1.42]);
  const imageRotate = useTransform(scrollYProgress, [0, 1], [0, 6]);
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '-5%']);

  return (
    <section className="sticky-diamond-section" ref={stickySectionRef}>
      <div className="container" style={{ padding: '6rem 4rem 2rem 4rem' }}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: '4rem' }}
        >
          <span
            style={{
              fontSize: '0.8rem',
              letterSpacing: '3px',
              color: 'var(--secondary-color)',
              textTransform: 'uppercase',
              display: 'block',
              marginBottom: '0.5rem',
              fontWeight: 600,
            }}
          >
            ATELIER CRAFTSMANSHIP &amp; SHOWCASE
          </span>
          <AnimatedText text={`THE SOLITAIRE MASTERPIECE`} el="h2" className="section-title" />
          <p className="section-subtitle">
            Scroll down to watch our signature solitaire gemstone zoom and rotate in real-time
          </p>
        </motion.div>

        <div className="sticky-diamond-container">
          {/* Sticky Fixed Left Showcase Box */}
          <div className="sticky-diamond-left">
            <div className="sticky-diamond-box" style={{ overflow: 'hidden', position: 'relative' }}>
              <div className="sticky-diamond-badge" style={{ zIndex: 10 }}>
                <Sparkles size={14} /> SIGNATURE SOLITAIRE ATELIER
              </div>

              {/* Scroll-Zoom Image */}
              <div style={{ width: '100%', height: '100%', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#0a0a0a' }}>
                <motion.img
                  src="/ornament-solitaire-ring.png"
                  alt="Signature Solitaire Diamond Ring"
                  style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    scale: imageScale,
                    rotate: imageRotate,
                    y: imageY,
                    display: 'block',
                  }}
                />
              </div>
            </div>
          </div>

          {/* Scrolling Narrative Cards */}
          <div className="narrative-cards-wrapper">
            <motion.div
              className="narrative-card-box"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
            >
              <span className="narrative-step-num">01. ARTISANAL FACETING</span>
              <h3 className="narrative-card-title">Hand-Cut Diamond Brilliance</h3>
              <p className="narrative-card-desc">
                Every solitaire diamond is cut with microscopic precision by master jewelers to maximize light refraction and fire, creating an unmatched radiant sparkle.
              </p>
              <div className="narrative-card-feature">
                <Gem size={16} /> Perfect Ideal Cut Ratio
              </div>
            </motion.div>

            <motion.div
              className="narrative-card-box"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
            >
              <span className="narrative-step-num">02. 18K SOLID GOLD BAND</span>
              <h3 className="narrative-card-title">Cast in Pure Recycled Gold</h3>
              <p className="narrative-card-desc">
                Our ring settings are forged from 18k solid gold, hand-buffed to a mirror polish that retains its deep warm golden lustre for a lifetime.
              </p>
              <div className="narrative-card-feature">
                <Award size={16} /> 100% Recycled Fine Metals
              </div>
            </motion.div>

            <motion.div
              className="narrative-card-box"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
            >
              <span className="narrative-step-num">03. ETHICAL & CERTIFIED</span>
              <h3 className="narrative-card-title">Kimberley Process Certified</h3>
              <p className="narrative-card-desc">
                We guarantee 100% conflict-free origin. Each diamond comes backed by a certificate of authenticity and our signature lifetime guarantee.
              </p>
              <div className="narrative-card-feature">
                <ShieldCheck size={16} /> Lifetime Certificate of Authenticity
              </div>
            </motion.div>

            <motion.div
              className="narrative-card-box"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.6 }}
            >
              <span className="narrative-step-num">04. MODERN HEIRLOOM</span>
              <h3 className="narrative-card-title">Crafted For Everyday Luxury</h3>
              <p className="narrative-card-desc">
                Engineered with comfortable ergonomic contours, designed to be worn every single day without losing its breathtaking allure.
              </p>
              <div className="narrative-card-feature">
                <ArrowRight size={16} /> Explore Custom Bespoke Rings
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
