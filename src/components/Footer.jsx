import React from 'react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer" id="contact">
      <div className="container grid footer-top">
        {/* Brand Column */}
        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            {/* Using logo.png. Applying filter in CSS to keep it bright on dark background */}
            <img 
              src="/logo.png" 
              alt="Marsforce" 
              style={{ filter: 'brightness(1.2) contrast(1.1)' }} 
            />
          </a>
          
         
          {/* Social media icons */}
          <div className="footer-socials">
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="Facebook">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
              </svg>
            </a>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="Instagram">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
              </svg>
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="X (Twitter)">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
              </svg>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-btn" aria-label="LinkedIn">
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                <rect x="2" y="9" width="4" height="12"/>
                <circle cx="4" cy="4" r="2"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Company Column */}
        <div className="footer-column">
          <h4>Company</h4>
          <ul className="footer-links">
            <li><a href="#home">Home</a></li>
            <li><a href="#about">Who We Are</a></li>
            <li><a href="#vision">Our Vision</a></li>
            <li><a href="#mission">Our Mission</a></li>
            <li><a href="#promise">Our Promise</a></li>
            <li><a href="#careers">Careers</a></li>
          </ul>
        </div>

        {/* Solutions Column */}
        <div className="footer-column">
          <h4>Solutions</h4>
          <ul className="footer-links">
            <li><a href="#distributor">The Distributor</a></li>
            <li><a href="#value">Our Value Proposition</a></li>
            <li><a href="#segments">Commercial Segments</a></li>
          </ul>
        </div>

        {/* Trust & Support Column */}
        <div className="footer-column">
          <h4>Trust & Support</h4>
          <ul className="footer-links">
            <li><a href="#trusted">Trusted By</a></li>
            <li><a href="#choose-us">Why Choose Us</a></li>
            <li><a href="#faq">FAQ</a></li>
            <li><a href="#contact-us">Contact Us</a></li>
          </ul>
        </div>
      </div>

      {/* Footer Bottom copyright info */}
      <div className="container footer-bottom">
        <p>&copy; {currentYear} Marsforce Nextgen Private Limited. All rights reserved.</p>
        <p style={{ display: 'flex', gap: '16px' }}>
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms of Service</a>
        </p>
      </div>
    </footer>
  );
}
