import React, { useState } from 'react';
import { Loader2, Eye, EyeOff, Building2, Truck, ArrowLeft, Upload, ImageIcon, Check, ChevronRight, User, Lock, Layers } from 'lucide-react';
import loginHero1 from '../assets/login-hero-1.png';

// Shared reusable sub-components
const InputField = ({ label, required, children }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
    <label style={{ fontSize: '12px', fontWeight: '600', color: '#3b82f6' }}>
      {label} {required && <span style={{ color: '#ef4444' }}>*</span>}
    </label>
    {children}
  </div>
);

const TextInput = ({ value, onChange, placeholder, type = 'text', onFocus, onBlur, ...rest }) => (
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

const PasswordInput = ({ value, onChange, placeholder, show, onToggle }) => (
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

const LogoUpload = ({ role, compact = false, onLogoChange, logoPreview }) => {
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

const PasswordCheckPills = ({ password }) => {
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
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '36px' }}>
        <div>
          <h2 style={{ fontSize: '26px', fontWeight: '600', color: '#111827', margin: 0, letterSpacing: '-0.5px' }}>Create your Profile</h2>
          <p style={{ fontSize: '13px', color: '#9ca3af', margin: '6px 0 0', fontWeight: '400' }}>Set up your business identity on Ziptruck</p>
        </div>
        <ProfileBadge role={role} />
      </div>

      <form onSubmit={handleSubmitProfile} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        {/* Section 1: Business Identity — grouped card */}
        <div style={{
          backgroundColor: '#f8fafc', borderRadius: '14px', padding: '24px',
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
                onClick={handleFileClick}
                style={{
                  width: '140px', height: '130px', borderRadius: '14px',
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
        <div style={{
          backgroundColor: '#f8fafc', borderRadius: '14px', padding: '24px',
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





// ========================================
// LAYOUT STYLE 3 — Floating Card (full-viewport, matches Figma)
// ========================================
export const LayoutStyle3 = ({ profile, setProfile, showPassword, setShowPassword, showConfirmPassword, setShowConfirmPassword, viewState, role, handleSubmitProfile, setStep, logoPreview, onLogoChange }) => {
  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 100,
      background: 'linear-gradient(135deg, #e8edf5 0%, #dce4f2 30%, #e2e8f0 60%, #f0f4fa 100%)',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      padding: '20px'
    }}>
      {/* Floating Card */}
      <div style={{
        backgroundColor: '#ffffff', borderRadius: '20px',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.08), 0 4px 16px rgba(0, 0, 0, 0.04)',
        padding: '48px 56px', width: '100%', maxWidth: '860px',
        animation: 'fadeIn 0.4s ease-out'
      }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '40px' }}>
          <h2 style={{ fontSize: '28px', fontWeight: '600', color: '#111827', margin: 0, letterSpacing: '-0.5px' }}>Create your Profile</h2>
          <ProfileBadge role={role} />
        </div>

        <form onSubmit={handleSubmitProfile} style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
          {/* Row 1: Logo + Business Name + Contact Name — 3 columns */}
          <div style={{ display: 'flex', gap: '28px', alignItems: 'flex-start' }}>
            <LogoUpload role={role} logoPreview={logoPreview} onLogoChange={onLogoChange} />
            <InputField label="Legal Business Name" required>
              <TextInput required value={profile.name} onChange={e => setProfile({ ...profile, name: e.target.value })} placeholder="Enter business legal name" />
            </InputField>
            <InputField label="Contact Person Name" required>
              <TextInput required value={profile.contactName} onChange={e => setProfile({ ...profile, contactName: e.target.value })} placeholder="Enter name" />
            </InputField>
          </div>

          {/* Row 2: Passwords */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
            <InputField label="Create Password" required>
              <PasswordInput value={profile.password} onChange={e => setProfile({ ...profile, password: e.target.value })} placeholder="Enter your password" show={showPassword} onToggle={() => setShowPassword(!showPassword)} />
            </InputField>
            <InputField label="Confirm Password" required>
              <PasswordInput value={profile.confirmPassword} onChange={e => setProfile({ ...profile, confirmPassword: e.target.value })} placeholder="Enter your password again" show={showConfirmPassword} onToggle={() => setShowConfirmPassword(!showConfirmPassword)} />
            </InputField>
          </div>

          {/* Password requirement pills */}
          <PasswordCheckPills password={profile.password} />

          {/* Terms */}
          <TermsCheckbox checked={profile.agreeTerms} onChange={e => setProfile({ ...profile, agreeTerms: e.target.checked })} />

          {/* Buttons */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
            <BackButton onClick={() => setStep(4)} />
            <NextButton viewState={viewState} label="Create Account" />
          </div>
        </form>
      </div>

      <Footer />
    </div>
  );
};


// ========================================
// LAYOUT STYLE 4 — 2-Step Floating Card with Image Pane
// ========================================
export const LayoutStyle4 = ({ profile, setProfile, showPassword, setShowPassword, showConfirmPassword, setShowConfirmPassword, viewState, role, handleSubmitProfile, setStep, slides, currentSlide, logoPreview, onLogoChange }) => {
  const [profileStep, setProfileStep] = useState(1); // 1: Business info, 2: Password

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 100,
      background: 'linear-gradient(135deg, #e8edf5 0%, #dce4f2 30%, #e2e8f0 60%, #f0f4fa 100%)',
      display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      padding: '20px'
    }}>
      <div style={{
        backgroundColor: '#ffffff', borderRadius: '20px',
        boxShadow: '0 20px 60px rgba(0, 0, 0, 0.08), 0 4px 16px rgba(0, 0, 0, 0.04)',
        display: 'flex', width: '100%', maxWidth: '900px', minHeight: '480px',
        animation: 'fadeIn 0.4s ease-out', overflow: 'hidden'
      }}>
        {/* Left Image Pane */}
        <div className="layout4-image-pane" style={{
          flex: '0 0 320px', position: 'relative', overflow: 'hidden',
          borderTopLeftRadius: '20px', borderBottomLeftRadius: '20px'
        }}>
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
            backgroundImage: `url("${loginHero1}")`,
            backgroundSize: 'cover', backgroundPosition: 'center',
          }}>
            <div style={{
              position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
              background: 'linear-gradient(to bottom, rgba(0,0,0,0) 30%, rgba(0,0,0,0.4) 60%, rgba(0,0,0,0.85) 100%)'
            }} />
            <div style={{
              position: 'absolute', bottom: '40px', left: '0', right: '0',
              textAlign: 'center', color: 'white', padding: '0 30px',
            }}>
              <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '8px', lineHeight: '1.3' }}>Lorry Broker</h3>
              <p style={{ fontSize: '12px', fontWeight: '400', color: 'rgba(255,255,255,0.8)', margin: 0 }}>
                Connecting Freight. Delivering the Future.
              </p>
            </div>
          </div>
        </div>

        {/* Right Content Pane */}
        <div style={{ flex: 1, padding: '48px 52px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '40px' }}>
            <h2 style={{ fontSize: '24px', fontWeight: '600', color: '#111827', margin: 0, letterSpacing: '-0.5px' }}>
              {profileStep === 1 ? 'Create your Profile' : 'Create your Password'}
            </h2>
            <ProfileBadge role={role} />
          </div>

          {/* Step indicators */}
          <div style={{ display: 'flex', gap: '8px', marginBottom: '32px' }}>
            <div style={{ flex: 1, height: '3px', borderRadius: '2px', backgroundColor: '#3b82f6', transition: 'all 0.3s' }} />
            <div style={{ flex: 1, height: '3px', borderRadius: '2px', backgroundColor: profileStep === 2 ? '#3b82f6' : '#e5e7eb', transition: 'all 0.3s' }} />
          </div>

          {profileStep === 1 ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', animation: 'fadeIn 0.3s ease-out' }}>
              <div style={{ display: 'flex', gap: '28px', alignItems: 'flex-start' }}>
                <LogoUpload role={role} compact logoPreview={logoPreview} onLogoChange={onLogoChange} />
                <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <InputField label="Legal Business Name" required>
                    <TextInput required value={profile.name} onChange={e => setProfile({ ...profile, name: e.target.value })} placeholder="Enter business legal name" />
                  </InputField>
                  <InputField label="Contact Person Name" required>
                    <TextInput required value={profile.contactName} onChange={e => setProfile({ ...profile, contactName: e.target.value })} placeholder="Enter name" />
                  </InputField>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '12px' }}>
                <BackButton onClick={() => setStep(4)} />
                <button
                  type="button" onClick={() => setProfileStep(2)}
                  style={{
                    padding: '12px 32px', backgroundColor: '#8daaff',
                    color: 'white', border: 'none', borderRadius: '8px', fontSize: '14px', fontWeight: '600',
                    cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', transition: 'all 0.2s'
                  }}
                  onMouseOver={e => e.currentTarget.style.backgroundColor = '#2563eb'}
                  onMouseOut={e => e.currentTarget.style.backgroundColor = '#8daaff'}
                >
                  Next <ChevronRight size={16} />
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmitProfile} style={{ display: 'flex', flexDirection: 'column', gap: '24px', animation: 'fadeIn 0.3s ease-out' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <InputField label="Create Password" required>
                  <PasswordInput value={profile.password} onChange={e => setProfile({ ...profile, password: e.target.value })} placeholder="Enter your password" show={showPassword} onToggle={() => setShowPassword(!showPassword)} />
                </InputField>
                <InputField label="Confirm Password" required>
                  <PasswordInput value={profile.confirmPassword} onChange={e => setProfile({ ...profile, confirmPassword: e.target.value })} placeholder="Enter your password again" show={showConfirmPassword} onToggle={() => setShowConfirmPassword(!showConfirmPassword)} />
                </InputField>
              </div>
              <PasswordChecks password={profile.password} />

              <TermsCheckbox checked={profile.agreeTerms} onChange={e => setProfile({ ...profile, agreeTerms: e.target.checked })} />

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '4px' }}>
                <BackButton onClick={() => setProfileStep(1)} />
                <NextButton viewState={viewState} label="Create Account" />
              </div>
            </form>
          )}
        </div>
      </div>

      <Footer />
      <style>{`
        @media (max-width: 768px) {
          .layout4-image-pane { display: none !important; }
        }
      `}</style>
    </div>
  );
};


// ========================================
// LAYOUT STYLE 5 — Creative: Glassmorphism Stepper Card
// ========================================
export const LayoutStyle5 = ({ profile, setProfile, showPassword, setShowPassword, showConfirmPassword, setShowConfirmPassword, viewState, role, handleSubmitProfile, setStep, logoPreview, onLogoChange }) => {
  const [activeSection, setActiveSection] = useState('business'); // 'business' | 'security'
  
  const sectionTabs = [
    { id: 'business', label: 'Business Details', icon: User, desc: 'Your company information' },
    { id: 'security', label: 'Security', icon: Lock, desc: 'Password & Terms' },
  ];

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 100,
      background: 'linear-gradient(160deg, #0f172a 0%, #1e293b 40%, #334155 100%)',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      padding: '20px', overflow: 'auto'
    }}>
      {/* Decorative orbs */}
      <div style={{ position: 'absolute', top: '10%', left: '15%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(59,130,246,0.15) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: '10%', right: '15%', width: '250px', height: '250px', background: 'radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />

      <div style={{
        width: '100%', maxWidth: '960px',
        display: 'flex', gap: '24px',
        animation: 'fadeIn 0.4s ease-out'
      }}>
        {/* Left: Section Navigation */}
        <div className="layout5-nav" style={{
          flex: '0 0 260px', display: 'flex', flexDirection: 'column', gap: '16px',
          backgroundColor: 'rgba(255,255,255,0.06)',
          border: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '20px',
          padding: '28px 24px',
          backdropFilter: 'blur(12px)'
        }}>
          {/* Back button */}
          <button
            type="button" onClick={() => setStep(4)}
            style={{
              width: '40px', height: '40px', borderRadius: '10px',
              border: '1px solid rgba(255,255,255,0.1)', backgroundColor: 'rgba(255,255,255,0.05)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', transition: 'all 0.2s', color: 'rgba(255,255,255,0.6)', marginBottom: '8px'
            }}
            onMouseOver={e => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.borderColor = 'rgba(59,130,246,0.4)'; }}
            onMouseOut={e => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.05)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; }}
          >
            <ArrowLeft size={18} />
          </button>

          <div>
            <h2 style={{ fontSize: '22px', fontWeight: '600', color: '#ffffff', margin: '0 0 4px', letterSpacing: '-0.3px' }}>Create your Profile</h2>
            <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)', margin: 0 }}>Complete the steps below</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '12px' }}>
            {sectionTabs.map(tab => {
              const Icon = tab.icon;
              const active = activeSection === tab.id;
              return (
                <button
                  key={tab.id} type="button"
                  onClick={() => setActiveSection(tab.id)}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '14px', padding: '14px 16px',
                    backgroundColor: active ? 'rgba(59,130,246,0.15)' : 'transparent',
                    border: active ? '1px solid rgba(59,130,246,0.25)' : '1px solid transparent',
                    borderRadius: '12px', cursor: 'pointer', transition: 'all 0.2s', textAlign: 'left'
                  }}
                  onMouseOver={e => { if (!active) e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.04)'; }}
                  onMouseOut={e => { if (!active) e.currentTarget.style.backgroundColor = 'transparent'; }}
                >
                  <div style={{
                    width: '36px', height: '36px', borderRadius: '10px',
                    backgroundColor: active ? 'rgba(59,130,246,0.2)' : 'rgba(255,255,255,0.06)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                  }}>
                    <Icon size={16} color={active ? '#60a5fa' : 'rgba(255,255,255,0.4)'} />
                  </div>
                  <div>
                    <div style={{ fontSize: '13px', fontWeight: '600', color: active ? '#ffffff' : 'rgba(255,255,255,0.6)' }}>{tab.label}</div>
                    <div style={{ fontSize: '11px', color: active ? 'rgba(255,255,255,0.5)' : 'rgba(255,255,255,0.3)', marginTop: '2px' }}>{tab.desc}</div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Progress */}
          <div style={{ marginTop: 'auto', paddingTop: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
              <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.4)' }}>Progress</span>
              <span style={{ fontSize: '11px', color: 'rgba(255,255,255,0.5)', fontWeight: '600' }}>
                {activeSection === 'business' ? '50%' : '100%'}
              </span>
            </div>
            <div style={{ height: '4px', backgroundColor: 'rgba(255,255,255,0.08)', borderRadius: '2px' }}>
              <div style={{
                height: '100%', borderRadius: '2px',
                backgroundColor: '#3b82f6', transition: 'width 0.4s ease',
                width: activeSection === 'business' ? '50%' : '100%'
              }} />
            </div>
          </div>
        </div>

        {/* Right: Form Card */}
        <div style={{
          flex: 1, backgroundColor: '#ffffff', borderRadius: '20px',
          padding: '48px 52px',
          boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)'
        }}>
          {activeSection === 'business' ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '28px', animation: 'fadeIn 0.3s ease-out' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '8px' }}>
                <div>
                  <h3 style={{ fontSize: '20px', fontWeight: '600', color: '#111827', margin: '0 0 4px' }}>Business Details</h3>
                  <p style={{ fontSize: '13px', color: '#9ca3af', margin: 0 }}>Tell us about your organization</p>
                </div>
                <ProfileBadge role={role} />
              </div>

              <div style={{ display: 'flex', justifyContent: 'center' }}>
                <LogoUpload role={role} logoPreview={logoPreview} onLogoChange={onLogoChange} />
              </div>

              <InputField label="Legal Business Name" required>
                <TextInput required value={profile.name} onChange={e => setProfile({ ...profile, name: e.target.value })} placeholder="Enter business legal name" />
              </InputField>
              <InputField label="Contact Person Name" required>
                <TextInput required value={profile.contactName} onChange={e => setProfile({ ...profile, contactName: e.target.value })} placeholder="Enter name" />
              </InputField>

              <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                <button
                  type="button" onClick={() => setActiveSection('security')}
                  style={{
                    padding: '12px 28px', backgroundColor: '#3b82f6',
                    color: 'white', border: 'none', borderRadius: '10px', fontSize: '14px', fontWeight: '600',
                    cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', transition: 'all 0.2s'
                  }}
                  onMouseOver={e => e.currentTarget.style.backgroundColor = '#2563eb'}
                  onMouseOut={e => e.currentTarget.style.backgroundColor = '#3b82f6'}
                >
                  Continue <ChevronRight size={16} />
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmitProfile} style={{ display: 'flex', flexDirection: 'column', gap: '28px', animation: 'fadeIn 0.3s ease-out' }}>
              <div>
                <h3 style={{ fontSize: '20px', fontWeight: '600', color: '#111827', margin: '0 0 4px' }}>Security Setup</h3>
                <p style={{ fontSize: '13px', color: '#9ca3af', margin: 0 }}>Create a strong password for your account</p>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                <InputField label="Create Password" required>
                  <PasswordInput value={profile.password} onChange={e => setProfile({ ...profile, password: e.target.value })} placeholder="Enter your password" show={showPassword} onToggle={() => setShowPassword(!showPassword)} />
                </InputField>
                <InputField label="Confirm Password" required>
                  <PasswordInput value={profile.confirmPassword} onChange={e => setProfile({ ...profile, confirmPassword: e.target.value })} placeholder="Confirm password" show={showConfirmPassword} onToggle={() => setShowConfirmPassword(!showConfirmPassword)} />
                </InputField>
              </div>
              <PasswordChecks password={profile.password} />

              <TermsCheckbox checked={profile.agreeTerms} onChange={e => setProfile({ ...profile, agreeTerms: e.target.checked })} />

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                <button
                  type="button" onClick={() => setActiveSection('business')}
                  style={{
                    padding: '12px 28px', backgroundColor: 'transparent', color: '#6b7280',
                    border: '1px solid #e5e7eb', borderRadius: '10px', fontSize: '14px', fontWeight: '600',
                    cursor: 'pointer', transition: 'all 0.2s'
                  }}
                  onMouseOver={e => e.currentTarget.style.backgroundColor = '#f9fafb'}
                  onMouseOut={e => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  Back
                </button>
                <NextButton viewState={viewState} label="Create Account" />
              </div>
            </form>
          )}
        </div>
      </div>

      {/* Footer */}
      <div style={{
        position: 'absolute', bottom: '16px', left: '0', right: '0',
        textAlign: 'center', fontSize: '10px', color: 'rgba(255,255,255,0.35)',
        display: 'flex', justifyContent: 'center', gap: '12px', fontWeight: '500'
      }}>
        <span>© 2026 Ziptruck. Internal System Only.</span>
        <span style={{ cursor: 'pointer' }}>Privacy Policy</span>
        <span style={{ cursor: 'pointer' }}>System Status</span>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .layout5-nav { display: none !important; }
        }
      `}</style>
    </div>
  );
};
