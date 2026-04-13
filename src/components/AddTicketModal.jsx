import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, Search, ChevronDown, Check, Upload, AlertCircle } from 'lucide-react';

const TICKET_TYPES = [
  { id: 'general', label: 'General Inquiry', icon: '📞', desc: 'Questions, platform help, generic issues.' },
  { id: 'account', label: 'Account Support', icon: '👤', desc: 'Login issues, profile updates, unlocks.' },
  { id: 'dispute', label: 'Trip Dispute', icon: '⚠️', desc: 'Delays, damage, or theft on active trips.' },
  { id: 'billing', label: 'Billing/Payment', icon: '💳', desc: 'Refunds, invoice errors, top-up fails.' }
];

const PRIORITIES = ['Low', 'Medium', 'High', 'Urgent'];
const GROUPS = ['Support', 'Operations', 'Finance'];

// MOCK DATA for user search
const USERS = [
  { id: 'USR001', name: 'Al Futtaim Logistics', role: 'Company' },
  { id: 'USR002', name: 'Rahul Sharma', role: 'Driver' },
  { id: 'USR003', name: 'SafeWay Transports', role: 'Transporter' }
];

const AddTicketModal = ({ isOpen, onClose, onAddTicket }) => {
  const [step, setStep] = useState(1);
  const [userMode, setUserMode] = useState('existing'); // 'existing' or 'manual'
  const [formData, setFormData] = useState({
    type: 'general',
    userId: '',
    userName: '',
    companyName: '', // For manual entry
    role: 'Company',  // For manual entry
    subject: '',
    description: '',
    priority: 'Medium',
    assignedGroup: 'Support',
    relatedId: '' // trip or invoice ID
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (!isOpen) { // Reset on close
      setStep(1);
      setUserMode('existing');
      setFormData({ type: 'general', userId: '', userName: '', companyName: '', role: 'Company', subject: '', description: '', priority: 'Medium', assignedGroup: 'Support', relatedId: '' });
      setSearchQuery('');
      setErrors({});
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleNext = () => {
    const newErrors = {};
    if (step === 1) {
      if (userMode === 'existing' && !formData.userId) newErrors.userId = 'Please select a user.';
      if (userMode === 'manual' && !formData.userName.trim()) newErrors.userName = 'User name is required.';
    } else if (step === 2) {
      if (!formData.subject.trim()) newErrors.subject = 'Subject is required.';
      if (!formData.description.trim()) newErrors.description = 'Description is required.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors({});
    if (step < 2) setStep(step + 1);
    else submitTicket();
  };

  const submitTicket = () => {
    // Generate a new ticket object matching the structure in TicketListingPage
    const newTicket = {
      id: `MAN${Math.floor(Math.random() * 9000000) + 1000000}`,
      type: formData.type === 'dispute' ? 'Support Ticket' : (formData.type === 'billing' ? 'Refund Support' : 'Support Ticket'),
      typeKey: formData.type === 'dispute' ? 'Dispute' : (formData.type === 'billing' ? 'Payment Issue' : 'General Support'),
      status: 'Open',
      userName: formData.userName,
      companyName: formData.companyName,
      role: userMode === 'existing' ? USERS.find(u => u.id === formData.userId)?.role : formData.role,
      priority: formData.priority,
      assignedUser: 'Unassigned',
      assignedGroup: formData.assignedGroup,
      timeElapsed: 'Just now',
      tag: formData.type === 'dispute' ? 'critical' : 'normal',
      isManual: true, // Flag to identify manually created tickets
      subject: formData.subject,
      description: formData.description
    };
    
    onAddTicket && onAddTicket(newTicket);
    onClose();
  };

  const renderStepIcon = (num, active) => (
    <div style={{
      width: '28px', height: '28px', borderRadius: '50%',
      backgroundColor: active ? 'var(--primary-blue)' : (step > num ? 'var(--semantic-success-text)' : 'var(--border-medium)'),
      color: active || step > num ? 'white' : 'var(--text-muted)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontWeight: '600', fontSize: '14px', zIndex: 1
    }}>
      {step > num ? <Check size={16} /> : num}
    </div>
  );

  const modalContent = (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(15, 23, 42, 0.65)', backdropFilter: 'blur(12px)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 10000
    }}>
      <div style={{
        width: '100%', maxWidth: '600px', backgroundColor: 'var(--card-bg)',
        borderRadius: '20px', boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
        display: 'flex', flexDirection: 'column', overflow: 'hidden',
        border: '1px solid var(--border-medium)', position: 'relative' // relative for absolute close
      }}>
        {/* Header */}
        <div style={{ padding: '24px', borderBottom: '1px solid var(--border-medium)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'var(--bg-color)' }}>
          <div>
            <h2 style={{ fontSize: 'var(--heading-lg)', fontWeight: '700', color: 'var(--text-main)', marginBottom: '4px' }}>Create Support Ticket</h2>
            <p style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)' }}>Manually open a ticket on behalf of a user.</p>
          </div>
          <button onClick={onClose} style={{ padding: '8px', backgroundColor: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', borderRadius: '8px' }} onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--border-medium)'} onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>
            <X size={20} />
          </button>
        </div>

        {/* Stepper */}
        <div style={{ padding: '0 48px', marginTop: '24px', position: 'relative' }}>
          <div style={{ position: 'absolute', top: '14px', left: '76px', right: '76px', height: '2px', backgroundColor: 'var(--border-medium)', zIndex: 0 }}>
            <div style={{ height: '100%', width: step === 2 ? '100%' : '0%', backgroundColor: 'var(--semantic-success-text)', transition: 'width 0.3s' }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
              {renderStepIcon(1, step === 1)}
              <span style={{ fontSize: '12px', fontWeight: '600', color: step === 1 ? 'var(--text-main)' : 'var(--text-muted)' }}>User & Category</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
              {renderStepIcon(2, step === 2)}
              <span style={{ fontSize: '12px', fontWeight: '600', color: step === 2 ? 'var(--text-main)' : 'var(--text-muted)' }}>Details & Priority</span>
            </div>
          </div>
        </div>

        {/* Body */}
        <div style={{ padding: '24px', minHeight: '380px', overflowY: 'auto' }}>
          {step === 1 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              
              {/* Mode Toggle */}
              <div style={{ display: 'flex', backgroundColor: 'var(--bg-color)', padding: '4px', borderRadius: '10px', width: 'fit-content' }}>
                <button 
                  onClick={() => setUserMode('existing')}
                  style={{ 
                    padding: '8px 16px', borderRadius: '8px', border: 'none', 
                    fontSize: '12px', fontWeight: '600', cursor: 'pointer',
                    backgroundColor: userMode === 'existing' ? 'var(--card-bg)' : 'transparent',
                    color: userMode === 'existing' ? 'var(--primary-blue)' : 'var(--text-muted)',
                    boxShadow: userMode === 'existing' ? '0 2px 4px rgba(0,0,0,0.05)' : 'none',
                    transition: 'all 0.2s'
                  }}
                >
                  Existing User
                </button>
                <button 
                  onClick={() => setUserMode('manual')}
                  style={{ 
                    padding: '8px 16px', borderRadius: '8px', border: 'none', 
                    fontSize: '12px', fontWeight: '600', cursor: 'pointer',
                    backgroundColor: userMode === 'manual' ? 'var(--card-bg)' : 'transparent',
                    color: userMode === 'manual' ? 'var(--primary-blue)' : 'var(--text-muted)',
                    boxShadow: userMode === 'manual' ? '0 2px 4px rgba(0,0,0,0.05)' : 'none',
                    transition: 'all 0.2s'
                  }}
                >
                  New / Non-Registered
                </button>
              </div>

              {userMode === 'existing' ? (
                /* User Search */
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-main)' }}>Reporting User / Caller <span style={{ color: 'var(--accent-red-text)' }}>*</span></label>
                  <div style={{ position: 'relative' }}>
                    <Search size={16} color="var(--text-lighter)" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
                    <input
                      type="text" placeholder="Search by name, ID, or phone..."
                      value={formData.userName || searchQuery}
                      onChange={(e) => {
                        setSearchQuery(e.target.value);
                        setIsSearching(true);
                        setFormData({...formData, userId: '', userName: '', companyName: ''}); // clear selection on type
                      }}
                      onFocus={() => setIsSearching(true)}
                      style={{
                        width: '100%', padding: '10px 14px 10px 36px', borderRadius: '8px',
                        border: `1px solid ${errors.userId ? 'var(--accent-red-text)' : 'var(--border-medium)'}`, 
                        fontSize: 'var(--body-md)', outline: 'none',
                        backgroundColor: 'var(--bg-color)', color: 'var(--text-main)'
                      }}
                    />
                    {errors.userId && <span style={{ fontSize: '12px', color: 'var(--accent-red-text)', marginTop: '4px', display: 'flex', alignItems: 'center', gap: '4px' }}><AlertCircle size={12}/> {errors.userId}</span>}
                    
                    {isSearching && searchQuery.length > 0 && !formData.userId && (
                      <div style={{
                        position: 'absolute', top: 'calc(100% + 4px)', left: 0, right: 0,
                        backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', borderRadius: '8px',
                        boxShadow: 'var(--shadow-lg)', zIndex: 10, maxHeight: '200px', overflowY: 'auto'
                      }}>
                        {USERS.filter(u => u.name.toLowerCase().includes(searchQuery.toLowerCase())).map(u => (
                          <div key={u.id} 
                            onClick={() => {
                              setFormData({...formData, userId: u.id, userName: u.name, companyName: u.role === 'Company' ? u.name : ''});
                              setSearchQuery('');
                              setIsSearching(false);
                              setErrors({...errors, userId: null});
                            }}
                            style={{ padding: '12px', cursor: 'pointer', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                            onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-color)'} onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--card-bg)'}
                          >
                            <span style={{ fontSize: 'var(--body-md)', fontWeight: '500', color: 'var(--text-main)' }}>{u.name}</span>
                            <span style={{ fontSize: '12px', color: 'var(--text-muted)', backgroundColor: 'var(--border-light)', padding: '2px 8px', borderRadius: '10px' }}>{u.role}</span>
                          </div>
                        ))}
                        <div 
                          onClick={() => setUserMode('manual')}
                          style={{ padding: '12px', cursor: 'pointer', backgroundColor: 'var(--primary-light)', color: 'var(--primary-blue)', fontSize: '13px', textAlign: 'center', fontWeight: '600' }}
                        >
                          User not found? Add as New / Non-Registered
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                /* Manual Entry Form */
                <div style={{ padding: '16px', backgroundColor: 'var(--bg-color)', borderRadius: '12px', display: 'flex', flexDirection: 'column', gap: '16px', border: '1px dashed var(--border-medium)' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)' }}>Classification <span style={{ color: 'var(--accent-red-text)' }}>*</span></label>
                      <div style={{ position: 'relative' }}>
                        <select 
                          value={formData.role} 
                          onChange={e => setFormData({...formData, role: e.target.value, companyName: e.target.value === 'Others' ? '' : formData.companyName})} 
                          style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '13px', outline: 'none', appearance: 'none', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)' }}
                        >
                          {['Company', 'Transporter', 'Driver', 'Others'].map(r => <option key={r} value={r}>{r}</option>)}
                        </select>
                        <ChevronDown size={14} color="var(--text-lighter)" style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                      </div>
                    </div>
                    {formData.role !== 'Others' && (
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                        <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)' }}>Company Name</label>
                        <input 
                          type="text" placeholder="e.g. Amazon India" 
                          value={formData.companyName} onChange={e => setFormData({...formData, companyName: e.target.value})} 
                          style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '13px', outline: 'none', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)' }} 
                        />
                      </div>
                    )}
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)' }}>Full Name / Caller <span style={{ color: 'var(--accent-red-text)' }}>*</span></label>
                    <input 
                      type="text" placeholder="Enter user's name" 
                      value={formData.userName} onChange={e => {setFormData({...formData, userName: e.target.value}); setErrors({...errors, userName: null});}} 
                      style={{ width: '100%', padding: '8px 12px', borderRadius: '8px', border: `1px solid ${errors.userName ? 'var(--accent-red-text)' : 'var(--border-medium)'}`, fontSize: '13px', outline: 'none', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)' }} 
                    />
                    {errors.userName && <span style={{ fontSize: '11px', color: 'var(--accent-red-text)' }}>{errors.userName}</span>}
                  </div>
                </div>
              )}

              {/* Ticket Type Cards */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-main)' }}>Ticket Category <span style={{ color: 'var(--accent-red-text)' }}>*</span></label>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  {TICKET_TYPES.map(type => {
                    const isSelected = formData.type === type.id;
                    return (
                      <div key={type.id} 
                        onClick={() => setFormData({...formData, type: type.id})}
                        style={{
                          padding: '16px', borderRadius: '12px', border: `2px solid ${isSelected ? 'var(--primary-blue)' : 'var(--border-medium)'}`,
                          backgroundColor: isSelected ? 'var(--primary-light)' : 'var(--card-bg)', cursor: 'pointer', transition: 'all 0.2s'
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
                          <span style={{ fontSize: '20px' }}>{type.icon}</span>
                          <span style={{ fontSize: '14px', fontWeight: '600', color: isSelected ? 'var(--primary-blue)' : 'var(--text-main)' }}>{type.label}</span>
                        </div>
                        <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: 0 }}>{type.desc}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {/* Optional Related ID */}
              {(formData.type === 'dispute' || formData.type === 'billing') && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-main)' }}>Related ID (Trip / Invoice) <span style={{ color: 'var(--text-lighter)', fontWeight: '400' }}>(Optional)</span></label>
                  <input type="text" placeholder="e.g. TRP-98211" value={formData.relatedId} onChange={e => setFormData({...formData, relatedId: e.target.value})} style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: 'var(--body-md)', outline: 'none', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)' }} />
                </div>
              )}

              {/* Subject */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-main)' }}>Subject <span style={{ color: 'var(--accent-red-text)' }}>*</span></label>
                <input type="text" placeholder="Brief summary of the issue..." value={formData.subject} onChange={e => {setFormData({...formData, subject: e.target.value}); setErrors({...errors, subject: null});}} style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: `1px solid ${errors.subject ? 'var(--accent-red-text)' : 'var(--border-medium)'}`, fontSize: 'var(--body-md)', outline: 'none', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)' }} />
                {errors.subject && <span style={{ fontSize: '12px', color: 'var(--accent-red-text)' }}>{errors.subject}</span>}
              </div>

              {/* Grid for Priority & Group */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-main)' }}>Priority</label>
                  <div style={{ position: 'relative' }}>
                    <select value={formData.priority} onChange={e => setFormData({...formData, priority: e.target.value})} style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: 'var(--body-md)', outline: 'none', appearance: 'none', backgroundColor: 'var(--card-bg)' }}>
                      {PRIORITIES.map(p => <option key={p} value={p}>{p}</option>)}
                    </select>
                    <ChevronDown size={16} color="var(--text-lighter)" style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-main)' }}>Assign To Group</label>
                  <div style={{ position: 'relative' }}>
                    <select value={formData.assignedGroup} onChange={e => setFormData({...formData, assignedGroup: e.target.value})} style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: 'var(--body-md)', outline: 'none', appearance: 'none', backgroundColor: 'var(--card-bg)' }}>
                      {GROUPS.map(g => <option key={g} value={g}>{g}</option>)}
                    </select>
                    <ChevronDown size={16} color="var(--text-lighter)" style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
                  </div>
                </div>
              </div>

              {/* Description */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-main)' }}>Detailed Description <span style={{ color: 'var(--accent-red-text)' }}>*</span></label>
                <textarea rows={4} placeholder="Include all relevant details, what the user said, etc." value={formData.description} onChange={e => {setFormData({...formData, description: e.target.value}); setErrors({...errors, description: null});}} style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: `1px solid ${errors.description ? 'var(--accent-red-text)' : 'var(--border-medium)'}`, fontSize: 'var(--body-md)', outline: 'none', resize: 'none', fontFamily: 'inherit', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)' }} />
                {errors.description && <span style={{ fontSize: '12px', color: 'var(--accent-red-text)' }}>{errors.description}</span>}
              </div>

            </div>
          )}
        </div>

        {/* Footer */}
        <div style={{ padding: '20px 24px', borderTop: '1px solid var(--border-medium)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'var(--bg-color)' }}>
          {step === 2 ? (
            <button onClick={() => setStep(1)} style={{ padding: '10px 20px', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', border: '1px solid var(--border-medium)', borderRadius: '8px', fontWeight: '600', fontSize: 'var(--body-md)', cursor: 'pointer' }}>
              Back
            </button>
          ) : <div />}
          <div style={{ display: 'flex', gap: '12px' }}>
            <button onClick={onClose} style={{ padding: '10px 20px', backgroundColor: 'transparent', color: 'var(--text-muted)', border: 'none', borderRadius: '8px', fontWeight: '600', fontSize: 'var(--body-md)', cursor: 'pointer' }}>
              Cancel
            </button>
            <button onClick={handleNext} style={{ padding: '10px 24px', backgroundColor: 'var(--primary-blue)', color: 'white', border: 'none', borderRadius: '8px', fontWeight: '600', fontSize: 'var(--body-md)', cursor: 'pointer', boxShadow: '0 2px 8px rgba(37,99,235,0.25)' }}>
              {step === 1 ? 'Next Step' : 'Create Ticket'}
            </button>
          </div>
        </div>

      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

export default AddTicketModal;
