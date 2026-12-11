import React, { useState, useEffect, useCallback } from 'react';
import Navbar from './components/Navbar';
import Dashboard from './components/Dashboard';
import WalletCard from './components/WalletCard';
import WelcomeOnboarding from './components/WelcomeOnboarding';
import SendPaymentModal from './components/SendPaymentModal';
import PaymentDetailsModal from './components/PaymentDetailsModal';
import ToastNotification from './components/ToastNotification';
import api from './api/api';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [backendStatus, setBackendStatus] = useState('CHECKING');
  
  // Modals state
  const [isSendModalOpen, setIsSendModalOpen] = useState(false);
  const [selectedPayment, setSelectedPayment] = useState(null);

  // Toasts state
  const [toasts, setToasts] = useState([]);

  const addToast = (title, message = '', type = 'success') => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, title, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 4500);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  // Check health and load payments
  const fetchHealthAndData = useCallback(async () => {
    try {
      const health = await api.checkHealth();
      setBackendStatus(health.status);
    } catch (err) {
      setBackendStatus('DOWN');
    }

    try {
      setLoading(true);
      const data = await api.getPayments();
      setPayments(data);
    } catch (err) {
      console.error('Failed to load payments:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchHealthAndData();
    const interval = setInterval(fetchHealthAndData, 15000);
    return () => clearInterval(interval);
  }, [fetchHealthAndData]);

  // Handlers
  const handleInitiatePayment = async (formData) => {
    const createdPayment = await api.initiatePayment(formData);
    addToast('Payment Initiated', `Payment ID: ${createdPayment.id.substring(0, 8)}... created in state PENDING`);
    await fetchHealthAndData();
  };

  const handleProcessPayment = async (id, success) => {
    const updated = await api.processPayment(id, success);
    addToast(
      success ? 'Payment Successful' : 'Payment Failed',
      `Payment ID: ${id.substring(0, 8)}... marked as ${updated.status}`,
      success ? 'success' : 'error'
    );
    await fetchHealthAndData();
  };

  const handleRefundPayment = async (id) => {
    const updated = await api.refundPayment(id);
    addToast('Refund Processed', `Payment ID: ${id.substring(0, 8)}... status updated to REFUNDED`);
    await fetchHealthAndData();
  };

  return (
    <div className="app-container">
      <Navbar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onOpenSendModal={() => setIsSendModalOpen(true)}
        backendStatus={backendStatus}
      />

      <main className="main-content">
        {activeTab === 'dashboard' && (
          <Dashboard 
            payments={payments}
            loading={loading}
            onRefresh={fetchHealthAndData}
            onOpenSendModal={() => setIsSendModalOpen(true)}
            onSelectPayment={(p) => setSelectedPayment(p)}
          />
        )}

        {activeTab === 'wallet' && (
          <WalletCard 
            payments={payments}
            onOpenSendModal={() => setIsSendModalOpen(true)}
          />
        )}

        {activeTab === 'onboarding' && (
          <WelcomeOnboarding 
            onGetStarted={() => setActiveTab('dashboard')}
            onOpenSendModal={() => setIsSendModalOpen(true)}
          />
        )}
      </main>

      {/* Modal Dialogs */}
      <SendPaymentModal 
        isOpen={isSendModalOpen}
        onClose={() => setIsSendModalOpen(false)}
        onSubmitPayment={handleInitiatePayment}
      />

      <PaymentDetailsModal 
        payment={selectedPayment}
        onClose={() => setSelectedPayment(null)}
        onProcessPayment={handleProcessPayment}
        onRefundPayment={handleRefundPayment}
      />

      <ToastNotification toasts={toasts} onDismiss={removeToast} />
    </div>
  );
}
