'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { EASE_OUT } from '@/components/motion/tokens';

/**
 * Section 09: Animated Geometric Location Visualization (No invented coordinates)
 */
export function LocationVectorMap() {
  const reduced = useReducedMotion();

  return (
    <div className="mech-stage" style={{ minHeight: '360px', justifyContent: 'center' }}>
      <svg viewBox="0 0 420 280" className="mech-svg" aria-label="HSR Layout vector grid">
        {/* Sector Grid */}
        {[40, 90, 140, 190, 240].map((y) => (
          <line key={y} x1="20" y1={y} x2="400" y2={y} stroke="rgba(242,241,232,0.08)" strokeWidth="1" />
        ))}
        {[60, 130, 200, 270, 340].map((x) => (
          <line key={x} x1={x} y1="20" x2={x} y2="260" stroke="rgba(242,241,232,0.08)" strokeWidth="1" />
        ))}

        {/* Animated Route Path */}
        <motion.path
          d="M40 230 L130 230 L130 140 L270 140 L270 95"
          stroke="#B8F34A"
          strokeWidth="3"
          fill="none"
          initial={reduced ? false : { pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: reduced ? 0 : 0.9, ease: EASE_OUT }}
        />

        {/* Origin & Target Nodes */}
        <circle cx="40" cy="230" r="5" fill="#A6ADA3" />
        <motion.g
          initial={reduced ? false : { y: -24, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: reduced ? 0 : 0.55, delay: 0.35, ease: EASE_OUT }}
        >
          <circle cx="270" cy="95" r="18" fill="rgba(200,242,74,0.18)" stroke="#B8F34A" strokeWidth="2" />
          <circle cx="270" cy="95" r="6" fill="#B8F34A" />
        </motion.g>

        <text x="24" y="34" fill="#A6ADA3" fontSize="10" fontWeight="700" letterSpacing="2">
          HSR LAYOUT · BENGALURU VECTOR
        </text>
      </svg>

      <div className="visit-pin-card" style={{ position: 'static', marginTop: '14px', alignSelf: 'flex-start' }}>
        <MapPin size={16} />
        <span>ITI LAYOUT · HSR LAYOUT SECTOR 2</span>
      </div>
    </div>
  );
}

/**
 * Memberships: Pair Membership Dual Converging Geometry
 */
export function PairConvergence() {
  const reduced = useReducedMotion();
  const [paired, setPaired] = useState(true);

  return (
    <div className="mech-stage">
      <svg viewBox="0 0 360 200" className="mech-svg" aria-label="Pair membership geometry">
        <motion.circle
          cx="180"
          cy="100"
          r="52"
          fill="rgba(200,242,74,0.16)"
          stroke="#B8F34A"
          strokeWidth="3"
          animate={{ x: paired && !reduced ? -24 : -68 }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
        />
        <motion.circle
          cx="180"
          cy="100"
          r="52"
          fill="rgba(252,252,247,0.1)"
          stroke="#FFFFFF"
          strokeWidth="3"
          animate={{ x: paired && !reduced ? 24 : 68 }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
        />
      </svg>
      <div className="mech-controls">
        <span className="mech-tag">TWO MEMBERS · 3 MONTHS · ₹4,999</span>
        <button type="button" className="mech-action-btn" onClick={() => setPaired((p) => !p)}>
          <span>{paired ? 'Separate' : 'Combine'}</span>
        </button>
      </div>
    </div>
  );
}

/**
 * Memberships: Duration Visualization Timeline (1M -> 3M -> 6M -> 12M)
 */
export function DurationTimeline({ selectedMonths }: { selectedMonths: number }) {
  const stops = [
    { months: 1, label: '1 Month' },
    { months: 3, label: '3 Months' },
    { months: 6, label: '6 Months' },
    { months: 12, label: '12 Months (Annual)' },
  ];

  const pct = (selectedMonths / 12) * 100;

  return (
    <div className="duration-timeline-box">
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', fontSize: '12px', fontWeight: 700 }}>
        <span>DURATION SCALE</span>
        <span className="tabular" style={{ color: 'var(--ink-dark)' }}>
          {selectedMonths} {selectedMonths === 1 ? 'MONTH' : 'MONTHS'} SELECTED
        </span>
      </div>
      <div style={{ height: '8px', background: 'rgba(8,10,8,0.12)', position: 'relative' }}>
        <motion.div
          style={{ height: '100%', background: 'var(--surface-dark)' }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.4, ease: EASE_OUT }}
        />
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '10px', fontSize: '11px', color: 'var(--ink-dark-muted)' }}>
        {stops.map((s) => (
          <span key={s.months} style={{ fontWeight: selectedMonths === s.months ? 800 : 500, color: selectedMonths === s.months ? 'var(--surface-dark)' : undefined }}>
            {s.label}
          </span>
        ))}
      </div>
    </div>
  );
}
