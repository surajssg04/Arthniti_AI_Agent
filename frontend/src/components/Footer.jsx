import { useNavigate } from 'react-router-dom';
import '../styles/footer.css';

function Footer() {
  const navigate = useNavigate();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          {/* Brand Section */}
          <div className="footer-brand">
            <div className="footer-logo">
              <img src="/logo.png" alt="ArthNiti Logo" />
              <span>ArthNiti</span>
            </div>
            <p className="footer-tagline">Empowering Financial Inclusion with AI</p>
            <div className="footer-social">
              <button className="social-icon" aria-label="Twitter">🐦</button>
              <button className="social-icon" aria-label="LinkedIn">💼</button>
              <button className="social-icon" aria-label="Facebook">📘</button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-section">
            <h4>Product</h4>
            <button onClick={() => navigate('/home')}>Home</button>
            <button onClick={() => navigate('/score')}>Score Details</button>
            <button onClick={() => navigate('/loan')}>Loans</button>
          </div>

          {/* Company */}
          <div className="footer-section">
            <h4>Company</h4>
            <button>About Us</button>
            <button>Careers</button>
            <button>Contact</button>
          </div>

          {/* Legal */}
          <div className="footer-section">
            <h4>Legal</h4>
            <button>Privacy Policy</button>
            <button>Terms of Service</button>
            <button>Security</button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom">
          <p>© 2025 ArthNiti. All rights reserved.</p>
          <p>Made with ❤️ in India</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;