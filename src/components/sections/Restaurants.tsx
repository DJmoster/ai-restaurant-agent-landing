import { MapPin, Utensils } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Card } from '../ui/Card';
import { restaurants } from '../../data/restaurants';
import { useInView } from '../../hooks/useInView';

export function Restaurants() {
  const { t } = useLanguage();
  const [ref, isInView] = useInView<HTMLDivElement>({ threshold: 0.1 });

  return (
    <section id="restaurants" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-dark mb-4">
            {t('restaurants.title')}
          </h2>
        </div>

        <div
          ref={ref}
          className="overflow-x-auto pb-4 -mx-4 px-4 snap-x snap-mandatory scrollbar-hide"
        >
          <div className="flex gap-6 lg:grid lg:grid-cols-4 lg:gap-6">
            {restaurants.map((restaurant, index) => (
              <Card
                key={restaurant.id}
                hover
                className={`flex-shrink-0 w-72 lg:w-auto p-6 snap-center transition-all duration-700 ${
                  isInView
                    ? 'opacity-100 translate-y-0'
                    : 'opacity-0 translate-y-10'
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary to-blue-500 rounded-xl flex items-center justify-center">
                    <Utensils className="w-6 h-6 text-white" />
                  </div>

                  <div>
                    <h3 className="font-heading font-bold text-lg text-dark mb-2">
                      {restaurant.name}
                    </h3>
                    <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                      <MapPin className="w-4 h-4" />
                      <span>{restaurant.city}</span>
                    </div>
                    <p className="text-sm text-gray-600">{restaurant.cuisine}</p>
                    <p className="text-sm font-semibold text-primary mt-2">
                      ~{restaurant.avgBill} ₴
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
