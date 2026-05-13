import React, { useState } from 'react';
import { Truck, Plus, CheckCircle2, AlertCircle, FileText } from 'lucide-react';
import AddVehicleModal from '../components/AddVehicleModal';

const INITIAL_VEHICLES = [
  { id: 'V-001', plate: 'KL 14 AB 1234', type: 'Heavy Duty Trailer (40ft)', capacity: '30 Ton', status: 'Active', docStatus: 'Verified' },
  { id: 'V-002', plate: 'KL 07 CD 5678', type: 'Standard Flatbed (20ft)', capacity: '15 Ton', status: 'Active', docStatus: 'Verified' },
  { id: 'V-003', plate: 'KL 09 EF 9012', type: 'Light Commercial Vehicle', capacity: '3.5 Ton', status: 'Under Maintenance', docStatus: 'Pending Renewal' },
];

const UserFleetManagement = ({ userRole }) => {
  const [vehicles, setVehicles] = useState(INITIAL_VEHICLES);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  const handleAddVehicle = () => {
    // Mock addition
    const newVehicle = {
      id: `V-00${vehicles.length + 1}`,
      plate: 'MH 04 XY 9999',
      type: 'Container',
      capacity: '20 Ton',
      status: 'Pending',
      docStatus: 'Under Review'
    };
    setVehicles([...vehicles, newVehicle]);
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-color)', borderRadius: 'var(--card-radius)' }}>
      {/* Header */}
      <div style={{ padding: '24px 32px', backgroundColor: 'var(--card-bg)', borderBottom: '1px solid var(--border-light)', borderTopLeftRadius: 'var(--card-radius)', borderTopRightRadius: 'var(--card-radius)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 8px 0', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <Truck size={28} color="var(--primary-blue)" /> Fleet Management
          </h1>
          <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: 0 }}>Manage your registered vehicles, their status, and documentation.</p>
        </div>
        <button 
          onClick={() => setIsAddModalOpen(true)}
          style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px', backgroundColor: 'var(--primary-blue)', color: 'white', border: 'none', borderRadius: '10px', fontWeight: '600', fontSize: '14px', cursor: 'pointer', boxShadow: '0 4px 12px rgba(37,99,235,0.2)', transition: 'all 0.2s' }}
        >
          <Plus size={18} /> Add Vehicle
        </button>
      </div>

      {/* Stats Summary */}
      <div style={{ padding: '24px 32px', display: 'flex', gap: '20px', backgroundColor: 'var(--bg-color)' }}>
        <div style={{ flex: 1, backgroundColor: 'var(--card-bg)', borderRadius: '12px', padding: '20px', border: '1px solid var(--border-medium)', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Truck size={24} color="var(--primary-blue)" />
          </div>
          <div>
            <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--text-main)' }}>{vehicles.length}</div>
            <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Total Vehicles</div>
          </div>
        </div>
        <div style={{ flex: 1, backgroundColor: 'var(--card-bg)', borderRadius: '12px', padding: '20px', border: '1px solid var(--border-medium)', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: 'var(--semantic-success-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <CheckCircle2 size={24} color="var(--semantic-success-text)" />
          </div>
          <div>
            <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--text-main)' }}>{vehicles.filter(v => v.status === 'Active').length}</div>
            <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Active & Available</div>
          </div>
        </div>
        <div style={{ flex: 1, backgroundColor: 'var(--card-bg)', borderRadius: '12px', padding: '20px', border: '1px solid var(--border-medium)', display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: 'var(--semantic-warning-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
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
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(380px, 1fr))', gap: '20px' }}>
          {vehicles.map(v => (
            <div key={v.id} style={{ backgroundColor: 'var(--card-bg)', borderRadius: '16px', border: '1px solid var(--border-medium)', padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px', boxShadow: 'var(--shadow-sm)' }}>
              
              {/* Header */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '10px', backgroundColor: 'var(--bg-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border-light)' }}>
                    <Truck size={20} color="var(--text-muted)" />
                  </div>
                  <div>
                    <div style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text-main)' }}>{v.plate}</div>
                    <div style={{ fontSize: '12px', color: 'var(--text-lighter)' }}>ID: {v.id}</div>
                  </div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '4px 10px', borderRadius: '20px', backgroundColor: v.status === 'Active' ? 'var(--semantic-success-bg)' : v.status === 'Pending' ? '#FFFBEB' : 'var(--semantic-warning-bg)', color: v.status === 'Active' ? 'var(--semantic-success-text)' : v.status === 'Pending' ? '#D97706' : 'var(--semantic-warning-text)', fontSize: '12px', fontWeight: '600' }}>
                  <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: 'currentColor' }} /> {v.status}
                </div>
              </div>

              {/* Details */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>{v.type}</div>
                <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Capacity: {v.capacity}</div>
              </div>

              {/* Footer */}
              <div style={{ borderTop: '1px solid var(--border-light)', paddingTop: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', fontWeight: '600', color: v.docStatus === 'Verified' ? 'var(--semantic-success-text)' : 'var(--semantic-warning-text)' }}>
                  <FileText size={14} /> Docs: {v.docStatus}
                </div>
                <button style={{ fontSize: '13px', fontWeight: '600', color: 'var(--primary-blue)', background: 'none', border: 'none', cursor: 'pointer' }}>
                  Manage
                </button>
              </div>

            </div>
          ))}
        </div>
      </div>

      <AddVehicleModal 
        isOpen={isAddModalOpen} 
        onClose={() => setIsAddModalOpen(false)} 
        onAdd={handleAddVehicle} 
      />
    </div>
  );
};

export default UserFleetManagement;
