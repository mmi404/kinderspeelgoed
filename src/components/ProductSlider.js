import React, { useState } from 'react';
import './ProductSlider.css';

const ProductSlider = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [itemsPerSlide, setItemsPerSlide] = useState(3);

  React.useEffect(() => {
    const updateItemsPerSlide = () => {
      if (window.innerWidth <= 480) {
        setItemsPerSlide(1);
      } else if (window.innerWidth <= 768) {
        setItemsPerSlide(2);
      } else {
        setItemsPerSlide(3);
      }
    };

    updateItemsPerSlide();
    window.addEventListener('resize', updateItemsPerSlide);
    return () => window.removeEventListener('resize', updateItemsPerSlide);
  }, []);

  const products = [
    {
      id: 1,
      name: 'Magnetische Knikkerbaan — 104 onderdelen',
      price: '€34.00',
      image: '1.jpg',
      badge: 'Populair'
    },
    {
      id: 2,
      name: 'Open Bestuurbare Auto Camo Groen + Extra accu',
      price: '€34.90',
      image: '2.jpg',
      badge: 'Nieuw'
    },
    {
      id: 3,
      name: '2 KidsTag Recharge P1 Oplaadbare Laserguns Rood/Blauw',
      price: '€39.95',
      image: '3.jpg',
      badge: 'Topdeal'
    },
    {
      id: 4,
      name: 'MaroGear Watertafel en Zandtafel',
      price: '€34.00',
      image: '4.jpg',
      badge: 'Educatief'
    },
    {
      id: 5,
      name: 'Tent bouwset XXL',
      price: '€49.95',
      image: '5.jpg',
      badge: 'Bestseller'
    },
    {
      id: 6,
      name: 'Dinosaurus & krokodil (2 in 1)',
      price: '€23.99',
      image: '6.jpg',
      badge: 'Aanbieding'
    },
    {
      id: 7,
      name: 'Bloemen bouwset Epiphyllum',
      price: '€12.50',
      image: '7.jpg',
      badge: 'Nieuw'
    },
    {
      id: 8,
      name: 'London Tour Bus',
      price: '€65.00',
      image: '8.png',
      badge: 'Populair'
    },
    {
      id: 9,
      name: 'Bestuurbare RC raceauto — Geel',
      price: '€24.95',
      image: '9.jpg',
      badge: 'Topdeal'
    },
    {
      id: 10,
      name: 'Pull back Bobby robot (2 in 1)',
      price: '€9.95',
      image: '10.jpg',
      badge: 'Educatief'
    },
    {
      id: 11,
      name: 'Power Kit Pro uitbreidingsset',
      price: '€49.95',
      image: '11.jpg',
      badge: 'Bestseller'
    },
    {
      id: 12,
      name: 'Dinosaurus Trein',
      price: '€39.95',
      image: '12.png',
      badge: 'Aanbieding'
    }
  ];

  const maxSlides = Math.ceil(products.length / itemsPerSlide);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % maxSlides);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + maxSlides) % maxSlides);
  };

  React.useEffect(() => {
    setCurrentSlide(0);
  }, [itemsPerSlide]);

  return (
    <section className="product-slider section">
      <div className="container">
        <div className="text-center">
          <h2 className="section-title">Uitgelichte Producten</h2>
          <p className="section-subtitle">
            Ontdek onze meest populaire speelgoed items
          </p>
        </div>

        <div className="slider-container">
          {currentSlide > 0 && (
            <button className="slider-btn prev-btn" onClick={prevSlide}>
              ‹
            </button>
          )}
          
          <div className="products-slider">
            <div 
              className="products-track"
              style={{ transform: `translateX(-${currentSlide * 100}%)` }}
            >
              {products.map((product) => (
                <div key={product.id} className="product-card card">
                  <div className="product-image">
                    <img src={product.image} alt={product.name} className="product-img" />
                    <span className={`product-badge badge-${product.badge.toLowerCase()}`}>
                      {product.badge}
                    </span>
                  </div>
                  <div className="card-content">
                    <h3>{product.name}</h3>
                    <div className="product-price">
                      <span className="current-price">{product.price}</span>
                      {product.originalPrice && (
                        <span className="original-price">{product.originalPrice}</span>
                      )}
                    </div>
                    <div className="product-buttons">
                      <button className="btn btn-cart">
                        <img src="cart.png" alt="Cart" />
                      </button>
                      <button className="btn btn-details">
                        Bekijk Details
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {currentSlide < maxSlides - 1 ? (
            <button className="slider-btn next-btn" onClick={nextSlide}>
              ›
            </button>
          ) : (
            <button className="show-all-trigger">
              <span className="arrow-text">→</span>
              <span className="show-all-text">Bekijk Alle Producten</span>
            </button>
          )}
        </div>

        <div className="slider-dots">
          {Array.from({ length: maxSlides }).map((_, index) => (
            <button
              key={index}
              className={`dot ${currentSlide === index ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>


      </div>
    </section>
  );
};

export default ProductSlider;