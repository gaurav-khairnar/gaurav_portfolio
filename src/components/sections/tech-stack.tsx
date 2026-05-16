'use client';

import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ease } from '@/lib/animations';
import { TECH_STACK } from '@/data/portfolio';

const CATEGORY_COLORS: Record<string, string> = {
  Frontend: 'var(--accent-cyan)',
  Backend: '#22C55E',
  'AI / ML': 'var(--accent-purple)',
  Mobile: '#3B82F6',
  Cloud: '#F59E0B',
  DevOps: '#EF4444',
  Databases: '#8B5CF6',
  IoT: 'var(--accent-green)',
};

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 30, filter: 'blur(6px)' },
  show: {
    opacity: 1, y: 0, filter: 'blur(0px)',
    transition: { duration: 0.6, delay, ease },
  },
});

const staggerContainer = {
  hidden: {},
  show: { transition: { staggerChildren: 0.05 } },
};

const badgeVariant = {
  hidden: { opacity: 0, scale: 0.85, y: 10 },
  show: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.3, ease: [0.23, 1, 0.32, 1] } },
  exit: { opacity: 0, scale: 0.85, y: -10, transition: { duration: 0.2 } },
};

export default function TechStackSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const categories = Object.keys(TECH_STACK);
  const [active, setActive] = useState(categories[0]);

  const activeColor = CATEGORY_COLORS[active] ?? 'var(--accent-cyan)';
  const activeTechs = TECH_STACK[active as keyof typeof TECH_STACK] || [];

  return (
    <section id="skills" ref={ref} style={{
      padding: '120px 0',
      background: 'var(--bg-secondary)',
      position: 'relative',
    }}>
      {/* Top divider */}
      <div className="section-divider" style={{ position: 'absolute', top: 0, left: 0, right: 0 }} />

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 32px' }}>
        <motion.div variants={fadeUp(0)} initial="hidden" animate={inView ? 'show' : 'hidden'}>
          <span className="section-label">Tech Stack</span>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'start' }}>
          {/* Left */}
          <div>
            <motion.h2
              variants={fadeUp(0.1)} initial="hidden" animate={inView ? 'show' : 'hidden'}
              style={{
                fontSize: 'clamp(32px, 4vw, 52px)',
                fontWeight: 900,
                lineHeight: 1.1,
                letterSpacing: '-2px',
                marginBottom: 16,
                fontFamily: 'Inter, sans-serif',
              }}
            >
              A full-spectrum{' '}
              <span className="text-gradient-cyan">engineering toolkit.</span>
            </motion.h2>
            <motion.p
              variants={fadeUp(0.2)} initial="hidden" animate={inView ? 'show' : 'hidden'}
              style={{ fontSize: 16, lineHeight: 1.8, color: 'var(--text-secondary)', marginBottom: 40 }}
            >
              From AI systems to mobile apps, cloud infrastructure to IoT — I work across the entire stack to build complete solutions.
            </motion.p>

            {/* Category tabs */}
            <motion.div
              variants={fadeUp(0.3)} initial="hidden" animate={inView ? 'show' : 'hidden'}
              style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}
            >
              {categories.map((cat) => {
                const color = CATEGORY_COLORS[cat] ?? 'var(--accent-cyan)';
                const isActive = active === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setActive(cat)}
                    data-cursor-hover
                    style={{
                      padding: '9px 18px',
                      borderRadius: 999,
                      border: isActive ? `1px solid ${color}` : '1px solid var(--border)',
                      background: isActive ? `${color}15` : 'transparent',
                      color: isActive ? color : 'var(--text-secondary)',
                      fontSize: 13,
                      fontWeight: 600,
                      cursor: 'none',
                      transition: 'all 0.25s ease',
                    }}
                  >
                    {cat}
                  </button>
                );
              })}
            </motion.div>
          </div>

          {/* Right — Tech pills */}
          <motion.div
            variants={fadeUp(0.2)} initial="hidden" animate={inView ? 'show' : 'hidden'}
          >
            {/* Active category header */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              marginBottom: 24,
              padding: '16px 20px',
              background: `${activeColor}08`,
              border: `1px solid ${activeColor}20`,
              borderRadius: 16,
            }}>
              <div style={{
                width: 10,
                height: 10,
                borderRadius: '50%',
                background: activeColor,
                boxShadow: `0 0 12px ${activeColor}`,
              }} />
              <h3 style={{ fontSize: 18, fontWeight: 700, color: activeColor, fontFamily: 'Inter, sans-serif' }}>
                {active}
              </h3>
              <span style={{
                marginLeft: 'auto',
                padding: '4px 12px',
                borderRadius: 999,
                background: `${activeColor}15`,
                fontSize: 12,
                color: activeColor,
                fontWeight: 600,
              }}>
                {activeTechs.length} tools
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                variants={staggerContainer}
                initial="hidden"
                animate="show"
                exit="hidden"
                style={{ display: 'flex', flexWrap: 'wrap', gap: 10 }}
              >
                {activeTechs.map((tech) => (
                  <motion.div
                    key={tech.name}
                    variants={badgeVariant}
                    whileHover={{ scale: 1.08, y: -3 }}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 8,
                      padding: '10px 18px',
                      background: 'var(--bg-primary)',
                      border: '1px solid var(--border)',
                      borderRadius: 12,
                      fontSize: 14,
                      fontWeight: 600,
                      color: 'var(--text-primary)',
                      cursor: 'default',
                      transition: 'border-color 0.2s ease',
                    }}
                    onMouseEnter={e => {
                      (e.currentTarget as HTMLDivElement).style.borderColor = activeColor;
                      (e.currentTarget as HTMLDivElement).style.boxShadow = `0 4px 20px ${activeColor}20`;
                    }}
                    onMouseLeave={e => {
                      (e.currentTarget as HTMLDivElement).style.borderColor = 'var(--border)';
                      (e.currentTarget as HTMLDivElement).style.boxShadow = 'none';
                    }}
                  >
                    <span style={{ fontSize: 16 }}>{tech.icon}</span>
                    <span>{tech.name}</span>
                  </motion.div>
                ))}
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      <div className="section-divider" style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }} />

      <style>{`
        @media (max-width: 768px) {
          #skills > div > div { grid-template-columns: 1fr !important; gap: 40px !important; }
        }
      `}</style>
    </section>
  );
}
