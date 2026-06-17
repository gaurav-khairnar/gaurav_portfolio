'use client';

import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { GitBranch, Link, Mail, ArrowRight, MapPin, Send } from 'lucide-react';
import { PROFILE } from '@/data/portfolio';
import toast from 'react-hot-toast';
import emailjs from '@emailjs/browser';

const SOCIAL_LINKS = [
  { icon: GitBranch, label: 'GitHub', handle: '@gaurav-khairnar', href: PROFILE.github, color: 'var(--text-primary)' },
  { icon: Link, label: 'LinkedIn', handle: 'in/gaurav-khairnar', href: PROFILE.linkedin, color: '#0A66C2' },
  { icon: Mail, label: 'Email', handle: PROFILE.email, href: `mailto:${PROFILE.email}`, color: 'var(--accent-cyan)' },
];

export default function ContactSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sending, setSending] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    setSending(true);

    try {
      await emailjs.send(
        'service_qqbsanq',
        'template_x5nzjth',
        {
          from_name: form.name,
          from_email: form.email,
          message: form.message,
        },
        'YoSMyR7EU5c6bg5jM'
      );

      toast.success("Message sent! I'll get back to you soon.");

      setForm({
        name: '',
        email: '',
        message: '',
      });


    } catch (error) {
      console.error(error);

      toast.error(
        'Failed to send. Please try email directly.'
      );
    } finally {
      setSending(false);
    }
  };

  const fadeUp = (delay = 0) => ({
    hidden: { opacity: 0, y: 30, filter: 'blur(6px)' },
    show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.7, delay, ease: [0.23, 1, 0.32, 1] as const } },
  });

  return (
    <section id="contact" ref={ref} style={{
      padding: '120px 0',
      background: 'var(--bg-secondary)',
      position: 'relative',
    }}>
      <div className="section-divider" style={{ position: 'absolute', top: 0, left: 0, right: 0 }} />

      {/* Background orb */}
      <div style={{
        position: 'absolute',
        bottom: -200,
        right: -200,
        width: 600,
        height: 600,
        borderRadius: '50%',
        background: 'var(--accent-purple)',
        filter: 'blur(150px)',
        opacity: 0.05,
        pointerEvents: 'none',
      }} />

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '0 32px', position: 'relative', zIndex: 1 }}>

        <motion.div variants={fadeUp(0)} initial="hidden" animate={inView ? 'show' : 'hidden'}>
          <span className="section-label">Contact</span>
        </motion.div>

        {/* Hero CTA */}
        <motion.div
          variants={fadeUp(0.1)} initial="hidden" animate={inView ? 'show' : 'hidden'}
          style={{ marginBottom: 64, maxWidth: 700 }}
        >
          <h2 style={{
            fontSize: 'clamp(40px, 6vw, 72px)',
            fontWeight: 900,
            lineHeight: 1.0,
            letterSpacing: '-3px',
            marginBottom: 20,
            fontFamily: 'Inter, sans-serif',
          }}>
            Let&apos;s build something{' '}
            <span className="text-gradient-cyan">impactful</span>{' '}
            together.
          </h2>
          <p style={{ fontSize: 18, lineHeight: 1.7, color: 'var(--text-secondary)' }}>
            Whether it&apos;s an internship, freelance project, open-source collaboration, or just a conversation about tech — I&apos;m always open to connect.
          </p>
        </motion.div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48 }}>

          {/* Left — Social + Info */}
          <div>
            <motion.div
              variants={fadeUp(0.2)} initial="hidden" animate={inView ? 'show' : 'hidden'}
            >
              {/* Location */}
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 32, color: 'var(--text-secondary)' }}>
                <MapPin size={16} style={{ color: 'var(--accent-cyan)' }} />
                <span style={{ fontSize: 15 }}>{PROFILE.location}</span>
              </div>

              {/* Social links */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {SOCIAL_LINKS.map((social, i) => {
                  const Icon = social.icon;
                  return (
                    <motion.a
                      key={social.label}
                      href={social.href}
                      target={social.label !== 'Email' ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      className="glass-card"
                      initial={{ opacity: 0, x: -20 }}
                      animate={inView ? { opacity: 1, x: 0 } : {}}
                      transition={{ delay: 0.3 + i * 0.08, duration: 0.5 }}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '18px 22px',
                        textDecoration: 'none',
                      }}
                      whileHover={{ x: 8, borderColor: 'rgba(0,209,255,0.3)' }}
                      data-cursor-hover
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                        <div style={{
                          width: 42,
                          height: 42,
                          borderRadius: 12,
                          background: 'rgba(255,255,255,0.04)',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          border: '1px solid var(--border)',
                        }}>
                          <Icon size={18} style={{ color: 'var(--text-secondary)' }} />
                        </div>
                        <div>
                          <p style={{ fontSize: 13, color: 'var(--text-muted)', marginBottom: 2 }}>{social.label}</p>
                          <p style={{ fontSize: 15, fontWeight: 600, color: 'var(--text-primary)' }}>{social.handle}</p>
                        </div>
                      </div>
                      <ArrowRight size={16} style={{ color: 'var(--text-muted)' }} />
                    </motion.a>
                  );
                })}
              </div>
            </motion.div>
          </div>

          {/* Right — Form */}
          <motion.form
            onSubmit={handleSubmit}
            variants={fadeUp(0.3)} initial="hidden" animate={inView ? 'show' : 'hidden'}
            className="glass-card"
            style={{ padding: 32 }}
          >
            <h3 style={{ fontSize: 20, fontWeight: 700, color: 'var(--text-primary)', marginBottom: 24, fontFamily: 'Inter, sans-serif' }}>
              Send a message
            </h3>

            {/* Name */}
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: 13, color: 'var(--text-muted)', marginBottom: 8, fontWeight: 500 }}>
                Your Name
              </label>
              <input
                type="text"
                required
                value={form.name}
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                placeholder="John Doe"
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid var(--border)',
                  borderRadius: 12,
                  color: 'var(--text-primary)',
                  fontSize: 15,
                  outline: 'none',
                  transition: 'border-color 0.2s ease',
                  boxSizing: 'border-box',
                }}
                onFocus={e => (e.target.style.borderColor = 'var(--accent-cyan)')}
                onBlur={e => (e.target.style.borderColor = 'var(--border)')}
              />
            </div>

            {/* Email */}
            <div style={{ marginBottom: 16 }}>
              <label style={{ display: 'block', fontSize: 13, color: 'var(--text-muted)', marginBottom: 8, fontWeight: 500 }}>
                Email Address
              </label>
              <input
                type="email"
                required
                value={form.email}
                onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                placeholder="john@example.com"
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid var(--border)',
                  borderRadius: 12,
                  color: 'var(--text-primary)',
                  fontSize: 15,
                  outline: 'none',
                  transition: 'border-color 0.2s ease',
                  boxSizing: 'border-box',
                }}
                onFocus={e => (e.target.style.borderColor = 'var(--accent-cyan)')}
                onBlur={e => (e.target.style.borderColor = 'var(--border)')}
              />
            </div>

            {/* Message */}
            <div style={{ marginBottom: 24 }}>
              <label style={{ display: 'block', fontSize: 13, color: 'var(--text-muted)', marginBottom: 8, fontWeight: 500 }}>
                Message
              </label>
              <textarea
                required
                rows={5}
                value={form.message}
                onChange={e => setForm(f => ({ ...f, message: e.target.value }))}
                placeholder="Tell me about your project or opportunity..."
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  background: 'rgba(255,255,255,0.04)',
                  border: '1px solid var(--border)',
                  borderRadius: 12,
                  color: 'var(--text-primary)',
                  fontSize: 15,
                  outline: 'none',
                  transition: 'border-color 0.2s ease',
                  resize: 'vertical',
                  fontFamily: 'Inter, sans-serif',
                  boxSizing: 'border-box',
                }}
                onFocus={e => (e.target.style.borderColor = 'var(--accent-cyan)')}
                onBlur={e => (e.target.style.borderColor = 'var(--border)')}
              />
            </div>

            <motion.button
              type="submit"
              disabled={sending}
              className="btn-primary"
              style={{ width: '100%', justifyContent: 'center', fontSize: 15, padding: '14px 24px' }}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.98 }}
              data-cursor-hover
            >
              <AnimatePresence mode="wait">
                {sending ? (
                  <motion.span key="sending" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    Sending...
                  </motion.span>
                ) : (
                  <motion.span key="send" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                    style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Send size={16} />
                    Send Message
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>
          </motion.form>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          #contact > div > div:last-child { grid-template-columns: 1fr !important; }
        }
        input::placeholder, textarea::placeholder { color: var(--text-muted); }
      `}</style>
    </section>
  );
}
