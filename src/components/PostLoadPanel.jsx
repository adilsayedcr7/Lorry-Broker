import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { X, MapPin, Truck, Weight, Navigation, Banknote, Clock, ShieldCheck, Copy, Trash2, Edit3, Package } from 'lucide-react';
import { MapContainer, TileLayer, Marker, useMap, Polyline } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default leaflet icons in React
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// A helper to auto-fit the map to markers
const MapBounds = ({ points }) => {
  const map = useMap();
  useEffect(() => {
    if (points && points.length > 0) {
      const bounds = L.latLngBounds(points);
      map.fitBounds(bounds, { padding: [30, 30] });
    }
  }, [map, points]);
  return null;
};

const PostLoadPanel = ({ isOpen, onClose, onSave, loadToEdit = null }) => {
  const [formData, setFormData] = useState({
    origin: '',
    destination: '',
    weight: '',
    containerType: 'Open',
    containerSize: '20',
    pricingStrategy: 'best_price',
    status: 'Active'
  });

  const [mapPoints, setMapPoints] = useState([]);
  
  // Dummy location coordinates for the map
  const cityCoords = {
    'Mumbai': [19.0760, 72.8777],
    'Delhi': [28.7041, 77.1025],
    'Bangalore': [12.9716, 77.5946],
    'Chennai': [13.0827, 80.2707],
    'Pune': [18.5204, 73.8567],
    'Kochi': [9.9312, 76.2673]
  };

  useEffect(() => {
    if (loadToEdit) {
      setFormData({
        origin: loadToEdit.origin || '',
        destination: loadToEdit.destination || '',
        weight: loadToEdit.weight || '',
        containerType: loadToEdit.containerType || 'Open',
        containerSize: loadToEdit.containerSize || '20',
        pricingStrategy: loadToEdit.pricingStrategy || 'best_price',
        status: loadToEdit.status || 'Active'
      });
    } else {
      setFormData({
        origin: '',
        destination: '',
        weight: '',
        containerType: 'Open',
        containerSize: '20',
        pricingStrategy: 'best_price',
        status: 'Active'
      });
    }
  }, [loadToEdit, isOpen]);

  // Update map points when origin/destination change
  useEffect(() => {
    const points = [];
    if (cityCoords[formData.origin]) points.push(cityCoords[formData.origin]);
    if (cityCoords[formData.destination]) points.push(cityCoords[formData.destination]);
    setMapPoints(points);
  }, [formData.origin, formData.destination]);

  if (!isOpen) return null;

  // Calculate approximate price based on inputs
  const calculatePrice = () => {
    let base = 5000;
    if (formData.weight) base += (parseInt(formData.weight) * 800);
    if (formData.containerSize === '40') base *= 1.5;
    if (formData.pricingStrategy === 'quick') base *= 1.15; // 15% premium for instant booking
    return base;
  };

  const handleAction = (actionType) => {
    const finalData = {
      ...formData,
      id: loadToEdit ? loadToEdit.id : `LOD-${Math.floor(Math.random() * 90000) + 10000}`,
      price: calculatePrice(),
      date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
    };

    if (actionType === 'draft') finalData.status = 'Draft';
    if (actionType === 'post') finalData.status = 'Active';

    onSave(finalData);
    onClose();
  };

  const panelContent = (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(15, 23, 42, 0.65)', backdropFilter: 'blur(12px)',
      display: 'flex', justifyContent: 'flex-end', zIndex: 10000,
      animation: 'modalFadeIn 0.25s ease-out'
    }}>
      <div onClick={onClose} style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: -1 }} />

      <div style={{
        backgroundColor: 'var(--card-bg)', width: '100%', maxWidth: '520px', height: '100%',
        display: 'flex', flexDirection: 'column', boxShadow: '-10px 0 50px rgba(0,0,0,0.2)',
        borderLeft: '1px solid var(--border-medium)', animation: 'slideInRight 0.35s cubic-bezier(0.16, 1, 0.3, 1)',
      }}>
        {/* Header */}
        <div style={{
          padding: '24px 32px', borderBottom: '1px solid var(--border-light)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          background: 'var(--bg-color)'
        }}>
          <div>
            <h2 style={{ fontSize: '20px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>
              {loadToEdit ? 'Edit Load Posting' : 'Post a New Load'}
            </h2>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: '4px 0 0 0' }}>
              Define route, cargo specs, and fulfillment strategy.
            </p>
          </div>
          <button onClick={onClose} style={{
            background: 'transparent', border: 'none', color: 'var(--text-lighter)', cursor: 'pointer', padding: '8px'
          }}><X size={22} /></button>
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '32px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '28px' }}>
            
            {/* Map Selection Section */}
            <div>
              <label style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-main)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Navigation size={16} color="var(--primary-blue)"/> Route Selection
              </label>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '16px' }}>
                <div>
                  <select 
                    value={formData.origin}
                    onChange={e => setFormData({...formData, origin: e.target.value})}
                    style={selectStyle}
                  >
                    <option value="" disabled>Select Origin</option>
                    {Object.keys(cityCoords).map(city => <option key={`orig-${city}`} value={city}>{city}</option>)}
                  </select>
                </div>
                <div>
                  <select 
                    value={formData.destination}
                    onChange={e => setFormData({...formData, destination: e.target.value})}
                    style={selectStyle}
                  >
                    <option value="" disabled>Select Destination</option>
                    {Object.keys(cityCoords).map(city => <option key={`dest-${city}`} value={city}>{city}</option>)}
                  </select>
                </div>
              </div>

              {/* Functional Leaflet Map Preview */}
              <div style={{ height: '200px', width: '100%', borderRadius: '12px', overflow: 'hidden', border: '1px solid var(--border-medium)', zIndex: 0 }}>
                {mapPoints.length > 0 ? (
                  <MapContainer center={mapPoints[0]} zoom={6} zoomControl={false} style={{ height: '100%', width: '100%' }}>
                    <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                    {mapPoints.map((pos, idx) => <Marker key={idx} position={pos} />)}
                    {mapPoints.length === 2 && <Polyline positions={mapPoints} color="#3E63DD" weight={3} dashArray="5, 10" />}
                    <MapBounds points={mapPoints} />
                  </MapContainer>
                ) : (
                  <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f1f5f9', color: 'var(--text-lighter)', fontSize: '13px' }}>
                    Select origin and destination to view map
                  </div>
                )}
              </div>
            </div>

            {/* Cargo Specifications */}
            <div style={{ padding: '20px', borderRadius: '12px', border: '1px solid var(--border-light)', backgroundColor: 'var(--bg-color)' }}>
              <label style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-main)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Package size={16} color="var(--primary-blue)"/> Cargo Specifications
              </label>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '16px' }}>
                <div>
                  <label style={labelStyle}><Weight size={14}/> Weight (Tons)</label>
                  <input 
                    type="number"
                    value={formData.weight}
                    onChange={e => setFormData({...formData, weight: e.target.value})}
                    placeholder="e.g. 5"
                    style={inputStyle}
                  />
                </div>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div>
                    <label style={labelStyle}><Truck size={14}/> Body Type</label>
                    <select value={formData.containerType} onChange={e => setFormData({...formData, containerType: e.target.value})} style={selectStyle}>
                      <option value="Open">Open Truck</option>
                      <option value="Closed">Closed Body</option>
                      <option value="Trailer">Flatbed Trailer</option>
                    </select>
                  </div>
                  <div>
                    <label style={labelStyle}>Size (Feet)</label>
                    <select value={formData.containerSize} onChange={e => setFormData({...formData, containerSize: e.target.value})} style={selectStyle}>
                      <option value="14">14 ft</option>
                      <option value="20">20 ft</option>
                      <option value="32">32 ft</option>
                      <option value="40">40 ft</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Strategy & Pricing */}
            <div>
              <label style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-main)', marginBottom: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Banknote size={16} color="var(--primary-blue)"/> Fulfillment Strategy
              </label>
              
              <div style={{ display: 'flex', gap: '12px' }}>
                <div 
                  onClick={() => setFormData({...formData, pricingStrategy: 'best_price'})}
                  style={{ flex: 1, padding: '16px', borderRadius: '12px', border: `1.5px solid ${formData.pricingStrategy === 'best_price' ? 'var(--primary-blue)' : 'var(--border-medium)'}`, backgroundColor: formData.pricingStrategy === 'best_price' ? 'var(--primary-light)' : 'var(--card-bg)', cursor: 'pointer', transition: 'all 0.2s' }}
                >
                  <ShieldCheck size={20} color={formData.pricingStrategy === 'best_price' ? 'var(--primary-blue)' : 'var(--text-muted)'} style={{ marginBottom: '8px' }}/>
                  <div style={{ fontSize: '13px', fontWeight: '600', color: formData.pricingStrategy === 'best_price' ? 'var(--primary-blue)' : 'var(--text-main)' }}>Reasonable Best Price</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>Transporters will bid/accept at market rates.</div>
                </div>

                <div 
                  onClick={() => setFormData({...formData, pricingStrategy: 'quick'})}
                  style={{ flex: 1, padding: '16px', borderRadius: '12px', border: `1.5px solid ${formData.pricingStrategy === 'quick' ? 'var(--primary-blue)' : 'var(--border-medium)'}`, backgroundColor: formData.pricingStrategy === 'quick' ? 'var(--primary-light)' : 'var(--card-bg)', cursor: 'pointer', transition: 'all 0.2s' }}
                >
                  <Clock size={20} color={formData.pricingStrategy === 'quick' ? 'var(--primary-blue)' : 'var(--text-muted)'} style={{ marginBottom: '8px' }}/>
                  <div style={{ fontSize: '13px', fontWeight: '600', color: formData.pricingStrategy === 'quick' ? 'var(--primary-blue)' : 'var(--text-main)' }}>Get Trucks Quickly</div>
                  <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '4px' }}>Offer a 15% premium for instant dispatch.</div>
                </div>
              </div>

              {/* Price Display */}
              <div style={{ marginTop: '20px', padding: '16px', backgroundColor: '#F8FAFC', borderRadius: '12px', border: '1px dashed #CBD5E1', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '13px', color: 'var(--text-muted)', fontWeight: '500' }}>Estimated Load Price:</span>
                <span style={{ fontSize: '24px', fontWeight: '800', color: 'var(--text-main)', letterSpacing: '-0.5px' }}>
                  ₹{calculatePrice().toLocaleString('en-IN')}
                </span>
              </div>
            </div>
            
          </div>
        </div>

        {/* Footer Actions */}
        <div style={{ padding: '24px 32px', borderTop: '1px solid var(--border-light)', backgroundColor: 'var(--bg-color)', display: 'flex', flexDirection: 'column', gap: '12px' }}>
          
          <div style={{ display: 'flex', gap: '12px' }}>
            <button onClick={() => handleAction('draft')} style={{ flex: 1, padding: '14px', borderRadius: '12px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', fontSize: '14px', fontWeight: '600', cursor: 'pointer' }}>
              Save as Draft
            </button>
            <button onClick={() => handleAction('post')} style={{ flex: 2, padding: '14px', borderRadius: '12px', border: 'none', backgroundColor: 'var(--primary-blue)', color: 'white', fontSize: '14px', fontWeight: '700', cursor: 'pointer', boxShadow: '0 4px 12px rgba(62, 99, 221, 0.3)' }}>
              {loadToEdit ? 'Update Load Posting' : 'Post Load Now'}
            </button>
          </div>
          
        </div>
      </div>
    </div>
  );

  return createPortal(panelContent, document.body);
};

// Styling helpers
const labelStyle = { fontSize: '11px', fontWeight: '700', color: 'var(--text-muted)', marginBottom: '6px', display: 'flex', alignItems: 'center', gap: '6px', textTransform: 'uppercase' };
const inputStyle = { width: '100%', padding: '12px 16px', borderRadius: '10px', border: '1px solid var(--border-medium)', fontSize: '14px', outline: 'none', transition: 'border-color 0.2s', boxSizing: 'border-box' };
const selectStyle = { ...inputStyle, cursor: 'pointer', appearance: 'none', backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%2364748b' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 16px center' };

export default PostLoadPanel;
