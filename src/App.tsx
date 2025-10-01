import { useState } from 'react';
import { LanguageProvider } from './contexts/LanguageContext';
import { SEO } from './components/SEO';
import { Navigation } from './components/sections/Navigation';
import { Hero } from './components/sections/Hero';
import { Metrics } from './components/sections/Metrics';
import { HowItWorks } from './components/sections/HowItWorks';
import { Features } from './components/sections/Features';
import { Restaurants } from './components/sections/Restaurants';
import { Pricing } from './components/sections/Pricing';
import { FAQ } from './components/sections/FAQ';
import { Contact } from './components/sections/Contact';
import { Footer } from './components/sections/Footer';
import { MobileCTA } from './components/sections/MobileCTA';
import { ChatModal } from './components/modals/ChatModal';

function App() {
  const [isChatOpen, setIsChatOpen] = useState(false);

  const handleDemoClick = () => {
    setIsChatOpen(true);
  };

  const handleContactClick = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <LanguageProvider>
      <SEO />
      <div className="min-h-screen bg-white">
        <Navigation onDemoClick={handleDemoClick} />

        <main id="main-content">
          <Hero onDemoClick={handleDemoClick} onContactClick={handleContactClick} />
          <Metrics />
          <HowItWorks />
          <Features />
          <Restaurants />
          <Pricing onContactClick={handleContactClick} />
          <FAQ />
          <Contact />
        </main>

        <Footer />
        <MobileCTA onDemoClick={handleDemoClick} />
        <ChatModal isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} />
      </div>
    </LanguageProvider>
  );
}

export default App;
