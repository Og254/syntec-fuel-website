import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaRocket, FaLightbulb, FaUsers, FaGlobe } from 'react-icons/fa';
import './AboutUs.css';

const AboutUs = () => {
  const values = [
    {
      icon: <FaRocket />,
      title: 'Innovation',
      description: 'Pioneering silicon-based hydrogen technology for a sustainable future',
    },
    {
      icon: <FaLightbulb />,
      title: 'Excellence',
      description: 'Committed to the highest standards in research and development',
    },
    {
      icon: <FaUsers />,
      title: 'Collaboration',
      description: 'Working together with partners worldwide to advance clean energy',
    },
    {
      icon: <FaGlobe />,
      title: 'Sustainability',
      description: 'Dedicated to creating a zero-emission energy future',
    },
  ];

  return (
    <div className="about-us">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="about-hero-background">
          <img src="/assets/images/DOE allocates $750 mn to advance clean hydrogen technology.jfif" alt="About Syntec Fuel" />
          <div className="about-hero-overlay"></div>
        </div>
        <div className="container">
          <motion.div
            className="about-hero-content"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="about-hero-title">About Syntec Fuel</h1>
            <p className="about-hero-subtitle">
              Revolutionizing the hydrogen economy with silicon-based technology
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="mission-statement-section section">
        <div className="container">
          <motion.div
            className="mission-statement-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="mission-statement-text">
              Our mission is to revolutionize the hydrogen economy through innovative silicon-based
              technology, making clean energy safe, efficient, and economically viable for global adoption.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="story-section section">
        <div className="container">
          <div className="story-grid">
            <motion.div
              className="story-content"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="section-title">Silicon: An Inexhaustible Carbon Substitute</h2>
              <div className="story-text">
                <p>
                  People are generally not aware that we have been living in a hydrogen age since
                  the beginning of human economic activity. Our entire industrial society is based
                  on the production, i.e. conversion of hydrogen-containing fuels (fossil fuels)
                  into useful energy.
                </p>
                <p>
                  In fuel, a hydrocarbon molecule, usually Octane (C₈H₁₈), hydrogen is bound to
                  carbon and releases the kinetic or electrical energy, that we humans urgently need,
                  when it is converted into CO₂ plus H₂O (vapor). During this process, hydrogen and
                  carbon are bonding with oxygen to H₂O and CO₂. The resulting CO₂ climate problem
                  is well known. In this context, it would be more correct to speak of a
                  <strong> "PURE HYDROGEN AGE"</strong>.
                </p>
                <div className="chemical-formula">
                  <strong>C₈H₁₈ + O₂ → CO₂ + H₂O + Energy</strong>
                </div>
                <p>
                  Our industrial society now faces the vital and therefore extremely exciting task
                  of making this process CO₂ emission-free. Globally and prompt!
                </p>
                <p>
                  This is where our technology comes in. We use sand SiO₂, more precisely the silicon
                  (Si) contained in it, as a bonding medium. To put it simply, we tear the oxygen from
                  the Si to attach H₂ to the abandoned Si atom. <strong>SYNTEC-FUEL (S₈H₁₈)</strong> is
                  born in our reactors.
                </p>
                <p>
                  When converting SYNTEC-FUEL (S₈H₁₈), into useful energy, preferably in Fuel Cells
                  to electricity, it can (in absence of carbon) not release CO₂, but SiO₂. The Si
                  atom freed from hydrogen looks for the binding partner oxygen, similar to the
                  aforementioned Carbon atom.
                </p>
                <div className="chemical-formula highlight">
                  <strong>S₈H₁₈ + O₂ → SiO₂ + H₂O + Energy</strong>
                </div>
                <p>
                  There is a number of technical approaches attaching hydrogen to solid or liquid
                  carriers. Methane, Boron, Aluminium... to name just a few examples. None of them
                  are so strikingly simple and rely on, according to human judgment, unlimited
                  resources.
                </p>
              </div>
            </motion.div>

            <motion.div
              className="story-image"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <img src="/assets/images/istockphoto-2209739180-1024x1024.jpg" alt="Technology" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Technology Explanation Section */}
      <section className="tech-explanation-section section">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title text-center">The Science Behind Our Solution</h2>
          </motion.div>

          <div className="tech-explanation-grid">
            <motion.div
              className="tech-points"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="tech-point">
                <h3>The Hydrogen Age Reality</h3>
                <p>
                  Our entire industrial society is based on hydrogen-containing fuels. In traditional
                  fuel, hydrogen is bound to carbon in molecules like Octane (C₈H₁₈), releasing energy
                  when converted to CO₂ and H₂O. The CO₂ climate problem is the unfortunate result.
                </p>
              </div>

              <div className="tech-point">
                <h3>Silicon: The Game Changer</h3>
                <p>
                  We use sand SiO₂ - specifically the silicon (Si) contained in it - as our bonding
                  medium. We extract oxygen from Si and attach H₂ to the silicon atom, creating
                  <strong> SYNTEC-FUEL (S₈H₁₈)</strong> in our reactors.
                </p>
              </div>

              <div className="tech-point">
                <h3>Zero Carbon Emissions</h3>
                <p>
                  When SYNTEC-FUEL (S₈H₁₈) is converted to energy in fuel cells, it cannot release
                  CO₂ because there's no carbon present. Instead, it produces only SiO₂ - returning
                  silicon to its natural sand form.
                </p>
              </div>
            </motion.div>

            <motion.div
              className="chemical-process-visual"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="process-card">
                <div className="process-step">
                  <span className="formula">SiO₂</span>
                  <span className="arrow">→</span>
                  <span className="formula">Si + H₂</span>
                  <span className="arrow">→</span>
                  <span className="formula highlight">S₈H₁₈</span>
                </div>
                <p className="process-label">Sand to Silicon to SYNTEC-FUEL</p>
              </div>

              <div className="process-card energy">
                <div className="process-step">
                  <span className="formula highlight">S₈H₁₈</span>
                  <span className="arrow">→</span>
                  <span className="energy-icon">⚡</span>
                  <span className="plus">+</span>
                  <span className="formula">SiO₂</span>
                </div>
                <p className="process-label">Clean Energy + Sand (No CO₂!)</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="values-section section">
        <div className="container">
          <motion.div
            className="section-header text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">Our Values</h2>
            <p className="section-subtitle">
              Guiding principles that drive our mission forward
            </p>
          </motion.div>

          <div className="values-grid">
            {values.map((value, index) => (
              <motion.div
                key={index}
                className="value-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -10 }}
              >
                <div className="value-icon">{value.icon}</div>
                <h3 className="value-title">{value.title}</h3>
                <p className="value-description">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="mission-section section">
        <div className="container">
          <motion.div
            className="mission-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="section-title text-center">Our Mission</h2>
            <p className="mission-text">
              At Syntec Fuel, we are committed to revolutionizing the energy industry through 
              innovative silicon-based hydrogen technology. Our mission is to provide safe, 
              efficient, and cost-effective solutions for hydrogen storage and transport, 
              enabling a sustainable future for generations to come.
            </p>
            <p className="mission-text">
              We believe that the transition to clean energy should not compromise on safety, 
              efficiency, or affordability. By leveraging silicon—one of the most abundant 
              elements on Earth—we've created a breakthrough technology that addresses the 
              fundamental challenges of the hydrogen economy.
            </p>
            <div className="mission-cta">
              <Link to="/meet-the-team" className="btn btn-primary">
                Meet Our Team
              </Link>
              <Link to="/technology" className="btn btn-secondary">
                Our Technology
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Journey Section */}
      <section className="journey-section section">
        <div className="container">
          <motion.div
            className="section-header text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">Our Journey</h2>
            <p className="section-subtitle">
              From concept to reality: Building the future of clean energy
            </p>
          </motion.div>

          <div className="journey-timeline">
            {[
              {
                year: 'Research',
                title: 'Breakthrough Discovery',
                description: 'Identified silicon as the ideal hydrogen carrier',
              },
              {
                year: 'Development',
                title: 'Technology Refinement',
                description: 'Perfected the SYNTEC-FUEL (S₈H₁₈) process',
              },
              {
                year: 'Testing',
                title: 'Validation & Safety',
                description: 'Rigorous testing and safety certification',
              },
              {
                year: 'Launch',
                title: 'Market Introduction',
                description: 'Bringing clean hydrogen to the world',
              },
            ].map((milestone, index) => (
              <motion.div
                key={index}
                className="timeline-item"
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
              >
                <div className="timeline-marker"></div>
                <div className="timeline-content">
                  <div className="timeline-year">{milestone.year}</div>
                  <h3 className="timeline-title">{milestone.title}</h3>
                  <p className="timeline-description">{milestone.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="about-cta-section">
        <div className="container">
          <motion.div
            className="about-cta-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="cta-title">Join Us in Shaping the Future</h2>
            <p className="cta-text">
              Be part of the hydrogen revolution. Contact us to learn how Syntec Fuel can 
              transform your energy solutions.
            </p>
            <Link to="/contact" className="btn btn-primary btn-large">
              Get in Touch
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;

