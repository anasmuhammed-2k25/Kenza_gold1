'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

export default function CustomCursor() {
  const [mousePosition, setMousePosition] = useState({ x: -100, y: -100 });
  const [cursorText, setCursorText] = useState('');
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only initialize on desktop viewports
    if (window.innerWidth < 768) return;

    const onMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const cursorTarget = target.closest('[data-cursor]');
      
      if (cursorTarget) {
        const text = cursorTarget.getAttribute('data-cursor') || 'VIEW';
        setCursorText(text);
        setIsHovered(true);
      } else {
        setIsHovered(false);
        setCursorText('');
      }
    };

    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseover', onMouseOver);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', onMouseOver);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <motion.div
      className="custom-cursor-dot"
      animate={{
        x: mousePosition.x - (isHovered ? 36 : 8),
        y: mousePosition.y - (isHovered ? 36 : 8),
        scale: isHovered ? 1 : 0.6,
      }}
      transition={{ type: 'spring', damping: 28, stiffness: 350, mass: 0.5 }}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        pointerEvents: 'none',
        zIndex: 9999,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {isHovered ? (
        <div
          style={{
            width: '72px',
            height: '72px',
            borderRadius: '50%',
            backgroundColor: 'rgba(197, 160, 89, 0.95)',
            color: '#000000',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '0.65rem',
            letterSpacing: '2px',
            fontWeight: 600,
            textTransform: 'uppercase',
            boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
            backdropFilter: 'blur(4px)',
          }}
        >
          {cursorText}
        </div>
      ) : (
        <div
          style={{
            width: '16px',
            height: '16px',
            borderRadius: '50%',
            border: '1.5px solid rgba(197, 160, 89, 0.8)',
            backgroundColor: 'rgba(249, 246, 240, 0.2)',
          }}
        />
      )}
    </motion.div>
  );
}
