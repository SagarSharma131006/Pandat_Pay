import React, { useState } from 'react';
import { 
  DollarSign, 
  CheckCircle2, 
  Clock, 
  RotateCcw, 
  XCircle, 
  Search, 
  Filter, 
  Eye, 
  Plus, 
  ArrowUpRight,
  TrendingUp,
  RefreshCw
} from 'lucide-react';

export default function Dashboard({ 
  payments, 
  loading, 
  onRefresh, 
  onOpenSendModal, 
  onSelectPayment 
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  // Compute metrics
  const totalVolume = payments
    .filter(p => p.status === 'SUCCESS')
    .reduce((sum, p) => sum + Number(p.amount), 0);

  const successCount = payments.filter(p => p.status === 'SUCCESS').length;
  const pendingCount = payments.filter(p => p.status === 'PENDING').length;
  const refundedCount = payments.filter(p => p.status === 'REFUNDED').length;
  const failedCount = payments.filter(p => p.status === 'FAILED').length;

  const successRate = payments.length > 0 
    ? Math.round((successCount / payments.length) * 100) 
    : 100;

  // Filter payments
  const filteredPayments = payments.filter(payment => {
    const matchesSearch = 
      payment.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (payment.description && payment.description.toLowerCase().includes(searchTerm.toLowerCase())) ||
      payment.id.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'ALL' || payment.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case 'SUCCESS':
        return <span className="badge badge-success"><CheckCircle2 size={12} /> SUCCESS</span>;
      case 'PENDING':
        return <span className="badge badge-pending"><Clock size={12} /> PENDING</span>;
      case 'FAILED':
        return <span className="badge badge-failed"><XCircle size={12} /> FAILED</span>;
      case 'REFUNDED':
        return <span className="badge badge-refunded"><RotateCcw size={12} /> REFUNDED</span>;
      default:
        return <span className="badge">{status}</span>;
    }
  };

  return (
    <div className="animate-fade-in">
      {/* Header */}
      <div className="dashboard-header">
        <div>
          <h1 className="page-title">Payment Operations Dashboard</h1>
          <p className="page-subtitle">Real-time payment telemetry & MongoDB transaction records.</p>
        </div>

        <div style={{ display: 'flex', gap: '12px' }}>
          <button className="btn btn-secondary" onClick={onRefresh} title="Refresh Data">
            <RefreshCw size={16} className={loading ? 'spinSlow' : ''} />
            <span>Refresh</span>
          </button>

          <button className="btn btn-primary" onClick={onOpenSendModal}>
            <Plus size={16} />
            <span>Initiate Payment</span>
          </button>
        </div>
      </div>

      {/* Metrics Cards */}
      <div className="metrics-grid">
        <div className="glass-card metric-card">
          <div>
            <div className="metric-label">TOTAL SUCCESSFUL VOLUME</div>
            <div className="metric-value">
              ${totalVolume.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            <div className="metric-sub">
              <TrendingUp size={14} /> Live MongoDB Aggregation
            </div>
          </div>
          <div className="metric-icon-box">
            <DollarSign size={24} />
          </div>
        </div>

        <div className="glass-card metric-card">
          <div>
            <div className="metric-label">SUCCESSFUL TRANSACTIONS</div>
            <div className="metric-value" style={{ color: 'var(--primary-emerald)' }}>
              {successCount}
            </div>
            <div className="metric-sub" style={{ color: 'var(--text-secondary)' }}>
              Success Rate: <strong style={{ color: 'var(--text-primary)' }}>{successRate}%</strong>
            </div>
          </div>
          <div className="metric-icon-box" style={{ background: 'rgba(16, 185, 129, 0.15)', color: '#10b981' }}>
            <CheckCircle2 size={24} />
          </div>
        </div>

        <div className="glass-card metric-card">
          <div>
            <div className="metric-label">ACTIONABLE PENDING</div>
            <div className="metric-value" style={{ color: 'var(--status-pending)' }}>
              {pendingCount}
            </div>
            <div className="metric-sub" style={{ color: 'var(--status-pending)' }}>
              Requires Processing Action
            </div>
          </div>
          <div className="metric-icon-box" style={{ background: 'rgba(245, 158, 11, 0.15)', color: '#f59e0b' }}>
            <Clock size={24} />
          </div>
        </div>

        <div className="glass-card metric-card">
          <div>
            <div className="metric-label">REFUNDS PROCESSED</div>
            <div className="metric-value" style={{ color: 'var(--status-refunded)' }}>
              {refundedCount}
            </div>
            <div className="metric-sub" style={{ color: 'var(--status-refunded)' }}>
              Returned to Source
            </div>
          </div>
          <div className="metric-icon-box" style={{ background: 'rgba(168, 85, 247, 0.15)', color: '#a855f7' }}>
            <RotateCcw size={24} />
          </div>
        </div>
      </div>

      {/* Transactions Table Section */}
      <div className="glass-card section-card">
        <div className="table-header-tools">
          <h2 style={{ fontSize: '1.25rem' }}>Payment Transactions ({filteredPayments.length})</h2>

          <div className="search-filter-box">
            {/* Search Input */}
            <div style={{ position: 'relative', minWidth: '220px' }}>
              <Search size={16} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
              <input 
                type="text"
                placeholder="Search email, description, ID..."
                className="form-input"
                style={{ paddingLeft: '36px', paddingRight: '12px', height: '38px', fontSize: '0.85rem' }}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>

            {/* Status Dropdown Filter */}
            <select 
              className="form-select"
              style={{ width: 'auto', height: '38px', fontSize: '0.85rem', padding: '0 12px' }}
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="ALL">All Statuses</option>
              <option value="PENDING">PENDING</option>
              <option value="SUCCESS">SUCCESS</option>
              <option value="FAILED">FAILED</option>
              <option value="REFUNDED">REFUNDED</option>
            </select>
          </div>
        </div>

        {/* Table Content */}
        {loading ? (
          <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-secondary)' }}>
            Loading payments from Pandat_Pay backend...
          </div>
        ) : filteredPayments.length === 0 ? (
          <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-secondary)' }}>
            No payment records found matching your filters.
          </div>
        ) : (
          <div className="table-container">
            <table className="custom-table">
              <thead>
                <tr>
                  <th>Transaction ID</th>
                  <th>Customer Email</th>
                  <th>Amount</th>
                  <th>Description</th>
                  <th>Status</th>
                  <th>Created At</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredPayments.map((payment) => (
                  <tr key={payment.id}>
                    <td style={{ fontFamily: 'monospace', color: 'var(--primary-emerald)', fontWeight: '600' }}>
                      {payment.id ? `${payment.id.substring(0, 10)}...` : 'N/A'}
                    </td>
                    <td style={{ fontWeight: '500' }}>{payment.email}</td>
                    <td style={{ fontWeight: '700', fontSize: '0.95rem' }}>
                      ${Number(payment.amount).toFixed(2)} <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{payment.currency}</span>
                    </td>
                    <td style={{ color: 'var(--text-secondary)', maxWidth: '200px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {payment.description || 'N/A'}
                    </td>
                    <td>{getStatusBadge(payment.status)}</td>
                    <td style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                      {payment.createdAt ? new Date(payment.createdAt).toLocaleString() : 'Just now'}
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <button 
                        className="btn btn-secondary btn-sm"
                        onClick={() => onSelectPayment(payment)}
                      >
                        <Eye size={14} /> Details / Actions
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
