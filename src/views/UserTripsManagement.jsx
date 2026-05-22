import React, { useState } from 'react';
import { Search, MapPin, Truck, Navigation, Clock, Package, AlertCircle } from 'lucide-react';
import TripDetailsModal from '../components/TripDetailsModal';
import AssignDriverModal from '../components/AssignDriverModal';

const UserTripsManagement = ({ userRole }) => {
  const isCompany = userRole === 'company';
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [timeFilter, setTimeFilter] = useState('Last 3 Months');
  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [selectedTrip, setSelectedTrip] = useState(null);

  // Assign driver modal states
  const [isAssignModalOpen, setIsAssignModalOpen] = useState(false);
  const [tripToAssign, setTripToAssign] = useState(null);

  const [trips, setTrips] = useState(() => {
    const saved = localStorage.getItem('lorry_trips');
    if (saved) return JSON.parse(saved);
    const initial = [
      { id: 'TRP-9021', route: 'Mumbai → Delhi', status: 'Active', date: 'Oct 12, 2025', price: 45000, transporter: 'Express Logistics', driverId: 'DRV-001', driverName: 'Suresh Kumar', vehicleId: 'KA-01-AB-1234' },
      { id: 'TRP-8842', route: 'Bangalore → Chennai', status: 'Completed', date: 'Sep 28, 2025', price: 18000, transporter: 'Southern Freight', driverId: 'DRV-002', driverName: 'Ramesh Patel', vehicleId: 'MH-12-CD-5678' },
      { id: 'TRP-8710', route: 'Pune → Kochi', status: 'Cancelled', date: 'Sep 15, 2025', price: 32000, transporter: 'National Carriers', driverId: null, vehicleId: null },
      { id: 'TRP-5021', route: 'Kochi → Trivandrum', status: 'Accepted', date: 'Oct 20, 2025', price: 12500, transporter: 'Reliance Ind.', driverId: null, vehicleId: null }
    ];
    localStorage.setItem('lorry_trips', JSON.stringify(initial));
    return initial;
  });

  const handleAssignDriver = (tripId, driverId, vehicleId) => {
    const driverNames = {
      'DRV-001': 'Suresh Kumar',
      'DRV-002': 'Ramesh Patel',
      'DRV-003': 'Vikram Singh'
    };
    const driverName = driverNames[driverId] || driverId;

    const updated = trips.map(t => {
      if (t.id === tripId) {
        return {
          ...t,
          status: 'Active',
          driverId,
          driverName,
          vehicleId
        };
      }
      return t;
    });

    setTrips(updated);
    localStorage.setItem('lorry_trips', JSON.stringify(updated));
  };

  const filteredTrips = trips.filter(trip => {
    if (activeTab !== 'All' && trip.status !== activeTab) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      if (!trip.id.toLowerCase().includes(q) && !trip.route.toLowerCase().includes(q)) return false;
    }
    return true;
  });

  const Badge = ({ text }) => {
    let bg = 'var(--disabled-bg)', color = 'var(--text-muted)', dotColor = 'var(--text-lighter)';
    if (text === 'Active') { bg = 'var(--semantic-info-bg)'; color = 'var(--semantic-info-text)'; dotColor = 'var(--semantic-info-text)'; }
    if (text === 'Completed' || text === 'Accepted') { bg = 'var(--semantic-success-bg)'; color = 'var(--semantic-success-text)'; dotColor = 'var(--semantic-success-text)'; }
    if (text === 'Cancelled') { bg = 'var(--semantic-error-bg)'; color = 'var(--semantic-error-text)'; dotColor = 'var(--semantic-error-text)'; }
    if (text === 'Requested') { bg = 'var(--semantic-warning-bg)'; color = 'var(--semantic-warning-text)'; dotColor = 'var(--semantic-warning-text)'; }
    
    return (
      <span style={{ fontSize: '12px', fontWeight: '600', padding: '4px 12px', borderRadius: '20px', backgroundColor: bg, color: color, display: 'flex', alignItems: 'center', gap: '6px' }}>
        <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: dotColor }} /> {text}
      </span>
    );
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', backgroundColor: 'var(--bg-color)', borderRadius: 'var(--card-radius)' }}>
      {/* Header */}
      <div style={{ padding: '24px 32px', backgroundColor: 'var(--card-bg)', borderBottom: '1px solid var(--border-light)', borderTopLeftRadius: 'var(--card-radius)', borderTopRightRadius: 'var(--card-radius)' }}>
        <h1 style={{ fontSize: '24px', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 8px 0' }}>My Trips</h1>
        <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: 0 }}>Monitor your active, completed, and cancelled trips.</p>
      </div>

      {/* Tabs & Filters */}
      <div style={{ padding: '16px 32px', backgroundColor: 'var(--card-bg)', borderBottom: '1px solid var(--border-medium)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
        <div style={{ display: 'flex', gap: '24px', overflowX: 'auto' }}>
          {(isCompany 
            ? ['All', 'Untouched', 'Accepted', 'Active', 'Completed', 'Cancelled'] 
            : ['All', 'Untouched', 'Requested', 'Accepted', 'Active', 'Completed', 'Cancelled']
          ).map(tab => (
            <button 
              key={tab} 
              onClick={() => setActiveTab(tab)}
              style={{ background: 'none', border: 'none', padding: '8px 0', fontSize: '14px', fontWeight: '600', color: activeTab === tab ? 'var(--primary-blue)' : 'var(--text-muted)', borderBottom: activeTab === tab ? '2px solid var(--primary-blue)' : '2px solid transparent', cursor: 'pointer', transition: 'all 0.2s', whiteSpace: 'nowrap' }}
            >
              {tab}
            </button>
          ))}
        </div>
        
        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px', padding: '8px 12px', width: '240px' }}>
            <Search size={16} color="var(--text-lighter)" />
            <input type="text" placeholder="Search Route or Trip ID..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', marginLeft: '8px', fontSize: '13px', color: 'var(--text-main)' }} />
          </div>
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <select 
              value={timeFilter} 
              onChange={e => setTimeFilter(e.target.value)} 
              style={{ 
                padding: '8px 36px 8px 12px', 
                borderRadius: '8px', 
                border: '1px solid var(--border-medium)', 
                backgroundColor: 'var(--bg-color)', 
                color: 'var(--text-main)', 
                fontSize: '13px', 
                cursor: 'pointer', 
                outline: 'none',
                appearance: 'none',
                WebkitAppearance: 'none'
              }}
            >
              <option value="Last 3 Months">Last 3 Months</option>
              <option value="Last 6 Months">Last 6 Months</option>
              <option value="This Year">This Year</option>
              <option value="All Time">All Time</option>
            </select>
            <div style={{ position: 'absolute', right: '12px', pointerEvents: 'none', display: 'flex', alignItems: 'center', color: 'var(--text-lighter)' }}>
              <svg width="10" height="6" viewBox="0 0 10 6" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1 1L5 5L9 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
        </div>
      </div>

      {/* Trip List */}
      <div style={{ flex: 1, padding: '32px', overflowY: 'auto' }}>
        {filteredTrips.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px', color: 'var(--text-lighter)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
            <AlertCircle size={48} opacity={0.5} />
            <div style={{ fontSize: '16px', fontWeight: '500' }}>No trips found matching your criteria.</div>
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '20px' }}>
            {filteredTrips.map(trip => (
              <div 
                key={trip.id} 
                onClick={() => { setSelectedTrip(trip); setIsDetailsOpen(true); }}
                style={{ backgroundColor: 'var(--card-bg)', borderRadius: '16px', border: '1px solid var(--border-medium)', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px', cursor: 'pointer', transition: 'transform 0.2s, box-shadow 0.2s', boxShadow: 'var(--shadow-sm)' }}
                onMouseOver={e=>{e.currentTarget.style.boxShadow='var(--shadow-md)'; e.currentTarget.style.transform='translateY(-2px)';}} 
                onMouseOut={e=>{e.currentTarget.style.boxShadow='var(--shadow-sm)'; e.currentTarget.style.transform='none';}}
              >
                {/* Header: Route and Badge */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '16px' }}>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div title={trip.route} style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '8px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {trip.route}
                    </div>
                    <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px' }}>
                      {trip.id}
                    </div>
                  </div>
                  <div style={{ flexShrink: 0 }}>
                    <Badge text={trip.status} />
                  </div>
                </div>

                {/* Details Row */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap', fontSize: '13px', color: 'var(--text-muted)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Clock size={14} color="var(--text-lighter)" /> Pickup: {trip.date}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Truck size={14} color="var(--text-lighter)" /> {trip.driverName ? `Driver: ${trip.driverName}` : 'No Driver Assigned'}
                  </div>
                </div>

                {/* Footer: Price and Subtext */}
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: '4px' }}>
                  <div style={{ fontSize: '20px', fontWeight: '800', color: 'var(--semantic-success-text)' }}>
                    ₹{trip.price.toLocaleString('en-IN')}
                  </div>
                  <div style={{ fontSize: '12px', color: 'var(--text-lighter)' }}>
                    {trip.status === 'Completed' ? 'Settled' : trip.status === 'Untouched' ? 'No bids yet' : 'Requested recently'}
                  </div>
                </div>

                {trip.status === 'Accepted' && !trip.driverId && !isCompany && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setTripToAssign(trip);
                      setIsAssignModalOpen(true);
                    }}
                    style={{
                      width: '100%',
                      padding: '12px',
                      borderRadius: '10px',
                      border: 'none',
                      backgroundColor: 'var(--primary-blue)',
                      color: 'white',
                      fontSize: '13px',
                      fontWeight: '700',
                      cursor: 'pointer',
                      marginTop: '8px',
                      transition: 'all 0.2s',
                      boxShadow: '0 4px 10px rgba(62,99,221,0.2)'
                    }}
                    onMouseOver={e=>e.currentTarget.style.transform='translateY(-1px)'}
                    onMouseOut={e=>e.currentTarget.style.transform='none'}
                  >
                    Assign Driver & Vehicle
                  </button>
                )}
                
              </div>
            ))}
          </div>
        )}
      </div>

      <TripDetailsModal 
        isOpen={isDetailsOpen}
        onClose={() => setIsDetailsOpen(false)}
        trip={selectedTrip}
      />

      <AssignDriverModal
        isOpen={isAssignModalOpen}
        onClose={() => {
          setIsAssignModalOpen(false);
          setTripToAssign(null);
        }}
        onAssign={handleAssignDriver}
        loadDetails={tripToAssign ? {
          id: tripToAssign.id,
          origin: tripToAssign.route.split('→')[0].trim(),
          destination: tripToAssign.route.split('→')[1].trim(),
          containerSize: '20',
          containerType: 'Flatbed',
          weight: '4'
        } : null}
      />
    </div>
  );
};

export default UserTripsManagement;
