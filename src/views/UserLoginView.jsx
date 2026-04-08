import React, { useState } from 'react';
import { XCircle, Loader2 } from 'lucide-react';
import logoIcon from '../assets/logo-icon.png';

const UserLoginView = ({ onLogin, onSwitchToAdmin }) => {
  const [loginMode, setLoginMode] = useState('password'); // 'password' | 'otp'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [keepLogged, setKeepLogged] = useState(false);
  const [viewState, setViewState] = useState('default');

  const handleSubmit = (e) => {
    e.preventDefault();
    setViewState('signing_in');
    
    setTimeout(() => {
      if (email === 'error@ziptruck.com') {
        setViewState('error');
      } else {
        setViewState('default');
        const role = email.includes('transporter') ? 'transporter' : 'company';
        onLogin && onLogin(keepLogged, role);
      }
    }, 1500);
  };

  return (
    <div style={{
      width: '100vw', height: '100vh',
      backgroundColor: '#0f172a',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '24px', boxSizing: 'border-box'
    }}>
      <div style={{
        width: '100%', maxWidth: '1200px', height: '100%', maxHeight: '800px',
        backgroundColor: 'var(--card-bg)', borderRadius: '24px',
        display: 'flex', overflow: 'hidden',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
      }}>
        
        {/* Left Image Pane */}
        <div style={{ flex: '1.1', position: 'relative', padding: '16px', display: 'flex', flexDirection: 'column' }}>
          <div style={{
            position: 'absolute', top: '16px', left: '16px', right: '16px', bottom: '16px',
            backgroundImage: 'url("https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=1200")',
            backgroundSize: 'cover', backgroundPosition: 'center',
            borderRadius: '16px', overflow: 'hidden'
          }}>
            <div style={{
              position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
              background: 'linear-gradient(to bottom, rgba(0,0,0,0) 50%, rgba(0,0,0,0.8) 100%)'
            }} />
            <div style={{ position: 'absolute', bottom: '48px', left: '0', right: '0', textAlign: 'center', color: 'white', padding: '0 40px' }}>
              <img 
                src={logoIcon} 
                alt="Ziptruck" 
                style={{ width: '48px', height: '48px', borderRadius: '12px', marginBottom: '16px', border: '1px solid rgba(255,255,255,0.2)' }} 
              />
              <h1 style={{ fontSize: '32px', fontWeight: '800', marginBottom: '8px', letterSpacing: '-1px' }}>
                Ziptruck
              </h1>
              <p style={{ fontSize: '15px', fontWeight: '500', color: 'rgba(255,255,255,0.8)', maxWidth: '420px', margin: '0 auto', lineHeight: '1.5' }}>
                Efficient logistics solutions for the modern transporter. Connect, manage, and grow with Ziptruck.
              </p>
            </div>
          </div>
        </div>

        {/* Right Form Pane */}
        <div style={{
          flex: '0.9', display: 'flex', flexDirection: 'column',
          justifyContent: 'center', alignItems: 'center',
          padding: '64px', position: 'relative'
        }}>
          <div style={{ width: '100%', maxWidth: '380px' }}>
            
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
              <h2 style={{ fontSize: '24px', fontWeight: '700', color: 'var(--text-main)', marginBottom: '8px' }}>
                Sign in to your Account
              </h2>
              <p style={{ fontSize: '14px', color: 'var(--text-muted)' }}>
                Welcome back. Please enter your details
              </p>
            </div>

            {viewState === 'error' && (
              <div style={{
                backgroundColor: 'var(--semantic-error-bg)', border: '1px solid var(--semantic-error-bg)', borderRadius: '8px',
                padding: '12px 16px', display: 'flex', alignItems: 'center', gap: '10px',
                color: 'var(--semantic-error-text)', fontSize: '14px', fontWeight: '500', marginBottom: '24px'
              }}>
                <XCircle size={18} />
                No account found with this email address.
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
              
              {/* Email/Phone Input */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-muted)' }}>
                  Email or Mobile number
                </label>
                <input 
                  type="email"
                  required
                  placeholder="Enter your email or mobile number"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); if(viewState==='error') setViewState('default'); }}
                  style={{
                    width: '100%', padding: '14px 16px', borderRadius: '8px',
                    border: '1px solid var(--border-dark)', fontSize: '14px', color: 'var(--text-main)',
                    backgroundColor: 'var(--card-bg)',
                    outline: 'none', transition: 'border-color 0.2s', boxSizing: 'border-box'
                  }}
                  onFocus={(e) => { e.currentTarget.style.borderColor = 'var(--semantic-info-border)'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(147, 197, 253, 0.3)'; }}
                  onBlur={(e) => { e.currentTarget.style.borderColor = 'var(--border-dark)'; e.currentTarget.style.boxShadow = 'none'; }}
                />
              </div>

              {/* Password — only in password mode */}
              {loginMode === 'password' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-muted)' }}>Password</label>
                  <input 
                    type="password"
                    required
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{
                      width: '100%', padding: '14px 16px', borderRadius: '8px',
                      border: '1px solid var(--border-dark)', fontSize: '14px', color: 'var(--text-main)',
                      backgroundColor: 'var(--card-bg)',
                      outline: 'none', transition: 'border-color 0.2s', boxSizing: 'border-box'
                    }}
                    onFocus={(e) => { e.currentTarget.style.borderColor = 'var(--semantic-info-border)'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(147, 197, 253, 0.3)'; }}
                    onBlur={(e) => { e.currentTarget.style.borderColor = 'var(--border-dark)'; e.currentTarget.style.boxShadow = 'none'; }}
                  />
                </div>
              )}

              {/* Keep me logged in */}
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <input 
                  type="checkbox" id="keepLoggedUser"
                  checked={keepLogged} onChange={(e) => setKeepLogged(e.target.checked)}
                  style={{ width: '16px', height: '16px', cursor: 'pointer', outline: 'none' }}
                />
                <label htmlFor="keepLoggedUser" style={{ fontSize: '13px', color: 'var(--text-muted)', cursor: 'pointer', userSelect: 'none' }}>
                  Keep me logged in
                </label>
              </div>

              {/* Submit */}
              <button 
                type="submit"
                disabled={viewState === 'signing_in'}
                style={{
                  width: '100%', padding: '14px',
                  backgroundColor: viewState === 'signing_in' ? 'var(--primary-blue)' : 'var(--primary-blue)',
                  color: 'white', border: 'none', borderRadius: '8px',
                  fontSize: '15px', fontWeight: '600',
                  cursor: viewState === 'signing_in' ? 'wait' : 'pointer',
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

              {/* Create account + Switch to admin */}
              <div style={{ textAlign: 'center', fontSize: '14px', color: 'var(--text-muted)' }}>
                New Here? <span style={{ color: 'var(--semantic-info-text)', fontWeight: '600', cursor: 'pointer', textDecoration: 'underline' }}>Create an account</span>
              </div>

              <div style={{ textAlign: 'center', fontSize: '13px', color: 'var(--text-lighter)', marginTop: '-8px' }}>
                Admin?{' '}
                <span 
                  onClick={onSwitchToAdmin}
                  style={{ color: 'var(--semantic-info-text)', fontWeight: '600', cursor: 'pointer', textDecoration: 'underline' }}
                >
                  Sign in to Admin Console
                </span>
              </div>
            </form>
          </div>

          {/* Footer */}
          <div style={{
            position: 'absolute', bottom: '24px', left: '0', right: '0',
            textAlign: 'center', fontSize: '11px', color: 'var(--text-lighter)',
            display: 'flex', justifyContent: 'center', gap: '6px'
          }}>
            <span>© 2026 Ziptruck.</span>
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

export default UserLoginView;
