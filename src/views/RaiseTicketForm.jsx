import React, { useState } from 'react';
import { ArrowLeft, Send, Paperclip, X, CheckCircle } from 'lucide-react';

const CATEGORIES = [
  { value: 'support', label: 'Support Request' },
  { value: 'dispute', label: 'Dispute' },
  { value: 'refund', label: 'Refund Request' },
  { value: 'document', label: 'Document Issue' },
];

const RaiseTicketForm = ({ userRole, onBack, onSubmit }) => {
  const [category, setCategory] = useState('');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [attachments, setAttachments] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const mockAddAttachment = () => {
    const names = ['invoice.pdf', 'screenshot.png', 'receipt.jpg', 'contract.pdf', 'photo_proof.jpg'];
    const sizes = ['1.2 MB', '450 KB', '2.1 MB', '890 KB', '1.5 MB'];
    const idx = attachments.length % names.length;
    setAttachments(prev => [...prev, { name: names[idx], size: sizes[idx], id: Date.now() }]);
  };

  const removeAttachment = (id) => {
    setAttachments(prev => prev.filter(a => a.id !== id));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!category || !subject.trim() || !description.trim()) return;
    
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setTimeout(() => {
        onSubmit && onSubmit();
      }, 2000);
    }, 1500);
  };

  const isValid = category && subject.trim() && description.trim();

  const inputStyle = {
    width: '100%', padding: '12px 16px', borderRadius: '10px',
    border: '1px solid #e2e8f0', fontSize: '14px', color: '#0f172a',
    outline: 'none', fontFamily: 'inherit', transition: 'border-color 0.2s, box-shadow 0.2s',
    boxSizing: 'border-box', backgroundColor: '#fafbfe',
  };

  const focusStyle = (e) => { e.currentTarget.style.borderColor = '#93c5fd'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(147, 197, 253, 0.2)'; };
  const blurStyle = (e) => { e.currentTarget.style.borderColor = '#e2e8f0'; e.currentTarget.style.boxShadow = 'none'; };

  if (isSubmitted) {
    return (
      <div style={{
        flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)',
        boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)'
      }}>
        <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
          <div style={{
            width: '64px', height: '64px', borderRadius: '50%',
            backgroundColor: '#ecfdf5', display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <CheckCircle size={32} color="#10b981" />
          </div>
          <h2 style={{ fontSize: '22px', fontWeight: '700', color: '#0f172a' }}>Request Submitted!</h2>
          <p style={{ fontSize: '14px', color: '#64748b', maxWidth: '360px', lineHeight: '1.6' }}>
            Your support request has been submitted successfully. We'll review it and get back to you shortly.
          </p>
          <p style={{ fontSize: '13px', color: '#94a3b8' }}>Redirecting to your tickets...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)', flex: 1 }}>
      
      {/* Header */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)',
        padding: '20px 28px', boxShadow: 'var(--shadow-sm)',
        border: '1px solid var(--border-medium)',
        display: 'flex', alignItems: 'center', gap: '16px'
      }}>
        <button
          onClick={onBack}
          style={{
            width: '36px', height: '36px', borderRadius: '10px',
            border: '1px solid var(--border-medium)', backgroundColor: 'white',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', color: 'var(--text-muted)', transition: 'all 0.2s'
          }}
          onMouseOver={(e) => { e.currentTarget.style.backgroundColor = '#f8fafc'; e.currentTarget.style.color = 'var(--text-main)'; }}
          onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'white'; e.currentTarget.style.color = 'var(--text-muted)'; }}
        >
          <ArrowLeft size={18} />
        </button>
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: '700', color: 'var(--text-main)', marginBottom: '4px' }}>
            Raise a Request
          </h1>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
            Submit a new support request, dispute, or refund claim
          </p>
        </div>
      </div>

      {/* Form Card */}
      <div style={{
        flex: 1, backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)',
        boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
        padding: '32px 40px', overflowY: 'auto'
      }}>
        <form onSubmit={handleSubmit} style={{ maxWidth: '640px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Category */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569' }}>
              Category <span style={{ color: '#ef4444' }}>*</span>
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              style={{ ...inputStyle, cursor: 'pointer', appearance: 'auto' }}
              onFocus={focusStyle} onBlur={blurStyle}
            >
              <option value="">Select a category</option>
              {CATEGORIES.map(c => (
                <option key={c.value} value={c.value}>{c.label}</option>
              ))}
            </select>
          </div>

          {/* Subject */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569' }}>
              Subject <span style={{ color: '#ef4444' }}>*</span>
            </label>
            <input
              type="text" value={subject} onChange={(e) => setSubject(e.target.value)}
              placeholder="Brief summary of your issue"
              style={inputStyle} onFocus={focusStyle} onBlur={blurStyle}
            />
          </div>

          {/* Description */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569' }}>
              Description <span style={{ color: '#ef4444' }}>*</span>
            </label>
            <textarea
              value={description} onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe your issue in detail. Include any relevant order IDs, dates, or transaction references."
              rows={5}
              style={{ ...inputStyle, resize: 'vertical', minHeight: '120px' }}
              onFocus={focusStyle} onBlur={blurStyle}
            />
          </div>

          {/* Priority */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569' }}>Priority</label>
            <div style={{ display: 'flex', gap: '8px' }}>
              {['Low', 'Medium', 'High'].map(p => (
                <button
                  key={p} type="button"
                  onClick={() => setPriority(p)}
                  style={{
                    padding: '8px 20px', borderRadius: '8px', fontSize: '13px', fontWeight: '600',
                    border: priority === p ? 'none' : '1px solid #e2e8f0',
                    backgroundColor: priority === p ? (p === 'High' ? '#fef2f2' : p === 'Medium' ? '#fffbeb' : '#f1f5f9') : 'white',
                    color: priority === p ? (p === 'High' ? '#ef4444' : p === 'Medium' ? '#f59e0b' : '#64748b') : '#94a3b8',
                    cursor: 'pointer', transition: 'all 0.15s'
                  }}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>

          {/* Attachments */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569' }}>Attachments</label>
            
            {attachments.length > 0 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '8px' }}>
                {attachments.map(a => (
                  <div key={a.id} style={{
                    display: 'flex', alignItems: 'center', gap: '8px',
                    padding: '8px 12px', borderRadius: '8px',
                    backgroundColor: '#f1f5f9', border: '1px solid #e2e8f0'
                  }}>
                    <Paperclip size={14} color="#64748b" />
                    <span style={{ fontSize: '12px', fontWeight: '500', color: '#475569' }}>{a.name}</span>
                    <span style={{ fontSize: '11px', color: '#94a3b8' }}>({a.size})</span>
                    <button type="button" onClick={() => removeAttachment(a.id)} style={{
                      background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8',
                      display: 'flex', padding: 0
                    }}>
                      <X size={14} />
                    </button>
                  </div>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={mockAddAttachment}
              style={{
                padding: '10px 16px', borderRadius: '8px',
                border: '1px dashed #cbd5e1', backgroundColor: 'white',
                fontSize: '13px', color: '#64748b', cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: '8px',
                transition: 'all 0.15s', width: 'fit-content'
              }}
              onMouseOver={(e) => { e.currentTarget.style.borderColor = '#93c5fd'; e.currentTarget.style.color = '#3b82f6'; }}
              onMouseOut={(e) => { e.currentTarget.style.borderColor = '#cbd5e1'; e.currentTarget.style.color = '#64748b'; }}
            >
              <Paperclip size={14} />
              Add Attachment
            </button>
          </div>

          <div style={{ height: '1px', backgroundColor: '#f1f5f9' }} />

          {/* Submit */}
          <button
            type="submit"
            disabled={!isValid || isSubmitting}
            style={{
              padding: '14px 24px', borderRadius: '10px',
              backgroundColor: isValid && !isSubmitting ? '#3b82f6' : '#e2e8f0',
              color: isValid && !isSubmitting ? 'white' : '#94a3b8',
              border: 'none', fontSize: '15px', fontWeight: '600',
              cursor: isValid && !isSubmitting ? 'pointer' : 'not-allowed',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
              width: '200px', transition: 'all 0.2s',
              boxShadow: isValid && !isSubmitting ? '0 2px 8px rgba(59, 130, 246, 0.25)' : 'none'
            }}
            onMouseOver={(e) => { if (isValid && !isSubmitting) e.currentTarget.style.backgroundColor = '#2563eb'; }}
            onMouseOut={(e) => { if (isValid && !isSubmitting) e.currentTarget.style.backgroundColor = '#3b82f6'; }}
          >
            <Send size={16} />
            {isSubmitting ? 'Submitting...' : 'Submit Request'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default RaiseTicketForm;
