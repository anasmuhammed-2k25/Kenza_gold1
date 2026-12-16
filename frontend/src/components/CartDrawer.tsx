'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, ShieldCheck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

export default function CartDrawer() {
  const router = useRouter();
  const {
    cart,
    removeFromCart,
    updateQuantity,
    subtotal,
    totalItems,
    isCartOpen,
    setIsCartOpen,
  } = useCart();

  const freeShippingThreshold = 2000;
  const progressToFreeShipping = Math.min(100, (subtotal / freeShippingThreshold) * 100);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <>
          {/* Backdrop Scrim */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            style={{
              position: 'fixed',
              inset: 0,
              backgroundColor: 'rgba(0, 0, 0, 0.65)',
              backdropFilter: 'blur(6px)',
              zIndex: 9990,
            }}
          />

          {/* Slide-in Drawer */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            style={{
              position: 'fixed',
              top: 0,
              right: 0,
              bottom: 0,
              width: '100%',
              maxWidth: '460px',
              backgroundColor: 'var(--bg-pure)',
              borderLeft: '1px solid var(--border-color)',
              zIndex: 9991,
              display: 'flex',
              flexDirection: 'column',
              boxShadow: '-20px 0 50px rgba(0,0,0,0.8)',
            }}
          >
            {/* Drawer Header */}
            <div
              style={{
                padding: '1.8rem 2rem',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderBottom: '1px solid var(--border-color)',
                background: 'var(--bg-soft)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                <ShoppingBag size={20} color="var(--secondary-color)" />
                <h3
                  style={{
                    fontFamily: 'var(--font-heading)',
                    fontSize: '1.15rem',
                    letterSpacing: '2px',
                    color: 'var(--text-dark)',
                    margin: 0,
                  }}
                >
                  SHOPPING BAG ({totalItems})
                </h3>
              </div>
              <button
                onClick={() => setIsCartOpen(false)}
                aria-label="Close cart drawer"
                style={{
                  background: 'none',
                  border: 'none',
                  color: 'var(--text-dark)',
                  cursor: 'pointer',
                  padding: '6px',
                  transition: 'color 0.3s',
                }}
              >
                <X size={24} />
              </button>
            </div>

            {/* Free Shipping Progress Indicator */}
            <div
              style={{
                padding: '1.2rem 2rem',
                backgroundColor: 'rgba(197, 160, 89, 0.08)',
                borderBottom: '1px solid var(--border-color)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '0.78rem',
                  letterSpacing: '1px',
                  color: 'var(--secondary-color)',
                  marginBottom: '8px',
                  textTransform: 'uppercase',
                }}
              >
                <span>
                  {subtotal >= freeShippingThreshold
                    ? 'COMPLIMENTARY INSURED EXPRESS SHIPPING UNLOCKED'
                    : `ADD $${(freeShippingThreshold - subtotal).toFixed(2)} FOR FREE INSURED SHIPPING`}
                </span>
              </div>
              <div
                style={{
                  width: '100%',
                  height: '4px',
                  background: 'rgba(255,255,255,0.1)',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: `${progressToFreeShipping}%`,
                    height: '100%',
                    background: 'var(--secondary-color)',
                    transition: 'width 0.4s ease',
                  }}
                />
              </div>
            </div>

            {/* Cart Items List */}
            <div
              style={{
                flex: 1,
                overflowY: 'auto',
                padding: '1.5rem 2rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.5rem',
              }}
            >
              {cart.length === 0 ? (
                <div
                  style={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textAlign: 'center',
                    color: 'var(--text-light)',
                    gap: '1.2rem',
                  }}
                >
                  <ShoppingBag size={48} strokeWidth={1} color="var(--border-color)" />
                  <p style={{ fontSize: '1.1rem', letterSpacing: '1px', color: 'var(--text-dark)' }}>
                    Your shopping bag is currently empty
                  </p>
                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="btn-secondary"
                    style={{ marginTop: '0.5rem' }}
                  >
                    Explore Collections
                  </button>
                </div>
              ) : (
                cart.map((item: any, index: number) => {
                  const product = item.product || item;
                  const id = product.id || product._id || `item-${index}`;
                  const image = product.image || '/ornament-solitaire-ring.png';
                  const title = product.title || 'Masterpiece Jewelry';
                  const category = product.category || 'Fine Jewelry';
                  const price = product.price || 0;
                  const quantity = item.quantity || 1;

                  return (
                    <div
                      key={id}
                      style={{
                        display: 'flex',
                        gap: '1.2rem',
                        paddingBottom: '1.5rem',
                        borderBottom: '1px solid rgba(255,255,255,0.08)',
                      }}
                    >
                      {/* Product Thumbnail */}
                      <div
                        style={{
                          width: '90px',
                          height: '90px',
                          aspectRatio: '1',
                          overflow: 'hidden',
                          background: 'var(--bg-soft)',
                          border: '1px solid var(--border-color)',
                          flexShrink: 0,
                        }}
                      >
                        <img
                          src={image}
                          alt={title}
                          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                        />
                      </div>

                      {/* Product Details */}
                      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                        <div>
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <h4
                              style={{
                                fontSize: '0.95rem',
                                fontFamily: 'var(--font-heading)',
                                margin: 0,
                                color: 'var(--text-dark)',
                                letterSpacing: '0.5px',
                              }}
                            >
                              {title}
                            </h4>
                            <button
                              onClick={() => removeFromCart(id)}
                              aria-label="Remove item"
                              style={{
                                background: 'none',
                                border: 'none',
                                color: 'rgba(255,255,255,0.4)',
                                cursor: 'pointer',
                                padding: '2px',
                                transition: 'color 0.3s',
                              }}
                            >
                              <Trash2 size={16} />
                            </button>
                          </div>
                          <span
                            style={{
                              fontSize: '0.75rem',
                              color: 'var(--secondary-color)',
                              letterSpacing: '1px',
                              textTransform: 'uppercase',
                              display: 'block',
                              marginTop: '2px',
                            }}
                          >
                            {category}
                          </span>
                        </div>

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.8rem' }}>
                          {/* Quantity Selector */}
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              border: '1px solid var(--border-color)',
                              background: 'rgba(0,0,0,0.3)',
                            }}
                          >
                            <button
                              onClick={() => updateQuantity(id, quantity - 1)}
                              style={{
                                padding: '4px 8px',
                                background: 'none',
                                border: 'none',
                                color: 'var(--text-dark)',
                                cursor: 'pointer',
                              }}
                            >
                              <Minus size={12} />
                            </button>
                            <span
                              style={{
                                padding: '0 10px',
                                fontSize: '0.85rem',
                                fontWeight: 500,
                                color: 'var(--text-dark)',
                              }}
                            >
                              {quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(id, quantity + 1)}
                              style={{
                                padding: '4px 8px',
                                background: 'none',
                                border: 'none',
                                color: 'var(--text-dark)',
                                cursor: 'pointer',
                              }}
                            >
                              <Plus size={12} />
                            </button>
                          </div>

                          <span style={{ fontSize: '1rem', fontWeight: 500, color: 'var(--text-dark)' }}>
                            ${(price * quantity).toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>

            {/* Footer Subtotal & Checkout */}
            {cart.length > 0 && (
              <div
                style={{
                  padding: '1.8rem 2rem',
                  borderTop: '1px solid var(--border-color)',
                  background: 'var(--bg-soft)',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: '0.5rem',
                  }}
                >
                  <span
                    style={{
                      fontSize: '0.85rem',
                      letterSpacing: '2px',
                      textTransform: 'uppercase',
                      color: 'var(--text-light)',
                    }}
                  >
                    SUBTOTAL
                  </span>
                  <span
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '1.4rem',
                      color: 'var(--text-dark)',
                    }}
                  >
                    ${subtotal.toFixed(2)}
                  </span>
                </div>
                <p
                  style={{
                    fontSize: '0.75rem',
                    color: 'var(--text-light)',
                    marginBottom: '1.5rem',
                    letterSpacing: '0.5px',
                  }}
                >
                  Taxes & duties calculated at checkout. Compliments of Kenza Gold.
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                  <Link
                    href="/cart"
                    onClick={() => setIsCartOpen(false)}
                    className="btn-secondary"
                    style={{ textAlign: 'center', width: '100%', display: 'block' }}
                  >
                    View Shopping Bag
                  </Link>
                  <button
                    className="btn-primary"
                    style={{
                      width: '100%',
                      background: 'var(--secondary-color)',
                      color: '#000000',
                      borderColor: 'var(--secondary-color)',
                      fontWeight: 600,
                    }}
                    onClick={() => {
                      setIsCartOpen(false);
                      router.push('/cart');
                    }}
                  >
                    Proceed To Checkout
                  </button>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '6px',
                    marginTop: '1.2rem',
                    fontSize: '0.72rem',
                    color: 'var(--secondary-color)',
                    letterSpacing: '1px',
                    textTransform: 'uppercase',
                  }}
                >
                  <ShieldCheck size={14} /> 256-Bit Encrypted Secure Checkout
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
