import React, { useState, useEffect } from 'react';
import './HeroBanner.css';

const HeroBanner = () => {
  const images = ['kidsplaying1.png', 'kidsplaying2.png']; // Add more images here
  const [currentImage, setCurrentImage] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 4000); // Change image every 4 seconds
    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <section className="hero-banner">
      <div className="hero-overlay">
        <div className="container">
          <div className="hero-wrapper">
            <div className="hero-content">
              <h1 className="hero-title fade-in">
                Speel, Leer & Ontdek – Het leukste kinderspeelgoed!
              </h1>
              <p className="hero-subtitle fade-in">
                Educatief en avontuurlijk speelgoed voor elk kind.
              </p>
            <div className="hero-buttons fade-in">
              <a href="#categories" className="btn btn-primary">
                Shop Nu
              </a>
              <a href="#offers" className="btn btn-secondary">
                Bekijk Aanbiedingen
              </a>
            </div>
            </div>
            <div className="hero-image">
              <div className="image-carousel">
                {images.map((image, index) => (
                  <img 
                    key={index}
                    src={image} 
                    alt={`Kids Playing ${index + 1}`} 
                    className={`kids-image ${index === currentImage ? 'active' : ''}`}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;