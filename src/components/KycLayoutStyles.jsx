import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, ChevronDown, CheckCircle2, CloudUpload, ArrowLeft, ImageIcon, Shield, Clock, Loader2, Eye, FileText, X, Trash2 } from 'lucide-react';
import infinityLogo from '../assets/logo-icon.png';
import DatePicker from './DatePicker';

// --- Shared Components for KYC ---

export const KycHeaderBadge = ({ stepNumber }) => (
  <div style={{
    width: '40px', height: '40px', borderRadius: '50%',
    backgroundColor: '#ffffff', border: '1px solid #e5e7eb',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: '18px', fontWeight: '600', color: '#111827',
    boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
  }}>
    {stepNumber}
  </div>
);

export const KycInputField = ({ label, required, children, optional }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1, minWidth: 0 }}>
    <label style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', letterSpacing: '0.2px' }}>
      {label} {required && <span style={{ color: 'var(--accent-red-text)' }}>*</span>}
      {optional && <span style={{ color: 'var(--text-lighter)', fontWeight: '400', fontStyle: 'italic', marginLeft: '4px' }}>(optional)</span>}
    </label>
    {children}
  </div>
);

export const KycTextInput = ({ value, onChange, placeholder, type = 'text', disabled = false, style }) => (
  <input
    type={type}
    value={value}
    onChange={onChange}
    placeholder={placeholder}
    disabled={disabled}
    style={{
      width: '100%', padding: '14px 18px', borderRadius: '10px',
      border: '1px solid var(--border-medium)', fontSize: '15px', color: disabled ? 'var(--text-muted)' : 'var(--text-main)',
      backgroundColor: disabled ? 'var(--disabled-bg)' : 'var(--input-bg)', outline: 'none', transition: 'all 0.2s',
      ...style
    }}
    onFocus={e => !disabled && (e.target.style.borderColor = 'var(--primary-blue)', e.target.style.boxShadow = '0 0 0 4px rgba(59, 130, 246, 0.1)')}
    onBlur={e => !disabled && (e.target.style.borderColor = 'var(--border-medium)', e.target.style.boxShadow = 'none')}
  />
);

export const KycTextArea = ({ value, onChange, placeholder, disabled = false, style }) => (
  <textarea
    value={value}
    onChange={onChange}
    placeholder={placeholder}
    disabled={disabled}
    style={{
      width: '100%', padding: '14px 18px', borderRadius: '10px',
      border: '1px solid var(--border-medium)', fontSize: '15px', color: disabled ? 'var(--text-muted)' : 'var(--text-main)',
      backgroundColor: disabled ? 'var(--disabled-bg)' : 'var(--input-bg)', outline: 'none', transition: 'all 0.2s',
      resize: 'none', minHeight: '80px', fontFamily: 'inherit',
      ...style
    }}
    onFocus={e => !disabled && (e.target.style.borderColor = 'var(--primary-blue)', e.target.style.boxShadow = '0 0 0 4px rgba(59, 130, 246, 0.1)')}
    onBlur={e => !disabled && (e.target.style.borderColor = 'var(--border-medium)', e.target.style.boxShadow = 'none')}
  />
);

export const KycSelectInput = ({ value, onChange, options, disabled = false }) => (
  <div style={{ position: 'relative', width: '100%' }}>
    <select
      value={value}
      onChange={onChange}
      disabled={disabled}
      style={{
        width: '100%', padding: '14px 18px', borderRadius: '10px',
        border: '1px solid var(--border-medium)', fontSize: '15px', color: value ? 'var(--text-main)' : 'var(--text-lighter)',
        backgroundColor: disabled ? 'var(--disabled-bg)' : 'var(--input-bg)', outline: 'none', transition: 'all 0.2s',
        appearance: 'none'
      }}
      onFocus={e => !disabled && (e.target.style.borderColor = 'var(--primary-blue)', e.target.style.boxShadow = '0 0 0 4px rgba(59, 130, 246, 0.1)')}
      onBlur={e => !disabled && (e.target.style.borderColor = 'var(--border-medium)', e.target.style.boxShadow = 'none')}
    >
      <option value="" disabled hidden>Select City</option>
      {options.map(opt => <option key={opt} value={opt} style={{ color: 'var(--text-main)', backgroundColor: 'var(--card-bg)' }}>{opt}</option>)}
    </select>
    <ChevronDown size={18} color="var(--text-lighter)" style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
  </div>
);

export const PrimaryButton = ({ onClick, children }) => (
  <button
    onClick={onClick}
    style={{
      padding: '10px 24px', backgroundColor: '#3b82f6', color: '#ffffff',
      borderRadius: '8px', border: 'none', fontSize: '14px', fontWeight: '500',
      cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
      minWidth: '120px', transition: 'background-color 0.2s'
    }}
    onMouseOver={e => e.currentTarget.style.backgroundColor = '#2563eb'}
    onMouseOut={e => e.currentTarget.style.backgroundColor = '#3b82f6'}
  >
    {children}
  </button>
);

export const SecondaryButton = ({ onClick, children }) => (
  <button
    onClick={onClick}
    style={{
      padding: '10px 24px', backgroundColor: 'var(--card-bg)', color: 'var(--primary-blue)',
      borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '14px', fontWeight: '500',
      cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
      minWidth: '100px', transition: 'all 0.2s'
    }}
    onMouseOver={e => { e.currentTarget.style.backgroundColor = 'var(--primary-light)'; e.currentTarget.style.borderColor = 'var(--primary-blue)'; }}
    onMouseOut={e => { e.currentTarget.style.backgroundColor = 'var(--card-bg)'; e.currentTarget.style.borderColor = 'var(--border-medium)'; }}
  >
    {children}
  </button>
);

export const KycOtpInput = ({ mfaCode, handleMfaChange, handleMfaKeyDown, mfaInputsRef, countdown, setCountdown, viewState }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', marginBottom: '40px' }}>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px', position: 'relative' }}>
      
      {/* First Block */}
      <div style={{ display: 'flex', border: '1px solid #e5e7eb', borderRadius: '16px', overflow: 'hidden', backgroundColor: '#ffffff', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
        {[0, 1, 2].map((i) => (
          <input
            key={`mfa1-${i}`}
            ref={(el) => (mfaInputsRef.current[i] = el)}
            type="text" maxLength={1} value={mfaCode[i] || ''}
            onChange={(e) => handleMfaChange(i, e.target.value)}
            onKeyDown={(e) => handleMfaKeyDown(i, e)}
            style={{
              width: '56px', height: '64px', textAlign: 'center', fontSize: '24px', fontWeight: '600', color: '#111827',
              border: 'none', borderRight: i < 2 ? '1px solid #f3f4f6' : 'none', outline: 'none', transition: 'all 0.2s', backgroundColor: 'transparent'
            }}
            onFocus={(e) => { e.currentTarget.parentElement.style.borderColor = '#3b82f6'; e.currentTarget.parentElement.style.boxShadow = '0 0 0 4px rgba(59, 130, 246, 0.1)'; }}
            onBlur={(e) => { e.currentTarget.parentElement.style.borderColor = '#e5e7eb'; e.currentTarget.parentElement.style.boxShadow = '0 1px 2px rgba(0,0,0,0.05)'; }}
          />
        ))}
      </div>

      {/* Separator Dot */}
      <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#cbd5e1' }} />

      {/* Second Block */}
      <div style={{ display: 'flex', border: '1px solid #e5e7eb', borderRadius: '16px', overflow: 'hidden', backgroundColor: '#ffffff', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
        {[3, 4, 5].map((i) => (
          <input
            key={`mfa2-${i}`}
            ref={(el) => (mfaInputsRef.current[i] = el)}
            type="text" maxLength={1} value={mfaCode[i] || ''}
            onChange={(e) => handleMfaChange(i, e.target.value)}
            onKeyDown={(e) => handleMfaKeyDown(i, e)}
            style={{
              width: '56px', height: '64px', textAlign: 'center', fontSize: '24px', fontWeight: '600', color: '#111827',
              border: 'none', borderRight: i < 5 ? '1px solid #f3f4f6' : 'none', outline: 'none', transition: 'all 0.2s', backgroundColor: 'transparent'
            }}
            onFocus={(e) => { e.currentTarget.parentElement.style.borderColor = '#3b82f6'; e.currentTarget.parentElement.style.boxShadow = '0 0 0 4px rgba(59, 130, 246, 0.1)'; }}
            onBlur={(e) => { e.currentTarget.parentElement.style.borderColor = '#e5e7eb'; e.currentTarget.parentElement.style.boxShadow = '0 1px 2px rgba(0,0,0,0.05)'; }}
          />
        ))}
      </div>

      {/* Unified Dynamic Action Container (Centered below inputs) */}
      <div style={{ position: 'absolute', bottom: '-56px', left: '0', width: '100%', display: 'flex', justifyContent: 'center', pointerEvents: 'none' }}>
        {viewState === 'mfa_success' && (
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', padding: '8px 20px', borderRadius: '30px', color: '#16a34a', fontSize: '13px', fontWeight: '600', animation: 'fadeIn 0.3s ease-out', pointerEvents: 'auto', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
            <CheckCircle2 size={16} /> Code verified successfully
          </div>
        )}
        
        {viewState === 'signing_in' && (
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: '8px', backgroundColor: '#eff6ff', border: '1px solid #bfdbfe', padding: '8px 20px', borderRadius: '30px', color: '#2563eb', fontSize: '13px', fontWeight: '600', animation: 'fadeIn 0.3s ease-out', pointerEvents: 'auto', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' }}>
            <Loader2 size={16} className="animate-spin" /> Verifying OTP...
          </div>
        )}

        {viewState !== 'mfa_success' && viewState !== 'signing_in' && (
          <div style={{ pointerEvents: 'auto', animation: 'fadeIn 0.3s ease-out' }}>
            {countdown > 0 ? (
              <div style={{ 
                display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#4b5563', 
                padding: '8px 20px', border: '1px solid #e5e7eb', borderRadius: '30px', 
                backgroundColor: '#ffffff', fontWeight: '600', boxShadow: '0 2px 4px rgba(0,0,0,0.02)' 
              }}>
                <Clock size={15} color="#9ca3af" />
                <span>Resend in {countdown}s</span>
              </div>
            ) : (
              <button 
                type="button"
                onClick={() => setCountdown && setCountdown(30)}
                style={{ 
                  display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: '#ffffff', 
                  padding: '8px 20px', border: 'none', borderRadius: '30px', 
                  backgroundColor: '#111827', cursor: 'pointer', transition: 'all 0.2s', 
                  fontWeight: '600', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' 
                }}
                onMouseOver={e=>e.currentTarget.style.backgroundColor='#000'}
                onMouseOut={e=>e.currentTarget.style.backgroundColor='#111827'}
              >
                Resend Code
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  </div>
);

export const KycEmailVerificationStep = ({ kycData, setKycData, handleNext }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', maxWidth: '400px', margin: '0 auto', animation: 'fadeIn 0.3s ease-out' }}>
    <div style={{ textAlign: 'center', marginBottom: '32px' }}>
      <h2 style={{ fontSize: '28px', fontWeight: '600', color: '#111827', margin: '0 0 8px', letterSpacing: '-0.5px' }}>Email Verification</h2>
      <p style={{ fontSize: '14px', color: '#6b7280', margin: 0 }}>We need to verify your email first.</p>
    </div>
    <div style={{ width: '100%', textAlign: 'left', marginBottom: '24px' }}>
      <label style={{ fontSize: '12px', fontWeight: '600', color: '#334155', marginBottom: '6px', display: 'block' }}>Email address</label>
      <input 
        type="text" required placeholder="you@company.com" value={kycData.email || ''}
        onChange={e => setKycData({...kycData, email: e.target.value})}
        style={{ width: '100%', padding: '12px 16px', borderRadius: '12px', border: '1px solid #e2e8f0', fontSize: '14px', color: '#111827', outline: 'none', backgroundColor: '#ffffff', transition: 'all 0.2s', boxSizing: 'border-box' }}
        onFocus={(e) => { e.currentTarget.style.borderColor = '#2563eb'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(37, 99, 235, 0.1)'; }}
        onBlur={(e) => { e.currentTarget.style.borderColor = '#e2e8f0'; e.currentTarget.style.boxShadow = 'none'; }}
      />
    </div>
    <button 
      onClick={handleNext}
      style={{ width: '100%', padding: '14px', backgroundColor: '#2563eb', color: 'white', border: 'none', borderRadius: '12px', fontSize: '14px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s' }}
      onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#1d4ed8'}
      onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#2563eb'}
    >
      Continue
    </button>
  </div>
);

export const KycMfaVerificationStep = ({ mfaCode, handleMfaChange, handleMfaKeyDown, mfaInputsRef, countdown, setCountdown, viewState }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', maxWidth: '440px', margin: '0 auto', animation: 'fadeIn 0.3s ease-out' }}>
    <div style={{ textAlign: 'center', marginBottom: '40px' }}>
      <h2 style={{ fontSize: '28px', fontWeight: '600', color: '#111827', margin: '0 0 8px', letterSpacing: '-0.5px' }}>Two-Factor Authentication</h2>
      <p style={{ fontSize: '14px', color: '#6b7280', margin: 0 }}>Enter the 6-digit sent to your Email Document</p>
    </div>
    <KycOtpInput mfaCode={mfaCode} handleMfaChange={handleMfaChange} handleMfaKeyDown={handleMfaKeyDown} mfaInputsRef={mfaInputsRef} countdown={countdown} setCountdown={setCountdown} viewState={viewState} />
  </div>
);
export const KycReviewSubmitStep = ({ onFinalSubmit }) => {
    const [showModal, setShowModal] = React.useState(false);
    const [agreed, setAgreed] = React.useState(false);
    
    const readinessItems = [
        "Basic company information provided",
        "Registered office address verified",
        "Business legal details and compliance met",
        "Required documents uploaded successfully"
    ];

    return (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', animation: 'fadeIn 0.3s ease-out', textAlign: 'left' }}>
      
      {/* Top Banner */}
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: '16px', backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '16px', padding: '20px 24px' }}>
          <div style={{ width: '40px', height: '40px', backgroundColor: '#dcfce7', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Shield size={20} color="#16a34a" />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <h3 style={{ fontSize: '16px', fontWeight: '600', color: '#166534', margin: 0 }}>Ready for Submission</h3>
              <p style={{ fontSize: '14px', color: '#15803d', margin: 0, lineHeight: '1.5' }}>Your application is 100% complete. Please review the summary document below before final submission to ensure all details are accurate.</p>
          </div>
      </div>

      {/* Checklist */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', padding: '8px 8px 0' }}>
          <h4 style={{ fontSize: '12px', fontWeight: '700', color: '#9ca3af', margin: '0 0 4px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Application Checklist</h4>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              {readinessItems.map((item, idx) => (
                 <div key={idx} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                     <CheckCircle2 size={18} color="#10b981" />
                     <span style={{ fontSize: '14px', color: '#4b5563', fontWeight: '500' }}>{item}</span>
                 </div>
              ))}
          </div>
      </div>

      {/* The Preview Box */}
      <div style={{
          backgroundColor: '#f9fafb', borderRadius: '16px', padding: '24px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          border: '1px solid #e5e7eb', marginTop: '12px'
      }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{
                  width: '48px', height: '48px', backgroundColor: '#eff6ff',
                  borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid #dbeafe'
              }}>
                  <div style={{ position: 'relative' }}>
                    <FileText size={24} color="#2563eb" />
                    <div style={{ position: 'absolute', bottom: -4, right: -4, backgroundColor: 'white', borderRadius: '50%', padding: '2px' }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                    </div>
                  </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <h3 style={{ fontSize: '15px', fontWeight: '600', color: '#111827', margin: 0 }}>Application Summary Document</h3>
                  <p style={{ fontSize: '13px', color: '#6b7280', margin: 0 }}>Preview your finalized KYC details</p>
              </div>
          </div>
          <SecondaryButton onClick={() => setShowModal(true)}>
              Preview <Eye size={16} style={{ marginLeft: '8px' }} />
          </SecondaryButton>
      </div>
      
      {showModal && (
         <div style={{ position: 'fixed', inset: 0, zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(17,24,39,0.4)', padding: '24px' }}>
             <div style={{ width: '100%', maxWidth: '800px', backgroundColor: 'var(--card-bg)', borderRadius: '16px', display: 'flex', flexDirection: 'column', overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)', animation: 'fadeIn 0.2s ease-out', border: '1px solid var(--border-medium)' }}>
                 <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px 32px', borderBottom: '1px solid var(--border-medium)' }}>
                     <h2 style={{ fontSize: '18px', fontWeight: 'bold', margin: 0, color: 'var(--text-main)' }}>Preview Signup</h2>
                     <button onClick={() => setShowModal(false)} style={{ border: '1px solid var(--border-medium)', background: 'var(--card-bg)', cursor: 'pointer', borderRadius: '6px', padding: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><X size={16} color="var(--text-muted)" /></button>
                 </div>
                 <div style={{ padding: '32px', backgroundColor: 'var(--card-bg)' }}>
                     <div style={{ height: '400px', backgroundColor: 'var(--input-bg)', borderRadius: '12px', border: '1px solid var(--border-medium)', marginBottom: '24px' }} />
                     <label style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', cursor: 'pointer' }}>
                         <input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} style={{ width: '18px', height: '18px', marginTop: '4px' }} />
                         <span style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: '1.6' }}>
                             I agree to the <strong style={{ color: 'var(--text-main)' }}>Terms of Service</strong> and <strong style={{ color: 'var(--text-main)' }}>Privacy Policy</strong> of Kerala Logistics. I declare that the business details are accurate and belong to my organization.
                         </span>
                     </label>
                 </div>
                 <div style={{ padding: '24px 32px', backgroundColor: 'var(--card-bg)', display: 'flex', justifyContent: 'flex-end', gap: '12px', borderTop: '1px solid var(--border-medium)' }}>
                     <SecondaryButton onClick={() => setShowModal(false)}>Back</SecondaryButton>
                     <button 
                         onClick={() => { setShowModal(false); onFinalSubmit(); }}
                         disabled={!agreed}
                         style={{ padding: '10px 24px', backgroundColor: agreed ? 'var(--primary-blue)' : 'var(--disabled-bg)', color: agreed ? 'white' : 'var(--text-muted)', borderRadius: '8px', fontWeight: '500', cursor: agreed ? 'pointer' : 'not-allowed', border: 'none' }}
                     >
                         Submit
                     </button>
                 </div>
             </div>
         </div>
      )}
  </div>
);
};

export const KycCompletionStep = ({ method, message, onComplete }) => {
    const navigate = useNavigate();
    const isPending = method !== 'digilocker' && !message;
    
    return (
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', minHeight: '400px', textAlign: 'center', animation: 'fadeIn 0.4s ease-out' }}>
            <div style={{ position: 'relative', marginBottom: '32px' }}>
                <div style={{ width: '120px', height: '100px', backgroundColor: '#dbeafe', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                   <span style={{ fontSize: '48px' }}>🚚</span>
                </div>
                {isPending ? (
                   <div style={{ position: 'absolute', right: '-12px', bottom: '-12px', backgroundColor: '#fff', borderRadius: '50%', padding: '4px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                       <Clock size={32} color="#3b82f6" fill="#bfdbfe" />
                   </div>
                ) : (
                   <div style={{ position: 'absolute', right: '-12px', bottom: '-12px', backgroundColor: '#fff', borderRadius: '50%', padding: '4px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
                       <CheckCircle2 size={32} color="#10b981" fill="#d1fae5" />
                   </div>
                )}
            </div>
            {message ? (
                <p style={{ fontSize: '18px', color: '#4b5563', maxWidth: '400px', margin: '0 0 32px', lineHeight: '1.5' }}>
                    {message}
                </p>
            ) : isPending ? (
                <p style={{ fontSize: '18px', color: '#4b5563', maxWidth: '400px', margin: '0 0 32px', lineHeight: '1.5' }}>
                    Your account status is <strong style={{ color: '#111827' }}>Pending</strong> until Admin verifies your documents.
                </p>
            ) : (
                <p style={{ fontSize: '18px', color: '#4b5563', maxWidth: '400px', margin: '0 0 32px', lineHeight: '1.5' }}>
                    Your account has been securely <strong style={{ color: '#111827' }}>Verified</strong> through Digilocker.
                </p>
            )}
            <PrimaryButton onClick={() => onComplete ? onComplete() : navigate('/user/dashboard')}>Go to Dashboard</PrimaryButton>
        </div>
    );
};

export const DocumentDropzone = ({ fieldId, label, acceptedText, state, onUpload, onDelete, flex }) => {
   const isIdle = state.status === 'idle';
   const isUploading = state.status === 'uploading';
   const isUploaded = state.status === 'uploaded';
   
   return (
      <div 
         onClick={() => { if (isIdle) onUpload(fieldId); }}
         style={{
            flex: flex || 'none', height: '80px', borderRadius: '12px',
            backgroundColor: 'var(--input-bg)',
            border: '1px solid var(--border-medium)',
            display: 'flex', alignItems: 'center', cursor: isIdle ? 'pointer' : 'default',
            position: 'relative', overflow: 'hidden',
            padding: '0 20px', transition: 'border-color 0.2s', ...((isIdle) && { '&:hover': { borderColor: 'var(--primary-blue)' } })
         }}
      >
          {isUploading && (
             <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${state.progress}%`, backgroundColor: 'var(--disabled-bg)', zIndex: 0, transition: 'width 0.3s ease' }} />
          )}
          
          <div style={{ position: 'relative', zIndex: 1, width: '100%', display: 'flex', alignItems: 'center', justifyContent: isIdle ? 'center' : 'space-between' }}>
              {isIdle && (
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)', fontWeight: '500', fontSize: '13px' }}>
                         <Upload size={14} /> {label}
                      </div>
                      <span style={{ fontSize: '10px', color: 'var(--text-lighter)' }}>{acceptedText}</span>
                  </div>
              )}
              {!isIdle && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', width: '100%' }}>
                      <div style={{ width: '40px', height: '40px', backgroundColor: 'var(--primary-light)', borderRadius: '8px', border: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                         <FileText size={20} color="var(--primary-blue)" />
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
                          <span style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-main)' }}>{state.name}</span>
                          <span style={{ fontSize: '11px', color: 'var(--text-lighter)', marginTop: '2px' }}>{state.size} {isUploading && <span style={{ color: 'var(--text-muted)' }}>- Uploading File...</span>}</span>
                      </div>
                      {isUploading && (
                          <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-muted)' }}>{state.progress}%</span>
                      )}
                      {isUploaded && (
                          <button onClick={(e) => { e.stopPropagation(); onDelete(fieldId); }} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}>
                              <Trash2 size={16} color="var(--accent-red-text)" />
                          </button>
                      )}
                  </div>
              )}
          </div>
      </div>
   );
};

export const KycDocumentUploadStep = ({ handleNext, handleCancel }) => {
  const [docs, setDocs] = React.useState({
      gstin: { status: 'idle' },
      panFront: { status: 'idle' },
      panBack: { status: 'idle' },
      tin: { status: 'idle' },
      cin: { status: 'idle' }
  });

  const handleUpload = (fieldId) => {
      let fileName = `${fieldId.toUpperCase()}.pdf`;
      if (fieldId === 'panFront') fileName = 'PAN_front.pdf';
      if (fieldId === 'panBack') fileName = 'PAN_back.pdf';

      setDocs(prev => ({ ...prev, [fieldId]: { status: 'uploading', progress: 0, name: fileName, size: '356 KB' } }));
      
      let progress = 0;
      const interval = setInterval(() => {
          progress += 20;
          setDocs(prev => ({ ...prev, [fieldId]: { ...prev[fieldId], progress: Math.min(progress, 100) } }));
          if (progress >= 100) {
              clearInterval(interval);
              setDocs(prev => ({ ...prev, [fieldId]: { ...prev[fieldId], status: 'uploaded' } }));
          }
      }, 300);
  };

  const handleDelete = (fieldId) => {
      setDocs(prev => ({ ...prev, [fieldId]: { status: 'idle' } }));
  };

  const isSubmitEnabled = docs.gstin.status === 'uploaded' && docs.panFront.status === 'uploaded' && docs.panBack.status === 'uploaded';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', animation: 'fadeIn 0.3s ease-out' }}>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
             <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                 <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                     <label style={{ fontSize: '11px', fontWeight: '600', color: '#6b7280' }}>GSTIN <span style={{ color: '#ef4444' }}>*</span></label>
                     <DocumentDropzone fieldId="gstin" acceptedText="PDF, JPG and PNG" state={docs.gstin} onUpload={handleUpload} onDelete={handleDelete} label="Upload GSTIN" />
                 </div>
                 
                 <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                     <label style={{ fontSize: '11px', fontWeight: '600', color: '#6b7280' }}>TIN <span style={{ color: '#9ca3af', fontStyle: 'italic', fontWeight: '400' }}>(optional)</span></label>
                     <DocumentDropzone fieldId="tin" acceptedText="PDF, JPG and PNG" state={docs.tin} onUpload={handleUpload} onDelete={handleDelete} label="Upload TIN" />
                 </div>
                 
                 <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                     <label style={{ fontSize: '11px', fontWeight: '600', color: '#6b7280' }}>CIN <span style={{ color: '#9ca3af', fontStyle: 'italic', fontWeight: '400' }}>(optional)</span></label>
                     <DocumentDropzone fieldId="cin" acceptedText="PDF, JPG and PNG" state={docs.cin} onUpload={handleUpload} onDelete={handleDelete} label="Upload CIN" />
                 </div>
             </div>

             <div style={{ display: 'flex', flexDirection: 'column' }}>
                 <div style={{ backgroundColor: '#f8fafc', padding: '20px', borderRadius: '16px', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                     <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '4px' }}>
                         <label style={{ fontSize: '12px', fontWeight: '600', color: '#1e293b' }}>PAN Documents <span style={{ color: '#ef4444' }}>*</span></label>
                         <span style={{ fontSize: '10px', color: '#64748b', fontWeight: '500', backgroundColor: '#e2e8f0', padding: '4px 8px', borderRadius: '12px' }}>Required</span>
                     </div>
                     <DocumentDropzone fieldId="panFront" acceptedText="PDF, JPG and PNG" state={docs.panFront} onUpload={handleUpload} onDelete={handleDelete} label="Upload PAN Front" />
                     <DocumentDropzone fieldId="panBack" acceptedText="PDF, JPG and PNG" state={docs.panBack} onUpload={handleUpload} onDelete={handleDelete} label="Upload PAN Back" />
                 </div>
             </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '16px' }}>
            <SecondaryButton onClick={handleCancel}>Back</SecondaryButton>
            <PrimaryButton onClick={handleNext} disabled={!isSubmitEnabled}>Submit Documents</PrimaryButton>
          </div>
    </div>
  );
};



// ── TRANSPORTER VEHICLE STEPS ──────────────────────────────────────

export const VehicleProfileStep = ({ vehicleData, setVehicleData, vehicleDocs, handleVehicleDocUpload, handleVehicleDocDelete, onCreateProfile, onBack }) => {
  const [isFetching, setIsFetching] = React.useState(false);

  const handleRcBlur = () => {
    if (vehicleData.rcNumber && vehicleData.rcNumber.length >= 8 && !vehicleData.modelMakeYear) {
      setIsFetching(true);
      setTimeout(() => {
        setVehicleData(prev => ({
          ...prev,
          modelMakeYear: 'Tata Ultra T.6 (2025)',
          rcValidUntil: '01/01/2027',
          payload: '6,950',
        }));
        setIsFetching(false);
      }, 1200);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', animation: 'fadeIn 0.3s ease-out' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' }}>
        <KycInputField label="RC Number" required>
          <KycTextInput value={vehicleData.rcNumber || ''} placeholder="Enter RC" onChange={e => setVehicleData({...vehicleData, rcNumber: e.target.value})} onBlur={handleRcBlur} />
        </KycInputField>
        <KycInputField label="RC Valid Until" required>
          <KycTextInput value={vehicleData.rcValidUntil || ''} placeholder="DD/MM/YYYY" onChange={e => setVehicleData({...vehicleData, rcValidUntil: e.target.value})} />
        </KycInputField>
        <KycInputField label="Model/Make">
          <KycTextInput value={vehicleData.modelMakeYear || ''} placeholder={isFetching ? 'Fetching...' : 'Auto-filled'} disabled style={{ backgroundColor: 'var(--disabled-bg)', color: 'var(--text-muted)' }} />
        </KycInputField>
        <KycInputField label="Payload (Kg)" required>
          <KycTextInput value={vehicleData.payload || ''} placeholder="Weight" onChange={e => setVehicleData({...vehicleData, payload: e.target.value})} />
        </KycInputField>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
        <label style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)' }}>Registration Certificate (RC) *</label>
        <div style={{ display: 'flex', gap: '16px' }}>
          <DocumentDropzone fieldId="rcFront" label="RC Front" acceptedText="PDF, JPG" state={vehicleDocs.rcFront} onUpload={handleVehicleDocUpload} onDelete={handleVehicleDocDelete} flex={1} />
          <DocumentDropzone fieldId="rcBack" label="RC Back" acceptedText="PDF, JPG" state={vehicleDocs.rcBack} onUpload={handleVehicleDocUpload} onDelete={handleVehicleDocDelete} flex={1} />
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '16px' }}>
        <SecondaryButton onClick={onBack}>Cancel</SecondaryButton>
        <PrimaryButton onClick={onCreateProfile}>Continue to Details</PrimaryButton>
      </div>
    </div>
  );
};

export const VehicleDetailsStep = ({ vehicleDetails, setVehicleDetails, onNext, onBack }) => {
  const fields = [
    { id: 'insurance', label: 'Insurance', numPlaceholder: 'Insurance #', numKey: 'insuranceNumber', dateKey: 'insuranceValid' },
    { id: 'fitness', label: 'Fitness', numPlaceholder: 'Fitness #', numKey: 'fitnessNumber', dateKey: 'fitnessValid' },
    { id: 'permit', label: 'Permit', numPlaceholder: 'Permit #', numKey: 'permitNumber', dateKey: 'permitValid' },
    { id: 'puc', label: 'PUC', numPlaceholder: 'PUC #', numKey: 'pucNumber', dateKey: 'pucValid' },
    { id: 'gps', label: 'GPS', numPlaceholder: 'GPS #', numKey: 'gpsNumber', dateKey: 'gpsValid' },
    { id: 'tax', label: 'Tax', numPlaceholder: 'Tax #', numKey: 'taxNumber', dateKey: 'taxValid' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', animation: 'fadeIn 0.3s ease-out' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' }}>
        {fields.map(f => (
          <div key={f.id} style={{ backgroundColor: 'var(--input-bg)', padding: '16px', borderRadius: '16px', border: '1px solid var(--border-medium)' }}>
            <label style={{ fontSize: '11px', fontWeight: '700', color: 'var(--text-muted)', marginBottom: '10px', display: 'block' }}>{f.label} *</label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <KycTextInput value={vehicleDetails[f.numKey] || ''} placeholder={f.numPlaceholder} onChange={e => setVehicleDetails({...vehicleDetails, [f.numKey]: e.target.value})} style={{ padding: '10px 14px', fontSize: '13px' }} />
              <DatePicker value={vehicleDetails[f.dateKey] || ''} placeholder="Valid Until" onChange={val => setVehicleDetails({...vehicleDetails, [f.dateKey]: val})} triggerStyle={{ padding: '10px 14px', height: '42px', fontSize: '13px' }} />
            </div>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '16px', marginTop: '12px' }}>
        <SecondaryButton onClick={onBack}>Back</SecondaryButton>
        <PrimaryButton onClick={onNext}>Continue to Documents</PrimaryButton>
      </div>
    </div>
  );
};

export const VehicleDocUploadStep = ({ 
  vehicleDocFiles, handleVehicleFileUpload, handleVehicleFileDelete,
  onNext, onBack 
}) => {
  const docFields = [
    { id: 'vInsurance', label: 'Insurance', uploadLabel: 'Insurance' },
    { id: 'vFitness', label: 'Fitness', uploadLabel: 'Fitness' },
    { id: 'vPermit', label: 'Permit', uploadLabel: 'Permit' },
    { id: 'vPuc', label: 'PUC', uploadLabel: 'PUC' },
    { id: 'vGps', label: 'GPS Certificate', uploadLabel: 'GPS' },
    { id: 'vTax', label: 'Tax', uploadLabel: 'Tax' },
  ];



  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', animation: 'fadeIn 0.3s ease-out' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
        {docFields.map(f => (
          <div key={f.id}>
            <label style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '8px', display: 'block' }}>{f.label} *</label>
            <DocumentDropzone fieldId={f.id} acceptedText="PDF, JPG" state={vehicleDocFiles[f.id]} onUpload={handleVehicleFileUpload} onDelete={handleVehicleFileDelete} label={f.uploadLabel} />
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '16px', marginTop: '12px' }}>
        <SecondaryButton onClick={onBack}>Back</SecondaryButton>
        <PrimaryButton onClick={onNext}>Continue to Images</PrimaryButton>
      </div>
    </div>
  );
};

export const VehiclePictureUploadStep = ({ vehicleImages, handleVehicleImageUpload, handleVehicleImageDelete, onNext, onBack }) => {
  const imageFields = [
    { id: 'front', label: 'Front Side' },
    { id: 'back', label: 'Back Side' },
    { id: 'left', label: 'Left Side' },
    { id: 'right', label: 'Right Side' },
    { id: 'floor', label: 'Loading Floor' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', animation: 'fadeIn 0.3s ease-out' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '16px' }}>
        {imageFields.map(f => (
          <div key={f.id}>
            <label style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '8px', display: 'block' }}>{f.label} *</label>
            <DocumentDropzone fieldId={f.id} acceptedText="Images only" state={vehicleImages[f.id]} onUpload={handleVehicleImageUpload} onDelete={handleVehicleImageDelete} label={f.label} />
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '16px', marginTop: '12px' }}>
        <SecondaryButton onClick={onBack}>Back</SecondaryButton>
        <PrimaryButton onClick={onNext}>Submit Vehicle</PrimaryButton>
      </div>
    </div>
  );
};



// --- LAYOUT STYLE 5 — Glassmorphism with Sidebar Nav ---

// --- LAYOUT STYLE 5 — Glassmorphism with Sidebar Nav ---
export const OnboardingLayout = ({ 
  step, setStep, handleNext, kycData, setKycData, 
  mfaCode, setMfaCode, handleMfaChange, handleMfaKeyDown, mfaInputsRef, countdown, setCountdown, viewState, startDigilockerVerification, uploadMode, setUploadMode, verificationMethod, handleUploadSubmit, onFinalSubmit,
  role, reviewStep, completionStep, onComplete
}) => {
  const isTransporter = role === 'transporter';
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'linear-gradient(160deg, #0f172a 0%, #1e293b 40%, #334155 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif' }}>
       <div style={{ position: 'absolute', top: '10%', left: '15%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(59,130,246,0.15) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />
       <div style={{ width: '100%', maxWidth: '960px', display: 'flex', gap: '24px' }}>
          
          {/* Left Nav */}
          <div style={{ flex: '0 0 260px', display: 'flex', flexDirection: 'column', gap: '16px', backgroundColor: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '20px', padding: '28px 24px', backdropFilter: 'blur(12px)' }}>
             <button onClick={() => window.history.back()} style={{ width: '40px', height: '40px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.1)', backgroundColor: 'transparent', color: 'white', cursor: 'pointer', marginBottom: '8px' }}><ArrowLeft size={18} /></button>
             <div>
                <h2 style={{ fontSize: '22px', fontWeight: 'bold', color: 'white', margin: '0 0 4px' }}>Verify Account</h2>
                <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)', margin: 0 }}>Complete all steps.</p>
             </div>
             <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', mt: '16px' }}>
                <div style={{ padding: '12px', borderRadius: '12px', backgroundColor: step <= 1 ? 'rgba(59,130,246,0.1)' : 'transparent', border: step <= 1 ? '1px solid rgba(59,130,246,0.3)' : '1px solid transparent', color: 'white' }}>1. Email</div>
                <div style={{ padding: '12px', borderRadius: '12px', backgroundColor: step === 2 ? 'rgba(59,130,246,0.1)' : 'transparent', border: step === 2 ? '1px solid rgba(59,130,246,0.3)' : '1px solid transparent', color: 'white' }}>2. Details</div>
                <div style={{ padding: '12px', borderRadius: '12px', backgroundColor: step === 3 ? 'rgba(59,130,246,0.1)' : 'transparent', border: step === 3 ? '1px solid rgba(59,130,246,0.3)' : '1px solid transparent', color: 'white' }}>3. Address</div>
                <div style={{ padding: '12px', borderRadius: '12px', backgroundColor: step === 4 ? 'rgba(59,130,246,0.1)' : 'transparent', border: step === 4 ? '1px solid rgba(59,130,246,0.3)' : '1px solid transparent', color: 'white' }}>4. Legal</div>
                <div style={{ padding: '12px', borderRadius: '12px', backgroundColor: step === 5 ? 'rgba(59,130,246,0.1)' : 'transparent', border: step === 5 ? '1px solid rgba(59,130,246,0.3)' : '1px solid transparent', color: 'white' }}>5. Documents</div>
             </div>
          </div>

          {/* Right Form */}
          <div style={{ flex: 1, backgroundColor: '#ffffff', borderRadius: '20px', padding: '48px 52px', boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)', height: '600px', display: 'flex', flexDirection: 'column' }}>
             {(step > 1 && step < (completionStep || 7)) && (
               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px', flexShrink: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                     <KycHeaderBadge stepNumber={(() => {
                        if (step <= 5) return step - 1;
                        if (isTransporter) return step - 1;
                        return step - 1;
                      })()} />
                     <div style={{ textAlign: 'left' }}>
                        <h2 style={{ fontSize: '24px', fontWeight: 'bold', margin: '0 0 4px', color: '#111827' }}>
                           {step === 2 && 'Business Details'}
                           {step === 3 && 'Business Address'}
                           {step === 4 && 'Legal & Compliance'}
                           {step === 5 && (uploadMode ? 'Upload Documents' : 'Document Verification')}
                           {step === 6 && 'Review & Submit'}
                        </h2>
                        <p style={{ fontSize: '13px', color: '#6b7280', margin: 0 }}>
                           {step === 2 && 'Enter your Basic company information'}
                           {step === 3 && 'Enter your registered office address'}
                           {step === 4 && 'Enter your Business Legal Details'}
                           {step === 5 && (uploadMode ? 'Manually upload your business certificates.' : 'Choose a method to verify your business documents.')}
                           {step === 6 && 'Please review your application details before final submission.'}
                        </p>
                     </div>
                  </div>
                  {/* Top Right Logo Icon */}
                  <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <span style={{ color: 'white', fontWeight: 'bold', fontSize: '18px' }}>&#8734;</span> 
                  </div>
               </div>
             )}
             
             <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>
               <div style={{ margin: 'auto 0', width: '100%' }}>
                 {step === 0 && <KycEmailVerificationStep kycData={kycData} setKycData={setKycData} handleNext={handleNext} />}
             {step === 1 && <KycMfaVerificationStep mfaCode={mfaCode} handleMfaChange={handleMfaChange} handleMfaKeyDown={handleMfaKeyDown} mfaInputsRef={mfaInputsRef} countdown={countdown} setCountdown={setCountdown} viewState={viewState} />}
             {step === 2 && (
               <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', animation: 'fadeIn 0.3s ease-out' }}>
                  <div style={{ display: 'flex', gap: '24px' }}>
                     {/* Logo Section */}
                     <div style={{ flex: '0 0 140px', display: 'flex', flexDirection: 'column', gap: '8px', textAlign: 'left' }}>
                        <label style={{ fontSize: '11px', fontWeight: '600', color: '#6b7280' }}>Logo <span style={{ color: '#9ca3af', fontWeight: '400', fontStyle: 'italic' }}>(optional)</span></label>
                        <div style={{ width: '100%', height: '140px', borderRadius: '12px', border: '2px dashed #e5e7eb', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f9fafb', color: '#9ca3af', gap: '12px', cursor: 'pointer' }}>
                          <ImageIcon size={24} color="#d1d5db" />
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: '500', color: '#6b7280' }}><Upload size={14} /> Upload</div>
                        </div>
                     </div>
                     {/* Right Fields */}
                     <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '20px', textAlign: 'left', minWidth: 0 }}>
                        <KycInputField label="Legal Business Name" required><KycTextInput value={kycData.name} onChange={e=>setKycData({...kycData, name: e.target.value})} placeholder="e.g. ATX Holdings" /></KycInputField>
                        <KycInputField label="Contact Person Name" required><KycTextInput value={kycData.contactName} onChange={e=>setKycData({...kycData, contactName: e.target.value})} placeholder="e.g. John Doe" /></KycInputField>
                     </div>
                  </div>
                  <div style={{ textAlign: 'left' }}>
                    <KycInputField label="Business Activity" required>
                      <KycTextArea value={kycData.businessActivity} onChange={e=>setKycData({...kycData, businessActivity: e.target.value})} placeholder="Enter business activity" style={{ minHeight: '100px' }} />
                    </KycInputField>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '16px' }}>
                    <SecondaryButton onClick={() => setStep(1)}>Back</SecondaryButton>
                    <PrimaryButton onClick={handleNext}>Next</PrimaryButton>
                  </div>
               </div>
             )}
             {step === 3 && (
               <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', animation: 'fadeIn 0.3s ease-out', textAlign: 'left' }}>
                  <KycInputField label="Address" required>
                    <KycTextArea value={kycData.address || ''} onChange={e => setKycData({...kycData, address: e.target.value})} placeholder="Enter Address" style={{ minHeight: '120px' }} />
                  </KycInputField>
                  <div style={{ display: 'flex', gap: '16px' }}>
                    <div style={{ flex: 1, minWidth: 0 }}><KycInputField label="Pincode" required><KycTextInput value={kycData.pincode || ''} onChange={e => setKycData({...kycData, pincode: e.target.value})} placeholder="Enter Pincode" /></KycInputField></div>
                    <div style={{ flex: 1.5, minWidth: 0 }}><KycInputField label="City" required><KycSelectInput value={kycData.city || ''} onChange={e => setKycData({...kycData, city: e.target.value})} options={['Kochi', 'Mumbai']} /></KycInputField></div>
                    <div style={{ flex: 1.5, minWidth: 0 }}><KycInputField label="State" required><KycTextInput value={kycData.state || ''} onChange={e => setKycData({...kycData, state: e.target.value})} placeholder="Enter State" disabled /></KycInputField></div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '16px' }}>
                    <SecondaryButton onClick={() => setStep(2)}>Back</SecondaryButton>
                    <PrimaryButton onClick={handleNext}>Next</PrimaryButton>
                  </div>
                </div>
              )}
             {step === 4 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', animation: 'fadeIn 0.3s ease-out', textAlign: 'left' }}>
                  <div style={{ display: 'flex', gap: '20px' }}>
                    <KycInputField label="GSTIN" required><KycTextInput value={kycData.gstin} onChange={e=>setKycData({...kycData, gstin: e.target.value})} placeholder="Enter GSTIN number" /></KycInputField>
                    <KycInputField label="PAN" required><KycTextInput value={kycData.pan} onChange={e=>setKycData({...kycData, pan: e.target.value})} placeholder="Enter PAN number" /></KycInputField>
                  </div>
                  <div style={{ display: 'flex', gap: '20px' }}>
                    <KycInputField label="TIN" optional><KycTextInput value={kycData.tin} onChange={e=>setKycData({...kycData, tin: e.target.value})} placeholder="Enter TIN number" /></KycInputField>
                    <KycInputField label="CIN" optional><KycTextInput value={kycData.cin} onChange={e=>setKycData({...kycData, cin: e.target.value})} placeholder="Enter CIN number" /></KycInputField>
                  </div>
                  <div style={{ display: 'flex', gap: '20px' }}>
                    <KycInputField label="Number of Employees" required><KycTextInput value={kycData.employees} onChange={e=>setKycData({...kycData, employees: e.target.value})} placeholder="Enter a number" /></KycInputField>
                    <KycInputField label="Number of years in Business" required><KycTextInput value={kycData.yearsInBiz} onChange={e=>setKycData({...kycData, yearsInBiz: e.target.value})} placeholder="Enter a number" /></KycInputField>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '16px' }}>
                    <SecondaryButton onClick={() => setStep(3)}>Back</SecondaryButton>
                    <PrimaryButton onClick={handleNext}>Next</PrimaryButton>
                  </div>
                </div>
              )}
             {step === 5 && !uploadMode && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '48px', animation: 'fadeIn 0.3s ease-out' }}>
                   <div style={{ display: 'flex', gap: '24px' }}>
                      {/* Option 1: Digilocker */}
                      <div style={{ flex: 1, backgroundColor: '#f9fafb', borderRadius: '16px', padding: '52px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', border: '1px solid #f3f4f6' }}>
                        <div style={{ width: '64px', height: '64px', backgroundColor: '#6366f1', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}><CloudUpload color="white" size={32} /></div>
                        <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#111827', margin: '0 0 12px' }}>Verify via Digilocker</h3>
                        <p style={{ fontSize: '12px', color: '#6b7280', margin: '0 0 32px' }}>Instant approval. No document upload required.</p>
                        <SecondaryButton onClick={startDigilockerVerification}><Upload size={14} style={{ marginRight: '8px' }} /> Connect Digilocker</SecondaryButton>
                      </div>
                      {/* Option 2: Upload Documents */}
                      <div style={{ flex: 1, backgroundColor: '#f9fafb', borderRadius: '16px', padding: '52px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', border: '1px solid #f3f4f6' }}>
                        <div style={{ width: '64px', height: '64px', backgroundColor: '#fcd34d', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px' }}><Upload color="#92400e" size={32} /></div>
                        <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#111827', margin: '0 0 12px' }}>Upload Documents</h3>
                        <p style={{ fontSize: '12px', color: '#6b7280', margin: '0 0 32px' }}>Manually upload your certificates.</p>
                        <SecondaryButton onClick={() => setUploadMode(true)}><Upload size={14} style={{ marginRight: '8px' }} /> Upload Files</SecondaryButton>
                      </div>
                   </div>

                </div>
              )}
              {step === 5 && uploadMode && (
                 <KycDocumentUploadStep handleNext={handleUploadSubmit} handleCancel={() => setUploadMode(false)} />
              )}
              {step === 6 && <KycReviewSubmitStep onFinalSubmit={onFinalSubmit} />}
              {step === 7 && <KycCompletionStep method={verificationMethod} onComplete={onComplete} />}
               </div>
             </div>
          </div>
       </div>
    </div>
  );
};
