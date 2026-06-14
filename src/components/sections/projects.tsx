'use client';

import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { ExternalLink, GitBranch, ArrowRight, Layers, Zap } from 'lucide-react';
import { PROJECTS } from '@/data/portfolio';

const FILTER_TAGS = ['all', 'full-stack', 'ai', 'mobile', 'iot'];
const STATUS_COLORS: Record<string, string> = {
  'In Development': 'var(--accent-cyan)',
  Completed: 'var(--accent-green)',
  Deployed: '#22C55E',
  Active: '#F59E0B',
};

const PROJECT_GRADIENTS = [
  'linear-gradient(135deg, rgba(24, 24, 27, 0.05), rgba(63, 63, 70, 0.03))',
  'linear-gradient(135deg, rgba(15, 23, 42, 0.04), rgba(51, 65, 85, 0.02))',
  'linear-gradient(135deg, rgba(39, 39, 42, 0.05), rgba(82, 82, 91, 0.03))',
  'linear-gradient(135deg, rgba(17, 24, 39, 0.04), rgba(55, 65, 81, 0.02))',
  'linear-gradient(135deg, rgba(23, 23, 23, 0.05), rgba(64, 64, 64, 0.03))',
];

export default function ProjectsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [activeFilter, setActiveFilter] = useState('all');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const filtered = activeFilter === 'all'
    ? PROJECTS
    : PROJECTS.filter(p => p.tags.includes(activeFilter));

  return (
    <section id="projects" ref={ref} style={{
      padding: '120px 0',
      background: 'var(--bg-secondary)',
      position: 'relative',
    }}>
      <div className="section-divider" style={{ position: 'absolute', top: 0, left: 0, right: 0 }} />

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 32px' }}>

        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">Projects</span>
        </motion.div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 40, flexWrap: 'wrap', gap: 16 }}>
          <motion.h2
            initial={{ opacity: 0, y: 30 }} animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            style={{
              fontSize: 'clamp(32px, 4vw, 52px)',
              fontWeight: 900,
              lineHeight: 1.1,
              letterSpacing: '-2px',
              fontFamily: 'Inter, sans-serif',
            }}
          >
            Products I&apos;ve{' '}
            <span className="text-gradient-cyan">built & shipped.</span>
          </motion.h2>

          {/* Filter tabs */}
          <motion.div
            initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.2 }}
            style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}
          >
            {FILTER_TAGS.map(tag => (
              <button
                key={tag}
                onClick={() => setActiveFilter(tag)}
                data-cursor-hover
                style={{
                  padding: '8px 18px',
                  borderRadius: 999,
                  border: activeFilter === tag ? '1px solid var(--accent-cyan)' : '1px solid var(--border)',
                  background: activeFilter === tag ? 'rgba(0,209,255,0.1)' : 'transparent',
                  color: activeFilter === tag ? 'var(--accent-cyan)' : 'var(--text-secondary)',
                  fontSize: 13,
                  fontWeight: 600,
                  cursor: 'none',
                  transition: 'all 0.25s ease',
                  textTransform: 'capitalize',
                }}
              >
                {tag === 'all' ? 'All Projects' : tag.replace('-', ' ')}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Project Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
              gap: 24,
            }}
          >
            {filtered.map((project, i) => (
              <motion.div
                key={project.id}
                className="project-card"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08, duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                onHoverStart={() => setHoveredId(project.id)}
                onHoverEnd={() => setHoveredId(null)}
                style={{ cursor: 'none' }}
              >
                {/* Thumbnail */}
                <div style={{
                  height: 200,
                  background: PROJECT_GRADIENTS[i % PROJECT_GRADIENTS.length],
                  position: 'relative',
                  overflow: 'hidden',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}>
                  {/* Decorative pattern */}
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundImage: `radial-gradient(circle at 70% 30%, ${project.color}20 0%, transparent 60%)`,
                  }} />
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundImage: `
                      linear-gradient(rgba(0,0,0,0.04) 1px, transparent 1px),
                      linear-gradient(90deg, rgba(0,0,0,0.04) 1px, transparent 1px)
                    `,
                    backgroundSize: '32px 32px',
                  }} />

                  {/* Project icon */}
                  <div style={{ position: 'relative', textAlign: 'center' }}>
                    <div style={{
                      width: 64,
                      height: 64,
                      borderRadius: 18,
                      background: `${project.color}20`,
                      border: `2px solid ${project.color}40`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      margin: '0 auto 12px',
                      boxShadow: `0 0 30px ${project.color}30`,
                    }}>
                      <Layers size={28} style={{ color: project.color }} />
                    </div>
                    <p style={{
                      fontSize: 12,
                      color: project.color,
                      fontWeight: 600,
                      letterSpacing: 1,
                      textTransform: 'uppercase',
                    }}>
                      {project.domain}
                    </p>
                  </div>

                  {/* Status badge */}
                  <div style={{
                    position: 'absolute',
                    top: 16,
                    right: 16,
                    padding: '4px 12px',
                    borderRadius: 999,
                    background: `${STATUS_COLORS[project.status] || 'var(--accent-cyan)'}15`,
                    border: `1px solid ${STATUS_COLORS[project.status] || 'var(--accent-cyan)'}30`,
                    fontSize: 11,
                    fontWeight: 600,
                    color: STATUS_COLORS[project.status] || 'var(--accent-cyan)',
                  }}>
                    {project.status}
                  </div>

                  {/* Year */}
                  <div style={{
                    position: 'absolute',
                    top: 16,
                    left: 16,
                    fontSize: 11,
                    color: 'var(--text-muted)',
                    fontWeight: 500,
                  }}>
                    {project.year}
                  </div>
                </div>

                {/* Content */}
                <div style={{ padding: '24px 24px 20px' }}>
                  <h3 style={{
                    fontSize: 20,
                    fontWeight: 800,
                    color: 'var(--text-primary)',
                    marginBottom: 6,
                    letterSpacing: '-0.5px',
                    fontFamily: 'Inter, sans-serif',
                  }}>
                    {project.title}
                  </h3>
                  <p style={{
                    fontSize: 13,
                    color: project.color,
                    fontWeight: 600,
                    marginBottom: 10,
                  }}>
                    {project.tagline}
                  </p>
                  <p style={{
                    fontSize: 14,
                    lineHeight: 1.7,
                    color: 'var(--text-secondary)',
                    marginBottom: 16,
                  }}>
                    {project.description}
                  </p>

                  {/* Metrics */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
                    {project.metrics.map(m => (
                      <div key={m} style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 6,
                        fontSize: 12,
                        color: 'var(--text-muted)',
                      }}>
                        <Zap size={11} style={{ color: project.color }} />
                        {m}
                      </div>
                    ))}
                  </div>

                  {/* Tech stack */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 20 }}>
                    {project.tech.slice(0, 4).map(t => (
                      <span key={t} className="tech-badge" style={{ padding: '4px 10px', fontSize: 11 }}>{t}</span>
                    ))}
                    {project.tech.length > 4 && (
                      <span className="tech-badge" style={{ padding: '4px 10px', fontSize: 11 }}>+{project.tech.length - 4}</span>
                    )}
                  </div>

                  {/* CTAs */}
                  <div style={{ display: 'flex', gap: 10 }}>
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-outline"
                      style={{ flex: 1, justifyContent: 'center', padding: '10px 16px', fontSize: 13 }}
                      data-cursor-hover
                    >
                      <GitBranch size={14} />
                      Code
                    </a>
                    {project.live ? (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-primary"
                        style={{ flex: 1, justifyContent: 'center', padding: '10px 16px', fontSize: 13 }}
                        data-cursor-hover
                      >
                        <ExternalLink size={14} />
                        Live
                      </a>
                    ) : (
                      <motion.button
                        className="btn-primary"
                        style={{ flex: 1, justifyContent: 'center', padding: '10px 16px', fontSize: 13, opacity: 0.6, cursor: 'default' }}
                        disabled
                      >
                        Coming Soon
                      </motion.button>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="section-divider" style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }} />

      <style>{`
        @media (max-width: 768px) {
          #projects > div > div:last-child { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
