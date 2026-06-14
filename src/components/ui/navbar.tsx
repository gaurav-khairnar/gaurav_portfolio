'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Menu, X, Terminal } from 'lucide-react';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'GitHub', href: '#github' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setActive(href);
    setMobileOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        className={`navbar ${scrolled ? 'scrolled' : ''}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, delay: 2.4, ease: [0.23, 1, 0.32, 1] }}
      >
        <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 32px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>
            {/* Logo */}
            <Link href="/" style={{ textDecoration: 'none' }}>
              <motion.div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  fontFamily: 'Inter, sans-serif',
                  fontWeight: 900,
                  fontSize: 22,
                  letterSpacing: '-1px',
                }}
                whileHover={{ scale: 1.02 }}
              >
                <div
                  style={{
                    width: 32,
                    height: 32,
                    background: 'var(--accent-cyan)',
                    borderRadius: 8,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Terminal size={16} color="#0B0F19" strokeWidth={2.5} />
                </div>
                <span className="text-gradient-cyan">GK</span>
              </motion.div>
            </Link>

            {/* Desktop Nav */}
            <div
              className="hidden md:flex"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 4,
                padding: '6px 8px',
                background: 'rgba(0, 0, 0, 0.03)',
                border: '1px solid var(--border)',
                borderRadius: 999,
                backdropFilter: 'blur(12px)',
              }}
            >
              {NAV_LINKS.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  style={{
                    position: 'relative',
                    padding: '7px 16px',
                    fontSize: 13,
                    fontWeight: 500,
                    borderRadius: 999,
                    border: 'none',
                    background: active === link.href ? '#FFFFFF' : 'transparent',
                    color: active === link.href ? 'var(--text-primary)' : 'var(--text-secondary)',
                    boxShadow: active === link.href ? '0 2px 8px rgba(0,0,0,0.06)' : 'none',
                    cursor: 'none',
                    transition: 'all 0.2s ease',
                    whiteSpace: 'nowrap',
                  }}
                  onMouseEnter={e => {
                    (e.target as HTMLButtonElement).style.color = 'var(--text-primary)';
                  }}
                  onMouseLeave={e => {
                    (e.target as HTMLButtonElement).style.color =
                      active === link.href ? 'var(--text-primary)' : 'var(--text-secondary)';
                  }}
                >
                  {link.label}
                </button>
              ))}
            </div>

            {/* Right CTA */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <motion.a
                href="/resume.pdf"
                target="_blank"
                className="btn-primary"
                style={{ padding: '8px 20px', fontSize: 13 }}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                Resume
              </motion.a>

              {/* Mobile menu button */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                style={{
                  display: 'none',
                  background: 'var(--bg-glass)',
                  border: '1px solid var(--border)',
                  borderRadius: 10,
                  padding: 8,
                  color: 'var(--text-primary)',
                  cursor: 'pointer',
                }}
                aria-label="Toggle menu"
                className="mobile-menu-btn"
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.25 }}
            style={{
              position: 'fixed',
              top: 72,
              left: 0,
              right: 0,
              zIndex: 99,
              background: 'rgba(255, 255, 255, 0.97)',
              backdropFilter: 'blur(20px)',
              borderBottom: '1px solid var(--border)',
              padding: '20px 24px',
            }}
          >
            {NAV_LINKS.map((link, i) => (
              <motion.button
                key={link.href}
                onClick={() => handleNavClick(link.href)}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                style={{
                  display: 'block',
                  width: '100%',
                  textAlign: 'left',
                  padding: '14px 0',
                  fontSize: 18,
                  fontWeight: 600,
                  color: active === link.href ? 'var(--text-primary)' : 'var(--text-secondary)',
                  background: 'none',
                  border: 'none',
                  borderBottom: '1px solid var(--border)',
                  cursor: 'pointer',
                }}
              >
                {link.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      <style>{`
        @media (max-width: 768px) {
          .mobile-menu-btn { display: flex !important; }
        }
      `}</style>
    </>
  );
}
