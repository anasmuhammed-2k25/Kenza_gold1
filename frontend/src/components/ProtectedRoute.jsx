'use client';

import { useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { AuthContext } from '../context/AuthContext';
import toast from 'react-hot-toast';

export default function ProtectedRoute({ children, adminOnly = false }) {
  const { user } = useContext(AuthContext);
  const router = useRouter();
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    // Wait one tick so AuthContext can hydrate user from localStorage
    const timer = setTimeout(() => setIsReady(true), 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!isReady) return;
    if (!user) {
      router.push('/login');
    } else if (adminOnly && user.role !== 'admin') {
      toast.error('Access Denied. Admins only.');
      router.push('/');
    }
  }, [user, adminOnly, router, isReady]);

  // Show nothing while checking auth
  if (!isReady || !user || (adminOnly && user.role !== 'admin')) {
    return null;
  }

  return children;
}
