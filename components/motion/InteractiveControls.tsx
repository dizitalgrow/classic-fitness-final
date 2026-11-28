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

export function StaggerReveal({
  children,
  className = '',
  delay = 0,
  y = 18,
  x = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  x?: number;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.18 });

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reduced ? false : { opacity: 0, y, x }}
      animate={inView || reduced ? { opacity: 1, y: 0, x: 0 } : { opacity: 0, y, x }}
      transition={reduced ? { duration: 0 } : { duration: 0.52, delay, ease: EASE_OUT }}
    >
      {children}
    </motion.div>
  );
}

export function DrawLine({
  className = '',
  delay = 0,
  direction = 'horizontal',
}: {
  className?: string;
  delay?: number;
  direction?: 'horizontal' | 'vertical';
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });

  return (
    <motion.div
      ref={ref}
      className={`draw-line ${direction === 'vertical' ? 'is-vertical' : ''} ${className}`}
      initial={
        reduced
          ? false
          : direction === 'vertical'
            ? { scaleY: 0 }
            : { scaleX: 0 }
      }
      animate={
        inView || reduced
          ? direction === 'vertical'
            ? { scaleY: 1 }
            : { scaleX: 1 }
          : direction === 'vertical'
            ? { scaleY: 0 }
            : { scaleX: 0 }
      }
      transition={reduced ? { duration: 0 } : { duration: 0.65, delay, ease: EASE_OUT }}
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
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const [display, setDisplay] = useState(
    decimals > 0 ? to.toFixed(decimals) : to.toLocaleString('en-IN')
  );

  useEffect(() => {
    if (!inView || reduced) return;
    const controls = animate(0, to, {
      duration: 0.9,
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
