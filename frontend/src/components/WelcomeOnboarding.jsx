import React from 'react';
import { 
  ShieldCheck, 
  Zap, 
  Globe, 
  ArrowRight, 
  CheckCircle2, 
  Lock, 
  Layers, 
  Box 
} from 'lucide-react';

export default function WelcomeOnboarding({ onGetStarted, onOpenSendModal }) {
  return (
    <div className="animate-fade-in" style={{ padding: '20px 0' }}>
      {/* Hero Section */}
      <div className="glass-panel" style={{ 
        padding: '48px 36px', 
        borderRadius: '24px', 
        background: 'linear-gradient(135deg, rgba(16, 185, 129, 0.08) 0%, rgba(139, 92, 246, 0.08) 100%), var(--bg-card)',
        border: '1px solid rgba(255, 255, 255, 0.1)',
        marginBottom: '36px',
        position: 'relative',
        overflow: 'hidden'
      }}>
        <div style={{ maxWidth: '680px', position: 'relative', zIndex: 2 }}>
          <div className="badge badge-success" style={{ marginBottom: '16px' }}>
            <Zap size={12} /> Production Grade Microservices Architecture
          </div>
          
          <h1 style={{ fontSize: '2.8rem', lineHeight: 1.15, marginBottom: '20px' }}>
            Next-Gen Payment Infrastructure with <span style={{
              background: 'var(--gradient-primary)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent'
            }}>Pandat_Pay</span>
          </h1>

          <p style={{ color: 'var(--text-secondary)', fontSize: '1.1rem', lineHeight: 1.6, marginBottom: '32px' }}>
            Experience ultra-fast, containerized payment processing powered by Spring Boot 3, MongoDB, and React. Built on a dedicated Docker bridge network <code style={{ color: '#10b981', background: 'rgba(16,185,129,0.1)', padding: '2px 8px', borderRadius: '4px' }}>aurapay</code>.
          </p>

          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
            <button className="btn btn-primary" style={{ padding: '14px 28px', fontSize: '1rem' }} onClick={onGetStarted}>
              Launch Dashboard <ArrowRight size={18} />
            </button>
            <button className="btn btn-secondary" style={{ padding: '14px 28px', fontSize: '1rem' }} onClick={onOpenSendModal}>
              Instant Transfer
            </button>
          </div>
        </div>
      </div>

      {/* Feature Cards Grid */}
      <h2 style={{ fontSize: '1.5rem', marginBottom: '20px', fontWeight: '700' }}>Platform Architecture Highlights</h2>
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', 
        gap: '24px', 
        marginBottom: '40px' 
      }}>
        <div className="glass-card" style={{ padding: '24px' }}>
          <div style={{ 
            width: '44px', 
            height: '44px', 
            borderRadius: '12px', 
            background: 'rgba(16, 185, 129, 0.15)', 
            color: '#10b981',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '16px'
          }}>
            <Box size={22} />
          </div>
          <h3 style={{ fontSize: '1.15rem', marginBottom: '8px' }}>Docker Orchestrated</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.5 }}>
            Isolated container stack connecting Frontend (React/Nginx), Backend (Spring Boot), and Database (MongoDB) via custom network <code style={{ color: '#10b981' }}>aurapay</code>.
          </p>
        </div>

        <div className="glass-card" style={{ padding: '24px' }}>
          <div style={{ 
            width: '44px', 
            height: '44px', 
            borderRadius: '12px', 
            background: 'rgba(139, 92, 246, 0.15)', 
            color: '#8b5cf6',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '16px'
          }}>
            <ShieldCheck size={22} />
          </div>
          <h3 style={{ fontSize: '1.15rem', marginBottom: '8px' }}>RESTful Payment Operations</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.5 }}>
            Full lifecycle transaction processing support: initiate payment, process success/failure parameters, and execute instant customer refunds.
          </p>
        </div>

        <div className="glass-card" style={{ padding: '24px' }}>
          <div style={{ 
            width: '44px', 
            height: '44px', 
            borderRadius: '12px', 
            background: 'rgba(6, 182, 212, 0.15)', 
            color: '#06b6d4',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: '16px'
          }}>
            <Layers size={22} />
          </div>
          <h3 style={{ fontSize: '1.15rem', marginBottom: '8px' }}>Spring Data MongoDB</h3>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', lineHeight: 1.5 }}>
            Persistent storage in database <code style={{ color: '#06b6d4' }}>aurapaydb</code> with automatic timestamp auditing and optimized query capabilities.
          </p>
        </div>
      </div>
    </div>
  );
}
