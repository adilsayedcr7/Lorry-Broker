import React, { useState, useMemo, useRef, useEffect } from 'react';
import { ListingTableLayout, TopFilterBar, PaginationStrip, StandardTable, StandardThead, StandardTh, StandardTr, StandardTd } from '../components/StandardTableLayout';
import { Plus, Filter, Search, ChevronLeft, ChevronRight, ChevronDown, Edit3, Trash2, ArrowUpDown, ArrowUp, ArrowDown, X, Building2, Pencil, Star, Calendar } from 'lucide-react';
import EditableStatCard from '../components/EditableStatCard';

const STAT_OPTIONS = ['Total Companies', 'Active Companies', 'Inactive Companies', 'Suspended Companies', 'Total Trips', 'Avg Rating', 'New This Month', 'Verified Companies'];

const KYC_STATUSES = ['Pending', 'Approved', 'Rejected', 'Resubmitted'];
const KYC_STATUS_COLORS = {
  Pending:     { bg: '#FFF7ED', text: '#EA580C', border: '#FDBA74' },
  Approved:    { bg: '#F0FDF4', text: '#16A34A', border: '#86EFAC' },
  Rejected:    { bg: '#FEF2F2', text: '#DC2626', border: '#FCA5A5' },
  Resubmitted: { bg: '#EFF6FF', text: '#2563EB', border: '#93C5FD' },
};

const ACCOUNT_STATUSES = ['Active', 'Inactive', 'Suspended', 'Blocked'];
const ACCOUNT_STATUS_COLORS = {
  Active:    { dot: 'var(--semantic-success-text)', text: 'var(--semantic-success-text)' },
  Inactive:  { dot: 'var(--text-lighter)', text: 'var(--text-muted)' },
  Suspended: { dot: '#EA580C', text: '#EA580C' },
  Blocked:   { dot: 'var(--semantic-error-text)', text: 'var(--semantic-error-text)' },
};

const QUICK_FILTERS = [
  { key: 'all', label: 'All Companies' },
  { key: 'pendingKyc', label: 'Pending KYC' },
  { key: 'approved', label: 'Approved' },
  { key: 'blocked', label: 'Blocked / Suspended' },
  { key: 'expired', label: 'Expired Documents' },
];

const SORT_OPTIONS = [
  { value: '', label: 'Default' },
  { value: 'name-asc', label: 'A → Z' },
  { value: 'name-desc', label: 'Z → A' },
  { value: 'date-desc', label: 'Newest First' },
  { value: 'date-asc', label: 'Oldest First' },
];

const BUSINESS_TYPES = ['Logistics', 'Manufacturing', 'FMCG', 'Retail', 'E-Commerce', 'Pharmaceuticals', 'Agriculture', 'Construction'];

const generateCompanies = () => {
  const companyNames = [
    'ABC Logistics Pvt Ltd', 'FastTrack Transport Co', 'GoFreight India Services', 'HaulPro Enterprise Solutions',
    'IndiaMove Corp Ltd', 'JetHaul Logistics India', 'KargoPro Incorporated', 'LoadStar Express Pvt Ltd',
    'MegaFreight Solutions Ltd', 'NexGen Carrier Services', 'OmniHaul Solutions LLP', 'PrimeLoad Logistics Co',
    'QuickShip Transport India', 'RoadKing Movers Pvt Ltd', 'SpeedLine Cargo Services', 'TransGlobal Logistics Ltd',
    'UltraHaul India Corp', 'VeloTrans Corporation', 'WayMover Express India', 'ZenTruck Logistics Pvt Ltd',
  ];
  const contacts = ['Dinesh Kumar', 'Ramesh Patel', 'Suresh Gupta', 'Priya Sharma', 'Anil Verma', 'Kavita Singh', 'Rajesh Mehta', 'Meena Iyer', 'Vikram Rao', 'Sunita Das', 'Mohan Reddy', 'Geeta Nair', 'Prakash Joshi', 'Neha Kapoor', 'Sanjay Mishra', 'Deepika Bhat', 'Arjun Pillai', 'Lakshmi Menon', 'Bhaskar Rajan', 'Pooja Tiwari'];
  const phones = ['+91 92343 62838', '+91 98765 43210', '+91 87654 32109', '+91 76543 21098', '+91 65432 10987', '+91 54321 09876', '+91 91234 56780', '+91 81234 56789', '+91 71234 56789', '+91 61234 56789'];
  const emails = ['dinesh@abc.com', 'ramesh@fasttrack.com', 'suresh@gofreight.in', 'priya@haulpro.com', 'anil@indiamove.co', 'kavita@jethaul.in', 'rajesh@kargopro.com', 'meena@loadstar.co', 'vikram@megafreight.in', 'sunita@nexgen.com'];

  const companies = [];
  for (let i = 0; i < 60; i++) {
    const kycStatus = KYC_STATUSES[i % 4];
    const accountStatus = kycStatus === 'Approved' ? 'Active' : (kycStatus === 'Rejected' ? 'Suspended' : (i % 10 === 0 ? 'Blocked' : (i % 7 === 0 ? 'Inactive' : 'Active')));
    const totalTrips = 10 + Math.floor(Math.random() * 200);
    const avgRating = (3 + Math.random() * 2).toFixed(1);
    const createdDate = new Date(2025, Math.floor(Math.random() * 12), Math.floor(Math.random() * 28) + 1);
    const lastActive = new Date(2026, 2, Math.floor(Math.random() * 28) + 1);
    const hasExpiredDocs = i % 8 === 0;

    companies.push({
      id: i + 1,
      businessName: companyNames[i % companyNames.length],
      contactPerson: contacts[i % contacts.length],
      contactPhone: phones[i % phones.length],
      contactEmail: emails[i % emails.length],
      totalTrips,
      avgRating: parseFloat(avgRating),
      kycStatus,
      accountStatus,
      createdDate,
      lastActiveOn: lastActive,
      hasExpiredDocs,
      // Enriched data for detail view
      businessType: BUSINESS_TYPES[i % BUSINESS_TYPES.length],
      businessBio: `Leading ${BUSINESS_TYPES[i % BUSINESS_TYPES.length].toLowerCase()} company with operations across India.`,
      businessAddress: `${100 + i} Industrial Area, Phase ${(i % 4) + 1}, ${['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Hyderabad', 'Kolkata', 'Pune', 'Kochi'][i % 8]}, India`,
      numEmployees: 10 + Math.floor(Math.random() * 200),
      alternatePhone: i % 3 === 0 ? `+91 ${90000 + Math.floor(Math.random() * 9999)} ${10000 + Math.floor(Math.random() * 89999)}` : null,
      gstin: `${29 + (i % 8)}AABCU${1000 + i}F1Z${i % 10}`,
      pan: `AABCU${1000 + i}F`,
      cin: i % 3 !== 0 ? `U74999MH2020PTC${100000 + i}` : null,
      tin: i % 4 !== 0 ? `MH${10000000 + i}` : null,
      staffCount: 1 + Math.floor(Math.random() * 5),
      businessLogo: null,
      yearOfIncorporation: 2015 + (i % 10),
    });
  }
  return companies;
};

const allCompanies = generateCompanies();

const CompanyListingPage = ({ onOpenCompany, userRole = 'superadmin' }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOption, setSortOption] = useState('');
  const [quickFilter, setQuickFilter] = useState('all');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const perPage = 10;

  const filteredCompanies = useMemo(() => {
    let result = allCompanies.filter(c => {
      // Search
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        if (!c.businessName.toLowerCase().includes(q) && !c.contactPerson.toLowerCase().includes(q) && !c.contactPhone.includes(q)) return false;
      }
      // Quick filter
      if (quickFilter === 'pendingKyc' && c.kycStatus !== 'Pending') return false;
      if (quickFilter === 'approved' && c.kycStatus !== 'Approved') return false;
      if (quickFilter === 'blocked' && c.accountStatus !== 'Blocked' && c.accountStatus !== 'Suspended') return false;
      if (quickFilter === 'expired' && !c.hasExpiredDocs) return false;
      // Date range
      if (dateFrom) {
        const from = new Date(dateFrom);
        if (c.createdDate < from) return false;
      }
      if (dateTo) {
        const to = new Date(dateTo);
        to.setHours(23, 59, 59);
        if (c.createdDate > to) return false;
      }
      return true;
    });

    // Sorting
    if (sortOption === 'name-asc') result = [...result].sort((a, b) => a.businessName.localeCompare(b.businessName));
    else if (sortOption === 'name-desc') result = [...result].sort((a, b) => b.businessName.localeCompare(a.businessName));
    else if (sortOption === 'date-desc') result = [...result].sort((a, b) => b.createdDate - a.createdDate);
    else if (sortOption === 'date-asc') result = [...result].sort((a, b) => a.createdDate - b.createdDate);

    return result;
  }, [searchQuery, quickFilter, dateFrom, dateTo, sortOption]);

  const totalPages = Math.max(1, Math.ceil(filteredCompanies.length / perPage));
  const paginatedCompanies = filteredCompanies.slice((currentPage - 1) * perPage, currentPage * perPage);

  const clearFilters = () => { setDateFrom(''); setDateTo(''); setSearchQuery(''); setSortOption(''); setQuickFilter('all'); setCurrentPage(1); };
  const hasFilters = dateFrom || dateTo || searchQuery || sortOption || quickFilter !== 'all';

  const [stats, setStats] = useState([
    { label: 'Total Companies', value: allCompanies.length, icon: '🏢' },
    { label: 'Active Companies', value: allCompanies.filter(c => c.accountStatus === 'Active').length, icon: '✅' },
    { label: 'Inactive Companies', value: allCompanies.filter(c => c.accountStatus === 'Inactive').length, icon: '⏸️' },
    { label: 'Suspended Companies', value: allCompanies.filter(c => c.accountStatus === 'Suspended' || c.accountStatus === 'Blocked').length, icon: '🚫' },
  ]);

  const handleStatChange = (index, newLabel) => {
    const newStats = [...stats];
    const mockValues = { 
      'Total Companies': allCompanies.length, 
      'Active Companies': allCompanies.filter(c => c.accountStatus === 'Active').length, 
      'Inactive Companies': allCompanies.filter(c => c.accountStatus === 'Inactive').length, 
      'Suspended Companies': allCompanies.filter(c => c.accountStatus === 'Suspended' || c.accountStatus === 'Blocked').length,
      'Total Trips': allCompanies.reduce((sum, c) => sum + c.totalTrips, 0),
      'Avg Rating': (allCompanies.reduce((sum, c) => sum + c.avgRating, 0) / allCompanies.length).toFixed(1),
      'New This Month': allCompanies.filter(c => c.createdDate.getMonth() === new Date().getMonth()).length,
      'Verified Companies': allCompanies.filter(c => c.kycStatus === 'Approved').length,
    };
    const mockIcons = { 'Total Companies': '🏢', 'Active Companies': '✅', 'Inactive Companies': '⏸️', 'Suspended Companies': '🚫', 'Total Trips': '🚚', 'Avg Rating': '⭐', 'New This Month': '🆕', 'Verified Companies': '✔️' };
    newStats[index] = { label: newLabel, value: mockValues[newLabel] || 0, icon: mockIcons[newLabel] || '🏢' };
    setStats(newStats);
  };

  const formatDate = (d) => {
    if (!d) return '—';
    return `${d.getDate().toString().padStart(2,'0')} ${['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][d.getMonth()]} ${d.getFullYear()}`;
  };

  const canAddCompany = ['superadmin', 'admin'].includes(userRole);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)' }}>
      
      {/* Page Header */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '16px 24px',
        boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{
            width: '40px', height: '40px', borderRadius: '10px',
            background: 'linear-gradient(135deg, #3E63DD, #5E81F4)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 2px 8px rgba(62,99,221,0.25)'
          }}>
            <Building2 size={20} color="white" />
          </div>
          <div>
            <h1 style={{ fontSize: 'var(--heading-xl)', fontWeight: '700', color: 'var(--text-main)', lineHeight: '1.2' }}>
              All Companies
            </h1>
            <p style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)', marginTop: '2px' }}>
              View and manage registered companies
            </p>
          </div>
        </div>
        {canAddCompany && (
          <button style={{
            display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px',
            backgroundColor: 'var(--primary-blue)', color: 'var(--card-bg)', borderRadius: '10px',
            fontWeight: '600', fontSize: 'var(--body-md)', boxShadow: '0 2px 8px rgba(37,99,235,0.25)',
            transition: 'all 0.2s', cursor: 'pointer', border: 'none'
          }}
          onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--primary-hover)'}
          onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--primary-blue)'}
          >
            Add new Company <Plus size={16} />
          </button>
        )}
      </div>

      {/* Stat Cards */}
      <div style={{ display: 'flex', gap: 'var(--island-gap)', flexShrink: 0 }}>
        {stats.map((stat, idx) => (
          <EditableStatCard 
            key={idx} 
            label={stat.label} 
            value={stat.value} 
            icon={stat.icon}
            options={STAT_OPTIONS}
            onChangeLabel={(newLabel) => handleStatChange(idx, newLabel)} 
            activeStats={stats.map(s => s.label)}
          />
        ))}
      </div>

      {/* Quick Filter Tabs */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)',
        padding: '6px', border: '1px solid var(--border-medium)',
        display: 'flex', gap: '4px', flexShrink: 0
      }}>
        {QUICK_FILTERS.map(f => (
          <button
            key={f.key}
            onClick={() => { setQuickFilter(f.key); setCurrentPage(1); }}
            style={{
              flex: 1, padding: '10px 16px', borderRadius: '10px', border: 'none',
              fontSize: '13px', fontWeight: quickFilter === f.key ? '600' : '500',
              color: quickFilter === f.key ? 'var(--primary-blue)' : 'var(--text-muted)',
              backgroundColor: quickFilter === f.key ? 'var(--primary-light)' : 'transparent',
              cursor: 'pointer', transition: 'all 0.2s', whiteSpace: 'nowrap'
            }}
            onMouseOver={(e) => { if (quickFilter !== f.key) e.currentTarget.style.backgroundColor = 'var(--bg-color)'; }}
            onMouseOut={(e) => { if (quickFilter !== f.key) e.currentTarget.style.backgroundColor = 'transparent'; }}
          >
            {f.label}
            {f.key !== 'all' && (
              <span style={{
                marginLeft: '6px', fontSize: '11px', fontWeight: '700',
                padding: '1px 6px', borderRadius: '8px',
                backgroundColor: quickFilter === f.key ? 'var(--primary-blue)' : 'var(--bg-color)',
                color: quickFilter === f.key ? 'white' : 'var(--text-lighter)'
              }}>
                {f.key === 'pendingKyc' ? allCompanies.filter(c => c.kycStatus === 'Pending').length :
                 f.key === 'approved' ? allCompanies.filter(c => c.kycStatus === 'Approved').length :
                 f.key === 'blocked' ? allCompanies.filter(c => c.accountStatus === 'Blocked' || c.accountStatus === 'Suspended').length :
                 allCompanies.filter(c => c.hasExpiredDocs).length}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Main Table */}
      <ListingTableLayout
        filters={
          <TopFilterBar 
            resultCount={filteredCompanies.length}
            searchQuery={searchQuery}
            onSearchChange={(q) => { setSearchQuery(q); setCurrentPage(1); }}
            searchPlaceholder="Search by name, contact, or phone…"
          >
            {/* Date Range Picker */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Calendar size={14} color="var(--text-lighter)" />
              <input
                type="date"
                value={dateFrom}
                onChange={(e) => { setDateFrom(e.target.value); setCurrentPage(1); }}
                style={{
                  padding: '6px 10px', borderRadius: '8px', fontSize: '12px', fontWeight: '500',
                  border: dateFrom ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)',
                  backgroundColor: dateFrom ? 'var(--primary-light)' : 'var(--card-bg)',
                  color: dateFrom ? 'var(--primary-blue)' : 'var(--text-muted)',
                  outline: 'none', cursor: 'pointer'
                }}
              />
              <span style={{ fontSize: '11px', color: 'var(--text-lighter)' }}>to</span>
              <input
                type="date"
                value={dateTo}
                onChange={(e) => { setDateTo(e.target.value); setCurrentPage(1); }}
                style={{
                  padding: '6px 10px', borderRadius: '8px', fontSize: '12px', fontWeight: '500',
                  border: dateTo ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)',
                  backgroundColor: dateTo ? 'var(--primary-light)' : 'var(--card-bg)',
                  color: dateTo ? 'var(--primary-blue)' : 'var(--text-muted)',
                  outline: 'none', cursor: 'pointer'
                }}
              />
            </div>

            {/* Sort Dropdown */}
            <SortDropdown value={sortOption} onChange={(v) => { setSortOption(v); setCurrentPage(1); }} />

            <button 
              onClick={clearFilters}
              style={{
                padding: '6px 14px', borderRadius: '8px',
                border: hasFilters ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)',
                fontSize: '13px', fontWeight: '500',
                color: hasFilters ? 'var(--primary-blue)' : 'var(--text-muted)',
                backgroundColor: hasFilters ? 'var(--primary-light)' : 'transparent',
                cursor: 'pointer', transition: 'all 0.2s',
                display: 'flex', alignItems: 'center', gap: '4px'
              }}
            >
              {hasFilters && <X size={12} />} Clear All
            </button>
          </TopFilterBar>
        }
        pagination={
          <PaginationStrip
            currentPage={currentPage}
            totalResults={filteredCompanies.length}
            resultsPerPage={perPage}
            onPageChange={setCurrentPage}
          />
        }
      >
        <StandardTable>
          <StandardThead>
            <tr>
              <StandardTh>Business Name</StandardTh>
              <StandardTh>Contact Phone</StandardTh>
              <StandardTh>Contact Person</StandardTh>
              <StandardTh>Total Trips</StandardTh>
              <StandardTh>Avg Rating</StandardTh>
              <StandardTh>KYC Status</StandardTh>
              <StandardTh>Created Date</StandardTh>
              <StandardTh>Last Active</StandardTh>
              <StandardTh><span /></StandardTh>
            </tr>
          </StandardThead>
          <tbody>
            {paginatedCompanies.length === 0 ? (
              <tr>
                <td colSpan={9} style={{ padding: '60px 24px', textAlign: 'center' }}>
                  <p style={{ fontSize: 'var(--heading-md)', color: 'var(--text-lighter)', fontWeight: '500', marginBottom: '8px' }}>No companies found</p>
                  <p style={{ fontSize: 'var(--body-sm)', color: 'var(--text-lighter)' }}>Try adjusting your filters or search query</p>
                </td>
              </tr>
            ) : (
              paginatedCompanies.map((company) => (
                <StandardTr
                  key={company.id}
                  onClick={() => onOpenCompany && onOpenCompany(company)}
                >
                  <StandardTd>
                    <span style={{ fontSize: 'var(--body-md)', color: 'var(--text-main)', fontWeight: '600' }}>{company.businessName}</span>
                  </StandardTd>
                  <StandardTd>
                    <span style={{ fontSize: 'var(--body-md)', color: 'var(--text-main)' }}>{company.contactPhone}</span>
                  </StandardTd>
                  <StandardTd>
                    <span style={{ fontSize: 'var(--body-md)', color: 'var(--text-main)' }}>{company.contactPerson}</span>
                  </StandardTd>
                  <StandardTd>
                    <span style={{ fontSize: 'var(--body-md)', color: 'var(--text-main)', fontWeight: '600' }}>{company.totalTrips}</span>
                  </StandardTd>
                  <StandardTd>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <Star size={13} color="#F59E0B" fill="#F59E0B" />
                      <span style={{ fontSize: 'var(--body-md)', color: 'var(--text-main)', fontWeight: '500' }}>{company.avgRating}</span>
                    </div>
                  </StandardTd>
                  <StandardTd>
                    <span style={{
                      fontSize: '11px', fontWeight: '600', padding: '3px 10px', borderRadius: '12px',
                      backgroundColor: KYC_STATUS_COLORS[company.kycStatus]?.bg,
                      color: KYC_STATUS_COLORS[company.kycStatus]?.text,
                      border: `1px solid ${KYC_STATUS_COLORS[company.kycStatus]?.border}`
                    }}>
                      {company.kycStatus}
                    </span>
                  </StandardTd>
                  <StandardTd>
                    <span style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)' }}>{formatDate(company.createdDate)}</span>
                  </StandardTd>
                  <StandardTd>
                    <span style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)' }}>{formatDate(company.lastActiveOn)}</span>
                  </StandardTd>
                  <StandardTd>
                    <div className="row-actions" style={{ display: 'flex', alignItems: 'center', gap: '6px', justifyContent: 'flex-end' }}>
                      <button onClick={(e) => e.stopPropagation()} style={{
                        padding: '8px', borderRadius: '8px', border: '1px solid var(--border-medium)',
                        backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', cursor: 'pointer',
                        display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-sm)'
                      }}>
                        <Edit3 size={16} />
                      </button>
                    </div>
                  </StandardTd>
                </StandardTr>
              ))
            )}
          </tbody>
        </StandardTable>
      </ListingTableLayout>
    </div>
  );
};

/* ---- Sub Components ---- */

const SortDropdown = ({ value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const h = (e) => { if (ref.current && !ref.current.contains(e.target)) setIsOpen(false); };
    document.addEventListener('mousedown', h);
    return () => document.removeEventListener('mousedown', h);
  }, []);

  const selected = SORT_OPTIONS.find(o => o.value === value) || SORT_OPTIONS[0];

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 14px', borderRadius: '8px',
          border: value ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)',
          fontSize: '12px', fontWeight: value ? '600' : '500',
          color: value ? 'var(--primary-blue)' : 'var(--text-muted)',
          backgroundColor: value ? 'var(--primary-light)' : 'var(--card-bg)',
          cursor: 'pointer', transition: 'all 0.2s', whiteSpace: 'nowrap'
        }}
      >
        <ArrowUpDown size={13} /> Sort: {selected.label} <ChevronDown size={12} />
      </button>
      {isOpen && (
        <div style={{
          position: 'absolute', top: '38px', right: 0, zIndex: 20, width: '160px',
          backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', borderRadius: '10px',
          boxShadow: 'var(--shadow-md)', padding: '4px'
        }}>
          {SORT_OPTIONS.map(o => (
            <button
              key={o.value}
              onClick={() => { onChange(o.value); setIsOpen(false); }}
              style={{
                width: '100%', textAlign: 'left', padding: '8px 12px', fontSize: '13px',
                fontWeight: o.value === value ? '600' : '400',
                color: o.value === value ? 'var(--primary-blue)' : 'var(--text-main)',
                backgroundColor: o.value === value ? 'var(--primary-light)' : 'transparent',
                borderRadius: '6px', cursor: 'pointer', transition: 'background-color 0.1s',
                border: 'none'
              }}
              onMouseOver={(e) => { if (o.value !== value) e.currentTarget.style.backgroundColor = 'var(--bg-color)'; }}
              onMouseOut={(e) => { if (o.value !== value) e.currentTarget.style.backgroundColor = 'transparent'; }}
            >
              {o.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default CompanyListingPage;
