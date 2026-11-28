import type { Metadata } from 'next';
import { ArrowUpRight } from 'lucide-react';
import { SplitText } from '@/components/motion/SplitText';
import { PairConvergence } from '@/components/animated/GeometrySystems';
import { InteractiveMembershipSelector } from '@/components/membership-interactive';
import { FaqAccordion } from '@/components/faq-accordion';
import { FinalCTA, SubpageHero } from '@/components/sections';
import { PLANS } from '@/lib/constants';
import { generateWhatsAppLink } from '@/lib/whatsapp';

export const metadata: Metadata = {
  title: 'Memberships & Fees',
  description:
    'Classic Fitness membership fees in HSR Layout, Bengaluru: First month ₹1,300, second month onwards ₹1,000/month, 3 months ₹2,700, pair 3 months ₹4,999, 6 months ₹4,444, annual ₹6,999.',
};

const FAQS = [
  {
    q: 'What are the membership fees?',
    a: 'First month is ₹1,300, and second month onwards is ₹1,000/month. Multi-month options are 3 months at ₹2,700, 3-month pair membership at ₹4,999, 6 months at ₹4,444, and Annual membership at ₹6,999.',
  },
  {
    q: 'Do you offer personal training?',
    a: 'Yes. Personal training is available both at the gym and at home. Message us on WhatsApp to ask about trainer availability and details.',
  },
  {
    q: 'Can beginners join?',
    a: 'Yes. Whether you are stepping into a gym for the first time or returning after a break, our team can help you find a comfortable starting routine.',
  },
  {
    q: 'How does the pair membership work?',
    a: 'The 3-month pair membership is ₹4,999 for two people training together. Enquire on WhatsApp for registration details.',
  },
  {
    q: 'What are the gym timings?',
    a: 'Monday to Friday: 5:45 AM – 10:30 AM and 5:00 PM – 10:00 PM. Sunday: 6:00 PM – 8:00 PM. Please enquire with the team for Saturday timings.',
  },
  {
    q: 'How do I confirm plan inclusions?',
    a: 'Select any membership above to open a prefilled WhatsApp message, and our team will confirm all current details with you directly.',
  },
];

export default function MembershipsPage() {
  return (
    <>
      {/* 01: Membership Hero */}
      <SubpageHero
        kicker="MEMBERSHIPS & FEES"
        lines={['YOUR COMMITMENT.', 'YOUR PROGRESS.']}
        accentLineIndex={1}
        lead="Clear, straightforward pricing. Select any membership below to preview the duration scale and open a prefilled WhatsApp enquiry."
      />

      {/* 02 & 03 & 05: Interactive Pricing Ledger + Selector + Duration Scale */}
      <section className="section-pad surface-light">
        <InteractiveMembershipSelector />
        <p className="pricing-footnote">
          Prices shown as provided by Classic Fitness. Confirm exact inclusions and schedules with
          the team before joining.
        </p>
      </section>

      {/* 04: Pair Membership Dual Geometry */}
      <section className="section-pad surface-dark">
        <div className="pair-feature-grid">
          <div>
            <span className="floor-mark">PAIR MEMBERSHIP · ₹4,999</span>
            <SplitText
              as="h2"
              lines={['TRAIN BETTER', 'TOGETHER.']}
              accentLineIndex={1}
              className="section-headline"
            />
            <p className="section-sub" style={{ marginTop: '18px' }}>
              Three months for two people at ₹4,999. Bring a training partner, stay accountable, and
              build your routine side by side.
            </p>
            <a
              className="btn btn-accent"
              href={generateWhatsAppLink(
                'Hi Classic Fitness, we are interested in the Pair, three months membership (₹4,999). Please share details.'
              )}
              target="_blank"
              rel="noreferrer"
            >
              <span>Enquire Pair Membership</span>
              <ArrowUpRight size={16} />
            </a>
          </div>

          <PairConvergence />
        </div>
      </section>

      {/* Confirmed Comparison Table */}
      <section className="section-pad surface-light">
        <span className="floor-mark">CONFIRMED FEE OVERVIEW</span>
        <SplitText
          as="h2"
          lines={['COMPARE', 'MEMBERSHIPS.']}
          className="section-headline"
        />
        <div className="comparison-table-wrap" style={{ marginTop: '28px' }}>
          <table className="comparison-table">
            <thead>
              <tr>
                <th>Membership</th>
                <th>Fee</th>
                <th>Details</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {PLANS.map((plan) => (
                <tr key={plan.id}>
                  <td>
                    <strong>{plan.name}</strong>
                  </td>
                  <td className="tabular">
                    <strong>
                      {plan.price}
                      {plan.period ?? ''}
                    </strong>
                  </td>
                  <td style={{ color: 'var(--ink-dark-muted)' }}>{plan.note}</td>
                  <td>
                    <a
                      className="text-cta text-cta-dark"
                      href={generateWhatsAppLink(
                        `Hi Classic Fitness, I'm interested in the ${plan.name} (${plan.price}${
                          plan.period ?? ''
                        }). Please share details.`
                      )}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <span>WhatsApp</span>
                      <ArrowUpRight size={14} />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 06: FAQ */}
      <section className="section-pad surface-subtle">
        <div className="faq-grid">
          <div>
            <span className="floor-mark">COMMON QUESTIONS</span>
            <SplitText
              as="h2"
              lines={['YOUR QUESTIONS,', 'ANSWERED.']}
              className="section-headline"
            />
            <a
              className="text-cta text-cta-dark"
              href={generateWhatsAppLink('Hi Classic Fitness, I have a question about memberships.')}
              target="_blank"
              rel="noreferrer"
            >
              <span>Ask us on WhatsApp</span>
              <ArrowUpRight size={15} />
            </a>
          </div>

          <FaqAccordion items={FAQS} />
        </div>
      </section>

      {/* 07: Final CTA */}
      <FinalCTA
        lines={['MAKE THE', 'COMMITMENT.']}
        text="Ready to begin? Message Classic Fitness on WhatsApp and get started."
      />
    </>
  );
}
