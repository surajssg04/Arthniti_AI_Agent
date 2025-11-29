import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import '../styles/help.css';

function Help() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedFaq, setExpandedFaq] = useState(null);
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const categories = [
    { id: 'all', name: 'All Topics', icon: '📚' },
    { id: 'score', name: 'Credit Score', icon: '📊' },
    { id: 'loans', name: 'Loans', icon: '💰' },
    { id: 'account', name: 'Account', icon: '👤' },
    { id: 'payments', name: 'Payments', icon: '💳' },
    { id: 'security', name: 'Security', icon: '🔒' }
  ];

  const faqs = [
    {
      category: 'score',
      question: 'What is MTS Credit Score?',
      answer: 'MTS (Multi-factor Trust Score) is a comprehensive credit scoring system that evaluates your financial health based on multiple factors including payment history, credit utilization, length of credit history, and recent credit inquiries. Scores range from 300 to 900.'
    },
    {
      category: 'score',
      question: 'How is my credit score calculated?',
      answer: 'Your MTS score is calculated using: Payment History (35%), Credit Utilization (30%), Length of Credit History (15%), Types of Credit (10%), and Recent Credit Inquiries (10%). Regular monitoring and responsible credit behavior help improve your score.'
    },
    {
      category: 'score',
      question: 'How often is my score updated?',
      answer: 'Your credit score is updated monthly based on information reported by financial institutions. Major changes in your credit behavior may reflect in 30-45 days.'
    },
    {
      category: 'score',
      question: 'What is a good credit score?',
      answer: 'Credit scores are categorized as: Poor (300-549), Fair (550-649), Good (650-749), Very Good (750-849), and Excellent (850-900). A score above 700 is generally considered good for loan approvals.'
    },
    {
      category: 'loans',
      question: 'How do I apply for a loan?',
      answer: 'Navigate to the Loans page, select your desired loan type, fill in the application form with accurate details, and submit. You will receive instant eligibility results and bank offers based on your credit score and financial profile.'
    },
    {
      category: 'loans',
      question: 'What documents are required for loan approval?',
      answer: 'Common documents include: Identity proof (Aadhar/PAN), Address proof, Income proof (salary slips/ITR), Bank statements (last 6 months), Employment proof, and existing loan statements. Requirements may vary by loan type.'
    },
    {
      category: 'loans',
      question: 'How long does loan approval take?',
      answer: 'Pre-approval is instant on our platform. Final approval from banks typically takes 24-48 hours for personal loans, 3-7 days for business loans, and 7-15 days for home loans, depending on documentation verification.'
    },
    {
      category: 'loans',
      question: 'Can I prepay my loan?',
      answer: 'Yes, most loans allow prepayment. However, some banks charge a prepayment penalty (typically 2-4% of outstanding amount). Check your loan agreement for specific terms. Personal loans usually have flexible prepayment options.'
    },
    {
      category: 'account',
      question: 'How do I update my profile information?',
      answer: 'Click on your profile icon in the top right corner, select "My Profile", and update your information. Changes to critical information like PAN or Aadhar may require verification.'
    },
    {
      category: 'account',
      question: 'How do I reset my password?',
      answer: 'Click on "Forgot Password" on the login page, enter your registered email/mobile, and follow the verification process. You will receive a password reset link via email/SMS.'
    },
    {
      category: 'account',
      question: 'Can I delete my account?',
      answer: 'Yes, you can request account deletion from Settings > Account > Delete Account. Please note this action is irreversible and all your data will be permanently removed after 30 days.'
    },
    {
      category: 'payments',
      question: 'What payment methods are accepted?',
      answer: 'We accept UPI, Net Banking, Credit/Debit Cards, and Digital Wallets. All transactions are secured with 256-bit SSL encryption and comply with RBI guidelines.'
    },
    {
      category: 'payments',
      question: 'Is my payment information secure?',
      answer: 'Yes, we use industry-standard encryption and never store your complete card details. All payment processing is handled through PCI-DSS compliant payment gateways.'
    },
    {
      category: 'payments',
      question: 'What if my payment fails?',
      answer: 'If payment fails, amount will be automatically refunded to your source account within 5-7 business days. Check your bank balance, try a different payment method, or contact support if issue persists.'
    },
    {
      category: 'security',
      question: 'How is my data protected?',
      answer: 'We use bank-grade security with 256-bit SSL encryption, two-factor authentication, and regular security audits. Your data is stored in secure servers compliant with Indian data protection laws.'
    },
    {
      category: 'security',
      question: 'Do you share my information with third parties?',
      answer: 'We only share necessary information with partner banks for loan processing. We never sell your data. Read our Privacy Policy for complete details on data usage and protection.'
    },
    {
      category: 'security',
      question: 'What should I do if I suspect fraud?',
      answer: 'Immediately change your password, enable 2FA, and contact our support team. Monitor your account for suspicious activities and report them. We have a dedicated fraud prevention team available 24/7.'
    }
  ];

  const quickLinks = [
    {
      icon: '📖',
      title: 'User Guide',
      description: 'Complete guide to using ArthNiti',
      action: 'View Guide'
    },
    {
      icon: '🎥',
      title: 'Video Tutorials',
      description: 'Step-by-step video instructions',
      action: 'Watch Videos'
    },
    {
      icon: '💬',
      title: 'Live Chat',
      description: 'Chat with our support team',
      action: 'Start Chat'
    },
    {
      icon: '📞',
      title: 'Call Support',
      description: 'Mon-Sat, 9 AM - 6 PM',
      action: '1800-XXX-XXXX'
    }
  ];

  const filteredFaqs = faqs.filter(faq => {
    const matchesCategory = activeCategory === 'all' || faq.category === activeCategory;
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const toggleFaq = (index) => {
    setExpandedFaq(expandedFaq === index ? null : index);
  };

  const handleInputChange = (e) => {
    setContactForm({ ...contactForm, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Contact form submitted:', contactForm);
    alert('Thank you for contacting us! We will get back to you within 24 hours.');
    setContactForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <div className="help-page">
      <Header />

      {/* Hero Section */}
      <section className="help-hero">
        <div className="help-hero-container">
          <h1 className="help-hero-title">How can we help you?</h1>
          <p className="help-hero-subtitle">
            Find answers to common questions or reach out to our support team
          </p>
          
          {/* Search Bar */}
          <div className="help-search-bar">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search for help articles, FAQs, guides..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="help-main-content">
        <div className="help-container">
          
          {/* Quick Links */}
          <section className="quick-links-section">
            <div className="quick-links-grid">
              {quickLinks.map((link, index) => (
                <div key={index} className="quick-link-card">
                  <div className="quick-link-icon">{link.icon}</div>
                  <h3 className="quick-link-title">{link.title}</h3>
                  <p className="quick-link-description">{link.description}</p>
                  <button className="quick-link-button">{link.action}</button>
                </div>
              ))}
            </div>
          </section>

          {/* Categories */}
          <section className="categories-section">
            <h2 className="section-title">Browse by Category</h2>
            <div className="categories-grid">
              {categories.map((category) => (
                <button
                  key={category.id}
                  className={`category-card ${activeCategory === category.id ? 'active' : ''}`}
                  onClick={() => setActiveCategory(category.id)}
                >
                  <span className="category-icon">{category.icon}</span>
                  <span className="category-name">{category.name}</span>
                </button>
              ))}
            </div>
          </section>

          {/* FAQs */}
          <section className="faq-section">
            <h2 className="section-title">
              {activeCategory === 'all' ? 'Frequently Asked Questions' : `${categories.find(c => c.id === activeCategory)?.name} Questions`}
            </h2>
            
            {filteredFaqs.length > 0 ? (
              <div className="faq-list">
                {filteredFaqs.map((faq, index) => (
                  <div key={index} className={`faq-item ${expandedFaq === index ? 'expanded' : ''}`}>
                    <button 
                      className="faq-question"
                      onClick={() => toggleFaq(index)}
                    >
                      <span className="faq-question-text">{faq.question}</span>
                      <span className="faq-icon">+</span>
                    </button>
                    <div className="faq-answer">
                      <p>{faq.answer}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="no-results">
                <span className="no-results-icon">🔍</span>
                <p>No results found for "{searchQuery}"</p>
                <button className="clear-search-button" onClick={() => setSearchQuery('')}>
                  Clear Search
                </button>
              </div>
            )}
          </section>

          {/* Contact Form */}
          <section className="contact-section">
            <div className="contact-card">
              <div className="contact-header">
                <h2>Still need help?</h2>
                <p>Send us a message and we'll get back to you within 24 hours</p>
              </div>

              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={contactForm.name}
                      onChange={handleInputChange}
                      placeholder="Enter your name"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={contactForm.email}
                      onChange={handleInputChange}
                      placeholder="your.email@example.com"
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label>Subject *</label>
                  <input
                    type="text"
                    name="subject"
                    value={contactForm.subject}
                    onChange={handleInputChange}
                    placeholder="What is your inquiry about?"
                    required
                  />
                </div>

                <div className="form-group">
                  <label>Message *</label>
                  <textarea
                    name="message"
                    value={contactForm.message}
                    onChange={handleInputChange}
                    placeholder="Describe your issue or question in detail..."
                    rows="6"
                    required
                  ></textarea>
                </div>

                <button type="submit" className="submit-button">
                  Send Message
                </button>
              </form>
            </div>
          </section>

          {/* Contact Info */}
          <section className="contact-info-section">
            <div className="contact-info-grid">
              <div className="contact-info-card">
                <div className="contact-info-icon">📧</div>
                <h3>Email Support</h3>
                <p>support@arthniti.com</p>
                <span className="response-time">Response within 24 hours</span>
              </div>
              <div className="contact-info-card">
                <div className="contact-info-icon">📞</div>
                <h3>Phone Support</h3>
                <p>1800-XXX-XXXX</p>
                <span className="response-time">Mon-Sat: 9 AM - 6 PM</span>
              </div>
              <div className="contact-info-card">
                <div className="contact-info-icon">💬</div>
                <h3>Live Chat</h3>
                <p>Available Now</p>
                <span className="response-time">Average wait: 2 mins</span>
              </div>
            </div>
          </section>

        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Help;