import { useState } from 'react';
import { Check, X, Star } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Card } from '../ui/Card';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { pricingTiers } from '../../data/pricing';
import { analytics } from '../../utils/analytics';
import { useInView } from '../../hooks/useInView';

interface PricingProps {
  onContactClick: () => void;
}

export function Pricing({ onContactClick }: PricingProps) {
  const { t, language } = useLanguage();
  const [isYearly, setIsYearly] = useState(false);
  const [ref, isInView] = useInView<HTMLDivElement>({ threshold: 0.1 });

  const handleTierClick = (tierId: string) => {
    analytics.pricingTierSelected(tierId);
    if (tierId === 'business') {
      onContactClick();
    } else {
      analytics.ctaSignupStarted(tierId);
    }
  };

  return (
    <section id="pricing" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-light to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-dark mb-4">
            {t('pricing.title')}
          </h2>

          <div className="flex items-center justify-center gap-4 mt-8">
            <span className={`font-medium ${!isYearly ? 'text-dark' : 'text-gray-500'}`}>
              {t('pricing.monthly')}
            </span>
            <button
              onClick={() => setIsYearly(!isYearly)}
              className={`relative w-14 h-7 rounded-full transition-colors ${
                isYearly ? 'bg-primary' : 'bg-gray-300'
              }`}
              aria-label="Toggle yearly billing"
            >
              <span
                className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full transition-transform ${
                  isYearly ? 'translate-x-7' : ''
                }`}
              />
            </button>
            <span className={`font-medium ${isYearly ? 'text-dark' : 'text-gray-500'}`}>
              {t('pricing.yearly')}
            </span>
          </div>
        </div>

        <div ref={ref} className="grid md:grid-cols-3 gap-8 mb-12">
          {pricingTiers.map((tier, index) => {
            const price = isYearly ? tier.priceYearly : tier.priceMonthly;
            return (
              <Card
                key={tier.id}
                className={`p-8 relative transition-all duration-700 ${
                  tier.highlighted
                    ? 'ring-2 ring-primary shadow-xl scale-105'
                    : ''
                } ${
                  isInView
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                {tier.highlighted && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2">
                    <Badge variant="primary" icon={<Star className="w-4 h-4 fill-current" />}>
                      Popular
                    </Badge>
                  </div>
                )}

                <div className="space-y-6">
                  <div>
                    <h3 className="font-heading font-bold text-2xl text-dark mb-2">
                      {language === 'ua' ? tier.nameUa : tier.nameEn}
                    </h3>
                    <div className="flex items-baseline gap-2">
                      <span className="text-4xl font-bold text-dark">
                        {price === 0 ? '0' : price.toLocaleString()}
                      </span>
                      <span className="text-gray-600">₴ {t('pricing.perMonth')}</span>
                    </div>
                  </div>

                  <Button
                    onClick={() => handleTierClick(tier.id)}
                    variant={tier.highlighted ? 'primary' : 'ghost'}
                    className="w-full"
                  >
                    {tier.id === 'business'
                      ? t('pricing.cta.contact')
                      : t('pricing.cta.free')}
                  </Button>

                  <ul className="space-y-3">
                    {tier.features.map((feature, fIndex) => (
                      <li key={fIndex} className="flex items-start gap-3">
                        {feature.included ? (
                          <Check className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" />
                        ) : (
                          <X className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                        )}
                        <span
                          className={`text-sm ${
                            feature.included ? 'text-gray-700' : 'text-gray-400'
                          }`}
                        >
                          {language === 'ua' ? feature.textUa : feature.textEn}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            );
          })}
        </div>

        <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-600">
          <span>✓ {t('pricing.trial')}</span>
          <span>✓ {t('pricing.noCard')}</span>
          <span>✓ {t('pricing.discounts')}</span>
        </div>
      </div>
    </section>
  );
}
