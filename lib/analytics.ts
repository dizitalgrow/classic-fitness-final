export type AnalyticsEventName =
  | 'whatsapp_click'
  | 'phone_click'
  | 'membership_select'
  | 'membership_enquiry'
  | 'program_enquiry'
  | 'contact_form_submit'
  | 'directions_click';

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Dispatches configurable analytics events if window.gtag or window.dataLayer is installed.
 * Does not invent a GA4 measurement ID or GTM container ID.
 */
export function trackEvent(
  event: AnalyticsEventName,
  params: Record<string, string | number | boolean> = {}
) {
  if (typeof window === 'undefined') return;
  if (typeof window.gtag === 'function') {
    window.gtag('event', event, params);
    return;
  }
  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push({ event, ...params });
  }
}
