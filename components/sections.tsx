import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Clock3 } from 'lucide-react';
import { BUSINESS } from '@/lib/constants';
import { generateWhatsAppLink } from '@/lib/whatsapp';
import { SplitText } from '@/components/motion/SplitText';
import { DrawLine, MagneticButton, StaggerReveal } from '@/components/motion/InteractiveControls';
import { AnimatedBarbell } from '@/components/animated/MechanicalSystems';

export function SubpageHero({
  kicker,
  lines,
  accentLineIndex,
  lead,
}: {
  kicker: string;
  lines: string[];
  accentLineIndex?: number;
  lead: string;
}) {
  return (
    <section className="subpage-hero">
      <svg
        viewBox="0 0 1200 420"
        preserveAspectRatio="none"
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          opacity: 0.14,
          pointerEvents: 'none',
        }}
      >
        {[80, 160, 240, 320].map((y) => (
          <line key={y} x1="0" y1={y} x2="1200" y2={y} stroke="#A6ADA3" strokeWidth="1" />
        ))}
      </svg>

      <div className="subpage-hero-inner">
        <span className="floor-mark">{kicker}</span>
        <SplitText
          as="h1"
          lines={lines}
          accentLineIndex={accentLineIndex}
          className="subpage-hero-title"
          trigger="mount"
          baseDelay={0.05}
        />
        <p className="subpage-hero-lead">{lead}</p>
      </div>
    </section>
  );
}

export function HoursBlock() {
  return (
    <div>
      <div className="hours-table">
        {BUSINESS.hours.map((row) => (
          <div key={row.day} className="hours-row tabular">
            <span>{row.day}</span>
            <b>{row.time}</b>
          </div>
        ))}
      </div>
      <p className="hours-note">
        <Clock3 size={15} />
        <span>Weekday training runs in morning and evening sessions. Enquire for Saturday hours.</span>
      </p>
    </div>
  );
}

export function FinalCTA({
  kicker = 'CLASSIC FITNESS · HSR LAYOUT',
  lines = ['THE STRONGER VERSION', 'OF YOU STARTS HERE.'],
  accentLineIndex = 1,
  text = 'Talk to our team on WhatsApp or visit us in HSR Layout, Bengaluru to choose your membership and begin.',
  primaryLabel = 'JOIN CLASSIC FITNESS',
  whatsappMessage = "Hi Classic Fitness, I'd like to join Classic Fitness. Please share the next steps.",
}: {
  kicker?: string;
  lines?: string[];
  accentLineIndex?: number;
  text?: string;
  primaryLabel?: string;
  whatsappMessage?: string;
}) {
  return (
    <section className="section-pad surface-dark" style={{ borderTop: '1px solid var(--line-dark)' }}>
      <div className="story-grid">
        <div>
          <span className="floor-mark">{kicker}</span>
          <DrawLine delay={0.05} />
          <div style={{ marginTop: '22px' }}>
            <SplitText
              as="h2"
              lines={lines}
              accentLineIndex={accentLineIndex}
              className="final-cta-headline"
              trigger="view"
            />
          </div>
          <StaggerReveal delay={0.1}>
            <p style={{ color: 'var(--ink-light-muted)', maxWidth: '48ch', margin: '16px 0 28px' }}>
              {text}
            </p>
            <div className="final-cta-actions">
              <MagneticButton>
                <a
                  className="btn btn-accent"
                  href={generateWhatsAppLink(whatsappMessage)}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>{primaryLabel}</span>
                  <ArrowUpRight size={16} />
                </a>
              </MagneticButton>
              <Link className="btn btn-ghost-dark" href="/contact">
                <span>Contact & Directions</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </StaggerReveal>
        </div>

        <AnimatedBarbell compact showControls={false} />
      </div>
    </section>
  );
}
