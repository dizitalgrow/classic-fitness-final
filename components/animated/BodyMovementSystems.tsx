'use client';

import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Play, Zap } from 'lucide-react';
import { EASE_OUT } from '@/components/motion/tokens';

/**
 * Yoga Breathing Animation (Inhale / Hold / Exhale)
 */
export function YogaBreathing() {
  const reduced = useReducedMotion();
  const [phaseIdx, setPhaseIdx] = useState(0);
  const phases = [
    { label: 'INHALE', scale: 1.35 },
    { label: 'HOLD', scale: 1.35 },
    { label: 'EXHALE', scale: 0.85 },
  ];

  useEffect(() => {
    if (reduced) return;
    const id = setInterval(() => setPhaseIdx((i) => (i + 1) % 3), 2400);
    return () => clearInterval(id);
  }, [reduced]);

  const current = phases[phaseIdx];

  return (
    <div className="mech-stage is-compact" style={{ minHeight: '210px' }}>
      <div style={{ position: 'relative', display: 'grid', placeItems: 'center', height: '150px', width: '100%' }}>
        <motion.div
          animate={reduced ? undefined : { scale: current.scale }}
          transition={{ duration: 2.0, ease: 'easeInOut' }}
          style={{
            width: '96px',
            height: '96px',
            borderRadius: '999px',
            border: '2px solid var(--accent-on-dark)',
            background: 'rgba(200,242,74,0.12)',
            display: 'grid',
            placeItems: 'center',
          }}
        >
          <span style={{ fontFamily: 'var(--display)', fontSize: '20px', fontWeight: 800, color: 'var(--accent-on-dark)' }}>
            {current.label}
          </span>
        </motion.div>
      </div>
      <div className="mech-controls">
        <span className="mech-tag">BREATH CADENCE · ILLUSTRATIVE</span>
      </div>
    </div>
  );
}

/**
 * Articulated Squat Demonstration (Illustrative vector)
 */
export function SquatDemo() {
  const reduced = useReducedMotion();
  const [squatting, setSquatting] = useState(false);

  return (
    <div className="mech-stage is-compact">
      <svg viewBox="0 0 240 180" className="mech-svg" aria-label="Illustrative squat movement">
        <line x1="24" y1="162" x2="216" y2="162" stroke="#A6ADA3" strokeWidth="2" />
        {/* Head */}
        <motion.circle
          cx="120"
          cy="34"
          r="10"
          fill="#FFFFFF"
          animate={{ cy: squatting && !reduced ? 66 : 34 }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
        />
        {/* Torso & Knees */}
        <motion.path
          d="M120 46 L120 96 L96 130 L102 160 M120 96 L144 130 L138 160"
          stroke="#B8F34A"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          animate={{
            d:
              squatting && !reduced
                ? 'M120 78 L106 118 L86 134 L102 160 M106 118 L148 134 L138 160'
                : 'M120 46 L120 96 L96 130 L102 160 M120 96 L144 130 L138 160',
          }}
          transition={{ duration: 0.5, ease: EASE_OUT }}
        />
      </svg>
      <div className="mech-controls">
        <span className="mech-tag">Squat depth (Illustrative)</span>
        <button type="button" className="mech-action-btn" onClick={() => setSquatting((s) => !s)}>
          <Play size={12} />
          <span>{squatting ? 'Stand' : 'Squat'}</span>
        </button>
      </div>
    </div>
  );
}

/**
 * Push-up Vector Demonstration (Illustrative)
 */
export function PushupDemo() {
  const reduced = useReducedMotion();
  const [down, setDown] = useState(false);

  return (
    <div className="mech-stage is-compact">
      <svg viewBox="0 0 280 160" className="mech-svg" aria-label="Illustrative push-up movement">
        <line x1="20" y1="138" x2="260" y2="138" stroke="#A6ADA3" strokeWidth="2" />
        <motion.path
          d="M54 136 L150 92 L202 82 L202 136"
          stroke="#B8F34A"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          animate={{
            d:
              down && !reduced
                ? 'M54 136 L150 118 L206 114 L202 136'
                : 'M54 136 L150 92 L202 82 L202 136',
          }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
        />
        <motion.circle
          cx="218"
          cy="78"
          r="9"
          fill="#FFFFFF"
          animate={{ cy: down && !reduced ? 110 : 78 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
        />
      </svg>
      <div className="mech-controls">
        <span className="mech-tag">Push-up (Illustrative)</span>
        <button type="button" className="mech-action-btn" onClick={() => setDown((d) => !d)}>
          <Play size={12} />
          <span>{down ? 'Press Up' : 'Lower'}</span>
        </button>
      </div>
    </div>
  );
}

/**
 * Zumba Rhythm Equalizer Visualization
 */
export function ZumbaRhythm() {
  const reduced = useReducedMotion();
  const [tempo, setTempo] = useState<'normal' | 'fast'>('normal');
  const bars = [0.4, 0.9, 0.65, 1, 0.5, 0.85, 0.6];

  return (
    <div className="mech-stage is-compact">
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: '10px', height: '120px', width: '100%' }}>
        {bars.map((h, i) => (
          <motion.div
            key={i}
            style={{
              width: '16px',
              background: i % 2 === 0 ? 'var(--accent-on-dark)' : 'var(--ink-light)',
              transformOrigin: 'bottom',
            }}
            animate={
              reduced
                ? { height: `${h * 90}px` }
                : { height: [`${h * 35}px`, `${h * 105}px`, `${h * 45}px`] }
            }
            transition={{
              repeat: Infinity,
              duration: (tempo === 'fast' ? 0.45 : 0.75) + i * 0.06,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>
      <div className="mech-controls">
        <span className="mech-tag">Rhythm Pulse</span>
        <button
          type="button"
          className="mech-action-btn"
          onClick={() => setTempo((t) => (t === 'normal' ? 'fast' : 'normal'))}
        >
          <Zap size={12} />
          <span>{tempo === 'fast' ? 'Normal Tempo' : 'High Tempo'}</span>
        </button>
      </div>
    </div>
  );
}

/**
 * Flexibility Moving Arcs & Joint Range
 */
export function FlexibilityArcs() {
  const reduced = useReducedMotion();
  const [angle, setAngle] = useState(110);

  return (
    <div className="mech-stage is-compact">
      <svg viewBox="0 0 280 170" className="mech-svg" aria-label="Flexibility range arc">
        <path d="M50 140 A90 90 0 0 1 230 140" stroke="rgba(242,241,232,0.16)" strokeWidth="3" fill="none" />
        <motion.line
          x1="140"
          y1="140"
          x2="140"
          y2="54"
          stroke="#B8F34A"
          strokeWidth="4"
          style={{ transformOrigin: '140px 140px' }}
          animate={{ rotate: reduced ? 0 : angle - 90 }}
          transition={{ duration: 0.45, ease: EASE_OUT }}
        />
        <circle cx="140" cy="140" r="8" fill="#FFFFFF" />
      </svg>
      <div className="mech-controls">
        <span className="mech-tag">Range arc</span>
        <div className="mech-pill-group">
          {[60, 90, 125].map((a) => (
            <button
              key={a}
              type="button"
              className={`mech-pill ${angle === a ? 'is-active' : ''}`}
              onClick={() => setAngle(a)}
            >
              {a}°
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * CrossFit-friendly Stage Sequence
 */
export function CrossFitStages() {
  const [stage, setStage] = useState(0);
  const stages = ['Warm-Up', 'Skill', 'Conditioning', 'Cooldown'];

  return (
    <div className="mech-stage is-compact">
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '8px', width: '100%', padding: '16px 0' }}>
        {stages.map((s, idx) => (
          <button
            key={s}
            type="button"
            onClick={() => setStage(idx)}
            style={{
              padding: '16px 8px',
              background: idx === stage ? 'var(--accent-on-dark)' : 'var(--surface-dark-elevated)',
              color: idx === stage ? 'var(--surface-dark)' : 'var(--ink-light)',
              border: '1px solid var(--line-dark)',
              fontFamily: 'var(--display)',
              fontSize: '18px',
              fontWeight: 800,
              textTransform: 'uppercase',
              cursor: 'pointer',
            }}
          >
            0{idx + 1}
            <span style={{ display: 'block', fontSize: '10px', fontFamily: 'var(--body)', marginTop: '4px' }}>
              {s}
            </span>
          </button>
        ))}
      </div>
      <div className="mech-controls">
        <span className="mech-tag">Active Block: {stages[stage]}</span>
      </div>
    </div>
  );
}
