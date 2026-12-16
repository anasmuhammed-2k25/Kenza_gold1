'use client';

import { useEffect, useState, useContext, use } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { 
  ShoppingCart, Heart, Star, ShieldCheck, Gem, 
  Truck, RefreshCw, CheckCircle2, ChevronRight, Minus, Plus, Share2 
} from 'lucide-react';
import toast from 'react-hot-toast';
import { CartContext } from '../../../context/CartContext';
import { WishlistContext } from '../../../context/WishlistContext';
import { PRODUCTS } from '../../../lib/products';
import ProductCard from '../../../components/ProductCard';

export default function ProductDetailPage({ params }) {
  // Unwrap params using React.use() or await in client component
  const resolvedParams = params && typeof params.then === 'function' ? use(params) : params;
  const productId = resolvedParams?.id;
  
  const router = useRouter();
  const { addToCart } = useContext(CartContext);
  const { isInWishlist, toggleWishlist } = useContext(WishlistContext);

  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState('');
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [activeTab, setActiveTab] = useState('specs');

  useEffect(() => {
    const fetchProductDetails = async () => {
      setIsLoading(true);
      try {
        const API_URL = process.env.NEXT_PUBLIC_API_URL || process.env.VITE_API_URL || 'http://localhost:5000';
        const response = await fetch(`${API_URL}/api/products/${productId}`);
        
        let foundProduct = null;
        if (response.ok) {
          foundProduct = await response.json();
        }

        // Fallback to static PRODUCTS list if API fails or returns null
        if (!foundProduct) {
          foundProduct = PRODUCTS.find((p) => (p._id || p.id) === productId);
        }

        // Default fallback if ID doesn't match
        if (!foundProduct && PRODUCTS.length > 0) {
          foundProduct = PRODUCTS[0];
        }

        if (foundProduct) {
          setProduct(foundProduct);
          setSelectedImage(foundProduct.image);

          // Fetch related products
          const allProdsResp = await fetch(`${API_URL}/api/products`).catch(() => null);
          let allProds = [];
          if (allProdsResp && allProdsResp.ok) {
            allProds = await allProdsResp.json();
          } else {
            allProds = PRODUCTS;
          }
          
          const filtered = allProds.filter((p) => (p._id || p.id) !== (foundProduct._id || foundProduct.id));
          setRelatedProducts(filtered.slice(0, 4));
        }
      } catch (error) {
        console.error('Error fetching product details:', error);
        const fallback = PRODUCTS.find((p) => (p._id || p.id) === productId) || PRODUCTS[0];
        setProduct(fallback);
        setSelectedImage(fallback?.image || '');
      } finally {
        setIsLoading(false);
      }
    };

    if (productId) {
      fetchProductDetails();
    }
  }, [productId]);

  if (isLoading) {
    return (
      <div className="container" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <p style={{ color: 'var(--secondary-color)', letterSpacing: '2px', textTransform: 'uppercase' }}>
          Loading Masterpiece Details...
        </p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="container" style={{ minHeight: '60vh', textAlign: 'center', padding: '6rem 2rem' }}>
        <h2>Product Not Found</h2>
        <p style={{ margin: '1.5rem 0', color: 'var(--text-light)' }}>
          The requested luxury jewelry item could not be located in our catalog.
        </p>
        <Link href="/products" className="btn-primary">
          Back To Collections
        </Link>
      </div>
    );
  }

  const pId = product._id || product.id;
  const isWishlisted = isInWishlist(pId);

  const imagesList = [
    product.image,
    product.secondaryImage || '/luxury-elegance.png',
    '/ornament-emerald-pendant.png',
  ].filter(Boolean);

  const handleAddToCart = () => {
    addToCart(product, quantity);
    router.push('/cart');
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: product.title,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Product link copied to clipboard!');
    }
  };

  return (
    <div className="product-detail-page section-padding" style={{ paddingTop: '3rem' }}>
      <div className="container">
        {/* Breadcrumb Header */}
        <nav className="breadcrumb" style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.8rem', color: 'var(--text-light)', marginBottom: '2.5rem', textTransform: 'uppercase', letterSpacing: '1px' }}>
          <Link href="/" style={{ color: 'var(--text-light)', textDecoration: 'none' }}>Home</Link>
          <ChevronRight size={12} />
          <Link href="/products" style={{ color: 'var(--text-light)', textDecoration: 'none' }}>Collections</Link>
          <ChevronRight size={12} />
          <span style={{ color: 'var(--secondary-color)' }}>{product.category}</span>
          <ChevronRight size={12} />
          <span style={{ color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '200px' }}>{product.title}</span>
        </nav>

        {/* Main Product Showcase Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '4rem', alignItems: 'start' }}>
          
          {/* LEFT: Image Gallery */}
          <div>
            <motion.div 
              className="main-image-wrapper"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
              style={{
                position: 'relative',
                width: '100%',
                height: '520px',
                background: '#0a0a0a',
                border: '1px solid rgba(197, 160, 89, 0.25)',
                overflow: 'hidden',
                marginBottom: '1.2rem',
                boxShadow: '0 20px 50px rgba(0,0,0,0.7)',
              }}
            >
              <img 
                src={selectedImage || product.image} 
                alt={product.title}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />

              {product.originalPrice && (
                <span style={{
                  position: 'absolute',
                  top: '1.2rem',
                  left: '1.2rem',
                  background: 'var(--secondary-color)',
                  color: '#000',
                  fontSize: '0.75rem',
                  fontWeight: 700,
                  letterSpacing: '1.5px',
                  padding: '4px 12px',
                  textTransform: 'uppercase',
                }}>
                  SAVE {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                </span>
              )}

              <button 
                onClick={handleShare}
                aria-label="Share product"
                style={{
                  position: 'absolute',
                  top: '1.2rem',
                  right: '1.2rem',
                  background: 'rgba(0,0,0,0.6)',
                  border: '1px solid rgba(197,160,89,0.3)',
                  color: 'var(--secondary-color)',
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                }}
              >
                <Share2 size={16} />
              </button>
            </motion.div>

            {/* Thumbnail Row */}
            <div style={{ display: 'flex', gap: '1rem' }}>
              {imagesList.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  style={{
                    width: '90px',
                    height: '90px',
                    border: selectedImage === img ? '2px solid var(--secondary-color)' : '1px solid rgba(255,255,255,0.1)',
                    background: '#0a0a0a',
                    cursor: 'pointer',
                    overflow: 'hidden',
                    opacity: selectedImage === img ? 1 : 0.6,
                    transition: 'all 0.3s ease',
                  }}
                >
                  <img src={img} alt={`${product.title} view ${idx}`} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </button>
              ))}
            </div>
          </div>

          {/* RIGHT: Product Details Column */}
          <div>
            <div style={{ display: 'inline-block', border: '1px solid rgba(197,160,89,0.4)', padding: '2px 10px', background: 'rgba(197,160,89,0.06)', marginBottom: '1rem' }}>
              <span style={{ fontSize: '0.72rem', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--secondary-color)' }}>
                {product.category || 'Haute Couture Fine Jewelry'}
              </span>
            </div>

            <h1 style={{ fontFamily: 'var(--font-heading, "Cinzel", serif)', fontSize: '2.4rem', fontWeight: 500, color: '#fff', marginBottom: '1rem', lineHeight: 1.2 }}>
              {product.title}
            </h1>

            {/* Rating Row */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', gap: '3px', color: '#C5A059' }}>
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={15} fill={i < Math.floor(product.rating || 5) ? '#C5A059' : 'none'} stroke="#C5A059" />
                ))}
              </div>
              <span style={{ fontSize: '0.85rem', color: 'var(--secondary-color)' }}>
                {product.rating || 5.0} ({product.reviewsCount || 24} Verified Masterpiece Reviews)
              </span>
            </div>

            {/* Price Box */}
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '1rem', padding: '1.2rem', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(197,160,89,0.2)', marginBottom: '2rem' }}>
              <span style={{ fontSize: '2.2rem', fontWeight: 600, color: 'var(--secondary-color)', fontFamily: 'var(--font-heading)' }}>
                ${product.price?.toLocaleString()}
              </span>
              {product.originalPrice && (
                <span style={{ fontSize: '1.2rem', textDecoration: 'line-through', color: 'rgba(255,255,255,0.4)' }}>
                  ${product.originalPrice?.toLocaleString()}
                </span>
              )}
              <span style={{ marginLeft: 'auto', fontSize: '0.75rem', color: '#4ECA64', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <CheckCircle2 size={13} /> In Stock & Ready To Ship
              </span>
            </div>

            {/* Description */}
            <p style={{ color: 'var(--text-light)', fontSize: '0.95rem', lineHeight: 1.8, marginBottom: '2rem' }}>
              {product.description || 'Crafted with precision by our master artisans in 18K solid gold. Features hand-cut conflict-free diamonds cut to ideal proportions for maximum radiance.'}
            </p>

            {/* Quantity Selector & Action Buttons */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', marginBottom: '2.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                <span style={{ fontSize: '0.8rem', letterSpacing: '1.5px', textTransform: 'uppercase', color: 'var(--text-light)' }}>
                  Quantity:
                </span>
                <div style={{ display: 'flex', alignItems: 'center', border: '1px solid rgba(197,160,89,0.4)', background: '#000' }}>
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    style={{ background: 'transparent', border: 'none', color: '#fff', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                  >
                    <Minus size={14} />
                  </button>
                  <span style={{ padding: '0 15px', fontSize: '0.95rem', minWidth: '30px', textAlign: 'center', color: 'var(--secondary-color)' }}>
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    style={{ background: 'transparent', border: 'none', color: '#fff', width: '36px', height: '36px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <button
                  onClick={handleAddToCart}
                  className="btn-primary"
                  style={{
                    flex: '1 1 240px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                    padding: '1.1rem 2rem',
                    fontSize: '0.85rem',
                    letterSpacing: '2px',
                  }}
                >
                  <ShoppingCart size={18} /> ADD TO SHOPPING BAG
                </button>

                <button
                  onClick={() => toggleWishlist(product)}
                  style={{
                    background: isWishlisted ? 'rgba(197,160,89,0.15)' : 'transparent',
                    border: '1px solid var(--secondary-color)',
                    color: isWishlisted ? '#ff4d4d' : 'var(--secondary-color)',
                    padding: '1.1rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    transition: 'all 0.3s ease',
                  }}
                  title={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
                >
                  <Heart size={20} fill={isWishlisted ? '#ff4d4d' : 'none'} stroke={isWishlisted ? '#ff4d4d' : 'var(--secondary-color)'} />
                </button>
              </div>
            </div>

            {/* Assurance Strip */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '1rem', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '1.8rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.78rem', color: 'var(--text-light)' }}>
                <Truck size={18} style={{ color: 'var(--secondary-color)', flexShrink: 0 }} />
                <span>Insured Global Shipping</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.78rem', color: 'var(--text-light)' }}>
                <ShieldCheck size={18} style={{ color: 'var(--secondary-color)', flexShrink: 0 }} />
                <span>Lifetime Warranty</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', fontSize: '0.78rem', color: 'var(--text-light)' }}>
                <RefreshCw size={18} style={{ color: 'var(--secondary-color)', flexShrink: 0 }} />
                <span>30-Day Easy Returns</span>
              </div>
            </div>

          </div>
        </div>

        {/* Specification & Craftsmanship Accordion / Tabs */}
        <div style={{ marginTop: '5rem', borderTop: '1px solid rgba(197,160,89,0.2)', paddingTop: '3rem' }}>
          <div style={{ display: 'flex', gap: '2rem', borderBottom: '1px solid rgba(255,255,255,0.08)', marginBottom: '2rem' }}>
            <button
              onClick={() => setActiveTab('specs')}
              style={{
                background: 'transparent',
                border: 'none',
                borderBottom: activeTab === 'specs' ? '2px solid var(--secondary-color)' : '2px solid transparent',
                color: activeTab === 'specs' ? 'var(--secondary-color)' : 'var(--text-light)',
                paddingBottom: '1rem',
                fontSize: '0.9rem',
                letterSpacing: '2px',
                textTransform: 'uppercase',
                cursor: 'pointer',
                fontFamily: 'var(--font-heading)',
              }}
            >
              Masterpiece Specifications
            </button>
            <button
              onClick={() => setActiveTab('craft')}
              style={{
                background: 'transparent',
                border: 'none',
                borderBottom: activeTab === 'craft' ? '2px solid var(--secondary-color)' : '2px solid transparent',
                color: activeTab === 'craft' ? 'var(--secondary-color)' : 'var(--text-light)',
                paddingBottom: '1rem',
                fontSize: '0.9rem',
                letterSpacing: '2px',
                textTransform: 'uppercase',
                cursor: 'pointer',
                fontFamily: 'var(--font-heading)',
              }}
            >
              Artisanal Craftsmanship
            </button>
          </div>

          {activeTab === 'specs' ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
              {[
                { label: 'Metal Specification', value: product.material || '18K Solid Yellow Gold (750 Purity)' },
                { label: 'Gemstone Details', value: 'Solitaire Diamond (Color G-H, Clarity VS1)' },
                { label: 'Carat Weight', value: '2.5 Carat Cut' },
                { label: 'Hallmarking & Certification', value: 'BIS Hallmarked & Kimberley Certified' },
                { label: 'Setting Style', value: 'Hand-set Tapered Basket' },
                { label: 'Origin', value: 'Handcrafted in Atelier Batch' },
              ].map((spec, i) => (
                <div key={i} style={{ padding: '1.2rem', background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(197,160,89,0.15)' }}>
                  <span style={{ fontSize: '0.75rem', letterSpacing: '1px', textTransform: 'uppercase', color: 'var(--text-light)', display: 'block', marginBottom: '6px' }}>
                    {spec.label}
                  </span>
                  <span style={{ fontSize: '0.95rem', color: '#fff', fontWeight: 500 }}>
                    {spec.value}
                  </span>
                </div>
              ))}
            </div>
          ) : (
            <div style={{ maxWidth: '800px', color: 'var(--text-light)', lineHeight: 1.8 }}>
              <p style={{ marginBottom: '1rem' }}>
                Every single piece bearing the Kenza Gold insignia represents hundreds of hours of dedicated goldsmithing. From molten 18K solid gold alloy formulation to micro-prong setting, our master jewelers adhere to centuries-old haute couture traditions.
              </p>
              <p>
                Each diamond is individually selected for exceptional brilliance, fire, and scintillation under high-magnification gemological inspection.
              </p>
            </div>
          )}
        </div>

        {/* Related Products Carousel / Grid */}
        {relatedProducts.length > 0 && (
          <div style={{ marginTop: '6rem' }}>
            <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.8rem', textAlign: 'center', marginBottom: '2.5rem', color: '#fff' }}>
              You May Also Admire
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '2rem' }}>
              {relatedProducts.map((relProduct, idx) => (
                <ProductCard key={relProduct._id || relProduct.id || idx} product={relProduct} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
