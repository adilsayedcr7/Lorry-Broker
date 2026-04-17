import React, { useState, useRef, useEffect } from 'react';
import { LayoutStyle1, LayoutStyle3, LayoutStyle4, LayoutStyle5 } from '../components/KycLayoutStyles';
import { useNavigate } from 'react-router-dom';

const UserKycFlowView = () => {
    const navigate = useNavigate();
    
    // Core state
    const [step, setStep] = useState(0); 
    /*
      0: Email
      1: OTP
      2: Business Details
      3: Business Address
      4: Legal & Compliance
      5: Documents
    */
    
    // Layout switcher (for demo)
    const [layoutStyle, setLayoutStyle] = useState(3);
    
    // Form data
    const [kycData, setKycData] = useState({
        email: '',
        name: 'ATX Holdings',         // Pre-filled from signup context
        contactName: 'John Doe',      // Pre-filled
        businessActivity: '',
        address: '',
        pincode: '',
        city: '',
        state: '',
        gstin: '',
        pan: '',
        tin: '',
        cin: '',
        employees: '',
        yearsInBiz: ''
    });

    // Dummy logic: autofill City/State if pincode length >= 6
    useEffect(() => {
        if (kycData.pincode && kycData.pincode.length >= 6) {
            setKycData(prev => ({
                ...prev,
                city: 'Kochi', // Mock autofilled city
                state: 'Kerala' // Mock autofilled state (readonly)
            }));
        } else {
            // Reset if pincode is cleared
            if (kycData.state === 'Kerala') {
                setKycData(prev => ({ ...prev, city: '', state: '' }));
            }
        }
    }, [kycData.pincode]);

    // MFA logic
    const [mfaCode, setMfaCode] = useState(['', '', '', '', '', '']);
    const mfaInputsRef = useRef([]);
    const [countdown, setCountdown] = useState(30);
    const [viewState, setViewState] = useState('default');

    useEffect(() => {
        let timer;
        if (step === 1 && countdown > 0) {
            timer = setInterval(() => setCountdown(c => c - 1), 1000);
        }
        return () => clearInterval(timer);
    }, [step, countdown]);

    const handleMfaChange = (index, value) => {
        if (!/^\d*$/.test(value)) return;
        const newCode = [...mfaCode];
        newCode[index] = value;
        setMfaCode(newCode);
        if (value.length === 1 && index < 5) {
            if (mfaInputsRef.current[index + 1]) mfaInputsRef.current[index + 1].focus();
        }
        if (newCode.every(digit => digit !== '')) {
            handleVerifyOtp();
        }
    };

    const handleVerifyOtp = () => {
        setViewState('signing_in');
        setTimeout(() => {
            setViewState('mfa_success');
            setTimeout(() => {
                setViewState('default');
                setStep(2);
            }, 1000);
        }, 1200);
    };

    const handleMfaKeyDown = (index, e) => {
        if (e.key === 'Backspace' && mfaCode[index] === '' && index > 0) {
            if (mfaInputsRef.current[index - 1]) mfaInputsRef.current[index - 1].focus();
        }
    };

    const handleNext = () => {
        if (step < 6) setStep(step + 1);
    };

    // Digilocker Modal State
    const [showDigilockerModal, setShowDigilockerModal] = useState(false);
    const [isDigilockerVerifying, setIsDigilockerVerifying] = useState(false);

    // Document Upload Form State
    const [uploadMode, setUploadMode] = useState(false);

    // Final Completion State
    const [verificationMethod, setVerificationMethod] = useState(''); // 'digilocker' | 'upload'

    const startDigilockerVerification = () => {
        setShowDigilockerModal(true);
        setIsDigilockerVerifying(true);
        setTimeout(() => {
            setIsDigilockerVerifying(false);
            setShowDigilockerModal(false);
            setVerificationMethod('digilocker');
            handleNext();
        }, 2500);
    };

    const handleUploadSubmit = () => {
        setVerificationMethod('upload');
        handleNext();
    };

    const onFinalSubmit = () => {
        setStep(7);
    };

    const renderLayout = () => {
        const props = {
            step, setStep, handleNext, kycData, setKycData,
            mfaCode, setMfaCode, handleMfaChange, handleMfaKeyDown, mfaInputsRef, 
            countdown, setCountdown, viewState,
            startDigilockerVerification, uploadMode, setUploadMode,
            verificationMethod, handleUploadSubmit, onFinalSubmit
        };

        switch (layoutStyle) {
            case 1: return <LayoutStyle1 {...props} />;
            case 3: return <LayoutStyle3 {...props} />;
            case 4: return <LayoutStyle4 {...props} />;
            case 5: return <LayoutStyle5 {...props} />;
            default: return <LayoutStyle3 {...props} />;
        }
    };

    return (
        <div style={{ position: 'relative', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
            {renderLayout()}

            {/* Digilocker Gateway Modal Overlay */}
            {showDigilockerModal && (
                <div style={{
                    position: 'fixed', inset: 0, zIndex: 9999,
                    backgroundColor: 'rgba(0, 0, 0, 0.4)', backdropFilter: 'blur(4px)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    padding: '20px'
                }}>
                    <div style={{
                        backgroundColor: '#ffffff', borderRadius: '12px', width: '100%', maxWidth: '700px',
                        height: '600px', display: 'flex', flexDirection: 'column', overflow: 'hidden',
                        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)', animation: 'scaleIn 0.2s ease-out'
                    }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 24px', borderBottom: '1px solid #f3f4f6' }}>
                            <span style={{ fontSize: '14px', fontWeight: '600', color: '#111827' }}>Digilocker Gateway</span>
                            <button 
                              onClick={() => setShowDigilockerModal(false)}
                              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '4px' }}
                              onMouseOver={e => e.currentTarget.style.backgroundColor = '#f3f4f6'}
                              onMouseOut={e => e.currentTarget.style.backgroundColor = 'transparent'}
                            >
                                <span style={{ color: '#6b7280', fontSize: '20px', lineHeight: '20px' }}>×</span>
                            </button>
                        </div>
                        <div style={{ flex: 1, backgroundColor: '#f0f4f8', margin: '20px', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            {isDigilockerVerifying && (
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
                                    <div style={{ width: '32px', height: '32px', border: '3px solid #3b82f6', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
                                    <p style={{ color: '#6b7280', fontSize: '14px', fontWeight: '500' }}>Verifying via Digilocker API...</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

            {/* Layout Style Switcher (Floating Admin Control) */}
            <div style={{
                position: 'fixed', bottom: '24px', left: '50%', transform: 'translateX(-50%)',
                backgroundColor: 'rgba(17, 24, 39, 0.9)', backdropFilter: 'blur(8px)',
                borderRadius: '50px', padding: '8px 16px', display: 'flex', gap: '8px', zIndex: 1000,
                boxShadow: '0 10px 25px rgba(0,0,0,0.2)'
            }}>
                {[1, 3, 4, 5].map((num) => (
                    <button
                        key={num}
                        onClick={() => setLayoutStyle(num)}
                        style={{
                            width: '40px', height: '40px', borderRadius: '50%', border: 'none',
                            backgroundColor: layoutStyle === num ? '#3b82f6' : 'transparent',
                            color: layoutStyle === num ? 'white' : '#9ca3af',
                            fontWeight: '600', fontSize: '14px', cursor: 'pointer',
                            display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s',
                        }}
                    >
                        {num}
                    </button>
                ))}
            </div>
        </div>
    );
};

export default UserKycFlowView;
