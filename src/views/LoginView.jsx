import React, { useState, useEffect, useRef } from 'react';
import { Eye, EyeOff, XCircle, Shield, Phone, Loader2, X, MessageSquare, Mail, RefreshCcw, CheckCircle2, Sun, Moon } from 'lucide-react';
import logoIcon from '../assets/logo-icon.png';

const LoginView = ({ onLogin, isDarkMode, toggleTheme }) => {
  const theme = isDarkMode ? 'dark' : 'light';
  const setTheme = toggleTheme;
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [keepLogged, setKeepLogged] = useState(false);
  
  // 'default' | 'signing_in' | 'error' | 'locked' | 'mfa_prompt' | 'mfa_success'
  const [viewState, setViewState] = useState('default');
  const [mfaCode, setMfaCode] = useState(['', '', '', '', '', '']);
  const [showOtherMethods, setShowOtherMethods] = useState(false);
  const mfaInputsRef = useRef([]);

  const colors = {
    bg: isDarkMode ? '#020617' : '#F8FAFC',
    panel: isDarkMode ? '#0f172a' : '#ffffff',
    text: isDarkMode ? '#F8FAFC' : '#111827',
    textSecondary: isDarkMode ? '#94a3b8' : '#64748b',
    textLabel: isDarkMode ? '#cbd5e1' : '#334155',
    border: isDarkMode ? '#334155' : '#e2e8f0',
    inputBg: isDarkMode ? '#1e293b' : '#ffffff',
    accent: isDarkMode ? '#3b82f6' : '#2563eb',
    hoverAccent: isDarkMode ? '#60a5fa' : '#1d4ed8',
    toggleBg: isDarkMode ? '#1e293b' : '#f1f5f9', 
    toggleActiveBg: isDarkMode ? '#334155' : '#ffffff',
    mutedBg: isDarkMode ? '#1e293b' : '#f8fafc',
    disabledBg: isDarkMode ? '#1e293b' : '#bfdbfe', 
    disabledText: isDarkMode ? '#475569' : '#ffffff',
    successBg: isDarkMode ? 'rgba(16, 185, 129, 0.1)' : '#ecfdf5',
    successText: isDarkMode ? '#34d399' : '#10b981'
  };
  
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const isFormValid = isEmailValid && password.length > 0;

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
      backgroundColor: colors.bg, // The "Main Frame" background
      display: 'flex',
      gap: '20px', // The gap between the two panels
      padding: '20px', // Uniform padding around the main frame
      boxSizing: 'border-box',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      transition: 'all 0.3s ease'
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
            <h1 style={{ fontSize: '32px', fontWeight: '600', marginBottom: '8px', letterSpacing: '-1px' }}>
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
        backgroundColor: colors.panel, // Pure white background for the login panel
        borderRadius: '24px',
        boxShadow: theme === 'light' ? '0 4px 20px -2px rgba(0, 0, 0, 0.05)' : 'none',
        transition: 'all 0.3s ease'
      }}>
        
        {/* Theme Switcher Button */}
        <button 
          onClick={toggleTheme}
          type="button"
          style={{
            position: 'absolute', top: '24px', right: '24px', width: '40px', height: '40px',
            borderRadius: '50%', border: `1px solid ${colors.border}`, backgroundColor: colors.panel,
            display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer',
            transition: 'all 0.2s', color: colors.textSecondary, zIndex: 10
          }}
          onMouseOver={e=>e.currentTarget.style.borderColor = colors.accent}
          onMouseOut={e=>e.currentTarget.style.borderColor = colors.border}
        >
          {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
        </button>
        
        <div style={{ width: '100%', maxWidth: '380px' }}>
            
            {/* ====== LOGIN FLOW ROUTER ====== */}

            {(viewState === 'default' || viewState === 'error' || viewState === 'signing_in') && (
              <div style={{ animation: 'fadeIn 0.3s ease-out forwards' }}>
                <div style={{ textAlign: 'center', marginBottom: '32px' }}>
                  <h2 style={{ fontSize: '24px', fontWeight: '600', color: colors.text, marginBottom: '8px', letterSpacing: '-0.5px' }}>
                    Sign in to Admin Console
                  </h2>
                  <p style={{ fontSize: '13px', color: colors.textSecondary }}>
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
                    <label style={{ fontSize: '12px', fontWeight: '600', color: colors.textLabel }}>Email</label>
                    <input 
                      type="email" required placeholder="Enter your email address" value={email}
                      onChange={(e) => { setEmail(e.target.value); if(viewState==='error') setViewState('default'); }}
                      style={{
                        width: '100%', padding: '12px 16px', borderRadius: '12px', border: `1px solid ${colors.border}`,
                        fontSize: '14px', color: colors.text, outline: 'none', backgroundColor: colors.inputBg,
                        transition: 'all 0.2s', boxSizing: 'border-box', backgroundClip: 'padding-box'
                      }}
                      onFocus={(e) => { e.currentTarget.style.borderColor = colors.accent; e.currentTarget.style.boxShadow = `0 0 0 3px ${colors.accent + '20'}`; }}
                      onBlur={(e) => { e.currentTarget.style.borderColor = colors.border; e.currentTarget.style.boxShadow = 'none'; }}
                    />
                  </div>

                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <label style={{ fontSize: '12px', fontWeight: '600', color: colors.textLabel }}>Password</label>
                    <div style={{ position: 'relative' }}>
                      <input 
                        type={showPassword ? "text" : "password"} required placeholder="Enter your password" value={password}
                        onChange={(e) => { setPassword(e.target.value); if(viewState==='error') setViewState('default'); }}
                        style={{
                          width: '100%', padding: '12px 40px 12px 16px', borderRadius: '12px', border: `1px solid ${colors.border}`,
                          fontSize: '14px', color: colors.text, outline: 'none', backgroundColor: colors.inputBg,
                          transition: 'all 0.2s', boxSizing: 'border-box', backgroundClip: 'padding-box'
                        }}
                        onFocus={(e) => { e.currentTarget.style.borderColor = colors.accent; e.currentTarget.style.boxShadow = `0 0 0 3px ${colors.accent + '20'}`; }}
                        onBlur={(e) => { e.currentTarget.style.borderColor = colors.border; e.currentTarget.style.boxShadow = 'none'; }}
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
                        className="custom-checkbox"
                      />
                      <label htmlFor="keepLogged" style={{ fontSize: '12px', color: colors.textSecondary, cursor: 'pointer', userSelect: 'none' }}>
                        Keep me logged in
                      </label>
                    </div>
                    {/* Re-added Forgot Password based on spec clarification */}
                    <span style={{ fontSize: '12px', color: colors.textSecondary, cursor: 'pointer', fontWeight: '500' }}>
                      Forgot Password?
                    </span>
                  </div>

              <button 
                type="submit" 
                disabled={viewState === 'signing_in' || !isFormValid}
                style={{
                  width: '100%', padding: '14px', marginTop: '8px',
                  backgroundColor: viewState === 'signing_in' ? colors.hoverAccent : (isFormValid ? colors.accent : colors.disabledBg), 
                  color: isFormValid ? 'white' : colors.disabledText, border: 'none', borderRadius: '12px',
                  fontSize: '14px', fontWeight: '600', 
                  cursor: viewState === 'signing_in' ? 'wait' : (isFormValid ? 'pointer' : 'not-allowed'),
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                  transition: 'all 0.2s'
                }}
                    onMouseOver={(e) => { if(viewState !== 'signing_in' && isFormValid) e.currentTarget.style.backgroundColor = colors.hoverAccent; }}
                    onMouseOut={(e) => { if(viewState !== 'signing_in' && isFormValid) e.currentTarget.style.backgroundColor = colors.accent; }}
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
              <div style={{ animation: 'fadeIn 0.3s ease-out forwards', textAlign: 'center', width: '100%', maxWidth: '440px', margin: '0 auto' }}>
                <h2 style={{ fontSize: '28px', fontWeight: '600', color: colors.text, marginBottom: '12px', letterSpacing: '-1px' }}>
                  Two-Factor Authentication
                </h2>
                <p style={{ fontSize: '15px', color: colors.textSecondary, marginBottom: '40px', fontWeight: '400' }}>
                  Enter the 6-digit code from your Authenticator App
                </p>

                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', position: 'relative' }}>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px', marginBottom: '40px' }}>
                    
                    {/* Group 1: Digits 0-2 */}
                    <div style={{ display: 'flex', border: `1px solid ${colors.border}`, borderRadius: '16px', overflow: 'hidden', backgroundColor: colors.inputBg, boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
                      {[0, 1, 2].map((i) => (
                        <input
                          key={`mfa1-${i}`}
                          ref={(el) => (mfaInputsRef.current[i] = el)}
                          type="text" maxLength={1} value={mfaCode[i]}
                          onChange={(e) => handleMfaChange(i, e.target.value)}
                          onKeyDown={(e) => handleMfaKeyDown(i, e)}
                          style={{
                            width: '56px', height: '64px', textAlign: 'center', fontSize: '24px', fontWeight: '600',
                            color: colors.text,
                            border: 'none', borderRight: i < 2 ? `1px solid ${colors.border}` : 'none', outline: 'none',
                            transition: 'all 0.2s', backgroundColor: 'transparent'
                          }}
                          onFocus={(e) => { e.currentTarget.parentElement.style.borderColor = colors.accent; e.currentTarget.parentElement.style.boxShadow = `0 0 0 4px ${colors.accent + '20'}`; }}
                          onBlur={(e) => { e.currentTarget.parentElement.style.borderColor = colors.border; e.currentTarget.parentElement.style.boxShadow = '0 1px 2px rgba(0,0,0,0.05)'; }}
                        />
                      ))}
                    </div>
                    
                    {/* Central Separator */}
                    <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#cbd5e1' }} />
                    
                    {/* Group 2: Digits 3-5 */}
                    <div style={{ display: 'flex', border: `1px solid ${colors.border}`, borderRadius: '16px', overflow: 'hidden', backgroundColor: colors.inputBg, boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
                      {[3, 4, 5].map((i) => (
                        <input
                          key={`mfa2-${i}`}
                          ref={(el) => (mfaInputsRef.current[i] = el)}
                          type="text" maxLength={1} value={mfaCode[i]}
                          onChange={(e) => handleMfaChange(i, e.target.value)}
                          onKeyDown={(e) => handleMfaKeyDown(i, e)}
                          style={{
                            width: '56px', height: '64px', textAlign: 'center', fontSize: '24px', fontWeight: '600',
                            color: colors.text,
                            border: 'none', borderRight: i < 5 ? `1px solid ${colors.border}` : 'none', outline: 'none',
                            transition: 'all 0.2s', backgroundColor: 'transparent'
                          }}
                          onFocus={(e) => { e.currentTarget.parentElement.style.borderColor = colors.accent; e.currentTarget.parentElement.style.boxShadow = `0 0 0 4px ${colors.accent + '20'}`; }}
                          onBlur={(e) => { e.currentTarget.parentElement.style.borderColor = colors.border; e.currentTarget.parentElement.style.boxShadow = '0 1px 2px rgba(0,0,0,0.05)'; }}
                        />
                      ))}
                    </div>
                  </div>

                  {viewState === 'mfa_success' ? (
                    <div style={{
                      display: 'inline-flex', alignItems: 'center', gap: '8px',
                      padding: '10px 24px', backgroundColor: colors.successBg, borderRadius: '30px',
                      border: `1px solid ${theme === 'dark' ? 'rgba(52, 211, 153, 0.2)' : '#d1fae5'}`,
                      animation: 'fadeIn 0.4s ease-out'
                    }}>
                      <CheckCircle2 size={18} color={colors.successText} />
                      <span style={{ fontSize: '14px', fontWeight: '600', color: colors.successText }}>Code verified successfully</span>
                    </div>
                  ) : (
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', position: 'relative', marginTop: '4px' }}>
                      
                      <button 
                        onClick={() => setShowOtherMethods(!showOtherMethods)}
                        style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'none', border: 'none', color: colors.textSecondary, fontSize: '13px', fontWeight: '500', cursor: 'pointer', padding: '0', textDecoration: 'underline' }}
                      >
                        <Shield size={15} /> Try using other methods
                      </button>

                      {showOtherMethods && (
                        <div style={{
                          position: 'absolute', top: '32px', left: 0, width: '180px',
                          backgroundColor: colors.panel, border: `1px solid ${colors.border}`, borderRadius: '12px',
                          boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', zIndex: 10, padding: '8px', textAlign: 'left'
                        }}>
                           <button style={{ width: '100%', padding: '10px', display: 'flex', alignItems: 'center', gap: '10px', background: 'none', border: 'none', textAlign: 'left', fontSize: '13px', color: colors.text, borderRadius: '8px', cursor: 'pointer' }} onMouseOver={e=>e.currentTarget.style.backgroundColor=colors.mutedBg} onMouseOut={e=>e.currentTarget.style.backgroundColor='transparent'}>
                             <MessageSquare size={14} color="#9ca3af" /> Mobile Number
                           </button>
                           <button style={{ width: '100%', padding: '10px', display: 'flex', alignItems: 'center', gap: '10px', background: 'none', border: 'none', textAlign: 'left', fontSize: '13px', color: colors.text, borderRadius: '8px', cursor: 'pointer' }} onMouseOver={e=>e.currentTarget.style.backgroundColor=colors.mutedBg} onMouseOut={e=>e.currentTarget.style.backgroundColor='transparent'}>
                             <Mail size={14} color="#9ca3af" /> Email Address
                           </button>
                        </div>
                      )}

                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: colors.mutedBg, padding: '8px 16px', borderRadius: '30px', border: `1px solid ${colors.border}`, color: colors.textSecondary, fontSize: '12px', fontWeight: '600' }}>
                        <RefreshCcw size={14} color="#9ca3af" />
                        <span>Expires in 30s</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* ====== LOCKED STATE ====== */}

            {viewState === 'locked' && (
              <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', animation: 'fadeIn 0.3s ease-out forwards' }}>
                <div style={{ margin: '0 0 24px 0', border: '2px solid #ef4444', borderRadius: '50%', color: '#ef4444', padding: '8px' }}>
                  {/* Simulating Hexagon icon loosely using standard shield alert */}
                  <Shield size={32} strokeWidth={1.5} />
                </div>
                <h2 style={{ fontSize: '20px', fontWeight: '600', color: colors.text, marginBottom: '12px', letterSpacing: '-0.5px' }}>
                  Account temporarily locked
                </h2>
                <p style={{ fontSize: '12px', color: colors.textSecondary, lineHeight: '1.6', marginBottom: '16px' }}>
                  For security reasons, your account has<br/>been temporarily locked.
                </p>
                <p style={{ fontSize: '12px', color: theme === 'light' ? '#9ca3af' : 'rgba(255,255,255,0.4)', marginBottom: '32px' }}>
                  To regain access, please contact support.
                </p>
                <button style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                  width: '60%', padding: '10px', margin: '0 auto',
                  backgroundColor: colors.panel, color: colors.accent,
                  border: `1px solid ${theme === 'light' ? '#bfdbfe' : colors.border}`, borderRadius: '8px',
                  fontSize: '13px', fontWeight: '500', cursor: 'pointer',
                  marginBottom: '16px', transition: 'all 0.2s'
                }}>
                  <Phone size={14} /> +91 12345 67890
                </button>
                <button 
                  onClick={() => setViewState('default')} // For demo purposes to loop back
                  style={{ background: 'none', border: 'none', color: colors.accent, fontSize: '11px', textDecoration: 'underline', cursor: 'pointer' }}
                >
                  Or contact support via email
                </button>
              </div>
            )}

          </div>

          {/* Footer Text */}
          <div style={{
            position: 'absolute', bottom: '24px', left: '0', right: '0',
            textAlign: 'center', fontSize: '10px', color: colors.textSecondary,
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

          /* Custom Scrollbar for better consistency */
          ::-webkit-scrollbar { width: 6px; }
          ::-webkit-scrollbar-track { background: transparent; }
          ::-webkit-scrollbar-thumb { background: ${theme === 'light' ? '#e2e8f0' : '#334155'}; borderRadius: 10px; }

          /* Browser Autofill Overrides */
          input:-webkit-autofill,
          input:-webkit-autofill:hover, 
          input:-webkit-autofill:focus, 
          input:-webkit-autofill:active {
            -webkit-box-shadow: 0 0 0 30px ${colors.inputBg} inset !important;
            -webkit-text-fill-color: ${colors.text} !important;
            transition: background-color 5000s ease-in-out 0s;
          }

          /* Custom Checkbox Styling */
          .custom-checkbox {
            appearance: none;
            -webkit-appearance: none;
            width: 18px;
            height: 18px;
            border: 1px solid ${colors.border};
            border-radius: 4px;
            background-color: ${colors.inputBg};
            cursor: pointer;
            position: relative;
            transition: all 0.2s;
            display: flex;
            align-items: center;
            justify-content: center;
            outline: none;
          }
          .custom-checkbox:checked {
            background-color: ${colors.accent};
            border-color: ${colors.accent};
            background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='white' stroke-width='4' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='20 6 9 17 4 12'%3E%3C/polyline%3E%3C/svg%3E");
            background-repeat: no-repeat;
            background-position: center;
          }
          .custom-checkbox:hover {
            border-color: ${colors.accent};
          }
          .custom-checkbox::before, .custom-checkbox::after {
            content: none !important;
          }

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
