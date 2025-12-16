import React, { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [theme, setTheme] = useState('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  return (
    <div className="mobile-wrapper">
      {/* Mobile Header */}
      <header className="app-header glass">
        <div className="logo-small">Jibly</div>
        <div className="header-actions">
          <button className="icon-btn" onClick={toggleTheme}>
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
          <button className="icon-btn">🔔</button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="app-content">
        {activeTab === 'home' && (
          <div className="screen-home">
            <div className="welcome-section">
              <h1 className="text-gradient">Hello, <br /> <span className="text-gradient-primary">Guest</span></h1>
              <p className="subtitle">What would you like to order today?</p>
            </div>

            <div className="promo-card glass">
              <div className="promo-text">
                <h3>Try Premium</h3>
                <p>Get 50% off your first delivery</p>
              </div>
              <div className="promo-icon">🚀</div>
            </div>

            <div className="section-title">Categories</div>
            <div className="category-grid">
              {['Food', 'Grocery', 'Courier', 'Custom'].map((cat) => (
                <div key={cat} className="category-item glass">
                  <div className="cat-icon">📦</div>
                  <span>{cat}</span>
                </div>
              ))}
            </div>

            <div className="section-title">Recent Orders</div>
            <div className="recent-orders">
              <div className="order-item glass">
                <div className="order-icon">🍔</div>
                <div className="order-info">
                  <h4>Burger King</h4>
                  <p>In delivery • 15 mins</p>
                </div>
                <div className="order-price">$12.50</div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'search' && (
          <div className="screen-placeholder">
            <h2>Search</h2>
            <p>Find your favorites...</p>
          </div>
        )}

        {activeTab === 'orders' && (
          <div className="screen-placeholder">
            <h2>Your Orders</h2>
            <p>Track your deliveries here.</p>
          </div>
        )}

        {activeTab === 'profile' && (
          <div className="screen-placeholder">
            <h2>Profile</h2>
            <p>Manage your account settings.</p>
          </div>
        )}
      </main>

      {/* Bottom Navigation Menu */}
      <nav className="bottom-nav glass">
        <button
          className={`nav-item ${activeTab === 'home' ? 'active' : ''}`}
          onClick={() => setActiveTab('home')}
        >
          <div className="nav-icon">🏠</div>
          <span className="nav-label">Home</span>
        </button>
        <button
          className={`nav-item ${activeTab === 'search' ? 'active' : ''}`}
          onClick={() => setActiveTab('search')}
        >
          <div className="nav-icon">🔍</div>
          <span className="nav-label">Search</span>
        </button>
        <div className="nav-fab-wrapper">
          <button className="nav-fab">
            <span className="fab-icon">➕</span>
          </button>
        </div>
        <button
          className={`nav-item ${activeTab === 'orders' ? 'active' : ''}`}
          onClick={() => setActiveTab('orders')}
        >
          <div className="nav-icon">📄</div>
          <span className="nav-label">Orders</span>
        </button>
        <button
          className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`}
          onClick={() => setActiveTab('profile')}
        >
          <div className="nav-icon">👤</div>
          <span className="nav-label">Profile</span>
        </button>
      </nav>
    </div>
  )
}

export default App
