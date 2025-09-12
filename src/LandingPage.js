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



const Modal = ({ product, onClose }) => {
  if (!product) return null;
  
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
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isScrolling, setIsScrolling] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isVisible, setIsVisible] = useState(false);

  // Smooth scroll function
  const scrollToSection = (elementId) => {
    setIsScrolling(true);
    const element = document.getElementById(elementId);
    if (element) {
      const headerOffset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });

      setTimeout(() => setIsScrolling(false), 1000);
    }
  };

  // Handle navigation clicks
  const handleNavClick = (e, sectionId) => {
    e.preventDefault();
    if (!isScrolling) {
      scrollToSection(sectionId);
      setIsMenuOpen(false);
      // Remove body scroll lock when menu closes
      document.body.classList.remove('menu-open');
    }
  };

  // Handle mobile menu toggle
  const handleMenuToggle = () => {
    const newMenuState = !isMenuOpen;
    setIsMenuOpen(newMenuState);
    
    // Toggle body scroll lock
    if (newMenuState) {
      document.body.classList.add('menu-open');
    } else {
      document.body.classList.remove('menu-open');
    }
  };

  // Intersection Observer for animations
  useEffect(() => {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -20% 0px' }
    );

    // Function to observe headings
    const observeHeadings = () => {
      const headingNodes = document.querySelectorAll('.section-header');
      headingNodes.forEach((node) => {
        sectionObserver.observe(node);
        // Check if element is already in view on page load
        const rect = node.getBoundingClientRect();
        const isInView = rect.top < window.innerHeight && rect.bottom > 0;
        if (isInView) {
          node.classList.add('in-view');
        }
      });
    };

    // Initial observation
    observeHeadings();

    // Re-observe after a short delay to ensure elements are rendered
    const timeoutId = setTimeout(observeHeadings, 100);

    return () => {
      sectionObserver.disconnect();
      clearTimeout(timeoutId);
    };
  }, []);

  // Active section tracking
  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll('section, footer');
      const scrollPosition = window.scrollY + 150; // Increased offset for better detection

      let currentSection = 'home';

      sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.id;

        // Check if we're at the very bottom of the page (footer)
        if (scrollPosition + window.innerHeight >= document.documentElement.scrollHeight - 50) {
          currentSection = 'footer';
        }
        // Check if current scroll position is within this section
        else if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
          currentSection = sectionId;
        }
      });

      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Check initial position

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Parallax scrolling effect and image error handling
  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    // Handle image loading errors
    const handleImageError = (e) => {
      const img = e.target;
      const cardImage = img.closest('.card-image');
      if (cardImage) {
        cardImage.classList.add('image-error');
        img.style.display = 'none';
      }
    };

    // Add error handlers to all images
    const images = document.querySelectorAll('.card-image img');
    images.forEach(img => {
      img.addEventListener('error', handleImageError);
    });

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    return () => {
       window.removeEventListener('scroll', handleScroll);
       images.forEach(img => {
         img.removeEventListener('error', handleImageError);
       });
     };
   }, []);



  // Initial animation
  useEffect(() => {
    setIsVisible(true);
  }, []);

  // Cleanup body scroll lock on unmount
  useEffect(() => {
    return () => {
      document.body.classList.remove('menu-open');
    };
  }, []);

  // Close menu on escape key
  useEffect(() => {
    const handleEscapeKey = (event) => {
      if (event.key === 'Escape' && isMenuOpen) {
        setIsMenuOpen(false);
        document.body.classList.remove('menu-open');
      }
    };

    document.addEventListener('keydown', handleEscapeKey);
    return () => document.removeEventListener('keydown', handleEscapeKey);
  }, [isMenuOpen]);

  return (
    <div className={`landing-page ${isVisible ? 'visible' : ''}`}>
      {/* Header */}
      <header className={`header ${scrollY > 100 ? 'scrolled' : ''}`}>
        <div className="logo">
          <img src="/dynamic-logo.png" alt="Dynamics Automation Logo" />
        </div>
        
        <nav className={`nav ${isMenuOpen ? 'open' : ''}`}>
          <a 
            href="#home" 
            onClick={(e) => handleNavClick(e, 'home')}
            className={activeSection === 'home' ? 'active' : ''}
          >
            Home
          </a>
          <a 
            href="#about" 
            onClick={(e) => handleNavClick(e, 'about')}
            className={activeSection === 'about' ? 'active' : ''}
          >
            About
          </a>
          <a 
            href="#products" 
            onClick={(e) => handleNavClick(e, 'products')}
            className={activeSection === 'products' ? 'active' : ''}
          >
            Products
          </a>
          <a 
            href="#services" 
            onClick={(e) => handleNavClick(e, 'services')}
            className={activeSection === 'services' ? 'active' : ''}
          >
            Services
          </a>
          <a 
            href="#footer" 
            onClick={(e) => handleNavClick(e, 'footer')}
            className={activeSection === 'footer' ? 'active' : ''}
          >
            Reach Us
          </a>

        </nav>

        <div className="header-contact">
          <span className="contact-phone">+91-9411246406</span>
          <span className="contact-email">dynamics.deepakverma@gmail.com</span>
        </div>

        <button 
          className={`mobile-menu-btn ${isMenuOpen ? 'open' : ''}`}
          onClick={handleMenuToggle}
          aria-label="Toggle mobile menu"
          aria-expanded={isMenuOpen}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </header>

      {/* Mobile Menu Overlay */}
      <div 
        className={`mobile-menu-overlay ${isMenuOpen ? 'open' : ''}`}
        onClick={() => {
          setIsMenuOpen(false);
          document.body.classList.remove('menu-open');
        }}
      ></div>

      {/* Hero Section */}
      <section className="hero" id="home">
        <div className="hero-background">
          <div className="hero-overlay"></div>
        </div>
        
        <div className="hero-content">
          <h1 className="hero-title">
            <span className="title-line">DYNAMICS</span>
            <span className="title-line">AUTOMATION</span>
          </h1>
          <p className="tagline">Committed to Complete Customer Satisfaction</p>
          <p className="intro">Dynamics Automation is an electrical & automation company providing innovative solutions for various industrial sectors, with expertise in Pulp & Paper, Sugar, Solar, and Printing Packaging.</p>
          
          <div className="hero-cta">
            <button className="cta-btn primary" onClick={() => scrollToSection('products')}>
              Explore Products
            </button>
          </div>
        </div>

        <div className="scroll-indicator">
          <div className="scroll-circle">
            <span>SCROLL</span>
          </div>
          <div className="scroll-line"></div>
        </div>
      </section>

      {/* About Section */}
      <section className="about" id="about">
        <div className="container">
          <div className="section-header">
        <h2>About Us</h2>
            <p className="section-subtitle">Your Trusted Partner in Industrial Automation</p>
          </div>
          
          <div className="about-content">
            <div className="about-text">
              <p><strong>Dynamics Automation</strong> is an Electrical & Automation company, formed to provide reliable automation solutions to various industrial sectors with a thrust in Pulp & Paper, Sugar, Solar, and Printing & Packaging.</p>
              <p>We are committed to achieving complete customer satisfaction. Our Ghaziabad workshop houses a complete automation system design and manufacturing facility for panels of Drives, PLCs (ABB, SIEMENS, ALLEN BRADLEY, MITSUBISHI), DCS, PCCs, MCCs, APFCs, and Motors.</p>
              <p>Dynamics also deals in Motors, Drives (DC/AC) spares, PLCs, Solar plates, and provides services in Drives, PLCs, and Solar systems.</p>
              <p>We undertake retrofit jobs and provide solutions for challenges in existing systems, leveraging comprehensive knowledge and experience of the latest trends in automation such as Ethernet, Profibus, Profinet, and OPC. We also develop custom-built SCADA and reporting packages based on Visual Basic and OPC clients that can integrate with standard products as well as existing plant systems.</p>

              <ul className="about-list">
                <li className="about-item"><span className="dot"></span><span>Industry focus: Pulp & Paper, Sugar, Solar, Printing & Packaging</span></li>
                <li className="about-item"><span className="dot"></span><span>In-house design and manufacturing for panels: Drives, PLCs, DCS, PCCs, MCCs, APFCs, Motors</span></li>
                <li className="about-item"><span className="dot"></span><span>Brands competency: ABB, SIEMENS, ALLEN BRADLEY, MITSUBISHI</span></li>
                <li className="about-item"><span className="dot"></span><span>Services and spares for Drives, PLCs, and Solar systems</span></li>
                <li className="about-item"><span className="dot"></span><span>Retrofit expertise and seamless integration with existing systems</span></li>
                <li className="about-item"><span className="dot"></span><span>Custom SCADA and reporting solutions using Visual Basic and OPC clients</span></li>
              </ul>
            </div>
            
            <div className="about-image">
              <div className="workshop-image">
                <img src="/intro-image.jpg" alt="Our Workshop - Dynamics Automation" />
                <div className="image-overlay">
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products & Services Section */}
      <section className="products" id="products">
        <div className="container">
          <div className="section-header">
        <h2>Products We Deal In</h2>
            <p className="section-subtitle">Comprehensive Industrial Automation Solutions</p>
          </div>
          
        <div className="product-cards">
          {Object.keys(productDetails).map((key) => (
            <div 
              key={key} 
              className="product-card"
              onClick={() => setSelectedProduct(productDetails[key])}
            >
                <div className="card-content">
                  <div className="card-icon">⚙️</div>
                  <h3>{key}</h3>
                  <p>Click to learn more about our {key.toLowerCase()} solutions</p>
                  <div className="card-arrow">→</div>
                </div>
                <div className="card-overlay">
                  <button className="view-btn">
                    <span>→</span>
                    <span>VIEW</span>
                  </button>
                </div>
            </div>
          ))}
          {selectedProduct && (
            <Modal 
              product={selectedProduct} 
              onClose={() => setSelectedProduct(null)}
            />
          )}
          </div>
        </div>
      </section>

      {/* Applications Section */}
      <section className="applications" id="services">
        <div className="container">
          <div className="section-header">
            <h2>Our Applications</h2>
            <p className="section-subtitle">Specialized Solutions for Every Industry</p>
          </div>
          
          {/* Sugar Applications Section */}
          <div 
            className="applications-section sugar-applications"
            style={{
              transform: `translateY(${Math.min(50, Math.max(0, scrollY * 0.03))}px)`,
            }}
          >
            <h3>Sugar Applications</h3>
            <div className="applications-grid">
              <div className="application-card">
                <div className="card-image">
                  <img src="https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=400&q=80" alt="AC Drives for Sugar Milling" />
                </div>
                <h4>AC Drives for Sugar Milling Applications</h4>
              </div>
              
              <div className="application-card">
                <div className="card-image">
                  <img src="https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?auto=format&fit=crop&w=400&q=80" alt="Bagging Machine" />
                </div>
                <h4>Bagging Machine</h4>
              </div>
              
              <div className="application-card">
                <div className="card-image">
                  <img src="https://images.unsplash.com/photo-1518709268805-4e9042af2176?auto=format&fit=crop&w=400&q=80" alt="DC Drives with Automation for Centrifugal Machines" />
                </div>
                <h4>DC Drives with Automation for Centrifugal Machines</h4>
              </div>
              
              <div className="application-card">
                <div className="card-image">
                  <img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=400&q=80" alt="Repairing Work / Job Work / Supply" />
                </div>
                <h4>Repairing Work / Job Work / Supply</h4>
              </div>
              
              <div className="application-card">
                <div className="card-image">
                  <img src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=400&q=80" alt="AC/DC Drives Power Card, Control Card, Field Card" />
                </div>
                <h4>AC/DC Drives Power Card, Control Card, Field Card (All Makes)</h4>
              </div>
              
              <div className="application-card">
                <div className="card-image">
                  <img src="https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?auto=format&fit=crop&w=400&q=80" alt="IGBT of All Makes Drives" />
                </div>
                <h4>IGBT of All Makes Drives</h4>
              </div>
              
              <div className="application-card">
                <div className="card-image">
                  <img src="https://images.unsplash.com/photo-1518709268805-4e9042af2176?auto=format&fit=crop&w=400&q=80" alt="Any Type of PLC, Controller" />
                </div>
                <h4>Any Type of PLC, Controller</h4>
              </div>
              
              <div className="application-card">
                <div className="card-image">
                  <img src="https://images.unsplash.com/photo-1565008447742-97f6f38c985c?auto=format&fit=crop&w=400&q=80" alt="AC/DC Complete Drive of All Makes" />
                </div>
                <h4>AC/DC Complete Drive of All Makes</h4>
              </div>
              
              <div className="application-card">
                <div className="card-image">
                  <img src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=400&q=80" alt="All Makes Breaker" />
                </div>
                <h4>All Makes Breaker</h4>
              </div>
              
              <div className="application-card">
                <div className="card-image">
                  <img src="https://images.unsplash.com/photo-1586864387967-d02ef85d93e8?auto=format&fit=crop&w=400&q=80" alt="Pan Automation" />
                </div>
                <h4>Pan Automation</h4>
              </div>
              
              <div className="application-card">
                <div className="card-image">
                  <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=400&q=80" alt="Boiler Automation with All Instruments & Electrical Panel Erection and Commissioning" />
                </div>
                <h4>Boiler Automation with All Instruments & Electrical Panel Erection and Commissioning (Triveni Sugars, DCM Cement, etc.)</h4>
              </div>
              
              <div className="application-card">
                <div className="card-image">
                  <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=400&q=80" alt="Mill Automation with All Instruments & Electrical Panel Erection and Commissioning" />
                </div>
                <h4>Mill Automation with All Instruments & Electrical Panel Erection and Commissioning</h4>
              </div>
              
              <div className="application-card">
                <div className="card-image">
                  <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=400&q=80" alt="Turbine Electrical Metering Panel & Instruments Panel Erection and Commissioning" />
                </div>
                <h4>Turbine Electrical Metering Panel & Instruments Panel Erection and Commissioning (Triveni Sugars, DCM Cement, etc.)</h4>
              </div>
              
              <div className="application-card">
                <div className="card-image">
                  <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=400&q=80" alt="VFDs and DC Drive for Other Applications & Power Factor Control Panel" />
                </div>
                <h4>VFDs and DC Drive for Other Applications & Power Factor Control Panel</h4>
              </div>
              
              <div className="application-card">
                <div className="card-image">
                  <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=400&q=80" alt="Thyristor, Fuse, DC Tachogenerator, Proximity, Limit Switch, Transmitter, and Field Instruments" />
                </div>
                <h4>Thyristor, Fuse, DC Tachogenerator, Proximity, Limit Switch, Transmitter, and Field Instruments</h4>
              </div>
            </div>
          </div>
          
          {/* Rolling Mill Applications Section */}
          <div 
            className="applications-section rolling-mill-applications"
            style={{
              transform: `translateY(${Math.min(30, Math.max(0, scrollY * 0.02))}px)`,
            }}
          >
            <h3>Rolling Mill Applications</h3>
            <div className="applications-grid">
              <div className="application-card">
                <div className="card-image">
                  <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=400&q=80" alt="DC Drives for Continuous Stand Application" />
                </div>
                <h4>DC Drives for Continuous Stand Application</h4>
              </div>
              
              <div className="application-card">
                <div className="card-image">
                  <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=400&q=80" alt="DC Drives for Inter Mill Stand Application" />
                </div>
                <h4>DC Drives for Inter Mill Stand Application</h4>
              </div>
              
              <div className="application-card">
                <div className="card-image">
                  <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=400&q=80" alt="DC Drives for Finish Mill Stand Application" />
                </div>
                <h4>DC Drives for Finish Mill Stand Application</h4>
              </div>
              
              <div className="application-card">
                <div className="card-image">
                  <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=400&q=80" alt="DC Drives for Flying Shear Application" />
                </div>
                <h4>DC Drives for Flying Shear Application</h4>
              </div>
              
              <div className="application-card">
                <div className="card-image">
                  <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=400&q=80" alt="DC Drives for Tail Breaker Application" />
                </div>
                <h4>DC Drives for Tail Breaker Application</h4>
              </div>
              
              <div className="application-card">
                <div className="card-image">
                  <img src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=400&q=80" alt="AC Drives for Pinch Roll Application" />
                </div>
                <h4>AC Drives for Pinch Roll Application</h4>
              </div>
          </div>
          </div>
        </div>
      </section>



      {/* Footer */}
      <footer className="footer" id="footer">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-logo">
              <img src="/dynamic-logo.png" alt="Dynamics Automation" />
            </div>
            <p>Your trusted partner in industrial automation solutions</p>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#home">Home</a></li>
              <li><a href="#about">About</a></li>
              <li><a href="#products">Products</a></li>
              <li><a href="#services">Services</a></li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Contact Info</h4>
            <p>+91-9411246406</p>
            <p>dynamics.deepakverma@gmail.com</p>
            <p>Ghaziabad, Uttar Pradesh</p>
          </div>
          
          <div className="footer-section">
            <h4>Quality Policy</h4>
            <p>We are committed to our present and future customers regarding the quality of our products and customer support.</p>
          </div>
        </div>
        
        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} Dynamics Automation. All rights reserved.</span>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;