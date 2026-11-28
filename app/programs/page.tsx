import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import { SplitText } from '@/components/motion/SplitText';
import {
  AnimatedBarbell,
  AnimatedDumbbell,
  BoxingBagSimulation,
  JumpRopeSimulation,
  KettlebellSwing,
  StationaryCycle,
  TreadmillSimulation,
  WeightStackMachine,
} from '@/components/animated/MechanicalSystems';
import {
  PushupDemo,
  SquatDemo,
  YogaBreathing,
  ZumbaRhythm,
} from '@/components/animated/BodyMovementSystems';
import {
  LiveFloorDashboard,
  TrainingIntervalTimer,
} from '@/components/animated/FitnessDataSystems';
import { ProgramIndex } from '@/components/program-index';
import { ProgramsCatalog } from '@/components/programs-catalog';
import { FinalCTA, SubpageHero } from '@/components/sections';
import { generateWhatsAppLink } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'Programs & Training Laboratory',
  description:
    'Interactive training laboratory for Strength Training, Cardio, Bodybuilding, Weight Loss, Muscle Gain, Personal Training, Yoga, Zumba, Kickboxing, Flexibility, Diet Counselling and CrossFit-friendly Training.',
};

export default function ProgramsPage() {
  return (
    <>
      {/* 01: Programs Hero */}
      <SubpageHero
        kicker="INTERACTIVE FITNESS PLAYGROUND"
        lines={['FIND YOUR', 'TRAINING.']}
        accentLineIndex={1}
        lead="Every discipline at Classic Fitness has its own interactive mechanical, data, or movement system. Experiment below."
      />

      {/* 02: Interactive Training Explorer */}
      <section className="section-pad surface-light">
        <span className="floor-mark">15-PROGRAM EXPLORER</span>
        <ProgramIndex />
      </section>

      {/* 03: Strength Laboratory */}
      <section className="section-pad surface-dark">
        <span className="floor-mark">STRENGTH LABORATORY</span>
        <SplitText
          as="h2"
          lines={['MECHANICAL', 'FORCE.']}
          accentLineIndex={1}
          className="section-headline"
        />
        <div className="lab-grid-2" style={{ marginTop: '30px' }}>
          <AnimatedBarbell compact />
          <WeightStackMachine />
          <AnimatedDumbbell />
          <KettlebellSwing />
        </div>
      </section>

      {/* 04: Cardio Laboratory */}
      <section className="section-pad surface-subtle">
        <span className="floor-mark">CARDIO LABORATORY (ILLUSTRATIVE)</span>
        <SplitText
          as="h2"
          lines={['ENGINE &', 'ENDURANCE.']}
          className="section-headline"
        />
        <div className="lab-grid-2" style={{ marginTop: '30px' }}>
          <TreadmillSimulation />
          <StationaryCycle />
          <JumpRopeSimulation />
          <TrainingIntervalTimer />
        </div>
      </section>

      {/* 05: Movement Laboratory */}
      <section className="section-pad surface-dark">
        <span className="floor-mark">MOVEMENT LABORATORY (ILLUSTRATIVE)</span>
        <SplitText
          as="h2"
          lines={['CONTROL &', 'MOBILITY.']}
          accentLineIndex={1}
          className="section-headline"
        />
        <div className="lab-grid-3" style={{ marginTop: '30px' }}>
          <SquatDemo />
          <PushupDemo />
          <YogaBreathing />
        </div>
      </section>

      {/* 06: Group Fitness */}
      <section className="section-pad surface-light">
        <span className="floor-mark">GROUP FITNESS · ZUMBA & KICKBOXING</span>
        <SplitText
          as="h2"
          lines={['RHYTHM &', 'IMPACT.']}
          className="section-headline"
        />
        <div className="lab-grid-2" style={{ marginTop: '30px' }}>
          <ZumbaRhythm />
          <BoxingBagSimulation />
        </div>
      </section>

      {/* 07: Personal Training Session Interface */}
      <section className="section-pad surface-dark">
        <div className="section-header-row">
          <div>
            <span className="floor-mark">PERSONAL TRAINING (GYM OR HOME)</span>
            <SplitText
              as="h2"
              lines={['GUIDED', 'SESSIONS.']}
              accentLineIndex={1}
              className="section-headline"
            />
          </div>
          <a
            className="btn btn-accent"
            href={generateWhatsAppLink(
              "Hi Classic Fitness, I'd like to enquire about Personal Training (gym or home)."
            )}
            target="_blank"
            rel="noreferrer"
          >
            <span>Enquire About Personal Training</span>
            <ArrowUpRight size={16} />
          </a>
        </div>
        <LiveFloorDashboard />
      </section>

      {/* Filterable Directory */}
      <section className="section-pad surface-light">
        <span className="floor-mark">ALL 12 DISCIPLINES</span>
        <ProgramsCatalog />
      </section>

      {/* 08: Final CTA */}
      <FinalCTA
        lines={['FIND YOUR', 'NEXT CHALLENGE.']}
        primaryLabel="TALK TO OUR TEAM"
        text="Tell us what you are working toward and we will help you pick the right starting point."
      />
    </>
  );
}
