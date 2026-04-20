import React from 'react';
import { Upload, ChevronDown, CheckCircle2, CloudUpload, ArrowLeft, ImageIcon, Shield, Clock, Loader2, Eye, FileText, X, Trash2 } from 'lucide-react';
import infinityLogo from '../assets/logo-icon.png';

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
  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
    <label style={{ fontSize: '11px', fontWeight: '600', color: '#3b82f6', letterSpacing: '0.2px' }}>
      {label} {required && <span style={{ color: '#ef4444' }}>*</span>}
      {optional && <span style={{ color: '#9ca3af', fontWeight: '400', fontStyle: 'italic', marginLeft: '4px' }}>(optional)</span>}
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
      width: '100%', padding: '12px 16px', borderRadius: '8px',
      border: '1px solid #e5e7eb', fontSize: '14px', color: disabled ? '#6b7280' : '#111827',
      backgroundColor: disabled ? '#f9fafb' : '#ffffff', outline: 'none', transition: 'border-color 0.2s',
      ...style
    }}
    onFocus={e => !disabled && (e.target.style.borderColor = '#3b82f6')}
    onBlur={e => !disabled && (e.target.style.borderColor = '#e5e7eb')}
  />
);

export const KycSelectInput = ({ value, onChange, options, disabled = false }) => (
  <div style={{ position: 'relative', width: '100%' }}>
    <select
      value={value}
      onChange={onChange}
      disabled={disabled}
      style={{
        width: '100%', padding: '12px 16px', borderRadius: '8px',
        border: '1px solid #e5e7eb', fontSize: '14px', color: value ? '#111827' : '#9ca3af',
        backgroundColor: disabled ? '#f9fafb' : '#ffffff', outline: 'none', transition: 'border-color 0.2s',
        appearance: 'none'
      }}
      onFocus={e => !disabled && (e.target.style.borderColor = '#3b82f6')}
      onBlur={e => !disabled && (e.target.style.borderColor = '#e5e7eb')}
    >
      <option value="" disabled hidden>Select City</option>
      {options.map(opt => <option key={opt} value={opt} style={{ color: '#111827' }}>{opt}</option>)}
    </select>
    <ChevronDown size={16} color="#9ca3af" style={{ position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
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
      padding: '10px 24px', backgroundColor: '#ffffff', color: '#3b82f6',
      borderRadius: '8px', border: '1px solid #bfdbfe', fontSize: '14px', fontWeight: '500',
      cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center',
      minWidth: '100px', transition: 'all 0.2s'
    }}
    onMouseOver={e => { e.currentTarget.style.backgroundColor = '#eff6ff'; e.currentTarget.style.borderColor = '#93c5fd'; }}
    onMouseOut={e => { e.currentTarget.style.backgroundColor = '#ffffff'; e.currentTarget.style.borderColor = '#bfdbfe'; }}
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
    return (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', animation: 'fadeIn 0.3s ease-out' }}>
      <div style={{
          backgroundColor: '#f9fafb', borderRadius: '16px', padding: '24px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          border: '1px solid #f3f4f6'
      }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <div style={{
                  width: '48px', height: '48px', backgroundColor: '#e0f2fe',
                  borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                  <div style={{ position: 'relative' }}>
                    <FileText size={24} color="#0284c7" />
                    <div style={{ position: 'absolute', bottom: -4, right: -4, backgroundColor: 'white', borderRadius: '50%', padding: '2px' }}>
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ef4444" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                    </div>
                  </div>
              </div>
              <h3 style={{ fontSize: '15px', fontWeight: '600', color: '#111827', margin: 0 }}>View Full Application Summary</h3>
          </div>
          <SecondaryButton onClick={() => setShowModal(true)}>
              Preview <Eye size={16} style={{ marginLeft: '8px' }} />
          </SecondaryButton>
      </div>
      
      {showModal && (
         <div style={{ position: 'fixed', inset: 0, zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(17,24,39,0.4)', padding: '24px' }}>
             <div style={{ width: '100%', maxWidth: '800px', backgroundColor: 'white', borderRadius: '16px', display: 'flex', flexDirection: 'column', overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)', animation: 'fadeIn 0.2s ease-out' }}>
                 <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px 32px', borderBottom: '1px solid #e5e7eb' }}>
                     <h2 style={{ fontSize: '18px', fontWeight: 'bold', margin: 0, color: '#111827' }}>Preview Signup</h2>
                     <button onClick={() => setShowModal(false)} style={{ border: '1px solid #e5e7eb', background: 'white', cursor: 'pointer', borderRadius: '6px', padding: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><X size={16} color="#6b7280" /></button>
                 </div>
                 <div style={{ padding: '32px', backgroundColor: '#ffffff' }}>
                     <div style={{ height: '400px', backgroundColor: '#f3f4f6', borderRadius: '12px', border: '1px solid #e5e7eb', marginBottom: '24px' }} />
                     <label style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', cursor: 'pointer' }}>
                         <input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} style={{ width: '18px', height: '18px', marginTop: '4px' }} />
                         <span style={{ fontSize: '13px', color: '#6b7280', lineHeight: '1.6' }}>
                             I agree to the <strong style={{ color: '#374151' }}>Terms of Service</strong> and <strong style={{ color: '#374151' }}>Privacy Policy</strong> of Kerala Logistics. I declare that the business details are accurate and belong to my organization.
                         </span>
                     </label>
                 </div>
                 <div style={{ padding: '24px 32px', backgroundColor: '#ffffff', display: 'flex', justifyContent: 'flex-end', gap: '12px', borderTop: '1px solid #e5e7eb' }}>
                     <SecondaryButton onClick={() => setShowModal(false)}>Back</SecondaryButton>
                     <button 
                         onClick={() => { setShowModal(false); onFinalSubmit(); }}
                         disabled={!agreed}
                         style={{ padding: '10px 24px', backgroundColor: agreed ? '#3b82f6' : '#9ca3af', color: 'white', borderRadius: '8px', fontWeight: '500', cursor: agreed ? 'pointer' : 'not-allowed', border: 'none' }}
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

export const KycCompletionStep = ({ method }) => {
    const isPending = method === 'upload';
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
            {isPending ? (
                <p style={{ fontSize: '18px', color: '#4b5563', maxWidth: '400px', margin: '0 0 32px', lineHeight: '1.5' }}>
                    Your account status is <strong style={{ color: '#111827' }}>Pending</strong> until Admin verifies your documents.
                </p>
            ) : (
                <p style={{ fontSize: '18px', color: '#4b5563', maxWidth: '400px', margin: '0 0 32px', lineHeight: '1.5' }}>
                    Your account has been securely <strong style={{ color: '#111827' }}>Verified</strong> through Digilocker.
                </p>
            )}
            <PrimaryButton onClick={() => window.location.href = '/'}>Go to Login</PrimaryButton>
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
            backgroundColor: '#ffffff',
            border: '1px solid #e5e7eb',
            display: 'flex', alignItems: 'center', cursor: isIdle ? 'pointer' : 'default',
            position: 'relative', overflow: 'hidden',
            padding: '0 20px', transition: 'border-color 0.2s', ...((isIdle) && { '&:hover': { borderColor: '#3b82f6' } })
         }}
      >
          {isUploading && (
             <div style={{ position: 'absolute', left: 0, top: 0, bottom: 0, width: `${state.progress}%`, backgroundColor: '#f1f5f9', zIndex: 0, transition: 'width 0.3s ease' }} />
          )}
          
          <div style={{ position: 'relative', zIndex: 1, width: '100%', display: 'flex', alignItems: 'center', justifyContent: isIdle ? 'center' : 'space-between' }}>
              {isIdle && (
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#6b7280', fontWeight: '500', fontSize: '13px' }}>
                         <Upload size={14} /> {label}
                      </div>
                      <span style={{ fontSize: '10px', color: '#9ca3af' }}>{acceptedText}</span>
                  </div>
              )}
              {!isIdle && (
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px', width: '100%' }}>
                      <div style={{ width: '40px', height: '40px', backgroundColor: '#f0f4f8', borderRadius: '8px', border: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                         <FileText size={20} color="#1d4ed8" />
                      </div>
                      <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
                          <span style={{ fontSize: '13px', fontWeight: '500', color: '#111827' }}>{state.name}</span>
                          <span style={{ fontSize: '11px', color: '#9ca3af', marginTop: '2px' }}>{state.size} {isUploading && <span style={{ color: '#6b7280' }}>- Uploading File...</span>}</span>
                      </div>
                      {isUploading && (
                          <span style={{ fontSize: '13px', fontWeight: '600', color: '#6b7280' }}>{state.progress}%</span>
                      )}
                      {isUploaded && (
                          <button onClick={(e) => { e.stopPropagation(); onDelete(fieldId); }} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}>
                              <Trash2 size={16} color="#ef4444" />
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
    <div style={{ backgroundColor: '#ffffff', borderRadius: '16px', position: 'relative', animation: 'fadeIn 0.3s ease-out', border: '1px solid #f3f4f6', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05)', textAlign: 'left' }}>
       <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '24px 32px', borderBottom: '1px solid #f3f4f6' }}>
         <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#111827', margin: 0, letterSpacing: '-0.3px' }}>Upload Documents</h2>
         <button onClick={handleCancel} style={{ width: '32px', height: '32px', border: '1px solid #e5e7eb', borderRadius: '6px', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all 0.2s', outline: 'none' }}>
            <X size={16} color="#4b5563" />
         </button>
       </div>
       <div style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '32px' }}>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '24px' }}>
             <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                 <label style={{ fontSize: '13px', fontWeight: '600', color: '#6b7280' }}>GSTIN <span style={{ color: '#ef4444' }}>*</span></label>
                 <DocumentDropzone fieldId="gstin" acceptedText="PDF, JPG and PNG" state={docs.gstin} onUpload={handleUpload} onDelete={handleDelete} label="Upload GSTIN" />
             </div>
             
             <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                 <label style={{ fontSize: '13px', fontWeight: '600', color: '#6b7280' }}>PAN <span style={{ color: '#ef4444' }}>*</span></label>
                 <div style={{ display: 'flex', gap: '16px' }}>
                     <DocumentDropzone fieldId="panFront" acceptedText="PDF, JPG and PNG" state={docs.panFront} onUpload={handleUpload} onDelete={handleDelete} label="Upload PAN front" flex={1} />
                     <DocumentDropzone fieldId="panBack" acceptedText="PDF, JPG and PNG" state={docs.panBack} onUpload={handleUpload} onDelete={handleDelete} label="Upload PAN back" flex={1} />
                 </div>
             </div>
          </div>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '24px' }}>
             <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                 <label style={{ fontSize: '13px', fontWeight: '600', color: '#6b7280' }}>TIN <span style={{ color: '#9ca3af', fontWeight: '400' }}>(optional)</span></label>
                 <DocumentDropzone fieldId="tin" acceptedText="PDF, JPG and PNG" state={docs.tin} onUpload={handleUpload} onDelete={handleDelete} label="Upload TIN" />
             </div>
             
             <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                 <label style={{ fontSize: '13px', fontWeight: '600', color: '#6b7280' }}>CIN <span style={{ color: '#9ca3af', fontWeight: '400' }}>(optional)</span></label>
                 <DocumentDropzone fieldId="cin" acceptedText="PDF, JPG and PNG" state={docs.cin} onUpload={handleUpload} onDelete={handleDelete} label="Upload CIN" />
             </div>
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '16px' }}>
            <SecondaryButton onClick={handleCancel}>Cancel</SecondaryButton>
            <button
               onClick={() => { if (isSubmitEnabled) { handleNext(); } }}
               disabled={!isSubmitEnabled}
               style={{
                   padding: '10px 24px', backgroundColor: isSubmitEnabled ? '#3b82f6' : '#a5b4fc', 
                   color: 'white', borderRadius: '8px', border: 'none', fontWeight: '500', fontSize: '14px', 
                   cursor: isSubmitEnabled ? 'pointer' : 'not-allowed', transition: 'all 0.2s'
               }}
            >
               Submit
            </button>
          </div>
       </div>
    </div>
  );
};



// ── TRANSPORTER VEHICLE STEPS ──────────────────────────────────────

export const VehicleProfileStep = ({ vehicleData, setVehicleData, vehicleDocs, handleVehicleDocUpload, handleVehicleDocDelete, onCreateProfile, onBack }) => {
  const [showPayloadModal, setShowPayloadModal] = React.useState(false);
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

  const handleCreateProfile = () => {
    setShowPayloadModal(true);
  };

  const handleConfirmPayload = () => {
    setShowPayloadModal(false);
    onCreateProfile();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', animation: 'fadeIn 0.3s ease-out' }}>
      <div style={{ display: 'flex', gap: '24px' }}>
        {/* Left Fields */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '24px' }}>
          <div style={{ display: 'flex', gap: '20px' }}>
            <KycInputField label="Vehicle RC Number" required>
              <KycTextInput
                value={vehicleData.rcNumber || ''} placeholder="Enter RC number"
                onChange={e => setVehicleData({...vehicleData, rcNumber: e.target.value})}
                style={{ onBlur: handleRcBlur }}
              />
            </KycInputField>
            <KycInputField label="RC Valid until" required>
              <div style={{ position: 'relative' }}>
                <KycTextInput value={vehicleData.rcValidUntil || ''} placeholder="DD/MM/YYYY"
                  onChange={e => setVehicleData({...vehicleData, rcValidUntil: e.target.value})}
                />
                <svg style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
              </div>
            </KycInputField>
          </div>

          <div style={{ display: 'flex', gap: '20px' }}>
            <KycInputField label="Vehicle Model, Make & Year">
              <KycTextInput value={vehicleData.modelMakeYear || ''} placeholder={isFetching ? 'Fetching from API...' : 'Auto-filled from RC'}
                disabled={true}
                style={{ backgroundColor: '#f3f4f6', color: '#6b7280' }}
              />
            </KycInputField>
            <KycInputField label="Vehicle Payload" required>
              <div style={{ position: 'relative' }}>
                <KycTextInput value={vehicleData.payload || ''} placeholder="Enter your Vehicle payload"
                  onChange={e => setVehicleData({...vehicleData, payload: e.target.value})}
                />
                <span style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', fontSize: '13px', color: '#9ca3af', pointerEvents: 'none' }}>Kg</span>
              </div>
            </KycInputField>
          </div>

          {/* Vehicle RC Upload */}
          <div>
            <label style={{ fontSize: '11px', fontWeight: '600', color: '#3b82f6', marginBottom: '8px', display: 'block' }}>Vehicle RC <span style={{ color: '#ef4444' }}>*</span></label>
            <div style={{ display: 'flex', gap: '16px' }}>
              <DocumentDropzone fieldId="rcFront" acceptedText="PDF, JPG and PNG" state={vehicleDocs.rcFront} onUpload={handleVehicleDocUpload} onDelete={handleVehicleDocDelete} label="Upload RC front" flex={1} />
              <DocumentDropzone fieldId="rcBack" acceptedText="PDF, JPG and PNG" state={vehicleDocs.rcBack} onUpload={handleVehicleDocUpload} onDelete={handleVehicleDocDelete} label="Upload RC back" flex={1} />
            </div>
          </div>
        </div>

        {/* Right: Vehicle Image */}
        <div style={{ flex: '0 0 200px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <label style={{ fontSize: '11px', fontWeight: '600', color: '#3b82f6' }}>Vehicle Image</label>
          {vehicleData.vehicleImagePreview ? (
            <div style={{ width: '100%', height: '200px', borderRadius: '12px', overflow: 'hidden', border: '1px solid #e5e7eb' }}>
              <img src={vehicleData.vehicleImagePreview} alt="Vehicle" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            </div>
          ) : (
            <div
              onClick={() => {
                setVehicleData(prev => ({...prev, vehicleImagePreview: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=400'}));
              }}
              style={{ width: '100%', height: '200px', borderRadius: '12px', border: '2px dashed #e5e7eb', backgroundColor: '#f9fafb', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', gap: '8px' }}
            >
              <ImageIcon size={24} color="#d1d5db" />
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: '500', color: '#6b7280' }}>
                <Upload size={14} /> Upload
              </div>
            </div>
          )}
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '16px' }}>
        <SecondaryButton onClick={onBack}>Back</SecondaryButton>
        <PrimaryButton onClick={handleCreateProfile}>Create Profile</PrimaryButton>
      </div>

      {/* Confirm Vehicle Payload Modal */}
      {showPayloadModal && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(17,24,39,0.4)', backdropFilter: 'blur(4px)', padding: '24px' }}>
          <div style={{ width: '100%', maxWidth: '480px', backgroundColor: 'white', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)', animation: 'fadeIn 0.2s ease-out' }}>
            <div style={{ padding: '32px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '24px' }}>
                <div>
                  <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#111827', margin: '0 0 8px' }}>Confirm Vehicle Payload</h2>
                  <p style={{ fontSize: '13px', color: '#6b7280', margin: 0 }}>Ensure you have given the correct payload</p>
                </div>
                <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ color: 'white', fontWeight: 'bold' }}>&#8734;</span>
                </div>
              </div>

              <div style={{ marginBottom: '24px' }}>
                <label style={{ fontSize: '11px', fontWeight: '600', color: '#3b82f6', marginBottom: '8px', display: 'block' }}>Vehicle Payload <span style={{ color: '#ef4444' }}>*</span></label>
                <div style={{ position: 'relative' }}>
                  <KycTextInput value={vehicleData.payload || ''} onChange={e => setVehicleData({...vehicleData, payload: e.target.value})} />
                  <span style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', fontSize: '13px', color: '#9ca3af', pointerEvents: 'none' }}>Kg</span>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                <SecondaryButton onClick={() => setShowPayloadModal(false)}>Cancel</SecondaryButton>
                <PrimaryButton onClick={handleConfirmPayload}>Confirm</PrimaryButton>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const VehicleDetailsStep = ({ vehicleDetails, setVehicleDetails, onNext, onBack }) => {
  const fields = [
    { id: 'insurance', label: 'Vehicle Insurance', numPlaceholder: 'Insurance Number', numKey: 'insuranceNumber', dateKey: 'insuranceValid' },
    { id: 'fitness', label: 'Vehicle Fitness', numPlaceholder: 'Fitness Number', numKey: 'fitnessNumber', dateKey: 'fitnessValid' },
    { id: 'permit', label: 'Vehicle Permit', numPlaceholder: 'Permit Number', numKey: 'permitNumber', dateKey: 'permitValid' },
    { id: 'puc', label: 'PUC Certificate', numPlaceholder: 'Certificate Number', numKey: 'pucNumber', dateKey: 'pucValid' },
    { id: 'gps', label: 'GPS Certificate', numPlaceholder: 'Certificate Number', numKey: 'gpsNumber', dateKey: 'gpsValid' },
    { id: 'tax', label: 'Vehicle Tax', numPlaceholder: 'Tax Number', numKey: 'taxNumber', dateKey: 'taxValid' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', animation: 'fadeIn 0.3s ease-out' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        {fields.map(f => (
          <div key={f.id}>
            <label style={{ fontSize: '11px', fontWeight: '600', color: '#3b82f6', marginBottom: '8px', display: 'block' }}>
              {f.label} <span style={{ color: '#ef4444' }}>*</span>
            </label>
            <div style={{ display: 'flex', gap: '12px' }}>
              <div style={{ flex: 1 }}>
                <KycTextInput value={vehicleDetails[f.numKey] || ''} placeholder={f.numPlaceholder}
                  onChange={e => setVehicleDetails({...vehicleDetails, [f.numKey]: e.target.value})}
                />
              </div>
              <div style={{ flex: 1, position: 'relative' }}>
                <KycTextInput value={vehicleDetails[f.dateKey] || ''} placeholder="DD/MM/YYYY"
                  onChange={e => setVehicleDetails({...vehicleDetails, [f.dateKey]: e.target.value})}
                />
                <svg style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#9ca3af" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect><line x1="16" y1="2" x2="16" y2="6"></line><line x1="8" y1="2" x2="8" y2="6"></line><line x1="3" y1="10" x2="21" y2="10"></line></svg>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '16px' }}>
        <SecondaryButton onClick={onBack}>Back</SecondaryButton>
        <PrimaryButton onClick={onNext}>Next</PrimaryButton>
      </div>
    </div>
  );
};

export const VehicleDocUploadStep = ({ vehicleDocFiles, handleVehicleFileUpload, handleVehicleFileDelete, onNext, onBack }) => {
  const docFields = [
    { id: 'vInsurance', label: 'Vehicle Insurance', uploadLabel: 'Upload Insurance' },
    { id: 'vFitness', label: 'Vehicle Fitness', uploadLabel: 'Upload Fitness' },
    { id: 'vPermit', label: 'Vehicle Permit', uploadLabel: 'Upload Permit' },
    { id: 'vPuc', label: 'PUC Certificate', uploadLabel: 'Upload PUC' },
    { id: 'vGps', label: 'GPS Certificate', uploadLabel: 'Upload GPS Certificate' },
    { id: 'vTax', label: 'Vehicle Tax', uploadLabel: 'Upload Tax' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', animation: 'fadeIn 0.3s ease-out' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        {docFields.map(f => (
          <div key={f.id} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '11px', fontWeight: '600', color: '#3b82f6' }}>
              {f.label} <span style={{ color: '#ef4444' }}>*</span>
            </label>
            <DocumentDropzone fieldId={f.id} acceptedText="PDF, JPG and PNG" state={vehicleDocFiles[f.id]} onUpload={handleVehicleFileUpload} onDelete={handleVehicleFileDelete} label={f.uploadLabel} />
          </div>
        ))}
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '16px' }}>
        <SecondaryButton onClick={onBack}>Back</SecondaryButton>
        <PrimaryButton onClick={onNext}>Next</PrimaryButton>
      </div>
    </div>
  );
};

export const VehiclePictureUploadStep = ({ vehicleImages, handleVehicleImageUpload, handleVehicleImageDelete, onNext, onBack }) => {
  const imageFields = [
    { id: 'front', label: 'Front side', uploadLabel: 'Upload Vehicle Front Side' },
    { id: 'back', label: 'Back side', uploadLabel: 'Upload Vehicle Back Side' },
    { id: 'left', label: 'Left side', uploadLabel: 'Upload Vehicle Left Side' },
    { id: 'right', label: 'Right side', uploadLabel: 'Upload Vehicle Right Side' },
    { id: 'floor', label: 'Floor', uploadLabel: 'Upload Loading Floor' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', animation: 'fadeIn 0.3s ease-out' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
        {imageFields.slice(0, 4).map(f => (
          <div key={f.id} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '11px', fontWeight: '600', color: '#3b82f6' }}>
              {f.label} <span style={{ color: '#ef4444' }}>*</span>
            </label>
            <DocumentDropzone fieldId={f.id} acceptedText="PDF, JPG and PNG" state={vehicleImages[f.id]} onUpload={handleVehicleImageUpload} onDelete={handleVehicleImageDelete} label={f.uploadLabel} />
          </div>
        ))}
      </div>
      {/* Floor — single column */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxWidth: 'calc(50% - 12px)' }}>
        <label style={{ fontSize: '11px', fontWeight: '600', color: '#3b82f6' }}>
          Floor <span style={{ color: '#ef4444' }}>*</span>
        </label>
        <DocumentDropzone fieldId="floor" acceptedText="PDF, JPG and PNG" state={vehicleImages.floor} onUpload={handleVehicleImageUpload} onDelete={handleVehicleImageDelete} label="Upload Loading Floor" />
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '16px' }}>
        <SecondaryButton onClick={onBack}>Back</SecondaryButton>
        <PrimaryButton onClick={onNext}>Next</PrimaryButton>
      </div>
    </div>
  );
};

// We'll export the exact Figma layout as LayoutStyle3 for now.
export const LayoutStyle3 = ({ 
  step, setStep, handleNext, kycData, setKycData, 
  mfaCode, setMfaCode, handleMfaChange, handleMfaKeyDown, mfaInputsRef, countdown, setCountdown, viewState, startDigilockerVerification, uploadMode, setUploadMode, verificationMethod, handleUploadSubmit, onFinalSubmit,
  // Transporter vehicle props
  role, vehicleData, setVehicleData, vehicleDocs, handleVehicleDocUpload, handleVehicleDocDelete,
  vehicleDetails, setVehicleDetails, vehicleDocFiles, handleVehicleFileUpload, handleVehicleFileDelete,
  vehicleImages, handleVehicleImageUpload, handleVehicleImageDelete,
  reviewStep, completionStep
}) => {
  const isTransporter = role === 'transporter';
  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 100,
      background: 'linear-gradient(135deg, #e8edf5 0%, #dce4f2 30%, #e2e8f0 60%, #f0f4fa 100%)',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      padding: '20px'
    }}>
      <div style={{
        backgroundColor: '#ffffff', borderRadius: '16px',
        boxShadow: '0 20px 40px rgba(0, 0, 0, 0.05)',
        padding: '40px 48px', width: '100%', maxWidth: step > 1 ? '760px' : '480px',
        transition: 'all 0.3s ease-in-out', animation: 'fadeIn 0.3s ease-out', position: 'relative',
        overflowY: 'auto', maxHeight: 'calc(100vh - 40px)'
      }}>
        {/* We'll fill in the steps next based on Figma */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px' }}>
          {step > 1 && step < (completionStep || 7) && (
             <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <KycHeaderBadge stepNumber={(() => {
                  if (step <= 5) return step - 1;
                  if (isTransporter) return step - 1;
                  return step - 1;
                })()} />
                <div>
                    <h2 style={{ fontSize: '20px', fontWeight: '600', color: '#111827', margin: '0 0 4px', letterSpacing: '-0.3px' }}>
                      {step === 2 && 'Business Details'}
                      {step === 3 && 'Business Address'}
                      {step === 4 && 'Legal & Compliance'}
                      {step === 5 && 'Document Verification'}
                      {step === 6 && isTransporter && 'Add Vehicle Profile'}
                      {step === 7 && isTransporter && 'Enter Vehicle Details'}
                      {step === 8 && isTransporter && 'Upload Vehicle Documents'}
                      {step === 9 && isTransporter && 'Upload Vehicle Picture'}
                      {step === (reviewStep || 6) && !isTransporter && 'Review & Submit'}
                      {step === (reviewStep || 10) && isTransporter && 'Review & Submit'}
                   </h2>
                   <p style={{ fontSize: '12px', color: '#9ca3af', margin: 0 }}>
                      {step === 2 && 'Enter your Basic company information'}
                      {step === 3 && 'Enter your registered office address'}
                      {step === 4 && 'Enter your Business Legal Details'}
                      {step === 5 && 'Choose a method to verify your business documents.'}
                      {step === 6 && isTransporter && 'Enter the your Vehicle Details'}
                      {step === 7 && isTransporter && 'Enter the your Vehicle Details'}
                      {step === 8 && isTransporter && 'Upload documents of your Vehicle Details'}
                      {step === 9 && isTransporter && 'Upload images of your Vehicle'}
                      {step === (reviewStep || 6) && !isTransporter && 'Please review your application details before final submission.'}
                      {step === (reviewStep || 10) && isTransporter && 'Please review your application details before final submission.'}
                   </p>
                </div>
             </div>
          )}
          {/* Removed inline step 0 and 1 titles since components handle them */}
          {/* Top Right Logo Loop (placeholder infinity logo) */}
          <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ color: 'white', fontWeight: 'bold' }}>&#8734;</span> 
          </div>
        </div>

        {/* Form Content based on step */}

        {/* STEP 0: Email Entry */}
        {step === 0 && <KycEmailVerificationStep kycData={kycData} setKycData={setKycData} handleNext={handleNext} />}

        {/* STEP 1: OTP Entry */}
        {step === 1 && <KycMfaVerificationStep mfaCode={mfaCode} handleMfaChange={handleMfaChange} handleMfaKeyDown={handleMfaKeyDown} mfaInputsRef={mfaInputsRef} countdown={countdown} setCountdown={setCountdown} viewState={viewState} />}

        {/* STEP 2: Business Details */}
        {step === 2 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', animation: 'fadeIn 0.3s ease-out' }}>
             <div style={{ display: 'flex', gap: '32px' }}>
                {/* Logo Section */}
                <div style={{ flex: '0 0 160px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                   <label style={{ fontSize: '11px', fontWeight: '600', color: '#111827' }}>Logo <span style={{ color: '#9ca3af', fontWeight: '400', fontStyle: 'italic' }}>(optional)</span></label>
                   <div style={{ 
                     width: '100%', height: '160px', borderRadius: '12px', border: '2px dashed #e5e7eb',
                     display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                     backgroundColor: '#f9fafb', color: '#9ca3af', gap: '12px', cursor: 'pointer'
                   }}>
                     <ImageIcon size={24} color="#d1d5db" />
                     <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: '500', color: '#6b7280' }}>
                       <Upload size={14} /> Upload
                     </div>
                   </div>
                </div>

                {/* Form Fields */}
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '24px' }}>
                   <div style={{ display: 'flex', gap: '20px' }}>
                     <KycInputField label="Legal Business Name" required>
                       <KycTextInput value={kycData.name || ''} onChange={e => setKycData({...kycData, name: e.target.value})} placeholder="e.g. ATX Holdings" />
                     </KycInputField>
                     <KycInputField label="Contact Person Name" required>
                       <KycTextInput value={kycData.contactName || ''} onChange={e => setKycData({...kycData, contactName: e.target.value})} placeholder="e.g. John Doe" />
                     </KycInputField>
                   </div>
                   <KycInputField label="Business Activity" required>
                     <KycTextInput value={kycData.businessActivity || ''} onChange={e => setKycData({...kycData, businessActivity: e.target.value})} placeholder="Enter business activity" style={{ minHeight: '80px' }} />
                   </KycInputField>
                </div>
             </div>
             
             <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '16px', marginTop: '16px' }}>
                <SecondaryButton onClick={() => setStep(1)}>Back</SecondaryButton>
                <PrimaryButton onClick={handleNext}>Next</PrimaryButton>
             </div>
          </div>
        )}

        {/* STEP 3: Business Address */}
        {step === 3 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', animation: 'fadeIn 0.3s ease-out' }}>
             <KycInputField label="Address" required>
                <KycTextInput value={kycData.address || ''} onChange={e => setKycData({...kycData, address: e.target.value})} placeholder="Enter Address" />
             </KycInputField>
             <div style={{ display: 'flex', gap: '20px' }}>
                <div style={{ flex: 1 }}><KycInputField label="Pincode" required><KycTextInput value={kycData.pincode || ''} onChange={e => setKycData({...kycData, pincode: e.target.value})} placeholder="Enter Pincode" /></KycInputField></div>
                <div style={{ flex: 1.5 }}><KycInputField label="City" required><KycSelectInput value={kycData.city || ''} onChange={e => setKycData({...kycData, city: e.target.value})} options={['Kochi', 'Trivandrum', 'Calicut', 'Mumbai', 'Bangalore']} disabled={!kycData.pincode || kycData.pincode.length < 6} /></KycInputField></div>
                <div style={{ flex: 1.5 }}><KycInputField label="State" required><KycTextInput value={kycData.state || ''} onChange={e => setKycData({...kycData, state: e.target.value})} placeholder="Enter State" disabled /></KycInputField></div>
             </div>
             
             <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '16px', marginTop: '16px' }}>
                <SecondaryButton onClick={() => setStep(2)}>Back</SecondaryButton>
                <PrimaryButton onClick={handleNext}>Next</PrimaryButton>
             </div>
          </div>
        )}

        {/* STEP 4: Legal & Compliance */}
        {step === 4 && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', animation: 'fadeIn 0.3s ease-out' }}>
             <div style={{ display: 'flex', gap: '20px' }}>
               <KycInputField label="GSTIN" required><KycTextInput value={kycData.gstin || ''} onChange={e => setKycData({...kycData, gstin: e.target.value})} placeholder="Enter GSTIN number" /></KycInputField>
               <KycInputField label="PAN" required><KycTextInput value={kycData.pan || ''} onChange={e => setKycData({...kycData, pan: e.target.value})} placeholder="Enter PAN number" /></KycInputField>
             </div>
             <div style={{ display: 'flex', gap: '20px' }}>
               <KycInputField label="TIN" optional><KycTextInput value={kycData.tin || ''} onChange={e => setKycData({...kycData, tin: e.target.value})} placeholder="Enter TIN number" /></KycInputField>
               <KycInputField label="CIN" optional><KycTextInput value={kycData.cin || ''} onChange={e => setKycData({...kycData, cin: e.target.value})} placeholder="Enter CIN number" /></KycInputField>
             </div>
             <div style={{ display: 'flex', gap: '20px' }}>
               <KycInputField label="Number of Employees" required><KycTextInput value={kycData.employees || ''} onChange={e => setKycData({...kycData, employees: e.target.value})} placeholder="Enter a number" /></KycInputField>
               <KycInputField label="Number of years in Business" required><KycTextInput value={kycData.yearsInBiz || ''} onChange={e => setKycData({...kycData, yearsInBiz: e.target.value})} placeholder="Enter a number" /></KycInputField>
             </div>
             
             <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '16px', marginTop: '16px' }}>
                <SecondaryButton onClick={() => setStep(3)}>Back</SecondaryButton>
                <PrimaryButton onClick={handleNext}>Next</PrimaryButton>
             </div>
          </div>
        )}

        {/* STEP 5: Document Verification */}
        {step === 5 && !uploadMode && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', animation: 'fadeIn 0.3s ease-out' }}>
             <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
                
                {/* Option 1: Digilocker */}
                <div style={{ 
                  backgroundColor: '#f9fafb', borderRadius: '16px', padding: '40px 24px', 
                  display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center',
                  border: '1px solid #f3f4f6'
                }}>
                  <div style={{ width: '64px', height: '64px', backgroundColor: '#6366f1', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                    <CloudUpload color="white" size={32} />
                  </div>
                  <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#111827', margin: '0 0 8px' }}>Verify via Digilocker</h3>
                  <p style={{ fontSize: '12px', color: '#6b7280', margin: '0 0 24px' }}>Instant approval. No document upload required.</p>
                  <SecondaryButton onClick={startDigilockerVerification}>
                    <Upload size={14} style={{ marginRight: '8px' }} /> Connect Digilocker
                  </SecondaryButton>
                </div>

                {/* Option 2: Upload Documents */}
                <div style={{ 
                  backgroundColor: '#f9fafb', borderRadius: '16px', padding: '40px 24px', 
                  display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center',
                  border: '1px solid #f3f4f6'
                }}>
                  <div style={{ width: '64px', height: '64px', backgroundColor: '#fcd34d', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
                    <Upload color="#92400e" size={32} />
                  </div>
                  <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#111827', margin: '0 0 8px' }}>Upload Documents</h3>
                  <p style={{ fontSize: '12px', color: '#6b7280', margin: '0 0 24px' }}>Manually upload your certificates.</p>
                  <SecondaryButton onClick={() => setUploadMode(true)}>
                    <Upload size={14} style={{ marginRight: '8px' }} /> Upload Files
                  </SecondaryButton>
                </div>

             </div>
             

          </div>
        )}
        {step === 5 && uploadMode && (
           <KycDocumentUploadStep handleNext={handleUploadSubmit} handleCancel={() => setUploadMode(false)} />
        )}

        {/* Transporter Vehicle Steps */}
        {step === 6 && isTransporter && (
          <VehicleProfileStep
            vehicleData={vehicleData} setVehicleData={setVehicleData}
            vehicleDocs={vehicleDocs} handleVehicleDocUpload={handleVehicleDocUpload} handleVehicleDocDelete={handleVehicleDocDelete}
            onCreateProfile={handleNext} onBack={() => setStep(5)}
          />
        )}
        {step === 7 && isTransporter && (
          <VehicleDetailsStep vehicleDetails={vehicleDetails} setVehicleDetails={setVehicleDetails} onNext={handleNext} onBack={() => setStep(6)} />
        )}
        {step === 8 && isTransporter && (
          <VehicleDocUploadStep vehicleDocFiles={vehicleDocFiles} handleVehicleFileUpload={handleVehicleFileUpload} handleVehicleFileDelete={handleVehicleFileDelete} onNext={handleNext} onBack={() => setStep(7)} />
        )}
        {step === 9 && isTransporter && (
          <VehiclePictureUploadStep vehicleImages={vehicleImages} handleVehicleImageUpload={handleVehicleImageUpload} handleVehicleImageDelete={handleVehicleImageDelete} onNext={handleNext} onBack={() => setStep(8)} />
        )}

        {/* Review & Submit — dynamic step number */}
        {step === (reviewStep || 6) && !isTransporter && <KycReviewSubmitStep onFinalSubmit={onFinalSubmit} />}
        {step === (reviewStep || 10) && isTransporter && <KycReviewSubmitStep onFinalSubmit={onFinalSubmit} />}
        {step === (completionStep || 7) && !isTransporter && <KycCompletionStep method={verificationMethod} />}
        {step === (completionStep || 11) && isTransporter && <KycCompletionStep method={verificationMethod} />}

      </div>
    </div>
  );
};

// --- STUBS FOR OTHER LAYOUTS ---
// --- LAYOUT STYLE 1 — Split Panel (Clubbed View, matching Login) ---
export const LayoutStyle1 = ({ 
  step, setStep, handleNext, kycData, setKycData, 
  mfaCode, setMfaCode, handleMfaChange, handleMfaKeyDown, mfaInputsRef, countdown, setCountdown, viewState, startDigilockerVerification, uploadMode, setUploadMode, verificationMethod, handleUploadSubmit, onFinalSubmit,
  role, vehicleData, setVehicleData, vehicleDocs, handleVehicleDocUpload, handleVehicleDocDelete,
  vehicleDetails, setVehicleDetails, vehicleDocFiles, handleVehicleFileUpload, handleVehicleFileDelete,
  vehicleImages, handleVehicleImageUpload, handleVehicleImageDelete,
  reviewStep, completionStep
}) => {
  const isTransporter = role === 'transporter';
  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      backgroundColor: '#f8fafc',
      display: 'flex',
      gap: '20px',
      padding: '20px',
      boxSizing: 'border-box',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    }}>
       {/* Left Image Panel */}
       <div className="kyc-left-panel" style={{
         flex: '0.65',
         position: 'relative',
         borderRadius: '24px',
         overflow: 'hidden',
         boxShadow: '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
         backgroundImage: 'url(https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1200)',
         backgroundSize: 'cover',
         backgroundPosition: 'center',
       }}>
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0) 40%, rgba(0,0,0,0.85) 100%)' }} />
          <div style={{ position: 'absolute', bottom: '64px', left: '0', right: '0', textAlign: 'center', color: 'white', padding: '0 40px' }}>
             <h1 style={{ fontSize: '28px', fontWeight: '600', marginBottom: '12px', letterSpacing: '-0.5px' }}>Complete your KYC</h1>
             <p style={{ fontSize: '14px', opacity: 0.9, lineHeight: 1.5, maxWidth: '420px', margin: '0 auto' }}>Unlocking your account allows you to start booking loads, managing fleets, and receiving instant payouts.</p>
          </div>
       </div>

       {/* Right Form Panel */}
       <div className="kyc-right-panel" style={{
         flex: '0.35',
         display: 'flex',
         flexDirection: 'column',
         alignItems: 'center',
         justifyContent: 'center',
         padding: '40px',
         backgroundColor: '#ffffff',
         borderRadius: '24px',
         boxShadow: '0 4px 20px -2px rgba(0, 0, 0, 0.05)',
         overflowY: 'auto',
         position: 'relative'
       }}>
          {/* Back Button */}
          <div style={{ position: 'absolute', top: '40px', left: '40px' }}>
             <button 
               onClick={() => step > 0 ? setStep(step - 1) : window.history.back()}
               style={{ 
                 width: '44px', height: '44px', borderRadius: '50%', border: '1px solid #e5e7eb', 
                 backgroundColor: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', 
                 cursor: 'pointer', transition: 'all 0.2s', color: '#6b7280' 
               }}
               onMouseOver={e=>e.currentTarget.style.borderColor='#3b82f6'}
               onMouseOut={e=>e.currentTarget.style.borderColor='#e5e7eb'}
             >
               <ArrowLeft size={20} />
             </button>
          </div>

          <div style={{ width: '100%', maxWidth: '540px', animation: 'fadeIn 0.3s ease-out' }}>
              {(step > 1 && step < (completionStep || 7)) && (
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px' }}>
                   <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <KycHeaderBadge stepNumber={(() => {
                        if (step <= 5) return step - 1;
                        if (isTransporter) return step - 1;
                        return step - 1;
                      })()} />
                      <div>
                         <h2 style={{ fontSize: '24px', fontWeight: '600', color: '#111827', margin: '0 0 4px', letterSpacing: '-0.5px' }}>
                            {step === 2 && 'Business Details'}
                            {step === 3 && 'Business Address'}
                            {step === 4 && 'Legal & Compliance'}
                            {step === 5 && 'Document Upload'}
                            {step === 6 && isTransporter && 'Add Vehicle Profile'}
                            {step === 7 && isTransporter && 'Enter Vehicle Details'}
                            {step === 8 && isTransporter && 'Upload Vehicle Documents'}
                            {step === 9 && isTransporter && 'Upload Vehicle Picture'}
                            {step === (reviewStep || 6) && !isTransporter && 'Review & Submit'}
                            {step === (reviewStep || 10) && isTransporter && 'Review & Submit'}
                         </h2>
                         <p style={{ fontSize: '13px', color: '#6b7280', margin: 0 }}>
                            {step === 2 && 'Enter your Basic company information'}
                            {step === 3 && 'Enter your registered office address'}
                            {step === 4 && 'Enter your Business Legal Details'}
                            {step === 5 && 'Choose a method to verify documents.'}
                            {step === 6 && isTransporter && 'Enter the your Vehicle Details'}
                            {step === 7 && isTransporter && 'Enter the your Vehicle Details'}
                            {step === 8 && isTransporter && 'Upload documents of your Vehicle Details'}
                            {step === 9 && isTransporter && 'Upload images of your Vehicle'}
                            {step === (reviewStep || 6) && !isTransporter && 'Please review your application details before final submission.'}
                            {step === (reviewStep || 10) && isTransporter && 'Please review your application details before final submission.'}
                         </p>
                      </div>
                   </div>
                   {/* Top Right Logo Icon */}
                   <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                     <span style={{ color: 'white', fontWeight: 'bold', fontSize: '18px' }}>&#8734;</span> 
                   </div>
                </div>
              )}

              {step === 0 && <KycEmailVerificationStep kycData={kycData} setKycData={setKycData} handleNext={handleNext} />}

              {step === 1 && <KycMfaVerificationStep mfaCode={mfaCode} handleMfaChange={handleMfaChange} handleMfaKeyDown={handleMfaKeyDown} mfaInputsRef={mfaInputsRef} countdown={countdown} setCountdown={setCountdown} viewState={viewState} />}

              {/* Clubbed Details + Address */}
              {(step === 2 || step === 3) && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
                  <div style={{ display: 'flex', gap: '24px' }}>
                     {/* Logo Section */}
                     <div style={{ flex: '0 0 140px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <label style={{ fontSize: '11px', fontWeight: '600', color: '#111827' }}>Logo <span style={{ color: '#9ca3af', fontWeight: '400', fontStyle: 'italic' }}>(optional)</span></label>
                        <div style={{ 
                          width: '100%', height: '140px', borderRadius: '12px', border: '2px dashed #e5e7eb',
                          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                          backgroundColor: '#f9fafb', color: '#9ca3af', gap: '12px', cursor: 'pointer'
                        }}>
                          <ImageIcon size={24} color="#d1d5db" />
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: '500', color: '#6b7280' }}>
                            <Upload size={14} /> Upload
                          </div>
                        </div>
                     </div>

                     {/* Right Fields */}
                     <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <div style={{ display: 'flex', gap: '20px' }}>
                           <KycInputField label="Legal Business Name" required><KycTextInput value={kycData.name} onChange={e=>setKycData({...kycData, name: e.target.value})} placeholder="e.g. ATX Holdings" /></KycInputField>
                           <KycInputField label="Contact Person Name" required><KycTextInput value={kycData.contactName} onChange={e=>setKycData({...kycData, contactName: e.target.value})} placeholder="e.g. John Doe" /></KycInputField>
                        </div>
                        <KycInputField label="Business Activity" required>
                           <KycTextInput value={kycData.businessActivity} onChange={e=>setKycData({...kycData, businessActivity: e.target.value})} placeholder="Enter business activity" style={{ minHeight: '80px' }} />
                        </KycInputField>
                     </div>
                  </div>
                  
                  <div style={{ borderTop: '1px solid #e5e7eb', margin: '8px 0' }} />
                  <KycInputField label="Address" required><KycTextInput value={kycData.address} onChange={e=>setKycData({...kycData, address: e.target.value})} /></KycInputField>
                  <div style={{ display: 'flex', gap: '16px' }}>
                     <KycInputField label="Pincode"><KycTextInput value={kycData.pincode} onChange={e=>setKycData({...kycData, pincode: e.target.value})} /></KycInputField>
                     <KycInputField label="City"><KycSelectInput value={kycData.city} onChange={e=>setKycData({...kycData, city: e.target.value})} options={['Kochi', 'Mumbai']} /></KycInputField>
                     <KycInputField label="State"><KycTextInput value={kycData.state} disabled /></KycInputField>
                  </div>
                  <div style={{ display: 'flex', gap: '12px' }}>
                    <SecondaryButton onClick={() => setStep(1)}>Back</SecondaryButton>
                    <PrimaryButton onClick={() => setStep(4)}>Next</PrimaryButton>
                  </div>
                </div>
              )}
              
              {step === 4 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  <div style={{ display: 'flex', gap: '16px' }}>
                    <KycInputField label="GSTIN" required><KycTextInput value={kycData.gstin} onChange={e=>setKycData({...kycData, gstin: e.target.value})} placeholder="Enter GSTIN number" /></KycInputField>
                    <KycInputField label="PAN" required><KycTextInput value={kycData.pan} onChange={e=>setKycData({...kycData, pan: e.target.value})} placeholder="Enter PAN number" /></KycInputField>
                  </div>
                  <div style={{ display: 'flex', gap: '16px' }}>
                    <KycInputField label="TIN" optional><KycTextInput value={kycData.tin} onChange={e=>setKycData({...kycData, tin: e.target.value})} placeholder="Enter TIN number" /></KycInputField>
                    <KycInputField label="CIN" optional><KycTextInput value={kycData.cin} onChange={e=>setKycData({...kycData, cin: e.target.value})} placeholder="Enter CIN number" /></KycInputField>
                  </div>
                  <div style={{ display: 'flex', gap: '16px' }}>
                    <KycInputField label="Number of Employees" required><KycTextInput value={kycData.employees} onChange={e=>setKycData({...kycData, employees: e.target.value})} placeholder="Enter a number" /></KycInputField>
                    <KycInputField label="Number of years in Business" required><KycTextInput value={kycData.yearsInBiz} onChange={e=>setKycData({...kycData, yearsInBiz: e.target.value})} placeholder="Enter a number" /></KycInputField>
                  </div>
                  <div style={{ display: 'flex', gap: '12px', marginTop: '8px' }}>
                    <SecondaryButton onClick={() => setStep(2)}>Back</SecondaryButton>
                    <PrimaryButton onClick={handleNext}>Next</PrimaryButton>
                  </div>
                </div>
              )}

              {step === 5 && !uploadMode && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', animation: 'fadeIn 0.3s ease-out' }}>
                   <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                      {/* Option 1: Digilocker */}
                      <div style={{ backgroundColor: '#f9fafb', borderRadius: '16px', padding: '40px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', border: '1px solid #f3f4f6' }}>
                        <div style={{ width: '64px', height: '64px', backgroundColor: '#6366f1', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}><CloudUpload color="white" size={32} /></div>
                        <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#111827', margin: '0 0 8px' }}>Verify via Digilocker</h3>
                        <p style={{ fontSize: '12px', color: '#6b7280', margin: '0 0 24px' }}>Instant approval. No document upload required.</p>
                        <SecondaryButton onClick={startDigilockerVerification}><Upload size={14} style={{ marginRight: '8px' }} /> Connect Digilocker</SecondaryButton>
                      </div>
                      {/* Option 2: Upload Documents */}
                      <div style={{ backgroundColor: '#f9fafb', borderRadius: '16px', padding: '40px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', border: '1px solid #f3f4f6' }}>
                        <div style={{ width: '64px', height: '64px', backgroundColor: '#fcd34d', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}><Upload color="#92400e" size={32} /></div>
                        <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#111827', margin: '0 0 8px' }}>Upload Documents</h3>
                        <p style={{ fontSize: '12px', color: '#6b7280', margin: '0 0 24px' }}>Manually upload your certificates.</p>
                        <SecondaryButton onClick={() => setUploadMode(true)}><Upload size={14} style={{ marginRight: '8px' }} /> Upload Files</SecondaryButton>
                      </div>
                   </div>
                </div>
              )}

              {step === 5 && uploadMode && (
                 <KycDocumentUploadStep handleNext={handleUploadSubmit} handleCancel={() => setUploadMode(false)} />
              )}

              {/* Transporter Vehicle Steps */}
              {step === 6 && isTransporter && (
                <VehicleProfileStep
                  vehicleData={vehicleData} setVehicleData={setVehicleData}
                  vehicleDocs={vehicleDocs} handleVehicleDocUpload={handleVehicleDocUpload} handleVehicleDocDelete={handleVehicleDocDelete}
                  onCreateProfile={handleNext} onBack={() => setStep(5)}
                />
              )}
              {step === 7 && isTransporter && (
                <VehicleDetailsStep vehicleDetails={vehicleDetails} setVehicleDetails={setVehicleDetails} onNext={handleNext} onBack={() => setStep(6)} />
              )}
              {step === 8 && isTransporter && (
                <VehicleDocUploadStep vehicleDocFiles={vehicleDocFiles} handleVehicleFileUpload={handleVehicleFileUpload} handleVehicleFileDelete={handleVehicleFileDelete} onNext={handleNext} onBack={() => setStep(7)} />
              )}
              {step === 9 && isTransporter && (
                <VehiclePictureUploadStep vehicleImages={vehicleImages} handleVehicleImageUpload={handleVehicleImageUpload} handleVehicleImageDelete={handleVehicleImageDelete} onNext={handleNext} onBack={() => setStep(8)} />
              )}

              {step === (reviewStep || 6) && !isTransporter && <KycReviewSubmitStep onFinalSubmit={onFinalSubmit} />}
              {step === (reviewStep || 10) && isTransporter && <KycReviewSubmitStep onFinalSubmit={onFinalSubmit} />}
              {step === (completionStep || 7) && !isTransporter && <KycCompletionStep method={verificationMethod} />}
              {step === (completionStep || 11) && isTransporter && <KycCompletionStep method={verificationMethod} />}
          </div>
       </div>

       <style>
        {`
          @media (max-width: 1024px) {
            .kyc-left-panel {
              display: none !important;
            }
            .kyc-right-panel {
              flex: 1 !important;
              padding: 40px 20px !important;
            }
          }
        `}
       </style>
    </div>
  );
};

// --- LAYOUT STYLE 4 — Floating Card with Side Image ---
export const LayoutStyle4 = ({ 
  step, setStep, handleNext, kycData, setKycData, 
  mfaCode, setMfaCode, handleMfaChange, handleMfaKeyDown, mfaInputsRef, countdown, setCountdown, viewState, startDigilockerVerification, uploadMode, setUploadMode, verificationMethod, handleUploadSubmit, onFinalSubmit,
  role, vehicleData, setVehicleData, vehicleDocs, handleVehicleDocUpload, handleVehicleDocDelete,
  vehicleDetails, setVehicleDetails, vehicleDocFiles, handleVehicleFileUpload, handleVehicleFileDelete,
  vehicleImages, handleVehicleImageUpload, handleVehicleImageDelete,
  reviewStep, completionStep
}) => {
  const isTransporter = role === 'transporter';
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'linear-gradient(135deg, #e8edf5, #f0f4fa)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif' }}>
       <div style={{ display: 'flex', width: '100%', maxWidth: '900px', height: '600px', backgroundColor: '#ffffff', borderRadius: '20px', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.08)' }}>
          {/* Left Hero Image */}
          <div style={{ flex: '0 0 320px', backgroundImage: 'url(https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&q=80)', backgroundSize: 'cover', backgroundPosition: 'center', position: 'relative' }}>
             <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(0,0,0,0) 40%, rgba(0,0,0,0.8) 100%)' }} />
             <div style={{ position: 'absolute', bottom: '30px', left: '30px', color: 'white', pr: '30px' }}>
                <h3 style={{ fontSize: '20px', fontWeight: 'bold' }}>Secure & Fast KYC</h3>
                <p style={{ fontSize: '12px', opacity: 0.8 }}>Protecting our logistics network.</p>
             </div>
          </div>       {/* Right Content */}
        <div style={{ flex: 1, padding: '48px', overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
           
           <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column' }}>
             {(step > 1 && step < (completionStep || 7)) && (
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                     <KycHeaderBadge stepNumber={(() => {
                        if (step <= 5) return step - 1;
                        if (isTransporter) return step - 1;
                        return step - 1;
                      })()} />
                     <div>
                        <h2 style={{ fontSize: '24px', fontWeight: 'bold', margin: '0 0 4px', color: '#111827' }}>
                           {step === 2 && 'Business Details'}
                           {step === 3 && 'Business Address'}
                           {step === 4 && 'Legal & Compliance'}
                           {step === 5 && 'Verify Documents'}
                           {step === 6 && isTransporter && 'Add Vehicle Profile'}
                           {step === 7 && isTransporter && 'Enter Vehicle Details'}
                           {step === 8 && isTransporter && 'Upload Vehicle Documents'}
                           {step === 9 && isTransporter && 'Upload Vehicle Picture'}
                           {step === (reviewStep || 6) && !isTransporter && 'Review & Submit'}
                           {step === (reviewStep || 10) && isTransporter && 'Review & Submit'}
                        </h2>
                        <p style={{ fontSize: '12px', color: '#6b7280', margin: 0 }}>
                           {step === 2 && 'Enter your Basic company information'}
                           {step === 3 && 'Enter your registered office address'}
                           {step === 4 && 'Enter your Business Legal Details'}
                           {step === 5 && 'Choose a method to verify documents.'}
                           {step === 6 && isTransporter && 'Enter the your Vehicle Details'}
                           {step === 7 && isTransporter && 'Enter the your Vehicle Details'}
                           {step === 8 && isTransporter && 'Upload documents of your Vehicle Details'}
                           {step === 9 && isTransporter && 'Upload images of your Vehicle'}
                           {step === (reviewStep || 6) && !isTransporter && 'Please review your application details before final submission.'}
                           {step === (reviewStep || 10) && isTransporter && 'Please review your application details before final submission.'}
                        </p>
                     </div>
                  </div>
                  {/* Top Right Logo Icon */}
                  <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <span style={{ color: 'white', fontWeight: 'bold', fontSize: '14px' }}>&#8734;</span> 
                  </div>
               </div>
             )}

             {step === 0 && <KycEmailVerificationStep kycData={kycData} setKycData={setKycData} handleNext={handleNext} />}

             {step === 1 && <KycMfaVerificationStep mfaCode={mfaCode} handleMfaChange={handleMfaChange} handleMfaKeyDown={handleMfaKeyDown} mfaInputsRef={mfaInputsRef} countdown={countdown} setCountdown={setCountdown} viewState={viewState} />}

             {step === 2 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', animation: 'fadeIn 0.3s ease-out' }}>
                  <div style={{ display: 'flex', gap: '24px' }}>
                     {/* Logo Section */}
                     <div style={{ flex: '0 0 140px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <label style={{ fontSize: '11px', fontWeight: '600', color: '#111827' }}>Logo <span style={{ color: '#9ca3af', fontWeight: '400', fontStyle: 'italic' }}>(optional)</span></label>
                        <div style={{ width: '100%', height: '140px', borderRadius: '12px', border: '2px dashed #e5e7eb', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f9fafb', color: '#9ca3af', gap: '12px', cursor: 'pointer' }}>
                          <ImageIcon size={24} color="#d1d5db" />
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: '500', color: '#6b7280' }}><Upload size={14} /> Upload</div>
                        </div>
                     </div>
                     {/* Right Fields */}
                     <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '20px' }}>
                        <KycInputField label="Legal Business Name" required><KycTextInput value={kycData.name} onChange={e=>setKycData({...kycData, name: e.target.value})} placeholder="ATX Holdings" /></KycInputField>
                        <KycInputField label="Contact Person Name" required><KycTextInput value={kycData.contactName} onChange={e=>setKycData({...kycData, contactName: e.target.value})} placeholder="John Doe" /></KycInputField>
                     </div>
                  </div>
                  <KycInputField label="Business Activity" required>
                    <KycTextInput value={kycData.businessActivity} onChange={e=>setKycData({...kycData, businessActivity: e.target.value})} placeholder="Enter business activity" style={{ minHeight: '80px' }} />
                  </KycInputField>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                    <SecondaryButton onClick={() => setStep(1)}>Back</SecondaryButton>
                    <PrimaryButton onClick={handleNext}>Next</PrimaryButton>
                  </div>
                </div>
             )}

             {step === 3 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', animation: 'fadeIn 0.3s ease-out', textAlign: 'left' }}>
                  <KycInputField label="Address" required><KycTextInput value={kycData.address} onChange={e=>setKycData({...kycData, address: e.target.value})} placeholder="Enter Address" /></KycInputField>
                  <div style={{ display: 'flex', gap: '16px' }}>
                     <KycInputField label="Pincode" required><KycTextInput value={kycData.pincode} onChange={e=>setKycData({...kycData, pincode: e.target.value})} placeholder="Enter Pincode" /></KycInputField>
                     <KycInputField label="City" required><KycSelectInput value={kycData.city} onChange={e=>setKycData({...kycData, city: e.target.value})} options={['Kochi', 'Mumbai']} /></KycInputField>
                     <KycInputField label="State" required><KycTextInput value={kycData.state} disabled placeholder="State" /></KycInputField>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '8px' }}>
                    <SecondaryButton onClick={() => setStep(2)}>Back</SecondaryButton>
                    <PrimaryButton onClick={handleNext}>Next</PrimaryButton>
                  </div>
                </div>
              )}
              {step === 4 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', animation: 'fadeIn 0.3s ease-out', textAlign: 'left' }}>
                  <div style={{ display: 'flex', gap: '16px' }}>
                    <KycInputField label="GSTIN" required><KycTextInput value={kycData.gstin} onChange={e=>setKycData({...kycData, gstin: e.target.value})} placeholder="Enter GSTIN number" /></KycInputField>
                    <KycInputField label="PAN" required><KycTextInput value={kycData.pan} onChange={e=>setKycData({...kycData, pan: e.target.value})} placeholder="Enter PAN number" /></KycInputField>
                  </div>
                  <div style={{ display: 'flex', gap: '16px' }}>
                    <KycInputField label="TIN" optional><KycTextInput value={kycData.tin} onChange={e=>setKycData({...kycData, tin: e.target.value})} placeholder="Enter TIN number" /></KycInputField>
                    <KycInputField label="CIN" optional><KycTextInput value={kycData.cin} onChange={e=>setKycData({...kycData, cin: e.target.value})} placeholder="Enter CIN number" /></KycInputField>
                  </div>
                  <div style={{ display: 'flex', gap: '16px' }}>
                    <KycInputField label="Number of Employees" required><KycTextInput value={kycData.employees} onChange={e=>setKycData({...kycData, employees: e.target.value})} placeholder="Enter a number" /></KycInputField>
                    <KycInputField label="Number of years in Business" required><KycTextInput value={kycData.yearsInBiz} onChange={e=>setKycData({...kycData, yearsInBiz: e.target.value})} placeholder="Enter a number" /></KycInputField>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '8px' }}>
                    <SecondaryButton onClick={() => setStep(3)}>Back</SecondaryButton>
                    <PrimaryButton onClick={handleNext}>Next</PrimaryButton>
                  </div>
                </div>
              )}

             {step === 5 && !uploadMode && (
                <div style={{ display: 'flex', flexDirection: 'column', height: '100%', animation: 'fadeIn 0.3s ease-out' }}>
                   <div style={{ display: 'flex', gap: '32px', flex: 1, alignItems: 'stretch' }}>
                      {/* Option 1: Digilocker */}
                      <div style={{ 
                        flex: 1, backgroundColor: '#f9fafb', borderRadius: '20px', padding: '48px 32px', 
                        display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', 
                        border: '1px solid #f3f4f6', transition: 'all 0.3s ease', cursor: 'pointer'
                      }}
                      onMouseOver={e => { e.currentTarget.style.backgroundColor = '#ffffff'; e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.05)'; e.currentTarget.style.borderColor = '#3b82f6'; }}
                      onMouseOut={e => { e.currentTarget.style.backgroundColor = '#f9fafb'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = '#f3f4f6'; }}
                      >
                        <div style={{ width: '64px', height: '64px', backgroundColor: '#6366f1', borderRadius: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px', boxShadow: '0 8px 16px rgba(99, 102, 241, 0.2)' }}><CloudUpload color="white" size={32} /></div>
                        <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#111827', margin: '0 0 10px' }}>Verify via Digilocker</h3>
                        <p style={{ fontSize: '13px', color: '#6b7280', margin: '0 0 32px', lineHeight: '1.6', maxWidth: '200px' }}>Instant approval. No document upload required.</p>
                        <div style={{ marginTop: 'auto', width: '100%' }}>
                          <SecondaryButton onClick={startDigilockerVerification}><Upload size={14} style={{ marginRight: '8px' }} /> Connect Digilocker</SecondaryButton>
                        </div>
                      </div>

                      {/* Option 2: Upload Documents */}
                      <div style={{ 
                        flex: 1, backgroundColor: '#f9fafb', borderRadius: '20px', padding: '48px 32px', 
                        display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', 
                        border: '1px solid #f3f4f6', transition: 'all 0.3s ease', cursor: 'pointer'
                      }}
                      onMouseOver={e => { e.currentTarget.style.backgroundColor = '#ffffff'; e.currentTarget.style.boxShadow = '0 10px 25px rgba(0,0,0,0.05)'; e.currentTarget.style.borderColor = '#3b82f6'; }}
                      onMouseOut={e => { e.currentTarget.style.backgroundColor = '#f9fafb'; e.currentTarget.style.boxShadow = 'none'; e.currentTarget.style.borderColor = '#f3f4f6'; }}
                      >
                        <div style={{ width: '64px', height: '64px', backgroundColor: '#fcd34d', borderRadius: '18px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '24px', boxShadow: '0 8px 16px rgba(252, 211, 77, 0.2)' }}><Upload color="#92400e" size={32} /></div>
                        <h3 style={{ fontSize: '18px', fontWeight: '700', color: '#111827', margin: '0 0 10px' }}>Upload Documents</h3>
                        <p style={{ fontSize: '13px', color: '#6b7280', margin: '0 0 32px', lineHeight: '1.6', maxWidth: '200px' }}>Manually upload your business certificates.</p>
                        <div style={{ marginTop: 'auto', width: '100%' }}>
                          <SecondaryButton onClick={() => setUploadMode(true)}><Upload size={14} style={{ marginRight: '8px' }} /> Upload Files</SecondaryButton>
                        </div>
                      </div>
                   </div>
                </div>
              )}
              {step === 5 && uploadMode && (
                 <KycDocumentUploadStep handleNext={handleUploadSubmit} handleCancel={() => setUploadMode(false)} />
              )}
              {/* Transporter Vehicle Steps */}
              {step === 6 && isTransporter && (
                <VehicleProfileStep
                  vehicleData={vehicleData} setVehicleData={setVehicleData}
                  vehicleDocs={vehicleDocs} handleVehicleDocUpload={handleVehicleDocUpload} handleVehicleDocDelete={handleVehicleDocDelete}
                  onCreateProfile={handleNext} onBack={() => setStep(5)}
                />
              )}
              {step === 7 && isTransporter && (
                <VehicleDetailsStep vehicleDetails={vehicleDetails} setVehicleDetails={setVehicleDetails} onNext={handleNext} onBack={() => setStep(6)} />
              )}
              {step === 8 && isTransporter && (
                <VehicleDocUploadStep vehicleDocFiles={vehicleDocFiles} handleVehicleFileUpload={handleVehicleFileUpload} handleVehicleFileDelete={handleVehicleFileDelete} onNext={handleNext} onBack={() => setStep(7)} />
              )}
              {step === 9 && isTransporter && (
                <VehiclePictureUploadStep vehicleImages={vehicleImages} handleVehicleImageUpload={handleVehicleImageUpload} handleVehicleImageDelete={handleVehicleImageDelete} onNext={handleNext} onBack={() => setStep(8)} />
              )}

              {step === (reviewStep || 6) && !isTransporter && <KycReviewSubmitStep onFinalSubmit={onFinalSubmit} />}
              {step === (reviewStep || 10) && isTransporter && <KycReviewSubmitStep onFinalSubmit={onFinalSubmit} />}
              {step === (completionStep || 7) && !isTransporter && <KycCompletionStep method={verificationMethod} />}
              {step === (completionStep || 11) && isTransporter && <KycCompletionStep method={verificationMethod} />}
          </div></div>
       </div>
    </div>
  );
};
// --- LAYOUT STYLE 5 — Glassmorphism with Sidebar Nav ---
export const LayoutStyle5 = ({ 
  step, setStep, handleNext, kycData, setKycData, 
  mfaCode, setMfaCode, handleMfaChange, handleMfaKeyDown, mfaInputsRef, countdown, setCountdown, viewState, startDigilockerVerification, uploadMode, setUploadMode, verificationMethod, handleUploadSubmit, onFinalSubmit,
  role, vehicleData, setVehicleData, vehicleDocs, handleVehicleDocUpload, handleVehicleDocDelete,
  vehicleDetails, setVehicleDetails, vehicleDocFiles, handleVehicleFileUpload, handleVehicleFileDelete,
  vehicleImages, handleVehicleImageUpload, handleVehicleImageDelete,
  reviewStep, completionStep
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
          <div style={{ flex: 1, backgroundColor: '#ffffff', borderRadius: '20px', padding: '48px 52px', boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)' }}>
             {(step > 1 && step < (completionStep || 7)) && (
               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px' }}>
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
                           {step === 5 && 'Document Verification'}
                           {step === 6 && isTransporter && 'Add Vehicle Profile'}
                           {step === 7 && isTransporter && 'Enter Vehicle Details'}
                           {step === 8 && isTransporter && 'Upload Vehicle Documents'}
                           {step === 9 && isTransporter && 'Upload Vehicle Picture'}
                           {step === (reviewStep || 6) && !isTransporter && 'Review & Submit'}
                           {step === (reviewStep || 10) && isTransporter && 'Review & Submit'}
                        </h2>
                        <p style={{ fontSize: '13px', color: '#6b7280', margin: 0 }}>
                           {step === 2 && 'Enter your Basic company information'}
                           {step === 3 && 'Enter your registered office address'}
                           {step === 4 && 'Enter your Business Legal Details'}
                           {step === 5 && 'Choose a method to verify your business documents.'}
                           {step === 6 && isTransporter && 'Enter the your Vehicle Details'}
                           {step === 7 && isTransporter && 'Enter the your Vehicle Details'}
                           {step === 8 && isTransporter && 'Upload documents of your Vehicle Details'}
                           {step === 9 && isTransporter && 'Upload images of your Vehicle'}
                           {step === (reviewStep || 6) && !isTransporter && 'Please review your application details before final submission.'}
                           {step === (reviewStep || 10) && isTransporter && 'Please review your application details before final submission.'}
                        </p>
                     </div>
                  </div>
                  {/* Top Right Logo Icon */}
                  <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <span style={{ color: 'white', fontWeight: 'bold', fontSize: '18px' }}>&#8734;</span> 
                  </div>
               </div>
             )}
             
             {step === 0 && <KycEmailVerificationStep kycData={kycData} setKycData={setKycData} handleNext={handleNext} />}
             {step === 1 && <KycMfaVerificationStep mfaCode={mfaCode} handleMfaChange={handleMfaChange} handleMfaKeyDown={handleMfaKeyDown} mfaInputsRef={mfaInputsRef} countdown={countdown} setCountdown={setCountdown} viewState={viewState} />}
             {step === 2 && (
               <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', animation: 'fadeIn 0.3s ease-out' }}>
                  <div style={{ display: 'flex', gap: '24px' }}>
                     {/* Logo Section */}
                     <div style={{ flex: '0 0 140px', display: 'flex', flexDirection: 'column', gap: '8px', textAlign: 'left' }}>
                        <label style={{ fontSize: '11px', fontWeight: '600', color: '#111827' }}>Logo <span style={{ color: '#9ca3af', fontWeight: '400', fontStyle: 'italic' }}>(optional)</span></label>
                        <div style={{ width: '100%', height: '140px', borderRadius: '12px', border: '2px dashed #e5e7eb', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f9fafb', color: '#9ca3af', gap: '12px', cursor: 'pointer' }}>
                          <ImageIcon size={24} color="#d1d5db" />
                          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: '500', color: '#6b7280' }}><Upload size={14} /> Upload</div>
                        </div>
                     </div>
                     {/* Right Fields */}
                     <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '20px', textAlign: 'left' }}>
                        <KycInputField label="Legal Business Name" required><KycTextInput value={kycData.name} onChange={e=>setKycData({...kycData, name: e.target.value})} placeholder="e.g. ATX Holdings" /></KycInputField>
                        <KycInputField label="Contact Person Name" required><KycTextInput value={kycData.contactName} onChange={e=>setKycData({...kycData, contactName: e.target.value})} placeholder="e.g. John Doe" /></KycInputField>
                     </div>
                  </div>
                  <div style={{ textAlign: 'left' }}>
                    <KycInputField label="Business Activity" required>
                      <KycTextInput value={kycData.businessActivity} onChange={e=>setKycData({...kycData, businessActivity: e.target.value})} placeholder="Enter business activity" style={{ minHeight: '80px' }} />
                    </KycInputField>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                    <SecondaryButton onClick={() => setStep(1)}>Back</SecondaryButton>
                    <PrimaryButton onClick={handleNext}>Next</PrimaryButton>
                  </div>
               </div>
             )}
             {step === 3 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', animation: 'fadeIn 0.3s ease-out', textAlign: 'left' }}>
                  <KycInputField label="Address" required>
                    <KycTextInput value={kycData.address || ''} onChange={e => setKycData({...kycData, address: e.target.value})} placeholder="Enter Address" />
                  </KycInputField>
                  <div style={{ display: 'flex', gap: '16px' }}>
                    <div style={{ flex: 1 }}><KycInputField label="Pincode" required><KycTextInput value={kycData.pincode || ''} onChange={e => setKycData({...kycData, pincode: e.target.value})} placeholder="Enter Pincode" /></KycInputField></div>
                    <div style={{ flex: 1.5 }}><KycInputField label="City" required><KycSelectInput value={kycData.city || ''} onChange={e => setKycData({...kycData, city: e.target.value})} options={['Kochi', 'Mumbai']} /></KycInputField></div>
                    <div style={{ flex: 1.5 }}><KycInputField label="State" required><KycTextInput value={kycData.state || ''} onChange={e => setKycData({...kycData, state: e.target.value})} placeholder="Enter State" disabled /></KycInputField></div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '16px' }}>
                    <SecondaryButton onClick={() => setStep(2)}>Back</SecondaryButton>
                    <PrimaryButton onClick={handleNext}>Next</PrimaryButton>
                  </div>
                </div>
              )}
             {step === 4 && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', animation: 'fadeIn 0.3s ease-out', textAlign: 'left' }}>
                  <div style={{ display: 'flex', gap: '16px' }}>
                    <KycInputField label="GSTIN" required><KycTextInput value={kycData.gstin} onChange={e=>setKycData({...kycData, gstin: e.target.value})} placeholder="Enter GSTIN number" /></KycInputField>
                    <KycInputField label="PAN" required><KycTextInput value={kycData.pan} onChange={e=>setKycData({...kycData, pan: e.target.value})} placeholder="Enter PAN number" /></KycInputField>
                  </div>
                  <div style={{ display: 'flex', gap: '16px' }}>
                    <KycInputField label="TIN" optional><KycTextInput value={kycData.tin} onChange={e=>setKycData({...kycData, tin: e.target.value})} placeholder="Enter TIN number" /></KycInputField>
                    <KycInputField label="CIN" optional><KycTextInput value={kycData.cin} onChange={e=>setKycData({...kycData, cin: e.target.value})} placeholder="Enter CIN number" /></KycInputField>
                  </div>
                  <div style={{ display: 'flex', gap: '16px' }}>
                    <KycInputField label="Number of Employees" required><KycTextInput value={kycData.employees} onChange={e=>setKycData({...kycData, employees: e.target.value})} placeholder="Enter a number" /></KycInputField>
                    <KycInputField label="Number of years in Business" required><KycTextInput value={kycData.yearsInBiz} onChange={e=>setKycData({...kycData, yearsInBiz: e.target.value})} placeholder="Enter a number" /></KycInputField>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '8px' }}>
                    <SecondaryButton onClick={() => setStep(3)}>Back</SecondaryButton>
                    <PrimaryButton onClick={handleNext}>Next</PrimaryButton>
                  </div>
                </div>
              )}
             {step === 5 && !uploadMode && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '32px', animation: 'fadeIn 0.3s ease-out' }}>
                   <div style={{ display: 'flex', gap: '24px' }}>
                      {/* Option 1: Digilocker */}
                      <div style={{ flex: 1, backgroundColor: '#f9fafb', borderRadius: '16px', padding: '40px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', border: '1px solid #f3f4f6' }}>
                        <div style={{ width: '64px', height: '64px', backgroundColor: '#6366f1', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}><CloudUpload color="white" size={32} /></div>
                        <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#111827', margin: '0 0 8px' }}>Verify via Digilocker</h3>
                        <p style={{ fontSize: '12px', color: '#6b7280', margin: '0 0 24px' }}>Instant approval. No document upload required.</p>
                        <SecondaryButton onClick={startDigilockerVerification}><Upload size={14} style={{ marginRight: '8px' }} /> Connect Digilocker</SecondaryButton>
                      </div>
                      {/* Option 2: Upload Documents */}
                      <div style={{ flex: 1, backgroundColor: '#f9fafb', borderRadius: '16px', padding: '40px 24px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', border: '1px solid #f3f4f6' }}>
                        <div style={{ width: '64px', height: '64px', backgroundColor: '#fcd34d', borderRadius: '16px', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}><Upload color="#92400e" size={32} /></div>
                        <h3 style={{ fontSize: '18px', fontWeight: '600', color: '#111827', margin: '0 0 8px' }}>Upload Documents</h3>
                        <p style={{ fontSize: '12px', color: '#6b7280', margin: '0 0 24px' }}>Manually upload your certificates.</p>
                        <SecondaryButton onClick={() => setUploadMode(true)}><Upload size={14} style={{ marginRight: '8px' }} /> Upload Files</SecondaryButton>
                      </div>
                   </div>

                </div>
              )}
              {step === 5 && uploadMode && (
                 <KycDocumentUploadStep handleNext={handleUploadSubmit} handleCancel={() => setUploadMode(false)} />
              )}
              {/* Transporter Vehicle Steps */}
              {step === 6 && isTransporter && (
                <VehicleProfileStep
                  vehicleData={vehicleData} setVehicleData={setVehicleData}
                  vehicleDocs={vehicleDocs} handleVehicleDocUpload={handleVehicleDocUpload} handleVehicleDocDelete={handleVehicleDocDelete}
                  onCreateProfile={handleNext} onBack={() => setStep(5)}
                />
              )}
              {step === 7 && isTransporter && (
                <VehicleDetailsStep vehicleDetails={vehicleDetails} setVehicleDetails={setVehicleDetails} onNext={handleNext} onBack={() => setStep(6)} />
              )}
              {step === 8 && isTransporter && (
                <VehicleDocUploadStep vehicleDocFiles={vehicleDocFiles} handleVehicleFileUpload={handleVehicleFileUpload} handleVehicleFileDelete={handleVehicleFileDelete} onNext={handleNext} onBack={() => setStep(7)} />
              )}
              {step === 9 && isTransporter && (
                <VehiclePictureUploadStep vehicleImages={vehicleImages} handleVehicleImageUpload={handleVehicleImageUpload} handleVehicleImageDelete={handleVehicleImageDelete} onNext={handleNext} onBack={() => setStep(8)} />
              )}

              {step === (reviewStep || 6) && !isTransporter && <KycReviewSubmitStep onFinalSubmit={onFinalSubmit} />}
              {step === (reviewStep || 10) && isTransporter && <KycReviewSubmitStep onFinalSubmit={onFinalSubmit} />}
              {step === (completionStep || 7) && !isTransporter && <KycCompletionStep method={verificationMethod} />}
              {step === (completionStep || 11) && isTransporter && <KycCompletionStep method={verificationMethod} />}
          </div>
       </div>
    </div>
  );
};
