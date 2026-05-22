import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createPortal } from 'react-dom';
import { 
  Truck, Plus, CheckCircle2, AlertCircle, FileText, 
  MoreVertical, Edit, Eye, PowerOff, Trash2, User, 
  Mail, Phone, Send, Check, X 
} from 'lucide-react';
import ConfirmationModal from '../components/ConfirmationModal';

const INITIAL_VEHICLES = [
  { id: 'V-001', plate: 'KL 14 AB 1234', type: 'Heavy Duty Trailer (40ft)', capacity: '30 Ton', status: 'Active', docStatus: 'Verified' },
  { id: 'V-002', plate: 'KL 07 CD 5678', type: 'Standard Flatbed (20ft)', capacity: '15 Ton', status: 'Active', docStatus: 'Verified' },
  { id: 'V-003', plate: 'KL 09 EF 9012', type: 'Light Commercial Vehicle', capacity: '3.5 Ton', status: 'Under Maintenance', docStatus: 'Pending Renewal' },
];

const UserFleetManagement = ({ userRole }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('vehicles'); // 'vehicles' | 'drivers'
  
  // Vehicles State
  const [vehicles, setVehicles] = useState(() => {
    const saved = localStorage.getItem('lorry_fleet_vehicles');
    if (saved) return JSON.parse(saved);
    localStorage.setItem('lorry_fleet_vehicles', JSON.stringify(INITIAL_VEHICLES));
    return INITIAL_VEHICLES;
  });

  // Drivers State
  const [drivers, setDrivers] = useState(() => {
    const saved = localStorage.getItem('lorry_fleet_drivers');
    if (saved) return JSON.parse(saved);
    const initial = [
      { id: 'D-001', name: 'Suresh Kumar', phone: '+91 98765 43210', email: 'suresh.k@example.com', dlNumber: 'DL-KL142021008890', vehicle: 'KL 14 AB 1234', status: 'Active', kycStatus: 'Verified', type: 'Heavy Duty Trailer' },
      { id: 'D-002', name: 'Ramesh Patel', phone: '+91 87654 32109', email: 'ramesh.p@example.com', dlNumber: 'DL-MH122020004561', vehicle: 'KL 07 CD 5678', status: 'Active', kycStatus: 'Verified', type: 'Standard Flatbed' },
      { id: 'D-003', name: 'Vikram Singh', phone: '+91 76543 21098', email: 'vikram.s@example.com', dlNumber: 'DL-DL032022009873', vehicle: 'Pending Assignment', status: 'Invited', kycStatus: 'Pending Onboarding', type: 'Light Commercial' },
    ];
    localStorage.setItem('lorry_fleet_drivers', JSON.stringify(initial));
    return initial;
  });

  const [openMenuId, setOpenMenuId] = useState(null);
  const [confirmModal, setConfirmModal] = useState({ isOpen: false, type: null, vehicleId: null, driverId: null });

  // Add Driver states
  const [isAddDriverOpen, setIsAddDriverOpen] = useState(false);
  const [inviteStep, setInviteStep] = useState('form'); // 'form' | 'sending' | 'success'
  const [newDriverData, setNewDriverData] = useState({
    name: '',
    phone: '',
    email: '',
    dlNumber: '',
    type: 'Heavy Duty Trailer',
    vehicle: ''
  });

  // Resend / Toast States
  const [resendingDriver, setResendingDriver] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const handleResendInvite = (driver) => {
    setResendingDriver(driver);
    setTimeout(() => {
      setResendingDriver(null);
      showToast(`Invitation SMS & Email successfully resent to ${driver.name}!`);
    }, 1500);
  };

  const handleInviteDriver = (e) => {
    e.preventDefault();
    if (!newDriverData.name || !newDriverData.phone || !newDriverData.email) return;

    setInviteStep('sending');

    setTimeout(() => {
      const invitedDriver = {
        id: `D-${Math.floor(100 + Math.random() * 900)}`,
        name: newDriverData.name,
        phone: newDriverData.phone,
        email: newDriverData.email,
        dlNumber: newDriverData.dlNumber,
        vehicle: newDriverData.vehicle || 'Pending Assignment',
        status: 'Invited',
        kycStatus: 'Pending Onboarding',
        type: newDriverData.type
      };

      const updatedDrivers = [...drivers, invitedDriver];
      setDrivers(updatedDrivers);
      localStorage.setItem('lorry_fleet_drivers', JSON.stringify(updatedDrivers));

      setInviteStep('success');
    }, 2500);
  };

  const menuItemStyle = {
    display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 16px', width: '100%',
    border: 'none', background: 'none', cursor: 'pointer', fontSize: '13px', fontWeight: '500',
    color: 'var(--text-main)', textAlign: 'left', transition: 'background 0.2s'
  };

  const addDriverPortal = isAddDriverOpen && createPortal(
    <div style={{ position: 'fixed', inset: 0, zIndex: 100000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(15, 23, 42, 0.4)', backdropFilter: 'blur(8px)', animation: 'modalFadeIn 0.25s ease-out' }} onClick={() => { if (inviteStep !== 'sending') { setIsAddDriverOpen(false); setInviteStep('form'); } }} />
      
      <div style={{ 
        position: 'relative', 
        width: '100%', 
        maxWidth: '480px', 
        backgroundColor: 'var(--card-bg)', 
        borderRadius: '24px', 
        boxShadow: '0 20px 40px rgba(0,0,0,0.2)', 
        overflow: 'hidden', 
        display: 'flex', 
        flexDirection: 'column', 
        animation: 'modalScaleUp 0.3s ease-out' 
      }}>
        
        {inviteStep === 'form' && (
          <form onSubmit={handleInviteDriver}>
            <div style={{ padding: '24px', borderBottom: '1px solid var(--border-medium)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-main)', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <User size={20} color="var(--primary-blue)" /> Invite Driver to Portal
              </h2>
              <button type="button" onClick={() => setIsAddDriverOpen(false)} style={{ background: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--text-muted)' }}><X size={16}/></button>
            </div>
            
            <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: '0 0 8px 0', lineHeight: '1.5' }}>
                Enter the driver's contact details below. An SMS invitation and an email containing onboarding links and credentials will be sent to them to set up their driver app profile.
              </p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Full Name</label>
                <input required type="text" value={newDriverData.name} onChange={e => setNewDriverData({...newDriverData, name: e.target.value})} placeholder="e.g. Vikram Singh" style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', outline: 'none' }} />
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Mobile Number</label>
                  <input required type="tel" value={newDriverData.phone} onChange={e => setNewDriverData({...newDriverData, phone: e.target.value})} placeholder="+91 XXXXX XXXXX" style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', outline: 'none' }} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Email Address</label>
                  <input required type="email" value={newDriverData.email} onChange={e => setNewDriverData({...newDriverData, email: e.target.value})} placeholder="driver@example.com" style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', outline: 'none' }} />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Driving License (DL) Number</label>
                <input type="text" value={newDriverData.dlNumber} onChange={e => setNewDriverData({...newDriverData, dlNumber: e.target.value})} placeholder="e.g. DL-XXXXXXXXXXXXX" style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', outline: 'none' }} />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Driver Type</label>
                  <select value={newDriverData.type} onChange={e => setNewDriverData({...newDriverData, type: e.target.value})} style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', outline: 'none' }}>
                    <option value="Heavy Duty Trailer">Heavy Duty Trailer</option>
                    <option value="Standard Flatbed">Standard Flatbed</option>
                    <option value="Light Commercial">Light Commercial</option>
                  </select>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Assign Vehicle (Optional)</label>
                  <select value={newDriverData.vehicle} onChange={e => setNewDriverData({...newDriverData, vehicle: e.target.value})} style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', outline: 'none' }}>
                    <option value="">Not Assigned</option>
                    {vehicles.map(v => (
                      <option key={v.id} value={v.plate}>{v.plate} ({v.capacity})</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
            
            <div style={{ padding: '24px', borderTop: '1px solid var(--border-medium)', display: 'flex', gap: '12px' }}>
              <button type="button" onClick={() => setIsAddDriverOpen(false)} style={{ flex: 1, padding: '12px', borderRadius: '10px', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', border: '1px solid var(--border-medium)', fontWeight: '600', cursor: 'pointer' }}>Cancel</button>
              <button type="submit" style={{ flex: 1, padding: '12px', borderRadius: '10px', backgroundColor: 'var(--primary-blue)', color: 'white', border: 'none', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
                <Send size={16} /> Send Invitation
              </button>
            </div>
          </form>
        )}

        {inviteStep === 'sending' && (
          <div style={{ padding: '48px 32px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px' }}>
            <div style={{ width: '64px', height: '64px', borderRadius: '50%', border: '3px solid var(--border-medium)', borderTopColor: 'var(--primary-blue)', animation: 'spin 1s linear infinite' }} />
            <div>
              <h3 style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 8px 0' }}>Sending Driver Invitation</h3>
              <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: 0, lineHeight: '1.6' }}>
                Provisioning user profile, generating driver app credentials, and broadcasting SMS and email invites...
              </p>
            </div>
          </div>
        )}

        {inviteStep === 'success' && (
          <div style={{ padding: '48px 32px', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '24px' }}>
            <div style={{ width: '64px', height: '64px', borderRadius: '50%', backgroundColor: 'var(--semantic-success-bg)', color: 'var(--semantic-success-text)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <CheckCircle2 size={36} color="var(--semantic-success-text)" />
            </div>
            <div>
              <h3 style={{ fontSize: '20px', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 12px 0' }}>Invitation Successfully Sent!</h3>
              <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: '0 0 16px 0', lineHeight: '1.6' }}>
                An SMS message has been sent to <strong>{newDriverData.phone}</strong> and a confirmation email sent to <strong>{newDriverData.email}</strong>.
              </p>
              <div style={{ backgroundColor: 'var(--bg-color)', borderRadius: '12px', padding: '16px', border: '1px solid var(--border-medium)', textAlign: 'left' }}>
                <div style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)', marginBottom: '8px' }}>Driver Credentials & Link:</div>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)', lineHeight: '1.5', wordBreak: 'break-all' }}>
                  <strong>Link:</strong> ziptruck.app/driver-invite<br />
                  <strong>User ID:</strong> {newDriverData.email}<br />
                  <strong>Temp Password:</strong> {newDriverData.name.split(' ')[0]}@Driver2026
                </div>
              </div>
            </div>
            <button 
              onClick={() => {
                setIsAddDriverOpen(false);
                setInviteStep('form');
                setNewDriverData({
                  name: '',
                  phone: '',
                  email: '',
                  dlNumber: '',
                  type: 'Heavy Duty Trailer',
                  vehicle: ''
                });
              }}
              style={{ width: '100%', padding: '12px', borderRadius: '10px', backgroundColor: 'var(--primary-blue)', color: 'white', border: 'none', fontWeight: '600', cursor: 'pointer' }}
            >
              Done
            </button>
          </div>
        )}
        
      </div>
    </div>
  , document.body);

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-color)', borderRadius: 'var(--card-radius)' }}>
      {/* Header */}
      <div style={{ padding: '24px 32px', backgroundColor: 'var(--card-bg)', borderBottom: '1px solid var(--border-light)', borderTopLeftRadius: 'var(--card-radius)', borderTopRightRadius: 'var(--card-radius)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 8px 0', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Truck size={28} color="var(--primary-blue)" /> Fleet & Driver Management
          </h1>
          <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: 0 }}>Manage your registered vehicles, their status, and drivers operating under your agency.</p>
        </div>
        {activeTab === 'vehicles' ? (
          <button 
            onClick={() => navigate('/user/fleet/add')}
            style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px', backgroundColor: 'var(--primary-blue)', color: 'white', border: 'none', borderRadius: '10px', fontWeight: '600', fontSize: '14px', cursor: 'pointer', boxShadow: '0 4px 12px rgba(37,99,235,0.2)', transition: 'all 0.2s' }}
            onMouseOver={e => e.currentTarget.style.transform = 'translateY(-1px)'}
            onMouseOut={e => e.currentTarget.style.transform = 'none'}
          >
            <Plus size={18} /> Add Vehicle
          </button>
        ) : (
          <button 
            onClick={() => setIsAddDriverOpen(true)}
            style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px', backgroundColor: 'var(--primary-blue)', color: 'white', border: 'none', borderRadius: '10px', fontWeight: '600', fontSize: '14px', cursor: 'pointer', boxShadow: '0 4px 12px rgba(37,99,235,0.2)', transition: 'all 0.2s' }}
            onMouseOver={e => e.currentTarget.style.transform = 'translateY(-1px)'}
            onMouseOut={e => e.currentTarget.style.transform = 'none'}
          >
            <Plus size={18} /> Invite Driver
          </button>
        )}
      </div>

      {/* Tabs */}
      <div style={{ display: 'flex', borderBottom: '1px solid var(--border-light)', backgroundColor: 'var(--card-bg)', padding: '0 32px' }}>
        <button
          onClick={() => { setActiveTab('vehicles'); setOpenMenuId(null); }}
          style={{
            padding: '16px 20px',
            backgroundColor: 'transparent',
            border: 'none',
            borderBottom: activeTab === 'vehicles' ? '2px solid var(--primary-blue)' : '2px solid transparent',
            color: activeTab === 'vehicles' ? 'var(--primary-blue)' : 'var(--text-muted)',
            fontWeight: '600',
            fontSize: '14px',
            cursor: 'pointer',
            transition: 'all 0.2s',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <Truck size={18} /> Registered Vehicles ({vehicles.length})
        </button>
        <button
          onClick={() => { setActiveTab('drivers'); setOpenMenuId(null); }}
          style={{
            padding: '16px 20px',
            backgroundColor: 'transparent',
            border: 'none',
            borderBottom: activeTab === 'drivers' ? '2px solid var(--primary-blue)' : '2px solid transparent',
            color: activeTab === 'drivers' ? 'var(--primary-blue)' : 'var(--text-muted)',
            fontWeight: '600',
            fontSize: '14px',
            cursor: 'pointer',
            transition: 'all 0.2s',
            display: 'flex',
            alignItems: 'center',
            gap: '8px'
          }}
        >
          <User size={18} /> Active Drivers ({drivers.length})
        </button>
      </div>

      {/* Stats Summary */}
      {activeTab === 'vehicles' ? (
        <div style={{ padding: '24px 32px', display: 'flex', gap: '20px', backgroundColor: 'var(--bg-color)' }}>
          <div style={{ flex: 1, backgroundColor: 'var(--card-bg)', borderRadius: '12px', padding: '20px', border: '1px solid var(--border-medium)', display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: 'var(--icon-bg-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Truck size={24} color="var(--semantic-info-text)" />
            </div>
            <div>
              <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--text-main)' }}>{vehicles.length}</div>
              <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Total Vehicles</div>
            </div>
          </div>
          <div style={{ flex: 1, backgroundColor: 'var(--card-bg)', borderRadius: '12px', padding: '20px', border: '1px solid var(--border-medium)', display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: 'var(--icon-bg-success)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <CheckCircle2 size={24} color="var(--semantic-success-text)" />
            </div>
            <div>
              <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--text-main)' }}>{vehicles.filter(v => v.status === 'Active').length}</div>
              <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Active & Available</div>
            </div>
          </div>
          <div style={{ flex: 1, backgroundColor: 'var(--card-bg)', borderRadius: '12px', padding: '20px', border: '1px solid var(--border-medium)', display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: 'var(--icon-bg-warning)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <AlertCircle size={24} color="var(--semantic-warning-text)" />
            </div>
            <div>
              <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--text-main)' }}>{vehicles.filter(v => v.docStatus !== 'Verified').length}</div>
              <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Pending Docs / Renewal</div>
            </div>
          </div>
        </div>
      ) : (
        <div style={{ padding: '24px 32px', display: 'flex', gap: '20px', backgroundColor: 'var(--bg-color)' }}>
          <div style={{ flex: 1, backgroundColor: 'var(--card-bg)', borderRadius: '12px', padding: '20px', border: '1px solid var(--border-medium)', display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: 'var(--icon-bg-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <User size={24} color="var(--primary-blue)" />
            </div>
            <div>
              <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--text-main)' }}>{drivers.length}</div>
              <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Total Drivers</div>
            </div>
          </div>
          <div style={{ flex: 1, backgroundColor: 'var(--card-bg)', borderRadius: '12px', padding: '20px', border: '1px solid var(--border-medium)', display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: 'var(--icon-bg-success)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <CheckCircle2 size={24} color="var(--semantic-success-text)" />
            </div>
            <div>
              <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--text-main)' }}>{drivers.filter(d => d.status === 'Active').length}</div>
              <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Active & Verified</div>
            </div>
          </div>
          <div style={{ flex: 1, backgroundColor: 'var(--card-bg)', borderRadius: '12px', padding: '20px', border: '1px solid var(--border-medium)', display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: 'var(--icon-bg-warning)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <AlertCircle size={24} color="var(--semantic-warning-text)" />
            </div>
            <div>
              <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--text-main)' }}>{drivers.filter(d => d.status === 'Invited' || d.kycStatus === 'Pending Onboarding').length}</div>
              <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Pending Onboarding</div>
            </div>
          </div>
        </div>
      )}

      {/* Fleet List / Drivers List */}
      <div style={{ flex: 1, padding: '0 32px 32px 32px', overflowY: 'auto' }}>
        {activeTab === 'vehicles' ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
            {vehicles.map(v => (
              <div key={v.id} style={{ backgroundColor: 'var(--card-bg)', borderRadius: '16px', border: '1px solid var(--border-medium)', padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px', boxShadow: 'var(--shadow-sm)' }}>
                
                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, minWidth: 0 }}>
                    <div style={{ width: '40px', height: '40px', flexShrink: 0, borderRadius: '10px', backgroundColor: 'var(--icon-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border-light)' }}>
                      <Truck size={20} color="var(--text-main)" />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div title={v.plate} style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text-main)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{v.plate}</div>
                      <div style={{ fontSize: '12px', color: 'var(--text-lighter)' }}>ID: {v.id}</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '4px 10px', borderRadius: '20px', backgroundColor: v.status === 'Active' ? 'var(--semantic-success-bg)' : 'var(--semantic-warning-bg)', color: v.status === 'Active' ? 'var(--semantic-success-text)' : 'var(--semantic-warning-text)', fontSize: '12px', fontWeight: '600', flexShrink: 0 }}>
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'currentColor' }} /> {v.status}
                  </div>
                </div>

                {/* Details */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div title={v.type} style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{v.type}</div>
                  <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Capacity: {v.capacity}</div>
                </div>

                {/* Footer */}
                <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: '600', color: v.docStatus === 'Verified' ? 'var(--semantic-success-text)' : 'var(--semantic-warning-text)' }}>
                    <FileText size={14} /> Docs: {v.docStatus}
                  </div>
                  <div style={{ position: 'relative' }}>
                    <button 
                      onClick={() => setOpenMenuId(openMenuId === v.id ? null : v.id)}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '6px', borderRadius: '50%' }}
                      onMouseOver={e=>e.currentTarget.style.backgroundColor='var(--border-light)'}
                      onMouseOut={e=>e.currentTarget.style.backgroundColor='transparent'}
                    >
                      <MoreVertical size={16} />
                    </button>
                    
                    {openMenuId === v.id && (
                      <>
                        <div onClick={() => setOpenMenuId(null)} style={{ position: 'fixed', inset: 0, zIndex: 5 }} />
                        <div style={{ position: 'absolute', right: 0, bottom: '100%', marginBottom: '8px', width: '180px', backgroundColor: 'var(--card-bg)', borderRadius: '12px', border: '1px solid var(--border-medium)', boxShadow: 'var(--shadow-md)', overflow: 'hidden', zIndex: 10 }}>
                          <button onClick={() => { setOpenMenuId(null); navigate('/user/fleet/edit', { state: { vehicleData: v } }); }} style={menuItemStyle} onMouseOver={e=>e.currentTarget.style.backgroundColor='var(--bg-color)'} onMouseOut={e=>e.currentTarget.style.backgroundColor='transparent'}><Edit size={14}/> Edit</button>

                          <div style={{ height: '1px', backgroundColor: 'var(--border-light)', margin: '4px 0' }} />
                          <button onClick={() => { setOpenMenuId(null); setConfirmModal({ isOpen: true, type: 'disable', vehicleId: v.id }); }} style={{...menuItemStyle, color: 'var(--semantic-warning-text)'}} onMouseOver={e=>e.currentTarget.style.backgroundColor='var(--bg-color)'} onMouseOut={e=>e.currentTarget.style.backgroundColor='transparent'}><PowerOff size={14}/> Disable</button>
                          <button onClick={() => { setOpenMenuId(null); setConfirmModal({ isOpen: true, type: 'remove', vehicleId: v.id }); }} style={{...menuItemStyle, color: 'var(--semantic-error-text)'}} onMouseOver={e=>e.currentTarget.style.backgroundColor='var(--bg-color)'} onMouseOut={e=>e.currentTarget.style.backgroundColor='transparent'}><Trash2 size={14}/> Remove</button>
                        </div>
                      </>
                    )}
                  </div>
                </div>

              </div>
            ))}
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '20px' }}>
            {drivers.map(d => (
              <div key={d.id} style={{ backgroundColor: 'var(--card-bg)', borderRadius: '16px', border: '1px solid var(--border-medium)', padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px', boxShadow: 'var(--shadow-sm)' }}>
                
                {/* Header */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flex: 1, minWidth: 0 }}>
                    <div style={{ width: '40px', height: '40px', flexShrink: 0, borderRadius: '50%', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
                      <User size={20} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div title={d.name} style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text-main)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{d.name}</div>
                      <div style={{ fontSize: '12px', color: 'var(--text-lighter)' }}>ID: {d.id}</div>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '4px 10px', borderRadius: '20px', backgroundColor: d.status === 'Active' ? 'var(--semantic-success-bg)' : 'var(--semantic-warning-bg)', color: d.status === 'Active' ? 'var(--semantic-success-text)' : 'var(--semantic-warning-text)', fontSize: '12px', fontWeight: '600', flexShrink: 0 }}>
                    <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'currentColor' }} /> {d.status}
                  </div>
                </div>

                {/* Details */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                    <div style={{ fontSize: '13px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span style={{ fontWeight: '600', color: 'var(--text-main)' }}>Phone:</span> {d.phone}
                    </div>
                    <div style={{ fontSize: '13px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span style={{ fontWeight: '600', color: 'var(--text-main)' }}>Email:</span> {d.email}
                    </div>
                    <div style={{ fontSize: '13px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span style={{ fontWeight: '600', color: 'var(--text-main)' }}>DL No:</span> {d.dlNumber || 'N/A'}
                    </div>
                    <div style={{ fontSize: '13px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <span style={{ fontWeight: '600', color: 'var(--text-main)' }}>Assigned Truck:</span> <span style={{ fontFamily: 'monospace', fontWeight: '600', padding: '2px 6px', backgroundColor: 'var(--bg-color)', borderRadius: '4px', border: '1px solid var(--border-light)' }}>{d.vehicle || 'Not Assigned'}</span>
                    </div>
                  </div>
                </div>

                {/* Footer */}
                <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: '600', color: d.kycStatus === 'Verified' ? 'var(--semantic-success-text)' : 'var(--semantic-warning-text)' }}>
                    <FileText size={14} /> KYC: {d.kycStatus}
                  </div>
                  <div style={{ position: 'relative' }}>
                    <button 
                      onClick={() => setOpenMenuId(openMenuId === d.id ? null : d.id)}
                      style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '6px', borderRadius: '50%' }}
                      onMouseOver={e=>e.currentTarget.style.backgroundColor='var(--border-light)'}
                      onMouseOut={e=>e.currentTarget.style.backgroundColor='transparent'}
                    >
                      <MoreVertical size={16} />
                    </button>
                    
                    {openMenuId === d.id && (
                      <>
                        <div onClick={() => setOpenMenuId(null)} style={{ position: 'fixed', inset: 0, zIndex: 5 }} />
                        <div style={{ position: 'absolute', right: 0, bottom: '100%', marginBottom: '8px', width: '180px', backgroundColor: 'var(--card-bg)', borderRadius: '12px', border: '1px solid var(--border-medium)', boxShadow: 'var(--shadow-md)', overflow: 'hidden', zIndex: 10 }}>
                          <button onClick={() => { setOpenMenuId(null); handleResendInvite(d); }} style={menuItemStyle} onMouseOver={e=>e.currentTarget.style.backgroundColor='var(--bg-color)'} onMouseOut={e=>e.currentTarget.style.backgroundColor='transparent'}><Send size={14}/> Resend Invite</button>
                          <div style={{ height: '1px', backgroundColor: 'var(--border-light)', margin: '4px 0' }} />
                          <button onClick={() => { setOpenMenuId(null); setConfirmModal({ isOpen: true, type: 'removeDriver', driverId: d.id }); }} style={{...menuItemStyle, color: 'var(--semantic-error-text)'}} onMouseOver={e=>e.currentTarget.style.backgroundColor='var(--bg-color)'} onMouseOut={e=>e.currentTarget.style.backgroundColor='transparent'}><Trash2 size={14}/> Remove Driver</button>
                        </div>
                      </>
                    )}
                  </div>
                </div>

              </div>
            ))}
          </div>
        )}
      </div>

      <ConfirmationModal
        isOpen={confirmModal.isOpen}
        onClose={() => setConfirmModal({ isOpen: false, type: null, vehicleId: null, driverId: null })}
        onConfirm={() => {
          if (confirmModal.type === 'remove') {
             const updated = vehicles.filter(v => v.id !== confirmModal.vehicleId);
             setVehicles(updated);
             localStorage.setItem('lorry_fleet_vehicles', JSON.stringify(updated));
          } else if (confirmModal.type === 'disable') {
             const updated = vehicles.map(v => v.id === confirmModal.vehicleId ? { ...v, status: 'Inactive' } : v);
             setVehicles(updated);
             localStorage.setItem('lorry_fleet_vehicles', JSON.stringify(updated));
          } else if (confirmModal.type === 'removeDriver') {
             const updated = drivers.filter(d => d.id !== confirmModal.driverId);
             setDrivers(updated);
             localStorage.setItem('lorry_fleet_drivers', JSON.stringify(updated));
             showToast('Driver removed from active list.');
          }
          setConfirmModal({ isOpen: false, type: null, vehicleId: null, driverId: null });
        }}
        title={confirmModal.type === 'disable' ? 'Disable Vehicle?' : confirmModal.type === 'removeDriver' ? 'Remove Driver?' : 'Remove Vehicle?'}
        message={confirmModal.type === 'disable' ? 'This vehicle will be marked as inactive and no longer available for loads.' : confirmModal.type === 'removeDriver' ? 'Are you sure you want to permanently remove this driver from your portal?' : 'Are you sure you want to permanently remove this vehicle from your fleet?'}
        confirmText={confirmModal.type === 'disable' ? 'Disable' : 'Remove'}
        isDanger={true}
      />

      {addDriverPortal}

      {toastMessage && (
        <div style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 100005, backgroundColor: 'rgba(15, 23, 42, 0.9)', color: 'white', padding: '14px 24px', borderRadius: '12px', boxShadow: '0 8px 30px rgba(0,0,0,0.3)', display: 'flex', alignItems: 'center', gap: '8px', animation: 'slideInUp 0.3s ease-out' }}>
          <CheckCircle2 size={18} color="var(--semantic-success-text)" />
          <span style={{ fontSize: '13px', fontWeight: '600' }}>{toastMessage}</span>
        </div>
      )}

      {resendingDriver && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 100004, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(15, 23, 42, 0.4)', backdropFilter: 'blur(4px)' }}>
          <div style={{ backgroundColor: 'var(--card-bg)', padding: '24px 32px', borderRadius: '16px', boxShadow: '0 10px 25px rgba(0,0,0,0.1)', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', border: '3px solid var(--border-medium)', borderTopColor: 'var(--primary-blue)', animation: 'spin 1s linear infinite' }} />
            <div style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>Resending invitation to {resendingDriver.name}...</div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slideInUp {
          from { transform: translateY(100%); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
        @keyframes modalFadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes modalScaleUp {
          from { transform: scale(0.95); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default UserFleetManagement;
