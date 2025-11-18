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

