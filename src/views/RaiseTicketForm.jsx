import React, { useState } from 'react';
import { ArrowLeft, Send, Paperclip, X, CheckCircle, Clock, FileText, AlertTriangle, HelpCircle, Shield, Zap, ChevronRight } from 'lucide-react';

const CATEGORIES = [
  { value: 'REF', label: 'Refund (REF)' },
  { value: 'INC', label: 'Support / Incident (INC)' },
  { value: 'Dispute', label: 'Dispute' },
  { value: 'REL', label: 'Fund Release (REL)' },
];

const REFUND_REASONS = [
  { value: 'trip_cancelled', label: 'Trip Cancelled' },
  { value: 'service_not_delivered', label: 'Service Not Delivered' },
  { value: 'overcharge', label: 'Overcharge' },
  { value: 'duplicate_payment', label: 'Duplicate Payment' },
  { value: 'other', label: 'Other' },
];

const RaiseTicketForm = ({ userRole, onBack, onSubmit }) => {
  const [category, setCategory] = useState('');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [email, setEmail] = useState('');
  const [tripId, setTripId] = useState('');
  const [transactionId, setTransactionId] = useState('');
  const [refundReason, setRefundReason] = useState('');
  const [refundOther, setRefundOther] = useState('');
  const [showOptional, setShowOptional] = useState(false);
  const [consignmentId, setConsignmentId] = useState('');
  const [vehicleId, setVehicleId] = useState('');
  const [driverId, setDriverId] = useState('');
  
  const [attachments, setAttachments] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  // Derived conditional visibility flags
  const requiresTripId = ['REF', 'Dispute', 'INC'].includes(category);
  const requiresTransactionId = ['REF', 'REL'].includes(category);
  const isRefund = category === 'REF';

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
    if (requiresTripId && !tripId.trim()) return;
    if (requiresTransactionId && !transactionId.trim()) return;
    if (isRefund && !refundReason) return;
    if (isRefund && refundReason === 'other' && !refundOther.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setTimeout(() => {
        onSubmit && onSubmit();
      }, 2000);
    }, 1500);
  };

  const isValid = 
    category && 
    subject.trim() && 
    description.trim() && 
    (!requiresTripId || tripId.trim()) &&
    (!requiresTransactionId || transactionId.trim()) &&
    (!isRefund || (refundReason && (refundReason !== 'other' || refundOther.trim())));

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

      {/* Two Column Layout */}
      <div style={{ flex: 1, display: 'flex', gap: 'var(--island-gap)', minHeight: 0 }}>

        {/* LEFT — Form */}
        <div style={{
          flex: 1.5, backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)',
          boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
          padding: '32px 36px', overflowY: 'auto'
        }}>
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '20px' }}>
              {/* Ticket Type */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569' }}>
                  Ticket Type <span style={{ color: '#ef4444' }}>*</span>
                </label>
                <select
                  value={category}
                  onChange={(e) => { setCategory(e.target.value); setRefundReason(''); setRefundOther(''); }}
                  style={{ ...inputStyle, cursor: 'pointer', appearance: 'auto' }}
                  onFocus={focusStyle} onBlur={blurStyle}
                >
                  <option value="">Select a ticket type</option>
                  {CATEGORIES.map(c => (
                    <option key={c.value} value={c.value}>{c.label}</option>
                  ))}
                </select>
              </div>

              {/* Priority */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569' }}>Priority</label>
                <div style={{ display: 'flex', gap: '8px' }}>
                  {['Low', 'Medium', 'High', 'Critical'].map(p => (
                    <button
                      key={p} type="button"
                      onClick={() => setPriority(p)}
                      style={{
                        flex: 1, padding: '8px 0', borderRadius: '8px', fontSize: '12px', fontWeight: '600',
                        border: priority === p ? 'none' : '1px solid #e2e8f0',
                        backgroundColor: priority === p ? (p === 'Critical' ? '#fee2e2' : p === 'High' ? '#fef2f2' : p === 'Medium' ? '#fffbeb' : '#f1f5f9') : 'white',
                        color: priority === p ? (p === 'Critical' ? '#b91c1c' : p === 'High' ? '#ef4444' : p === 'Medium' ? '#f59e0b' : '#64748b') : '#94a3b8',
                        cursor: 'pointer', transition: 'all 0.15s'
                      }}
                    >
                      {p}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Refund Reason Conditional */}
            {isRefund && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', backgroundColor: '#fef2f2', padding: '16px', borderRadius: '10px', border: '1px solid #fecaca' }}>
                <label style={{ fontSize: '13px', fontWeight: '600', color: '#991b1b' }}>
                  Refund Reason <span style={{ color: '#ef4444' }}>*</span>
                </label>
                <select
                  value={refundReason}
                  onChange={(e) => setRefundReason(e.target.value)}
                  style={{ ...inputStyle, borderColor: '#fecaca', backgroundColor: 'white', cursor: 'pointer', appearance: 'auto' }}
                  onFocus={focusStyle} onBlur={(e) => { e.currentTarget.style.borderColor = '#fecaca'; e.currentTarget.style.boxShadow = 'none'; }}
                >
                  <option value="">Select reason</option>
                  {REFUND_REASONS.map(r => (
                    <option key={r.value} value={r.value}>{r.label}</option>
                  ))}
                </select>

                {refundReason === 'other' && (
                  <input
                    type="text" value={refundOther} onChange={(e) => setRefundOther(e.target.value)}
                    placeholder="Specify other reason..."
                    style={{ ...inputStyle, marginTop: '8px', borderColor: '#fecaca', backgroundColor: 'white' }} 
                    onFocus={focusStyle} onBlur={(e) => { e.currentTarget.style.borderColor = '#fecaca'; e.currentTarget.style.boxShadow = 'none'; }}
                  />
                )}
              </div>
            )}

            {/* Conditional IDs */}
            {(requiresTripId || requiresTransactionId) && (
              <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '20px' }}>
                {requiresTripId && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569' }}>
                      Trip ID <span style={{ color: '#ef4444' }}>*</span>
                    </label>
                    <input
                      type="text" value={tripId} onChange={(e) => setTripId(e.target.value)}
                      placeholder="e.g. TRP-92842"
                      style={inputStyle} onFocus={focusStyle} onBlur={blurStyle}
                    />
                  </div>
                )}
                {requiresTransactionId && (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569' }}>
                      Transaction ID <span style={{ color: '#ef4444' }}>*</span>
                    </label>
                    <input
                      type="text" value={transactionId} onChange={(e) => setTransactionId(e.target.value)}
                      placeholder="e.g. TXN-94928"
                      style={inputStyle} onFocus={focusStyle} onBlur={blurStyle}
                    />
                  </div>
                )}
              </div>
            )}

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
                placeholder="Describe your issue in detail. Please provide timelines and full context to help us resolve this swiftly."
                rows={5}
                style={{ ...inputStyle, resize: 'vertical', minHeight: '120px' }}
                onFocus={focusStyle} onBlur={blurStyle}
              />
            </div>

            {/* Optional References Wrapper */}
            <div style={{ 
              border: '1px solid var(--border-medium)', borderRadius: '10px', 
              overflow: 'hidden', backgroundColor: showOptional ? '#f8fafc' : 'transparent',
              transition: 'background-color 0.2s'
            }}>
              <button 
                type="button" 
                onClick={() => setShowOptional(!showOptional)}
                style={{ 
                  width: '100%', padding: '12px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  backgroundColor: 'transparent', border: 'none', cursor: 'pointer',
                  color: 'var(--text-main)', fontSize: '13px', fontWeight: '600'
                }}
              >
                <span>Add Optional References</span>
                <ChevronRight size={16} color="var(--text-muted)" style={{ transform: showOptional ? 'rotate(90deg)' : 'rotate(0deg)', transition: 'transform 0.2s' }} />
              </button>

              {showOptional && (
                <div style={{ padding: '0 16px 16px 16px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div style={{ width: '100%', height: '1px', backgroundColor: 'var(--border-light)' }} />
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontSize: '12px', fontWeight: '600', color: '#64748b' }}>Alternative Contact Email</label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="If different from account email" style={inputStyle} onFocus={focusStyle} onBlur={blurStyle} />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1fr)', gap: '12px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <label style={{ fontSize: '12px', fontWeight: '600', color: '#64748b' }}>Consignment ID</label>
                      <input type="text" value={consignmentId} onChange={(e) => setConsignmentId(e.target.value)} placeholder="CSG-..." style={inputStyle} onFocus={focusStyle} onBlur={blurStyle} />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <label style={{ fontSize: '12px', fontWeight: '600', color: '#64748b' }}>Vehicle ID</label>
                      <input type="text" value={vehicleId} onChange={(e) => setVehicleId(e.target.value)} placeholder="KL-XX-..." style={inputStyle} onFocus={focusStyle} onBlur={blurStyle} />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <label style={{ fontSize: '12px', fontWeight: '600', color: '#64748b' }}>Driver ID</label>
                      <input type="text" value={driverId} onChange={(e) => setDriverId(e.target.value)} placeholder="DRV-..." style={inputStyle} onFocus={focusStyle} onBlur={blurStyle} />
                    </div>
                  </div>
                </div>
              )}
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
                width: '100%', transition: 'all 0.2s',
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

        {/* RIGHT — Guidelines & Info Panel */}
        <div style={{
          flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)', overflowY: 'auto'
        }}>

          {/* Response Times */}
          <div style={{
            backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)',
            boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
            padding: '24px 28px'
          }}>
            <h3 style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-main)', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Clock size={16} color="#3b82f6" />
              Expected Response Times
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { label: 'High Priority', time: '2–4 hours', color: '#ef4444', bg: '#fef2f2' },
                { label: 'Medium Priority', time: '12–24 hours', color: '#f59e0b', bg: '#fffbeb' },
                { label: 'Low Priority', time: '24–48 hours', color: '#64748b', bg: '#f1f5f9' },
              ].map(item => (
                <div key={item.label} style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: '10px 14px', borderRadius: '8px', backgroundColor: item.bg,
                }}>
                  <span style={{ fontSize: '13px', fontWeight: '600', color: item.color }}>{item.label}</span>
                  <span style={{ fontSize: '12px', fontWeight: '500', color: '#64748b' }}>{item.time}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Submission Guidelines */}
          <div style={{
            backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)',
            boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
            padding: '24px 28px'
          }}>
            <h3 style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-main)', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <HelpCircle size={16} color="#8b5cf6" />
              Submission Guidelines
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {[
                { icon: <FileText size={15} />, text: 'Include relevant order or trip IDs in the description' },
                { icon: <Paperclip size={15} />, text: 'Attach screenshots or documents that support your request' },
                { icon: <AlertTriangle size={15} />, text: 'Use High priority only for urgent business-blocking issues' },
                { icon: <Shield size={15} />, text: 'Do not share sensitive passwords or tokens in description' },
                { icon: <Zap size={15} />, text: 'A clear subject line helps our team respond faster' },
              ].map((tip, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <div style={{ color: '#94a3b8', flexShrink: 0, marginTop: '1px' }}>{tip.icon}</div>
                  <span style={{ fontSize: '13px', color: '#64748b', lineHeight: '1.5' }}>{tip.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Need Help */}
          <div style={{
            backgroundColor: '#eff6ff', borderRadius: 'var(--card-radius)',
            border: '1px solid #bfdbfe', padding: '20px 24px',
            display: 'flex', alignItems: 'flex-start', gap: '12px'
          }}>
            <HelpCircle size={20} color="#3b82f6" style={{ flexShrink: 0, marginTop: '1px' }} />
            <div>
              <p style={{ fontSize: '13px', fontWeight: '600', color: '#1e40af', marginBottom: '4px' }}>
                Need immediate help?
              </p>
              <p style={{ fontSize: '12px', color: '#3b82f6', lineHeight: '1.6' }}>
                Call us at <strong>+91 12345 67890</strong> or email{' '}
                <strong>support@lorrybroker.in</strong> for urgent matters.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RaiseTicketForm;
