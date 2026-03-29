import React, { useState } from 'react';
import { Eye, EyeOff, XCircle, ShieldAlert, Phone, Loader2 } from 'lucide-react';

const LoginView = ({ onLogin, onSwitchToUser }) => {
  const [loginMode, setLoginMode] = useState('password'); // 'password' | 'otp'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [keepLogged, setKeepLogged] = useState(false);
  
  // 'default' | 'signing_in' | 'error' | 'locked'
  const [viewState, setViewState] = useState('default');

  const handleSubmit = (e) => {
    e.preventDefault();
    setViewState('signing_in');
    
    setTimeout(() => {
      if (email === 'error@lorry.com') {
        setViewState('error');
      } else if (email === 'locked@lorry.com') {
        setViewState('locked');
      } else {
        setViewState('default');
        
        // Mock RBAC logic
        let roleString = 'admin'; // fallback
        if (email === 'superadmin@lorry.com') roleString = 'superadmin';
        else if (email === 'admin@lorry.com') roleString = 'admin';
        else if (email === 'manager@lorry.com') roleString = 'manager';
        else if (email === 'finance@lorry.com') roleString = 'finance';
        else if (email === 'helpdesk@lorry.com') roleString = 'helpdesk';

        onLogin && onLogin(keepLogged, roleString);
      }
    }, 1500);
  };

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      backgroundColor: '#0f172a',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      boxSizing: 'border-box'
    }}>
      <div style={{
        width: '100%',
        maxWidth: '1200px',
        height: '100%',
        maxHeight: '800px',
        backgroundColor: 'var(--card-bg)',
        borderRadius: '24px',
        display: 'flex',
        overflow: 'hidden',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
      }}>
        
        {/* Left Image Pane */}
        <div style={{
          flex: '1.1',
          position: 'relative',
          padding: '16px',
          display: 'flex',
          flexDirection: 'column'
        }}>
          <div style={{
            position: 'absolute', top: '16px', left: '16px', right: '16px', bottom: '16px',
            backgroundImage: 'url("https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=1200")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            borderRadius: '16px',
            overflow: 'hidden'
          }}>
            <div style={{
              position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
              background: 'linear-gradient(to bottom, rgba(0,0,0,0) 50%, rgba(0,0,0,0.8) 100%)'
            }} />
            
            <div style={{
              position: 'absolute', bottom: '48px', left: '0', right: '0',
              textAlign: 'center', color: 'white'
            }}>
              <h1 style={{ fontSize: '32px', fontWeight: '700', marginBottom: '8px', letterSpacing: '-0.5px' }}>
                Lorry Broker
              </h1>
              <p style={{ fontSize: '15px', fontWeight: '400', color: 'rgba(255,255,255,0.8)' }}>
                Connecting Freight. Delivering the Future.
              </p>
            </div>
          </div>
        </div>

        {/* Right Form Pane */}
        <div style={{
          flex: '0.9',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '64px',
          position: 'relative'
        }}>
          
          <div style={{ width: '100%', maxWidth: '380px' }}>
            
            {viewState !== 'locked' ? (
              <>
                <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                  <h2 style={{ fontSize: '24px', fontWeight: '700', color: 'var(--text-main)', marginBottom: '8px' }}>
                    Sign in to Admin Console
                  </h2>
                  <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
                    Welcome back. Please enter your details
                  </p>
                </div>

                {viewState === 'error' && (
                  <div style={{
                    backgroundColor: 'var(--semantic-error-bg)',
                    border: '1px solid var(--semantic-error-bg)',
                    borderRadius: '8px',
                    padding: '12px 16px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    color: 'var(--semantic-error-text)',
                    fontSize: '14px',
                    fontWeight: '500',
                    marginBottom: '24px'
                  }}>
                    <XCircle size={18} />
                    Email or password is incorrect
                  </div>
                )}

                {/* Password / OTP Toggle */}
                <div style={{
                  display: 'flex', marginBottom: '24px',
                  backgroundColor: 'var(--bg-color)', borderRadius: '10px', padding: '3px',
                }}>
                  <button
                    onClick={() => setLoginMode('password')}
                    style={{
                      flex: 1, padding: '10px', borderRadius: '8px', border: 'none',
                      fontSize: '13px', fontWeight: '600', cursor: 'pointer',
                      backgroundColor: loginMode === 'password' ? 'var(--card-bg)' : 'transparent',
                      color: loginMode === 'password' ? 'var(--text-main)' : 'var(--text-lighter)',
                      boxShadow: loginMode === 'password' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                      transition: 'all 0.2s'
                    }}
                  >
                    Password Login
                  </button>
                  <button
                    onClick={() => setLoginMode('otp')}
                    style={{
                      flex: 1, padding: '10px', borderRadius: '8px', border: 'none',
                      fontSize: '13px', fontWeight: '600', cursor: 'pointer',
                      backgroundColor: loginMode === 'otp' ? 'var(--card-bg)' : 'transparent',
                      color: loginMode === 'otp' ? 'var(--text-main)' : 'var(--text-lighter)',
                      boxShadow: loginMode === 'otp' ? '0 1px 3px rgba(0,0,0,0.1)' : 'none',
                      transition: 'all 0.2s'
                    }}
                  >
                    OTP Login
                  </button>
                </div>

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  
                  {/* Email/Username Input */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-muted)' }}>
                      {loginMode === 'password' ? 'Username' : 'Email or Mobile number'}
                    </label>
                    <input 
                      type="email"
                      required
                      placeholder="Enter your email or mobile number"
                      value={email}
                      onChange={(e) => { setEmail(e.target.value); if(viewState==='error') setViewState('default'); }}
                      style={{
                        width: '100%', padding: '14px 16px',
                        borderRadius: '8px', border: '1px solid var(--border-dark)',
                        fontSize: '14px', color: 'var(--text-main)', outline: 'none',
                        backgroundColor: 'var(--card-bg)',
                        transition: 'border-color 0.2s',
                        boxSizing: 'border-box'
                      }}
                      onFocus={(e) => { e.currentTarget.style.borderColor = 'var(--semantic-info-border)'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(147, 197, 253, 0.3)'; }}
                      onBlur={(e) => { e.currentTarget.style.borderColor = 'var(--border-dark)'; e.currentTarget.style.boxShadow = 'none'; }}
                    />
                  </div>

                  {/* Password Input — only for password mode */}
                  {loginMode === 'password' && (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-muted)' }}>Password</label>
                      <div style={{ position: 'relative' }}>
                        <input 
                          type={showPassword ? "text" : "password"}
                          required
                          placeholder="Enter your password"
                          value={password}
                          onChange={(e) => { setPassword(e.target.value); if(viewState==='error') setViewState('default'); }}
                          style={{
                            width: '100%', padding: '14px 44px 14px 16px',
                            borderRadius: '8px', border: '1px solid var(--border-dark)',
                            fontSize: '14px', color: 'var(--text-main)', outline: 'none',
                            backgroundColor: 'var(--card-bg)',
                            transition: 'border-color 0.2s',
                            boxSizing: 'border-box'
                          }}
                          onFocus={(e) => { e.currentTarget.style.borderColor = 'var(--semantic-info-border)'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(147, 197, 253, 0.3)'; }}
                          onBlur={(e) => { e.currentTarget.style.borderColor = 'var(--border-dark)'; e.currentTarget.style.boxShadow = 'none'; }}
                        />
                        <button 
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          style={{
                            position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)',
                            background: 'none', border: 'none', color: 'var(--text-lighter)', cursor: 'pointer', padding: 0
                          }}
                        >
                          {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Keep me logged in + Forgot Password */}
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <input 
                        type="checkbox" 
                        id="keepLogged" 
                        checked={keepLogged}
                        onChange={(e) => setKeepLogged(e.target.checked)}
                        style={{
                          width: '16px', height: '16px', borderRadius: '4px',
                          border: '1px solid var(--border-dark)', cursor: 'pointer', outline: 'none'
                        }}
                      />
                      <label htmlFor="keepLogged" style={{ fontSize: '13px', color: 'var(--text-muted)', cursor: 'pointer', userSelect: 'none' }}>
                        Keep me logged in
                      </label>
                    </div>
                    {loginMode === 'password' && (
                      <span style={{ fontSize: '13px', color: 'var(--semantic-info-text)', fontWeight: '600', cursor: 'pointer' }}>
                        Forgot Password?
                      </span>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button 
                    type="submit"
                    disabled={viewState === 'signing_in'}
                    style={{
                      width: '100%', padding: '14px',
                      backgroundColor: viewState === 'signing_in' ? 'var(--primary-blue)' : 'var(--primary-blue)', 
                      color: 'white', border: 'none', borderRadius: '8px',
                      fontSize: '15px', fontWeight: '600', cursor: viewState === 'signing_in' ? 'wait' : 'pointer',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                      transition: 'background-color 0.2s'
                    }}
                    onMouseOver={(e) => { if(viewState !== 'signing_in') e.currentTarget.style.backgroundColor = '#2563eb'; }}
                    onMouseOut={(e) => { if(viewState !== 'signing_in') e.currentTarget.style.backgroundColor = 'var(--primary-blue)'; }}
                  >
                    {viewState === 'signing_in' ? (
                      <>Signing In... <Loader2 size={18} style={{ animation: 'spin 1s linear infinite' }} /></>
                    ) : (
                      'Sign in to your Account'
                    )}
                  </button>

                  {/* Switch to user portal */}
                  <div style={{ textAlign: 'center', fontSize: '13px', color: 'var(--text-lighter)', marginTop: '-4px' }}>
                    Not an admin?{' '}
                    <span 
                      onClick={onSwitchToUser}
                      style={{ color: 'var(--semantic-info-text)', fontWeight: '600', cursor: 'pointer', textDecoration: 'underline' }}
                    >
                      Sign in as Company / Transporter
                    </span>
                  </div>
                </form>
              </>
            ) : (
              // LOCKED STATE
              <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{ color: 'var(--semantic-error-text)', marginBottom: '24px' }}>
                  <ShieldAlert size={48} strokeWidth={1.5} />
                </div>
                <h2 style={{ fontSize: '24px', fontWeight: '700', color: 'var(--text-main)', marginBottom: '16px' }}>
                  Account temporarily locked
                </h2>
                <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: '1.6', marginBottom: '12px' }}>
                  For security reasons, your account has<br/>been temporarily locked.
                </p>
                <p style={{ fontSize: '14px', color: 'var(--text-muted)', marginBottom: '32px' }}>
                  To regain access, please contact support.
                </p>
                <button style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                  width: '100%', padding: '12px',
                  backgroundColor: 'var(--card-bg)', color: 'var(--semantic-info-text)',
                  border: '1px solid var(--semantic-info-border)', borderRadius: '8px',
                  fontSize: '15px', fontWeight: '600', cursor: 'pointer',
                  marginBottom: '16px', transition: 'all 0.2s'
                }}
                onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'var(--semantic-info-bg)'; }}
                onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'var(--card-bg)'; }}
                >
                  <Phone size={18} />
                  +91 12345 67890
                </button>
                <button 
                  onClick={() => setViewState('default')}
                  style={{ background: 'none', border: 'none', color: 'var(--semantic-info-text)', fontSize: '13px', textDecoration: 'underline', cursor: 'pointer' }}
                >
                  Or contact support via email
                </button>
              </div>
            )}
          </div>

          {/* Footer Text */}
          <div style={{
            position: 'absolute', bottom: '24px', left: '0', right: '0',
            textAlign: 'center', fontSize: '11px', color: 'var(--text-lighter)',
            display: 'flex', justifyContent: 'center', gap: '6px'
          }}>
            <span>© 2026 Lorry Broker. Internal System Only.</span>
            <span>|</span>
            <span style={{ cursor: 'pointer' }}>Privacy Policy</span>
            <span>|</span>
            <span style={{ cursor: 'pointer' }}>System Status</span>
          </div>

        </div>
      </div>
      
      <style>
        {`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}
      </style>
    </div>
  );
};

export default LoginView;
