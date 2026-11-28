'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useSpring,
} from 'framer-motion';
import { EASE_OUT, SPRING_POINTER } from './tokens';

export function MagneticButton({
  children,
  className = '',
  strength = 0.22,
}: {
  children: ReactNode;
  className?: string;
  strength?: number;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const x = useSpring(0, SPRING_POINTER);
  const y = useSpring(0, SPRING_POINTER);

  const handleMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType !== 'mouse' || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    x.set(dx * strength);
    y.set(dy * strength);
  };

  const handleLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={`magnetic-wrap ${className}`}
      style={reduced ? undefined : { x, y }}
      whileTap={reduced ? undefined : { scale: 0.98 }}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
    >
      {children}
    </motion.div>
  );
}

/**
 * Fail-safe StaggerReveal: content is ALWAYS visible (opacity: 1) by default.
 * Never hides content behind IntersectionObserver.
 */
export function StaggerReveal({
  children,
  className = '',
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
}) {
  return <div className={className}>{children}</div>;
}

export function DrawLine({
  className = '',
  direction = 'horizontal',
}: {
  className?: string;
  delay?: number;
  direction?: 'horizontal' | 'vertical';
}) {
  return (
    <div
      className={`draw-line ${direction === 'vertical' ? 'is-vertical' : ''} ${className}`}
      aria-hidden="true"
    />
  );
}

export function AnimatedCounter({
  to,
  decimals = 0,
  prefix = '',
  suffix = '',
  className = '',
}: {
  to: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  className?: string;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const [display, setDisplay] = useState(
    decimals > 0 ? to.toFixed(decimals) : to.toLocaleString('en-IN')
  );

  useEffect(() => {
    if (!inView || reduced) return;
    const controls = animate(0, to, {
      duration: 0.65,
      ease: EASE_OUT,
      onUpdate: (latest) => {
        if (decimals > 0) {
          setDisplay(latest.toFixed(decimals));
        } else {
          setDisplay(Math.round(latest).toLocaleString('en-IN'));
        }
      },
    });
    return () => controls.stop();
  }, [inView, reduced, to, decimals]);

  return (
    <span ref={ref} className={`tabular ${className}`}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}
