'use client';

import { useRef } from 'react';
import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { EASE_OUT } from './tokens';

export function SplitText({
  lines,
  accentLineIndex,
  as = 'h2',
  className = '',
  trigger = 'view',
  baseDelay = 0,
  overshootLineIndex,
}: {
  lines: string[];
  accentLineIndex?: number;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
  trigger?: 'mount' | 'view';
  baseDelay?: number;
  overshootLineIndex?: number;
}) {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLHeadingElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  const active = trigger === 'mount' ? true : inView;

  const Tag = as;

  return (
    <Tag ref={ref} className={`split-headline ${className}`}>
      {lines.map((line, lineIdx) => {
        const words = line.split(' ');
        const isAccent = accentLineIndex === lineIdx;
        const hasOvershoot = overshootLineIndex === lineIdx;
        return (
          <span
            key={`${line}-${lineIdx}`}
            className={`split-line ${isAccent ? 'is-accent' : ''}`}
          >
            {words.map((word, wordIdx) => {
              const step = lineIdx * 2 + wordIdx;
              const delay = baseDelay + Math.min(step, 9) * 0.045;
              return (
                <span key={`${word}-${wordIdx}`} className="split-word-mask">
                  <motion.span
                    className="split-word"
                    initial={
                      reduced
                        ? false
                        : { y: hasOvershoot ? '118%' : '108%', opacity: 0 }
                    }
                    animate={
                      active || reduced
                        ? { y: '0%', opacity: 1 }
                        : { y: '108%', opacity: 0 }
                    }
                    transition={
                      reduced
                        ? { duration: 0 }
                        : {
                            duration: hasOvershoot ? 0.68 : 0.56,
                            delay,
                            ease: hasOvershoot ? [0.16, 1.08, 0.3, 1] : EASE_OUT,
                          }
                    }
                  >
                    {word}
                    {wordIdx < words.length - 1 ? '\u00A0' : ''}
                  </motion.span>
                </span>
              );
            })}
          </span>
        );
      })}
    </Tag>
  );
}

/**
 * Giant typographic statement where lines enter from alternating directions
 * and a featured word transitions from outline to solid Signal Lime fill on scroll.
 */
export function KineticOutlineStatement({
  lines,
  outlineWord,
  watermark = 'DISCIPLINE',
}: {
  lines: string[];
  outlineWord: string;
  watermark?: string;
}) {
  const reduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(containerRef, { once: true, amount: 0.25 });

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const bgX = useTransform(scrollYProgress, [0, 1], ['4%', '-12%']);
  const fillWidth = useTransform(scrollYProgress, [0.2, 0.55], ['0%', '100%']);

  return (
    <div ref={containerRef} className="kinetic-statement-wrap">
      <motion.div
        className="kinetic-watermark"
        style={reduced ? undefined : { x: bgX }}
        aria-hidden="true"
      >
        {watermark}
      </motion.div>

      <h2 className="kinetic-headline">
        {lines.map((line, idx) => {
          const isOutlineLine = line.includes(outlineWord);
          const xStart = idx % 2 === 0 ? -36 : 36;

          return (
            <motion.span
              key={line}
              className="kinetic-line"
              initial={reduced ? false : { opacity: 0, x: xStart }}
              animate={inView || reduced ? { opacity: 1, x: 0 } : { opacity: 0, x: xStart }}
              transition={
                reduced ? { duration: 0 } : { duration: 0.65, delay: idx * 0.1, ease: EASE_OUT }
              }
            >
              {isOutlineLine ? (
                <span className="outline-fill-word" data-text={line}>
                  <span className="outline-base">{line}</span>
                  <motion.span
                    className="outline-solid-fill"
                    style={reduced ? { width: '100%' } : { width: fillWidth }}
                    aria-hidden="true"
                  >
                    {line}
                  </motion.span>
                </span>
              ) : (
                line
              )}
            </motion.span>
          );
        })}
      </h2>
    </div>
  );
}
