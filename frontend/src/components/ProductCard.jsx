'use client';

import { motion } from 'framer-motion';
import { ShoppingCart, Star, Heart, ShoppingBag } from 'lucide-react';
import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { WishlistContext } from '../context/WishlistContext';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function ProductCard({ product }) {
  const { addToCart, setIsCartOpen } = useContext(CartContext);
  const { isInWishlist, toggleWishlist } = useContext(WishlistContext);
  const router = useRouter();

  const productId = product._id || product.id;
  const isWishlisted = isInWishlist(productId);

  const handleAddToCart = (e) => {
    e.stopPropagation();
    e.preventDefault();
    addToCart(product);
    setIsCartOpen(true);
    router.push('/cart');
  };

  // ⚠️  The heart button MUST be outside the <Link> wrapper.
  // A <button> rendered inside <a> is invalid HTML; browsers silently
  // swallow the click or misroute it, so toggleWishlist never fires.
  const handleToggleWishlist = (e) => {
    e.stopPropagation();
    e.preventDefault();
    toggleWishlist(product);
  };

  return (
    <motion.div
      className="product-card-box"
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      style={{ position: 'relative', cursor: 'pointer' }}
    >
      {/* ── Wishlist heart button ── outside <Link> to avoid invalid a>button HTML ── */}
      <button
        type="button"
        className="wishlist-overlay-btn"
        onClick={handleToggleWishlist}
        aria-label={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
        title={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
        style={{
          position: 'absolute',
          top: '12px',
          right: '12px',
          zIndex: 20,
          background: 'rgba(10, 10, 10, 0.75)',
          backdropFilter: 'blur(6px)',
          border: `1px solid ${isWishlisted ? 'rgba(255,77,77,0.6)' : 'rgba(197, 160, 89, 0.4)'}`,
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

      {/* ── Clickable product link ── */}
      <Link href={`/products/${productId}`} style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}>
        <div className="product-box-image-wrapper">
          <img
            src={product.image}
            alt={product.title}
            className="product-box-image"
            referrerPolicy="no-referrer"
          />

          <div className="product-box-overlay">
            <button className="btn-box-quickview" onClick={handleAddToCart} style={{ gap: '8px' }}>
              <ShoppingBag size={16} /> Add To Cart &amp; Go To Bag
            </button>
          </div>

          {product.originalPrice && (
            <span className="box-discount-badge">
              -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
            </span>
          )}
        </div>

        <div className="product-box-details">
          <span className="product-box-category">{product.category || 'Luxury Gold'}</span>
          <h3 className="product-box-title" title={product.title}>{product.title}</h3>

          <div className="product-box-rating">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={13}
                className={i < (product.rating || 5) ? 'star-filled' : 'star-empty'}
                fill={i < (product.rating || 5) ? '#C5A059' : 'none'}
                stroke="#C5A059"
              />
            ))}
            <span className="reviews-count">({product.reviewsCount || 18})</span>
          </div>

          <div className="product-box-footer">
            <div className="price-container">
              <span className="current-price">₹{product.price?.toLocaleString('en-IN')}</span>
              {product.originalPrice && (
                <span className="original-price">₹{product.originalPrice?.toLocaleString('en-IN')}</span>
              )}
            </div>
            <button
              className="add-to-cart-box-btn"
              onClick={handleAddToCart}
              aria-label="Add to cart and go to cart page"
              title="Add to Cart & Go to Cart Page"
            >
              <ShoppingCart size={18} />
            </button>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
