'use client';

import { usePathname } from 'next/navigation';
import SmoothScroll from './SmoothScroll';
import CustomCursor from './CustomCursor';
import ScrollProgress from './ScrollProgress';
import Navbar from './Navbar';
import Footer from './Footer';
import CartDrawer from './CartDrawer';
import SearchOverlay from './SearchOverlay';

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAuthPage = pathname === '/login' || pathname === '/register';

  if (isAuthPage) {
    return (
      <>
        {children}
      </>
    );
  }

  return (
    <SmoothScroll>
      <ScrollProgress />
      <CustomCursor />
      <Navbar />
      <CartDrawer />
      <SearchOverlay />
      <main style={{ minHeight: '100vh', paddingTop: 0 }}>{children}</main>
      <Footer />
    </SmoothScroll>
  );
}
