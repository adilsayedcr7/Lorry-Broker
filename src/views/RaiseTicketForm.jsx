import React, { useState } from 'react';
import { ArrowLeft, Send, Paperclip, X, CheckCircle, Clock, FileText, AlertTriangle, HelpCircle, Shield, Zap, ChevronRight } from 'lucide-react';

const CATEGORIES = [
  { id: 'trips', label: 'Trips & Operations' },
  { id: 'billing', label: 'Payment & Billing' },
  { id: 'account', label: 'Account & Verification' },
  { id: 'support', label: 'General / Technical Support' }
];

const SUB_CATEGORIES = {
  'trips': [
    { id: 'trip_dispute', label: 'Trip Dispute' },
    { id: 'sos_emergency', label: 'Emergency / SOS' },
    { id: 'cancellation', label: 'Cancellation / Reschedule' }
  ],
  'billing': [
    { id: 'refund', label: 'Refund Claim' },
    { id: 'fund_release', label: 'Fund Release/Settlement' },
    { id: 'invoice_issue', label: 'Invoice Issue' }
  ],
  'account': [
    { id: 'kyc_issue', label: 'KYC Document Reverification' },
    { id: 'profile_update', label: 'Profile Registration' }
  ],
  'support': [
    { id: 'app_bug', label: 'App Bug / Technical Issue' },
    { id: 'general_query', label: 'General Inquiry' }
  ]
};

const RaiseTicketForm = ({ userRole, onBack, onSubmit }) => {
  const [category, setCategory] = useState('');
  const [subCategory, setSubCategory] = useState('');
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  const [email, setEmail] = useState('');
  const [isRelatedToTrip, setIsRelatedToTrip] = useState(false);
  const [tripId, setTripId] = useState('');
  const [showOptional, setShowOptional] = useState(false);
  const [consignmentId, setConsignmentId] = useState('');
  const [vehicleId, setVehicleId] = useState('');
  const [driverId, setDriverId] = useState('');
  
  const [attachments, setAttachments] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const requiresTransactionId = category === 'billing';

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
    if (!category || !subCategory || !subject.trim() || !description.trim()) return;
    if (isRelatedToTrip && !tripId.trim()) return;
    if (requiresTransactionId && !transactionId.trim()) return;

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
    category && subCategory &&
    subject.trim() && 
    description.trim() && 
    (!isRelatedToTrip || tripId.trim()) &&
    (!requiresTransactionId || transactionId.trim());

  const inputStyle = {
    width: '100%', padding: '12px 16px', borderRadius: '10px',
    border: '1px solid var(--border-medium)', fontSize: '14px', color: 'var(--text-main)',
    outline: 'none', fontFamily: 'inherit', transition: 'border-color 0.2s, box-shadow 0.2s',
    boxSizing: 'border-box', backgroundColor: 'var(--bg-color)',
  };

  const focusStyle = (e) => { e.currentTarget.style.borderColor = 'var(--semantic-info-border)'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(147, 197, 253, 0.2)'; };
  const blurStyle = (e) => { e.currentTarget.style.borderColor = 'var(--border-medium)'; e.currentTarget.style.boxShadow = 'none'; };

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
            backgroundColor: 'var(--semantic-success-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <CheckCircle size={32} color="var(--semantic-success-text)" />
          </div>
          <h2 style={{ fontSize: '22px', fontWeight: '700', color: 'var(--text-main)' }}>Request Submitted!</h2>
          <p style={{ fontSize: '14px', color: 'var(--text-muted)', maxWidth: '360px', lineHeight: '1.6' }}>
            Your support request has been submitted successfully. We'll review it and get back to you shortly.
          </p>
          <p style={{ fontSize: '13px', color: 'var(--text-lighter)' }}>Redirecting to your tickets...</p>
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
            border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'pointer', color: 'var(--text-muted)', transition: 'all 0.2s'
          }}
          onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'var(--bg-color)'; e.currentTarget.style.color = 'var(--text-main)'; }}
          onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'var(--card-bg)'; e.currentTarget.style.color = 'var(--text-muted)'; }}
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
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>
                    Category <span style={{ color: 'var(--semantic-error-text)' }}>*</span>
                  </label>
                  <select
                    value={category}
                    onChange={(e) => { setCategory(e.target.value); setSubCategory(''); }}
                    style={{ ...inputStyle, cursor: 'pointer', appearance: 'auto' }}
                    onFocus={focusStyle} onBlur={blurStyle}
                  >
                    <option value="">Select a category</option>
                    {CATEGORIES.map(c => (
                      <option key={c.id} value={c.id}>{c.label}</option>
                    ))}
                  </select>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>
                    Subcategory <span style={{ color: 'var(--semantic-error-text)' }}>*</span>
                  </label>
                  <select
                    value={subCategory}
                    disabled={!category}
                    onChange={(e) => setSubCategory(e.target.value)}
                    style={{ ...inputStyle, cursor: !category ? 'not-allowed' : 'pointer', appearance: 'auto', opacity: !category ? 0.6 : 1 }}
                    onFocus={focusStyle} onBlur={blurStyle}
                  >
                    <option value="">Select a subcategory</option>
                    {category && SUB_CATEGORIES[category].map(c => (
                      <option key={c.id} value={c.id}>{c.label}</option>
                    ))}
                  </select>
                </div>
              </div>
            {/* Optional Trip References */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', userSelect: 'none' }}>
                <input 
                  type="checkbox" 
                  checked={isRelatedToTrip} 
                  onChange={(e) => { setIsRelatedToTrip(e.target.checked); if (!e.target.checked) setTripId(''); }}
                  style={{ width: '16px', height: '16px', cursor: 'pointer' }}
                />
                <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Is this related to any recent trip?</span>
              </label>

              {isRelatedToTrip && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', paddingLeft: '24px' }}>
                  <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)' }}>
                    Trip ID <span style={{ color: 'var(--semantic-error-text)' }}>*</span>
                  </label>
                  <input
                    type="text" value={tripId} onChange={(e) => setTripId(e.target.value)}
                    placeholder="e.g. TRP-92842"
                    style={{ ...inputStyle, width: '100%', maxWidth: '300px' }} onFocus={focusStyle} onBlur={blurStyle}
                  />
                </div>
              )}
            </div>

            {requiresTransactionId && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-muted)' }}>
                  Transaction ID <span style={{ color: 'var(--semantic-error-text)' }}>*</span>
                </label>
                <input
                  type="text" value={transactionId} onChange={(e) => setTransactionId(e.target.value)}
                  placeholder="e.g. TXN-94928"
                  style={inputStyle} onFocus={focusStyle} onBlur={blurStyle}
                />
              </div>
            )}

            {/* Subject */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-muted)' }}>
                Subject <span style={{ color: 'var(--semantic-error-text)' }}>*</span>
              </label>
              <input
                type="text" value={subject} onChange={(e) => setSubject(e.target.value)}
                placeholder="Brief summary of your issue"
                style={inputStyle} onFocus={focusStyle} onBlur={blurStyle}
              />
            </div>

            {/* Description */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-muted)' }}>
                Description <span style={{ color: 'var(--semantic-error-text)' }}>*</span>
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
              overflow: 'hidden', backgroundColor: showOptional ? 'var(--bg-color)' : 'transparent',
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
                    <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)' }}>Alternative Contact Email</label>
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="If different from account email" style={inputStyle} onFocus={focusStyle} onBlur={blurStyle} />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1fr)', gap: '12px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)' }}>Consignment ID</label>
                      <input type="text" value={consignmentId} onChange={(e) => setConsignmentId(e.target.value)} placeholder="CSG-..." style={inputStyle} onFocus={focusStyle} onBlur={blurStyle} />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)' }}>Vehicle ID</label>
                      <input type="text" value={vehicleId} onChange={(e) => setVehicleId(e.target.value)} placeholder="KL-XX-..." style={inputStyle} onFocus={focusStyle} onBlur={blurStyle} />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)' }}>Driver ID</label>
                      <input type="text" value={driverId} onChange={(e) => setDriverId(e.target.value)} placeholder="DRV-..." style={inputStyle} onFocus={focusStyle} onBlur={blurStyle} />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Attachments */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-muted)' }}>Attachments</label>
              
              {attachments.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '8px' }}>
                  {attachments.map(a => (
                    <div key={a.id} style={{
                      display: 'flex', alignItems: 'center', gap: '8px',
                      padding: '8px 12px', borderRadius: '8px',
                      backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)'
                    }}>
                      <Paperclip size={14} color='var(--text-muted)' />
                      <span style={{ fontSize: '12px', fontWeight: '500', color: 'var(--text-muted)' }}>{a.name}</span>
                      <span style={{ fontSize: '11px', color: 'var(--text-lighter)' }}>({a.size})</span>
                      <button type="button" onClick={() => removeAttachment(a.id)} style={{
                        background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-lighter)',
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
                  border: '1px dashed var(--border-dark)', backgroundColor: 'var(--card-bg)',
                  fontSize: '13px', color: 'var(--text-muted)', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', gap: '8px',
                  transition: 'all 0.15s', width: 'fit-content'
                }}
                onMouseOver={(e) => { e.currentTarget.style.borderColor = 'var(--semantic-info-border)'; e.currentTarget.style.color = 'var(--semantic-info-text)'; }}
                onMouseOut={(e) => { e.currentTarget.style.borderColor = 'var(--border-dark)'; e.currentTarget.style.color = 'var(--text-muted)'; }}
              >
                <Paperclip size={14} />
                Add Attachment
              </button>
            </div>

            <div style={{ height: '1px', backgroundColor: 'var(--bg-color)' }} />

            {/* Submit */}
            <button
              type="submit"
              disabled={!isValid || isSubmitting}
              style={{
                padding: '14px 24px', borderRadius: '10px',
                backgroundColor: isValid && !isSubmitting ? 'var(--semantic-info-text)' : 'var(--border-medium)',
                color: isValid && !isSubmitting ? 'white' : 'var(--text-lighter)',
                border: 'none', fontSize: '15px', fontWeight: '600',
                cursor: isValid && !isSubmitting ? 'pointer' : 'not-allowed',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                width: '100%', transition: 'all 0.2s',
                boxShadow: isValid && !isSubmitting ? '0 2px 8px rgba(59, 130, 246, 0.25)' : 'none'
              }}
              onMouseOver={(e) => { if (isValid && !isSubmitting) e.currentTarget.style.backgroundColor = 'var(--semantic-info-text)'; }}
              onMouseOut={(e) => { if (isValid && !isSubmitting) e.currentTarget.style.backgroundColor = 'var(--semantic-info-text)'; }}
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
              <Clock size={16} color="var(--semantic-info-text)" />
              Expected Response Times
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { label: 'High Priority', time: '2–4 hours', color: 'var(--semantic-error-text)', bg: 'var(--semantic-error-bg)' },
                { label: 'Medium Priority', time: '12–24 hours', color: 'var(--semantic-warning-text)', bg: 'var(--semantic-warning-bg)' },
                { label: 'Low Priority', time: '24–48 hours', color: 'var(--text-muted)', bg: 'var(--bg-color)' },
              ].map(item => (
                <div key={item.label} style={{
                  display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                  padding: '10px 14px', borderRadius: '8px', backgroundColor: item.bg,
                }}>
                  <span style={{ fontSize: '13px', fontWeight: '600', color: item.color }}>{item.label}</span>
                  <span style={{ fontSize: '12px', fontWeight: '500', color: 'var(--text-muted)' }}>{item.time}</span>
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
                  <div style={{ color: 'var(--text-lighter)', flexShrink: 0, marginTop: '1px' }}>{tip.icon}</div>
                  <span style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: '1.5' }}>{tip.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Need Help */}
          <div style={{
            backgroundColor: 'var(--semantic-info-bg)', borderRadius: 'var(--card-radius)',
            border: '1px solid var(--semantic-info-border)', padding: '20px 24px',
            display: 'flex', alignItems: 'flex-start', gap: '12px'
          }}>
            <HelpCircle size={20} color="var(--semantic-info-text)" style={{ flexShrink: 0, marginTop: '1px' }} />
            <div>
              <p style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)', marginBottom: '4px' }}>
                Need immediate help?
              </p>
              <p style={{ fontSize: '12px', color: 'var(--semantic-info-text)', lineHeight: '1.6' }}>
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
