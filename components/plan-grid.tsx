'use client';

import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PLANS } from '@/lib/constants';
import { generateWhatsAppLink } from '@/lib/whatsapp';
import { trackEvent } from '@/lib/analytics';
import { DrawLine } from '@/components/motion/InteractiveControls';

export function PlanGrid() {
  const [selectedId, setSelectedId] = useState<string>('annual');

  return (
    <div className="pricing-grid">
      {PLANS.map((plan) => {
        const isSelected = selectedId === plan.id;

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
                }). Please share the details.`
              )}
              target="_blank"
              rel="noreferrer"
              onClick={(e) => {
                e.stopPropagation();
                trackEvent('membership_enquiry', { plan: plan.name, price: plan.price });
                trackEvent('whatsapp_click', { location: 'plan_card', plan: plan.name });
              }}
            >
              <span>Enquire on WhatsApp</span>
              <ArrowUpRight size={16} />
            </a>
          </article>
        );
      })}
    </div>
  );
}
