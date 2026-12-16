'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Sparkles, Box, Crown, ArrowRight } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { PRODUCTS } from '../lib/products';
import dynamic from 'next/dynamic';

const ThreeCanvas = dynamic(() => import('./ThreeCanvas'), { ssr: false });

export default function SearchOverlay() {
  const { isSearchOpen, setIsSearchOpen, addToCart } = useCart();
  const [query, setQuery] = useState('');
  const [show3D, setShow3D] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input when opened & setup ESC key listener
  useEffect(() => {
    if (isSearchOpen) {
      setTimeout(() => inputRef.current?.focus(), 150);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isSearchOpen) {
        setIsSearchOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isSearchOpen, setIsSearchOpen]);

  const filteredProducts = query.trim()
    ? PRODUCTS.filter(
        (p) =>
          p.title.toLowerCase().includes(query.toLowerCase()) ||
          p.category.toLowerCase().includes(query.toLowerCase()) ||
          p.material.toLowerCase().includes(query.toLowerCase())
      )
    : PRODUCTS.slice(0, 6); // Default showcase pieces if query empty

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: 'easeInOut' }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9995,
            background: 'rgba(5, 5, 7, 0.96)',
            backdropFilter: 'blur(20px)',
            display: 'flex',
            flexDirection: 'column',
          }}
        >
          {/* Top Header Bar */}
          <div
            style={{
              padding: '1.6rem 3rem',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              borderBottom: '1px solid rgba(197, 160, 89, 0.2)',
              background: 'rgba(0, 0, 0, 0.4)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Crown size={20} color="var(--secondary-color)" />
              <span
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: '1.15rem',
                  letterSpacing: '3px',
                  color: 'var(--secondary-color)',
                  fontWeight: 500,
                }}
              >
                KENZA ATELIER SEARCH
              </span>
            </div>

            <button
              onClick={() => setIsSearchOpen(false)}
              aria-label="Close search"
              style={{
                background: 'rgba(197, 160, 89, 0.08)',
                border: '1px solid rgba(197, 160, 89, 0.3)',
                color: 'var(--text-dark)',
                cursor: 'pointer',
                padding: '8px 16px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                fontSize: '0.78rem',
                letterSpacing: '1.5px',
                textTransform: 'uppercase',
                transition: 'all 0.3s ease',
              }}
            >
              <span>ESC</span>
              <X size={18} />
            </button>
          </div>

          {/* Search Main Grid */}
          <div
            className="container"
            style={{
              maxWidth: '1380px',
              padding: '2.5rem 3rem',
              flex: 1,
              display: 'grid',
              gridTemplateColumns: '1.2fr 0.95fr',
              gap: '4rem',
              alignItems: 'start',
              overflow: 'hidden',
              maxHeight: 'calc(100vh - 80px)',
            }}
          >
            {/* Left Column: Input, Quick Categories, and Results */}
            <div style={{ display: 'flex', flexDirection: 'column', height: '100%', overflow: 'hidden' }}>
              {/* Animated Search Bar Box */}
              <div
                style={{
                  position: 'relative',
                  width: '100%',
                  background: 'rgba(15, 15, 18, 0.8)',
                  border: '1px solid rgba(197, 160, 89, 0.4)',
                  padding: '4px 16px',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.5), inset 0 0 15px rgba(197,160,89,0.05)',
                  transition: 'border-color 0.3s ease',
                }}
              >
                <Search
                  size={24}
                  style={{
                    position: 'absolute',
                    left: '18px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    color: 'var(--secondary-color)',
                  }}
                />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="SEARCH RINGS, DIAMONDS, NECKLACES..."
                  style={{
                    width: '100%',
                    padding: '1.1rem 1rem 1.1rem 3.2rem',
                    fontSize: '1.15rem',
                    fontFamily: 'var(--font-heading)',
                    letterSpacing: '2px',
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--text-dark)',
                    outline: 'none',
                  }}
                />
              </div>

              {/* Popular Category Chips */}
              <div style={{ marginTop: '1.8rem' }}>
                <p
                  style={{
                    fontSize: '0.72rem',
                    letterSpacing: '2.5px',
                    color: 'var(--secondary-color)',
                    textTransform: 'uppercase',
                    marginBottom: '0.8rem',
                    fontWeight: 600,
                  }}
                >
                  POPULAR SEARCHES
                </p>
                <div style={{ display: 'flex', gap: '0.7rem', flexWrap: 'wrap' }}>
                  {['Rings', 'Necklaces', 'Earrings', 'Bracelets', 'Solitaire', 'Emerald'].map((term) => (
                    <motion.button
                      key={term}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setQuery(term)}
                      style={{
                        background: query.toLowerCase() === term.toLowerCase() ? 'var(--secondary-color)' : 'rgba(197, 160, 89, 0.08)',
                        border: '1px solid rgba(197, 160, 89, 0.35)',
                        color: query.toLowerCase() === term.toLowerCase() ? '#000000' : 'var(--text-dark)',
                        padding: '6px 16px',
                        fontSize: '0.75rem',
                        letterSpacing: '1.5px',
                        textTransform: 'uppercase',
                        cursor: 'pointer',
                        transition: 'all 0.3s ease',
                        fontWeight: query.toLowerCase() === term.toLowerCase() ? 600 : 400,
                      }}
                    >
                      {term}
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* Scrollable Results Area */}
              <div
                style={{
                  marginTop: '1.8rem',
                  flex: 1,
                  maxHeight: 'calc(100vh - 270px)',
                  overflowY: 'auto',
                  paddingRight: '0.8rem',
                }}
              >
                <p
                  style={{
                    fontSize: '0.72rem',
                    letterSpacing: '2px',
                    color: 'var(--secondary-color)',
                    textTransform: 'uppercase',
                    marginBottom: '1.2rem',
                    fontWeight: 600,
                  }}
                >
                  {query ? `${filteredProducts.length} PIECES FOUND FOR "${query.toUpperCase()}"` : 'CURATED HIGHLIGHTS'}
                </p>

                {filteredProducts.length > 0 ? (
                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
                      gap: '1.2rem',
                    }}
                  >
                    {filteredProducts.map((product) => (
                      <motion.div
                        key={product.id || product._id}
                        initial={{ opacity: 0, y: 12 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.25 }}
                        whileHover={{ y: -4 }}
                        style={{
                          background: 'rgba(18, 18, 22, 0.9)',
                          border: '1px solid rgba(197, 160, 89, 0.25)',
                          display: 'flex',
                          flexDirection: 'column',
                          overflow: 'hidden',
                        }}
                      >
                        <div style={{ height: '150px', overflow: 'hidden', position: 'relative' }}>
                          <img
                            src={product.image}
                            alt={product.title}
                            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                          />
                        </div>

                        <div style={{ padding: '0.9rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
                          <span style={{ fontSize: '0.65rem', color: 'var(--secondary-color)', letterSpacing: '1.5px', textTransform: 'uppercase' }}>
                            {product.category}
                          </span>
                          <h4
                            style={{
                              fontSize: '0.88rem',
                              margin: '0.3rem 0',
                              color: 'var(--text-dark)',
                              fontFamily: 'var(--font-heading)',
                              lineHeight: '1.3',
                            }}
                          >
                            {product.title}
                          </h4>

                          <div
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              alignItems: 'center',
                              marginTop: 'auto',
                              paddingTop: '0.6rem',
                            }}
                          >
                            <span style={{ fontWeight: 600, color: '#FFFFFF', fontSize: '0.92rem' }}>
                              ${product.price}
                            </span>
                            <button
                              onClick={() => {
                                addToCart(product);
                                setIsSearchOpen(false);
                              }}
                              style={{
                                background: 'var(--secondary-color)',
                                color: '#000000',
                                border: 'none',
                                padding: '6px 12px',
                                fontSize: '0.72rem',
                                letterSpacing: '1.5px',
                                cursor: 'pointer',
                                fontWeight: 600,
                                textTransform: 'uppercase',
                              }}
                            >
                              + BAG
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div style={{ padding: '3rem 0', textAlign: 'center', color: 'var(--text-light)', fontSize: '0.9rem' }}>
                    No luxury pieces match "{query}". Try searching for Rings, Necklaces, or Diamonds.
                  </div>
                )}
              </div>
            </div>

            {/* Right Column: Animated Haute Couture Model & 3D Interactive Showcase */}
            <div className="d-desktop" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
              <div style={{ width: '100%', maxWidth: '420px', marginBottom: '1rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.75rem', letterSpacing: '2px', color: 'var(--secondary-color)', textTransform: 'uppercase' }}>
                  {show3D ? 'INTERACTIVE 3D MODEL' : 'EDITORIAL MODEL PREVIEW'}
                </span>
                <button
                  onClick={() => setShow3D(!show3D)}
                  style={{
                    background: 'rgba(197, 160, 89, 0.15)',
                    border: '1px solid var(--secondary-color)',
                    color: 'var(--secondary-color)',
                    padding: '4px 12px',
                    fontSize: '0.7rem',
                    letterSpacing: '1.5px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    textTransform: 'uppercase',
                  }}
                >
                  <Box size={14} /> {show3D ? 'PHOTO EDITORIAL' : '3D INTERACTIVE'}
                </button>
              </div>

              {/* Animated Model Container Frame */}
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                style={{
                  position: 'relative',
                  width: '100%',
                  maxWidth: '420px',
                  height: '480px',
                  borderRadius: '2px',
                  overflow: 'hidden',
                  border: '1px solid rgba(197, 160, 89, 0.45)',
                  boxShadow: '0 25px 60px rgba(0,0,0,0.85), 0 0 30px rgba(197, 160, 89, 0.2)',
                  background: 'rgba(10, 10, 12, 0.95)',
                }}
              >
                {show3D ? (
                  <div style={{ width: '100%', height: '100%' }}>
                    <ThreeCanvas scrollProgress={0.2} />
                  </div>
                ) : (
                  <>
                    <motion.img
                      src="/collection-model-dark.png"
                      alt="Haute Couture Fine Jewelry Model"
                      animate={{
                        scale: [1, 1.04, 1],
                      }}
                      transition={{
                        duration: 12,
                        repeat: Infinity,
                        repeatType: 'reverse',
                        ease: 'easeInOut',
                      }}
                      style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                    />
                    {/* Glowing Sparkle Overlay */}
                    <div
                      style={{
                        position: 'absolute',
                        top: '1rem',
                        right: '1rem',
                        background: 'rgba(0, 0, 0, 0.65)',
                        border: '1px solid var(--secondary-color)',
                        padding: '6px 12px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '6px',
                        color: 'var(--secondary-color)',
                        fontSize: '0.68rem',
                        letterSpacing: '1.5px',
                        textTransform: 'uppercase',
                        backdropFilter: 'blur(8px)',
                      }}
                    >
                      <Sparkles size={13} /> HAUTE COUTURE 2026
                    </div>
                  </>
                )}

                {/* Dark Vignette Overlay with Info */}
                <div
                  style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to top, rgba(8, 6, 5, 0.95) 0%, rgba(8, 6, 5, 0.25) 55%, transparent 100%)',
                    pointerEvents: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'flex-end',
                    padding: '1.8rem',
                  }}
                >
                  <span
                    style={{
                      fontSize: '0.7rem',
                      letterSpacing: '3px',
                      color: 'var(--secondary-color)',
                      textTransform: 'uppercase',
                      marginBottom: '0.4rem',
                      fontWeight: 600,
                    }}
                  >
                    KENZA GOLD &amp; DIAMONDS
                  </span>
                  <h3
                    style={{
                      fontSize: '1.2rem',
                      color: '#ffffff',
                      fontFamily: 'var(--font-heading)',
                      fontWeight: 400,
                      lineHeight: '1.3',
                      letterSpacing: '1px',
                      margin: 0,
                    }}
                  >
                    SIGNATURE MASTERPIECE COLLECTION
                  </h3>
                  <p
                    style={{
                      fontSize: '0.78rem',
                      color: 'var(--text-light)',
                      marginTop: '0.4rem',
                      margin: '0.4rem 0 0 0',
                      letterSpacing: '0.5px',
                    }}
                  >
                    Explore 18K Solid Gold &amp; Certified Solitaire Diamonds
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
