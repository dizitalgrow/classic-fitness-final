'use client';

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { EASE_OUT } from './tokens';

/**
 * Fail-safe SplitText:
 * - Mount headlines (hero / subpage hero) animate smoothly from a visible baseline without ever blocking at opacity: 0.
 * - Scroll-section headlines are always readable immediately (opacity: 1 by default) with zero IntersectionObserver gating.
 */
export function SplitText({
  lines,
  accentLineIndex,
  as = 'h2',
  className = '',
  trigger = 'view',
  baseDelay = 0,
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
  const Tag = as;

  return (
    <Tag className={`split-headline ${className}`}>
      {lines.map((line, lineIdx) => {
        const isAccent = accentLineIndex === lineIdx;

        if (trigger === 'view' || reduced) {
          return (
            <span
              key={`${line}-${lineIdx}`}
              className={`split-line ${isAccent ? 'is-accent' : ''}`}
            >
              {line}
            </span>
          );
        }

        const words = line.split(' ');
        return (
          <span
            key={`${line}-${lineIdx}`}
            className={`split-line ${isAccent ? 'is-accent' : ''}`}
          >
            {words.map((word, wordIdx) => {
              const step = lineIdx * 2 + wordIdx;
              const delay = baseDelay + Math.min(step, 8) * 0.04;
              return (
                <span key={`${word}-${wordIdx}`} className="split-word-mask">
                  <motion.span
                    className="split-word"
                    initial={{ y: '36%', opacity: 0.85 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{
                      duration: 0.48,
                      delay,
                      ease: EASE_OUT,
                    }}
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
 * Kinetic typographic statement: always visible (opacity: 1) by default,
 * with scroll-linked outline-to-solid fill and moving background watermark.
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

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const bgX = useTransform(scrollYProgress, [0, 1], ['4%', '-12%']);
  const fillWidth = useTransform(scrollYProgress, [0.15, 0.52], ['0%', '100%']);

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
        {lines.map((line) => {
          const isOutlineLine = line.includes(outlineWord);

          return (
            <span key={line} className="kinetic-line">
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
            </span>
          );
        })}
      </h2>
    </div>
  );
}
