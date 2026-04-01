import React, { useEffect } from 'react';
import { X, Filter, RefreshCcw } from 'lucide-react';

const FilterOverlay = ({ 
  isOpen, 
  onClose, 
  title = "Filters & Sort",
  onApply,
  onClear,
  children 
}) => {
  // Prevent body scroll when overlay is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  if (!isOpen && typeof window !== 'undefined') {
    // We still render it but off-screen if we want transition, or just don't render. 
    // To simplify and have transition, we render it but conditionally pointer-events.
  }

  return (
    <>
      {/* Backdrop */}
      <div 
        onClick={onClose}
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: 'rgba(0, 0, 0, 0.4)',
          backdropFilter: 'blur(2px)',
          zIndex: 9998,
          opacity: isOpen ? 1 : 0,
          visibility: isOpen ? 'visible' : 'hidden',
          transition: 'opacity 0.3s ease, visibility 0.3s ease'
        }}
      />

      {/* Slide-out Panel */}
      <div 
        style={{
          position: 'fixed',
          top: 0,
          right: 0,
          bottom: 0,
          width: '380px',
          maxWidth: '100%',
          backgroundColor: 'var(--card-bg)',
          boxShadow: '-4px 0 24px rgba(0, 0, 0, 0.15)',
          zIndex: 9999,
          transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
          transition: 'transform 0.3s cubic-bezier(0.2, 0.8, 0.2, 1)',
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        {/* Header */}
        <div style={{
          padding: '24px',
          borderBottom: '1px solid var(--border-medium)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          backgroundColor: 'var(--bg-color)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Filter size={20} color="var(--primary-blue)" />
            <h2 style={{ fontSize: '18px', fontWeight: '700', margin: 0, color: 'var(--text-main)' }}>
              {title}
            </h2>
          </div>
          <button 
            onClick={onClose}
            style={{
              background: 'transparent', border: 'none', cursor: 'pointer',
              color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center',
              width: '32px', height: '32px', borderRadius: '50%', transition: 'background-color 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--border-light)'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
          >
            <X size={20} />
          </button>
        </div>

        {/* Scrollable Content Area */}
        <div style={{
          flex: 1,
          overflowY: 'auto',
          padding: '24px',
          display: 'flex',
          flexDirection: 'column',
        }}>
          {children}
        </div>

        {/* Action Footer */}
        <div style={{
          padding: '20px 24px',
          borderTop: '1px solid var(--border-medium)',
          display: 'flex',
          gap: '12px',
          backgroundColor: 'var(--bg-color)'
        }}>
          <button 
            onClick={() => {
              if(onClear) onClear();
            }}
            style={{
              flex: 1, padding: '12px', borderRadius: '8px', border: '1px solid var(--border-medium)',
              backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', fontSize: '14px', fontWeight: '600',
              cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
              transition: 'background-color 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--border-light)'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--card-bg)'}
          >
            <RefreshCcw size={16} /> Reset
          </button>
          
          <button 
            onClick={() => {
              if(onApply) onApply();
              onClose();
            }}
            style={{
              flex: 1, padding: '12px', borderRadius: '8px', border: 'none',
              backgroundColor: 'var(--primary-blue)', color: 'white', fontSize: '14px', fontWeight: '600',
              cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
              boxShadow: '0 4px 12px rgba(59, 130, 246, 0.3)', transition: 'background-color 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--primary-dark)'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--primary-blue)'}
          >
            Apply Filters
          </button>
        </div>
      </div>
    </>
  );
};

export default FilterOverlay;
