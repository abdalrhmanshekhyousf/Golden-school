import React, { useId } from 'react';
import { motion } from 'framer-motion';

// شعار التطبيق متحرك: القبعة تطفو، الشرّابة تتأرجح، النجمة تلمع
export default function AnimatedLogo({ size = 120, rounded = true }) {
  const uid = useId().replace(/:/g, '');
  const bg = `al-bg-${uid}`;
  const gold = `al-gold-${uid}`;
  return (
    <svg width={size} height={size} viewBox="0 0 512 512" role="img" aria-label="Golden School">
      <defs>
        <linearGradient id={bg} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#1e1b4b" />
          <stop offset="1" stopColor="#1e3a8a" />
        </linearGradient>
        <linearGradient id={gold} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#fde68a" />
          <stop offset="1" stopColor="#f59e0b" />
        </linearGradient>
      </defs>

      <rect width="512" height="512" rx={rounded ? 112 : 0} fill={`url(#${bg})`} />
      <motion.circle
        cx="256" cy="256" r="196" fill="#ffffff"
        animate={{ opacity: [0.03, 0.08, 0.03], scale: [1, 1.04, 1] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '256px 256px' }}
      />

      {/* الكتاب */}
      <motion.g
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.1 }}
      >
        <path d="M112 318 Q184 290 256 322 Q328 290 400 318 L400 370 Q328 342 256 374 Q184 342 112 370 Z" fill="#ffffff" opacity="0.95" />
        <path d="M256 322 L256 374" stroke="#1e3a8a" strokeWidth="6" opacity="0.35" />
      </motion.g>

      {/* القبعة تطفو */}
      <motion.g
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: [0, -10, 0], opacity: 1 }}
        transition={{
          opacity: { duration: 0.4 },
          y: { duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay: 0.4 },
        }}
      >
        <path d="M256 120 L420 190 L256 260 L92 190 Z" fill={`url(#${gold})`} />
        <path d="M170 222 L170 270 Q256 318 342 270 L342 222 L256 260 Z" fill="#f59e0b" />
        <path d="M170 222 L256 260 L342 222" fill="none" stroke="#b45309" strokeWidth="4" opacity="0.5" />
        <motion.g
          animate={{ rotate: [-8, 8, -8] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '396px 200px' }}
        >
          <path d="M396 200 L396 270" stroke="#fbbf24" strokeWidth="10" strokeLinecap="round" />
          <circle cx="396" cy="282" r="16" fill={`url(#${gold})`} />
        </motion.g>
      </motion.g>

      {/* النجمة تلمع */}
      <motion.path
        d="M256 70 l8 16 18 3 -13 12 3 18 -16 -9 -16 9 3 -18 -13 -12 18 -3 z"
        fill="#fde68a"
        animate={{ scale: [1, 1.35, 1], rotate: [0, 72, 0], opacity: [0.8, 1, 0.8] }}
        transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '256px 98px' }}
      />
    </svg>
  );
}
