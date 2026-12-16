'use client';

import React from 'react';
import Link from 'next/link';
import { Gem, Share2, Globe, Heart, ShieldCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="footer" style={{ borderTop: '1px solid var(--border-color)', backgroundColor: 'var(--bg-pure)' }}>
      <div className="container footer-container">
        {/* Brand Column */}
        <div className="footer-brand">
          <Link href="/" className="logo">
            <Gem className="logo-mark" strokeWidth={1.5} />
            <span className="logo-text">
              KENZA GOLD
              <em>FINE JEWELRY & DIAMONDS</em>
            </span>
          </Link>
          <p className="footer-desc">
            Exquisite gold and solitaire diamond jewelry, hand-crafted in small batch atelier releases since 1988.
          </p>
          <div className="footer-socials">
            <a href="#" aria-label="Global Store">
              <Globe size={18} />
            </a>
            <a href="#" aria-label="Share">
              <Share2 size={18} />
            </a>
            <a href="#" aria-label="Favorites">
              <Heart size={18} />
            </a>
            <a href="#" aria-label="Guarantee">
              <ShieldCheck size={18} />
            </a>
          </div>
        </div>

        {/* Navigation Links Columns */}
        <div className="footer-links-grid">
          {/* Shop */}
          <div className="footer-col">
            <h4>COLLECTIONS</h4>
            <ul>
              <li><Link href="/shop">Solitaire Rings</Link></li>
              <li><Link href="/shop">Diamond Necklaces</Link></li>
              <li><Link href="/shop">Baguette Earrings</Link></li>
              <li><Link href="/shop">Solid Gold Cuffs</Link></li>
              <li><Link href="/shop">New Arrivals</Link></li>
            </ul>
          </div>

          {/* About */}
          <div className="footer-col">
            <h4>THE ATELIER</h4>
            <ul>
              <li><Link href="/about">Our Story</Link></li>
              <li><Link href="/about">Craftsmanship</Link></li>
              <li><Link href="/about">Ethical Sourcing</Link></li>
              <li><Link href="/about">Conflict-Free Diamonds</Link></li>
              <li><Link href="/contact">Boutique Locations</Link></li>
            </ul>
          </div>

          {/* Client Care */}
          <div className="footer-col">
            <h4>CLIENT CARE</h4>
            <ul>
              <li><Link href="/contact">Book Appointment</Link></li>
              <li><Link href="/contact">Custom Bespoke Orders</Link></li>
              <li><Link href="/contact">Insured Shipping & Delivery</Link></li>
              <li><Link href="/contact">Ring Size Guide</Link></li>
              <li><Link href="/contact">Returns & Lifetime Warranty</Link></li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Strip */}
      <div className="footer-bottom" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
        <div className="container footer-bottom-container">
          <p>© {new Date().getFullYear()} KENZA GOLD FINE JEWELRY INC. ALL RIGHTS RESERVED.</p>
          <div className="footer-bottom-links">
            <Link href="/about">PRIVACY POLICY</Link>
            <span>•</span>
            <Link href="/about">TERMS OF SERVICE</Link>
            <span>•</span>
            <Link href="/about">ACCESSIBILITY</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
