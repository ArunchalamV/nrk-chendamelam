import React, { useState } from 'react';
import { Menu, X } from 'lucide-react'; // npm install lucide-react

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="navbar">
      <div className="nav-container">
        {/* Logo */}
        <a href="#home" className="nav-logo">
          <div className="logo-icon">🥁</div>
          <div className="logo-text">
            <span className="brand-main">NRK</span>
            <span className="brand-sub">CHANDAMELAM</span>
          </div>
        </a>

        {/* Desktop Menu */}
        <ul className="nav-links">
          <li><a href="#home">Home</a></li>
          <li><a href="#services">Services</a></li>
          <li><a href="#gallery">Gallery</a></li>
          {/* <li><a href="#reviews">Reviews</a></li> */}
          <li><a href="#contact">Contact</a></li>
        </ul>

        {/* Book Now CTA */}
        <div className="nav-cta">
          <a href="#booking" className="btn-gold">Book Now</a>
        </div>

        {/* Mobile Hamburger Icon */}
        <div className="mobile-menu-icon" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} color="#d4af37" /> : <Menu size={28} color="#d4af37" />}
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <ul className="mobile-nav-links">
          <li><a href="#home" onClick={() => setIsOpen(false)}>Home</a></li>
          <li><a href="#services" onClick={() => setIsOpen(false)}>Services</a></li>
          <li><a href="#gallery" onClick={() => setIsOpen(false)}>Gallery</a></li>
          <li><a href="#reviews" onClick={() => setIsOpen(false)}>Reviews</a></li>
          <li><a href="#contact" onClick={() => setIsOpen(false)}>Contact</a></li>
          <li>
            <a href="#booking" className="btn-gold" onClick={() => setIsOpen(false)}>
              Book Now
            </a>
          </li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;

