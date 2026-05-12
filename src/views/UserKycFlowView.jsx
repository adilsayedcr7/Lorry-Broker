import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { OnboardingLayout } from '../components/KycLayoutStyles';
import { useNavigate, useSearchParams } from 'react-router-dom';

const UserKycFlowView = ({ onComplete }) => {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const role = searchParams.get('role') || 'company'; // 'company' | 'transporter'
    const isTransporter = role === 'transporter';

    // Both roles:  0:Email, 1:OTP, 2:BizDetails, 3:BizAddress, 4:Legal, 5:Docs, 6:Review, 7:Completion
    const reviewStep = 6;
    const completionStep = 7;

    // Core state
    const [step, setStep] = useState(0);
    
    // Layout switcher (for demo)

    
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
        if (step < completionStep) setStep(step + 1);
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
        setStep(completionStep);
    };



    const renderLayout = () => {
        const props = {
            step, setStep, handleNext, kycData, setKycData,
            mfaCode, setMfaCode, handleMfaChange, handleMfaKeyDown, mfaInputsRef, 
            countdown, setCountdown, viewState,
            startDigilockerVerification, uploadMode, setUploadMode,
            verificationMethod, handleUploadSubmit, onFinalSubmit,
            role, reviewStep, completionStep, onComplete
        };

        return <OnboardingLayout {...props} />;
    };

    return (
        <div style={{ position: 'relative', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
            {renderLayout()}

            {/* Digilocker Gateway Modal Overlay */}
            {showDigilockerModal && createPortal(
                <div style={{
                    position: 'fixed', inset: 0, zIndex: 10000,
                    backgroundColor: 'rgba(15, 23, 42, 0.65)', backdropFilter: 'blur(12px)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    padding: '20px', animation: 'modalFadeIn 0.2s ease-out'
                }}>
                    <div style={{
                        backgroundColor: '#ffffff', borderRadius: '12px', width: '100%', maxWidth: '700px',
                        height: '600px', display: 'flex', flexDirection: 'column', overflow: 'hidden',
                        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)', animation: 'modalScaleUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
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
                </div>, document.body
            )}


        </div>
    );
};

export default UserKycFlowView;
