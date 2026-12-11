import React, { useState } from 'react';
import { 
  X, 
  CheckCircle2, 
  XCircle, 
  RotateCcw, 
  Clock, 
  Mail, 
  Calendar, 
  Hash, 
  FileText, 
  DollarSign,
  AlertCircle
} from 'lucide-react';

export default function PaymentDetailsModal({ 
  payment, 
  onClose, 
  onProcessPayment, 
  onRefundPayment 
}) {
  const [actionLoading, setActionLoading] = useState(false);
  const [actionError, setActionError] = useState('');

  if (!payment) return null;

  const handleProcess = async (success) => {
    setActionLoading(true);
    setActionError('');
    try {
      await onProcessPayment(payment.id, success);
      onClose();
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Error processing payment.';
      setActionError(msg);
    } finally {
      setActionLoading(false);
    }
  };

  const handleRefund = async () => {
    setActionLoading(true);
    setActionError('');
    try {
      await onRefundPayment(payment.id);
      onClose();
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Error executing refund.';
      setActionError(msg);
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '560px' }}>
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ padding: '8px', borderRadius: '10px', background: 'rgba(255, 255, 255, 0.08)' }}>
              <Hash size={20} color="var(--primary-emerald)" />
            </div>
            <div>
              <h3 style={{ fontSize: '1.15rem' }}>Transaction Details</h3>
              <p style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                MongoDB ID: <code style={{ color: 'var(--primary-emerald)' }}>{payment.id}</code>
              </p>
            </div>
          </div>
          <button className="btn btn-secondary btn-sm" onClick={onClose} style={{ padding: '6px' }}>
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          {actionError && (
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
              <span>{actionError}</span>
            </div>
          )}

          {/* Amount banner */}
          <div style={{ 
            textAlign: 'center', 
            padding: '20px', 
            borderRadius: '14px', 
            background: 'rgba(255, 255, 255, 0.03)', 
            border: '1px solid var(--border-subtle)',
            marginBottom: '20px'
          }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
              TRANSACTION AMOUNT
            </div>
            <div style={{ fontSize: '2.5rem', fontWeight: '800', margin: '4px 0', color: '#ffffff' }}>
              ${Number(payment.amount).toFixed(2)} <span style={{ fontSize: '1.1rem', color: 'var(--primary-emerald)' }}>{payment.currency}</span>
            </div>
            <div style={{ marginTop: '8px' }}>
              <span className={`badge badge-${payment.status?.toLowerCase()}`}>
                {payment.status}
              </span>
            </div>
          </div>

          {/* Info Details Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', fontSize: '0.9rem' }}>
            <div style={{ background: 'rgba(0,0,0,0.2)', padding: '12px 14px', borderRadius: '10px' }}>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.78rem', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                <Mail size={14} /> Recipient Email
              </div>
              <div style={{ fontWeight: '600', wordBreak: 'break-all' }}>{payment.email}</div>
            </div>

            <div style={{ background: 'rgba(0,0,0,0.2)', padding: '12px 14px', borderRadius: '10px' }}>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.78rem', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                <Calendar size={14} /> Created At
              </div>
              <div style={{ fontWeight: '600' }}>
                {payment.createdAt ? new Date(payment.createdAt).toLocaleString() : 'N/A'}
              </div>
            </div>

            <div style={{ gridColumn: '1 / -1', background: 'rgba(0,0,0,0.2)', padding: '12px 14px', borderRadius: '10px' }}>
              <div style={{ color: 'var(--text-secondary)', fontSize: '0.78rem', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '4px' }}>
                <FileText size={14} /> Description
              </div>
              <div style={{ fontWeight: '500', color: payment.description ? 'var(--text-primary)' : 'var(--text-muted)' }}>
                {payment.description || 'No description provided for this payment record.'}
              </div>
            </div>
          </div>
        </div>

        {/* Modal Action Footer */}
        <div className="modal-footer" style={{ justifyContent: 'space-between' }}>
          <button className="btn btn-secondary" onClick={onClose} disabled={actionLoading}>
            Close
          </button>

          <div style={{ display: 'flex', gap: '10px' }}>
            {payment.status === 'PENDING' && (
              <>
                <button 
                  className="btn btn-danger btn-sm"
                  onClick={() => handleProcess(false)}
                  disabled={actionLoading}
                >
                  <XCircle size={14} /> Fail Payment
                </button>
                <button 
                  className="btn btn-primary btn-sm"
                  onClick={() => handleProcess(true)}
                  disabled={actionLoading}
                >
                  <CheckCircle2 size={14} /> Process Success
                </button>
              </>
            )}

            {payment.status === 'SUCCESS' && (
              <button 
                className="btn btn-purple btn-sm"
                onClick={handleRefund}
                disabled={actionLoading}
              >
                <RotateCcw size={14} /> Execute Refund
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
