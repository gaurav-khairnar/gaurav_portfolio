'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { GitBranch, Star, GitPullRequest, Users, Zap, Activity, ExternalLink, Code } from 'lucide-react';

interface GitHubData {
  user: {
    login: string;
    public_repos: number;
    followers: number;
    html_url: string;
    avatar_url: string;
  };
  repos: Array<{
    id: number;
    name: string;
    description: string | null;
    html_url: string;
    stargazers_count: number;
    forks_count: number;
    language: string | null;
    topics: string[];
    updated_at: string;
  }>;
  contributions: Array<{
    contributionDays: Array<{ date: string; contributionCount: number; color: string }>;
  }>;
  totalContributions: number;
  currentStreak: number;
  languages: Record<string, number>;
}

const LANG_COLORS: Record<string, string> = {
  TypeScript: '#3178C6',
  JavaScript: '#F7DF1E',
  Python: '#3776AB',
  Dart: '#0175C2',
  'C++': '#f34b7d',
  C: '#555555',
  HTML: '#E34F26',
  CSS: '#563D7C',
  Go: '#00ADD8',
};

function ContributionHeatmap({ weeks }: { weeks: GitHubData['contributions'] }) {
  if (!weeks.length) return null;
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  return (
    <div style={{ overflowX: 'auto' }}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 4, minWidth: 680 }}>
        {/* Month labels */}
        <div style={{ display: 'flex', gap: 4, paddingLeft: 20 }}>
          {weeks.map((week, wi) => {
            const firstDay = new Date(week.contributionDays[0]?.date);
            const month = firstDay.getMonth();
            const prevMonth = wi > 0 ? new Date(weeks[wi - 1].contributionDays[0]?.date).getMonth() : -1;
            return (
              <div key={wi} style={{ width: 11, fontSize: 9, color: 'var(--text-muted)', flexShrink: 0 }}>
                {month !== prevMonth ? months[month] : ''}
              </div>
            );
          })}
        </div>

        {/* Day rows */}
        {[0, 1, 2, 3, 4, 5, 6].map(dayIdx => (
          <div key={dayIdx} style={{ display: 'flex', gap: 4, alignItems: 'center' }}>
            <span style={{ width: 16, fontSize: 9, color: 'var(--text-muted)', textAlign: 'right', flexShrink: 0 }}>
              {dayIdx === 1 ? 'Mon' : dayIdx === 3 ? 'Wed' : dayIdx === 5 ? 'Fri' : ''}
            </span>
            {weeks.map((week, wi) => {
              const day = week.contributionDays[dayIdx];
              if (!day) return <div key={wi} style={{ width: 11, height: 11, flexShrink: 0 }} />;
              const count = day.contributionCount;
              const bgColor = count === 0
                ? 'rgba(255,255,255,0.04)'
                : count < 3 ? 'rgba(0,209,255,0.2)'
                : count < 6 ? 'rgba(0,209,255,0.4)'
                : count < 10 ? 'rgba(0,209,255,0.7)'
                : 'var(--accent-cyan)';
              return (
                <motion.div
                  key={wi}
                  title={`${day.date}: ${count} contributions`}
                  className="heatmap-cell"
                  style={{
                    width: 11,
                    height: 11,
                    background: bgColor,
                    flexShrink: 0,
                    borderRadius: 2,
                  }}
                  whileHover={{ scale: 1.5 }}
                />
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

function StatCard({ icon: Icon, label, value, color, delay }: {
  icon: React.ElementType; label: string; value: string | number; color: string; delay: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);
  const numVal = typeof value === 'number' ? value : parseInt(String(value)) || 0;

  useEffect(() => {
    if (!inView || typeof value !== 'number') return;
    const duration = 1500;
    const steps = 40;
    const increment = numVal / steps;
    let current = 0;
    const timer = setInterval(() => {
      current += increment;
      if (current >= numVal) { setCount(numVal); clearInterval(timer); }
      else setCount(Math.floor(current));
    }, duration / steps);
    return () => clearInterval(timer);
  }, [inView, numVal, value]);

  return (
    <motion.div
      ref={ref}
      className="glass-card"
      style={{ padding: '20px 24px', display: 'flex', alignItems: 'center', gap: 16 }}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
      whileHover={{ scale: 1.02, y: -3 }}
    >
      <div style={{
        width: 48,
        height: 48,
        borderRadius: 14,
        background: `${color}12`,
        border: `1px solid ${color}25`,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}>
        <Icon size={22} style={{ color }} />
      </div>
      <div>
        <div style={{
          fontSize: 32,
          fontWeight: 900,
          color,
          letterSpacing: '-1.5px',
          lineHeight: 1,
          fontFamily: 'Inter, sans-serif',
        }}>
          {typeof value === 'number' ? count : value}
          {typeof value === 'number' ? '+' : ''}
        </div>
        <div style={{ fontSize: 13, color: 'var(--text-muted)', marginTop: 3 }}>{label}</div>
      </div>
    </motion.div>
  );
}

export default function GitHubEcosystem() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [data, setData] = useState<GitHubData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/github')
      .then(r => r.json())
      .then(d => { setData(d); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const totalStars = data?.repos?.reduce((acc, r) => acc + r.stargazers_count, 0) || 0;
  const langEntries = Object.entries(data?.languages || {}).sort((a, b) => b[1] - a[1]).slice(0, 6);
  const totalLangCount = langEntries.reduce((a, [, v]) => a + v, 0);

  const stats = [
    { icon: GitBranch, label: 'Repositories', value: data?.user?.public_repos || 20, color: 'var(--accent-cyan)' },
    { icon: Zap, label: 'Contributions (yr)', value: data?.totalContributions || 480, color: 'var(--accent-green)' },
    { icon: Star, label: 'Stars Earned', value: totalStars, color: '#F59E0B' },
    { icon: Users, label: 'Followers', value: data?.user?.followers || 8, color: 'var(--accent-purple)' },
    { icon: Activity, label: 'Current Streak', value: `${data?.currentStreak || 0}d`, color: '#EF4444' },
    { icon: GitPullRequest, label: 'Open Source PRs', value: 10, color: '#22C55E' },
  ];

  return (
    <section id="github" ref={ref} style={{ padding: '120px 0', position: 'relative' }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 32px' }}>

        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          style={{ marginBottom: 16 }}
        >
          <span className="section-label">GitHub Ecosystem</span>
        </motion.div>

        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 48, flexWrap: 'wrap', gap: 16 }}>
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
            Live developer{' '}
            <span className="text-gradient-cyan">intelligence.</span>
          </motion.h2>

          {data?.user && (
            <motion.a
              href={data.user.html_url}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline"
              initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.3 }}
              style={{ gap: 8 }}
              data-cursor-hover
            >
              <ExternalLink size={15} />
              View GitHub Profile
            </motion.a>
          )}
        </div>

        {/* Stats Grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 16,
          marginBottom: 48,
        }}>
          {stats.map((s, i) => (
            <StatCard key={s.label} {...s} delay={0.1 * i} />
          ))}
        </div>

        {/* Contribution Heatmap */}
        <motion.div
          className="glass-card"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          style={{ padding: 28, marginBottom: 32 }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20 }}>
            <div>
              <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 4 }}>
                Contribution Activity
              </h3>
              <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>
                {data?.totalContributions || '—'} contributions in the last year
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>Less</span>
              {[0.04, 0.2, 0.4, 0.7, 1].map((op, i) => (
                <div key={i} style={{ width: 11, height: 11, borderRadius: 2, background: `rgba(0,209,255,${op})` }} />
              ))}
              <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>More</span>
            </div>
          </div>

          {loading ? (
            <div style={{ height: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
              Loading contribution data...
            </div>
          ) : (
            <ContributionHeatmap weeks={data?.contributions || []} />
          )}
        </motion.div>

        {/* Bottom row: Repos + Languages */}
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 24 }}>
          {/* Top Repos */}
          <motion.div
            className="glass-card"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            style={{ padding: 24 }}
          >
            <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 20 }}>
              Recent Repositories
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              {(data?.repos || []).slice(0, 5).map(repo => (
                <motion.a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    padding: '12px 16px',
                    background: 'rgba(255,255,255,0.03)',
                    borderRadius: 12,
                    border: '1px solid var(--border)',
                    textDecoration: 'none',
                    transition: 'all 0.2s ease',
                  }}
                  whileHover={{ x: 4, borderColor: 'rgba(0,209,255,0.2)' }}
                  data-cursor-hover
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <Code size={14} style={{ color: 'var(--accent-cyan)', flexShrink: 0 }} />
                    <div>
                      <p style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-primary)' }}>{repo.name}</p>
                      {repo.description && (
                        <p style={{ fontSize: 12, color: 'var(--text-muted)', marginTop: 2, maxWidth: 280, overflow: 'hidden', whiteSpace: 'nowrap', textOverflow: 'ellipsis' }}>
                          {repo.description}
                        </p>
                      )}
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexShrink: 0 }}>
                    {repo.language && (
                      <span style={{ fontSize: 12, color: LANG_COLORS[repo.language] || 'var(--text-muted)' }}>
                        {repo.language}
                      </span>
                    )}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                      <Star size={12} style={{ color: '#F59E0B' }} />
                      <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{repo.stargazers_count}</span>
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Language Stats */}
          <motion.div
            className="glass-card"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            style={{ padding: 24 }}
          >
            <h3 style={{ fontSize: 16, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 20 }}>
              Languages
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {langEntries.map(([lang, count], i) => {
                const pct = Math.round((count / totalLangCount) * 100);
                const color = LANG_COLORS[lang] || 'var(--accent-cyan)';
                return (
                  <div key={lang}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                      <span style={{ fontSize: 13, color: 'var(--text-primary)', fontWeight: 500 }}>{lang}</span>
                      <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>{pct}%</span>
                    </div>
                    <div style={{ height: 4, background: 'rgba(255,255,255,0.06)', borderRadius: 999, overflow: 'hidden' }}>
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${pct}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.1 * i, ease: [0.23, 1, 0.32, 1] }}
                        style={{ height: '100%', background: color, borderRadius: 999 }}
                      />
                    </div>
                  </div>
                );
              })}
              {langEntries.length === 0 && (
                <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>Loading language data...</p>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #github > div > div:nth-child(3) { grid-template-columns: 1fr 1fr !important; }
          #github > div > div:last-child { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 480px) {
          #github > div > div:nth-child(3) { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
