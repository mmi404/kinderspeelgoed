import React from 'react';
import Header from './components/Header';
import HeroBanner from './components/HeroBanner';
import CategoryBlocks from './components/CategoryBlocks';
import OfferSection from './components/OfferSection';
import ProductSlider from './components/ProductSlider';
import Benefits from './components/Benefits';
import FAQ from './components/FAQ';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      <HeroBanner />
      <ProductSlider />
      <CategoryBlocks />
      <OfferSection />
      <Benefits />
      <FAQ />
      <Newsletter />
      <Footer />
    </div>
  );
}

export default App;