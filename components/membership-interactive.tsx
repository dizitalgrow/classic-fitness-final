'use client';

import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PLANS } from '@/lib/constants';
import { generateWhatsAppLink } from '@/lib/whatsapp';
import { trackEvent } from '@/lib/analytics';
import { DrawLine } from '@/components/motion/InteractiveControls';
import { DurationTimeline } from '@/components/animated/GeometrySystems';

export function InteractiveMembershipSelector() {
  const [selectedId, setSelectedId] = useState<string>('annual');
  const selected = PLANS.find((p) => p.id === selectedId) ?? PLANS[5];

  return (
    <div>
      <div className="pricing-grid">
        {PLANS.map((plan) => {
          const isSelected = plan.id === selectedId;
          return (
            <article
              key={plan.id}
              className={`plan-card ${plan.featured ? 'is-featured' : ''} ${
                isSelected ? 'is-selected' : ''
              }`}
              onClick={() => {
                setSelectedId(plan.id);
                trackEvent('membership_select', { plan: plan.name, price: plan.price });
              }}
              style={{ cursor: 'pointer' }}
            >
              {plan.featured && <span className="plan-badge">ANNUAL PLAN</span>}
              <span className="plan-detail">{plan.detail}</span>
              <h3 className="plan-name">{plan.name}</h3>
              <DrawLine />
              <div className="plan-price tabular" style={{ marginTop: '14px' }}>
                {plan.price}
                {plan.period && <small>{plan.period}</small>}
              </div>
              <p className="plan-note">{plan.note}</p>
              <a
                className={`btn btn-full ${
                  plan.featured ? 'btn-accent' : 'btn-outline-light'
                }`}
                href={generateWhatsAppLink(
                  `Hi Classic Fitness, I'm interested in the ${plan.name} (${plan.price}${
                    plan.period ?? ''
                  }). Please share details.`
                )}
                target="_blank"
                rel="noreferrer"
                onClick={(e) => e.stopPropagation()}
              >
                <span>Enquire on WhatsApp</span>
                <ArrowUpRight size={16} />
              </a>
            </article>
          );
        })}
      </div>

      <div style={{ marginTop: '28px', display: 'grid', gap: '16px' }}>
        <DurationTimeline selectedMonths={selected.months} />
        <div
          style={{
            padding: '22px 24px',
            background: 'var(--ink-dark)',
            color: 'var(--ink-light)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '16px',
            borderLeft: '4px solid var(--lime)',
          }}
        >
          <div>
            <span className="mech-tag">SELECTED MEMBERSHIP</span>
            <div style={{ fontFamily: 'var(--display)', fontSize: '32px', fontWeight: 800, textTransform: 'uppercase' }}>
              {selected.name} — {selected.price}
              {selected.period ?? ''}
            </div>
          </div>
          <a
            className="btn btn-accent"
            href={generateWhatsAppLink(
              `Hi Classic Fitness, I've selected the ${selected.name} (${selected.price}${
                selected.period ?? ''
              }) and would like to join.`
            )}
            target="_blank"
            rel="noreferrer"
            onClick={() => {
              trackEvent('membership_enquiry', { plan: selected.name, price: selected.price });
              trackEvent('whatsapp_click', { location: 'membership_summary', plan: selected.name });
            }}
          >
            <span>Join with {selected.name}</span>
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </div>
  );
}
