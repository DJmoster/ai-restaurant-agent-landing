import { useEffect } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Accordion } from '../ui/Accordion';
import { faqItems } from '../../data/faq';
import { analytics } from '../../utils/analytics';
import { useInView } from '../../hooks/useInView';

export function FAQ() {
  const { t, language } = useLanguage();
  const [ref, isInView] = useInView<HTMLDivElement>({ threshold: 0.1 });

  useEffect(() => {
    const structuredData = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqItems.map((item) => ({
        '@type': 'Question',
        name: language === 'ua' ? item.questionUa : item.questionEn,
        acceptedAnswer: {
          '@type': 'Answer',
          text: language === 'ua' ? item.answerUa : item.answerEn,
        },
      })),
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(structuredData);
    script.id = 'faq-structured-data';

    const existingScript = document.getElementById('faq-structured-data');
    if (existingScript) {
      existingScript.remove();
    }

    document.head.appendChild(script);

    return () => {
      const scriptToRemove = document.getElementById('faq-structured-data');
      if (scriptToRemove) {
        scriptToRemove.remove();
      }
    };
  }, [language]);

  return (
    <section id="faq" className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="font-heading font-bold text-3xl sm:text-4xl lg:text-5xl text-dark mb-4">
            {t('faq.title')}
          </h2>
        </div>

        <div
          ref={ref}
          className={`space-y-4 transition-all duration-700 ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}
        >
          {faqItems.map((item) => (
            <Accordion
              key={item.id}
              title={language === 'ua' ? item.questionUa : item.questionEn}
              onOpen={() => analytics.faqOpened(item.id)}
            >
              {language === 'ua' ? item.answerUa : item.answerEn}
            </Accordion>
          ))}
        </div>
      </div>
    </section>
  );
}
