'use client';

import { GitBranch, Link, Mail, ArrowUp, Terminal } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';

const FOOTER_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'GitHub', href: '#github' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer style={{
      borderTop: '1px solid var(--border)',
      padding: '48px 0 32px',
      background: 'var(--bg-primary)',
    }}>
      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 32px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 40, flexWrap: 'wrap', gap: 32 }}>

          {/* Logo + tagline */}
          <div style={{ maxWidth: 280 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
              <div style={{
                width: 32,
                height: 32,
                background: 'var(--accent-cyan)',
                borderRadius: 8,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}>
                <Terminal size={16} color="#0B0F19" strokeWidth={2.5} />
              </div>
              <span style={{ fontSize: 20, fontWeight: 900, letterSpacing: '-1px', fontFamily: 'Inter, sans-serif' }}>
                <span className="text-gradient-cyan">GK</span>
              </span>
            </div>
            <p style={{ fontSize: 13, color: 'var(--text-muted)', lineHeight: 1.7 }}>
              Building intelligent systems and developer ecosystems from Kolhapur, India.
            </p>
          </div>

          {/* Nav links */}
          <div style={{ display: 'flex', gap: 24, flexWrap: 'wrap' }}>
            {FOOTER_LINKS.map(link => (
              <a
                key={link.href}
                href={link.href}
                onClick={e => { e.preventDefault(); document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' }); }}
                style={{
                  fontSize: 14,
                  color: 'var(--text-muted)',
                  textDecoration: 'none',
                  transition: 'color 0.2s ease',
                }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--text-primary)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'var(--text-muted)')}
              >
                {link.label}
              </a>
            ))}
          </div>

          {/* Social + scroll to top */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {[
              { icon: GitBranch, href: PROFILE.github, label: 'GitHub' },
              { icon: Link, href: PROFILE.linkedin, label: 'LinkedIn' },
              { icon: Mail, href: `mailto:${PROFILE.email}`, label: 'Email' },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                style={{
                  width: 38,
                  height: 38,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  borderRadius: 10,
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid var(--border)',
                  color: 'var(--text-muted)',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.color = 'var(--accent-cyan)';
                  e.currentTarget.style.borderColor = 'rgba(0,209,255,0.3)';
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.color = 'var(--text-muted)';
                  e.currentTarget.style.borderColor = 'var(--border)';
                }}
              >
                <Icon size={16} />
              </a>
            ))}

            <button
              onClick={scrollToTop}
              aria-label="Scroll to top"
              style={{
                width: 38,
                height: 38,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                borderRadius: 10,
                background: 'rgba(0,209,255,0.08)',
                border: '1px solid rgba(0,209,255,0.2)',
                color: 'var(--accent-cyan)',
                cursor: 'pointer',
                transition: 'all 0.2s ease',
                marginLeft: 8,
              }}
              onMouseEnter={e => (e.currentTarget.style.background = 'rgba(0,209,255,0.15)')}
              onMouseLeave={e => (e.currentTarget.style.background = 'rgba(0,209,255,0.08)')}
            >
              <ArrowUp size={16} />
            </button>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: '1px solid var(--border)',
          paddingTop: 24,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 12,
        }}>
          <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>
            © {new Date().getFullYear()} Gaurav Khairnar. Built with Next.js & ☕
          </p>
          <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>
            Designed & developed with precision.
          </p>
        </div>
      </div>
    </footer>
  );
}
