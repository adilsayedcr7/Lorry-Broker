import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, MapPin, Navigation, Package, Truck, DollarSign, Clock, CheckCircle2, Zap, Save, Search, X, Loader2, Info } from 'lucide-react';
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icon in leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom markers for From and To
const createPinIcon = (color) => {
  return new L.divIcon({
    html: `<div style="width: 28px; height: 28px; background-color: ${color}; border-radius: 50% 50% 50% 0; transform: rotate(-45deg); display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 12px rgba(0,0,0,0.3); border: 3px solid white;">
             <div style="width: 8px; height: 8px; background-color: white; border-radius: 50%;"></div>
           </div>`,
    className: 'custom-pin',
    iconSize: [28, 28],
    iconAnchor: [14, 28],
  });
};

const FROM_ICON = createPinIcon('#3B82F6'); // Primary blue
const TO_ICON = createPinIcon('#10B981');   // Success green

// Map Events Component
const MapInteraction = ({ activePinType, setFromCoord, setToCoord }) => {
  useMapEvents({
    click(e) {
      if (activePinType === 'from') {
        setFromCoord([e.latlng.lat, e.latlng.lng]);
      } else if (activePinType === 'to') {
        setToCoord([e.latlng.lat, e.latlng.lng]);
      }
    },
  });
  return null;
};

// Auto-pan map when coordinates change
const MapUpdater = ({ fromCoord, toCoord }) => {
  const map = useMap();
  useEffect(() => {
    if (fromCoord && toCoord) {
      if (fromCoord[0] === toCoord[0] && fromCoord[1] === toCoord[1]) {
        map.setView(fromCoord, 5);
      } else {
        const bounds = L.latLngBounds([fromCoord, toCoord]);
        map.fitBounds(bounds, { padding: [50, 50], maxZoom: 12 });
      }
    } else if (fromCoord) {
      map.setView(fromCoord, 10);
    } else if (toCoord) {
      map.setView(toCoord, 10);
    }
  }, [fromCoord, toCoord, map]);
  return null;
};

const UserPostLoadView = () => {
  const navigate = useNavigate();
  const location = useLocation();
  
  // State from navigation (for edit/duplicate)
  const initialData = location.state?.loadData || {};
  const isEdit = location.state?.isEdit || false;
  
  // Form States
  const [origin, setOrigin] = useState(initialData.origin || '');
  const [destination, setDestination] = useState(initialData.destination || '');
  const [weight, setWeight] = useState(initialData.weight || '');
  const [containerType, setContainerType] = useState(initialData.containerType || 'Open');
  const [containerSize, setContainerSize] = useState(initialData.containerSize || '20');
  const [dispatchType, setDispatchType] = useState(initialData.dispatchType || 'best_price'); // 'quick' | 'best_price'
  
  // Map States
  const [fromCoord, setFromCoord] = useState([19.0760, 72.8777]); // Default Mumbai
  const [toCoord, setToCoord] = useState([28.7041, 77.1025]);   // Default Delhi
  const [activePinType, setActivePinType] = useState(null); // 'from' | 'to' | null

  // Geocoding Search States
  const [originSuggestions, setOriginSuggestions] = useState([]);
  const [destinationSuggestions, setDestinationSuggestions] = useState([]);
  const [isSearchingOrigin, setIsSearchingOrigin] = useState(false);
  const [isSearchingDestination, setIsSearchingDestination] = useState(false);

  // Geocoding effects... (kept same logic)
  useEffect(() => {
    const timer = setTimeout(() => {
      if (origin.length > 2 && !originSuggestions.find(s => s.display_name === origin)) {
        setIsSearchingOrigin(true);
        fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(origin)}`)
          .then(res => res.json())
          .then(data => setOriginSuggestions(data.slice(0, 5)))
          .catch(e => console.error('Geocoding error:', e))
          .finally(() => setIsSearchingOrigin(false));
      } else {
        setOriginSuggestions([]);
      }
    }, 800);
    return () => clearTimeout(timer);
  }, [origin]);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (destination.length > 2 && !destinationSuggestions.find(s => s.display_name === destination)) {
        setIsSearchingDestination(true);
        fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(destination)}`)
          .then(res => res.json())
          .then(data => setDestinationSuggestions(data.slice(0, 5)))
          .catch(e => console.error('Geocoding error:', e))
          .finally(() => setIsSearchingDestination(false));
      } else {
        setDestinationSuggestions([]);
      }
    }, 800);
    return () => clearTimeout(timer);
  }, [destination]);

  const handleSelectSuggestion = (type, suggestion) => {
    const lat = parseFloat(suggestion.lat);
    const lon = parseFloat(suggestion.lon);
    if (type === 'from') {
      setOrigin(suggestion.display_name);
      setFromCoord([lat, lon]);
      setOriginSuggestions([]);
    } else {
      setDestination(suggestion.display_name);
      setToCoord([lat, lon]);
      setDestinationSuggestions([]);
    }
  };

  const estimatedPrice = useMemo(() => {
    if (!weight || !containerSize) return 0;
    let basePrice = (parseFloat(weight) * 1200) + (parseInt(containerSize) * 300);
    if (containerType === 'Closed') basePrice *= 1.1;
    if (containerType === 'Refrigerated') basePrice *= 1.4;
    if (dispatchType === 'quick') basePrice *= 1.2;
    return Math.round(basePrice);
  }, [weight, containerType, containerSize, dispatchType]);

  const handleSave = (status) => {
    const loadData = {
      id: initialData.id || `LOD-${Math.floor(Math.random() * 90000) + 10000}`,
      origin: origin || 'Unknown',
      destination: destination || 'Unknown',
      weight: weight || '0',
      containerType,
      containerSize,
      dispatchType,
      price: estimatedPrice,
      status: status,
      date: initialData.date || new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
    };
    navigate('/user/loads', { state: { newLoad: loadData } });
  };

  return (
    <div style={{ height: 'calc(100vh - 40px)', padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px', overflow: 'hidden' }}>
      
      {/* Header */}
      <div style={{ flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button onClick={() => navigate('/user/loads')} style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'white', border: '1px solid var(--border-medium)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all 0.2s', boxShadow: 'var(--shadow-sm)' }} onMouseOver={e=>e.currentTarget.style.backgroundColor='var(--bg-color)'} onMouseOut={e=>e.currentTarget.style.backgroundColor='white'}>
            <ArrowLeft size={20} color="var(--text-main)" />
          </button>
          <div>
            <h1 style={{ fontSize: '24px', fontWeight: '800', color: 'var(--text-main)', margin: '0 0 2px 0', letterSpacing: '-0.02em' }}>{isEdit ? 'Edit Load Posting' : 'Post New Load'}</h1>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0 }}>Broadcast your requirements to transporters across the network.</p>
          </div>
        </div>
        
        <div style={{ display: 'flex', gap: '12px' }}>
          <button onClick={() => handleSave('Draft')} style={{ padding: '12px 24px', borderRadius: '12px', backgroundColor: 'white', border: '1px solid var(--border-medium)', color: 'var(--text-main)', fontSize: '14px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', transition: 'all 0.2s' }} onMouseOver={e=>e.currentTarget.style.backgroundColor='var(--bg-color)'} onMouseOut={e=>e.currentTarget.style.backgroundColor='white'}>
            <Save size={18} /> Save Draft
          </button>
          <button onClick={() => handleSave('Active')} style={{ padding: '12px 28px', borderRadius: '12px', backgroundColor: 'var(--primary-blue)', border: 'none', color: 'white', fontSize: '14px', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', transition: 'transform 0.2s', boxShadow: '0 4px 14px rgba(62,99,221,0.3)' }} onMouseOver={e=>e.currentTarget.style.transform='translateY(-2px)'} onMouseOut={e=>e.currentTarget.style.transform='none'}>
            <Navigation size={18} /> Publish Load
          </button>
        </div>
      </div>

      {/* Main Content Split Area */}
      <div style={{ flex: 1, display: 'flex', gap: '32px', minHeight: 0 }}>
        
        {/* Left Side: Form Controls (Scrollable) */}
        <div style={{ flex: 1.4, overflowY: 'auto', paddingRight: '12px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Routing Card */}
          <div style={{ backgroundColor: 'white', borderRadius: '20px', border: '1px solid var(--border-medium)', padding: '28px', boxShadow: 'var(--shadow-sm)' }}>
            <h2 style={{ fontSize: '17px', fontWeight: '700', color: 'var(--text-main)', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <div style={{ width: '32px', height: '32px', borderRadius: '8px', backgroundColor: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <MapPin size={18} color="var(--primary-blue)" />
              </div>
              Routing & Locations
            </h2>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <label style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Pickup (Origin)</label>
                <div style={{ position: 'relative' }}>
                  <Search size={18} color="var(--text-lighter)" style={{ position: 'absolute', left: '14px', top: '14px' }} />
                  <input 
                    type="text" 
                    placeholder="Search origin city..." 
                    value={origin}
                    onChange={(e) => setOrigin(e.target.value)}
                    style={{ width: '100%', padding: '14px 14px 14px 42px', borderRadius: '12px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', fontSize: '15px', outline: 'none', transition: 'border-color 0.2s' }}
                  />
                  {isSearchingOrigin && <Loader2 size={16} color="var(--primary-blue)" style={{ position: 'absolute', right: '14px', top: '14px', animation: 'spin 1s linear infinite' }} />}
                  {originSuggestions.length > 0 && (
                    <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, marginTop: '8px', backgroundColor: 'white', borderRadius: '12px', border: '1px solid var(--border-medium)', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)', zIndex: 1000, overflow: 'hidden' }}>
                      {originSuggestions.map((suggestion, idx) => (
                        <div 
                          key={idx} 
                          onClick={() => handleSelectSuggestion('from', suggestion)}
                          style={{ padding: '12px 16px', fontSize: '13px', color: 'var(--text-main)', cursor: 'pointer', borderBottom: idx < originSuggestions.length - 1 ? '1px solid var(--border-light)' : 'none', transition: 'background-color 0.2s' }}
                          onMouseOver={e=>e.currentTarget.style.backgroundColor='var(--bg-color)'}
                          onMouseOut={e=>e.currentTarget.style.backgroundColor='white'}
                        >
                          {suggestion.display_name}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <button 
                  onClick={() => setActivePinType(activePinType === 'from' ? null : 'from')} 
                  style={{ width: '100%', padding: '10px', borderRadius: '10px', border: activePinType === 'from' ? '2px solid #3B82F6' : '1px solid var(--border-medium)', backgroundColor: activePinType === 'from' ? '#EFF6FF' : 'white', color: activePinType === 'from' ? '#3B82F6' : 'var(--text-muted)', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', transition: 'all 0.2s' }}
                >
                  <MapPin size={16} /> {activePinType === 'from' ? 'Click Map to Pin' : 'Select on Map'}
                </button>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <label style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Drop (Destination)</label>
                <div style={{ position: 'relative' }}>
                  <Search size={18} color="var(--text-lighter)" style={{ position: 'absolute', left: '14px', top: '14px' }} />
                  <input 
                    type="text" 
                    placeholder="Search destination city..." 
                    value={destination}
                    onChange={(e) => setDestination(e.target.value)}
                    style={{ width: '100%', padding: '14px 14px 14px 42px', borderRadius: '12px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', fontSize: '15px', outline: 'none', transition: 'border-color 0.2s' }}
                  />
                  {isSearchingDestination && <Loader2 size={16} color="var(--primary-blue)" style={{ position: 'absolute', right: '14px', top: '14px', animation: 'spin 1s linear infinite' }} />}
                  {destinationSuggestions.length > 0 && (
                    <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, marginTop: '8px', backgroundColor: 'white', borderRadius: '12px', border: '1px solid var(--border-medium)', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)', zIndex: 1000, overflow: 'hidden' }}>
                      {destinationSuggestions.map((suggestion, idx) => (
                        <div 
                          key={idx} 
                          onClick={() => handleSelectSuggestion('to', suggestion)}
                          style={{ padding: '12px 16px', fontSize: '13px', color: 'var(--text-main)', cursor: 'pointer', borderBottom: idx < destinationSuggestions.length - 1 ? '1px solid var(--border-light)' : 'none', transition: 'background-color 0.2s' }}
                          onMouseOver={e=>e.currentTarget.style.backgroundColor='var(--bg-color)'}
                          onMouseOut={e=>e.currentTarget.style.backgroundColor='white'}
                        >
                          {suggestion.display_name}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
                <button 
                  onClick={() => setActivePinType(activePinType === 'to' ? null : 'to')} 
                  style={{ width: '100%', padding: '10px', borderRadius: '10px', border: activePinType === 'to' ? '2px solid #10B981' : '1px solid var(--border-medium)', backgroundColor: activePinType === 'to' ? '#ECFDF5' : 'white', color: activePinType === 'to' ? '#10B981' : 'var(--text-muted)', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', transition: 'all 0.2s' }}
                >
                  <MapPin size={16} /> {activePinType === 'to' ? 'Click Map to Pin' : 'Select on Map'}
                </button>
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
            {/* Cargo Specs */}
            <div style={{ backgroundColor: 'white', borderRadius: '20px', border: '1px solid var(--border-medium)', padding: '28px', boxShadow: 'var(--shadow-sm)' }}>
              <h2 style={{ fontSize: '17px', fontWeight: '700', color: 'var(--text-main)', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '8px', backgroundColor: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Package size={18} color="var(--primary-blue)" />
                </div>
                Cargo Specifications
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div>
                    <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '6px', display: 'block' }}>Weight (Tons)</label>
                    <input type="number" value={weight} onChange={(e) => setWeight(e.target.value)} style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', fontSize: '15px', color: 'var(--text-main)' }} />
                  </div>
                  <div>
                    <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '6px', display: 'block' }}>Length (Ft)</label>
                    <select value={containerSize} onChange={(e) => setContainerSize(e.target.value)} style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', fontSize: '15px', color: 'var(--text-main)', cursor: 'pointer' }}>
                      {['14', '17', '19', '20', '22', '24', '32', '40'].map(f => <option key={f} value={f}>{f} Ft</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '10px', display: 'block' }}>Body Type</label>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {['Open', 'Closed', 'Flatbed', 'Refrigerated'].map((type) => (
                      <button key={type} onClick={() => setContainerType(type)} style={{ padding: '8px 16px', borderRadius: '10px', border: containerType === type ? '2px solid var(--primary-blue)' : '1px solid var(--border-medium)', backgroundColor: containerType === type ? 'var(--primary-light)' : 'white', color: containerType === type ? 'var(--primary-blue)' : 'var(--text-main)', fontSize: '13px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s' }}>
                        {type}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Dispatch Mode */}
            <div style={{ backgroundColor: 'white', borderRadius: '20px', border: '1px solid var(--border-medium)', padding: '28px', boxShadow: 'var(--shadow-sm)' }}>
              <h2 style={{ fontSize: '17px', fontWeight: '700', color: 'var(--text-main)', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '8px', backgroundColor: 'var(--primary-light)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Truck size={18} color="var(--primary-blue)" />
                </div>
                Dispatch Preference
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  { id: 'best_price', label: 'Best Price', icon: <DollarSign size={18}/>, desc: 'Optimized for cost efficiency' },
                  { id: 'quick', label: 'Quick Dispatch', icon: <Zap size={18}/>, desc: 'Priority matching for speed' }
                ].map(mode => (
                  <div key={mode.id} onClick={() => setDispatchType(mode.id)} style={{ padding: '16px', borderRadius: '14px', border: dispatchType === mode.id ? `2px solid ${mode.id === 'quick' ? '#F59E0B' : 'var(--primary-blue)'}` : '1px solid var(--border-medium)', backgroundColor: dispatchType === mode.id ? (mode.id === 'quick' ? '#FEF3C7' : 'var(--primary-light)') : 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '16px', transition: 'all 0.2s' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '10px', backgroundColor: 'rgba(255,255,255,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: mode.id === 'quick' ? '#D97706' : 'var(--primary-blue)' }}>{mode.icon}</div>
                    <div>
                      <div style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-main)' }}>{mode.label}</div>
                      <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{mode.desc}</div>
                    </div>
                    {dispatchType === mode.id && <CheckCircle2 size={20} color={mode.id === 'quick' ? '#D97706' : 'var(--primary-blue)'} style={{ marginLeft: 'auto' }} />}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Info Card */}
          <div style={{ backgroundColor: 'var(--bg-color)', borderRadius: '16px', padding: '20px', border: '1px dashed var(--border-medium)', display: 'flex', gap: '16px', alignItems: 'center' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Info size={20} color="var(--primary-blue)" />
            </div>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0, lineHeight: '1.5' }}>
              Your load will be visible to all verified transporters matching your vehicle requirements. You can review bids and assign a driver from the <span style={{ fontWeight: '600', color: 'var(--primary-blue)' }}>My Loads</span> section.
            </p>
          </div>
        </div>

        {/* Right Side: Map & Summary (Fixed height area) */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Map Section */}
          <div style={{ flex: 1, backgroundColor: 'white', borderRadius: '24px', border: '1px solid var(--border-medium)', overflow: 'hidden', boxShadow: 'var(--shadow-md)', position: 'relative', minHeight: '400px' }}>
            <MapContainer center={[24.0, 75.0]} zoom={4} style={{ width: '100%', height: '100%' }} zoomControl={false}>
              <TileLayer url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png" />
              <MapInteraction activePinType={activePinType} setFromCoord={setFromCoord} setToCoord={setToCoord} />
              <MapUpdater fromCoord={fromCoord} toCoord={toCoord} />
              <Marker position={fromCoord} icon={FROM_ICON} />
              <Marker position={toCoord} icon={TO_ICON} />
            </MapContainer>
            
            {/* Map Overlay Tip */}
            <div style={{ position: 'absolute', bottom: '20px', left: '20px', right: '20px', backgroundColor: 'rgba(255,255,255,0.9)', backdropFilter: 'blur(8px)', padding: '12px 16px', borderRadius: '12px', fontSize: '12px', fontWeight: '600', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '8px', zIndex: 1000, boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}>
              <Info size={14} color="var(--primary-blue)" />
              {activePinType ? `Now clicking on the map will set the ${activePinType} location.` : 'Use the "Select on Map" buttons to pin exact locations.'}
            </div>
          </div>

          {/* Pricing Summary */}
          <div style={{ padding: '32px', backgroundColor: 'var(--primary-blue)', borderRadius: '24px', color: 'white', display: 'flex', flexDirection: 'column', gap: '16px', boxShadow: '0 12px 32px rgba(62,99,221,0.3)', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '120px', height: '120px', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: '50%' }} />
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: '13px', fontWeight: '600', opacity: 0.9, textTransform: 'uppercase', letterSpacing: '0.05em', margin: 0 }}>Estimated Price</h3>
              <div style={{ fontSize: '12px', fontWeight: '700', backgroundColor: 'rgba(255,255,255,0.2)', padding: '4px 12px', borderRadius: '20px' }}>Market Average</div>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
              <span style={{ fontSize: '42px', fontWeight: '800' }}>₹{estimatedPrice.toLocaleString('en-IN')}</span>
              <span style={{ fontSize: '16px', opacity: 0.8 }}>/ trip</span>
            </div>
            
            <div style={{ height: '1px', backgroundColor: 'rgba(255,255,255,0.2)', margin: '8px 0' }} />
            
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
              <span style={{ opacity: 0.8 }}>Distance (Approx.)</span>
              <span style={{ fontWeight: '600' }}>~1,240 km</span>
            </div>
          </div>
        </div>

      </div>

      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
        .custom-pin { transition: all 0.2s; }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: var(--border-medium); borderRadius: 10px; }
        ::-webkit-scrollbar-thumb:hover { background: var(--text-lighter); }
      `}</style>
    </div>
  );
};

export default UserPostLoadView;
