'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProductCard from './ProductCard';
import { PRODUCTS, CATEGORIES, Product } from '../lib/products';

export default function ProductGrid({ 
  initialCategory = 'All',
  products = PRODUCTS 
}: { 
  initialCategory?: string;
  products?: Product[];
}) {
  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);

  const displayList = products && products.length > 0 ? products : PRODUCTS;

  const filteredProducts =
    selectedCategory === 'All'
      ? displayList
      : displayList.filter((p) => p.category === selectedCategory);

  return (
    <section className="best-sellers section-padding">
      <div className="container">
        {/* Header Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ textAlign: 'center', marginBottom: '3rem' }}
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
            FINE ATELIER PIECES
          </span>
          <h2 className="section-title">THE ATELIER COLLECTION</h2>
        </motion.div>

        {/* Category Filter Tabs */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
            gap: '1.5rem',
            marginBottom: '3.5rem',
            flexWrap: 'wrap',
          }}
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              style={{
                background: selectedCategory === cat ? 'var(--secondary-color)' : 'transparent',
                color: selectedCategory === cat ? '#000000' : 'var(--text-dark)',
                border: '1px solid',
                borderColor: selectedCategory === cat ? 'var(--secondary-color)' : 'var(--border-color)',
                padding: '10px 24px',
                fontSize: '0.8rem',
                letterSpacing: '2px',
                textTransform: 'uppercase',
                cursor: 'pointer',
                transition: 'all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                fontWeight: selectedCategory === cat ? 600 : 400,
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Product Box Grid */}
        <div className="products-grid-fullbox">
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, idx) => (
              <motion.div
                key={product._id || product.id || `product-${idx}`}
                layout
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
