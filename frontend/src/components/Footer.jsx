import Link from 'next/link';
import { Gem, Mail, MapPin, Phone } from 'lucide-react';
import { FaInstagram, FaFacebook, FaTwitter } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="footer" style={{ backgroundColor: 'var(--primary-color)', padding: '5rem 0 2rem', color: 'var(--text-dark)', borderTop: '1px solid var(--border-color)' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '4rem', marginBottom: '4rem' }}>
          
          <div className="footer-brand">
            <Link href="/" className="logo" style={{ marginBottom: '1.5rem' }}>
              <Gem className="logo-mark" strokeWidth={1.5} />
              <span className="logo-text">
                KENZA GOLD
                <em>&amp; DIAMOND</em>
              </span>
            </Link>
            <p style={{ color: 'var(--text-light)', marginBottom: '1.5rem', lineHeight: '1.8' }}>
              Crafting elegance and defining luxury through timeless masterpiece jewelry since 1999. Experience the art of fine jewelry.
            </p>
            <div style={{ display: 'flex', gap: '1rem' }}>
              <a href="#" style={{ color: 'var(--text-dark)', transition: 'color 0.3s' }}><FaInstagram size={20} /></a>
              <a href="#" style={{ color: 'var(--text-dark)', transition: 'color 0.3s' }}><FaFacebook size={20} /></a>
              <a href="#" style={{ color: 'var(--text-dark)', transition: 'color 0.3s' }}><FaTwitter size={20} /></a>
            </div>
          </div>

          <div className="footer-links">
            <h4 style={{ fontSize: '1.1rem', marginBottom: '1.5rem', fontWeight: '600' }}>Quick Links</h4>
            <ul style={{ listStyle: 'none', padding: 0 }}>
              <li style={{ marginBottom: '0.8rem' }}><Link href="/about" style={{ color: 'var(--text-light)' }}>Our Story</Link></li>
              <li style={{ marginBottom: '0.8rem' }}><Link href="/products" style={{ color: 'var(--text-light)' }}>Shop Collections</Link></li>
              <li style={{ marginBottom: '0.8rem' }}><Link href="#" style={{ color: 'var(--text-light)' }}>Bespoke Design</Link></li>
              <li style={{ marginBottom: '0.8rem' }}><Link href="#" style={{ color: 'var(--text-light)' }}>Care Guide</Link></li>
            </ul>
          </div>

          <div className="footer-contact">
             <h4 style={{ fontSize: '1.1rem', marginBottom: '1.5rem', fontWeight: '600' }}>Contact Us</h4>
             <ul style={{ listStyle: 'none', padding: 0 }}>
               <li style={{ marginBottom: '1rem', display: 'flex', gap: '0.8rem', color: 'var(--text-light)' }}>
                 <MapPin size={18} style={{ flexShrink: 0, marginTop: '4px' }} />
                 <span>457 Luxury Avenue, New York<br/>NY 10022</span>
               </li>
               <li style={{ marginBottom: '1rem', display: 'flex', gap: '0.8rem', color: 'var(--text-light)' }}>
                 <Phone size={18} style={{ flexShrink: 0 }} />
                 <span>+1 (800) 555-0199</span>
               </li>
               <li style={{ display: 'flex', gap: '0.8rem', color: 'var(--text-light)' }}>
                 <Mail size={18} style={{ flexShrink: 0 }} />
                 <span>contact@kenzagold.com</span>
               </li>
             </ul>
          </div>
          
        </div>
        
        <div style={{ textAlign: 'center', paddingTop: '2rem', borderTop: '1px solid var(--border-color)', color: 'var(--text-light)', fontSize: '0.9rem' }}>
          <p>&copy; {new Date().getFullYear()} KenZa Gold &amp; Diamond. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

