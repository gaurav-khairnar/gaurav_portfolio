'use client';

import { TECH_STACK } from '@/data/portfolio';

export default function TechMarquee() {
  // Group tech stacks into 2 even rows for the marquee
  const allTechs = Object.values(TECH_STACK).flat();
  const half = Math.ceil(allTechs.length / 2);
  const row1 = allTechs.slice(0, half);
  const row2 = allTechs.slice(half);

  const rows = [
    { data: row1, direction: 'normal', speed: '45s' },
    { data: row2, direction: 'reverse', speed: '50s' },
  ];

  return (
    <div style={{
      padding: '40px 0',
      background: 'var(--bg-secondary)', // Or whatever background fits below hero
      position: 'relative',
      overflow: 'hidden',
      borderBottom: '1px solid var(--border)'
    }}>
      <div 
        className="marquee-wrapper"
        style={{ display: 'flex', flexDirection: 'column', gap: 20, position: 'relative' }}
      >
        {/* Fade gradients on edges */}
        <div style={{
          position: 'absolute', top: 0, left: 0, bottom: 0, width: 150, zIndex: 10,
          background: 'linear-gradient(to right, var(--bg-secondary) 0%, transparent 100%)',
          pointerEvents: 'none',
        }} />
        <div style={{
          position: 'absolute', top: 0, right: 0, bottom: 0, width: 150, zIndex: 10,
          background: 'linear-gradient(to left, var(--bg-secondary) 0%, transparent 100%)',
          pointerEvents: 'none',
        }} />

        {rows.map((row, rowIndex) => (
          <div 
            key={rowIndex}
            className="marquee-track-container"
            style={{ display: 'flex', gap: 20, width: 'max-content' }}
          >
            {[...Array(2)].map((_, arrayIndex) => (
              <div
                key={arrayIndex}
                className="marquee-track"
                style={{ 
                  display: 'flex', 
                  gap: 20, 
                  flexShrink: 0,
                  animation: `marquee${row.direction === 'reverse' ? '-reverse' : ''} ${row.speed} linear infinite`,
                }}
              >
                {row.data.map((tech, i) => (
                  <div
                    key={`${tech.name}-${i}`}
                    className="tech-marquee-pill"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: '12px 24px',
                      fontSize: 15,
                      fontWeight: 600,
                      color: 'var(--text-primary)',
                      background: 'var(--bg-primary)',
                      border: '1px solid var(--border)',
                      borderRadius: 99,
                      whiteSpace: 'nowrap',
                      cursor: 'default',
                      boxShadow: '0 4px 20px rgba(0,0,0,0.02)'
                    }}
                  >
                    <span style={{ fontSize: 18 }}>{tech.icon}</span>
                    <span>{tech.name}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>

      <style>{`
        .marquee-track-container:hover .marquee-track {
          animation-play-state: paused !important;
        }
        .tech-marquee-pill {
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease, border-color 0.3s ease;
        }
        .tech-marquee-pill:hover {
          transform: translateY(-2px);
          border-color: var(--accent-cyan);
          box-shadow: 0 8px 24px rgba(0,0,0,0.06);
          color: var(--accent-cyan) !important;
        }
      `}</style>
    </div>
  );
}
