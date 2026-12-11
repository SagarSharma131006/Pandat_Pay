import React, { useState } from 'react';
import { X, Send, DollarSign, Mail, FileText, AlertCircle } from 'lucide-react';

export default function SendPaymentModal({ isOpen, onClose, onSubmitPayment }) {
  const [email, setEmail] = useState('');
  const [amount, setAmount] = useState('');
  const [currency, setCurrency] = useState('USD');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!email || !amount || Number(amount) <= 0) {
      setErrorMessage('Please enter a valid recipient email and positive payment amount.');
      return;
    }

    setIsSubmitting(true);
    try {
      await onSubmitPayment({
        email,
        amount: parseFloat(amount),
        currency,
        description,
      });
      // Reset form
      setEmail('');
      setAmount('');
      setDescription('');
      onClose();
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Failed to initiate payment.';
      setErrorMessage(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ padding: '8px', borderRadius: '10px', background: 'rgba(16, 185, 129, 0.15)', color: 'var(--primary-emerald)' }}>
              <Send size={20} />
            </div>
            <div>
              <h3 style={{ fontSize: '1.15rem' }}>Initiate New Payment</h3>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>Send money or charge customer via Pandat_Pay API</p>
            </div>
          </div>
          <button className="btn btn-secondary btn-sm" onClick={onClose} style={{ padding: '6px' }}>
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            {errorMessage && (
              <div style={{ 
                padding: '12px', 
                borderRadius: '8px', 
                background: 'rgba(239, 68, 68, 0.15)', 
                border: '1px solid rgba(239, 68, 68, 0.3)', 
                color: '#fca5a5', 
                fontSize: '0.85rem',
                marginBottom: '16px',
                display: 'flex',
                alignItems: 'center',
                gap: '8px'
              }}>
                <AlertCircle size={16} />
                <span>{errorMessage}</span>
              </div>
            )}

            <div className="form-group">
              <label className="form-label">
                <span>Customer / Recipient Email</span>
              </label>
              <div style={{ position: 'relative' }}>
                <Mail size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                <input 
                  type="email"
                  required
                  placeholder="e.g. alex.developer@example.com"
                  className="form-input"
                  style={{ paddingLeft: '40px' }}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '12px' }}>
              <div className="form-group">
                <label className="form-label">
                  <span>Payment Amount</span>
                </label>
                <div style={{ position: 'relative' }}>
                  <DollarSign size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
                  <input 
                    type="number"
                    step="0.01"
                    min="0.01"
                    required
                    placeholder="250.00"
                    className="form-input"
                    style={{ paddingLeft: '40px' }}
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">
                  <span>Currency</span>
                </label>
                <select 
                  className="form-select"
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value)}
                >
                  <option value="USD">USD ($)</option>
                  <option value="EUR">EUR (€)</option>
                  <option value="GBP">GBP (£)</option>
                  <option value="INR">INR (₹)</option>
                </select>
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label">
                <span>Payment Description (Optional)</span>
              </label>
              <div style={{ position: 'relative' }}>
                <FileText size={16} style={{ position: 'absolute', left: '14px', top: '14px', color: 'var(--text-secondary)' }} />
                <textarea 
                  rows="3"
                  placeholder="e.g. Software license renewal & Cloud API credits"
                  className="form-textarea"
                  style={{ paddingLeft: '40px' }}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
              </div>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn btn-secondary" onClick={onClose} disabled={isSubmitting}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary" disabled={isSubmitting}>
              {isSubmitting ? 'Initiating...' : 'Submit Payment'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
