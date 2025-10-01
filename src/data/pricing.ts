import type { PricingTier } from '../types';

export const pricingTiers: PricingTier[] = [
  {
    id: 'start',
    nameUa: 'Старт',
    nameEn: 'Start',
    priceMonthly: 0,
    priceYearly: 0,
    features: [
      {
        textUa: 'До 1 000 сканувань/міс',
        textEn: 'Up to 1,000 scans/mo',
        included: true,
      },
      {
        textUa: 'Базове меню',
        textEn: 'Basic menu',
        included: true,
      },
      {
        textUa: 'AI-демо 30 відповідей/міс',
        textEn: 'AI demo 30 responses/mo',
        included: true,
      },
      {
        textUa: 'Фільтри алергенів',
        textEn: 'Allergen filters',
        included: false,
      },
      {
        textUa: 'Персональні рекомендації',
        textEn: 'Personal recommendations',
        included: false,
      },
      {
        textUa: 'Інтеграції з POS',
        textEn: 'POS integrations',
        included: false,
      },
      {
        textUa: 'Аналітика',
        textEn: 'Analytics',
        included: false,
      },
    ],
  },
  {
    id: 'pro',
    nameUa: 'Профі',
    nameEn: 'Pro',
    priceMonthly: 1999,
    priceYearly: 1699,
    highlighted: true,
    features: [
      {
        textUa: 'Безлімітні скани',
        textEn: 'Unlimited scans',
        included: true,
      },
      {
        textUa: 'Повний AI-агент',
        textEn: 'Full AI agent',
        included: true,
      },
      {
        textUa: 'Фільтри алергенів',
        textEn: 'Allergen filters',
        included: true,
      },
      {
        textUa: 'Бюджетні підказки',
        textEn: 'Budget suggestions',
        included: true,
      },
      {
        textUa: 'Персональні рекомендації',
        textEn: 'Personal recommendations',
        included: true,
      },
      {
        textUa: 'Базова підтримка',
        textEn: 'Basic support',
        included: true,
      },
      {
        textUa: 'Інтеграції з POS',
        textEn: 'POS integrations',
        included: false,
      },
      {
        textUa: 'Аналітика',
        textEn: 'Analytics',
        included: false,
      },
    ],
  },
  {
    id: 'business',
    nameUa: 'Бізнес',
    nameEn: 'Business',
    priceMonthly: 4999,
    priceYearly: 4249,
    features: [
      {
        textUa: 'Багато-філіальний облік',
        textEn: 'Multi-location management',
        included: true,
      },
      {
        textUa: 'Повний AI-агент',
        textEn: 'Full AI agent',
        included: true,
      },
      {
        textUa: 'Всі функції з Профі',
        textEn: 'All Pro features',
        included: true,
      },
      {
        textUa: 'Інтеграції з POS',
        textEn: 'POS integrations',
        included: true,
      },
      {
        textUa: 'Аналітика та звіти',
        textEn: 'Analytics & reports',
        included: true,
      },
      {
        textUa: 'Пріоритетна підтримка',
        textEn: 'Priority support',
        included: true,
      },
      {
        textUa: 'Спеціальні інтеграції',
        textEn: 'Custom integrations',
        included: true,
      },
      {
        textUa: 'Виділений менеджер',
        textEn: 'Dedicated account manager',
        included: true,
      },
    ],
  },
];
