import React, { useState, useMemo } from 'react';
import { Users, Building, Filter, Search, X, Trash2, ChevronLeft, ChevronRight, ArrowUpDown, ArrowUp, ArrowDown, Eye, Edit3, Truck, Download } from 'lucide-react';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const generateTrips = () => {
  const statuses = ['Active', 'Completed', 'Cancelled'];
  const statusColors = {
    Active: { dot: 'var(--semantic-warning-text)', text: 'var(--semantic-warning-text)' }, // Yellow for active
    Completed: { dot: 'var(--semantic-success-text)', text: 'var(--semantic-success-text)' }, // Green for completed
    Cancelled: { dot: 'var(--semantic-error-text)', text: 'var(--semantic-error-text)' }, // Red for cancelled
  };
  const trips = [];
  for (let i = 0; i < 40; i++) {
    const status = statuses[i % 3];
    trips.push({
      id: `12483${982 - i}`,
      from: 'Kochi',
      to: 'Trivandrum',
      status: status,
      statusColor: statusColors[status],
      date: new Date(2026, i % 6, (i % 28) + 1)
    });
  }
  return trips;
};

const mockTrips = generateTrips();

const mockKYCDocs = [
  { id: 1, name: 'GSTIN.pdf', validTo: '01-01-2001', resubmission: 'Yes', status: 'Active', statusColor: 'var(--semantic-success-text)' },
  { id: 2, name: 'PAN.pdf', validTo: '01-01-2001', resubmission: 'No', status: 'Expired', statusColor: 'var(--semantic-error-text)' },
  { id: 3, name: 'CIN.pdf', validTo: '01-01-2001', resubmission: 'No', status: 'Expiring in 1 month', statusColor: 'var(--semantic-warning-text)' },
  { id: 4, name: 'TIN.pdf', validTo: '01-01-2001', resubmission: 'No', status: 'Active', statusColor: 'var(--semantic-success-text)' },
];

const mockFinance = [
  { id: 1, txnId: '1236271892', date: '01-01-2001', amount: '₹ 42,354', status: 'Active', statusColor: 'var(--semantic-success-text)' },
  { id: 2, txnId: '1236271892', date: '01-01-2001', amount: '₹ 42,354', status: 'Expired', statusColor: 'var(--semantic-error-text)' },
  { id: 3, txnId: '1236271892', date: '01-01-2001', amount: '₹ 42,354', status: 'Expiring in 1 month', statusColor: 'var(--semantic-warning-text)' },
  { id: 4, txnId: '1236271892', date: '01-01-2001', amount: '₹ 42,354', status: 'Active', statusColor: 'var(--semantic-success-text)' },
];

const mockTemplates = [
  { id: 1, name: 'Kochi-Kozhikode-1', from: 'Kochi', to: 'Kozhikode', rate: '50%' },
  { id: 2, name: 'Kochi-Kozhikode-1', from: 'Kochi', to: 'Kozhikode', rate: '50%' },
  { id: 3, name: 'Kochi-Kozhikode-1', from: 'Kochi', to: 'Kozhikode', rate: '50%' },
  { id: 4, name: 'Kochi-Kozhikode-1', from: 'Kochi', to: 'Kozhikode', rate: '50%' },
  { id: 5, name: 'Kochi-Kozhikode-1', from: 'Kochi', to: 'Kozhikode', rate: '50%' },
];

const EntityDetailView = ({ entityData, onBack }) => {
  const [activeTab, setActiveTab] = useState('Trip History');
  
  // Trip History State
  const [currentPage, setCurrentPage] = useState(1);
  const [fromMonth, setFromMonth] = useState('');
  const [toMonth, setToMonth] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [hoveredRow, setHoveredRow] = useState(null);
  
  const tabs = [
    'Trip History', 'KYC Details', 'Finance', 'Trip Templates', 
    'Invoices', 'Disputes', 'Reviews', 'Notes', 'Tickets'
  ];

  // Trip Stats
  const tripStats = [
    { label: 'Total Trips', value: '84', icon: '📄' },
    { label: 'Active Trips', value: '12', icon: '📄' },
    { label: 'Completed Trips', value: '66', icon: '📁' },
    { label: 'Cancelled Trips', value: '04', icon: '👥' }, // Replace icons later
    { label: 'Orphaned Trips', value: '02', icon: '📂' },
  ];

  // Trip Filtering
  const perPage = 10;
  const filteredTrips = useMemo(() => {
    return mockTrips.filter(t => {
      if (searchQuery && !t.id.includes(searchQuery)) return false;
      if (fromMonth && t.date.getMonth() < MONTHS.indexOf(fromMonth)) return false;
      if (toMonth && t.date.getMonth() > MONTHS.indexOf(toMonth)) return false;
      return true;
    });
  }, [searchQuery, fromMonth, toMonth]);

  const totalPages = Math.max(1, Math.ceil(filteredTrips.length / perPage));
  const paginatedTrips = filteredTrips.slice((currentPage - 1) * perPage, currentPage * perPage);

  const clearFilters = () => { setFromMonth(''); setToMonth(''); setSearchQuery(''); setCurrentPage(1); };
  const hasFilters = fromMonth || toMonth || searchQuery;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)', flex: 1, minHeight: 0 }}>
      
      {/* 1. Header Island */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)',
        padding: '24px', boxShadow: 'var(--shadow-sm)',
        border: '1px solid var(--border-medium)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center'
      }}>
        {/* Left Side: Avatar & Identity */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          {/* Logo Placeholder */}
          <div style={{
            width: '64px', height: '64px',
            border: '2px solid var(--semantic-info-text)', // Light blue border
            backgroundColor: 'var(--semantic-info-bg)',
            borderRadius: '8px'
          }} />
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <h1 style={{ fontSize: '22px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>
                {entityData?.name || 'PepsiCo Pvt. Ltd'}
              </h1>
              <span style={{ 
                fontSize: '11px', fontWeight: '600', color: 'var(--semantic-info-text)',
                backgroundColor: 'var(--semantic-info-bg)', border: '1px solid var(--semantic-info-border)',
                padding: '2px 8px', borderRadius: '12px'
              }}>
                KYC Verified
              </span>
            </div>
            <span style={{ fontSize: 'var(--body-md)', color: 'var(--text-muted)' }}>
              {entityData?.type || 'Beverage Company'}
            </span>
          </div>
        </div>

        {/* Right Side: Stats & Toggle */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
          
          {/* Employee / Fleet Stat */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--bg-color)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              {entityData?.type === 'Heavy Vehicle Driver' ? <Users size={18} color="var(--text-main)" /> : (entityData?.type === 'Logistics Partner' ? <Truck size={18} color="var(--text-main)" /> : <Users size={18} color="var(--text-main)" />)}
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                {entityData?.type === 'Heavy Vehicle Driver' ? 'License Type' : (entityData?.type === 'Logistics Partner' ? 'Fleet Size' : 'No. of Employees')}
              </span>
              <span style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text-main)' }}>
                {entityData?.type === 'Heavy Vehicle Driver' ? (entityData.licenseType || 'Heavy M.V') : (entityData?.type === 'Logistics Partner' ? `${entityData.fleetSize || 25} Trucks` : '20')}
              </span>
            </div>
          </div>

          {/* Inc Date / Experience Stat */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--bg-color)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Building size={18} color="var(--text-main)" />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <span style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                {entityData?.type === 'Heavy Vehicle Driver' ? 'Experience' : 'Year of Incorporation'}
              </span>
              <span style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text-main)' }}>
                {entityData?.type === 'Heavy Vehicle Driver' ? (entityData.experience || '5 Years') : '1998'}
              </span>
            </div>
          </div>

          <div style={{ width: '1px', height: '40px', backgroundColor: 'var(--border-medium)' }} />

          {/* Export Button */}
          <button style={{
            display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '8px',
            backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', color: 'var(--text-main)',
            fontSize: '13px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s'
          }}
          onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--border-light)'}
          onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-color)'}
          >
            <Download size={16} /> Export Data
          </button>

          <div style={{ width: '1px', height: '40px', backgroundColor: 'var(--border-medium)' }} />

          {/* Status Toggle */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>Active</span>
            {/* Custom Switch visually matching screenshot */}
            <div style={{
              width: '44px', height: '24px', backgroundColor: 'var(--semantic-success-text)',
              borderRadius: '12px', position: 'relative', cursor: 'pointer'
            }}>
              <div style={{
                width: '20px', height: '20px', backgroundColor: 'var(--card-bg)',
                borderRadius: '50%', position: 'absolute', top: '2px', right: '2px',
                boxShadow: '0 1px 3px rgba(0,0,0,0.2)'
              }} />
            </div>
          </div>

        </div>
      </div>

      {/* 2. Details Island */}
      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px',
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)',
        padding: '24px', boxShadow: 'var(--shadow-sm)',
        border: '1px solid var(--border-medium)',
      }}>
        {/* Left Col */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h3 style={{ fontSize: '14px', fontWeight: '500', color: 'var(--text-main)', margin: 0, marginBottom: '4px' }}>
            {entityData?.type === 'Heavy Vehicle Driver' ? 'Driver details' : (entityData?.type === 'Logistics Partner' ? 'Transporter details' : 'Company details')}
          </h3>
          <DetailRow label="GSTIN" value="ANOSG6782F" />
          <DetailRow label="PAN" value="ANOSG6782F" />
          <DetailRow label={entityData?.type === 'Heavy Vehicle Driver' ? 'License Number' : 'CIN'} value="ANOSG6782F" />
          <DetailRow label={entityData?.type === 'Heavy Vehicle Driver' ? 'Vehicle Number' : 'TIN'} value="ANOSG6782F" />
        </div>
        
        {/* Right Col */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <h3 style={{ fontSize: '14px', fontWeight: '500', color: 'var(--text-main)', margin: 0, marginBottom: '4px' }}>Contact Details</h3>
          <DetailRow label="Contact Person Name" value="John Doe" />
          <DetailRow label="Phone Number" value="+91 1234567890" />
          <DetailRow label="Email Address" value="johndce@gmail.com" />
          <DetailRow label="Registered Address" value="Pottekuzhi, Kaloor, Ernakulam, Kerala, 682026" />
        </div>
      </div>

      {/* 3. Main Content Island (Tabs + Content) */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)',
        boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
        flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden'
      }}>
        
        <div style={{ padding: '24px 24px 0 24px' }}>
          <div style={{
            display: 'flex', overflowX: 'auto',
            backgroundColor: 'var(--bg-color)', // Light Slate 100
            borderRadius: '12px',
            padding: '6px',
            gap: '8px',
            scrollbarWidth: 'none', // For Firefox
          }}>
            <style>{`
              .tab-container::-webkit-scrollbar { display: none; }
            `}</style>
            <div className="tab-container" style={{ display: 'flex', width: '100%', gap: '8px' }}>
              {tabs.map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  style={{
                    padding: '10px 24px',
                    fontSize: '14px',
                    fontWeight: activeTab === tab ? '600' : '500',
                    color: activeTab === tab ? 'var(--text-main)' : 'var(--text-muted)',
                    backgroundColor: activeTab === tab ? 'var(--card-bg)' : 'transparent',
                    border: 'none',
                    borderRadius: '8px',
                    boxShadow: activeTab === tab ? '0 1px 3px rgba(0,0,0,0.05)' : 'none',
                    cursor: 'pointer',
                    transition: 'all 0.2s',
                    whiteSpace: 'nowrap',
                    flex: '1 0 auto'
                  }}
                  onMouseOver={(e) => {
                    if (activeTab !== tab) {
                      e.currentTarget.style.color = 'var(--text-main)';
                    }
                  }}
                  onMouseOut={(e) => {
                    if (activeTab !== tab) {
                      e.currentTarget.style.color = 'var(--text-muted)';
                    }
                  }}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Tab Content (Trip History default view) */}
        {activeTab === 'Trip History' ? (
          <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px', flex: 1, minHeight: 0 }}>
            
            {/* Trip Stats */}
            <div style={{ display: 'flex', gap: '16px' }}>
              {tripStats.map((stat, idx) => (
                <div key={idx} style={{
                  flex: 1, padding: '16px', borderRadius: '12px',
                  border: '1px solid var(--border-medium)',
                  backgroundColor: 'var(--card-bg)'
                }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                    <span style={{ fontSize: '14px' }}>{stat.icon}</span>
                    <span style={{ fontSize: '13px', color: 'var(--text-muted)', fontWeight: '500' }}>{stat.label}</span>
                  </div>
                  <span style={{ fontSize: '24px', fontWeight: '700', color: 'var(--primary-blue)' }}>{stat.value}</span>
                </div>
              ))}
            </div>

            {/* Filter Bar */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '4px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Filter size={15} color="var(--text-lighter)" />
                <MonthPicker label="From" value={fromMonth} onChange={(v) => { setFromMonth(v); setCurrentPage(1); }} />
                <MonthPicker label="To" value={toMonth} onChange={(v) => { setToMonth(v); setCurrentPage(1); }} />
                <button 
                  onClick={clearFilters}
                  style={{
                    padding: '6px 14px', borderRadius: '6px',
                    border: hasFilters ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)',
                    fontSize: '13px', fontWeight: '500',
                    color: hasFilters ? 'var(--primary-blue)' : 'var(--text-muted)',
                    backgroundColor: hasFilters ? 'var(--primary-light)' : 'var(--card-bg)',
                    cursor: 'pointer', transition: 'all 0.2s',
                    display: 'flex', alignItems: 'center', gap: '4px'
                  }}
                >
                  {hasFilters && <X size={12} />} Clear All
                </button>
              </div>

              <div style={{
                display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 14px', borderRadius: '8px',
                border: searchQuery ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)',
                backgroundColor: searchQuery ? 'var(--primary-light)' : 'var(--card-bg)'
              }}>
                <Search size={14} color={searchQuery ? 'var(--primary-blue)' : 'var(--text-lighter)'} />
                <input 
                  placeholder="Search..." value={searchQuery}
                  onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                  style={{ border: 'none', outline: 'none', fontSize: '13px', color: 'var(--text-main)', width: '180px', backgroundColor: 'transparent' }}
                />
              </div>
            </div>

            {/* Table */}
            <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
              <div style={{
                display: 'grid', gridTemplateColumns: '25% 25% 25% 25%',
                padding: '12px 20px', borderBottom: '1px solid var(--border-medium)', flexShrink: 0, backgroundColor: 'var(--bg-color)', borderTopLeftRadius: '10px', borderTopRightRadius: '10px'
              }}>
                <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Trip ID <ArrowUpDown size={10} style={{display:'inline', marginLeft:'4px', opacity:0.5}}/></span>
                <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>From</span>
                <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>To</span>
                <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Status <ArrowUpDown size={10} style={{display:'inline', marginLeft:'4px', opacity:0.5}}/></span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', flex: 1, overflowY: 'auto' }}>
                {paginatedTrips.map((trip, idx) => (
                  <div key={idx} 
                    onMouseEnter={() => setHoveredRow(idx)}
                    onMouseLeave={() => setHoveredRow(null)}
                    style={{
                    display: 'grid', gridTemplateColumns: '25% 25% 25% 25%',
                    padding: '16px 20px', borderBottom: '1px solid var(--border-light)',
                    backgroundColor: hoveredRow === idx ? 'var(--bg-color)' : 'transparent',
                    alignItems: 'center', position: 'relative'
                  }}>
                    <span style={{ fontSize: '14px', color: 'var(--text-main)', fontWeight: '500' }}>{trip.id}</span>
                    <span style={{ fontSize: '14px', color: 'var(--text-main)' }}>{trip.from}</span>
                    <span style={{ fontSize: '14px', color: 'var(--text-main)' }}>{trip.to}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: trip.statusColor.dot }} />
                      <span style={{ fontSize: '14px', color: 'var(--text-main)', fontWeight: '500' }}>{trip.status}</span>
                    </div>

                    {/* Hover delete action */}
                    {hoveredRow === idx && (
                      <div style={{ position: 'absolute', right: '20px', display: 'flex' }}>
                        <button style={{
                          padding: '6px', borderRadius: '6px', border: 'none', backgroundColor: 'var(--semantic-error-bg)',
                          color: 'var(--semantic-error-text)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'
                        }}>
                          <Trash2 size={14} />
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
            
            {/* Pagination */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '16px', marginTop: 'auto', paddingTop: '16px', flexShrink: 0 }}>
              <span style={{ fontSize: '13px', color: 'var(--text-lighter)' }}>Page {currentPage} of {totalPages}</span>
              <div style={{ display: 'flex', gap: '6px' }}>
                <button 
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  style={{ width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border-light)', borderRadius: '8px', backgroundColor: 'transparent', cursor: 'pointer' }}>
                  <ChevronLeft size={16} />
                </button>
                <button style={{ width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', borderRadius: '50%', backgroundColor: 'var(--primary-blue)', color: 'white', fontWeight: '600', fontSize: '13px' }}>
                  {currentPage}
                </button>
                <button 
                  onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                  style={{ width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border-light)', borderRadius: '8px', backgroundColor: 'transparent', cursor: 'pointer' }}>
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

          </div>
        ) : activeTab === 'KYC Details' ? (
          <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px', flex: 1, minHeight: 0 }}>
            
            {/* KYC Stats */}
            <div style={{ display: 'flex', gap: '16px' }}>
              <div style={{ flex: 1, padding: '16px', borderRadius: '12px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <span style={{ fontSize: '16px' }}>📄</span>
                  <span style={{ fontSize: '13px', color: 'var(--text-main)', fontWeight: '600' }}>KYC Status</span>
                </div>
                <span style={{ fontSize: '20px', fontWeight: '700', color: 'var(--primary-blue)' }}>Verified</span>
              </div>
              <div style={{ flex: 1, padding: '16px', borderRadius: '12px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <span style={{ fontSize: '16px' }}>💳</span>
                  <span style={{ fontSize: '13px', color: 'var(--text-main)', fontWeight: '600' }}>Verified on</span>
                </div>
                <span style={{ fontSize: '20px', fontWeight: '700', color: 'var(--primary-blue)' }}>12th December 2025</span>
              </div>
              <div style={{ flex: 1, padding: '16px', borderRadius: '12px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <span style={{ fontSize: '16px' }}>👥</span>
                  <span style={{ fontSize: '13px', color: 'var(--text-main)', fontWeight: '600' }}>Verified by</span>
                </div>
                <span style={{ fontSize: '20px', fontWeight: '700', color: 'var(--primary-blue)' }}>John Doe</span>
              </div>
            </div>

            {/* Filter Bar */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '4px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Filter size={15} color="var(--text-muted)" />
                <MonthPicker label="From" value={fromMonth} onChange={(v) => { setFromMonth(v); setCurrentPage(1); }} />
                <MonthPicker label="To" value={toMonth} onChange={(v) => { setToMonth(v); setCurrentPage(1); }} />
                <button 
                  onClick={clearFilters}
                  style={{
                    padding: '6px 14px', borderRadius: '6px',
                    border: hasFilters ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)',
                    fontSize: '13px', fontWeight: '500',
                    color: hasFilters ? 'var(--primary-blue)' : 'var(--text-muted)',
                    backgroundColor: hasFilters ? 'var(--primary-light)' : 'var(--card-bg)',
                    cursor: 'pointer', transition: 'all 0.2s',
                    display: 'flex', alignItems: 'center', gap: '4px'
                  }}
                >
                  {hasFilters && <X size={12} />} Clear All
                </button>
              </div>

              <div style={{
                display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 14px', borderRadius: '8px',
                border: searchQuery ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)',
                backgroundColor: searchQuery ? 'var(--primary-light)' : 'var(--card-bg)'
              }}>
                <Search size={14} color={searchQuery ? 'var(--primary-blue)' : 'var(--text-lighter)'} />
                <input 
                  placeholder="Search..." value={searchQuery}
                  onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                  style={{ border: 'none', outline: 'none', fontSize: '13px', color: 'var(--text-main)', width: '180px', backgroundColor: 'transparent' }}
                />
              </div>
            </div>

            {/* Table */}
            <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
              <div style={{
                display: 'grid', gridTemplateColumns: '25% 25% 25% 25%',
                padding: '12px 20px', borderBottom: '2px solid var(--border-light)',
                flexShrink: 0
              }}>
                <span style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-muted)' }}>Document Name <ArrowUpDown size={11} style={{display:'inline', marginLeft:'4px', opacity:0.5}}/></span>
                <span style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-muted)' }}>Valid upto</span>
                <span style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-muted)' }}>Resubmission needed</span>
                <span style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-muted)' }}>Status <ArrowUpDown size={11} style={{display:'inline', marginLeft:'4px', opacity:0.5}}/></span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', flex: 1, overflowY: 'auto' }}>
                {mockKYCDocs.map((doc, idx) => (
                  <div key={idx} 
                    onMouseEnter={() => setHoveredRow(`kyc_${idx}`)}
                    onMouseLeave={() => setHoveredRow(null)}
                    style={{
                    display: 'grid', gridTemplateColumns: '25% 25% 25% 25%',
                    padding: '20px 20px', borderBottom: '1px solid var(--border-light)',
                    backgroundColor: hoveredRow === `kyc_${idx}` ? 'var(--bg-color)' : 'transparent',
                    alignItems: 'center', position: 'relative'
                  }}>
                    <span style={{ fontSize: '14px', color: 'var(--text-main)', fontWeight: '500' }}>{doc.name}</span>
                    <span style={{ fontSize: '14px', color: 'var(--text-main)' }}>{doc.validTo}</span>
                    <span style={{ fontSize: '14px', color: 'var(--text-main)' }}>{doc.resubmission}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: doc.statusColor }} />
                      <span style={{ fontSize: '14px', color: 'var(--text-main)', fontWeight: '500' }}>{doc.status}</span>
                    </div>

                    {/* Hover detail/delete actions */}
                    {hoveredRow === `kyc_${idx}` && (
                      <div style={{ position: 'absolute', right: '20px', display: 'flex', gap: '8px' }}>
                        <button style={{
                          padding: '6px', borderRadius: '6px', border: 'none', backgroundColor: 'transparent',
                          color: 'var(--text-main)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'
                        }}>
                          <Eye size={16} />
                        </button>
                        <button style={{
                          padding: '6px', borderRadius: '6px', border: 'none', backgroundColor: 'transparent',
                          color: 'var(--semantic-error-text)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center'
                        }}>
                          <Trash2 size={16} />
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : activeTab === 'Finance' ? (
          <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px', flex: 1, minHeight: 0 }}>
            {/* Finance Stats */}
            <div style={{ display: 'flex', gap: '16px' }}>
              <div style={{ flex: 1, padding: '16px', borderRadius: '12px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <span style={{ fontSize: '16px' }}>📄</span>
                  <span style={{ fontSize: '13px', color: 'var(--text-main)', fontWeight: '600' }}>Bank Account Verification</span>
                </div>
                <span style={{ fontSize: '20px', fontWeight: '700', color: 'var(--primary-blue)' }}>Verified</span>
              </div>
              <div style={{ flex: 1, padding: '16px', borderRadius: '12px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <span style={{ fontSize: '16px' }}>💳</span>
                  <span style={{ fontSize: '13px', color: 'var(--text-main)', fontWeight: '600' }}>Escrow Balance</span>
                </div>
                <span style={{ fontSize: '20px', fontWeight: '700', color: 'var(--primary-blue)' }}>₹ 42,354</span>
              </div>
              <div style={{ flex: 1, padding: '16px', borderRadius: '12px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <span style={{ fontSize: '16px' }}>👥</span>
                  <span style={{ fontSize: '13px', color: 'var(--text-main)', fontWeight: '600' }}>Total spends</span>
                </div>
                <span style={{ fontSize: '20px', fontWeight: '700', color: 'var(--primary-blue)' }}>₹ 3,47,124</span>
              </div>
            </div>

            {/* Filter Bar */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '4px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Filter size={15} color="var(--text-muted)" />
                <MonthPicker label="From" value={fromMonth} onChange={(v) => { setFromMonth(v); setCurrentPage(1); }} />
                <MonthPicker label="To" value={toMonth} onChange={(v) => { setToMonth(v); setCurrentPage(1); }} />
                <button 
                  onClick={clearFilters}
                  style={{
                    padding: '6px 14px', borderRadius: '6px', border: hasFilters ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)',
                    fontSize: '13px', fontWeight: '500', color: hasFilters ? 'var(--primary-blue)' : 'var(--text-muted)',
                    backgroundColor: hasFilters ? 'var(--primary-light)' : 'var(--card-bg)', cursor: 'pointer', transition: 'all 0.2s',
                    display: 'flex', alignItems: 'center', gap: '4px'
                  }}
                >
                  {hasFilters && <X size={12} />} Clear All
                </button>
              </div>

              <div style={{
                display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 14px', borderRadius: '8px',
                border: searchQuery ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)',
                backgroundColor: searchQuery ? 'var(--primary-light)' : 'var(--card-bg)'
              }}>
                <Search size={14} color={searchQuery ? 'var(--primary-blue)' : 'var(--text-lighter)'} />
                <input placeholder="Search..." value={searchQuery} onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                  style={{ border: 'none', outline: 'none', fontSize: '13px', color: 'var(--text-main)', width: '180px', backgroundColor: 'transparent' }}
                />
              </div>
            </div>

            {/* Table */}
            <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
              <div style={{
                display: 'grid', gridTemplateColumns: '25% 25% 25% 25%',
                padding: '12px 20px', borderBottom: '2px solid var(--border-light)',
                flexShrink: 0
              }}>
                <span style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-muted)' }}>Transaction ID <ArrowUpDown size={11} style={{display:'inline', marginLeft:'4px', opacity:0.5}}/></span>
                <span style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-muted)' }}>Date</span>
                <span style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-muted)' }}>Amount</span>
                <span style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-muted)' }}>Status <ArrowUpDown size={11} style={{display:'inline', marginLeft:'4px', opacity:0.5}}/></span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', flex: 1, overflowY: 'auto' }}>
                {mockFinance.map((txn, idx) => (
                  <div key={idx} 
                    onMouseEnter={() => setHoveredRow(`fin_${idx}`)}
                    onMouseLeave={() => setHoveredRow(null)}
                    style={{
                    display: 'grid', gridTemplateColumns: '25% 25% 25% 25%',
                    padding: '20px 20px', borderBottom: '1px solid var(--border-light)',
                    backgroundColor: hoveredRow === `fin_${idx}` ? 'var(--bg-color)' : 'transparent',
                    alignItems: 'center', position: 'relative'
                  }}>
                    <span style={{ fontSize: '14px', color: 'var(--text-main)', fontWeight: '500' }}>{txn.txnId}</span>
                    <span style={{ fontSize: '14px', color: 'var(--text-main)' }}>{txn.date}</span>
                    <span style={{ fontSize: '14px', color: 'var(--text-main)' }}>{txn.amount}</span>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: txn.statusColor }} />
                      <span style={{ fontSize: '14px', color: 'var(--text-main)', fontWeight: '500' }}>{txn.status}</span>
                    </div>

                    {hoveredRow === `fin_${idx}` && (
                      <div style={{ position: 'absolute', right: '20px', display: 'flex', gap: '8px' }}>
                        <button style={{ padding: '6px', borderRadius: '6px', border: 'none', backgroundColor: 'transparent', color: 'var(--text-main)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Eye size={16} />
                        </button>
                        <button style={{ padding: '6px', borderRadius: '6px', border: 'none', backgroundColor: 'transparent', color: 'var(--semantic-error-text)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Trash2 size={16} />
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Pagination Placeholder */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '16px', marginTop: 'auto', paddingTop: '16px', flexShrink: 0 }}>
              <span style={{ fontSize: '13px', color: 'var(--text-lighter)' }}>Page 1 of 1</span>
              <div style={{ display: 'flex', gap: '6px' }}>
                <button style={{ width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border-light)', borderRadius: '8px', backgroundColor: 'transparent', cursor: 'pointer' }}>
                  <ChevronLeft size={16} />
                </button>
                <button style={{ width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', borderRadius: '50%', backgroundColor: 'var(--primary-blue)', color: 'white', fontWeight: '600', fontSize: '13px' }}>
                  1
                </button>
                <button style={{ width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border-light)', borderRadius: '8px', backgroundColor: 'transparent', cursor: 'pointer' }}>
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

          </div>
        ) : activeTab === 'Trip Templates' ? (
          <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px', flex: 1, minHeight: 0 }}>
            
            {/* Filter Bar (No Stats) */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <Filter size={15} color="var(--text-muted)" />
                <MonthPicker label="From" value={fromMonth} onChange={(v) => { setFromMonth(v); setCurrentPage(1); }} />
                <MonthPicker label="To" value={toMonth} onChange={(v) => { setToMonth(v); setCurrentPage(1); }} />
                <button 
                  onClick={clearFilters}
                  style={{
                    padding: '6px 14px', borderRadius: '6px', border: hasFilters ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)',
                    fontSize: '13px', fontWeight: '500', color: hasFilters ? 'var(--primary-blue)' : 'var(--text-muted)',
                    backgroundColor: hasFilters ? 'var(--primary-light)' : 'var(--card-bg)', cursor: 'pointer', transition: 'all 0.2s',
                    display: 'flex', alignItems: 'center', gap: '4px'
                  }}
                >
                  {hasFilters && <X size={12} />} Clear All
                </button>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <div style={{
                  display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 14px', borderRadius: '8px',
                  border: searchQuery ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)',
                  backgroundColor: searchQuery ? 'var(--primary-light)' : 'var(--card-bg)'
                }}>
                  <Search size={14} color={searchQuery ? 'var(--primary-blue)' : 'var(--text-lighter)'} />
                  <input placeholder="Search..." value={searchQuery} onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
                    style={{ border: 'none', outline: 'none', fontSize: '13px', color: 'var(--text-main)', width: '180px', backgroundColor: 'transparent' }}
                  />
                </div>
                
                <button style={{
                  display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 16px', borderRadius: '8px',
                  backgroundColor: 'var(--primary-blue)', color: 'white', fontSize: '13px', fontWeight: '600',
                  border: 'none', cursor: 'pointer', transition: 'background-color 0.2s'
                }}
                onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--primary-hover)'}
                onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--primary-blue)'}
                >
                  Add new template +
                </button>
              </div>
            </div>

            {/* Table */}
            <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
              <div style={{
                display: 'grid', gridTemplateColumns: '30% 25% 25% 20%',
                padding: '12px 20px', borderBottom: '2px solid var(--border-light)',
                flexShrink: 0
              }}>
                <span style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-muted)' }}>Template Name <ArrowUpDown size={11} style={{display:'inline', marginLeft:'4px', opacity:0.5}}/></span>
                <span style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-muted)' }}>From</span>
                <span style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-muted)' }}>To</span>
                <span style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-muted)' }}>Use rate <ArrowUpDown size={11} style={{display:'inline', marginLeft:'4px', opacity:0.5}}/></span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', flex: 1, overflowY: 'auto' }}>
                {mockTemplates.map((tpl, idx) => (
                  <div key={idx} 
                    onMouseEnter={() => setHoveredRow(`tpl_${idx}`)}
                    onMouseLeave={() => setHoveredRow(null)}
                    style={{
                    display: 'grid', gridTemplateColumns: '30% 25% 25% 20%',
                    padding: '20px 20px', borderBottom: '1px solid var(--border-light)',
                    backgroundColor: hoveredRow === `tpl_${idx}` ? 'var(--bg-color)' : 'transparent',
                    alignItems: 'center', position: 'relative'
                  }}>
                    <span style={{ fontSize: '14px', color: 'var(--text-main)', fontWeight: '500' }}>{tpl.name}</span>
                    <span style={{ fontSize: '14px', color: 'var(--text-main)' }}>{tpl.from}</span>
                    <span style={{ fontSize: '14px', color: 'var(--text-main)' }}>{tpl.to}</span>
                    <span style={{ fontSize: '14px', color: 'var(--text-main)' }}>{tpl.rate}</span>

                    {hoveredRow === `tpl_${idx}` && (
                      <div style={{ position: 'absolute', right: '20px', display: 'flex', gap: '8px' }}>
                        <button style={{ padding: '6px', borderRadius: '6px', border: 'none', backgroundColor: 'transparent', color: 'var(--text-main)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Edit3 size={16} />
                        </button>
                        <button style={{ padding: '6px', borderRadius: '6px', border: 'none', backgroundColor: 'transparent', color: 'var(--semantic-error-text)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                          <Trash2 size={16} />
                        </button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Pagination Placeholder */}
            <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', gap: '16px', marginTop: 'auto', paddingTop: '16px', flexShrink: 0 }}>
              <span style={{ fontSize: '13px', color: 'var(--text-lighter)' }}>Page 1 of 1</span>
              <div style={{ display: 'flex', gap: '6px' }}>
                <button style={{ width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border-light)', borderRadius: '8px', backgroundColor: 'transparent', cursor: 'pointer' }}>
                  <ChevronLeft size={16} />
                </button>
                <button style={{ width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none', borderRadius: '50%', backgroundColor: 'var(--primary-blue)', color: 'white', fontWeight: '600', fontSize: '13px' }}>
                  1
                </button>
                <button style={{ width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid var(--border-light)', borderRadius: '8px', backgroundColor: 'transparent', cursor: 'pointer' }}>
                  <ChevronRight size={16} />
                </button>
              </div>
            </div>

          </div>
        ) : (
          <div style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
            Content for {activeTab} is under construction...
          </div>
        )}
      </div>

    </div>
  );
};

export default EntityDetailView;

// --- Subcomponents ---

const DetailRow = ({ label, value }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
    <span style={{ fontSize: '13px', color: 'var(--text-lighter)' }}>{label}</span>
    <span style={{ fontSize: '13px', color: 'var(--text-main)', fontWeight: '500', textAlign: 'right' }}>{value}</span>
  </div>
);

const MonthPicker = ({ label, value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const ref = React.useRef(null);
  React.useEffect(() => {
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) setIsOpen(false); };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button onClick={() => setIsOpen(!isOpen)} style={{
        display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 12px', borderRadius: '6px',
        border: value ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)',
        fontSize: '13px', fontWeight: value ? '500' : '400',
        color: value ? 'var(--primary-blue)' : 'var(--text-muted)',
        backgroundColor: value ? 'var(--primary-light)' : 'var(--card-bg)', cursor: 'pointer', minWidth: '90px'
      }}>
        {value || label} <ArrowDown size={11} style={{ opacity: 0.6 }} />
      </button>
      {isOpen && (
        <div style={{
          position: 'absolute', top: '36px', left: 0, zIndex: 20, width: '120px', backgroundColor: 'var(--card-bg)',
          border: '1px solid var(--border-medium)', borderRadius: '8px', boxShadow: 'var(--shadow-md)', padding: '4px',
          maxHeight: '200px', overflowY: 'auto'
        }}>
          {MONTHS.map(m => (
            <button key={m} onClick={() => { onChange(m); setIsOpen(false); }}
              style={{
                width: '100%', textAlign: 'left', padding: '6px 10px', fontSize: '13px',
                color: m === value ? 'var(--primary-blue)' : 'var(--text-main)',
                backgroundColor: m === value ? 'var(--primary-light)' : 'transparent',
                borderRadius: '4px', border: 'none', cursor: 'pointer'
              }}
            >{m} 2026</button>
          ))}
        </div>
      )}
    </div>
  );
};
