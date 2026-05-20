import React, { useState, useEffect } from 'react';
import { ArrowLeft, Truck, Shield, Save, FileText, CheckCircle2, Image as ImageIcon } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import DatePicker from '../components/DatePicker';

const UserEditVehiclePage = () => {
    const navigate = useNavigate();
    const location = useLocation();
    
    // Attempt to parse vehicle data from navigation state, fallback to empty/mock if none
    const initialVehicle = location.state?.vehicleData || {
        id: 'V-XXX', plate: 'KL 00 AA 0000', type: 'Unknown', capacity: '0 Ton', status: 'Active', docStatus: 'Verified'
    };

    const [status, setStatus] = useState(initialVehicle.status);
    const [docs, setDocs] = useState({
        insurance: '12/12/2026',
        fitness: '01/05/2025',
        permit: '10/10/2026',
        puc: '20/08/2025'
    });

    const [isSaving, setIsSaving] = useState(false);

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

    const readOnlyStyle = {
        ...inputStyle, backgroundColor: 'var(--disabled-bg)', color: 'var(--text-muted)', cursor: 'not-allowed'
    };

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
                            <Truck size={24} color="var(--primary-blue)" /> Edit Vehicle Details
                        </h1>
                        <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0 }}>Update status and compliance documents for {initialVehicle.plate}</p>
                    </div>
                </div>
                <button
                    onClick={handleSave}
                    disabled={isSaving}
                    style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 28px', backgroundColor: 'var(--primary-blue)', color: 'white', borderRadius: '12px', border: 'none', fontSize: '14px', fontWeight: '600', cursor: isSaving ? 'not-allowed' : 'pointer', transition: 'all 0.2s', opacity: isSaving ? 0.7 : 1 }}
                >
                    {isSaving ? <span style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>Saving...</span> : <><Save size={18} /> Save Changes</>}
                </button>
            </div>

            {/* Form Content */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '32px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1.2fr)', gap: '32px', alignItems: 'start' }}>
                    
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                        {/* Identity - Read Only */}
                        <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: '16px', border: '1px solid var(--border-medium)', padding: '24px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                            <div style={{ width: '32px', height: '32px', borderRadius: '8px', backgroundColor: 'var(--icon-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <Truck size={16} color="var(--text-main)" />
                            </div>
                            <h3 style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>Vehicle Identity (Read-Only)</h3>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px' }}>
                            <div>
                                <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', display: 'block', marginBottom: '8px' }}>Registration Number (Plate)</label>
                                <input value={initialVehicle.plate} readOnly style={readOnlyStyle} />
                            </div>
                            <div>
                                <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', display: 'block', marginBottom: '8px' }}>Vehicle ID</label>
                                <input value={initialVehicle.id} readOnly style={readOnlyStyle} />
                            </div>
                            <div>
                                <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', display: 'block', marginBottom: '8px' }}>Vehicle Type</label>
                                <input value={initialVehicle.type} readOnly style={readOnlyStyle} />
                            </div>
                            <div>
                                <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', display: 'block', marginBottom: '8px' }}>Payload Capacity</label>
                                <input value={initialVehicle.capacity} readOnly style={readOnlyStyle} />
                            </div>
                        </div>
                    </div>

                    {/* Operational Status */}
                    <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: '16px', border: '1px solid var(--border-medium)', padding: '24px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                            <div style={{ width: '32px', height: '32px', borderRadius: '8px', backgroundColor: 'var(--icon-bg-success)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <CheckCircle2 size={16} color="var(--semantic-success-text)" />
                            </div>
                            <h3 style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>Operational Status</h3>
                        </div>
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
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                    {/* Compliance & Documents */}
                    <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: '16px', border: '1px solid var(--border-medium)', padding: '24px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
                            <div style={{ width: '32px', height: '32px', borderRadius: '8px', backgroundColor: 'rgba(59, 130, 246, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                                <Shield size={16} color="var(--primary-blue)" />
                            </div>
                            <div>
                                <h3 style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>Compliance & Documents</h3>
                                <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: '2px 0 0' }}>Update expiry dates and upload new files if renewing</p>
                            </div>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                            {[
                                { id: 'insurance', label: 'Insurance Policy' },
                                { id: 'fitness', label: 'Fitness Certificate' },
                                { id: 'permit', label: 'National/State Permit' },
                                { id: 'puc', label: 'PUC Certificate' }
                            ].map((doc) => (
                                <div key={doc.id} style={{ display: 'flex', alignItems: 'center', gap: '20px', padding: '16px', backgroundColor: 'var(--bg-color)', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
                                    <div style={{ flex: 1 }}>
                                        <div style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)', marginBottom: '4px' }}>{doc.label}</div>
                                        <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Valid until: {docs[doc.id]}</div>
                                    </div>
                                    <div style={{ width: '180px' }}>
                                        <DatePicker 
                                            value={docs[doc.id]} 
                                            onChange={(val) => setDocs({...docs, [doc.id]: val})} 
                                            placeholder="Update Date"
                                            triggerStyle={{ padding: '8px 12px', height: '34px', fontSize: '12px', borderRadius: '8px' }}
                                        />
                                    </div>
                                    <button style={{ padding: '8px 16px', backgroundColor: 'white', border: '1px solid var(--border-medium)', borderRadius: '8px', fontSize: '12px', fontWeight: '600', color: 'var(--primary-blue)', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }}>
                                        <FileText size={14} /> Upload New
                                    </button>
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

export default UserEditVehiclePage;
