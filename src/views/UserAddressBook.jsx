import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { MapPin, Plus, MoreVertical, Edit3, Trash2, Home, Building2, Map, X, Navigation, ArrowRight } from 'lucide-react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

function LocationMarker({ onSelect }) {
  const [pos, setPos] = useState([19.0760, 72.8777]);
  useMapEvents({
    click(e) {
      setPos(e.latlng);
      if (onSelect) onSelect(e.latlng);
    },
  });
  return pos === null ? null : <Marker position={pos} />;
}

export const INITIAL_ADDRESSES = [
  { id: 'ADD-1', name: 'Main Warehouse (Mumbai)', addressMode: 'single', type: 'Warehouse', address: 'Plot 45, MIDC Andheri East, Mumbai, Maharashtra 400093', isDefault: true },
  { id: 'ADD-2', name: 'Regional Hub (Delhi)', addressMode: 'single', type: 'Hub', address: 'Sector 22, Dwarka Expressway, New Delhi 110077', isDefault: false },
  { id: 'ADD-3', name: 'Vendor Partner (Pune)', addressMode: 'single', type: 'Partner', address: 'Chakan Industrial Area, Phase 2, Pune, Maharashtra 410501', isDefault: false },
  { id: 'ADD-4', name: 'Mumbai to Delhi Express', addressMode: 'route', type: 'Route', originAddress: 'Mumbai, Maharashtra', destAddress: 'New Delhi, Delhi', isDefault: false }
];

const UserAddressBook = () => {
  const [addresses, setAddresses] = useState(INITIAL_ADDRESSES);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);
  const [mapPickerState, setMapPickerState] = useState({ isOpen: false, target: null });
  const [selectedLatLng, setSelectedLatLng] = useState({ lat: 19.0760, lng: 72.8777 });
  const [isGeocoding, setIsGeocoding] = useState(false);

  const handleConfirmLocation = async () => {
    setIsGeocoding(true);
    try {
      const response = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${selectedLatLng.lat}&lon=${selectedLatLng.lng}`);
      const data = await response.json();
      
      const address = data.display_name || 'Unknown Location';
      const city = data.address?.city || data.address?.town || data.address?.village || data.address?.county || '';
      const state = data.address?.state || '';
      const pincode = data.address?.postcode || '';

      if (mapPickerState.target === 'single') {
        setFormData(prev => ({ ...prev, address, city, state, pincode }));
      } else if (mapPickerState.target === 'origin') {
        setFormData(prev => ({ ...prev, originCity: city || address.split(',')[0], originState: state }));
      } else if (mapPickerState.target === 'dest') {
        setFormData(prev => ({ ...prev, destCity: city || address.split(',')[0], destState: state }));
      }
    } catch (error) {
      console.error('Geocoding failed:', error);
      if (mapPickerState.target === 'single') {
        setFormData(prev => ({ ...prev, address: `${selectedLatLng.lat.toFixed(4)}, ${selectedLatLng.lng.toFixed(4)}` }));
      }
    } finally {
      setIsGeocoding(false);
      setMapPickerState({ isOpen: false, target: null });
    }
  };

  // Form state
  const [formData, setFormData] = useState({
    name: '',
    addressMode: 'single', // 'single' or 'route'
    type: 'Warehouse',
    
    // Single Address
    pincode: '',
    city: '',
    state: '',
    address: '',
    
    // Route Address
    originCity: '',
    originState: '',
    destCity: '',
    destState: '',
    
    isDefault: false
  });

  const handleOpenModal = (addr = null) => {
    if (addr) {
      setEditingAddress(addr);
      if (addr.addressMode === 'route') {
        setFormData({
          name: addr.name,
          addressMode: 'route',
          type: 'Route',
          originCity: addr.originAddress?.split(', ')[0] || '',
          originState: addr.originAddress?.split(', ')[1] || '',
          destCity: addr.destAddress?.split(', ')[0] || '',
          destState: addr.destAddress?.split(', ')[1] || '',
          pincode: '', city: '', state: '', address: '',
          isDefault: addr.isDefault
        });
      } else {
        setFormData({
          name: addr.name,
          addressMode: 'single',
          type: addr.type,
          pincode: addr.address.split(', ').pop().match(/\d+/)?.[0] || '',
          city: addr.address.split(', ').slice(-2, -1)[0]?.split(' ')?.[0] || '',
          state: addr.address.split(', ').slice(-1)[0]?.split(' ')?.[0] || '',
          address: addr.address,
          originCity: '', originState: '', destCity: '', destState: '',
          isDefault: addr.isDefault
        });
      }
    } else {
      setEditingAddress(null);
      setFormData({
        name: '',
        addressMode: 'single',
        type: 'Warehouse',
        pincode: '', city: '', state: '', address: '',
        originCity: '', originState: '', destCity: '', destState: '',
        isDefault: false
      });
    }
    setIsAddModalOpen(true);
  };

  const handleSave = () => {
    let newAddrData = {};
    if (formData.addressMode === 'route') {
      newAddrData = {
        name: formData.name,
        addressMode: 'route',
        type: 'Route',
        originAddress: `${formData.originCity}, ${formData.originState}`,
        destAddress: `${formData.destCity}, ${formData.destState}`,
        isDefault: formData.isDefault
      };
    } else {
      const fullAddress = `${formData.address}${formData.city ? `, ${formData.city}` : ''}${formData.state ? `, ${formData.state}` : ''}${formData.pincode ? ` ${formData.pincode}` : ''}`;
      newAddrData = {
        name: formData.name,
        addressMode: 'single',
        type: formData.type,
        address: fullAddress,
        isDefault: formData.isDefault
      };
    }

    if (editingAddress) {
      setAddresses(addresses.map(a => a.id === editingAddress.id ? { ...a, ...newAddrData } : a));
    } else {
      setAddresses([...addresses, { id: `ADD-${Date.now()}`, ...newAddrData }]);
    }
    setIsAddModalOpen(false);
  };

  const handleDelete = () => {
    setAddresses(addresses.filter(a => a.id !== deleteConfirmId));
    setDeleteConfirmId(null);
  };

  const addModalPortal = isAddModalOpen && createPortal(
    <div style={{ position: 'fixed', inset: 0, zIndex: 100000, display: 'flex', justifyContent: 'flex-end' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(15, 23, 42, 0.4)', backdropFilter: 'blur(8px)', animation: 'modalFadeIn 0.25s ease-out' }} onClick={() => setIsAddModalOpen(false)} />
      <div style={{ position: 'relative', width: '100%', maxWidth: '420px', backgroundColor: 'var(--card-bg)', height: '100%', boxShadow: '-4px 0 24px rgba(0,0,0,0.1)', display: 'flex', flexDirection: 'column', animation: 'slideInRight 0.3s cubic-bezier(0.16, 1, 0.3, 1)' }}>
        
        <div style={{ padding: '24px', borderBottom: '1px solid var(--border-medium)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>{editingAddress ? 'Edit Entry' : 'Add New Entry'}</h2>
          <button onClick={() => setIsAddModalOpen(false)} style={{ background: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--text-muted)' }}><X size={16}/></button>
        </div>
        
        <div style={{ padding: '24px', flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Type Switcher */}
          <div style={{ display: 'flex', backgroundColor: 'var(--bg-color)', borderRadius: '10px', padding: '4px', border: '1px solid var(--border-light)' }}>
            <button 
              onClick={() => setFormData({...formData, addressMode: 'single', type: 'Warehouse'})} 
              style={{ flex: 1, padding: '10px', borderRadius: '8px', border: 'none', fontSize: '13px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s', backgroundColor: formData.addressMode === 'single' ? 'var(--card-bg)' : 'transparent', color: formData.addressMode === 'single' ? 'var(--text-main)' : 'var(--text-muted)', boxShadow: formData.addressMode === 'single' ? 'var(--shadow-sm)' : 'none' }}>
              Single Location
            </button>
            <button 
              onClick={() => setFormData({...formData, addressMode: 'route', type: 'Route'})} 
              style={{ flex: 1, padding: '10px', borderRadius: '8px', border: 'none', fontSize: '13px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s', backgroundColor: formData.addressMode === 'route' ? 'var(--card-bg)' : 'transparent', color: formData.addressMode === 'route' ? 'var(--text-main)' : 'var(--text-muted)', boxShadow: formData.addressMode === 'route' ? 'var(--shadow-sm)' : 'none' }}>
              Saved Route
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>{formData.addressMode === 'route' ? 'Route Name' : 'Location Name'}</label>
            <input type="text" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} placeholder={formData.addressMode === 'route' ? 'e.g. Mumbai to Delhi Express' : 'e.g. Main Warehouse'} style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', outline: 'none' }} />
          </div>

          {formData.addressMode === 'single' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Location Type</label>
              <select value={formData.type} onChange={e => setFormData({ ...formData, type: e.target.value })} style={{ width: '100%', padding: '12px', paddingRight: '36px', borderRadius: '10px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', outline: 'none' }}>
                <option value="Warehouse">Warehouse</option>
                <option value="Hub">Hub</option>
                <option value="Partner">Partner</option>
              </select>
            </div>
          )}

          {/* Dynamic Fields */}
          {formData.addressMode === 'single' ? (
            <>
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
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>Full Address</label>
                  <button onClick={() => setMapPickerState({ isOpen: true, target: 'single' })} style={{ background: 'transparent', border: 'none', color: 'var(--primary-blue)', fontSize: '12px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <MapPin size={14} /> Pin on map
                  </button>
                </div>
                <textarea value={formData.address} onChange={e => setFormData({ ...formData, address: e.target.value })} rows={3} placeholder="Enter house/building number, street, etc." style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', resize: 'none', outline: 'none' }} />
              </div>
            </>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', padding: '16px', backgroundColor: 'var(--bg-color)', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
              
              {/* Origin */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ fontSize: '12px', fontWeight: '700', color: 'var(--primary-blue)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', border: '2px solid var(--primary-blue)' }} /> Origin
                  </div>
                  <button onClick={() => setMapPickerState({ isOpen: true, target: 'origin' })} style={{ background: 'transparent', border: 'none', color: 'var(--primary-blue)', fontSize: '12px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <MapPin size={12} /> Pin on map
                  </button>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <input type="text" value={formData.originCity} onChange={e => setFormData({ ...formData, originCity: e.target.value })} placeholder="City (e.g. Mumbai)" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', outline: 'none', fontSize: '13px' }} />
                  <input type="text" value={formData.originState} onChange={e => setFormData({ ...formData, originState: e.target.value })} placeholder="State" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', outline: 'none', fontSize: '13px' }} />
                </div>
              </div>

              <div style={{ borderLeft: '1px dashed var(--border-medium)', margin: '-10px 0 -10px 18px', height: '24px' }} />

              {/* Destination */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ fontSize: '12px', fontWeight: '700', color: 'var(--semantic-success-text)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--semantic-success-text)' }} /> Destination
                  </div>
                  <button onClick={() => setMapPickerState({ isOpen: true, target: 'dest' })} style={{ background: 'transparent', border: 'none', color: 'var(--primary-blue)', fontSize: '12px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <MapPin size={12} /> Pin on map
                  </button>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <input type="text" value={formData.destCity} onChange={e => setFormData({ ...formData, destCity: e.target.value })} placeholder="City (e.g. Delhi)" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', outline: 'none', fontSize: '13px' }} />
                  <input type="text" value={formData.destState} onChange={e => setFormData({ ...formData, destState: e.target.value })} placeholder="State" style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', outline: 'none', fontSize: '13px' }} />
                </div>
              </div>
            </div>
          )}

          <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: 'var(--text-main)', cursor: 'pointer', userSelect: 'none', marginTop: 'auto' }}>
            <input type="checkbox" checked={formData.isDefault} onChange={e => setFormData({ ...formData, isDefault: e.target.checked })} style={{ width: '16px', height: '16px', accentColor: 'var(--primary-blue)' }} /> Set as default address
          </label>
        </div>
        
        <div style={{ padding: '24px', borderTop: '1px solid var(--border-medium)', display: 'flex', gap: '12px' }}>
          <button onClick={() => setIsAddModalOpen(false)} style={{ flex: 1, padding: '12px', borderRadius: '10px', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', border: '1px solid var(--border-medium)', fontWeight: '600', cursor: 'pointer' }}>Cancel</button>
          <button onClick={handleSave} style={{ flex: 1, padding: '12px', borderRadius: '10px', backgroundColor: 'var(--primary-blue)', color: 'white', border: 'none', fontWeight: '600', cursor: 'pointer' }}>{editingAddress ? 'Update' : 'Save'}</button>
        </div>
      </div>
    </div>
  , document.body);

  const deleteConfirmPortal = deleteConfirmId && createPortal(
    <div style={{ position: 'fixed', inset: 0, zIndex: 100000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(15, 23, 42, 0.4)', backdropFilter: 'blur(8px)', animation: 'modalFadeIn 0.25s ease-out' }} onClick={() => setDeleteConfirmId(null)} />
      <div style={{ position: 'relative', width: '100%', maxWidth: '400px', backgroundColor: 'var(--card-bg)', borderRadius: '24px', padding: '32px', boxShadow: '0 20px 40px rgba(0,0,0,0.2)', textAlign: 'center', animation: 'modalFadeIn 0.3s ease-out' }}>
        <div style={{ width: '64px', height: '64px', borderRadius: '50%', backgroundColor: 'var(--semantic-error-bg)', color: 'var(--semantic-error-text)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px auto' }}>
          <Trash2 size={32} />
        </div>
        <h3 style={{ fontSize: '20px', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 12px 0' }}>Delete Entry?</h3>
        <p style={{ fontSize: '15px', color: 'var(--text-muted)', margin: '0 0 32px 0', lineHeight: '1.5' }}>This action cannot be undone. Are you sure you want to remove this entry from your book?</p>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button onClick={() => setDeleteConfirmId(null)} style={{ flex: 1, padding: '14px', borderRadius: '14px', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', border: '1px solid var(--border-medium)', fontWeight: '600', cursor: 'pointer' }}>Cancel</button>
          <button onClick={handleDelete} style={{ flex: 1, padding: '14px', borderRadius: '14px', backgroundColor: 'var(--semantic-error-text)', color: 'white', border: 'none', fontWeight: '600', cursor: 'pointer' }}>Delete</button>
        </div>
      </div>
    </div>
  , document.body);

  const mapPickerPortal = mapPickerState.isOpen && createPortal(
    <div style={{ position: 'fixed', inset: 0, zIndex: 100001, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(15, 23, 42, 0.4)', backdropFilter: 'blur(8px)', animation: 'modalFadeIn 0.25s ease-out' }} onClick={() => setMapPickerState({ isOpen: false, target: null })} />
      <div style={{ position: 'relative', width: '100%', maxWidth: '600px', backgroundColor: 'var(--card-bg)', borderRadius: '24px', overflow: 'hidden', boxShadow: '0 20px 40px rgba(0,0,0,0.2)', display: 'flex', flexDirection: 'column', animation: 'modalScaleUp 0.3s ease-out' }}>
        
        <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border-medium)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>Select Location on Map</h2>
          <button onClick={() => setMapPickerState({ isOpen: false, target: null })} style={{ background: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--text-muted)' }}><X size={16}/></button>
        </div>
        
        <div style={{ height: '400px', width: '100%', backgroundColor: '#e5e7eb', position: 'relative' }}>
            <MapContainer center={[19.0760, 72.8777]} zoom={5} style={{ height: '100%', width: '100%' }}>
              <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
              <LocationMarker onSelect={(latlng) => setSelectedLatLng(latlng)} />
            </MapContainer>
        </div>
        
        <div style={{ padding: '20px 24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-medium)' }}>
          <div style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Click anywhere on the map to place the pin.</div>
          <button onClick={handleConfirmLocation} disabled={isGeocoding} style={{ padding: '12px 24px', borderRadius: '10px', backgroundColor: isGeocoding ? 'var(--border-medium)' : 'var(--primary-blue)', color: 'white', border: 'none', fontWeight: '600', cursor: isGeocoding ? 'wait' : 'pointer' }}>
            {isGeocoding ? 'Loading...' : 'Confirm Location'}
          </button>
        </div>
      </div>
    </div>
  , document.body);

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: '24px' }}>
      <div style={{ backgroundColor: 'var(--card-bg)', padding: '24px 32px', borderRadius: '16px', border: '1px solid var(--border-medium)', boxShadow: 'var(--shadow-sm)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 8px 0' }}>Address Book</h1>
          <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: 0 }}>Save frequently used pickup and drop-off locations, or predefined routes.</p>
        </div>
        <button onClick={() => handleOpenModal()} style={{ padding: '12px 20px', backgroundColor: 'var(--primary-blue)', color: 'white', borderRadius: '10px', border: 'none', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', fontWeight: '600', cursor: 'pointer', boxShadow: '0 4px 12px rgba(62, 99, 221, 0.2)' }}>
          <Plus size={18} /> Add New Address
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))', gap: '20px' }}>
        {addresses.map(addr => (
          <div key={addr.id} style={{ backgroundColor: 'var(--card-bg)', borderRadius: '16px', border: '1px solid var(--border-medium)', padding: '24px', position: 'relative', boxShadow: 'var(--shadow-sm)', display: 'flex', flexDirection: 'column' }}>
            {addr.isDefault && (
              <span style={{ position: 'absolute', top: '24px', right: '24px', fontSize: '11px', fontWeight: '700', backgroundColor: 'var(--primary-light)', color: 'var(--primary-blue)', padding: '4px 10px', borderRadius: '20px' }}>DEFAULT</span>
            )}
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
              <div style={{ width: '40px', height: '40px', borderRadius: '10px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                {addr.addressMode === 'route' ? <Navigation size={20} color="var(--primary-blue)" /> : 
                 addr.type === 'Warehouse' ? <Building2 size={20} color="var(--text-muted)" /> : 
                 addr.type === 'Hub' ? <Map size={20} color="var(--text-muted)" /> : <Home size={20} color="var(--text-muted)" />}
              </div>
              <div style={{ paddingRight: '60px' }}>
                <div style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text-main)', marginBottom: '2px' }}>{addr.name}</div>
                <div style={{ fontSize: '12px', color: 'var(--text-lighter)' }}>{addr.type}</div>
              </div>
            </div>

            <div style={{ padding: '16px', backgroundColor: 'var(--bg-color)', borderRadius: '12px', marginBottom: '20px', flex: 1 }}>
              {addr.addressMode === 'route' ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', border: '2px solid var(--primary-blue)', backgroundColor: 'var(--card-bg)' }} />
                    <div style={{ width: '2px', height: '16px', backgroundColor: 'var(--border-medium)' }} />
                    <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--semantic-success-text)' }} />
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', flex: 1 }}>
                    <div style={{ fontSize: '13px', color: 'var(--text-main)', fontWeight: '600' }}>{addr.originAddress}</div>
                    <div style={{ fontSize: '13px', color: 'var(--text-main)', fontWeight: '600' }}>{addr.destAddress}</div>
                  </div>
                </div>
              ) : (
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px' }}>
                  <MapPin size={16} color="var(--primary-blue)" style={{ marginTop: '2px', flexShrink: 0 }} />
                  <div style={{ fontSize: '13px', lineHeight: '1.5', color: 'var(--text-main)' }}>{addr.address}</div>
                </div>
              )}
            </div>

            <div style={{ display: 'flex', gap: '12px', borderTop: '1px solid var(--border-light)', paddingTop: '20px', marginTop: 'auto' }}>
              <button onClick={() => handleOpenModal(addr)} style={{ flex: 1, padding: '10px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'transparent', fontSize: '13px', fontWeight: '600', color: 'var(--text-main)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}><Edit3 size={14}/> Edit</button>
              <button onClick={() => setDeleteConfirmId(addr.id)} style={{ flex: 1, padding: '10px', borderRadius: '8px', border: '1px solid var(--semantic-error-border)', backgroundColor: 'var(--semantic-error-bg)', fontSize: '13px', fontWeight: '600', color: 'var(--semantic-error-text)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}><Trash2 size={14}/> Remove</button>
            </div>
          </div>
        ))}
      </div>

      {addModalPortal}
      {deleteConfirmPortal}
      {mapPickerPortal}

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


