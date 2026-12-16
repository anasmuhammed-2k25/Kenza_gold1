'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, Star, Heart, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { Product } from '../lib/products';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

interface ProductCardProps {
  product: Product | any;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart, setIsCartOpen } = useCart();
  const { isInWishlist, toggleWishlist } = useWishlist();
  const router = useRouter();
  const [isHovered, setIsHovered] = useState(false);

  const productId = product._id || product.id;
  const isWishlisted = isInWishlist(productId);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    setIsCartOpen(true);
    router.push('/cart');
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product);
  };

  return (
    <motion.div
      className="product-card-box"
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{ position: 'relative', cursor: 'pointer' }}
    >
      <Link href={`/products/${productId}`} style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
        {/* Box Image Container */}
        <div className="product-box-image-wrapper" style={{ position: 'relative', overflow: 'hidden' }}>
          <img
            src={product.image}
            alt={product.title}
            style={{
              transform: isHovered ? 'scale(1.06)' : 'scale(1.0)',
              transition: 'transform 0.7s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              display: 'block',
            }}
          />

          {/* Badges */}
          <div style={{ position: 'absolute', top: '1rem', left: '1rem', display: 'flex', flexDirection: 'column', gap: '6px', zIndex: 5 }}>
            {product.isNewArrival && <span className="product-box-badge">NEW</span>}
            {product.originalPrice && (
              <span className="product-box-badge" style={{ background: 'var(--secondary-color)', color: '#000' }}>
                SALE
              </span>
            )}
          </div>

          {/* Wishlist Button Overlay */}
          <button
            type="button"
            className="wishlist-overlay-btn"
            onClick={handleToggleWishlist}
            aria-label="Wishlist toggle"
            title={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
            style={{
              position: 'absolute',
              top: '12px',
              right: '12px',
              zIndex: 10,
              background: 'rgba(10, 10, 10, 0.75)',
              backdropFilter: 'blur(6px)',
              border: '1px solid rgba(197, 160, 89, 0.4)',
              borderRadius: '50%',
              width: '36px',
              height: '36px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
            }}
          >
            <Heart
              size={17}
              fill={isWishlisted ? '#ff4d4d' : 'none'}
              stroke={isWishlisted ? '#ff4d4d' : '#C5A059'}
            />
          </button>

          {/* Hover Quick Add Action Overlay */}
          <div className="product-box-quickadd">
            <button
              onClick={handleAddToCart}
              className="btn-primary product-box-add-btn"
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                padding: '10px 16px',
                fontSize: '0.78rem',
                letterSpacing: '1.5px',
              }}
            >
              <ShoppingBag size={16} /> ADD TO CART &amp; GO TO BAG
            </button>
          </div>
        </div>

        {/* Product Content Details */}
        <div className="product-box-content" style={{ padding: '1.2rem' }}>
          <span className="product-box-category">{product.category || 'Fine Jewelry'}</span>
          <h3 className="product-box-title" title={product.title} style={{ margin: '0.3rem 0' }}>{product.title}</h3>
          <p className="product-box-material" style={{ fontSize: '0.8rem', color: 'var(--text-light)', marginBottom: '0.6rem' }}>
            {product.material || '18K Solid Gold'}
          </p>

          {/* Price & Add to Cart Footer */}
          <div className="product-box-footer" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.8rem' }}>
            <div className="product-box-prices" style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
              <span className="product-box-price" style={{ fontWeight: 600, color: 'var(--text-dark)', fontSize: '1.05rem' }}>
                ${product.price?.toLocaleString()}
              </span>
              {product.originalPrice && (
                <span className="product-box-original-price" style={{ textDecoration: 'line-through', color: 'var(--text-light)', fontSize: '0.85rem' }}>
                  ${product.originalPrice?.toLocaleString()}
                </span>
              )}
            </div>

            <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
              {/* Add to Cart Icon Button */}
              <button
                onClick={handleAddToCart}
                title="Add to Cart & Go to Cart Page"
                aria-label="Add to cart"
                style={{
                  background: 'var(--secondary-color)',
                  color: '#000000',
                  border: 'none',
                  borderRadius: '2px',
                  width: '36px',
                  height: '36px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'transform 0.2s ease, background 0.2s ease',
                  fontWeight: 600,
                }}
              >
                <ShoppingCart size={17} />
              </button>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
