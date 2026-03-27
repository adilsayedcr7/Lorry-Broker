import React, { useState, useMemo, useRef, useEffect } from 'react';
import { ListingTableLayout, TopFilterBar, PaginationStrip, StandardTable, StandardThead, StandardTh, StandardTr, StandardTd } from '../components/StandardTableLayout';
import { Plus, Filter, Search, ChevronLeft, ChevronRight, ChevronDown, Edit3, Trash2, ArrowUpDown, ArrowUp, ArrowDown, X, Building2, Pencil } from 'lucide-react';

const STAT_OPTIONS = ['Total Companies', 'Active Companies', 'Inactive Companies', 'Suspended Companies', 'Total Trips', 'Avg Rating', 'New This Month', 'Verified Companies'];

const STATUSES = ['Active', 'Inactive', 'Suspended'];
const STATUS_COLORS = {
  Active:    { dot: 'var(--semantic-success-text)', text: 'var(--semantic-success-text)' },
  Inactive:  { dot: 'var(--text-lighter)', text: 'var(--text-muted)' },
  Suspended: { dot: 'var(--semantic-error-text)', text: 'var(--semantic-error-text)' },
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const generateCompanies = () => {
  const companyNames = [
    'ABC Logistics Pvt Ltd', 'FastTrack Transport', 'GoFreight India', 'HaulPro Services',
    'IndiaMove Corp', 'JetHaul Logistics', 'KargoPro Inc', 'LoadStar Express',
    'MegaFreight Ltd', 'NexGen Carriers', 'OmniHaul Solutions', 'PrimeLoad Logistics',
    'QuickShip Transport', 'RoadKing Movers', 'SpeedLine Cargo', 'TransGlobal Services',
    'UltraHaul India', 'VeloTrans Corp', 'WayMover Express', 'ZenTruck Logistics',
  ];
  const contacts = [
    'Dinesh', 'Ramesh', 'Suresh', 'Priya', 'Anil', 'Kavita', 'Rajesh', 'Meena',
    'Vikram', 'Sunita', 'Mohan', 'Geeta', 'Prakash', 'Neha', 'Sanjay', 'Deepika',
    'Arjun', 'Lakshmi', 'Bhaskar', 'Pooja'
  ];
  const phones = [
    '+91 92343 62838', '+91 98765 43210', '+91 87654 32109', '+91 76543 21098',
    '+91 65432 10987', '+91 54321 09876', '+91 91234 56780', '+91 81234 56789',
    '+91 71234 56789', '+91 61234 56789'
  ];
  const companies = [];
  for (let i = 0; i < 60; i++) {
    companies.push({
      id: i + 1,
      name: companyNames[i % companyNames.length],
      contact: contacts[i % contacts.length],
      phone: phones[i % phones.length],
      totalTrips: 10 + Math.floor(Math.random() * 200),
      review: (3 + Math.random() * 2).toFixed(1),
      status: STATUSES[i % 3],
      createdDate: new Date(2026, i % 6, ((i * 3) % 28) + 1),
    });
  }
  return companies;
};

const allCompanies = generateCompanies();

const CompanyListingPage = ({ onOpenCompany }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
    const [sortField, setSortField] = useState(null);
  const [sortDir, setSortDir] = useState('asc');
  const [fromMonth, setFromMonth] = useState('');
  const [toMonth, setToMonth] = useState('');

  const perPage = 10;

  const filteredCompanies = useMemo(() => {
    let result = allCompanies.filter(c => {
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        if (!c.name.toLowerCase().includes(q) && !c.contact.toLowerCase().includes(q) && !c.phone.includes(q)) return false;
      }
      if (fromMonth) {
        if (c.createdDate.getMonth() < MONTHS.indexOf(fromMonth)) return false;
      }
      if (toMonth) {
        if (c.createdDate.getMonth() > MONTHS.indexOf(toMonth)) return false;
      }
      return true;
    });

    if (sortField === 'name') {
      result = [...result].sort((a, b) => sortDir === 'asc' ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name));
    } else if (sortField === 'status') {
      const order = { Active: 0, Inactive: 1, Suspended: 2 };
      result = [...result].sort((a, b) => sortDir === 'asc' ? order[a.status] - order[b.status] : order[b.status] - order[a.status]);
    }
    return result;
  }, [searchQuery, fromMonth, toMonth, sortField, sortDir]);

  const totalPages = Math.max(1, Math.ceil(filteredCompanies.length / perPage));
  const paginatedCompanies = filteredCompanies.slice((currentPage - 1) * perPage, currentPage * perPage);

  const handleSort = (field) => {
    if (sortField === field) {
      if (sortDir === 'asc') {
        setSortDir('desc');
      } else {
        setSortField(null);
        setSortDir('asc');
      }
    } else {
      setSortField(field);
      setSortDir('asc');
    }
    setCurrentPage(1);
  };

  const clearFilters = () => { setFromMonth(''); setToMonth(''); setSearchQuery(''); setCurrentPage(1); };
  const hasFilters = fromMonth || toMonth || searchQuery;

  const [stats, setStats] = useState([
    { label: 'Total Companies', value: allCompanies.length, icon: '🏢' },
    { label: 'Active Companies', value: allCompanies.filter(c => c.status === 'Active').length, icon: '✅' },
    { label: 'Inactive Companies', value: allCompanies.filter(c => c.status === 'Inactive').length, icon: '⏸️' },
    { label: 'Suspended Companies', value: allCompanies.filter(c => c.status === 'Suspended').length, icon: '🚫' },
  ]);

  const handleStatChange = (index, newLabel) => {
    const newStats = [...stats];
    const mockValues = { 
      'Total Companies': allCompanies.length, 
      'Active Companies': allCompanies.filter(c => c.status === 'Active').length, 
      'Inactive Companies': allCompanies.filter(c => c.status === 'Inactive').length, 
      'Suspended Companies': allCompanies.filter(c => c.status === 'Suspended').length,
      'Total Trips': allCompanies.reduce((sum, c) => sum + c.totalTrips, 0),
      'Avg Rating': (allCompanies.reduce((sum, c) => sum + parseFloat(c.review), 0) / allCompanies.length).toFixed(1),
      'New This Month': allCompanies.filter(c => c.createdDate.getMonth() === new Date().getMonth()).length,
      'Verified Companies': allCompanies.filter(c => c.status === 'Active').length - 3,
    };
    const mockIcons = { 'Total Companies': '🏢', 'Active Companies': '✅', 'Inactive Companies': '⏸️', 'Suspended Companies': '🚫', 'Total Trips': '🚚', 'Avg Rating': '⭐', 'New This Month': '🆕', 'Verified Companies': '✔️' };
    newStats[index] = { label: newLabel, value: mockValues[newLabel] || 0, icon: mockIcons[newLabel] || '🏢' };
    setStats(newStats);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)' }}>
      
      {/* Page Header */}
      <div style={{
        backgroundColor: 'var(--card-bg)',
        borderRadius: 'var(--card-radius)',
        padding: '16px 24px',
        boxShadow: 'var(--shadow-sm)',
        border: '1px solid var(--border-medium)',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        flexShrink: 0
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
        <button style={{
          display: 'flex', alignItems: 'center', gap: '8px',
          padding: '10px 20px',
          backgroundColor: 'var(--primary-blue)',
          color: 'var(--card-bg)',
          borderRadius: '10px',
          fontWeight: '600',
          fontSize: 'var(--body-md)',
          boxShadow: '0 2px 8px rgba(37,99,235,0.25)',
          transition: 'all 0.2s',
          cursor: 'pointer'
        }}
        onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--primary-hover)'}
        onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--primary-blue)'}
        >
          Add new Company <Plus size={16} />
        </button>
      </div>

      {/* Stat Cards */}
      <div style={{ display: 'flex', gap: 'var(--island-gap)', flexShrink: 0 }}>
        {stats.map((stat, idx) => (
          <StatCard 
            key={idx} 
            label={stat.label} 
            value={stat.value} 
            icon={stat.icon} 
            onChangeLabel={(newLabel) => handleStatChange(idx, newLabel)} 
            activeStats={stats.map(s => s.label)}
          />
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
            <MonthPicker label="From" value={fromMonth} onChange={(v) => { setFromMonth(v); setCurrentPage(1); }} />
            <MonthPicker label="To" value={toMonth} onChange={(v) => { setToMonth(v); setCurrentPage(1); }} />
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
              <StandardTh>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }} onClick={() => handleSort('name')}>
                  <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-lighter)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Company Name</span>
                  {sortField === 'name' ? (sortDir === 'asc' ? <ArrowUp size={14} color="var(--primary-blue)"/> : <ArrowDown size={14} color="var(--primary-blue)"/>) : <ArrowUpDown size={14} color="var(--text-lighter)"/>}
                </div>
              </StandardTh>
              <StandardTh>Contact Person</StandardTh>
              <StandardTh>Contact Number</StandardTh>
              <StandardTh>Total Trips</StandardTh>
              <StandardTh>Review</StandardTh>
              <StandardTh>
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer' }} onClick={() => handleSort('status')}>
                  <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-lighter)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Status</span>
                  {sortField === 'status' ? (sortDir === 'asc' ? <ArrowUp size={14} color="var(--primary-blue)"/> : <ArrowDown size={14} color="var(--primary-blue)"/>) : <ArrowUpDown size={14} color="var(--text-lighter)"/>}
                </div>
              </StandardTh>
              <StandardTh><span /></StandardTh>
            </tr>
          </StandardThead>
          <tbody>
            {paginatedCompanies.length === 0 ? (
              <tr>
                <td colSpan={7} style={{ padding: '60px 24px', textAlign: 'center' }}>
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
              <StandardTd><span style={{ fontSize: 'var(--body-md)', color: 'var(--text-main)', fontWeight: '500' }}>{company.name}</span></StandardTd>
              <StandardTd><span style={{ fontSize: 'var(--body-md)', color: 'var(--text-main)' }}>{company.contact}</span></StandardTd>
              <StandardTd><span style={{ fontSize: 'var(--body-md)', color: 'var(--text-main)' }}>{company.phone}</span></StandardTd>
              <StandardTd><span style={{ fontSize: 'var(--body-md)', color: 'var(--text-main)' }}>{company.totalTrips}</span></StandardTd>
              <StandardTd><span style={{ fontSize: 'var(--body-md)', color: 'var(--text-main)' }}>{company.review} ⭐</span></StandardTd>
              <StandardTd><div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}><div style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: STATUS_COLORS[company.status]?.dot || 'var(--text-lighter)' }} /><span style={{ fontSize: 'var(--body-md)', color: STATUS_COLORS[company.status]?.text || 'var(--text-muted)', fontWeight: '500' }}>{company.status}</span></div></StandardTd>

              <StandardTd>
                <div className="row-actions" style={{ display: 'flex', alignItems: 'center', gap: '6px', justifyContent: 'flex-end' }}>
                  
                  <button style={{
                    padding: '8px', borderRadius: '8px', border: '1px solid var(--border-medium)',
                    backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-sm)'
                  }}>
                    <Edit3 size={16} />
                  </button>
                  <button style={{
                    padding: '8px', borderRadius: '8px', border: '1px solid var(--semantic-error-bg)',
                    backgroundColor: 'var(--semantic-error-bg)', color: 'var(--semantic-error-text)', cursor: 'pointer',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: 'var(--shadow-sm)'
                  }}>
                    <Trash2 size={16} />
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

/* ---- Shared Sub Components ---- */

const MonthPicker = ({ label, value, onChange }) => {
  const [isOpen, setIsOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setIsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={ref} style={{ position: 'relative' }}>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        style={{
          display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '10px',
          border: value ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)',
          fontSize: 'var(--body-sm)', fontWeight: value ? '600' : '500',
          color: value ? 'var(--primary-blue)' : 'var(--text-muted)', backgroundColor: value ? 'var(--primary-light)' : 'var(--card-bg)',
          cursor: 'pointer', transition: 'all 0.2s', minWidth: '100px', justifyContent: 'space-between'
        }}
      >
        {value || label} <ChevronDown size={14} />
      </button>
      {isOpen && (
        <div style={{
          position: 'absolute', top: '44px', left: 0, zIndex: 20, width: '160px',
          backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', borderRadius: '12px',
          boxShadow: 'var(--shadow-md)', padding: '6px', maxHeight: '240px', overflowY: 'auto'
        }}>
          {MONTHS.map(m => (
            <button
              key={m}
              onClick={() => { onChange(m); setIsOpen(false); }}
              style={{
                width: '100%', textAlign: 'left', padding: '8px 12px', fontSize: 'var(--body-sm)',
                fontWeight: m === value ? '600' : '400', color: m === value ? 'var(--primary-blue)' : 'var(--text-main)',
                backgroundColor: m === value ? 'var(--primary-light)' : 'transparent', borderRadius: '8px',
                cursor: 'pointer', transition: 'background-color 0.1s'
              }}
              onMouseOver={(e) => { if (m !== value) e.currentTarget.style.backgroundColor = 'var(--bg-color)'; }}
              onMouseOut={(e) => { if (m !== value) e.currentTarget.style.backgroundColor = 'transparent'; }}
            >
              {m} 2026
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const SortableHeader = ({ label, field, sortField, sortDir, onSort }) => (
  <button onClick={() => onSort(field)} style={{ 
    display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer',
    fontSize: 'var(--body-sm)', fontWeight: '600',
    color: sortField === field ? 'var(--primary-blue)' : 'var(--text-muted)',
    textTransform: 'uppercase', letterSpacing: '0.3px', transition: 'color 0.2s'
  }}
  onMouseOver={(e) => e.currentTarget.style.color = 'var(--text-main)'}
  onMouseOut={(e) => e.currentTarget.style.color = sortField === field ? 'var(--primary-blue)' : 'var(--text-muted)'}
  >
    {label}
    {sortField === field ? (
      sortDir === 'asc' ? <ArrowUp size={13} /> : <ArrowDown size={13} />
    ) : (
      <ArrowUpDown size={12} style={{ opacity: 0.4 }} />
    )}
  </button>
);

const HeaderCell = ({ label }) => (
  <span style={{ fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
    {label}
  </span>
);

const IconBtn = ({ icon, hoverBg, hoverColor }) => (
  <button style={{
    padding: '5px', borderRadius: '6px', backgroundColor: 'var(--bg-color)',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    color: 'var(--text-lighter)', transition: 'all 0.15s', cursor: 'pointer'
  }}
  onMouseOver={(e) => { e.currentTarget.style.backgroundColor = hoverBg; e.currentTarget.style.color = hoverColor; }}
  onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'var(--bg-color)'; e.currentTarget.style.color = 'var(--text-lighter)'; }}
  onClick={(e) => e.stopPropagation()}
  >
    {icon}
  </button>
);

const PageBtn = ({ children, active, disabled, onClick }) => (
  <button onClick={onClick} disabled={disabled} style={{
    minWidth: '30px', height: '30px', borderRadius: active ? '50%' : '8px',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    backgroundColor: active ? 'var(--primary-blue)' : 'transparent',
    color: active ? 'var(--card-bg)' : disabled ? 'var(--disabled-text)' : 'var(--text-main)',
    fontSize: 'var(--body-sm)', fontWeight: active ? '600' : '500',
    cursor: disabled ? 'not-allowed' : 'pointer',
    border: active ? 'none' : disabled ? 'none' : '1px solid var(--border-light)',
    transition: 'all 0.15s'
  }}
  onMouseOver={(e) => { if (!active && !disabled) e.currentTarget.style.backgroundColor = 'var(--bg-color)'; }}
  onMouseOut={(e) => { if (!active && !disabled) e.currentTarget.style.backgroundColor = 'transparent'; }}
  >
    {children}
  </button>
);

const getPageNumbers = (current, total) => {
  if (total <= 5) return Array.from({ length: total }, (_, i) => i + 1);
  const pages = [1];
  if (current > 3) pages.push('...');
  for (let i = Math.max(2, current - 1); i <= Math.min(total - 1, current + 1); i++) pages.push(i);
  if (current < total - 2) pages.push('...');
  pages.push(total);
  return pages;
};

const StatCard = ({ label, value, icon, onChangeLabel, activeStats = [] }) => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setIsDropdownOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div 
      ref={dropdownRef}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      style={{
        flex: 1,
        backgroundColor: 'var(--card-bg)',
        borderRadius: 'var(--card-radius)',
        padding: '16px 20px',
        boxShadow: 'var(--shadow-sm)',
        border: isHovered ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)',
        position: 'relative',
        transition: 'all 0.2s',
        cursor: 'default'
      }}
    >
      <button 
        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
        style={{
          position: 'absolute',
          top: '10px', right: '10px',
          width: '26px', height: '26px', borderRadius: '6px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          backgroundColor: 'var(--bg-color)',
          border: '1px solid var(--border-light)',
          color: 'var(--text-lighter)',
          cursor: 'pointer',
          opacity: isHovered ? 1 : 0,
          transition: 'opacity 0.15s, background-color 0.15s',
          zIndex: 2
        }}
        onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'var(--primary-light)'; e.currentTarget.style.color = 'var(--primary-blue)'; }}
        onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'var(--bg-color)'; e.currentTarget.style.color = 'var(--text-lighter)'; }}
      >
        <Pencil size={11} />
      </button>

      {isDropdownOpen && (
        <div style={{
          position: 'absolute',
          top: '40px', right: '10px',
          width: '180px',
          backgroundColor: 'var(--card-bg)',
          border: '1px solid var(--border-medium)',
          borderRadius: '10px',
          boxShadow: 'var(--shadow-md)',
          zIndex: 20,
          padding: '4px',
        }}>
          {STAT_OPTIONS.filter(opt => !activeStats.includes(opt)).map(opt => (
            <button
              key={opt}
              onClick={() => { onChangeLabel(opt); setIsDropdownOpen(false); }}
              style={{
                width: '100%', textAlign: 'left',
                padding: '8px 12px',
                fontSize: 'var(--body-sm)',
                fontWeight: opt === label ? '600' : '400',
                color: opt === label ? 'var(--primary-blue)' : 'var(--text-main)',
                backgroundColor: opt === label ? 'var(--primary-light)' : 'transparent',
                borderRadius: '6px',
                cursor: 'pointer',
                transition: 'background-color 0.1s'
              }}
              onMouseOver={(e) => { if (opt !== label) e.currentTarget.style.backgroundColor = 'var(--bg-color)'; }}
              onMouseOut={(e) => { if (opt !== label) e.currentTarget.style.backgroundColor = 'transparent'; }}
            >
              {opt}
            </button>
          ))}
        </div>
      )}

      <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px' }}>
        <span style={{ fontSize: '14px' }}>{icon}</span>
        <span style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)', fontWeight: '400' }}>
          {label}
        </span>
      </div>
      <span style={{ fontSize: 'var(--heading-xl)', fontWeight: '700', color: 'var(--primary-blue)' }}>
        {value}
      </span>
    </div>
  );
};

export default CompanyListingPage;
