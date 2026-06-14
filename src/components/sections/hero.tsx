'use client';

import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { GitBranch, Mail, Code2 } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';

// Subtle noise texture overlay for premium depth
const NoiseTexture = () => (
  <div style={{
    position: 'absolute',
    inset: 0,
    opacity: 0.04,
    pointerEvents: 'none',
    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
    zIndex: 1,
  }} />
);

export default function HeroSection() {
  const { scrollY } = useScroll();
  
  // Parallax effects
  const yImage = useTransform(scrollY, [0, 1000], [0, 80]);
  const yBadge1 = useTransform(scrollY, [0, 1000], [0, 120]);
  const yBadge2 = useTransform(scrollY, [0, 1000], [0, -40]);

  // Premium editorial animation configurations
  const springConfig = { type: 'spring' as const, stiffness: 100, damping: 20 };
  
  const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.15, delayChildren: 0.2 } },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 30, filter: 'blur(10px)' },
    show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: springConfig },
  };

  return (
    <section
      id="home"
      style={{
        minHeight: '100vh',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        padding: '120px 0 80px',
        overflow: 'hidden',
        background: 'var(--bg-primary)',
      }}
    >
      <NoiseTexture />
      
      {/* Soft Ambient Radial Lighting */}
      <div style={{
        position: 'absolute',
        top: '15%',
        right: '5%',
        width: '50vw',
        height: '50vw',
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(37,99,235,0.06) 0%, rgba(125,255,179,0.04) 40%, transparent 70%)',
        filter: 'blur(60px)',
        pointerEvents: 'none',
        zIndex: 0,
      }} />

      <div style={{ 
        maxWidth: 1320, 
        margin: '0 auto', 
        padding: '0 40px', 
        width: '100%', 
        position: 'relative', 
        zIndex: 2,
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 60,
      }}>

        {/* ===== LEFT — TYPOGRAPHY & STORYTELLING (60%) ===== */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          style={{ flex: '1.2', maxWidth: 700 }}
        >
          {/* Subtle Role Label */}
          <motion.div variants={fadeUp} style={{ marginBottom: 32, display: 'flex', alignItems: 'center', gap: 12 }}>
            <span style={{ 
              width: 8, height: 8, borderRadius: '50%', background: 'var(--text-primary)', 
              boxShadow: '0 0 16px rgba(0,0,0,0.2)' 
            }} />
            <span style={{ 
              fontSize: 13, fontWeight: 600, letterSpacing: '0.12em', 
              textTransform: 'uppercase', color: 'var(--text-secondary)' 
            }}>
              Frontend Architect
            </span>
          </motion.div>

          {/* Editorial Headline */}
          <motion.h1 
            variants={fadeUp}
            style={{
              fontSize: 'clamp(52px, 6.5vw, 96px)',
              fontWeight: 800,
              lineHeight: 0.95,
              letterSpacing: '-0.04em',
              marginBottom: 36,
              fontFamily: 'Inter, sans-serif',
              color: 'var(--text-primary)',
            }}
          >
            Crafting premium <br/>
            <span style={{ 
              color: 'var(--text-muted)'
            }}>digital experiences.</span>
          </motion.h1>

          {/* Refined Bio/Subtitle */}
          <motion.p
            variants={fadeUp}
            style={{
              fontSize: 'clamp(18px, 2vw, 22px)',
              lineHeight: 1.6,
              color: 'var(--text-secondary)',
              marginBottom: 56,
              maxWidth: 580,
              fontWeight: 400,
            }}
          >
            Specializing in high-performance web applications, fluid micro-interactions, and scalable design systems with an obsession for detail.
          </motion.p>

          {/* Minimal, Magnetic CTAs */}
          <motion.div variants={fadeUp} style={{ display: 'flex', gap: 24, alignItems: 'center' }}>
            <motion.a
              href="#projects"
              onClick={e => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }); }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                padding: '16px 36px',
                background: 'var(--text-primary)',
                color: 'var(--bg-primary)',
                borderRadius: 99,
                fontSize: 15,
                fontWeight: 600,
                textDecoration: 'none',
                boxShadow: '0 12px 30px rgba(0,0,0,0.12)',
              }}
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            >
              <Code2 size={18} />
              Explore Work
            </motion.a>
            <motion.a
              href="#contact"
              onClick={e => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 10,
                padding: '16px 24px',
                color: 'var(--text-secondary)',
                fontSize: 15,
                fontWeight: 600,
                textDecoration: 'none',
              }}
              whileHover={{ color: 'var(--text-primary)', x: 4 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            >
              <Mail size={18} />
              Connect
            </motion.a>
          </motion.div>
        </motion.div>

        {/* ===== RIGHT — PORTRAIT & MICRO-UI (40%) ===== */}
        <motion.div
          style={{ 
            flex: '0.8', 
            position: 'relative', 
            display: 'flex', 
            justifyContent: 'center',
            alignItems: 'center',
            y: yImage // Subtle scroll parallax
          }}
          initial={{ opacity: 0, filter: 'blur(20px)', y: 20 }}
          animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Edge-less Floating Portrait */}
          <motion.img 
            src="/profile.png" 
            alt="Gaurav Khairnar"
            animate={{ y: [0, -8, 0] }} // Very gentle breathing
            transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              width: '100%',
              maxWidth: 480,
              height: 'auto',
              objectFit: 'contain',
              filter: 'drop-shadow(0 40px 80px rgba(0,0,0,0.15))',
              zIndex: 2,
            }}
          />

          {/* Ambient Metadata Tags (Micro UI) */}
          
          {/* GitHub Detail (Top Right) */}
          <motion.a
            href={PROFILE.github}
            target="_blank"
            rel="noopener noreferrer"
            style={{
              position: 'absolute',
              top: '10%',
              right: '-10%',
              background: 'var(--bg-primary)',
              border: '1px solid var(--border)',
              padding: '10px 16px',
              borderRadius: 99,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              zIndex: 3,
              textDecoration: 'none',
              color: 'var(--text-secondary)',
              boxShadow: '0 8px 30px rgba(0,0,0,0.06)',
              y: yBadge1 
            }}
            whileHover={{ scale: 1.04, color: 'var(--text-primary)', borderColor: 'var(--text-muted)' }}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.0, ...springConfig }}
          >
            <GitBranch size={14} />
            <span style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.02em' }}>@gaurav-khairnar</span>
          </motion.a>

          {/* Current Focus Detail (Bottom Left) */}
          <motion.div
            style={{
              position: 'absolute',
              bottom: '15%',
              left: '-15%',
              background: 'var(--bg-primary)',
              border: '1px solid var(--border)',
              padding: '12px 18px',
              borderRadius: 16,
              display: 'flex',
              flexDirection: 'column',
              gap: 4,
              zIndex: 3,
              boxShadow: '0 12px 40px rgba(0,0,0,0.08)',
              y: yBadge2 
            }}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.2, ...springConfig }}
          >
            <span style={{ fontSize: 10, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>
              Current Focus
            </span>
            <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text-primary)' }}>
              Agentic AI Systems
            </span>
          </motion.div>
        </motion.div>
      </div>

      {/* Elegant Line Drop Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        style={{
          position: 'absolute',
          bottom: 0,
          left: '10%',
          width: 1,
          height: 100,
          background: 'linear-gradient(to bottom, transparent, var(--border), transparent)',
        }}
      >
        <motion.div 
          animate={{ y: [0, 100] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          style={{ width: 1, height: 30, background: 'var(--text-muted)' }}
        />
      </motion.div>

      {/* Responsive adjustments */}
      <style>{`
        @media (max-width: 1024px) {
          #home > div:nth-child(3) {
            flex-direction: column;
            justify-content: center;
            text-align: center;
            gap: 60px;
          }
          #home > div:nth-child(3) > div:first-child {
            align-items: center;
            max-width: 100%;
          }
          #home > div:nth-child(3) > div:first-child h1 {
            font-size: clamp(44px, 10vw, 72px) !important;
          }
          #home > div:nth-child(3) > div:first-child > div:last-child {
            justify-content: center;
          }
          #home > div:nth-child(3) > div:last-child {
            width: 100%;
            margin-top: 20px;
          }
          #home > div:nth-child(3) > div:last-child > a,
          #home > div:nth-child(3) > div:last-child > div {
            display: none !important; /* Hide floating micro UI on mobile to keep it clean */
          }
        }
      `}</style>
    </section>
  );
}
