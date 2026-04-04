import React, { useState, useMemo, useRef, useEffect } from 'react';
import { Plus, Filter, Search, ChevronLeft, ChevronRight, ChevronDown, Edit3, Trash2, ArrowUpDown, ArrowUp, ArrowDown, X, User, Star } from 'lucide-react';
import { ListingTableLayout, TopFilterBar, PaginationStrip, StandardTable, StandardThead, StandardTh, StandardTr, StandardTd } from '../components/StandardTableLayout';
import EditableStatCard from '../components/EditableStatCard';

const STAT_OPTIONS = ['Total Drivers', 'Active Drivers', 'Inactive Drivers', 'Suspended Drivers', 'Blocked Drivers', 'Avg Rating', 'New This Month', 'Verified Drivers'];
const STATUSES = ['Active', 'Inactive', 'Suspended', 'Blocked', 'Pending'];
const KYC_STATUSES = ['Approved', 'Pending', 'Rejected'];
const DL_EXPIRY_OPTIONS = ['All', 'Valid', 'Expired', 'Near Expiry'];
const STATUS_COLORS = {
  Active: { dot: 'var(--semantic-success-text)', text: 'var(--semantic-success-text)' },
  Inactive: { dot: 'var(--text-lighter)', text: 'var(--text-muted)' },
  Suspended: { dot: '#EA580C', text: '#EA580C' },
  Blocked: { dot: 'var(--semantic-error-text)', text: 'var(--semantic-error-text)' },
  Pending: { dot: '#D97706', text: '#D97706' },
};
const KYC_BADGE = {
  Approved: { bg: '#DCFCE7', color: '#15803D', label: 'KYC Verified' },
  Pending: { bg: '#FEF3C7', color: '#D97706', label: 'KYC Pending' },
  Rejected: { bg: '#FEF2F2', color: '#DC2626', label: 'KYC Rejected' },
};
const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];

const transporterNames = ['RoadKing Transport','FastFreight Ltd','SafeMover Inc','Independent','QuickHaul Solutions','Elite Carrier','Independent','TransNation India'];
const driverNames = ['Rajesh Kumar','Suresh Babu','Amit Singh','Vikram Rathore','Mohan Das','Sunil Yadav','Mahesh Patil','Dinesh Kumar','Ramesh Rao','Anil Sharma'];
const phones = ['+91 98450 12345','+91 87654 09876','+91 91234 50987','+91 99887 76655','+91 88776 65544'];

const generateDrivers = () => {
  const data = [];
  for (let i = 0; i < 60; i++) {
    data.push({
      id: i + 1,
      name: driverNames[i % 10],
      phone: phones[i % 5],
      transporter: transporterNames[i % 8],
      rating: (3.0 + Math.random() * 2).toFixed(1),
      kycStatus: KYC_STATUSES[i % 3 === 0 ? 0 : (i % 5 === 0 ? 2 : (i % 2 === 0 ? 0 : 1))],
      status: ['Active','Active','Inactive','Active','Suspended','Active','Blocked','Active','Pending','Active'][i % 10],
      createdDate: new Date(2026, i % 6, ((i * 3) % 28) + 1),
      dlExpiry: ['Valid','Valid','Expired','Valid','Near Expiry','Valid','Valid','Expired'][i % 8],
      type: 'Heavy Vehicle Driver',
      hasExpiredDocs: i % 8 === 0,
    });
  }
  return data;
};
const allDrivers = generateDrivers();

const DriverListingPage = ({ onOpenDriver }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortField, setSortField] = useState(null);
  const [sortDir, setSortDir] = useState('asc');
  const [fromMonth, setFromMonth] = useState('');
  const [toMonth, setToMonth] = useState('');
  const [kycFilter, setKycFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [dlFilter, setDlFilter] = useState('All');
  const [quickTab, setQuickTab] = useState('all');
  const perPage = 10;

  const filteredDrivers = useMemo(() => {
    let result = allDrivers.filter(d => {
      if (searchQuery) { const q = searchQuery.toLowerCase(); if (!d.name.toLowerCase().includes(q) && !d.phone.includes(q)) return false; }
      if (fromMonth && d.createdDate.getMonth() < MONTHS.indexOf(fromMonth)) return false;
      if (toMonth && d.createdDate.getMonth() > MONTHS.indexOf(toMonth)) return false;
      if (kycFilter && d.kycStatus !== kycFilter) return false;
      if (statusFilter && d.status !== statusFilter) return false;
      if (dlFilter !== 'All' && d.dlExpiry !== dlFilter) return false;
      if (quickTab === 'verified' && d.kycStatus !== 'Approved') return false;
      if (quickTab === 'expiredDocs' && !d.hasExpiredDocs) return false;
      return true;
    });
    if (sortField === 'name') result = [...result].sort((a, b) => sortDir === 'asc' ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name));
    else if (sortField === 'rating') result = [...result].sort((a, b) => sortDir === 'asc' ? parseFloat(a.rating) - parseFloat(b.rating) : parseFloat(b.rating) - parseFloat(a.rating));
    else if (sortField === 'status') {
      const order = { Active: 0, Pending: 1, Inactive: 2, Suspended: 3, Blocked: 4 };
      result = [...result].sort((a, b) => sortDir === 'asc' ? order[a.status] - order[b.status] : order[b.status] - order[a.status]);
    }
    return result;
  }, [searchQuery, fromMonth, toMonth, kycFilter, statusFilter, dlFilter, quickTab, sortField, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filteredDrivers.length / perPage));
  const paginatedDrivers = filteredDrivers.slice((currentPage - 1) * perPage, currentPage * perPage);

  const handleSort = (field) => {
    if (sortField === field) { if (sortDir === 'asc') setSortDir('desc'); else { setSortField(null); setSortDir('asc'); } }
    else { setSortField(field); setSortDir('asc'); }
    setCurrentPage(1);
  };
  const clearFilters = () => { setFromMonth(''); setToMonth(''); setSearchQuery(''); setKycFilter(''); setStatusFilter(''); setDlFilter('All'); setQuickTab('all'); setCurrentPage(1); };
  const hasFilters = fromMonth || toMonth || searchQuery || kycFilter || statusFilter || dlFilter !== 'All' || quickTab !== 'all';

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

  const SortHeader = ({ field, label }) => (
    <div style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }} onClick={() => handleSort(field)}>
      <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-lighter)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{label}</span>
      {sortField === field ? (sortDir === 'asc' ? <ArrowUp size={14} color="var(--primary-blue)"/> : <ArrowDown size={14} color="var(--primary-blue)"/>) : <ArrowUpDown size={14} color="var(--text-lighter)"/>}
    </div>
  );

  const quickTabs = [{ key: 'all', label: 'All Drivers' }, { key: 'verified', label: 'Verified Drivers' }, { key: 'expiredDocs', label: 'Expired Docs' }];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)' }}>
      <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '16px 24px', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: 'linear-gradient(135deg, #3E63DD, #5E81F4)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(62,99,221,0.25)' }}><User size={20} color="white" /></div>
          <div><h1 style={{ fontSize: 'var(--heading-xl)', fontWeight: '700', color: 'var(--text-main)', lineHeight: '1.2' }}>All Drivers</h1>
            <p style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)', marginTop: '2px' }}>Manage registered drivers, review KYC, and oversee compliance.</p></div>
        </div>
        <button style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px', backgroundColor: 'var(--primary-blue)', color: 'var(--card-bg)', borderRadius: '10px', fontWeight: '600', fontSize: 'var(--body-md)', boxShadow: '0 2px 8px rgba(37,99,235,0.25)', transition: 'all 0.2s', cursor: 'pointer' }}
          onMouseOver={e => e.currentTarget.style.backgroundColor = 'var(--primary-hover)'} onMouseOut={e => e.currentTarget.style.backgroundColor = 'var(--primary-blue)'}>
          Add new Driver <Plus size={16} />
        </button>
      </div>

      <div style={{ display: 'flex', gap: 'var(--island-gap)', flexShrink: 0 }}>
        {stats.map((stat, idx) => (<EditableStatCard key={idx} label={stat.label} value={stat.value} icon={stat.icon} options={STAT_OPTIONS} onChangeLabel={nl => handleStatChange(idx, nl)} activeStats={stats.map(s => s.label)} />))}
      </div>

      <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)', display: 'flex', padding: '0 24px', flexShrink: 0 }}>
        {quickTabs.map(tab => (<button key={tab.key} onClick={() => { setQuickTab(tab.key); setCurrentPage(1); }} style={{ padding: '12px 20px', fontSize: '12.5px', fontWeight: quickTab === tab.key ? '600' : '500', color: quickTab === tab.key ? 'var(--primary-blue)' : 'var(--text-muted)', backgroundColor: 'transparent', border: 'none', borderBottom: `2px solid ${quickTab === tab.key ? 'var(--primary-blue)' : 'transparent'}`, cursor: 'pointer', transition: 'all 0.15s', whiteSpace: 'nowrap' }}>{tab.label}</button>))}
      </div>

      <ListingTableLayout
        filters={<TopFilterBar resultCount={filteredDrivers.length} searchQuery={searchQuery} onSearchChange={q => { setSearchQuery(q); setCurrentPage(1); }} searchPlaceholder="Search by name or mobile...">
          <MonthPicker label="From" value={fromMonth} onChange={v => { setFromMonth(v); setCurrentPage(1); }} />
          <MonthPicker label="To" value={toMonth} onChange={v => { setToMonth(v); setCurrentPage(1); }} />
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
          <StandardTh><SortHeader field="name" label="Driver Name" /></StandardTh>
          <StandardTh>Registered Mobile</StandardTh>
          <StandardTh>Associated Transporter</StandardTh>
          <StandardTh><SortHeader field="rating" label="Avg Rating" /></StandardTh>
          <StandardTh>KYC Status</StandardTh>
          <StandardTh><SortHeader field="status" label="Account Status" /></StandardTh>
          <StandardTh><span /></StandardTh>
        </tr></StandardThead>
        <tbody>
          {paginatedDrivers.length === 0 ? (<tr><td colSpan={7} style={{ padding: '60px 24px', textAlign: 'center' }}><p style={{ fontSize: 'var(--heading-md)', color: 'var(--text-lighter)', fontWeight: '500' }}>No drivers found</p></td></tr>) : (
            paginatedDrivers.map(d => {
              const kyc = KYC_BADGE[d.kycStatus];
              return (<StandardTr key={d.id} onClick={() => onOpenDriver(d)}>
                <StandardTd><span style={{ fontSize: 'var(--body-md)', color: 'var(--text-main)', fontWeight: '500' }}>{d.name}</span></StandardTd>
                <StandardTd><span style={{ fontSize: 'var(--body-md)', color: 'var(--text-main)' }}>{d.phone}</span></StandardTd>
                <StandardTd><span style={{ fontSize: 'var(--body-md)', color: d.transporter === 'Independent' ? '#7C3AED' : 'var(--text-main)', fontWeight: d.transporter === 'Independent' ? '600' : '400', fontStyle: d.transporter === 'Independent' ? 'italic' : 'normal' }}>{d.transporter}</span></StandardTd>
                <StandardTd><div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Star size={13} color="#F59E0B" fill="#F59E0B" /><span style={{ fontSize: 'var(--body-md)', color: 'var(--text-main)', fontWeight: '500' }}>{d.rating}</span></div></StandardTd>
                <StandardTd><span style={{ fontSize: '10px', fontWeight: '600', padding: '3px 10px', borderRadius: '20px', backgroundColor: kyc.bg, color: kyc.color, letterSpacing: '0.2px' }}>{kyc.label}</span></StandardTd>
                <StandardTd><div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: STATUS_COLORS[d.status]?.dot || '#64748B' }} /><span style={{ fontSize: 'var(--body-md)', color: STATUS_COLORS[d.status]?.text || '#64748B', fontWeight: '500' }}>{d.status}</span></div></StandardTd>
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
const MonthPicker = ({ label, value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false); const ref = useRef(null);
  useEffect(() => { const h = e => { if (ref.current && !ref.current.contains(e.target)) setIsOpen(false); }; document.addEventListener('mousedown', h); return () => document.removeEventListener('mousedown', h); }, []);
  return (<div ref={ref} style={{ position: 'relative' }}>
    <button onClick={() => setIsOpen(!isOpen)} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '10px', border: value ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)', fontSize: 'var(--body-sm)', fontWeight: value ? '600' : '500', color: value ? 'var(--primary-blue)' : 'var(--text-muted)', backgroundColor: value ? 'var(--primary-light)' : 'var(--card-bg)', cursor: 'pointer', transition: 'all 0.2s', minWidth: '100px', justifyContent: 'space-between' }}>{value || label} <ChevronDown size={14} /></button>
    {isOpen && (<div style={{ position: 'absolute', top: '44px', left: 0, zIndex: 20, width: '160px', backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', borderRadius: '12px', boxShadow: 'var(--shadow-md)', padding: '6px', maxHeight: '240px', overflowY: 'auto' }}>
      {MONTHS.map(m => (<button key={m} onClick={() => { onChange(m); setIsOpen(false); }} style={{ width: '100%', textAlign: 'left', padding: '8px 12px', fontSize: 'var(--body-sm)', fontWeight: m === value ? '600' : '400', color: m === value ? 'var(--primary-blue)' : 'var(--text-main)', backgroundColor: m === value ? 'var(--primary-light)' : 'transparent', borderRadius: '8px', cursor: 'pointer' }}
        onMouseOver={e => { if (m !== value) e.currentTarget.style.backgroundColor = 'var(--bg-color)'; }} onMouseOut={e => { if (m !== value) e.currentTarget.style.backgroundColor = 'transparent'; }}>{m} 2026</button>))}
    </div>)}
  </div>);
};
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
