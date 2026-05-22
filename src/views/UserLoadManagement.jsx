import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Package, Navigation, Filter, Plus, Edit3, Copy, Trash2, CheckCircle2, MapPin, Clock, Truck, Users } from 'lucide-react';
import AssignDriverModal from '../components/AssignDriverModal';
import LoadDetailsModal from '../components/LoadDetailsModal';
import LoadRequestsModal, { getRequestCount } from '../components/LoadRequestsModal';
import { MapContainer, TileLayer, Marker, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix for default marker icon in leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const createPinIcon = (color, label) => {
  return new L.divIcon({
    html: `<div style="width: 28px; height: 28px; background-color: ${color}; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 4px 8px rgba(0,0,0,0.3); border: 2px solid white; color: white; font-size: 12px; font-weight: bold;">
             ${label}
           </div>`,
    className: 'custom-pin',
    iconSize: [28, 28],
    iconAnchor: [14, 14],
  });
};

const FROM_ICON = createPinIcon('#3B82F6', 'P');
const TO_ICON = createPinIcon('#10B981', 'D');

// Load data — populated from backend. Empty for fresh accounts.
const INITIAL_LOADS = [
  { 
    id: 'L-1001', 
    origin: 'Kochi', 
    destination: 'Trivandrum', 
    price: 12500, 
    containerType: 'Flatbed', 
    containerSize: '20', 
    weight: '4', 
    status: 'Active',
    isMine: true,
    originCoord: [10.0159, 76.2299],
    destCoord: [8.5241, 76.9366]
  },
  { 
    id: 'L-1002', 
    origin: 'Kozhikode', 
    destination: 'Thrissur', 
    price: 18000, 
    containerType: 'Container', 
    containerSize: '20', 
    weight: '5', 
    status: 'Active',
    isMine: false,
    originCoord: [11.2588, 75.7804],
    destCoord: [10.5276, 76.2144]
  },
  { 
    id: 'L-1003', 
    origin: 'Palakkad', 
    destination: 'Ernakulam', 
    price: 9500, 
    containerType: 'Refrigerated', 
    containerSize: '14', 
    weight: '3', 
    status: 'Active',
    isMine: true,
    originCoord: [10.7867, 76.6548],
    destCoord: [9.9816, 76.2999]
  },
  { 
    id: 'L-1004', 
    origin: 'Kollam', 
    destination: 'Kottayam', 
    price: 15200, 
    containerType: 'Flatbed', 
    containerSize: '20', 
    weight: '4.5', 
    status: 'Active',
    isMine: false,
    originCoord: [8.8932, 76.6141],
    destCoord: [9.5916, 76.5222]
  }
];

// MapBoundsUpdater to adjust view based on active load or all loads
const MapBoundsUpdater = ({ activeLoad, loads }) => {
  const map = useMap();
  useEffect(() => {
    if (activeLoad && activeLoad.originCoord && activeLoad.destCoord) {
      const bounds = L.latLngBounds([activeLoad.originCoord, activeLoad.destCoord]);
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 10 });
    } else if (loads.length > 0) {
      const coords = loads.map(l => l.originCoord).filter(Boolean);
      if (coords.length > 0) {
        const bounds = L.latLngBounds(coords);
        map.fitBounds(bounds, { padding: [50, 50], maxZoom: 8 });
      } else {
        map.setView([10.5, 76.5], 7);
      }
    } else {
      map.setView([10.5, 76.5], 7);
    }
  }, [activeLoad, loads, map]);
  return null;
};

// Define transporter capability for mock filtering
const TRANSPORTER_CAPABILITY = {
  maxWeightTons: 5 // Transporter can only see loads <= 5 tons
};

const UserLoadManagement = ({ userRole }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const isCompany = userRole === 'company';
  
  // States
  const [activeTab, setActiveTab] = useState(isCompany ? 'Active' : 'Available');
  const [loads, setLoads] = useState(INITIAL_LOADS);
  const [requestedLoadIds, setRequestedLoadIds] = useState(() => {
    const saved = localStorage.getItem('lorry_trips');
    if (saved) {
      const trips = JSON.parse(saved);
      return trips.map(t => t.id);
    }
    return [];
  });
  const [notification, setNotification] = useState(null);
  
  // Modal states
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [loadToAssign, setLoadToAssign] = useState(null);
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [selectedLoad, setSelectedLoad] = useState(null);
  
  // Requests drawer state
  const [isRequestsDrawerOpen, setIsRequestsDrawerOpen] = useState(false);
  const [requestsDrawerLoad, setRequestsDrawerLoad] = useState(null);
  
  // Map interaction state
  const [activeMapLoadId, setActiveMapLoadId] = useState(null);

  // Theme Detection for Map
  const [isDark, setIsDark] = useState(document.documentElement.classList.contains('dark'));
  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'));
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  // Handle incoming new/edited loads from UserPostLoadView
  useEffect(() => {
    if (location.state?.newLoad) {
      handleSaveLoad(location.state.newLoad);
      // Clear state to prevent re-adding on refresh
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [location.state]);

  // Filter loads based on role and tab
  const getFilteredLoads = () => {
    if (isCompany) {
      return loads.filter(l => l.status === activeTab);
    } else {
      if (activeTab === 'Available') {
        // Transporters can see all active loads within their capability.
        // Their own loads are included and will be highlighted in the UI.
        return loads.filter(l => l.status === 'Active' && parseInt(l.weight) <= TRANSPORTER_CAPABILITY.maxWeightTons);
      }
      if (['Active', 'Draft', 'Cancelled'].includes(activeTab)) {
        return loads.filter(l => l.status === activeTab && l.isMine);
      }
      return loads.filter(l => l.status === activeTab);
    }
  };

  const filteredLoads = getFilteredLoads();
  const activeMapLoad = activeMapLoadId ? filteredLoads.find(l => l.id === activeMapLoadId) : null;

  // --- Actions ---
  const handleSaveLoad = (loadData) => {
    const finalData = { ...loadData, isMine: true };
    const existingIdx = loads.findIndex(l => l.id === finalData.id);
    if (existingIdx >= 0) {
      const newLoads = [...loads];
      newLoads[existingIdx] = finalData;
      setLoads(newLoads);
    } else {
      setLoads([finalData, ...loads]);
    }
  };

  const handleDuplicateLoad = (load, e) => {
    if (e) e.stopPropagation();
    const duplicateData = { ...load, id: '' }; // ID will be generated in PostLoadView
    navigate('/user/post-load', { state: { loadData: duplicateData } });
  };

  const handleCancelLoad = (id, e) => {
    if (e) e.stopPropagation();
    setLoads(loads.map(l => l.id === id ? { ...l, status: 'Cancelled' } : l));
  };

  // --- Transporter Actions ---
  const handleViewDetails = (load, e) => {
    if (e) e.stopPropagation();
    setSelectedLoad(load);
    setIsDetailsOpen(true);
  };

  const handleAcceptLoad = (load) => {
    const savedTrips = localStorage.getItem('lorry_trips');
    let trips = savedTrips ? JSON.parse(savedTrips) : [
      { id: 'TRP-9021', route: 'Mumbai → Delhi', status: 'Active', date: 'Oct 12, 2025', price: 45000, transporter: 'Express Logistics', driverId: 'DRV-001', driverName: 'Suresh Kumar', vehicleId: 'KA-01-AB-1234' },
      { id: 'TRP-8842', route: 'Bangalore → Chennai', status: 'Completed', date: 'Sep 28, 2025', price: 18000, transporter: 'Southern Freight', driverId: 'DRV-002', driverName: 'Ramesh Patel', vehicleId: 'MH-12-CD-5678' },
      { id: 'TRP-8710', route: 'Pune → Kochi', status: 'Cancelled', date: 'Sep 15, 2025', price: 32000, transporter: 'National Carriers', driverId: null, vehicleId: null },
      { id: 'TRP-5021', route: 'Kochi → Trivandrum', status: 'Accepted', date: 'Oct 20, 2025', price: 12500, transporter: 'Reliance Ind.', driverId: null, vehicleId: null }
    ];

    if (!trips.some(t => t.id === load.id)) {
      trips.push({
        id: load.id,
        route: `${load.origin} → ${load.destination}`,
        status: 'Requested',
        date: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }),
        price: load.price,
        transporter: 'Reliance Ind.',
        driverId: null,
        vehicleId: null
      });
      localStorage.setItem('lorry_trips', JSON.stringify(trips));
      setRequestedLoadIds(prev => [...prev, load.id]);
    }

    setNotification({
      title: 'Request Submitted!',
      message: `Your request for ${load.origin} → ${load.destination} has been sent. Track status in My Trips.`
    });

    setTimeout(() => {
      setNotification(null);
    }, 5000);
  };

  const handleAssignDriver = (loadId, driverId, vehicleId) => {
    setLoads(loads.map(l => l.id === loadId ? { ...l, status: 'Assigned', driverId, vehicleId } : l));
    setActiveTab('Assigned');
  };

  // --- Requests Drawer ---
  const handleViewRequests = (load, e) => {
    if (e) e.stopPropagation();
    setRequestsDrawerLoad(load);
    setIsRequestsDrawerOpen(true);
  };

  const handleAcceptDriverFromDrawer = (loadId, driverName, vehicleType) => {
    setLoads(loads.map(l => l.id === loadId ? { ...l, status: 'Assigned', driverId: driverName, vehicleId: vehicleType } : l));
    
    // Update trip status in localStorage to 'Accepted' so transporter can assign a driver
    const savedTrips = localStorage.getItem('lorry_trips');
    if (savedTrips) {
      const trips = JSON.parse(savedTrips);
      const updated = trips.map(t => {
        if (t.id === loadId && t.status === 'Requested') {
          return {
            ...t,
            status: 'Accepted'
          };
        }
        return t;
      });
      localStorage.setItem('lorry_trips', JSON.stringify(updated));
    }
  };
  
  const handleCardClick = (loadId) => {
    setActiveMapLoadId(prev => prev === loadId ? null : loadId);
  };

  // UI Helpers
  const Badge = ({ text, type }) => {
    let bg = 'var(--icon-bg)', color = 'var(--text-muted)';
    if (type === 'success' || text === 'Active' || text === 'Completed') { bg = 'var(--icon-bg-success)'; color = 'var(--semantic-success-text)'; }
    if (type === 'warning' || text === 'Draft' || text === 'Assigned') { bg = 'var(--icon-bg-warning)'; color = 'var(--semantic-warning-text)'; }
    if (type === 'error' || text === 'Cancelled') { bg = 'var(--icon-bg-error)'; color = 'var(--semantic-error-text)'; }
    if (type === 'info' || text === 'quick') { bg = 'var(--icon-bg-primary)'; color = 'var(--primary-blue)'; }
    
    return <span style={{ fontSize: '11px', fontWeight: '700', padding: '3px 10px', borderRadius: '20px', backgroundColor: bg, color: color }}>{text === 'best_price' ? 'Best Price' : text === 'quick' ? 'Quick dispatch' : text}</span>;
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-color)', borderRadius: 'var(--card-radius)' }}>
      
      {/* Header */}
      <div style={{ padding: '24px 32px', backgroundColor: 'var(--card-bg)', borderBottom: '1px solid var(--border-light)', borderTopLeftRadius: 'var(--card-radius)', borderTopRightRadius: 'var(--card-radius)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div>
          <h1 style={{ fontSize: '24px', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 8px 0' }}>
            {isCompany ? 'My Posted Loads' : 'Load Marketplace & Postings'}
          </h1>
          <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: 0 }}>
            {isCompany ? 'Manage your load postings, drafts, and tracking.' : 'Find available loads or post your own requirements.'}
          </p>
        </div>
        
        <button onClick={() => navigate('/user/post-load')} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 20px', backgroundColor: 'var(--primary-blue)', color: 'white', borderRadius: '10px', border: 'none', fontSize: '14px', fontWeight: '600', cursor: 'pointer', transition: 'transform 0.2s', boxShadow: '0 4px 12px rgba(62,99,221,0.2)' }} onMouseOver={e=>e.currentTarget.style.transform='translateY(-1px)'} onMouseOut={e=>e.currentTarget.style.transform='none'}>
          <Plus size={18} /> Post New Load
        </button>
      </div>

      {/* Filters */}
      <div style={{ padding: '16px 32px', backgroundColor: 'var(--card-bg)', borderBottom: '1px solid var(--border-medium)', display: 'flex', justifyContent: 'flex-end', alignItems: 'center' }}>
        
        {!isCompany && activeTab === 'Available' && (
          <div style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '6px', backgroundColor: 'var(--bg-color)', padding: '6px 12px', borderRadius: '20px' }}>
            <Filter size={14} color="var(--primary-blue)" /> Filtering loads up to {TRANSPORTER_CAPABILITY.maxWeightTons} Tons
          </div>
        )}
      </div>

      {/* Layout split wrapper */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>
        
        {/* Load List Side */}
        <div style={{ flex: 1, padding: '32px', overflowY: 'auto', borderRight: !isCompany && activeTab === 'Available' ? '1px solid var(--border-medium)' : 'none' }}>
        {filteredLoads.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-lighter)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
            <Package size={48} opacity={0.5} />
            <div style={{ fontSize: '16px', fontWeight: '500' }}>No loads found in {activeTab}.</div>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '24px' }}>
            {filteredLoads.map(load => {
              const isOwnPost = !isCompany && activeTab === 'Available' && load.isMine;
              const isActiveMapLoad = activeMapLoadId === load.id;
              
              return (
              <div 
                key={load.id} 
                onClick={() => handleCardClick(load.id)}
                style={{ 
                  backgroundColor: isOwnPost 
                    ? (isDark ? 'rgba(62, 99, 221, 0.08)' : 'var(--primary-light)') 
                    : 'var(--card-bg)', 
                  borderRadius: '16px', 
                  border: isActiveMapLoad 
                    ? '2px solid var(--primary-blue)' 
                    : (isOwnPost 
                        ? (isDark ? '1px solid rgba(62, 99, 221, 0.4)' : '2px solid var(--primary-blue)') 
                        : '1px solid var(--border-medium)'), 
                  padding: '24px', 
                  boxShadow: isActiveMapLoad 
                    ? '0 0 0 4px rgba(59, 130, 246, 0.1)' 
                    : 'var(--shadow-sm)', 
                  cursor: 'pointer', 
                  transition: 'box-shadow 0.2s, transform 0.2s',
                  display: 'flex',
                  flexDirection: 'column',
                  height: '100%',
                  boxSizing: 'border-box'
                }} 
                onMouseOver={e=>{if(!isActiveMapLoad) {e.currentTarget.style.boxShadow='var(--shadow-md)'; e.currentTarget.style.transform='translateY(-2px)';}}} 
                onMouseOut={e=>{if(!isActiveMapLoad) {e.currentTarget.style.boxShadow='var(--shadow-sm)'; e.currentTarget.style.transform='none';}}}
              >
                
                {isOwnPost ? (
                  <div style={{ fontSize: '11px', fontWeight: '800', color: 'var(--primary-blue)', textTransform: 'uppercase', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <CheckCircle2 size={14} /> Your Posting
                  </div>
                ) : requestedLoadIds.includes(load.id) ? (
                  <div style={{ fontSize: '11px', fontWeight: '800', color: 'var(--semantic-warning-text)', textTransform: 'uppercase', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Clock size={14} /> Request Pending Approval
                  </div>
                ) : null}
                
                {/* Redesigned Card Content */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flex: 1, minWidth: 0, marginRight: '16px' }}>
                    <div style={{ width: '28px', height: '28px', flexShrink: 0, borderRadius: '50%', backgroundColor: 'var(--icon-bg-primary)', color: 'var(--primary-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '13px', fontWeight: '700', border: '1px solid var(--border-light)' }}>
                      {load.origin.charAt(0)}
                    </div>
                    <div style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '8px', flex: 1, minWidth: 0 }}>
                      <span title={load.origin} style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{load.origin}</span> 
                      <span style={{ color: 'var(--text-lighter)', flexShrink: 0 }}>→</span> 
                      <span title={load.destination} style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{load.destination}</span>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <div style={{ fontSize: '20px', fontWeight: '800', color: 'var(--text-main)' }}>
                      ₹{load.price.toLocaleString('en-IN')}
                    </div>
                    <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Fixed fare</div>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '8px', marginBottom: '16px', flexWrap: 'wrap' }}>
                  <span style={{ 
                    fontSize: '12px', 
                    fontWeight: '700', 
                    padding: '4px 10px', 
                    borderRadius: '20px', 
                    backgroundColor: isDark ? 'rgba(62, 99, 221, 0.15)' : 'var(--primary-light)', 
                    color: isDark ? '#93c5fd' : 'var(--primary-blue)' 
                  }}>
                    {load.containerType} · 2 hrs left
                  </span>
                  <span style={{ fontSize: '12px', fontWeight: '600', padding: '4px 10px', borderRadius: '20px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-light)', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <MapPin size={12} /> 148 km
                  </span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', fontSize: '13px', color: 'var(--text-muted)', marginBottom: '24px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Truck size={14} /> {load.containerSize}ft · {load.weight}T</div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Clock size={14} /> ~3 hrs</div>
                </div>

                {isCompany || load.isMine ? (
                  // Company / Creator Actions
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', borderTop: '1px solid var(--border-light)', paddingTop: '16px', marginTop: 'auto' }}>
                    {/* Request Badge */}
                    {load.status === 'Active' && (() => {
                      const count = getRequestCount(load.id);
                      return (
                        <div 
                          onClick={(e) => handleViewRequests(load, e)}
                          style={{ 
                            display: 'flex', justifyContent: 'space-between', alignItems: 'center', 
                            padding: '10px 14px', borderRadius: '10px', cursor: 'pointer',
                            backgroundColor: count > 0 
                              ? (isDark ? 'rgba(62, 99, 221, 0.12)' : 'var(--primary-light)') 
                              : 'var(--bg-color)',
                            border: count > 0 
                              ? (isDark ? '1px solid rgba(62, 99, 221, 0.4)' : '1px solid var(--primary-blue)') 
                              : '1px solid var(--border-light)',
                            transition: 'all 0.2s'
                          }}
                          onMouseOver={e => { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = 'var(--shadow-sm)'; }}
                          onMouseOut={e => { e.currentTarget.style.transform = 'none'; e.currentTarget.style.boxShadow = 'none'; }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <Users size={15} color={count > 0 ? (isDark ? '#93c5fd' : 'var(--primary-blue)') : 'var(--text-lighter)'} />
                            <span style={{ fontSize: '13px', fontWeight: '600', color: count > 0 ? (isDark ? '#93c5fd' : 'var(--primary-blue)') : 'var(--text-muted)' }}>
                              {count > 0 ? `${count} Request${count > 1 ? 's' : ''}` : 'No requests yet'}
                            </span>
                          </div>
                          {count > 0 && (
                            <span style={{ fontSize: '12px', fontWeight: '600', color: isDark ? '#93c5fd' : 'var(--primary-blue)' }}>View →</span>
                          )}
                        </div>
                      );
                    })()}
                    <div style={{ display: 'flex', gap: '8px' }}>
                      {(load.status === 'Draft' || load.status === 'Active') && (
                        <button onClick={(e) => { e.stopPropagation(); navigate('/user/post-load', { state: { loadData: load, isEdit: true } }); }} style={actionBtnStyle}><Edit3 size={14}/> Edit</button>
                      )}
                      <button onClick={(e) => handleDuplicateLoad(load, e)} style={actionBtnStyle}><Copy size={14}/> Duplicate</button>
                      {(load.status === 'Active' || load.status === 'Draft') && (
                        <button onClick={(e) => handleCancelLoad(load.id, e)} style={{...actionBtnStyle, color: 'var(--semantic-error-text)', borderColor: 'var(--semantic-error-border)', backgroundColor: 'var(--semantic-error-bg)'}}><Trash2 size={14}/> Cancel</button>
                      )}
                    </div>
                  </div>
                ) : (
                  // Transporter Accept Actions
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderTop: '1px solid var(--border-light)', paddingTop: '16px', marginTop: 'auto' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: '600', color: 'var(--text-muted)' }}>
                      <div style={{ width: '24px', height: '24px', borderRadius: '4px', backgroundColor: 'var(--icon-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '10px', border: '1px solid var(--border-light)' }}>RI</div>
                      Reliance Ind.
                    </div>
                    {load.status === 'Active' && activeTab === 'Available' ? (
                      <button onClick={(e) => handleViewDetails(load, e)} style={{ padding: '8px 16px', borderRadius: '20px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', fontSize: '13px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s' }} onMouseOver={e=>e.currentTarget.style.backgroundColor='var(--border-light)'} onMouseOut={e=>e.currentTarget.style.backgroundColor='var(--bg-color)'}>
                        View Details
                      </button>
                    ) : (
                      <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
                        {load.status === 'Assigned' && `Assigned to: ${load.driverId}`}
                      </div>
                    )}
                  </div>
                )}

              </div>
            )})}
          </div>
        )}
        </div>

        {/* Right Side Map for Available Loads */}
        {!isCompany && activeTab === 'Available' && (
          <div style={{ flex: 1, backgroundColor: '#E5E7EB', position: 'relative' }}>
            <MapContainer 
              center={[10.5, 76.5]} // Center around Kerala
              zoom={7} 
              style={{ width: '100%', height: '100%', zIndex: 0 }} 
              zoomControl={false}
            >
              <TileLayer url={isDark ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" : "https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"} />
              
              <MapBoundsUpdater activeLoad={activeMapLoad} loads={filteredLoads} />
              
              {/* Render pins */}
              {activeMapLoad ? (
                <>
                  <Marker 
                    position={activeMapLoad.originCoord} 
                    icon={FROM_ICON} 
                    eventHandlers={{
                      click: () => {
                        if (isCompany || activeMapLoad.isMine) {
                          setRequestsDrawerLoad(activeMapLoad);
                          setIsRequestsDrawerOpen(true);
                        } else {
                          setSelectedLoad(activeMapLoad);
                          setIsDetailsOpen(true);
                        }
                      }
                    }}
                  />
                  <Marker 
                    position={activeMapLoad.destCoord} 
                    icon={TO_ICON} 
                    eventHandlers={{
                      click: () => {
                        if (isCompany || activeMapLoad.isMine) {
                          setRequestsDrawerLoad(activeMapLoad);
                          setIsRequestsDrawerOpen(true);
                        } else {
                          setSelectedLoad(activeMapLoad);
                          setIsDetailsOpen(true);
                        }
                      }
                    }}
                  />
                </>
              ) : (
                filteredLoads.map((load, idx) => {
                  if (!load.originCoord) return null;
                  return (
                    <Marker 
                      key={load.id} 
                      position={load.originCoord} 
                      icon={createPinIcon('#F59E0B', idx + 1)} 
                      eventHandlers={{
                        click: () => {
                          setActiveMapLoadId(load.id);
                          if (isCompany || load.isMine) {
                            setRequestsDrawerLoad(load);
                            setIsRequestsDrawerOpen(true);
                          } else {
                            setSelectedLoad(load);
                            setIsDetailsOpen(true);
                          }
                        }
                      }}
                    />
                  );
                })
              )}
            </MapContainer>
            
            {/* Overlay Gradient for Soft Edge */}
            <div style={{ position: 'absolute', top: 0, bottom: 0, left: 0, width: '20px', background: 'linear-gradient(to right, rgba(0,0,0,0.05), transparent)', pointerEvents: 'none', zIndex: 10 }} />
          </div>
        )}
      </div>



      <AssignDriverModal 
        isOpen={isAssignModalOpen}
        onClose={() => setIsAssignModalOpen(false)}
        onAssign={handleAssignDriver}
        loadDetails={loadToAssign}
      />

      <LoadDetailsModal 
        isOpen={isDetailsOpen}
        onClose={() => setIsDetailsOpen(false)}
        load={selectedLoad}
        onAccept={handleAcceptLoad}
        isRequested={selectedLoad && requestedLoadIds.includes(selectedLoad.id)}
      />

      <LoadRequestsModal
        isOpen={isRequestsDrawerOpen}
        onClose={() => setIsRequestsDrawerOpen(false)}
        load={requestsDrawerLoad}
        onAcceptDriver={handleAcceptDriverFromDrawer}
      />

      {notification && (
        <div style={{
          position: 'fixed', bottom: '24px', right: '24px',
          backgroundColor: 'var(--card-bg)', border: '1px solid var(--semantic-success-border)',
          borderRadius: '12px', padding: '16px 20px', zIndex: 99999,
          boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1)',
          display: 'flex', flexDirection: 'column', gap: '4px', maxWidth: '360px',
          animation: 'slideInRight 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--semantic-success-text)', fontWeight: '700', fontSize: '14px' }}>
            <CheckCircle2 size={16} /> {notification.title}
          </div>
          <div style={{ color: 'var(--text-muted)', fontSize: '13px', lineHeight: '1.4' }}>
            {notification.message}
          </div>
        </div>
      )}
    </div>
  );
};

const actionBtnStyle = { flex: 1, padding: '8px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', color: 'var(--text-muted)', fontSize: '12px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px', transition: 'all 0.2s' };

export default UserLoadManagement;

