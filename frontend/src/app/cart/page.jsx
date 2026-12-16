'use client';

import { useContext, useState, useMemo } from 'react';
import { CartContext } from '../../context/CartContext';
import { AuthContext } from '../../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Trash2, Plus, Minus, ShieldCheck, Lock, CreditCard, ShoppingBag } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';

// ─── Helpers (same logic as CartContext) ───────────────────────────────────
function extractProduct(item) {
  if (!item) return null;
  if (item.product && typeof item.product === 'object') return item.product;
  return item; // raw product
}

function extractPrice(product) {
  if (!product) return 0;
  const raw = product.price;
  if (typeof raw === 'number') return raw;
  if (typeof raw === 'string') return parseFloat(raw.replace(/[^0-9.]/g, '')) || 0;
  return 0;
}

function extractId(item) {
  const p = extractProduct(item);
  return String(p?._id || p?.id || '');
}

function fmtINR(amount) {
  return '₹' + Number(amount).toLocaleString('en-IN', { minimumFractionDigits: 2 });
}

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, clearCart } = useContext(CartContext);
  const { user, token } = useContext(AuthContext);
  const router = useRouter();

  const [isProcessing, setIsProcessing] = useState(false);
  const [shippingDetails, setShippingDetails] = useState({
    address: '123 Fine Jewelry Boulevard',
    city: 'Mumbai',
    state: 'Maharashtra',
    postalCode: '400001',
    country: 'India',
    phone: '9876543210',
  });

  const handleInputChange = (e) => {
    setShippingDetails((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // ── Compute totals directly from cart items (never rely on stale context) ──
  const subtotal = useMemo(
    () =>
      cart.reduce((sum, item) => {
        const product = extractProduct(item);
        const price = extractPrice(product);
        const qty = item.quantity || 1;
        return sum + price * qty;
      }, 0),
    [cart]
  );

  // ── Razorpay SDK loader ──────────────────────────────────────────────────
  const loadRazorpaySDK = () =>
    new Promise((resolve) => {
      if (typeof window !== 'undefined' && window.Razorpay) {
        resolve(true);
        return;
      }
      const script = document.createElement('script');
      script.src = 'https://checkout.razorpay.com/v1/checkout.js';
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });

  // ── Full Razorpay checkout flow ──────────────────────────────────────────
  const handleRazorpayCheckout = async () => {
    if (cart.length === 0) {
      toast.error('Your shopping cart is empty');
      return;
    }

    if (!user) {
      toast.error('Please log in to complete your order');
      router.push('/login?redirect=/cart');
      return;
    }

    // Guard against $0 total (prevents backend rejection)
    if (subtotal <= 0) {
      toast.error('Order total cannot be zero. Please check your cart items.');
      return;
    }

    setIsProcessing(true);
    const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
    const authHeader = token ? `Bearer ${token}` : '';

    try {
      // 1. Load Razorpay SDK
      await loadRazorpaySDK();

      // 2. Create Razorpay Order on backend
      const orderRes = await fetch(`${API_URL}/api/orders/razorpay`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Authorization: authHeader },
        body: JSON.stringify({ amount: subtotal }),
      });

      if (!orderRes.ok) {
        const errBody = await orderRes.json().catch(() => ({}));
        throw new Error(errBody.message || 'Failed to create payment order on server');
      }

      const orderData = await orderRes.json();

      // 3. Build Razorpay options
      const options = {
        key: orderData.key || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || 'rzp_test_placeholder',
        amount: orderData.amount,           // already in paise from backend
        currency: orderData.currency || 'INR',
        name: 'KENZA GOLD & DIAMOND',
        description: `Fine Jewelry Order — ${cart.length} item${cart.length > 1 ? 's' : ''}`,
        order_id: orderData.id,
        handler: async function (response) {
          try {
            toast.loading('Verifying payment...', { id: 'pay-verify' });

            const verifyRes = await fetch(`${API_URL}/api/orders/verify`, {
              method: 'POST',
              headers: { 'Content-Type': 'application/json', Authorization: authHeader },
              body: JSON.stringify({
                razorpay_order_id: response.razorpay_order_id || orderData.id,
                razorpay_payment_id: response.razorpay_payment_id || `pay_demo_${Date.now()}`,
                razorpay_signature: response.razorpay_signature || '',
                orderItems: cart.map((item) => ({
                  ...item,
                  product: extractProduct(item),
                })),
                shippingAddress: shippingDetails,
                totalPrice: subtotal,
              }),
            });

            if (verifyRes.ok) {
              toast.success('🎉 Payment successful! Order placed.', { id: 'pay-verify' });
              clearCart();
              router.push('/orders');
            } else {
              const err = await verifyRes.json().catch(() => ({}));
              toast.error(err.message || 'Payment verification failed', { id: 'pay-verify' });
            }
          } catch (err) {
            console.error('Verify error:', err);
            toast.error('Payment verification error. Contact support.', { id: 'pay-verify' });
          } finally {
            setIsProcessing(false);
          }
        },
        prefill: {
          name: user.name || '',
          email: user.email || '',
          contact: shippingDetails.phone || '',
        },
        theme: { color: '#C5A059' },
        modal: {
          ondismiss() {
            setIsProcessing(false);
            toast('Payment cancelled', { icon: '⚠️' });
          },
        },
      };

      // 4. Open Razorpay modal (or simulate if SDK not available)
      if (typeof window !== 'undefined' && window.Razorpay) {
        const rzp = new window.Razorpay(options);
        rzp.on('payment.failed', (resp) => {
          toast.error(`Payment failed: ${resp.error.description}`);
          setIsProcessing(false);
        });
        rzp.open();
      } else {
        // Demo simulation fallback
        toast.loading('Simulating payment...', { id: 'sim' });
        setTimeout(() => {
          toast.dismiss('sim');
          options.handler({
            razorpay_order_id: orderData.id,
            razorpay_payment_id: `pay_demo_${Date.now()}`,
            razorpay_signature: 'demo_sig',
          });
        }, 1500);
      }
    } catch (error) {
      console.error('Checkout error:', error);
      toast.error(error.message || 'Checkout failed. Please try again.');
      setIsProcessing(false);
    }
  };

  // ── Render ────────────────────────────────────────────────────────────────
  return (
    <div className="cart-page section-padding" style={{ minHeight: '80vh', paddingTop: '3rem' }}>
      <div className="container">

        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span style={{ fontSize: '0.75rem', letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--secondary-color)', display: 'block', marginBottom: '8px' }}>
            ATELIER SHOPPING BAG
          </span>
          <h1 style={{ fontFamily: 'var(--font-heading, "Cinzel", serif)', fontSize: '2.5rem', color: '#fff', fontWeight: 500 }}>
            Your Curated Cart ({cart.length} {cart.length === 1 ? 'Item' : 'Items'})
          </h1>
        </div>

        {cart.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              textAlign: 'center', padding: '5rem 2rem',
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid rgba(197, 160, 89, 0.2)',
              maxWidth: '650px', margin: '0 auto',
            }}
          >
            <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: 'rgba(197,160,89,0.08)', border: '1px solid var(--secondary-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', color: 'var(--secondary-color)' }}>
              <ShoppingBag size={28} />
            </div>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-light)', marginBottom: '2rem', letterSpacing: '1px' }}>
              Your shopping bag is currently empty. Explore our fine gold and diamond collection.
            </p>
            <Link href="/products" className="btn-primary" style={{ display: 'inline-block' }}>
              EXPLORE COLLECTIONS
            </Link>
          </motion.div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '3rem', alignItems: 'start' }}>

            {/* ── LEFT: Items + Shipping ── */}
            <div>
              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', color: '#fff', marginBottom: '1.5rem', borderBottom: '1px solid rgba(197,160,89,0.2)', paddingBottom: '0.8rem', letterSpacing: '1.5px', textTransform: 'uppercase' }}>
                1. Order Items
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.2rem', marginBottom: '3rem' }}>
                <AnimatePresence>
                  {cart.map((item, index) => {
                    const product = extractProduct(item);
                    if (!product) return null;
                    const itemId = extractId(item);
                    const price = extractPrice(product);
                    const qty = item.quantity || 1;

                    return (
                      <motion.div
                        key={itemId || index}
                        layout
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        transition={{ delay: index * 0.05 }}
                        style={{
                          display: 'flex', gap: '1.2rem',
                          background: '#0d0d0d', padding: '1.2rem',
                          border: '1px solid rgba(197, 160, 89, 0.2)',
                          alignItems: 'center',
                          transition: 'border-color 0.3s',
                        }}
                        onMouseEnter={e => (e.currentTarget.style.borderColor = 'rgba(197,160,89,0.45)')}
                        onMouseLeave={e => (e.currentTarget.style.borderColor = 'rgba(197,160,89,0.2)')}
                      >
                        {/* Thumbnail */}
                        <Link href={`/products/${itemId}`} style={{ textDecoration: 'none', flexShrink: 0 }}>
                          <div style={{ width: '90px', height: '90px', border: '1px solid rgba(197,160,89,0.2)', overflow: 'hidden' }}>
                            <img
                              src={product.image || 'https://placehold.co/180x180/0d0d0d/c5a059?text=KG'}
                              alt={product.title}
                              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                              onError={e => { e.currentTarget.src = 'https://placehold.co/180x180/0d0d0d/c5a059?text=KG'; }}
                            />
                          </div>
                        </Link>

                        {/* Info */}
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <Link href={`/products/${itemId}`} style={{ textDecoration: 'none', color: '#fff' }}>
                            <h3 style={{ fontSize: '1rem', fontWeight: 500, margin: '0 0 4px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                              {product.title}
                            </h3>
                          </Link>
                          <p style={{ color: 'var(--secondary-color)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '1px', margin: '0 0 10px' }}>
                            {product.category || 'Luxury Gold'}
                          </p>

                          <div style={{ display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
                            {/* Qty control */}
                            <div style={{ display: 'flex', alignItems: 'center', border: '1px solid rgba(197,160,89,0.3)', background: '#000' }}>
                              <button
                                onClick={() => updateQuantity(itemId, qty - 1)}
                                style={{ background: 'transparent', border: 'none', color: '#fff', padding: '5px 10px', cursor: 'pointer' }}
                              >
                                <Minus size={12} />
                              </button>
                              <span style={{ fontSize: '0.85rem', width: '28px', textAlign: 'center', color: 'var(--secondary-color)' }}>
                                {qty}
                              </span>
                              <button
                                onClick={() => updateQuantity(itemId, qty + 1)}
                                style={{ background: 'transparent', border: 'none', color: '#fff', padding: '5px 10px', cursor: 'pointer' }}
                              >
                                <Plus size={12} />
                              </button>
                            </div>

                            <button
                              onClick={() => removeFromCart(itemId)}
                              style={{ background: 'transparent', border: 'none', color: '#ff6b6b', fontSize: '0.75rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}
                            >
                              <Trash2 size={13} /> Remove
                            </button>
                          </div>
                        </div>

                        {/* Line price */}
                        <div style={{ textAlign: 'right', flexShrink: 0 }}>
                          <span style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--secondary-color)', fontFamily: 'var(--font-heading)' }}>
                            {fmtINR(price * qty)}
                          </span>
                          {qty > 1 && (
                            <p style={{ fontSize: '0.7rem', color: 'var(--text-light)', margin: '2px 0 0' }}>
                              {fmtINR(price)} each
                            </p>
                          )}
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>

              {/* Shipping Address */}
              <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', color: '#fff', marginBottom: '1.5rem', borderBottom: '1px solid rgba(197,160,89,0.2)', paddingBottom: '0.8rem', letterSpacing: '1.5px', textTransform: 'uppercase' }}>
                2. Delivery &amp; Shipping Address
              </h2>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1rem', background: '#0d0d0d', padding: '1.5rem', border: '1px solid rgba(197,160,89,0.2)' }}>
                {[
                  { name: 'address', label: 'Street Address' },
                  { name: 'city', label: 'City' },
                  { name: 'postalCode', label: 'PIN / Postal Code' },
                  { name: 'phone', label: 'Phone Number' },
                ].map(({ name, label }) => (
                  <div key={name}>
                    <label style={{ display: 'block', fontSize: '0.72rem', letterSpacing: '1px', color: 'var(--text-light)', marginBottom: '6px', textTransform: 'uppercase' }}>
                      {label}
                    </label>
                    <input
                      type="text"
                      name={name}
                      value={shippingDetails[name]}
                      onChange={handleInputChange}
                      style={{ width: '100%', padding: '10px', background: '#000', border: '1px solid rgba(197,160,89,0.3)', color: '#fff', fontSize: '0.85rem', outline: 'none' }}
                      onFocus={e => (e.currentTarget.style.borderColor = 'var(--secondary-color)')}
                      onBlur={e => (e.currentTarget.style.borderColor = 'rgba(197,160,89,0.3)')}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* ── RIGHT: Summary + Payment ── */}
            <div style={{
              background: '#0d0d0d', padding: '2rem',
              border: '1px solid rgba(197,160,89,0.3)',
              position: 'sticky', top: '100px',
            }}>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', color: '#fff', marginBottom: '1.5rem', borderBottom: '1px solid rgba(197,160,89,0.2)', paddingBottom: '0.8rem', letterSpacing: '1.5px', textTransform: 'uppercase' }}>
                Summary &amp; Payment
              </h3>

              {/* Line items summary */}
              <div style={{ marginBottom: '1.2rem', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {cart.map((item, i) => {
                  const product = extractProduct(item);
                  if (!product) return null;
                  const price = extractPrice(product);
                  const qty = item.quantity || 1;
                  return (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', color: 'var(--text-light)' }}>
                      <span style={{ maxWidth: '180px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {product.title} × {qty}
                      </span>
                      <span style={{ color: '#fff', flexShrink: 0 }}>{fmtINR(price * qty)}</span>
                    </div>
                  );
                })}
              </div>

              <div style={{ borderTop: '1px solid rgba(197,160,89,0.15)', paddingTop: '1rem', marginBottom: '1rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.7rem', color: 'var(--text-light)', fontSize: '0.9rem' }}>
                  <span>Subtotal</span>
                  <span style={{ color: '#fff' }}>{fmtINR(subtotal)}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.7rem', color: 'var(--text-light)', fontSize: '0.9rem' }}>
                  <span>Insured Express Shipping</span>
                  <span style={{ color: '#4ECA64' }}>COMPLIMENTARY</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-light)', fontSize: '0.9rem' }}>
                  <span>GST &amp; Customs</span>
                  <span style={{ color: '#fff' }}>Included</span>
                </div>
              </div>

              {/* Grand Total */}
              <div style={{ borderTop: '1px solid rgba(197,160,89,0.3)', paddingTop: '1.2rem', marginBottom: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                <span style={{ fontSize: '1rem', letterSpacing: '1px', textTransform: 'uppercase', color: '#fff' }}>Grand Total</span>
                <span style={{ fontSize: '2rem', fontWeight: 600, color: 'var(--secondary-color)', fontFamily: 'var(--font-heading)' }}>
                  {fmtINR(subtotal)}
                </span>
              </div>

              {/* Pay button */}
              <motion.button
                onClick={handleRazorpayCheckout}
                disabled={isProcessing || subtotal <= 0}
                whileHover={{ scale: isProcessing ? 1 : 1.01 }}
                whileTap={{ scale: 0.99 }}
                className="btn-primary"
                style={{
                  width: '100%', padding: '1.2rem',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px',
                  fontSize: '0.85rem', letterSpacing: '2px',
                  opacity: isProcessing || subtotal <= 0 ? 0.65 : 1,
                  cursor: isProcessing || subtotal <= 0 ? 'not-allowed' : 'pointer',
                }}
              >
                <CreditCard size={18} />
                {isProcessing ? 'PROCESSING...' : `PAY ${fmtINR(subtotal)} WITH RAZORPAY`}
              </motion.button>

              {/* Trust badges */}
              <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '8px', fontSize: '0.72rem', color: 'var(--text-light)', textAlign: 'center' }}>
                <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                  <Lock size={11} style={{ color: 'var(--secondary-color)' }} /> 256-Bit SSL Encrypted Payment Gateway
                </span>
                <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                  <ShieldCheck size={11} style={{ color: 'var(--secondary-color)' }} /> Official Razorpay Gateway Security Partner
                </span>
              </div>
            </div>

          </div>
        )}
      </div>
    </div>
  );
}
