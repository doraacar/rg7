import React from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import Services from './components/Services';
import About from './components/About';
import Pricing from './components/Pricing';
import Contact from './components/Contact';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  return (
    <div className="text-white min-h-screen overflow-x-hidden" style={{
      background: 'linear-gradient(135deg, #000000 0%, #1a1a2e 30%, #16213e 60%, #0f0f23 100%)'
    }}>
      <Navigation />
      <Hero />
      <Services />
      <About />
      <Pricing />
      <Contact />
      <WhatsAppButton />
    </div>
  );
}

export default App;