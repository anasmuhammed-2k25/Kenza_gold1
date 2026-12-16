'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import PageTransition from '../../components/PageTransition';
import AnimatedText from '../../components/AnimatedText';
import ProductGrid from '../../components/ProductGrid';
import Newsletter from '../../components/Newsletter';
import { Product } from '../../lib/products';

export default function ShopPage() {
  const [dbProducts, setDbProducts] = useState<Product[]>([]);

  useEffect(() => {
    const fetchDbProducts = async () => {
      try {
        const API_URL = process.env.NEXT_PUBLIC_API_URL || process.env.VITE_API_URL || 'http://localhost:5000';
        const res = await fetch(`${API_URL}/api/products`);
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0) {
            setDbProducts(data);
          }
        }
      } catch (err) {
        console.error('Error fetching database products in Shop page:', err);
      }
    };
    fetchDbProducts();
  }, []);

  return (
    <PageTransition>
      <div style={{ paddingTop: '80px', backgroundColor: 'var(--bg-pure)', minHeight: '100vh' }}>
        {/* Full-Bleed Cinematic Collection Banner */}
        <section
          style={{
            position: 'relative',
            height: '65vh',
            minHeight: '480px',
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            overflow: 'hidden',
            borderBottom: '1px solid var(--border-color)',
          }}
        >
          {/* Animated Full-Width Background Image */}
          <motion.div
            initial={{ scale: 1.1 }}
            animate={{ scale: 1.0 }}
            transition={{ duration: 2, ease: [0.25, 0.46, 0.45, 0.94] }}
            style={{
              position: 'absolute',
              inset: 0,
              backgroundImage: `url('/premium-model-jewelry.png')`,
              backgroundSize: 'cover',
              backgroundPosition: 'center 25%',
              zIndex: 1,
            }}
          />

          {/* Dark Luxury Gradient Overlay */}
          <div
            style={{
              position: 'absolute',
              inset: 0,
              background: 'linear-gradient(90deg, rgba(11, 7, 5, 0.92) 0%, rgba(11, 7, 5, 0.65) 50%, rgba(11, 7, 5, 0.3) 100%)',
              zIndex: 2,
            }}
          />

          {/* Editorial Content Overlay */}
          <div className="container" style={{ position: 'relative', zIndex: 3 }}>
            <div style={{ maxWidth: '640px' }}>
              <motion.span
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                style={{
                  fontSize: '0.8rem',
                  letterSpacing: '4px',
                  color: 'var(--secondary-color)',
                  textTransform: 'uppercase',
                  marginBottom: '1rem',
                  display: 'block',
                  fontWeight: 600,
                }}
              >
                HAUTE COUTURE CATALOGUE
              </motion.span>

              <AnimatedText
                text={`THE ATELIER\nCOLLECTION`}
                el="h1"
                className="hero-title"
                style={{
                  fontSize: '3.8rem',
                  textAlign: 'left',
                  lineHeight: '1.08',
                  marginBottom: '1.5rem',
                  color: '#ffffff',
                }}
              />

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 0.9, y: 0 }}
                transition={{ duration: 0.8, delay: 0.5 }}
                style={{
                  color: 'rgba(240, 235, 227, 0.85)',
                  fontSize: '1.15rem',
                  lineHeight: '1.8',
                  maxWidth: '520px',
                }}
              >
                Explore our full catalogue of 18K solid yellow gold rings, solitaire diamonds, Colombian emerald pendants, and hand-finished cuffs.
              </motion.p>
            </div>
          </div>
        </section>

        {/* Product Grid Showcase */}
        <ProductGrid products={dbProducts} />

        {/* Newsletter Section */}
        <Newsletter />
      </div>
    </PageTransition>
  );
}
