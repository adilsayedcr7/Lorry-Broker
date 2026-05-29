import React, { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, MapPin, Navigation, Package, Truck, DollarSign, Clock, CheckCircle2, Zap, Save, Search, X, Loader2, Info, Book, Building2, Map as MapIcon, Home } from 'lucide-react';
import { MapContainer, TileLayer, Marker, useMapEvents, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { INITIAL_ADDRESSES } from './UserAddressBook';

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

const FROM_ICON = createPinIcon('var(--primary-blue)'); 
const TO_ICON = createPinIcon('var(--semantic-success-text)');   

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
  const [dispatchType, setDispatchType] = useState(initialData.dispatchType || 'best_price'); // 'quick' | 'best_price' | 'custom'
  
  // Pricing Override States
  const [isManualPrice, setIsManualPrice] = useState(false);
  const [manualPrice, setManualPrice] = useState('');
  
  // Map States
  const [fromCoord, setFromCoord] = useState([19.0760, 72.8777]); // Default Mumbai
  const [toCoord, setToCoord] = useState([28.7041, 77.1025]);   // Default Delhi
  const [activePinType, setActivePinType] = useState(null); // 'from' | 'to' | null
  const [showTruckImage, setShowTruckImage] = useState(false);
  
  // Theme Detection for Map
  const [isDark, setIsDark] = useState(document.documentElement.classList.contains('dark'));
  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'));
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  // Geocoding Search States
  const [originSuggestions, setOriginSuggestions] = useState([]);
  const [destinationSuggestions, setDestinationSuggestions] = useState([]);
  const [isSearchingOrigin, setIsSearchingOrigin] = useState(false);
  const [isSearchingDestination, setIsSearchingDestination] = useState(false);
  const [skipOriginSearch, setSkipOriginSearch] = useState(false);
  const [skipDestinationSearch, setSkipDestinationSearch] = useState(false);
  const [isAddressBookOpen, setIsAddressBookOpen] = useState(false);

  // Geocoding effects... (kept same logic)
  useEffect(() => {
    if (skipOriginSearch) {
      setSkipOriginSearch(false);
      return;
    }
    const timer = setTimeout(() => {
      if (origin.length > 2) {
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
    if (skipDestinationSearch) {
      setSkipDestinationSearch(false);
      return;
    }
    const timer = setTimeout(() => {
      if (destination.length > 2) {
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
      setSkipOriginSearch(true);
      setOrigin(suggestion.display_name);
      setFromCoord([lat, lon]);
      setOriginSuggestions([]);
    } else {
      setSkipDestinationSearch(true);
      setDestination(suggestion.display_name);
      setToCoord([lat, lon]);
      setDestinationSuggestions([]);
    }
  };

  const estimatedPrice = useMemo(() => {
    if (isManualPrice && manualPrice) return parseInt(manualPrice);
    if (!weight || !containerSize) return 0;
    let basePrice = (parseFloat(weight) * 1200) + (parseInt(containerSize) * 300);
    if (containerType === 'Closed') basePrice *= 1.1;
    if (containerType === 'Refrigerated') basePrice *= 1.4;
    if (dispatchType === 'quick') basePrice *= 1.2;
    return Math.round(basePrice);
  }, [weight, containerType, containerSize, dispatchType, isManualPrice, manualPrice]);

  const handleSetCustomPrice = () => {
    setIsManualPrice(true);
    setDispatchType('custom');
    setManualPrice(estimatedPrice.toString());
  };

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
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: 0, padding: '24px 32px 32px 32px' }}>
      
      {/* Header */}
      <div style={{ flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button onClick={() => navigate('/user/loads')} style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all 0.2s', boxShadow: 'var(--shadow-sm)' }} onMouseOver={e=>e.currentTarget.style.backgroundColor='var(--bg-color)'} onMouseOut={e=>e.currentTarget.style.backgroundColor='var(--card-bg)'}>
            <ArrowLeft size={20} color="var(--text-main)" />
          </button>
          <div>
            <h1 style={{ fontSize: '24px', fontWeight: '800', color: 'var(--text-main)', margin: '0 0 2px 0', letterSpacing: '-0.02em' }}>{isEdit ? 'Edit Load Posting' : 'Post New Load'}</h1>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0 }}>Broadcast your requirements to transporters across the network.</p>
          </div>
        </div>
        
        <div style={{ display: 'flex', gap: '12px' }}>
          <button onClick={() => handleSave('Draft')} style={{ padding: '12px 24px', borderRadius: '12px', backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', color: 'var(--text-main)', fontSize: '14px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', transition: 'all 0.2s' }} onMouseOver={e=>e.currentTarget.style.backgroundColor='var(--bg-color)'} onMouseOut={e=>e.currentTarget.style.backgroundColor='var(--card-bg)'}>
            <Save size={18} /> Save Draft
          </button>
          <button onClick={() => handleSave('Active')} style={{ padding: '12px 28px', borderRadius: '12px', backgroundColor: 'var(--primary-blue)', border: 'none', color: 'white', fontSize: '14px', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', transition: 'transform 0.2s', boxShadow: '0 4px 14px rgba(62,99,221,0.3)' }} onMouseOver={e=>e.currentTarget.style.transform='translateY(-2px)'} onMouseOut={e=>e.currentTarget.style.transform='none'}>
            <Navigation size={18} /> Publish Load
          </button>
        </div>
      </div>

      {/* Main Content Split Area */}
      <div style={{ flex: 1, display: 'flex', gap: '32px', minHeight: 0, overflow: 'hidden' }}>
        
        {/* Left Side: Form Controls (Scrollable) */}
        <div style={{ flex: 1.8, overflowY: 'auto', paddingRight: '12px', display: 'flex', flexDirection: 'column' }}>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.8fr', gap: '24px', marginBottom: '24px' }}>
            {/* Routing Card */}
            <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: '20px', border: '1px solid var(--border-medium)', padding: '24px', boxShadow: 'var(--shadow-sm)', position: 'relative' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
                <h2 style={{ fontSize: '15px', fontWeight: '800', color: 'var(--text-main)', margin: 0, display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ width: '32px', height: '32px', borderRadius: '8px', backgroundColor: 'var(--icon-bg-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <MapPin size={18} color="var(--primary-blue)" />
                  </div>
                  Routing & Locations
                </h2>
                <button onClick={() => setIsAddressBookOpen(true)} style={{ padding: '6px 12px', borderRadius: '8px', backgroundColor: 'var(--primary-light)', color: 'var(--primary-blue)', border: 'none', fontSize: '12px', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', transition: 'all 0.2s' }}>
                  <Book size={14} /> Address Book
                </button>
              </div>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: '11px', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Pickup (Origin)</label>
                  <div style={{ position: 'relative' }}>
                    <Search size={18} color="var(--text-lighter)" style={{ position: 'absolute', left: '14px', top: '14px' }} />
                    <input 
                      type="text" 
                      placeholder="Search origin city..." 
                      value={origin}
                      onChange={(e) => {
                        setOrigin(e.target.value);
                        setShowTruckImage(false);
                      }}
                      style={{ width: '100%', padding: '14px 14px 14px 42px', borderRadius: '12px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', fontSize: '14px', outline: 'none', transition: 'border-color 0.2s' }}
                    />
                    {isSearchingOrigin && <Loader2 size={16} color="var(--primary-blue)" style={{ position: 'absolute', right: '14px', top: '14px', animation: 'spin 1s linear infinite' }} />}
                    {originSuggestions.length > 0 && (
                      <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, marginTop: '8px', backgroundColor: 'var(--card-bg)', borderRadius: '12px', border: '1px solid var(--border-medium)', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.2)', zIndex: 1000, overflow: 'hidden' }}>
                        {originSuggestions.map((suggestion, idx) => (
                          <div 
                            key={idx} 
                            onClick={() => handleSelectSuggestion('from', suggestion)}
                            style={{ padding: '12px 16px', fontSize: '13px', color: 'var(--text-main)', cursor: 'pointer', borderBottom: idx < originSuggestions.length - 1 ? '1px solid var(--border-light)' : 'none', transition: 'background-color 0.2s' }}
                            onMouseOver={e=>e.currentTarget.style.backgroundColor='var(--bg-color)'}
                            onMouseOut={e=>e.currentTarget.style.backgroundColor='var(--card-bg)'}
                          >
                            {suggestion.display_name}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  <button 
                    onClick={() => {
                      setActivePinType(activePinType === 'from' ? null : 'from');
                      setShowTruckImage(false);
                    }} 
                    style={{ width: '100%', padding: '10px', borderRadius: '10px', border: activePinType === 'from' ? '2px solid #3B82F6' : '1px solid var(--border-medium)', backgroundColor: activePinType === 'from' ? 'var(--primary-light)' : 'var(--card-bg)', color: activePinType === 'from' ? '#3B82F6' : 'var(--text-muted)', fontSize: '12px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', transition: 'all 0.2s' }}
                  >
                    <MapPin size={14} /> {activePinType === 'from' ? 'Click Map to Pin' : 'Select on Map'}
                  </button>
                </div>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label style={{ fontSize: '11px', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Drop (Destination)</label>
                  <div style={{ position: 'relative' }}>
                    <Search size={18} color="var(--text-lighter)" style={{ position: 'absolute', left: '14px', top: '14px' }} />
                    <input 
                      type="text" 
                      placeholder="Search destination city..." 
                      value={destination}
                      onChange={(e) => {
                        setDestination(e.target.value);
                        setShowTruckImage(false);
                      }}
                      style={{ width: '100%', padding: '14px 14px 14px 42px', borderRadius: '12px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', fontSize: '14px', outline: 'none', transition: 'border-color 0.2s' }}
                    />
                    {isSearchingDestination && <Loader2 size={16} color="var(--primary-blue)" style={{ position: 'absolute', right: '14px', top: '14px', animation: 'spin 1s linear infinite' }} />}
                    {destinationSuggestions.length > 0 && (
                      <div style={{ position: 'absolute', top: '100%', left: 0, right: 0, marginTop: '8px', backgroundColor: 'var(--card-bg)', borderRadius: '12px', border: '1px solid var(--border-medium)', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.2)', zIndex: 1000, overflow: 'hidden' }}>
                        {destinationSuggestions.map((suggestion, idx) => (
                          <div 
                            key={idx} 
                            onClick={() => handleSelectSuggestion('to', suggestion)}
                            style={{ padding: '12px 16px', fontSize: '13px', color: 'var(--text-main)', cursor: 'pointer', borderBottom: idx < destinationSuggestions.length - 1 ? '1px solid var(--border-light)' : 'none', transition: 'background-color 0.2s' }}
                            onMouseOver={e=>e.currentTarget.style.backgroundColor='var(--bg-color)'}
                            onMouseOut={e=>e.currentTarget.style.backgroundColor='var(--card-bg)'}
                          >
                            {suggestion.display_name}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                  <button 
                    onClick={() => {
                      setActivePinType(activePinType === 'to' ? null : 'to');
                      setShowTruckImage(false);
                    }} 
                    style={{ width: '100%', padding: '10px', borderRadius: '10px', border: activePinType === 'to' ? '2px solid #10B981' : '1px solid var(--border-medium)', backgroundColor: activePinType === 'to' ? 'var(--semantic-success-bg)' : 'var(--card-bg)', color: activePinType === 'to' ? '#10B981' : 'var(--text-muted)', fontSize: '12px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', transition: 'all 0.2s' }}
                  >
                    <MapPin size={14} /> {activePinType === 'to' ? 'Click Map to Pin' : 'Select on Map'}
                  </button>
                </div>
              </div>
            </div>

            {/* Cargo Specs */}
            <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: '20px', border: '1px solid var(--border-medium)', padding: '24px', boxShadow: 'var(--shadow-sm)', display: 'flex', flexDirection: 'column' }}>
              <h2 style={{ fontSize: '15px', fontWeight: '800', color: 'var(--text-main)', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '8px', backgroundColor: 'var(--icon-bg-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Package size={18} color="var(--primary-blue)" />
                </div>
                Cargo Specs
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div>
                    <label style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '6px', display: 'block' }}>Weight (Tons)</label>
                    <input type="number" value={weight} onChange={(e) => setWeight(e.target.value)} style={{ width: '100%', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', fontSize: '14px', color: 'var(--text-main)' }} />
                  </div>
                  <div>
                    <label style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '6px', display: 'block' }}>Length (Ft)</label>
                    <select 
                      value={containerSize} 
                      onChange={(e) => setContainerSize(e.target.value)} 
                      style={{ 
                        width: '100%', 
                        padding: '12px 40px 12px 12px', 
                        borderRadius: '10px', 
                        border: '1px solid var(--border-medium)', 
                        backgroundColor: 'var(--bg-color)', 
                        fontSize: '14px', 
                        color: 'var(--text-main)', 
                        cursor: 'pointer',
                        appearance: 'none',
                        backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='${encodeURIComponent(isDark ? '#e5e7eb' : '#374151')}' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpath d='m6 9 6 6 6-6'/%3E%3C/svg%3E")`,
                        backgroundRepeat: 'no-repeat',
                        backgroundPosition: 'right 12px center',
                        backgroundSize: '16px'
                      }}
                    >
                      {['14', '17', '19', '20', '22', '24', '32', '40'].map(f => <option key={f} value={f}>{f} Ft</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '10px', display: 'block' }}>Body Type</label>
                  <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                    {['Open', 'Closed', 'Flatbed', 'Refrigerated'].map((type) => (
                      <button key={type} onClick={() => {
                        setContainerType(type);
                        setShowTruckImage(true);
                      }} style={{ padding: '8px 12px', borderRadius: '10px', border: containerType === type ? '2px solid var(--primary-blue)' : '1px solid var(--border-medium)', backgroundColor: containerType === type ? 'var(--primary-light)' : 'var(--card-bg)', color: containerType === type ? (isDark ? '#93c5fd' : 'var(--primary-blue)') : 'var(--text-main)', fontSize: '12px', fontWeight: '700', cursor: 'pointer', transition: 'all 0.2s' }}>
                        {type}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '24px', marginBottom: '24px' }}>
            {/* Dispatch Mode */}
            <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: '20px', border: '1px solid var(--border-medium)', padding: '24px', boxShadow: 'var(--shadow-sm)' }}>
              <h2 style={{ fontSize: '15px', fontWeight: '800', color: 'var(--text-main)', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '32px', height: '32px', borderRadius: '8px', backgroundColor: 'var(--icon-bg-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Truck size={18} color="var(--primary-blue)" />
                </div>
                Dispatch Preference
              </h2>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                {[
                  { id: 'best_price', label: 'Best Price', icon: <DollarSign size={18}/>, desc: 'Optimized for cost efficiency', color: 'var(--semantic-info-text)', bgColor: 'var(--icon-bg-primary)', border: 'var(--primary-blue)' },
                  { id: 'quick', label: 'Quick Dispatch', icon: <Zap size={18}/>, desc: 'Priority matching for speed', color: 'var(--semantic-warning-text)', bgColor: 'var(--icon-bg-warning)', border: 'var(--semantic-warning-text)' },
                  { id: 'custom', label: 'Custom Price', icon: <ArrowLeft size={18} style={{ transform: 'rotate(180deg)' }}/>, desc: 'Set your own target price', color: 'var(--primary-blue)', bgColor: 'var(--primary-light)', border: 'var(--primary-blue)' }
                ].map(mode => {
                  const isActive = dispatchType === mode.id;
                  return (
                    <div 
                      key={mode.id} 
                      onClick={() => {
                        setDispatchType(mode.id);
                        if (mode.id === 'custom') setIsManualPrice(true);
                        else if (isManualPrice && mode.id !== 'custom') setIsManualPrice(false);
                      }} 
                      style={{ 
                        padding: '16px', borderRadius: '14px', 
                        border: isActive ? `2px solid ${mode.border}` : '1px solid var(--border-medium)', 
                        backgroundColor: isActive ? (mode.id === 'quick' ? 'var(--semantic-warning-bg)' : 'var(--primary-light)') : 'var(--card-bg)', 
                        cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '16px', transition: 'all 0.2s' 
                      }}
                    >
                      <div style={{ 
                        width: '40px', height: '40px', borderRadius: '10px', 
                        backgroundColor: mode.bgColor, 
                        display: 'flex', alignItems: 'center', justifyContent: 'center', 
                        color: mode.color 
                      }}>
                        {mode.icon}
                      </div>
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-main)' }}>{mode.label}</div>
                        <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{mode.desc}</div>
                      </div>
                      {isActive && <CheckCircle2 size={20} color={mode.color} style={{ marginLeft: 'auto' }} />}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Info Card */}
          <div style={{ backgroundColor: 'var(--bg-color)', borderRadius: '16px', padding: '20px', border: '1px dashed var(--border-medium)', display: 'flex', gap: '16px', alignItems: 'center', marginBottom: '40px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--card-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
              <Info size={20} color="var(--primary-blue)" />
            </div>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0, lineHeight: '1.5' }}>
              Your load will be visible to all verified transporters matching your vehicle requirements. You can review bids and assign a driver from the <span style={{ fontWeight: '600', color: 'var(--primary-blue)' }}>My Loads</span> section.
            </p>
          </div>
        </div>

        {/* Right Side: Map & Summary (Fixed height area) */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Map Section or Truck Image */}
          <div style={{ flex: 1.2, backgroundColor: 'var(--card-bg)', borderRadius: '24px', border: '1px solid var(--border-medium)', overflow: 'hidden', boxShadow: 'var(--shadow-md)', position: 'relative', minHeight: '350px' }}>
            {showTruckImage ? (
              <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: isDark ? '#0f172a' : '#f8fafc' }}>
                <img 
                  src={`/assets/trucks/${containerType.toLowerCase()}.png`} 
                  alt={`${containerType} Truck`} 
                  style={{ maxWidth: '80%', maxHeight: '80%', objectFit: 'contain', animation: 'modalFadeIn 0.5s ease-out' }} 
                />
              </div>
            ) : (
              <MapContainer center={[24.0, 75.0]} zoom={4} style={{ width: '100%', height: '100%' }} zoomControl={false}>
                <TileLayer url={isDark ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" : "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"} />
                <MapInteraction activePinType={activePinType} setFromCoord={setFromCoord} setToCoord={setToCoord} />
                <MapUpdater fromCoord={fromCoord} toCoord={toCoord} />
                <Marker position={fromCoord} icon={FROM_ICON} />
                <Marker position={toCoord} icon={TO_ICON} />
              </MapContainer>
            )}
            
            {/* Map Overlay Tip */}
            {!showTruckImage && (
              <div style={{ position: 'absolute', bottom: '20px', left: '20px', right: '20px', backgroundColor: 'var(--card-bg)', opacity: 0.95, backdropFilter: 'blur(8px)', padding: '12px 16px', borderRadius: '12px', fontSize: '12px', fontWeight: '600', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '8px', zIndex: 1000, boxShadow: '0 4px 12px rgba(0,0,0,0.2)' }}>
                <Info size={14} color="var(--primary-blue)" />
                {activePinType ? `Now clicking on the map will set the ${activePinType} location.` : 'Use the "Select on Map" buttons to pin exact locations.'}
              </div>
            )}
          </div>

          {/* Pricing Summary */}
          <div style={{ padding: '24px', backgroundColor: 'var(--primary-blue)', borderRadius: '24px', color: 'white', display: 'flex', flexDirection: 'column', gap: '16px', boxShadow: '0 12px 32px rgba(62,99,221,0.3)', position: 'relative', overflow: 'hidden', transition: 'all 0.3s' }}>
            <div style={{ position: 'absolute', top: '-20px', right: '-20px', width: '100px', height: '100px', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: '50%' }} />
            
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: '11px', fontWeight: '600', opacity: 0.9, textTransform: 'uppercase', letterSpacing: '0.05em', margin: 0 }}>{isManualPrice ? 'Manual Bid Price' : 'Estimated Price'}</h3>
              <div style={{ display: 'flex', gap: '8px' }}>
                {!isManualPrice && <div style={{ fontSize: '10px', fontWeight: '800', backgroundColor: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(4px)', padding: '6px 12px', borderRadius: '20px', border: '1px solid rgba(255,255,255,0.1)', color: 'white', textTransform: 'uppercase', letterSpacing: '0.02em' }}>Market Average</div>}
                <button 
                  onClick={() => {
                    if (!isManualPrice) handleSetCustomPrice();
                    else setIsManualPrice(false);
                  }}
                  style={{ padding: '6px 14px', borderRadius: '10px', backgroundColor: 'rgba(255,255,255,0.25)', color: 'white', fontSize: '11px', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '6px', border: '1px solid rgba(255,255,255,0.2)', transition: 'all 0.2s', cursor: 'pointer' }}
                  onMouseOver={e=>e.currentTarget.style.backgroundColor='rgba(255,255,255,0.35)'}
                  onMouseOut={e=>e.currentTarget.style.backgroundColor='rgba(255,255,255,0.25)'}
                >
                  {isManualPrice ? <CheckCircle2 size={14} /> : <DollarSign size={14} />}
                  {isManualPrice ? 'Save Price' : 'Edit Price'}
                </button>
              </div>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px' }}>
              {isManualPrice ? (
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', width: '100%' }}>
                  <span style={{ fontSize: '32px', fontWeight: '800' }}>₹</span>
                  <input 
                    type="number" 
                    value={manualPrice} 
                    onChange={(e) => setManualPrice(e.target.value)}
                    autoFocus
                    style={{ backgroundColor: 'transparent', border: 'none', borderBottom: '2px solid white', color: 'white', fontSize: '32px', fontWeight: '800', width: '100%', outline: 'none' }}
                  />
                </div>
              ) : (
                <>
                  <span style={{ fontSize: '36px', fontWeight: '800' }}>₹{estimatedPrice.toLocaleString('en-IN')}</span>
                  <span style={{ fontSize: '14px', opacity: 0.8 }}>/ trip</span>
                </>
              )}
            </div>
            
            <div style={{ height: '1px', backgroundColor: 'rgba(255,255,255,0.2)', margin: '4px 0' }} />
            
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
              <span style={{ opacity: 0.8 }}>Distance (Approx.)</span>
              <span style={{ fontWeight: '600' }}>~1,240 km</span>
            </div>
          </div>
        </div>

      </div>

      {/* Address Book Modal */}
      {isAddressBookOpen && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
          <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(15, 23, 42, 0.4)', backdropFilter: 'blur(8px)' }} onClick={() => setIsAddressBookOpen(false)} />
          <div style={{ position: 'relative', width: '100%', maxWidth: '500px', backgroundColor: 'var(--card-bg)', borderRadius: '24px', boxShadow: '0 20px 40px rgba(0,0,0,0.2)', display: 'flex', flexDirection: 'column', maxHeight: '80vh', animation: 'modalFadeIn 0.3s ease-out', overflow: 'hidden' }}>
            
            <div style={{ padding: '24px', borderBottom: '1px solid var(--border-medium)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-main)', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Book size={20} color="var(--primary-blue)" /> Saved Addresses
              </h2>
              <button onClick={() => setIsAddressBookOpen(false)} style={{ background: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '50%', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--text-muted)' }}><X size={16}/></button>
            </div>
            
            <div style={{ padding: '24px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {INITIAL_ADDRESSES.map((addr) => (
                <div key={addr.id} style={{ padding: '16px', backgroundColor: 'var(--bg-color)', borderRadius: '16px', border: '1px solid var(--border-light)' }}>
                  
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '12px' }}>
                    <div style={{ padding: '6px', borderRadius: '8px', backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-light)' }}>
                      {addr.addressMode === 'route' ? <Navigation size={16} color="var(--primary-blue)" /> : <Building2 size={16} color="var(--text-muted)" />}
                    </div>
                    <div style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-main)' }}>{addr.name}</div>
                  </div>

                  {addr.addressMode === 'route' ? (
                    <>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px', backgroundColor: 'var(--card-bg)', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-light)' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
                          <div style={{ width: '8px', height: '8px', borderRadius: '50%', border: '2px solid var(--primary-blue)' }} />
                          <div style={{ width: '2px', height: '12px', backgroundColor: 'var(--border-medium)' }} />
                          <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: 'var(--semantic-success-text)' }} />
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', flex: 1 }}>
                          <div style={{ fontSize: '12px', color: 'var(--text-main)', fontWeight: '600' }}>{addr.originAddress}</div>
                          <div style={{ fontSize: '12px', color: 'var(--text-main)', fontWeight: '600' }}>{addr.destAddress}</div>
                        </div>
                      </div>
                      <button onClick={() => {
                        setOrigin(addr.originAddress);
                        setDestination(addr.destAddress);
                        setShowTruckImage(false);
                        setIsAddressBookOpen(false);
                      }} style={{ width: '100%', padding: '10px', borderRadius: '10px', backgroundColor: 'var(--primary-light)', color: 'var(--primary-blue)', border: 'none', fontWeight: '700', fontSize: '13px', cursor: 'pointer' }}>
                        Use This Route
                      </button>
                    </>
                  ) : (
                    <>
                      <div style={{ fontSize: '12px', color: 'var(--text-muted)', marginBottom: '16px', backgroundColor: 'var(--card-bg)', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-light)' }}>
                        {addr.address}
                      </div>
                      <div style={{ display: 'flex', gap: '10px' }}>
                        <button onClick={() => {
                          setOrigin(addr.name);
                          setShowTruckImage(false);
                          setIsAddressBookOpen(false);
                        }} style={{ flex: 1, padding: '10px', borderRadius: '10px', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', border: '1px solid var(--border-medium)', fontWeight: '600', fontSize: '13px', cursor: 'pointer' }}>
                          Set as Origin
                        </button>
                        <button onClick={() => {
                          setDestination(addr.name);
                          setShowTruckImage(false);
                          setIsAddressBookOpen(false);
                        }} style={{ flex: 1, padding: '10px', borderRadius: '10px', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', border: '1px solid var(--border-medium)', fontWeight: '600', fontSize: '13px', cursor: 'pointer' }}>
                          Set as Destination
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))}
            </div>
            
          </div>
        </div>
      )}

      <style>{`
        @keyframes modalFadeIn {
          from { opacity: 0; transform: scale(0.95); }
          to { opacity: 1; transform: scale(1); }
        }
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
