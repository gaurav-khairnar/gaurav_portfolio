'use client';

import React from 'react';
import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { EXPERIENCE } from '@/data/portfolio';
import { Briefcase, Code2, GraduationCap, Users, Award } from 'lucide-react';
import { ease } from '@/lib/animations';

const TYPE_ICONS: Record<string, React.ElementType> = {
  project: Code2,
  leadership: Users,
  freelance: Briefcase,
  education: GraduationCap,
  achievement: Award,
};

export default function ExperienceSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="experience" ref={ref} style={{ padding: '120px 0', position: 'relative' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 32px' }}>
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Journey</span>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 80, alignItems: 'start' }}>
          {/* Left */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              style={{
                fontSize: 'clamp(32px, 4vw, 52px)',
                fontWeight: 900,
                lineHeight: 1.1,
                letterSpacing: '-2px',
                marginBottom: 20,
                fontFamily: 'Inter, sans-serif',
              }}
            >
              Building with{' '}
              <span className="text-gradient-cyan">intention.</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              style={{ fontSize: 17, lineHeight: 1.8, color: 'var(--text-secondary)' }}
            >
              Every milestone on this journey has been a deliberate step toward building systems that matter — from campus labs to production deployments.
            </motion.p>
          </div>

          {/* Right — Timeline */}
          <div style={{ position: 'relative' }}>
            {/* Vertical line */}
            <motion.div
              initial={{ scaleY: 0 }}
              animate={inView ? { scaleY: 1 } : {}}
              transition={{ duration: 1.2, delay: 0.3, ease }}
              style={{
                position: 'absolute',
                left: 20,
                top: 0,
                bottom: 0,
                width: 2,
                background: 'linear-gradient(180deg, var(--accent-cyan), var(--accent-purple), transparent)',
                transformOrigin: 'top',
              }}
            />

            <div style={{ display: 'flex', flexDirection: 'column', gap: 0 }}>
              {EXPERIENCE.map((item, i) => {
                const Icon = TYPE_ICONS[item.type] || Code2;
                return (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 30 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.3 + i * 0.1, ease }}
                    style={{ display: 'flex', gap: 24, paddingBottom: 32 }}
                  >
                    {/* Node */}
                    <div style={{ flexShrink: 0, position: 'relative', width: 42 }}>
                      <div style={{
                        width: 42,
                        height: 42,
                        borderRadius: '50%',
                        background: `${item.color}15`,
                        border: `2px solid ${item.color}40`,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        boxShadow: `0 0 20px ${item.color}20`,
                        position: 'relative',
                        zIndex: 1,
                      }}>
                        <Icon size={18} style={{ color: item.color }} />
                      </div>
                    </div>

                    {/* Content */}
                    <motion.div
                      className="glass-card"
                      style={{ padding: '18px 20px', flex: 1 }}
                      whileHover={{ x: 4, borderColor: `${item.color}30` }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 8 }}>
                        <div>
                          <h3 style={{
                            fontSize: 15,
                            fontWeight: 700,
                            color: 'var(--text-primary)',
                            marginBottom: 3,
                            fontFamily: 'Inter, sans-serif',
                          }}>
                            {item.title}
                          </h3>
                          <span style={{ fontSize: 12, color: item.color, fontWeight: 600 }}>
                            {item.org}
                          </span>
                        </div>
                        <span style={{
                          padding: '4px 10px',
                          borderRadius: 999,
                          background: `${item.color}10`,
                          border: `1px solid ${item.color}20`,
                          fontSize: 11,
                          color: item.color,
                          fontWeight: 600,
                          flexShrink: 0,
                          marginLeft: 8,
                        }}>
                          {item.year}
                        </span>
                      </div>
                      <p style={{ fontSize: 13, lineHeight: 1.7, color: 'var(--text-secondary)' }}>
                        {item.description}
                      </p>
                    </motion.div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #experience > div > div { grid-template-columns: 1fr !important; gap: 48px !important; }
        }
      `}</style>
    </section>
  );
}
