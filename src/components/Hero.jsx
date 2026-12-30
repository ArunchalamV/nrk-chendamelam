import React from 'react';
import { PlayCircle } from 'lucide-react';

const Hero = () => {
  const currentYear = new Date().getFullYear();
  return (
    <section id="home" className="hero-section">
      {/* Dark Overlay for text readability */}
      <div className="hero-overlay">
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="title-top">NRK</span>
            <span className="title-bottom">CHANDAMELAM</span>
          </h1>
          <h2 className="hero-subtitle">
            Traditional Rhythms for Your Grand Celebrations
          </h2>
          <p className="hero-description">
            Experience the thunderous, auspicious rhythm of authentic South Indian 
            Chenda Melam & Shinkari Melam for weddings, temple festivals, and 
            grand openings across Tamil Nadu & Kerala.
          </p>

          <div className="hero-buttons">
            <a href="#booking" className="btn-gold btn-lg">Book Now</a>
            <a href="#gallery" className="btn-outline btn-lg">
              <PlayCircle size={20} /> Watch Performance
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Stats Bar */}
      <div className="stats-bar">
        <div className="stat-item">
          <h3>500+</h3>
          <p>Events Completed</p>
        </div>
        <div className="stat-item">
          <h3>25+</h3>
          <p>Expert Artists</p>
        </div>
        <div className="stat-item">
          <h3>{currentYear - 2017}</h3>
          <p>Years Legacy</p>
        </div>
        <div className="stat-item">
          <h3>4.9 ★</h3>
          <p>Customer Rating</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;

