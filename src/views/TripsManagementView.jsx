import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Search, ChevronDown, Download, Clock, MapPin, Truck, AlertTriangle, ShieldAlert, Edit3, ArrowUpDown, ArrowUp, ArrowDown, X, DollarSign, Filter, Save, ToggleLeft, ToggleRight } from 'lucide-react';

/* ===== CONSTANTS ===== */
const STATUSES = ['Active', 'Completed', 'Cancelled', 'Stuck / Delayed', 'Payment Pending', 'Unassigned'];
const STATUS_COLORS = {
  'Active': { dot: '#2563EB', bg: '#EFF6FF', text: '#2563EB', border: '#BFDBFE' },
  'Completed': { dot: '#16A34A', bg: '#F0FDF4', text: '#16A34A', border: '#BBF7D0' },
  'Cancelled': { dot: '#DC2626', bg: '#FEF2F2', text: '#DC2626', border: '#FECACA' },
  'Stuck / Delayed': { dot: '#D97706', bg: '#FFFBEB', text: '#D97706', border: '#FDE68A' },
  'Payment Pending': { dot: '#EA580C', bg: '#FFF7ED', text: '#EA580C', border: '#FDBA74' },
  'Unassigned': { dot: '#7C3AED', bg: '#F5F3FF', text: '#7C3AED', border: '#DDD6FE' },
};
const PAY_STATUSES = ['Paid', 'Pending', 'In Escrow', 'Failed'];
const PAY_COLORS = { Paid:'#16A34A', Pending:'#D97706', 'In Escrow':'#2563EB', Failed:'#DC2626' };
const COMPANIES = ['Reliance Retail','Tata Motors','ITC Limited','Adani Logistics','Amazon','Flipkart Hub','Samsung Elect','Mahindra Logistics'];
const TRANSPORTERS = ['Ramesh Logistics','VRL Travels','BlueDart Auth','Karan Freight','Delhivery Hub','Express Cargo','Safe Transit','Alpha Transport'];
const DRIVERS = ['Suresh K.','Mohammed A.','Vikram R.','Prakash J.','Rajesh M.','Deepak S.','Arjun P.','Manoj T.'];
const CITIES = ['Mumbai','Delhi','Bangalore','Chennai','Kolkata','Pune','Hyderabad','Ahmedabad','Surat','Jaipur'];
const VEHICLES = ['KA-01-AB-1234','MH-12-CD-5678','TN-09-EF-9012','KL-07-GH-3456','DL-04-IJ-7890','AP-05-KL-2345','RJ-14-MN-6789','GJ-06-OP-0123'];
const CARGO_TYPES = ['FMCG','Electronics','Construction','Pharma','Textiles','Auto Parts','Chemicals','Food Grains'];

/* ===== MOCK DATA ===== */
const generateTrips = () => {
  const trips = [];
  for (let i = 0; i < 112; i++) {
    const status = STATUSES[i % STATUSES.length];
    const from = CITIES[i % CITIES.length];
    const to = CITIES[(i + 3) % CITIES.length];
    const day = ((i * 3 + 7) % 28) + 1;
    const monthIdx = i % 6;
    const months = ['Jan','Feb','Mar','Apr','May','Jun'];
    const amount = 8000 + Math.floor(Math.random() * 85000);
    const isUnassigned = status === 'Unassigned';
    trips.push({
      id: `TRP-${String(500001 + i).padStart(7, '0')}`,
      route: `${from} → ${to}`,
      from, to,
      status,
      company: COMPANIES[i % COMPANIES.length],
      transporter: isUnassigned ? '—' : TRANSPORTERS[i % TRANSPORTERS.length],
      driver: isUnassigned ? '—' : DRIVERS[i % DRIVERS.length],
      startDate: `${day} ${months[monthIdx]} 2026`,
      startDateRaw: new Date(2026, monthIdx, day),
      vehicle: isUnassigned ? '—' : VEHICLES[i % VEHICLES.length],
      amount,
      amountStr: `₹${amount.toLocaleString('en-IN')}`,
      payStatus: isUnassigned ? 'Pending' : PAY_STATUSES[i % PAY_STATUSES.length],
      consignment: `CON-${700000 + i}`,
      cargoType: CARGO_TYPES[i % CARGO_TYPES.length],
      cargoWeight: `${(5 + Math.floor(Math.random() * 30))} tons`,
      deliveryDate: status === 'Completed' ? `${day + 2} ${months[monthIdx]} 2026` : '—',
      lastGPS: status === 'Active' ? `${Math.floor(Math.random() * 60)} min ago` : '—',
      isBlacklisted: i % 17 === 0,
      isModified: i % 11 === 0,
      hasSOS: i % 23 === 0 && status === 'Active',
      isHighValue: amount > 60000,
      isOverdue: i % 13 === 0 && status === 'Active',
    });
  }
  return trips;
};
const allTrips = generateTrips();

/* ===== COMPONENT ===== */
const TripsManagementView = ({ onOpenTrip }) => {
  const [activeTab, setActiveTab] = useState('All Trips');
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortField, setSortField] = useState('startDateRaw');
  const [sortDir, setSortDir] = useState('desc');
  const [blacklistFilter, setBlacklistFilter] = useState('');
  const [modifiedFilter, setModifiedFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [companyFilter, setCompanyFilter] = useState('');
  const [transporterFilter, setTransporterFilter] = useState('');
  const [driverFilter, setDriverFilter] = useState('');
  const [vehicleFilter, setVehicleFilter] = useState('');
  const [routeFilter, setRouteFilter] = useState('');
  const [payStatusFilter, setPayStatusFilter] = useState('');
  const [sosFilter, setSosFilter] = useState(false);
  const perPage = 10;

  const filteredTrips = useMemo(() => {
    let result = allTrips.filter(t => {
      if (activeTab !== 'All Trips' && t.status !== activeTab) return false;
      if (blacklistFilter === 'Blacklisted' && !t.isBlacklisted) return false;
      if (blacklistFilter === 'Non-blacklisted' && t.isBlacklisted) return false;
      if (modifiedFilter === 'Modified' && !t.isModified) return false;
      if (modifiedFilter === 'Not Modified' && t.isModified) return false;
      if (statusFilter && t.status !== statusFilter) return false;
      if (companyFilter && t.company !== companyFilter) return false;
      if (transporterFilter && t.transporter !== transporterFilter) return false;
      if (driverFilter && t.driver !== driverFilter) return false;
      if (vehicleFilter && !t.vehicle.toLowerCase().includes(vehicleFilter.toLowerCase())) return false;
      if (routeFilter && !t.route.toLowerCase().includes(routeFilter.toLowerCase())) return false;
      if (payStatusFilter && t.payStatus !== payStatusFilter) return false;
      if (sosFilter && !t.hasSOS) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return t.id.toLowerCase().includes(q) || t.route.toLowerCase().includes(q) || t.company.toLowerCase().includes(q) || t.transporter.toLowerCase().includes(q);
      }
      return true;
    });
    result.sort((a, b) => {
      let vA = a[sortField], vB = b[sortField];
      if (vA < vB) return sortDir === 'asc' ? -1 : 1;
      if (vA > vB) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });
    return result;
  }, [activeTab, searchQuery, sortField, sortDir, blacklistFilter, modifiedFilter, statusFilter, companyFilter, transporterFilter, driverFilter, vehicleFilter, routeFilter, payStatusFilter, sosFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredTrips.length / perPage));
  const paginated = filteredTrips.slice((currentPage - 1) * perPage, currentPage * perPage);
  useEffect(() => { setCurrentPage(1); }, [activeTab, searchQuery, blacklistFilter, modifiedFilter, statusFilter, companyFilter, transporterFilter, driverFilter, vehicleFilter, routeFilter, payStatusFilter, sosFilter]);

  const handleSort = (field) => {
    if (sortField === field) setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    else { setSortField(field); setSortDir('asc'); }
  };
  const clearFilters = () => { setSearchQuery(''); setBlacklistFilter(''); setModifiedFilter(''); setStatusFilter(''); setCompanyFilter(''); setTransporterFilter(''); setDriverFilter(''); setVehicleFilter(''); setRouteFilter(''); setPayStatusFilter(''); setSosFilter(false); setActiveTab('All Trips'); };
  const hasFilters = searchQuery || blacklistFilter || modifiedFilter || statusFilter || companyFilter || transporterFilter || driverFilter || vehicleFilter || routeFilter || payStatusFilter || sosFilter;

  /* Tab counts */
  const counts = useMemo(() => ({
    all: allTrips.length,
    active: allTrips.filter(t => t.status === 'Active').length,
    completed: allTrips.filter(t => t.status === 'Completed').length,
    cancelled: allTrips.filter(t => t.status === 'Cancelled').length,
    stuck: allTrips.filter(t => t.status === 'Stuck / Delayed').length,
    payPending: allTrips.filter(t => t.status === 'Payment Pending').length,
    payPendingAmt: `₹${(allTrips.filter(t => t.status === 'Payment Pending').reduce((s, t) => s + t.amount, 0)).toLocaleString('en-IN')}`,
    unassigned: allTrips.filter(t => t.status === 'Unassigned').length,
  }), []);

  const tabs = [
    { key: 'All Trips', label: 'All Trips', count: counts.all },
    { key: 'Active', label: 'Active', count: counts.active },
    { key: 'Completed', label: 'Completed', count: counts.completed },
    { key: 'Cancelled', label: 'Cancelled', count: counts.cancelled },
    { key: 'Stuck / Delayed', label: 'Stuck / Delayed', count: counts.stuck },
    { key: 'Payment Pending', label: 'Payment Pending', count: counts.payPending, extra: counts.payPendingAmt },
    { key: 'Unassigned', label: 'Unassigned', count: counts.unassigned },
  ];

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)', minWidth: 0, height: '100%' }}>
      {/* Header */}
      <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '20px 24px', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
        <div>
          <h1 style={{ fontSize: 'var(--heading-xl)', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 4px 0' }}>Trips Management</h1>
          <p style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)', margin: 0 }}>Monitor and govern trip lifecycles, payments, and exceptions.</p>
        </div>
        <button style={{ padding: '10px 18px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: '0 1px 2px rgba(0,0,0,0.05)' }}
          onMouseOver={e => e.currentTarget.style.backgroundColor = 'var(--bg-color)'} onMouseOut={e => e.currentTarget.style.backgroundColor = 'var(--card-bg)'}><Download size={16} /> Export Report</button>
      </div>

      {/* Main island */}
      <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)', display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
        {/* Status Tabs */}
        <div style={{ display: 'flex', gap: '4px', padding: '0 24px', borderBottom: '1px solid var(--border-medium)', overflowX: 'auto', flexShrink: 0 }}>
          {tabs.map(tab => (
            <button key={tab.key} onClick={() => setActiveTab(tab.key)} style={{ padding: '14px 8px', border: 'none', background: 'none', cursor: 'pointer', fontSize: '13px', fontWeight: activeTab === tab.key ? '600' : '500', color: activeTab === tab.key ? 'var(--primary-blue)' : 'var(--text-muted)', borderBottom: activeTab === tab.key ? '2px solid var(--primary-blue)' : '2px solid transparent', marginRight: '12px', transition: 'all 0.2s', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: '6px' }}>
              {tab.label}
              <span style={{ fontSize: '11px', fontWeight: '700', padding: '1px 8px', borderRadius: '10px', backgroundColor: activeTab === tab.key ? 'var(--primary-light)' : 'var(--bg-color)', color: activeTab === tab.key ? 'var(--primary-blue)' : 'var(--text-lighter)' }}>{tab.count}</span>
              {tab.extra && activeTab === tab.key && <span style={{ fontSize: '10px', fontWeight: '600', color: '#EA580C', marginLeft: '2px' }}>{tab.extra}</span>}
            </button>
          ))}
        </div>

        {/* Filters */}
        <div style={{ padding: '14px 24px', display: 'flex', gap: '10px', alignItems: 'center', borderBottom: '1px solid var(--border-light)', flexShrink: 0, flexWrap: 'wrap' }}>
          <div style={{ position: 'relative', width: '280px', display: 'flex', alignItems: 'center', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px', padding: '7px 12px' }}>
            <Search size={15} color="var(--text-lighter)" />
            <input type="text" placeholder="Search Trip ID, Company, Route..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', marginLeft: '8px', fontSize: '12px', color: 'var(--text-main)' }} />
          </div>
          <div style={{ width: '1px', height: '24px', backgroundColor: 'var(--border-medium)' }} />
          <FilterDropdown label="Blacklist" value={blacklistFilter} onChange={setBlacklistFilter} options={['Blacklisted','Non-blacklisted']} />
          <FilterDropdown label="Admin Modified" value={modifiedFilter} onChange={setModifiedFilter} options={['Modified','Not Modified']} />
          <FilterDropdown label="Status" value={statusFilter} onChange={setStatusFilter} options={STATUSES} />
          <FilterDropdown label="Company" value={companyFilter} onChange={setCompanyFilter} options={COMPANIES} />
          <FilterDropdown label="Transporter" value={transporterFilter} onChange={setTransporterFilter} options={TRANSPORTERS} />
          <FilterDropdown label="Driver" value={driverFilter} onChange={setDriverFilter} options={DRIVERS} />
          <FilterDropdown label="Payment" value={payStatusFilter} onChange={setPayStatusFilter} options={PAY_STATUSES} />
          <button onClick={() => setSosFilter(!sosFilter)} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '7px 14px', borderRadius: '8px', border: sosFilter ? '1px solid #DC2626' : '1px solid var(--border-medium)', fontSize: '12px', fontWeight: sosFilter ? '600' : '500', color: sosFilter ? '#DC2626' : 'var(--text-muted)', backgroundColor: sosFilter ? '#FEF2F2' : 'var(--card-bg)', cursor: 'pointer' }}>
            🆘 SOS {sosFilter ? 'ON' : 'Off'}
          </button>
          <div style={{ flex: 1 }} />
          <button onClick={clearFilters} style={{ padding: '7px 14px', borderRadius: '8px', border: hasFilters ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)', fontSize: '12px', fontWeight: '500', color: hasFilters ? 'var(--primary-blue)' : 'var(--text-muted)', backgroundColor: hasFilters ? 'var(--primary-light)' : 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>{hasFilters && <X size={12} />} Reset</button>
          <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: '500' }}>Showing <strong>{filteredTrips.length}</strong> trips</span>
        </div>

        {/* Table Wrapper */}
        <div style={{ flex: 1, overflowX: 'auto', WebkitOverflowScrolling: 'touch', padding: '0', minHeight: 0 }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '1000px' }}>
            <thead style={{ position: 'sticky', top: 0, backgroundColor: 'var(--card-bg)', zIndex: 10 }}>
              <tr>
                <Th><SortH label="Trip ID" field="id" sf={sortField} sd={sortDir} onSort={handleSort} /></Th>
                <Th><SortH label="Route" field="route" sf={sortField} sd={sortDir} onSort={handleSort} /></Th>
                <Th><SortH label="Status" field="status" sf={sortField} sd={sortDir} onSort={handleSort} /></Th>
                <Th><SortH label="Company" field="company" sf={sortField} sd={sortDir} onSort={handleSort} /></Th>
                <Th>Driver</Th>
                <Th><SortH label="Start Date" field="startDateRaw" sf={sortField} sd={sortDir} onSort={handleSort} /></Th>
                <Th style={{ textAlign: 'center' }}>Actions</Th>
              </tr>
            </thead>
            <tbody>
              {paginated.length === 0 ? (<tr><td colSpan={7} style={{ padding: '60px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '14px' }}>No trips found matching the current filters.</td></tr>) : (
                paginated.map(trip => (
                  <tr key={trip.id} style={{ borderBottom: '1px solid var(--border-light)', transition: 'background 0.1s', cursor: 'pointer' }}
                    onMouseOver={e => e.currentTarget.style.backgroundColor = 'var(--bg-color)'} onMouseOut={e => e.currentTarget.style.backgroundColor = 'transparent'}
                    onClick={() => onOpenTrip && onOpenTrip(trip)}>
                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
                        <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--primary-blue)' }}>{trip.id}</span>
                        {trip.isBlacklisted && <RowBadge icon={<ShieldAlert size={11} />} label="Blacklisted Entity" color="#DC2626" />}
                        {trip.isModified && <RowBadge icon={<Edit3 size={11} />} label="Admin Modified" color="#D97706" />}
                        {trip.hasSOS && <RowBadge icon="🆘" label="SOS Active" color="#DC2626" />}
                        {trip.isHighValue && <RowBadge icon="💰" label="High Value" color="#7C3AED" />}
                        {trip.isOverdue && <RowBadge icon={<Clock size={11} />} label="Overdue" color="#EA580C" />}
                      </div>
                    </td>
                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <MapPin size={13} color="var(--text-lighter)" />
                        <span style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-main)' }}>{trip.route}</span>
                      </div>
                    </td>
                    <td style={{ padding: '14px 16px' }}>
                      <StatusBadge status={trip.status} />
                    </td>
                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-main)' }}>{trip.company}</div>
                      <div style={{ fontSize: '11px', color: 'var(--text-lighter)', marginTop: '2px', display: 'flex', alignItems: 'center', gap: '4px' }}><Truck size={11} /> {trip.transporter}</div>
                    </td>
                    <td style={{ padding: '14px 16px' }}>
                      <span style={{ fontSize: '13px', color: trip.driver === '—' ? 'var(--text-lighter)' : 'var(--text-main)', fontStyle: trip.driver === '—' ? 'italic' : 'normal' }}>{trip.driver}</span>
                    </td>
                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
                        <Clock size={12} color="var(--text-lighter)" />
                        <span style={{ fontSize: '13px', color: 'var(--text-main)' }}>{trip.startDate}</span>
                      </div>
                    </td>
                    <td style={{ padding: '14px 16px', textAlign: 'center' }}>
                      <button onClick={e => { e.stopPropagation(); onOpenTrip && onOpenTrip(trip); }} style={{ padding: '6px 14px', borderRadius: '6px', border: '1px solid var(--primary-blue)', backgroundColor: 'transparent', color: 'var(--primary-blue)', fontSize: '12px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.15s' }}
                        onMouseOver={e => e.currentTarget.style.backgroundColor = 'var(--primary-light)'} onMouseOut={e => e.currentTarget.style.backgroundColor = 'transparent'}>View Trip</button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div style={{ padding: '14px 24px', borderTop: '1px solid var(--border-medium)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
          <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Showing {Math.min((currentPage-1)*perPage+1, filteredTrips.length)}–{Math.min(currentPage*perPage, filteredTrips.length)} of {filteredTrips.length}</span>
          <div style={{ display: 'flex', gap: '4px' }}>
            <PgBtn disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)}>Prev</PgBtn>
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => { let p; if (totalPages <= 5) p = i + 1; else if (currentPage <= 3) p = i + 1; else if (currentPage >= totalPages - 2) p = totalPages - 4 + i; else p = currentPage - 2 + i; return <PgBtn key={p} active={currentPage === p} onClick={() => setCurrentPage(p)}>{p}</PgBtn>; })}
            <PgBtn disabled={currentPage >= totalPages} onClick={() => setCurrentPage(p => p + 1)}>Next</PgBtn>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TripsManagementView;

/* ===== SUB-COMPONENTS ===== */
const Th = ({ children, style: s }) => (<th style={{ padding: '12px 16px', textAlign: 'left', borderBottom: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', ...s }}>{children}</th>);
const SortH = ({ label, field, sf, sd, onSort }) => (<button onClick={() => onSort(field)} style={{ display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer', border: 'none', background: 'none', padding: 0, fontSize: '11px', fontWeight: '600', color: sf === field ? 'var(--primary-blue)' : 'var(--text-lighter)', textTransform: 'uppercase', letterSpacing: '0.4px' }}>{label} {sf === field ? (sd === 'asc' ? <ArrowUp size={12} /> : <ArrowDown size={12} />) : <ArrowUpDown size={11} style={{ opacity: 0.4 }} />}</button>);
const StatusBadge = ({ status }) => { const s = STATUS_COLORS[status] || STATUS_COLORS['Active']; return <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '3px 10px', borderRadius: '20px', backgroundColor: s.bg, color: s.text, fontSize: '11px', fontWeight: '600', border: `1px solid ${s.border}`, whiteSpace: 'nowrap' }}><span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: s.dot }} />{status}</span>; };
const RowBadge = ({ icon, label, color }) => (<span style={{ fontSize: '10px', color, display: 'flex', alignItems: 'center', gap: '3px', fontWeight: '500' }}>{typeof icon === 'string' ? <span style={{ fontSize: '10px' }}>{icon}</span> : icon} {label}</span>);
const PgBtn = ({ children, active, disabled, onClick }) => (<button onClick={onClick} disabled={disabled} style={{ minWidth: '30px', height: '30px', borderRadius: active ? '50%' : '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: active ? 'var(--primary-blue)' : 'transparent', color: active ? 'white' : disabled ? 'var(--text-lighter)' : 'var(--text-main)', fontSize: '12px', fontWeight: active ? '600' : '500', cursor: disabled ? 'not-allowed' : 'pointer', border: active ? 'none' : disabled ? 'none' : '1px solid var(--border-light)', padding: '0 8px' }}>{children}</button>);

const FilterDropdown = ({ label, options, value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false); const ref = useRef(null);
  useEffect(() => { const h = e => { if (ref.current && !ref.current.contains(e.target)) setIsOpen(false); }; document.addEventListener('mousedown', h); return () => document.removeEventListener('mousedown', h); }, []);
  return (<div ref={ref} style={{ position: 'relative' }}>
    <button onClick={() => setIsOpen(!isOpen)} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '7px 12px', borderRadius: '8px', border: value ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)', fontSize: '12px', fontWeight: value ? '600' : '500', color: value ? 'var(--primary-blue)' : 'var(--text-muted)', backgroundColor: value ? 'var(--primary-light)' : 'var(--card-bg)', cursor: 'pointer', transition: 'all 0.15s', whiteSpace: 'nowrap' }}>{value || label} <ChevronDown size={12} /></button>
    {isOpen && (<div style={{ position: 'absolute', top: '38px', left: 0, zIndex: 30, width: 'max-content', minWidth: '160px', backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', borderRadius: '10px', boxShadow: 'var(--shadow-lg)', padding: '4px', maxHeight: '280px', overflowY: 'auto' }}>
      <button onClick={() => { onChange(''); setIsOpen(false); }} style={{ width: '100%', textAlign: 'left', padding: '7px 12px', fontSize: '12px', color: 'var(--text-lighter)', borderRadius: '6px', cursor: 'pointer', backgroundColor: 'transparent' }} onMouseOver={e => e.currentTarget.style.backgroundColor = 'var(--bg-color)'} onMouseOut={e => e.currentTarget.style.backgroundColor = 'transparent'}>Clear</button>
      {options.map(o => (<button key={o} onClick={() => { onChange(o); setIsOpen(false); }} style={{ width: '100%', textAlign: 'left', padding: '7px 12px', fontSize: '12px', fontWeight: o === value ? '600' : '400', color: o === value ? 'var(--primary-blue)' : 'var(--text-main)', backgroundColor: o === value ? 'var(--primary-light)' : 'transparent', borderRadius: '6px', cursor: 'pointer' }} onMouseOver={e => { if (o !== value) e.currentTarget.style.backgroundColor = 'var(--bg-color)'; }} onMouseOut={e => { if (o !== value) e.currentTarget.style.backgroundColor = 'transparent'; }}>{o}</button>))}
    </div>)}
  </div>);
};
