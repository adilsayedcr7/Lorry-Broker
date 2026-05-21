import React, { useState } from 'react';
import { Truck, ArrowLeft, CheckCircle2, Shield, FileText, Camera } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { 
    KycInputField,
    KycTextInput,
    DocumentDropzone,
    PrimaryButton,
    SecondaryButton
} from '../components/KycLayoutStyles';
import DatePicker from '../components/DatePicker';

const UserAddVehiclePage = () => {
    const navigate = useNavigate();
    const [submitted, setSubmitted] = useState(false);

    const [vehicleData, setVehicleData] = useState({ rcNumber: '', rcValidUntil: '', modelMakeYear: '', payload: '' });
    const [isFetching, setIsFetching] = useState(false);
    const handleRcBlur = () => {
        if (vehicleData.rcNumber && vehicleData.rcNumber.length >= 8 && !vehicleData.modelMakeYear) {
            setIsFetching(true);
            setTimeout(() => {
                setVehicleData(prev => ({ ...prev, modelMakeYear: 'Tata Ultra T.6 (2025)', rcValidUntil: '01/01/2027', payload: '6,950' }));
                setIsFetching(false);
            }, 1200);
        }
    };

    const [vehicleDocs, setVehicleDocs] = useState({ rcFront: { status: 'idle' }, rcBack: { status: 'idle' } });
    const [vehicleDetails, setVehicleDetails] = useState({
        insuranceNumber: '', insuranceValid: '', fitnessNumber: '', fitnessValid: '',
        permitNumber: '', permitValid: '', pucNumber: '', pucValid: '',
        gpsNumber: '', gpsValid: '', taxNumber: '', taxValid: '',
    });
    const [vehicleDocFiles, setVehicleDocFiles] = useState({
        vInsurance: { status: 'idle' }, vFitness: { status: 'idle' }, vPermit: { status: 'idle' },
        vPuc: { status: 'idle' }, vGps: { status: 'idle' }, vTax: { status: 'idle' },
    });
    const [vehicleImages, setVehicleImages] = useState({
        front: { status: 'idle' }, back: { status: 'idle' }, left: { status: 'idle' },
        right: { status: 'idle' }, floor: { status: 'idle' },
    });

    const simulateUpload = (setter, fieldId, fileName) => {
        setter(prev => ({ ...prev, [fieldId]: { status: 'uploading', progress: 0, name: fileName, size: '356 KB' } }));
        let progress = 0;
        const interval = setInterval(() => {
            progress += 20;
            setter(prev => ({ ...prev, [fieldId]: { ...prev[fieldId], progress: Math.min(progress, 100) } }));
            if (progress >= 100) { clearInterval(interval); setter(prev => ({ ...prev, [fieldId]: { ...prev[fieldId], status: 'uploaded' } })); }
        }, 300);
    };
    const handleVehicleDocUpload = (fid) => simulateUpload(setVehicleDocs, fid, { rcFront: 'RC_front.pdf', rcBack: 'RC_back.pdf' }[fid] || `${fid}.pdf`);
    const handleVehicleDocDelete = (fid) => setVehicleDocs(prev => ({ ...prev, [fid]: { status: 'idle' } }));
    const handleVehicleFileUpload = (fid) => simulateUpload(setVehicleDocFiles, fid, { vInsurance: 'Insurance.pdf', vFitness: 'Fitness.pdf', vPermit: 'Permit.pdf', vPuc: 'PUC.pdf', vGps: 'GPS Cert.pdf', vTax: 'Tax.pdf' }[fid] || `${fid}.pdf`);
    const handleVehicleFileDelete = (fid) => setVehicleDocFiles(prev => ({ ...prev, [fid]: { status: 'idle' } }));
    const handleVehicleImageUpload = (fid) => simulateUpload(setVehicleImages, fid, { front: 'Front.jpg', back: 'Back.jpg', left: 'Left.jpg', right: 'Right.jpg', floor: 'Floor.jpg' }[fid] || `${fid}.jpg`);
    const handleVehicleImageDelete = (fid) => setVehicleImages(prev => ({ ...prev, [fid]: { status: 'idle' } }));

    const handleBackToFleet = () => navigate('/user/fleet');

    const specFields = [
        { id: 'insurance', label: 'Insurance', icon: '🛡️', numKey: 'insuranceNumber', dateKey: 'insuranceValid', ph: 'Policy number' },
        { id: 'fitness', label: 'Fitness', icon: '✅', numKey: 'fitnessNumber', dateKey: 'fitnessValid', ph: 'Certificate #' },
        { id: 'permit', label: 'Permit', icon: '📋', numKey: 'permitNumber', dateKey: 'permitValid', ph: 'Permit #' },
        { id: 'puc', label: 'PUC', icon: '💨', numKey: 'pucNumber', dateKey: 'pucValid', ph: 'PUC #' },
        { id: 'gps', label: 'GPS', icon: '📡', numKey: 'gpsNumber', dateKey: 'gpsValid', ph: 'Device ID' },
        { id: 'tax', label: 'Road Tax', icon: '🧾', numKey: 'taxNumber', dateKey: 'taxValid', ph: 'Receipt #' },
    ];
    const docFields = [
        { id: 'vInsurance', label: 'Insurance', ul: 'Insurance' }, { id: 'vFitness', label: 'Fitness', ul: 'Fitness' },
        { id: 'vPermit', label: 'Permit', ul: 'Permit' }, { id: 'vPuc', label: 'PUC', ul: 'PUC' },
        { id: 'vGps', label: 'GPS Cert.', ul: 'GPS' }, { id: 'vTax', label: 'Tax Receipt', ul: 'Tax' },
    ];
    const imageFields = [
        { id: 'front', label: 'Front View' }, { id: 'back', label: 'Rear View' },
        { id: 'left', label: 'Left Side' }, { id: 'right', label: 'Right Side' }, { id: 'floor', label: 'Load Floor' },
    ];

    // Section header component
    const SectionHeader = ({ icon, title, subtitle }) => (
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <div style={{ width: '34px', height: '34px', borderRadius: '10px', backgroundColor: 'var(--icon-bg-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                {icon}
            </div>
            <div>
                <h3 style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>{title}</h3>
                {subtitle && <p style={{ fontSize: '11px', color: 'var(--text-muted)', margin: '1px 0 0' }}>{subtitle}</p>}
            </div>
        </div>
    );

    if (submitted) {
        return (
            <div style={{ height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-color)', borderRadius: 'var(--card-radius)' }}>
                <div style={{ padding: '20px 32px', backgroundColor: 'var(--card-bg)', borderBottom: '1px solid var(--border-light)', borderTopLeftRadius: 'var(--card-radius)', borderTopRightRadius: 'var(--card-radius)' }}>
                    <h1 style={{ fontSize: '22px', fontWeight: '700', color: 'var(--text-main)', margin: 0, display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <Truck size={24} color="var(--primary-blue)" /> Add New Vehicle
                    </h1>
                </div>
                <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: '24px', border: '1px solid var(--border-medium)', padding: '56px 64px', textAlign: 'center', boxShadow: 'var(--shadow-md)', maxWidth: '480px', animation: 'fadeIn 0.4s ease-out' }}>
                        <div style={{ width: '88px', height: '88px', backgroundColor: 'var(--semantic-success-bg)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 28px' }}>
                            <CheckCircle2 size={44} color="var(--semantic-success-text)" />
                        </div>
                        <h2 style={{ fontSize: '22px', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 10px' }}>Vehicle Added!</h2>
                        <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: '0 0 32px', lineHeight: '1.6' }}>
                            Your vehicle has been registered and is pending admin verification.
                        </p>
                        <PrimaryButton onClick={handleBackToFleet}>Back to Fleet</PrimaryButton>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-color)', borderRadius: 'var(--card-radius)' }}>
            {/* ─── Header ─── */}
            <div style={{ padding: '20px 32px', backgroundColor: 'var(--card-bg)', borderBottom: '1px solid var(--border-light)', borderTopLeftRadius: 'var(--card-radius)', borderTopRightRadius: 'var(--card-radius)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <button onClick={handleBackToFleet} style={{ width: '40px', height: '40px', borderRadius: '12px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all 0.2s' }}
                        onMouseOver={e => e.currentTarget.style.backgroundColor = 'var(--border-light)'}
                        onMouseOut={e => e.currentTarget.style.backgroundColor = 'var(--bg-color)'}>
                        <ArrowLeft size={20} />
                    </button>
                    <div>
                        <h1 style={{ fontSize: '22px', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 2px 0', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <Truck size={24} color="var(--primary-blue)" /> Add New Vehicle
                        </h1>
                        <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0 }}>Fill in all sections below and submit</p>
                    </div>
                </div>
                <button
                    onClick={() => setSubmitted(true)}
                    style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 28px', backgroundColor: 'var(--primary-blue)', color: 'white', borderRadius: '12px', border: 'none', fontSize: '14px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s', boxShadow: '0 4px 14px rgba(62,99,221,0.25)' }}
                    onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 6px 20px rgba(62,99,221,0.35)'; }}
                    onMouseOut={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = '0 4px 14px rgba(62,99,221,0.25)'; }}
                >
                    Submit Vehicle
                </button>
            </div>

            {/* ─── Scrollable Form ─── */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '24px 32px 40px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

                    {/* ═══ Two-Column Layout for Balance ═══ */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '24px', alignItems: 'start' }}>

                        {/* ── Left Column ── */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>

                        {/* ── Vehicle Identity ── */}
                        <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: '16px', border: '1px solid var(--border-medium)', padding: '24px', display: 'flex', flexDirection: 'column' }}>
                            <SectionHeader icon={<Truck size={17} color="var(--primary-blue)" />} title="Vehicle Identity" subtitle="RC & basic vehicle info" />
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                                    <KycInputField label="RC Number" required>
                                        <KycTextInput value={vehicleData.rcNumber} placeholder="KL-01-AB-1234" onChange={e => setVehicleData({...vehicleData, rcNumber: e.target.value})} onBlur={handleRcBlur} />
                                    </KycInputField>
                                    <KycInputField label="RC Valid Until" required>
                                        <KycTextInput value={vehicleData.rcValidUntil} placeholder="DD/MM/YYYY" onChange={e => setVehicleData({...vehicleData, rcValidUntil: e.target.value})} />
                                    </KycInputField>
                                </div>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                                    <KycInputField label="Model / Make">
                                        <KycTextInput value={vehicleData.modelMakeYear} placeholder={isFetching ? 'Fetching...' : 'Auto-filled'} disabled style={{ backgroundColor: 'var(--disabled-bg)', color: 'var(--text-muted)' }} />
                                    </KycInputField>
                                    <KycInputField label="Payload (Kg)" required>
                                        <KycTextInput value={vehicleData.payload} placeholder="e.g. 6950" onChange={e => setVehicleData({...vehicleData, payload: e.target.value})} />
                                    </KycInputField>
                                </div>
                                <div style={{ height: '1px', backgroundColor: 'var(--border-light)', margin: '2px 0' }} />
                                <div>
                                    <label style={{ fontSize: '11px', fontWeight: '700', color: 'var(--text-muted)', marginBottom: '8px', display: 'block', textTransform: 'uppercase', letterSpacing: '0.3px' }}>Registration Certificate</label>
                                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                                        <DocumentDropzone fieldId="rcFront" label="RC Front" acceptedText="PDF, JPG" state={vehicleDocs.rcFront} onUpload={handleVehicleDocUpload} onDelete={handleVehicleDocDelete} flex={1} />
                                        <DocumentDropzone fieldId="rcBack" label="RC Back" acceptedText="PDF, JPG" state={vehicleDocs.rcBack} onUpload={handleVehicleDocUpload} onDelete={handleVehicleDocDelete} flex={1} />
                                    </div>
                                </div>
                            </div>
                        </div>
                        {/* ── Vehicle Gallery ── */}
                        <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: '16px', border: '1px solid var(--border-medium)', padding: '24px' }}>
                            <SectionHeader icon={<Camera size={17} color="var(--primary-blue)" />} title="Vehicle Gallery" subtitle="Clear photos from all angles" />
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                                {/* Hero — Front */}
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                    <label style={{ fontSize: '10px', fontWeight: '600', color: 'var(--text-muted)' }}>Front View *</label>
                                    <DocumentDropzone fieldId="front" acceptedText="Images only" state={vehicleImages.front} onUpload={handleVehicleImageUpload} onDelete={handleVehicleImageDelete} label="Front View" />
                                </div>
                                {/* 2×2 grid */}
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                                    {imageFields.filter(f => f.id !== 'front').map(f => (
                                        <div key={f.id} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                            <label style={{ fontSize: '10px', fontWeight: '600', color: 'var(--text-muted)' }}>{f.label} *</label>
                                            <DocumentDropzone fieldId={f.id} acceptedText="Images only" state={vehicleImages[f.id]} onUpload={handleVehicleImageUpload} onDelete={handleVehicleImageDelete} label={f.label} />
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                        </div>

                        {/* ── Right Column ── */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                        
                        {/* ── Compliance & Permits ── */}
                        <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: '16px', border: '1px solid var(--border-medium)', padding: '24px' }}>
                            <SectionHeader icon={<Shield size={17} color="var(--primary-blue)" />} title="Compliance & Permits" subtitle="Insurance, fitness, permits & certificates" />
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                                {specFields.map(f => (
                                    <div key={f.id} style={{ backgroundColor: 'var(--bg-color)', padding: '14px', borderRadius: '12px', border: '1px solid var(--border-light)', display: 'flex', flexDirection: 'column', gap: '8px', flex: '1 1 min(100%, 180px)' }}>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                            <span style={{ fontSize: '14px', lineHeight: 1 }}>{f.icon}</span>
                                            <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-main)' }}>{f.label}</span>
                                        </div>
                                        <KycTextInput value={vehicleDetails[f.numKey]} placeholder={f.ph} onChange={e => setVehicleDetails({...vehicleDetails, [f.numKey]: e.target.value})} style={{ padding: '9px 12px', fontSize: '12px', borderRadius: '8px' }} />
                                        <DatePicker value={vehicleDetails[f.dateKey]} placeholder="Valid until" onChange={val => setVehicleDetails({...vehicleDetails, [f.dateKey]: val})} triggerStyle={{ padding: '9px 12px', height: '36px', fontSize: '12px', borderRadius: '8px' }} />
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* ── Documents ── */}
                        <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: '16px', border: '1px solid var(--border-medium)', padding: '24px' }}>
                            <SectionHeader icon={<FileText size={17} color="var(--primary-blue)" />} title="Supporting Documents" subtitle="Upload compliance certificates" />
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                                {docFields.map(f => (
                                    <div key={f.id} style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                                        <label style={{ fontSize: '10px', fontWeight: '600', color: 'var(--text-muted)' }}>{f.label} *</label>
                                        <DocumentDropzone fieldId={f.id} acceptedText="PDF, JPG" state={vehicleDocFiles[f.id]} onUpload={handleVehicleFileUpload} onDelete={handleVehicleFileDelete} label={f.ul} />
                                    </div>
                                ))}
                            </div>
                        </div>
                        </div>
                    </div>
            </div>
        </div>
    );
};

export default UserAddVehiclePage;
