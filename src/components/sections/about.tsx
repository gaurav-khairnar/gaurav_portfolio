'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Brain, Layers, Users, Rocket, ArrowRight } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';
import { ease } from '@/lib/animations';

const ABOUT_CARDS = [
  {
    icon: Brain,
    color: 'var(--accent-cyan)',
    bg: 'rgba(0,209,255,0.08)',
    border: 'rgba(0,209,255,0.15)',
    title: 'AI Engineer',
    desc: 'Building intelligent systems, agentic AI workflows, and ML-powered applications.',
  },
  {
    icon: Layers,
    color: 'var(--accent-purple)',
    bg: 'rgba(123,97,255,0.08)',
    border: 'rgba(123,97,255,0.15)',
    title: 'Full Stack Dev',
    desc: 'End-to-end product engineering with MERN stack, Next.js, Flutter, and cloud infrastructure.',
  },
  {
    icon: Users,
    color: 'var(--accent-green)',
    bg: 'rgba(125,255,179,0.08)',
    border: 'rgba(125,255,179,0.15)',
    title: 'ACM Leader',
    desc: 'Building and nurturing developer communities, organizing hackathons and technical events.',
  },
  {
    icon: Rocket,
    color: '#F59E0B',
    bg: 'rgba(245,158,11,0.08)',
    border: 'rgba(245,158,11,0.15)',
    title: 'Product Innovator',
    desc: 'Shipping production-grade products that solve real problems at meaningful scale.',
  },
];

export default function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  const fadeUp = (delay = 0) =>
    inView
      ? { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, delay, ease } }
      : { opacity: 0, y: 40, filter: 'blur(8px)' };

  return (
    <section id="about" ref={ref} style={{ padding: '120px 0', position: 'relative' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 32px' }}>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={fadeUp(0)}>
          <span className="section-label">About Me</span>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'start' }}>
          {/* Left — Story */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 40, filter: 'blur(8px)' }}
              animate={fadeUp(0.1)}
              style={{
                fontSize: 'clamp(36px, 4vw, 56px)',
                fontWeight: 900,
                lineHeight: 1.1,
                letterSpacing: '-2px',
                marginBottom: 24,
                fontFamily: 'Inter, sans-serif',
              }}
            >
              Not just a developer.{' '}
              <span className="text-gradient-cyan">A builder of ecosystems.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={fadeUp(0.2)}
              style={{ fontSize: 17, lineHeight: 1.9, color: 'var(--text-secondary)', marginBottom: 20 }}
            >
              {PROFILE.bio}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={fadeUp(0.3)}
              style={{ fontSize: 17, lineHeight: 1.9, color: 'var(--text-secondary)', marginBottom: 32 }}
            >
              {PROFILE.vision}
            </motion.p>

            {/* Availability badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={fadeUp(0.4)}
              style={{
                padding: '20px 24px',
                background: 'rgba(125,255,179,0.06)',
                border: '1px solid rgba(125,255,179,0.15)',
                borderRadius: 16,
                marginBottom: 32,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
                <span style={{
                  width: 8, height: 8, borderRadius: '50%',
                  background: 'var(--accent-green)',
                  animation: 'pulse-glow 2s ease-in-out infinite',
                }} />
                <span style={{ fontSize: 12, color: 'var(--accent-green)', fontWeight: 600, letterSpacing: 1, textTransform: 'uppercase' }}>
                  Open to work
                </span>
              </div>
              <p style={{ fontSize: 14, color: 'var(--text-secondary)' }}>
                {PROFILE.availableFor}
              </p>
            </motion.div>

            <motion.a
              href="#contact"
              onClick={e => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
              initial={{ opacity: 0 }}
              animate={fadeUp(0.5)}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 8,
                fontSize: 15, fontWeight: 600, color: 'var(--accent-cyan)', textDecoration: 'none',
              }}
              whileHover={{ gap: '14px' } as object}
              data-cursor-hover
            >
              Let&apos;s connect <ArrowRight size={16} />
            </motion.a>
          </div>

          {/* Right — Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            {ABOUT_CARDS.map((card, i) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.title}
                  initial={{ opacity: 0, y: 30, filter: 'blur(6px)' }}
                  animate={fadeUp(0.2 + i * 0.1)}
                  className="glass-card"
                  style={{ padding: 24 }}
                  whileHover={{ scale: 1.02, y: -4 }}
                >
                  <div style={{
                    width: 44, height: 44, borderRadius: 12,
                    background: card.bg, border: `1px solid ${card.border}`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    marginBottom: 16,
                  }}>
                    <Icon size={20} style={{ color: card.color }} />
                  </div>
                  <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 8, fontFamily: 'Inter, sans-serif' }}>
                    {card.title}
                  </h3>
                  <p style={{ fontSize: 13, lineHeight: 1.7, color: 'var(--text-secondary)' }}>
                    {card.desc}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #about > div > div { grid-template-columns: 1fr !important; gap: 48px !important; }
          #about > div > div > div:last-child { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
    </section>
  );
}
