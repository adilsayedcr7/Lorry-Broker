import React, { useState } from 'react';
import { ClipboardCheck, RotateCcw, CheckCircle, XCircle, Send } from 'lucide-react';
import { DetailCard } from './TicketDetailCards';

const ActionPane = ({ allVerified = false, hasAnyRejected = false, isKYC = true, style }) => {
  const [note, setNote] = useState('');
  const [sendExternal, setSendExternal] = useState(false);
  const [actionTaken, setActionTaken] = useState(null);

  // For KYC: buttons enabled when all docs verified/rejected
  // For non-KYC: buttons enabled when all docs viewed AND a note is added
  const noteRequired = !isKYC && note.trim().length === 0;
  const buttonsEnabled = allVerified && !noteRequired && !actionTaken;

  const disabledStyle = {
    opacity: 0.45,
    cursor: 'not-allowed',
    boxShadow: 'none',
  };

  const handleAction = (action) => {
    if (!buttonsEnabled) return;
    
    // Dispatch the note to NotesSection
    const noteText = note.trim();
    if (noteText) {
      window.dispatchEvent(new CustomEvent('addActionNote', {
        detail: {
          content: noteText,
          action, // 'approved', 'rejected', 'resubmission'
          isExternal: sendExternal,
        }
      }));
    }

    // Also dispatch to audit log
    const actionLabels = {
      approved: 'Approved ticket',
      rejected: 'Rejected ticket',
      resubmission: 'Sent ticket for resubmission',
    };
    window.dispatchEvent(new CustomEvent('addTicketAudit', {
      detail: { message: `${actionLabels[action]}${noteText ? ` — "${noteText}"` : ''}` }
    }));

    setActionTaken(action);
    setNote('');
  };

  const actionLabel = actionTaken === 'approved' ? 'Approved' : actionTaken === 'rejected' ? 'Rejected' : actionTaken === 'resubmission' ? 'Sent for Resubmission' : null;
  const actionColor = actionTaken === 'approved' ? 'var(--semantic-success-text)' : actionTaken === 'rejected' ? 'var(--semantic-error-text)' : 'var(--semantic-info-text)';

  return (
    <DetailCard icon={ClipboardCheck} iconBg="var(--primary-light)" iconColor="var(--primary-blue)" title="Action Panel" style={style}>
      <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '16px', flex: 1 }}>
        
        {actionTaken ? (
          /* Action completed state */
          <div style={{
            padding: '16px', borderRadius: '12px',
            backgroundColor: actionTaken === 'approved' ? 'var(--semantic-success-bg)' : actionTaken === 'rejected' ? 'var(--semantic-error-bg)' : 'var(--semantic-info-bg)',
            border: `1px solid ${actionColor}30`,
            display: 'flex', alignItems: 'center', gap: '10px',
          }}>
            {actionTaken === 'approved' ? <CheckCircle size={18} color={actionColor} /> : 
             actionTaken === 'rejected' ? <XCircle size={18} color={actionColor} /> : 
             <RotateCcw size={18} color={actionColor} />}
            <div>
              <span style={{ fontSize: '14px', fontWeight: '600', color: actionColor }}>{actionLabel}</span>
              <span style={{ fontSize: '12px', color: 'var(--text-lighter)', display: 'block', marginTop: '2px' }}>Action completed by Larry R.</span>
            </div>
          </div>
        ) : (
          <>
            {/* Add a note */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-lighter)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  ADD A NOTE {!isKYC && <span style={{ color: 'var(--semantic-error-text)' }}>*</span>}
                </span>
                {!isKYC && note.trim().length === 0 && allVerified && (
                  <span style={{ fontSize: '10px', color: 'var(--semantic-error-text)', fontWeight: '500' }}>Required to take action</span>
                )}
              </div>
              <textarea 
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder={isKYC ? "Add a note before taking action" : "Add a note (required for this ticket type)"}
                style={{
                  width: '100%', minHeight: '70px', flex: 1, padding: '12px',
                  borderRadius: '10px', border: '1px solid var(--border-medium)',
                  backgroundColor: 'var(--bg-color)', fontSize: '13px',
                  resize: 'none', outline: 'none', color: 'var(--text-main)',
                  fontFamily: 'inherit', transition: 'border-color 0.2s',
                  boxSizing: 'border-box'
                }}
                onFocus={(e) => { e.currentTarget.style.borderColor = 'var(--semantic-info-border)'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(147, 197, 253, 0.2)'; }}
                onBlur={(e) => { e.currentTarget.style.borderColor = 'var(--border-medium)'; e.currentTarget.style.boxShadow = 'none'; }}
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
                  width: '15px', height: '15px', cursor: 'pointer', accentColor: 'var(--semantic-info-text)'
                }}
              />
              <label htmlFor="sendExternal" style={{ fontSize: '13px', color: 'var(--text-muted)', cursor: 'pointer', userSelect: 'none', display: 'flex', alignItems: 'center', gap: '4px' }}>
                Send note to external user <Send size={12} color='var(--text-lighter)' />
              </label>
            </div>

            {/* Send Note Button */}
            <button
              disabled={!note.trim()}
              onClick={() => {
                if (!note.trim()) return;
                window.dispatchEvent(new CustomEvent('addActionNote', {
                  detail: { content: note.trim(), action: 'note', isExternal: sendExternal }
                }));
                window.dispatchEvent(new CustomEvent('addTicketAudit', {
                  detail: { message: `Posted ${sendExternal ? 'external' : 'internal'} note — "${note.trim()}"` }
                }));
                setNote('');
              }}
              style={{
                width: '100%', padding: '10px', borderRadius: '8px',
                border: '1px solid var(--border-medium)',
                backgroundColor: note.trim() ? 'var(--bg-color)' : 'var(--bg-color)',
                color: note.trim() ? 'var(--primary-blue)' : 'var(--text-lighter)',
                fontSize: '13px', fontWeight: '600',
                cursor: note.trim() ? 'pointer' : 'not-allowed',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                transition: 'all 0.2s', opacity: note.trim() ? 1 : 0.5,
              }}
              onMouseOver={(e) => { if (note.trim()) { e.currentTarget.style.borderColor = 'var(--primary-blue)'; e.currentTarget.style.backgroundColor = 'var(--primary-light)'; } }}
              onMouseOut={(e) => { e.currentTarget.style.borderColor = 'var(--border-medium)'; e.currentTarget.style.backgroundColor = 'var(--bg-color)'; }}
            >
              <Send size={14} />
              {sendExternal ? 'Send Note to User' : 'Add Internal Note'}
            </button>

            <div style={{ height: '1px', backgroundColor: 'var(--bg-color)' }} />

            {/* Action Buttons */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              
              {hasAnyRejected ? (
                <button 
                  disabled={!buttonsEnabled}
                  onClick={() => handleAction('resubmission')}
                  style={{
                    width: '100%', padding: '12px', borderRadius: '10px',
                    backgroundColor: 'var(--semantic-info-text)', color: 'white', border: 'none',
                    fontSize: '14px', fontWeight: '600', 
                    cursor: buttonsEnabled ? 'pointer' : 'not-allowed',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                    transition: 'background-color 0.2s',
                    boxShadow: buttonsEnabled ? '0 2px 4px rgba(37, 99, 235, 0.2)' : 'none',
                    ...(buttonsEnabled ? {} : disabledStyle),
                  }}
                  onMouseOver={(e) => { if (buttonsEnabled) e.currentTarget.style.backgroundColor = 'var(--semantic-info-text)'; }}
                  onMouseOut={(e) => { if (buttonsEnabled) e.currentTarget.style.backgroundColor = 'var(--semantic-info-text)'; }}
                >
                  <RotateCcw size={16} />
                  Send for Resubmission
                </button>
              ) : (
                <button 
                  disabled={!buttonsEnabled}
                  onClick={() => handleAction('approved')}
                  style={{
                    width: '100%', padding: '12px', borderRadius: '10px',
                    backgroundColor: 'var(--semantic-success-text)', color: 'white', border: 'none',
                    fontSize: '14px', fontWeight: '600', 
                    cursor: buttonsEnabled ? 'pointer' : 'not-allowed',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                    transition: 'background-color 0.2s',
                    boxShadow: buttonsEnabled ? '0 2px 4px rgba(16, 185, 129, 0.2)' : 'none',
                    ...(buttonsEnabled ? {} : disabledStyle),
                  }}
                  onMouseOver={(e) => { if (buttonsEnabled) e.currentTarget.style.backgroundColor = 'var(--semantic-success-text)'; }}
                  onMouseOut={(e) => { if (buttonsEnabled) e.currentTarget.style.backgroundColor = 'var(--semantic-success-text)'; }}
                >
                  <CheckCircle size={16} />
                  Approve Ticket
                </button>
              )}
              
              <button 
                disabled={!buttonsEnabled}
                onClick={() => handleAction('rejected')}
                style={{
                  width: '100%', padding: '12px', borderRadius: '10px',
                  backgroundColor: 'var(--semantic-error-text)', color: 'white', border: 'none',
                  fontSize: '14px', fontWeight: '600', 
                  cursor: buttonsEnabled ? 'pointer' : 'not-allowed',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                  transition: 'background-color 0.2s',
                  boxShadow: buttonsEnabled ? '0 2px 4px rgba(239, 68, 68, 0.2)' : 'none',
                  ...(buttonsEnabled ? {} : disabledStyle),
                }}
                onMouseOver={(e) => { if (buttonsEnabled) e.currentTarget.style.backgroundColor = 'var(--semantic-error-text)'; }}
                onMouseOut={(e) => { if (buttonsEnabled) e.currentTarget.style.backgroundColor = 'var(--semantic-error-text)'; }}
              >
                <XCircle size={16} />
                Reject Ticket
              </button>
            </div>
          </>
        )}

      </div>
    </DetailCard>
  );
};

export default ActionPane;
