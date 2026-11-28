'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'framer-motion';
import { ArrowUpRight, Menu, MessageCircle, Phone, X } from 'lucide-react';
import { BUSINESS } from '@/lib/constants';
import { generateWhatsAppLink } from '@/lib/whatsapp';
import { EASE_DRAWER, EASE_OUT, SPRING_SNAPPY } from '@/components/motion/tokens';

const NAV_LINKS = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/programs', label: 'Programs' },
  { href: '/memberships', label: 'Memberships' },
  { href: '/contact', label: 'Contact' },
];

export function Header() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const open = openPath === pathname;
  const reduced = useReducedMotion();
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 28);
  });

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpenPath(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <>
      <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
        <div className="site-header-inner">
          <Link href="/" className="brand" aria-label="Classic Fitness home">
          <motion.span
            className="brand-mark"
            whileHover={reduced ? undefined : { scale: 1.05 }}
            whileTap={reduced ? undefined : { scale: 0.96 }}
          >
            CF
          </motion.span>
          <span className="brand-text">
            <span className="brand-name">
              CLASSIC <span>FITNESS</span>
            </span>
            <span className="brand-sub">HSR LAYOUT · BENGALURU</span>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Main navigation">
          {NAV_LINKS.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link ${active ? 'is-active' : ''}`}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-active-bar"
                    className="nav-active-bar"
                    transition={reduced ? { duration: 0 } : SPRING_SNAPPY}
                  />
                )}
              </Link>
            );
          })}
          <a
            className="nav-cta"
            href={generateWhatsAppLink(
              "Hi Classic Fitness, I'm interested in joining. Could you share membership details?"
            )}
            target="_blank"
            rel="noreferrer"
          >
            Join Now <ArrowUpRight size={14} />
          </a>
        </nav>

        <button
          type="button"
          className="menu-toggle"
          aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={open}
          onClick={() => setOpenPath((prev) => (prev === pathname ? null : pathname))}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation"
            initial={reduced ? { opacity: 1 } : { opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            animate={{ opacity: 1, clipPath: 'inset(0 0 0% 0)' }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: reduced ? 0.01 : 0.28, ease: EASE_DRAWER }}
          >
            <nav className="mobile-nav-list" aria-label="Mobile links">
              {NAV_LINKS.map((item, idx) => {
                const active = pathname === item.href;
                return (
                  <motion.div
                    key={item.href}
                    initial={reduced ? false : { opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: reduced ? 0 : 0.22,
                      delay: reduced ? 0 : 0.06 + Math.min(idx, 4) * 0.035,
                      ease: EASE_OUT,
                    }}
                  >
                    <Link
                      href={item.href}
                      className={`mobile-nav-link ${active ? 'is-active' : ''}`}
                      onClick={() => setOpenPath(null)}
                    >
                      <span>{item.label}</span>
                      <ArrowUpRight size={22} />
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            <motion.div
              className="mobile-drawer-footer"
              initial={reduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reduced ? 0 : 0.24, delay: reduced ? 0 : 0.22, ease: EASE_OUT }}
            >
              <a
                className="btn btn-accent btn-full"
                href={generateWhatsAppLink(
                  "Hi Classic Fitness, I'm interested in joining. Could you share membership details?"
                )}
                target="_blank"
                rel="noreferrer"
              >
                <span>Join via WhatsApp</span>
                <MessageCircle size={18} />
              </a>
              <a className="btn btn-ghost-dark btn-full" href={`tel:${BUSINESS.phonePrimary}`}>
                <span>Call +91 {BUSINESS.phonePrimary}</span>
                <Phone size={18} />
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-col">
          <Link href="/" className="brand">
            <span className="brand-mark">CF</span>
            <span className="brand-text">
              <span className="brand-name">
                CLASSIC <span>FITNESS</span>
              </span>
              <span className="brand-sub">HSR LAYOUT · BENGALURU</span>
            </span>
          </Link>
          <p
            style={{
              maxWidth: '38ch',
              color: 'var(--ink-light-muted)',
              fontSize: '13px',
              margin: '8px 0 0',
            }}
          >
            Stronger bodies. Stronger minds. A stronger you. Built through discipline in HSR
            Layout, Bengaluru.
          </p>
        </div>

        <div className="footer-col">
          <span className="footer-col-title">Navigation</span>
          {NAV_LINKS.map((item) => (
            <Link key={item.href} href={item.href} className="footer-link">
              {item.label}
            </Link>
          ))}
        </div>

        <div className="footer-col">
          <span className="footer-col-title">Connect</span>
          <a className="footer-link tabular" href={`tel:${BUSINESS.phonePrimary}`}>
            +91 {BUSINESS.phonePrimary}
          </a>
          <a className="footer-link tabular" href={`tel:${BUSINESS.phoneSecondary}`}>
            +91 {BUSINESS.phoneSecondary}
          </a>
          <a className="footer-link" href={`mailto:${BUSINESS.email}`}>
            {BUSINESS.email}
          </a>
          <span className="footer-link">{BUSINESS.address}</span>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Classic Fitness · HSR Layout, Bengaluru</span>
        <span>Built through discipline.</span>
      </div>
    </footer>
  );
}
