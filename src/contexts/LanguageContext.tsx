import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import type { Language } from '../types';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

const translations: Record<string, Record<Language, string>> = {
  'nav.product': { ua: 'Продукт', en: 'Product' },
  'nav.restaurants': { ua: 'Ресторани', en: 'Restaurants' },
  'nav.examples': { ua: 'Приклади', en: 'Examples' },
  'nav.pricing': { ua: 'Ціни', en: 'Pricing' },
  'nav.faq': { ua: 'FAQ', en: 'FAQ' },
  'nav.demo': { ua: 'Спробувати демо', en: 'Try demo' },

  'hero.title': { ua: 'QR-меню, що говорить з гостями', en: 'QR menu that talks to guests' },
  'hero.subtitle': { ua: 'Скануйте QR → переглядайте меню, рахунок і замовлення. Хочете більше? Увімкніть AI-агента і запитайте все: що замовити, що без алергенів, історію ресторану або варіанти до 100 ₴.', en: 'Scan QR → view menu, bill and orders. Want more? Turn on AI agent and ask anything: what to order, allergen-free options, restaurant history or choices under 100 ₴.' },
  'hero.cta.primary': { ua: 'Спробувати демо', en: 'Try demo' },
  'hero.cta.secondary': { ua: 'Підключити ресторан', en: 'Connect restaurant' },
  'hero.badge.languages': { ua: 'Працює українською та англійською', en: 'Works in Ukrainian and English' },
  'hero.badge.secure': { ua: 'Безпечне зберігання даних', en: 'Secure data storage' },

  'metrics.restaurants': { ua: 'підключених закладів', en: 'connected restaurants' },
  'metrics.orders': { ua: 'оброблених замовлень', en: 'processed orders' },
  'metrics.satisfaction': { ua: 'гостей задоволені рекомендаціями', en: 'guests satisfied with recommendations' },
  'metrics.timeSaved': { ua: 'хв економії часу офіціанта на стіл', en: 'min saved per table' },

  'howItWorks.title': { ua: 'Як це працює', en: 'How it works' },
  'howItWorks.step1.title': { ua: 'Гість сканує QR', en: 'Guest scans QR' },
  'howItWorks.step1.description': { ua: 'Відкривається базове меню з позиціями, цінами, статусом рахунку', en: 'Opens basic menu with items, prices, bill status' },
  'howItWorks.step2.title': { ua: 'Кнопка "Запитати AI"', en: '"Ask AI" button' },
  'howItWorks.step2.description': { ua: "З'являється агент з підказками: що замовити, алергени, історія, бюджетні варіанти", en: 'Agent appears with suggestions: what to order, allergens, history, budget options' },
  'howItWorks.step3.title': { ua: 'Розумні підказки', en: 'Smart suggestions' },
  'howItWorks.step3.description': { ua: 'Фільтри за алергенами, персональні рекомендації, бюджетні підбори', en: 'Allergen filters, personal recommendations, budget picks' },

  'features.title': { ua: 'Можливості', en: 'Features' },
  'features.recommendations.title': { ua: 'Персональні рекомендації', en: 'Personal recommendations' },
  'features.recommendations.description': { ua: 'На основі історії замовлень за згодою гостя', en: 'Based on order history with guest consent' },
  'features.allergens.title': { ua: 'Алергени та дієти', en: 'Allergens & diets' },
  'features.allergens.description': { ua: 'Виключення інгредієнтів, позначки горіхи, глютен, лактоза', en: 'Ingredient exclusions, nuts, gluten, lactose labels' },
  'features.budget.title': { ua: 'Бюджетні підказки', en: 'Budget suggestions' },
  'features.budget.description': { ua: 'Що можна на X ₴ - динамічна ціна', en: 'What you can get for X ₴' },
  'features.explanations.title': { ua: 'Пояснення страв', en: 'Dish explanations' },
  'features.explanations.description': { ua: 'Інгредієнти, смак, гострота, поєднання напоїв', en: 'Ingredients, taste, spice level, drink pairings' },
  'features.history.title': { ua: 'Історія ресторану', en: 'Restaurant history' },
  'features.history.description': { ua: 'Короткі факти, шеф, локальні продукти', en: 'Quick facts, chef info, local products' },
  'features.billing.title': { ua: 'Рахунок і замовлення', en: 'Bill & orders' },
  'features.billing.description': { ua: 'Прозорий статус, позиції, чайові', en: 'Transparent status, items, tips' },
  'features.languages.title': { ua: 'Мови', en: 'Languages' },
  'features.languages.description': { ua: 'UA / EN у чаті та інтерфейсі', en: 'UA / EN in chat and interface' },
  'features.integrations.title': { ua: 'Інтеграції', en: 'Integrations' },
  'features.integrations.description': { ua: 'POS / принтер кухні / delivery', en: 'POS / kitchen printer / delivery' },
  'features.privacy.title': { ua: 'Конфіденційність', en: 'Privacy' },
  'features.privacy.description': { ua: 'Дані гостей лише за згодою, гостьовий режим', en: 'Guest data only with consent, guest mode' },

  'restaurants.title': { ua: 'Підключені ресторани', en: 'Connected restaurants' },
  'restaurants.viewMenu': { ua: 'Переглянути меню', en: 'View menu' },

  'examples.title': { ua: 'Живі приклади', en: 'Live examples' },
  'examples.prompt1': { ua: 'Не знаю, що замовити', en: "Don't know what to order" },
  'examples.prompt2': { ua: 'У мене алергія на горіхи', en: 'I have a nut allergy' },
  'examples.prompt3': { ua: 'Що я зазвичай замовляю?', en: 'What do I usually order?' },
  'examples.prompt4': { ua: 'Що замовити на 100 ₴?', en: 'What can I get for 100 ₴?' },
  'examples.prompt5': { ua: 'Розкажи історію ресторану', en: 'Tell me restaurant history' },

  'pricing.title': { ua: 'Ціни', en: 'Pricing' },
  'pricing.monthly': { ua: 'Оплата щомісяця', en: 'Monthly billing' },
  'pricing.yearly': { ua: 'Оплата щороку (-15%)', en: 'Yearly billing (-15%)' },
  'pricing.perMonth': { ua: '/ міс', en: '/ mo' },
  'pricing.start.name': { ua: 'Старт', en: 'Start' },
  'pricing.pro.name': { ua: 'Профі', en: 'Pro' },
  'pricing.business.name': { ua: 'Бізнес', en: 'Business' },
  'pricing.cta.free': { ua: 'Почати безкоштовно', en: 'Start free' },
  'pricing.cta.contact': { ua: "Зв'язатися з продажами", en: 'Contact sales' },
  'pricing.trial': { ua: '14 днів безкоштовно', en: '14 days free' },
  'pricing.noCard': { ua: 'Без картки на старті', en: 'No card required' },
  'pricing.discounts': { ua: 'Знижки для мереж', en: 'Network discounts' },

  'faq.title': { ua: 'Часті питання', en: 'FAQ' },

  'cta.title': { ua: 'Готові зробити меню розумним?', en: 'Ready to make your menu smart?' },
  'cta.primary': { ua: 'Почати безкоштовно', en: 'Start free' },
  'cta.secondary': { ua: 'Запланувати демо', en: 'Schedule demo' },

  'contact.title': { ua: 'Підключити ресторан', en: 'Connect restaurant' },
  'contact.name': { ua: "Ім'я", en: 'Name' },
  'contact.email': { ua: 'Email', en: 'Email' },
  'contact.phone': { ua: 'Телефон', en: 'Phone' },
  'contact.restaurantName': { ua: 'Назва ресторану/мережі', en: 'Restaurant/chain name' },
  'contact.city': { ua: 'Місто', en: 'City' },
  'contact.tables': { ua: 'Кількість столів', en: 'Number of tables' },
  'contact.comment': { ua: 'Коментар', en: 'Comment' },
  'contact.consent': { ua: 'Погоджуюсь з політикою конфіденційності', en: 'I agree to the privacy policy' },
  'contact.submit': { ua: 'Відправити', en: 'Submit' },
  'contact.success': { ua: 'Дякуємо! Ми зв\'яжемось з вами найближчим часом.', en: 'Thank you! We will contact you soon.' },

  'footer.terms': { ua: 'Умови', en: 'Terms' },
  'footer.privacy': { ua: 'Політика конфіденційності', en: 'Privacy Policy' },
  'footer.contact': { ua: 'Контакти', en: 'Contact' },
  'footer.careers': { ua: "Кар'єра", en: 'Careers' },

  'chat.openDemo': { ua: 'Відкрити чат-демо', en: 'Open chat demo' },
  'chat.findRestaurant': { ua: 'Обрати ресторан за вподобаннями', en: 'Find a restaurant for me' },
  'chat.askAI': { ua: 'Запитати AI', en: 'Ask AI' },
  'chat.typing': { ua: 'Друкує...', en: 'Typing...' },
  'chat.placeholder': { ua: 'Введіть повідомлення...', en: 'Type a message...' },
  'chat.clear': { ua: 'Очистити чат', en: 'Clear chat' },
  'chat.disclaimer': { ua: 'AI може помилятися. Перевіряйте алергени з персоналом.', en: 'AI can make mistakes. Verify allergens with staff.' },
  'chat.mode.menu': { ua: 'Меню', en: 'Menu' },
  'chat.mode.finder': { ua: 'Пошук ресторану', en: 'Restaurant Finder' },

  'allergen.nuts': { ua: 'Горіхи', en: 'Nuts' },
  'allergen.gluten': { ua: 'Глютен', en: 'Gluten' },
  'allergen.lactose': { ua: 'Лактоза', en: 'Lactose' },
  'allergen.seafood': { ua: 'Морепродукти', en: 'Seafood' },
  'allergen.eggs': { ua: 'Яйця', en: 'Eggs' },
  'allergen.soy': { ua: 'Соєві', en: 'Soy' },

  'budget.label': { ua: 'Бюджет', en: 'Budget' },
  'currency': { ua: '₴', en: '₴' },
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    const stored = localStorage.getItem('language');
    return (stored === 'en' ? 'en' : 'ua') as Language;
  });

  useEffect(() => {
    localStorage.setItem('language', language);
    document.documentElement.lang = language === 'ua' ? 'uk' : 'en';
  }, [language]);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
  };

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within LanguageProvider');
  }
  return context;
}
