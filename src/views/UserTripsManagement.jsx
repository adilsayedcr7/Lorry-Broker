import React, { useState } from 'react';
import { Search, MapPin, Truck, Navigation, Clock, Package, AlertCircle } from 'lucide-react';

const INITIAL_TRIPS = [
  { id: 'TRP-9021', route: 'Mumbai → Delhi', status: 'Active', date: 'Oct 12, 2025', price: 45000, transporter: 'Express Logistics' },
  { id: 'TRP-8842', route: 'Bangalore → Chennai', status: 'Completed', date: 'Sep 28, 2025', price: 18000, transporter: 'Southern Freight' },
  { id: 'TRP-8710', route: 'Pune → Kochi', status: 'Cancelled', date: 'Sep 15, 2025', price: 32000, transporter: 'National Carriers' }
];

const UserTripsManagement = ({ userRole }) => {
  const isCompany = userRole === 'company';
  const [activeTab, setActiveTab] = useState('All Trips');
  const [searchQuery, setSearchQuery] = useState('');
  const [timeFilter, setTimeFilter] = useState('Last 3 Months');

  const filteredTrips = INITIAL_TRIPS.filter(trip => {
    if (activeTab !== 'All Trips' && trip.status !== activeTab) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      if (!trip.id.toLowerCase().includes(q) && !trip.route.toLowerCase().includes(q)) return false;
    }
    return true;
  });

  const Badge = ({ text }) => {
    let bg = '#F1F5F9', color = '#64748B';
    if (text === 'Active') { bg = '#EFF6FF'; color = '#2563EB'; }
    if (text === 'Completed') { bg = '#F0FDF4'; color = '#16A34A'; }
    if (text === 'Cancelled') { bg = '#FEF2F2'; color = '#DC2626'; }
    
    return <span style={{ fontSize: '11px', fontWeight: '700', padding: '3px 10px', borderRadius: '20px', backgroundColor: bg, color: color }}>{text}</span>;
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
          {['All Trips', 'Active', 'Completed', 'Cancelled'].map(tab => (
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
          <select value={timeFilter} onChange={e => setTimeFilter(e.target.value)} style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', fontSize: '13px', cursor: 'pointer', outline: 'none' }}>
            <option value="Last 3 Months">Last 3 Months</option>
            <option value="Last 6 Months">Last 6 Months</option>
            <option value="This Year">This Year</option>
            <option value="All Time">All Time</option>
          </select>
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
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {filteredTrips.map(trip => (
              <div key={trip.id} style={{ backgroundColor: 'var(--card-bg)', borderRadius: '12px', border: '1px solid var(--border-medium)', padding: '20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '20px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <span style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-main)' }}>{trip.id}</span>
                    <Badge text={trip.status} />
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-muted)', fontSize: '14px', fontWeight: '500' }}>
                    <MapPin size={16} color="var(--primary-blue)" /> {trip.route}
                  </div>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '32px', flexWrap: 'wrap' }}>
                  <div>
                    <div style={{ fontSize: '12px', color: 'var(--text-lighter)', marginBottom: '4px' }}>Date</div>
                    <div style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Clock size={14} color="var(--text-muted)" /> {trip.date}
                    </div>
                  </div>
                  <div>
                    <div style={{ fontSize: '12px', color: 'var(--text-lighter)', marginBottom: '4px' }}>{isCompany ? 'Transporter' : 'Company'}</div>
                    <div style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Truck size={14} color="var(--text-muted)" /> {trip.transporter}
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '12px', color: 'var(--text-lighter)', marginBottom: '4px' }}>Amount</div>
                    <div style={{ fontSize: '18px', fontWeight: '800', color: 'var(--primary-blue)' }}>₹{trip.price.toLocaleString('en-IN')}</div>
                  </div>
                  <button style={{ padding: '10px 16px', backgroundColor: 'var(--primary-light)', color: 'var(--primary-blue)', border: '1px solid var(--primary-blue)', borderRadius: '8px', fontSize: '13px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s' }} onMouseOver={e=>e.currentTarget.style.backgroundColor='var(--primary-blue)'} onMouseOut={e=>e.currentTarget.style.backgroundColor='var(--primary-light)'} onMouseEnter={e=>e.currentTarget.style.color='white'} onMouseLeave={e=>e.currentTarget.style.color='var(--primary-blue)'}>
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default UserTripsManagement;
