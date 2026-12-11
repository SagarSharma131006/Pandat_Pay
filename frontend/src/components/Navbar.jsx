import React from 'react';
import { 
  LayoutDashboard, 
  CreditCard, 
  Send, 
  Sparkles, 
  Activity, 
  PlusCircle, 
  Globe 
} from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab, onOpenSendModal, backendStatus }) {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <div className="brand-logo" onClick={() => setActiveTab('dashboard')}>
          <div className="logo-badge">🐼</div>
          <div>
            <div className="brand-name">Pandat_Pay</div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-secondary)', letterSpacing: '0.05em' }}>
              GLOBAL FINTECH PLATFORM
            </div>
          </div>
        </div>

        <nav className="nav-links">
          <button 
            className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <LayoutDashboard size={16} />
            Dashboard
          </button>

          <button 
            className={`nav-item ${activeTab === 'wallet' ? 'active' : ''}`}
            onClick={() => setActiveTab('wallet')}
          >
            <CreditCard size={16} />
            Wallet & Cards
          </button>

          <button 
            className={`nav-item ${activeTab === 'onboarding' ? 'active' : ''}`}
            onClick={() => setActiveTab('onboarding')}
          >
            <Sparkles size={16} />
            Welcome
          </button>
        </nav>

        <div className="nav-actions">
          <div className="network-badge" title="Docker Network aurapay Active">
            <span className="pulse-dot" style={{ backgroundColor: backendStatus === 'UP' ? 'var(--primary-emerald)' : '#ef4444' }}></span>
            <span>{backendStatus === 'UP' ? 'aurapay : UP' : 'Connecting...'}</span>
          </div>

          <button className="btn btn-primary" onClick={onOpenSendModal}>
            <Send size={16} />
            <span>Send Money</span>
          </button>
        </div>
      </div>
    </header>
  );
}
