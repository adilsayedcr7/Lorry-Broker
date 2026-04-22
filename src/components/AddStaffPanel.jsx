import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { X, UserPlus, Server, Lock, ArrowRight, ShieldCheck, Mail, Key } from 'lucide-react';

const AddStaffPanel = ({ isOpen, onClose, availableRoles, onSubmit }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    roleId: '',
    authMethod: 'email',
    tempPassword: ''
  });

  if (!isOpen) return null;

  const selectedRole = availableRoles.find(r => r.id === formData.roleId);

  const handleNext = () => setStep(step + 1);
  const handleBack = () => setStep(step - 1);
  
  const handleComplete = () => {
    onSubmit(formData);
    // Reset state for next open
    setStep(1);
    setFormData({ firstName: '', lastName: '', email: '', phone: '', roleId: '', authMethod: 'email', tempPassword: '' });
  };

  const portalContent = (
    <>
      {/* Backdrop */}
      <div 
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(15, 23, 42, 0.65)', zIndex: 10000,
          backdropFilter: 'blur(12px)', 
          animation: 'modalFadeIn 0.25s ease-out',
          display: 'flex',
          justifyContent: 'flex-end'
        }}
        onClick={onClose}
      >
        {/* Slide-over Panel */}
        <div 
          style={{
            width: '480px', height: '100%',
            backgroundColor: 'var(--card-bg)', 
            boxShadow: '-10px 0 40px rgba(0, 0, 0, 0.2)',
            display: 'flex', flexDirection: 'column',
            animation: 'slideInRight 0.4s cubic-bezier(0.16, 1, 0.3, 1)',
            borderLeft: '1px solid var(--border-medium)',
            position: 'relative',
            zIndex: 100000
          }}
          onClick={e => e.stopPropagation()}
        >
          {/* Header */}
          <div style={{ padding: '24px', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <h2 style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 4px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <UserPlus size={20} color="var(--primary-blue)" />
                Onboard Staff Member
              </h2>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0 }}>Step {step} of 3: {step === 1 ? 'Identity' : step === 2 ? 'Security Access' : 'Authentication'}</p>
            </div>
            <button onClick={onClose} style={{ backgroundColor: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-lighter)', padding: '4px' }}>
              <X size={20} />
            </button>
          </div>

          {/* Scrolling Body */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
            
            {step === 1 && (
              <div style={{ animation: 'fadeIn 0.2s', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <h3 style={{ fontSize: '15px', fontWeight: '600', color: 'var(--text-main)', margin: 0 }}>Employee Profile</h3>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)' }}>First Name</label>
                    <input type="text" placeholder="John" value={formData.firstName} onChange={e => setFormData({...formData, firstName: e.target.value})} style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--border-medium)', outline: 'none', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', fontSize: '14px' }} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)' }}>Last Name</label>
                    <input type="text" placeholder="Doe" value={formData.lastName} onChange={e => setFormData({...formData, lastName: e.target.value})} style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--border-medium)', outline: 'none', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', fontSize: '14px' }} />
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)' }}>Corporate Email / Login ID</label>
                  <div style={{ position: 'relative' }}>
                    <Mail size={16} color="var(--text-lighter)" style={{ position: 'absolute', top: '14px', left: '14px' }} />
                    <input type="email" placeholder="john.doe@company.com" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} style={{ padding: '12px 12px 12px 40px', borderRadius: '8px', border: '1px solid var(--border-medium)', outline: 'none', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', fontSize: '14px', width: '100%', boxSizing: 'border-box' }} />
                  </div>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)' }}>Phone Number (Optional)</label>
                  <input type="tel" placeholder="+1 (555) 000-0000" value={formData.phone} onChange={e => setFormData({...formData, phone: e.target.value})} style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--border-medium)', outline: 'none', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', fontSize: '14px' }} />
                </div>
              </div>
            )}

            {step === 2 && (
              <div style={{ animation: 'fadeIn 0.2s', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                   <h3 style={{ fontSize: '15px', fontWeight: '600', color: 'var(--text-main)', margin: 0 }}>Assign Security Role</h3>
                </div>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  {availableRoles.map(role => (
                    <div 
                      key={role.id}
                      onClick={() => setFormData({...formData, roleId: role.id})}
                      style={{ 
                        padding: '16px', borderRadius: '10px', cursor: 'pointer', transition: 'all 0.2s',
                        border: formData.roleId === role.id ? '2px solid var(--primary-blue)' : '1px solid var(--border-medium)',
                        backgroundColor: formData.roleId === role.id ? 'var(--primary-light)' : 'var(--bg-color)',
                        display: 'flex', flexDirection: 'column', gap: '8px'
                      }}
                    >
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <span style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-main)' }}>{role.role}</span>
                        <div style={{ width: '18px', height: '18px', borderRadius: '50%', border: formData.roleId === role.id ? '5px solid var(--primary-blue)' : '2px solid var(--border-medium)', boxSizing: 'border-box' }} />
                      </div>
                      <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0 }}>{role.description}</p>
                    </div>
                  ))}
                </div>

                {selectedRole && (
                  <div style={{ marginTop: '8px', padding: '16px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-light)', borderRadius: '10px' }}>
                    <h4 style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', margin: '0 0 12px 0', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <ShieldCheck size={14} color="var(--primary-blue)" /> Access Vectors preview
                    </h4>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                      {selectedRole.permissions.map((p, idx) => (
                        <span key={idx} style={{ fontSize: '11px', fontWeight: '500', color: 'var(--text-main)', backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', padding: '4px 8px', borderRadius: '4px' }}>
                          {p}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {step === 3 && (
              <div style={{ animation: 'fadeIn 0.2s', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <h3 style={{ fontSize: '15px', fontWeight: '600', color: 'var(--text-main)', margin: 0 }}>Method of Authentication</h3>
                
                <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                  <div 
                    onClick={() => setFormData({...formData, authMethod: 'email'})}
                    style={{ 
                      padding: '16px', borderRadius: '10px', cursor: 'pointer', transition: 'all 0.2s', display: 'flex', gap: '16px', alignItems: 'center',
                      border: formData.authMethod === 'email' ? '2px solid var(--primary-blue)' : '1px solid var(--border-medium)',
                      backgroundColor: formData.authMethod === 'email' ? 'var(--primary-light)' : 'var(--bg-color)',
                    }}
                  >
                    <div style={{ width: '40px', height: '40px', borderRadius: '8px', backgroundColor: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                       <Mail size={20} color="var(--primary-blue)" />
                    </div>
                    <div style={{ flex: 1 }}>
                       <h4 style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 4px 0' }}>Send Email Link</h4>
                       <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: 0 }}>User sets up their own password and 2FA via secure inbox link.</p>
                    </div>
                    <div style={{ width: '18px', height: '18px', borderRadius: '50%', border: formData.authMethod === 'email' ? '5px solid var(--primary-blue)' : '2px solid var(--border-medium)', boxSizing: 'border-box' }} />
                  </div>

                  <div 
                    onClick={() => setFormData({...formData, authMethod: 'manual'})}
                    style={{ 
                      padding: '16px', borderRadius: '10px', cursor: 'pointer', transition: 'all 0.2s', display: 'flex', gap: '16px', alignItems: 'center',
                      border: formData.authMethod === 'manual' ? '2px solid var(--primary-blue)' : '1px solid var(--border-medium)',
                      backgroundColor: formData.authMethod === 'manual' ? 'var(--primary-light)' : 'var(--bg-color)',
                    }}
                  >
                    <div style={{ width: '40px', height: '40px', borderRadius: '8px', backgroundColor: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                       <Key size={20} color="var(--text-main)" />
                    </div>
                    <div style={{ flex: 1 }}>
                       <h4 style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 4px 0' }}>Set Key Manually</h4>
                       <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: 0 }}>Provide a highly trusted temporary password valid for 24h.</p>
                    </div>
                    <div style={{ width: '18px', height: '18px', borderRadius: '50%', border: formData.authMethod === 'manual' ? '5px solid var(--primary-blue)' : '2px solid var(--border-medium)', boxSizing: 'border-box' }} />
                  </div>
                </div>

                {formData.authMethod === 'manual' && (
                   <div style={{ animation: 'fadeIn 0.2s', display: 'flex', flexDirection: 'column', gap: '6px', marginTop: '8px', padding: '16px', backgroundColor: 'var(--bg-color)', borderRadius: '8px', border: '1px solid var(--border-medium)' }}>
                     <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)' }}>Temporary Admin Password</label>
                     <input type="text" placeholder="Generate strong string..." value={formData.tempPassword} onChange={e => setFormData({...formData, tempPassword: e.target.value})} style={{ padding: '12px', borderRadius: '8px', border: '1px solid var(--border-medium)', outline: 'none', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', fontSize: '14px' }} />
                   </div>
                )}
              </div>
            )}

          </div>

          {/* Footer Actions */}
          <div style={{ padding: '24px', borderTop: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', backgroundColor: 'var(--bg-color)' }}>
             {step > 1 ? (
               <button onClick={handleBack} style={{ padding: '12px 20px', borderRadius: '8px', backgroundColor: 'transparent', border: '1px solid var(--border-medium)', color: 'var(--text-main)', fontWeight: '600', cursor: 'pointer' }}>Back</button>
             ) : <div />}
             
             {step < 3 ? (
               <button 
                 onClick={handleNext} 
                 disabled={step === 1 ? !formData.firstName || !formData.email : !formData.roleId}
                 style={{ 
                   padding: '12px 24px', borderRadius: '8px', border: 'none', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px',
                   backgroundColor: (step === 1 ? (!formData.firstName || !formData.email) : !formData.roleId) ? 'var(--border-medium)' : 'var(--primary-blue)',
                   color: (step === 1 ? (!formData.firstName || !formData.email) : !formData.roleId) ? 'var(--text-muted)' : 'white'
                 }}
               >
                 Next Phase <ArrowRight size={16} />
               </button>
             ) : (
               <button 
                 onClick={handleComplete} 
                 disabled={formData.authMethod === 'manual' && !formData.tempPassword}
                 style={{ 
                   padding: '12px 24px', borderRadius: '8px', border: 'none', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px',
                   backgroundColor: (formData.authMethod === 'manual' && !formData.tempPassword) ? 'var(--border-medium)' : 'var(--semantic-success-text)',
                   color: (formData.authMethod === 'manual' && !formData.tempPassword) ? 'var(--text-muted)' : 'white'
                 }}
               >
                 Deploy Profile <ShieldCheck size={16} />
               </button>
             )}
          </div>
        </div>
      </div>
    </>
  );

  return createPortal(portalContent, document.body);
};

export default AddStaffPanel;
