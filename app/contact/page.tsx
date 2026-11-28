import type { Metadata } from 'next';
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { EnquiryForm } from '@/components/enquiry-form';
import { ScheduleSection } from '@/components/schedule-section';
import { FinalCTA, SubpageHero } from '@/components/sections';
import { SplitText } from '@/components/motion/SplitText';
import { StaggerReveal } from '@/components/motion/InteractiveControls';
import { LocationVectorMap } from '@/components/animated/GeometrySystems';
import { TrackedLink } from '@/components/tracked-link';
import { BUSINESS } from '@/lib/constants';
import { generateWhatsAppLink } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'Contact & Enquiries',
  description:
    'Contact Classic Fitness in HSR Layout, Bengaluru. Call +91 8660562988 / +91 6364578148, email gousingalagi@gmail.com, or send a WhatsApp enquiry.',
};

export default function ContactPage() {
  return (
    <>
      {/* 01: Contact Hero */}
      <SubpageHero
        kicker="GET IN TOUCH · HSR LAYOUT"
        lines={["LET'S GET", 'YOU STARTED.']}
        accentLineIndex={1}
        lead="Have a question about memberships, personal training, or timings? Call, WhatsApp, or prepare an enquiry below."
      />

      {/* 02 & 03: Contact Info + Enquiry Form */}
      <section className="section-pad surface-light">
        <div className="contact-grid">
          <div>
            <span className="floor-mark">DIRECT CHANNELS</span>
            <SplitText
              as="h2"
              lines={['REACH THE', 'TEAM.']}
              className="section-headline"
            />

            <div className="contact-method-list">
              <StaggerReveal delay={0.04}>
                <a className="contact-method-item tabular" href={`tel:${BUSINESS.phonePrimary}`}>
                  <Phone size={18} />
                  <span>
                    <small>Primary Phone</small>
                    +91 {BUSINESS.phonePrimary}
                  </span>
                </a>
              </StaggerReveal>

              <StaggerReveal delay={0.08}>
                <a className="contact-method-item tabular" href={`tel:${BUSINESS.phoneSecondary}`}>
                  <Phone size={18} />
                  <span>
                    <small>Secondary Phone</small>
                    +91 {BUSINESS.phoneSecondary}
                  </span>
                </a>
              </StaggerReveal>

              <StaggerReveal delay={0.12}>
                <a
                  className="contact-method-item"
                  href={generateWhatsAppLink('Hi Classic Fitness, I have a question.')}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle size={18} />
                  <span>
                    <small>WhatsApp</small>
                    +91 {BUSINESS.phonePrimary} (Chat directly)
                  </span>
                </a>
              </StaggerReveal>

              <StaggerReveal delay={0.16}>
                <a className="contact-method-item" href={`mailto:${BUSINESS.email}`}>
                  <Mail size={18} />
                  <span>
                    <small>Email</small>
                    {BUSINESS.email}
                  </span>
                </a>
              </StaggerReveal>
            </div>
          </div>

          <div className="form-panel">
            <span className="floor-mark">WHATSAPP ENQUIRY</span>
            <h2
              style={{
                fontFamily: 'var(--display)',
                fontSize: 'clamp(36px, 4vw, 52px)',
                lineHeight: 0.9,
                textTransform: 'uppercase',
                margin: 0,
              }}
            >
              TELL US WHAT YOU ARE WORKING TOWARD.
            </h2>
            <p style={{ color: 'var(--ink-dark-muted)', fontSize: '14px', marginTop: '12px' }}>
              Complete the form to open a structured message in WhatsApp.
            </p>
            <EnquiryForm />
          </div>
        </div>
      </section>

      {/* 04: Opening Hours */}
      <section className="section-pad surface-subtle">
        <ScheduleSection />
      </section>

      {/* 05: Location */}
      <section className="section-pad surface-light">
        <div className="visit-grid">
          <div>
            <span className="floor-mark">LOCATION & PIN</span>
            <SplitText
              as="h2"
              lines={['FIND US IN', 'HSR LAYOUT.']}
              className="section-headline"
            />
            <div className="address-block">
              <MapPin size={20} />
              <div>
                <strong>Owner-Provided Address</strong>
                <p>{BUSINESS.address}</p>
              </div>
            </div>
            <div className="address-notice">
              <strong>Location verification note:</strong> Supplied Maps data also lists{' '}
              <em>{BUSINESS.alternateAddress}</em> Confirm the exact pin on WhatsApp or Google Maps
              before travelling.
            </div>
            <div style={{ marginTop: '22px' }}>
              <TrackedLink
                className="btn btn-dark"
                event="directions_click"
                eventParams={{ location: 'contact_page' }}
                href="https://www.google.com/maps/search/?api=1&query=Classic+Fitness+HSR+Layout+Bengaluru"
                target="_blank"
                rel="noreferrer"
              >
                <span>Open Google Maps</span>
                <ArrowUpRight size={16} />
              </TrackedLink>
            </div>
          </div>

          <LocationVectorMap />
        </div>
      </section>

      {/* 06: Final CTA */}
      <FinalCTA
        lines={['SEE YOU ON THE', 'TRAINING FLOOR.']}
        primaryLabel="CHAT ON WHATSAPP"
      />
    </>
  );
}
