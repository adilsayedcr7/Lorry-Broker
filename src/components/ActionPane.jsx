import React, { useState } from 'react';
import { ClipboardCheck, RotateCcw, CheckCircle, XCircle, Send } from 'lucide-react';
import { DetailCard } from './TicketDetailCards';

const ActionPane = ({ allVerified = false, hasAnyRejected = false, isKYC = true }) => {
  const [note, setNote] = useState('');
  const [sendExternal, setSendExternal] = useState(false);

  // For KYC: buttons enabled when all docs verified/rejected
  // For non-KYC: buttons enabled when all docs viewed AND a note is added
  const noteRequired = !isKYC && note.trim().length === 0;
  const buttonsEnabled = allVerified && !noteRequired;

  const disabledStyle = {
    opacity: 0.45,
    cursor: 'not-allowed',
    boxShadow: 'none',
  };

  return (
    <DetailCard icon={ClipboardCheck} iconBg="#ede9fe" iconColor="#7c3aed" title="Action Panel">
      <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        
        {/* Add a note */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span style={{ fontSize: '11px', fontWeight: '600', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              ADD A NOTE {!isKYC && <span style={{ color: '#ef4444' }}>*</span>}
            </span>
            {!isKYC && note.trim().length === 0 && allVerified && (
              <span style={{ fontSize: '10px', color: '#ef4444', fontWeight: '500' }}>Required to take action</span>
            )}
          </div>
          <textarea 
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="Add a note before taking action"
            style={{
              width: '100%', minHeight: '70px', padding: '12px',
              borderRadius: '10px', border: '1px solid #e2e8f0',
              backgroundColor: '#fafbfe', fontSize: '13px',
              resize: 'none', outline: 'none', color: 'var(--text-main)',
              fontFamily: 'inherit', transition: 'border-color 0.2s',
              boxSizing: 'border-box'
            }}
            onFocus={(e) => { e.currentTarget.style.borderColor = '#93c5fd'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(147, 197, 253, 0.2)'; }}
            onBlur={(e) => { e.currentTarget.style.borderColor = '#e2e8f0'; e.currentTarget.style.boxShadow = 'none'; }}
          />
        </div>

        {/* Checkbox */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <input 
            type="checkbox" 
            id="sendExternal" 
            checked={sendExternal}
            onChange={(e) => setSendExternal(e.target.checked)}
            style={{
              width: '15px', height: '15px', cursor: 'pointer', accentColor: '#3b82f6'
            }}
          />
          <label htmlFor="sendExternal" style={{ fontSize: '13px', color: '#64748b', cursor: 'pointer', userSelect: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}>
            Send note to external user <Send size={12} color="#94a3b8" />
          </label>
        </div>

        <div style={{ height: '1px', backgroundColor: '#f1f5f9' }} />

        {/* Action Buttons — conditional on verification state */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          
          {/* If any doc rejected → show "Send for Resubmission" instead of "Approve" */}
          {hasAnyRejected ? (
            <button 
              disabled={!buttonsEnabled}
              style={{
                width: '100%', padding: '12px', borderRadius: '10px',
                backgroundColor: '#2563eb', color: 'white', border: 'none',
                fontSize: '14px', fontWeight: '600', 
                cursor: buttonsEnabled ? 'pointer' : 'not-allowed',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                transition: 'background-color 0.2s',
                boxShadow: buttonsEnabled ? '0 2px 4px rgba(37, 99, 235, 0.2)' : 'none',
                ...(buttonsEnabled ? {} : disabledStyle),
              }}
              onMouseOver={(e) => { if (buttonsEnabled) e.currentTarget.style.backgroundColor = '#1d4ed8'; }}
              onMouseOut={(e) => { if (buttonsEnabled) e.currentTarget.style.backgroundColor = '#2563eb'; }}
            >
              <RotateCcw size={16} />
              Send for Resubmission
            </button>
          ) : (
            <button 
              disabled={!buttonsEnabled}
              style={{
                width: '100%', padding: '12px', borderRadius: '10px',
                backgroundColor: '#10b981', color: 'white', border: 'none',
                fontSize: '14px', fontWeight: '600', 
                cursor: buttonsEnabled ? 'pointer' : 'not-allowed',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                transition: 'background-color 0.2s',
                boxShadow: buttonsEnabled ? '0 2px 4px rgba(16, 185, 129, 0.2)' : 'none',
                ...(buttonsEnabled ? {} : disabledStyle),
              }}
              onMouseOver={(e) => { if (buttonsEnabled) e.currentTarget.style.backgroundColor = '#059669'; }}
              onMouseOut={(e) => { if (buttonsEnabled) e.currentTarget.style.backgroundColor = '#10b981'; }}
            >
              <CheckCircle size={16} />
              Approve Ticket
            </button>
          )}
          
          {/* Reject Ticket — always present */}
          <button 
            disabled={!buttonsEnabled}
            style={{
              width: '100%', padding: '12px', borderRadius: '10px',
              backgroundColor: '#ef4444', color: 'white', border: 'none',
              fontSize: '14px', fontWeight: '600', 
              cursor: buttonsEnabled ? 'pointer' : 'not-allowed',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
              transition: 'background-color 0.2s',
              boxShadow: buttonsEnabled ? '0 2px 4px rgba(239, 68, 68, 0.2)' : 'none',
              ...(buttonsEnabled ? {} : disabledStyle),
            }}
            onMouseOver={(e) => { if (buttonsEnabled) e.currentTarget.style.backgroundColor = '#dc2626'; }}
            onMouseOut={(e) => { if (buttonsEnabled) e.currentTarget.style.backgroundColor = '#ef4444'; }}
          >
            <XCircle size={16} />
            Reject Ticket
          </button>
        </div>

      </div>
    </DetailCard>
  );
};

export default ActionPane;
