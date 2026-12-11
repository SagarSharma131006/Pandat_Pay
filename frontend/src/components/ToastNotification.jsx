import React from 'react';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';

export default function ToastNotification({ toasts, onDismiss }) {
  if (!toasts || toasts.length === 0) return null;

  return (
    <div className="toast-container">
      {toasts.map((toast) => (
        <div 
          key={toast.id} 
          className={`toast ${toast.type === 'error' ? 'toast-error' : 'toast-success'}`}
        >
          {toast.type === 'error' ? (
            <AlertCircle size={20} color="#ef4444" />
          ) : (
            <CheckCircle2 size={20} color="#10b981" />
          )}

          <div style={{ flex: 1 }}>
            <div style={{ fontWeight: '600', fontSize: '0.88rem' }}>{toast.title}</div>
            {toast.message && (
              <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                {toast.message}
              </div>
            )}
          </div>

          <button 
            onClick={() => onDismiss(toast.id)}
            style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', padding: '2px' }}
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
}
