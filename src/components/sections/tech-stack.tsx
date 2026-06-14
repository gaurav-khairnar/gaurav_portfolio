'use client';

import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { ease } from '@/lib/animations';

// Derived data structure for the premium skill cards
const SKILL_GROUPS = [
  {
    title: 'FRONTEND & WEB',
    skills: [
      { name: 'Next.js & React', level: 95 },
      { name: 'TypeScript', level: 90 },
      { name: 'Tailwind CSS', level: 92 },
      { name: 'Framer Motion & Three.js', level: 82 },
    ]
  },
  {
    title: 'BACKEND & APIs',
    skills: [
      { name: 'Node.js & Express', level: 90 },
      { name: 'REST APIs & GraphQL', level: 88 },
      { name: 'WebSockets', level: 85 },
      { name: 'Microservices & Queues', level: 82 },
    ]
  },
  {
    title: 'MOBILE DEVELOPMENT',
    skills: [
      { name: 'Flutter & Dart', level: 94 },
      { name: 'React Native', level: 85 },
      { name: 'Firebase integration', level: 88 },
      { name: 'Mobile UI/UX', level: 90 },
    ]
  },
  {
    title: 'AI & MACHINE LEARNING',
    skills: [
      { name: 'Python', level: 92 },
      { name: 'OpenAI API & LangChain', level: 88 },
      { name: 'TensorFlow & Scikit-learn', level: 85 },
      { name: 'OpenCV (Computer Vision)', level: 82 },
    ]
  },
  {
    title: 'CLOUD & DEVOPS',
    skills: [
      { name: 'Docker & Linux', level: 86 },
      { name: 'AWS Infrastructure', level: 82 },
      { name: 'CI/CD (GitHub Actions)', level: 88 },
      { name: 'Vercel & Render', level: 92 },
    ]
  },
  {
    title: 'DATABASES',
    skills: [
      { name: 'MongoDB', level: 92 },
      { name: 'PostgreSQL', level: 85 },
      { name: 'Redis', level: 82 },
      { name: 'Supabase', level: 86 },
    ]
  },
];

const fadeUp = (delay = 0) => ({
  hidden: { opacity: 0, y: 30, filter: 'blur(6px)' },
  show: {
    opacity: 1, y: 0, filter: 'blur(0px)',
    transition: { duration: 0.6, delay, ease },
  },
});

const barVariant = {
  hidden: { width: 0 },
  show: (level: number) => ({
    width: `${level}%`,
    transition: { duration: 1, ease: [0.16, 1, 0.3, 1] as const, delay: 0.2 },
  })
};

export default function TechStackSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="skills" ref={ref} style={{
      padding: '140px 0',
      background: 'var(--bg-secondary)',
      position: 'relative',
    }}>
      {/* Top divider */}
      <div className="section-divider" style={{ position: 'absolute', top: 0, left: 0, right: 0 }} />

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 32px' }}>
        <div style={{ textAlign: 'center', marginBottom: 80 }}>
          <motion.div variants={fadeUp(0)} initial="hidden" animate={inView ? 'show' : 'hidden'}>
            <span className="section-label" style={{ margin: '0 auto', letterSpacing: '2px', textTransform: 'uppercase' }}>
              Technical Skills
            </span>
          </motion.div>

          <motion.h2
            variants={fadeUp(0.1)} initial="hidden" animate={inView ? 'show' : 'hidden'}
            style={{
              fontSize: 'clamp(36px, 5vw, 56px)',
              fontWeight: 900,
              lineHeight: 1.1,
              letterSpacing: '-2px',
              marginTop: 24,
              fontFamily: 'Inter, sans-serif',
              color: 'var(--text-primary)',
            }}
          >
            The stack behind the products.
          </motion.h2>
        </div>

        {/* Skills Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))',
          gap: 32,
        }}>
          {SKILL_GROUPS.map((group, groupIndex) => (
            <motion.div
              key={group.title}
              variants={fadeUp(0.2 + groupIndex * 0.1)}
              initial="hidden"
              animate={inView ? 'show' : 'hidden'}
              className="skill-card"
              style={{
                background: 'var(--bg-primary)',
                border: '1px solid var(--border)',
                borderRadius: 24,
                padding: '40px 32px',
                display: 'flex',
                flexDirection: 'column',
                gap: 28,
              }}
            >
              <h3 style={{
                fontSize: 14,
                fontWeight: 800,
                color: 'var(--text-primary)',
                letterSpacing: '1px',
                textTransform: 'uppercase',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
              }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--text-primary)' }} />
                {group.title}
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
                {group.skills.map((skill, skillIndex) => (
                  <div key={skill.name} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: 15, fontWeight: 500, color: 'var(--text-secondary)' }}>
                        {skill.name}
                      </span>
                      <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-muted)' }}>
                        {skill.level}%
                      </span>
                    </div>
                    {/* Progress Bar Track */}
                    <div style={{
                      width: '100%',
                      height: 6,
                      background: 'var(--border)',
                      borderRadius: 99,
                      overflow: 'hidden',
                    }}>
                      {/* Progress Bar Fill */}
                      <motion.div
                        custom={skill.level}
                        variants={barVariant}
                        initial="hidden"
                        animate={inView ? 'show' : 'hidden'}
                        style={{
                          height: '100%',
                          background: 'var(--text-primary)', 
                          borderRadius: 99,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <style>{`
        .skill-card {
          transition: transform 0.3s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease;
        }
        .skill-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 24px 60px rgba(0,0,0,0.04);
        }
        
        @media (max-width: 768px) {
          .skill-card {
            padding: 32px 24px !important;
          }
        }
      `}</style>

      <div className="section-divider" style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }} />
    </section>
  );
}
