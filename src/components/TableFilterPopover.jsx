import React, { useRef, useEffect } from 'react';

const TableFilterPopover = ({ isOpen, onClose, options, selectedOptions, onToggleOption }) => {
  const popoverRef = useRef(null);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      // Allow clicking specifically inside the popover to register
      if (popoverRef.current && !popoverRef.current.contains(event.target)) {
        onClose();
      }
    };
    if (isOpen) {
      // Timeout ensures the button click that opens it doesn't immediately close it
      setTimeout(() => document.addEventListener('mousedown', handleClickOutside), 0);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div 
      ref={popoverRef}
      style={{
        position: 'absolute',
        top: 'calc(100% + 8px)',
        left: 0,
        backgroundColor: 'var(--card-bg)',
        border: '1px solid var(--border-medium)',
        borderRadius: '8px',
        boxShadow: '0 4px 16px rgba(0, 0, 0, 0.12)',
        padding: '12px',
        zIndex: 50,
        minWidth: '200px',
        display: 'flex',
        flexDirection: 'column',
        gap: '8px',
        fontWeight: 'normal', 
        textTransform: 'none',
        letterSpacing: 'normal',
      }}
      onClick={e => e.stopPropagation()}
    >
      <div style={{ maxHeight: '240px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '8px' }}>
        {options.map(opt => (
          <label 
            key={opt}
            style={{ 
              display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', 
              color: 'var(--text-main)', cursor: 'pointer', userSelect: 'none'
            }}
          >
            <input 
              type="checkbox" 
              checked={selectedOptions.includes(opt)}
              onChange={() => onToggleOption(opt)}
              style={{ cursor: 'pointer', accentColor: 'var(--primary-blue)' }}
            />
            {opt}
          </label>
        ))}
        {options.length === 0 && (
          <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontStyle: 'italic' }}>No filter options</span>
        )}
      </div>
    </div>
  );
};

export default TableFilterPopover;
