import React, { useState } from 'react';
import { Phone, Menu, X } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <header className="navbar-header">
      <div className="container navbar-container">
        {/* Brand Logo */}
        <a href="/" className="navbar-logo">
          <img src="/logo.png" alt="MARSFORCE NEXTGEN PRIVATE LIMITED" />
        </a>

        {/* Desktop Navigation Links */}
        <nav>
          <ul className={`nav-menu ${isOpen ? 'open' : ''}`}>
            <li>
              <a href="#home" className="nav-link active" onClick={() => setIsOpen(false)}>
                Home
              </a>
            </li>
            <li>
              <a href="#about" className="nav-link" onClick={() => setIsOpen(false)}>
                About Us
              </a>
            </li>
            <li>
              <a href="#service" className="nav-link" onClick={() => setIsOpen(false)}>
                Service
              </a>
            </li>
            <li>
              <a href="#faq" className="nav-link" onClick={() => setIsOpen(false)}>
                FAQ
              </a>
            </li>
            <li>
              <a href="#careers" className="nav-link" onClick={() => setIsOpen(false)}>
                Careers
              </a>
            </li>
            
            {/* Render CTA inside menu on mobile */}
            {isOpen && (
              <li style={{ marginTop: '16px' }}>
                <a href="#contact" className="btn btn-primary" style={{ width: '100%', display: 'flex' }} onClick={() => setIsOpen(false)}>
                  <Phone size={16} /> Contact Us
                </a>
              </li>
            )}
          </ul>
        </nav>

        {/* Contact CTA Button (Desktop) */}
        <div className="nav-cta">
          <a href="#contact" className="btn btn-primary">
            <Phone size={16} className="btn-icon" /> Contact Us
          </a>
        </div>

        {/* Mobile Hamburger toggle */}
        <button className="menu-toggle" onClick={toggleMenu} aria-label="Toggle Menu">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  );
}
