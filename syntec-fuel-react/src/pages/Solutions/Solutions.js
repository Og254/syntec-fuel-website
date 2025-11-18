import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaCar, FaIndustry, FaBolt, FaLeaf, FaShip, FaPlane } from 'react-icons/fa';
import imageService from '../../services/imageService';
import './Solutions.css';

const Solutions = () => {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const data = await imageService.getPageImages('solutions');
        setImages(data.images || []);
      } catch (error) {
        console.error('Error loading images:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchImages();
  }, []);

  const solutions = [
    {
      icon: <FaCar />,
      title: 'Automotive Solutions',
      description: 'SYNTEC-FUEL provides clean hydrogen fuel for vehicles without the need for high-pressure storage systems.',
      benefits: ['Safe ambient pressure storage', 'Extended driving range', 'Quick refueling times', 'Zero emissions'],
      image: '/assets/images/Synfuel_ synthetic fuel for cars and how it works.jfif'
    },
    {
      icon: <FaIndustry />,
      title: 'Industrial Applications',
      description: 'Reliable hydrogen supply for manufacturing, chemical processes, and heavy industry.',
      benefits: ['Continuous supply reliability', 'Cost-effective at scale', 'Reduced infrastructure costs', 'Enhanced workplace safety'],
      image: '/assets/images/istockphoto-1391049355-1024x1024.jpg'
    },
    {
      icon: <FaBolt />,
      title: 'Power Generation',
      description: 'Efficient hydrogen storage for grid-scale energy storage and distributed power generation.',
      benefits: ['Grid stabilization', 'Peak shaving capability', 'Long-duration storage', 'Scalable capacity'],
      image: '/assets/images/p2.jpg'
    },
    {
      icon: <FaLeaf />,
      title: 'Renewable Integration',
      description: 'Perfect complement to renewable energy systems for long-term energy storage.',
      benefits: ['Seasonal energy storage', 'Renewable energy firming', 'Grid independence', 'Carbon-free operation'],
      image: '/assets/images/istockphoto-2209739180-1024x1024.jpg'
    },
    {
      icon: <FaShip />,
      title: 'Maritime Transport',
      description: 'Clean hydrogen solutions for shipping and marine applications.',
      benefits: ['Emission-free shipping', 'Long-range capability', 'Port-friendly storage', 'IMO 2050 compliant'],
      image: '/assets/images/istockphoto-1391049355-1024x1024.jpg'
    },
    {
      icon: <FaPlane />,
      title: 'Aviation',
      description: 'Future-ready hydrogen solutions for sustainable aviation.',
      benefits: ['Zero carbon flights', 'High energy density', 'Safe aircraft storage', 'Sustainable aviation fuel'],
      image: '/assets/images/A Big Step Forward_ New Breakthrough Could Lead to Cleaner Hydrogen Energy.jfif'
    }
  ];

  return (
    <div className="solutions-page">
      <section className="solutions-hero">
        <div className="solutions-hero-background">
          <img src="/assets/images/Hydrogen manifesto introduced at The smarter E Europe Restart 2021.jfif" alt="Solutions" />
        </div>
        <div className="solutions-hero-overlay"></div>
        <div className="container">
          <motion.div
            className="solutions-hero-content"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="solutions-hero-title">Our Solutions</h1>
            <p className="solutions-hero-subtitle">
              Tailored Hydrogen Solutions for Every Industry
            </p>
          </motion.div>
        </div>
      </section>

      <section className="solutions-intro section">
        <div className="container">
          <motion.div
            className="solutions-intro-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title text-center">Transforming Industries with Clean Hydrogen</h2>
            <p className="solutions-intro-text">
              SYNTEC-FUEL's silicon-based hydrogen technology provides safe, efficient, and cost-effective
              solutions across multiple industries. Our innovative approach eliminates the challenges of
              traditional hydrogen storage and transport, making clean energy accessible for everyone.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="solutions-grid-section section">
        <div className="container">
          <div className="solutions-grid">
            {solutions.map((solution, index) => (
              <motion.div
                key={index}
                className="solution-card"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <div className="solution-image">
                  <img src={solution.image} alt={solution.title} />
                  <div className="solution-image-overlay">
                    <div className="solution-icon">{solution.icon}</div>
                  </div>
                </div>
                <div className="solution-content">
                  <h3>{solution.title}</h3>
                  <p>{solution.description}</p>
                  <div className="solution-benefits">
                    <h4>Key Benefits:</h4>
                    <ul>
                      {solution.benefits.map((benefit, idx) => (
                        <li key={idx}>{benefit}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {!loading && images.length > 0 && (
        <section className="solutions-gallery section">
          <div className="container">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="section-title text-center">Solution Highlights</h2>
            </motion.div>

            <div className="gallery-grid">
              {images.map((img, index) => (
                <motion.div
                  key={index}
                  className="gallery-item"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05 }}
                >
                  <img
                    src={imageService.getImageUrl(img.filename)}
                    alt={img.title}
                    onError={(e) => {
                      e.target.src = '/assets/images/placeholder.txt';
                    }}
                  />
                  <div className="gallery-item-overlay">
                    <h4>{img.title}</h4>
                    <p>{img.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="solutions-cta section">
        <div className="container">
          <motion.div
            className="solutions-cta-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2>Ready to Implement SYNTEC-FUEL in Your Industry?</h2>
            <p>Contact our team to discuss how our silicon-based hydrogen solutions can transform your operations.</p>
            <div className="cta-buttons">
              <a href="/contact" className="btn btn-primary">Get Started</a>
              <a href="/technology" className="btn btn-secondary">Learn More</a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Solutions;

