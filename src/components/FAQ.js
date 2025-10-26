import React, { useState } from 'react';
import './FAQ.css';

const FAQ = () => {
  const [openFAQ, setOpenFAQ] = useState(null);

  const faqs = [
    {
      id: 1,
      question: 'Hoe lang is de levertijd?',
      answer: 'Wij leveren binnen 1-3 werkdagen in Nederland. Voor bestellingen voor 16:00 uur verzenden wij dezelfde dag nog.'
    },
    {
      id: 2,
      question: 'Kan ik mijn bestelling retourneren?',
      answer: 'Ja, je hebt 30 dagen de tijd om je bestelling kosteloos te retourneren. Het product moet wel in originele staat zijn.'
    },
    {
      id: 3,
      question: 'Welke betaalmethodes accepteren jullie?',
      answer: 'Wij accepteren iDEAL, PayPal, creditcards (Visa, Mastercard), bankoverschrijving en achteraf betalen via Klarna.'
    },
    {
      id: 4,
      question: 'Zijn jullie producten veilig voor kinderen?',
      answer: 'Absoluut! Al onze producten voldoen aan de Europese veiligheidsnormen (CE-markering) en worden getest op veiligheid.'
    },
    {
      id: 5,
      question: 'Bieden jullie garantie op producten?',
      answer: 'Ja, wij bieden 2 jaar garantie op al onze producten. Bij defecten binnen deze periode vervangen wij het product kosteloos.'
    }
  ];

  const toggleFAQ = (id) => {
    setOpenFAQ(openFAQ === id ? null : id);
  };

  return (
    <section className="faq section">
      <div className="container">
        <div className="text-center">
          <h2 className="section-title">Veelgestelde Vragen</h2>
          <p className="section-subtitle">
            Vind snel antwoord op de meest gestelde vragen
          </p>
        </div>

        <div className="faq-container">
          {faqs.map((faq) => (
            <div key={faq.id} className="faq-item">
              <button
                className={`faq-question ${openFAQ === faq.id ? 'active' : ''}`}
                onClick={() => toggleFAQ(faq.id)}
              >
                <span>{faq.question}</span>
                <span className="faq-icon">
                  {openFAQ === faq.id ? '−' : '+'}
                </span>
              </button>
              <div className={`faq-answer ${openFAQ === faq.id ? 'open' : ''}`}>
                <p>{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center" style={{ marginTop: '40px' }}>
          <p>Heb je nog andere vragen?</p>
          <a href="#contact" className="btn btn-primary">
            Neem contact op
          </a>
        </div>
      </div>
    </section>
  );
};

export default FAQ;