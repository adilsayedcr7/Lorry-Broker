import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { X, User, Truck, CheckCircle2 } from 'lucide-react';

const MOCK_DRIVERS = [
  { id: 'DRV-001', name: 'Suresh Kumar', status: 'Available' },
  { id: 'DRV-002', name: 'Ramesh Patel', status: 'Available' },
  { id: 'DRV-003', name: 'Vikram Singh', status: 'On Trip' },
];

const MOCK_VEHICLES = [
  { id: 'KA-01-AB-1234', type: 'Open Truck', size: '20ft', status: 'Idle' },
  { id: 'MH-12-CD-5678', type: 'Closed Body', size: '40ft', status: 'Idle' },
  { id: 'TN-09-EF-9012', type: 'Flatbed Trailer', size: '40ft', status: 'Maintenance' },
];

const AssignDriverModal = ({ isOpen, onClose, onAssign, loadDetails }) => {
  const [selectedDriver, setSelectedDriver] = useState('');
  const [selectedVehicle, setSelectedVehicle] = useState('');

  if (!isOpen || !loadDetails) return null;

  const handleSubmit = () => {
    if (selectedDriver && selectedVehicle) {
      onAssign(loadDetails.id, selectedDriver, selectedVehicle);
      setSelectedDriver('');
      setSelectedVehicle('');
      onClose();
    }
  };

  const modalContent = (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(15, 23, 42, 0.65)', backdropFilter: 'blur(12px)',
      display: 'flex', justifyContent: 'center', alignItems: 'center',
      zIndex: 10000, animation: 'modalFadeIn 0.2s ease-out'
    }}>
      <div style={{
        backgroundColor: 'var(--card-bg)', width: '100%', maxWidth: '440px',
        borderRadius: '16px', boxShadow: '0 20px 40px rgba(0,0,0,0.2)',
        overflow: 'hidden', display: 'flex', flexDirection: 'column',
        animation: 'modalScaleIn 0.2s ease-out'
      }}>
        
        {/* Header */}
        <div style={{ padding: '24px', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <h2 style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 6px 0' }}>Assign Driver & Vehicle</h2>
            <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
              Load <span style={{ fontWeight: '600', color: 'var(--primary-blue)' }}>{loadDetails.id}</span> • {loadDetails.origin} → {loadDetails.destination}
            </div>
          </div>
          <button onClick={onClose} style={{ background: 'transparent', border: 'none', color: 'var(--text-lighter)', cursor: 'pointer' }}><X size={20} /></button>
        </div>

        {/* Body */}
        <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          <div style={{ backgroundColor: 'var(--primary-light)', padding: '12px 16px', borderRadius: '8px', border: '1px solid rgba(62, 99, 221, 0.2)', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Truck size={16} color="var(--primary-blue)" />
            <span style={{ fontSize: '13px', color: 'var(--text-main)' }}>
              Required: <strong style={{ color: 'var(--primary-blue)' }}>{loadDetails.containerSize}ft {loadDetails.containerType}</strong> ({loadDetails.weight} Tons)
            </span>
          </div>

          <div>
            <label style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-muted)', marginBottom: '8px', display: 'block', textTransform: 'uppercase' }}>Select Available Driver</label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {MOCK_DRIVERS.map(drv => (
                <div 
                  key={drv.id}
                  onClick={() => drv.status === 'Available' && setSelectedDriver(drv.id)}
                  style={{ 
                    padding: '12px 16px', borderRadius: '10px', border: `1px solid ${selectedDriver === drv.id ? 'var(--primary-blue)' : 'var(--border-medium)'}`, 
                    backgroundColor: selectedDriver === drv.id ? 'var(--primary-light)' : 'var(--bg-color)', 
                    display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                    cursor: drv.status === 'Available' ? 'pointer' : 'not-allowed', opacity: drv.status === 'Available' ? 1 : 0.5 
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <div style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: 'var(--card-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <User size={14} color="var(--text-muted)" />
                    </div>
                    <div>
                      <div style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>{drv.name}</div>
                      <div style={{ fontSize: '11px', color: 'var(--text-lighter)' }}>{drv.id}</div>
                    </div>
                  </div>
                  {drv.status === 'Available' ? (
                    selectedDriver === drv.id && <CheckCircle2 size={18} color="var(--primary-blue)" />
                  ) : (
                    <span style={{ fontSize: '11px', color: 'var(--semantic-error-text)', fontWeight: '600' }}>{drv.status}</span>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div>
            <label style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-muted)', marginBottom: '8px', display: 'block', textTransform: 'uppercase' }}>Select Matching Vehicle</label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {MOCK_VEHICLES.map(veh => {
                const matchesRequirement = veh.type.includes(loadDetails.containerType) || veh.size === loadDetails.containerSize + 'ft';
                const isAvailable = veh.status === 'Idle';
                const canSelect = matchesRequirement && isAvailable;

                return (
                  <div 
                    key={veh.id}
                    onClick={() => canSelect && setSelectedVehicle(veh.id)}
                    style={{ 
                      padding: '12px 16px', borderRadius: '10px', border: `1px solid ${selectedVehicle === veh.id ? 'var(--primary-blue)' : 'var(--border-medium)'}`, 
                      backgroundColor: selectedVehicle === veh.id ? 'var(--primary-light)' : 'var(--bg-color)', 
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                      cursor: canSelect ? 'pointer' : 'not-allowed', opacity: canSelect ? 1 : 0.5 
                    }}
                  >
                    <div>
                      <div style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>{veh.id}</div>
                      <div style={{ fontSize: '11px', color: 'var(--text-lighter)' }}>{veh.size} • {veh.type}</div>
                    </div>
                    {canSelect ? (
                       selectedVehicle === veh.id && <CheckCircle2 size={18} color="var(--primary-blue)" />
                    ) : (
                      <span style={{ fontSize: '11px', color: !matchesRequirement ? 'var(--semantic-warning-text)' : 'var(--semantic-error-text)', fontWeight: '600' }}>
                        {!matchesRequirement ? 'Mismatch' : veh.status}
                      </span>
                    )}
                  </div>
                )
              })}
            </div>
          </div>

        </div>

        {/* Footer */}
        <div style={{ padding: '20px 24px', backgroundColor: 'var(--bg-color)', borderTop: '1px solid var(--border-light)', display: 'flex', gap: '12px' }}>
          <button onClick={onClose} style={{ flex: 1, padding: '12px', borderRadius: '10px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>
            Cancel
          </button>
          <button 
            disabled={!selectedDriver || !selectedVehicle}
            onClick={handleSubmit} 
            style={{ flex: 1, padding: '12px', borderRadius: '10px', border: 'none', backgroundColor: (!selectedDriver || !selectedVehicle) ? 'var(--border-medium)' : 'var(--primary-blue)', color: 'white', fontSize: '14px', fontWeight: '600', cursor: (!selectedDriver || !selectedVehicle) ? 'not-allowed' : 'pointer' }}
          >
            Confirm Assignment
          </button>
        </div>

      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

export default AssignDriverModal;
