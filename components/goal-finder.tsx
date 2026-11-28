'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { generateWhatsAppLink } from '@/lib/whatsapp';
import { trackEvent } from '@/lib/analytics';
import { EASE_OUT } from '@/components/motion/tokens';

const GOALS = [
  {
    id: 'strength',
    label: 'Strength & Muscle',
    programs: ['Strength Training', 'Bodybuilding', 'Muscle Gain', 'CrossFit-friendly Training'],
    summary:
      'Build foundational strength and lean muscle with compound lifts, resistance machines, and structured progression.',
    whatsapp:
      "Hi Classic Fitness, my goal is Strength & Muscle. Could you share membership details and training options?",
  },
  {
    id: 'weight-loss',
    label: 'Weight Loss & Cardio',
    programs: ['Weight Loss', 'Cardio', 'Kickboxing', 'Adult Sports'],
    summary:
      'Combine steady endurance work, conditioning blocks, and high-energy sessions to build stamina and consistency.',
    whatsapp:
      "Hi Classic Fitness, my goal is Weight Loss & Cardio. Could you share membership details and batch timings?",
  },
  {
    id: 'coaching',
    label: 'Personal Coaching',
    programs: ['Personal Training', 'Home Personal Training', 'Diet Counselling'],
    summary:
      'Work one-on-one with a coach at the gym or at home, paired with practical diet counselling.',
    whatsapp:
      "Hi Classic Fitness, I'm interested in Personal Coaching (gym or home) and Diet Counselling. Please share availability.",
  },
  {
    id: 'mobility',
    label: 'Mobility & Group Classes',
    programs: ['Yoga', 'Flexibility Training', 'Zumba', 'Dance Fitness'],
    summary:
      'Improve posture, joint range of motion, and rhythm-led conditioning. Ask our team for current class schedules.',
    whatsapp:
      "Hi Classic Fitness, I'm interested in Yoga, Flexibility, Zumba, or Dance Fitness. Could you share current schedules?",
  },
] as const;

export function GoalFinder() {
  const [selectedId, setSelectedId] = useState<string>('strength');
  const reduced = useReducedMotion();
  const active = GOALS.find((g) => g.id === selectedId) ?? GOALS[0];

  return (
    <div style={{ borderTop: '1px solid var(--line-dark)', paddingTop: '36px' }}>
      <div className="program-filter-bar" role="tablist" aria-label="Select your fitness goal">
        {GOALS.map((goal) => {
          const isSelected = goal.id === selectedId;
          return (
            <button
              key={goal.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              className={`mech-pill ${isSelected ? 'is-active' : ''}`}
              onClick={() => setSelectedId(goal.id)}
            >
              {goal.label}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={active.id}
          initial={reduced ? false : { opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? undefined : { opacity: 0, y: -6 }}
          transition={{ duration: reduced ? 0 : 0.2, ease: EASE_OUT }}
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '32px',
            alignItems: 'center',
            paddingTop: '12px',
          }}
        >
          <div>
            <h3
              style={{
                fontFamily: 'var(--display)',
                fontSize: 'clamp(24px, 2.6vw, 34px)',
                lineHeight: 'var(--lh-subheading)',
                textTransform: 'uppercase',
                margin: '0 0 12px',
                color: 'var(--ink-light)',
              }}
            >
              {active.label}
            </h3>
            <p style={{ color: 'var(--ink-light-muted)', margin: 0, maxWidth: '52ch' }}>
              {active.summary}
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '18px', alignItems: 'flex-start' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {active.programs.map((prog) => (
                <span
                  key={prog}
                  style={{
                    padding: '6px 12px',
                    border: '1px solid var(--line-dark)',
                    fontSize: '12px',
                    fontWeight: 600,
                    color: 'var(--ink-light)',
                  }}
                >
                  {prog}
                </span>
              ))}
            </div>
            <a
              className="btn btn-accent"
              href={generateWhatsAppLink(active.whatsapp)}
              target="_blank"
              rel="noreferrer"
              onClick={() =>
                trackEvent('whatsapp_click', { location: 'goal_finder', goal: active.label })
              }
            >
              <span>Enquire for {active.label}</span>
              <ArrowUpRight size={16} />
            </a>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
