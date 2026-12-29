/**
 * Professional Google Tag Manager & GA4 DataLayer Utility
 * Single Source of Truth for tracking across vietstrix.com
 */

export const ANALYTICS_HOST = 'www.vietstrix.com';
export const GTM_ID = 'GTM-W9HJ7NXD';
export const GA4_ID = 'G-QLE41CQ8TP';

export type LeadMethod = 'contact_form' | 'ai_agent_contact_form' | 'ai_agent_form' | 'custom_website_design_form';

export interface BadgeClickParams {
  badge_name: 'clutch' | 'goodfirms' | string;
  destination_url?: string;
  [key: string]: unknown;
}

export interface CtaClickParams {
  cta_name: string;
  cta_location: string;
  [key: string]: unknown;
}

/**
 * Safely push an event to window.dataLayer
 */
export const pushToDataLayer = (data: Record<string, unknown>) => {
  if (typeof window === 'undefined' || window.location.hostname !== ANALYTICS_HOST) return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push(data);
};

/**
 * Update Google Consent Mode v2 status
 */
export const updateGoogleConsent = (status: 'granted' | 'denied') => {
  if (typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  function gtag(..._args: unknown[]) {
    window.dataLayer?.push(arguments);
  }
  gtag('consent', 'update', {
    analytics_storage: status,
    ad_storage: status,
    ad_user_data: status,
    ad_personalization: status,
  });
};

/**
 * Track lead generation event (GA4 Standard Event: generate_lead)
 */
export const trackGenerateLead = (method: LeadMethod) => {
  if (typeof window === 'undefined' || window.location.hostname !== ANALYTICS_HOST) return;
  try {
    window.gtag?.('event', 'generate_lead', {
      send_to: GA4_ID,
      method,
      lead_type: method.endsWith('contact_form') ? 'contact' : 'quote',
      form_language: window.location.pathname.startsWith('/vi/') ? 'vi' : 'en',
    });
  } catch {
    // A blocked tag must not turn a saved contact into a failed submission.
  }
};

/**
 * Track badge clicks in footer (Clutch, GoodFirms)
 */
export const trackBadgeClick = (params: BadgeClickParams) => {
  pushToDataLayer({
    event: 'badge_click',
    event_category: 'Trust_Badge',
    event_label: params.badge_name,
    ...params,
  });
};

/**
 * Track CTA button clicks
 */
export const trackCtaClick = (params: CtaClickParams) => {
  pushToDataLayer({
    event: 'cta_click',
    event_category: 'CTA',
    event_label: params.cta_name,
    ...params,
  });
};
