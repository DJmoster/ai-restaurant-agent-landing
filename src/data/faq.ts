import type { FAQItem } from '../types';

export const faqItems: FAQItem[] = [
  {
    id: '1',
    questionUa: 'Як працює QR-меню та AI-агент?',
    questionEn: 'How do the QR menu and AI agent work?',
    answerUa:
      'Гості сканують QR-код на столі та відразу бачать базове меню з позиціями, цінами та статусом свого рахунку. Якщо гість має питання або потребує допомоги, він може натиснути кнопку "Запитати AI" і поставити будь-яке питання: від рекомендацій страв до інформації про алергени або історію ресторану.',
    answerEn:
      'Guests scan a QR code on the table and immediately see the basic menu with items, prices, and their bill status. If a guest has questions or needs help, they can press the "Ask AI" button and ask anything: from dish recommendations to allergen information or restaurant history.',
  },
  {
    id: '2',
    questionUa: 'Чи зберігаєте мою історію замовлень?',
    questionEn: 'Do you store my order history?',
    answerUa:
      'Історія замовлень зберігається лише за вашою згодою. Ви можете користуватись системою у "гостьовому режимі" без збереження будь-яких особистих даних. Якщо ви надаєте згоду, система може запам\'ятовувати ваші вподобання та надавати персоналізовані рекомендації.',
    answerEn:
      'Order history is stored only with your consent. You can use the system in "guest mode" without saving any personal data. If you provide consent, the system can remember your preferences and provide personalized recommendations.',
  },
  {
    id: '3',
    questionUa: 'Чи працює без інтернету?',
    questionEn: 'Does it work offline?',
    answerUa:
      'Базове меню можна переглядати без постійного підключення до інтернету після першого завантаження. Однак для використання AI-агента та отримання актуальної інформації про рахунок потрібне підключення до інтернету.',
    answerEn:
      'The basic menu can be viewed without a constant internet connection after the initial load. However, an internet connection is required to use the AI agent and get up-to-date bill information.',
  },
  {
    id: '4',
    questionUa: 'Як обробляються алергени та дієти?',
    questionEn: 'How are allergens and diets handled?',
    answerUa:
      'Кожна страва в меню має позначки про наявність основних алергенів (горіхи, глютен, лактоза, морепродукти, яйця, соєві). AI-агент може відфільтрувати меню за вашими вимогами та запропонувати безпечні варіанти. Проте, завжди рекомендуємо уточнювати критичну інформацію у персоналу ресторану.',
    answerEn:
      'Each dish on the menu has labels for major allergens (nuts, gluten, lactose, seafood, eggs, soy). The AI agent can filter the menu based on your requirements and suggest safe options. However, we always recommend verifying critical information with restaurant staff.',
  },
  {
    id: '5',
    questionUa: 'Чи є англійська мова для туристів?',
    questionEn: 'Is English available for tourists?',
    answerUa:
      'Так! Весь інтерфейс та AI-агент працюють як українською, так і англійською мовами. Гості можуть легко перемикати мову одним дотиком, що робить систему зручною для міжнародних відвідувачів.',
    answerEn:
      'Yes! The entire interface and AI agent work in both Ukrainian and English. Guests can easily switch languages with one tap, making the system convenient for international visitors.',
  },
  {
    id: '6',
    questionUa: 'Як підключити мій ресторан?',
    questionEn: 'How do I connect my restaurant?',
    answerUa:
      'Заповніть контактну форму внизу сторінки або оберіть відповідний тарифний план. Наша команда зв\'яжеться з вами протягом 24 годин, щоб обговорити деталі інтеграції. Процес підключення зазвичай займає 3-5 робочих днів.',
    answerEn:
      'Fill out the contact form at the bottom of the page or select an appropriate pricing plan. Our team will contact you within 24 hours to discuss integration details. The connection process typically takes 3-5 business days.',
  },
];
