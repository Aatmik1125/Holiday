import React from 'react';
import '../../styles/hero.css';

const Hero = () => {
  return (
    <section className="hero">
      {/* Background layers */}
      <div className="hero__bg">
        <div className="hero__bg-overlay" />
      </div>

      {/* Content */}
      <div className="hero__content">
        <div className="hero__text">
          <p className="hero__tagline">The Best Journeys Start Here</p>
          <h1 className="hero__title">
            Discover Your <br />
            <span className="hero__title-highlight">Perfect Getaway</span>
          </h1>
          <p className="hero__subtitle">
            Hotels, flights, car rentals and holiday packages —
            all in one place. Unbeatable prices, unforgettable experiences.
          </p>
        </div>

        {/* Stats row */}
        <div className="hero__stats">
          <div className="hero__stat">
            <span className="hero__stat-number">10K+</span>
            <span className="hero__stat-label">Hotels</span>
          </div>
          <div className="hero__stat-divider" />
          <div className="hero__stat">
            <span className="hero__stat-number">500+</span>
            <span className="hero__stat-label">Destinations</span>
          </div>
          <div className="hero__stat-divider" />
          <div className="hero__stat">
            <span className="hero__stat-number">2M+</span>
            <span className="hero__stat-label">Happy Travelers</span>
          </div>
          <div className="hero__stat-divider" />
          <div className="hero__stat">
            <span className="hero__stat-number">4.9★</span>
            <span className="hero__stat-label">Avg Rating</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;