import React, { useState, useEffect } from 'react';
import './HomePage.css';

const HomePage = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  return (
    <div className="homepage">
      {/* Navigation */}
      <nav className="navbar">
        <div className="container">
          <div className="navbar-brand">
            <img src="/assets/images/syntec-fuel-logo.svg" alt="Syntec Fuel" className="logo" />
          </div>
          <ul className="navbar-nav">
            <li><a href="#home" className="nav-link">Home</a></li>
            <li><a href="#about" className="nav-link">About Us</a></li>
            <li><a href="#technology" className="nav-link">Technology</a></li>
            <li><a href="#solutions" className="nav-link">Solutions</a></li>
            <li><a href="#contact" className="nav-link">Contact</a></li>
          </ul>
        </div>
      </nav>

      {/* Hero Section with Background Image */}
      <section className={`hero ${isLoaded ? 'loaded' : ''}`}>
        <div className="hero-background">
          <img 
            src="/assets/images/hydrogen-pipeline-background.jpg" 
            alt="Hydrogen Pipeline Infrastructure" 
            className="hero-bg-image"
          />
          <div className="hero-overlay"></div>
        </div>
        
        <div className="container">
          <div className="hero-content">
            <div className="hero-number">01/</div>
            <h1 className="hero-title">
              Empowering the Hydrogen Economy
            </h1>
            <p className="hero-subtitle">
              We solved the challenge: transport and storage, with a safe, cheap and efficient 
              energy carrier using silicon as an inexhaustible carbon substitute.
            </p>
            <div className="hero-buttons">
              <button className="btn btn-primary">Discover Our Technology</button>
              <button className="btn btn-secondary">Get in Touch</button>
            </div>
          </div>
        </div>
        
        {/* Animated Elements */}
        <div className="hero-particles">
          {[...Array(6)].map((_, i) => (
            <div key={i} className={`particle particle-${i + 1}`}></div>
          ))}
        </div>
      </section>

      {/* Technology Overview Section */}
      <section className="technology-overview">
        <div className="container">
          <div className="section-header">
            <div className="section-number">02/</div>
            <h2 className="section-title">Silicon-Based Hydrogen Technology</h2>
            <p className="section-subtitle">
              Revolutionary approach to clean energy storage and transport
            </p>
          </div>
          
          <div className="technology-grid">
            <div className="tech-card">
              <div className="tech-icon">
                <div className="chemical-formula">SiO₂</div>
              </div>
              <h3>Silicon Extraction</h3>
              <p>Extract silicon from abundant sand resources</p>
            </div>
            
            <div className="tech-card">
              <div className="tech-icon">
                <div className="chemical-formula">Si + H₂</div>
              </div>
              <h3>Hydrogen Bonding</h3>
              <p>Attach hydrogen to silicon atoms safely</p>
            </div>
            
            <div className="tech-card">
              <div className="tech-icon">
                <div className="chemical-formula highlight">S₈H₁₈</div>
              </div>
              <h3>SYNTEC-FUEL</h3>
              <p>Create revolutionary energy carrier</p>
            </div>
            
            <div className="tech-card">
              <div className="tech-icon">
                <div className="energy-symbol">⚡</div>
              </div>
              <h3>Clean Energy</h3>
              <p>Zero CO₂ emissions, only sand byproduct</p>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="statistics">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-item">
              <div className="stat-number">$410B</div>
              <div className="stat-label">Hydrogen Economy by 2030</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">0%</div>
              <div className="stat-label">CO₂ Emissions</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">100%</div>
              <div className="stat-label">Safe Storage</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">∞</div>
              <div className="stat-label">Silicon Resources</div>
            </div>
          </div>
        </div>
      </section>

      {/* Applications Section */}
      <section className="applications">
        <div className="container">
          <div className="section-header">
            <div className="section-number">03/</div>
            <h2 className="section-title">Industry Applications</h2>
          </div>
          
          <div className="applications-grid">
            <div className="app-card">
              <div className="app-icon">🚗</div>
              <h3>Automotive</h3>
              <p>Clean hydrogen fuel for vehicles without high-pressure storage</p>
            </div>
            <div className="app-card">
              <div className="app-icon">🏭</div>
              <h3>Industrial</h3>
              <p>Reliable hydrogen supply for manufacturing processes</p>
            </div>
            <div className="app-card">
              <div className="app-icon">⚡</div>
              <h3>Power Generation</h3>
              <p>Grid-scale energy storage and power generation</p>
            </div>
            <div className="app-card">
              <div className="app-icon">🌱</div>
              <h3>Renewable Integration</h3>
              <p>Perfect complement to solar and wind energy</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Transform Your Energy Future?</h2>
            <p>Join the hydrogen revolution with Syntec Fuel's silicon-based technology</p>
            <div className="cta-buttons">
              <button className="btn btn-primary">Get Started</button>
              <button className="btn btn-outline">Learn More</button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <img src="/assets/images/syntec-fuel-logo.svg" alt="Syntec Fuel" className="footer-logo" />
              <p>Empowering the Hydrogen Economy</p>
            </div>
            <div className="footer-contact">
              <h4>Contact Info</h4>
              <p>+1 (302) 581-9288</p>
              <p>info@syntec-fuel.com</p>
              <p>16192 Coastal Hwy<br />Lewes, DE 19958, USA</p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2025 Syntec Fuel. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
