'use client';

import '../index.css';
import '../App.css';
import { usePathname } from 'next/navigation';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { AuthProvider } from '../context/AuthContext';
import { CartProvider } from '../context/CartContext';
import { WishlistProvider } from '../context/WishlistContext';
import { Toaster } from 'react-hot-toast';
import ScrollProgress from '../components/ScrollProgress';
import CustomCursor from '../components/CustomCursor';
import SmoothScroll from '../components/SmoothScroll';
import CartDrawer from '../components/CartDrawer';
import SearchOverlay from '../components/SearchOverlay';

export default function RootLayout({ children }) {
  const pathname = usePathname();
  const isAuthPage = pathname === '/login' || pathname.startsWith('/login');

  return (
    <html lang="en">
      <head>
        <title>KENZA GOLD & DIAMOND | Fine Jewelry</title>
        <meta name="description" content="Crafting elegance and defining luxury through timeless masterpiece jewelry since 1999." />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700;800;900&family=Italiana&family=Montserrat:wght@200;300;400;500;600;700&display=swap" rel="stylesheet" />
        <script src="https://checkout.razorpay.com/v1/checkout.js" async></script>
      </head>
      <body>
        <AuthProvider>
          <CartProvider>
            <WishlistProvider>
              <ScrollProgress />
              <CustomCursor />
              <CartDrawer />
              <SearchOverlay />
              <SmoothScroll>
                <div className="app-container">
                  {!isAuthPage && <Navbar />}
                  <main style={{ minHeight: '80vh' }}>
                    {children}
                  </main>
                  {!isAuthPage && <Footer />}
                </div>
              </SmoothScroll>
              <Toaster 
                position="top-right" 
                toastOptions={{
                  style: {
                    background: '#18181A',
                    color: '#F9F6F0',
                    border: '1px solid rgba(197, 160, 89, 0.4)',
                    fontFamily: 'var(--font-body, sans-serif)',
                  },
                }}
              />
            </WishlistProvider>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}

