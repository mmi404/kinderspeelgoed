import React from 'react';
import './OfferSection.css';

const OfferSection = () => {
  const offers = [
    {
      id: 1,
      icon: '🚚',
      title: 'Gratis verzending',
      description: 'Vanaf €50',
      color: '#28beec',
      bgColor: '#e3f2fd'
    },
    {
      id: 2,
      icon: '🔥',
      title: 'Topdeal van de week',
      description: 'Tot 50% korting',
      color: '#ff6b35',
      bgColor: '#fff3e0'
    },
    {
      id: 3,
      icon: '🎁',
      title: 'Exclusieve cadeaubundels',
      description: 'Perfecte combinaties',
      color: '#4caf50',
      bgColor: '#e8f5e8'
    }
  ];

  return (
    <section id="offers" className="offer-section section">
      <div className="container">
        <div className="offers-grid grid grid-3">
          {offers.map((offer) => (
            <div 
              key={offer.id} 
              className="offer-card card fade-in"
              style={{ backgroundColor: offer.bgColor }}
            >
              <div className="offer-content">
                <div 
                  className="offer-icon"
                  style={{ color: offer.color }}
                >
                  {offer.icon}
                </div>
                <h3 style={{ color: offer.color }}>{offer.title}</h3>
                <p>{offer.description}</p>
                <a 
                  href="#shop" 
                  className="btn btn-primary"
                  style={{ backgroundColor: offer.color }}
                >
                  Bekijk nu
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OfferSection;