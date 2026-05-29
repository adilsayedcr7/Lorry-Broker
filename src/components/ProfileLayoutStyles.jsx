import React, { useState } from 'react';
import { Loader2, Eye, EyeOff, Building2, Truck, ArrowLeft, Upload, ImageIcon, Check, ChevronRight, User, Lock, Layers } from 'lucide-react';
import loginHero1 from '../assets/login-hero-1.png';

// Shared reusable sub-components
export const InputField = ({ label, required, children }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
    <label style={{ fontSize: '12px', fontWeight: '600', color: '#3b82f6' }}>
      {label} {required && <span style={{ color: '#ef4444' }}>*</span>}
    </label>
    {children}
  </div>
);

export const TextInput = ({ value, onChange, placeholder, type = 'text', onFocus, onBlur, ...rest }) => (
  <input
    type={type} placeholder={placeholder} value={value} onChange={onChange}
    style={{
      width: '100%', padding: '12px 16px', borderRadius: '8px',
      border: '1px solid #e5e7eb', fontSize: '14px', color: '#111827',
      outline: 'none', backgroundColor: '#ffffff', transition: 'all 0.2s', boxSizing: 'border-box'
    }}
    onFocus={e => { e.currentTarget.style.borderColor = '#3b82f6'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(59,130,246,0.08)'; }}
    onBlur={e => { e.currentTarget.style.borderColor = '#e5e7eb'; e.currentTarget.style.boxShadow = 'none'; }}
    {...rest}
  />
);

export const PasswordInput = ({ value, onChange, placeholder, show, onToggle }) => (
  <div style={{ position: 'relative' }}>
    <input
      required type={show ? 'text' : 'password'} placeholder={placeholder}
      value={value} onChange={onChange}
      style={{
        width: '100%', padding: '12px 40px 12px 16px', borderRadius: '8px',
        border: '1px solid #e5e7eb', fontSize: '14px', color: '#111827',
        outline: 'none', backgroundColor: '#ffffff', transition: 'all 0.2s', boxSizing: 'border-box'
      }}
      onFocus={e => { e.currentTarget.style.borderColor = '#3b82f6'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(59,130,246,0.08)'; }}
      onBlur={e => { e.currentTarget.style.borderColor = '#e5e7eb'; e.currentTarget.style.boxShadow = 'none'; }}
    />
    <button type="button" onClick={onToggle} style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#9ca3af', display: 'flex', padding: 0 }}>
      {show ? <Eye size={16}/> : <EyeOff size={16}/>}
    </button>
  </div>
);

export const LogoUpload = ({ role, compact = false, onLogoChange, logoPreview }) => {
  const fileInputRef = React.useRef(null);
  const handleClick = () => fileInputRef.current?.click();
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file && onLogoChange) onLogoChange(file);
  };
  const w = compact ? '110px' : '130px';
  const h = compact ? '100px' : '120px';
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flexShrink: 0 }}>
      <label style={{ fontSize: '12px', fontWeight: '600', color: '#3b82f6' }}>
        {role === 'company' ? 'Company Logo' : 'Profile Picture'} <span style={{ color: '#9ca3af', fontWeight: '400', fontStyle: 'italic' }}>(optional)</span>
      </label>
      <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileChange} style={{ display: 'none' }} />
      <div
        onClick={handleClick}
        style={{
          width: w, height: h, borderRadius: '12px',
          border: logoPreview ? '2px solid #3b82f6' : '2px dashed #d1d5db',
          backgroundColor: logoPreview ? '#f0f7ff' : '#fafbfc',
          display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
          color: '#9ca3af', cursor: 'pointer', transition: 'all 0.2s', gap: '8px',
          overflow: 'hidden', position: 'relative'
        }}
        onMouseOver={e => { e.currentTarget.style.borderColor = '#3b82f6'; e.currentTarget.style.backgroundColor = '#f0f7ff'; }}
        onMouseOut={e => { if (!logoPreview) { e.currentTarget.style.borderColor = '#d1d5db'; e.currentTarget.style.backgroundColor = '#fafbfc'; } }}
      >
        {logoPreview ? (
          <img src={logoPreview} alt="Logo" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '10px' }} />
        ) : (
          <>
            <ImageIcon size={compact ? 20 : 24} color="#c4c9d4" strokeWidth={1.5} />
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: '500', color: '#6b7280' }}>
              <Upload size={14} color="#6b7280" />
              Upload
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export const PasswordCheckPills = ({ password }) => {
  const checks = [
    { label: 'Minimum 8 characters', met: password.length >= 8 },
    { label: '1 Uppercase', met: /[A-Z]/.test(password) },
    { label: '1 Lowercase', met: /[a-z]/.test(password) },
    { label: '1 Special character', met: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password) },
  ];
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
      {checks.map(rule => (
        <div key={rule.label} style={{
          display: 'flex', alignItems: 'center', gap: '6px',
          padding: '6px 14px', borderRadius: '8px',
          backgroundColor: rule.met ? '#ecfdf5' : '#f1f3f5',
          fontSize: '12px', fontWeight: '500',
          color: rule.met ? '#10b981' : '#8b95a5',
          transition: 'all 0.25s ease'
        }}>
          <Check size={13} strokeWidth={rule.met ? 2.5 : 1.8} />
          {rule.label}
        </div>
      ))}
    </div>
  );
};

// Keep backward compat alias
const PasswordChecks = PasswordCheckPills;

const TermsCheckbox = ({ checked, onChange }) => {
  const linkStyle = {
    color: '#3b82f6', fontWeight: '700', textDecoration: 'underline',
    textUnderlineOffset: '2px', cursor: 'pointer', transition: 'color 0.2s'
  };
  return (
    <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
      <input
        type="checkbox" id="terms-profile" checked={checked}
        onChange={onChange}
        style={{ marginTop: '3px', width: '16px', height: '16px', flexShrink: 0, cursor: 'pointer', accentColor: '#3b82f6' }}
      />
      <label htmlFor="terms-profile" style={{ fontSize: '13px', color: '#6b7280', lineHeight: '1.6' }}>
        I agree to the{' '}
        <a href="/terms-of-service" target="_blank" rel="noopener noreferrer" style={linkStyle}
          onClick={e => e.stopPropagation()}
          onMouseOver={e => e.currentTarget.style.color = '#1d4ed8'}
          onMouseOut={e => e.currentTarget.style.color = '#3b82f6'}
        >Terms of Service</a>
        {' '}and{' '}
        <a href="/privacy-policy" target="_blank" rel="noopener noreferrer" style={linkStyle}
          onClick={e => e.stopPropagation()}
          onMouseOver={e => e.currentTarget.style.color = '#1d4ed8'}
          onMouseOut={e => e.currentTarget.style.color = '#3b82f6'}
        >Privacy Policy</a>
        {' '}of Kerala Logistics. I declare that the business details provided are accurate and belong to my organization.
      </label>
    </div>
  );
};

const ProfileBadge = ({ role }) => (
  <div style={{ width: '32px', height: '32px', borderRadius: '8px', backgroundColor: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    {role === 'company' ? <Building2 size={16} color="#3b82f6" /> : <Truck size={16} color="#3b82f6" />}
  </div>
);

const BackButton = ({ onClick }) => (
  <button
    type="button" onClick={onClick}
    style={{
      padding: '12px 32px', backgroundColor: '#ffffff', color: '#3b82f6',
      border: '1px solid #bfdbfe', borderRadius: '8px', fontSize: '14px', fontWeight: '600',
      cursor: 'pointer', transition: 'all 0.2s'
    }}
    onMouseOver={e => { e.currentTarget.style.backgroundColor = '#eff6ff'; }}
    onMouseOut={e => { e.currentTarget.style.backgroundColor = '#ffffff'; }}
  >
    Back
  </button>
);

const NextButton = ({ viewState, label = 'Next' }) => (
  <button
    type="submit" disabled={viewState === 'signing_up'}
    style={{
      padding: '12px 32px',
      backgroundColor: viewState === 'signing_up' ? '#9ca3af' : '#8daaff',
      color: 'white', border: 'none', borderRadius: '8px', fontSize: '14px', fontWeight: '600',
      cursor: viewState === 'signing_up' ? 'not-allowed' : 'pointer',
      display: 'flex', alignItems: 'center', gap: '8px', transition: 'all 0.2s'
    }}
    onMouseOver={(e) => { if (viewState !== 'signing_up') e.currentTarget.style.backgroundColor = '#2563eb'; }}
    onMouseOut={(e) => { if (viewState !== 'signing_up') e.currentTarget.style.backgroundColor = '#8daaff'; }}
  >
    {viewState === 'signing_up' ? <><Loader2 size={16} className="animate-spin" /> Creating...</> : label}
  </button>
);

const Footer = () => (
  <div style={{
    textAlign: 'center', fontSize: '10px', color: '#9ca3af',
    display: 'flex', justifyContent: 'center', gap: '12px', fontWeight: '500',
    padding: '16px 0'
  }}>
    <span>© 2026 Ziptruck. Internal System Only.</span>
    <span style={{ cursor: 'pointer' }}>Privacy Policy</span>
    <span style={{ cursor: 'pointer' }}>System Status</span>
  </div>
);


// ========================================
// LAYOUT STYLE 1 — Improved Split Panel (visually grouped, centered)
// ========================================
export const LayoutStyle1 = ({ profile, setProfile, showPassword, setShowPassword, showConfirmPassword, setShowConfirmPassword, viewState, role, handleSubmitProfile, setStep, logoPreview, onLogoChange }) => {
  const fileInputRef = React.useRef(null);
  const handleFileClick = () => fileInputRef.current?.click();
  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file && onLogoChange) onLogoChange(file);
  };
  return (
    <div style={{ width: '100%', maxWidth: '640px', animation: 'fadeIn 0.3s ease-out', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
      {/* Header */}
      <div className="profile-header" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h2 className="profile-title" style={{ fontWeight: '600', color: '#111827', margin: 0, letterSpacing: '-0.5px' }}>Create your Profile</h2>
          <p className="profile-subtitle" style={{ color: '#9ca3af', fontWeight: '400' }}>Set up your business identity on Ziptruck</p>
        </div>
        <ProfileBadge role={role} />
      </div>

      <form onSubmit={handleSubmitProfile} className="profile-gap" style={{ display: 'flex', flexDirection: 'column' }}>
        {/* Section 1: Business Identity — grouped card */}
        <div className="profile-card" style={{
          backgroundColor: '#f8fafc', borderRadius: '14px',
          border: '1px solid #f1f5f9'
        }}>
          <div style={{ fontSize: '11px', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: '18px' }}>
            Business Identity
          </div>
          <div style={{ display: 'flex', gap: '28px', alignItems: 'flex-start' }}>
            {/* Logo upload */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flexShrink: 0 }}>
              <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileChange} style={{ display: 'none' }} />
              <div
                className="profile-logo"
                onClick={handleFileClick}
                style={{
                  borderRadius: '14px',
                  border: logoPreview ? '2px solid #3b82f6' : '2px dashed #d1d5db',
                  backgroundColor: logoPreview ? '#f0f7ff' : '#ffffff',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                  color: '#9ca3af', cursor: 'pointer', transition: 'all 0.2s', gap: '10px',
                  overflow: 'hidden'
                }}
                onMouseOver={e => { e.currentTarget.style.borderColor = '#3b82f6'; e.currentTarget.style.backgroundColor = '#f0f7ff'; }}
                onMouseOut={e => { if (!logoPreview) { e.currentTarget.style.borderColor = '#d1d5db'; e.currentTarget.style.backgroundColor = '#ffffff'; } }}
              >
                {logoPreview ? (
                  <img src={logoPreview} alt="Logo" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '12px' }} />
                ) : (
                  <>
                    <ImageIcon size={28} color="#c4c9d4" strokeWidth={1.5} />
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: '500', color: '#6b7280' }}>
                      <Upload size={14} color="#6b7280" />
                      Upload Logo
                    </div>
                  </>
                )}
              </div>
              <span style={{ fontSize: '10px', color: '#b0b7c3', textAlign: 'center' }}>(optional)</span>
            </div>

            {/* Business fields */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <InputField label="Legal Business Name" required>
                <TextInput required value={profile.name} onChange={e => setProfile({ ...profile, name: e.target.value })} placeholder="Enter business legal name" />
              </InputField>
              <InputField label="Contact Person Name" required>
                <TextInput required value={profile.contactName} onChange={e => setProfile({ ...profile, contactName: e.target.value })} placeholder="Full name of primary contact" />
              </InputField>
            </div>
          </div>
        </div>

        {/* Section 2: Security — grouped card */}
        <div className="profile-card" style={{
          backgroundColor: '#f8fafc', borderRadius: '14px',
          border: '1px solid #f1f5f9'
        }}>
          <div style={{ fontSize: '11px', fontWeight: '700', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.8px', marginBottom: '18px' }}>
            Account Security
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
            <InputField label="Create Password" required>
              <PasswordInput value={profile.password} onChange={e => setProfile({ ...profile, password: e.target.value })} placeholder="Enter your password" show={showPassword} onToggle={() => setShowPassword(!showPassword)} />
            </InputField>
            <InputField label="Confirm Password" required>
              <PasswordInput value={profile.confirmPassword} onChange={e => setProfile({ ...profile, confirmPassword: e.target.value })} placeholder="Re-enter password" show={showConfirmPassword} onToggle={() => setShowConfirmPassword(!showConfirmPassword)} />
            </InputField>
          </div>
          <div style={{ marginTop: '16px' }}>
            <PasswordCheckPills password={profile.password} />
          </div>
        </div>

        {/* Terms */}
        <TermsCheckbox checked={profile.agreeTerms} onChange={e => setProfile({ ...profile, agreeTerms: e.target.checked })} />

        {/* Action buttons */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '16px' }}>
          <BackButton onClick={() => setStep(4)} />
          <NextButton viewState={viewState} label="Create Account" />
        </div>
      </form>
    </div>
  );
};

