import {
  Heart,
  ShieldAlert,
  Wallet,
  Info,
  Building2,
  Receipt,
  Globe,
  Zap,
  Lock,
} from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Card } from '../ui/Card';
import { useInView } from '../../hooks/useInView';

const features = [
  { icon: Heart, titleKey: 'features.recommendations.title', descKey: 'features.recommendations.description' },
  { icon: ShieldAlert, titleKey: 'features.allergens.title', descKey: 'features.allergens.description' },
  { icon: Wallet, titleKey: 'features.budget.title', descKey: 'features.budget.description' },
  { icon: Info, titleKey: 'features.explanations.title', descKey: 'features.explanations.description' },
  { icon: Building2, titleKey: 'features.history.title', descKey: 'features.history.description' },
  { icon: Receipt, titleKey: 'features.billing.title', descKey: 'features.billing.description' },
  { icon: Globe, titleKey: 'features.languages.title', descKey: 'features.languages.description' },
  { icon: Zap, titleKey: 'features.integrations.title', descKey: 'features.integrations.description' },
  { icon: Lock, titleKey: 'features.privacy.title', descKey: 'features.privacy.description' },
];

export function Features() {
  const { t } = useLanguage();
  const [ref, isInView] = useInView<HTMLDivElement>({ threshold: 0.05 });

  return (
    <section id="features" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-light to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-dark mb-4">
            {t('features.title')}
          </h2>
        </div>

        <div ref={ref} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                hover
                className={`p-6 transition-all duration-700 ${
                  isInView
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 80}ms` }}
              >
                <div className="space-y-4">
                  <div className="p-3 bg-primary/10 rounded-xl w-fit">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>

                  <h3 className="font-heading font-semibold text-lg text-dark">
                    {t(feature.titleKey)}
                  </h3>

                  <p className="text-gray-600 leading-relaxed">
                    {t(feature.descKey)}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
