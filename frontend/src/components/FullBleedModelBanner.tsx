'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import AnimatedText from './AnimatedText';

export default function FullBleedModelBanner() {
  return (
    <section
      style={{
        position: 'relative',
        width: '100%',
        height: '85vh',
        minHeight: '600px',
        overflow: 'hidden',
        borderTop: '1px solid var(--border-color)',
        borderBottom: '1px solid var(--border-color)',
      }}
    >
      {/* Generated Premium Model Jewelry Background */}
      <motion.div
        initial={{ scale: 1.1 }}
        whileInView={{ scale: 1.0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `url('/premium-model-jewelry.png')`,
          backgroundSize: 'cover',
          backgroundPosition: 'center 30%',
        }}
      />

      {/* Cinematic Dark Gradient Overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `
            linear-gradient(to top, rgba(5, 5, 5, 0.95) 0%, rgba(5, 5, 5, 0.4) 50%, rgba(5, 5, 5, 0.85) 100%),
            radial-gradient(circle at center, transparent 30%, rgba(5, 5, 5, 0.7) 100%)
          `,
        }}
      />

      {/* Content Container */}
      <div
        className="container"
        style={{
          position: 'relative',
          zIndex: 10,
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: '0 2rem',
        }}
      >
        <span
          style={{
            fontSize: '0.85rem',
            letterSpacing: '4px',
            color: 'var(--secondary-color)',
            textTransform: 'uppercase',
            marginBottom: '1.2rem',
            display: 'block',
          }}
        >
          2026 HAUTE COUTURE CAMPAIGN
        </span>

        <AnimatedText
          text={`PURE ATELIER BRILLIANCE`}
          el="h2"
          className="section-title"
          style={{ fontSize: '3.5rem', textTransform: 'uppercase', marginBottom: '1.5rem' }}
        />

        <p
          style={{
            maxWidth: '650px',
            fontSize: '1.15rem',
            color: 'var(--text-light)',
            lineHeight: '1.8',
            marginBottom: '2.5rem',
          }}
        >
          "Jewelry is the ultimate expression of personal radiance — timeless, intimate, and forever unforgettable."
        </p>

        <Link
          href="/shop"
          className="btn-secondary"
          style={{
            padding: '16px 40px',
            fontSize: '0.85rem',
            letterSpacing: '3px',
            background: 'var(--secondary-color)',
            color: '#000000',
            borderColor: 'var(--secondary-color)',
            fontWeight: 600,
          }}
        >
          EXPLORE MODEL CAMPAIGN
        </Link>
      </div>
    </section>
  );
}
