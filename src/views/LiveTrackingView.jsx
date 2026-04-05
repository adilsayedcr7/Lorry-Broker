import React, { useState, useEffect, useMemo } from 'react';
import { Search, Navigation, AlertTriangle, Clock, Truck, ShieldAlert, Phone, X, Filter, Map, MapPin, ZoomIn, ZoomOut, RefreshCw, Layers } from 'lucide-react';
import { MapContainer, TileLayer, Marker, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const MARKER_STATES = {
  SOS: { color: 'var(--semantic-error-text)', ring: 'var(--semantic-error-bg)', label: 'SOS Raised' },
  IDLE: { color: 'var(--semantic-warning-text)', ring: 'var(--semantic-warning-bg)', label: 'Idle' },
  DELAYED: { color: '#8b5cf6', ring: '#ddd6fe', label: 'Delayed (>2hrs)' },
  EN_ROUTE: { color: 'var(--semantic-success-text)', ring: 'var(--semantic-success-bg)', label: 'En-route' },
  AWAITING: { color: 'var(--text-muted)', ring: 'var(--border-medium)', label: 'Awaiting Trip' },
};

const MOCK_COMPANIES = ['Reliance Retail', 'Tata Motors', 'ITC Limited', 'Delhivery Hub', 'BlueDart Auth', 'Karan Freight', 'Alpha Transport'];
const MOCK_TRANSPORTERS = ['Ramesh Logistics', 'VRL Travels', 'Safe Transit', 'Patel Transports', 'Karan Logistics', 'Alpha Logistics', 'Delhivery Logistics'];
const MOCK_ROUTES = ['Kochi → Calicut', 'Trivandrum → Palakkad', 'Nagercoil → Kollam', 'Calicut → Kannur', 'Palakkad → Coimbatore', 'Mumbai → Pune'];

const mockVehicles = [
  { 
    id: 'VHC-1002', tripId: 'TRP-0500002', driver: 'Rajesh Kumar', phone: '+91 98765 43210', 
    company: 'Delhivery Hub', transporter: 'Delhivery Logistics', speed: '65 km/h', 
    location: '10.5276°N, 76.2144°E (NH-66, near Thrissur)', status: 'EN_ROUTE', lat: 10.5276, lng: 76.2144,
    route: 'Kochi → Calicut', eta: '3 hrs 15 mins', lastGps: '2 mins ago',
    vehicleMake: 'Tata LPT 1918', idleMin: 0, delayHours: 0, hasSos: false
  },
  { 
    id: 'VHC-1094', tripId: 'TRP-0500010', driver: 'Suresh Patel', phone: '+91 87654 32109', 
    company: 'BlueDart Auth', transporter: 'Patel Transports', speed: '0 km/h', 
    location: '9.9312°N, 76.2673°E (Rest Stop, Kochi)', status: 'IDLE', lat: 9.9312, lng: 76.2673,
    route: 'Trivandrum → Palakkad', eta: '5 hrs 40 mins', lastGps: '25 mins ago',
    vehicleMake: 'Ashok Leyland Ecomet', idleMin: 35, delayHours: 0, hasSos: false
  },
  { 
    id: 'VHC-8832', tripId: 'TRP-0500054', driver: 'Amit Singh', phone: '+91 76543 21098', 
    company: 'Karan Freight', transporter: 'Karan Logistics', speed: '40 km/h', 
    location: '8.5241°N, 76.9366°E (Stuck in traffic, Trivandrum)', status: 'DELAYED', lat: 8.5241, lng: 76.9366,
    route: 'Nagercoil → Kollam', eta: '4 hrs 10 mins', lastGps: '1 min ago',
    vehicleMake: 'Mahindra Blazo', idleMin: 0, delayHours: 3, hasSos: false
  },
  { 
    id: 'VHC-4021', tripId: 'TRP-0500101', driver: 'Vijay Nair', phone: '+91 65432 10987', 
    company: 'Reliance Retail', transporter: 'Safe Transit', speed: '0 km/h', 
    location: '11.2588°N, 75.7804°E (Unknown Location)', status: 'SOS', lat: 11.2588, lng: 75.7804,
    route: 'Calicut → Kannur', eta: 'N/A', lastGps: '15 mins ago',
    vehicleMake: 'Tata Signa', idleMin: 0, delayHours: 1, hasSos: true
  },
  { 
    id: 'VHC-5509', tripId: 'TRP-0500105', driver: 'Manoj Tiwari', phone: '+91 54321 09876', 
    company: 'Alpha Transport', transporter: 'Alpha Logistics', speed: '0 km/h', 
    location: '10.7867°N, 76.6548°E (Warehouse Doc 4, Palakkad)', status: 'AWAITING', lat: 10.7867, lng: 76.6548,
    route: 'Palakkad → Coimbatore', eta: 'Not started', lastGps: '5 mins ago',
    vehicleMake: 'Eicher Pro', idleMin: 60, delayHours: 0, hasSos: false
  },
];

const FilterPill = ({ icon: Icon, label, color, active, onClick }) => (
  <button 
    onClick={onClick}
    style={{
      padding: '8px 12px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '6px',
      border: active ? `1px solid ${color}` : '1px solid var(--border-medium)',
      backgroundColor: active ? color + '15' : 'var(--card-bg)',
      color: active ? color : 'var(--text-muted)',
      fontSize: '12px', fontWeight: active ? '600' : '500',
      cursor: 'pointer', transition: 'all 0.2s', whiteSpace: 'nowrap'
    }}
  >
    {Icon && <Icon size={13} color={active ? color : 'var(--text-lighter)'} />}
    {label}
  </button>
);

const FilterInput = ({ label, value, onChange, placeholder, type = 'text', options = [] }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
    <label style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>{label}</label>
    {type === 'select' ? (
      <select value={value} onChange={e => onChange(e.target.value)} style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', fontSize: '12px', outline: 'none', width: '100%' }}>
        <option value="">Any</option>
        {options.map(o => <option key={o} value={o}>{o}</option>)}
      </select>
    ) : (
      <input type={type} placeholder={placeholder} value={value} onChange={e => onChange(e.target.value)} style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', fontSize: '12px', outline: 'none', width: '100%' }} />
    )}
  </div>
);

const TrackpadPanController = () => {
  const map = useMap();
  useEffect(() => {
    const handleWheel = (e) => {
      e.preventDefault();
      if (e.ctrlKey) {
        const zoomDelta = e.deltaY > 0 ? -0.1 : 0.1;
        map.setZoom(map.getZoom() + zoomDelta, { animate: false });
      } else {
        map.panBy([e.deltaX, e.deltaY], { animate: false });
      }
    };
    const container = map.getContainer();
    container.addEventListener('wheel', handleWheel, { passive: false });
    return () => container.removeEventListener('wheel', handleWheel);
  }, [map]);
  return null;
};

const MapController = ({ mapView, zoomIn, zoomOut }) => {
  const map = useMap();
  useEffect(() => { if (zoomIn) map.setZoom(map.getZoom() + 1); }, [zoomIn, map]);
  useEffect(() => { if (zoomOut) map.setZoom(map.getZoom() - 1); }, [zoomOut, map]);
  return null;
};


const LiveTrackingView = ({ onOpenTrip }) => {
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [search, setSearch] = useState('');
  const [showAdvancedFilters, setShowAdvancedFilters] = useState(false);
  
  // Advanced Filters
  const [companyF, setCompanyF] = useState('');
  const [transporterF, setTransporterF] = useState('');
  const [driverF, setDriverF] = useState('');
  const [vehicleF, setVehicleF] = useState('');
  const [tripF, setTripF] = useState('');
  const [routeF, setRouteF] = useState('');
  const [delayedHoursF, setDelayedHoursF] = useState('');
  const [idleMinF, setIdleMinF] = useState('');
  
  const [selectedVehicle, setSelectedVehicle] = useState(null);
  const [isDark, setIsDark] = useState(document.documentElement.classList.contains('dark'));

  // Map Controls state
  const [mapViewType, setMapViewType] = useState('Road'); // Road vs Satellite
  const [refreshInterval, setRefreshInterval] = useState('30s');
  const [zIn, setZIn] = useState(0);
  const [zOut, setZOut] = useState(0);

  useEffect(() => {
    document.body.style.overscrollBehavior = 'none';
    const observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.attributeName === 'class') setIsDark(document.documentElement.classList.contains('dark'));
      });
    });
    observer.observe(document.documentElement, { attributes: true });
    return () => { observer.disconnect(); document.body.style.overscrollBehavior = 'auto'; };
  }, []);

  const filteredVehicles = useMemo(() => {
    let result = mockVehicles.filter(v => {
      if (activeFilter !== 'ALL' && v.status !== activeFilter) return false;
      if (search && !(v.id.toLowerCase().includes(search.toLowerCase()) || v.driver.toLowerCase().includes(search.toLowerCase()) || v.company.toLowerCase().includes(search.toLowerCase()) || v.tripId.toLowerCase().includes(search.toLowerCase()))) return false;
      if (companyF && v.company !== companyF) return false;
      if (transporterF && v.transporter !== transporterF) return false;
      if (driverF && !v.driver.toLowerCase().includes(driverF.toLowerCase())) return false;
      if (vehicleF && !v.id.toLowerCase().includes(vehicleF.toLowerCase())) return false;
      if (tripF && !v.tripId.toLowerCase().includes(tripF.toLowerCase())) return false;
      if (routeF && v.route !== routeF) return false;
      if (delayedHoursF && v.delayHours < Number(delayedHoursF)) return false;
      if (idleMinF && v.idleMin < Number(idleMinF)) return false;
      return true;
    });
    return result;
  }, [activeFilter, search, companyF, transporterF, driverF, vehicleF, tripF, routeF, delayedHoursF, idleMinF]);

  const resetFilters = () => {
    setActiveFilter('ALL'); setSearch(''); setCompanyF(''); setTransporterF(''); setDriverF(''); setVehicleF(''); setTripF(''); setRouteF(''); setDelayedHoursF(''); setIdleMinF('');
  };

  const createCustomIcon = (status, isSelected) => {
    const conf = MARKER_STATES[status];
    const outerSize = isSelected ? 24 : 18;
    const shadow = isSelected ? `box-shadow: 0 0 0 8px ${conf.ring}, 0 4px 12px rgba(0,0,0,0.2);` : `box-shadow: 0 0 0 4px ${conf.ring};`;
    const htmlString = `
      <div style="width: ${outerSize}px; height: ${outerSize}px; background-color: ${conf.color}; border-radius: 50%; ${shadow} transition: all 0.2s ease-out; position: relative;">
        <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); width: 6px; height: 6px; background-color: var(--card-bg); border-radius: 50%;"></div>
      </div>
    `;
    return new L.divIcon({ html: htmlString, className: 'custom-leaflet-marker', iconSize: [outerSize, outerSize], iconAnchor: [outerSize / 2, outerSize / 2] });
  };

  const activeVehiclesCount = filteredVehicles.length;

  const tileUrl = mapViewType === 'Satellite' 
    ? "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
    : isDark 
      ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
      : "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png";

  return (
    <div style={{ flex: 1, position: 'relative', borderRadius: 'var(--card-radius)', overflow: 'hidden', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', display: 'flex', flexDirection: 'column', overscrollBehavior: 'none' }}>
      
      {/* Map Layer */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 0, overscrollBehavior: 'none' }}>
        <MapContainer center={[10.1632, 76.6413]} zoom={7} style={{ width: '100%', height: '100%', backgroundColor: 'var(--bg-color)', overscrollBehavior: 'none', touchAction: 'none' }} zoomControl={false} attributionControl={false} scrollWheelZoom={false} zoomSnap={0.1}>
          <TrackpadPanController />
          <MapController mapView={mapViewType} zoomIn={zIn} zoomOut={zOut} />
          <TileLayer key={tileUrl} url={tileUrl} />
          {filteredVehicles.map((v) => (
            <Marker key={v.id} position={[v.lat, v.lng]} icon={createCustomIcon(v.status, selectedVehicle?.id === v.id)} eventHandlers={{ click: () => setSelectedVehicle(v) }} zIndexOffset={selectedVehicle?.id === v.id ? 1000 : 0} />
          ))}
        </MapContainer>
      </div>

      {/* Floating Left Panel (Filters & List) */}
      <div style={{ position: 'absolute', top: '16px', left: '16px', bottom: '16px', width: '360px', zIndex: 20, display: 'flex', flexDirection: 'column', pointerEvents: 'none' }}>
        <div style={{ flex: 1, backgroundColor: 'var(--card-bg)', borderRadius: '16px', boxShadow: 'var(--shadow-lg)', border: '1px solid var(--border-light)', display: 'flex', flexDirection: 'column', pointerEvents: 'auto', overflow: 'hidden' }}>
          
          {/* Header & Main Search */}
          <div style={{ padding: '20px 20px 12px 20px', borderBottom: '1px solid var(--border-light)', backgroundColor: 'var(--card-bg)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
              <div>
                <h2 style={{ fontSize: '18px', fontWeight: '800', color: 'var(--text-main)', margin: '0 0 4px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Navigation size={18} color="var(--primary-blue)" /> Live Tracking
                </h2>
                <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: 0 }}>{activeVehiclesCount} active vehicles on map</p>
              </div>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 14px', borderRadius: '8px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', marginBottom: '12px' }}>
              <Search size={16} color="var(--text-muted)" />
              <input placeholder="Search Trip ID, Driver, Vehicle..." value={search} onChange={(e) => setSearch(e.target.value)} style={{ border: 'none', outline: 'none', fontSize: '13px', width: '100%', backgroundColor: 'transparent', color: 'var(--text-main)' }} />
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '4px', scrollbarWidth: 'none' }}>
                <FilterPill label="All" active={activeFilter === 'ALL'} color="var(--primary-blue)" onClick={() => setActiveFilter('ALL')} />
                <FilterPill icon={ShieldAlert} label="SOS" active={activeFilter === 'SOS'} color="var(--semantic-error-text)" onClick={() => setActiveFilter('SOS')} />
                <FilterPill icon={Clock} label="Delayed" active={activeFilter === 'DELAYED'} color="#8b5cf6" onClick={() => setActiveFilter('DELAYED')} />
                <FilterPill icon={Truck} label="En Route" active={activeFilter === 'EN_ROUTE'} color="var(--semantic-success-text)" onClick={() => setActiveFilter('EN_ROUTE')} />
              </div>
              <button onClick={() => setShowAdvancedFilters(!showAdvancedFilters)} style={{ padding: '6px 8px', borderRadius: '6px', border: showAdvancedFilters ? '1px solid var(--primary-blue)' : '1px solid transparent', backgroundColor: showAdvancedFilters ? 'var(--primary-light)' : 'transparent', color: showAdvancedFilters ? 'var(--primary-blue)' : 'var(--text-muted)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Filter size={14} />
              </button>
            </div>
          </div>

          {/* Advanced Filters Expandable Content */}
          {showAdvancedFilters && (
            <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--border-light)', backgroundColor: 'var(--bg-color)', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px 16px', maxHeight: '30vh', overflowY: 'auto' }}>
              <div style={{ gridColumn: '1 / -1', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-main)' }}>Advanced Filters</span>
                <button onClick={resetFilters} style={{ fontSize: '11px', color: 'var(--primary-blue)', fontWeight: '600', cursor: 'pointer', background: 'none', border: 'none' }}>Reset Filters</button>
              </div>
              <FilterInput label="Company" type="select" options={MOCK_COMPANIES} value={companyF} onChange={setCompanyF} />
              <FilterInput label="Transporter" type="select" options={MOCK_TRANSPORTERS} value={transporterF} onChange={setTransporterF} />
              <FilterInput label="Vehicle #" placeholder="E.g. MH12AB..." value={vehicleF} onChange={setVehicleF} />
              <FilterInput label="Trip ID" placeholder="TRP-..." value={tripF} onChange={setTripF} />
              <FilterInput label="Driver Name/Phone" placeholder="Name or number" value={driverF} onChange={setDriverF} />
              <FilterInput label="Route" type="select" options={MOCK_ROUTES} value={routeF} onChange={setRouteF} />
              <FilterInput label="Delayed > (Hrs)" type="number" placeholder="Hours" value={delayedHoursF} onChange={setDelayedHoursF} />
              <FilterInput label="Idle > (Min)" type="number" placeholder="Minutes" value={idleMinF} onChange={setIdleMinF} />
            </div>
          )}

          {/* View List */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {filteredVehicles.map(v => (
              <div key={v.id} onClick={() => setSelectedVehicle(v)} style={{ padding: '14px', borderRadius: '12px', display: 'flex', alignItems: 'flex-start', gap: '12px', backgroundColor: selectedVehicle?.id === v.id ? 'var(--semantic-info-bg)' : 'var(--card-bg)', border: selectedVehicle?.id === v.id ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)', boxShadow: selectedVehicle?.id === v.id ? '0 4px 12px rgba(62, 99, 221, 0.15)' : 'none', cursor: 'pointer', transition: 'all 0.15s' }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: MARKER_STATES[v.status].color, marginTop: '5px', flexShrink: 0 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                    <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--primary-blue)', margin: 0, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{v.tripId}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      {v.hasSos && <ShieldAlert size={12} color="var(--semantic-error-text)" />}
                      <span style={{ fontSize: '10px', fontWeight: '600', color: MARKER_STATES[v.status].color, padding: '2px 6px', borderRadius: '10px', backgroundColor: MARKER_STATES[v.status].ring }}>{MARKER_STATES[v.status].label}</span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px' }}>
                    <p style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-main)', margin: '0 0 2px 0', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{v.driver}</p>
                    <span style={{ fontSize: '11px', color: 'var(--text-lighter)', whiteSpace: 'nowrap' }}>{v.id}</span>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: '6px' }}>
                    <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: 0, display: 'flex', alignItems: 'center', gap: '4px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                      <MapPin size={11} /> {v.route}
                    </p>
                    <span style={{ fontSize: '10px', color: 'var(--text-lighter)', whiteSpace: 'nowrap' }}>{v.lastGps} GPS</span>
                  </div>
                </div>
              </div>
            ))}
            {filteredVehicles.length === 0 && (
              <div style={{ padding: '40px 20px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '13px' }}>
                <Navigation size={32} color="var(--border-medium)" style={{ margin: '0 auto 12px auto' }} />
                No trips matching current filters.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Floating Map Controls (Top Right) */}
      <div style={{ position: 'absolute', top: '16px', right: '16px', zIndex: 20, display: 'flex', gap: '12px', pointerEvents: 'none' }}>
        <div style={{ display: 'flex', gap: '6px', pointerEvents: 'auto' }}>
          <select value={refreshInterval} onChange={e => setRefreshInterval(e.target.value)} style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', fontSize: '12px', fontWeight: '600', cursor: 'pointer', outline: 'none', boxShadow: 'var(--shadow-md)' }}>
            <option value="30s">30s Refresh</option>
            <option value="1m">1m Refresh</option>
            <option value="5m">5m Refresh</option>
          </select>
          <button onClick={() => setMapViewType(mapViewType === 'Road' ? 'Satellite' : 'Road')} style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', fontSize: '12px', fontWeight: '600', cursor: 'pointer', boxShadow: 'var(--shadow-md)', display: 'flex', alignItems: 'center', gap: '6px' }}>
            <Layers size={14} /> {mapViewType}
          </button>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', pointerEvents: 'auto' }}>
          <button onClick={() => setZIn(z => z + 1)} style={{ width: '36px', height: '36px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', cursor: 'pointer', boxShadow: 'var(--shadow-md)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ZoomIn size={16} />
          </button>
          <button onClick={() => setZOut(z => z + 1)} style={{ width: '36px', height: '36px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', cursor: 'pointer', boxShadow: 'var(--shadow-md)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ZoomOut size={16} />
          </button>
        </div>
      </div>

      {/* Floating Detailed Trip Panel (Right Slide-out on marker click) */}
      {selectedVehicle && (
        <div style={{ position: 'absolute', top: '105px', right: '16px', bottom: '16px', zIndex: 1000, width: '380px', backgroundColor: 'var(--card-bg)', borderRadius: '16px', boxShadow: 'var(--shadow-xl)', border: '1px solid var(--border-medium)', pointerEvents: 'auto', overflowY: 'auto', display: 'flex', flexDirection: 'column', animation: 'slideInRight 0.3s ease-out forwards' }}>
          <style>{`@keyframes slideInRight { from { transform: translateX(30px); opacity: 0; } to { transform: translateX(0); opacity: 1; } }`}</style>
          
          {selectedVehicle.status === 'SOS' && (
            <div style={{ backgroundColor: '#DC2626', padding: '12px 20px', display: 'flex', alignItems: 'center', gap: '10px', color: 'white', flexShrink: 0 }}>
              <ShieldAlert size={20} />
              <div>
                <div style={{ fontSize: '14px', fontWeight: '700' }}>SOS Raised</div>
                <div style={{ fontSize: '12px', opacity: 0.9 }}>Immediate attention required</div>
              </div>
            </div>
          )}

          <div style={{ padding: '20px', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', backgroundColor: MARKER_STATES[selectedVehicle.status].color + '0A' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <h3 onClick={() => onOpenTrip && onOpenTrip({ id: selectedVehicle.tripId })} style={{ fontSize: '18px', fontWeight: '800', color: 'var(--primary-blue)', margin: 0, cursor: 'pointer' }}>{selectedVehicle.tripId}</h3>
                <span style={{ fontSize: '11px', fontWeight: '700', color: MARKER_STATES[selectedVehicle.status].color, padding: '2px 8px', borderRadius: '12px', border: `1px solid ${MARKER_STATES[selectedVehicle.status].color}40`, backgroundColor: 'var(--card-bg)' }}>{MARKER_STATES[selectedVehicle.status].label}</span>
              </div>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0, display: 'flex', alignItems: 'center', gap: '6px' }}><MapPin size={12} color="var(--text-lighter)" /> {selectedVehicle.route}</p>
            </div>
            <button onClick={() => setSelectedVehicle(null)} style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', flexShrink: 0 }}>
              <X size={14} color="var(--text-muted)"/>
            </button>
          </div>

          <div style={{ padding: '24px 20px', display: 'flex', flexDirection: 'column', gap: '20px', flex: 1 }}>
            
            {/* GPS Core Stats */}
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,1fr)', gap: '12px' }}>
              <div style={{ backgroundColor: 'var(--bg-color)', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-light)' }}>
                <div style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '4px' }}>Current Speed</div>
                <div style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text-main)' }}>{selectedVehicle.speed}</div>
              </div>
              <div style={{ backgroundColor: 'var(--semantic-info-bg)', padding: '12px', borderRadius: '10px', border: '1px solid var(--border-light)' }}>
                <div style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '4px' }}>ETA to Dest</div>
                <div style={{ fontSize: '16px', fontWeight: '700', color: 'var(--primary-blue)' }}>{selectedVehicle.eta}</div>
              </div>
            </div>

            {/* GPS Meta */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                <span style={{ color: 'var(--text-muted)' }}>Location</span>
                <span style={{ fontWeight: '500', color: 'var(--text-main)', textAlign: 'right', maxWidth: '60%' }}>{selectedVehicle.location}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                <span style={{ color: 'var(--text-muted)' }}>Last GPS Update</span>
                <span style={{ fontWeight: '500', color: selectedVehicle.status === 'IDLE' ? '#EA580C' : 'var(--semantic-success-text)' }}>{selectedVehicle.lastGps}</span>
              </div>
            </div>

            <div style={{ width: '100%', height: '1px', backgroundColor: 'var(--border-light)' }} />

            {/* Driver & Vehicle */}
            <div>
              <div style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-main)', textTransform: 'uppercase', marginBottom: '12px', letterSpacing: '0.5px' }}>Driver & Vehicle</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div>
                    <div style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)', marginBottom: '2px' }}>{selectedVehicle.driver}</div>
                    <div style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}><Phone size={11} /> {selectedVehicle.phone}</div>
                  </div>
                  <button style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid var(--primary-blue)', backgroundColor: 'var(--primary-light)', color: 'var(--primary-blue)', fontSize: '12px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Phone size={12} /> Contact
                  </button>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', marginTop: '4px' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Vehicle</span>
                  <div style={{ textAlign: 'right' }}>
                    <span style={{ fontWeight: '600', color: 'var(--text-main)', display: 'block' }}>{selectedVehicle.id}</span>
                    <span style={{ fontSize: '11px', color: 'var(--text-lighter)' }}>{selectedVehicle.vehicleMake}</span>
                  </div>
                </div>
              </div>
            </div>

            <div style={{ width: '100%', height: '1px', backgroundColor: 'var(--border-light)' }} />

            {/* Stakeholders */}
            <div>
              <div style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-main)', textTransform: 'uppercase', marginBottom: '12px', letterSpacing: '0.5px' }}>Stakeholders</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Company (Shipper)</span>
                  <span style={{ fontWeight: '500', color: 'var(--text-main)', textAlign: 'right' }}>{selectedVehicle.company}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Transporter</span>
                  <span style={{ fontWeight: '500', color: 'var(--text-main)', textAlign: 'right' }}>{selectedVehicle.transporter}</span>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div style={{ marginTop: 'auto', paddingTop: '20px', display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <button onClick={() => onOpenTrip && onOpenTrip({ id: selectedVehicle.tripId })} style={{ width: '100%', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', fontSize: '13px', fontWeight: '600', cursor: 'pointer', transition: 'background 0.2s' }}>
                Open Full Trip Detail
              </button>
              {selectedVehicle.status === 'SOS' && (
                <button style={{ width: '100%', padding: '12px', borderRadius: '8px', backgroundColor: '#DC2626', color: 'white', border: 'none', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>
                  Resolve Active SOS
                </button>
              )}
            </div>

          </div>
        </div>
      )}
    </div>
  );
};

export default LiveTrackingView;
