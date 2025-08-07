import React, { useState, useEffect } from 'react';
import './LandingPage.css';

const productDetails = {
  'Instrumentation': {
    title: 'Instrumentation',
    subtitle: 'Transmitter, Pneumatic Instrument, Control Valve, etc.',
    description: 'Advanced instrumentation solutions for precise measurement and control in industrial processes',
    features: [
      'High-precision transmitters',
      'Smart pneumatic control systems',
      'Advanced control valve technology',
      'Digital communication protocols',
      'Self-diagnostics capabilities',
      'Remote monitoring features'
    ],
    applications: [
      'Process control',
      'Flow measurement',
      'Pressure monitoring',
      'Temperature control',
      'Level detection',
      'Industrial automation'
    ]
  },
  'Power Control Centers (PCC)': {
    title: 'Power Control Centers (PCC)',
    description: 'Centralized power distribution and control systems for industrial applications',
    features: [
      'Load distribution efficiency',
      'Advanced protection mechanisms',
      'Real-time monitoring capabilities',
      'Integrated safety features',
      'Fault detection and prevention',
      'Energy optimization'
    ],
    applications: [
      'Manufacturing plants',
      'Power generation units',
      'Industrial facilities',
      'Commercial buildings',
      'Data centers',
      'Infrastructure projects'
    ]
  },
  'Motor Control Centers (MCCs)': {
    title: 'Motor Control Centers (MCCs)',
    description: 'Comprehensive motor management and control solutions',
    features: [
      'Centralized motor control',
      'Advanced protection systems',
      'Variable frequency drives',
      'Intelligent motor management',
      'Remote monitoring capabilities',
      'Energy efficiency features'
    ],
    applications: [
      'Industrial automation',
      'Manufacturing processes',
      'Conveyor systems',
      'Pump stations',
      'HVAC systems',
      'Material handling'
    ]
  },
  'AC / DC Motors': {
    title: 'AC / DC Motors',
    description: 'High-performance electric motors for various industrial applications',
    features: [
      'High efficiency ratings',
      'Variable speed control',
      'Robust construction',
      'Low maintenance design',
      'Multiple mounting options',
      'Thermal protection'
    ],
    applications: [
      'Industrial drives',
      'Conveyor systems',
      'Pumping stations',
      'Ventilation systems',
      'Machine tools',
      'Production lines'
    ]
  },
  'Automatic Power Factor Controller Panels': {
    title: 'Automatic Power Factor Controller Panels',
    description: 'Smart power factor correction systems for optimal energy efficiency',
    features: [
      'Automatic power factor correction',
      'Real-time monitoring',
      'Harmonic filtering',
      'LCD display interface',
      'Multiple stage control',
      'Protection features'
    ],
    applications: [
      'Industrial facilities',
      'Commercial buildings',
      'Power distribution systems',
      'Manufacturing plants',
      'Data centers',
      'Infrastructure projects'
    ]
  },
  'Upgradation & Retrofitting of Panel Systems': {
    title: 'Upgradation & Retrofitting of Panel Systems',
    description: 'Modernization solutions for existing electrical systems',
    features: [
      'System analysis and planning',
      'Modern component integration',
      'Enhanced safety features',
      'Improved efficiency',
      'Digital monitoring capabilities',
      'Extended system life'
    ],
    applications: [
      'Legacy industrial systems',
      'Older manufacturing facilities',
      'Power distribution upgrades',
      'Control system modernization',
      'Safety system improvements',
      'Energy efficiency projects'
    ]
  },
  'Repairing & Service: VFD, DC Drive cards, PLC, HMI': {
    title: 'Repairing & Service: VFD, DC Drive cards, PLC, HMI',
    description: 'Comprehensive repair and maintenance services for industrial automation equipment',
    features: [
      'Expert diagnostics',
      'Component-level repairs',
      'Firmware updates',
      'Performance optimization',
      'Preventive maintenance',
      'Emergency support'
    ],
    applications: [
      'Industrial automation systems',
      'Drive system maintenance',
      'PLC troubleshooting',
      'HMI repairs',
      'Control system servicing',
      'Equipment upgrades'
    ]
  },
  'Cable Laying, Termination, Switchyard Electrical Work': {
    title: 'Cable Laying, Termination, Switchyard Electrical Work',
    description: 'Professional electrical infrastructure installation and maintenance services',
    features: [
      'Professional cable installation',
      'High-quality terminations',
      'Switchyard construction',
      'Safety compliance',
      'Testing and certification',
      'Maintenance services'
    ],
    applications: [
      'Industrial facilities',
      'Power distribution networks',
      'Switchyards',
      'Substations',
      'Commercial buildings',
      'Infrastructure projects'
    ]
  }
};

const heroImages = [
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80', // Blue abstract
  'https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=900&q=80', // Blue geometric
  'https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=900&q=80', // Blue digital
  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=900&q=80', // Blue wavy lines (repeat for effect)
];

const Modal = ({ product, onClose }) => {
  if (!product) return null;
  
  // Ensure all arrays exist with defaults
  const features = product.features || [];
  const applications = product.applications || [];
  const brands = product.brands || [];
  
  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>&times;</button>
        
        <div className="modal-main">
          <h2>{product.title}</h2>
          {product.subtitle && <p className="modal-subtitle">{product.subtitle}</p>}
          
          {brands.length > 0 && (
            <div className="modal-brands">
              {brands.map((brand, index) => (
                <span key={index} className="brand-tag">{brand}</span>
              ))}
            </div>
          )}
          
          <p className="modal-description">{product.description}</p>
          
          {features.length > 0 && (
            <div className="modal-section">
              <h3>Key Features</h3>
              <div className="feature-grid">
                {features.map((feature, index) => (
                  <div key={index} className="feature-item">
                    <div className="feature-icon">✓</div>
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
          
          {applications.length > 0 && (
            <div className="modal-section">
              <h3>Applications</h3>
              <div className="feature-grid">
                {applications.map((app, index) => (
                  <div key={index} className="feature-item">
                    <div className="feature-icon">→</div>
                    <span>{app}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
        
        <div className="modal-sidebar">
          <div className="tech-spec-box">
            <h4>Technical Specifications</h4>
            <div className="tech-spec-item">
              <span>Voltage Range</span>
              <span>220-440V AC</span>
            </div>
            <div className="tech-spec-item">
              <span>Protection Class</span>
              <span>IP54/IP65</span>
            </div>
            <div className="tech-spec-item">
              <span>Control System</span>
              <span>PLC/SCADA</span>
            </div>
            <div className="tech-spec-item">
              <span>Certification</span>
              <span>ISO 9001:2015</span>
            </div>
          </div>
          
          <div className="modal-contact">
            <h4>Need More Information?</h4>
            <p>Contact our technical team for detailed specifications and customization options</p>
            <a href="#contact" className="modal-contact-btn" onClick={onClose}>Contact Us</a>
          </div>
        </div>
      </div>
    </div>
  );
};

const LandingPage = () => {
  const [currentImage, setCurrentImage] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="landing-page">
      {/* Header */}
      <header className="header">
        <div className="logo-placeholder">LOGO</div>
        <nav className="nav">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#products">Products</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="header-contact">
          <span>+91-9411246406</span>
          <span>dynamics.deepakverma@gmail.com</span>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-image-slider">
          {heroImages.map((img, idx) => (
            <img
              key={img + idx}
              src={img}
              alt="Automation Hero"
              className={`hero-img${idx === currentImage ? ' active' : ''}`}
              style={{ left: `${(idx - currentImage) * 100}%` }}
            />
          ))}
        </div>
        <div className="hero-content">
          <h1>DYNAMICS AUTOMATION</h1>
          <p className="tagline">Committed to Complete Customer Satisfaction</p>
          <p className="intro">Dynamics Automation is an electrical & automation company providing innovative solutions for various industrial sectors, with expertise in Pulp & Paper, Sugar, Solar, and Printing Packaging.</p>
        </div>
      </section>

      {/* About Section */}
      <section className="about" id="about">
        <h2>About Us</h2>
        <p>We are committed to achieving complete customer satisfaction. Our Ghaziabad workshop is equipped for automation system design and manufacturing, including panels for Drives, PLCs (ABB, SIEMENS, ALLEN BRADLEY, MITSUBISHI), DCS, PCCs, MCCs, APFCs, and Motors. We also provide services and spares for Drives, PLCs, Solar, and more.</p>
      </section>

      {/* Products & Services Section */}
      <section className="products" id="products">
        <h2>Products We Deal In</h2>
        <div className="product-cards">
          {Object.keys(productDetails).map((key) => (
            <div 
              key={key} 
              className="product-card"
              onClick={() => setSelectedProduct(productDetails[key])}
            >
              {key}
            </div>
          ))}
          {selectedProduct && (
            <Modal 
              product={selectedProduct} 
              onClose={() => setSelectedProduct(null)}
            />
          )}
        </div>
      </section>

      {/* Applications Section */}
      <section className="applications" id="services">
        <h2>Applications</h2>
        <div className="application-cards">
          <div className="application-card">
            <h3>Sugar Applications</h3>
            <ul>
              <li>AC Drives for Sugar Milling</li>
              <li>Bagging Machine</li>
              <li>DC Drives for Centrifugal Machines</li>
              <li>PAN Automation</li>
              <li>Boiler & Mill Automation</li>
              <li>Turbine Electrical Metering Panel</li>
              <li>VFDs & DC Drives for Power Factor Control</li>
            </ul>
          </div>
          <div className="application-card">
            <h3>Rolling Mill Applications</h3>
            <ul>
              <li>DC Drives for Continuous Stand</li>
              <li>DC Drives for Inter Mill Stand</li>
              <li>DC Drives for Finish Mill Stand</li>
              <li>DC Drives for Flying Shear</li>
              <li>DC Drives for Tale Breaker</li>
              <li>AC Drives for Pinch Roll</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact" id="contact">
        <h2 className="contact-title">Contact Us</h2>
        <div className="contact-flex">
          <div className="contact-details">
            <p className="contact-name"><strong>DEEPAK VERMA</strong></p>
            <p>Director – Customer Support</p>
            <p>1067, Ramnagar, Arthala, Mohannagar Ghaziabad-201001</p>
            <p><span className="contact-icon">📞</span> +91-9411246406, 7906042050</p>
            <p><span className="contact-icon">✉️</span> dynamics.deepakverma@gmail.com</p>
          </div>
          <div className="contact-image">
            <img src="/Support_Hero.webp" alt="Support Hero" />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <span>&copy; {new Date().getFullYear()} Dynamics Automation. All rights reserved.</span>
          <span>Quality Policy: We are committed to our present and future customers regarding the quality of our products and customer support.</span>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;