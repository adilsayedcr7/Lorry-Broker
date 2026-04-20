import React, { useState, useMemo, useRef, useEffect } from 'react';
import { ListingTableLayout, TopFilterBar, PaginationStrip, StandardTable, StandardThead, StandardTh, StandardTr, StandardTd, SortableHeader } from '../components/StandardTableLayout';
import { Plus, Filter, Search, ChevronDown, Edit3, Trash2, ArrowUpDown, ArrowUp, ArrowDown, X, Building2, Pencil, Star, Calendar } from 'lucide-react';
import EditableStatCard from '../components/EditableStatCard';
import DatePicker from '../components/DatePicker';

const STAT_OPTIONS = ['Total Companies', 'Active Companies', 'Inactive Companies', 'Suspended Companies', 'Total Trips', 'Avg Rating', 'New This Month', 'Verified Companies'];

const KYC_STATUSES = ['Pending', 'Approved', 'Rejected', 'Resubmitted'];
const KYC_STATUS_COLORS = {
  Pending:     { bg: 'var(--semantic-warning-bg)', text: 'var(--semantic-warning-text)', border: 'var(--semantic-warning-border)' },
  Approved:    { bg: 'var(--semantic-success-bg)', text: 'var(--semantic-success-text)', border: 'var(--semantic-success-border)' },
  Rejected:    { bg: 'var(--semantic-error-bg)', text: 'var(--semantic-error-text)', border: 'var(--semantic-error-border)' },
  Resubmitted: { bg: 'var(--semantic-info-bg)', text: 'var(--semantic-info-text)', border: 'var(--semantic-info-border)' },
};

const ACCOUNT_STATUSES = ['Active', 'Inactive', 'Suspended', 'Blocked', 'Pending'];
const ACCOUNT_STATUS_COLORS = {
  Active:    { dot: 'var(--semantic-success-text)', text: 'var(--semantic-success-text)' },
  Inactive:  { dot: 'var(--text-lighter)', text: 'var(--text-muted)' },
  Suspended: { dot: 'var(--semantic-warning-text)', text: 'var(--semantic-warning-text)' },
  Blocked:   { dot: 'var(--semantic-error-text)', text: 'var(--semantic-error-text)' },
  Pending:   { dot: 'var(--semantic-warning-text)', text: 'var(--semantic-warning-text)' },
};

const QUICK_FILTERS = [
  { key: 'all', label: 'All Companies' },
  { key: 'pendingKyc', label: 'Pending KYC' },
  { key: 'approved', label: 'Approved' },
  { key: 'blocked', label: 'Blocked / Suspended' },
  { key: 'expired', label: 'Expired Documents' },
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
  const [sortField, setSortField] = useState(null);
  const [sortDir, setSortDir] = useState('asc');
  const [quickFilter, setQuickFilter] = useState('all');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [kycFilter, setKycFilter] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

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
      if (kycFilter && c.kycStatus !== kycFilter) return false;
      if (statusFilter && c.accountStatus !== statusFilter) return false;
      return true;
    });

    // Sorting
    if (sortField) {
      result = [...result].sort((a, b) => {
        let valA = a[sortField];
        let valB = b[sortField];
        
        if (sortField === 'trips') { valA = a.totalTrips; valB = b.totalTrips; }
        if (sortField === 'rating') { valA = a.avgRating; valB = b.avgRating; }
        if (sortField === 'date') { valA = a.createdDate; valB = b.createdDate; }

        if (typeof valA === 'string') {
          return sortDir === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
        }
        if (valA instanceof Date) {
          return sortDir === 'asc' ? valA.getTime() - valB.getTime() : valB.getTime() - valA.getTime();
        }
        return sortDir === 'asc' ? valA - valB : valB - valA;
      });
    }

    return result;
  }, [searchQuery, quickFilter, dateFrom, dateTo, kycFilter, statusFilter, sortField, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filteredCompanies.length / perPage));
  const paginatedCompanies = filteredCompanies.slice((currentPage - 1) * perPage, currentPage * perPage);

  const handleSort = (field) => {
    if (sortField === field) {
      if (sortDir === 'asc') setSortDir('desc');
      else { setSortField(null); setSortDir('asc'); }
    } else {
      setSortField(field);
      setSortDir('asc');
    }
    setCurrentPage(1);
  };

  const clearFilters = () => { setDateFrom(''); setDateTo(''); setSearchQuery(''); setSortField(null); setSortDir('asc'); setKycFilter(''); setStatusFilter(''); setQuickFilter('all'); setCurrentPage(1); };
  const hasFilters = dateFrom || dateTo || searchQuery || sortField || kycFilter || statusFilter || quickFilter !== 'all';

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
              <DatePicker 
                value={dateFrom} 
                onChange={(val) => { setDateFrom(val); setCurrentPage(1); }} 
                placeholder="Start Date"
              />
              <span style={{ fontSize: '14px', color: 'var(--text-muted)', fontWeight: '500', padding: '0 4px' }}>to</span>
              <DatePicker 
                value={dateTo} 
                onChange={(val) => { setDateTo(val); setCurrentPage(1); }} 
                placeholder="End Date"
              />
            </div>

            <DropdownFilter label="KYC Status" value={kycFilter} options={KYC_STATUSES} onChange={v => { setKycFilter(v); setCurrentPage(1); }} />
            <DropdownFilter label="Account Status" value={statusFilter} options={ACCOUNT_STATUSES} onChange={v => { setStatusFilter(v); setCurrentPage(1); }} />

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
              <SortableHeader label="Business Name" field="businessName" sortField={sortField} sortDir={sortDir} onSort={handleSort} />
              <StandardTh>Contact Phone</StandardTh>
              <StandardTh>Contact Person</StandardTh>
              <SortableHeader label="Total Trips" field="trips" sortField={sortField} sortDir={sortDir} onSort={handleSort} />
              <SortableHeader label="Avg Rating" field="rating" sortField={sortField} sortDir={sortDir} onSort={handleSort} />
              <StandardTh>KYC Status</StandardTh>
              <SortableHeader label="Created Date" field="date" sortField={sortField} sortDir={sortDir} onSort={handleSort} />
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



const DropdownFilter = ({ label, value, options, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);
  useEffect(() => {
    const h = e => { if (ref.current && !ref.current.contains(e.target)) setIsOpen(false); };
    document.addEventListener('mousedown', h); return () => document.removeEventListener('mousedown', h);
  }, []);
  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button onClick={() => setIsOpen(!isOpen)} style={{
        display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '10px',
        border: value ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)',
        fontSize: 'var(--body-sm)', fontWeight: value ? '600' : '500',
        color: value ? 'var(--primary-blue)' : 'var(--text-muted)', backgroundColor: value ? 'var(--primary-light)' : 'var(--card-bg)',
        cursor: 'pointer', transition: 'all 0.2s', minWidth: '100px', justifyContent: 'space-between'
      }}>
        {value || label} <ChevronDown size={14} />
      </button>
      {isOpen && (
        <div style={{ position: 'absolute', top: '44px', left: 0, zIndex: 20, width: '170px', backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', borderRadius: '12px', boxShadow: 'var(--shadow-md)', padding: '6px' }}>
          <button onClick={() => { onChange(''); setIsOpen(false); }} style={{ width: '100%', textAlign: 'left', padding: '8px 12px', fontSize: 'var(--body-sm)', color: 'var(--text-muted)', backgroundColor: 'transparent', borderRadius: '8px', cursor: 'pointer', border: 'none' }}>All</button>
          {options.map(o => (
            <button key={o} onClick={() => { onChange(o); setIsOpen(false); }} style={{
              width: '100%', textAlign: 'left', padding: '8px 12px', fontSize: 'var(--body-sm)',
              fontWeight: o === value ? '600' : '400', color: o === value ? 'var(--primary-blue)' : 'var(--text-main)',
              backgroundColor: o === value ? 'var(--primary-light)' : 'transparent', borderRadius: '8px', cursor: 'pointer', border: 'none'
            }}
            onMouseOver={e => { if (o !== value) e.currentTarget.style.backgroundColor = 'var(--bg-color)'; }}
            onMouseOut={e => { if (o !== value) e.currentTarget.style.backgroundColor = 'transparent'; }}
            >{o}</button>
          ))}
        </div>
      )}
    </div>
  );
};

export default CompanyListingPage;
