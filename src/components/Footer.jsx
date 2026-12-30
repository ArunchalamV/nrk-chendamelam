import React from 'react';
import { Phone, Mail, MapPin } from 'lucide-react';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="site-footer">
      <div className="footer-container">
        <p className="footer-tagline">
          NRK CHANDAMELAM — Making Celebrations Unforgettable
        </p>

        <div className="footer-contacts">
          <a href="tel:+919876543210">
            <Phone size={15} /> +91 93613 30776
          </a>
          <span>
            <MapPin size={15} /> Playing Chenda Tamil Nadu & All Over India
          </span>
        </div>

        <p className="footer-copy">
            NRK Chandamelam Since - 2017
        </p>
      </div>
    </footer>
  );
};

export default Footer;

