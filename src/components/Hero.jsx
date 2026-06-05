import React from 'react';
import { ArrowRight, Phone } from 'lucide-react';

export default function Hero() {
  return (
    <section className="hero-section" id="home">
      {/* Dashboard background video with tech styling */}
      <video 
        autoPlay 
        loop 
        muted 
        playsInline 
        className="hero-bg-video"
        poster="/banner.png"
      >
        <source src="/bannen1.mp4" type="video/mp4" />
      </video>
      
      {/* Dark overlay to make content pop */}
      <div className="hero-overlay"></div>
      
      <div className="container hero-container animate-fade-in">
        <h1 className="hero-heading">
          Powering India's LPG distributors with <span className="gradient-text">smart technology</span>
        </h1>
        
        <p className="hero-subtext">
          AI-powered LPG distribution, smart refill prediction, and automated delivery — all in one unified platform.
        </p>
        
        <div className="hero-actions">
          <a href="#book-demo" className="btn btn-primary">
            Book a Demo <ArrowRight size={16} />
          </a>
          
          <a href="#talk-team" className="btn btn-glass">
            <Phone size={16} className="btn-icon" /> Talk to Our Team
          </a>
        </div>
      </div>
    </section>
  );
}
