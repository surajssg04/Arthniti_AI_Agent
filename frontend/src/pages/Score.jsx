import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../styles/score.css';

function Score() {
  const [expandedSection, setExpandedSection] = useState(null);

  const userScores = {
    behavioral: 306,
    cashflow: 194,
    repayment: 162,
    positiveUsage: 54,
    total: 716
  };

  const scoreBreakdown = [
    {
      id: 'behavioral',
      title: 'Behavioral Score',
      weight: '40% Weight',
      score: userScores.behavioral,
      maxScore: 340,
      color: '#667eea',
      icon: '🎯',
      description: 'Evaluates your financial discipline through digital payment patterns and behavioral consistency.',
      features: [
        { name: 'UPI Success Rate', logic: 'Percentage of successful UPI transactions', condition: '>95%', points: 15 },
        { name: 'Regular UPI Spending', logic: 'Consistent digital payment activity', condition: '≥3/month', points: 10 },
        { name: 'Bill Payments on Time', logic: 'Timely payment of utility bills', condition: '≥80%', points: 10 },
        { name: 'Auto-debit Usage', logic: 'Automated recurring payment setup', condition: 'Active', points: 20 },
        { name: 'Payment Bounces', logic: 'Zero failed payments in last 90 days', condition: 'None', points: 20 },
        { name: 'Reminder Acknowledgment', logic: 'Response to payment reminders', condition: 'Active', points: 10 },
        { name: 'Financial App Usage', logic: 'Digital financial literacy indicator', condition: 'Active', points: 15 }
      ]
    },
    {
      id: 'cashflow',
      title: 'Cashflow Stability Score',
      weight: '30% Weight',
      score: userScores.cashflow,
      maxScore: 255,
      color: '#f59e0b',
      icon: '💰',
      description: 'Measures income consistency, spending patterns, and overall financial stability.',
      features: [
        { name: 'Net Monthly Surplus', logic: 'Average monthly savings after expenses', condition: '>₹1,000', points: 15 },
        { name: 'Income Consistency', logic: 'Regular salary or income credits', condition: '≥2/month', points: 20 },
        { name: 'Balance Variance', logic: 'Account balance stability over 60-90 days', condition: '<25%', points: 10 },
        { name: 'Overdraft Avoidance', logic: 'No negative balance alerts', condition: 'None', points: 20 },
        { name: 'Expense-to-Income Ratio', logic: 'Healthy spending behavior', condition: '<80%', points: 20 }
      ]
    },
    {
      id: 'repayment',
      title: 'Repayment Signal Score',
      weight: '20% Weight',
      score: userScores.repayment,
      maxScore: 225,
      color: '#10b981',
      icon: '✅',
      description: 'Predicts repayment likelihood based on historical payment behavior and credit patterns.',
      features: [
        { name: 'EMI Payment History', logic: 'On-time loan installment payments', condition: 'On time', points: 30 },
        { name: 'Utility Bill Streak', logic: 'Consecutive months of timely bill payments', condition: '3+ months', points: 30 },
        { name: 'Past Payment Bounces', logic: 'Penalty for historical payment failures', condition: 'If any', points: -10 },
        { name: 'Reminder Response', logic: 'Engagement with repayment notifications', condition: 'Active', points: 15 }
      ]
    },
    {
      id: 'positiveUsage',
      title: 'Positive Usage Score',
      weight: '10% Weight',
      score: userScores.positiveUsage,
      maxScore: 75,
      color: '#8b5cf6',
      icon: '⭐',
      description: 'Rewards positive financial habits and long-term banking relationship indicators.',
      features: [
        { name: 'Regular Recharges', logic: 'Monthly prepaid mobile recharges', condition: 'Monthly', points: 5 },
        { name: 'Savings Transfers', logic: 'Regular transfers to savings accounts', condition: 'Active', points: 10 },
        { name: 'Minimum Balance', logic: 'Consistent account balance maintenance', condition: '₹1000+', points: 10 },
        { name: 'Account Longevity', logic: 'Long-term active banking relationship', condition: '>6 months', points: 5 }
      ]
    }
  ];

  const toggleSection = (id) => {
    setExpandedSection(expandedSection === id ? null : id);
  };

  const getPercentage = (score, maxScore) => {
    return ((score / maxScore) * 100).toFixed(1);
  };

  const getScoreGrade = (score) => {
    if (score >= 750) return { label: 'Excellent', color: '#10b981' };
    if (score >= 650) return { label: 'Good', color: '#3b82f6' };
    if (score >= 550) return { label: 'Fair', color: '#f59e0b' };
    if (score >= 450) return { label: 'Poor', color: '#ef4444' };
    return { label: 'Very Poor', color: '#dc2626' };
  };

  const grade = getScoreGrade(userScores.total);

  return (
    <div className="score-page">
      <Header />

      {/* Hero Section */}
      <section className="score-hero">
        <div className="score-hero-container">
          <div className="score-hero-content">
            <h1 className="score-hero-title">Your Money Trust Score</h1>
            <p className="score-hero-subtitle">
              A comprehensive analysis of your creditworthiness based on behavioral patterns and financial health
            </p>
          </div>

          <div className="score-hero-card">
            <div className="score-display">
              <div className="score-number">{userScores.total}</div>
              <div className="score-range">out of 850</div>
              <div className="score-grade" style={{ color: grade.color }}>
                {grade.label}
              </div>
            </div>
            <div className="score-chart">
              <div className="score-chart-bar">
                <div 
                  className="score-chart-fill" 
                  style={{ 
                    width: `${(userScores.total / 850) * 100}%`,
                    background: `linear-gradient(90deg, ${grade.color}, ${grade.color}dd)`
                  }}
                />
              </div>
              <div className="score-chart-labels">
                <span>300</span>
                <span>500</span>
                <span>700</span>
                <span>850</span>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Score Breakdown */}
      <section className="score-breakdown-section">
        <div className="score-container">
          <div className="section-header-main">
            <h2>Score Component Breakdown</h2>
            <p>Click on each section to view detailed criteria and point distribution</p>
          </div>

          <div className="score-grid">
            {scoreBreakdown.map((section, index) => (
              <div 
                key={section.id} 
                className="score-card"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div 
                  className="score-card-header"
                  onClick={() => toggleSection(section.id)}
                >
                  <div className="score-card-icon" style={{ background: section.color }}>
                    {section.icon}
                  </div>
                  <div className="score-card-info">
                    <div className="score-card-title">{section.title}</div>
                    <div className="score-card-weight">{section.weight}</div>
                  </div>
                  <div className="score-card-score">
                    <div className="score-card-points" style={{ color: section.color }}>
                      {section.score}
                    </div>
                    <div className="score-card-max">/ {section.maxScore}</div>
                  </div>
                  <button className="score-card-toggle">
                    {expandedSection === section.id ? '−' : '+'}
                  </button>
                </div>

                <div className="score-card-progress">
                  <div 
                    className="score-card-progress-fill"
                    style={{
                      width: `${getPercentage(section.score, section.maxScore)}%`,
                      background: section.color
                    }}
                  />
                </div>

                <p className="score-card-description">{section.description}</p>

                {expandedSection === section.id && (
                  <div className="score-card-details">
                    <div className="details-table">
                      <div className="details-header">
                        <div>Feature</div>
                        <div>Criteria</div>
                        <div>Points</div>
                      </div>
                      {section.features.map((feature, idx) => (
                        <div key={idx} className="details-row">
                          <div className="details-feature">
                            <div className="feature-name">{feature.name}</div>
                            <div className="feature-logic">{feature.logic}</div>
                          </div>
                          <div className="details-condition">
                            {feature.condition || '—'}
                          </div>
                          <div 
                            className="details-points"
                            style={{ color: feature.points < 0 ? '#ef4444' : section.color }}
                          >
                            {feature.points > 0 ? '+' : ''}{feature.points}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tips Section */}
      <section className="score-tips-section">
        <div className="score-container">
          <div className="tips-card">
            <div className="tips-icon">💡</div>
            <div className="tips-content">
              <h3 className="tips-title">How to Improve Your Score</h3>
              <div className="tips-grid">
                <div className="tip-item">
                  <span className="tip-number">1</span>
                  <p>Maintain consistent digital payment activity with high success rates</p>
                </div>
                <div className="tip-item">
                  <span className="tip-number">2</span>
                  <p>Set up auto-debit for recurring bills to ensure timely payments</p>
                </div>
                <div className="tip-item">
                  <span className="tip-number">3</span>
                  <p>Keep your expense-to-income ratio below 80% for better cashflow</p>
                </div>
                <div className="tip-item">
                  <span className="tip-number">4</span>
                  <p>Build a consistent payment history with zero bounces or delays</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default Score;