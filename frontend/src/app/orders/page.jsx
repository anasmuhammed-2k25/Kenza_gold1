'use client';

import { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../../context/AuthContext';
import { motion } from 'framer-motion';
import { Package, CheckCircle2, Clock, MapPin, CreditCard } from 'lucide-react';
import Link from 'next/link';

export default function OrdersPage() {
  const { user, token } = useContext(AuthContext);
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!user) {
        setIsLoading(false);
        return;
      }

      try {
        const API_URL = process.env.NEXT_PUBLIC_API_URL || process.env.VITE_API_URL || 'http://localhost:5000';
        const res = await fetch(`${API_URL}/api/orders/myorders`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (res.ok) {
          const data = await res.json();
          setOrders(data);
        }
      } catch (error) {
        console.error('Error fetching user orders:', error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchOrders();
  }, [user, token]);

  if (!user && !isLoading) {
    return (
      <div className="container" style={{ minHeight: '60vh', textAlign: 'center', padding: '6rem 2rem' }}>
        <h2 style={{ fontFamily: 'var(--font-heading)', color: '#fff', fontSize: '2rem', marginBottom: '1rem' }}>
          Account Authentication Required
        </h2>
        <p style={{ color: 'var(--text-light)', marginBottom: '2rem' }}>
          Please sign in to view your Atelier purchase history and Razorpay order receipts.
        </p>
        <Link href="/login?redirect=/orders" className="btn-primary" style={{ display: 'inline-block' }}>
          SIGN IN TO ACCOUNT
        </Link>
      </div>
    );
  }

  return (
    <div className="orders-page section-padding" style={{ minHeight: '80vh', paddingTop: '3rem' }}>
      <div className="container">
        {/* Header Title */}
        <div style={{ textAlign: 'center', marginBottom: '3.5rem' }}>
          <span style={{ fontSize: '0.75rem', letterSpacing: '3px', textTransform: 'uppercase', color: 'var(--secondary-color)', display: 'block', marginBottom: '8px' }}>
            ATELIER ACQUISITIONS
          </span>
          <h1 style={{ fontFamily: 'var(--font-heading, "Cinzel", serif)', fontSize: '2.5rem', color: '#fff', fontWeight: 500 }}>
            My Orders &amp; Receipts ({orders.length})
          </h1>
        </div>

        {isLoading ? (
          <div style={{ textAlign: 'center', padding: '4rem', color: 'var(--secondary-color)', letterSpacing: '2px', textTransform: 'uppercase' }}>
            Retrieving Order History...
          </div>
        ) : orders.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{
              textAlign: 'center',
              padding: '5rem 2rem',
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid rgba(197, 160, 89, 0.2)',
              maxWidth: '650px',
              margin: '0 auto',
            }}
          >
            <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'rgba(197,160,89,0.1)', border: '1px solid var(--secondary-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1.5rem', color: 'var(--secondary-color)' }}>
              <Package size={28} />
            </div>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-light)', marginBottom: '2rem', letterSpacing: '1px' }}>
              You have not placed any fine jewelry orders yet.
            </p>
            <Link href="/products" className="btn-primary" style={{ display: 'inline-block' }}>
              EXPLORE COLLECTIONS
            </Link>
          </motion.div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {orders.map((order, index) => {
              const totalPrice = typeof order.totalPrice === 'number' ? order.totalPrice : parseFloat(order.totalPrice) || 0;
              return (
                <motion.div
                  key={order._id || index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  style={{
                    background: '#0d0d0d',
                    border: '1px solid rgba(197, 160, 89, 0.25)',
                    padding: '2rem',
                  }}
                >
                  {/* Order Top Bar */}
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem', borderBottom: '1px solid rgba(255,255,255,0.08)', paddingBottom: '1.2rem', marginBottom: '1.5rem' }}>
                    <div>
                      <span style={{ fontSize: '0.72rem', letterSpacing: '1.5px', textTransform: 'uppercase', color: 'var(--text-light)', display: 'block', marginBottom: '4px' }}>
                        ORDER #{order._id?.substring(0, 10).toUpperCase()}
                      </span>
                      <span style={{ fontSize: '0.85rem', color: '#fff' }}>
                        Placed on {new Date(order.createdAt || Date.now()).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                      </span>
                    </div>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                      <span style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        background: order.isPaid ? 'rgba(78, 202, 100, 0.12)' : 'rgba(255, 165, 0, 0.12)',
                        border: `1px solid ${order.isPaid ? '#4ECA64' : '#FFA500'}`,
                        color: order.isPaid ? '#4ECA64' : '#FFA500',
                        fontSize: '0.75rem',
                        letterSpacing: '1.5px',
                        padding: '4px 12px',
                        textTransform: 'uppercase',
                      }}>
                        {order.isPaid ? <CheckCircle2 size={13} /> : <Clock size={13} />}
                        {order.isPaid ? 'PAID & CONFIRMED' : 'PROCESSING'}
                      </span>

                      <span style={{ fontSize: '1.3rem', fontWeight: 600, color: 'var(--secondary-color)', fontFamily: 'var(--font-heading)' }}>
                        ${totalPrice.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  {/* Items Breakdown */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
                    {order.orderItems?.map((item, idx) => {
                      const itemTitle = item.title || item.product?.title || 'Masterpiece Jewelry';
                      const itemImage = item.image || item.product?.image || '/ornament-solitaire-ring.png';
                      const itemPrice = typeof item.price === 'number' ? item.price : parseFloat(item.price) || 0;
                      const itemQty = item.quantity || 1;
                      return (
                        <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '1.2rem', background: 'rgba(255,255,255,0.02)', padding: '1rem', border: '1px solid rgba(255,255,255,0.05)' }}>
                          <div style={{ width: '70px', height: '70px', border: '1px solid rgba(197,160,89,0.2)', overflow: 'hidden', flexShrink: 0 }}>
                            <img src={itemImage} alt={itemTitle} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                          </div>
                          <div style={{ flex: 1, minWidth: 0 }}>
                            <h4 style={{ fontSize: '1rem', color: '#fff', margin: '0 0 4px', fontWeight: 500 }}>
                              {itemTitle}
                            </h4>
                            <span style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>
                              Qty: {itemQty} × ${itemPrice.toLocaleString()}
                            </span>
                          </div>
                          <span style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--secondary-color)' }}>
                            ${(itemPrice * itemQty).toLocaleString()}
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Order Footer Details (Payment ID & Shipping) */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '1.2rem', fontSize: '0.8rem', color: 'var(--text-light)' }}>
                    <div>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--secondary-color)', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                        <CreditCard size={13} /> Razorpay Transaction Details
                      </span>
                      <span>Payment ID: {order.paymentResult?.id || 'pay_razorpay_verified'}</span>
                      {order.paymentResult?.orderId && (
                        <span style={{ display: 'block', fontSize: '0.75rem', opacity: 0.8 }}>
                          Razorpay Order: {order.paymentResult.orderId}
                        </span>
                      )}
                    </div>
                    <div>
                      <span style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--secondary-color)', marginBottom: '4px', textTransform: 'uppercase', letterSpacing: '1px' }}>
                        <MapPin size={13} /> Shipping Destination
                      </span>
                      <span>{order.shippingAddress?.address}, {order.shippingAddress?.city} - {order.shippingAddress?.postalCode} ({order.shippingAddress?.country || 'India'})</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
