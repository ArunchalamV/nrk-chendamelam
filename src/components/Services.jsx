import React from 'react';
import { Users, Clock, Sparkles, CheckCircle } from 'lucide-react';

const packagesData = [
  {
    id: 'wedding',
    title: 'Wedding Events',
    subtitle: 'Traditional Shinkari Melam to welcome bride & groom.',
    eventType: 'Wedding',
    teamSize: '10 Members',
    popular: true,
    features: [
      { icon: Users, text: '6 to 10 Expert Members' },
      { icon: Clock, text: '1–3 Hours Performance' },
      { icon: Sparkles, text: 'Authentic Attire & Brass Cymbals' },
    ],
  },
  {
    id: 'temple',
    title: 'Temple Festivals',
    subtitle: 'Grand Utsavam & Pooram Melam with massive energy.',
    eventType: 'Temple Festival',
    teamSize: '10 Members',
    popular: false,
    features: [
      { icon: Users, text: '10+ Traditional Artists' },
      { icon: Clock, text: 'Full Festival Package' },
      { icon: Sparkles, text: 'Processions & Ritualistic Beats' },
    ],
  },
  {
    id: 'inauguration',
    title: 'Inaugurations & Events',
    subtitle: 'Vibrant opening beats for shops, corporates & VIP events.',
    eventType: 'Inauguration',
    teamSize: '8 Members',
    popular: false,
    features: [
      { icon: Users, text: '6 to 8 Energetic Members' },
      { icon: Clock, text: 'High Impact Welcomes' },
      { icon: Sparkles, text: 'Compact & High Energy Setup' },
    ],
  },
];

const Services = ({ onSelectPackage }) => {
  const handleSelect = (pkg) => {
    if (onSelectPackage) {
      onSelectPackage(pkg.eventType, pkg.teamSize);
    }
    const bookingSection = document.getElementById('booking');
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="services" className="services-section">
      <div className="section-container">
        <div className="section-header">
          <h2 className="section-title">OUR PERFORMANCES & PACKAGES</h2>
          <p className="section-subtitle">
            Tailored Rhythms for Every Auspicious Occasion
          </p>
        </div>

        <div className="services-grid">
          {packagesData.map((pkg) => (
            <div
              key={pkg.id}
              className={`service-card ${pkg.popular ? 'popular-card' : ''}`}
            >
              {pkg.popular && <div className="popular-badge">Most Popular</div>}

              <div className="card-header">
                <h3>{pkg.title}</h3>
              </div>

              <div className="card-body">
                <p className="card-desc">{pkg.subtitle}</p>

                <ul className="feature-list">
                  {pkg.features.map((item, index) => {
                    const IconComponent = item.icon;
                    return (
                      <li key={index}>
                        <IconComponent size={18} className="feature-icon" />
                        <span>{item.text}</span>
                      </li>
                    );
                  })}
                </ul>

                <button
                  className="btn-card"
                  onClick={() => handleSelect(pkg)}
                >
                  <CheckCircle size={16} /> Select Package
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

