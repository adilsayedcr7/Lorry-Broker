import React, { useState } from 'react';
import { ArrowLeft, Truck, Shield, Save, CheckCircle2, Camera } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import DatePicker from '../components/DatePicker';
import { DocumentDropzone, KycTextInput } from '../components/KycLayoutStyles';

// Simple Section Header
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

const UserAddVehiclePage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    
    // Core data
    const initialVehicle = location.state?.vehicleData || {
        id: 'V-001', plate: 'KL 14 AB 1234', type: 'Heavy Duty Trailer (40ft)', capacity: '30 Ton', status: 'Active'
    };

    const [status, setStatus] = useState(initialVehicle.status);
    const [isSaving, setIsSaving] = useState(false);

    // Read Only Docs
    const [vehicleDocs, setVehicleDocs] = useState({ rcFront: { status: 'uploaded', name: 'RC_front.pdf' }, rcBack: { status: 'uploaded', name: 'RC_back.pdf' } });
    
    // Compliance fields
    const [vehicleDetails, setVehicleDetails] = useState({
        insuranceNumber: 'INS-99238', insuranceValid: '12/12/2026',
        fitnessNumber: 'FIT-123', fitnessValid: '01/05/2025',
        permitNumber: 'PER-456', permitValid: '10/10/2026',
        pucNumber: 'PUC-789', pucValid: '20/08/2025',
        gpsNumber: 'GPS-XYZ', gpsValid: '15/11/2026',
        taxNumber: 'TAX-001', taxValid: '31/12/2025'
    });

    const [vehicleDocFiles, setVehicleDocFiles] = useState({
        insurance: { status: 'uploaded', name: 'Insurance.pdf' }, fitness: { status: 'uploaded', name: 'Fitness.pdf' },
        permit: { status: 'uploaded', name: 'Permit.pdf' }, puc: { status: 'uploaded', name: 'PUC.pdf' },
        gps: { status: 'uploaded', name: 'GPS.pdf' }, tax: { status: 'uploaded', name: 'Tax.pdf' }
    });

    const [vehicleImages, setVehicleImages] = useState({
        front: { status: 'uploaded', name: 'Front.jpg' }, back: { status: 'uploaded', name: 'Back.jpg' },
        left: { status: 'uploaded', name: 'Left.jpg' }, right: { status: 'uploaded', name: 'Right.jpg' },
        floor: { status: 'uploaded', name: 'Floor.jpg' }
    });

    // Mock Upload Logic
    const simulateUpload = (setter, fieldId, fileName) => {
        setter(prev => ({ ...prev, [fieldId]: { status: 'uploading', progress: 0, name: fileName, size: '356 KB' } }));
        let progress = 0;
        const interval = setInterval(() => {
            progress += 20;
            setter(prev => ({ ...prev, [fieldId]: { ...prev[fieldId], progress: Math.min(progress, 100) } }));
            if (progress >= 100) { clearInterval(interval); setter(prev => ({ ...prev, [fieldId]: { ...prev[fieldId], status: 'uploaded' } })); }
        }, 300);
    };

    const handleVehicleDocUpload = (fid) => { /* read only mostly, but just in case */ simulateUpload(setVehicleDocs, fid, `${fid}.pdf`); };
    const handleVehicleDocDelete = (fid) => setVehicleDocs(prev => ({ ...prev, [fid]: { status: 'idle' } }));
    
    const handleVehicleFileUpload = (fid) => simulateUpload(setVehicleDocFiles, fid, `${fid}.pdf`);
    const handleVehicleFileDelete = (fid) => setVehicleDocFiles(prev => ({ ...prev, [fid]: { status: 'idle' } }));
    
    const handleVehicleImageUpload = (fid) => simulateUpload(setVehicleImages, fid, `${fid}.jpg`);
    const handleVehicleImageDelete = (fid) => setVehicleImages(prev => ({ ...prev, [fid]: { status: 'idle' } }));

    const handleSave = () => {
        setIsSaving(true);
        setTimeout(() => {
            setIsSaving(false);
            navigate('/user/fleet');
        }, 800);
    };

    const inputStyle = {
        padding: '12px 14px', borderRadius: '10px', border: '1px solid var(--border-medium)',
        backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', fontSize: '13px',
        width: '100%', boxSizing: 'border-box'
    };

    const readOnlyStyle = { ...inputStyle, backgroundColor: 'var(--disabled-bg)', color: 'var(--text-muted)', cursor: 'not-allowed' };

    const specFields = [
        { id: 'insurance', label: 'Insurance Policy', numKey: 'insuranceNumber', dateKey: 'insuranceValid' },
        { id: 'fitness', label: 'Fitness Certificate', numKey: 'fitnessNumber', dateKey: 'fitnessValid' },
        { id: 'permit', label: 'National/State Permit', numKey: 'permitNumber', dateKey: 'permitValid' },
        { id: 'puc', label: 'PUC Certificate', numKey: 'pucNumber', dateKey: 'pucValid' },
        { id: 'gps', label: 'GPS Certificate', numKey: 'gpsNumber', dateKey: 'gpsValid' },
        { id: 'tax', label: 'Road Tax Receipt', numKey: 'taxNumber', dateKey: 'taxValid' }
    ];

    const imageFields = [
        { id: 'front', label: 'Front View' }, { id: 'back', label: 'Rear View' },
        { id: 'left', label: 'Left Side' }, { id: 'right', label: 'Right Side' }, { id: 'floor', label: 'Load Floor' }
    ];

    return (
        <div style={{ height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-color)', borderRadius: 'var(--card-radius)' }}>
            {/* Header */}
            <div style={{ padding: '20px 32px', backgroundColor: 'var(--card-bg)', borderBottom: '1px solid var(--border-light)', borderTopLeftRadius: 'var(--card-radius)', borderTopRightRadius: 'var(--card-radius)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                    <button onClick={() => navigate('/user/fleet')} style={{ width: '40px', height: '40px', borderRadius: '12px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all 0.2s' }}
                        onMouseOver={e => e.currentTarget.style.backgroundColor = 'var(--border-light)'}
                        onMouseOut={e => e.currentTarget.style.backgroundColor = 'var(--bg-color)'}>
                        <ArrowLeft size={20} />
                    </button>
                    <div>
                        <h1 style={{ fontSize: '22px', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 2px 0', display: 'flex', alignItems: 'center', gap: '10px' }}>
                            <Truck size={24} color="var(--primary-blue)" /> Register New Vehicle
                        </h1>
                        <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0 }}>Update compliance documents and photos for {initialVehicle.plate}</p>
                    </div>
                </div>
                <button
                    onClick={handleSave}
                    disabled={isSaving}
                    style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 28px', backgroundColor: 'var(--primary-blue)', color: 'white', borderRadius: '12px', border: 'none', fontSize: '14px', fontWeight: '600', cursor: isSaving ? 'not-allowed' : 'pointer', transition: 'all 0.2s', opacity: isSaving ? 0.7 : 1 }}
                >
                    {isSaving ? <span style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>Saving...</span> : <><Save size={18} /> Register Vehicle</>}
                </button>
            </div>

            {/* Form Content */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '32px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '32px', alignItems: 'start' }}>
                    
                    {/* LEFT COLUMN */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                        
                        {/* Identity - Read Only */}
                        <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: '16px', border: '1px solid var(--border-medium)', padding: '24px' }}>
                            <SectionHeader icon={<Truck size={17} color="var(--text-main)" />} title="Vehicle Identity (Read-Only)" subtitle="Core vehicle information cannot be changed." />
                            
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                                <div>
                                    <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', display: 'block', marginBottom: '8px' }}>Registration Number</label>
                                    <input value={initialVehicle.plate} readOnly style={readOnlyStyle} />
                                </div>
                                <div>
                                    <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', display: 'block', marginBottom: '8px' }}>RC Valid Until</label>
                                    <input value="01/01/2027" readOnly style={readOnlyStyle} />
                                </div>
                                <div>
                                    <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', display: 'block', marginBottom: '8px' }}>Vehicle ID</label>
                                    <input value={initialVehicle.id} readOnly style={readOnlyStyle} />
                                </div>
                                <div>
                                    <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', display: 'block', marginBottom: '8px' }}>Payload Capacity</label>
                                    <input value={initialVehicle.capacity} readOnly style={readOnlyStyle} />
                                </div>
                                <div style={{ gridColumn: 'span 2' }}>
                                    <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', display: 'block', marginBottom: '8px' }}>Vehicle Type</label>
                                    <input value={initialVehicle.type} readOnly style={readOnlyStyle} />
                                </div>
                            </div>

                            <div style={{ height: '1px', backgroundColor: 'var(--border-light)', margin: '20px 0' }} />
                            
                            <label style={{ fontSize: '11px', fontWeight: '700', color: 'var(--text-muted)', marginBottom: '12px', display: 'block', textTransform: 'uppercase', letterSpacing: '0.3px' }}>Registration Certificate</label>
                            <div style={{ display: 'flex', gap: '16px' }}>
                                <DocumentDropzone fieldId="rcFront" label="RC Front" acceptedText="PDF, JPG" state={vehicleDocs.rcFront} onUpload={handleVehicleDocUpload} onDelete={handleVehicleDocDelete} flex={1} />
                                <DocumentDropzone fieldId="rcBack" label="RC Back" acceptedText="PDF, JPG" state={vehicleDocs.rcBack} onUpload={handleVehicleDocUpload} onDelete={handleVehicleDocDelete} flex={1} />
                            </div>
                        </div>

                        {/* Operational Status */}
                        <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: '16px', border: '1px solid var(--border-medium)', padding: '24px' }}>
                            <SectionHeader icon={<CheckCircle2 size={17} color="var(--semantic-success-text)" />} title="Operational Status" />
                            <div style={{ width: '100%' }}>
                                <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', display: 'block', marginBottom: '8px' }}>Current Status</label>
                                <select value={status} onChange={(e) => setStatus(e.target.value)} style={{ ...inputStyle, appearance: 'none', cursor: 'pointer' }}>
                                    <option value="Active">Active (Available for Loads)</option>
                                    <option value="In Transit">In Transit</option>
                                    <option value="Under Maintenance">Under Maintenance</option>
                                    <option value="Inactive">Inactive</option>
                                </select>
                            </div>
                        </div>

                        {/* Vehicle Gallery */}
                        <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: '16px', border: '1px solid var(--border-medium)', padding: '24px' }}>
                            <SectionHeader icon={<Camera size={17} color="var(--primary-blue)" />} title="Vehicle Gallery" subtitle="Update photos from all angles" />
                            
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                                {imageFields.map(f => (
                                    <div key={f.id} style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                                        <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-main)' }}>{f.label}</label>
                                        <DocumentDropzone fieldId={f.id} acceptedText="Images only" state={vehicleImages[f.id]} onUpload={handleVehicleImageUpload} onDelete={handleVehicleImageDelete} label={f.label} />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* RIGHT COLUMN */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                        
                        {/* Compliance & Documents */}
                        <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: '16px', border: '1px solid var(--border-medium)', padding: '24px' }}>
                            <SectionHeader icon={<Shield size={17} color="var(--primary-blue)" />} title="Compliance & Permits" subtitle="Update IDs, expiry dates and upload new files if renewing" />

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                                {specFields.map((f) => (
                                    <div key={f.id} style={{ display: 'flex', gap: '16px', padding: '16px', backgroundColor: 'var(--bg-color)', borderRadius: '12px', border: '1px solid var(--border-light)', flexWrap: 'wrap' }}>
                                        <div style={{ flex: 1, minWidth: '220px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                                            <div style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>{f.label}</div>
                                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                                                <div>
                                                    <label style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '4px', display: 'block' }}>Document ID</label>
                                                    <KycTextInput value={vehicleDetails[f.numKey]} onChange={e => setVehicleDetails({...vehicleDetails, [f.numKey]: e.target.value})} style={{ padding: '8px 12px', fontSize: '12px', borderRadius: '8px', width: '100%', boxSizing: 'border-box' }} />
                                                </div>
                                                <div>
                                                    <label style={{ fontSize: '11px', color: 'var(--text-muted)', marginBottom: '4px', display: 'block' }}>Valid Until</label>
                                                    <DatePicker value={vehicleDetails[f.dateKey]} onChange={val => setVehicleDetails({...vehicleDetails, [f.dateKey]: val})} triggerStyle={{ padding: '8px 12px', height: '34px', fontSize: '12px', borderRadius: '8px', width: '100%', boxSizing: 'border-box' }} />
                                                </div>
                                            </div>
                                        </div>
                                        <div style={{ flex: 1, minWidth: '160px', maxWidth: '200px', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end' }}>
                                            <DocumentDropzone fieldId={f.id} acceptedText="PDF, JPG" state={vehicleDocFiles[f.id]} onUpload={handleVehicleFileUpload} onDelete={handleVehicleFileDelete} label="Upload" />
                                        </div>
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
