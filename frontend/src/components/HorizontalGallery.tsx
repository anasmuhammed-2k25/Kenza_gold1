'use client';

import React from 'react';
import { motion } from 'framer-motion';

const GALLERY_ITEMS = [
  {
    title: 'THE SOLITAIRE ICON',
    category: 'HAUTE COUTURE MODEL',
    image: '/collection-model-dark.png',
  },
  {
    title: 'EMERALD PAVILION',
    category: 'EDITORIAL CAMPAIGN',
    image: '/premium-model-jewelry.png',
  },
  {
    title: 'CELESTE LOOKBOOK',
    category: 'ATELIER LOOKBOOK',
    image: '/aesthetic-hero.png',
  },
  {
    title: 'VERONA GOLD EDITION',
    category: 'GOLD STATEMENT MODEL',
    image: '/luxury-elegance.png',
  },
];

export default function HorizontalGallery() {
  return (
    <section
      className="section-padding"
      style={{
        backgroundColor: 'var(--bg-pure)',
        borderTop: '1px solid var(--border-color)',
        borderBottom: '1px solid var(--border-color)',
        overflow: 'hidden',
      }}
    >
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
            EDITORIAL LOOKBOOK CAMPAIGN
          </span>
          <h2 className="section-title">THE MODEL ARCHIVE</h2>
        </motion.div>

        {/* Gallery Grid */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
            gap: '2rem',
          }}
        >
          {GALLERY_ITEMS.map((item, idx) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.12, duration: 0.8 }}
              className="category-card-box"
              style={{ height: '460px' }}
            >
              <img src={item.image} alt={item.title} />
              <div className="category-box-overlay">
                <span className="category-box-subtitle">{item.category}</span>
                <h3 className="category-box-title">{item.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
