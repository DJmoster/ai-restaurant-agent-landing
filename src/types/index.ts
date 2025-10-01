export interface Restaurant {
  id: string;
  name: string;
  city: string;
  cuisine: string;
  avgBill: number;
  logoUrl?: string;
  heroImageUrl?: string;
}

export interface MenuItem {
  id: string;
  restaurantId: string;
  nameUa: string;
  nameEn: string;
  price: number;
  allergens: string[];
  descriptionUa: string;
  descriptionEn: string;
  tags: string[];
  spicy?: boolean;
  vegan?: boolean;
  glutenFree?: boolean;
}

export interface PricingTier {
  id: string;
  nameUa: string;
  nameEn: string;
  priceMonthly: number;
  priceYearly: number;
  features: {
    textUa: string;
    textEn: string;
    included: boolean;
  }[];
  highlighted?: boolean;
}

export interface MetricData {
  id: string;
  labelUa: string;
  labelEn: string;
  value: number;
  suffix?: string;
}

export interface FAQItem {
  id: string;
  questionUa: string;
  questionEn: string;
  answerUa: string;
  answerEn: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export type Language = 'ua' | 'en';
