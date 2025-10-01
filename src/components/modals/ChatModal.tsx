import { useState, useRef, useEffect } from 'react';
import { Send, X } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { useLanguage } from '../../contexts/LanguageContext';
import { analytics } from '../../utils/analytics';
import type { ChatMessage } from '../../types';

interface ChatModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const examplePrompts = [
  'examples.prompt1',
  'examples.prompt2',
  'examples.prompt3',
  'examples.prompt4',
  'examples.prompt5',
];

export function ChatModal({ isOpen, onClose }: ChatModalProps) {
  const { t, language } = useLanguage();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      const welcomeMessage: ChatMessage = {
        id: '1',
        role: 'assistant',
        content:
          language === 'ua'
            ? 'Привіт! Я ваш AI-помічник. Можу допомогти з вибором страв, розповісти про алергени або порадити щось у вашому бюджеті. Що вас цікавить?'
            : 'Hello! I\'m your AI assistant. I can help you choose dishes, tell you about allergens, or suggest something within your budget. What are you interested in?',
        timestamp: new Date(),
      };
      setMessages([welcomeMessage]);
    }
  }, [isOpen, language]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getMockResponse = (userMessage: string): string => {
    const lower = userMessage.toLowerCase();

    if (lower.includes('алерг') || lower.includes('allerg') || lower.includes('горіх') || lower.includes('nut')) {
      return language === 'ua'
        ? 'Звичайно! Я можу відфільтрувати меню за вашими вимогами. У нас є страви без горіхів, глютену, лактози та інших алергенів. Наприклад, рекомендую спробувати:\n\n• Чорноморська дорадо (450 ₴) - без алергенів\n• Салат з тунцем (180 ₴) - без горіхів\n\nЗавжди уточнюйте критичну інформацію у персоналу!'
        : 'Of course! I can filter the menu based on your requirements. We have dishes without nuts, gluten, lactose and other allergens. For example, I recommend:\n\n• Black Sea Dorado (450 ₴) - allergen-free\n• Tuna Salad (180 ₴) - nut-free\n\nAlways verify critical information with staff!';
    }

    if (lower.includes('100') || lower.includes('бюджет') || lower.includes('budget') || lower.includes('дешев') || lower.includes('cheap')) {
      return language === 'ua'
        ? 'Чудовий вибір у межах 100 ₴:\n\n• Вареники з картоплею - 95 ₴\n• Борщ з пампушками - 120 ₴ (трохи більше, але дуже смачно!)\n\nОбидві страви традиційні та ситні!'
        : 'Great choices within 100 ₴:\n\n• Potato dumplings - 95 ₴\n• Borscht with pampushky - 120 ₴ (a bit more, but very tasty!)\n\nBoth dishes are traditional and filling!';
    }

    if (lower.includes('замов') || lower.includes('order') || lower.includes('рекоменд') || lower.includes('recommend')) {
      return language === 'ua'
        ? 'На основі популярності серед гостей, раджу:\n\n1. Маргарита (180 ₴) - класична піца\n2. Карбонара (220 ₴) - улюблена паста\n3. Борщ з пампушками (120 ₴) - традиційна страва\n\nЩо вас більше цікавить?'
        : 'Based on guest popularity, I recommend:\n\n1. Margherita (180 ₴) - classic pizza\n2. Carbonara (220 ₴) - favorite pasta\n3. Borscht with pampushky (120 ₴) - traditional dish\n\nWhat interests you more?';
    }

    if (lower.includes('історі') || lower.includes('history') || lower.includes('ресторан')) {
      return language === 'ua'
        ? 'Цей ресторан працює з 2015 року і славиться автентичною італійською кухнею. Шеф-кухар Джованні навчався у Неаполі та використовує лише локальні продукти найвищої якості. Спеціальність закладу - піца на дровах у справжній італійській печі!'
        : 'This restaurant has been operating since 2015 and is famous for authentic Italian cuisine. Chef Giovanni trained in Naples and uses only the highest quality local products. The establishment\'s specialty is wood-fired pizza in a real Italian oven!';
    }

    return language === 'ua'
      ? 'Дякую за ваше питання! Я можу допомогти з:\n• Вибором страв\n• Інформацією про алергени\n• Підбором у межах бюджету\n• Історією ресторану\n\nЩо саме вас цікавить?'
      : 'Thank you for your question! I can help with:\n• Choosing dishes\n• Allergen information\n• Budget selections\n• Restaurant history\n\nWhat are you interested in?';
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    analytics.demoChatMessageSent('menu');

    setTimeout(() => {
      const aiResponse: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: getMockResponse(input),
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1000);
  };

  const handlePromptClick = (promptKey: string) => {
    setInput(t(promptKey));
  };

  const clearChat = () => {
    setMessages([]);
    setInput('');
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="xl">
      <div className="flex flex-col h-[600px]">
        <div className="p-6 border-b border-gray-200 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-heading font-bold text-dark">
              {t('chat.mode.menu')}
            </h2>
            <p className="text-sm text-gray-500 mt-1">{t('chat.disclaimer')}</p>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={clearChat}>
              {t('chat.clear')}
            </Button>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {messages.length <= 1 && (
          <div className="p-4 border-b border-gray-200">
            <div className="flex flex-wrap gap-2">
              {examplePrompts.map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => handlePromptClick(prompt)}
                  className="px-3 py-1.5 bg-primary/10 text-primary rounded-full text-sm hover:bg-primary/20 transition-colors"
                >
                  {t(prompt)}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((message) => (
            <div
              key={message.id}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] px-4 py-3 rounded-2xl ${
                  message.role === 'user'
                    ? 'bg-primary text-white'
                    : 'bg-gray-100 text-dark'
                }`}
              >
                <p className="whitespace-pre-wrap">{message.content}</p>
              </div>
            </div>
          ))}

          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-gray-100 px-4 py-3 rounded-2xl">
                <div className="flex gap-1">
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                  <span className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
                </div>
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 border-t border-gray-200">
          <div className="flex gap-2">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder={t('chat.placeholder')}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            />
            <Button onClick={handleSend} disabled={!input.trim() || isTyping}>
              <Send className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
