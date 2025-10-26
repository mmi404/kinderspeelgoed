import React from 'react';
import './CategoryBlocks.css';

const CategoryBlocks = () => {
  const categories = [
    {
      id: 'lasergame',
      title: 'Lasergame speelgoed',
      image: '/laser.jpg',
      description: 'Spannende lasergame sets voor actieve kinderen'
    },
    {
      id: 'technisch',
      title: 'Technische bouwdozen',
      image: '/technical.jpg',
      description: 'Bouw en leer met technische speelsets'
    },
    {
      id: 'magnetisch',
      title: 'Magnetisch speelgoed',
      image: '/magnetic.jpg',
      description: 'Magnetische bouwstenen en puzzels'
    },
    {
      id: 'bestuurbaar',
      title: 'Bestuurbare auto\'s',
      image: '/auto.jpg',
      description: 'RC auto\'s en voertuigen voor urenlang plezier'
    },
    {
      id: 'montessori',
      title: 'Montessori speelgoed',
      image: '/montessori.jpg',
      description: 'Educatief speelgoed volgens Montessori methode'
    },
    {
      id: 'overige',
      title: 'Overige',
      image: '/other.jpg',
      description: 'Nog meer leuk speelgoed voor alle leeftijden'
    }
  ];

  return (
    <section id="categories" className="category-blocks section">
      <div className="container">
        <div className="text-center">
          <h2 className="section-title">Ontdek Onze Categorieën</h2>
          <p className="section-subtitle">
            Van educatief tot avontuurlijk - vind het perfecte speelgoed voor jouw kind
          </p>
        </div>
        
        <div className="categories-grid grid grid-3">
          {categories.map((category) => (
            <div key={category.id} className="category-card card fade-in">
              <div className="category-icon">
                <img src={category.image} alt={category.title} />
              </div>
              <div className="card-content">
                <h3>{category.title}</h3>
                <p>{category.description}</p>
                <a
                  href={`#${category.id}`}
                  className="btn btn-secondary"
                >
                  Ontdek nu
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoryBlocks;