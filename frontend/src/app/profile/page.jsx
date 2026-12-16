'use client';

import { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { WishlistContext } from '../../context/WishlistContext';
import { CartContext } from '../../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LogOut, User, Package, Settings, Heart, Crown,
  Edit2, Check, X, Mail, Calendar, Shield,
  ShoppingBag, MapPin, Phone, ChevronRight,
  Star, Sparkles, Clock, Trash2
} from 'lucide-react';
import toast from 'react-hot-toast';
import ProtectedRoute from '../../components/ProtectedRoute';
import Link from 'next/link';

/* ─────────────────────────────────────────── Styles ─ */
const S = {
  page: {
    background: 'var(--primary-color)',
    minHeight: '100vh',
    paddingTop: '7rem',
    paddingBottom: '6rem',
  },
  inner: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 2rem',
  },
  // Banner
  banner: {
    position: 'relative',
    background: 'linear-gradient(135deg, #0D0D0D 0%, #1a1208 50%, #0D0D0D 100%)',
    border: '1px solid var(--border-color)',
    padding: '3rem 3rem 2rem',
    marginBottom: '2.5rem',
    overflow: 'hidden',
  },
  bannerBg: {
    position: 'absolute', inset: 0, opacity: 0.04,
    backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 30px, var(--secondary-color) 30px, var(--secondary-color) 31px)`,
    pointerEvents: 'none',
  },
  avatarRing: {
    width: '90px', height: '90px', borderRadius: '50%',
    border: '1px solid var(--secondary-color)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: '2.2rem', fontFamily: 'var(--font-heading)',
    color: 'var(--secondary-color)', background: 'rgba(197,160,89,0.08)',
    flexShrink: 0, position: 'relative',
  },
  badgePill: {
    display: 'inline-flex', alignItems: 'center', gap: '6px',
    padding: '5px 14px',
    border: '1px solid rgba(197,160,89,0.4)',
    color: 'var(--secondary-color)',
    fontSize: '0.7rem', letterSpacing: '2px', textTransform: 'uppercase',
    background: 'rgba(197,160,89,0.06)',
  },
  // Grid
  grid: {
    display: 'grid',
    gridTemplateColumns: '240px 1fr',
    gap: '2rem',
    alignItems: 'flex-start',
  },
  // Sidebar
  sidebar: {
    background: 'var(--bg-soft)',
    border: '1px solid var(--border-color)',
    overflow: 'hidden',
    position: 'sticky',
    top: '7rem',
  },
  navItem: (active) => ({
    width: '100%', display: 'flex', alignItems: 'center', gap: '14px',
    padding: '1rem 1.5rem', background: active ? 'rgba(197,160,89,0.08)' : 'transparent',
    border: 'none', borderLeft: active ? '2px solid var(--secondary-color)' : '2px solid transparent',
    color: active ? 'var(--secondary-color)' : 'var(--text-light)',
    textAlign: 'left', cursor: 'pointer',
    letterSpacing: '1.5px', fontSize: '0.78rem', textTransform: 'uppercase',
    transition: 'all 0.3s ease', fontFamily: 'var(--font-body)',
  }),
  // Content panel
  panel: {
    background: 'var(--bg-soft)',
    border: '1px solid var(--border-color)',
    overflow: 'hidden',
  },
  panelHeader: {
    padding: '2rem 2.5rem',
    borderBottom: '1px solid var(--border-color)',
    display: 'flex', alignItems: 'center', justifyContent: 'space-between',
  },
  panelBody: { padding: '2.5rem' },
  // Stat card
  statCard: {
    background: 'rgba(197,160,89,0.04)',
    border: '1px solid var(--border-color)',
    padding: '1.5rem',
    textAlign: 'center',
  },
  // Input row
  fieldRow: {
    borderBottom: '1px solid rgba(255,255,255,0.08)',
    padding: '1.25rem 0',
    display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem',
  },
  goldBtn: {
    display: 'inline-flex', alignItems: 'center', gap: '8px',
    padding: '10px 24px', background: 'var(--secondary-color)', color: '#0D0D0D',
    fontSize: '0.78rem', letterSpacing: '2px', textTransform: 'uppercase',
    border: 'none', cursor: 'pointer', fontFamily: 'var(--font-body)',
    transition: 'all 0.3s ease',
  },
  ghostBtn: {
    display: 'inline-flex', alignItems: 'center', gap: '8px',
    padding: '10px 24px', background: 'transparent', color: 'var(--text-light)',
    fontSize: '0.78rem', letterSpacing: '2px', textTransform: 'uppercase',
    border: '1px solid rgba(255,255,255,0.15)', cursor: 'pointer', fontFamily: 'var(--font-body)',
    transition: 'all 0.3s ease',
  },
  dangerBtn: {
    display: 'inline-flex', alignItems: 'center', gap: '8px',
    padding: '14px 32px', background: 'transparent', color: '#ff6b6b',
    fontSize: '0.78rem', letterSpacing: '2px', textTransform: 'uppercase',
    border: '1px solid rgba(255,107,107,0.4)', cursor: 'pointer', fontFamily: 'var(--font-body)',
    transition: 'all 0.3s ease', width: '100%', justifyContent: 'center',
  },
  emptyState: {
    textAlign: 'center', padding: '4rem 2rem',
    display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem',
  },
};

/* ─────────────── Tab: Overview ─ */
function OverviewTab({ user, onTabChange }) {
  const joinDate = new Date(user.createdAt || Date.now()).toLocaleDateString('en-US', {
    year: 'numeric', month: 'long', day: 'numeric',
  });

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem', marginBottom: '2.5rem' }}>
        {[
          { icon: ShoppingBag, label: 'Orders', value: '—' },
          { icon: Heart, label: 'Wishlist', value: '—' },
          { icon: Star, label: 'Loyalty Tier', value: 'Gold' },
        ].map(({ icon: Icon, label, value }) => (
          <div key={label} style={S.statCard}>
            <Icon size={22} style={{ color: 'var(--secondary-color)', marginBottom: '0.6rem' }} />
            <div style={{ fontSize: '1.5rem', fontFamily: 'var(--font-heading)', color: 'var(--text-dark)', marginBottom: '4px' }}>{value}</div>
            <div style={{ fontSize: '0.72rem', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--text-light)' }}>{label}</div>
          </div>
        ))}
      </div>

      {/* Account Summary */}
      <div style={{ marginBottom: '2rem' }}>
        <p style={{ fontSize: '0.72rem', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--secondary-color)', marginBottom: '1.2rem' }}>
          Account Summary
        </p>
        {[
          { icon: User, label: 'Full Name', value: user.name },
          { icon: Mail, label: 'Email Address', value: user.email },
          { icon: Calendar, label: 'Member Since', value: joinDate },
          { icon: Shield, label: 'Account Type', value: user.role === 'admin' ? 'Administrator' : 'Member' },
        ].map(({ icon: Icon, label, value }) => (
          <div key={label} style={S.fieldRow}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--text-light)' }}>
              <Icon size={15} style={{ color: 'var(--secondary-color)', strokeWidth: 1.5 }} />
              <span style={{ fontSize: '0.78rem', letterSpacing: '1.5px', textTransform: 'uppercase' }}>{label}</span>
            </div>
            <span style={{ fontSize: '0.9rem', color: 'var(--text-dark)', textAlign: 'right' }}>{value}</span>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <p style={{ fontSize: '0.72rem', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--secondary-color)', marginBottom: '1rem' }}>
        Quick Access
      </p>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '1rem' }}>
        {[
          { icon: Package, label: 'My Orders', tab: 'orders' },
          { icon: Heart, label: 'My Wishlist', tab: 'wishlist' },
          { icon: Edit2, label: 'Edit Details', tab: 'details' },
          { icon: Settings, label: 'Preferences', tab: 'settings' },
        ].map(({ icon: Icon, label, tab }) => (
          <button
            key={label}
            onClick={() => onTabChange(tab)}
            style={{
              display: 'flex', alignItems: 'center', gap: '12px',
              padding: '1rem 1.2rem', background: 'rgba(255,255,255,0.02)',
              border: '1px solid rgba(255,255,255,0.07)',
              color: 'var(--text-light)', cursor: 'pointer',
              fontSize: '0.78rem', letterSpacing: '1.5px', textTransform: 'uppercase',
              transition: 'all 0.3s ease', fontFamily: 'var(--font-body)',
              textAlign: 'left',
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(197,160,89,0.3)'; e.currentTarget.style.color = 'var(--secondary-color)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.07)'; e.currentTarget.style.color = 'var(--text-light)'; }}
          >
            <Icon size={15} style={{ strokeWidth: 1.5 }} />
            {label}
            <ChevronRight size={13} style={{ marginLeft: 'auto', opacity: 0.4 }} />
          </button>
        ))}
      </div>
    </motion.div>
  );
}

/* ─────────────── Tab: Personal Details ─ */
function DetailsTab({ user }) {
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({
    name: user.name || '',
    email: user.email || '',
    phone: '',
    address: '',
    city: '',
    country: '',
  });
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    toast.success('Profile updated successfully', {
      style: { background: 'var(--bg-pure)', color: 'var(--text-dark)', border: '1px solid var(--border-color)', borderRadius: '0' },
    });
    setEditing(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const fields = [
    { key: 'name', label: 'Full Name', icon: User, type: 'text' },
    { key: 'email', label: 'Email Address', icon: Mail, type: 'email' },
    { key: 'phone', label: 'Phone Number', icon: Phone, type: 'tel', placeholder: '+1 (000) 000-0000' },
    { key: 'address', label: 'Street Address', icon: MapPin, type: 'text', placeholder: '123 Main Street' },
    { key: 'city', label: 'City', icon: MapPin, type: 'text', placeholder: 'New York' },
    { key: 'country', label: 'Country', icon: MapPin, type: 'text', placeholder: 'United States' },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '2rem', gap: '0.8rem' }}>
        {editing ? (
          <>
            <button style={S.ghostBtn} onClick={() => setEditing(false)}>
              <X size={14} /> Cancel
            </button>
            <button style={S.goldBtn} onClick={handleSave}>
              <Check size={14} /> Save Changes
            </button>
          </>
        ) : (
          <button style={S.goldBtn} onClick={() => setEditing(true)}>
            <Edit2 size={14} /> Edit Profile
          </button>
        )}
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '0 2rem' }}>
        {fields.map(({ key, label, icon: Icon, type, placeholder }) => (
          <div key={key} style={{ borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '1.5rem', marginBottom: '1.5rem' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.68rem', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--secondary-color)', marginBottom: '0.6rem' }}>
              <Icon size={12} style={{ strokeWidth: 1.5 }} /> {label}
            </label>
            {editing ? (
              <input
                type={type}
                value={form[key]}
                placeholder={placeholder || ''}
                onChange={e => setForm(p => ({ ...p, [key]: e.target.value }))}
                style={{ width: '100%', background: 'transparent', border: 'none', borderBottom: '1px solid var(--secondary-color)', color: 'var(--text-dark)', padding: '8px 0', fontSize: '0.95rem', outline: 'none', fontFamily: 'var(--font-body)', letterSpacing: '0.5px', marginBottom: 0 }}
              />
            ) : (
              <p style={{ fontSize: '0.95rem', color: form[key] ? 'var(--text-dark)' : 'rgba(255,255,255,0.2)', padding: '8px 0' }}>
                {form[key] || '— Not set —'}
              </p>
            )}
          </div>
        ))}
      </div>

      <div style={{ marginTop: '1rem', padding: '1.5rem', background: 'rgba(197,160,89,0.04)', border: '1px solid rgba(197,160,89,0.15)' }}>
        <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
          <Sparkles size={16} style={{ color: 'var(--secondary-color)', marginTop: '2px', flexShrink: 0 }} />
          <div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-dark)', letterSpacing: '1px', marginBottom: '4px' }}>Privacy Assured</p>
            <p style={{ fontSize: '0.78rem', color: 'var(--text-light)', lineHeight: 1.8 }}>
              Your personal information is encrypted and never shared with third parties. Kenza Gold maintains the highest standards of data security.
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

/* ─────────────── Tab: Orders ─ */
function OrdersTab() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate fetch with a slight delay
    const timer = setTimeout(() => {
      setOrders([]); // Replace with real API call
      setLoading(false);
    }, 800);
    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {[1, 2, 3].map(i => (
          <div key={i} style={{ height: '90px', background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', animation: 'pulse 1.5s ease-in-out infinite' }} />
        ))}
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <div style={S.emptyState}>
          <div style={{ width: '80px', height: '80px', borderRadius: '50%', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Package size={30} style={{ color: 'var(--secondary-color)', strokeWidth: 1 }} />
          </div>
          <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, fontSize: '1.4rem', letterSpacing: '3px', color: 'var(--text-dark)' }}>No Orders Yet</h3>
          <p style={{ color: 'var(--text-light)', fontSize: '0.9rem', letterSpacing: '1px', maxWidth: '360px' }}>
            Your order history will appear here once you make your first purchase from our curated collection.
          </p>
          <Link href="/products" style={{
            display: 'inline-flex', alignItems: 'center', gap: '10px',
            padding: '14px 32px', background: 'var(--secondary-color)', color: '#0D0D0D',
            fontSize: '0.78rem', letterSpacing: '3px', textTransform: 'uppercase', marginTop: '0.5rem',
          }}>
            <ShoppingBag size={14} /> Explore Collection
          </Link>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {orders.map((order, i) => (
          <div key={i} style={{ border: '1px solid var(--border-color)', padding: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <Package size={20} style={{ color: 'var(--secondary-color)', strokeWidth: 1.5 }} />
              <div>
                <p style={{ color: 'var(--text-dark)', letterSpacing: '1px', fontSize: '0.85rem' }}>Order #{order._id?.slice(-6)}</p>
                <p style={{ color: 'var(--text-light)', fontSize: '0.75rem', letterSpacing: '1px' }}>{new Date(order.createdAt).toLocaleDateString()}</p>
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ color: 'var(--secondary-color)', fontFamily: 'var(--font-heading)', fontSize: '1rem' }}>${order.totalPrice?.toFixed(2)}</p>
              <span style={{ fontSize: '0.68rem', padding: '3px 10px', border: '1px solid rgba(197,160,89,0.3)', color: 'var(--secondary-color)', letterSpacing: '1.5px', textTransform: 'uppercase' }}>
                {order.status || 'Processing'}
              </span>
            </div>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

/* ─────────────── Tab: Wishlist ─ */
function WishlistTab() {
  const { wishlist, removeFromWishlist, clearWishlist } = useContext(WishlistContext);
  const { addToCart } = useContext(CartContext);

  // Resolve a plain product object from a wishlist item
  const resolveProduct = (item) => {
    if (!item) return null;
    if (item.product && typeof item.product === 'object' && !item.product.product) return item.product;
    return item;
  };

  const resolveId = (item) => {
    const p = resolveProduct(item);
    return p?._id || p?.id || '';
  };

  const handleMoveToCart = (item) => {
    const product = resolveProduct(item);
    if (!product) return;
    addToCart(product);
    removeFromWishlist(resolveId(item));
  };

  if (wishlist.length === 0) {
    return (
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <div style={S.emptyState}>
          <div style={{ width: '80px', height: '80px', borderRadius: '50%', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Heart size={30} style={{ color: 'var(--secondary-color)', strokeWidth: 1 }} />
          </div>
          <h3 style={{ fontFamily: 'var(--font-heading)', fontWeight: 400, fontSize: '1.4rem', letterSpacing: '3px', color: 'var(--text-dark)' }}>Your Wishlist Awaits</h3>
          <p style={{ color: 'var(--text-light)', fontSize: '0.9rem', letterSpacing: '1px', maxWidth: '360px' }}>
            Save your favourite pieces and return to them whenever inspiration strikes. Your wishlist is your personal edit.
          </p>
          <Link href="/products" style={{
            display: 'inline-flex', alignItems: 'center', gap: '10px',
            padding: '14px 32px', background: 'transparent', color: 'var(--secondary-color)',
            fontSize: '0.78rem', letterSpacing: '3px', textTransform: 'uppercase', marginTop: '0.5rem',
            border: '1px solid var(--secondary-color)',
          }}>
            <Heart size={14} /> Browse Collection
          </Link>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      {/* Toolbar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <p style={{ fontSize: '0.75rem', letterSpacing: '2px', color: 'var(--text-light)', textTransform: 'uppercase' }}>
          {wishlist.length} {wishlist.length === 1 ? 'Piece' : 'Pieces'} Saved
        </p>
        <button
          onClick={clearWishlist}
          style={{ background: 'transparent', border: 'none', color: '#ff6b6b', fontSize: '0.72rem', letterSpacing: '1px', textTransform: 'uppercase', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' }}
        >
          <Trash2 size={13} /> Clear All
        </button>
      </div>

      {/* Items Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '1.5rem' }}>
        <AnimatePresence>
          {wishlist.map((item, index) => {
            const product = resolveProduct(item);
            if (!product) return null;
            const id = resolveId(item);
            const price = typeof product.price === 'number' ? product.price : parseFloat(product.price) || 0;

            return (
              <motion.div
                key={id || index}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.93 }}
                transition={{ delay: index * 0.05, duration: 0.35 }}
                style={{
                  background: 'rgba(255,255,255,0.02)',
                  border: '1px solid var(--border-color)',
                  display: 'flex',
                  flexDirection: 'column',
                  overflow: 'hidden',
                  transition: 'border-color 0.3s',
                }}
                onMouseEnter={e => (e.currentTarget.style.borderColor = 'rgba(197,160,89,0.4)')}
                onMouseLeave={e => (e.currentTarget.style.borderColor = 'var(--border-color)')}
              >
                {/* Image */}
                <Link href={`/products/${id}`} style={{ textDecoration: 'none', display: 'block' }}>
                  <div style={{ height: '180px', overflow: 'hidden', position: 'relative' }}>
                    <img
                      src={product.image || 'https://placehold.co/400x400/0d0d0d/c5a059?text=Kenza'}
                      alt={product.title || 'Jewelry'}
                      style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.4s ease' }}
                      onMouseEnter={e => (e.currentTarget.style.transform = 'scale(1.06)')}
                      onMouseLeave={e => (e.currentTarget.style.transform = 'scale(1)')}
                      onError={e => { e.currentTarget.src = 'https://placehold.co/400x400/0d0d0d/c5a059?text=Kenza'; }}
                    />
                    <span style={{
                      position: 'absolute', top: '8px', left: '8px',
                      background: 'rgba(0,0,0,0.75)', border: '1px solid rgba(197,160,89,0.3)',
                      color: 'var(--secondary-color)', fontSize: '0.6rem', letterSpacing: '1px',
                      padding: '2px 7px', textTransform: 'uppercase',
                    }}>
                      {product.category || 'Luxury Gold'}
                    </span>
                  </div>
                </Link>

                {/* Details */}
                <div style={{ padding: '1rem', flex: 1, display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <Link href={`/products/${id}`} style={{ textDecoration: 'none' }}>
                    <p style={{ fontSize: '0.88rem', color: 'var(--text-dark)', fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', margin: 0 }}>
                      {product.title || 'Masterpiece'}
                    </p>
                  </Link>
                  <p style={{ fontSize: '1rem', color: 'var(--secondary-color)', fontFamily: 'var(--font-heading)', margin: 0 }}>
                    ₹{price.toLocaleString('en-IN')}
                  </p>

                  {/* Action buttons */}
                  <div style={{ display: 'flex', gap: '6px', marginTop: 'auto' }}>
                    <button
                      onClick={() => handleMoveToCart(item)}
                      style={{
                        flex: 1, padding: '8px 6px', background: 'var(--secondary-color)', color: '#0D0D0D',
                        border: 'none', cursor: 'pointer', fontSize: '0.62rem', letterSpacing: '1px',
                        textTransform: 'uppercase', fontFamily: 'var(--font-body)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px',
                        transition: 'opacity 0.2s',
                      }}
                    >
                      <ShoppingBag size={12} /> Move to Bag
                    </button>
                    <button
                      onClick={() => removeFromWishlist(id)}
                      title="Remove"
                      style={{
                        background: 'transparent', border: '1px solid rgba(255,107,107,0.35)',
                        color: '#ff6b6b', padding: '8px 10px', cursor: 'pointer',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        transition: 'background 0.2s',
                      }}
                      onMouseEnter={e => (e.currentTarget.style.background = 'rgba(255,107,107,0.08)')}
                      onMouseLeave={e => (e.currentTarget.style.background = 'transparent')}
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Link to full wishlist page */}
      <div style={{ marginTop: '2rem', textAlign: 'center' }}>
        <Link
          href="/wishlist"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            fontSize: '0.72rem', letterSpacing: '2px', textTransform: 'uppercase',
            color: 'var(--secondary-color)', textDecoration: 'none',
            borderBottom: '1px solid rgba(197,160,89,0.4)', paddingBottom: '2px',
          }}
        >
          View Full Wishlist Page <ChevronRight size={12} />
        </Link>
      </div>
    </motion.div>
  );
}

/* ─────────────── Tab: Settings ─ */
function SettingsTab({ onLogout }) {
  const [hoverLogout, setHoverLogout] = useState(false);

  const preferences = [
    { label: 'Email Newsletters', desc: 'Receive curated collections and exclusive offers' },
    { label: 'New Arrivals Alerts', desc: 'Be first to know about new masterpieces' },
    { label: 'Order Updates', desc: 'Track your jewelry journey in real time' },
  ];

  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
      <p style={{ fontSize: '0.72rem', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--secondary-color)', marginBottom: '1.2rem' }}>
        Notification Preferences
      </p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0', marginBottom: '2.5rem' }}>
        {preferences.map(({ label, desc }) => (
          <div key={label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '1.2rem 0', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
            <div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-dark)', letterSpacing: '1px', marginBottom: '3px' }}>{label}</p>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-light)' }}>{desc}</p>
            </div>
            <label style={{ position: 'relative', cursor: 'pointer' }}>
              <input type="checkbox" defaultChecked style={{ opacity: 0, width: 0, height: 0 }} />
              <span style={{
                display: 'block', width: '44px', height: '22px',
                background: 'rgba(197,160,89,0.4)', border: '1px solid rgba(197,160,89,0.5)',
                borderRadius: '11px', position: 'relative', cursor: 'pointer',
              }}>
                <span style={{ position: 'absolute', top: '3px', left: '22px', width: '14px', height: '14px', background: 'var(--secondary-color)', borderRadius: '50%' }} />
              </span>
            </label>
          </div>
        ))}
      </div>

      <p style={{ fontSize: '0.72px', letterSpacing: '2px', textTransform: 'uppercase', color: 'var(--secondary-color)', marginBottom: '1.2rem', fontSize: '0.72rem' }}>
        Danger Zone
      </p>
      <button
        style={{ ...S.dangerBtn, background: hoverLogout ? 'rgba(255,107,107,0.08)' : 'transparent' }}
        onMouseEnter={() => setHoverLogout(true)}
        onMouseLeave={() => setHoverLogout(false)}
        onClick={onLogout}
      >
        <LogOut size={14} /> Sign Out of Account
      </button>
    </motion.div>
  );
}

/* ─────────────── Main Profile Page ─ */
const TABS = [
  { id: 'overview', label: 'Overview', icon: Crown },
  { id: 'details', label: 'My Details', icon: User },
  { id: 'orders', label: 'Orders', icon: Package },
  { id: 'wishlist', label: 'Wishlist', icon: Heart },
  { id: 'settings', label: 'Settings', icon: Settings },
];

function ProfileContent() {
  const { user, logout } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('overview');

  if (!user) return null;

  const joinDate = new Date(user.createdAt || Date.now()).toLocaleDateString('en-US', {
    year: 'numeric', month: 'short',
  });

  const tabLabels = { overview: 'Overview', details: 'My Details', orders: 'Orders', wishlist: 'Wishlist', settings: 'Settings' };

  return (
    <div style={S.page}>
      <div style={S.inner}>

        {/* ── Header Banner ── */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={S.banner}
        >
          <div style={S.bannerBg} />
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: '2rem', flexWrap: 'wrap' }}>
            <div style={{ position: 'relative' }}>
              <div style={S.avatarRing}>
                {user.name?.charAt(0).toUpperCase()}
              </div>
              <div style={{ position: 'absolute', bottom: 0, right: 0, width: '18px', height: '18px', borderRadius: '50%', background: '#4ade80', border: '2px solid #0D0D0D' }} title="Online" />
            </div>

            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
                <h1 style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', letterSpacing: '4px', fontWeight: 400, color: 'var(--text-dark)', margin: 0, textTransform: 'uppercase' }}>
                  {user.name}
                </h1>
                <div style={S.badgePill}>
                  <Crown size={10} /> {user.role === 'admin' ? 'Administrator' : 'Gold Member'}
                </div>
              </div>
              <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: 'var(--text-light)', letterSpacing: '0.5px' }}>
                  <Mail size={12} style={{ color: 'var(--secondary-color)' }} /> {user.email}
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '0.8rem', color: 'var(--text-light)', letterSpacing: '0.5px' }}>
                  <Clock size={12} style={{ color: 'var(--secondary-color)' }} /> Member since {joinDate}
                </span>
              </div>
            </div>

            <Link href="/products" style={{
              display: 'flex', alignItems: 'center', gap: '8px',
              padding: '12px 28px', border: '1px solid var(--border-color)',
              color: 'var(--secondary-color)', fontSize: '0.75rem', letterSpacing: '2px', textTransform: 'uppercase',
              transition: 'all 0.3s ease',
            }} onMouseEnter={e => { e.currentTarget.style.background = 'rgba(197,160,89,0.08)'; }} onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; }}>
              <ShoppingBag size={14} /> Shop Now
            </Link>
          </div>
        </motion.div>

        {/* ── Main Grid ── */}
        <div style={S.grid}>

          {/* Sidebar Navigation */}
          <motion.aside
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            style={S.sidebar}
          >
            <div style={{ padding: '1rem 0' }}>
              {TABS.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  style={S.navItem(activeTab === id)}
                  onClick={() => setActiveTab(id)}
                  onMouseEnter={e => { if (activeTab !== id) { e.currentTarget.style.color = 'var(--text-dark)'; e.currentTarget.style.background = 'rgba(255,255,255,0.03)'; } }}
                  onMouseLeave={e => { if (activeTab !== id) { e.currentTarget.style.color = 'var(--text-light)'; e.currentTarget.style.background = 'transparent'; } }}
                >
                  <Icon size={14} style={{ strokeWidth: 1.5, flexShrink: 0 }} />
                  {label}
                </button>
              ))}
            </div>
            <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', padding: '1rem 0' }}>
              <button
                style={S.navItem(false)}
                onClick={logout}
                onMouseEnter={e => { e.currentTarget.style.color = '#ff6b6b'; e.currentTarget.style.background = 'rgba(255,107,107,0.05)'; }}
                onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-light)'; e.currentTarget.style.background = 'transparent'; }}
              >
                <LogOut size={14} style={{ strokeWidth: 1.5 }} /> Sign Out
              </button>
            </div>
          </motion.aside>

          {/* Content Panel */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            style={S.panel}
          >
            <div style={S.panelHeader}>
              <div>
                <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', letterSpacing: '3px', fontWeight: 400, color: 'var(--text-dark)', margin: 0, textTransform: 'uppercase' }}>
                  {tabLabels[activeTab]}
                </h2>
                <p style={{ color: 'var(--text-light)', fontSize: '0.75rem', letterSpacing: '1px', marginTop: '4px' }}>
                  {activeTab === 'overview' && 'Your account at a glance'}
                  {activeTab === 'details' && 'Manage your personal information'}
                  {activeTab === 'orders' && 'Your complete purchase history'}
                  {activeTab === 'wishlist' && 'Pieces you love, saved for later'}
                  {activeTab === 'settings' && 'Customize your preferences'}
                </p>
              </div>
              {/* Breadcrumb-style path */}
              <span style={{ fontSize: '0.68rem', letterSpacing: '1.5px', color: 'rgba(255,255,255,0.2)', textTransform: 'uppercase' }}>
                Profile / {tabLabels[activeTab]}
              </span>
            </div>

            <div style={S.panelBody}>
              <AnimatePresence mode="wait">
                {activeTab === 'overview' && <OverviewTab key="overview" user={user} onTabChange={setActiveTab} />}
                {activeTab === 'details' && <DetailsTab key="details" user={user} />}
                {activeTab === 'orders' && <OrdersTab key="orders" />}
                {activeTab === 'wishlist' && <WishlistTab key="wishlist" />}
                {activeTab === 'settings' && <SettingsTab key="settings" onLogout={logout} />}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Pulse animation for loading skeleton */}
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.4; }
          50% { opacity: 0.9; }
        }
        @media (max-width: 768px) {
          .profile-grid { grid-template-columns: 1fr !important; }
          .profile-sidebar { position: static !important; }
        }
      `}</style>
    </div>
  );
}

export default function ProfilePage() {
  return (
    <ProtectedRoute>
      <ProfileContent />
    </ProtectedRoute>
  );
}
