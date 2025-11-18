import React from 'react';
import { motion } from 'framer-motion';
import './MeetTheTeam.css';

const MeetTheTeam = () => {
  return (
    <div className="team-page">
      <section className="page-hero">
        <div className="hero-background">
          <img src="/assets/images/p2.jpg" alt="Team" />
          <div className="hero-overlay"></div>
        </div>
        <div className="container">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="page-title">Meet Our Team</h1>
            <p className="page-subtitle">Experts Driving the Hydrogen Revolution</p>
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
            <h2 className="section-title">Our Leadership</h2>
            <p className="team-description">
              Meet the visionaries and experts behind Syntec Fuel's revolutionary technology.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default MeetTheTeam;

