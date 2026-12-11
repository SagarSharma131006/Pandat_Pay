import React, { useState } from 'react';
import { 
  CreditCard, 
  Eye, 
  EyeOff, 
  Lock, 
  ShieldAlert, 
  Smartphone, 
  Wifi, 
  Check, 
  ArrowUpRight, 
  DollarSign, 
  Plus 
} from 'lucide-react';

export default function WalletCard({ payments, onOpenSendModal }) {
  const [showNumber, setShowNumber] = useState(false);
  const [isFrozen, setIsFrozen] = useState(false);

  // Calculate live volume from payments
  const totalBalance = payments
    .filter(p => p.status === 'SUCCESS')
    .reduce((sum, p) => sum + Number(p.amount), 42500.00);

  return (
    <div className="animate-fade-in" style={{ padding: '10px 0' }}>
      <div className="dashboard-header">
        <div>
          <h1 className="page-title">Digital Wallet & Virtual Cards</h1>
          <p className="page-subtitle">Manage your Pandat_Pay account balance, virtual cards, and payment controls.</p>
        </div>

        <button className="btn btn-primary" onClick={onOpenSendModal}>
          <Plus size={16} /> New Payment
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '28px', marginBottom: '32px' }}>
        {/* Card Display Container */}
        <div>
          <div style={{ marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ fontSize: '1.1rem' }}>Active Virtual Card</h3>
            <button 
              className="btn btn-secondary btn-sm"
              onClick={() => setShowNumber(!showNumber)}
            >
              {showNumber ? <EyeOff size={14} /> : <Eye size={14} />}
              {showNumber ? 'Hide Details' : 'Show Details'}
            </button>
          </div>

          <div className="wallet-card-container">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div className="card-chip"></div>
              <Wifi size={24} style={{ opacity: 0.8, color: '#ffffff' }} />
            </div>

            <div style={{ margin: '20px 0' }}>
              <div className="card-number">
                {showNumber ? '4532  8921  7741  9028' : '••••  ••••  ••••  9028'}
              </div>
            </div>

            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'rgba(255,255,255,0.7)', textTransform: 'uppercase', marginBottom: '4px' }}>
                <span>Card Holder</span>
                <span>Expires</span>
                <span>CVV</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '600', fontSize: '0.9rem' }}>
                <span>ALEX PANDAT</span>
                <span>08/29</span>
                <span>{showNumber ? '842' : '•••'}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Balance & Card Security Settings */}
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
          <div className="glass-card" style={{ padding: '24px', marginBottom: '20px' }}>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', marginBottom: '6px' }}>
              AVAILABLE WALLET BALANCE
            </div>
            <div style={{ fontSize: '2.4rem', fontWeight: '800', color: '#ffffff', fontFamily: 'var(--font-family)' }}>
              ${totalBalance.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} <span style={{ fontSize: '1rem', color: 'var(--primary-emerald)' }}>USD</span>
            </div>
            <div style={{ display: 'flex', gap: '12px', marginTop: '16px' }}>
              <button className="btn btn-secondary btn-sm" style={{ flex: 1 }} onClick={onOpenSendModal}>
                <ArrowUpRight size={14} /> Send Money
              </button>
            </div>
          </div>

          <div className="glass-card" style={{ padding: '24px' }}>
            <h4 style={{ fontSize: '1rem', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Lock size={16} color="var(--primary-emerald)" /> Security Controls
            </h4>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: '0.9rem', fontWeight: '600' }}>Freeze Card</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Temporarily block all card transactions</div>
                </div>
                <input 
                  type="checkbox" 
                  checked={isFrozen} 
                  onChange={() => setIsFrozen(!isFrozen)} 
                  style={{ width: '18px', height: '18px', cursor: 'pointer', accentColor: 'var(--primary-emerald)' }} 
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                  <div style={{ fontSize: '0.9rem', fontWeight: '600' }}>Online Payments</div>
                  <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Allow e-commerce & API payments</div>
                </div>
                <input 
                  type="checkbox" 
                  defaultChecked 
                  disabled={isFrozen}
                  style={{ width: '18px', height: '18px', cursor: 'pointer', accentColor: 'var(--primary-emerald)' }} 
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
