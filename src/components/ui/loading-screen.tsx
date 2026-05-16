'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 2200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence mode="wait">
      {loading && (
        <motion.div
          key="loading"
          className="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.02 }}
          transition={{ duration: 0.6, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* Scan line */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            <motion.div
              className="absolute top-0 left-0 right-0 h-px"
              style={{ background: 'linear-gradient(90deg, transparent, #00D1FF, transparent)' }}
              animate={{ y: ['0vh', '100vh'] }}
              transition={{ duration: 1.8, ease: 'linear', repeat: Infinity }}
            />
          </div>

          {/* Logo Text */}
          <div className="relative z-10 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-6xl font-black tracking-tighter mb-4"
              style={{ fontFamily: 'Inter, sans-serif' }}
            >
              <span className="text-gradient-cyan">GK</span>
            </motion.div>
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="text-sm tracking-widest uppercase"
              style={{ color: 'var(--text-secondary)', letterSpacing: '4px' }}
            >
              Initializing
            </motion.p>

            {/* Progress bar */}
            <motion.div
              className="mt-6 mx-auto h-px overflow-hidden"
              style={{ width: 160, background: 'var(--border)' }}
            >
              <motion.div
                className="h-full"
                style={{ background: 'var(--gradient-hero)' }}
                initial={{ width: '0%' }}
                animate={{ width: '100%' }}
                transition={{ duration: 1.8, ease: [0.76, 0, 0.24, 1] }}
              />
            </motion.div>
          </div>

          {/* Corner decorations */}
          {['tl', 'tr', 'bl', 'br'].map((corner) => (
            <motion.div
              key={corner}
              className="absolute w-8 h-8"
              style={{
                ...(corner.includes('t') ? { top: 32 } : { bottom: 32 }),
                ...(corner.includes('l') ? { left: 32 } : { right: 32 }),
                borderTop: corner.includes('t') ? '2px solid rgba(0,209,255,0.3)' : 'none',
                borderBottom: corner.includes('b') ? '2px solid rgba(0,209,255,0.3)' : 'none',
                borderLeft: corner.includes('l') ? '2px solid rgba(0,209,255,0.3)' : 'none',
                borderRight: corner.includes('r') ? '2px solid rgba(0,209,255,0.3)' : 'none',
              }}
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: 0.3 }}
            />
          ))}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
