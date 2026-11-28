'use client';

import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, MapPin, Star } from 'lucide-react';
import { BUSINESS } from '@/lib/constants';
import { generateWhatsAppLink } from '@/lib/whatsapp';
import { EASE_OUT } from '@/components/motion/tokens';
import { SplitText } from '@/components/motion/SplitText';
import { MagneticButton } from '@/components/motion/InteractiveControls';
import { AnimatedBarbell } from '@/components/animated/MechanicalSystems';

export function HomeHero() {
  const reduced = useReducedMotion();

  return (
    <section className="hero-section" aria-label="Classic Fitness introduction">
      {/* Subtle Animated Technical Grid Background (Zero Photographs) */}
      <svg
        viewBox="0 0 1200 720"
        preserveAspectRatio="none"
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          opacity: 0.14,
          pointerEvents: 'none',
        }}
      >
        {[120, 240, 360, 480, 600].map((y) => (
          <line key={y} x1="0" y1={y} x2="1200" y2={y} stroke="#81877D" strokeWidth="1" />
        ))}
        {[200, 400, 600, 800, 1000].map((x) => (
          <line key={x} x1={x} y1="0" x2={x} y2="720" stroke="#81877D" strokeWidth="1" />
        ))}
      </svg>

      {/* Top Meta */}
      <motion.div
        className="hero-top-meta"
        initial={reduced ? false : { opacity: 0, letterSpacing: '0.24em' }}
        animate={{ opacity: 1, letterSpacing: '0.14em' }}
        transition={reduced ? { duration: 0 } : { duration: 0.48, delay: 0.04, ease: EASE_OUT }}
      >
        <span className="hero-location-pill">
          <MapPin size={14} />
          <span>CLASSIC FITNESS · HSR LAYOUT, BENGALURU</span>
        </span>
        <span className="hero-rating-badge tabular">
          <Star size={13} fill="currentColor" />
          <span>
            {BUSINESS.rating} / 5 — {BUSINESS.reviews} Google Reviews
          </span>
        </span>
      </motion.div>

      {/* Signal Lime Rule */}
      <motion.div
        className="hero-lime-rule"
        initial={reduced ? false : { scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={reduced ? { duration: 0 } : { duration: 0.6, delay: 0.08, ease: EASE_OUT }}
        aria-hidden="true"
      />

      {/* Split Hero: Kinetic Typography + Animated Mechanical Barbell */}
      <div className="hero-split-grid">
        <div>
          <SplitText
            as="h1"
            lines={['BUILT THROUGH', 'DISCIPLINE.']}
            accentLineIndex={1}
            overshootLineIndex={1}
            className="hero-headline"
            trigger="mount"
            baseDelay={0.14}
          />

          <motion.p
            className="hero-subcopy"
            initial={reduced ? false : { opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={reduced ? { duration: 0 } : { duration: 0.48, delay: 0.36, ease: EASE_OUT }}
          >
            Stronger bodies. Stronger minds. A stronger you.
          </motion.p>

          <motion.div
            className="hero-actions"
            initial={reduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={reduced ? { duration: 0 } : { duration: 0.48, delay: 0.44, ease: EASE_OUT }}
          >
            <MagneticButton>
              <a
                className="btn btn-accent"
                href={generateWhatsAppLink(
                  "Hi Classic Fitness, I'm ready to start my fitness journey. Could you share membership details?"
                )}
                target="_blank"
                rel="noreferrer"
              >
                <span>Start Your Journey</span>
                <ArrowUpRight size={16} />
              </a>
            </MagneticButton>
            <MagneticButton>
              <Link className="btn btn-ghost-dark" href="/memberships">
                <span>Explore Memberships</span>
                <ArrowRight size={16} />
              </Link>
            </MagneticButton>
          </motion.div>
        </div>

        <motion.div
          initial={reduced ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={reduced ? { duration: 0 } : { duration: 0.6, delay: 0.25, ease: EASE_OUT }}
        >
          <AnimatedBarbell />
        </motion.div>
      </div>

      {/* Bottom Schedule Strip */}
      <motion.div
        className="hero-bottom-bar"
        initial={reduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={reduced ? { duration: 0 } : { duration: 0.5, delay: 0.55, ease: EASE_OUT }}
      >
        <div className="hero-meta-strip tabular">
          <span>
            <strong>Weekdays</strong> 5:45 AM – 10:30 AM · 5:00 PM – 10:00 PM
          </span>
          <span>
            <strong>Sunday</strong> 6:00 PM – 8:00 PM
          </span>
        </div>
        <a href="#mindset" className="hero-scroll-btn" aria-label="Scroll to next section">
          <span className="hero-scroll-indicator">
            <span className="hero-scroll-dot" aria-hidden="true" />
            <span>Scroll</span>
            <ArrowDown size={14} />
          </span>
        </a>
      </motion.div>
    </section>
  );
}
