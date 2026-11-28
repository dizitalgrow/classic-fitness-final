'use client';

import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Pause, Play, Plus, RotateCcw } from 'lucide-react';
import { EASE_OUT } from '@/components/motion/tokens';

const STATIONS = [
  { id: 'rack-01', name: 'Strength Rack 01', focus: 'Barbell Squat', targetSets: 4, defaultReps: 8 },
  { id: 'cardio-bay', name: 'Cardio Bay', focus: 'Interval Pace', targetSets: 3, defaultReps: 12 },
  { id: 'turf-zone', name: 'Functional Turf', focus: 'Kettlebell & Core', targetSets: 4, defaultReps: 15 },
  { id: 'mobility-mat', name: 'Mobility Zone', focus: 'Flexibility Flow', targetSets: 2, defaultReps: 10 },
];

/**
 * Section 03: Simulated Live Training Floor Dashboard (Illustrative)
 */
export function LiveFloorDashboard() {
  const reduced = useReducedMotion();
  const [stationIdx, setStationIdx] = useState(0);
  const [reps, setReps] = useState(8);
  const [running, setRunning] = useState(false);
  const [seconds, setSeconds] = useState(45);

  const station = STATIONS[stationIdx];

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => {
      setSeconds((s) => (s > 0 ? s - 1 : 45));
    }, 1000);
    return () => clearInterval(id);
  }, [running]);

  const progress = (45 - seconds) / 45;
  const dashOffset = 220 * (1 - progress);

  return (
    <div className="dashboard-shell">
      <div className="dashboard-top">
        <div>
          <span className="floor-mark">SIMULATED FLOOR TELEMETRY · ILLUSTRATIVE</span>
          <h3 className="dashboard-title">{station.name}</h3>
        </div>
        <div className="dashboard-station-tabs" role="tablist" aria-label="Training stations">
          {STATIONS.map((st, idx) => (
            <button
              key={st.id}
              type="button"
              role="tab"
              aria-selected={idx === stationIdx}
              className={`mech-pill ${idx === stationIdx ? 'is-active' : ''}`}
              onClick={() => {
                setStationIdx(idx);
                setReps(st.defaultReps);
              }}
            >
              0{idx + 1}
            </button>
          ))}
        </div>
      </div>

      <div className="dashboard-metrics">
        <div className="metric-tile">
          <span className="metric-label">ACTIVE FOCUS</span>
          <strong className="metric-val">{station.focus}</strong>
          <span className="metric-sub">Target: {station.targetSets} sets (Illustrative)</span>
        </div>

        <div className="metric-tile">
          <span className="metric-label">INTERVAL TIMER</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <svg width="64" height="64" viewBox="0 0 80 80" aria-hidden="true">
              <circle cx="40" cy="40" r="35" stroke="rgba(242,241,232,0.14)" strokeWidth="5" fill="none" />
              <motion.circle
                cx="40"
                cy="40"
                r="35"
                stroke="#B8F34A"
                strokeWidth="5"
                fill="none"
                strokeDasharray="220"
                animate={{ strokeDashoffset: dashOffset }}
                transition={{ duration: reduced ? 0 : 0.25 }}
                transform="rotate(-90 40 40)"
              />
            </svg>
            <strong className="metric-big tabular">00:{String(seconds).padStart(2, '0')}</strong>
          </div>
          <div style={{ display: 'flex', gap: '8px', marginTop: '10px' }}>
            <button type="button" className="mech-action-btn" onClick={() => setRunning((r) => !r)}>
              {running ? <Pause size={12} /> : <Play size={12} />}
              <span>{running ? 'Pause' : 'Start'}</span>
            </button>
            <button
              type="button"
              className="mech-pill"
              onClick={() => {
                setRunning(false);
                setSeconds(45);
              }}
              aria-label="Reset timer"
            >
              <RotateCcw size={12} />
            </button>
          </div>
        </div>

        <div className="metric-tile">
          <span className="metric-label">REPETITION COUNTER</span>
          <strong className="metric-big tabular">{String(reps).padStart(2, '0')}</strong>
          <button
            type="button"
            className="mech-action-btn"
            style={{ marginTop: '10px' }}
            onClick={() => setReps((r) => r + 1)}
          >
            <Plus size={12} />
            <span>Log Rep</span>
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * Functional Interval Timer + Progress Ring (for Cardio Lab)
 */
export function TrainingIntervalTimer() {
  const [running, setRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => clearInterval(id);
  }, [running]);

  const mins = Math.floor(elapsed / 60);
  const secs = elapsed % 60;

  return (
    <div className="mech-stage is-compact">
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '16px', width: '100%' }}>
        <div>
          <span className="mech-tag">SESSION STOPWATCH</span>
          <div className="metric-big tabular" style={{ marginTop: '6px', color: 'var(--accent-on-dark)' }}>
            {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
          </div>
        </div>
        <div style={{ display: 'flex', gap: '8px' }}>
          <button type="button" className="mech-action-btn" onClick={() => setRunning((r) => !r)}>
            {running ? <Pause size={13} /> : <Play size={13} />}
            <span>{running ? 'Pause' : 'Start'}</span>
          </button>
          <button
            type="button"
            className="mech-pill"
            onClick={() => {
              setRunning(false);
              setElapsed(0);
            }}
            aria-label="Reset stopwatch"
          >
            <RotateCcw size={13} />
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * Section 06: Progress Is Built Daily (Illustrative Graph + Rings)
 */
export function ProgressVisualization() {
  const reduced = useReducedMotion();
  const [phase, setPhase] = useState<'week' | 'month' | 'year'>('month');

  const paths: Record<'week' | 'month' | 'year', string> = {
    week: 'M10 130 L70 112 L130 118 L190 92 L250 86 L310 66 L370 52',
    month: 'M10 140 L70 120 L130 98 L190 88 L250 64 L310 46 L370 28',
    year: 'M10 148 L70 136 L130 110 L190 78 L250 54 L310 34 L370 18',
  };

  return (
    <div className="progress-viz-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
        <span className="mech-tag">ILLUSTRATIVE CONSISTENCY CURVE</span>
        <div className="mech-pill-group">
          {(['week', 'month', 'year'] as const).map((p) => (
            <button
              key={p}
              type="button"
              className={`mech-pill ${phase === p ? 'is-active' : ''}`}
              onClick={() => setPhase(p)}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      <svg viewBox="0 0 380 165" className="mech-svg" style={{ marginTop: '14px' }} aria-label="Illustrative training progression graph">
        <line x1="10" y1="40" x2="370" y2="40" stroke="rgba(242,241,232,0.08)" />
        <line x1="10" y1="90" x2="370" y2="90" stroke="rgba(242,241,232,0.08)" />
        <line x1="10" y1="140" x2="370" y2="140" stroke="rgba(242,241,232,0.14)" />
        <motion.path
          d={paths[phase]}
          stroke="#B8F34A"
          strokeWidth="3.5"
          fill="none"
          initial={reduced ? false : { pathLength: 0 }}
          animate={{ d: paths[phase], pathLength: 1 }}
          transition={{ duration: reduced ? 0 : 0.6, ease: EASE_OUT }}
        />
      </svg>
    </div>
  );
}

/**
 * Abstract Muscle Group Visualization (Non-medical illustrative geometry)
 */
export function MuscleGroupMap() {
  const [zone, setZone] = useState<'upper' | 'core' | 'lower'>('upper');

  return (
    <div className="mech-stage is-compact">
      <svg viewBox="0 0 260 190" className="mech-svg" aria-label="Abstract training zone map">
        {/* Head */}
        <circle cx="130" cy="24" r="12" fill="#A6ADA3" />
        {/* Upper Body */}
        <motion.rect
          x="94"
          y="42"
          width="72"
          height="42"
          rx="6"
          fill={zone === 'upper' ? '#B8F34A' : '#2D322D'}
          animate={{ scale: zone === 'upper' ? 1.04 : 1 }}
        />
        {/* Core */}
        <motion.rect
          x="104"
          y="88"
          width="52"
          height="32"
          rx="4"
          fill={zone === 'core' ? '#B8F34A' : '#2D322D'}
          animate={{ scale: zone === 'core' ? 1.04 : 1 }}
        />
        {/* Lower */}
        <motion.g animate={{ scale: zone === 'lower' ? 1.04 : 1 }}>
          <rect x="102" y="124" width="24" height="52" rx="4" fill={zone === 'lower' ? '#B8F34A' : '#2D322D'} />
          <rect x="134" y="124" width="24" height="52" rx="4" fill={zone === 'lower' ? '#B8F34A' : '#2D322D'} />
        </motion.g>
      </svg>
      <div className="mech-controls">
        <span className="mech-tag">Focus zone</span>
        <div className="mech-pill-group">
          {(['upper', 'core', 'lower'] as const).map((z) => (
            <button
              key={z}
              type="button"
              className={`mech-pill ${zone === z ? 'is-active' : ''}`}
              onClick={() => setZone(z)}
            >
              {z}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * Illustrative Nutrition Category Composition (No medical/exact nutrition claims)
 */
export function NutritionComposition() {
  const [preset, setPreset] = useState<'balanced' | 'strength'>('balanced');
  const bars =
    preset === 'balanced'
      ? [
          { label: 'Protein Sources', pct: 35 },
          { label: 'Complex Carbs', pct: 40 },
          { label: 'Healthy Fats & Greens', pct: 25 },
        ]
      : [
          { label: 'Protein Sources', pct: 45 },
          { label: 'Complex Carbs', pct: 35 },
          { label: 'Healthy Fats & Greens', pct: 20 },
        ];

  return (
    <div className="mech-stage is-compact">
      <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '12px' }}>
        {bars.map((b) => (
          <div key={b.label}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '11px', marginBottom: '4px', color: 'var(--ink-light-muted)' }}>
              <span>{b.label}</span>
              <span className="tabular">{b.pct}% (Illustrative)</span>
            </div>
            <div style={{ height: '8px', background: 'rgba(242,241,232,0.12)', width: '100%' }}>
              <motion.div
                style={{ height: '100%', background: 'var(--accent-on-dark)' }}
                animate={{ width: `${b.pct}%` }}
                transition={{ duration: 0.4, ease: EASE_OUT }}
              />
            </div>
          </div>
        ))}
      </div>
      <div className="mech-controls">
        <span className="mech-tag">Illustrative split</span>
        <div className="mech-pill-group">
          <button
            type="button"
            className={`mech-pill ${preset === 'balanced' ? 'is-active' : ''}`}
            onClick={() => setPreset('balanced')}
          >
            Balanced
          </button>
          <button
            type="button"
            className={`mech-pill ${preset === 'strength' ? 'is-active' : ''}`}
            onClick={() => setPreset('strength')}
          >
            Strength Focus
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * About Page: Illustrative Gym Floor Zone Schematic
 */
export function GymFloorSchematic() {
  const [activeZone, setActiveZone] = useState<'strength' | 'cardio' | 'pt' | 'flex'>('strength');

  const zones = [
    { id: 'strength' as const, label: 'Strength Zone', x: 30, y: 24, w: 140, h: 72 },
    { id: 'cardio' as const, label: 'Cardio Zone', x: 210, y: 24, w: 140, h: 72 },
    { id: 'pt' as const, label: 'Personal Training', x: 30, y: 124, w: 140, h: 72 },
    { id: 'flex' as const, label: 'Flexibility Area', x: 210, y: 124, w: 140, h: 72 },
  ];

  return (
    <div className="mech-stage">
      <svg viewBox="0 0 380 220" className="mech-svg" aria-label="Illustrative training zones schematic">
        {/* Connecting paths */}
        <path d="M170 60 L210 60 M100 96 L100 124 M280 96 L280 124 M170 160 L210 160" stroke="#B8F34A" strokeWidth="2" strokeDasharray="4 4" />
        {zones.map((z) => {
          const active = z.id === activeZone;
          return (
            <g key={z.id} onClick={() => setActiveZone(z.id)} style={{ cursor: 'pointer' }}>
              <rect
                x={z.x}
                y={z.y}
                width={z.w}
                height={z.h}
                rx="4"
                fill={active ? '#B8F34A' : '#1B211B'}
                stroke={active ? '#B8F34A' : '#A6ADA3'}
                strokeWidth="2"
              />
              <text
                x={z.x + z.w / 2}
                y={z.y + z.h / 2 + 4}
                textAnchor="middle"
                fill={active ? '#101310' : '#FFFFFF'}
                fontSize="12"
                fontWeight="800"
              >
                {z.label}
              </text>
            </g>
          );
        })}
      </svg>
      <div className="mech-controls">
        <span className="mech-tag">Illustrative zone layout — not an architectural floor plan</span>
      </div>
    </div>
  );
}
