import type { Metadata } from 'next';
import { SplitText } from '@/components/motion/SplitText';
import { AnimatedCounter, DrawLine, StaggerReveal } from '@/components/motion/InteractiveControls';
import {
  AnimatedDumbbell,
  KettlebellSwing,
} from '@/components/animated/MechanicalSystems';
import {
  GymFloorSchematic,
  ProgressVisualization,
} from '@/components/animated/FitnessDataSystems';
import { YogaBreathing } from '@/components/animated/BodyMovementSystems';
import { FinalCTA, SubpageHero } from '@/components/sections';

export const metadata: Metadata = {
  title: 'About Classic Fitness',
  description:
    'Built on consistency. Meet Classic Fitness in HSR Layout, Bengaluru — strength, cardio, personal training, and group fitness.',
};

const PHILOSOPHY_CONCEPTS = [
  { name: 'Strength', visual: <AnimatedDumbbell /> },
  { name: 'Discipline', visual: <KettlebellSwing /> },
  { name: 'Consistency', visual: <ProgressVisualization /> },
  { name: 'Progress', visual: <YogaBreathing /> },
];

const PROCESS_STEPS = [
  { step: '01', title: 'START', text: 'Step onto the floor or message us on WhatsApp to choose your membership.' },
  { step: '02', title: 'TRAIN', text: 'Pick strength, cardio, combat, mobility, or one-on-one coaching.' },
  { step: '03', title: 'BUILD CONSISTENCY', text: 'Show up across morning or evening weekday sessions and Sunday hours.' },
  { step: '04', title: 'KEEP PROGRESSING', text: 'Add load, stamina, and control one ordinary visit at a time.' },
];

export default function AboutPage() {
  return (
    <>
      {/* 01: Brand Identity */}
      <SubpageHero
        kicker="ABOUT CLASSIC FITNESS"
        lines={['BUILT ON', 'CONSISTENCY.']}
        accentLineIndex={1}
        lead="Strength is built in repeated, ordinary visits—not overnight promises. Classic Fitness is a neighborhood training floor in HSR Layout, Bengaluru."
      />

      {/* 02: Training Philosophy (4 Interactive Concepts) */}
      <section className="section-pad surface-light">
        <span className="floor-mark">TRAINING PHILOSOPHY</span>
        <SplitText
          as="h2"
          lines={['FOUR PILLARS', 'IN MOTION.']}
          className="section-headline"
        />
        <div className="lab-grid-2" style={{ marginTop: '34px' }}>
          {PHILOSOPHY_CONCEPTS.map((item) => (
            <div
              key={item.name}
              className="surface-dark"
              style={{ padding: '24px', border: '1px solid var(--line-dark)' }}
            >
              <span className="floor-mark">{item.name}</span>
              {item.visual}
            </div>
          ))}
        </div>
      </section>

      {/* 03: Illustrative Training Floor Visualization */}
      <section className="section-pad surface-dark">
        <div className="story-grid">
          <div>
            <span className="floor-mark">ILLUSTRATIVE ZONE MAP</span>
            <SplitText
              as="h2"
              lines={['TRAINING', 'ENVIRONMENT.']}
              accentLineIndex={1}
              className="section-headline"
            />
            <p className="section-sub" style={{ marginTop: '18px' }}>
              Select any zone on the schematic to explore how strength, cardio, personal training,
              and flexibility connect. This diagram is illustrative, not an architectural floor plan.
            </p>
          </div>
          <GymFloorSchematic />
        </div>
      </section>

      {/* 04: Training Process */}
      <section className="section-pad surface-subtle">
        <span className="floor-mark">THE TRAINING PROCESS</span>
        <SplitText
          as="h2"
          lines={['HOW PROGRESS', 'COMPOUNDS.']}
          className="section-headline"
        />
        <div className="lab-grid-2" style={{ marginTop: '36px' }}>
          {PROCESS_STEPS.map((item, idx) => (
            <StaggerReveal key={item.step} delay={idx * 0.06}>
              <div
                style={{
                  background: 'var(--surface-elevated)',
                  padding: '28px',
                  border: '1px solid var(--line-light)',
                  borderTop: '2px solid var(--ink-dark)',
                  height: '100%',
                }}
              >
                <span
                  className="tabular"
                  style={{
                    fontFamily: 'var(--display)',
                    fontSize: '40px',
                    fontWeight: 800,
                    lineHeight: 'var(--lh-display)',
                    color: 'var(--ink-dark)',
                    display: 'inline-block',
                    marginBottom: '10px',
                  }}
                >
                  <AnimatedCounter to={idx + 1} prefix="0" />
                </span>
                <DrawLine delay={0.08} />
                <h3
                  style={{
                    fontFamily: 'var(--display)',
                    fontSize: '28px',
                    lineHeight: 'var(--lh-subheading)',
                    margin: '16px 0 10px',
                    color: 'var(--ink-dark)',
                  }}
                >
                  {item.title}
                </h3>
                <p
                  style={{
                    margin: 0,
                    fontSize: '14px',
                    lineHeight: 'var(--lh-small)',
                    color: 'var(--ink-dark-muted)',
                  }}
                >
                  {item.text}
                </p>
              </div>
            </StaggerReveal>
          ))}
        </div>
      </section>

      {/* 05 & 06: Final CTA */}
      <FinalCTA
        lines={['YOUR JOURNEY', 'STARTS HERE.']}
        text="Message Classic Fitness on WhatsApp to ask about programs, timings, or memberships."
      />
    </>
  );
}
