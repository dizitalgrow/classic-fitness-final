'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { PROGRAMS } from '@/lib/constants';
import { generateWhatsAppLink } from '@/lib/whatsapp';
import { trackEvent } from '@/lib/analytics';
import { EASE_OUT, SPRING_SNAPPY } from '@/components/motion/tokens';
import { ProgramVisualEngine } from '@/components/animated/ProgramVisualEngine';

const CATEGORIES = [
  'All',
  'Strength & Physique',
  'Conditioning & Combat',
  'Mobility & Support',
] as const;

type FilterCat = (typeof CATEGORIES)[number];

export function ProgramIndex() {
  const [filter, setFilter] = useState<FilterCat>('All');
  const [activeId, setActiveId] = useState<string>(PROGRAMS[0].id);
  const [mobileOpenId, setMobileOpenId] = useState<string | null>(PROGRAMS[0].id);
  const reduced = useReducedMotion();

  const filtered = filter === 'All' ? PROGRAMS : PROGRAMS.filter((p) => p.category === filter);
  const active = filtered.find((p) => p.id === activeId) ?? filtered[0];
  const activeIdx = PROGRAMS.findIndex((p) => p.id === active.id);

  return (
    <>
      <div className="program-filter-bar" role="group" aria-label="Filter programs by category">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            className={`filter-pill ${filter === cat ? 'is-active' : ''}`}
            onClick={() => {
              setFilter(cat);
              const nextList = cat === 'All' ? PROGRAMS : PROGRAMS.filter((p) => p.category === cat);
              if (nextList.length > 0) {
                setActiveId(nextList[0].id);
                setMobileOpenId(nextList[0].id);
              }
            }}
            aria-pressed={filter === cat}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Desktop Interactive Split Index */}
      <div className="program-index-layout">
        <div className="program-list" role="tablist" aria-label="Training programs">
          {filtered.map((program) => {
            const globalIdx = PROGRAMS.findIndex((p) => p.id === program.id);
            const isSelected = program.id === active.id;
            return (
              <button
                key={program.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                className={`program-row-btn ${isSelected ? 'is-active' : ''}`}
                onMouseEnter={() => setActiveId(program.id)}
                onFocus={() => setActiveId(program.id)}
                onClick={() => setActiveId(program.id)}
                style={{ position: 'relative' }}
              >
                {isSelected && (
                  <motion.span
                    layoutId="program-active-bg"
                    style={{
                      position: 'absolute',
                      inset: 0,
                      background: 'var(--surface-dark)',
                      zIndex: 0,
                    }}
                    transition={reduced ? { duration: 0 } : SPRING_SNAPPY}
                  />
                )}
                <span className="program-row-num tabular" style={{ position: 'relative', zIndex: 1 }}>
                  {String(globalIdx + 1).padStart(2, '0')}
                </span>
                <span className="program-row-title" style={{ position: 'relative', zIndex: 1 }}>
                  {program.name}
                </span>
                <span className="program-row-cat" style={{ position: 'relative', zIndex: 1 }}>
                  {program.category}
                </span>
              </button>
            );
          })}
        </div>

        <div className="program-spotlight" role="tabpanel" aria-live="polite">
          <div style={{ padding: '22px 22px 0' }}>
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={reduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: reduced ? 0 : 0.22, ease: EASE_OUT }}
              >
                <ProgramVisualEngine programId={active.id} />
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="program-spotlight-body">
            <span className="program-spotlight-focus">
              {String(activeIdx + 1).padStart(2, '0')} · {active.focus}
            </span>
            <h3>{active.name}</h3>
            <p>{active.text}</p>
            <a
              className="btn btn-accent btn-full"
              href={generateWhatsAppLink(
                `Hi Classic Fitness, I'm interested in ${active.name}. Could you share schedule and availability?`
              )}
              target="_blank"
              rel="noreferrer"
              onClick={() => {
                trackEvent('program_enquiry', { program: active.name });
                trackEvent('whatsapp_click', { location: 'program_explorer', program: active.name });
              }}
            >
              <span>Enquire about {active.name}</span>
              <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
      </div>

      {/* Mobile Accessible Accordion */}
      <div className="program-mobile-accordion" aria-label="Training programs">
        {filtered.map((program) => {
          const globalIdx = PROGRAMS.findIndex((p) => p.id === program.id);
          const isOpen = mobileOpenId === program.id;
          return (
            <div key={program.id} className="program-acc-item">
              <button
                type="button"
                className={`program-acc-trigger ${isOpen ? 'is-open' : ''}`}
                aria-expanded={isOpen}
                onClick={() => setMobileOpenId(isOpen ? null : program.id)}
              >
                <span className="program-acc-num tabular">
                  {String(globalIdx + 1).padStart(2, '0')}
                </span>
                <span className="program-acc-name">{program.name}</span>
                {isOpen ? <Minus size={18} /> : <Plus size={18} />}
              </button>

              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    className="program-acc-panel"
                    initial={reduced ? false : { height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={reduced ? undefined : { height: 0, opacity: 0 }}
                    transition={{ duration: reduced ? 0 : 0.24, ease: EASE_OUT }}
                  >
                    <div style={{ marginBottom: '14px' }}>
                      <ProgramVisualEngine programId={program.id} />
                    </div>
                    <p>{program.text}</p>
                    <a
                      className="btn btn-dark btn-full"
                      href={generateWhatsAppLink(
                        `Hi Classic Fitness, I'm interested in ${program.name}. Could you share schedule and availability?`
                      )}
                      target="_blank"
                      rel="noreferrer"
                      onClick={() => {
                        trackEvent('program_enquiry', { program: program.name });
                        trackEvent('whatsapp_click', { location: 'program_mobile', program: program.name });
                      }}
                    >
                      <span>Enquire about {program.name}</span>
                      <ArrowUpRight size={16} />
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </>
  );
}
