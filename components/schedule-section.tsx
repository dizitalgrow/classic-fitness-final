'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { DrawLine, StaggerReveal } from '@/components/motion/InteractiveControls';
import { SplitText } from '@/components/motion/SplitText';
import { EASE_OUT } from '@/components/motion/tokens';

export function ScheduleSection() {
  const reduced = useReducedMotion();

  return (
    <div className="schedule-grid">
      <div className="schedule-clock-panel">
        <span className="floor-mark">EVERY REP HAS ITS TIME</span>
        <SplitText
          as="h2"
          lines={['OPENING', 'HOURS.']}
          accentLineIndex={1}
          className="section-headline"
        />

        {/* Animated SVG Clock Arc Graphic */}
        <svg
          width="88"
          height="88"
          viewBox="0 0 88 88"
          fill="none"
          aria-hidden="true"
        >
          <circle cx="44" cy="44" r="38" stroke="rgba(242,241,232,0.16)" strokeWidth="2" />
          <motion.circle
            cx="44"
            cy="44"
            r="38"
            stroke="#B8F34A"
            strokeWidth="2.5"
            strokeLinecap="square"
            strokeDasharray="239"
            initial={reduced ? false : { strokeDashoffset: 140 }}
            whileInView={{ strokeDashoffset: 60 }}
            viewport={{ once: true, amount: 'some' }}
            transition={reduced ? { duration: 0 } : { duration: 0.9, ease: EASE_OUT }}
          />
          <line x1="44" y1="44" x2="44" y2="20" stroke="#FFFFFF" strokeWidth="2.5" />
          <line x1="44" y1="44" x2="62" y2="44" stroke="#B8F34A" strokeWidth="2.5" />
        </svg>

        <p style={{ margin: 0, fontSize: '13px', color: 'var(--ink-light-muted)' }}>
          Weekday training runs in dedicated morning and evening sessions. Please enquire directly
          for Saturday timings.
        </p>
      </div>

      <div className="schedule-timeline">
        <StaggerReveal delay={0.04}>
          <div className="schedule-block">
            <div>
              <span className="floor-mark" style={{ marginBottom: '6px' }}>
                MONDAY – FRIDAY
              </span>
              <div className="schedule-block-day">Weekday Sessions</div>
            </div>
            <div className="schedule-block-sessions tabular">
              <span className="session-pill">5:45 AM – 10:30 AM</span>
              <span className="session-pill">5:00 PM – 10:00 PM</span>
            </div>
          </div>
        </StaggerReveal>

        <DrawLine delay={0.12} />

        <StaggerReveal delay={0.14}>
          <div className="schedule-block is-sunday">
            <div>
              <span className="floor-mark" style={{ marginBottom: '6px' }}>
                SUNDAY
              </span>
              <div className="schedule-block-day">Evening Session</div>
            </div>
            <div className="schedule-block-sessions tabular">
              <span className="session-pill">6:00 PM – 8:00 PM</span>
            </div>
          </div>
        </StaggerReveal>

        <DrawLine delay={0.22} />

        <StaggerReveal delay={0.24}>
          <div className="schedule-block">
            <div>
              <span className="floor-mark" style={{ marginBottom: '6px' }}>
                SATURDAY
              </span>
              <div className="schedule-block-day">Timings Not Listed</div>
            </div>
            <div className="schedule-block-sessions">
              <span className="session-pill">Enquire on WhatsApp</span>
            </div>
          </div>
        </StaggerReveal>
      </div>
    </div>
  );
}
