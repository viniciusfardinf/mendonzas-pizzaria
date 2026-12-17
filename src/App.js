// src/App.js

import React from 'react';
import {
  Header,
  HeroSection,
  ChefBiography,
  MenuSection,
  // AboutSection, // Removido: O componente AboutSection
  Footer,
  WhatsAppFloat
} from './components';

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <HeroSection />
        <ChefBiography />
        <MenuSection />
        {/* <AboutSection /> Removido: A seção "Quem Somos" */}
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

export default App;