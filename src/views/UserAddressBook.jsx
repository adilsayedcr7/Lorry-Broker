import React, { useState } from 'react';
import { MapPin, Plus, MoreVertical, Edit3, Trash2, Home, Building2, Map, X } from 'lucide-react';

const INITIAL_ADDRESSES = [
  { id: 'ADD-1', name: 'Main Warehouse (Mumbai)', type: 'Warehouse', address: 'Plot 45, MIDC Andheri East, Mumbai, Maharashtra 400093', isDefault: true },
  { id: 'ADD-2', name: 'Regional Hub (Delhi)', type: 'Hub', address: 'Sector 22, Dwarka Expressway, New Delhi 110077', isDefault: false },
  { id: 'ADD-3', name: 'Vendor Partner (Pune)', type: 'Partner', address: 'Chakan Industrial Area, Phase 2, Pune, Maharashtra 410501', isDefault: false }
];

const UserAddressBook = () => {
  const [addresses, setAddresses] = useState(INITIAL_ADDRESSES);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    type: 'Warehouse',
    pincode: '',
    city: '',
    state: '',
    address: '',
    isDefault: false
  });

  const handleOpenModal = (addr = null) => {
    if (addr) {
      setEditingAddress(addr);
      setFormData({
        name: addr.name,
        type: addr.type,
        pincode: addr.address.split(', ').pop().match(/\d+/)?.[0] || '', // Rough extract
        city: addr.address.split(', ').slice(-2, -1)[0]?.split(' ')?.[0] || '',
        state: addr.address.split(', ').slice(-1)[0]?.split(' ')?.[0] || '',
        address: addr.address,
        isDefault: addr.isDefault
      });
    } else {
      setEditingAddress(null);
      setFormData({
        name: '',
        type: 'Warehouse',
        pincode: '',
        city: '',
        state: '',
        address: '',
        isDefault: false
      });
    }
    setIsAddModalOpen(true);
  };

  const handleSave = () => {
    const fullAddress = `${formData.address}${formData.city ? `, ${formData.city}` : ''}${formData.state ? `, ${formData.state}` : ''}${formData.pincode ? ` ${formData.pincode}` : ''}`;
    
    if (editingAddress) {
      setAddresses(addresses.map(a => a.id === editingAddress.id ? { ...a, ...formData, address: fullAddress } : a));
    } else {
      const newAddr = {
        id: `ADD-${Date.now()}`,
        ...formData,
        address: fullAddress
      };
      setAddresses([...addresses, newAddr]);
    }
    setIsAddModalOpen(false);
  };

  const handleDelete = () => {
    setAddresses(addresses.filter(a => a.id !== deleteConfirmId));
    setDeleteConfirmId(null);
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div style={{ backgroundColor: 'var(--card-bg)', padding: '24px 32px', borderRadius: '16px', border: '1px solid var(--border-medium)', boxShadow: 'var(--shadow-sm)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 8px 0' }}>Address Book</h1>
          <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: 0 }}>Save frequently used pickup and drop-off locations to speed up load posting.</p>
        </div>
        <button onClick={() => handleOpenModal()} style={{ padding: '12px 20px', backgroundColor: 'var(--primary-blue)', color: 'white', borderRadius: '10px', border: 'none', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: '600', cursor: 'pointer', boxShadow: '0 4px 12px rgba(62, 99, 221, 0.2)' }}>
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

            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', padding: '16px', backgroundColor: 'var(--bg-color)', borderRadius: '12px', marginBottom: '20px' }}>
              <MapPin size={16} color="var(--primary-blue)" style={{ marginTop: '2px', flexShrink: 0 }} />
              <div style={{ fontSize: '13px', lineHeight: '1.5', color: 'var(--text-main)' }}>{addr.address}</div>
            </div>

            <div style={{ display: 'flex', gap: '12px', borderTop: '1px solid var(--border-light)', paddingTop: '20px' }}>
              <button onClick={() => handleOpenModal(addr)} style={{ flex: 1, padding: '10px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'transparent', fontSize: '13px', fontWeight: '600', color: 'var(--text-main)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}><Edit3 size={14}/> Edit</button>
              <button onClick={() => setDeleteConfirmId(addr.id)} style={{ flex: 1, padding: '10px', borderRadius: '8px', border: '1px solid var(--semantic-error-border)', backgroundColor: 'var(--semantic-error-bg)', fontSize: '13px', fontWeight: '600', color: 'var(--semantic-error-text)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}><Trash2 size={14}/> Remove</button>
            </div>
          </div>
        ))}
      </div>

      {isAddModalOpen && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 1000, display: 'flex', justifyContent: 'flex-end' }}>
          <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }} onClick={() => setIsAddModalOpen(false)} />
          <div style={{ position: 'relative', width: '400px', backgroundColor: 'var(--card-bg)', height: '100%', boxShadow: '-4px 0 24px rgba(0,0,0,0.1)', display: 'flex', flexDirection: 'column', animation: 'slideInRight 0.3s cubic-bezier(0.16, 1, 0.3, 1)' }}>
            <div style={{ padding: '24px', borderBottom: '1px solid var(--border-medium)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>{editingAddress ? 'Edit Address' : 'Add New Address'}</h2>
              <button onClick={() => setIsAddModalOpen(false)} style={{ background: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--text-muted)' }}><X size={16}/></button>
            </div>
            <div style={{ padding: '24px', flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Location Name</label>
                <input type="text" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} placeholder="e.g. Main Warehouse" style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', outline: 'none' }} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Address Type</label>
                <select value={formData.type} onChange={e => setFormData({ ...formData, type: e.target.value })} style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', outline: 'none' }}>
                  <option value="Warehouse">Warehouse</option>
                  <option value="Hub">Hub</option>
                  <option value="Partner">Partner</option>
                </select>
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Pincode</label>
                  <input type="text" value={formData.pincode} onChange={e => setFormData({ ...formData, pincode: e.target.value })} placeholder="6-digit code" style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', outline: 'none' }} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>City</label>
                  <input type="text" value={formData.city} onChange={e => setFormData({ ...formData, city: e.target.value })} placeholder="City" style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', outline: 'none' }} />
                </div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>State</label>
                <input type="text" value={formData.state} onChange={e => setFormData({ ...formData, state: e.target.value })} placeholder="State" style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', outline: 'none' }} />
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Full Address</label>
                <textarea value={formData.address} onChange={e => setFormData({ ...formData, address: e.target.value })} rows={3} placeholder="Enter house/building number, street, etc." style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', resize: 'none', outline: 'none' }} />
              </div>
              <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: 'var(--text-main)', cursor: 'pointer', userSelect: 'none' }}>
                <input type="checkbox" checked={formData.isDefault} onChange={e => setFormData({ ...formData, isDefault: e.target.checked })} style={{ width: '16px', height: '16px', accentColor: 'var(--primary-blue)' }} /> Set as default address
              </label>
            </div>
            <div style={{ padding: '24px', borderTop: '1px solid var(--border-medium)', display: 'flex', gap: '12px' }}>
              <button onClick={() => setIsAddModalOpen(false)} style={{ flex: 1, padding: '12px', borderRadius: '10px', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', border: '1px solid var(--border-medium)', fontWeight: '600', cursor: 'pointer' }}>Cancel</button>
              <button onClick={handleSave} style={{ flex: 1, padding: '12px', borderRadius: '10px', backgroundColor: 'var(--primary-blue)', color: 'white', border: 'none', fontWeight: '600', cursor: 'pointer' }}>{editingAddress ? 'Update Address' : 'Save Address'}</button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteConfirmId && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 2000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
          <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(8px)' }} onClick={() => setDeleteConfirmId(null)} />
          <div style={{ position: 'relative', width: '100%', maxWidth: '400px', backgroundColor: 'var(--card-bg)', borderRadius: '24px', padding: '32px', boxShadow: '0 20px 40px rgba(0,0,0,0.2)', textAlign: 'center', animation: 'modalFadeIn 0.3s ease-out' }}>
            <div style={{ width: '64px', height: '64px', borderRadius: '50%', backgroundColor: 'var(--semantic-error-bg)', color: 'var(--semantic-error-text)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px auto' }}>
              <Trash2 size={32} />
            </div>
            <h3 style={{ fontSize: '20px', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 12px 0' }}>Delete Address?</h3>
            <p style={{ fontSize: '15px', color: 'var(--text-muted)', margin: '0 0 32px 0', lineHeight: '1.5' }}>This action cannot be undone. Are you sure you want to remove this address from your book?</p>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button onClick={() => setDeleteConfirmId(null)} style={{ flex: 1, padding: '14px', borderRadius: '14px', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', border: '1px solid var(--border-medium)', fontWeight: '600', cursor: 'pointer' }}>Cancel</button>
              <button onClick={handleDelete} style={{ flex: 1, padding: '14px', borderRadius: '14px', backgroundColor: 'var(--semantic-error-text)', color: 'white', border: 'none', fontWeight: '600', cursor: 'pointer' }}>Delete</button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes slideInRight {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        @keyframes modalFadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
      `}</style>
    </div>
  );
};

export default UserAddressBook;
