'use client';

import type { ReactNode } from 'react';
import { trackEvent, type AnalyticsEventName } from '@/lib/analytics';

export function TrackedLink({
  href,
  event,
  eventParams,
  className,
  target,
  rel,
  children,
}: {
  href: string;
  event: AnalyticsEventName;
  eventParams?: Record<string, string | number | boolean>;
  className?: string;
  target?: string;
  rel?: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className={className}
      target={target}
      rel={rel}
      onClick={() => trackEvent(event, eventParams)}
    >
      {children}
    </a>
  );
}
