import React from 'react';
import './Benefits.css';

const Benefits = () => {
  const benefits = [
    {
      id: 1,
      icon: '🚚',
      title: 'Gratis verzending',
      description: 'Vanaf €50 bezorgen wij gratis bij je thuis'
    },
    {
      id: 2,
      icon: '✅',
      title: '100% kwaliteitsgarantie',
      description: 'Al onze producten zijn getest en veilig'
    },
    {
      id: 3,
      icon: '🔄',
      title: '30 dagen retour',
      description: 'Niet tevreden? Stuur het kosteloos terug'
    },
    {
      id: 4,
      icon: '⭐',
      title: 'Klantbeoordeling 5/5',
      description: 'Meer dan 10.000 tevreden klanten'
    }
  ];

  return (
    <section className="benefits section">
      <div className="container">
        <div className="text-center">
          <h2 className="section-title">Waarom Kiezen Voor Ons?</h2>
          <p className="section-subtitle">
            Ontdek waarom duizenden ouders voor ons kiezen
          </p>
        </div>

        <div className="benefits-grid grid grid-2">
          {benefits.map((benefit) => (
            <div key={benefit.id} className="benefit-item fade-in">
              <div className="benefit-icon">
                {benefit.icon}
              </div>
              <div className="benefit-content">
                <h3>{benefit.title}</h3>
                <p>{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;