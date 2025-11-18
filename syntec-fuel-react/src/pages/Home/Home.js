import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FaArrowRight, FaAtom, FaLeaf, FaIndustry, FaBolt } from 'react-icons/fa';
import './Home.css';

const Home = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const heroRef = useRef(null);

  // Parallax scroll effect
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 800], [0, 200]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);
  const scale = useTransform(scrollY, [0, 400], [1, 1.1]);

  // Mouse move effect
  useEffect(() => {
    const handleMouseMove = (e) => {
      if (heroRef.current) {
        const rect = heroRef.current.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
        const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
        setMousePosition({ x: x * 30, y: y * 30 });
      }
    };

    const heroElement = heroRef.current;
    if (heroElement) {
      heroElement.addEventListener('mousemove', handleMouseMove);
    }

    return () => {
      if (heroElement) {
        heroElement.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, []);

  const features = [
    {
      icon: <FaAtom />,
      title: 'Silicon-Based Technology',
      description: 'Revolutionary use of silicon as an inexhaustible carbon substitute for hydrogen storage',
    },
    {
      icon: <FaLeaf />,
      title: 'Zero CO₂ Emissions',
      description: 'Clean energy conversion producing only SiO₂ (sand) as a byproduct',
    },
    {
      icon: <FaIndustry />,
      title: 'Industrial Scale',
      description: 'Scalable solutions for transport, storage, and energy applications',
    },
    {
      icon: <FaBolt />,
      title: 'Efficient Energy',
      description: 'Safe, cheap, and efficient energy carrier for the hydrogen economy',
    },
  ];

  const stats = [
    { value: '100%', label: 'Clean Energy' },
    { value: '0', label: 'CO₂ Emissions' },
    { value: '∞', label: 'Silicon Resources' },
    { value: 'S₈H₁₈', label: 'SYNTEC-FUEL' },
  ];

  const applications = [
    {
      title: 'Transportation',
      description: 'Clean hydrogen fuel for vehicles, ships, and aviation',
      image: '/assets/images/Synfuel_ synthetic fuel for cars and how it works.jfif',
    },
    {
      title: 'Industrial Power',
      description: 'Reliable energy for manufacturing and heavy industry',
      image: '/assets/images/DOE allocates $750 mn to advance clean hydrogen technology.jfif',
    },
    {
      title: 'Energy Storage',
      description: 'Safe and efficient hydrogen storage solutions',
      image: '/assets/images/A Big Step Forward_ New Breakthrough Could Lead to Cleaner Hydrogen Energy.jfif',
    },
  ];

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero-section" ref={heroRef}>
        <motion.div
          className="hero-background"
          style={{ y }}
        >
          <motion.img
            src="/assets/images/HOME PAGE.jfif"
            alt="Syntec Fuel Home"
            className="hero-bg-image"
            style={{
              x: mousePosition.x,
              y: mousePosition.y,
              scale,
            }}
            transition={{ type: "spring", stiffness: 50, damping: 20 }}
          />
          <div className="hero-overlay"></div>

          {/* Animated gradient overlay */}
          <motion.div
            className="hero-gradient-overlay"
            style={{ opacity }}
          />
        </motion.div>

        <div className="hero-particles">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className={`particle particle-${i}`}
              initial={{ opacity: 0, scale: 0 }}
              animate={{
                opacity: [0.2, 0.5, 0.2],
                scale: [1, 1.3, 1],
                y: [0, -40, 0],
              }}
              transition={{
                duration: 4 + (i % 5) * 0.5,
                repeat: Infinity,
                delay: i * 0.2,
                ease: "easeInOut",
              }}
            />
          ))}
        </div>

        <div className="container hero-container">
          <motion.div
            className="hero-content"
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              className="hero-badge"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
            >
              <span className="badge-text">Revolutionary Technology</span>
            </motion.div>

            <motion.h1
              className="hero-title"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
            >
              Empowering the <span className="gradient-text">Hydrogen Economy</span>
            </motion.h1>

            <motion.p
              className="hero-subtitle"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              We solved the challenge: transport and storage, with a safe, cheap and efficient 
              energy carrier using silicon as an inexhaustible carbon substitute.
            </motion.p>

            <motion.div
              className="hero-buttons"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.8 }}
            >
              <Link to="/technology" className="btn btn-primary">
                Discover Our Technology <FaArrowRight />
              </Link>
              <Link to="/contact" className="btn btn-outline">
                Get in Touch
              </Link>
            </motion.div>
          </motion.div>
        </div>

        <motion.div
          className="scroll-indicator"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <div className="scroll-line"></div>
          <span>Scroll to explore</span>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="features-section section">
        <div className="container">
          <motion.div
            className="section-header text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">Why Syntec Fuel?</h2>
            <p className="section-subtitle">
              Revolutionary silicon-based hydrogen technology for a sustainable future
            </p>
          </motion.div>

          <div className="features-grid">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="feature-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                whileHover={{ y: -10 }}
              >
                <div className="feature-icon">{feature.icon}</div>
                <h3 className="feature-title">{feature.title}</h3>
                <p className="feature-description">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="container">
          <div className="stats-grid">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="stat-card"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Showcase */}
      <section className="technology-showcase section">
        <div className="container">
          <div className="showcase-grid">
            <motion.div
              className="showcase-content"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="section-title">Silicon: An Inexhaustible Carbon Substitute</h2>
              <p className="showcase-text">
                People are generally not aware that we have been living in a hydrogen age since 
                the beginning of human economic activity. Our entire industrial society is based 
                on the production, i.e. conversion of hydrogen-containing fuels (fossil fuels) 
                into useful energy.
              </p>
              <p className="showcase-text">
                When we convert SYNTEC-FUEL (S₈H₁₈) into useful energy, preferably in Fuel Cells 
                to electricity, it can (in absence of carbon) not release CO₂, but SiO₂. The Si 
                atom freed from hydrogen looks for the binding partner oxygen, similar to the 
                aforementioned Carbon atom.
              </p>
              <Link to="/technology" className="btn btn-primary">
                Learn More <FaArrowRight />
              </Link>
            </motion.div>

            <motion.div
              className="showcase-image"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <img 
                src="/assets/images/istockphoto-2209739180-1024x1024.jpg" 
                alt="Hydrogen Technology" 
              />
              <div className="image-overlay">
                <div className="overlay-content">
                  <h3>SYNTEC-FUEL</h3>
                  <p>S₈H₁₈ → Energy + SiO₂</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Applications Section */}
      <section className="applications-section section">
        <div className="container">
          <motion.div
            className="section-header text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="section-title">Applications</h2>
            <p className="section-subtitle">
              Versatile hydrogen solutions for multiple industries
            </p>
          </motion.div>

          <div className="applications-grid">
            {applications.map((app, index) => (
              <motion.div
                key={index}
                className="application-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.6 }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="application-image">
                  <img src={app.image} alt={app.title} />
                  <div className="application-overlay">
                    <h3>{app.title}</h3>
                    <p>{app.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <motion.div
            className="cta-content"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="cta-title">Ready to Join the Hydrogen Revolution?</h2>
            <p className="cta-text">
              Discover how Syntec Fuel's silicon-based hydrogen technology can transform 
              your energy solutions. Contact us today to learn more.
            </p>
            <Link to="/contact" className="btn btn-primary btn-large">
              Get Started <FaArrowRight />
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Home;

