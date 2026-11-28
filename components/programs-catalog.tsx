'use client';

import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROGRAMS, type ProgramItem } from '@/lib/constants';
import { generateWhatsAppLink } from '@/lib/whatsapp';
import { EASE_OUT } from '@/components/motion/tokens';
import { ProgramVisualEngine } from '@/components/animated/ProgramVisualEngine';

const CATEGORIES = [
  'All',
  'Strength & Physique',
  'Conditioning & Combat',
  'Mobility & Support',
] as const;

type FilterCat = (typeof CATEGORIES)[number];

export function ProgramsCatalog() {
  const [filter, setFilter] = useState<FilterCat>('All');
  const reduced = useReducedMotion();

  const visible: ProgramItem[] =
    filter === 'All' ? PROGRAMS : PROGRAMS.filter((p) => p.category === filter);

  return (
    <div>
      <div className="program-filter-bar" role="group" aria-label="Filter training programs">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`filter-pill ${filter === cat ? 'is-active' : ''}`}
            onClick={() => setFilter(cat)}
            aria-pressed={filter === cat}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="programs-catalog-grid">
        {visible.map((program) => (
          <motion.article
            key={program.id}
            layout={!reduced}
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={reduced ? { duration: 0 } : { duration: 0.22, ease: EASE_OUT }}
            className="program-catalog-item"
          >
            <div style={{ padding: '16px 16px 0' }}>
              <ProgramVisualEngine programId={program.id} />
            </div>
            <div className="program-catalog-body">
              <span className="program-catalog-cat">{program.category}</span>
              <h3>{program.name}</h3>
              <p>{program.text}</p>
              <a
                className="text-cta text-cta-dark"
                href={generateWhatsAppLink(
                  `Hi Classic Fitness, I'm interested in ${program.name}. Please share schedule and availability.`
                )}
                target="_blank"
                rel="noreferrer"
              >
                <span>Enquire on WhatsApp</span>
                <ArrowUpRight size={14} />
              </a>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
