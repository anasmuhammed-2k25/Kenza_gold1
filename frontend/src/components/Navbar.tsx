'use client';

import React, { useState, useEffect, useContext } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ShoppingBag, User, Menu, X, Gem, LogIn } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { AuthContext } from '../context/AuthContext';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { totalItems, setIsCartOpen, setIsSearchOpen } = useCart();
  const { user } = useContext(AuthContext);


  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  const navLinks = [
    { name: 'COLLECTIONS', href: '/shop' },
    { name: 'ABOUT', href: '/about' },
    { name: 'CONTACT', href: '/contact' },
  ];

  return (
    <>
      <header
        className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          width: '100%',
          zIndex: 1000,
          transition: 'all 0.4s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
          padding: scrolled ? '1rem 0' : '1.8rem 0',
          background: scrolled ? 'rgba(5, 5, 5, 0.95)' : 'rgba(5, 5, 5, 0.35)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          borderBottom: scrolled ? '1px solid rgba(197, 160, 89, 0.25)' : '1px solid rgba(255, 255, 255, 0.08)',
        }}
      >
        <div className="container nav-content">
          {/* Left Navigation Links: COLLECTIONS, ABOUT, CONTACT */}
          <div className="nav-left d-desktop">
            <nav className="nav-links">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className={pathname === link.href ? 'active' : ''}
                >
                  {link.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* Center Brand Logo */}
          <div className="nav-center">
            <Link href="/" className="logo">
              <Gem className="logo-mark" strokeWidth={1.5} />
              <span className="logo-text">
                KENZA GOLD
                <em>FINE JEWELRY & DIAMONDS</em>
              </span>
            </Link>
          </div>

          {/* Right Action Icons */}
          <div className="nav-right">
            <button
              onClick={() => setIsSearchOpen(true)}
              className="icon-btn"
              aria-label="Search"
              style={{ color: 'var(--text-dark)' }}
            >
              <Search size={19} className="icon" />
            </button>

            <Link href={user ? '/profile' : '/login'} className="icon-btn d-desktop" aria-label="Account">
              <User size={19} className="icon" />
            </Link>

            <button
              onClick={() => setIsCartOpen(true)}
              className="icon-btn cart-icon"
              aria-label="Shopping Bag"
              style={{ color: 'var(--text-dark)', position: 'relative' }}
            >
              <ShoppingBag size={19} className="icon" />
              {totalItems > 0 && (
                <span className="cart-badge">
                  {totalItems}
                </span>
              )}
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="icon-btn d-mobile"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Slide-down Panel */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              style={{
                background: 'rgba(5, 5, 5, 0.98)',
                borderBottom: '1px solid var(--border-color)',
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  padding: '2rem 1.5rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '1.2rem',
                }}
              >
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    style={{
                      fontFamily: 'var(--font-heading)',
                      fontSize: '1.2rem',
                      letterSpacing: '2px',
                      color: pathname === link.href ? 'var(--secondary-color)' : 'var(--text-dark)',
                      textTransform: 'uppercase',
                    }}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}
