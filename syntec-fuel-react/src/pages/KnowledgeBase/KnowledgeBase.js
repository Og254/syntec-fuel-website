import React from 'react';
import { motion } from 'framer-motion';
import './KnowledgeBase.css';

const KnowledgeBase = () => {
  return (
    <div className="knowledge-page">
      <section className="page-hero">
        <div className="hero-background">
          <img src="/assets/images/istockphoto-2209739180-1024x1024.jpg" alt="Knowledge Base" />
          <div className="hero-overlay"></div>
        </div>
        <div className="container">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="page-title">Knowledge Base</h1>
            <p className="page-subtitle">Learn About Hydrogen Technology</p>
          </motion.div>
        </div>
      </section>

      <section className="section hydrogen-carrier-section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="carrier-content"
          >
            <h2 className="section-title">Si - Chemical Energy Carrier</h2>

            <div className="carrier-grid">
              <motion.div
                className="carrier-image-container"
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 }}
              >
                <img
                  src="/assets/images/Knowledge base.PNG"
                  alt="Silicon Chemical Energy Carrier"
                  className="carrier-image"
                />
              </motion.div>

              <motion.div
                className="carrier-text"
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
              >
                <div className="carrier-highlight">
                  <h3>HYDROGEN ON DEMAND</h3>
                  <p className="carrier-description">
                    <strong>SYNTEC_FUEL</strong> generates a significant amount of hydrogen when reacted with water.
                  </p>
                  <p className="carrier-description">
                    It acts as a carrier, which releases <strong>"HYDROGEN ON DEMAND"</strong> – when you need it and where you need it.
                  </p>
                  <div className="carrier-stat">
                    <span className="stat-number">20.35%</span>
                    <span className="stat-label">Weight % Hydrogen</span>
                  </div>
                  <p className="carrier-achievement">
                    Surpasses the DOE target by far
                  </p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">Resources & Articles</h2>
            <p className="knowledge-description">
              Explore our comprehensive collection of articles, research, and insights about
              silicon-based hydrogen technology.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default KnowledgeBase;

