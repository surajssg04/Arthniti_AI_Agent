import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../styles/home.css';

function Home() {
  const navigate = useNavigate();
  const [mtsScore, setMtsScore] = useState(0);
  const [isCalculating, setIsCalculating] = useState(false);
  const [showScore, setShowScore] = useState(false);
  const [expandedFaq, setExpandedFaq] = useState(null);

  // Mock user data based on MTS criteria
  const userData = {
    behavioral: {
      upiSuccessRate: 98,
      regularUpiSpending: true,
      billPaymentsOnTime: 90,
      autoDebitUsed: true,
      noPaymentBounces: true,
      repaymentReminders: true,
      financialAppUsage: true
    },
    cashflow: {
      netMonthlySurplus: 8500,
      salaryConsistency: true,
      balanceVariance: 18,
      noOverdrafts: true,
      expenseToIncomeRatio: 65
    },
    repayment: {
      knownEmiOnTime: true,
      utilityBillStreak: 5,
      pastBounceCount: 0,
      respondsToReminders: true
    },
    positiveUsage: {
      prepaidRechargeFrequency: 'monthly',
      savingsTransfers: true,
      minimumBalanceMaintained: true,
      longTermUser: 8
    }
  };

  // Calculate MTS Score
  const calculateMTS = () => {
    setIsCalculating(true);
    setShowScore(false);
    setMtsScore(0); // Reset to 0 before calculating

    setTimeout(() => {
      // Behavioral Score (40% weight)
      let behavioralScore = 0;
      behavioralScore += userData.behavioral.upiSuccessRate > 95 ? 15 : (userData.behavioral.upiSuccessRate / 100) * 15;
      behavioralScore += userData.behavioral.regularUpiSpending ? 10 : 0;
      behavioralScore += userData.behavioral.billPaymentsOnTime >= 80 ? 10 : (userData.behavioral.billPaymentsOnTime / 100) * 10;
      behavioralScore += userData.behavioral.autoDebitUsed ? 20 : 0;
      behavioralScore += userData.behavioral.noPaymentBounces ? 20 : 0;
      behavioralScore += userData.behavioral.repaymentReminders ? 10 : 0;
      behavioralScore += userData.behavioral.financialAppUsage ? 15 : 0;
      behavioralScore = Math.round(behavioralScore * 3.4);

      // Cashflow Score (30% weight)
      let cashflowScore = 0;
      cashflowScore += userData.cashflow.netMonthlySurplus > 1000 ? 15 : (userData.cashflow.netMonthlySurplus / 10000) * 15;
      cashflowScore += userData.cashflow.salaryConsistency ? 20 : 0;
      cashflowScore += userData.cashflow.balanceVariance < 25 ? 10 : (1 - userData.cashflow.balanceVariance / 100) * 10;
      cashflowScore += userData.cashflow.noOverdrafts ? 20 : 0;
      cashflowScore += userData.cashflow.expenseToIncomeRatio < 80 ? 20 : (1 - userData.cashflow.expenseToIncomeRatio / 100) * 20;
      cashflowScore = Math.round(cashflowScore * 2.28);

      // Repayment Score (20% weight)
      let repaymentScore = 0;
      repaymentScore += userData.repayment.knownEmiOnTime ? 30 : 0;
      repaymentScore += userData.repayment.utilityBillStreak >= 3 ? 30 : (userData.repayment.utilityBillStreak / 3) * 30;
      repaymentScore += userData.repayment.pastBounceCount === 0 ? 10 : -10;
      repaymentScore += userData.repayment.respondsToReminders ? 10 : 0;
      repaymentScore = Math.round(repaymentScore * 2.025);

      // Positive Usage Score (10% weight)
      let positiveUsageScore = 0;
      positiveUsageScore += userData.positiveUsage.prepaidRechargeFrequency === 'monthly' ? 5 : 0;
      positiveUsageScore += userData.positiveUsage.savingsTransfers ? 10 : 0;
      positiveUsageScore += userData.positiveUsage.minimumBalanceMaintained ? 10 : 0;
      positiveUsageScore += userData.positiveUsage.longTermUser > 6 ? 5 : (userData.positiveUsage.longTermUser / 6) * 5;
      positiveUsageScore = Math.round(positiveUsageScore * 1.8);

      const totalScore = Math.min(
        Math.round(behavioralScore + cashflowScore + repaymentScore + positiveUsageScore),
        850
      );

      // When you integrate with backend, replace the above calculation with:
      // const totalScore = backendResponse.mtsScore;
      
      // Smooth animation to final score
      setTimeout(() => {
        setMtsScore(totalScore);
        setIsCalculating(false);
        setTimeout(() => {
          setShowScore(true);
        }, 500);
      }, 500);
    }, 1000);
  };

  const getScoreCategory = (score) => {
    if (score >= 750) return { label: 'Excellent', color: '#10b981' };
    if (score >= 650) return { label: 'Good', color: '#3b82f6' };
    if (score >= 550) return { label: 'Fair', color: '#f59e0b' };
    if (score >= 450) return { label: 'Poor', color: '#ef4444' };
    return { label: 'Very Poor', color: '#dc2626' };
  };

  const scoreCategory = getScoreCategory(mtsScore);

  // Calculate needle rotation angle (-135deg to 135deg, total 270deg)
  const getNeedleRotation = (score) => {
    const percentage = score / 850;
    return -135 + (percentage * 270);
  };

  const faqs = [
    {
      id: 'mts-definition',
      question: 'What is Money Trust Score (MTS)?',
      answer: 'MTS is an alternative credit scoring system that evaluates your creditworthiness using behavioral data, cashflow patterns, repayment signals, and positive usage indicators from your digital financial activity.',
    },
    {
      id: 'mts-calculation',
      question: 'How is MTS calculated?',
      answer: 'MTS uses a weighted algorithm: Behavioral Score (40%), Cashflow Stability (30%), Repayment Signals (20%), and Positive Usage (10%). Your score ranges from 300 to 850 based on these factors.',
    },
    {
      id: 'mts-improvement',
      question: 'What factors improve my MTS?',
      answer: 'Maintain high UPI success rates, consistent income patterns, timely bill payments, use auto-debit for payments, avoid overdrafts, keep expense-to-income ratio below 80%, and maintain regular digital financial activity.',
    },
    {
      id: 'mts-updates',
      question: 'How often is my MTS updated?',
      answer: 'Your MTS is updated in real-time as new transaction data becomes available. We recommend checking it monthly to track your financial progress.',
    },
    {
      id: 'data-security',
      question: 'Is my data secure?',
      answer: 'Absolutely. We use bank-level AES-256 encryption and comply with all data protection regulations. Your data is analyzed securely and never shared without your consent.',
    }
  ];

  return (
    <div className="home-page">
      <Header />

      <main className="home-main">
        {/* Hero Section with MTS Score */}
        <section className="hero-section">
          <div className="hero-container">
            <h1 className="hero-title">Your Money Trust Score</h1>
            <p className="hero-subtitle">AI-powered alternative credit scoring for financial inclusion</p>

            {/* Speedometer Card */}
            <div className="speedometer-card">
              <div className="speedometer-container">
                <svg className="speedometer-svg" viewBox="0 0 400 280">
                  <defs>
                    {/* Gradient for the arc */}
                    <linearGradient id="speedometerGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#ef4444" />
                      <stop offset="30%" stopColor="#f59e0b" />
                      <stop offset="65%" stopColor="#3b82f6" />
                      <stop offset="100%" stopColor="#10b981" />
                    </linearGradient>
                    
                    {/* Shadow filter */}
                    <filter id="shadow" x="-50%" y="-50%" width="200%" height="200%">
                      <feDropShadow dx="0" dy="4" stdDeviation="3" floodOpacity="0.15"/>
                    </filter>
                  </defs>
                  
                  {/* Background arc */}
                  <path
                    d="M 60 220 A 140 140 0 0 1 340 220"
                    fill="none"
                    stroke="#f1f5f9"
                    strokeWidth="32"
                    strokeLinecap="round"
                  />
                  
                  {/* Colored arc with shadow */}
                  <path
                    d="M 60 220 A 140 140 0 0 1 340 220"
                    fill="none"
                    stroke="url(#speedometerGradient)"
                    strokeWidth="32"
                    strokeLinecap="round"
                    filter="url(#shadow)"
                  />
                  
                  {/* Inner white circle for clean look */}
                  <circle cx="200" cy="220" r="120" fill="white" />
                  
                  {/* Tick marks */}
                  <g className="tick-marks">
                    {[
                      { value: 300, label: '300' },
                      { value: 450, label: '450' },
                      { value: 550, label: '550' },
                      { value: 650, label: '650' },
                      { value: 750, label: '750' },
                      { value: 850, label: '850' }
                    ].map((item) => {
                      const angle = -135 + ((item.value / 850) * 270);
                      const rad = (angle * Math.PI) / 180;
                      const x1 = 200 + 115 * Math.cos(rad);
                      const y1 = 220 + 115 * Math.sin(rad);
                      const x2 = 200 + 132 * Math.cos(rad);
                      const y2 = 220 + 132 * Math.sin(rad);
                      
                      return (
                        <g key={item.value}>
                          <line
                            x1={x1}
                            y1={y1}
                            x2={x2}
                            y2={y2}
                            stroke="#cbd5e1"
                            strokeWidth="3"
                            strokeLinecap="round"
                          />
                          <text
                            x={200 + 155 * Math.cos(rad)}
                            y={220 + 155 * Math.sin(rad)}
                            textAnchor="middle"
                            dominantBaseline="middle"
                            className="tick-label"
                          >
                            {item.label}
                          </text>
                        </g>
                      );
                    })}
                  </g>
                  
                  {/* Needle shadow */}
                  <g 
                    className="needle-shadow" 
                    style={{
                      transform: `rotate(${getNeedleRotation(mtsScore)}deg)`,
                      transformOrigin: '200px 220px',
                      opacity: 0.15
                    }}
                  >
                    <line
                      x1="200"
                      y1="220"
                      x2="200"
                      y2="90"
                      stroke="#000000"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                  </g>
                  
                  {/* Needle */}
                  <g 
                    className="needle" 
                    style={{
                      transform: `rotate(${getNeedleRotation(mtsScore)}deg)`,
                      transformOrigin: '200px 220px'
                    }}
                  >
                    <line
                      x1="200"
                      y1="220"
                      x2="200"
                      y2="95"
                      stroke="#1e293b"
                      strokeWidth="5"
                      strokeLinecap="round"
                    />
                    <circle cx="200" cy="95" r="8" fill="#ef4444" stroke="#ffffff" strokeWidth="2" />
                  </g>
                  
                  {/* Center circle */}
                  <circle cx="200" cy="220" r="14" fill="#1e293b" />
                  <circle cx="200" cy="220" r="10" fill="white" />
                </svg>
                
                {/* Score Display Below Meter */}
                <div className="score-display-below">
                  <div className="score-value-large">{mtsScore}</div>
                  {showScore && (
                    <div className="score-category-label" style={{ color: scoreCategory.color }}>
                      {scoreCategory.label}
                    </div>
                  )}
                  {!showScore && !isCalculating && (
                    <div className="score-placeholder-text">--</div>
                  )}
                </div>
              </div>

              {/* Status Text */}
              {isCalculating && (
                <p className="status-text calculating">
                  <span className="status-icon">⚡</span>
                  Analyzing your financial behavior...
                </p>
              )}

              {/* Action Buttons */}
              <div className="speedometer-actions">
                {!showScore ? (
                  <button 
                    className="calculate-btn" 
                    onClick={calculateMTS}
                    disabled={isCalculating}
                  >
                    {isCalculating ? (
                      <>
                        <span className="btn-spinner"></span>
                        Calculating...
                      </>
                    ) : (
                      <>
                        Calculate My Score
                        <span className="btn-arrow">→</span>
                      </>
                    )}
                  </button>
                ) : (
                  <>
                    <button className="view-details-btn" onClick={() => navigate('/score')}>
                      <span className="btn-icon">📊</span>
                      View Detailed Breakdown
                    </button>
                    <button className="recalculate-btn" onClick={calculateMTS}>
                      <span className="btn-icon">🔄</span>
                      Recalculate
                    </button>
                  </>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="features-section">
          <div className="container">
            <div className="section-header">
              <h2>Why Choose ArthNiti?</h2>
              <p>Cutting-edge technology meets financial inclusion</p>
            </div>

            <div className="features-grid">
              <div className="feature-card">
                <div className="feature-icon">🎯</div>
                <h3>Alternative Data Analysis</h3>
                <p>Leverage behavioral finance patterns, UPI transactions, and digital footprint for comprehensive credit profiling</p>
              </div>

              <div className="feature-card">
                <div className="feature-icon">⚡</div>
                <h3>Real-Time Processing</h3>
                <p>Advanced AI algorithms deliver instant credit scores with detailed breakdowns in under 3 seconds</p>
              </div>

              <div className="feature-card">
                <div className="feature-icon">👁️</div>
                <h3>Solves Credit Invisibility</h3>
                <p>Empowering millions without traditional credit history to access financial opportunities</p>
              </div>

              <div className="feature-card">
                <div className="feature-icon">🤖</div>
                <h3>Autonomous AI Flow</h3>
                <p>Self-learning AI agents orchestrate intelligent credit analysis autonomously</p>
              </div>

              <div className="feature-card">
                <div className="feature-icon">🔒</div>
                <h3>Bank-Level Security</h3>
                <p>AES-256 encryption and compliance with all data protection regulations</p>
              </div>

              <div className="feature-card">
                <div className="feature-icon">📊</div>
                <h3>Transparent Scoring</h3>
                <p>Clear breakdown of your score components with actionable insights for improvement</p>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="faq-section">
          <div className="container">
            <div className="section-header">
              <h2>Frequently Asked Questions</h2>
              <p>Everything you need to know about MTS</p>
            </div>

            <div className="faq-list">
              {faqs.map((faq) => (
                <div
                  key={faq.id}
                  className={`faq-item ${expandedFaq === faq.id ? 'expanded' : ''}`}
                  onClick={() => setExpandedFaq(expandedFaq === faq.id ? null : faq.id)}
                >
                  <div className="faq-question">
                    <span>{faq.question}</span>
                    <span className="faq-toggle">{expandedFaq === faq.id ? '−' : '+'}</span>
                  </div>
                  {expandedFaq === faq.id && (
                    <div className="faq-answer">{faq.answer}</div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default Home;