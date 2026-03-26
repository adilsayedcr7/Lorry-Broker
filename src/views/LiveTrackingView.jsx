import React, { useState } from 'react';
import { Search, Map as MapIcon, Navigation, AlertTriangle, Clock, Truck, ShieldAlert, Phone, X, Filter } from 'lucide-react';
import mockMapBg from '../assets/mock_map.png';

const MARKER_STATES = {
  SOS: { color: '#ef4444', ring: '#fecaca', label: 'SOS Raised' },
  IDLE: { color: '#f59e0b', ring: '#fde68a', label: 'Idle' },
  DELAYED: { color: '#8b5cf6', ring: '#ddd6fe', label: 'Delayed (>2hrs)' },
  EN_ROUTE: { color: '#10b981', ring: '#a7f3d0', label: 'En-route' },
  AWAITING: { color: '#64748b', ring: '#e2e8f0', label: 'Awaiting Trip' },
};

const mockVehicles = [
  { id: 'VHC-1002', driver: 'Rajesh Kumar', phone: '+91 98765 43210', company: 'Delhivery Hub', speed: '65 km/h', location: 'NH-44, near Nagpur', status: 'EN_ROUTE', lat: 45, lng: 55 },
  { id: 'VHC-1094', driver: 'Suresh Patel', phone: '+91 87654 32109', company: 'BlueDart Auth', speed: '0 km/h', location: 'Rest Stop, Pune Hwy', status: 'IDLE', lat: 30, lng: 40 },
  { id: 'VHC-8832', driver: 'Amit Singh', phone: '+91 76543 21098', company: 'Karan Freight', speed: '40 km/h', location: 'Stuck in traffic, Mumbai', status: 'DELAYED', lat: 60, lng: 30 },
  { id: 'VHC-4021', driver: 'Vijay Nair', phone: '+91 65432 10987', company: 'Reliance Retail', speed: '0 km/h', location: 'Unknown Location', status: 'SOS', lat: 70, lng: 60 },
  { id: 'VHC-5509', driver: 'Manoj Tiwari', phone: '+91 54321 09876', company: 'Alpha Transport', speed: '0 km/h', location: 'Warehoues Doc 4, Delhi', status: 'AWAITING', lat: 20, lng: 70 },
];

const FilterPill = ({ icon: Icon, label, color, active, onClick }) => (
  <button 
    onClick={onClick}
    style={{
      padding: '8px 14px', borderRadius: '20px', display: 'flex', alignItems: 'center', gap: '6px',
      border: active ? `1px solid ${color}` : '1px solid var(--border-medium)',
      backgroundColor: active ? color + '15' : 'white',
      color: active ? color : 'var(--text-muted)',
      fontSize: '13px', fontWeight: active ? '600' : '500',
      cursor: 'pointer', transition: 'all 0.2s', whiteSpace: 'nowrap'
    }}
  >
    {Icon && <Icon size={14} color={active ? color : 'var(--text-lighter)'} />}
    {label}
  </button>
);

const LiveTrackingView = () => {
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [search, setSearch] = useState('');
  const [selectedVehicle, setSelectedVehicle] = useState(null);

  const filteredVehicles = mockVehicles.filter(v => 
    (activeFilter === 'ALL' || v.status === activeFilter) &&
    (v.id.includes(search) || v.driver.toLowerCase().includes(search.toLowerCase()) || v.company.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div style={{ flex: 1, position: 'relative', borderRadius: 'var(--card-radius)', overflow: 'hidden', border: '1px solid var(--border-medium)', backgroundColor: '#e2e8f0', display: 'flex', flexDirection: 'column' }}>
      
      {/* Mock Map Background Canvas */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, zIndex: 0,
        backgroundImage: `url(${mockMapBg})`,
        backgroundSize: 'cover', backgroundPosition: 'center', backgroundColor: '#f1f5f9'
      }}>
        {/* Map Markers */}
        {filteredVehicles.map((v) => {
          const stateConf = MARKER_STATES[v.status];
          const isSelected = selectedVehicle?.id === v.id;
          return (
            <div 
              key={v.id} 
              onClick={() => setSelectedVehicle(v)}
              style={{
                position: 'absolute', top: `${v.lat}%`, left: `${v.lng}%`,
                transform: 'translate(-50%, -50%)', cursor: 'pointer', zIndex: isSelected ? 30 : 10,
                display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px'
              }}
            >
              <div style={{
                position: 'relative', width: isSelected ? '24px' : '18px', height: isSelected ? '24px' : '18px',
                backgroundColor: stateConf.color, borderRadius: '50%',
                boxShadow: isSelected ? `0 0 0 8px ${stateConf.ring}, 0 4px 12px rgba(0,0,0,0.2)` : `0 0 0 4px ${stateConf.ring}`,
                transition: 'all 0.2s ease-out'
              }}>
                <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', width: '6px', height: '6px', backgroundColor: 'white', borderRadius: '50%' }} />
              </div>
              {isSelected && (
                <div style={{ padding: '4px 8px', backgroundColor: 'white', borderRadius: '6px', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-light)', fontSize: '12px', fontWeight: '600', whiteSpace: 'nowrap' }}>
                  {v.id}
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Floating Header Controls */}
      <div style={{ position: 'absolute', top: '24px', left: '24px', right: '24px', zIndex: 20, display: 'flex', gap: '16px', alignItems: 'flex-start', pointerEvents: 'none' }}>
        
        {/* Left Menu / List Panel */}
        <div style={{ 
          width: '360px', backgroundColor: 'white', borderRadius: '16px', boxShadow: 'var(--shadow-lg)',
          border: '1px solid var(--border-light)', display: 'flex', flexDirection: 'column',
          maxHeight: 'calc(100vh - 100px)', pointerEvents: 'auto', overflow: 'hidden'
        }}>
          {/* Header */}
          <div style={{ padding: '20px', borderBottom: '1px solid var(--border-light)', backgroundColor: '#fafbfe' }}>
            <h2 style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 16px 0', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Navigation size={20} color="var(--primary-blue)" /> Live Tracking
            </h2>
            <div style={{ position: 'relative', width: '100%', marginBottom: '16px' }}>
              <Search size={16} color="var(--text-lighter)" style={{ position: 'absolute', left: '12px', top: '10px' }} />
              <input 
                type="text" placeholder="Search Company, Driver, Vehicle ID..." 
                value={search} onChange={(e) => setSearch(e.target.value)}
                style={{ width: '100%', padding: '10px 12px 10px 36px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '13px', outline: 'none' }}
              />
            </div>
            
            {/* Filter Pills */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              <FilterPill label="All" active={activeFilter === 'ALL'} color="var(--primary-blue)" onClick={() => setActiveFilter('ALL')} />
              <FilterPill icon={ShieldAlert} label="SOS" active={activeFilter === 'SOS'} color="#ef4444" onClick={() => setActiveFilter('SOS')} />
              <FilterPill icon={Clock} label="Delayed >2h" active={activeFilter === 'DELAYED'} color="#8b5cf6" onClick={() => setActiveFilter('DELAYED')} />
              <FilterPill icon={AlertTriangle} label="Idle" active={activeFilter === 'IDLE'} color="#f59e0b" onClick={() => setActiveFilter('IDLE')} />
              <FilterPill icon={Truck} label="En Route" active={activeFilter === 'EN_ROUTE'} color="#10b981" onClick={() => setActiveFilter('EN_ROUTE')} />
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
                  backgroundColor: selectedVehicle?.id === v.id ? '#f0f4ff' : 'white',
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
            width: '320px', backgroundColor: 'white', borderRadius: '16px', boxShadow: 'var(--shadow-lg)',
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
                style={{ width: '28px', height: '28px', borderRadius: '50%', backgroundColor: 'white', border: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
              >
                <X size={14} color="var(--text-muted)"/>
              </button>
            </div>

            <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '12px' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '10px', backgroundColor: '#f1f5f9', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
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
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#f8fafc', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-light)' }}>
                  <div>
                    <p style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)', margin: '0 0 2px 0' }}>{selectedVehicle.driver}</p>
                    <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: 0, display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Phone size={10} /> {selectedVehicle.phone}
                    </p>
                  </div>
                  <button style={{ width: '36px', height: '36px', borderRadius: '50%', backgroundColor: '#dcfce7', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#16a34a' }}>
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
                <button style={{ width: '100%', padding: '12px', borderRadius: '8px', backgroundColor: '#ef4444', color: 'white', border: 'none', fontSize: '14px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', marginTop: '10px' }}>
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
