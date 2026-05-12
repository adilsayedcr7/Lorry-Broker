import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { 
    VehicleProfileStep, 
    VehicleDetailsStep, 
    VehicleDocUploadStep, 
    VehiclePictureUploadStep, 
    KycHeaderBadge,
    KycReviewSubmitStep,
    KycCompletionStep
} from '../components/KycLayoutStyles';

// Local layout wrapper to mimic OnboardingLayout but tailored for Add Vehicle
const VehicleOnboardingLayout = ({ 
  step, setStep, handleNext, onFinalSubmit, onComplete,
  vehicleData, setVehicleData, vehicleDocs, handleVehicleDocUpload, handleVehicleDocDelete,
  vehicleDetails, setVehicleDetails, vehicleDocFiles, handleVehicleFileUpload, handleVehicleFileDelete,
  vehicleImages, handleVehicleImageUpload, handleVehicleImageDelete,
  completionStep
}) => {
  return (
    <div style={{ position: 'fixed', inset: 0, background: 'linear-gradient(160deg, #0f172a 0%, #1e293b 40%, #334155 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px', fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif' }}>
       <div style={{ position: 'absolute', top: '10%', left: '15%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(59,130,246,0.15) 0%, transparent 70%)', borderRadius: '50%', pointerEvents: 'none' }} />
       <div style={{ width: '100%', maxWidth: '960px', display: 'flex', gap: '24px' }}>
          
          {/* Left Nav */}
          <div style={{ flex: '0 0 260px', display: 'flex', flexDirection: 'column', gap: '16px', backgroundColor: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '20px', padding: '28px 24px', backdropFilter: 'blur(12px)' }}>
             <button onClick={() => window.history.back()} style={{ width: '40px', height: '40px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.1)', backgroundColor: 'transparent', color: 'white', cursor: 'pointer', marginBottom: '8px' }}><ArrowLeft size={18} /></button>
             <div>
                <h2 style={{ fontSize: '22px', fontWeight: 'bold', color: 'white', margin: '0 0 4px' }}>Add Vehicle</h2>
                <p style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)', margin: 0 }}>Register your truck.</p>
             </div>
             <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', mt: '16px' }}>
                <div style={{ padding: '12px', borderRadius: '12px', backgroundColor: step === 0 ? 'rgba(59,130,246,0.1)' : 'transparent', border: step === 0 ? '1px solid rgba(59,130,246,0.3)' : '1px solid transparent', color: 'white' }}>1. Basic Profile</div>
                <div style={{ padding: '12px', borderRadius: '12px', backgroundColor: step === 1 ? 'rgba(59,130,246,0.1)' : 'transparent', border: step === 1 ? '1px solid rgba(59,130,246,0.3)' : '1px solid transparent', color: 'white' }}>2. Details</div>
                <div style={{ padding: '12px', borderRadius: '12px', backgroundColor: step === 2 ? 'rgba(59,130,246,0.1)' : 'transparent', border: step === 2 ? '1px solid rgba(59,130,246,0.3)' : '1px solid transparent', color: 'white' }}>3. Documents</div>
                <div style={{ padding: '12px', borderRadius: '12px', backgroundColor: step === 3 ? 'rgba(59,130,246,0.1)' : 'transparent', border: step === 3 ? '1px solid rgba(59,130,246,0.3)' : '1px solid transparent', color: 'white' }}>4. Images</div>
             </div>
          </div>

          {/* Right Form */}
          <div style={{ flex: 1, backgroundColor: '#ffffff', borderRadius: '20px', padding: '48px 52px', boxShadow: '0 20px 60px rgba(0, 0, 0, 0.15)', height: '600px', display: 'flex', flexDirection: 'column' }}>
             {(step < completionStep) && (
               <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '32px', flexShrink: 0 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                     <KycHeaderBadge stepNumber={step + 1} />
                     <div style={{ textAlign: 'left' }}>
                        <h2 style={{ fontSize: '24px', fontWeight: 'bold', margin: '0 0 4px', color: '#111827' }}>
                            {step === 0 && 'Add Vehicle Profile'}
                           {step === 1 && 'Enter Vehicle Details'}
                           {step === 2 && 'Upload Vehicle Documents'}
                           {step === 3 && 'Upload Vehicle Picture'}
                        </h2>
                        <p style={{ fontSize: '13px', color: '#6b7280', margin: 0 }}>
                           {step === 0 && 'Enter the basic profile of your Vehicle'}
                           {step === 1 && 'Provide fitness, permit and insurance details'}
                           {step === 2 && 'Upload documents for your Vehicle Details'}
                           {step === 3 && 'Upload images of your Vehicle'}
                        </p>
                     </div>
                  </div>
                  {/* Top Right Logo Icon */}
                  <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: '#2563eb', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <span style={{ color: 'white', fontWeight: 'bold', fontSize: '18px' }}>&#8734;</span> 
                  </div>
               </div>
             )}
             
             <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>
               <div style={{ margin: 'auto 0', width: '100%' }}>
                  {step === 0 && (
                    <VehicleProfileStep
                      vehicleData={vehicleData} setVehicleData={setVehicleData}
                      vehicleDocs={vehicleDocs} handleVehicleDocUpload={handleVehicleDocUpload} handleVehicleDocDelete={handleVehicleDocDelete}
                      onCreateProfile={handleNext} onBack={() => window.history.back()}
                    />
                  )}
                  {step === 1 && (
                    <VehicleDetailsStep vehicleDetails={vehicleDetails} setVehicleDetails={setVehicleDetails} onNext={handleNext} onBack={() => setStep(0)} />
                  )}
                  {step === 2 && (
                    <VehicleDocUploadStep vehicleDocFiles={vehicleDocFiles} handleVehicleFileUpload={handleVehicleFileUpload} handleVehicleFileDelete={handleVehicleFileDelete} onNext={handleNext} onBack={() => setStep(1)} />
                  )}
                  {step === 3 && (
                    <VehiclePictureUploadStep vehicleImages={vehicleImages} handleVehicleImageUpload={handleVehicleImageUpload} handleVehicleImageDelete={handleVehicleImageDelete} onNext={onFinalSubmit} onBack={() => setStep(2)} />
                  )}
                  {step === 4 && <KycCompletionStep message="Your vehicle has been added successfully." onComplete={onComplete} />}
               </div>
             </div>
          </div>
       </div>
    </div>
  );
};


const UserAddVehicleView = ({ onComplete }) => {
    const [step, setStep] = useState(0);
    const completionStep = 4;

    const [vehicleData, setVehicleData] = useState({
        rcNumber: '',
        rcValidUntil: '',
        modelMakeYear: '',
        payload: '',
        vehicleImagePreview: null,
    });

    const [vehicleDocs, setVehicleDocs] = useState({
        rcFront: { status: 'idle' },
        rcBack: { status: 'idle' },
    });

    const [vehicleDetails, setVehicleDetails] = useState({
        insuranceNumber: '', insuranceValid: '',
        fitnessNumber: '', fitnessValid: '',
        permitNumber: '', permitValid: '',
        pucNumber: '', pucValid: '',
        gpsNumber: '', gpsValid: '',
        taxNumber: '', taxValid: '',
    });

    const [vehicleDocFiles, setVehicleDocFiles] = useState({
        vInsurance: { status: 'idle' }, vFitness: { status: 'idle' },
        vPermit: { status: 'idle' }, vPuc: { status: 'idle' },
        vGps: { status: 'idle' }, vTax: { status: 'idle' },
    });

    const [vehicleImages, setVehicleImages] = useState({
        front: { status: 'idle' }, back: { status: 'idle' },
        left: { status: 'idle' }, right: { status: 'idle' },
        floor: { status: 'idle' },
    });

    const simulateUpload = (setter, fieldId, fileName) => {
        setter(prev => ({ ...prev, [fieldId]: { status: 'uploading', progress: 0, name: fileName, size: '356 KB' } }));
        let progress = 0;
        const interval = setInterval(() => {
            progress += 20;
            setter(prev => ({ ...prev, [fieldId]: { ...prev[fieldId], progress: Math.min(progress, 100) } }));
            if (progress >= 100) {
                clearInterval(interval);
                setter(prev => ({ ...prev, [fieldId]: { ...prev[fieldId], status: 'uploaded' } }));
            }
        }, 300);
    };

    const handleVehicleDocUpload = (fieldId) => {
        const names = { rcFront: 'RC_front.pdf', rcBack: 'RC_back.pdf' };
        simulateUpload(setVehicleDocs, fieldId, names[fieldId] || `${fieldId}.pdf`);
    };
    const handleVehicleDocDelete = (fieldId) => setVehicleDocs(prev => ({ ...prev, [fieldId]: { status: 'idle' } }));

    const handleVehicleFileUpload = (fieldId) => {
        const names = { vInsurance: 'Insurance.pdf', vFitness: 'Fitness.pdf', vPermit: 'Permit.pdf', vPuc: 'PUC.pdf', vGps: 'GPS Certificate.pdf', vTax: 'Tax.pdf' };
        simulateUpload(setVehicleDocFiles, fieldId, names[fieldId] || `${fieldId}.pdf`);
    };
    const handleVehicleFileDelete = (fieldId) => setVehicleDocFiles(prev => ({ ...prev, [fieldId]: { status: 'idle' } }));

    const handleVehicleImageUpload = (fieldId) => {
        const names = { front: 'Vehicle Front Side.jpg', back: 'Vehicle Back Side.jpg', left: 'Vehicle Left Side.jpg', right: 'Vehicle Right Side.jpg', floor: 'Loading Floor.jpg' };
        simulateUpload(setVehicleImages, fieldId, names[fieldId] || `${fieldId}.jpg`);
    };
    const handleVehicleImageDelete = (fieldId) => setVehicleImages(prev => ({ ...prev, [fieldId]: { status: 'idle' } }));

    const handleNext = () => {
        if (step < completionStep) setStep(step + 1);
    };

    const onFinalSubmit = () => {
        setStep(completionStep);
        setTimeout(() => {
            if (onComplete) onComplete();
        }, 3000);
    };

    const props = {
        step, setStep, handleNext, onFinalSubmit, onComplete,
        vehicleData, setVehicleData, vehicleDocs, handleVehicleDocUpload, handleVehicleDocDelete,
        vehicleDetails, setVehicleDetails, vehicleDocFiles, handleVehicleFileUpload, handleVehicleFileDelete,
        vehicleImages, handleVehicleImageUpload, handleVehicleImageDelete,
        completionStep
    };

    return (
        <div style={{ position: 'relative', minHeight: '100vh', backgroundColor: '#f8fafc' }}>
            <VehicleOnboardingLayout {...props} />
        </div>
    );
};

export default UserAddVehicleView;
