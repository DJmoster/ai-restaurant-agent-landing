import { useEffect, useState } from 'react';
import { MessageSquare } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { analytics } from '../../utils/analytics';

interface MobileCTAProps {
  onDemoClick: () => void;
}

export function MobileCTA({ onDemoClick }: MobileCTAProps) {
  const { t } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsVisible(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = () => {
    onDemoClick();
    analytics.ctaDemoOpened('mobile_cta');
  };

  return (
    <div
      className={`md:hidden fixed bottom-0 left-0 right-0 z-30 transition-transform duration-300 ${
        isVisible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <div className="bg-white border-t border-gray-200 shadow-2xl p-4">
        <button
          onClick={handleClick}
          className="w-full bg-primary text-white py-3 px-4 rounded-lg font-semibold flex items-center justify-center gap-2 hover:bg-primary/90 transition-colors shadow-lg"
        >
          <MessageSquare className="w-5 h-5" />
          {t('chat.openDemo')}
        </button>
      </div>
    </div>
  );
}
