'use client';

import { motion } from 'framer-motion';

interface ImageRevealProps {
  src: string;
  alt: string;
  className?: string;
  aspectRatio?: string;
  dataCursor?: string;
}

export default function ImageReveal({
  src,
  alt,
  className = '',
  aspectRatio = 'aspect-[4/5]',
  dataCursor,
}: ImageRevealProps) {
  return (
    <div
      className={`relative overflow-hidden ${aspectRatio} ${className}`}
      data-cursor={dataCursor}
      style={{ position: 'relative', overflow: 'hidden', width: '100%', height: '100%' }}
    >
      <motion.img
        src={src}
        alt={alt}
        initial={{ opacity: 0.85, scale: 1.08 }}
        whileInView={{ opacity: 1, scale: 1.0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.0, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
        style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
      />
    </div>
  );
}
