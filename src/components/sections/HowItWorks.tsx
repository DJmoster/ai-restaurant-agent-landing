import { QrCode, MessageSquare, Sparkles } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { useInView } from '../../hooks/useInView';

const steps = [
  {
    icon: QrCode,
    titleKey: 'howItWorks.step1.title',
    descriptionKey: 'howItWorks.step1.description',
  },
  {
    icon: MessageSquare,
    titleKey: 'howItWorks.step2.title',
    descriptionKey: 'howItWorks.step2.description',
  },
  {
    icon: Sparkles,
    titleKey: 'howItWorks.step3.title',
    descriptionKey: 'howItWorks.step3.description',
  },
];

export function HowItWorks() {
  const { t } = useLanguage();
  const [ref, isInView] = useInView<HTMLDivElement>({ threshold: 0.1 });

  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-dark mb-4">
            {t('howItWorks.title')}
          </h2>
        </div>

        <div ref={ref} className="grid md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div
                key={index}
                className={`relative transition-all duration-700 ${
                  isInView
                    ? 'opacity-100 translate-x-0'
                    : 'opacity-0 -translate-x-10'
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div className="relative">
                  {index < steps.length - 1 && (
                    <div className="hidden md:block absolute top-16 left-1/2 w-full h-0.5 bg-gradient-to-r from-primary/50 to-primary/20" />
                  )}

                  <div className="relative bg-gradient-to-br from-primary/5 to-blue-50 rounded-2xl p-8 hover:shadow-lg transition-shadow">
                    <div className="absolute -top-4 -left-4 w-12 h-12 bg-primary text-white rounded-xl flex items-center justify-center font-heading font-bold text-xl shadow-lg">
                      {index + 1}
                    </div>

                    <div className="flex flex-col items-center text-center space-y-4 pt-4">
                      <div className="p-4 bg-white rounded-xl shadow-md">
                        <Icon className="w-10 h-10 text-primary" />
                      </div>

                      <h3 className="font-heading font-bold text-xl text-dark">
                        {t(step.titleKey)}
                      </h3>

                      <p className="text-gray-600 leading-relaxed">
                        {t(step.descriptionKey)}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
