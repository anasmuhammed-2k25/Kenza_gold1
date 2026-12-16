'use client';

import { useContext } from 'react';
import { WishlistContext } from '../../context/WishlistContext';
import { CartContext } from '../../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingBag, Trash2, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

/**
 * Safely extract the canonical product object from a wishlist item.
 * The WishlistContext stores raw product objects (e.g. { _id, title, price, … }).
 * Guard against accidentally double-wrapped items ({ product: { _id, … } }).
 */
function resolveProduct(item) {
  if (!item) return null;
  // If somehow stored as { product: { … } }, unwrap once
  if (item.product && typeof item.product === 'object' && !item.product.product) {
    return item.product;
  }
  return item;
}

function resolveId(item) {
  const p = resolveProduct(item);
  return p?._id || p?.id || '';
}

export default function WishlistPage() {
  const { wishlist, removeFromWishlist, clearWishlist } = useContext(WishlistContext);
  const { addToCart } = useContext(CartContext);

  const handleMoveToCart = (item) => {
    const product = resolveProduct(item);
    if (!product) return;
    addToCart(product);
    removeFromWishlist(resolveId(item));
  };

  const handleRemove = (item) => {
    const id = resolveId(item);
    if (id) removeFromWishlist(id);
  };

  return (
    <div
      className="wishlist-page section-padding"
      style={{ minHeight: '80vh', paddingTop: '5rem', paddingBottom: '5rem' }}
    >
      <div className="container">

        {/* ── Page Header ── */}
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <motion.span
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            style={{
              fontSize: '0.72rem',
              letterSpacing: '4px',
              textTransform: 'uppercase',
              color: 'var(--secondary-color)',
              display: 'block',
              marginBottom: '10px',
            }}
          >
            SAVED MASTERPIECES
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            style={{
              fontFamily: 'var(--font-heading, "Cinzel", serif)',
              fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
              color: '#fff',
              fontWeight: 500,
              margin: 0,
            }}
          >
            My Atelier Wishlist&nbsp;
            <span style={{ color: 'var(--secondary-color)', fontSize: '0.6em' }}>
              ({wishlist.length} {wishlist.length === 1 ? 'Item' : 'Items'})
            </span>
          </motion.h1>
        </div>

        {/* ── Empty State ── */}
        {wishlist.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{
              textAlign: 'center',
              padding: '5rem 2rem',
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid rgba(197, 160, 89, 0.2)',
              maxWidth: '600px',
              margin: '0 auto',
            }}
          >
            <div
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                background: 'rgba(197,160,89,0.08)',
                border: '1px solid var(--secondary-color)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 1.5rem',
                color: 'var(--secondary-color)',
              }}
            >
              <Heart size={28} />
            </div>
            <p
              style={{
                fontSize: '1rem',
                color: 'var(--text-light)',
                marginBottom: '2rem',
                letterSpacing: '0.5px',
                lineHeight: 1.8,
              }}
            >
              Your wishlist is currently empty. Tap the{' '}
              <Heart size={14} style={{ verticalAlign: 'middle', color: 'var(--secondary-color)' }} />{' '}
              icon on any product to save your favourite pieces.
            </p>
            <Link href="/products" className="btn-primary" style={{ display: 'inline-block' }}>
              EXPLORE COLLECTIONS
            </Link>
          </motion.div>
        ) : (
          <div>
            {/* ── Toolbar ── */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: '2rem',
                paddingBottom: '1rem',
                borderBottom: '1px solid rgba(197,160,89,0.15)',
              }}
            >
              <Link
                href="/products"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  color: 'var(--text-light)',
                  textDecoration: 'none',
                  fontSize: '0.8rem',
                  letterSpacing: '1px',
                  textTransform: 'uppercase',
                  transition: 'color 0.2s',
                }}
              >
                <ArrowLeft size={14} /> Continue Shopping
              </Link>
              <button
                onClick={clearWishlist}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: '#ff6b6b',
                  fontSize: '0.78rem',
                  letterSpacing: '1px',
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '6px 0',
                  transition: 'opacity 0.2s',
                }}
              >
                <Trash2 size={14} /> Clear All
              </button>
            </div>

            {/* ── Grid ── */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
                gap: '2rem',
              }}
            >
              <AnimatePresence>
                {wishlist.map((item, index) => {
                  const product = resolveProduct(item);
                  if (!product) return null;

                  const id = resolveId(item);
                  const price =
                    typeof product.price === 'number'
                      ? product.price
                      : parseFloat(product.price) || 0;
                  const originalPrice = product.originalPrice
                    ? typeof product.originalPrice === 'number'
                      ? product.originalPrice
                      : parseFloat(product.originalPrice)
                    : null;

                  return (
                    <motion.div
                      key={id || index}
                      layout
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ delay: index * 0.06, duration: 0.4 }}
                      style={{
                        background: '#0d0d0d',
                        border: '1px solid rgba(197, 160, 89, 0.2)',
                        display: 'flex',
                        flexDirection: 'column',
                        overflow: 'hidden',
                        transition: 'border-color 0.3s',
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.borderColor = 'rgba(197,160,89,0.5)')
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.borderColor = 'rgba(197,160,89,0.2)')
                      }
                    >
                      {/* Image */}
                      <Link
                        href={`/products/${id}`}
                        style={{ textDecoration: 'none', display: 'block', overflow: 'hidden' }}
                      >
                        <div style={{ height: '260px', width: '100%', position: 'relative', overflow: 'hidden' }}>
                          <img
                            src={product.image || 'https://placehold.co/520x520/0d0d0d/c5a059?text=Kenza+Gold'}
                            alt={product.title || 'Jewelry'}
                            style={{
                              width: '100%',
                              height: '100%',
                              objectFit: 'cover',
                              transition: 'transform 0.5s ease',
                            }}
                            onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.06)')}
                            onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
                            onError={(e) => {
                              e.currentTarget.src =
                                'https://placehold.co/520x520/0d0d0d/c5a059?text=Kenza+Gold';
                            }}
                          />
                          {/* Category badge */}
                          <span
                            style={{
                              position: 'absolute',
                              top: '10px',
                              left: '10px',
                              background: 'rgba(0,0,0,0.72)',
                              border: '1px solid rgba(197,160,89,0.4)',
                              color: 'var(--secondary-color)',
                              fontSize: '0.62rem',
                              letterSpacing: '1.5px',
                              padding: '3px 8px',
                              textTransform: 'uppercase',
                            }}
                          >
                            {product.category || 'Luxury Gold'}
                          </span>
                        </div>
                      </Link>

                      {/* Details */}
                      <div
                        style={{
                          padding: '1.2rem',
                          display: 'flex',
                          flexDirection: 'column',
                          flex: 1,
                        }}
                      >
                        <Link href={`/products/${id}`} style={{ textDecoration: 'none', color: '#fff' }}>
                          <h3
                            style={{
                              fontSize: '1rem',
                              fontWeight: 500,
                              margin: '0 0 8px',
                              whiteSpace: 'nowrap',
                              overflow: 'hidden',
                              textOverflow: 'ellipsis',
                              letterSpacing: '0.3px',
                            }}
                          >
                            {product.title || 'Masterpiece Jewelry'}
                          </h3>
                        </Link>

                        {/* Price */}
                        <div
                          style={{
                            display: 'flex',
                            alignItems: 'baseline',
                            gap: '10px',
                            marginBottom: '1.2rem',
                          }}
                        >
                          <span
                            style={{
                              fontSize: '1.2rem',
                              fontWeight: 600,
                              color: 'var(--secondary-color)',
                              fontFamily: 'var(--font-heading)',
                            }}
                          >
                            ₹{price.toLocaleString('en-IN')}
                          </span>
                          {originalPrice && (
                            <span
                              style={{
                                fontSize: '0.82rem',
                                textDecoration: 'line-through',
                                color: 'rgba(255,255,255,0.35)',
                              }}
                            >
                              ₹{originalPrice.toLocaleString('en-IN')}
                            </span>
                          )}
                        </div>

                        {/* Actions */}
                        <div style={{ marginTop: 'auto', display: 'flex', gap: '8px' }}>
                          <button
                            onClick={() => handleMoveToCart(item)}
                            className="btn-primary"
                            style={{
                              flex: 1,
                              padding: '10px',
                              fontSize: '0.7rem',
                              letterSpacing: '1px',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              gap: '6px',
                            }}
                          >
                            <ShoppingBag size={14} /> MOVE TO BAG
                          </button>
                          <button
                            onClick={() => handleRemove(item)}
                            style={{
                              background: 'transparent',
                              border: '1px solid rgba(255,107,107,0.35)',
                              color: '#ff6b6b',
                              padding: '10px 12px',
                              cursor: 'pointer',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              transition: 'background 0.2s, border-color 0.2s',
                            }}
                            title="Remove from Wishlist"
                            onMouseEnter={(e) => {
                              e.currentTarget.style.background = 'rgba(255,107,107,0.08)';
                              e.currentTarget.style.borderColor = '#ff6b6b';
                            }}
                            onMouseLeave={(e) => {
                              e.currentTarget.style.background = 'transparent';
                              e.currentTarget.style.borderColor = 'rgba(255,107,107,0.35)';
                            }}
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
