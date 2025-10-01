import { useEffect } from 'react';
import { useLanguage } from '../contexts/LanguageContext';

export function SEO() {
  const { language } = useLanguage();

  useEffect(() => {
    const organizationData = {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: 'Штучний Офіціант',
      alternateName: 'AI Waiter',
      url: 'https://ai-waiter.com.ua',
      logo: 'https://ai-waiter.com.ua/logo.png',
      description:
        language === 'ua'
          ? 'QR-меню з розумним AI-помічником для ресторанів України'
          : 'QR menu with smart AI assistant for restaurants in Ukraine',
      contactPoint: {
        '@type': 'ContactPoint',
        contactType: 'Customer Service',
        availableLanguage: ['Ukrainian', 'English'],
      },
    };

    const productData = {
      '@context': 'https://schema.org',
      '@type': 'Product',
      name: 'Штучний Офіціант - AI Restaurant Assistant',
      description:
        language === 'ua'
          ? 'AI-агент для ресторанів: QR-меню, підказки, алергени, персональні рекомендації'
          : 'AI agent for restaurants: QR menu, suggestions, allergens, personal recommendations',
      offers: {
        '@type': 'AggregateOffer',
        priceCurrency: 'UAH',
        lowPrice: '0',
        highPrice: '4999',
        offerCount: '3',
      },
    };

    const script1 = document.createElement('script');
    script1.type = 'application/ld+json';
    script1.text = JSON.stringify(organizationData);
    script1.id = 'organization-structured-data';

    const script2 = document.createElement('script');
    script2.type = 'application/ld+json';
    script2.text = JSON.stringify(productData);
    script2.id = 'product-structured-data';

    const existingScript1 = document.getElementById('organization-structured-data');
    const existingScript2 = document.getElementById('product-structured-data');

    if (existingScript1) existingScript1.remove();
    if (existingScript2) existingScript2.remove();

    document.head.appendChild(script1);
    document.head.appendChild(script2);

    return () => {
      const s1 = document.getElementById('organization-structured-data');
      const s2 = document.getElementById('product-structured-data');
      if (s1) s1.remove();
      if (s2) s2.remove();
    };
  }, [language]);

  return null;
}
