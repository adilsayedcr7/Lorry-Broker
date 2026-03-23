import React, { useState } from 'react';
import { X, Search, ChevronDown, Paperclip, AlertCircle, Plus } from 'lucide-react';

const AddTicketModal = ({ isOpen, onClose, onSubmit }) => {
  const [ticketType, setTicketType] = useState('');
  const [priority, setPriority] = useState('Medium');
  
  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    // Simulate submission
    onSubmit({ type: ticketType, priority });
  };

  const selectStyle = {
    width: '100%', padding: '10px 14px', borderRadius: '8px',
    border: '1px solid var(--border-medium)', fontSize: 'var(--body-md)',
    color: 'var(--text-main)', outline: 'none', backgroundColor: 'white',
    appearance: 'none', cursor: 'pointer'
  };

  const inputStyle = {
    ...selectStyle,
    cursor: 'text'
  };

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(15, 23, 42, 0.4)', backdropFilter: 'blur(4px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000,
      padding: '24px'
    }}>
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: '16px', width: '100%', maxWidth: '640px',
        boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
        display: 'flex', flexDirection: 'column', maxHeight: '90vh', overflow: 'hidden'
      }}>
        {/* Header */}
        <div style={{
          padding: '20px 24px', borderBottom: '1px solid var(--border-medium)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0
        }}>
          <div>
            <h2 style={{ fontSize: 'var(--heading-lg)', fontWeight: '700', color: 'var(--text-main)' }}>Create Support Ticket</h2>
            <p style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)', marginTop: '4px' }}>Log a new issue or request on behalf of a user.</p>
          </div>
          <button onClick={onClose} style={{
            background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-lighter)',
            padding: '4px', display: 'flex', borderRadius: '8px', transition: 'all 0.2s'
          }} onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'var(--hover-bg)'; e.currentTarget.style.color = 'var(--text-main)'; }}
             onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = 'var(--text-lighter)'; }}>
            <X size={20} />
          </button>
        </div>

        {/* Body (Scrollable) */}
        <div style={{ padding: '24px', overflowY: 'auto', flex: 1 }}>
          <form id="create-ticket-form" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            
            {/* Reporter Info */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-main)' }}>Reporting User / Entity *</label>
                <div style={{ position: 'relative' }}>
                  <Search size={16} position="absolute" style={{ position: 'absolute', left: '12px', top: '12px', color: 'var(--text-lighter)' }} />
                  <input type="text" placeholder="Search customer, transporter..." style={{ ...inputStyle, paddingLeft: '36px' }} required />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-main)' }}>Associated Reference</label>
                <input type="text" placeholder="e.g. Trip ID, Payment # (Optional)" style={inputStyle} />
              </div>
            </div>

            {/* Ticket Categorization */}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-main)' }}>Ticket Type *</label>
                <div style={{ position: 'relative' }}>
                  <select required value={ticketType} onChange={e => setTicketType(e.target.value)} style={selectStyle}>
                    <option value="" disabled>Select category...</option>
                    <option value="General Support">General Support & Inquiry</option>
                    <option value="Dispute">Trip / Payment Dispute</option>
                    <option value="Tech Bug">Technical Bug Report</option>
                    <option value="Account Update">Account / Profile Update</option>
                    <option value="Refund">Refund Request</option>
                  </select>
                  <ChevronDown size={16} style={{ position: 'absolute', right: '12px', top: '12px', color: 'var(--text-lighter)', pointerEvents: 'none' }} />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-main)' }}>Priority Level *</label>
                <div style={{ position: 'relative' }}>
                  <select required value={priority} onChange={e => setPriority(e.target.value)} style={selectStyle}>
                    <option value="Low">Low - Informational</option>
                    <option value="Medium">Medium - Standard Issue</option>
                    <option value="High">High - Time Sensitive</option>
                    <option value="Urgent">Urgent - Financial/Blocking</option>
                  </select>
                  <ChevronDown size={16} style={{ position: 'absolute', right: '12px', top: '12px', color: 'var(--text-lighter)', pointerEvents: 'none' }} />
                </div>
              </div>
            </div>

            {/* Issue Description */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-main)' }}>Subject *</label>
              <input type="text" placeholder="Brief summary of the issue" style={inputStyle} required />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <label style={{ fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-main)' }}>Description *</label>
              <textarea 
                placeholder="Provide detailed information about the issue, steps taken, or caller's request..."
                style={{ ...inputStyle, minHeight: '120px', resize: 'vertical' }}
                required 
              />
            </div>

            {/* Attachments */}
            <div>
              <label style={{ fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-main)', display: 'block', marginBottom: '8px' }}>Attachments</label>
              <button type="button" style={{
                width: '100%', padding: '20px', borderRadius: '8px', border: '1px dashed var(--border-medium)',
                backgroundColor: '#fafbfc', display: 'flex', flexDirection: 'column', alignItems: 'center',
                gap: '8px', cursor: 'pointer', transition: 'all 0.2s', color: 'var(--text-muted)'
              }} onMouseOver={(e) => { e.currentTarget.style.borderColor = 'var(--primary-blue)'; e.currentTarget.style.color = 'var(--primary-blue)'; e.currentTarget.style.backgroundColor = 'var(--primary-light)'; }}
                 onMouseOut={(e) => { e.currentTarget.style.borderColor = 'var(--border-medium)'; e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.backgroundColor = '#fafbfc'; }}>
                <Paperclip size={24} />
                <span style={{ fontSize: 'var(--body-sm)', fontWeight: '500' }}>Click to upload screenshots or files</span>
              </button>
            </div>

          </form>
        </div>

        {/* Footer Actions */}
        <div style={{
          padding: '20px 24px', borderTop: '1px solid var(--border-light)', backgroundColor: '#fafbfc',
          display: 'flex', justifyContent: 'flex-end', gap: '12px', flexShrink: 0
        }}>
          <button type="button" onClick={onClose} style={{
            padding: '10px 20px', backgroundColor: 'transparent', color: 'var(--text-main)',
            border: '1px solid var(--border-medium)', borderRadius: '8px', fontWeight: '600',
            fontSize: 'var(--body-sm)', cursor: 'pointer', transition: 'all 0.2s'
          }}>
            Cancel
          </button>
          <button type="submit" form="create-ticket-form" style={{
            padding: '10px 24px', backgroundColor: 'var(--primary-blue)', color: 'white',
            border: 'none', borderRadius: '8px', fontWeight: '600',
            fontSize: 'var(--body-sm)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px',
            boxShadow: '0 2px 8px rgba(37,99,235,0.25)', transition: 'all 0.2s'
          }}>
            <Plus size={16} /> Create Ticket
          </button>
        </div>

      </div>
    </div>
  );
};

export default AddTicketModal;
