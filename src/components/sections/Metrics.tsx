import { TrendingUp, Users, ThumbsUp, Clock } from 'lucide-react';
import { Counter } from '../ui/Counter';
import { useLanguage } from '../../contexts/LanguageContext';
import { metrics } from '../../data/metrics';
import { useInView } from '../../hooks/useInView';

const icons = [TrendingUp, Users, ThumbsUp, Clock];

export function Metrics() {
  const { language } = useLanguage();
  const [ref, isInView] = useInView<HTMLDivElement>({ threshold: 0.2 });

  return (
    <section
      ref={ref}
      className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-primary/5 to-blue-50"
    >
      <div className="max-w-7xl mx-auto">
        <div
          className={`grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {metrics.map((metric, index) => {
            const Icon = icons[index];
            return (
              <div
                key={metric.id}
                className="bg-white rounded-2xl p-6 shadow-soft hover:shadow-lg transition-shadow"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="flex flex-col items-center text-center space-y-3">
                  <div className="p-3 bg-primary/10 rounded-xl">
                    <Icon className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
                  </div>
                  <div className="text-3xl sm:text-4xl font-heading font-bold text-dark">
                    <Counter
                      end={metric.value}
                      suffix={metric.suffix}
                      prefix={metric.id === '3' ? '' : ''}
                    />
                  </div>
                  <p className="text-sm sm:text-base text-gray-600">
                    {language === 'ua' ? metric.labelUa : metric.labelEn}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
