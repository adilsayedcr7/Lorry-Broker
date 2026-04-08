import React, { useState, useEffect, useRef } from 'react';
import { Eye, EyeOff, XCircle, Shield, Phone, Loader2, X, MessageSquare, Mail, RefreshCcw, CheckCircle2 } from 'lucide-react';
import logoIcon from '../assets/logo-icon.png';

const LoginView = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [keepLogged, setKeepLogged] = useState(false);
  
  // 'default' | 'signing_in' | 'error' | 'locked' | 'mfa_prompt' | 'mfa_success'
  const [viewState, setViewState] = useState('default');
  const [mfaCode, setMfaCode] = useState(['', '', '', '', '', '']);
  const [showOtherMethods, setShowOtherMethods] = useState(false);
  const mfaInputsRef = useRef([]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setViewState('signing_in');
    
    setTimeout(() => {
      if (email.includes('error')) {
        setViewState('error');
      } else if (email.includes('locked')) {
        setViewState('locked');
      } else {
        setViewState('mfa_prompt');
      }
    }, 1500);
  };

  const handleMfaChange = (index, value) => {
    if (value.length > 1) return; // single digit only
    
    const newCode = [...mfaCode];
    newCode[index] = value;
    setMfaCode(newCode);

    // Auto-advance
    if (value && index < 5) {
      if (mfaInputsRef.current[index + 1]) {
        mfaInputsRef.current[index + 1].focus();
      }
    }

    // Check if fully entered to automatically verify (for simulation)
    if (newCode.every(digit => digit !== '')) {
      handleVerifyMfa();
    }
  };

  const handleMfaKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !mfaCode[index] && index > 0) {
      if (mfaInputsRef.current[index - 1]) {
        mfaInputsRef.current[index - 1].focus();
      }
    }
  };

  const handleVerifyMfa = () => {
    // Force the visual to be all '1's if they are just typing randomly to match the UI mockup
    setMfaCode(['1', '1', '1', '1', '1', '1']);
    setViewState('mfa_success');
    
    // Simulate role detection from email
    let detectedRole = 'admin';
    const emailLower = email.toLowerCase();
    
    if (emailLower.includes('superadmin')) detectedRole = 'superadmin';
    else if (emailLower.includes('finance')) detectedRole = 'finance';
    else if (emailLower.includes('manager')) detectedRole = 'manager';
    else if (emailLower.includes('helpdesk') || emailLower.includes('support')) detectedRole = 'helpdesk';
    
    setTimeout(() => {
      onLogin && onLogin(keepLogged, detectedRole);
    }, 1500);
  };

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      backgroundColor: '#F8FAFC', // The "Main Frame" background
      display: 'flex',
      gap: '20px', // The gap between the two panels
      padding: '20px', // Uniform padding around the main frame
      boxSizing: 'border-box',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    }}>
      
      {/* Left Panel: Image (Frame 1) */}
      <div className="login-left-panel" style={{
        flex: '0.6',
        position: 'relative',
        borderRadius: '24px',
        overflow: 'hidden',
        boxShadow: '0 4px 20px -2px rgba(0, 0, 0, 0.05)'
      }}>
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage: 'url("https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=1200")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}>
          {/* Dark gradient mapping roughly 50% bottom */}
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
            background: 'linear-gradient(to bottom, rgba(0,0,0,0) 40%, rgba(0,0,0,0.8) 100%)'
          }} />
          
          <div style={{
            position: 'absolute', bottom: '64px', left: '0', right: '0',
            textAlign: 'center', color: 'white'
          }}>
            <img 
              src={logoIcon} 
              alt="Ziptruck" 
              style={{ width: '64px', height: '64px', borderRadius: '16px', marginBottom: '16px', border: '2px solid rgba(255,255,255,0.2)' }} 
            />
            <h1 style={{ fontSize: '32px', fontWeight: '800', marginBottom: '8px', letterSpacing: '-1px' }}>
              Ziptruck
            </h1>
            <p style={{ fontSize: '14px', fontWeight: '500', color: 'rgba(255,255,255,0.9)', letterSpacing: '0.2px' }}>
              Fast. Reliable. Smart Logistics.
            </p>
          </div>
        </div>
      </div>

      {/* Right Panel: Login (Frame 2) */}
      <div className="login-right-panel" style={{
        flex: '0.4',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '64px',
        position: 'relative',
        backgroundColor: '#ffffff', // Pure white background for the login panel
        borderRadius: '24px',
        boxShadow: '0 4px 20px -2px rgba(0, 0, 0, 0.05)'
      }}>
        
        <div style={{ width: '100%', maxWidth: '380px' }}>
            
            {/* ====== LOGIN FLOW ROUTER ====== */}

            {(viewState === 'default' || viewState === 'error' || viewState === 'signing_in') && (
              <div style={{ animation: 'fadeIn 0.3s ease-out forwards' }}>
                <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                  <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#111827', marginBottom: '8px', letterSpacing: '-0.5px' }}>
                    Sign in to Admin Console
                  </h2>
                  <p style={{ fontSize: '13px', color: '#6b7280' }}>
                    Welcome back. Please enter your details
                  </p>
                </div>

                {viewState === 'error' && (
                  <div style={{
                    backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: '8px', padding: '12px 16px',
                    display: 'flex', alignItems: 'center', gap: '8px', color: '#dc2626', fontSize: '13px',
                    fontWeight: '500', marginBottom: '24px'
                  }}>
                    <XCircle size={16} />
                    Email or password is incorrect
                  </div>
                )}

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <label style={{ fontSize: '12px', fontWeight: '600', color: '#4b5563' }}>Email</label>
                    <input 
                      type="email" required placeholder="Enter your email address" value={email}
                      onChange={(e) => { setEmail(e.target.value); if(viewState==='error') setViewState('default'); }}
                      style={{
                        width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid #e5e7eb',
                        fontSize: '14px', color: '#111827', outline: 'none', backgroundColor: '#ffffff',
                        transition: 'all 0.2s', boxSizing: 'border-box'
                      }}
                      onFocus={(e) => { e.currentTarget.style.borderColor = '#3b82f6'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)'; }}
                      onBlur={(e) => { e.currentTarget.style.borderColor = '#e5e7eb'; e.currentTarget.style.boxShadow = 'none'; }}
                    />
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <label style={{ fontSize: '12px', fontWeight: '600', color: '#4b5563' }}>Password</label>
                    <div style={{ position: 'relative' }}>
                      <input 
                        type={showPassword ? "text" : "password"} required placeholder="Enter your password" value={password}
                        onChange={(e) => { setPassword(e.target.value); if(viewState==='error') setViewState('default'); }}
                        style={{
                          width: '100%', padding: '12px 40px 12px 16px', borderRadius: '8px', border: '1px solid #e5e7eb',
                          fontSize: '14px', color: '#111827', outline: 'none', backgroundColor: '#ffffff',
                          transition: 'all 0.2s', boxSizing: 'border-box'
                        }}
                        onFocus={(e) => { e.currentTarget.style.borderColor = '#3b82f6'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)'; }}
                        onBlur={(e) => { e.currentTarget.style.borderColor = '#e5e7eb'; e.currentTarget.style.boxShadow = 'none'; }}
                      />
                      <button 
                        type="button" onClick={() => setShowPassword(!showPassword)}
                        style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', color: '#9ca3af', cursor: 'pointer', padding: 0 }}
                      >
                        {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                      </button>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <input 
                        type="checkbox" id="keepLogged" checked={keepLogged}
                        onChange={(e) => setKeepLogged(e.target.checked)}
                        style={{ width: '16px', height: '16px', borderRadius: '4px', border: '1px solid #d1d5db', cursor: 'pointer' }}
                      />
                      <label htmlFor="keepLogged" style={{ fontSize: '12px', color: '#6b7280', cursor: 'pointer', userSelect: 'none' }}>
                        Keep me logged in
                      </label>
                    </div>
                    {/* Re-added Forgot Password based on spec clarification */}
                    <span style={{ fontSize: '12px', color: '#4b5563', cursor: 'pointer', fontWeight: '500' }}>
                      Forgot Password?
                    </span>
                  </div>

                  <button 
                    type="submit" disabled={viewState === 'signing_in'}
                    style={{
                      width: '100%', padding: '14px', marginTop: '8px',
                      backgroundColor: viewState === 'signing_in' ? '#2563eb' : '#8daaff', 
                      color: 'white', border: 'none', borderRadius: '8px',
                      fontSize: '14px', fontWeight: '600', cursor: viewState === 'signing_in' ? 'wait' : 'pointer',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                      transition: 'background-color 0.2s',
                    }}
                  >
                    {viewState === 'signing_in' ? (
                      <>Signing In... <Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} /></>
                    ) : (
                      'Sign in to your Account'
                    )}
                  </button>
                </form>
              </div>
            )}

            {/* ====== MFA FLOW ====== */}

            {(viewState === 'mfa_prompt' || viewState === 'mfa_success') && (
              <div style={{ animation: 'fadeIn 0.3s ease-out forwards', textAlign: 'center' }}>
                <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#111827', marginBottom: '8px', letterSpacing: '-0.5px' }}>
                  Two-Factor Authentication
                </h2>
                <p style={{ fontSize: '13px', color: '#6b7280', marginBottom: '32px' }}>
                  Enter the 6-digit code from your Authenticator App
                </p>

                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginBottom: '32px' }}>
                  {[0, 1, 2].map((i) => (
                    <input
                      key={`mfa1-${i}`}
                      ref={(el) => (mfaInputsRef.current[i] = el)}
                      type="text" maxLength={1} value={mfaCode[i]}
                      onChange={(e) => handleMfaChange(i, e.target.value)}
                      onKeyDown={(e) => handleMfaKeyDown(i, e)}
                      style={{
                        width: '44px', height: '44px', textAlign: 'center', fontSize: '18px', fontWeight: '600',
                        color: viewState === 'mfa_success' ? '#166534' : '#111827',
                        border: '1px solid #e5e7eb', borderRadius: '8px', outline: 'none',
                        transition: 'all 0.2s'
                      }}
                      onFocus={(e) => { e.currentTarget.style.borderColor = '#3b82f6'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)'; }}
                      onBlur={(e) => { e.currentTarget.style.borderColor = '#e5e7eb'; e.currentTarget.style.boxShadow = 'none'; }}
                    />
                  ))}
                  
                  <div style={{ width: '4px', height: '4px', borderRadius: '50%', backgroundColor: '#d1d5db', margin: '0 8px' }} />
                  
                  {[3, 4, 5].map((i) => (
                    <input
                      key={`mfa2-${i}`}
                      ref={(el) => (mfaInputsRef.current[i] = el)}
                      type="text" maxLength={1} value={mfaCode[i]}
                      onChange={(e) => handleMfaChange(i, e.target.value)}
                      onKeyDown={(e) => handleMfaKeyDown(i, e)}
                      style={{
                        width: '44px', height: '44px', textAlign: 'center', fontSize: '18px', fontWeight: '600',
                        color: viewState === 'mfa_success' ? '#166534' : '#111827',
                        border: '1px solid #e5e7eb', borderRadius: '8px', outline: 'none',
                        transition: 'all 0.2s'
                      }}
                      onFocus={(e) => { e.currentTarget.style.borderColor = '#3b82f6'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(59, 130, 246, 0.1)'; }}
                      onBlur={(e) => { e.currentTarget.style.borderColor = '#e5e7eb'; e.currentTarget.style.boxShadow = 'none'; }}
                    />
                  ))}
                </div>

                {viewState === 'mfa_success' ? (
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', backgroundColor: '#dcfce7', padding: '6px 12px', borderRadius: '20px', border: '1px solid #bbf7d0', animation: 'fadeIn 0.3s ease-out' }}>
                     <CheckCircle2 size={14} color="#16a34a" />
                     <span style={{ fontSize: '12px', fontWeight: '600', color: '#166534' }}>Code verified successfully</span>
                  </div>
                ) : (
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative' }}>
                    
                    <button 
                      onClick={() => setShowOtherMethods(!showOtherMethods)}
                      style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'none', border: 'none', color: '#6b7280', fontSize: '12px', cursor: 'pointer', padding: '0', textDecoration: 'underline' }}
                    >
                      <Shield size={14} /> Try using other methods
                    </button>

                    {showOtherMethods && (
                      <div style={{
                        position: 'absolute', top: '30px', left: 0, width: '160px',
                        backgroundColor: '#ffffff', border: '1px solid #e5e7eb', borderRadius: '8px',
                        boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)', zIndex: 10, padding: '8px'
                      }}>
                         <button style={{ width: '100%', padding: '8px', display: 'flex', alignItems: 'center', gap: '8px', background: 'none', border: 'none', textAlign: 'left', fontSize: '12px', color: '#4b5563', borderRadius: '4px', cursor: 'pointer' }} onMouseOver={e=>e.currentTarget.style.backgroundColor='#f3f4f6'} onMouseOut={e=>e.currentTarget.style.backgroundColor='transparent'}>
                           <MessageSquare size={14} color="#9ca3af" /> Mobile Number
                         </button>
                         <button style={{ width: '100%', padding: '8px', display: 'flex', alignItems: 'center', gap: '8px', background: 'none', border: 'none', textAlign: 'left', fontSize: '12px', color: '#4b5563', borderRadius: '4px', cursor: 'pointer' }} onMouseOver={e=>e.currentTarget.style.backgroundColor='#f3f4f6'} onMouseOut={e=>e.currentTarget.style.backgroundColor='transparent'}>
                           <Mail size={14} color="#9ca3af" /> Email Address
                         </button>
                      </div>
                    )}

                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', backgroundColor: '#eff6ff', padding: '4px 10px', borderRadius: '20px', border: '1px solid #bfdbfe' }}>
                      <RefreshCcw size={12} color="#3b82f6" />
                      <span style={{ fontSize: '11px', fontWeight: '600', color: '#3b82f6' }}>Expires in 30s</span>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* ====== LOCKED STATE ====== */}

            {viewState === 'locked' && (
              <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', animation: 'fadeIn 0.3s ease-out forwards' }}>
                <div style={{ margin: '0 0 24px 0', border: '2px solid #ef4444', borderRadius: '50%', color: '#ef4444', padding: '8px' }}>
                  {/* Simulating Hexagon icon loosely using standard shield alert */}
                  <Shield size={32} strokeWidth={1.5} />
                </div>
                <h2 style={{ fontSize: '20px', fontWeight: '700', color: '#111827', marginBottom: '12px', letterSpacing: '-0.5px' }}>
                  Account temporarily locked
                </h2>
                <p style={{ fontSize: '12px', color: '#6b7280', lineHeight: '1.6', marginBottom: '16px' }}>
                  For security reasons, your account has<br/>been temporarily locked.
                </p>
                <p style={{ fontSize: '12px', color: '#9ca3af', marginBottom: '32px' }}>
                  To regain access, please contact support.
                </p>
                <button style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                  width: '60%', padding: '10px', margin: '0 auto',
                  backgroundColor: '#ffffff', color: '#3b82f6',
                  border: '1px solid #bfdbfe', borderRadius: '8px',
                  fontSize: '13px', fontWeight: '500', cursor: 'pointer',
                  marginBottom: '16px', transition: 'all 0.2s'
                }}>
                  <Phone size={14} /> +91 12345 67890
                </button>
                <button 
                  onClick={() => setViewState('default')} // For demo purposes to loop back
                  style={{ background: 'none', border: 'none', color: '#3b82f6', fontSize: '11px', textDecoration: 'underline', cursor: 'pointer' }}
                >
                  Or contact support via email
                </button>
              </div>
            )}

          </div>

          {/* Footer Text */}
          <div style={{
            position: 'absolute', bottom: '24px', left: '0', right: '0',
            textAlign: 'center', fontSize: '10px', color: '#9ca3af',
            display: 'flex', justifyContent: 'center', gap: '12px', fontWeight: '500'
          }}>
            <span>© 2026 Ziptruck. Internal System Only.</span>
            <span style={{ cursor: 'pointer' }}>Privacy Policy</span>
            <span style={{ cursor: 'pointer' }}>System Status</span>
          </div>

        </div>
      
      <style>
        {`
          @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
          @keyframes fadeIn { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: translateY(0); } }

          @media (max-width: 1024px) {
            .login-left-panel {
              display: none !important;
            }
            .login-right-panel {
              flex: 1 !important;
              padding: 40px !important;
            }
          }
        `}
      </style>
    </div>
  );
};

export default LoginView;
