'use client';

import React from 'react';
import { motion } from 'framer-motion';
import PageTransition from '../../components/PageTransition';
import AnimatedText from '../../components/AnimatedText';
import ImageReveal from '../../components/ImageReveal';
import BrandStory from '../../components/BrandStory';
import Newsletter from '../../components/Newsletter';
import { ShieldCheck, Gem, Award, Clock } from 'lucide-react';

export default function AboutPage() {
  return (
    <PageTransition>
      <div style={{ paddingTop: '80px', backgroundColor: 'var(--bg-pure)', minHeight: '100vh' }}>
        {/* 1. Massive Full-Bleed Premium Model Hero Image First */}
        <section
          style={{
            position: 'relative',
            height: '75vh',
            minHeight: '520px',
            width: '100%',
            display: 'flex',
            alignItems: 'flex-end',
            paddingBottom: '5rem',
            overflow: 'hidden',
            borderBottom: '1px solid var(--border-color)',
          }}
        >
          {/* Background Haute Couture Model Image */}
          <motion.div
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1.0, opacity: 1 }}
            transition={{ duration: 1.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: `url('/premium-model-jewelry.png')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center 20%',
              zIndex: 1,
            }}
          />

          {/* Dark Luxury Mask Overlay */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(to top, rgba(11, 7, 5, 0.95) 0%, rgba(11, 7, 5, 0.5) 50%, rgba(11, 7, 5, 0.2) 100%)',
              zIndex: 2,
            }}
          />

          {/* Hero Header Content */}
          <div className="container" style={{ position: 'relative', zIndex: 3, textAlign: 'center' }}>
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              style={{
                fontSize: '0.85rem',
                letterSpacing: '4px',
                color: 'var(--secondary-color)',
                textTransform: 'uppercase',
                marginBottom: '1rem',
                display: 'block',
                fontWeight: 600,
              }}
            >
              HAUTE COUTURE ATELIER PHILOSOPHY
            </motion.span>

            <AnimatedText
              text={`THE LEGACY OF KENZA GOLD`}
              el="h1"
              className="hero-title"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4.2rem)', textAlign: 'center', marginBottom: '1.2rem' }}
            />

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 0.9, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              style={{
                color: 'rgba(240, 235, 227, 0.85)',
                fontSize: '1.2rem',
                maxWidth: '680px',
                margin: '0 auto',
                lineHeight: '1.8',
              }}
            >
              Crafting haute couture elegance and defining luxury through solitaire diamond masterpieces modeled by global fashion icons since 1988.
            </motion.p>
          </div>
        </section>

        {/* 2. Smooth Text & Model Narrative Section */}
        <section className="section-padding" style={{ backgroundColor: 'var(--bg-pure)', borderBottom: '1px solid var(--border-color)' }}>
          <div className="container">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '5rem', alignItems: 'center' }}>
              {/* Image Reveal Column */}
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9 }}
              >
                <ImageReveal
                  src="/collection-model-dark.png"
                  alt="High Fashion Model Wearing Solitaire Fine Jewelry"
                  aspectRatio="aspect-[4/5]"
                />
              </motion.div>

              {/* Text Narrative Column */}
              <div>
                <motion.span
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  style={{
                    fontSize: '0.8rem',
                    letterSpacing: '3px',
                    color: 'var(--secondary-color)',
                    textTransform: 'uppercase',
                    marginBottom: '1rem',
                    display: 'block',
                    fontWeight: 600,
                  }}
                >
                  HIGH FASHION MASTERY
                </motion.span>

                <AnimatedText
                  text={`ARTISAN PRECISION & HAUTE COUTURE SILHOUETTES`}
                  el="h2"
                  className="section-title"
                  style={{ textAlign: 'left', fontSize: '2.4rem', marginBottom: '1.5rem', lineHeight: '1.2' }}
                />

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 0.9, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  style={{
                    fontSize: '1.1rem',
                    lineHeight: '1.85',
                    color: 'var(--text-light)',
                    marginBottom: '1.5rem',
                  }}
                >
                  Every Kenza Gold creation originates in our private studio atelier, where master jewelers with decades of lineage forge 18K solid gold alongside hand-cut solitaire diamonds.
                </motion.p>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 0.9, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: 0.4 }}
                  style={{
                    fontSize: '1.1rem',
                    lineHeight: '1.85',
                    color: 'var(--text-light)',
                  }}
                >
                  Modeled by haute couture runway icons, our pieces are crafted in limited annual editions to preserve unmatched rarity, weight, and luminescent perfection.
                </motion.p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. Four Feature Pillars with Smooth Staggered Animation */}
        <section className="section-padding" style={{ backgroundColor: 'var(--bg-soft)', borderBottom: '1px solid var(--border-color)' }}>
          <div className="container">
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
                }}
              >
                OUR STANDARDS OF EXCELLENCE
              </span>
              <h2 className="section-title">THE FOUR ATELIER PILLARS</h2>
            </motion.div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2.5rem' }}>
              {[
                {
                  icon: Gem,
                  title: 'KIMBERLEY DIAMONDS',
                  desc: 'Every solitaire diamond is 100% Kimberley Process certified, ethically extracted from conflict-free mines.',
                },
                {
                  icon: Award,
                  title: '18K RECYCLED GOLD',
                  desc: 'Forged exclusively with certified 100% recycled 18K solid yellow and white gold alloys.',
                },
                {
                  icon: ShieldCheck,
                  title: 'LIFETIME ATELIER CARE',
                  desc: 'Complementary annual ultrasonic cleaning, claw inspection, and bespoke resizing for life.',
                },
                {
                  icon: Clock,
                  title: 'SMALL-BATCH EDITIONS',
                  desc: 'Hand-cast in numbered limited batches to guarantee microscopic precision and rarity.',
                },
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 35 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.12, duration: 0.7 }}
                  style={{
                    padding: '3rem 2rem',
                    background: 'var(--bg-pure)',
                    border: '1px solid var(--border-color)',
                    textAlign: 'center',
                    transition: 'border-color 0.3s ease, transform 0.3s ease',
                  }}
                  whileHover={{ borderColor: 'var(--secondary-color)', y: -6 }}
                >
                  <item.icon size={36} style={{ color: 'var(--secondary-color)', marginBottom: '1.4rem' }} />
                  <h3 style={{ fontSize: '1.05rem', letterSpacing: '2px', marginBottom: '0.9rem', color: 'var(--text-dark)' }}>
                    {item.title}
                  </h3>
                  <p style={{ fontSize: '0.92rem', color: 'var(--text-light)', lineHeight: '1.7' }}>{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Main Brand Story Section */}
        <BrandStory />

        {/* 5. Newsletter Section */}
        <Newsletter />
      </div>
    </PageTransition>
  );
}
