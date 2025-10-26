import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="container">
          <div className="footer-content">
            {/* Logo & Company Info Column */}
            <div className="footer-column">
              <img src="logo.jpg" alt="KinderSpeelgoed Logo" className="footer-logo" />
              <p className="company-description">
                Dé specialist in educatief en veilig kinderspeelgoed. 
                Wij bieden kwalitatief speelgoed dat kinderen helpt leren en groeien.
              </p>
            </div>

            {/* Contact Column */}
            <div className="footer-column">
              <h3>Contact</h3>
              <div className="contact-info">
                <p>📞 +31 123 456 789</p>
                <p>✉️ info@kinderspeelgoed.nl</p>
                <p>📍 Speelgoedstraat 123<br />1234 AB Amsterdam</p>
                <p>🕒 Ma-Vr: 9:00-17:00<br />Za: 10:00-16:00</p>
              </div>
            </div>

            {/* Products Column */}
            <div className="footer-column">
              <h3>Producten bestellen</h3>
              <ul>
                <li><a href="#shipping">Verzending & Levering</a></li>
                <li><a href="#returns">Retourneren</a></li>
                <li><a href="#payment">Betaalmethoden</a></li>
                <li><a href="#warranty">Garantie</a></li>
                <li><a href="#terms">Algemene Voorwaarden</a></li>
                <li><a href="#privacy">Privacybeleid</a></li>
              </ul>
            </div>

            {/* Company Info Column */}
            <div className="footer-column">
              <h3>Bedrijfsinformatie</h3>
              <ul>
                <li><a href="#about">Over Ons</a></li>
                <li><a href="#sustainability">Duurzaam Ondernemen</a></li>
                <li><a href="#careers">Werken Bij Ons</a></li>
                <li><a href="#press">Pers & Media</a></li>
                <li><a href="#wholesale">Groothandel</a></li>
                <li><a href="#affiliate">Partner Worden</a></li>
              </ul>
            </div>

            {/* Reviews Column */}
            <div className="footer-column">
              <h3>Klantbeoordelingen</h3>
              <div className="reviews-section">
                <div className="rating">
                  <div className="stars">
                    ⭐⭐⭐⭐⭐
                  </div>
                  <p className="rating-text">5.0 / 5.0</p>
                  <p className="review-count">Gebaseerd op 2.847 reviews</p>
                </div>
                <div className="social-links">
                  <h4>Volg ons</h4>
                  <div className="social-icons">
                    <a href="#facebook"><img src="fb.png" alt="Facebook" /></a>
                    <a href="#instagram"><img src="ig.png" alt="Instagram" /></a>
                    <a href="#youtube"><img src="yt.png" alt="YouTube" /></a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="footer-bottom">
        <div className="container">
          <div className="footer-bottom-content">
            <div className="copyright">
              <p>Prijzen Incl. BTW - Sitemap - Copyright © Ultra Center Europe B.V. Welsummerweg 33, 7722RP, Dalfsen, Nederland.</p>
            </div>
            <div className="payment-methods">
              <img src="footerpayment.png" alt="Payment Methods" className="payment-image" />
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;