import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Truck, Plus, CheckCircle2, AlertCircle, FileText, MoreVertical, Edit, PowerOff, Trash2 } from 'lucide-react';
import ConfirmationModal from '../components/ConfirmationModal';

const INITIAL_VEHICLES = [
  { id: 'V-001', plate: 'KL 14 AB 1234', type: 'Heavy Duty Trailer (40ft)', capacity: '30 Ton', status: 'Active', docStatus: 'Verified' },
  { id: 'V-002', plate: 'KL 07 CD 5678', type: 'Standard Flatbed (20ft)', capacity: '15 Ton', status: 'Active', docStatus: 'Verified' },
  { id: 'V-003', plate: 'KL 09 EF 9012', type: 'Light Commercial Vehicle', capacity: '3.5 Ton', status: 'Under Maintenance', docStatus: 'Pending Renewal' },
];

const UserFleetManagement = ({ userRole }) => {
  const navigate = useNavigate();
  
  // Vehicles State
  const [vehicles, setVehicles] = useState(() => {
    const saved = localStorage.getItem('lorry_fleet_vehicles');
    if (saved) return JSON.parse(saved);
    localStorage.setItem('lorry_fleet_vehicles', JSON.stringify(INITIAL_VEHICLES));
    return INITIAL_VEHICLES;
  });

  const [openMenuId, setOpenMenuId] = useState(null);
  const [confirmModal, setConfirmModal] = useState({ isOpen: false, type: null, vehicleId: null });

  const menuItemStyle = {
    display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 16px', width: '100%',
    border: 'none', background: 'none', cursor: 'pointer', fontSize: '13px', fontWeight: '500',
    color: 'var(--text-main)', textAlign: 'left', transition: 'background 0.2s'
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-color)', borderRadius: 'var(--card-radius)' }}>
      {/* Header */}
      <div style={{ padding: '24px 32px', backgroundColor: 'var(--card-bg)', borderBottom: '1px solid var(--border-light)', borderTopLeftRadius: 'var(--card-radius)', borderTopRightRadius: 'var(--card-radius)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 8px 0', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Truck size={28} color="var(--primary-blue)" /> Fleet Management
          </h1>
          <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: 0 }}>Manage your registered vehicles and their compliance status.</p>
        </div>
        <button 
          onClick={() => navigate('/user/fleet/add')}
          style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px', backgroundColor: 'var(--primary-blue)', color: 'white', border: 'none', borderRadius: '10px', fontWeight: '600', fontSize: '14px', cursor: 'pointer', boxShadow: '0 4px 12px rgba(37,99,235,0.2)', transition: 'all 0.2s' }}
          onMouseOver={e => e.currentTarget.style.transform = 'translateY(-1px)'}
          onMouseOut={e => e.currentTarget.style.transform = 'none'}
        >
          <Plus size={18} /> Add Vehicle
        </button>
      </div>

      {/* Stats Summary */}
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

      {/* Fleet List */}
      <div style={{ flex: 1, padding: '0 32px 32px 32px', overflowY: 'auto' }}>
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
      </div>

      <ConfirmationModal
        isOpen={confirmModal.isOpen}
        onClose={() => setConfirmModal({ isOpen: false, type: null, vehicleId: null })}
        onConfirm={() => {
          if (confirmModal.type === 'remove') {
             const updated = vehicles.filter(v => v.id !== confirmModal.vehicleId);
             setVehicles(updated);
             localStorage.setItem('lorry_fleet_vehicles', JSON.stringify(updated));
          } else if (confirmModal.type === 'disable') {
             const updated = vehicles.map(v => v.id === confirmModal.vehicleId ? { ...v, status: 'Inactive' } : v);
             setVehicles(updated);
             localStorage.setItem('lorry_fleet_vehicles', JSON.stringify(updated));
          }
          setConfirmModal({ isOpen: false, type: null, vehicleId: null });
        }}
        title={confirmModal.type === 'disable' ? 'Disable Vehicle?' : 'Remove Vehicle?'}
        message={confirmModal.type === 'disable' ? 'This vehicle will be marked as inactive and no longer available for loads.' : 'Are you sure you want to permanently remove this vehicle from your fleet?'}
        confirmText={confirmModal.type === 'disable' ? 'Disable' : 'Remove'}
        isDanger={true}
      />
    </div>
  );
};

export default UserFleetManagement;
