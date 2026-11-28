'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { EASE_OUT } from '@/components/motion/tokens';

export interface FaqItem {
  q: string;
  a: string;
}

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);
  const reduced = useReducedMotion();

  return (
    <div className="faq-list">
      {items.map((item, idx) => {
        const isOpen = openIdx === idx;
        return (
          <div
            key={item.q}
            style={{
              borderBottom: '1px solid var(--line-light)',
              padding: '18px 0',
            }}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIdx(isOpen ? null : idx)}
              style={{
                width: '100%',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '16px',
                background: 'transparent',
                border: 0,
                padding: 0,
                textAlign: 'left',
                fontSize: '16px',
                fontWeight: 700,
                color: 'var(--ink-dark)',
                cursor: 'pointer',
              }}
            >
              <span>{item.q}</span>
              <span aria-hidden="true" style={{ color: 'var(--ink-dark)' }}>
                {isOpen ? <Minus size={18} /> : <Plus size={18} />}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={reduced ? false : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={reduced ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: reduced ? 0 : 0.22, ease: EASE_OUT }}
                  style={{ overflow: 'hidden' }}
                >
                  <p
                    style={{
                      fontSize: '14px',
                      color: 'var(--ink-dark-muted)',
                      margin: '12px 0 0',
                      maxWidth: '60ch',
                    }}
                  >
                    {item.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
