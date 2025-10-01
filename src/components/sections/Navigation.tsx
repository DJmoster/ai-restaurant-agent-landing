import { useState, useEffect } from 'react';
import { Menu, X, Utensils } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { LanguageToggle } from '../ui/LanguageToggle';
import { Button } from '../ui/Button';
import { analytics } from '../../utils/analytics';

interface NavigationProps {
  onDemoClick: () => void;
}

export function Navigation({ onDemoClick }: NavigationProps) {
  const { t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const handleDemoClick = () => {
    onDemoClick();
    analytics.ctaDemoOpened('nav');
    setIsMobileMenuOpen(false);
  };

  const navLinks = [
    { key: 'product', id: 'features' },
    { key: 'restaurants', id: 'restaurants' },
    { key: 'examples', id: 'examples' },
    { key: 'pricing', id: 'pricing' },
    { key: 'faq', id: 'faq' },
  ];

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary focus:text-white focus:rounded-lg"
      >
        Skip to main content
      </a>

      <nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled ? 'bg-white/95 backdrop-blur-md shadow-md' : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            <div className="flex items-center gap-2">
              <Utensils className="w-7 h-7 text-primary" />
              <span className="font-heading font-bold text-lg sm:text-xl text-dark">
                Штучний Офіціант
              </span>
            </div>

            <div className="hidden md:flex items-center gap-6">
              {navLinks.map((link) => (
                <button
                  key={link.key}
                  onClick={() => scrollToSection(link.id)}
                  className="text-dark hover:text-primary transition-colors font-medium"
                >
                  {t(`nav.${link.key}`)}
                </button>
              ))}
            </div>

            <div className="hidden md:flex items-center gap-4">
              <LanguageToggle />
              <Button onClick={handleDemoClick} size="sm">
                {t('nav.demo')}
              </Button>
            </div>

            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-dark" />
              ) : (
                <Menu className="w-6 h-6 text-dark" />
              )}
            </button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-200 shadow-lg">
            <div className="px-4 py-6 space-y-4">
              {navLinks.map((link) => (
                <button
                  key={link.key}
                  onClick={() => scrollToSection(link.id)}
                  className="block w-full text-left px-4 py-2 text-dark hover:bg-gray-50 rounded-lg transition-colors font-medium"
                >
                  {t(`nav.${link.key}`)}
                </button>
              ))}
              <div className="pt-4 border-t border-gray-200 space-y-4">
                <LanguageToggle />
                <Button onClick={handleDemoClick} className="w-full">
                  {t('nav.demo')}
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
