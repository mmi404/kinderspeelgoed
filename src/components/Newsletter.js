import React, { useState } from 'react';
import './Newsletter.css';

const Newsletter = () => {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setEmail('');
      setTimeout(() => setIsSubscribed(false), 3000);
    }
  };

  return (
    <section className="newsletter section">
      <div className="newsletter-bg">
        <div className="container">
          <div className="newsletter-content">
            <div className="newsletter-text">
              <h2>Blijf op de hoogte!</h2>
              <p>
                Ontvang de nieuwste aanbiedingen en nieuws over speelgoed rechtstreeks in je inbox.
                Geen spam, alleen leuke updates!
              </p>
            </div>
            
            <div className="newsletter-form-container">
              {!isSubscribed ? (
                <form className="newsletter-form" onSubmit={handleSubmit}>
                  <div className="form-group">
                    <input
                      type="email"
                      placeholder="Jouw e-mailadres"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="email-input"
                    />
                    <button type="submit" className="btn btn-primary">
                      Aanmelden
                    </button>
                  </div>
                  <p className="privacy-text">
                    Door je aan te melden ga je akkoord met onze privacyvoorwaarden.
                  </p>
                </form>
              ) : (
                <div className="success-message">
                  <div className="success-icon">✅</div>
                  <h3>Bedankt voor je aanmelding!</h3>
                  <p>Je ontvangt binnenkort onze nieuwsbrief.</p>
                </div>
              )}
            </div>
          </div>
          
          <div className="newsletter-illustration">
            <div className="toy-icons">
              <span className="toy-icon toy-1">🧸</span>
              <span className="toy-icon toy-2">🚂</span>
              <span className="toy-icon toy-3">🎮</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Newsletter;