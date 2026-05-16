'use client';

import { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { GitBranch, Link, Mail, ArrowDown, Zap, Code2, Star, ExternalLink } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';
import { ease } from '@/lib/animations';

const ROLE_COLORS = [
  'var(--accent-cyan)',
  'var(--accent-purple)',
  'var(--accent-green)',
  '#F59E0B',
  '#EC4899',
  'var(--accent-cyan)',
];

function TypewriterRole({ roles }: { roles: string[] }) {
  const [idx, setIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);
  const [color, setColor] = useState(ROLE_COLORS[0]);

  useEffect(() => {
    const current = roles[idx];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 60);
    } else if (!deleting && displayed.length === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 35);
    } else if (deleting && displayed.length === 0) {
      const next = (idx + 1) % roles.length;
      setIdx(next);
      setColor(ROLE_COLORS[next % ROLE_COLORS.length]);
      setDeleting(false);
    }

    return () => clearTimeout(timeout);
  }, [displayed, deleting, idx, roles]);

  return (
    <span style={{ color, transition: 'color 0.3s ease' }}>
      {displayed}
      <span
        style={{
          display: 'inline-block',
          width: 3,
          height: '0.9em',
          background: color,
          marginLeft: 2,
          verticalAlign: 'middle',
          animation: 'typewriter-cursor 1s ease-in-out infinite',
          borderRadius: 2,
        }}
      />
    </span>
  );
}

const STAT_ICONS = { 'code-2': Code2, 'git-branch': GitBranch, 'git-pull-request': GitBranch, zap: Zap };

function AnimatedCounter({ target, suffix = '' }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        const duration = 1500;
        const steps = 40;
        const increment = target / steps;
        let current = 0;
        const timer = setInterval(() => {
          current += increment;
          if (current >= target) {
            setCount(target);
            clearInterval(timer);
          } else {
            setCount(Math.floor(current));
          }
        }, duration / steps);
      }
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function HeroSection() {
  const [githubData, setGithubData] = useState<{
    repos: number; contributions: number; stars: number; followers: number;
  } | null>(null);

  useEffect(() => {
    fetch('/api/github')
      .then(r => r.json())
      .then(data => {
        if (data.user) {
          const totalStars = (data.repos || []).reduce((acc: number, r: { stargazers_count: number }) => acc + r.stargazers_count, 0);
          setGithubData({
            repos: data.user.public_repos || 20,
            contributions: data.totalContributions || 480,
            stars: totalStars || 12,
            followers: data.user.followers || 8,
          });
        }
      })
      .catch(() => {
        setGithubData({ repos: 20, contributions: 480, stars: 12, followers: 8 });
      });
  }, []);

  const liveStats = [
    { label: 'Repos', value: githubData?.repos || 20, suffix: '+', icon: GitBranch, color: 'var(--accent-cyan)' },
    { label: 'Contributions', value: githubData?.contributions || 480, suffix: '+', icon: Zap, color: 'var(--accent-green)' },
    { label: 'Stars Earned', value: githubData?.stars || 12, suffix: '', icon: Star, color: '#F59E0B' },
    { label: 'Projects', value: 15, suffix: '+', icon: Code2, color: 'var(--accent-purple)' },
  ];

  const containerVariants = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12, delayChildren: 2.5 } },
  };

  const fadeUp = {
    hidden: { opacity: 0, y: 30, filter: 'blur(6px)' },
    show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, ease } },
  };

  return (
    <section
      id="home"
      style={{
        minHeight: '100vh',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        padding: '100px 0 60px',
        overflow: 'hidden',
      }}
    >
      {/* Gradient mesh background */}
      <div className="gradient-mesh">
        <div className="gradient-orb gradient-orb-1" />
        <div className="gradient-orb gradient-orb-2" />
        <div className="gradient-orb gradient-orb-3" />
      </div>

      {/* Grid overlay */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(0,209,255,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,209,255,0.03) 1px, transparent 1px)
          `,
          backgroundSize: '60px 60px',
          pointerEvents: 'none',
        }}
      />

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 32px', width: '100%', position: 'relative', zIndex: 2 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: 48, alignItems: 'center' }}>

          {/* ===== LEFT — TEXT CONTENT ===== */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="show"
            style={{ maxWidth: 560 }}
          >
            {/* Status badge */}
            <motion.div variants={fadeUp} style={{ marginBottom: 24 }}>
              <span style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: '8px 16px',
                background: 'rgba(125, 255, 179, 0.08)',
                border: '1px solid rgba(125, 255, 179, 0.2)',
                borderRadius: 999,
                fontSize: 13,
                fontWeight: 500,
                color: 'var(--accent-green)',
              }}>
                <span style={{
                  width: 8,
                  height: 8,
                  borderRadius: '50%',
                  background: 'var(--accent-green)',
                  animation: 'pulse-glow 2s ease-in-out infinite',
                }} />
                Available for opportunities
              </span>
            </motion.div>

            {/* Main heading */}
            <motion.div variants={fadeUp}>
              <h1 style={{
                fontSize: 'clamp(44px, 6vw, 80px)',
                fontWeight: 900,
                lineHeight: 1.0,
                letterSpacing: '-3px',
                marginBottom: 16,
                fontFamily: 'Inter, sans-serif',
              }}>
                <span style={{ color: 'var(--text-primary)' }}>Hey, I&apos;m{' '}</span>
                <span className="text-gradient-cyan">Gaurav.</span>
              </h1>
            </motion.div>

            {/* Typewriter role */}
            <motion.div variants={fadeUp} style={{ marginBottom: 24, height: 52 }}>
              <p style={{
                fontSize: 'clamp(20px, 3vw, 32px)',
                fontWeight: 700,
                fontFamily: 'Inter, sans-serif',
                letterSpacing: '-0.5px',
              }}>
                <TypewriterRole roles={PROFILE.roles} />
              </p>
            </motion.div>

            {/* Bio */}
            <motion.p
              variants={fadeUp}
              style={{
                fontSize: 17,
                lineHeight: 1.8,
                color: 'var(--text-secondary)',
                marginBottom: 36,
                maxWidth: 480,
              }}
            >
              {PROFILE.tagline}
            </motion.p>

            {/* CTA Buttons */}
            <motion.div variants={fadeUp} style={{ display: 'flex', gap: 14, flexWrap: 'wrap', marginBottom: 40 }}>
              <motion.a
                href="#projects"
                className="btn-primary"
                onClick={e => { e.preventDefault(); document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' }); }}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                data-cursor-hover
              >
                <Code2 size={16} />
                View Projects
              </motion.a>
              <motion.a
                href="#contact"
                className="btn-outline"
                onClick={e => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                data-cursor-hover
              >
                <Mail size={16} />
                Get in Touch
              </motion.a>
            </motion.div>

            {/* Social links */}
            <motion.div variants={fadeUp} style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
              {[
                { icon: GitBranch, href: PROFILE.GitBranch, label: 'GitHub' },
                { icon: Link, href: PROFILE.Link, label: 'Link' },
                { icon: Mail, href: `mailto:${PROFILE.email}`, label: 'Email' },
              ].map(({ icon: Icon, href, label }) => (
                <motion.a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 42,
                    height: 42,
                    borderRadius: 10,
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid var(--border)',
                    color: 'var(--text-secondary)',
                    transition: 'all 0.2s ease',
                  }}
                  whileHover={{ scale: 1.1, borderColor: 'var(--accent-cyan)', color: 'var(--accent-cyan)' }}
                  data-cursor-hover
                >
                  <Icon size={18} />
                </motion.a>
              ))}
              <span style={{ height: 1, width: 32, background: 'var(--border)' }} />
              <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>Kolhapur, India</span>
            </motion.div>
          </motion.div>

          {/* ===== CENTER — PORTRAIT ===== */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85, filter: 'blur(20px)' }}
            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            transition={{ duration: 1, delay: 2.8, ease }}
            style={{
              position: 'relative',
              width: 320,
              height: 420,
              flexShrink: 0,
            }}
          >
            {/* Outer glow ring */}
            <div style={{
              position: 'absolute',
              inset: -20,
              borderRadius: 28,
              background: 'conic-gradient(from 0deg, var(--accent-cyan), var(--accent-purple), var(--accent-green), var(--accent-cyan))',
              animation: 'spin 8s linear infinite',
              opacity: 0.15,
            }} />

            {/* Portrait container */}
            <div style={{
              position: 'relative',
              width: '100%',
              height: '100%',
              borderRadius: 24,
              overflow: 'hidden',
              background: 'linear-gradient(135deg, rgba(0,209,255,0.08), rgba(123,97,255,0.08))',
              border: '1px solid rgba(0,209,255,0.15)',
              boxShadow: '0 30px 80px rgba(0,0,0,0.5), var(--shadow-glow-cyan)',
            }}>
              {/* Placeholder — will be replaced with actual image */}
              <div style={{
                width: '100%',
                height: '100%',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 16,
                background: 'linear-gradient(180deg, rgba(0,209,255,0.05) 0%, rgba(123,97,255,0.1) 100%)',
              }}>
                {/* Avatar placeholder */}
                <div style={{
                  width: 120,
                  height: 120,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, var(--accent-cyan), var(--accent-purple))',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 48,
                  fontWeight: 900,
                  color: '#0B0F19',
                  boxShadow: '0 0 40px rgba(0,209,255,0.3)',
                  fontFamily: 'Inter, sans-serif',
                }}>
                  GK
                </div>
                <p style={{ color: 'var(--text-muted)', fontSize: 13, textAlign: 'center', padding: '0 20px' }}>
                  Profile image coming soon
                </p>
              </div>

              {/* Scan line overlay */}
              <div style={{
                position: 'absolute',
                inset: 0,
                backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.02) 2px, rgba(0,0,0,0.02) 4px)',
                pointerEvents: 'none',
              }} />

              {/* Bottom gradient */}
              <div style={{
                position: 'absolute',
                bottom: 0,
                left: 0,
                right: 0,
                height: 120,
                background: 'linear-gradient(0deg, var(--bg-primary), transparent)',
              }} />
            </div>

            {/* Floating badge — top left */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              style={{
                position: 'absolute',
                top: -16,
                left: -20,
                background: 'var(--bg-secondary)',
                border: '1px solid rgba(0, 209, 255, 0.2)',
                borderRadius: 12,
                padding: '10px 16px',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
                backdropFilter: 'blur(12px)',
              }}
            >
              <span style={{ fontSize: 20 }}>🤖</span>
              <div>
                <p style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1 }}>Building</p>
                <p style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.3 }}>AI Systems</p>
              </div>
            </motion.div>

            {/* Floating badge — bottom right */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              style={{
                position: 'absolute',
                bottom: -16,
                right: -20,
                background: 'var(--bg-secondary)',
                border: '1px solid rgba(123, 97, 255, 0.2)',
                borderRadius: 12,
                padding: '10px 16px',
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
                backdropFilter: 'blur(12px)',
              }}
            >
              <span style={{ fontSize: 20 }}>⚡</span>
              <div>
                <p style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1 }}>ACM Lead</p>
                <p style={{ fontSize: 13, fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.3 }}>& Innovator</p>
              </div>
            </motion.div>

            <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
          </motion.div>

          {/* ===== RIGHT — LIVE STATS ===== */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 3.0, ease }}
            style={{ display: 'flex', flexDirection: 'column', gap: 16 }}
          >
            {/* Live indicator */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              marginBottom: 8,
            }}>
              <span style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: 'var(--accent-green)',
                boxShadow: '0 0 10px var(--accent-green)',
                animation: 'pulse-glow 2s ease-in-out infinite',
              }} />
              <span style={{ fontSize: 12, color: 'var(--text-muted)', letterSpacing: 1, textTransform: 'uppercase' }}>
                Live Developer Stats
              </span>
            </div>

            {liveStats.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={stat.label}
                  className="glass-card"
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 3.1 + i * 0.1 }}
                  style={{ padding: '16px 20px', display: 'flex', alignItems: 'center', gap: 16 }}
                >
                  <div style={{
                    width: 40,
                    height: 40,
                    borderRadius: 10,
                    background: `${stat.color}15`,
                    border: `1px solid ${stat.color}25`,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}>
                    <Icon size={18} style={{ color: stat.color }} />
                  </div>
                  <div>
                    <div style={{
                      fontSize: 26,
                      fontWeight: 900,
                      lineHeight: 1,
                      color: stat.color,
                      letterSpacing: '-1px',
                      fontFamily: 'Inter, sans-serif',
                    }}>
                      <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2 }}>
                      {stat.label}
                    </div>
                  </div>
                </motion.div>
              );
            })}

            {/* Current focus */}
            <motion.div
              className="glass-card"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 3.5 }}
              style={{ padding: '16px 20px' }}
            >
              <p style={{ fontSize: 11, color: 'var(--text-muted)', marginBottom: 6, letterSpacing: 1, textTransform: 'uppercase' }}>
                Current Focus
              </p>
              <p style={{ fontSize: 13, color: 'var(--text-primary)', fontWeight: 600, lineHeight: 1.5 }}>
                {PROFILE.currentFocus}
              </p>
              <div style={{ marginTop: 10, display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {['LangGraph', 'RAG', 'Next.js 15'].map(tag => (
                  <span key={tag} className="tech-badge" style={{ padding: '4px 10px', fontSize: 11 }}>{tag}</span>
                ))}
              </div>
            </motion.div>

            {/* GitHub link */}
            <motion.a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 3.6 }}
              style={{
                padding: '14px 20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                textDecoration: 'none',
                transition: 'all 0.3s ease',
              }}
              whileHover={{ scale: 1.01 }}
              data-cursor-hover
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                <GitBranch size={18} style={{ color: 'var(--text-secondary)' }} />
                <span style={{ fontSize: 13, color: 'var(--text-primary)', fontWeight: 600 }}>
                  @gaurav-khairnar
                </span>
              </div>
              <ExternalLink size={14} style={{ color: 'var(--text-muted)' }} />
            </motion.a>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 4 }}
          style={{
            position: 'absolute',
            bottom: -40,
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 8,
          }}
        >
          <span style={{ fontSize: 11, color: 'var(--text-muted)', letterSpacing: 2, textTransform: 'uppercase' }}>
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ArrowDown size={16} style={{ color: 'var(--text-muted)' }} />
          </motion.div>
        </motion.div>
      </div>

      {/* Responsive styles */}
      <style>{`
        @media (max-width: 1024px) {
          #home > div > div > div {
            grid-template-columns: 1fr !important;
            gap: 48px !important;
          }
          #home > div > div > div > div:nth-child(2) {
            width: 260px !important;
            height: 340px !important;
            margin: 0 auto;
          }
        }
        @media (max-width: 768px) {
          #home { padding: 80px 0 60px !important; }
        }
      `}</style>
    </section>
  );
}
