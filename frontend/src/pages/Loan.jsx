import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../styles/loan.css';

function Loan() {
  const [step, setStep] = useState('browse'); // browse, form, offers
  const [selectedLoanType, setSelectedLoanType] = useState(null);
  const [formData, setFormData] = useState({
    purpose: '',
    amount: '',
    tenure: '',
    monthlyIncome: '',
    employment: '',
    existingEMI: ''
  });
  const [bankOffers, setBankOffers] = useState([]);

  const userScore = 716;

  const loanTypes = [
    {
      id: 'personal',
      name: 'Personal Loan',
      icon: '💰',
      description: 'Quick unsecured loans for personal needs',
      minScore: 650,
      interestFrom: '10.5%',
      maxAmount: '₹25L',
      tenure: '1-5 years',
      color: '#667eea',
      purposes: ['Medical', 'Wedding', 'Travel', 'Home Renovation', 'Debt Consolidation', 'Other']
    },
    {
      id: 'home',
      name: 'Home Loan',
      icon: '🏠',
      description: 'Finance your dream home',
      minScore: 700,
      interestFrom: '8.5%',
      maxAmount: '₹2Cr',
      tenure: '5-30 years',
      color: '#10b981',
      purposes: ['Purchase New Home', 'Home Construction', 'Plot Purchase', 'Balance Transfer']
    },
    {
      id: 'business',
      name: 'Business Loan',
      icon: '📈',
      description: 'Grow your business',
      minScore: 680,
      interestFrom: '11%',
      maxAmount: '₹50L',
      tenure: '1-7 years',
      color: '#f59e0b',
      purposes: ['Working Capital', 'Equipment', 'Expansion', 'Inventory']
    },
    {
      id: 'education',
      name: 'Education Loan',
      icon: '🎓',
      description: 'Invest in education',
      minScore: 600,
      interestFrom: '9%',
      maxAmount: '₹50L',
      tenure: '5-15 years',
      color: '#8b5cf6',
      purposes: ['Graduation', 'Post Graduation', 'Study Abroad', 'Professional Course']
    },
    {
      id: 'vehicle',
      name: 'Vehicle Loan',
      icon: '🚗',
      description: 'Buy your dream vehicle',
      minScore: 650,
      interestFrom: '9.5%',
      maxAmount: '₹15L',
      tenure: '1-7 years',
      color: '#ef4444',
      purposes: ['Car Purchase', 'Bike Purchase', 'Commercial Vehicle']
    }
  ];

  const handleLoanSelect = (loan) => {
    setSelectedLoanType(loan);
    setStep('form');
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const calculateInterestRate = (baseRate, score) => {
    if (score >= 750) return baseRate;
    if (score >= 700) return baseRate + 0.5;
    return baseRate + 1.5;
  };

  const calculateEMI = (principal, rate, months) => {
    const r = rate / 100 / 12;
    return Math.round((principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1));
  };

  const handleSubmit = () => {
    const amount = parseFloat(formData.amount);
    const tenureYears = parseInt(formData.tenure);
    const tenureMonths = tenureYears * 12;
    
    // Generate bank offers
    const offers = [
      {
        bank: 'HDFC Bank',
        logo: '🏦',
        baseRate: selectedLoanType.id === 'home' ? 8.5 : selectedLoanType.id === 'personal' ? 10.5 : 11,
        processingFee: 1.5,
        approved: userScore >= selectedLoanType.minScore,
        color: '#004c8c'
      },
      {
        bank: 'SBI',
        logo: '🏛️',
        baseRate: selectedLoanType.id === 'home' ? 8.4 : selectedLoanType.id === 'personal' ? 10.3 : 10.8,
        processingFee: 1.0,
        approved: userScore >= selectedLoanType.minScore,
        color: '#1c4980'
      },
      {
        bank: 'ICICI Bank',
        logo: '🏢',
        baseRate: selectedLoanType.id === 'home' ? 8.6 : selectedLoanType.id === 'personal' ? 10.7 : 11.2,
        processingFee: 2.0,
        approved: userScore >= selectedLoanType.minScore,
        color: '#b64012'
      },
      {
        bank: 'Axis Bank',
        logo: '🏪',
        baseRate: selectedLoanType.id === 'home' ? 8.7 : selectedLoanType.id === 'personal' ? 10.8 : 11.5,
        processingFee: 1.8,
        approved: userScore >= selectedLoanType.minScore - 20,
        color: '#800080'
      }
    ];

    const processedOffers = offers
      .filter(offer => offer.approved)
      .map(offer => {
        const interestRate = calculateInterestRate(offer.baseRate, userScore);
        const emi = calculateEMI(amount, interestRate, tenureMonths);
        const totalAmount = emi * tenureMonths;
        const totalInterest = totalAmount - amount;
        const processingFeeAmount = Math.round((amount * offer.processingFee) / 100);

        return {
          ...offer,
          interestRate: interestRate.toFixed(2),
          emi,
          totalAmount,
          totalInterest,
          processingFeeAmount
        };
      })
      .sort((a, b) => a.totalAmount - b.totalAmount);

    setBankOffers(processedOffers);
    setStep('offers');
  };

  return (
    <div className="loan-page">
      <Header />

      {/* Hero Section */}
      <section className="loan-hero">
        <div className="loan-hero-container">
          <div className="loan-hero-content">
            <div className="loan-breadcrumb">
              <span>Home</span>
              <span className="breadcrumb-separator">/</span>
              <span className="breadcrumb-active">Loans</span>
            </div>
            <h1 className="loan-hero-title">Find Your Perfect Loan</h1>
            <p className="loan-hero-subtitle">
              Compare loans from multiple banks and get instant approval
            </p>
            <div className="loan-hero-stats">
              <div className="hero-stat">
                <div className="hero-stat-value">₹1-2 Cr</div>
                <div className="hero-stat-label">Loan Amount</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-value">8.5%+</div>
                <div className="hero-stat-label">Interest Rate</div>
              </div>
              <div className="hero-stat">
                <div className="hero-stat-value">24 hrs</div>
                <div className="hero-stat-label">Quick Approval</div>
              </div>
            </div>
          </div>
          <div className="loan-hero-score">
            <div className="hero-score-badge">
              <div className="hero-score-label">Your Credit Score</div>
              <div className="hero-score-value">{userScore}</div>
              <div className="hero-score-status">Excellent</div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="loan-main-content">
        {/* Browse Loans */}
        {step === 'browse' && (
          <section className="loan-browse-section">
            <div className="loan-container">
              <div className="section-header">
                <h2>Choose Your Loan Type</h2>
                <p>Select the loan that best fits your needs</p>
              </div>

              <div className="loan-types-grid">
                {loanTypes.map((loan, index) => (
                  <div 
                    key={loan.id} 
                    className="loan-type-card"
                    style={{ animationDelay: `${index * 0.1}s` }}
                    onClick={() => handleLoanSelect(loan)}
                  >
                    <div className="loan-type-icon" style={{ background: loan.color }}>
                      {loan.icon}
                    </div>
                    <h3 className="loan-type-name">{loan.name}</h3>
                    <p className="loan-type-description">{loan.description}</p>
                    <div className="loan-type-details">
                      <div className="loan-detail">
                        <span className="detail-label">Interest from</span>
                        <span className="detail-value">{loan.interestFrom}</span>
                      </div>
                      <div className="loan-detail">
                        <span className="detail-label">Max Amount</span>
                        <span className="detail-value">{loan.maxAmount}</span>
                      </div>
                      <div className="loan-detail">
                        <span className="detail-label">Tenure</span>
                        <span className="detail-value">{loan.tenure}</span>
                      </div>
                    </div>
                    <div className="loan-type-footer">
                      <span className={`eligibility-badge ${userScore >= loan.minScore ? 'eligible' : 'not-eligible'}`}>
                        {userScore >= loan.minScore ? '✓ Eligible' : '✗ Not Eligible'}
                      </span>
                      <span className="min-score">Min Score: {loan.minScore}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Loan Application Form */}
        {step === 'form' && selectedLoanType && (
          <section className="loan-form-section">
            <div className="loan-container-small">
              <button className="back-button" onClick={() => setStep('browse')}>
                ← Back to Loan Types
              </button>

              <div className="form-card">
                <div className="form-header">
                  <div className="form-icon" style={{ background: selectedLoanType.color }}>
                    {selectedLoanType.icon}
                  </div>
                  <div>
                    <h2>{selectedLoanType.name} Application</h2>
                    <p>Fill in your details to get bank offers</p>
                  </div>
                </div>

                <form className="loan-form">
                  <div className="form-group">
                    <label>Purpose of Loan *</label>
                    <select
                      name="purpose"
                      value={formData.purpose}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Select purpose</option>
                      {selectedLoanType.purposes.map((p) => (
                        <option key={p} value={p}>{p}</option>
                      ))}
                    </select>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Loan Amount (₹) *</label>
                      <input
                        type="number"
                        name="amount"
                        value={formData.amount}
                        onChange={handleInputChange}
                        placeholder="e.g., 500000"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Loan Tenure (Years) *</label>
                      <input
                        type="number"
                        name="tenure"
                        value={formData.tenure}
                        onChange={handleInputChange}
                        placeholder="e.g., 5"
                        required
                      />
                    </div>
                  </div>

                  <div className="form-row">
                    <div className="form-group">
                      <label>Monthly Income (₹) *</label>
                      <input
                        type="number"
                        name="monthlyIncome"
                        value={formData.monthlyIncome}
                        onChange={handleInputChange}
                        placeholder="e.g., 50000"
                        required
                      />
                    </div>
                    <div className="form-group">
                      <label>Employment Type *</label>
                      <select
                        name="employment"
                        value={formData.employment}
                        onChange={handleInputChange}
                        required
                      >
                        <option value="">Select type</option>
                        <option value="salaried">Salaried</option>
                        <option value="self-employed">Self Employed</option>
                        <option value="business">Business Owner</option>
                      </select>
                    </div>
                  </div>

                  <div className="form-group">
                    <label>Existing Loan EMI (₹/month)</label>
                    <input
                      type="number"
                      name="existingEMI"
                      value={formData.existingEMI}
                      onChange={handleInputChange}
                      placeholder="Enter 0 if none"
                    />
                  </div>

                  <button
                    type="button"
                    className="submit-button"
                    onClick={handleSubmit}
                    disabled={!formData.purpose || !formData.amount || !formData.tenure || !formData.monthlyIncome || !formData.employment}
                  >
                    View Bank Offers →
                  </button>
                </form>
              </div>
            </div>
          </section>
        )}

        {/* Bank Offers */}
        {step === 'offers' && (
          <section className="loan-offers-section">
            <div className="loan-container-small">
              <button className="back-button" onClick={() => setStep('form')}>
                ← Back to Form
              </button>

              <div className="section-header">
                <h2>Available Loan Offers</h2>
                <p>Compare and choose the best offer for you</p>
              </div>

              <div className="offers-list">
                {bankOffers.map((offer, index) => (
                  <div key={offer.bank} className="offer-card">
                    <div className="offer-header">
                      <div className="bank-info">
                        <span className="bank-logo">{offer.logo}</span>
                        <span className="bank-name">{offer.bank}</span>
                      </div>
                      {index === 0 && <span className="best-offer-badge">Best Offer</span>}
                    </div>

                    <div className="offer-details-grid">
                      <div className="offer-detail-item">
                        <div className="offer-detail-label">Interest Rate</div>
                        <div className="offer-detail-value">{offer.interestRate}%</div>
                      </div>
                      <div className="offer-detail-item">
                        <div className="offer-detail-label">Monthly EMI</div>
                        <div className="offer-detail-value">₹{offer.emi.toLocaleString()}</div>
                      </div>
                      <div className="offer-detail-item">
                        <div className="offer-detail-label">Total Interest</div>
                        <div className="offer-detail-value">₹{offer.totalInterest.toLocaleString()}</div>
                      </div>
                      <div className="offer-detail-item">
                        <div className="offer-detail-label">Processing Fee</div>
                        <div className="offer-detail-value">₹{offer.processingFeeAmount.toLocaleString()}</div>
                      </div>
                    </div>

                    <div className="total-payable">
                      <span>Total Amount Payable:</span>
                      <span className="total-amount">₹{offer.totalAmount.toLocaleString()}</span>
                    </div>

                    <button
                      className="apply-button"
                      style={{ background: offer.color }}
                      onClick={() => alert(`Proceeding with ${offer.bank} loan application...`)}
                    >
                      Apply with {offer.bank} →
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </div>

      <Footer />
    </div>
  );
}

export default Loan;