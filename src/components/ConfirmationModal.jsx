import React from 'react';
import { createPortal } from 'react-dom';
import { AlertTriangle, Info, Trash2, X } from 'lucide-react';

const ConfirmationModal = ({ 
  isOpen, 
  onClose, 
  onConfirm, 
  title = 'Are you sure?', 
  message = 'This action cannot be undone.',
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  type = 'danger' // danger, info, success
}) => {
  if (!isOpen) return null;

  const getIcon = () => {
    switch (type) {
      case 'danger': return <Trash2 size={24} color="#DC2626" />;
      case 'info': return <Info size={24} color="var(--primary-blue)" />;
      default: return <AlertTriangle size={24} color="#D97706" />;
    }
  };

  const getBtnBg = () => {
    switch (type) {
      case 'danger': return '#DC2626';
      case 'info': return 'var(--primary-blue)';
      default: return '#D97706';
    }
  };

  const modalContent = (
    <div style={{
      position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh',
      backgroundColor: 'rgba(15, 23, 42, 0.65)', backdropFilter: 'blur(8px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      zIndex: 10000, padding: '24px'
    }}>
      <div style={{
        backgroundColor: 'var(--card-bg)', width: '100%', maxWidth: '400px',
        borderRadius: '24px', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.3)',
        border: '1px solid var(--border-medium)', overflow: 'hidden',
        animation: 'confirmScaleUp 0.2s cubic-bezier(0.16, 1, 0.3, 1)'
      }}>
        <div style={{ padding: '32px 32px 24px 32px', textAlign: 'center' }}>
          <div style={{
            width: '56px', height: '56px', borderRadius: '16px',
            backgroundColor: type === 'danger' ? '#FEF2F2' : 'rgba(62,99,221,0.1)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            margin: '0 auto 20px auto'
          }}>
            {getIcon()}
          </div>
          <h2 style={{ fontSize: '19px', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 10px 0', letterSpacing: '-0.01em' }}>
            {title}
          </h2>
          <p style={{ fontSize: '14px', color: 'var(--text-lighter)', lineHeight: '1.6', margin: 0 }}>
            {message}
          </p>
        </div>

        <div style={{
          padding: '24px 32px 32px 32px', display: 'flex', gap: '12px'
        }}>
          <button 
            onClick={onClose}
            style={{
              flex: 1, padding: '12px', borderRadius: '12px',
              border: '1px solid var(--border-medium)', backgroundColor: 'transparent',
              color: 'var(--text-muted)', fontSize: '14px', fontWeight: '600',
              cursor: 'pointer', transition: 'all 0.2s'
            }}
            onMouseOver={e => e.currentTarget.style.backgroundColor = 'var(--bg-color)'}
            onMouseOut={e => e.currentTarget.style.backgroundColor = 'transparent'}
          >
            {cancelLabel}
          </button>
          <button 
            onClick={() => { onConfirm(); onClose(); }}
            style={{
              flex: 1, padding: '12px', borderRadius: '12px',
              border: 'none', backgroundColor: getBtnBg(),
              color: 'white', fontSize: '14px', fontWeight: '600',
              cursor: 'pointer', transition: 'all 0.2s',
              boxShadow: `0 4px 12px ${type === 'danger' ? 'rgba(220,38,38,0.25)' : 'rgba(62,99,221,0.25)'}`
            }}
            onMouseOver={e => e.currentTarget.style.transform = 'translateY(-1px)'}
            onMouseOut={e => e.currentTarget.style.transform = 'translateY(0)'}
          >
            {confirmLabel}
          </button>
        </div>

        <style>{`
          @keyframes confirmScaleUp {
            from { opacity: 0; transform: scale(0.95); }
            to { opacity: 1; transform: scale(1); }
          }
        `}</style>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

export default ConfirmationModal;
