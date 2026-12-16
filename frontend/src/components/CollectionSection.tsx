'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { ChevronLeft, ChevronRight, Sparkles, ArrowRight } from 'lucide-react';
import ImageReveal from './ImageReveal';
import AnimatedText from './AnimatedText';

const SLIDE_ITEMS = [
  {
    id: 1,
    title: 'THE SOLITAIRE MASTERPIECE RING',
    category: '18K SOLID GOLD • HAND-CUT SOLITAIRE',
    price: '$3,450',
    description: 'Forged from pure 18K recycled gold with a flawless hand-cut solitaire diamond setting.',
    image: '/ornament-solitaire-ring.png',
    badge: 'SIGNATURE PIECE',
  },
  {
    id: 2,
    title: 'ROYAL EMERALD PAVILION NECKLACE',
    category: '18K YELLOW GOLD • SOLITAIRE EMERALD',
    price: '$5,200',
    description: 'Hand-crafted solid gold chain featuring a radiant emerald-cut green gemstone with pavé diamond halo.',
    image: '/ornament-emerald-pendant.png',
    badge: 'ATELIER EXCLUSIVE',
  },
  {
    id: 3,
    title: 'CELESTE DIAMOND DROP EARRINGS',
    category: '18K WHITE GOLD • PAVÉ DIAMONDS',
    price: '$2,750',
    description: 'Cascade diamond drop earrings designed with microscopic setting precision for unmatched fire.',
    image: '/ornament-diamond-earrings.png',
    badge: 'EDITORIAL FAVORITE',
  },
  {
    id: 4,
    title: 'VERONA SOLID GOLD WRIST CUFF',
    category: '18K RECYCLED GOLD • STATEMENT BANGLE',
    price: '$4,100',
    description: 'Hand-buffed mirror finish solid 18K gold wrist cuff with subtle embedded diamond accents.',
    image: '/ornament-gold-cuff.png',
    badge: 'NEW ARRIVAL',
  },
];

export default function CollectionSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Timed Sliding mechanism: automatically slides items every 3.5s
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDE_ITEMS.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [isPaused]);

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % SLIDE_ITEMS.length);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + SLIDE_ITEMS.length) % SLIDE_ITEMS.length);
  };

  return (
    <section
      className="section-padding"
      style={{
        position: 'relative',
        backgroundImage: `url('/fixed-atelier-bg.png')`,
        backgroundAttachment: 'fixed',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        borderTop: '1px solid var(--border-color)',
        borderBottom: '1px solid var(--border-color)',
        overflow: 'hidden',
      }}
    >
      {/* Full Fixed Background Overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `
            linear-gradient(to bottom, rgba(5, 5, 5, 0.90) 0%, rgba(5, 5, 5, 0.82) 50%, rgba(5, 5, 5, 0.92) 100%),
            radial-gradient(circle at 50% 50%, rgba(197, 160, 89, 0.08) 0%, transparent 70%)
          `,
          pointerEvents: 'none',
        }}
      />

      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        {/* Asymmetric Split Layout 1 - Dark Luxury Model Image */}
        <div className="split-wrapper" style={{ marginBottom: '7rem', alignItems: 'center' }}>
          <div className="split-text">
            <span
              style={{
                fontSize: '0.8rem',
                letterSpacing: '3.5px',
                color: 'var(--secondary-color)',
                textTransform: 'uppercase',
                marginBottom: '1rem',
                display: 'block',
                fontWeight: 600,
              }}
            >
              HIGH FASHION EDITORIAL
            </span>
            <AnimatedText
              text={`ELEGANCE\nREDEFINED`}
              el="h2"
              className="section-title"
              style={{ textAlign: 'left', marginBottom: '1.5rem' }}
            />
            <p className="split-desc" style={{ fontSize: '1.05rem', lineHeight: '1.8', color: 'var(--text-light)', marginBottom: '2rem' }}>
              Discover the perfect harmony of timeless tradition and modern haute couture.
              Our signature model collection brings you intricately hand-cut solitaire diamonds and 18K solid gold bands, styled for contemporary luxury.
            </p>
            <Link href="/shop" className="btn-primary">
              VIEW THE COLLECTION
            </Link>
          </div>

          <div
            className="split-image-container"
            style={{
              position: 'relative',
              border: '1px solid rgba(197, 160, 89, 0.3)',
              boxShadow: '0 20px 50px rgba(0,0,0,0.8), 0 0 30px rgba(197, 160, 89, 0.1)',
            }}
          >
            <ImageReveal
              src="/collection-model-dark.png"
              alt="High Fashion Dark Luxury Model Wearing Solitaire Diamond Necklace"
              aspectRatio="aspect-[4/5]"
            />
          </div>
        </div>

        {/* Asymmetric Split Layout 2 - Reverse position Dark Solitaire Atelier with Jewellery Image */}
        <div className="split-wrapper" style={{ flexDirection: 'row-reverse', alignItems: 'center', marginBottom: '7rem' }}>
          <div className="split-text">
            <span
              style={{
                fontSize: '0.8rem',
                letterSpacing: '3.5px',
                color: 'var(--secondary-color)',
                textTransform: 'uppercase',
                marginBottom: '1rem',
                display: 'block',
                fontWeight: 600,
              }}
            >
              HAUTE COUTURE ATELIER
            </span>
            <AnimatedText
              text={`MASTERPIECES\nFOR ETERNITY`}
              el="h2"
              className="section-title"
              style={{ textAlign: 'left', marginBottom: '1.5rem' }}
            />
            <p className="split-desc" style={{ fontSize: '1.05rem', lineHeight: '1.8', color: 'var(--text-light)', marginBottom: '2rem' }}>
              Forged in small artisanal batches, our high jewelry pieces are designed to elevate your individual presence.
              From rare antique diamond silhouettes to hand-buffed 18K gold cuffs, every piece commands understated luxury.
            </p>
            <Link href="/about" className="btn-secondary">
              OUR ATELIER PROCESS
            </Link>
          </div>

          <div
            className="split-image-container"
            style={{
              position: 'relative',
              border: '1px solid rgba(197, 160, 89, 0.4)',
              boxShadow: '0 20px 50px rgba(0,0,0,0.9), 0 0 35px rgba(197, 160, 89, 0.2)',
              overflow: 'hidden',
            }}
          >
            <ImageReveal
              src="/atelier-jewelry-masterpiece.png"
              alt="Atelier Solitaire Diamond Jewellery Masterpiece"
              aspectRatio="aspect-[4/5]"
            />
          </div>
        </div>

        {/* Timed Auto-Sliding Luxury Showcase Section ("slide time the items only slide fix the animation") */}
        <div
          style={{
            background: 'rgba(10, 10, 10, 0.65)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            border: '1px solid rgba(197, 160, 89, 0.25)',
            padding: '3.5rem 3rem',
            position: 'relative',
            boxShadow: '0 30px 60px rgba(0,0,0,0.6)',
          }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Section Header */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-end',
              marginBottom: '2.5rem',
              borderBottom: '1px solid rgba(197, 160, 89, 0.15)',
              paddingBottom: '1.5rem',
              flexWrap: 'wrap',
              gap: '1rem',
            }}
          >
            <div>
              <span
                style={{
                  fontSize: '0.78rem',
                  letterSpacing: '3px',
                  color: 'var(--secondary-color)',
                  textTransform: 'uppercase',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px',
                  fontWeight: 600,
                  marginBottom: '0.4rem',
                }}
              >
                <Sparkles size={14} /> TIMED SLIDING SHOWCASE
              </span>
              <h3
                style={{
                  fontFamily: 'var(--font-heading)',
                  fontSize: 'clamp(1.5rem, 3vw, 2.2rem)',
                  color: 'var(--text-dark)',
                  letterSpacing: '2px',
                }}
              >
                SIGNATURE ATELIER ITEMS
              </h3>
            </div>

            {/* Slider Navigation & Timer Indicators */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
              {/* Progress Dots */}
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                {SLIDE_ITEMS.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentSlide(idx)}
                    aria-label={`Go to slide ${idx + 1}`}
                    style={{
                      height: '3px',
                      width: currentSlide === idx ? '28px' : '10px',
                      backgroundColor: currentSlide === idx ? 'var(--secondary-color)' : 'rgba(255, 255, 255, 0.2)',
                      border: 'none',
                      cursor: 'pointer',
                      transition: 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
                      padding: 0,
                    }}
                  />
                ))}
              </div>

              {/* Prev / Next Buttons */}
              <div style={{ display: 'flex', gap: '0.6rem' }}>
                <button
                  onClick={handlePrev}
                  aria-label="Previous slide"
                  style={{
                    background: 'transparent',
                    border: '1px solid rgba(197, 160, 89, 0.3)',
                    color: 'var(--secondary-color)',
                    width: '42px',
                    height: '42px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                  }}
                >
                  <ChevronLeft size={20} />
                </button>
                <button
                  onClick={handleNext}
                  aria-label="Next slide"
                  style={{
                    background: 'transparent',
                    border: '1px solid rgba(197, 160, 89, 0.3)',
                    color: 'var(--secondary-color)',
                    width: '42px',
                    height: '42px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                  }}
                >
                  <ChevronRight size={20} />
                </button>
              </div>
            </div>
          </div>

          {/* Sliding Items Showcase Track ("only slide fix the animation") */}
          <div style={{ position: 'relative', minHeight: '380px', overflow: 'hidden' }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={SLIDE_ITEMS[currentSlide].id}
                initial={{ opacity: 0, x: 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -60 }}
                transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
                style={{
                  display: 'grid',
                  gridTemplateColumns: '1fr 1.2fr',
                  gap: '3rem',
                  alignItems: 'center',
                }}
              >
                {/* Slide Item Image Box */}
                <div
                  style={{
                    position: 'relative',
                    aspectRatio: '4/3',
                    border: '1px solid rgba(197, 160, 89, 0.3)',
                    overflow: 'hidden',
                  }}
                >
                  <img
                    src={SLIDE_ITEMS[currentSlide].image}
                    alt={SLIDE_ITEMS[currentSlide].title}
                    style={{
                      width: '100%',
                      height: '100%',
                      objectFit: 'cover',
                      transition: 'transform 0.8s ease',
                    }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      top: '12px',
                      left: '12px',
                      background: 'rgba(5, 5, 5, 0.85)',
                      border: '1px solid var(--secondary-color)',
                      color: 'var(--secondary-color)',
                      padding: '4px 12px',
                      fontSize: '0.7rem',
                      letterSpacing: '2px',
                      textTransform: 'uppercase',
                      fontWeight: 600,
                    }}
                  >
                    {SLIDE_ITEMS[currentSlide].badge}
                  </div>
                </div>

                {/* Slide Item Content */}
                <div>
                  <span
                    style={{
                      fontSize: '0.8rem',
                      letterSpacing: '2.5px',
                      color: 'var(--secondary-color)',
                      textTransform: 'uppercase',
                      display: 'block',
                      marginBottom: '0.8rem',
                      fontWeight: 500,
                    }}
                  >
                    {SLIDE_ITEMS[currentSlide].category}
                  </span>
                  <h4
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: 'clamp(1.6rem, 2.8vw, 2.4rem)',
                      color: 'var(--text-dark)',
                      letterSpacing: '1.5px',
                      marginBottom: '1rem',
                      lineHeight: '1.2',
                    }}
                  >
                    {SLIDE_ITEMS[currentSlide].title}
                  </h4>
                  <p
                    style={{
                      fontSize: '1.05rem',
                      lineHeight: '1.8',
                      color: 'var(--text-light)',
                      marginBottom: '1.8rem',
                      maxWidth: '520px',
                    }}
                  >
                    {SLIDE_ITEMS[currentSlide].description}
                  </p>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: '2rem',
                    }}
                  >
                    <span
                      style={{
                        fontFamily: 'var(--font-heading)',
                        fontSize: '1.8rem',
                        color: 'var(--secondary-color)',
                        letterSpacing: '1px',
                      }}
                    >
                      {SLIDE_ITEMS[currentSlide].price}
                    </span>
                    <Link
                      href="/shop"
                      className="btn-primary"
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                    >
                      EXPLORE PIECE <ArrowRight size={14} />
                    </Link>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Auto-Slide Timing Progress Line */}
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              width: '100%',
              height: '2px',
              background: 'rgba(197, 160, 89, 0.15)',
            }}
          >
            <motion.div
              key={currentSlide + (isPaused ? '-paused' : '-active')}
              initial={{ width: '0%' }}
              animate={{ width: isPaused ? '0%' : '100%' }}
              transition={{ duration: isPaused ? 0 : 3.5, ease: 'linear' }}
              style={{
                height: '100%',
                backgroundColor: 'var(--secondary-color)',
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
