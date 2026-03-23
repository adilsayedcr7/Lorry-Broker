import React, { useState } from 'react';
import { Eye, EyeOff, XCircle, ShieldAlert, Phone, Loader2 } from 'lucide-react';

const LoginView = ({ onLogin }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [keepLogged, setKeepLogged] = useState(false);
  
  // 'default' | 'signing_in' | 'error' | 'locked'
  const [viewState, setViewState] = useState('default');

  const handleSubmit = (e) => {
    e.preventDefault();
    setViewState('signing_in');
    
    // Simulate network delay
    setTimeout(() => {
      if (email === 'error@lorry.com') {
        setViewState('error');
      } else if (email === 'locked@lorry.com') {
        setViewState('locked');
      } else {
        // Success
        setViewState('default');
        onLogin && onLogin(keepLogged);
      }
    }, 1500);
  };

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      backgroundColor: '#3f3f46', // Dark grey background matching the screenshot edges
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
        backgroundColor: 'white',
        borderRadius: '24px',
        display: 'flex',
        overflow: 'hidden',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)'
      }}>
        
        {/* Left Image Pane */}
        <div style={{
          flex: '1.1',
          position: 'relative',
          padding: '16px', // Give the image a 16px white border basically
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
            {/* Gradient Overlay for bottom text visibility */}
            <div style={{
              position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
              background: 'linear-gradient(to bottom, rgba(0,0,0,0) 50%, rgba(0,0,0,0.8) 100%)'
            }} />
            
            {/* Bottom Text */}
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
          position: 'relative' // For footer positioning
        }}>
          
          <div style={{ width: '100%', maxWidth: '380px' }}>
            
            {viewState !== 'locked' ? (
              <>
                <div style={{ textAlign: 'center', marginBottom: '40px' }}>
                  <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#0f172a', marginBottom: '8px' }}>
                    Sign in to Admin Console
                  </h2>
                  <p style={{ fontSize: '14px', color: '#64748b' }}>
                    Welcome back. Please enter your details
                  </p>
                </div>

                {viewState === 'error' && (
                  <div style={{
                    backgroundColor: '#fef2f2',
                    border: '1px solid #fca5a5',
                    borderRadius: '8px',
                    padding: '12px 16px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    color: '#dc2626',
                    fontSize: '14px',
                    fontWeight: '500',
                    marginBottom: '24px'
                  }}>
                    <XCircle size={18} />
                    Email or password is incorrect
                  </div>
                )}

                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                  
                  {/* Email Input */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569' }}>Email</label>
                    <input 
                      type="email"
                      required
                      placeholder="Enter your email address" // changes to johndoe@gmail.com on focus or value
                      value={email}
                      onChange={(e) => { setEmail(e.target.value); if(viewState==='error') setViewState('default'); }}
                      style={{
                        width: '100%', padding: '14px 16px',
                        borderRadius: '8px', border: '1px solid #cbd5e1',
                        fontSize: '14px', color: '#0f172a', outline: 'none',
                        transition: 'border-color 0.2s',
                        boxSizing: 'border-box'
                      }}
                      onFocus={(e) => { e.currentTarget.style.borderColor = '#93c5fd'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(147, 197, 253, 0.3)'; }}
                      onBlur={(e) => { e.currentTarget.style.borderColor = '#cbd5e1'; e.currentTarget.style.boxShadow = 'none'; }}
                    />
                  </div>

                  {/* Password Input */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                      <label style={{ fontSize: '13px', fontWeight: '600', color: '#475569' }}>
                        Password <span style={{ color: '#ef4444' }}>*</span> <span style={{ color: '#94a3b8', fontWeight: '400' }}>(optional)</span>
                      </label>
                    </div>
                    
                    <div style={{ position: 'relative' }}>
                      <input 
                        type={showPassword ? "text" : "password"}
                        required
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => { setPassword(e.target.value); if(viewState==='error') setViewState('default'); }}
                        style={{
                          width: '100%', padding: '14px 44px 14px 16px',
                          borderRadius: '8px', border: '1px solid #cbd5e1',
                          fontSize: '14px', color: '#0f172a', outline: 'none',
                          transition: 'border-color 0.2s',
                          boxSizing: 'border-box'
                        }}
                        onFocus={(e) => { e.currentTarget.style.borderColor = '#93c5fd'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(147, 197, 253, 0.3)'; }}
                        onBlur={(e) => { e.currentTarget.style.borderColor = '#cbd5e1'; e.currentTarget.style.boxShadow = 'none'; }}
                      />
                      <button 
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        style={{
                          position: 'absolute', right: '16px', top: '50%', transform: 'translateY(-50%)',
                          background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', padding: 0
                        }}
                      >
                        {showPassword ? <Eye size={18} /> : <EyeOff size={18} />}
                      </button>
                    </div>
                  </div>

                  {/* Keep me logged in */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <input 
                      type="checkbox" 
                      id="keepLogged" 
                      checked={keepLogged}
                      onChange={(e) => setKeepLogged(e.target.checked)}
                      style={{
                        width: '16px', height: '16px', borderRadius: '4px',
                        border: '1px solid #cbd5e1', cursor: 'pointer', outline: 'none'
                      }}
                    />
                    <label htmlFor="keepLogged" style={{ fontSize: '13px', color: '#64748b', cursor: 'pointer', userSelect: 'none' }}>
                      Keep me logged in
                    </label>
                  </div>

                  {/* Submit Button */}
                  <button 
                    type="submit"
                    disabled={viewState === 'signing_in'}
                    style={{
                      width: '100%', padding: '14px', marginTop: '8px',
                      backgroundColor: viewState === 'signing_in' ? '#3b82f6' : '#93c5fd', 
                      color: 'white', border: 'none', borderRadius: '8px',
                      fontSize: '15px', fontWeight: '600', cursor: viewState === 'signing_in' ? 'wait' : 'pointer',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                      transition: 'background-color 0.2s'
                    }}
                    onMouseOver={(e) => { if(viewState !== 'signing_in') e.currentTarget.style.backgroundColor = '#60a5fa'; }}
                    onMouseOut={(e) => { if(viewState !== 'signing_in') e.currentTarget.style.backgroundColor = '#93c5fd'; }}
                  >
                    {viewState === 'signing_in' ? (
                      <>Signing In... <Loader2 size={18} style={{ animation: 'spin 1s linear infinite' }} /></>
                    ) : (
                      'Sign in to your Account'
                    )}
                  </button>

                  {/* Hint for demonstration purposes */}
                  <div style={{ fontSize: '11px', color: '#94a3b8', textAlign: 'center', marginTop: '-8px' }}>
                    (Hint: use 'error@lorry.com' or 'locked@lorry.com' to see states)
                  </div>
                </form>
              </>
            ) : (
              // LOCKED STATE
              <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                <div style={{
                  color: '#ef4444', marginBottom: '24px'
                }}>
                  <ShieldAlert size={48} strokeWidth={1.5} />
                </div>
                
                <h2 style={{ fontSize: '24px', fontWeight: '700', color: '#0f172a', marginBottom: '16px' }}>
                  Account temporarily locked
                </h2>
                
                <p style={{ fontSize: '14px', color: '#64748b', lineHeight: '1.6', marginBottom: '12px' }}>
                  For security reasons, your account has<br/>been temporarily locked.
                </p>
                <p style={{ fontSize: '14px', color: '#64748b', marginBottom: '32px' }}>
                  To regain access, please contact support.
                </p>

                <button style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
                  width: '100%', padding: '12px',
                  backgroundColor: 'white', color: '#3b82f6',
                  border: '1px solid #93c5fd', borderRadius: '8px',
                  fontSize: '15px', fontWeight: '600', cursor: 'pointer',
                  marginBottom: '16px', transition: 'all 0.2s'
                }}
                onMouseOver={(e) => { e.currentTarget.style.backgroundColor = '#eff6ff'; }}
                onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'white'; }}
                >
                  <Phone size={18} />
                  +91 12345 67890
                </button>

                <button 
                  onClick={() => setViewState('default')} // added to let them escape mock locked state
                  style={{
                  background: 'none', border: 'none', color: '#3b82f6',
                  fontSize: '13px', textDecoration: 'underline', cursor: 'pointer'
                }}>
                  Or contact support via email
                </button>
              </div>
            )}
          </div>

          {/* Footer Text */}
          <div style={{
            position: 'absolute', bottom: '24px', left: '0', right: '0',
            textAlign: 'center', fontSize: '11px', color: '#94a3b8',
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
      
      {/* Keyframes for spinner */}
      <style>
        {`
          @keyframes spin {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
};

export default LoginView;
