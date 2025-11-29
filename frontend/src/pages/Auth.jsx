import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/auth.css';

function Auth() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    mobile: '',
    email: '',
    password: '',
    aadhar: '',
    pan: ''
  });
  const [showConsent, setShowConsent] = useState(false);
  const [consentChecked, setConsentChecked] = useState({
    terms: false,
    privacy: false,
    dataSharing: false
  });
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationStatus, setVerificationStatus] = useState(null);

  // Mock data
  const mockUser = {
    mobile: '9403400841',
    aadhar: '223399608856',
    pan: 'ABCDE1234F',
    password: 'Akash@123'
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleConsentChange = (e) => {
    const { name, checked } = e.target;
    setConsentChecked(prev => ({
      ...prev,
      [name]: checked
    }));
  };

  const handleInitialSubmit = (e) => {
    e.preventDefault();
    setShowConsent(true);
  };

  const handleConsentSubmit = async (e) => {
    e.preventDefault();
    
    // Check if all consents are checked
    if (!consentChecked.terms || !consentChecked.privacy || !consentChecked.dataSharing) {
      alert('Please accept all terms and conditions to continue');
      return;
    }

    // Start verification process
    setIsVerifying(true);
    setVerificationStatus(null);
    
    // Simulate verification delay (3.5 seconds)
    await new Promise(resolve => setTimeout(resolve, 3500));
    
    // Check if data matches mock user
    const isValid =
      mockUser.mobile === formData.mobile &&
      mockUser.aadhar === formData.aadhar &&
      mockUser.pan.toUpperCase() === formData.pan.toUpperCase() &&
      mockUser.password === formData.password;
    
    setIsVerifying(false);
    
    if (isValid) {
      setVerificationStatus('success');
      // Wait 1.5 seconds to show success message, then navigate
      setTimeout(() => {
        navigate('/home');
      }, 1500);
    } else {
      setVerificationStatus('failed');
    }
  };

  const handleBackToHome = () => {
    navigate('/');
  };

  const handleBackToForm = () => {
    setShowConsent(false);
    setConsentChecked({
      terms: false,
      privacy: false,
      dataSharing: false
    });
  };

  const allConsentsChecked = consentChecked.terms && consentChecked.privacy && consentChecked.dataSharing;

  return (
    <div className="auth-page">
      <div className="auth-container">
        {/* Left Side - Branding */}
        <div className="auth-left">
          <div className="auth-logo">
            <img src="/logo.png" alt="ArthNiti Logo" />
          </div>
          <div className="auth-hero">
            <h2>Intelligence Meets Inclusion</h2>
            <p>Alternative credit scoring powered by AI for everyone</p>
          </div>
          <div className="auth-features">
            <div className="feature-item">
              <span className="checkmark">✓</span>
              <span>No traditional credit history required</span>
            </div>
            <div className="feature-item">
              <span className="checkmark">✓</span>
              <span>AI-powered insights</span>
            </div>
            <div className="feature-item">
              <span className="checkmark">✓</span>
              <span>Instant score calculation</span>
            </div>
          </div>
        </div>

        {/* Right Side - Form/Consent/Verification */}
        <div className="auth-right">
          <button className="back-home-btn" onClick={handleBackToHome}>
            ← Back to Home
          </button>

          <div className="auth-form-container">
            {/* Initial Registration Form */}
            {!showConsent && !isVerifying && !verificationStatus && (
              <>
                <h2>Get Started</h2>
                <p className="auth-subtitle">Enter your details to verify your identity</p>
                
                <form onSubmit={handleInitialSubmit} className="auth-form">
                  <div className="form-group">
                    <label htmlFor="name">Full Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your full name"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="mobile">Mobile Number</label>
                    <input
                      type="tel"
                      id="mobile"
                      name="mobile"
                      value={formData.mobile}
                      onChange={handleChange}
                      placeholder="Enter 10-digit mobile number"
                      pattern="[0-9]{10}"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="email">Email Address</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="Enter your email"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="password">Password</label>
                    <input
                      type="password"
                      id="password"
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Enter your password"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="aadhar">Aadhar Number</label>
                    <input
                      type="text"
                      id="aadhar"
                      name="aadhar"
                      value={formData.aadhar}
                      onChange={handleChange}
                      placeholder="Enter 12-digit Aadhar number"
                      pattern="[0-9]{12}"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="pan">PAN Number</label>
                    <input
                      type="text"
                      id="pan"
                      name="pan"
                      value={formData.pan}
                      onChange={handleChange}
                      placeholder="Enter PAN (e.g., ABCDE1234F)"
                      pattern="[A-Z]{5}[0-9]{4}[A-Z]{1}"
                      maxLength="10"
                      style={{ textTransform: 'uppercase' }}
                      required
                    />
                  </div>

                  <button type="submit" className="submit-btn">
                    Verify & Continue →
                  </button>
                </form>
              </>
            )}

            {/* Consent Form */}
            {showConsent && !isVerifying && !verificationStatus && (
              <div className="consent-container">
                <h2>Terms & Conditions</h2>
                <p className="auth-subtitle">Please review and accept our terms to continue</p>

                <form onSubmit={handleConsentSubmit} className="consent-form">
                  <div className="consent-box">
                    <h3 className="consent-box-title">Terms of Service</h3>
                    <div className="consent-content">
                      <p>
                        By using ArthNiti's services, you agree to provide accurate information for credit assessment. 
                        We use AI-powered algorithms to analyze your financial profile and generate an alternative credit score.
                      </p>
                      <p>
                        Your data will be processed securely and used only for the purpose of credit evaluation. 
                        We comply with all applicable data protection regulations.
                      </p>
                    </div>

                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        name="terms"
                        checked={consentChecked.terms}
                        onChange={handleConsentChange}
                      />
                      <span>I agree to the Terms of Service</span>
                    </label>
                  </div>

                  <div className="consent-box">
                    <h3 className="consent-box-title">Privacy Policy</h3>
                    <div className="consent-content">
                      <p>
                        Your personal information including Aadhar, PAN, and financial data will be stored securely 
                        and encrypted. We will never share your information with third parties without your explicit consent.
                      </p>
                    </div>

                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        name="privacy"
                        checked={consentChecked.privacy}
                        onChange={handleConsentChange}
                      />
                      <span>I agree to the Privacy Policy</span>
                    </label>
                  </div>

                  <div className="consent-box">
                    <h3 className="consent-box-title">Data Sharing Consent</h3>
                    <div className="consent-content">
                      <p>
                        I authorize ArthNiti to verify my information with government databases and financial institutions 
                        for the purpose of credit assessment and score generation.
                      </p>
                    </div>

                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        name="dataSharing"
                        checked={consentChecked.dataSharing}
                        onChange={handleConsentChange}
                      />
                      <span>I consent to data verification and sharing</span>
                    </label>
                  </div>

                  <div className="consent-buttons">
                    <button 
                      type="button" 
                      onClick={handleBackToForm}
                      className="back-btn"
                    >
                      ← Back
                    </button>
                    <button 
                      type="submit" 
                      className="submit-btn"
                      style={{
                        opacity: allConsentsChecked ? 1 : 0.5,
                        cursor: allConsentsChecked ? 'pointer' : 'not-allowed'
                      }}
                      disabled={!allConsentsChecked}
                    >
                      Accept & Verify →
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Verification Animation */}
            {isVerifying && (
              <div className="verification-container">
                <div className="scanning-animation">
                  <div className="loader-ring"></div>
                  <div className="loader-ring ring-2"></div>
                  <div className="loader-ring ring-3"></div>
                  <div className="shield-icon">🛡️</div>
                </div>
                <h3>Verifying Your Data</h3>
                <p>Please wait while we verify your information...</p>
                <div className="progress-bar">
                  <div className="progress-fill"></div>
                </div>
                <div className="verification-steps">
                  <div className="step-dot"></div>
                  <div className="step-dot"></div>
                  <div className="step-dot"></div>
                </div>
              </div>
            )}

            {/* Success Result */}
            {verificationStatus === 'success' && (
              <div className="verification-result success">
                <div className="result-icon success-icon">✓</div>
                <h3>Verification Successful!</h3>
                <p>Your data has been verified. Redirecting to dashboard...</p>
              </div>
            )}

            {/* Failed Result */}
            {verificationStatus === 'failed' && (
              <div className="verification-result failed">
                <div className="result-icon failed-icon">✗</div>
                <h3>Verification Failed</h3>
                <p>The provided information does not match our records. Please check your details and try again.</p>
                <button
                  className="retry-btn"
                  onClick={() => {
                    setVerificationStatus(null);
                    setShowConsent(false);
                    setConsentChecked({
                      terms: false,
                      privacy: false,
                      dataSharing: false
                    });
                    setFormData({
                      name: '',
                      mobile: '',
                      email: '',
                      password: '',
                      aadhar: '',
                      pan: ''
                    });
                  }}
                >
                  Try Again
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Auth;