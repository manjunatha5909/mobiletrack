import { useState } from 'react';
import './App.css';
import {
  FaMobileAlt,
  FaTools,
  FaMicrochip,
  FaWhatsapp,
  FaCertificate,
  FaUserTie,
  FaBriefcase,
  FaCheckCircle,
  FaPhoneAlt,
  FaClock,
  FaArrowRight,
  FaVolumeUp,
  FaVolumeMute,
  FaBars,
  FaTimes,
  FaStore,
  FaLaptopCode,
  FaBolt,
  FaLayerGroup,
  FaCogs,
  FaSearch,
  FaChevronDown,
  FaChevronUp,
  FaPlus,
  FaMinus
} from 'react-icons/fa';
import TiltCard from './components/TiltCard';
import DemoModal from './components/DemoModal';
import { 
  playMechanicalClick, 
  playHoverTick, 
  playSuccessChime, 
  toggleSound, 
  isSoundEnabled 
} from './components/SoundEffects';

function App() {
  const [soundOn, setSoundOn] = useState(isSoundEnabled());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedDemo, setSelectedDemo] = useState(null);
  const [careerGoal, setCareerGoal] = useState('shop'); // 'shop' | 'technician'
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [openModules, setOpenModules] = useState({ 0: true }); // Module 01 open by default
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    course: 'Basic to Advanced Course',
    message: ''
  });

  const handleSoundToggle = () => {
    const newState = toggleSound();
    setSoundOn(newState);
  };

  const toggleModule = (index) => {
    playMechanicalClick();
    setOpenModules(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const toggleAllModules = () => {
    playMechanicalClick();
    const allOpen = modules.every((_, i) => openModules[i]);
    if (allOpen) {
      setOpenModules({});
    } else {
      const newOpen = {};
      modules.forEach((_, i) => { newOpen[i] = true; });
      setOpenModules(newOpen);
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    playSuccessChime();
    setFormSubmitted(true);
  };

  const scrollToContactWithCourse = (courseName) => {
    setFormData(prev => ({ ...prev, course: courseName }));
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // 6 Progressive Modules inside the single Basic to Advanced Course
  const modules = [
    {
      badge: "Module 01",
      title: "Foundation & Mobile Hardware",
      duration: "Weeks 1 - 2",
      difficulty: "Beginner",
      desc: "Master electronics fundamentals, component level testing, and smartphone anatomy.",
      topics: [
        "Basic Electronics",
        "Advanced Electronics",
        "Mobile Phone Sections",
        "Multimeter Usage",
        "Component Testing",
        "Power, Display, Network & Audio"
      ],
      tools: "Digital Multimeter, Precision Tweezers, Practice Motherboards"
    },
    {
      badge: "Module 02",
      title: "Hardware Diagnostics",
      duration: "Weeks 3 - 4",
      difficulty: "Intermediate",
      desc: "Deep dive into boot sequencing, DC power supply diagnosis, and power distribution rails.",
      topics: [
        "Power Distribution",
        "Charging & BMS",
        "Boot Sequence",
        "LDO, Boost & Buck Lines",
        "Display Section",
        "Network Section",
        "Audio Section"
      ],
      tools: "5A DC Power Supply, Rosin Dispenser, Thermal Camera"
    },
    {
      badge: "Module 03",
      title: "Software & Reprogramming",
      duration: "Week 5",
      difficulty: "Intermediate",
      desc: "Complete smartphone software unlocking, official stock ROM flashing, and repair tools.",
      topics: [
        "Mobile Software Basics",
        "Free & Paid Tools",
        "Drivers & Mobile Modes",
        "Official Flashing",
        "UMT Tool",
        "Unlock Tool",
        "UFI Working"
      ],
      tools: "UMT Dongle, UnlockTool, Hydra Tool, High-Speed Flash Cables"
    },
    {
      badge: "Module 04",
      title: "EMMC / EMCP Training",
      duration: "Week 6",
      difficulty: "Advanced",
      desc: "Memory IC programming, dead boot repair, partition table health, and data recovery.",
      topics: [
        "EMMC & EMCP",
        "Storage Issues",
        "EMMC Reprogramming",
        "Changing EMMC",
        "Data Storage & Recovery",
        "Encryption & Decryption"
      ],
      tools: "UFI Box, EasyJTAG Plus, Microscope, 0.02mm Jumper Wire"
    },
    {
      badge: "Module 05",
      title: "Advanced Technical Topics",
      duration: "Week 7",
      difficulty: "Master",
      desc: "Read circuit blueprints, trace communication protocols, and diagnose no-power devices.",
      topics: [
        "Dead Mobile Diagnostics",
        "Communication Protocols",
        "SPI, I2C, UART & MIPI",
        "Advanced Network Concepts",
        "Schematic Tracing",
        "Data Sheets",
        "Understanding SoC"
      ],
      tools: "Borneo Schematics, Digital Storage Oscilloscope (DSO), BGA Stencils"
    },
    {
      badge: "Module 06",
      title: "Complete Android Training",
      duration: "Week 8",
      difficulty: "Masterclass",
      desc: "Comprehensive integration of foundation, hardware, diagnostics, software and reprogramming.",
      topics: [
        "Foundation",
        "Hardware",
        "Diagnostics",
        "Software",
        "Reprogramming",
        "Advanced Topics"
      ],
      tools: "Forward OCA Machine, Laser Demounting Station, COF Bonding Machine"
    }
  ];

  // Demo Classes Data
  const demoClasses = [
    {
      id: "edge-glass",
      title: "Edge Glass Refurbishing",
      tag: "OCA Machine Masterclass",
      summary: "Refurbish curved OLED screens (Samsung S/Note, OnePlus) without replacing expensive display panels.",
      duration: "3 Hours Hands-On",
      difficulty: "Advanced",
      tools: ["Cold Separator (-180°C)", "Forward OCA Laminator", "Defoaming Bubble Remover", "UV Curing Box"],
      skills: [
        "Freezing separation technique without breaking polarizers",
        "Curved glass OCA film manual and machine alignment",
        "Vacuum pressure calibration for bubble-free finish",
        "Static and Touch digitizer sensitivity testing"
      ]
    },
    {
      id: "flexbonding",
      title: "COF Flexbonding Workshop",
      tag: "Green Line / Display Repair",
      summary: "Bond new Chip-On-Flex (COF) cables to restore display lines, white screens, and flickering OLEDs.",
      duration: "4 Hours Hands-On",
      difficulty: "Master Class",
      tools: ["Pulse Heat COF Bonding Machine", "Microscope Cameras (Dual High-Def)", "Anisotropic Conductive Film (ACF)", "Thermal Silica Sheets"],
      skills: [
        "Microscopic ITO electrode cleaning and preparation",
        "ACF tape tacking and precision alignment under 200x optical zoom",
        "Pulse temperature control (180°C–220°C) with real-time pressure curves",
        "Line test verification on live motherboard"
      ]
    },
    {
      id: "laser-back",
      title: "iPhone Laser Back Glass Removal",
      tag: "Zero-Damage Housing Repair",
      summary: "Use specialized high-precision fiber laser machines to cleanly vaporize epoxy without damaging MagSafe or cameras.",
      duration: "2 Hours Hands-On",
      difficulty: "Intermediate",
      tools: ["TBK Auto-Focus Fiber Laser Machine", "Smoke Absorber Fume Filter", "Precision Cold Chisel Kit", "B7000 / E8000 Adhesive"],
      skills: [
        "CAD schematic template alignment for iPhone 11 to 16 Pro Max",
        "Laser frequency tuning to prevent coil/sensor scorching",
        "Fast residue cleanup and inductive charging coil safety",
        "Flawless glass installation with waterproof gasket sealing"
      ]
    },
    {
      id: "frp-unlock",
      title: "F64 FRP & Security Unlock",
      tag: "Advanced Software & EDL",
      summary: "Perform security unlocks, test-point EDL booting, and bootloader repairs on modern secure Android chipsets.",
      duration: "2.5 Hours Hands-On",
      difficulty: "Intermediate",
      tools: ["UMT Pro 2", "UnlockTool Server Access", "EDL Cable v2", "High-Precision Test-Point Probes"],
      skills: [
        "Hardware Test-Point grounding to trigger Qualcomm Emergency 9008 mode",
        "Firehose loader matching for brand-new security patch levels",
        "FRP partition erasing while preserving IMEI and EFS calibration",
        "Anti-relock and Knox protection bypass guidelines"
      ]
    }
  ];

  // Career Goals Data
  const careerData = {
    shop: {
      title: "Start Your Own Smartphone Repair Store",
      income: "₹65,000 – ₹1,50,000+ / month",
      timeline: "Complete in 60 Days",
      features: [
        "Full blueprint for shop location, tools, and workbench layout",
        "Wholesale vendor network for genuine spare parts & consumables",
        "Customer pricing formulas for 60%+ profit margins",
        "Lifetime technical assistance from MobileTrack senior instructors"
      ]
    },
    technician: {
      title: "Authorized Service Center Technician",
      income: "₹30,000 – ₹60,000 / month + Incentives",
      timeline: "Complete in 45 Days",
      features: [
        "Direct interview preparation for Apple, Samsung, Xiaomi & OnePlus centers",
        "Standard Operating Procedures (SOP) & anti-static (ESD) protocols",
        "Official course completion certificate recognized across service centers",
        "Fast-track placement assistance through MobileTrack hiring partners"
      ]
    }
  };

  const activeCareer = careerData[careerGoal];

  return (
    <div className="app-container">
      {/* BACKGROUND AMBIENT GLOW & TECH GRID */}
      <div className="ambient-background">
        <div className="glow-sphere glow-cyan"></div>
        <div className="glow-sphere glow-purple"></div>
        <div className="glow-sphere glow-emerald"></div>
        <div className="cyber-grid-overlay"></div>
      </div>

      {/* NAVBAR */}
      <nav className="navbar">
        <div className="nav-container">
          <a href="#home" className="logo" onClick={() => playHoverTick()}>
            <div className="logo-icon-box">
              <FaMobileAlt />
              <span className="logo-glow-ring"></span>
            </div>
            <div className="logo-text">
              MOBILE<span>TRACK</span>
              <small>Professional mobile repair training institute</small>
            </div>
          </a>

          <div className="nav-links">
            <a href="#home" onClick={() => playHoverTick()}>Home</a>
            <a href="#courses" onClick={() => playHoverTick()}>Courses</a>
            <a href="#about" onClick={() => playHoverTick()}>About</a>
            <a href="#demos" onClick={() => playHoverTick()}>Demo Classes</a>
            <a href="#lab" onClick={() => playHoverTick()}>Lab Facility</a>
            <a href="#contact" onClick={() => playHoverTick()}>Contact</a>
          </div>

          <div className="nav-actions">
            {/* Tactile Sound Feedback Toggle */}
            <button
              type="button"
              className={`sound-toggle-btn ${soundOn ? 'sound-active' : ''}`}
              onClick={handleSoundToggle}
              title={soundOn ? "Mute interactive click sounds" : "Enable tactile 3D click sounds"}
              aria-label="Toggle sound"
            >
              {soundOn ? <FaVolumeUp /> : <FaVolumeMute />}
              <span className="sound-label">{soundOn ? "SFX ON" : "SFX OFF"}</span>
            </button>

            <a 
              href="#contact" 
              className="btn-3d btn-nav-enquire"
              onClick={() => playMechanicalClick()}
            >
              Enquire Now
            </a>

            {/* Mobile Menu Hamburger */}
            <button
              type="button"
              className="mobile-menu-toggle"
              onClick={() => {
                playMechanicalClick();
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="mobile-drawer">
            <a href="#home" onClick={() => setMobileMenuOpen(false)}>Home</a>
            <a href="#courses" onClick={() => setMobileMenuOpen(false)}>Courses</a>
            <a href="#about" onClick={() => setMobileMenuOpen(false)}>About Us</a>
            <a href="#demos" onClick={() => setMobileMenuOpen(false)}>Practical Demos</a>
            <a href="#lab" onClick={() => setMobileMenuOpen(false)}>Lab Facilities</a>
            <a href="#contact" onClick={() => setMobileMenuOpen(false)}>Contact & Admissions</a>
            <a 
              href="https://wa.me/919980559995" 
              target="_blank" 
              rel="noreferrer"
              className="btn-3d btn-primary"
              style={{ marginTop: '10px' }}
            >
              <FaWhatsapp /> Chat on WhatsApp
            </a>
          </div>
        )}
      </nav>

      {/* HERO SECTION */}
      <section className="hero-section" id="home">
        <div className="hero-grid">
          {/* Left Column: Headline & 3D Tactile Actions */}
          <div className="hero-left">
            <div className="cyber-badge">
              <span className="badge-pulse"></span>
              <FaMicrochip className="badge-icon" />
              <span>PROFESSIONAL CHIP-LEVEL SMARTPHONE REPAIR TRAINING</span>
            </div>

            <h1 className="hero-title">
              Master Smartphone Repair.
              <br />
              <span className="text-gradient-cyan">Build Your High-Tech Career.</span>
            </h1>

            <p className="hero-description">
              From zero electronics knowledge to advanced CPU dual-decker reballing, 
              schematic tracing, and software unlocking. Real hands-on motherboard practice 
              guided by industry veterans.
            </p>

            <div className="hero-cta-group">
              <a 
                href="#courses" 
                className="btn-3d btn-primary"
                onClick={() => playMechanicalClick()}
              >
                <span>Explore Basic to Advanced Course</span>
                <FaArrowRight className="btn-icon" />
              </a>

              <a 
                href="#demos" 
                className="btn-3d btn-secondary"
                onClick={() => playMechanicalClick()}
              >
                <FaBolt className="btn-icon text-cyan" />
                <span>View Demo Classes</span>
              </a>
            </div>

            {/* 3D Interactive Stats Cards */}
            <div className="hero-stats-row">
              <TiltCard className="stat-card-3d" maxTilt={10} scale={1.03}>
                <strong className="stat-number text-gradient-cyan">500+</strong>
                <span className="stat-label">Technicians Trained</span>
                <small className="stat-sub">Across India</small>
              </TiltCard>

              <TiltCard className="stat-card-3d" maxTilt={10} scale={1.03}>
                <strong className="stat-number text-gradient-purple">Basic to Advanced</strong>
                <span className="stat-label">Complete Master Course</span>
                <small className="stat-sub">All 6 Modules Inside</small>
              </TiltCard>

              <TiltCard className="stat-card-3d" maxTilt={10} scale={1.03}>
                <strong className="stat-number text-gradient-emerald">95%</strong>
                <span className="stat-label">Live Motherboard Lab</span>
                <small className="stat-sub">Zero Pure-Theory</small>
              </TiltCard>
            </div>
          </div>

          {/* Right Column: Clean Aesthetic 3D Phone */}
          <div className="hero-right">
            <TiltCard className="phone-aesthetic-3d" maxTilt={12} scale={1.03}>
              <div className="phone-frame-clean">
                <div className="phone-notch-clean"></div>
                <div className="phone-screen-clean">
                  <div className="screen-inner-glow"></div>
                  <FaMicrochip className="clean-chip-icon" />
                  <h3>Mobile Repair</h3>
                  <p>Professional Training</p>

                  <div className="chip-lines-aesthetic">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              </div>
            </TiltCard>
          </div>
        </div>
      </section>

      {/* COURSES SECTION - ONE UNIFIED BASIC TO ADVANCED COURSE */}
      <section className="section-padding courses-section" id="courses">
        <div className="section-header">
          <span className="section-tag">ANDROID MOBILE REPAIR TRAINING</span>
          <h2 className="section-title">
            <span className="text-gradient-cyan">Basic to Advanced</span> Course
          </h2>
          <p className="section-subtitle">
            One complete course covering six progressive modules from
            electronics fundamentals to advanced repair, diagnostics,
            software and reprogramming skills.
          </p>
        </div>

        {/* Master 3D Course Container for Basic to Advanced */}
        <div className="single-master-course-container">
          <TiltCard className="master-course-3d-card" maxTilt={4} scale={1.005}>
            <div className="master-course-banner">
              <div className="banner-left">
                <div className="course-badges-row">
                  <span className="badge-pill primary-pill">Single Complete Course</span>
                  <span className="badge-pill"><FaClock /> 8 Weeks Practical Lab</span>
                  <span className="badge-pill"><FaCertificate /> Certificate Included</span>
                  <span className="badge-pill"><FaTools /> 95% Live Motherboard</span>
                </div>
                <h3>Android Mobile Repair: Basic to Advanced</h3>
                <p>
                  A progressive, hands-on training program structured across six comprehensive modules. 
                  You will gain practical mastery at each stage—from basic circuit electronics and multimeter diagnostics 
                  to dual-decker CPU BGA reballing, EMMC reprogramming, and software unlocking.
                </p>
              </div>

              <div className="banner-right">
                <button
                  type="button"
                  className="btn-3d btn-primary master-top-enquire-btn"
                  onClick={() => {
                    playMechanicalClick();
                    scrollToContactWithCourse("Basic to Advanced Course");
                  }}
                >
                  Enquire About Basic to Advanced →
                </button>
              </div>
            </div>

            {/* Control Bar: Instruction & Expand/Collapse All */}
            <div className="modules-control-bar">
              <div className="control-bar-left">
                <span className="control-badge">6 Progressive Modules</span>
                <span className="control-hint">Click on any module below to open syllabus details</span>
              </div>
              <button
                type="button"
                className="expand-toggle-btn"
                onClick={toggleAllModules}
              >
                {modules.every((_, i) => openModules[i]) ? (
                  <>
                    <FaMinus /> <span>Collapse All Modules</span>
                  </>
                ) : (
                  <>
                    <FaPlus /> <span>Expand All Modules</span>
                  </>
                )}
              </button>
            </div>

            {/* 6 Progressive Modules Inside: Click to Open */}
            <div className="master-modules-grid">
              {modules.map((mod, index) => {
                const isOpen = !!openModules[index];
                return (
                  <div 
                    key={index} 
                    className={`master-module-box ${isOpen ? 'is-open' : 'is-collapsed'}`}
                    onClick={() => toggleModule(index)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        toggleModule(index);
                      }
                    }}
                  >
                    <div className="module-box-header">
                      <span className="module-badge-tag">{mod.badge}</span>
                      <span className="module-duration-tag"><FaClock /> {mod.duration}</span>
                    </div>

                    <div className="module-title-row">
                      <h4 className="module-box-title">{mod.title}</h4>
                      <div className="module-toggle-pill">
                        {isOpen ? <FaChevronUp /> : <FaChevronDown />}
                        <span>{isOpen ? "Close" : "Click to Open"}</span>
                      </div>
                    </div>

                    <p className="module-box-desc">{mod.desc}</p>

                    {isOpen && (
                      <div className="module-expanded-content">
                        <div className="module-topics-block">
                          <span className="topics-heading">Key Topics Covered:</span>
                          <ul className="module-clean-topics-list">
                            {mod.topics.map((topic, tIdx) => (
                              <li key={tIdx}>
                                <span className="topic-bullet-dot"></span>
                                <span>{topic}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="module-box-tools">
                          <small>Tools & Practical Workstation:</small>
                          <p>{mod.tools}</p>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Bottom Enquire Action inside the Course */}
            <div className="master-course-bottom-cta">
              <div className="bottom-cta-text">
                <h4>Ready to Master Smartphone Repair?</h4>
                <p>Get batch schedules, hostel details, and admission requirements for the Basic to Advanced course.</p>
              </div>
              <button
                type="button"
                className="btn-3d btn-primary"
                onClick={() => {
                  playMechanicalClick();
                  scrollToContactWithCourse("Basic to Advanced Course");
                }}
              >
                Enquire About Basic to Advanced →
              </button>
            </div>
          </TiltCard>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="section-padding about-section" id="about">
        <div className="section-header">
          <span className="section-tag">TURN YOUR PASSION INTO PROFIT</span>
          <h2 className="section-title">
            Why Train at <span className="text-gradient-cyan">MobileTrack Academy?</span>
          </h2>
          <p className="section-subtitle">
            Most institutes teach outdated theory. At MobileTrack, you spend 95% of your 
            hours working on actual faulty customer boards using the latest diagnostic tools.
          </p>
        </div>

        <div className="about-cards-grid">
          <TiltCard className="feature-card-3d">
            <div className="feature-icon-box cyan-box">
              <FaTools />
            </div>
            <h3>100% Practical Lab Training</h3>
            <p>
              Work directly on individual student lab stations equipped with stereo microscopes, 
              DC power supplies, and hot air stations.
            </p>
            <div className="card-accent-line"></div>
          </TiltCard>

          <TiltCard className="feature-card-3d">
            <div className="feature-icon-box purple-box">
              <FaUserTie />
            </div>
            <h3>Senior Master Technicians</h3>
            <p>
              Learn directly from instructors with 12+ years of field experience diagnosing 
              complex dead phones, water damage, and BGA issues.
            </p>
            <div className="card-accent-line"></div>
          </TiltCard>

          <TiltCard className="feature-card-3d">
            <div className="feature-icon-box emerald-box">
              <FaCertificate />
            </div>
            <h3>Government-Valid Certificate</h3>
            <p>
              Receive a recognized Certificate of Completion upon passing practical 
              bench tests, ideal for service center jobs and loan approvals.
            </p>
            <div className="card-accent-line"></div>
          </TiltCard>

          <TiltCard className="feature-card-3d">
            <div className="feature-icon-box amber-box">
              <FaBriefcase />
            </div>
            <h3>Shop & Career Launchpad</h3>
            <p>
              Get verified supplier connects for genuine screens, ICs, and stencils, plus 
              lifetime technical backing from our team.
            </p>
            <div className="card-accent-line"></div>
          </TiltCard>
        </div>
      </section>

      {/* DEMO CLASSES SECTION */}
      <section className="section-padding demos-section" id="demos">
        <div className="section-header">
          <span className="section-tag">HANDS-ON SPECIALIZATIONS</span>
          <h2 className="section-title">
            Practical <span className="text-gradient-cyan">Demo Classes</span>
          </h2>
          <p className="section-subtitle">
            Experience real demonstrations of specialized machinery and advanced techniques. 
            Click any demo card below to inspect the step-by-step procedure and lab tools.
          </p>
        </div>

        <div className="demos-grid">
          {demoClasses.map((demo) => (
            <TiltCard 
              key={demo.id} 
              className="demo-card-3d"
              onClick={() => {
                playMechanicalClick();
                setSelectedDemo(demo);
              }}
            >
              <div className="demo-card-top">
                <span className="demo-tag">{demo.tag}</span>
                <span className="demo-difficulty-badge">{demo.difficulty}</span>
              </div>

              <h3 className="demo-card-title">{demo.title}</h3>
              <p className="demo-card-summary">{demo.summary}</p>

              <div className="demo-card-bottom">
                <span className="demo-duration-pill"><FaClock /> {demo.duration}</span>
                <span className="demo-inspect-link">
                  Inspect Details <FaArrowRight />
                </span>
              </div>
            </TiltCard>
          ))}
        </div>
      </section>

      {/* CAREER & ROI ESTIMATOR */}
      <section className="section-padding career-section">
        <div className="career-box-3d">
          <div className="section-header">
            <span className="section-tag">CAREER PATHWAYS</span>
            <h2 className="section-title">
              What Path Will You Take After <span className="text-gradient-cyan">Graduation?</span>
            </h2>
            <p className="section-subtitle">
              Choose your ambition to see training focus, duration, and potential monthly earnings.
            </p>
          </div>

          {/* Goal Selector Buttons */}
          <div className="goal-selector-row">
            <button
              type="button"
              className={`goal-btn ${careerGoal === 'shop' ? 'active' : ''}`}
              onClick={() => {
                playMechanicalClick();
                setCareerGoal('shop');
              }}
            >
              <FaStore />
              <span>Own Repair Shop</span>
            </button>

            <button
              type="button"
              className={`goal-btn ${careerGoal === 'technician' ? 'active' : ''}`}
              onClick={() => {
                playMechanicalClick();
                setCareerGoal('technician');
              }}
            >
              <FaUserTie />
              <span>Service Center Tech</span>
            </button>
          </div>

          {/* Dynamic Goal Stats Card */}
          <TiltCard className="career-detail-card" maxTilt={6} scale={1.01}>
            <div className="career-detail-grid">
              <div className="career-info-side">
                <h3>{activeCareer.title}</h3>
                <div className="career-metrics-row">
                  <div className="career-metric">
                    <small>Average Potential Earnings</small>
                    <strong className="text-gradient-emerald">{activeCareer.income}</strong>
                  </div>
                  <div className="career-metric">
                    <small>Training Timeframe</small>
                    <strong className="text-gradient-cyan">{activeCareer.timeline}</strong>
                  </div>
                </div>

                <div className="career-features-list">
                  {activeCareer.features.map((feat, i) => (
                    <div key={i} className="career-feat-item">
                      <FaCheckCircle className="icon-cyan" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="career-cta-side">
                <div className="cta-box-content">
                  <h4>Ready to pursue this goal?</h4>
                  <p>Speak with our senior counselor to reserve a seat in the upcoming batch.</p>
                  <a 
                    href="#contact" 
                    className="btn-3d btn-primary"
                    onClick={() => {
                      playMechanicalClick();
                      scrollToContactWithCourse(`Career Path: ${activeCareer.title}`);
                    }}
                  >
                    Enroll for this Path →
                  </a>
                </div>
              </div>
            </div>
          </TiltCard>
        </div>
      </section>

      {/* LAB & TOOLS SHOWCASE */}
      <section className="section-padding lab-section" id="lab">
        <div className="section-header">
          <span className="section-tag">ADVANCED INFRASTRUCTURE</span>
          <h2 className="section-title">
            Industry-Standard <span className="text-gradient-cyan">Lab Equipment</span>
          </h2>
          <p className="section-subtitle">
            Every trainee gets dedicated hands-on bench time on commercial-grade machinery.
          </p>
        </div>

        <div className="lab-tools-grid">
          <TiltCard className="lab-tool-card">
            <div className="tool-icon-wrapper"><FaSearch /></div>
            <h4>Trinocular Stereo Microscope</h4>
            <p>Ultra-high clarity optical lenses for 0.02mm micro-jumpering and BGA pad inspection.</p>
          </TiltCard>

          <TiltCard className="lab-tool-card">
            <div className="tool-icon-wrapper"><FaBolt /></div>
            <h4>Quick SMD Hot Air Station</h4>
            <p>Digital PID temperature control for safe IC desoldering without PCB blistering.</p>
          </TiltCard>

          <TiltCard className="lab-tool-card">
            <div className="tool-icon-wrapper"><FaCogs /></div>
            <h4>DC 5A Power Supply & Short Killer</h4>
            <p>Precise current injection to isolate dead shorted capacitors in seconds.</p>
          </TiltCard>

          <TiltCard className="lab-tool-card">
            <div className="tool-icon-wrapper"><FaLayerGroup /></div>
            <h4>Forward OCA Vacuum Machine</h4>
            <p>Bubble-free curved glass lamination and screen restoration workstation.</p>
          </TiltCard>

          <TiltCard className="lab-tool-card">
            <div className="tool-icon-wrapper"><FaLaptopCode /></div>
            <h4>Software Dongle Suite</h4>
            <p>UMT Pro, UnlockTool, EasyJTAG Plus, and UFI Box with high-speed data cables.</p>
          </TiltCard>

          <TiltCard className="lab-tool-card">
            <div className="tool-icon-wrapper"><FaStore /></div>
            <h4>TBK Fiber Laser Station</h4>
            <p>CAD-assisted laser beam for zero-damage iPhone glass separation.</p>
          </TiltCard>
        </div>
      </section>

      {/* CONTACT & ENROLLMENT SECTION */}
      <section className="section-padding contact-section" id="contact">
        <div className="section-header">
          <span className="section-tag">START YOUR TRAINING JOURNEY</span>
          <h2 className="section-title">
            Get Batch Dates & <span className="text-gradient-cyan">Fee Details</span>
          </h2>
          <p className="section-subtitle">
            Fill out the form below and our admissions team will call you back within 2 hours.
          </p>
        </div>

        <div className="contact-main-grid">
          {/* 3D Elevated Form Card */}
          <TiltCard className="contact-form-3d" maxTilt={5} scale={1.01}>
            {formSubmitted ? (
              <div className="form-success-box">
                <FaCheckCircle className="success-icon" />
                <h3>Thank You, {formData.name || 'Friend'}!</h3>
                <p>Your enquiry for <strong>{formData.course}</strong> has been received.</p>
                <p>Our counselor will contact you at <strong>{formData.phone}</strong> shortly with syllabus and fee details.</p>
                <button
                  type="button"
                  className="btn-3d btn-primary"
                  style={{ marginTop: '20px' }}
                  onClick={() => {
                    playMechanicalClick();
                    setFormSubmitted(false);
                  }}
                >
                  Send Another Enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleFormSubmit}>
                <div className="form-group">
                  <label htmlFor="student-name">Full Name *</label>
                  <input
                    id="student-name"
                    type="text"
                    required
                    placeholder="e.g. Ramesh Kumar"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="student-phone">Phone / WhatsApp Number *</label>
                  <input
                    id="student-phone"
                    type="tel"
                    required
                    placeholder="e.g. +91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="course-select">Select Course Track</label>
                  <select
                    id="course-select"
                    value={formData.course}
                    onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                  >
                    <option value="Basic to Advanced Course">Basic to Advanced Course (All 6 Modules)</option>
                    <option value="Hardware Diagnostics Module">Hardware Diagnostics Module</option>
                    <option value="Software, Flashing & Reprogramming">Software, Flashing & Reprogramming</option>
                    <option value="EMMC / EMCP Training Module">EMMC / EMCP Training Module</option>
                    <option value="Advanced Schematics & SoC Troubleshooting">Advanced Schematics & SoC Troubleshooting</option>
                  </select>
                </div>

                <div className="form-group">
                  <label htmlFor="student-msg">Your Message / Questions</label>
                  <textarea
                    id="student-msg"
                    rows="4"
                    placeholder="Mention any prior experience, preferred batch timing (regular/weekend), or hostel requirement..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="btn-3d btn-primary form-submit-btn"
                  onClick={() => playHoverTick()}
                >
                  Submit Training Enquiry →
                </button>
              </form>
            )}
          </TiltCard>

          {/* Direct Contact Cards */}
          <div className="contact-details-column">
            <TiltCard className="contact-info-card" maxTilt={8}>
              <div className="info-icon-circle"><FaPhoneAlt /></div>
              <div>
                <small>Direct Phone & Helpline</small>
                <a href="tel:+919980559995" className="info-main-link">+91 99805 59995</a>
                <p>Call Mon–Sat: 9:00 AM – 7:00 PM</p>
              </div>
            </TiltCard>

            <TiltCard className="contact-info-card" maxTilt={8}>
              <div className="info-icon-circle whatsapp-circle"><FaWhatsapp /></div>
              <div>
                <small>Instant WhatsApp Chat</small>
                <a 
                  href="https://wa.me/919980559995" 
                  target="_blank" 
                  rel="noreferrer"
                  className="info-main-link"
                >
                  Chat with Counselor
                </a>
                <p>Instant syllabus PDF & fee structure</p>
              </div>
            </TiltCard>

            <TiltCard className="contact-info-card" maxTilt={8}>
              <div className="info-icon-circle"><FaClock /></div>
              <div>
                <small>Class Timings</small>
                <strong className="info-bold">Regular & Weekend Batches</strong>
                <p>Morning, Afternoon & Fast-Track Batches available</p>
              </div>
            </TiltCard>

            <div className="hostel-support-card">
              <FaCheckCircle className="icon-emerald" />
              <div>
                <strong>Hostel & PG Facilities Available</strong>
                <p>Affordable hygienic accommodation for outstation students.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FLOATING 3D WHATSAPP BUTTON */}
      <a
        href="https://wa.me/919980559995"
        className="whatsapp-floating-3d"
        target="_blank"
        rel="noreferrer"
        onClick={() => playMechanicalClick()}
        aria-label="Contact on WhatsApp"
      >
        <span className="radar-wave wave-1"></span>
        <span className="radar-wave wave-2"></span>
        <div className="whatsapp-inner-btn">
          <FaWhatsapp />
        </div>
        <span className="whatsapp-tooltip">
          <span className="online-indicator"></span> Counselor Online
        </span>
      </a>

      {/* DEMO DETAILS MODAL */}
      {selectedDemo && (
        <DemoModal
          demo={selectedDemo}
          onClose={() => setSelectedDemo(null)}
          onEnquire={(title) => scrollToContactWithCourse(`Demo Class: ${title}`)}
        />
      )}

      {/* FOOTER */}
      <footer className="cyber-footer">
        <div className="footer-top-grid">
          <div className="footer-brand">
            <div className="logo">
              <div className="logo-icon-box">
                <FaMobileAlt />
              </div>
              <div className="logo-text">
                MOBILE<span>TRACK</span>
                <small>Professional mobile repair training institute</small>
              </div>
            </div>
            <p>
              India&apos;s leading practical smartphone hardware, software, 
              and micro-soldering training institute. Empowering future repair entrepreneurs.
            </p>
          </div>

          <div className="footer-links-col">
            <h5>Quick Navigation</h5>
            <a href="#home">Home</a>
            <a href="#about">About Institute</a>
            <a href="#courses">Basic to Advanced Course</a>
            <a href="#demos">Practical Demos</a>
            <a href="#contact">Admissions & Fees</a>
          </div>

          <div className="footer-links-col">
            <h5>Courses Taught</h5>
            <a href="#courses">Android Smartphone Repair</a>
            <a href="#courses">iPhone Hardware & Glass</a>
            <a href="#courses">CPU BGA Reballing</a>
            <a href="#courses">EMMC / UFS Programming</a>
            <a href="#courses">OCA Screen Refurbishing</a>
          </div>

          <div className="footer-links-col">
            <h5>Admissions Office</h5>
            <p><FaPhoneAlt /> +91 99805 59995</p>
            <p><FaClock /> Mon–Sat: 9:00 AM – 6:00 PM</p>
            <p><FaCheckCircle /> Practical Lab Center</p>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© 2026 MobileTrack Professional Mobile Repair Training Institute. All Rights Reserved.</p>
          <div className="footer-bottom-badges">
            <span>ISO Certified Training</span>
            <span>100% Practical Bench Guarantee</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
