import { useLanguage } from '../../contexts/LanguageContext';
import { analytics } from '../../utils/analytics';

export function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  const handleToggle = (newLang: 'ua' | 'en') => {
    if (newLang !== language) {
      setLanguage(newLang);
      analytics.languageChanged(newLang);
    }
  };

  return (
    <div className="inline-flex items-center gap-1 bg-gray-100 p-1 rounded-lg">
      <button
        onClick={() => handleToggle('ua')}
        className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
          language === 'ua'
            ? 'bg-white text-dark shadow-sm'
            : 'text-gray-600 hover:text-dark'
        }`}
        aria-label="Switch to Ukrainian"
      >
        UA
      </button>
      <button
        onClick={() => handleToggle('en')}
        className={`px-3 py-1.5 rounded-md text-sm font-medium transition-all ${
          language === 'en'
            ? 'bg-white text-dark shadow-sm'
            : 'text-gray-600 hover:text-dark'
        }`}
        aria-label="Switch to English"
      >
        EN
      </button>
    </div>
  );
}
