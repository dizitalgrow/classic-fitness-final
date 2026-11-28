'use client';

import { useState } from 'react';
import { motion, useReducedMotion, useSpring } from 'framer-motion';
import { Play, RotateCw, Zap } from 'lucide-react';
import { EASE_OUT, SPRING_POINTER } from '@/components/motion/tokens';

/**
 * 1. Animated Barbell Assembly & Lifting Cycle
 */
export function AnimatedBarbell({
  compact = false,
  showControls = true,
}: {
  compact?: boolean;
  showControls?: boolean;
}) {
  const reduced = useReducedMotion();
  const [platesPerSide, setPlatesPerSide] = useState(3);
  const [lifting, setLifting] = useState(false);

  const tilt = useSpring(0, SPRING_POINTER);

  const triggerLift = () => {
    if (lifting) return;
    setLifting(true);
    setTimeout(() => setLifting(false), 1100);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
    tilt.set(nx * 2.8);
  };

  const plateWidths = [16, 14, 12];
  const plateHeights = [108, 86, 66];

  return (
    <div
      className={`mech-stage ${compact ? 'is-compact' : ''}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => tilt.set(0)}
    >
      <motion.svg
        viewBox="0 0 560 220"
        className="mech-svg"
        style={reduced ? undefined : { rotate: tilt }}
        animate={
          lifting && !reduced
            ? { y: [0, -34, -34, 0] }
            : { y: 0 }
        }
        transition={
          lifting
            ? { duration: 1.05, times: [0, 0.35, 0.65, 1], ease: EASE_OUT }
            : { duration: 0.3 }
        }
        aria-label="Animated barbell mechanical system"
      >
        {/* Measurement Grid Lines */}
        <line x1="20" y1="192" x2="540" y2="192" stroke="rgba(242,241,232,0.14)" strokeWidth="1" />
        <line x1="280" y1="24" x2="280" y2="192" stroke="rgba(200,242,74,0.22)" strokeDasharray="4 4" strokeWidth="1" />

        {/* Barbell Shaft */}
        <motion.rect
          x="52"
          y="105"
          width="456"
          height="10"
          rx="2"
          fill="#FFFFFF"
          initial={reduced ? false : { scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: reduced ? 0 : 0.6, ease: EASE_OUT }}
          style={{ transformOrigin: '280px 110px' }}
        />
        {/* Knurling marks */}
        <rect x="165" y="104" width="52" height="12" fill="rgba(8,10,8,0.28)" />
        <rect x="343" y="104" width="52" height="12" fill="rgba(8,10,8,0.28)" />

        {/* Left & Right Plates */}
        {[0, 1, 2].map((idx) => {
          const active = idx < platesPerSide;
          const w = plateWidths[idx];
          const h = plateHeights[idx];
          const y = 110 - h / 2;
          const leftX = 128 - idx * 20;
          const rightX = 432 - w + idx * 20;

          return (
            <g key={idx}>
              <motion.rect
                x={leftX}
                y={y}
                width={w}
                height={h}
                rx="2"
                fill={idx === 0 ? '#B8F34A' : idx === 1 ? '#A6ADA3' : '#FFFFFF'}
                stroke="#101310"
                strokeWidth="2"
                initial={reduced ? false : { opacity: 0, x: -24 }}
                animate={{ opacity: active ? 1 : 0.12, x: active ? 0 : -14 }}
                transition={{ duration: reduced ? 0 : 0.35, delay: idx * 0.08, ease: EASE_OUT }}
              />
              <motion.rect
                x={rightX}
                y={y}
                width={w}
                height={h}
                rx="2"
                fill={idx === 0 ? '#B8F34A' : idx === 1 ? '#A6ADA3' : '#FFFFFF'}
                stroke="#101310"
                strokeWidth="2"
                initial={reduced ? false : { opacity: 0, x: 24 }}
                animate={{ opacity: active ? 1 : 0.12, x: active ? 0 : 14 }}
                transition={{ duration: reduced ? 0 : 0.35, delay: idx * 0.08, ease: EASE_OUT }}
              />
            </g>
          );
        })}

        {/* Collars */}
        <motion.rect
          x={128 - platesPerSide * 20 + 4}
          y="96"
          width="10"
          height="28"
          fill="#B8F34A"
          animate={{ x: 0 }}
        />
        <motion.rect
          x={418 + platesPerSide * 20 - 4}
          y="96"
          width="10"
          height="28"
          fill="#B8F34A"
          animate={{ x: 0 }}
        />

        {/* Telemetry Label */}
        <text x="28" y="34" fill="#A6ADA3" fontSize="10" fontWeight="700" letterSpacing="2">
          BARBELL ASSEMBLY · {platesPerSide * 2} PLATES
        </text>
      </motion.svg>

      {showControls && (
        <div className="mech-controls">
          <div className="mech-pill-group" role="group" aria-label="Select plate load">
            {[1, 2, 3].map((n) => (
              <button
                key={n}
                type="button"
                className={`mech-pill ${platesPerSide === n ? 'is-active' : ''}`}
                onClick={() => setPlatesPerSide(n)}
              >
                {n * 2} Plates
              </button>
            ))}
          </div>
          <button type="button" className="mech-action-btn" onClick={triggerLift}>
            <Play size={13} />
            <span>{lifting ? 'Lifting...' : 'Trigger Lift'}</span>
          </button>
        </div>
      )}
    </div>
  );
}

/**
 * 2. Animated Dumbbell Construction
 */
export function AnimatedDumbbell() {
  const reduced = useReducedMotion();
  const [rotated, setRotated] = useState(false);

  return (
    <div className="mech-stage is-compact">
      <motion.svg
        viewBox="0 0 360 180"
        className="mech-svg"
        animate={rotated && !reduced ? { rotate: 180 } : { rotate: 0 }}
        transition={{ duration: reduced ? 0 : 0.55, ease: EASE_OUT }}
        aria-label="Animated dumbbell"
      >
        <rect x="118" y="83" width="124" height="14" rx="2" fill="#FFFFFF" />
        <rect x="86" y="46" width="22" height="88" rx="3" fill="#B8F34A" stroke="#101310" strokeWidth="2" />
        <rect x="64" y="58" width="18" height="64" rx="3" fill="#A6ADA3" stroke="#101310" strokeWidth="2" />
        <rect x="252" y="46" width="22" height="88" rx="3" fill="#B8F34A" stroke="#101310" strokeWidth="2" />
        <rect x="278" y="58" width="18" height="64" rx="3" fill="#A6ADA3" stroke="#101310" strokeWidth="2" />
      </motion.svg>
      <div className="mech-controls">
        <span className="mech-tag">DUMBBELL ASSEMBLY</span>
        <button type="button" className="mech-action-btn" onClick={() => setRotated((r) => !r)}>
          <RotateCw size={13} />
          <span>Rotate</span>
        </button>
      </div>
    </div>
  );
}

/**
 * 3. Weight Stack Machine
 */
export function WeightStackMachine() {
  const reduced = useReducedMotion();
  const [level, setLevel] = useState(3);
  const [pulled, setPulled] = useState(false);

  const plates = [1, 2, 3, 4, 5];

  return (
    <div className="mech-stage is-compact">
      <svg viewBox="0 0 340 200" className="mech-svg" aria-label="Weight stack machine">
        {/* Guide rods */}
        <line x1="120" y1="22" x2="120" y2="184" stroke="#A6ADA3" strokeWidth="2" />
        <line x1="220" y1="22" x2="220" y2="184" stroke="#A6ADA3" strokeWidth="2" />
        {/* Top Pulley */}
        <circle cx="170" cy="28" r="12" stroke="#B8F34A" strokeWidth="2.5" fill="#1B211B" />
        <motion.line
          x1="170"
          y1="40"
          x2="170"
          y2={pulled && !reduced ? 64 : 84}
          stroke="#B8F34A"
          strokeWidth="2"
        />

        {/* Stack plates */}
        {plates.map((p, idx) => {
          const moves = p <= level && pulled && !reduced;
          const baseY = 86 + idx * 18;
          return (
            <motion.g
              key={p}
              animate={{ y: moves ? -16 : 0 }}
              transition={{ duration: reduced ? 0 : 0.35, ease: EASE_OUT }}
            >
              <rect
                x="110"
                y={baseY}
                width="120"
                height="13"
                rx="2"
                fill={p === level ? '#B8F34A' : '#2C322C'}
                stroke="#101310"
                strokeWidth="1.5"
              />
              {p === level && <circle cx="170" cy={baseY + 6.5} r="3" fill="#101310" />}
            </motion.g>
          );
        })}
      </svg>

      <div className="mech-controls">
        <div className="mech-pill-group">
          {plates.map((p) => (
            <button
              key={p}
              type="button"
              className={`mech-pill ${level === p ? 'is-active' : ''}`}
              onClick={() => setLevel(p)}
            >
              L{p}
            </button>
          ))}
        </div>
        <button type="button" className="mech-action-btn" onClick={() => setPulled((v) => !v)}>
          <Zap size={13} />
          <span>{pulled ? 'Release' : 'Pull Stack'}</span>
        </button>
      </div>
    </div>
  );
}

/**
 * 4. Treadmill Simulation (Illustrative)
 */
export function TreadmillSimulation() {
  const reduced = useReducedMotion();
  const [speed, setSpeed] = useState<'4.5' | '7.5' | '10.5'>('7.5');

  const duration = speed === '10.5' ? 0.55 : speed === '7.5' ? 0.9 : 1.5;

  return (
    <div className="mech-stage is-compact">
      <svg viewBox="0 0 380 180" className="mech-svg" aria-label="Illustrative treadmill belt">
        {/* Console & Upright */}
        <path d="M292 128 L314 40 L276 34" stroke="#FFFFFF" strokeWidth="4" fill="none" />
        <rect x="258" y="24" width="44" height="16" rx="2" fill="#B8F34A" />
        {/* Deck */}
        <rect x="44" y="128" width="268" height="22" rx="11" fill="#1B211B" stroke="#A6ADA3" strokeWidth="2" />
        {/* Rollers */}
        <circle cx="58" cy="139" r="7" fill="#B8F34A" />
        <circle cx="298" cy="139" r="7" fill="#B8F34A" />

        {/* Moving Belt Ticks */}
        <clipPath id="belt-clip">
          <rect x="64" y="126" width="228" height="26" />
        </clipPath>
        <g clipPath="url(#belt-clip)">
          <motion.g
            animate={reduced ? undefined : { x: [-40, 0] }}
            transition={{ repeat: Infinity, duration, ease: 'linear' }}
          >
            {Array.from({ length: 10 }).map((_, i) => (
              <rect
                key={i}
                x={40 + i * 32}
                y="129"
                width="12"
                height="4"
                fill="#B8F34A"
              />
            ))}
          </motion.g>
        </g>

        {/* Abstract Runner Pulse */}
        <motion.circle
          cx="175"
          cy="92"
          r="12"
          fill="#FFFFFF"
          animate={reduced ? undefined : { y: [0, -10, 0] }}
          transition={{ repeat: Infinity, duration: duration * 0.7, ease: 'easeInOut' }}
        />
        <text x="24" y="34" fill="#A6ADA3" fontSize="10" fontWeight="700" letterSpacing="1.5">
          ILLUSTRATIVE PACE · {speed} KM/H
        </text>
      </svg>

      <div className="mech-controls">
        <span className="mech-tag">Illustrative speed</span>
        <div className="mech-pill-group">
          {(['4.5', '7.5', '10.5'] as const).map((s) => (
            <button
              key={s}
              type="button"
              className={`mech-pill ${speed === s ? 'is-active' : ''}`}
              onClick={() => setSpeed(s)}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * 5. Stationary Cycle Simulation
 */
export function StationaryCycle() {
  const reduced = useReducedMotion();
  const [resistance, setResistance] = useState(2);
  const spinDuration = resistance === 1 ? 0.9 : resistance === 2 ? 1.4 : 2.1;

  return (
    <div className="mech-stage is-compact">
      <svg viewBox="0 0 360 180" className="mech-svg" aria-label="Stationary cycle simulation">
        <path d="M90 144 L260 144" stroke="#A6ADA3" strokeWidth="3" />
        <path d="M126 144 L156 76 L220 96 L186 144" stroke="#FFFFFF" strokeWidth="3" fill="none" />
        <rect x="116" y="68" width="32" height="8" rx="2" fill="#B8F34A" />
        {/* Flywheel */}
        <circle cx="242" cy="112" r="28" stroke="#A6ADA3" strokeWidth="3" fill="#1B211B" />
        <motion.g
          style={{ transformOrigin: '186px 124px' }}
          animate={reduced ? undefined : { rotate: 360 }}
          transition={{ repeat: Infinity, duration: spinDuration, ease: 'linear' }}
        >
          <circle cx="186" cy="124" r="16" stroke="#B8F34A" strokeWidth="2.5" fill="none" />
          <line x1="186" y1="124" x2="186" y2="100" stroke="#FFFFFF" strokeWidth="3" />
          <line x1="186" y1="124" x2="186" y2="148" stroke="#FFFFFF" strokeWidth="3" />
        </motion.g>
        <text x="20" y="30" fill="#A6ADA3" fontSize="10" fontWeight="700" letterSpacing="1.5">
          RESISTANCE LEVEL 0{resistance} · ILLUSTRATIVE
        </text>
      </svg>

      <div className="mech-controls">
        <span className="mech-tag">Resistance</span>
        <div className="mech-pill-group">
          {[1, 2, 3].map((r) => (
            <button
              key={r}
              type="button"
              className={`mech-pill ${resistance === r ? 'is-active' : ''}`}
              onClick={() => setResistance(r)}
            >
              R{r}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * 6. Kettlebell Swing Interaction
 */
export function KettlebellSwing() {
  const reduced = useReducedMotion();
  const [swinging, setSwinging] = useState(false);

  return (
    <div className="mech-stage is-compact">
      <motion.svg
        viewBox="0 0 280 180"
        className="mech-svg"
        style={{ transformOrigin: '140px 26px' }}
        animate={swinging && !reduced ? { rotate: [0, -28, 28, -14, 0] } : { rotate: 0 }}
        transition={{ duration: 1.1, ease: EASE_OUT }}
        aria-label="Kettlebell pendulum"
      >
        <path d="M116 74 C116 44, 164 44, 164 74" stroke="#FFFFFF" strokeWidth="8" fill="none" />
        <circle cx="140" cy="112" r="38" fill="#B8F34A" stroke="#101310" strokeWidth="2" />
        <text x="140" y="117" textAnchor="middle" fill="#101310" fontSize="14" fontWeight="900">
          KB
        </text>
      </motion.svg>
      <div className="mech-controls">
        <span className="mech-tag">Pendulum Force</span>
        <button
          type="button"
          className="mech-action-btn"
          onClick={() => {
            setSwinging(true);
            setTimeout(() => setSwinging(false), 1150);
          }}
        >
          <Play size={13} />
          <span>Swing</span>
        </button>
      </div>
    </div>
  );
}

/**
 * 7. Jump Rope Simulation
 */
export function JumpRopeSimulation() {
  const reduced = useReducedMotion();

  return (
    <div className="mech-stage is-compact">
      <svg viewBox="0 0 320 180" className="mech-svg" aria-label="Jump rope arc simulation">
        <rect x="64" y="88" width="18" height="6" rx="2" fill="#B8F34A" />
        <rect x="238" y="88" width="18" height="6" rx="2" fill="#B8F34A" />
        <motion.path
          d="M82 91 Q160 170 238 91"
          stroke="#FFFFFF"
          strokeWidth="2.5"
          fill="none"
          animate={
            reduced
              ? undefined
              : {
                  d: [
                    'M82 91 Q160 172 238 91',
                    'M82 91 Q160 12 238 91',
                    'M82 91 Q160 172 238 91',
                  ],
                }
          }
          transition={{ repeat: Infinity, duration: 0.95, ease: 'easeInOut' }}
        />
        <text x="20" y="28" fill="#A6ADA3" fontSize="10" fontWeight="700" letterSpacing="1.5">
          CONTINUOUS CADENCE ARC
        </text>
      </svg>
    </div>
  );
}

/**
 * 8. Boxing Bag Simulation
 */
export function BoxingBagSimulation() {
  const reduced = useReducedMotion();
  const [strikes, setStrikes] = useState(0);

  return (
    <div className="mech-stage is-compact">
      <svg viewBox="0 0 320 190" className="mech-svg" aria-label="Heavy bag impact simulation">
        <line x1="160" y1="12" x2="160" y2="38" stroke="#A6ADA3" strokeWidth="2.5" />
        <motion.g
          key={strikes}
          style={{ transformOrigin: '160px 14px' }}
          initial={reduced || strikes === 0 ? false : { rotate: 0 }}
          animate={
            strikes > 0 && !reduced
              ? { rotate: [0, 16, -9, 4, -1, 0] }
              : { rotate: 0 }
          }
          transition={{ duration: 0.95, ease: EASE_OUT }}
        >
          <rect x="136" y="38" width="48" height="122" rx="8" fill="#1B211B" stroke="#B8F34A" strokeWidth="2" />
          <line x1="136" y1="68" x2="184" y2="68" stroke="#B8F34A" strokeWidth="2" />
          <line x1="136" y1="130" x2="184" y2="130" stroke="#B8F34A" strokeWidth="2" />
        </motion.g>
      </svg>
      <div className="mech-controls">
        <span className="mech-tag tabular">Strikes: {strikes}</span>
        <button
          type="button"
          className="mech-action-btn"
          onClick={() => setStrikes((s) => s + 1)}
        >
          <Zap size={13} />
          <span>Strike Bag</span>
        </button>
      </div>
    </div>
  );
}
