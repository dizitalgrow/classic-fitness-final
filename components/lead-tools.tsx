'use client';

import Link from 'next/link';
import { MessageCircle, Phone } from 'lucide-react';
import { BUSINESS } from '@/lib/constants';
import { generateWhatsAppLink } from '@/lib/whatsapp';
import { trackEvent } from '@/lib/analytics';

export function FloatingWhatsApp() {
  return (
    <a
      className="floating-wa"
      href={generateWhatsAppLink(
        "Hi Classic Fitness, I'm interested in joining your gym. Could you share membership details?"
      )}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Classic Fitness on WhatsApp"
      onClick={() => trackEvent('whatsapp_click', { location: 'floating_button' })}
    >
      <MessageCircle size={22} />
      <span className="floating-wa-label">WhatsApp Classic Fitness</span>
    </a>
  );
}

export function MobileCta() {
  return (
    <div className="mobile-cta-bar" role="region" aria-label="Quick actions">
      <a
        href={`tel:${BUSINESS.phonePrimary}`}
        onClick={() => trackEvent('phone_click', { location: 'mobile_bar' })}
      >
        <Phone size={15} />
        <span>Call</span>
      </a>
      <a
        href={generateWhatsAppLink("Hi Classic Fitness, I'd like to know more.")}
        target="_blank"
        rel="noreferrer"
        onClick={() => trackEvent('whatsapp_click', { location: 'mobile_bar' })}
      >
        <MessageCircle size={15} />
        <span>WhatsApp</span>
      </a>
      <Link href="/memberships">Join Now</Link>
    </div>
  );
}
