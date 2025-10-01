import { CheckCircle, Smartphone } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { analytics } from '../../utils/analytics';

interface HeroProps {
  onDemoClick: () => void;
  onContactClick: () => void;
}

export function Hero({ onDemoClick, onContactClick }: HeroProps) {
  const { t } = useLanguage();

  const handleDemoClick = () => {
    onDemoClick();
    analytics.ctaDemoOpened('hero');
  };

  const handleContactClick = () => {
    onContactClick();
    analytics.ctaPricingContact();
  };

  return (
    <section className="relative pt-24 sm:pt-32 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 overflow-hidden bg-gradient-to-br from-light via-white to-blue-50">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(26,115,232,0.05),transparent_50%)]" />

      <div className="relative max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-8 animate-fade-in-up">
            <div className="space-y-4">
              <h1 className="font-heading font-bold text-4xl sm:text-5xl lg:text-6xl text-dark leading-tight text-balance">
                {t('hero.title')}
              </h1>
              <p className="text-lg sm:text-xl text-gray-600 leading-relaxed">
                {t('hero.subtitle')}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button onClick={handleDemoClick} size="lg" className="sm:w-auto w-full">
                {t('hero.cta.primary')}
              </Button>
              <Button
                onClick={handleContactClick}
                variant="ghost"
                size="lg"
                className="sm:w-auto w-full"
              >
                {t('hero.cta.secondary')}
              </Button>
            </div>

            <div className="flex flex-wrap gap-3">
              <Badge icon={<CheckCircle className="w-4 h-4" />} variant="success">
                {t('hero.badge.languages')}
              </Badge>
              <Badge icon={<CheckCircle className="w-4 h-4" />} variant="success">
                {t('hero.badge.secure')}
              </Badge>
            </div>
          </div>

          <div className="relative lg:h-[500px] flex items-center justify-center">
            <div className="relative animate-float">
              <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
              <div className="relative bg-gradient-to-br from-primary to-blue-600 p-6 rounded-3xl shadow-2xl max-w-sm mx-auto">
                <div className="bg-white rounded-2xl overflow-hidden">
                  <div className="bg-gradient-to-r from-primary to-blue-500 p-4 text-white">
                    <div className="flex items-center gap-2">
                      <Smartphone className="w-5 h-5" />
                      <span className="font-semibold">QR Menu</span>
                    </div>
                  </div>
                  <div className="p-4 space-y-3">
                    <div className="h-3 bg-gray-200 rounded w-3/4" />
                    <div className="h-3 bg-gray-200 rounded w-1/2" />
                    <div className="space-y-2 pt-2">
                      <div className="h-16 bg-gray-100 rounded-lg" />
                      <div className="h-16 bg-gray-100 rounded-lg" />
                      <div className="h-16 bg-gray-100 rounded-lg" />
                    </div>
                    <div className="pt-2">
                      <div className="bg-primary text-white text-sm py-2 px-4 rounded-lg text-center font-medium">
                        {t('chat.askAI')}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
