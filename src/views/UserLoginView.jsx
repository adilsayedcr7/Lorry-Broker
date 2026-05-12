import React, { useState, useEffect, useRef } from 'react';
import { Loader2, XCircle, Shield, Clock, Eye, EyeOff, Smartphone, ShieldCheck, CheckCircle2, Sun, Moon } from 'lucide-react';
import logoIcon from '../assets/logo-icon.png';
import loginHero1 from '../assets/login-hero-1.png';

const UserLoginView = ({ onLogin, onSwitchToAdmin, isDarkMode, toggleTheme }) => {
  const theme = isDarkMode ? 'dark' : 'light';
  const [loginMode, setLoginMode] = useState('password'); // 'password' | 'otp'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [keepLogged, setKeepLogged] = useState(false);
  const [viewState, setViewState] = useState('default');
  const [step, setStep] = useState(1); // 1: Credentials, 2: OTP
  
  // Additional Toggle States
  const [showPassword, setShowPassword] = useState(false);
  const [showOtherMethods, setShowOtherMethods] = useState(false);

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
  
  // Carousel State
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    {
      image: loginHero1,
      title: "Connect with Kerala's Largest Transport Network.",
      desc: "Seamlessly link your business with verified transporters and reliable loads across Kerala."
    },
    {
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1200",
      title: "Streamline your Logistics with Real-time Tracking.",
      desc: "Monitor your assignments and optimize delivery routes with our integrated GPS platform."
    },
    {
      image: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&q=80&w=1200",
      title: "Empowering Businesses through Guaranteed Loads.",
      desc: "Scale your fleet operations with consistent demand and secure digital payment terms."
    }
  ];

  // OTP & Timer State
  const [mfaCode, setMfaCode] = useState(['', '', '', '', '', '']);
  const mfaInputsRef = useRef([]);
  const [countdown, setCountdown] = useState(30);

  // Validation
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const isMobileValid = /^\d{10}$/.test(email);
  const isUsernameValid = isEmailValid || isMobileValid;
  const isPasswordValid = password.length > 0;
  
  const isStep1Valid = loginMode === 'password' ? (isUsernameValid && isPasswordValid) : isUsernameValid;

  // Carousel Timer
  useEffect(() => {
    const slideTimer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(slideTimer);
  }, [currentSlide]); // Reset timer whenever currentSlide changes manually

  // MFA Countdown Timer
  useEffect(() => {
    let timer;
    if (step === 2 && countdown > 0) {
      timer = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [step, countdown]);

  const handleSubmitStep1 = (e) => {
    e.preventDefault();
    setViewState('signing_in');
    
    setTimeout(() => {
      setViewState('default');
      setStep(2);
      setCountdown(30); // Reset timer on entering MFA
    }, 1200);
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

    // Check if fully entered to automatically verify
    if (newCode.every(digit => digit !== '')) {
      handleVerifyOtp();
    }
  };

  const handleMfaKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !mfaCode[index] && index > 0) {
      if (mfaInputsRef.current[index - 1]) {
        mfaInputsRef.current[index - 1].focus();
      }
    }
  };

  const handleVerifyOtp = () => {
    setViewState('signing_in');
    setTimeout(() => {
      if (email === 'error@ziptruck.com') {
        setViewState('error');
        setStep(1); // Go back if error
      } else {
        setViewState('mfa_success');
        setTimeout(() => {
          setViewState('default');
          const role = email.toLowerCase().includes('transporter') ? 'transporter' : 'company';
          onLogin && onLogin(keepLogged, role);
        }, 1000);
      }
    }, 1200);
  };

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      backgroundColor: colors.bg, 
      display: 'flex',
      gap: '20px', 
      padding: '20px', 
      boxSizing: 'border-box',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif',
      transition: 'all 0.3s ease'
    }}>
      
      {/* Left Panel: Carousel (Frame 1) */}
      <div className="login-left-panel" style={{
        flex: '0.6',
        position: 'relative',
        borderRadius: '24px',
        overflow: 'hidden',
        boxShadow: '0 4px 20px -2px rgba(0, 0, 0, 0.05)'
      }}>
        {/* Dynamic Background Image with Transition */}
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage: `url("${slides[currentSlide].image}")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transition: 'background-image 1s ease-in-out',
        }}>
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
            background: 'linear-gradient(to bottom, rgba(0,0,0,0) 40%, rgba(0,0,0,0.85) 100%)'
          }} />
          
          <div style={{
            position: 'absolute', bottom: '64px', left: '0', right: '0',
            textAlign: 'center', color: 'white', padding: '0 40px',
          }}>
            {/* Pagination Indicators */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginBottom: '24px' }}>
              {slides.map((_, idx) => (
                <div 
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  style={{ 
                    width: currentSlide === idx ? '24px' : '6px', 
                    height: '6px', 
                    borderRadius: '3px', 
                    backgroundColor: currentSlide === idx ? '#ffffff' : 'rgba(255,255,255,0.4)',
                    transition: 'all 0.3s ease',
                    cursor: 'pointer'
                  }} 
                />
              ))}
            </div>

            <h1 style={{ fontSize: '28px', fontWeight: '600', marginBottom: '12px', letterSpacing: '-0.5px' }}>
              {slides[currentSlide].title}
            </h1>
            <p style={{ fontSize: '14px', fontWeight: '400', color: 'rgba(255,255,255,0.8)', maxWidth: '420px', margin: '0 auto' }}>
              {slides[currentSlide].desc}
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
        backgroundColor: colors.panel,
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
        
        <div style={{ width: '100%', maxWidth: '380px', textAlign: 'center' }}>
            
          {/* Header */}
          <div style={{ marginBottom: '32px' }}>
            <h2 style={{ fontSize: '24px', fontWeight: '600', color: colors.text, marginBottom: '8px', letterSpacing: '-0.5px' }}>
              {step === 1 ? 'Sign in to your Account' : 'Two-Factor Authentication'}
            </h2>
            <p style={{ fontSize: '13px', color: colors.textSecondary }}>
              {step === 1 ? 'Welcome back. Please enter your details' : 'Enter the 6-digit send to your Email'}
            </p>
          </div>

          {viewState === 'error' && (
            <div style={{
              backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: '8px', padding: '12px 16px',
              display: 'flex', alignItems: 'center', gap: '8px', color: '#dc2626', fontSize: '13px',
              fontWeight: '500', marginBottom: '24px', animation: 'fadeIn 0.3s ease-out'
            }}>
              <XCircle size={16} color="#ef4444" />
              {email.includes('@') ? 'No account found with this email address.' : 'No account found with this mobile number.'}
            </div>
          )}

          {/* Toggle - Only Step 1 */}
          {step === 1 && (
            <div style={{
              display: 'flex', marginBottom: '32px',
              backgroundColor: colors.toggleBg, borderRadius: '10px', padding: '4px',
            }}>
              <button
                type="button"
                onClick={() => setLoginMode('password')}
                style={{
                  flex: 1, padding: '10px', borderRadius: '8px', border: 'none',
                  fontSize: '13px', fontWeight: '600', cursor: 'pointer',
                  backgroundColor: loginMode === 'password' ? colors.toggleActiveBg : 'transparent',
                  color: loginMode === 'password' ? colors.text : colors.textSecondary,
                  boxShadow: loginMode === 'password' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                  transition: 'all 0.2s'
                }}
              >
                Password Login
              </button>
              <button
                type="button"
                onClick={() => setLoginMode('otp')}
                style={{
                  flex: 1, padding: '10px', borderRadius: '8px', border: 'none',
                  fontSize: '13px', fontWeight: '600', cursor: 'pointer',
                  backgroundColor: loginMode === 'otp' ? colors.toggleActiveBg : 'transparent',
                  color: loginMode === 'otp' ? colors.text : colors.textSecondary,
                  boxShadow: loginMode === 'otp' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                  transition: 'all 0.2s'
                }}
              >
                OTP Login
              </button>
            </div>
          )}

          {step === 1 ? (
            /* STEP 1 FORM */
            <form onSubmit={handleSubmitStep1} style={{ display: 'flex', flexDirection: 'column', gap: '20px', animation: 'fadeIn 0.3s ease-out', textAlign: 'left' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '12px', fontWeight: '600', color: colors.textLabel }}>
                  {loginMode === 'password' ? 'Username' : 'Email or Mobile number'}
                </label>
                <input 
                  type="text" required placeholder="Enter your email or mobile number" value={email}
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

              {loginMode === 'password' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label style={{ fontSize: '12px', fontWeight: '600', color: colors.textLabel }}>Password</label>
                  <div style={{ position: 'relative' }}>
                    <input 
                      type={showPassword ? 'text' : 'password'} required placeholder="Enter your password" value={password}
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
                      type="button" 
                      onClick={() => setShowPassword(!showPassword)}
                      style={{ position: 'absolute', right: '12px', top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', padding: 0, cursor: 'pointer', color: '#9ca3af', display: 'flex' }}
                    >
                      {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                    </button>
                  </div>
                </div>
              )}

              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <input 
                    type="checkbox" id="keepLoggedUser" checked={keepLogged}
                    onChange={(e) => setKeepLogged(e.target.checked)}
                    className="custom-checkbox"
                  />
                  <label htmlFor="keepLoggedUser" style={{ fontSize: '12px', color: colors.textSecondary, cursor: 'pointer', userSelect: 'none' }}>
                    Keep me logged in
                  </label>
                </div>
                <span style={{ fontSize: '12px', color: colors.textSecondary, cursor: 'pointer', fontWeight: '600', textDecoration: 'underline' }}>
                  Forgot Password?
                </span>
              </div>

              <button 
                type="submit" 
                disabled={viewState === 'signing_in' || !isStep1Valid}
                style={{
                  width: '100%', padding: '14px', marginTop: '8px',
                  backgroundColor: viewState === 'signing_in' ? colors.hoverAccent : (isStep1Valid ? colors.accent : colors.disabledBg), 
                  color: isStep1Valid ? 'white' : colors.disabledText, border: 'none', borderRadius: '12px',
                  fontSize: '14px', fontWeight: '600', 
                  cursor: viewState === 'signing_in' ? 'wait' : (isStep1Valid ? 'pointer' : 'not-allowed'),
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                  transition: 'all 0.2s'
                }}
                onMouseOver={(e) => { if(viewState !== 'signing_in' && isStep1Valid) e.currentTarget.style.backgroundColor = colors.hoverAccent; }}
                onMouseOut={(e) => { if(viewState !== 'signing_in' && isStep1Valid) e.currentTarget.style.backgroundColor = colors.accent; }}
              >
                {viewState === 'signing_in' ? (
                  <>Signing In... <Loader2 size={16} style={{ animation: 'spin 1s linear infinite' }} /></>
                ) : (
                  'Sign in to your Account'
                )}
              </button>
            </form>
          ) : (
            /* STEP 2: MFA ONLY */
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', animation: 'fadeIn 0.3s ease-out', width: '100%', maxWidth: '440px', margin: '0 auto' }}>
              
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', position: 'relative' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px', marginBottom: '40px' }}>
                  
                  {/* Group 1: Digits 0-2 */}
                  <div style={{ display: 'flex', border: `1px solid ${colors.border}`, borderRadius: '16px', overflow: 'hidden', backgroundColor: colors.inputBg, boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
                    {[0, 1, 2].map((i) => (
                      <input
                        key={`mfa1-${i}`} ref={(el) => (mfaInputsRef.current[i] = el)}
                        type="text" maxLength={1} value={mfaCode[i]}
                        onChange={(e) => handleMfaChange(i, e.target.value)} onKeyDown={(e) => handleMfaKeyDown(i, e)}
                        style={{
                          width: '56px', height: '64px', textAlign: 'center', fontSize: '24px', fontWeight: '600', color: colors.text,
                          border: 'none', borderRight: i < 2 ? `1px solid ${colors.border}` : 'none', outline: 'none', transition: 'all 0.2s',
                          backgroundColor: 'transparent'
                        }}
                        onFocus={(e) => { e.currentTarget.parentElement.style.borderColor = colors.accent; e.currentTarget.parentElement.style.boxShadow = `0 0 0 4px ${colors.accent + '20'}`; }}
                        onBlur={(e) => { e.currentTarget.parentElement.style.borderColor = colors.border; e.currentTarget.parentElement.style.boxShadow = '0 1px 2px rgba(0,0,0,0.05)'; }}
                      />
                    ))}
                  </div>
                  
                  {/* Central Dot Separator */}
                  <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#cbd5e1' }} />
                  
                  {/* Group 2: Digits 3-5 */}
                  <div style={{ display: 'flex', border: `1px solid ${colors.border}`, borderRadius: '16px', overflow: 'hidden', backgroundColor: colors.inputBg, boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
                    {[3, 4, 5].map((i) => (
                      <input
                        key={`mfa2-${i}`} ref={(el) => (mfaInputsRef.current[i] = el)}
                        type="text" maxLength={1} value={mfaCode[i]}
                        onChange={(e) => handleMfaChange(i, e.target.value)} onKeyDown={(e) => handleMfaKeyDown(i, e)}
                        style={{
                          width: '56px', height: '64px', textAlign: 'center', fontSize: '24px', fontWeight: '600', color: colors.text,
                          border: 'none', borderRight: i < 5 ? `1px solid ${colors.border}` : 'none', outline: 'none', transition: 'all 0.2s',
                          backgroundColor: 'transparent'
                        }}
                        onFocus={(e) => { e.currentTarget.parentElement.style.borderColor = colors.accent; e.currentTarget.parentElement.style.boxShadow = `0 0 0 4px ${colors.accent + '20'}`; }}
                        onBlur={(e) => { e.currentTarget.parentElement.style.borderColor = colors.border; e.currentTarget.parentElement.style.boxShadow = '0 1px 2px rgba(0,0,0,0.05)'; }}
                      />
                    ))}
                  </div>
                </div>

                {/* Output verified success badge if applicable */}
                {viewState === 'mfa_success' ? (
                   <div style={{
                     display: 'inline-flex', alignItems: 'center', gap: '8px',
                     padding: '10px 24px', backgroundColor: colors.successBg, borderRadius: '30px',
                     border: `1px solid ${isDarkMode ? 'rgba(52, 211, 153, 0.2)' : '#d1fae5'}`,
                     animation: 'fadeIn 0.4s ease-out'
                   }}>
                      <CheckCircle2 size={18} color={colors.successText} />
                      <span style={{ fontSize: '14px', fontWeight: '600', color: colors.successText }}>Code verified successfully</span>
                   </div>
                ) : (
                  <div style={{ width: '100%', position: 'relative' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%', position: 'relative', marginTop: '4px' }}>
                      
                      <div style={{ position: 'relative' }}>
                        <button onClick={() => setShowOtherMethods(!showOtherMethods)} style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: colors.textSecondary, fontWeight: '500', cursor: 'pointer', background: 'none', border: 'none', padding: 0, textDecoration: 'underline' }}>
                          <Shield size={15} /> Try using other methods
                        </button>

                        {showOtherMethods && (
                          <div style={{
                            position: 'absolute', top: '32px', left: 0, width: '180px',
                            backgroundColor: colors.panel, border: `1px solid ${colors.border}`, borderRadius: '12px',
                            boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1)', zIndex: 10, padding: '8px', animation: 'fadeIn 0.2s ease-out', textAlign: 'left'
                          }}>
                            <button onClick={() => { setStep(1); setShowOtherMethods(false); setMfaCode(['', '', '', '', '', '']); }} style={{ width: '100%', padding: '10px', display: 'flex', alignItems: 'center', gap: '10px', background: 'none', border: 'none', borderRadius: '8px', fontSize: '13px', color: colors.text, cursor: 'pointer', textAlign: 'left' }} onMouseOver={e => e.currentTarget.style.backgroundColor = colors.mutedBg} onMouseOut={e => e.currentTarget.style.backgroundColor = 'transparent'}>
                              <Smartphone size={14} color="#9ca3af" /> Mobile Number
                            </button>
                            <button onClick={() => setShowOtherMethods(false)} style={{ width: '100%', padding: '10px', display: 'flex', alignItems: 'center', gap: '10px', background: 'none', border: 'none', borderRadius: '8px', fontSize: '13px', color: colors.text, cursor: 'pointer', textAlign: 'left' }} onMouseOver={e => e.currentTarget.style.backgroundColor = colors.mutedBg} onMouseOut={e => e.currentTarget.style.backgroundColor = 'transparent'}>
                              <ShieldCheck size={14} color="#9ca3af" /> MFA App
                            </button>
                          </div>
                        )}
                      </div>
                      
                      {countdown > 0 ? (
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: colors.textSecondary, padding: '8px 16px', border: `1px solid ${colors.border}`, borderRadius: '30px', backgroundColor: colors.mutedBg, fontWeight: '600' }}>
                          <Clock size={14} color="#9ca3af" />
                          <span>Resend in {countdown.toString().padStart(2, '0')}s</span>
                        </div>
                      ) : (
                        <button 
                          onClick={() => setCountdown(30)}
                          style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12px', color: '#ffffff', padding: '8px 16px', border: 'none', borderRadius: '30px', backgroundColor: colors.text, cursor: 'pointer', transition: 'all 0.2s', fontWeight: '600', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}
                        >
                          Resend Code
                        </button>
                      )}
                    </div>

                    {viewState === 'signing_in' && (
                      <div style={{ marginTop: '40px', color: '#3b82f6', display: 'flex', alignItems: 'center', gap: '10px', fontSize: '14px', fontWeight: '600', justifyContent: 'center' }}>
                        <Loader2 size={18} className="animate-spin" /> Verifying...
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Persistent Footer Text - Only Step 1 */}
          {step === 1 && (
            <div style={{ marginTop: 'auto', paddingTop: '48px' }}>
              <div style={{ textAlign: 'center', fontSize: '13px', color: colors.textSecondary, marginBottom: '12px' }}>
                New Here? <span style={{ color: colors.textLabel, fontWeight: '600', cursor: 'pointer', textDecoration: 'underline' }}>Create an account</span>
              </div>

              <div style={{ textAlign: 'center', fontSize: '12px', color: colors.textSecondary }}>
                Admin? <span onClick={onSwitchToAdmin} style={{ color: colors.textLabel, fontWeight: '600', cursor: 'pointer', textDecoration: 'underline' }}>Sign in to Admin Console</span>
              </div>
            </div>
          )}

        </div>

        {/* Global Footer */}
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
          .animate-spin { animation: spin 1s linear infinite; }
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

export default UserLoginView;
