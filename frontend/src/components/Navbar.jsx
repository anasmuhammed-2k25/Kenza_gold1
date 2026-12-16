'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { ShoppingCart, LogIn, Menu, X, Search, User, LogOut, Gem, Package, Heart, Crown, ChevronDown } from 'lucide-react';
import { useContext, useEffect, useState, useRef } from 'react';
import { AuthContext } from '../context/AuthContext';
import { CartContext } from '../context/CartContext';
import { WishlistContext } from '../context/WishlistContext';

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'Collections', href: '/products' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const { cartCount, setIsCartOpen, setIsSearchOpen } = useContext(CartContext);
  const { wishlistCount } = useContext(WishlistContext);
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef(null);
  const router = useRouter();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close panels on route change
  useEffect(() => {
    setMobileOpen(false);
    setProfileOpen(false);
  }, [pathname]);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Lock body scroll while the mobile panel is open
  useEffect(() => {
    if (typeof document !== 'undefined') {
      document.body.style.overflow = mobileOpen ? 'hidden' : '';
    }
    return () => {
      if (typeof document !== 'undefined') {
        document.body.style.overflow = '';
      }
    };
  }, [mobileOpen]);

  return (
    <>
      <style>{`
        /* ── Profile Avatar Button ── */
        .profile-dropdown-wrapper {
          position: relative;
        }
        .profile-avatar-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          background: transparent;
          border: 1px solid rgba(197, 160, 89, 0.35);
          cursor: pointer;
          padding: 4px 10px 4px 4px;
          transition: all 0.3s ease;
          font-family: var(--font-body);
        }
        .profile-avatar-btn:hover {
          border-color: var(--secondary-color);
          background: rgba(197, 160, 89, 0.06);
        }
        .profile-avatar-initial {
          width: 30px;
          height: 30px;
          border-radius: 50%;
          background: rgba(197, 160, 89, 0.15);
          border: 1px solid var(--secondary-color);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-heading);
          font-size: 0.9rem;
          color: var(--secondary-color);
          flex-shrink: 0;
        }

        /* ── Dropdown Panel ── */
        .profile-dropdown {
          position: absolute;
          top: calc(100% + 12px);
          right: 0;
          width: 260px;
          background: #0D0D0D;
          border: 1px solid rgba(197, 160, 89, 0.2);
          z-index: 2000;
          animation: dropdownFadeIn 0.2s ease;
          box-shadow: 0 20px 60px rgba(0,0,0,0.6);
        }
        @keyframes dropdownFadeIn {
          from { opacity: 0; transform: translateY(-8px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        /* Head section with avatar + name */
        .profile-dropdown-head {
          display: flex;
          align-items: center;
          gap: 12px;
          padding: 1.1rem 1.2rem;
        }
        .profile-dropdown-avatar {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: rgba(197, 160, 89, 0.12);
          border: 1px solid var(--secondary-color);
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: var(--font-heading);
          font-size: 1.1rem;
          color: var(--secondary-color);
          flex-shrink: 0;
        }
        .profile-dropdown-name {
          font-size: 0.85rem;
          font-weight: 400;
          color: var(--text-dark);
          letter-spacing: 1px;
          margin: 0 0 2px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .profile-dropdown-email {
          font-size: 0.72rem;
          color: var(--text-light);
          letter-spacing: 0.5px;
          margin: 0 0 5px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .profile-dropdown-badge {
          display: inline-flex;
          align-items: center;
          gap: 4px;
          font-size: 0.62rem;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: var(--secondary-color);
          border: 1px solid rgba(197, 160, 89, 0.3);
          padding: 2px 8px;
          background: rgba(197, 160, 89, 0.06);
        }

        /* Divider */
        .profile-dropdown-divider {
          height: 1px;
          background: rgba(255, 255, 255, 0.06);
          margin: 0;
        }

        /* Nav links */
        .profile-dropdown-links {
          padding: 0.5rem 0;
        }
        .profile-dropdown-item {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 0.75rem 1.2rem;
          font-size: 0.78rem;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: var(--text-light);
          transition: all 0.25s ease;
          font-family: var(--font-body);
        }
        .profile-dropdown-item:hover {
          color: var(--secondary-color);
          background: rgba(197, 160, 89, 0.05);
          padding-left: 1.5rem;
        }

        /* Logout */
        .profile-dropdown-logout {
          display: flex;
          align-items: center;
          gap: 10px;
          width: 100%;
          padding: 0.9rem 1.2rem;
          font-size: 0.78rem;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          color: #ff6b6b;
          background: transparent;
          border: none;
          cursor: pointer;
          font-family: var(--font-body);
          transition: all 0.25s ease;
          text-align: left;
        }
        .profile-dropdown-logout:hover {
          background: rgba(255, 107, 107, 0.06);
        }

        .nav-action-btn {
          background: transparent;
          border: none;
          color: inherit;
          cursor: pointer;
          display: flex;
          align-items: center;
          padding: 4px;
          position: relative;
          transition: transform 0.2s ease, color 0.2s ease;
        }
        .nav-action-btn:hover {
          color: var(--secondary-color);
          transform: scale(1.08);
        }
      `}</style>

      <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
        <div className="container nav-content">
          <div className="nav-left">
            <button
              type="button"
              className="icon-btn d-mobile"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((v) => !v)}
            >
              {mobileOpen ? <X className="icon" /> : <Menu className="icon" />}
            </button>
            <div className="nav-links d-desktop">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.label}
                  href={link.href}
                  className={pathname === link.href ? 'active' : ''}
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="nav-center">
            <Link href="/" className="logo">
              <Gem className="logo-mark" strokeWidth={1.5} />
              <span className="logo-text">
                KENZA GOLD
                <em>&amp; DIAMOND</em>
              </span>
            </Link>
          </div>

          <div className="nav-right">
            {/* ── Admin Panel Button (visible only for admin users) ── */}
            {user?.role === 'admin' && (
              <button
                onClick={() => router.push('/admin')}
                id="navbar-admin-panel-btn"
                title="Go to Admin Panel"
                style={{
                  background: 'var(--secondary-color)',
                  color: '#000000',
                  border: 'none',
                  cursor: 'pointer',
                  padding: '8px 18px',
                  fontSize: '0.75rem',
                  letterSpacing: '2px',
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '7px',
                  transition: 'opacity 0.25s ease',
                  whiteSpace: 'nowrap',
                  fontFamily: 'var(--font-body)',
                }}
                onMouseEnter={e => e.currentTarget.style.opacity = '0.85'}
                onMouseLeave={e => e.currentTarget.style.opacity = '1'}
              >
                <Crown size={14} />
                <span>Admin Panel</span>
              </button>
            )}

            {/* ── Search Icon Button ── */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="nav-action-btn"
              title="Search Atelier Collections"
              aria-label="Search"
            >
              <Search className="icon" />
            </button>

            {user ? (
              <>
                {/* ── Avatar Dropdown ── */}
                <div ref={profileRef} className="profile-dropdown-wrapper d-desktop">
                  <button
                    className="profile-avatar-btn"
                    onClick={() => setProfileOpen((v) => !v)}
                    aria-expanded={profileOpen}
                    aria-label="Profile menu"
                  >
                    <span className="profile-avatar-initial">
                      {user.name?.charAt(0).toUpperCase()}
                    </span>
                    <ChevronDown
                      size={12}
                      style={{
                        transition: 'transform 0.3s ease',
                        transform: profileOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        color: 'var(--secondary-color)',
                      }}
                    />
                  </button>

                  {profileOpen && (
                    <div className="profile-dropdown">
                      {/* User info header */}
                      <div className="profile-dropdown-head">
                        <div className="profile-dropdown-avatar">
                          {user.name?.charAt(0).toUpperCase()}
                        </div>
                        <div style={{ minWidth: 0 }}>
                          <p className="profile-dropdown-name">{user.name}</p>
                          <p className="profile-dropdown-email">{user.email}</p>
                          <span className="profile-dropdown-badge">
                            <Crown size={9} />
                            {user.role === 'admin' ? 'Administrator' : 'Gold Member'}
                          </span>
                        </div>
                      </div>

                      <div className="profile-dropdown-divider" />

                      {/* Navigation links */}
                      <div className="profile-dropdown-links">
                        <Link href="/profile" className="profile-dropdown-item">
                          <User size={13} strokeWidth={1.5} /> My Profile
                        </Link>
                        <Link href="/orders" className="profile-dropdown-item">
                          <Package size={13} strokeWidth={1.5} /> My Orders
                        </Link>
                        <Link href="/wishlist" className="profile-dropdown-item">
                          <Heart size={13} strokeWidth={1.5} /> Wishlist ({wishlistCount})
                        </Link>
                      </div>

                      <div className="profile-dropdown-divider" />

                      {/* Logout */}
                      <button className="profile-dropdown-logout" onClick={logout}>
                        <LogOut size={13} strokeWidth={1.5} /> Sign Out
                      </button>
                    </div>
                  )}
                </div>
              </>
            ) : (
              <Link href="/login" className="admin-link d-desktop">
                <LogIn className="icon" />
                <span>Login</span>
              </Link>
            )}

            <Link href="/wishlist" className="cart-icon" style={{ color: 'inherit', display: 'flex', alignItems: 'center' }} title="Wishlist">
              <Heart className="icon" aria-label="Wishlist" />
              <span className="cart-badge">{wishlistCount}</span>
            </Link>

            {/* ── Cart Sidebar Drawer Trigger Button ── */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="cart-icon nav-action-btn"
              style={{ color: 'inherit', display: 'flex', alignItems: 'center' }}
              title="Open Shopping Bag Drawer"
              aria-label="Shopping Cart"
            >
              <ShoppingCart className="icon" />
              <span className="cart-badge">{cartCount}</span>
            </button>
          </div>
        </div>

        {/* Mobile panel */}
        <div className={`nav-mobile-panel ${mobileOpen ? 'open' : ''}`}>
          <div className="nav-mobile-links">
            <button
              onClick={() => {
                setMobileOpen(false);
                setIsSearchOpen(true);
              }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '10px',
                background: 'rgba(197, 160, 89, 0.1)',
                border: '1px solid rgba(197, 160, 89, 0.3)',
                color: 'var(--secondary-color)',
                padding: '12px 18px',
                margin: '0 0 1rem 0',
                width: '100%',
                fontSize: '0.85rem',
                letterSpacing: '2px',
                textTransform: 'uppercase',
                cursor: 'pointer',
              }}
            >
              <Search size={18} /> Search Collections
            </button>
            {NAV_LINKS.map((link) => (
              <Link key={link.label} href={link.href}>{link.label}</Link>
            ))}
            <div className="nav-mobile-divider" />
            {user ? (
              <>
                {user.role === 'admin' && <Link href="/admin">Admin Dashboard</Link>}
                <Link href="/profile">My Profile</Link>
                <Link href="/orders">My Orders</Link>
                <Link href="/wishlist">Wishlist ({wishlistCount})</Link>
                <button onClick={logout} style={{ color: '#ff6b6b' }}>Sign Out</button>
              </>
            ) : (
              <Link href="/login">Login</Link>
            )}
          </div>
        </div>
        {mobileOpen && <div className="nav-scrim" onClick={() => setMobileOpen(false)} />}
      </nav>
    </>
  );
}
