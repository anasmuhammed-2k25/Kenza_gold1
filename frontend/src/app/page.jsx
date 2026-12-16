'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import ProductCard from '../components/ProductCard';
import { PRODUCTS } from '../lib/products';

import Hero from '../components/Hero';
import BrandStory from '../components/BrandStory';
import Sticky3DShowcase from '../components/Sticky3DShowcase';
import CollectionSection from '../components/CollectionSection';
import FullBleedModelBanner from '../components/FullBleedModelBanner';
import HorizontalGallery from '../components/HorizontalGallery';
import Newsletter from '../components/Newsletter';

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const API_URL = process.env.NEXT_PUBLIC_API_URL || process.env.VITE_API_URL || 'http://localhost:5000';
        const response = await fetch(`${API_URL}/api/products`);
        if (response.ok) {
          const data = await response.json();
          if (data && data.length > 0) {
            setProducts(data);
          } else {
            setProducts(PRODUCTS);
          }
        } else {
          setProducts(PRODUCTS);
        }
      } catch (error) {
        console.error('Error fetching products:', error);
        setProducts(PRODUCTS);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="home-page">
      {/* 1. HIGH-FASHION EDITORIAL HERO SECTION */}
      <Hero />

      {/* 2. BRAND STORY & HERITAGE SECTION */}
      <BrandStory />

      {/* 3. STICKY SOLITAIRE PARALLAX ZOOM SHOWCASE */}
      <Sticky3DShowcase />

      {/* 4. ASYMMETRIC SPLIT & AUTO-SLIDING LUXURY SHOWCASE SECTION */}
      <CollectionSection />

      {/* 5. FULL BLEED MODEL CAMPAIGN BANNER */}
      <FullBleedModelBanner />

      {/* 6. BEST SELLERS SECTION (FULL BOX ITEMS) */}
      <section className="best-sellers section-padding">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ textAlign: 'center', marginBottom: '4rem' }}
          >
            <span style={{ fontSize: '0.8rem', letterSpacing: '3px', color: 'var(--secondary-color)', textTransform: 'uppercase', display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>
              CURATED SELECTION
            </span>
            <h2 className="section-title">Our Best Sellers</h2>
            <p className="section-subtitle" style={{ marginBottom: 0 }}>
              Hand-crafted gold & diamond pieces — full box luxury edition
            </p>
          </motion.div>
          
          {isLoading ? (
            <div className="loading-spinner" style={{ color: 'var(--text-light)', textAlign: 'center', padding: '3rem', letterSpacing: '2px', textTransform: 'uppercase' }}>
              Loading luxury collection...
            </div>
          ) : products.length > 0 ? (
            <div className="products-grid-fullbox">
              {products.map((product, index) => (
                <motion.div
                  key={product._id || product.id || index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.08 }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="no-products" style={{ textAlign: 'center', padding: '4rem', background: 'var(--bg-soft)', border: '1px solid var(--border-color)' }}>
              <p style={{ color: 'var(--text-light)', letterSpacing: '1px' }}>No jewelry found. Visit the Admin dashboard to add some products!</p>
            </div>
          )}
        </div>
      </section>
      
      {/* 7. SHOP BY CATEGORY SECTION (FULL BOX ITEMS) */}
      <section className="categories-section section-padding" style={{ backgroundColor: 'var(--bg-soft)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            style={{ textAlign: 'center', marginBottom: '4rem' }}
          >
            <span style={{ fontSize: '0.8rem', letterSpacing: '3px', color: 'var(--secondary-color)', textTransform: 'uppercase', display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>
              EXPLORE BY CATEGORY
            </span>
            <h2 className="section-title">Shop by Category</h2>
            <p className="section-subtitle" style={{ marginBottom: 0 }}>Explore our signature collections tailored for every milestone.</p>
          </motion.div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '2rem' }}>
            {[
              { name: 'Diamond Rings', count: '48 Items', img: '/ornament-solitaire-ring.png' },
              { name: 'Gold Necklaces', count: '32 Items', img: '/ornament-emerald-pendant.png' },
              { name: 'Stud Earrings', count: '24 Items', img: '/ornament-diamond-earrings.png' },
              { name: 'Luxury Bracelets', count: '19 Items', img: '/ornament-gold-cuff.png' },
            ].map((cat, i) => (
              <motion.div 
                key={cat.name}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="category-card-box"
              >
                <img src={cat.img} alt={cat.name} />
                <div className="category-box-overlay">
                  <h3 className="category-box-title">{cat.name}</h3>
                  <span className="category-box-subtitle">{cat.count}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. THE MODEL ARCHIVE HORIZONTAL / GRID LOOKBOOK */}
      <HorizontalGallery />
      
      {/* 9. PROMOTIONAL BANNERS (FULL BOX ITEMS) */}
      <section className="promo-section section-padding">
        <div className="container promo-grid">
           <motion.div 
             className="promo-banner style-1"
             initial={{ opacity: 0, scale: 0.95 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             style={{ border: '1px solid var(--border-color)' }}
           >
             <div className="promo-content">
               <span>OUR EARRINGS</span>
               <h3>Add These<br/>To Your Style<br/>Roster.</h3>
               <p>Grab the deal right now! You can get extra 15% off this season.</p>
               <Link href="/shop" className="btn-primary" style={{ display: 'inline-block' }}>Shop Now</Link>
             </div>
           </motion.div>

           <motion.div 
             className="promo-banner style-2"
             initial={{ opacity: 0, scale: 0.95 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             transition={{ delay: 0.2 }}
             style={{ border: '1px solid var(--border-color)' }}
           >
             <div className="promo-content">
               <span>FAVORITE ITEMS</span>
               <h3>Unique<br/>Engagement<br/>Rings</h3>
               <p>From special antique diamonds to one of-a-kind colored gemstones</p>
               <Link href="/shop" className="btn-primary" style={{ display: 'inline-block' }}>Shop Now</Link>
             </div>
           </motion.div>
        </div>
      </section>

      {/* 10. MARQUEE SECTION */}
      <section className="marquee-section" style={{ background: 'var(--bg-pure)', padding: '1.5rem 0', overflow: 'hidden', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
        <div style={{ display: 'flex', whiteSpace: 'nowrap', animation: 'scroll 25s linear infinite', color: 'var(--text-dark)', alignItems: 'center' }}>
          {[...Array(6)].map((_, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '2rem', paddingRight: '2rem' }}>
              <span style={{ fontSize: '1.1rem', fontWeight: 600, letterSpacing: '2px', textTransform: 'uppercase' }}>The Iconic Collection</span>
              <span style={{ color: 'var(--secondary-color)', fontSize: '1.5rem' }}>*</span>
              <span style={{ fontSize: '1.1rem', fontWeight: 600, letterSpacing: '2px', textTransform: 'uppercase' }}>Color In Your Look</span>
              <span style={{ color: 'var(--secondary-color)', fontSize: '1.5rem' }}>*</span>
              <span style={{ fontSize: '1.1rem', fontWeight: 600, letterSpacing: '2px', textTransform: 'uppercase' }}>Elegant And Everlasting</span>
              <span style={{ color: 'var(--secondary-color)', fontSize: '1.5rem' }}>*</span>
            </div>
          ))}
        </div>
        <style dangerouslySetInnerHTML={{__html: `
          @keyframes scroll {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
        `}} />
      </section>

      {/* 11. ATELIER PRIVATE CIRCLE NEWSLETTER SECTION */}
      <Newsletter />
    </div>
  );
}


