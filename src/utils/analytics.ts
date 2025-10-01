declare global {
  interface Window {
    dataLayer?: any[];
  }
}

export const analytics = {
  trackEvent: (eventName: string, eventData?: Record<string, any>) => {
    if (typeof window !== 'undefined') {
      if (window.dataLayer) {
        window.dataLayer.push({
          event: eventName,
          ...eventData,
        });
      } else {
        console.log('Analytics Event:', eventName, eventData);
      }
    }
  },

  ctaDemoOpened: (location?: string) => {
    analytics.trackEvent('cta_demo_opened', { location });
  },

  ctaSignupStarted: (tier?: string) => {
    analytics.trackEvent('cta_signup_started', { tier });
  },

  ctaPricingContact: () => {
    analytics.trackEvent('cta_pricing_contact');
  },

  demoChatOpened: (mode?: string) => {
    analytics.trackEvent('demo_chat_opened', { mode });
  },

  demoChatMessageSent: (mode?: string) => {
    analytics.trackEvent('demo_chat_message_sent', { mode });
  },

  demoChatModeSwitched: (newMode: string) => {
    analytics.trackEvent('demo_chat_mode_switched', { mode: newMode });
  },

  pricingTierSelected: (tier: string) => {
    analytics.trackEvent('pricing_tier_selected', { tier });
  },

  leadFormSubmitted: (data: Record<string, any>) => {
    analytics.trackEvent('lead_form_submitted', data);
  },

  faqOpened: (question: string) => {
    analytics.trackEvent('faq_opened', { question });
  },

  languageChanged: (newLanguage: string) => {
    analytics.trackEvent('language_changed', { language: newLanguage });
  },
};
