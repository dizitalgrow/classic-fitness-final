import Link from 'next/link';
import { ArrowRight, ArrowUpRight, MapPin, Phone } from 'lucide-react';
import { HomeHero } from '@/components/home-hero';
import { SplitText, KineticOutlineStatement } from '@/components/motion/SplitText';
import { DrawLine, StaggerReveal } from '@/components/motion/InteractiveControls';
import { LiveFloorDashboard, ProgressVisualization } from '@/components/animated/FitnessDataSystems';
import { LocationVectorMap } from '@/components/animated/GeometrySystems';
import { GoalFinder } from '@/components/goal-finder';
import { ProgramIndex } from '@/components/program-index';
import { PlanGrid } from '@/components/plan-grid';
import { ReviewSlider } from '@/components/review-slider';
import { ScheduleSection } from '@/components/schedule-section';
import { FinalCTA } from '@/components/sections';
import { TrackedLink } from '@/components/tracked-link';
import { BUSINESS } from '@/lib/constants';
import { generateWhatsAppLink } from '@/lib/whatsapp';

export default function Home() {
  return (
    <>
      {/* Section 01: Hero — The Training Machine */}
      <HomeHero />

      {/* Section 02: Discipline — Kinetic Typography */}
      <section id="mindset" className="section-pad surface-light">
        <span className="floor-mark">DISCIPLINE</span>
        <KineticOutlineStatement
          lines={['YOUR LIMITS ARE', 'MEANT TO BE', 'CHALLENGED.']}
          outlineWord="CHALLENGED."
          watermark="DISCIPLINE"
        />
        <DrawLine delay={0.15} />
      </section>

      {/* Section 03: Live Fitness Floor (Simulated Illustrative Interface) */}
      <section className="section-pad surface-dark">
        <div className="section-header-row">
          <div>
            <span className="floor-mark">LIVE TRAINING FLOOR SIMULATION</span>
            <SplitText
              as="h2"
              lines={['TRAIN WITH', 'INTENTION.']}
              accentLineIndex={1}
              className="section-headline"
            />
          </div>
          <p className="section-sub">
            Select a training station, start the interval timer, and log repetitions. All values
            shown are illustrative.
          </p>
        </div>

        <LiveFloorDashboard />
      </section>

      {/* Section 04: Interactive Training Explorer */}
      <section className="section-pad surface-light">
        <div className="section-header-row">
          <div>
            <span className="floor-mark">INTERACTIVE TRAINING EXPLORER</span>
            <SplitText
              as="h2"
              lines={['FIND YOUR', 'STRENGTH.']}
              className="section-headline"
            />
          </div>
          <p className="section-sub">
            Filter by goal or select any of the 15 disciplines to inspect its interactive visual
            and enquire directly on WhatsApp.
          </p>
        </div>

        <ProgramIndex />

        <div style={{ marginTop: '40px' }}>
          <Link className="btn btn-outline-light" href="/programs">
            <span>Open Full Fitness Laboratory</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* Section 05: Visitor Goal Matcher */}
      <section className="section-pad surface-dark">
        <div className="section-header-row">
          <div>
            <span className="floor-mark">START WITH YOUR GOAL</span>
            <SplitText
              as="h2"
              lines={['NOT SURE WHERE', 'TO BEGIN?']}
              accentLineIndex={1}
              className="section-headline"
            />
          </div>
          <p className="section-sub">
            Choose what you are training for to see matching Classic Fitness programs and enquire
            in one tap.
          </p>
        </div>

        <GoalFinder />
      </section>

      {/* Section 06: Membership Ledger */}
      <section className="section-pad surface-subtle">
        <div className="section-header-row">
          <div>
            <span className="floor-mark">MEMBERSHIP LEDGER</span>
            <SplitText
              as="h2"
              lines={['INVEST IN', 'YOURSELF.']}
              className="section-headline"
            />
          </div>
          <Link className="btn btn-dark" href="/memberships">
            <span>Interactive Selector & FAQs</span>
            <ArrowRight size={16} />
          </Link>
        </div>

        <PlanGrid />

        <p className="pricing-footnote">
          Prices shown as supplied by Classic Fitness. Confirm inclusions and personal training
          options directly with the team on WhatsApp.
        </p>
      </section>

      {/* Section 07: Progress Is Built Daily */}
      <section className="section-pad surface-dark">
        <div className="story-grid">
          <div>
            <span className="floor-mark">ILLUSTRATIVE PROGRESSION</span>
            <SplitText
              as="h2"
              lines={['PROGRESS IS', 'BUILT DAILY.']}
              accentLineIndex={1}
              className="section-headline"
            />
            <StaggerReveal delay={0.1}>
              <p className="section-sub" style={{ marginTop: '18px', marginBottom: '28px' }}>
                Strength and endurance compound through consistent sessions—whether you train solo,
                with a partner on our three-month pair plan, or with one-on-one coaching.
              </p>
              <TrackedLink
                className="btn btn-accent"
                event="whatsapp_click"
                eventParams={{ location: 'progress_section' }}
                href={generateWhatsAppLink(
                  "Hi Classic Fitness, I'd like to visit the gym and get started."
                )}
                target="_blank"
                rel="noreferrer"
              >
                <span>Message the Team</span>
                <ArrowUpRight size={16} />
              </TrackedLink>
            </StaggerReveal>
          </div>

          <ProgressVisualization />
        </div>
      </section>

      {/* Section 08: Reviews */}
      <section className="section-pad surface-light">
        <ReviewSlider />
      </section>

      {/* Section 09: Opening Hours */}
      <section className="section-pad surface-subtle">
        <ScheduleSection />
      </section>

      {/* Section 10: Location */}
      <section className="section-pad surface-light">
        <div className="visit-grid">
          <div>
            <span className="floor-mark">FIND YOUR TRAINING GROUND</span>
            <SplitText
              as="h2"
              lines={['HSR LAYOUT,', 'BENGALURU.']}
              className="section-headline"
            />
            <StaggerReveal delay={0.08}>
              <div className="address-block">
                <MapPin size={20} />
                <div>
                  <strong>Classic Fitness</strong>
                  <p>{BUSINESS.address}</p>
                </div>
              </div>
              <p style={{ fontSize: '13px', color: 'var(--ink-dark-muted)', maxWidth: '48ch' }}>
                Alternate supplied Maps address: {BUSINESS.alternateAddress} Confirm the exact pin
                with our team before travelling.
              </p>
              <div className="visit-phone-row tabular">
                <TrackedLink
                  className="visit-phone-link"
                  event="phone_click"
                  eventParams={{ phone: BUSINESS.phonePrimary, location: 'home_visit' }}
                  href={`tel:${BUSINESS.phonePrimary}`}
                >
                  <Phone size={15} />
                  <span>+91 {BUSINESS.phonePrimary}</span>
                </TrackedLink>
                <TrackedLink
                  className="visit-phone-link"
                  event="phone_click"
                  eventParams={{ phone: BUSINESS.phoneSecondary, location: 'home_visit' }}
                  href={`tel:${BUSINESS.phoneSecondary}`}
                >
                  <Phone size={15} />
                  <span>+91 {BUSINESS.phoneSecondary}</span>
                </TrackedLink>
              </div>
              <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                <TrackedLink
                  className="btn btn-dark"
                  event="directions_click"
                  eventParams={{ location: 'home_visit' }}
                  href="https://www.google.com/maps/search/?api=1&query=Classic+Fitness+HSR+Layout+Bengaluru"
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>Open Google Maps</span>
                  <ArrowUpRight size={16} />
                </TrackedLink>
                <Link href="/contact" className="btn btn-outline-light">
                  <span>Contact & Enquiry</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            </StaggerReveal>
          </div>

          <LocationVectorMap />
        </div>
      </section>

      {/* Section 11: Final CTA */}
      <FinalCTA />
    </>
  );
}
