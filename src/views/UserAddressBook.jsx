import React, { useState } from 'react';
import { MapPin, Plus, MoreVertical, Edit3, Trash2, Home, Building2, Map } from 'lucide-react';

const INITIAL_ADDRESSES = [
  { id: 'ADD-1', name: 'Main Warehouse (Mumbai)', type: 'Warehouse', address: 'Plot 45, MIDC Andheri East, Mumbai, Maharashtra 400093', isDefault: true },
  { id: 'ADD-2', name: 'Regional Hub (Delhi)', type: 'Hub', address: 'Sector 22, Dwarka Expressway, New Delhi 110077', isDefault: false },
  { id: 'ADD-3', name: 'Vendor Partner (Pune)', type: 'Partner', address: 'Chakan Industrial Area, Phase 2, Pune, Maharashtra 410501', isDefault: false }
];

const UserAddressBook = () => {
  const [addresses, setAddresses] = useState(INITIAL_ADDRESSES);

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div style={{ backgroundColor: 'var(--card-bg)', padding: '24px 32px', borderRadius: '16px', border: '1px solid var(--border-medium)', boxShadow: 'var(--shadow-sm)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 8px 0' }}>Address Book</h1>
          <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: 0 }}>Save frequently used pickup and drop-off locations to speed up load posting.</p>
        </div>
        <button style={{ padding: '12px 20px', backgroundColor: 'var(--primary-blue)', color: 'white', borderRadius: '10px', border: 'none', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: '600', cursor: 'pointer', boxShadow: '0 4px 12px rgba(62, 99, 221, 0.2)' }}>
          <Plus size={18} /> Add New Address
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: '20px' }}>
        {addresses.map(addr => (
          <div key={addr.id} style={{ backgroundColor: 'var(--card-bg)', borderRadius: '16px', border: '1px solid var(--border-medium)', padding: '24px', position: 'relative', boxShadow: 'var(--shadow-sm)' }}>
            {addr.isDefault && (
              <span style={{ position: 'absolute', top: '24px', right: '24px', fontSize: '11px', fontWeight: '700', backgroundColor: 'var(--primary-light)', color: 'var(--primary-blue)', padding: '4px 10px', borderRadius: '20px' }}>DEFAULT</span>
            )}
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {addr.type === 'Warehouse' ? <Building2 size={20} color="var(--text-muted)" /> : addr.type === 'Hub' ? <Map size={20} color="var(--text-muted)" /> : <Home size={20} color="var(--text-muted)" />}
              </div>
              <div style={{ paddingRight: '60px' }}>
                <div style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text-main)', marginBottom: '2px' }}>{addr.name}</div>
                <div style={{ fontSize: '12px', color: 'var(--text-lighter)' }}>{addr.type}</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', padding: '16px', backgroundColor: '#F8FAFC', borderRadius: '12px', marginBottom: '20px' }}>
              <MapPin size={16} color="var(--primary-blue)" style={{ marginTop: '2px', flexShrink: 0 }} />
              <div style={{ fontSize: '13px', lineHeight: '1.5', color: 'var(--text-main)' }}>{addr.address}</div>
            </div>

            <div style={{ display: 'flex', gap: '12px', borderTop: '1px solid var(--border-light)', paddingTop: '20px' }}>
              <button style={{ flex: 1, padding: '10px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'transparent', fontSize: '13px', fontWeight: '600', color: 'var(--text-main)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}><Edit3 size={14}/> Edit</button>
              <button style={{ flex: 1, padding: '10px', borderRadius: '8px', border: '1px solid #FECACA', backgroundColor: '#FEF2F2', fontSize: '13px', fontWeight: '600', color: '#DC2626', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}><Trash2 size={14}/> Remove</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserAddressBook;
