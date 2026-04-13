import React, { useState, useRef, useEffect } from 'react';
import { Loader2, XCircle, Shield, Clock, Eye, EyeOff, Smartphone, ShieldCheck, CheckCircle2, ChevronLeft, Building2, Truck, Car, QrCode, ArrowRight, ArrowLeft, Upload, ImageIcon, Check, Layers } from 'lucide-react';
import { LayoutStyle1, LayoutStyle3, LayoutStyle4, LayoutStyle5 } from '../components/ProfileLayoutStyles';
import logoIcon from '../assets/logo-icon.png';
import loginHero1 from '../assets/login-hero-1.png';
import indiaMap3d from '../assets/india-map.png';
import companyImg from '../assets/company-card.png';
import transporterImg from '../assets/transporter-card.png';
import driverImg from '../assets/driver-card.png';

const UserSignupView = ({ onSignup, onSwitchToLogin }) => {
  const [step, setStep] = useState(0); // 0: Splash, 1: Role, 2: DriverPromo, 3: Mobile, 4: OTP, 5: Profile
  const [role, setRole] = useState(null); // 'company' | 'transporter' | 'driver'
  const [mobile, setMobile] = useState('');
  const [viewState, setViewState] = useState('default');
  const [hoveredCard, setHoveredCard] = useState(null);
  const [layoutStyle, setLayoutStyle] = useState(1);
  
  // Carousel State
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [
    {
      image: loginHero1,
      title: "Connect with Kerala's Largest Transport Network.",
      desc: "Seamlessly link your business with verified transporters and reliable loads across Kerala."
    },
    {
      image: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&q=80&w=1200",
      title: "Streamline your Logistics with Real-time Tracking.",
      desc: "Monitor your assignments and optimize delivery routes with our integrated GPS platform."
    },
    {
      image: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=1200",
      title: "Empowering Businesses through Guaranteed Loads.",
      desc: "Scale your fleet operations with consistent demand and secure digital payment terms."
    }
  ];

  // OTP & Timer State
  const [mfaCode, setMfaCode] = useState(['', '', '', '', '', '']);
  const mfaInputsRef = useRef([]);
  const [countdown, setCountdown] = useState(30);

  // Profile Form State
  const [profile, setProfile] = useState({ name: '', contactName: '', password: '', confirmPassword: '', agreeTerms: false });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [logoPreview, setLogoPreview] = useState(null);

  const handleLogoChange = (file) => {
    if (file) {
      const url = URL.createObjectURL(file);
      setLogoPreview(url);
    }
  };

  // Splash Timer Effect
  useEffect(() => {
    let splashTimer;
    if (step === 0) {
      splashTimer = setTimeout(() => {
        setStep(1);
      }, 3000);
    }
    return () => clearTimeout(splashTimer);
  }, [step]);

  // Carousel Timer
  useEffect(() => {
    const slideTimer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000); // Slightly slower for better readability
    return () => clearInterval(slideTimer);
  }, [currentSlide]);

  // MFA Countdown Timer
  useEffect(() => {
    let timer;
    if (step === 4 && countdown > 0) {
      timer = setInterval(() => {
        setCountdown((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [step, countdown]);

  const handleRoleSelect = (selectedRole) => {
    setRole(selectedRole);
    if (selectedRole === 'driver') {
      setStep(2);
    } else {
      setStep(3);
    }
  };

  const handleSubmitMobile = (e) => {
    e.preventDefault();
    if (mobile.length >= 10) {
      setViewState('loading');
      setTimeout(() => {
        setViewState('default');
        setStep(4);
        setCountdown(30);
      }, 1000);
    }
  };

  const handleMfaChange = (index, value) => {
    if (value.length > 1) return;
    const newCode = [...mfaCode];
    newCode[index] = value;
    setMfaCode(newCode);

    if (value && index < 5) {
      if (mfaInputsRef.current[index + 1]) mfaInputsRef.current[index + 1].focus();
    }

    if (newCode.every(digit => digit !== '')) handleVerifyOtp();
  };

  const handleMfaKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !mfaCode[index] && index > 0) {
      if (mfaInputsRef.current[index - 1]) mfaInputsRef.current[index - 1].focus();
    }
  };

  const handleVerifyOtp = () => {
    setViewState('signing_in');
    setTimeout(() => {
      setViewState('mfa_success');
      setTimeout(() => {
        setViewState('default');
        setStep(5); // Proceed to Profile Creation
      }, 1000);
    }, 1200);
  };

  const handleSubmitProfile = (e) => {
    e.preventDefault();
    if (!profile.agreeTerms) return alert('Please agree to the terms and privacy policy.');
    setViewState('signing_up');
    setTimeout(() => {
       onSignup && onSignup(role);
    }, 1500);
  };

  const renderRightPanel = () => {
    switch (step) {
      case 0: // Splash Screen
        return (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', animation: 'fadeIn 0.6s ease-out' }}>
            <img src={indiaMap3d} alt="India Map Logistics" style={{ width: '320px', height: 'auto', marginBottom: '40px', filter: 'drop-shadow(0 25px 40px rgba(0,0,0,0.12))' }} />
            <h2 style={{ fontSize: '28px', fontWeight: '600', color: '#111827', marginBottom: '12px', letterSpacing: '-0.8px' }}>Join India's Logistics Network</h2>
            <p style={{ fontSize: '15px', color: '#6b7280', textAlign: 'center', maxWidth: '340px', lineHeight: '1.6', fontWeight: '400' }}>
              The smartest way to connect reliable loads with verified lorries across the state.
            </p>
          </div>
        );

      case 1: // Role Selection
        return (
          <div style={{ width: '100%', maxWidth: '720px', animation: 'fadeIn 0.5s ease-out', padding: '20px 0' }}>
            <div style={{ textAlign: 'center', marginBottom: '56px' }}>
              <h2 style={{ fontSize: '36px', fontWeight: '600', color: '#111827', marginBottom: '16px', letterSpacing: '-1.5px' }}>
                Select your Account Type
              </h2>
              <p style={{ fontSize: '18px', color: '#6b7280', fontWeight: '400' }}>
                Choose the role that best describes your needs.
              </p>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
              {[
                { id: 'company', title: 'Company', desc: 'Post loads and book verified trucks instantly.', img: companyImg },
                { id: 'transporter', title: 'Transporter', desc: 'Find reliable loads and assign trips to your fleet.', img: transporterImg },
                { id: 'driver', title: 'Driver', desc: 'Discover available trips and accept jobs on the go.', img: driverImg },
              ].map((item, idx) => {
                const isHovered = hoveredCard === item.id;
                return (
                  <div 
                    key={item.id}
                    onClick={() => handleRoleSelect(item.id)}
                    style={{
                      position: 'relative',
                      display: 'flex', alignItems: 'center', padding: '0 40px', 
                      backgroundColor: '#ffffff', borderRadius: '16px', border: `1px solid ${isHovered ? '#3b82f6' : '#e5e7eb'}`,
                      cursor: 'pointer', transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)', boxShadow: isHovered ? '0 12px 24px rgba(59,130,246,0.1)' : '0 2px 8px rgba(0,0,0,0.04)',
                      height: '200px', overflow: 'hidden'
                    }}
                    onMouseEnter={() => setHoveredCard(item.id)}
                    onMouseLeave={() => setHoveredCard(null)}
                  >
                    <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', zIndex: 2, maxWidth: '60%', height: '100%' }}>
                      
                      {/* Vertical Hover Arrow Indicator - Always occupies space to prevent text shifting */}
                      <div style={{ 
                        opacity: isHovered ? 1 : 0, 
                        transition: 'opacity 0.3s cubic-bezier(0.4, 0, 0.2, 1)', 
                        display: 'flex', 
                        alignItems: 'center',
                        marginBottom: '16px',
                        height: '48px'
                      }}>
                        <div style={{ width: '48px', height: '48px', borderRadius: '50%', backgroundColor: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', flexShrink: 0 }}>
                           <ArrowRight size={24} />
                        </div>
                      </div>
                      
                      <div style={{ transition: 'none' }}>
                        <h3 style={{ fontSize: '26px', fontWeight: '600', color: '#111827', marginBottom: '10px', letterSpacing: '-0.8px' }}>{item.title}</h3>
                        <p style={{ fontSize: '16px', color: '#6b7280', margin: 0, lineHeight: '1.5' }}>{item.desc}</p>
                      </div>
                    </div>
                    
                    {/* Large 3D Right Image - Absolute bounds to break padding */}
                    <div style={{ position: 'absolute', right: '-20px', top: '50%', transform: 'translateY(-50%)', width: '260px', height: '220px', display: 'flex', justifyContent: 'flex-end', pointerEvents: 'none', zIndex: 1 }}>
                       <img src={item.img} alt={item.title} style={{ height: '100%', width: '100%', objectFit: 'contain', objectPosition: 'right center' }} />
                    </div>
                  </div>
                );
              })}
            </div>
            
            <div style={{ textAlign: 'center', marginTop: '32px', fontSize: '13px', color: '#6b7280' }}>
              Already have an account? <span onClick={onSwitchToLogin} style={{ color: '#3b82f6', fontWeight: '600', cursor: 'pointer', textDecoration: 'underline' }}>Sign in</span>
            </div>
          </div>
        );

      case 2: // Driver Promo Code
        return (
          <div style={{ width: '100%', maxWidth: '420px', textAlign: 'center', animation: 'fadeIn 0.5s ease-out' }}>
             <div style={{ position: 'absolute', top: '40px', left: '40px' }}>
                <button 
                  onClick={() => setStep(1)}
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

             <div style={{ marginBottom: '48px' }}>
              <div style={{ width: '72px', height: '72px', borderRadius: '20px', backgroundColor: '#eff6ff', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#3b82f6', margin: '0 auto 28px', boxShadow: '0 8px 16px rgba(59,130,246,0.1)' }}>
                <Car size={36} />
              </div>
              <h2 style={{ fontSize: '28px', fontWeight: '600', color: '#111827', marginBottom: '14px', letterSpacing: '-0.8px' }}>Download the Driver App</h2>
              <p style={{ fontSize: '15px', color: '#6b7280', lineHeight: '1.6' }}>
                To register as a driver and start accepting trips, please download our dedicated Driver Companion App.
              </p>
             </div>

             <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '16px', marginBottom: '56px', maxWidth: '350px', margin: '0 auto 56px' }}>
                {/* Currently hardcoded to dark mode to match user's first preference, but easily toggleable */}
                {(() => {
                  const isDarkMode = true; // Toggle this to false for the light variants
                  return (
                    <>
                      {/* App Store Badge */}
                      <button 
                        style={{ 
                          display: 'flex', alignItems: 'center', gap: '10px', padding: '6px 14px', 
                          backgroundColor: isDarkMode ? '#000' : '#fff', 
                          color: isDarkMode ? '#fff' : '#000', 
                          borderRadius: '8px', 
                          border: isDarkMode ? '1px solid #000' : '1px solid #d1d5db',
                          cursor: 'pointer', transition: 'all 0.2s',
                          width: '150px', height: '44px', boxSizing: 'border-box'
                        }}
                        onMouseOver={e=>e.currentTarget.style.opacity='0.8'}
                        onMouseOut={e=>e.currentTarget.style.opacity='1'}
                      >
                        <svg viewBox="0 0 384 512" width="24" height="24" fill="currentColor">
                          <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 21.8-88.5 21.8-11.4 0-51.1-20.8-83.3-20.1-42.9.1-82.7 24.3-104.6 62.4-44.8 77.3-11.5 190.3 31.8 252.8 21.1 30.6 46.2 65 79.4 63.8 32-1.2 44.1-20.6 82.6-20.6 38.2 0 49.3 20.6 82.6 20.1 33.9-.5 55.4-30.8 76.2-61.2 23.9-35.1 33.7-69.2 34-71.1-.7-.3-65.5-25.2-65.7-100.3zM289.1 80c19.9-25.2 17.6-54.3 15.9-67.5-16.7 1.3-47.6 12-66.3 35.5-18.4 23.3-16.1 52.3-14.5 65.5 17.6 1.3 46.8-11.2 64.9-33.5z"/>
                        </svg>
                        <div style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', justifyContent: 'center', marginTop: '-2px' }}>
                          <span style={{ fontSize: '10px', fontWeight: '500', lineHeight: '1', letterSpacing: '0.2px' }}>Download on the</span>
                          <span style={{ fontSize: '16px', fontWeight: '600', lineHeight: '1.1', letterSpacing: '-0.3px', marginTop: '2px' }}>App Store</span>
                        </div>
                      </button>

                      {/* Play Store Badge */}
                      <button 
                        style={{ 
                          display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 14px', 
                          backgroundColor: isDarkMode ? '#000' : '#fff', 
                          color: isDarkMode ? '#fff' : '#000', 
                          borderRadius: '8px', 
                          border: isDarkMode ? '1px solid #000' : '1px solid #d1d5db',
                          cursor: 'pointer', transition: 'all 0.2s',
                          width: '150px', height: '44px', boxSizing: 'border-box'
                        }}
                        onMouseOver={e=>e.currentTarget.style.opacity='0.8'}
                        onMouseOut={e=>e.currentTarget.style.opacity='1'}
                      >
                        <svg viewBox="0 0 512 512" width="22" height="22">
                          <path fill="#4db6ac" d="M12 51l243 243L512 12 12 12z" opacity=".05"/>
                          <path fill="#3bccff" d="M10 24L10 488c0 10 7 18 17 21l246-253L10 24z"/>
                          <path fill="#ffeb3b" d="M495 229L273 256l222 27c10-2 17-11 17-21s-7-19-17-21z"/>
                          <path fill="#f44336" d="M273 256L27 512c10 2 20 0 27-7l219-249z"/>
                          <path fill="#4caf50" d="M27 7c-7 7-10 12-10 17l256 232L495 229c11-1 17-11 17-21s-6-14-17-21L54 7C47 0 37-2 27 7z"/>
                        </svg>
                        <div style={{ textAlign: 'left', display: 'flex', flexDirection: 'column', justifyContent: 'center', marginTop: '-2px' }}>
                          <span style={{ fontSize: '10px', fontWeight: '500', lineHeight: '1', letterSpacing: '0.2px' }}>GET IT ON</span>
                          <span style={{ fontSize: '15px', fontWeight: '600', lineHeight: '1.1', letterSpacing: '-0.3px', marginTop: '2px' }}>Google Play</span>
                        </div>
                      </button>
                    </>
                  );
                })()}
             </div>

             <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
                <div style={{ width: '200px', height: '200px', border: '1px solid #e5e7eb', borderRadius: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#ffffff', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}>
                  <QrCode size={120} color="#111827" />
                </div>
                <span style={{ fontSize: '14px', color: '#6b7280', fontWeight: '500' }}>Scan to download for mobile</span>
             </div>
          </div>
        );

      case 3: // Mobile Input
        return (
          <div style={{ width: '100%', maxWidth: '400px', textAlign: 'center', animation: 'fadeIn 0.5s ease-out' }}>
            <div style={{ position: 'absolute', top: '40px', left: '40px' }}>
              <button 
                onClick={() => setStep(1)}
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

            <div style={{ marginBottom: '48px' }}>
              <h2 style={{ fontSize: '32px', fontWeight: '600', color: '#111827', marginBottom: '16px', letterSpacing: '-1.2px' }}>
                Register as a {role === 'company' ? 'Company' : 'Transporter'}
              </h2>
              <p style={{ fontSize: '16px', color: '#6b7280', fontWeight: '400' }}>
                {role === 'company' ? 'Sign up to post loads and book trucks instantly.' : 'Sign up to find reliable loads and grow your fleet.'}
              </p>
            </div>

            <form onSubmit={handleSubmitMobile} style={{ textAlign: 'left' }}>
              <div style={{ marginBottom: '32px' }}>
                <label style={{ fontSize: '14px', fontWeight: '500', color: '#4b5563', marginBottom: '10px', display: 'block' }}>
                  Mobile Number
                </label>
                <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                  <div style={{
                    position: 'absolute',
                    left: '20px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    color: '#111827',
                    fontWeight: '500',
                    fontSize: '16px',
                    pointerEvents: 'none',
                    opacity: mobile ? 1 : 0,
                    transition: 'opacity 0.2s'
                  }}>
                    <span>🇮🇳</span>
                    <span>+91</span>
                    <div style={{ width: '1px', height: '20px', backgroundColor: '#e5e7eb', margin: '0 4px' }} />
                  </div>
                  <input 
                    type="tel" 
                    required 
                    placeholder="Enter your mobile number" 
                    value={mobile} 
                    maxLength={10}
                    onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
                    style={{
                      width: '100%', 
                      padding: '16px 20px', 
                      paddingLeft: mobile ? '95px' : '20px',
                      borderRadius: '12px', 
                      border: '1px solid #e5e7eb',
                      fontSize: '16px', 
                      color: '#111827', 
                      outline: 'none', 
                      backgroundColor: '#ffffff',
                      transition: 'all 0.2s', 
                      boxSizing: 'border-box',
                      boxShadow: '0 1px 2px rgba(0,0,0,0.05)'
                    }}
                    onFocus={(e) => { 
                      e.currentTarget.style.borderColor = '#3b82f6'; 
                      e.currentTarget.style.boxShadow = '0 0 0 4px rgba(59, 130, 246, 0.1)';
                    }}
                    onBlur={(e) => { 
                      e.currentTarget.style.borderColor = '#e5e7eb'; 
                      e.currentTarget.style.boxShadow = '0 1px 2px rgba(0,0,0,0.05)'; 
                    }}
                  />
                </div>
              </div>

              <button 
                type="submit" 
                disabled={viewState === 'loading' || mobile.length < 10}
                style={{
                  width: '100%', 
                  padding: '18px', 
                  backgroundColor: (mobile.length < 10) ? '#93c5fd' : '#2563eb', // Matches the light blue in image if incomplete
                  color: 'white', 
                  border: 'none', 
                  borderRadius: '12px',
                  fontSize: '16px', 
                  fontWeight: '600', 
                  cursor: (viewState === 'loading' || mobile.length < 10) ? 'not-allowed' : 'pointer',
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center', 
                  gap: '10px',
                  transition: 'all 0.2s',
                  boxShadow: mobile.length === 10 ? '0 4px 12px rgba(37, 99, 235, 0.2)' : 'none'
                }}
                onMouseOver={(e) => { if(mobile.length === 10 && viewState !== 'loading') e.currentTarget.style.backgroundColor = '#1d4ed8'; }}
                onMouseOut={(e) => { if(mobile.length === 10 && viewState !== 'loading') e.currentTarget.style.backgroundColor = '#2563eb'; }}
              >
                {viewState === 'loading' ? <><Loader2 size={20} className="animate-spin" /> Processing...</> : 'Continue'}
              </button>
            </form>

            <div style={{ textAlign: 'center', marginTop: '32px', fontSize: '14px', color: '#6b7280' }}>
              Already have an account? <span onClick={onSwitchToLogin} style={{ color: '#3b82f6', fontWeight: '600', cursor: 'pointer', textDecoration: 'none' }}>Sign In</span>
            </div>
          </div>
        );

      case 4: // OTP Verification
        return (
          <div style={{ width: '100%', maxWidth: '440px', textAlign: 'center', animation: 'fadeIn 0.5s ease-out' }}>
            <div style={{ position: 'absolute', top: '40px', left: '40px' }}>
              <button 
                onClick={() => {setStep(3); setMfaCode(['','','','','','']); setViewState('default')}}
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

            <div style={{ marginBottom: '40px' }}>
              <h1 style={{ fontSize: '30px', fontWeight: '600', color: '#111827', marginBottom: '12px', letterSpacing: '-1px' }}>
                Two-Factor Authentication
              </h1>
              <p style={{ fontSize: '15px', color: '#6b7280', fontWeight: '400' }}>
                Enter the 6-digit sent to your Mobile Number
              </p>
            </div>
            
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '20px', marginBottom: '60px', position: 'relative' }}>
                
                {/* Group 1: Digits 0-2 */}
                <div style={{ display: 'flex', border: '1px solid #e5e7eb', borderRadius: '16px', overflow: 'hidden', backgroundColor: '#ffffff', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
                  {[0, 1, 2].map((i) => (
                    <input
                      key={`mfa1-${i}`} 
                      ref={(el) => (mfaInputsRef.current[i] = el)}
                      type="text" maxLength={1} value={mfaCode[i]}
                      onChange={(e) => handleMfaChange(i, e.target.value)} 
                      onKeyDown={(e) => handleMfaKeyDown(i, e)}
                      style={{
                        width: '56px', height: '64px', textAlign: 'center', fontSize: '24px', fontWeight: '600', color: '#111827',
                        border: 'none', borderRight: i < 2 ? '1px solid #f3f4f6' : 'none', outline: 'none', transition: 'all 0.2s',
                        backgroundColor: 'transparent'
                      }}
                      onFocus={(e) => { e.currentTarget.parentElement.style.borderColor = '#3b82f6'; e.currentTarget.parentElement.style.boxShadow = '0 0 0 4px rgba(59, 130, 246, 0.1)'; }}
                      onBlur={(e) => { e.currentTarget.parentElement.style.borderColor = '#e5e7eb'; e.currentTarget.parentElement.style.boxShadow = '0 1px 2px rgba(0,0,0,0.05)'; }}
                    />
                  ))}
                </div>
                
                {/* Central Separator */}
                <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#cbd5e1' }} />
                
                {/* Group 2: Digits 3-5 */}
                <div style={{ display: 'flex', border: '1px solid #e5e7eb', borderRadius: '16px', overflow: 'hidden', backgroundColor: '#ffffff', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}>
                  {[3, 4, 5].map((i) => (
                    <input
                      key={`mfa2-${i}`} 
                      ref={(el) => (mfaInputsRef.current[i] = el)}
                      type="text" maxLength={1} value={mfaCode[i]}
                      onChange={(e) => handleMfaChange(i, e.target.value)} 
                      onKeyDown={(e) => handleMfaKeyDown(i, e)}
                      style={{
                        width: '56px', height: '64px', textAlign: 'center', fontSize: '24px', fontWeight: '600', color: '#111827',
                        border: 'none', borderRight: i < 5 ? '1px solid #f3f4f6' : 'none', outline: 'none', transition: 'all 0.2s',
                        backgroundColor: 'transparent'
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
                          onClick={() => setCountdown(30)}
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
          </div>
        );

      case 5: // Profile Setting
        {
          const layoutProps = {
            profile, setProfile, showPassword, setShowPassword,
            showConfirmPassword, setShowConfirmPassword,
            viewState, role, handleSubmitProfile, setStep,
            slides, currentSlide, logoPreview, onLogoChange: handleLogoChange
          };

          // Layouts 3, 4, 5 are full-viewport overlays — they render their own backgrounds
          if (layoutStyle === 3) return <LayoutStyle3 {...layoutProps} />;
          if (layoutStyle === 4) return <LayoutStyle4 {...layoutProps} />;
          if (layoutStyle === 5) return <LayoutStyle5 {...layoutProps} />;
          
          // Layouts 1 renders inside the existing right panel
          return <LayoutStyle1 {...layoutProps} />;
        }

      default:
        return null;
    }
  };

  // For overlay layout styles (3, 4, 5) on step 5, render directly without the split-panel wrapper
  if (step === 5 && layoutStyle >= 3) {
    const layoutProps = {
      profile, setProfile, showPassword, setShowPassword,
      showConfirmPassword, setShowConfirmPassword,
      viewState, role, handleSubmitProfile, setStep,
      slides, currentSlide, logoPreview, onLogoChange: handleLogoChange
    };

    return (
      <>
        {layoutStyle === 3 && <LayoutStyle3 {...layoutProps} />}
        {layoutStyle === 4 && <LayoutStyle4 {...layoutProps} />}
        {layoutStyle === 5 && <LayoutStyle5 {...layoutProps} />}
        
        {/* Layout Switcher — glass pill for dark backgrounds */}
        <button
          onClick={() => setLayoutStyle(prev => {
            const next = (prev % 5) + 1;
            return next === 2 ? 3 : next;
          })}
          style={{
            position: 'fixed', top: '24px', right: '24px', zIndex: 200,
            display: 'flex', alignItems: 'center', gap: '8px',
            padding: '10px 18px', borderRadius: '30px',
            backgroundColor: 'rgba(255,255,255,0.12)', backdropFilter: 'blur(12px)',
            border: '1px solid rgba(255,255,255,0.2)',
            color: '#ffffff', fontSize: '12px', fontWeight: '600',
            cursor: 'pointer', transition: 'all 0.2s',
            boxShadow: '0 4px 12px rgba(0,0,0,0.15)'
          }}
          onMouseOver={e => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.2)'; }}
          onMouseOut={e => { e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.12)'; }}
        >
          <Layers size={14} />
          Layout {layoutStyle} / 5
        </button>

        <style>
          {`
            @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
            .animate-spin { animation: spin 1s linear infinite; }
            @keyframes fadeIn { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: translateY(0); } }
          `}
        </style>
      </>
    );
  }

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      backgroundColor: '#F8FAFC', 
      display: 'flex',
      gap: '20px', 
      padding: '20px', 
      boxSizing: 'border-box',
      fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
    }}>
      
      {/* Layout Switcher — solid pill for light backgrounds (only on step 5) */}
      {step === 5 && (
        <button
          onClick={() => setLayoutStyle(prev => {
            const next = (prev % 5) + 1;
            return next === 2 ? 3 : next;
          })}
          style={{
            position: 'fixed', top: '24px', right: '24px', zIndex: 200,
            display: 'flex', alignItems: 'center', gap: '8px',
            padding: '10px 18px', borderRadius: '30px',
            backgroundColor: '#ffffff',
            border: '1px solid #e5e7eb',
            color: '#374151', fontSize: '12px', fontWeight: '600',
            cursor: 'pointer', transition: 'all 0.2s',
            boxShadow: '0 2px 8px rgba(0,0,0,0.06)'
          }}
          onMouseOver={e => { e.currentTarget.style.borderColor = '#3b82f6'; e.currentTarget.style.boxShadow = '0 4px 12px rgba(59,130,246,0.15)'; }}
          onMouseOut={e => { e.currentTarget.style.borderColor = '#e5e7eb'; e.currentTarget.style.boxShadow = '0 2px 8px rgba(0,0,0,0.06)'; }}
        >
          <Layers size={14} />
          Layout {layoutStyle} / 5
        </button>
      )}

      {/* Left Panel: Carousel (Shared across steps) */}
      <div className="login-left-panel" style={{
        flex: '0.6',
        position: 'relative',
        borderRadius: '24px',
        overflow: 'hidden',
        boxShadow: '0 8px 30px rgba(0, 0, 0, 0.12), 0 2px 8px rgba(0, 0, 0, 0.06)',
        border: '1px solid rgba(0, 0, 0, 0.06)'
      }}>
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
          backgroundImage: `url("${slides[currentSlide].image}")`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          transition: 'background-image 1.2s cubic-bezier(0.4, 0, 0.2, 1)',
        }}>
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
            background: 'linear-gradient(to bottom, rgba(0,0,0,0) 30%, rgba(0,0,0,0.4) 60%, rgba(0,0,0,0.9) 100%)'
          }} />
          
          <div style={{
            position: 'absolute', bottom: '80px', left: '0', right: '0',
            textAlign: 'center', color: 'white', padding: '0 60px',
            animation: 'fadeIn 0.8s ease-out'
          }}>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginBottom: '32px' }}>
              {slides.map((_, idx) => (
                <div 
                  key={idx}
                  onClick={() => setCurrentSlide(idx)}
                  style={{ 
                    width: currentSlide === idx ? '32px' : '8px', height: '8px', borderRadius: '4px', 
                    backgroundColor: currentSlide === idx ? '#ffffff' : 'rgba(255,255,255,0.35)',
                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)', cursor: 'pointer'
                  }} 
                />
              ))}
            </div>

            <h1 style={{ fontSize: '36px', fontWeight: '600', marginBottom: '16px', letterSpacing: '-1.2px', lineHeight: '1.2' }}>
              {slides[currentSlide].title}
            </h1>
            <p style={{ fontSize: '16px', fontWeight: '400', color: 'rgba(255,255,255,0.85)', maxWidth: '480px', margin: '0 auto', lineHeight: '1.6' }}>
              {slides[currentSlide].desc}
            </p>
          </div>
        </div>
      </div>

      {/* Right Panel: Dynamic Content */}
      <div className="login-right-panel" style={{
        flex: '0.4',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '40px 24px',
        position: 'relative',
        backgroundColor: '#ffffff',
        borderRadius: '24px',
        boxShadow: '0 8px 30px rgba(0, 0, 0, 0.04)',
        overflowY: 'auto'
      }}>
        {renderRightPanel()}

        {/* Global Footer - Only visible on Profile setting or initial role select */}
        {(step === 1 || step === 5) && (
          <div style={{
            position: 'absolute', bottom: '24px', left: '0', right: '0',
            textAlign: 'center', fontSize: '10px', color: '#9ca3af',
            display: 'flex', justifyContent: 'center', gap: '12px', fontWeight: '500'
          }}>
            <span>© 2026 Ziptruck. Internal System Only.</span>
            <span style={{ cursor: 'pointer' }}>Privacy Policy</span>
            <span style={{ cursor: 'pointer' }}>System Status</span>
          </div>
        )}
      </div>
      
      <style>
        {`
          @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
          .animate-spin { animation: spin 1s linear infinite; }
          @keyframes fadeIn { from { opacity: 0; transform: translateY(5px); } to { opacity: 1; transform: translateY(0); } }

          @media (max-width: 1024px) {
            .login-left-panel { display: none !important; }
            .login-right-panel { flex: 1 !important; padding: 40px !important; }
          }
        `}
      </style>
    </div>
  );
};

export default UserSignupView;

