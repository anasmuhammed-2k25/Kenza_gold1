'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

// Register page redirects to the unified auth page with register mode active
export default function RegisterPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/login?mode=register');
  }, [router]);

  return null;
}
