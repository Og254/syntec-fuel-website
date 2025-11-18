import React from 'react';
import { motion } from 'framer-motion';
import { FaShieldAlt, FaBolt, FaDollarSign, FaChartLine } from 'react-icons/fa';
import './Technology.css';

const Technology = () => {
  const processSteps = [
    {
      formula: 'Si',
      title: 'Silicon Processing',
      description: 'Silicon is processed through our proprietary method',
      method: 'advanced purification',
      note: '(sustainable methods)'
    },
    {
      formula: 'H₂',
      title: 'Hydrogen Integration',
      description: 'Hydrogen is safely integrated with silicon',
      method: 'controlled reaction',
      note: '(low pressure)'
    },
    {
      formula: 'S₈H₁₈',
      title: 'SYNTEC-FUEL',
      description: 'Silicon hydride forms a stable energy carrier',
      method: 'safe transport',
      note: '(ambient conditions)'
    },
    {
      formula: '⚡',
      title: 'Energy Release',
      description: 'Clean energy is released on demand',
      method: 'controlled release',
      note: '(high efficiency)'
    }
  ];

  const advantages = [
    {
      icon: <FaShieldAlt />,
      title: 'Enhanced Safety',
      description: 'Eliminates high-pressure storage risks and provides stable, safe hydrogen transport at ambient conditions.'
    },
    {
      icon: <FaBolt />,
      title: 'High Efficiency',
      description: 'Superior energy density and conversion efficiency compared to traditional hydrogen storage methods.'
    },
    {
      icon: <FaDollarSign />,
      title: 'Cost Effective',
      description: 'Significantly reduces infrastructure costs by eliminating the need for expensive high-pressure systems.'
    },
    {
      icon: <FaChartLine />,
      title: 'Scalable',
      description: 'Easily scalable from small applications to large industrial deployments across multiple sectors.'
    }
  ];

  const applications = [
    {
      title: 'Automotive',
      description: 'Clean hydrogen fuel for vehicles without high-pressure storage requirements.',
      image: '/assets/images/Synfuel_ synthetic fuel for cars and how it works.jfif'
    },
    {
      title: 'Industrial',
      description: 'Reliable hydrogen supply for manufacturing and chemical processes.',
      image: '/assets/images/DOE allocates $750 mn to advance clean hydrogen technology.jfif'
    },
    {
      title: 'Power Generation',
      description: 'Efficient hydrogen storage for grid-scale energy storage and power generation.',
      image: '/assets/images/A Big Step Forward_ New Breakthrough Could Lead to Cleaner Hydrogen Energy.jfif'
    },
    {
      title: 'Renewable Integration',
      description: 'Perfect complement to renewable energy systems for long-term energy storage.',
      image: '/assets/images/Hydrogen manifesto introduced at The smarter E Europe Restart 2021.jfif'
    }
  ];

  return (
    <div className="technology-page">
      <section className="tech-hero">
        <div className="tech-hero-background">
          <img src="/assets/images/A Big Step Forward_ New Breakthrough Could Lead to Cleaner Hydrogen Energy.jfif" alt="Technology" />
        </div>
        <div className="tech-hero-overlay"></div>
        <div className="container">
          <motion.div
            className="tech-hero-content"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="tech-hero-title">Silicon-Based Hydrogen Technology</h1>
            <p className="tech-hero-subtitle">
              Revolutionary approach to hydrogen storage and transport using silicon as a safe, efficient energy carrier
            </p>
          </motion.div>
        </div>
      </section>

      <section className="tech-overview section">
        <div className="container">
          <div className="tech-overview-grid">
            <motion.div
              className="tech-overview-content"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="section-title">The Silicon Advantage</h2>
              <p>
                Our breakthrough technology uses silicon as an inexhaustible carbon substitute, solving 
                the fundamental challenges of hydrogen transport and storage that have limited widespread 
                adoption of clean hydrogen energy.
              </p>
              <p>
                Unlike traditional high-pressure storage systems, our silicon-based approach provides 
                unprecedented safety, efficiency, and economic viability for large-scale hydrogen deployment.
              </p>
            </motion.div>

            <motion.div
              className="tech-overview-image"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <img src="/assets/images/DOE allocates $750 mn to advance clean hydrogen technology.jfif" alt="Silicon Hydrogen Technology" />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="process-section section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title text-center">The Silicon-Hydrogen Process</h2>
          </motion.div>

          <div className="process-flow">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                className="process-step-card"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <div className="process-icon">
                  <span className="chemical-formula">{step.formula}</span>
                </div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
                <div className="process-methods">
                  <span className="method">{step.method}</span>
                  <span className="method-note">{step.note}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="advantages-section section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title text-center">Key Advantages</h2>
          </motion.div>

          <div className="advantages-grid">
            {advantages.map((advantage, index) => (
              <motion.div
                key={index}
                className="advantage-card"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <div className="advantage-icon">{advantage.icon}</div>
                <h3>{advantage.title}</h3>
                <p>{advantage.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="applications-section section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title text-center">Applications Across Industries</h2>
          </motion.div>

          <div className="applications-grid">
            {applications.map((app, index) => (
              <motion.div
                key={index}
                className="application-card"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <div className="application-image">
                  <img src={app.image} alt={app.title} />
                </div>
                <div className="application-content">
                  <h3>{app.title}</h3>
                  <p>{app.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="tech-cta-section">
        <div className="container">
          <motion.div
            className="tech-cta-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2>Ready to Transform Your Energy Future?</h2>
            <p>Discover how our silicon-based hydrogen technology can revolutionize your industry applications.</p>
            <div className="cta-buttons">
              <a href="/contact" className="btn btn-primary">Get in Touch</a>
              <a href="/solutions" className="btn btn-secondary">Explore Solutions</a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Technology;

