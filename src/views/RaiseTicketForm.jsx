import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Send, Paperclip, X, CheckCircle, Clock, FileText, AlertTriangle, HelpCircle, Shield, Zap, ChevronRight, AlertCircle as AlertCircleIcon } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';

const CATEGORIES = [
  { id: 'dispute', label: 'Dispute' },
  { id: 'refund', label: 'Refund Request' },
  { id: 'support', label: 'Support / Incident' },
  { id: 'fund', label: 'Fund Release' }
];

const SUB_CATEGORIES = {
  'dispute': [
    { id: 'payment_not_received', label: 'Payment not received' },
    { id: 'wrong_amount', label: 'Wrong amount charged' },
    { id: 'cargo_damage', label: 'Cargo damage claim' },
    { id: 'trip_not_completed', label: 'Trip not completed' },
    { id: 'driver_misbehaviour', label: 'Driver misbehaviour' },
    { id: 'vehicle_breakdown', label: 'Vehicle breakdown mid-trip' },
    { id: 'unauthorized_deduction', label: 'Unauthorized deduction' },
    { id: 'other_dispute', label: 'Other dispute' }
  ],
  'refund': [
    { id: 'trip_cancelled_company', label: 'Trip cancelled by company' },
    { id: 'trip_cancelled_transporter', label: 'Trip cancelled by transporter' },
    { id: 'advance_paid_not_started', label: 'Advance paid – trip not started' },
    { id: 'duplicate_payment', label: 'Duplicate payment' },
    { id: 'overcharged_amount', label: 'Overcharged amount' },
    { id: 'insurance_refund', label: 'Insurance refund' },
    { id: 'other_refund', label: 'Other refund' }
  ],
  'support': [
    { id: 'login_issue', label: 'Login / access issue' },
    { id: 'otp_not_received', label: 'OTP not received' },
    { id: 'profile_update_issue', label: 'Profile update issue' },
    { id: 'document_upload_failed', label: 'Document upload failed' },
    { id: 'notification_not_received', label: 'Notification not received' },
    { id: 'app_not_working', label: 'App / portal not working' },
    { id: 'kyc_status_query', label: 'KYC status query' },
    { id: 'bank_verification_issue', label: 'Bank verification issue' },
    { id: 'other_technical_issue', label: 'Other technical issue' }
  ],
  'fund': [
    { id: 'release_trip_payment', label: 'Release trip payment to driver' },
    { id: 'release_advance', label: 'Release advance to driver' },
    { id: 'release_final_payment', label: 'Release final payment to driver' },
    { id: 'release_receivable', label: 'Release receivable amount' },
    { id: 'partial_fund_release', label: 'Partial fund release' },
    { id: 'other_fund_release', label: 'Other fund release' }
  ]
};

const RaiseTicketForm = ({ userRole, onBack, onSubmit, isKycPending }) => {
  const navigate = useNavigate();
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
  
  const [transactionId, setTransactionId] = useState('');
  const [paymentReferenceId, setPaymentReferenceId] = useState('');
  const [amountDisputed, setAmountDisputed] = useState('');

  const [attachments, setAttachments] = useState([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const requiresAmount = category === 'refund' || category === 'fund';
  const requiresRefundDetails = category === 'refund';

  const mockAddAttachment = () => {
    const names = ['invoice.pdf', 'screenshot.png', 'receipt.jpg', 'contract.pdf', 'photo_proof.jpg'];
    const sizes = ['1.2 MB', '450 KB', '2.1 MB', '890 KB', '1.5 MB'];
    const idx = attachments.length % names.length;
    setAttachments(prev => [...prev, { name: names[idx], size: sizes[idx], id: Date.now() }]);
  };

  const removeAttachment = (id) => {
    setAttachments(prev => prev.filter(a => a.id !== id));
  };

  // Auto-fill context
  let autoFilledName = 'Admin User';
  let formattedRole = 'Admin';
  if (userRole === 'transporter') {
    autoFilledName = 'ABC Logistics';
    formattedRole = 'Transporter';
  } else if (userRole === 'company') {
    autoFilledName = 'Global Exports Ltd';
    formattedRole = 'Company';
  } else if (userRole === 'driver') {
    autoFilledName = 'Ramesh Kumar';
    formattedRole = 'Driver';
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!category || !subCategory || !subject.trim() || !description.trim()) return;
    if (isRelatedToTrip && !tripId.trim()) return;
    if (requiresAmount && !amountDisputed.trim()) return;
    if (requiresRefundDetails && (!transactionId.trim() || !paymentReferenceId.trim())) return;

    setIsSubmitting(true);
    try {
      const categoryPrefixMap = {
        'dispute': 'DIS',
        'refund': 'REF',
        'support': 'INC',
        'fund': 'REL'
      };
      const prefix = categoryPrefixMap[category] || 'TCK';
      const randNum = Math.floor(10000000 + Math.random() * 90000000);
      const newTicketId = `${prefix}${randNum}`;

      let dbType = 'Support';
      if (category === 'dispute') dbType = 'Dispute';
      else if (category === 'refund') dbType = 'Refund Request';
      else if (category === 'fund') dbType = 'Fund Release';

      const entityType = userRole || 'company';
      const entityId = entityType === 'company' 
        ? '10000000-1000-1000-1000-100000000001' 
        : '11111111-1111-1111-1111-111111111111';

      const amountVal = requiresAmount && amountDisputed ? parseFloat(amountDisputed) : null;
      const tripIdVal = isRelatedToTrip && tripId ? tripId.trim() : null;

      const { error } = await supabase
        .from('tickets')
        .insert({
          id: newTicketId,
          entity_id: entityId,
          entity_type: entityType,
          type: dbType,
          subject: subject.trim(),
          status: 'Open',
          priority: 'Medium',
          trip_id: tripIdVal,
          amount: amountVal,
          assigned_group: 'Support',
          assigned_to: 'Unassigned',
        });

      if (error) throw error;

      setIsSubmitted(true);
      setTimeout(() => {
        onSubmit && onSubmit();
      }, 2000);
    } catch (err) {
      console.error('Error submitting ticket:', err);
      alert('Failed to submit ticket. Please check console or try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const isValid = 
    category && subCategory &&
    subject.trim() && 
    description.trim() && 
    (!isRelatedToTrip || tripId.trim()) &&
    (!requiresRefundDetails || (transactionId.trim() && paymentReferenceId.trim())) &&
    (!requiresAmount || amountDisputed.trim());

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

  if (isKycPending) {
    return (
      <div style={{ position: 'relative', height: '100%' }}>
        <div style={{
          backgroundColor: '#fffbeb', border: '1px solid #fef3c7', padding: '20px 32px',
          borderRadius: '16px', marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '20px',
          boxShadow: '0 10px 15px -3px rgba(251, 191, 36, 0.1), 0 4px 6px -2px rgba(251, 191, 36, 0.05)', 
          zIndex: 10, position: 'relative', animation: 'fadeIn 0.5s ease-out'
        }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: '#fef3c7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <AlertCircleIcon size={24} color="#d97706" />
          </div>
          <div style={{ flex: 1 }}>
            <h3 style={{ fontSize: '16px', fontWeight: '800', color: '#92400e', margin: '0 0 6px', letterSpacing: '-0.3px' }}>Action Required: Complete KYC Verification</h3>
            <p style={{ fontSize: '14px', color: '#b45309', margin: 0, lineHeight: '1.5', opacity: 0.9 }}>
              To unlock full platform features including load booking and payouts, please complete your mandatory identity verification. Your dashboard is currently in restricted view-only mode.
            </p>
          </div>
          <button onClick={() => navigate('/user/kyc')} style={{ padding: '12px 24px', backgroundColor: '#d97706', color: 'white', border: 'none', borderRadius: '10px', fontSize: '14px', fontWeight: '700', cursor: 'pointer', pointerEvents: 'auto', boxShadow: '0 4px 12px rgba(217, 119, 6, 0.25)', transition: 'transform 0.2s' }} onMouseOver={e=>e.currentTarget.style.transform='translateY(-1px)'} onMouseOut={e=>e.currentTarget.style.transform='translateY(0)'}>
            Verify Account
          </button>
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
            Raise a Support Request
          </h1>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
            Submit a support request, dispute, or refund claim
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
            
            {/* Context Auto-Fill */}
            <div style={{ display: 'flex', gap: '20px', backgroundColor: 'var(--bg-color)', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)' }}>Raised By (Name)</label>
                <input type="text" value={autoFilledName} disabled style={{ ...inputStyle, backgroundColor: 'transparent', border: 'none', padding: 0, fontWeight: '700', color: 'var(--text-main)', fontSize: '15px' }} />
              </div>
              <div style={{ width: '1px', backgroundColor: 'var(--border-medium)' }} />
              <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)' }}>Role</label>
                <input type="text" value={formattedRole} disabled style={{ ...inputStyle, backgroundColor: 'transparent', border: 'none', padding: 0, fontWeight: '600', color: 'var(--primary-blue)', fontSize: '14px' }} />
              </div>
            </div>

            <div style={{ fontSize: '11px', fontWeight: '700', color: 'var(--text-lighter)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Request Type</div>

            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '20px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>
                    Category <span style={{ color: 'var(--semantic-error-text)' }}>*</span>
                  </label>
                  <select
                    value={category}
                    onChange={(e) => { setCategory(e.target.value); setSubCategory(''); }}
                    style={{ 
                      ...inputStyle, 
                      cursor: 'pointer', 
                      appearance: 'none',
                      paddingRight: '40px',
                      backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'24\' height=\'24\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%2394a3b8\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpolyline points=\'6 9 12 15 18 9\'%3E%3C/polyline%3E%3C/svg%3E")',
                      backgroundRepeat: 'no-repeat',
                      backgroundPosition: 'right 12px center',
                      backgroundSize: '16px'
                    }}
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
                    style={{ 
                      ...inputStyle, 
                      cursor: !category ? 'not-allowed' : 'pointer', 
                      appearance: 'none',
                      paddingRight: '40px',
                      opacity: !category ? 0.6 : 1,
                      backgroundImage: 'url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' width=\'24\' height=\'24\' viewBox=\'0 0 24 24\' fill=\'none\' stroke=\'%2394a3b8\' stroke-width=\'2\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cpolyline points=\'6 9 12 15 18 9\'%3E%3C/polyline%3E%3C/svg%3E")',
                      backgroundRepeat: 'no-repeat',
                      backgroundPosition: 'right 12px center',
                      backgroundSize: '16px'
                    }}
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
                  style={{ margin: 0 }}
                />
                <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Is this related to any recent trip?</span>
              </label>

              {isRelatedToTrip && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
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

            {/* Reference Fields Wrapper */}
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '20px' }}>
              {requiresRefundDetails && (
                <>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-muted)' }}>
                      Invoice / Transaction Reference <span style={{ color: 'var(--semantic-error-text)' }}>*</span>
                    </label>
                    <input
                      type="text" value={transactionId} onChange={(e) => setTransactionId(e.target.value)}
                      placeholder="e.g. INV-94928"
                      style={inputStyle} onFocus={focusStyle} onBlur={blurStyle}
                    />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-muted)' }}>
                      Payment Reference ID <span style={{ color: 'var(--semantic-error-text)' }}>*</span>
                    </label>
                    <input
                      type="text" value={paymentReferenceId} onChange={(e) => setPaymentReferenceId(e.target.value)}
                      placeholder="e.g. REF-22910P"
                      style={inputStyle} onFocus={focusStyle} onBlur={blurStyle}
                    />
                  </div>
                </>
              )}
            </div>

            {requiresAmount && (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-muted)' }}>
                  Amount Disputed / Requested (₹) <span style={{ color: 'var(--semantic-error-text)' }}>*</span>
                </label>
                <input
                  type="number" value={amountDisputed} onChange={(e) => setAmountDisputed(e.target.value)}
                  placeholder="e.g. 5000"
                  style={{...inputStyle, width: '100%', maxWidth: '300px'}} onFocus={focusStyle} onBlur={blurStyle}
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

                  <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '12px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)' }}>Consignment ID</label>
                      <input type="text" value={consignmentId} onChange={(e) => setConsignmentId(e.target.value)} placeholder="CSG-..." style={inputStyle} onFocus={focusStyle} onBlur={blurStyle} />
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)' }}>Vehicle ID</label>
                      <input type="text" value={vehicleId} onChange={(e) => setVehicleId(e.target.value)} placeholder="KL-XX-..." style={inputStyle} onFocus={focusStyle} onBlur={blurStyle} />
                    </div>
                  </div>
                  
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)' }}>Driver ID</label>
                    <input type="text" value={driverId} onChange={(e) => setDriverId(e.target.value)} placeholder="DRV-..." style={inputStyle} onFocus={focusStyle} onBlur={blurStyle} />
                  </div>
                </div>
              )}
            </div>

            <div style={{ fontSize: '11px', fontWeight: '700', color: 'var(--text-lighter)', textTransform: 'uppercase', letterSpacing: '0.5px', marginTop: '8px' }}>Attachments</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              
              {attachments.length > 0 && (
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '8px' }}>
                  {attachments.map(a => (
                    <div key={a.id} style={{
                      display: 'flex', alignItems: 'center', gap: '8px',
                      padding: '8px 12px', borderRadius: '8px',
                      backgroundColor: 'var(--primary-light)', border: '1px solid var(--border-light)'
                    }}>
                      <FileText size={14} color='var(--primary-blue)' />
                      <span style={{ fontSize: '12px', fontWeight: '500', color: 'var(--text-main)' }}>{a.name}</span>
                      <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{a.size}</span>
                      <button type="button" onClick={() => removeAttachment(a.id)} style={{
                        background: 'white', borderRadius: '50%', border: 'none', cursor: 'pointer', color: 'var(--text-muted)',
                        display: 'flex', padding: '2px', marginLeft: '4px'
                      }}>
                        <X size={12} />
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <button
                type="button"
                onClick={mockAddAttachment}
                style={{
                  padding: '12px 16px', borderRadius: '10px',
                  border: 'none', backgroundColor: 'var(--primary-light)',
                  fontSize: '13px', fontWeight: '600', color: 'var(--primary-blue)', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                  transition: 'all 0.15s', width: '100%'
                }}
                onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'var(--border-light)'; }}
                onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'var(--primary-light)'; }}
              >
                <Paperclip size={16} />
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
                backgroundColor: isValid && !isSubmitting ? 'var(--primary-blue)' : 'var(--border-medium)',
                backgroundImage: isValid && !isSubmitting ? 'linear-gradient(to bottom, rgba(255,255,255,0.15), transparent)' : 'none',
                color: isValid && !isSubmitting ? 'white' : 'var(--text-lighter)',
                border: isValid && !isSubmitting ? '1px solid rgba(255,255,255,0.1)' : '1px solid transparent',
                fontSize: '15px', fontWeight: '600',
                cursor: isValid && !isSubmitting ? 'pointer' : 'not-allowed',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                width: '100%', transition: 'all 0.2s',
                boxShadow: isValid && !isSubmitting ? '0 4px 12px rgba(37, 99, 235, 0.2), inset 0 1px 0 rgba(255,255,255,0.1)' : 'none'
              }}
              onMouseOver={(e) => { 
                if (isValid && !isSubmitting) {
                  e.currentTarget.style.backgroundColor = 'var(--primary-hover)';
                  e.currentTarget.style.transform = 'translateY(-1px)';
                  e.currentTarget.style.boxShadow = '0 6px 16px rgba(37, 99, 235, 0.3), inset 0 1px 0 rgba(255,255,255,0.2)';
                }
              }}
              onMouseOut={(e) => { 
                if (isValid && !isSubmitting) {
                  e.currentTarget.style.backgroundColor = 'var(--primary-blue)';
                  e.currentTarget.style.transform = 'translateY(0)';
                  e.currentTarget.style.boxShadow = '0 4px 12px rgba(37, 99, 235, 0.2), inset 0 1px 0 rgba(255,255,255,0.1)';
                }
              }}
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

          <div style={{ fontSize: '11px', fontWeight: '700', color: 'var(--text-lighter)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>What Happens Next?</div>

          {/* What Happens Next? Timeline */}
          <div style={{
            backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)',
            boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
            padding: '24px 28px'
          }}>
            <h3 style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Clock size={16} />
              Process timeline
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {[
                { step: '1', title: 'Ticket submitted', desc: 'Assigned to a specialist', active: true },
                { step: '2', title: 'Verification', desc: 'We review your details & documents', active: false },
                { step: '3', title: 'Resolution', desc: 'Expected within 24–48 working hours', active: false },
              ].map((item, i, arr) => (
                <div key={i} style={{ display: 'flex', gap: '16px', position: 'relative' }}>
                  {i < arr.length - 1 && (
                    <div style={{
                      position: 'absolute', left: '11px', top: '24px', bottom: '-4px',
                      width: '2px', backgroundColor: 'var(--border-light)'
                    }} />
                  )}
                  <div style={{
                    width: '24px', height: '24px', borderRadius: '50%',
                    backgroundColor: item.active ? 'var(--primary-blue)' : 'var(--bg-color)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    border: item.active ? 'none' : '1px solid var(--border-medium)',
                    zIndex: 1
                  }}>
                    <span style={{ fontSize: '11px', fontWeight: '700', color: item.active ? 'white' : 'var(--text-muted)' }}>{item.step}</span>
                  </div>
                  <div style={{ paddingBottom: '20px' }}>
                    <p style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>{item.title}</p>
                    <p style={{ fontSize: '12px', color: 'var(--text-muted)', marginTop: '2px' }}>{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Submission Guidelines Checklist */}
          <div style={{
            backgroundColor: 'rgba(59, 130, 246, 0.05)', borderRadius: 'var(--card-radius)',
            boxShadow: 'var(--shadow-sm)', border: '1px solid rgba(59, 130, 246, 0.1)',
            padding: '24px 28px'
          }}>
            <h3 style={{ fontSize: '13px', fontWeight: '700', color: 'var(--primary-blue)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <CheckCircle size={16} />
              Submission checklist
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                'Mention the relevant Trip ID',
                'Upload clear, uncropped documents',
                'Avoid sensitive info (passwords, etc)',
                'Describe the exact issue sequence',
                'Mark urgent issues clearly'
              ].map((text, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <div style={{ marginTop: '3px' }}>
                    <div style={{ width: '4px', height: '8px', borderRight: '2px solid var(--semantic-success-text)', borderBottom: '2px solid var(--semantic-success-text)', transform: 'rotate(45deg)' }} />
                  </div>
                  <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Direct Support Contact */}
          <div style={{
            backgroundColor: 'var(--primary-light)', borderRadius: 'var(--card-radius)',
            padding: '20px 24px', display: 'flex', alignItems: 'flex-start', gap: '12px',
            border: '1px solid var(--primary-blue)'
          }}>
            <HelpCircle size={20} color="var(--primary-blue)" style={{ flexShrink: 0, marginTop: '2px' }} />
            <div>
              <p style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-main)', marginBottom: '4px' }}>Still have questions?</p>
              <p style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                Contact us directly at <span style={{ color: 'var(--primary-blue)', fontWeight: '600' }}>support@ziptruck.com</span> or call <span style={{ color: 'var(--primary-blue)', fontWeight: '600' }}>+91 12345 67890</span>.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RaiseTicketForm;
