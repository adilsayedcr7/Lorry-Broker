import React, { useState, useEffect } from 'react';
import { Search, Navigation, AlertTriangle, Clock, Truck, ShieldAlert, Phone, X } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const MARKER_STATES = {
  SOS: { color: 'var(--semantic-error-text)', ring: 'var(--semantic-error-bg)', label: 'SOS Raised' },
  IDLE: { color: 'var(--semantic-warning-text)', ring: 'var(--semantic-warning-bg)', label: 'Idle' },
  DELAYED: { color: '#8b5cf6', ring: '#ddd6fe', label: 'Delayed (>2hrs)' },
  EN_ROUTE: { color: 'var(--semantic-success-text)', ring: 'var(--semantic-success-bg)', label: 'En-route' },
  AWAITING: { color: 'var(--text-muted)', ring: 'var(--border-medium)', label: 'Awaiting Trip' },
};

const mockVehicles = [
  { id: 'VHC-1002', driver: 'Rajesh Kumar', phone: '+91 98765 43210', company: 'Delhivery Hub', speed: '65 km/h', location: 'NH-66, near Thrissur', status: 'EN_ROUTE', lat: 10.5276, lng: 76.2144 },
  { id: 'VHC-1094', driver: 'Suresh Patel', phone: '+91 87654 32109', company: 'BlueDart Auth', speed: '0 km/h', location: 'Rest Stop, Kochi', status: 'IDLE', lat: 9.9312, lng: 76.2673 },
  { id: 'VHC-8832', driver: 'Amit Singh', phone: '+91 76543 21098', company: 'Karan Freight', speed: '40 km/h', location: 'Stuck in traffic, Trivandrum', status: 'DELAYED', lat: 8.5241, lng: 76.9366 },
  { id: 'VHC-4021', driver: 'Vijay Nair', phone: '+91 65432 10987', company: 'Reliance Retail', speed: '0 km/h', location: 'Unknown Location', status: 'SOS', lat: 11.2588, lng: 75.7804 },
  { id: 'VHC-5509', driver: 'Manoj Tiwari', phone: '+91 54321 09876', company: 'Alpha Transport', speed: '0 km/h', location: 'Warehouse Doc 4, Palakkad', status: 'AWAITING', lat: 10.7867, lng: 76.6548 },
];

const FilterPill = ({ icon: Icon, label, color, active, onClick }) => (
  <button 
    onClick={onClick}
    style={{
      padding: '8px 14px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '6px',
      border: active ? `1px solid ${color}` : '1px solid var(--border-medium)',
      backgroundColor: active ? color + '15' : 'var(--card-bg)',
      color: active ? color : 'var(--text-muted)',
      fontSize: '13px', fontWeight: active ? '600' : '500',
      cursor: 'pointer', transition: 'all 0.2s', whiteSpace: 'nowrap'
    }}
  >
    {Icon && <Icon size={14} color={active ? color : 'var(--text-lighter)'} />}
    {label}
  </button>
);

const TrackpadPanController = () => {
  const map = useMap();
  useEffect(() => {
    const handleWheel = (e) => {
      e.preventDefault();
      if (e.ctrlKey) {
        // Trackpad pinch gesture (macOS translates pinch to wheel event with ctrlKey=true)
        const zoomDelta = e.deltaY > 0 ? -0.1 : 0.1;
        map.setZoom(map.getZoom() + zoomDelta, { animate: false });
      } else {
        // Normal 2-finger trackpad glide translates to panning
        map.panBy([e.deltaX, e.deltaY], { animate: false });
      }
    };
    const container = map.getContainer();
    container.addEventListener('wheel', handleWheel, { passive: false });
    return () => container.removeEventListener('wheel', handleWheel);
  }, [map]);
  return null;
};

const LiveTrackingView = () => {
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [search, setSearch] = useState('');
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [isDark, setIsDark] = useState(
    document.documentElement.classList.contains('dark')
  );

  useEffect(() => {
    // Force global overscroll prevention for MacOS Swipe Gestures
    document.body.style.overscrollBehavior = 'none';
    
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === 'class') {
          setIsDark(document.documentElement.classList.contains('dark'));
        }
      });
    });
    observer.observe(document.documentElement, { attributes: true });
    
    return () => {
      observer.disconnect();
      document.body.style.overscrollBehavior = 'auto';
    };
  }, []);

  const filteredVehicles = React.useMemo(() => mockVehicles.filter(v => 
    (activeFilter === 'ALL' || v.status === activeFilter) &&
    (v.id.includes(search) || v.driver.toLowerCase().includes(search.toLowerCase()) || v.company.toLowerCase().includes(search.toLowerCase()))
  ), [activeFilter, search]);

  const createCustomIcon = (status, isSelected) => {
    const conf = MARKER_STATES[status];
    const outerSize = isSelected ? 24 : 18;
    const shadow = isSelected ? `box-shadow: 0 0 0 8px ${conf.ring}, 0 4px 12px rgba(0,0,0,0.2);` : `box-shadow: 0 0 0 4px ${conf.ring};`;
    
    // We must read CSS variable actual values if possible, or just build the raw strings
    // Leaflet's divIcon allows raw HTML strings. The variables are evaluated globally by the browser!
    const htmlString = `
      <div style="width: ${outerSize}px; height: ${outerSize}px; background-color: ${conf.color}; border-radius: 50%; ${shadow} transition: all 0.2s ease-out; position: relative;">
        <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 6px; height: 6px; background-color: var(--card-bg); border-radius: 50%;"></div>
      </div>
    `;

    return new L.divIcon({
      html: htmlString,
      className: 'custom-leaflet-marker',
      iconSize: [outerSize, outerSize],
      iconAnchor: [outerSize / 2, outerSize / 2]
    });
  };

  const tileUrl = isDark 
    ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
    : "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png";

  return (
    <div style={{ flex: 1, position: 'relative', borderRadius: 'var(--card-radius)', overflow: 'hidden', border: '1px solid var(--border-medium)', backgroundColor: 'var(--border-medium)', display: 'flex', flexDirection: 'column', overscrollBehavior: 'none' }}>
      
      {/* React Leaflet Map */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 0, overscrollBehavior: 'none' }}>
        <MapContainer 
          center={[10.1632, 76.6413]} 
          zoom={7} 
          style={{ width: '100%', height: '100%', backgroundColor: 'var(--bg-color)', overscrollBehavior: 'none', touchAction: 'none' }}
          zoomControl={false}
          attributionControl={false}
          scrollWheelZoom={false}
          zoomSnap={0.1}
        >
          <TrackpadPanController />
          <TileLayer
            key={tileUrl} // Forces re-render on theme change
            url={tileUrl}
            attribution='&copy; <a href="https://carto.com/">CARTO</a>'
          />
          {filteredVehicles.map((v) => (
            <Marker 
              key={v.id} 
              position={[v.lat, v.lng]} 
              icon={createCustomIcon(v.status, selectedVehicle?.id === v.id)}
              eventHandlers={{ click: () => setSelectedVehicle(v) }}
              zIndexOffset={selectedVehicle?.id === v.id ? 1000 : 0}
            />
          ))}
        </MapContainer>
      </div>

      {/* Floating Header Controls */}
      <div style={{ position: 'absolute', top: '24px', left: '24px', right: '24px', zIndex: 20, display: 'flex', gap: '16px', alignItems: 'flex-start', pointerEvents: 'none' }}>
        
        {/* Left Menu / List Panel */}
        <div style={{ 
          width: '360px', backgroundColor: 'var(--card-bg)', borderRadius: '16px', boxShadow: 'var(--shadow-lg)',
          border: '1px solid var(--border-light)', display: 'flex', flexDirection: 'column',
          maxHeight: 'calc(100vh - 100px)', pointerEvents: 'auto', overflow: 'hidden'
        }}>
          {/* Header */}
          <div style={{ padding: '20px', borderBottom: '1px solid var(--border-light)', backgroundColor: 'var(--bg-color)' }}>
            <h2 style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 16px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Navigation size={20} color="var(--primary-blue)" /> Live Tracking
            </h2>
            {/* Search Bar */}
          <div style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            padding: '10px 14px', borderRadius: '8px', backgroundColor: 'var(--bg-color)',
            border: '1px solid var(--border-medium)', marginBottom: '16px'
          }}>
            <Search size={16} color="var(--text-muted)" />
            <input 
              placeholder="Search Company, Driver, Vehicle ID..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              style={{ border: 'none', outline: 'none', fontSize: '13px', width: '100%', backgroundColor: 'transparent', color: 'var(--text-main)' }}
            />
          </div>
            
            {/* Filter Pills */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              <FilterPill label="All" active={activeFilter === 'ALL'} color="var(--primary-blue)" onClick={() => setActiveFilter('ALL')} />
              <FilterPill icon={ShieldAlert} label="SOS" active={activeFilter === 'SOS'} color="var(--semantic-error-text)" onClick={() => setActiveFilter('SOS')} />
              <FilterPill icon={Clock} label="Delayed >2h" active={activeFilter === 'DELAYED'} color="#8b5cf6" onClick={() => setActiveFilter('DELAYED')} />
              <FilterPill icon={AlertTriangle} label="Idle" active={activeFilter === 'IDLE'} color="var(--semantic-warning-text)" onClick={() => setActiveFilter('IDLE')} />
              <FilterPill icon={Truck} label="En Route" active={activeFilter === 'EN_ROUTE'} color="var(--semantic-success-text)" onClick={() => setActiveFilter('EN_ROUTE')} />
            </div>
          </div>

          {/* Vehicle List */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {filteredVehicles.map(v => (
              <div 
                key={v.id}
                onClick={() => setSelectedVehicle(v)}
                style={{
                  padding: '16px', borderRadius: '12px', display: 'flex', alignItems: 'flex-start', gap: '12px',
                  backgroundColor: selectedVehicle?.id === v.id ? 'var(--semantic-info-bg)' : 'var(--card-bg)',
                  border: selectedVehicle?.id === v.id ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)',
                  boxShadow: selectedVehicle?.id === v.id ? '0 4px 12px rgba(62, 99, 221, 0.15)' : 'var(--shadow-sm)',
                  cursor: 'pointer', transition: 'all 0.15s'
                }}
              >
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: MARKER_STATES[v.status].color, marginTop: '5px', flexShrink: 0 }} />
                <div style={{ flex: 1 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                    <span style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-main)' }}>{v.id}</span>
                    <span style={{ fontSize: '11px', fontWeight: '600', color: MARKER_STATES[v.status].color }}>{MARKER_STATES[v.status].label}</span>
                  </div>
                  <p style={{ fontSize: '13px', color: 'var(--text-main)', margin: '0 0 2px 0' }}>{v.company}</p>
                  <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: 0 }}>Driver: {v.driver}</p>
                </div>
              </div>
            ))}
            {filteredVehicles.length === 0 && (
              <div style={{ padding: '24px 12px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '13px' }}>
                No vehicles matched your search filters.
              </div>
            )}
          </div>
        </div>

        <div style={{ flex: 1 }} />

        {/* Drill-Down Panel (Right Slide-out) */}
        {selectedVehicle && (
          <div style={{ 
            width: '320px', backgroundColor: 'var(--card-bg)', borderRadius: '16px', boxShadow: 'var(--shadow-lg)',
            border: '1px solid var(--border-light)', pointerEvents: 'auto', overflow: 'hidden',
            animation: 'slideInRight 0.3s ease-out forwards' // Note: Ensure keyframes are in CSS or standard, mocking gracefully here
          }}>
            <style>{`@keyframes slideInRight { from { transform: translateX(20px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }`}</style>
            
            <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: MARKER_STATES[selectedVehicle.status].color + '10' }}>
              <div>
                <h3 style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>{selectedVehicle.id}</h3>
                <span style={{ fontSize: '12px', fontWeight: '600', color: MARKER_STATES[selectedVehicle.status].color }}>{MARKER_STATES[selectedVehicle.status].label}</span>
              </div>
              <button 
                onClick={() => setSelectedVehicle(null)}
                style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
              >
                <X size={14} color="var(--text-muted)"/>
              </button>
            </div>

            <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '10px', backgroundColor: 'var(--bg-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Truck size={20} color="var(--text-main)" />
                </div>
                <div>
                  <p style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '2px' }}>Assigned Transporter</p>
                  <p style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)', margin: 0 }}>{selectedVehicle.company}</p>
                </div>
              </div>

              <div style={{ width: '100%', height: '1px', backgroundColor: 'var(--border-light)' }} />

              <div>
                <p style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '8px' }}>Driver Info</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'var(--bg-color)', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-light)' }}>
                  <div>
                    <p style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)', margin: '0 0 2px 0' }}>{selectedVehicle.driver}</p>
                    <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: 0, display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Phone size={10} /> {selectedVehicle.phone}
                    </p>
                  </div>
                  <button style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: 'var(--semantic-success-bg)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: 'var(--semantic-success-text)' }}>
                    <Phone size={16} />
                  </button>
                </div>
              </div>

              <div style={{ width: '100%', height: '1px', backgroundColor: 'var(--border-light)' }} />

              <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '16px' }}>
                <div>
                  <p style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '4px' }}>Current Speed</p>
                  <p style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>{selectedVehicle.speed}</p>
                </div>
                <div>
                  <p style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '4px' }}>Location</p>
                  <p style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-main)', margin: 0 }}>{selectedVehicle.location}</p>
                </div>
              </div>

              {selectedVehicle.status === 'SOS' && (
                <button style={{ width: '100%', padding: '12px', borderRadius: '8px', backgroundColor: 'var(--semantic-error-text)', color: 'white', border: 'none', fontSize: '14px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginTop: '10px' }}>
                  <ShieldAlert size={16} /> Acknowledge SOS
                </button>
              )}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default LiveTrackingView;
