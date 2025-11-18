import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaLinkedin, FaTwitter, FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    company: [
      { label: 'About Us', path: '/about-us' },
      { label: 'Technology', path: '/technology' },
      { label: 'Solutions', path: '/solutions' },
      { label: 'Meet the Team', path: '/meet-the-team' },
    ],
    resources: [
      { label: 'Knowledge Base', path: '/knowledge-base' },
      { label: 'Contact Us', path: '/contact' },
    ],
  };

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="container">
          <div className="footer-grid">
            {/* Company Info */}
            <motion.div
              className="footer-section"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="footer-logo">
                <span className="logo-syntec">SYNTEC</span>
                <span className="logo-fuel">FUEL</span>
              </h3>
              <p className="footer-description">
                Revolutionary silicon-based hydrogen technology for a sustainable future. 
                Empowering the hydrogen economy with safe, efficient, and cost-effective solutions.
              </p>
              <div className="footer-social">
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-link">
                  <FaLinkedin />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-link">
                  <FaTwitter />
                </a>
              </div>
            </motion.div>

            {/* Company Links */}
            <motion.div
              className="footer-section"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              <h4 className="footer-title">Company</h4>
              <ul className="footer-links">
                {footerLinks.company.map((link) => (
                  <li key={link.path}>
                    <Link to={link.path} className="footer-link">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Resources Links */}
            <motion.div
              className="footer-section"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h4 className="footer-title">Resources</h4>
              <ul className="footer-links">
                {footerLinks.resources.map((link) => (
                  <li key={link.path}>
                    <Link to={link.path} className="footer-link">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              className="footer-section"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h4 className="footer-title">Contact</h4>
              <ul className="footer-contact">
                <li>
                  <FaMapMarkerAlt />
                  <span>16192 Coastal Hwy, Lewes, DE 19958, USA</span>
                </li>
                <li>
                  <FaPhone />
                  <span>+1 (302) 581-9288</span>
                </li>
                <li>
                  <FaEnvelope />
                  <span>info@syntec-fuel.com</span>
                </li>
              </ul>
            </motion.div>
          </div>

          {/* Footer Bottom */}
          <div className="footer-bottom">
            <p className="footer-copyright">
              © {currentYear} Syntec Fuel. All rights reserved.
            </p>
            <p className="footer-tagline">
              Empowering the Hydrogen Economy with Silicon-Based Technology
            </p>
          </div>
        </div>
      </div>

      {/* Animated Background */}
      <div className="footer-background">
        <div className="footer-gradient"></div>
      </div>
    </footer>
  );
};

export default Footer;

