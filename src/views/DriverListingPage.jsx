import React, { useState, useMemo, useRef, useEffect } from 'react';
import { ListingTableLayout, TopFilterBar, PaginationStrip, StandardTable, StandardThead, StandardTh, StandardTr, StandardTd, SortableHeader } from '../components/StandardTableLayout';
import { Plus, Filter, Search, ChevronDown, Edit3, Trash2, ArrowUpDown, ArrowUp, ArrowDown, X, User, Star } from 'lucide-react';
import EditableStatCard from '../components/EditableStatCard';
import DatePicker from '../components/DatePicker';

const STAT_OPTIONS = ['Total Drivers', 'Active Drivers', 'Inactive Drivers', 'Suspended Drivers', 'Blocked Drivers', 'Avg Rating', 'New This Month', 'Verified Drivers'];
const STATUSES = ['Active', 'Inactive', 'Suspended', 'Blocked', 'Pending'];
const KYC_STATUSES = ['Pending', 'Approved', 'Rejected', 'Resubmitted'];
const DL_EXPIRY_OPTIONS = ['All', 'Valid', 'Expired', 'Near Expiry'];
const STATUS_COLORS = {
  Active: { dot: 'var(--semantic-success-text)', text: 'var(--semantic-success-text)' },
  Inactive: { dot: 'var(--text-lighter)', text: 'var(--text-muted)' },
  Suspended: { dot: 'var(--semantic-warning-text)', text: 'var(--semantic-warning-text)' },
  Blocked: { dot: 'var(--semantic-error-text)', text: 'var(--semantic-error-text)' },
  Pending: { dot: 'var(--semantic-warning-text)', text: 'var(--semantic-warning-text)' },
};
const KYC_BADGE = {
  Approved:    { bg: 'var(--semantic-success-bg)', color: 'var(--semantic-success-text)', border: 'var(--semantic-success-border)', label: 'KYC Verified' },
  Pending:     { bg: 'var(--semantic-warning-bg)', color: 'var(--semantic-warning-text)', border: 'var(--semantic-warning-border)', label: 'KYC Pending' },
  Rejected:    { bg: 'var(--semantic-error-bg)', color: 'var(--semantic-error-text)', border: 'var(--semantic-error-border)', label: 'KYC Rejected' },
  Resubmitted: { bg: 'var(--semantic-info-bg)', color: 'var(--semantic-info-text)', border: 'var(--semantic-info-border)', label: 'KYC Resubmitted' },
};
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

const transporterNames = ['RoadKing Transport','FastFreight Ltd','SafeMover Inc','Independent','QuickHaul Solutions','Elite Carrier','Independent','TransNation India'];
const driverNames = ['Rajesh Kumar','Suresh Babu','Amit Singh','Vikram Rathore','Mohan Das','Sunil Yadav','Mahesh Patil','Dinesh Kumar','Ramesh Rao','Anil Sharma'];
const phones = ['+91 98450 12345','+91 87654 09876','+91 91234 50987','+91 99887 76655','+91 88776 65544'];

const generateDrivers = () => {
  const data = [];
  for (let i = 0; i < 60; i++) {
    const createdDate = new Date(2025, i % 6, ((i * 3) % 28) + 1);
    const lastActive = new Date(2026, 2, Math.floor(Math.random() * 28) + 1);
    data.push({
      id: i + 1,
      name: driverNames[i % 10],
      phone: phones[i % 5],
      transporter: transporterNames[i % 8],
      transporterId: (i % 8) + 1,
      totalTrips: 10 + Math.floor(Math.random() * 150),
      rating: (3.0 + Math.random() * 2).toFixed(1),
      kycStatus: KYC_STATUSES[i % 3 === 0 ? 0 : (i % 5 === 0 ? 2 : (i % 2 === 0 ? 0 : 1))],
      status: ['Active','Active','Inactive','Active','Suspended','Active','Blocked','Active','Pending','Active'][i % 10],
      createdDate,
      lastActiveOn: lastActive,
      dlExpiry: ['Valid','Valid','Expired','Valid','Near Expiry','Valid','Valid','Expired'][i % 8],
      type: 'Heavy Vehicle Driver',
      hasExpiredDocs: i % 8 === 0,
    });
  }
  return data;
};
const allDrivers = generateDrivers();

const DriverListingPage = ({ onOpenDriver, onOpenTransporter }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortField, setSortField] = useState(null);
  const [sortDir, setSortDir] = useState('asc');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [kycFilter, setKycFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [dlFilter, setDlFilter] = useState('All');
  const [quickTab, setQuickTab] = useState('all');
  const perPage = 10;

  const filteredDrivers = useMemo(() => {
    let result = allDrivers.filter(d => {
      if (searchQuery) { const q = searchQuery.toLowerCase(); if (!d.name.toLowerCase().includes(q) && !d.phone.includes(q)) return false; }
      if (dateFrom) {
        const from = new Date(dateFrom);
        if (d.createdDate < from) return false;
      }
      if (dateTo) {
        const to = new Date(dateTo);
        to.setHours(23, 59, 59);
        if (d.createdDate > to) return false;
      }
      if (kycFilter && d.kycStatus !== kycFilter) return false;
      if (statusFilter && d.status !== statusFilter) return false;
      if (dlFilter !== 'All' && d.dlExpiry !== dlFilter) return false;
      
      // Quick tabs
      if (quickTab === 'pendingKyc' && d.kycStatus !== 'Pending') return false;
      if (quickTab === 'approved' && d.kycStatus !== 'Approved') return false;
      if (quickTab === 'blocked' && d.status !== 'Suspended' && d.status !== 'Blocked') return false;
      if (quickTab === 'expired' && !d.hasExpiredDocs) return false;
      
      return true;
    });
    if (sortField === 'name') result = [...result].sort((a, b) => sortDir === 'asc' ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name));
    else if (sortField === 'rating') result = [...result].sort((a, b) => sortDir === 'asc' ? parseFloat(a.rating) - parseFloat(b.rating) : parseFloat(b.rating) - parseFloat(a.rating));
    else if (sortField === 'status') {
      const order = { Active: 0, Pending: 1, Inactive: 2, Suspended: 3, Blocked: 4 };
      result = [...result].sort((a, b) => sortDir === 'asc' ? order[a.status] - order[b.status] : order[b.status] - order[a.status]);
    }
    return result;
  }, [searchQuery, dateFrom, dateTo, kycFilter, statusFilter, dlFilter, quickTab, sortField, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filteredDrivers.length / perPage));
  const paginatedDrivers = filteredDrivers.slice((currentPage - 1) * perPage, currentPage * perPage);

  const handleSort = (field) => {
    if (sortField === field) { if (sortDir === 'asc') setSortDir('desc'); else { setSortField(null); setSortDir('asc'); } }
    else { setSortField(field); setSortDir('asc'); }
    setCurrentPage(1);
  };
  const clearFilters = () => { setDateFrom(''); setDateTo(''); setSearchQuery(''); setKycFilter(''); setStatusFilter(''); setDlFilter('All'); setQuickTab('all'); setCurrentPage(1); };
  const hasFilters = dateFrom || dateTo || searchQuery || kycFilter || statusFilter || dlFilter !== 'All' || quickTab !== 'all';

  const [stats, setStats] = useState([
    { label: 'Total Drivers', value: allDrivers.length, icon: '👨‍✈️' },
    { label: 'Active Drivers', value: allDrivers.filter(d => d.status === 'Active').length, icon: '✅' },
    { label: 'Avg Rating', value: (allDrivers.reduce((s, d) => s + parseFloat(d.rating), 0) / allDrivers.length).toFixed(1), icon: '⭐' },
    { label: 'Verified Drivers', value: allDrivers.filter(d => d.kycStatus === 'Approved').length, icon: '✔️' },
  ]);
  const handleStatChange = (index, newLabel) => {
    const newStats = [...stats];
    const mv = { 'Total Drivers': allDrivers.length, 'Active Drivers': allDrivers.filter(d => d.status === 'Active').length, 'Inactive Drivers': allDrivers.filter(d => d.status === 'Inactive').length, 'Suspended Drivers': allDrivers.filter(d => d.status === 'Suspended').length, 'Blocked Drivers': allDrivers.filter(d => d.status === 'Blocked').length, 'Avg Rating': (allDrivers.reduce((s, d) => s + parseFloat(d.rating), 0) / allDrivers.length).toFixed(1), 'New This Month': allDrivers.filter(d => d.createdDate.getMonth() === new Date().getMonth()).length, 'Verified Drivers': allDrivers.filter(d => d.kycStatus === 'Approved').length };
    const mi = { 'Total Drivers': '👨‍✈️', 'Active Drivers': '✅', 'Inactive Drivers': '⏸️', 'Suspended Drivers': '🚫', 'Blocked Drivers': '🔴', 'Avg Rating': '⭐', 'New This Month': '🆕', 'Verified Drivers': '✔️' };
    newStats[index] = { label: newLabel, value: mv[newLabel] || 0, icon: mi[newLabel] || '👨‍✈️' };
    setStats(newStats);
  };

  const quickTabs = [
    { key: 'all', label: 'All Drivers' },
    { key: 'pendingKyc', label: 'Pending KYC' },
    { key: 'approved', label: 'Approved' },
    { key: 'blocked', label: 'Blocked / Suspended' },
    { key: 'expired', label: 'Expired Documents' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)' }}>
      <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '16px 24px', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'linear-gradient(135deg, #3E63DD, #5E81F4)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(62,99,221,0.25)' }}><User size={20} color="white" /></div>
          <div><h1 style={{ fontSize: 'var(--heading-xl)', fontWeight: '700', color: 'var(--text-main)', lineHeight: '1.2' }}>All Drivers</h1>
            <p style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)', marginTop: '2px' }}>Manage registered drivers, review KYC, and oversee compliance.</p></div>
        </div>
        <button style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px', backgroundColor: 'var(--primary-blue)', color: 'var(--card-bg)', borderRadius: '10px', fontWeight: '600', fontSize: 'var(--body-md)', boxShadow: '0 2px 8px rgba(37,99,235,0.25)', transition: 'all 0.2s', cursor: 'pointer', border: 'none' }}
          onMouseOver={e => e.currentTarget.style.backgroundColor = 'var(--primary-hover)'} onMouseOut={e => e.currentTarget.style.backgroundColor = 'var(--primary-blue)'}>
          Add new Driver <Plus size={16} />
        </button>
      </div>

      <div style={{ display: 'flex', gap: 'var(--island-gap)', flexShrink: 0 }}>
        {stats.map((stat, idx) => (<EditableStatCard key={idx} label={stat.label} value={stat.value} icon={stat.icon} options={STAT_OPTIONS} onChangeLabel={nl => handleStatChange(idx, nl)} activeStats={stats.map(s => s.label)} />))}
      </div>

      {/* Quick Filter Tabs */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)',
        padding: '6px', border: '1px solid var(--border-medium)',
        display: 'flex', gap: '4px', flexShrink: 0
      }}>
        {quickTabs.map(tab => (
          <button
            key={tab.key}
            onClick={() => { setQuickTab(tab.key); setCurrentPage(1); }}
            style={{
              flex: 1, padding: '10px 16px', borderRadius: '10px', border: 'none',
              fontSize: '13px', fontWeight: quickTab === tab.key ? '600' : '500',
              color: quickTab === tab.key ? 'var(--primary-blue)' : 'var(--text-muted)',
              backgroundColor: quickTab === tab.key ? 'var(--primary-light)' : 'transparent',
              cursor: 'pointer', transition: 'all 0.2s', whiteSpace: 'nowrap'
            }}
            onMouseOver={(e) => { if (quickTab !== tab.key) e.currentTarget.style.backgroundColor = 'var(--bg-color)'; }}
            onMouseOut={(e) => { if (quickTab !== tab.key) e.currentTarget.style.backgroundColor = 'transparent'; }}
          >
            {tab.label}
            {tab.key !== 'all' && (
              <span style={{
                marginLeft: '6px', fontSize: '11px', fontWeight: '700',
                padding: '1px 6px', borderRadius: '8px',
                backgroundColor: quickTab === tab.key ? 'var(--primary-blue)' : 'var(--bg-color)',
                color: quickTab === tab.key ? 'white' : 'var(--text-lighter)'
              }}>
                {tab.key === 'pendingKyc' ? allDrivers.filter(d => d.kycStatus === 'Pending').length :
                 tab.key === 'approved' ? allDrivers.filter(d => d.kycStatus === 'Approved').length :
                 tab.key === 'blocked' ? allDrivers.filter(d => d.status === 'Suspended' || d.status === 'Blocked').length :
                 allDrivers.filter(d => d.hasExpiredDocs).length}
              </span>
            )}
          </button>
        ))}
      </div>

      <ListingTableLayout
        filters={<TopFilterBar resultCount={filteredDrivers.length} searchQuery={searchQuery} onSearchChange={q => { setSearchQuery(q); setCurrentPage(1); }} searchPlaceholder="Search by name or mobile...">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <DatePicker value={dateFrom} onChange={v => { setDateFrom(v); setCurrentPage(1); }} placeholder="Start Date" />
            <span style={{ fontSize: '14px', color: 'var(--text-muted)', fontWeight: '500', padding: '0 4px' }}>to</span>
            <DatePicker value={dateTo} onChange={v => { setDateTo(v); setCurrentPage(1); }} placeholder="End Date" />
          </div>
          <DropdownFilter label="KYC Status" value={kycFilter} options={KYC_STATUSES} onChange={v => { setKycFilter(v); setCurrentPage(1); }} />
          <DropdownFilter label="Account Status" value={statusFilter} options={['Active','Inactive','Suspended','Blocked','Pending']} onChange={v => { setStatusFilter(v); setCurrentPage(1); }} />
          <DropdownFilter label="DL Expiry" value={dlFilter === 'All' ? '' : dlFilter} options={['Valid','Expired','Near Expiry']} onChange={v => { setDlFilter(v || 'All'); setCurrentPage(1); }} />
          <button onClick={clearFilters} style={{ padding: '6px 14px', borderRadius: '8px', border: hasFilters ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)', fontSize: '13px', fontWeight: '500', color: hasFilters ? 'var(--primary-blue)' : 'var(--text-muted)', backgroundColor: hasFilters ? 'var(--primary-light)' : 'transparent', cursor: 'pointer', transition: 'all 0.2s', display: 'flex', alignItems: 'center', gap: '4px' }}>
            {hasFilters && <X size={12} />} Clear All
          </button>
        </TopFilterBar>}
        pagination={<PaginationStrip currentPage={currentPage} totalResults={filteredDrivers.length} resultsPerPage={perPage} onPageChange={setCurrentPage} />}
      >
        <StandardTable><StandardThead><tr>
          <SortableHeader label="Driver Name" field="name" sortField={sortField} sortDir={sortDir} onSort={handleSort} />
          <StandardTh>Registered Number</StandardTh>
          <StandardTh>Associated Transporter</StandardTh>
          <SortableHeader label="Total Trips" field="trips" sortField={sortField} sortDir={sortDir} onSort={handleSort} />
          <SortableHeader label="Avg Rating" field="rating" sortField={sortField} sortDir={sortDir} onSort={handleSort} />
          <StandardTh>KYC Status</StandardTh>
          <StandardTh>Created Date</StandardTh>
          <StandardTh>Last Active</StandardTh>
          <StandardTh><span /></StandardTh>
        </tr></StandardThead>
        <tbody>
          {paginatedDrivers.length === 0 ? (<tr><td colSpan={7} style={{ padding: '60px 24px', textAlign: 'center' }}><p style={{ fontSize: 'var(--heading-md)', color: 'var(--text-lighter)', fontWeight: '500' }}>No drivers found</p></td></tr>) : (
            paginatedDrivers.map(d => {
              const kyc = KYC_BADGE[d.kycStatus];
              return (<StandardTr key={d.id} onClick={() => onOpenDriver(d)}>
                <StandardTd><span style={{ fontSize: 'var(--body-md)', color: 'var(--text-main)', fontWeight: '600' }}>{d.name}</span></StandardTd>
                <StandardTd><span style={{ fontSize: 'var(--body-md)', color: 'var(--text-main)' }}>{d.phone}</span></StandardTd>
                <StandardTd>
                  <button 
                    onClick={(e) => { 
                      e.stopPropagation(); 
                      onOpenTransporter && onOpenTransporter({ id: d.transporterId, name: d.transporter, type: 'Logistics Partner' }); 
                    }}
                    style={{ 
                      background: 'none', border: 'none', padding: 0, 
                      color: 'var(--primary-blue)', fontWeight: '600', cursor: 'pointer',
                      fontSize: 'var(--body-md)', textDecoration: 'underline'
                    }}
                  >
                    {d.transporter}
                  </button>
                </StandardTd>
                <StandardTd><span style={{ fontSize: 'var(--body-md)', color: 'var(--text-main)', fontWeight: '600' }}>{d.totalTrips}</span></StandardTd>
                <StandardTd><div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Star size={13} color="#F59E0B" fill="#F59E0B" /><span style={{ fontSize: 'var(--body-md)', color: 'var(--text-main)', fontWeight: '500' }}>{d.rating}</span></div></StandardTd>
                <StandardTd>
                  <span style={{ fontSize: '10px', fontWeight: '600', padding: '3px 10px', borderRadius: '12px', 
                    backgroundColor: kyc.bg, color: kyc.color, border: `1px solid ${kyc.border}` 
                  }}>{kyc.label}</span>
                </StandardTd>
                <StandardTd><span style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)' }}>{d.createdDate.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</span></StandardTd>
                <StandardTd><span style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)' }}>{d.lastActiveOn.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</span></StandardTd>
                <StandardTd><div className="row-actions" style={{ display: 'flex', alignItems: 'center', gap: '6px', justifyContent: 'flex-end' }}>
                  <button style={{ padding: '8px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-sm)' }}><Edit3 size={16} /></button>
                  <button style={{ padding: '8px', borderRadius: '8px', border: '1px solid var(--semantic-error-bg)', backgroundColor: 'var(--semantic-error-bg)', color: 'var(--semantic-error-text)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-sm)' }}><Trash2 size={16} /></button>
                </div></StandardTd>
              </StandardTr>);
            })
          )}
        </tbody></StandardTable>
      </ListingTableLayout>
    </div>
  );
};

/* -------- Sub Components -------- */
const DropdownFilter = ({ label, value, options, onChange }) => {
  const [isOpen, setIsOpen] = useState(false); const ref = useRef(null);
  useEffect(() => { const h = e => { if (ref.current && !ref.current.contains(e.target)) setIsOpen(false); }; document.addEventListener('mousedown', h); return () => document.removeEventListener('mousedown', h); }, []);
  return (<div ref={ref} style={{ position: 'relative' }}>
    <button onClick={() => setIsOpen(!isOpen)} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '10px', border: value ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)', fontSize: 'var(--body-sm)', fontWeight: value ? '600' : '500', color: value ? 'var(--primary-blue)' : 'var(--text-muted)', backgroundColor: value ? 'var(--primary-light)' : 'var(--card-bg)', cursor: 'pointer', transition: 'all 0.2s', minWidth: '100px', justifyContent: 'space-between' }}>{value || label} <ChevronDown size={14} /></button>
    {isOpen && (<div style={{ position: 'absolute', top: '44px', left: 0, zIndex: 20, width: '170px', backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', borderRadius: '12px', boxShadow: 'var(--shadow-md)', padding: '6px' }}>
      <button onClick={() => { onChange(''); setIsOpen(false); }} style={{ width: '100%', textAlign: 'left', padding: '8px 12px', fontSize: 'var(--body-sm)', color: 'var(--text-muted)', backgroundColor: 'transparent', borderRadius: '8px', cursor: 'pointer' }}>All</button>
      {options.map(o => (<button key={o} onClick={() => { onChange(o); setIsOpen(false); }} style={{ width: '100%', textAlign: 'left', padding: '8px 12px', fontSize: 'var(--body-sm)', fontWeight: o === value ? '600' : '400', color: o === value ? 'var(--primary-blue)' : 'var(--text-main)', backgroundColor: o === value ? 'var(--primary-light)' : 'transparent', borderRadius: '8px', cursor: 'pointer' }}
        onMouseOver={e => { if (o !== value) e.currentTarget.style.backgroundColor = 'var(--bg-color)'; }} onMouseOut={e => { if (o !== value) e.currentTarget.style.backgroundColor = 'transparent'; }}>{o}</button>))}
    </div>)}
  </div>);
};

export default DriverListingPage;
