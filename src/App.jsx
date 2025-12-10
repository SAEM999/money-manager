import React, { useState, useEffect, createContext, useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, Navigate, useNavigate, useLocation } from 'react-router-dom';

// Context for Auth and Wallet
const AppContext = createContext();

const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
};

// App Provider
const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [wallet, setWallet] = useState({ balance: 0, transactions: [] });
  const [bills, setBills] = useState([
    { id: 1, name: 'Rent', amount: 15000, dueDate: '5th', paid: false, category: 'housing' },
    { id: 2, name: 'Electricity', amount: 2000, dueDate: '10th', paid: false, category: 'utilities' },
    { id: 3, name: 'WiFi', amount: 999, dueDate: '15th', paid: false, category: 'utilities' },
    { id: 4, name: 'Food', amount: 8000, dueDate: '1st', paid: false, category: 'food' }
  ]);

  useEffect(() => {
    const savedUser = localStorage.getItem('user');
    const savedWallet = localStorage.getItem('wallet');
    const savedBills = localStorage.getItem('bills');
    
    if (savedUser) setUser(JSON.parse(savedUser));
    if (savedWallet) setWallet(JSON.parse(savedWallet));
    if (savedBills) setBills(JSON.parse(savedBills));
  }, []);

  const login = (email, password) => {
    const userData = { email, name: email.split('@')[0] };
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    return true;
  };

  const register = (name, email, password) => {
    const userData = { email, name };
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  const addMoney = (amount) => {
    const newBalance = wallet.balance + amount;
    const transaction = {
      id: Date.now(),
      type: 'credit',
      amount,
      description: 'Money Added',
      date: new Date().toISOString()
    };
    const newWallet = {
      balance: newBalance,
      transactions: [transaction, ...wallet.transactions]
    };
    setWallet(newWallet);
    localStorage.setItem('wallet', JSON.stringify(newWallet));
  };

  const payBill = (billId) => {
    const bill = bills.find(b => b.id === billId);
    if (!bill || wallet.balance < bill.amount) return false;

    const newBalance = wallet.balance - bill.amount;
    const transaction = {
      id: Date.now(),
      type: 'debit',
      amount: bill.amount,
      description: `Paid ${bill.name}`,
      date: new Date().toISOString()
    };

    const newWallet = {
      balance: newBalance,
      transactions: [transaction, ...wallet.transactions]
    };

    const newBills = bills.map(b => 
      b.id === billId ? { ...b, paid: true } : b
    );

    setWallet(newWallet);
    setBills(newBills);
    localStorage.setItem('wallet', JSON.stringify(newWallet));
    localStorage.setItem('bills', JSON.stringify(newBills));
    return true;
  };

  return (
    <AppContext.Provider value={{ user, wallet, bills, login, register, logout, addMoney, payBill }}>
      {children}
    </AppContext.Provider>
  );
};

// Protected Route
const ProtectedRoute = ({ children }) => {
  const { user } = useAppContext();
  return user ? children : <Navigate to="/login" />;
};

// Navbar Component
const Navbar = () => {
  const { user, logout } = useAppContext();
  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-container">
        <Link to="/" className="logo">
         <img src="/logo.jpg" alt="MoneyManager Logo" className="logo-img" />
          <span>MoneyManager</span>
        </Link>
        
        <button className="mobile-toggle" onClick={() => setMobileMenu(!mobileMenu)}>
          ☰
        </button>

        <div className={`nav-links ${mobileMenu ? 'active' : ''}`}>
          <Link to="/" onClick={() => setMobileMenu(false)}>Home</Link>
          <Link to="/about" onClick={() => setMobileMenu(false)}>About</Link>
          <Link to="/help" onClick={() => setMobileMenu(false)}>Help</Link>
          <Link to="/feedback" onClick={() => setMobileMenu(false)}>Feedback</Link>
          {user ? (
            <>
              <Link to="/dashboard" onClick={() => setMobileMenu(false)}>Dashboard</Link>
              <button onClick={handleLogout} className="btn-logout">Logout</button>
            </>
          ) : (
            <>
              <Link to="/login" onClick={() => setMobileMenu(false)} className="btn-secondary">Login</Link>
              <Link to="/register" onClick={() => setMobileMenu(false)} className="btn-primary">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

// Footer Component
const Footer = () => (
  <footer className="footer">
    <div className="footer-content">
      <div className="footer-section">
        <h3 className='Money image'> MoneyManager</h3>
        <p>Your smart financial companion</p>
      </div>
      <div className="footer-section">
        <h4>Quick Links</h4>
        <Link to="/about">About</Link>
        <Link to="/help">Help</Link>
        <Link to="/feedback">Feedback</Link>
      </div>
      <div className="footer-section">
        <h4>Contact</h4>
        <p>saemsheikh777@gmail.com</p>
        <p>+91 7018814419</p>
      </div>
    </div>
    <div className="footer-bottom">
      <p>&copy; 2024 MoneyManager. All rights reserved.</p>
    </div>
  </footer>
);

// Home Page
const HomePage = () => {
  const navigate = useNavigate();
  const { user } = useAppContext();

  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.animate-on-scroll').forEach(el => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  const tips = [
    { icon: '🎯', title: 'Set Goals', desc: 'Define clear savings targets' },
    { icon: '📊', title: 'Track Expenses', desc: 'Monitor where your money goes' },
    { icon: '💡', title: 'Smart Spending', desc: 'Make informed financial decisions' },
    { icon: '🔔', title: 'Bill Reminders', desc: 'Never miss a payment' }
  ];

  const testimonials = [
    { name: 'Yogita Mam', role: 'Software Engineer', text: 'MoneyManager helped me save ₹50,000 in just 6 months!', rating: 5 },
    { name: 'Priti Mam', role: 'Business Owner', text: 'The bill tracking feature is a game-changer for my business.', rating: 5 },
    { name: 'Anu Mam ', role: 'Software Developer', text: 'Perfect for managing my monthly expenses and savings.', rating: 5 }
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-bg"></div>
        <div className="hero-content animate-on-scroll">
          <h1 className="hero-title">
            Manage Your Money
            <span className="gradient-text"> Smarter</span>
          </h1>
          <p className="hero-subtitle">
            Track expenses, pay bills, and save money effortlessly with AI-powered insights
          </p>
          <div className="hero-buttons">
            <button onClick={() => navigate(user ? '/dashboard' : '/register')} className="btn-hero-primary">
              Get Started Free
            </button>
            <button onClick={() => navigate('/about')} className="btn-hero-secondary">
              Learn More
            </button>
          </div>
          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-number">10K+</div>
              <div className="stat-label">Happy Users</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">₹5Cr+</div>
              <div className="stat-label">Money Managed</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">50K+</div>
              <div className="stat-label">Bills Paid</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <h2 className="section-title animate-on-scroll">
            Powerful Features for <span className="gradient-text">Financial Freedom</span>
          </h2>
          <div className="features-grid">
            {[
              { icon: '👛', title: 'Digital Wallet', desc: 'Store and manage your money securely with instant transactions' },
              { icon: '📝', title: 'Bill Management', desc: 'Track and pay all your bills in one place with reminders' },
              { icon: '💡', title: 'Smart Tips', desc: 'AI-powered insights to optimize your spending habits' },
              { icon: '📊', title: 'Expense Tracker', desc: 'Visualize your spending patterns with beautiful charts' }
            ].map((feature, i) => (
              <div key={i} className="feature-card glass-card animate-on-scroll" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="feature-icon">{feature.icon}</div>
                <h3>{feature.title}</h3>
                <p>{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Helps */}
      <section className="help-section">
        <div className="container">
          <h2 className="section-title animate-on-scroll">How MoneyManager <span className="gradient-text">Helps You</span></h2>
          <div className="help-grid">
            {tips.map((tip, i) => (
              <div key={i} className="help-card animate-on-scroll" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="help-icon">{tip.icon}</div>
                <h3>{tip.title}</h3>
                <p>{tip.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="testimonials-section">
        <div className="container">
          <h2 className="section-title animate-on-scroll">What Our <span className="gradient-text">Users Say</span></h2>
          <div className="testimonials-grid">
            {testimonials.map((test, i) => (
              <div key={i} className="testimonial-card glass-card animate-on-scroll" style={{ animationDelay: `${i * 0.1}s` }}>
                <div className="stars">{'⭐'.repeat(test.rating)}</div>
                <p className="testimonial-text">"{test.text}"</p>
                <div className="testimonial-author">
                  <div className="author-avatar">{test.name[0]}</div>
                  <div>
                    <div className="author-name">{test.name}</div>
                    <div className="author-role">{test.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content animate-on-scroll">
          <h2>Ready to Take Control of Your Finances?</h2>
          <p>Join thousands of users who are already managing their money smarter</p>
          <button onClick={() => navigate('/register')} className="btn-cta">
            Start Your Journey Today
          </button>
        </div>
      </section>
    </div>
  );
};

// Register Page
const RegisterPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const { register } = useAppContext();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    register(formData.name, formData.email, formData.password);
    navigate('/dashboard');
  };

  return (
    <div className="auth-page">
      <div className="auth-container glass-card">
        <div className="auth-header">
          <h1>Create Account</h1>
          <p>Start your financial journey today</p>
        </div>
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Enter your name"
              required
            />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="your@email.com"
              required
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              placeholder="Create a strong password"
              required
            />
          </div>
          <button type="submit" className="btn-submit">Register</button>
        </form>
        <p className="auth-link">
          Already have an account? <Link to="/login">Login here</Link>
        </p>
      </div>
    </div>
  );
};

// Login Page
const LoginPage = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const { login } = useAppContext();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    login(formData.email, formData.password);
    navigate('/dashboard');
  };

  return (
    <div className="auth-page">
      <div className="auth-container glass-card">
        <div className="auth-header">
          <h1>Welcome Back</h1>
          <p>Login to manage your finances</p>
        </div>
        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="your@email.com"
              required
            />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              placeholder="Enter your password"
              required
            />
          </div>
          <button type="submit" className="btn-submit">Login</button>
        </form>
        <p className="auth-link">
          Don't have an account? <Link to="/register">Register here</Link>
        </p>
      </div>
    </div>
  );
};

// Dashboard Page
const DashboardPage = () => {
  const { user, wallet, bills, addMoney, payBill } = useAppContext();
  const [amount, setAmount] = useState('');
  const [showAddMoney, setShowAddMoney] = useState(false);

  const handleAddMoney = () => {
    if (amount && parseFloat(amount) > 0) {
      addMoney(parseFloat(amount));
      setAmount('');
      setShowAddMoney(false);
    }
  };

  const handlePayBill = (billId) => {
    const success = payBill(billId);
    if (!success) alert('Insufficient balance or bill already paid!');
  };

  const totalBills = bills.reduce((sum, bill) => sum + (bill.paid ? 0 : bill.amount), 0);
  const paidBills = bills.filter(b => b.paid).length;

  const savingTips = [
    '💡 Try the 50-30-20 rule: 50% needs, 30% wants, 20% savings',
    '🎯 Set up automatic transfers to your savings account',
    '📱 Cancel unused subscriptions to save ₹500-2000/month',
    '🛒 Make a shopping list before grocery shopping',
    '☕ Reduce eating out - cook at home to save ₹5000/month'
  ];

  return (
    <div className="dashboard-page">
      <div className="dashboard-header">
        <h1>Welcome back, {user.name}!</h1>
        <p>Manage your finances efficiently</p>
      </div>

      <div className="dashboard-grid">
        {/* Wallet Card */}
        <div className="dashboard-card glass-card wallet-card">
          <div className="card-header">
            <h2>💰 Your Wallet</h2>
            <button onClick={() => setShowAddMoney(!showAddMoney)} className="btn-add">
              + Add Money
            </button>
          </div>
          <div className="wallet-balance">
            <div className="balance-label">Current Balance</div>
            <div className="balance-amount">₹{wallet.balance.toLocaleString()}</div>
          </div>
          {showAddMoney && (
            <div className="add-money-form">
              <input
                type="number"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                placeholder="Enter amount"
                className="money-input"
              />
              <button onClick={handleAddMoney} className="btn-confirm">Add</button>
            </div>
          )}
        </div>

        {/* Bills Overview */}
        <div className="dashboard-card glass-card">
          <h2>📝 Bills Overview</h2>
          <div className="bills-stats">
            <div className="stat">
              <div className="stat-value">₹{totalBills.toLocaleString()}</div>
              <div className="stat-label">Pending Bills</div>
            </div>
            <div className="stat">
              <div className="stat-value">{paidBills}/{bills.length}</div>
              <div className="stat-label">Paid This Month</div>
            </div>
          </div>
        </div>

        {/* Smart Tips */}
        <div className="dashboard-card glass-card tips-card">
          <h2>💡 Smart Money Tips</h2>
          <div className="tips-list">
            {savingTips.map((tip, i) => (
              <div key={i} className="tip-item">{tip}</div>
            ))}
          </div>
        </div>

        {/* Bills List */}
        <div className="dashboard-card glass-card bills-list-card">
          <h2>📋 Your Bills</h2>
          <div className="bills-list">
            {bills.map(bill => (
              <div key={bill.id} className={`bill-item ${bill.paid ? 'paid' : ''}`}>
                <div className="bill-info">
                  <div className="bill-name">{bill.name}</div>
                  <div className="bill-due">Due: {bill.dueDate}</div>
                </div>
                <div className="bill-actions">
                  <div className="bill-amount">₹{bill.amount.toLocaleString()}</div>
                  {!bill.paid ? (
                    <button onClick={() => handlePayBill(bill.id)} className="btn-pay">
                      Pay Now
                    </button>
                  ) : (
                    <span className="paid-badge">✓ Paid</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Transaction History */}
        <div className="dashboard-card glass-card transactions-card">
          <h2>📊 Recent Transactions</h2>
          <div className="transactions-list">
            {wallet.transactions.slice(0, 5).map(t => (
              <div key={t.id} className="transaction-item">
                <div className="transaction-info">
                  <div className="transaction-desc">{t.description}</div>
                  <div className="transaction-date">
                    {new Date(t.date).toLocaleDateString()}
                  </div>
                </div>
                <div className={`transaction-amount ${t.type}`}>
                  {t.type === 'credit' ? '+' : '-'}₹{t.amount.toLocaleString()}
                </div>
              </div>
            ))}
            {wallet.transactions.length === 0 && (
              <p className="no-transactions">No transactions yet</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// About Page
const AboutPage = () => (
  <div className="content-page">
    <div className="page-header">
      <h1>About MoneyManager</h1>
      <p>Your trusted financial companion</p>
    </div>
    <div className="content-container">
      <div className="content-card glass-card">
        <h2>🎯 Our Mission</h2>
        <p>
          MoneyManager was created to help individuals take control of their finances with ease.
          We believe everyone deserves access to powerful financial tools that are simple to use.
        </p>
      </div>
      <div className="content-card glass-card">
        <h2>✨ What We Offer</h2>
        <ul className="feature-list">
          <li>💰 Secure digital wallet for managing your money</li>
          <li>📝 Easy bill tracking and payment reminders</li>
          <li>📊 Detailed expense analytics and insights</li>
          <li>💡 AI-powered money-saving recommendations</li>
          <li>🔒 Bank-level security for your data</li>
        </ul>
      </div>
      <div className="content-card glass-card">
        <h2>🚀 Our Vision</h2>
        <p>
          To empower millions of people to achieve financial freedom through smart money management
          and intelligent insights. We're building the future of personal finance, one user at a time.
        </p>
      </div>
    </div>
  </div>
);

// Help Page
const HelpPage = () => (
  <div className="content-page">
    <div className="page-header">
      <h1>Help Center</h1>
      <p>Find answers to common questions</p>
    </div>
    <div className="content-container">
      <div className="content-card glass-card">
        <h2>❓ Frequently Asked Questions</h2>
        <div className="faq-item">
          <h3>How do I add money to my wallet?</h3>
          <p>Go to your dashboard and click the "Add Money" button in your wallet card. Enter the amount and confirm.</p>
        </div>
        <div className="faq-item">
          <h3>How do I pay bills?</h3>
          <p>Navigate to the Bills section on your dashboard. Click "Pay Now" next to any pending bill.</p>
        </div>
        <div className="faq-item">
          <h3>Is my data secure?</h3>
          <p>Yes! We use industry-standard encryption and security measures to protect your data.</p>
        </div>
        <div className="faq-item">
          <h3>Can I track my spending history?</h3>
          <p>Absolutely! Check the "Recent Transactions" section on your dashboard to see all your financial activity.</p>
        </div>
      </div>
      <div className="content-card glass-card">
        <h2>📧 Contact Support</h2>
        <p>Still need help? Our support team is here for you!</p>
        <p>Email: support@moneymanager.com</p>
        <p>Phone: +91 98765 43210</p>
        <p>Hours: Monday - Friday, 9 AM - 6 PM IST</p>
      </div>
    </div>
  </div>
);

// Feedback Page
const FeedbackPage = () => {
  const [feedback, setFeedback] = useState({ name: '', email: '', message: '', rating: 5 });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFeedback({ name: '', email: '', message: '', rating: 5 });
    }, 3000);
  };

  return (
    <div className="content-page">
      <div className="page-header">
        <h1>We Value Your Feedback</h1>
        <p>Help us improve MoneyManager</p>
      </div>
      <div className="content-container">
        <div className="feedback-container glass-card">
          {submitted ? (
            <div className="success-message">
              <div className="success-icon">✓</div>
              <h2>Thank You!</h2>
              <p>Your feedback has been submitted successfully.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="feedback-form">
              <div className="form-group">
                <label>Your Name</label>
                <input
                  type="text"
                  value={feedback.name}
                  onChange={(e) => setFeedback({ ...feedback, name: e.target.value })}
                  placeholder="Enter your name"
                  required
                />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input
                  type="email"
                  value={feedback.email}
                  onChange={(e) => setFeedback({ ...feedback, email: e.target.value })}
                  placeholder="your@email.com"
                  required
                />
              </div>
              <div className="form-group">
                <label>Rating</label>
                <div className="rating-selector">
                  {[1, 2, 3, 4, 5].map(star => (
                    <button
                      key={star}
                      type="button"
                      className={`star ${feedback.rating >= star ? 'active' : ''}`}
                      onClick={() => setFeedback({ ...feedback, rating: star })}
                    >
                      ⭐
                    </button>
                  ))}
                </div>
              </div>
              <div className="form-group">
                <label>Your Feedback</label>
                <textarea
                  value={feedback.message}
                  onChange={(e) => setFeedback({ ...feedback, message: e.target.value })}
                  placeholder="Tell us what you think..."
                  rows="5"
                  required
                />
              </div>
              <button type="submit" className="btn-submit">Submit Feedback</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

// Main App Component
const App = () => {
  return (
    <AppProvider>
      <Router>
        <div className="app">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/help" element={<HelpPage />} />
              <Route path="/feedback" element={<FeedbackPage />} />
              <Route path="/dashboard" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
      <style>{`
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }

        body {
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif;
          background: linear-gradient(135deg, #667eea 0%, #a57ad1ff 100%);
          min-height: 100vh;
          color: #333;
        }

        .app {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }

        .main-content {
          flex: 1;
          padding-top: 70px;
        }

        /* Navbar */
        .navbar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          transition: all 0.3s ease;
          border-bottom: 1px solid rgba(255, 255, 255, 0.2);
        }

        .navbar.scrolled {
          background: rgba(255, 255, 255, 0.95);
          box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);
        }

        .nav-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 1rem 2rem;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }

        .logo {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
}

.logo-img {
  width: 40px;           /* Resize as needed */
  height: 40px;
  object-fit: contain;
  border-radius: 8px;    /* soft corners */
  transition: transform 0.3s ease, filter 0.3s ease;
}

.logo:hover .logo-img {
  transform: scale(1.1);
  filter: drop-shadow(0 0 6px rgba(0, 0, 0, 0.25));
}

.logo span {
  font-size: 1.4rem;
  font-weight: 700;
  color: #222;
}
  .logo-img {
  width: 42px;
  height: 42px;
  border-radius: 12px;
  padding: 4px;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(10px);
}   



        .mobile-toggle {
          display: none;
          background: none;
          border: none;
          font-size: 1.5rem;
          color: white;
          cursor: pointer;
        }

        .navbar.scrolled .mobile-toggle {
          color: #333;
        }

        .nav-links {
          display: flex;
          align-items: center;
          gap: 2rem;
        }

        .nav-links a {
          color: white;
          text-decoration: none;
          font-weight: 500;
          transition: all 0.3s ease;
          position: relative;
        }

        .navbar.scrolled .nav-links a {
          color: #333;
        }

        .nav-links a:hover {
          color: #ffd700;
          transform: translateY(-2px);
        }

        .btn-primary, .btn-secondary, .btn-logout {
          padding: 0.6rem 1.5rem;
          border-radius: 50px;
          text-decoration: none;
          font-weight: 600;
          transition: all 0.3s ease;
          cursor: pointer;
          border: 2px solid;
        }

        .btn-primary {
          background: linear-gradient(135deg, #667eea, #764ba2);
          color: white;
          border-color: transparent;
        }

        .btn-primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(102, 126, 234, 0.4);
        }

        .btn-secondary {
          background: transparent;
          color: white;
          border-color: white;
        }

        .navbar.scrolled .btn-secondary {
          color: #667eea;
          border-color: #667eea;
        }

        .btn-logout {
          background: #ff6b6b;
          color: white;
          border-color: transparent;
        }

        /* Hero Section */
        .hero {
          position: relative;
          min-height: 100vh;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          padding: 2rem;
        }

        .hero-bg {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          opacity: 0.9;
        }

        .hero-bg::before {
          content: '';
          position: absolute;
          width: 200%;
          height: 200%;
          background: radial-gradient(circle, rgba(255,255,255,0.1) 1px, transparent 1px);
          background-size: 50px 50px;
          animation: moveBackground 20s linear infinite;
        }

        @keyframes moveBackground {
          0% { transform: translate(0, 0); }
          100% { transform: translate(50px, 50px); }
        }

        .hero-content {
          position: relative;
          z-index: 1;
          text-align: center;
          max-width: 900px;
          color: white;
        }

        .hero-title {
          font-size: 4rem;
          font-weight: 800;
          margin-bottom: 1.5rem;
          line-height: 1.2;
          animation: fadeInUp 0.8s ease;
        }

        .gradient-text {
          background: linear-gradient(135deg, #ffd700, #ffed4e);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }

        .hero-subtitle {
          font-size: 1.3rem;
          margin-bottom: 2.5rem;
          opacity: 0.95;
          animation: fadeInUp 0.8s ease 0.2s both;
        }

        .hero-buttons {
          display: flex;
          gap: 1rem;
          justify-content: center;
          margin-bottom: 4rem;
          animation: fadeInUp 0.8s ease 0.4s both;
        }

        .btn-hero-primary, .btn-hero-secondary {
          padding: 1rem 2.5rem;
          font-size: 1.1rem;
          border-radius: 50px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s ease;
          border: none;
        }

        .btn-hero-primary {
          background: white;
          color: #667eea;
        }

        .btn-hero-primary:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 35px rgba(255, 255, 255, 0.3);
        }

        .btn-hero-secondary {
          background: transparent;
          color: white;
          border: 2px solid white;
        }

        .btn-hero-secondary:hover {
          background: white;
          color: #667eea;
        }

        .hero-stats {
          display: flex;
          justify-content: center;
          gap: 4rem;
          animation: fadeInUp 0.8s ease 0.6s both;
        }

        .stat-item {
          text-align: center;
        }

        .stat-number {
          font-size: 2.5rem;
          font-weight: 800;
          color: #ffd700;
        }

        .stat-label {
          font-size: 1rem;
          opacity: 0.9;
          margin-top: 0.5rem;
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Sections */
        .section-title {
          text-align: center;
          font-size: 2.5rem;
          font-weight: 800;
          margin-bottom: 3rem;
          color: white;
        }

        .container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 5rem 2rem;
        }

        /* Features Section */
        .features-section {
          background: rgba(255, 255, 255, 0.05);
          backdrop-filter: blur(10px);
        }

        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
        }

        .feature-card {
          padding: 2rem;
          text-align: center;
          transition: all 0.3s ease;
          cursor: pointer;
        }

        .feature-card:hover {
          transform: translateY(-10px);
        }

        .feature-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
          animation: bounce 2s infinite;
        }

        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }

        .feature-card h3 {
          font-size: 1.5rem;
          margin-bottom: 1rem;
          color: white;
        }

        .feature-card p {
          color: rgba(255, 255, 255, 0.8);
          line-height: 1.6;
        }

        /* Glass Card */
        .glass-card {
          background: rgba(255, 255, 255, 0.1);
          backdrop-filter: blur(10px);
          border-radius: 20px;
          border: 1px solid rgba(255, 255, 255, 0.2);
          box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
        }

        /* Help Section */
        .help-section {
          background: rgba(0, 0, 0, 0.1);
        }

        .help-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
        }

        .help-card {
          background: rgba(255, 255, 255, 0.15);
          backdrop-filter: blur(10px);
          padding: 2rem;
          border-radius: 15px;
          text-align: center;
          transition: all 0.3s ease;
          border: 1px solid rgba(255, 255, 255, 0.3);
        }

        .help-card:hover {
          transform: translateY(-5px);
          background: rgba(255, 255, 255, 0.2);
        }

        .help-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
        }

        .help-card h3 {
          color: white;
          margin-bottom: 0.5rem;
          font-size: 1.3rem;
        }

        .help-card p {
          color: rgba(255, 255, 255, 0.9);
        }

        /* Testimonials */
        .testimonials-section {
          background: rgba(255, 255, 255, 0.05);
        }

        .testimonials-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }

        .testimonial-card {
          padding: 2rem;
          transition: all 0.3s ease;
        }

        .testimonial-card:hover {
          transform: translateY(-5px);
        }

        .stars {
          font-size: 1.2rem;
          margin-bottom: 1rem;
        }

        .testimonial-text {
          color: white;
          font-size: 1.1rem;
          margin-bottom: 1.5rem;
          font-style: italic;
          line-height: 1.6;
        }

        .testimonial-author {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .author-avatar {
          width: 50px;
          height: 50px;
          border-radius: 50%;
          background: linear-gradient(135deg, #ffd700, #ffed4e);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
          font-weight: bold;
          color: #667eea;
        }

        .author-name {
          color: white;
          font-weight: 600;
        }

        .author-role {
          color: rgba(255, 255, 255, 0.7);
          font-size: 0.9rem;
        }

        /* CTA Section */
        .cta-section {
          background: linear-gradient(135deg, rgba(102, 126, 234, 0.3), rgba(118, 75, 162, 0.3));
          padding: 5rem 2rem;
          text-align: center;
        }

        .cta-content h2 {
          color: white;
          font-size: 2.5rem;
          margin-bottom: 1rem;
        }

        .cta-content p {
          color: rgba(255, 255, 255, 0.9);
          font-size: 1.2rem;
          margin-bottom: 2rem;
        }

        .btn-cta {
          padding: 1.2rem 3rem;
          font-size: 1.2rem;
          background: white;
          color: #667eea;
          border: none;
          border-radius: 50px;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .btn-cta:hover {
          transform: translateY(-3px);
          box-shadow: 0 15px 35px rgba(255, 255, 255, 0.3);
        }

        /* Animation on Scroll */
        .animate-on-scroll {
          opacity: 0;
          transform: translateY(30px);
          transition: all 0.6s ease;
        }

        .animate-on-scroll.animate-in {
          opacity: 1;
          transform: translateY(0);
        }

        /* Auth Pages */
        .auth-page {
          min-height: calc(100vh - 70px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 2rem;
        }

        .auth-container {
          width: 100%;
          max-width: 450px;
          padding: 3rem;
          animation: fadeInUp 0.6s ease;
        }

        .auth-header {
          text-align: center;
          margin-bottom: 2rem;
        }

        .auth-header h1 {
          color: white;
          font-size: 2rem;
          margin-bottom: 0.5rem;
        }

        .auth-header p {
          color: rgba(255, 255, 255, 0.8);
        }

        .auth-form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .form-group label {
          color: white;
          font-weight: 600;
        }

        .form-group input, .form-group textarea {
          padding: 0.8rem 1rem;
          border-radius: 10px;
          border: 1px solid rgba(255, 255, 255, 0.3);
          background: rgba(255, 255, 255, 0.1);
          color: white;
          font-size: 1rem;
          transition: all 0.3s ease;
        }

        .form-group input::placeholder, .form-group textarea::placeholder {
          color: rgba(255, 255, 255, 0.5);
        }

        .form-group input:focus, .form-group textarea:focus {
          outline: none;
          border-color: #ffd700;
          background: rgba(255, 255, 255, 0.15);
        }

        .btn-submit {
          padding: 1rem;
          background: linear-gradient(135deg, #ffd700, #ffed4e);
          color: #667eea;
          border: none;
          border-radius: 10px;
          font-size: 1.1rem;
          font-weight: 700;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .btn-submit:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 25px rgba(255, 215, 0, 0.4);
        }

        .auth-link {
          text-align: center;
          color: rgba(255, 255, 255, 0.8);
          margin-top: 1rem;
        }

        .auth-link a {
          color: #ffd700;
          text-decoration: none;
          font-weight: 600;
        }

        .auth-link a:hover {
          text-decoration: underline;
        }

        /* Dashboard */
        .dashboard-page {
          padding: 2rem;
          max-width: 1400px;
          margin: 0 auto;
        }

        .dashboard-header {
          margin-bottom: 2rem;
        }

        .dashboard-header h1 {
          color: white;
          font-size: 2.5rem;
          margin-bottom: 0.5rem;
        }

        .dashboard-header p {
          color: rgba(255, 255, 255, 0.8);
          font-size: 1.1rem;
        }

        .dashboard-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 2rem;
        }

        .dashboard-card {
          padding: 2rem;
          animation: fadeInUp 0.6s ease;
        }

        .dashboard-card h2 {
          color: white;
          font-size: 1.5rem;
          margin-bottom: 1.5rem;
        }

        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1.5rem;
        }

        .btn-add {
          padding: 0.6rem 1.2rem;
          background: #ffd700;
          color: #667eea;
          border: none;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .btn-add:hover {
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(255, 215, 0, 0.4);
        }

        .wallet-card {
          grid-column: span 1;
        }

        .wallet-balance {
          text-align: center;
          padding: 2rem 0;
        }

        .balance-label {
          color: rgba(255, 255, 255, 0.7);
          font-size: 1rem;
          margin-bottom: 0.5rem;
        }

        .balance-amount {
          color: #ffd700;
          font-size: 3rem;
          font-weight: 800;
        }

        .add-money-form {
          display: flex;
          gap: 1rem;
          margin-top: 1.5rem;
        }

        .money-input {
          flex: 1;
          padding: 0.8rem;
          border-radius: 8px;
          border: 1px solid rgba(255, 255, 255, 0.3);
          background: rgba(255, 255, 255, 0.1);
          color: white;
          font-size: 1rem;
        }

        .money-input:focus {
          outline: none;
          border-color: #ffd700;
        }

        .btn-confirm {
          padding: 0.8rem 1.5rem;
          background: #4caf50;
          color: white;
          border: none;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .btn-confirm:hover {
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(76, 175, 80, 0.4);
        }

        .bills-stats {
          display: flex;
          justify-content: space-around;
          gap: 2rem;
        }

        .stat {
          text-align: center;
        }

        .stat-value {
          color: #ffd700;
          font-size: 2rem;
          font-weight: 800;
          margin-bottom: 0.5rem;
        }

        .stat-label {
          color: rgba(255, 255, 255, 0.7);
          font-size: 0.9rem;
        }

        .tips-card {
          grid-column: span 1;
        }

        .tips-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .tip-item {
          padding: 1rem;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
          color: white;
          border-left: 3px solid #ffd700;
          transition: all 0.3s ease;
        }

        .tip-item:hover {
          background: rgba(255, 255, 255, 0.15);
          transform: translateX(5px);
        }

        .bills-list-card {
          grid-column: span 2;
        }

        .bills-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .bill-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.5rem;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
          transition: all 0.3s ease;
        }

        .bill-item:hover {
          background: rgba(255, 255, 255, 0.15);
        }

        .bill-item.paid {
          opacity: 0.6;
        }

        .bill-info {
          display: flex;
          flex-direction: column;
          gap: 0.3rem;
        }

        .bill-name {
          color: white;
          font-weight: 600;
          font-size: 1.1rem;
        }

        .bill-due {
          color: rgba(255, 255, 255, 0.7);
          font-size: 0.9rem;
        }

        .bill-actions {
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }

        .bill-amount {
          color: #ffd700;
          font-size: 1.3rem;
          font-weight: 700;
        }

        .btn-pay {
          padding: 0.6rem 1.5rem;
          background: #4caf50;
          color: white;
          border: none;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
        }

        .btn-pay:hover {
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(76, 175, 80, 0.4);
        }

        .paid-badge {
          color: #4caf50;
          font-weight: 600;
          padding: 0.4rem 1rem;
          background: rgba(76, 175, 80, 0.2);
          border-radius: 20px;
        }

        .transactions-card {
          grid-column: span 2;
        }

        .transactions-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }

        .transaction-item {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1rem;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 10px;
          transition: all 0.3s ease;
        }

        .transaction-item:hover {
          background: rgba(255, 255, 255, 0.15);
        }

        .transaction-info {
          display: flex;
          flex-direction: column;
          gap: 0.3rem;
        }

        .transaction-desc {
          color: white;
          font-weight: 600;
        }

        .transaction-date {
          color: rgba(255, 255, 255, 0.6);
          font-size: 0.85rem;
        }

        .transaction-amount {
          font-size: 1.2rem;
          font-weight: 700;
        }

        .transaction-amount.credit {
          color: #4caf50;
        }

        .transaction-amount.debit {
          color: #ff6b6b;
        }

        .no-transactions {
          text-align: center;
          color: rgba(255, 255, 255, 0.6);
          padding: 2rem;
        }

        /* Content Pages */
        .content-page {
          padding: 2rem;
          max-width: 1000px;
          margin: 0 auto;
        }

        .page-header {
          text-align: center;
          margin-bottom: 3rem;
          animation: fadeInUp 0.6s ease;
        }

        .page-header h1 {
          color: white;
          font-size: 3rem;
          margin-bottom: 1rem;
        }

        .page-header p {
          color: rgba(255, 255, 255, 0.8);
          font-size: 1.2rem;
        }

        .content-container {
          display: flex;
          flex-direction: column;
          gap: 2rem;
        }

        .content-card {
          padding: 2.5rem;
          animation: fadeInUp 0.6s ease;
        }

        .content-card h2 {
          color: white;
          font-size: 1.8rem;
          margin-bottom: 1.5rem;
        }

        .content-card p {
          color: rgba(255, 255, 255, 0.9);
          line-height: 1.8;
          font-size: 1.1rem;
          margin-bottom: 1rem;
        }

        .feature-list {
          list-style: none;
          padding: 0;
        }

        .feature-list li {
          color: rgba(255, 255, 255, 0.9);
          padding: 0.8rem 0;
          font-size: 1.1rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }

        .feature-list li:last-child {
          border-bottom: none;
        }

        .faq-item {
          margin-bottom: 2rem;
        }

        .faq-item h3 {
          color: #ffd700;
          font-size: 1.3rem;
          margin-bottom: 0.8rem;
        }

        .faq-item p {
          color: rgba(255, 255, 255, 0.9);
          line-height: 1.7;
        }

        /* Feedback Page */
        .feedback-container {
          max-width: 600px;
          margin: 0 auto;
          padding: 3rem;
        }

        .feedback-form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .rating-selector {
          display: flex;
          gap: 0.5rem;
        }

        .star {
          background: none;
          border: none;
          font-size: 2rem;
          cursor: pointer;
          transition: all 0.3s ease;
          opacity: 0.3;
        }

        .star.active {
          opacity: 1;
          transform: scale(1.2);
        }

        .success-message {
          text-align: center;
          padding: 3rem;
        }

        .success-icon {
          font-size: 5rem;
          color: #4caf50;
          margin-bottom: 1rem;
          animation: scaleIn 0.5s ease;
        }

        @keyframes scaleIn {
          from {
            transform: scale(0);
          }
          to {
            transform: scale(1);
          }
        }

        .success-message h2 {
          color: white;
          margin-bottom: 1rem;
        }

        .success-message p {
          color: rgba(255, 255, 255, 0.8);
        }

        /* Footer */
        .footer {
          background: rgba(0, 0, 0, 0.3);
          backdrop-filter: blur(10px);
          color: white;
          padding: 3rem 2rem 1rem;
          margin-top: 4rem;
        }

        .footer-content {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
          margin-bottom: 2rem;
        }

        .footer-section h3, .footer-section h4 {
          margin-bottom: 1rem;
          color: #ffd700;
        }

        .footer-section p, .footer-section a {
          color: rgba(255, 255, 255, 0.8);
          text-decoration: none;
          display: block;
          margin-bottom: 0.5rem;
          transition: color 0.3s ease;
        }

        .footer-section a:hover {
          color: #ffd700;
        }

        .footer-bottom {
          text-align: center;
          padding-top: 2rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          color: rgba(255, 255, 255, 0.6);
        }

        /* Responsive */
        @media (max-width: 768px) {
          .mobile-toggle {
            display: block;
          }

          .nav-links {
            position: fixed;
            top: 70px;
            left: 0;
            right: 0;
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(10px);
            flex-direction: column;
            padding: 2rem;
            transform: translateY(-100%);
            opacity: 0;
            transition: all 0.3s ease;
            gap: 1rem;
          }

          .nav-links.active {
            transform: translateY(0);
            opacity: 1;
          }

          .nav-links a {
            color: #333;
          }

          .hero-title {
            font-size: 2.5rem;
          }

          .hero-subtitle {
            font-size: 1rem;
          }

          .hero-buttons {
            flex-direction: column;
          }

          .hero-stats {
            flex-direction: column;
            gap: 2rem;
          }

          .section-title {
            font-size: 2rem;
          }

          .dashboard-grid {
            grid-template-columns: 1fr;
          }

          .bills-list-card, .transactions-card {
            grid-column: span 1;
          }

          .bill-item {
            flex-direction: column;
            gap: 1rem;
            text-align: center;
          }

          .bill-actions {
            flex-direction: column;
            width: 100%;
          }

          .btn-pay {
            width: 100%;
          }

          .page-header h1 {
            font-size: 2rem;
          }

          .container {
            padding: 3rem 1rem;
          }
        }

        @media (max-width: 480px) {
          .hero-title {
            font-size: 2rem;
          }

          .stat-number {
            font-size: 2rem;
          }

          .balance-amount {
            font-size: 2rem;
          }

          .features-grid, .help-grid, .testimonials-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </AppProvider>
  );
};

export default App;