import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import '../styles/landing.css';

function Landing() {
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.pageYOffset > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="landing-page">
      {/* Navigation */}
      <nav className={`landing-nav ${isScrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <div className="landing-logo">
            <img src="./logo.png" alt="ArthNiti Logo" className="logo-image" />
            <span className="logo-text">ArthNiti</span>
          </div>
          
          <div className="nav-links">
            <button className="nav-link" onClick={() => scrollToSection('features')}>
              Features
            </button>
            <button className="nav-link" onClick={() => scrollToSection('how-it-works')}>
              How It Works
            </button>
            <button className="cta-btn" onClick={() => navigate('/auth')}>
              Get Started →
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-landing">
        <div className="hero-background">
          <div className="gradient-orb orb-1"></div>
          <div className="gradient-orb orb-2"></div>
        </div>

        <div className="hero-content">
          <h1 className="hero-title">
            Credit Scores For
            <br />
            <span className="gradient-text">Everyone, Everywhere</span>
          </h1>
          
          <p className="hero-subtitle">
            Revolutionary alternative credit scoring powered by advanced AI.
            <br />
            No traditional credit history? No problem.
          </p>

          <div className="hero-cta">
            <button className="btn-primary" onClick={() => navigate('/auth')}>
              Calculate Your Score Free →
            </button>
          </div>

          <div className="trust-badges">
            <div className="trust-item">
              <span className="trust-icon">🔒</span>
              <span>Bank-Level Security</span>
            </div>
            <div className="trust-item">
              <span className="trust-icon">⚡</span>
              <span>Instant Results</span>
            </div>
            <div className="trust-item">
              <span className="trust-icon">✓</span>
              <span>No Credit Check</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section" id="features">
        <div className="container">
          <div className="section-header">
            <h2>Why Choose ArthNiti?</h2>
            <p>Cutting-edge technology meets financial inclusion</p>
          </div>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>Alternative Data Analysis</h3>
              <p>Leverage rent payments, utility bills, and digital footprint for comprehensive credit profiling</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">⚡</div>
              <h3>Real-Time Processing</h3>
              <p>Advanced algorithms deliver instant credit scores with detailed breakdowns</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">👁️</div>
              <h3>Solves Credit Invisibility</h3>
              <p>Empowering those without traditional credit history to access financial opportunities</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon">🤖</div>
              <h3>Autonomous Agentic AI Flow</h3>
              <p>Self-learning AI agents orchestrate intelligent credit analysis autonomously</p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="how-it-works" id="how-it-works">
        <div className="container">
          <div className="section-header">
            <h2>How It Works</h2>
            <p>Get your alternative credit score in under 3 minutes</p>
          </div>
          
          <div className="steps-container">
            <div className="step-item">
              <div className="step-number">01</div>
              <div className="step-icon">📝</div>
              <h3>Secure Data Entry</h3>
              <p>Share your financial information through our encrypted platform</p>
            </div>

            <div className="step-item">
              <div className="step-number">02</div>
              <div className="step-icon">🤖</div>
              <h3>Agentic AI Analysis</h3>
              <p>Our autonomous AI agents analyze 200+ data points intelligently</p>
            </div>

            <div className="step-item">
              <div className="step-number">03</div>
              <div className="step-icon">📊</div>
              <h3>Inclusive Score Generation</h3>
              <p>Generate comprehensive credit scores for everyone, regardless of history</p>
            </div>

            <div className="step-item">
              <div className="step-number">04</div>
              <div className="step-icon">💡</div>
              <h3>Flexible Loan Recommendation</h3>
              <p>Receive personalized loan options tailored to your unique profile</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Unlock Your Financial Potential?</h2>
            <p>Join thousands of users who have discovered their true creditworthiness</p>
            
            <button className="btn-primary large" onClick={() => navigate('/auth')}>
              Get Your Free Score Now →
            </button>

            <div className="cta-trust">
              <span>🔒 Bank-Level Security</span>
              <span>⚡ 2-Minute Setup</span>
              <span>✅ No Credit Card Required</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <div className="footer-logo">
            <img src="../public/logo.png" alt="ArthNiti Logo" className="logo-image2" />
                <span>ArthNiti</span>
              </div>
              <p>Empowering Financial Inclusion</p>
            </div>

            <div className="footer-links">
              <button onClick={() => scrollToSection('features')}>Features</button>
              <button onClick={() => scrollToSection('how-it-works')}>How It Works</button>
              <button onClick={() => navigate('/auth')}>Get Started</button>
            </div>
          </div>

          <div className="footer-bottom">
            <p>© 2025 ArthNiti. All rights reserved.</p>
            <p>Made with ❤️ in India</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default Landing;