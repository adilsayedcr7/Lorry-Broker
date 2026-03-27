import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Search, ChevronDown, Download, Clock, MapPin, Truck, AlertTriangle, ShieldAlert, Edit3, ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';

const STATUSES = ['Active', 'Completed', 'Cancelled', 'Stuck / Delayed', 'Payment Pending', 'Unassigned'];
const STATUS_COLORS = {
  'Active': { dot: 'var(--semantic-info-text)', bg: 'var(--semantic-info-bg)', text: 'var(--semantic-info-text)' },
  'Completed': { dot: 'var(--semantic-success-text)', bg: 'var(--semantic-success-bg)', text: 'var(--semantic-success-text)' },
  'Cancelled': { dot: 'var(--semantic-error-text)', bg: 'var(--semantic-error-bg)', text: 'var(--semantic-error-text)' },
  'Stuck / Delayed': { dot: 'var(--semantic-warning-text)', bg: 'var(--semantic-warning-bg)', text: 'var(--semantic-warning-text)' },
  'Payment Pending': { dot: 'var(--primary-blue)', bg: 'var(--primary-light)', text: 'var(--primary-blue)' },
  'Unassigned': { dot: 'var(--text-muted)', bg: 'var(--bg-color)', text: 'var(--text-muted)' },
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// Generate mock trips
const generateTrips = () => {
  const transporters = ['Ramesh Logistics', 'VRL Travels', 'BlueDart Auth', 'Karan Freight', 'Delhivery Hub', 'Express Cargo', 'Safe Transit', 'Alpha Transport'];
  const companies = ['Reliance Retail', 'Tata Motors', 'ITC Limited', 'Adani Logistics', 'Amazon', 'Flipkart Hub', 'Samsung Elect'];
  const cities = ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 'Pune', 'Hyderabad', 'Ahmedabad', 'Surat', 'Jaipur'];
  
  const trips = [];
  for (let i = 0; i < 112; i++) {
    const id = `TRP-${String(500001 + i).padStart(7, '0')}`;
    const status = STATUSES[i % STATUSES.length];
    const from = cities[i % cities.length];
    const to = cities[(i + 3) % cities.length];
    
    const day = ((i * 3 + 7) % 28) + 1;
    const monthIdx = (i % 6); 
    const isBlacklisted = i % 17 === 0;
    const isModified = i % 11 === 0;

    trips.push({
      id,
      route: `${from} → ${to}`,
      transporter: status === 'Unassigned' ? '--' : transporters[i % transporters.length],
      company: companies[i % companies.length],
      status: status,
      startDate: `${day} ${MONTHS[monthIdx]} 2026`,
      endDate: status === 'Completed' || status === 'Cancelled' ? `${day + 2} ${MONTHS[monthIdx]} 2026` : 'Pending',
      isBlacklisted,
      isModified
    });
  }
  return trips;
};

const allTrips = generateTrips();

const TripsManagementView = () => {
  const [tripsList, setTripsList] = useState(allTrips);
  const [activeTab, setActiveTab] = useState('All Trips');
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [hoveredRow, setHoveredRow] = useState(null);
  
  const [sortField, setSortField] = useState('startDate'); 
  const [sortDir, setSortDir] = useState('desc');
  
  const [blacklistFilter, setBlacklistFilter] = useState('');
  const [modifiedFilter, setModifiedFilter] = useState('');

  const tabs = ['All Trips', ...STATUSES];
  const perPage = 10;

  const filteredTrips = useMemo(() => {
    let result = tripsList.filter(t => {
      if (activeTab !== 'All Trips' && t.status !== activeTab) return false;
      if (blacklistFilter === 'Yes' && !t.isBlacklisted) return false;
      if (blacklistFilter === 'No' && t.isBlacklisted) return false;
      if (modifiedFilter === 'Yes' && !t.isModified) return false;
      if (modifiedFilter === 'No' && t.isModified) return false;
      
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return t.id.toLowerCase().includes(q) || 
               t.route.toLowerCase().includes(q) || 
               t.company.toLowerCase().includes(q) ||
               t.transporter.toLowerCase().includes(q);
      }
      return true;
    });

    result.sort((a, b) => {
      let valA = a[sortField];
      let valB = b[sortField];
      if (valA < valB) return sortDir === 'asc' ? -1 : 1;
      if (valA > valB) return sortDir === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  }, [tripsList, activeTab, searchQuery, sortField, sortDir, blacklistFilter, modifiedFilter]);

  const totalPages = Math.ceil(filteredTrips.length / perPage);
  const paginatedTrips = filteredTrips.slice((currentPage - 1) * perPage, currentPage * perPage);

  useEffect(() => { setCurrentPage(1); }, [activeTab, searchQuery, blacklistFilter, modifiedFilter]);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDir('asc');
    }
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)', minWidth: 0, height: '100%' }}>
      
      {/* Header */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '20px 24px',
        boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0
      }}>
        <div>
          <h1 style={{ fontSize: 'var(--heading-xl)', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 4px 0' }}>
            Trips Management
          </h1>
          <p style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)', margin: 0 }}>
            Monitor and govern trip lifecycles, payments, and exceptions.
          </p>
        </div>
        <button style={{
          padding: '10px 18px', borderRadius: '8px', border: '1px solid var(--border-medium)',
          backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', fontSize: '13px', fontWeight: '600',
          cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px',
          boxShadow: '0 1px 2px rgba(0,0,0,0.05)', transition: 'all 0.2s'
        }}
        onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'var(--bg-color)'; }}
        onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'var(--card-bg)'; }}
        >
          <Download size={16} /> Export Report
        </button>
      </div>

      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', 
        boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
        display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0
      }}>
        
        {/* Top Tabs */}
        <div style={{ 
          display: 'flex', gap: '8px', padding: '0 24px', borderBottom: '1px solid var(--border-medium)',
          overflowX: 'auto', flexShrink: 0
        }}>
          {tabs.map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: '16px 4px', border: 'none', background: 'none', cursor: 'pointer',
                fontSize: '14px', fontWeight: activeTab === tab ? '600' : '500',
                color: activeTab === tab ? 'var(--primary-blue)' : 'var(--text-muted)',
                borderBottom: activeTab === tab ? '2px solid var(--primary-blue)' : '2px solid transparent',
                marginRight: '16px', transition: 'all 0.2s', whiteSpace: 'nowrap'
              }}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Filters & Search */}
        <div style={{ 
          padding: '16px 24px', display: 'flex', gap: '16px', alignItems: 'center', 
          borderBottom: '1px solid var(--border-light)', flexShrink: 0, flexWrap: 'wrap'
        }}>
          {/* Search */}
          <div style={{ 
            position: 'relative', width: '280px', display: 'flex', alignItems: 'center',
            backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px',
            padding: '8px 12px', transition: 'all 0.2s'
          }}>
            <Search size={16} color="var(--text-lighter)" />
            <input 
              type="text"
              placeholder="Search Trip ID, Company, Region..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ 
                border: 'none', background: 'transparent', outline: 'none', width: '100%', 
                marginLeft: '8px', fontSize: '13px', color: 'var(--text-main)'
              }}
            />
          </div>

          <div style={{ width: '1px', height: '24px', backgroundColor: 'var(--border-medium)' }} />

          {/* Special Filters */}
          <FilterDropdown label="Blacklist Filter" value={blacklistFilter} onChange={setBlacklistFilter} options={['Yes', 'No']} />
          <FilterDropdown label="Admin Modified" value={modifiedFilter} onChange={setModifiedFilter} options={['Yes', 'No']} />

          <div style={{ flex: 1 }} />
          <span style={{ fontSize: '13px', color: 'var(--text-muted)', fontWeight: '500' }}>
            Showing <strong>{filteredTrips.length}</strong> matching trips
          </span>
        </div>

        {/* Data Table */}
        <div style={{ flex: 1, overflow: 'auto', padding: '0 24px' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '1000px' }}>
            <thead style={{ position: 'sticky', top: 0, backgroundColor: 'var(--card-bg)', zIndex: 10 }}>
              <tr>
                <th style={{ padding: '16px 12px', textAlign: 'left', borderBottom: '1px solid var(--border-medium)' }}>
                  <SortableHeader label="Trip ID" field="id" sortField={sortField} sortDir={sortDir} onSort={handleSort} />
                </th>
                <th style={{ padding: '16px 12px', textAlign: 'left', borderBottom: '1px solid var(--border-medium)' }}>
                  <SortableHeader label="Route" field="route" sortField={sortField} sortDir={sortDir} onSort={handleSort} />
                </th>
                <th style={{ padding: '16px 12px', textAlign: 'left', borderBottom: '1px solid var(--border-medium)' }}>
                  <SortableHeader label="Status" field="status" sortField={sortField} sortDir={sortDir} onSort={handleSort} />
                </th>
                <th style={{ padding: '16px 12px', textAlign: 'left', borderBottom: '1px solid var(--border-medium)' }}>
                  <SortableHeader label="Company" field="company" sortField={sortField} sortDir={sortDir} onSort={handleSort} />
                </th>
                <th style={{ padding: '16px 12px', textAlign: 'left', borderBottom: '1px solid var(--border-medium)' }}>
                  <SortableHeader label="Transporter" field="transporter" sortField={sortField} sortDir={sortDir} onSort={handleSort} />
                </th>
                <th style={{ padding: '16px 12px', textAlign: 'left', borderBottom: '1px solid var(--border-medium)' }}>
                  <SortableHeader label="Start Date" field="startDate" sortField={sortField} sortDir={sortDir} onSort={handleSort} />
                </th>
                <th style={{ padding: '16px 12px', textAlign: 'center', borderBottom: '1px solid var(--border-medium)' }}>
                  <span style={{ fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.3px' }}>Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {paginatedTrips.map((trip, idx) => (
                <tr 
                  key={trip.id}
                  onMouseEnter={() => setHoveredRow(trip.id)}
                  onMouseLeave={() => setHoveredRow(null)}
                  style={{ 
                    borderBottom: '1px solid var(--border-light)',
                    backgroundColor: hoveredRow === trip.id ? 'var(--bg-color)' : 'transparent',
                    transition: 'background-color 0.15s'
                  }}
                >
                  <td style={{ padding: '16px 12px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>{trip.id}</span>
                      {trip.isBlacklisted && <span style={{ fontSize: '11px', color: 'var(--semantic-error-text)', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: '500' }}><ShieldAlert size={12}/> Blacklisted Entity</span>}
                      {trip.isModified && <span style={{ fontSize: '11px', color: 'var(--semantic-warning-text)', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: '500' }}><Edit3 size={12}/> Admin Modified</span>}
                    </div>
                  </td>
                  <td style={{ padding: '16px 12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <MapPin size={14} color="var(--text-lighter)" />
                      <span style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-main)' }}>{trip.route}</span>
                    </div>
                  </td>
                  <td style={{ padding: '16px 12px' }}>
                    <div style={{
                      display: 'inline-flex', alignItems: 'center', gap: '6px',
                      padding: '4px 8px', borderRadius: '6px',
                      backgroundColor: STATUS_COLORS[trip.status].bg,
                      color: STATUS_COLORS[trip.status].text,
                      fontSize: '12px', fontWeight: '600'
                    }}>
                      <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: STATUS_COLORS[trip.status].dot }} />
                      {trip.status}
                    </div>
                  </td>
                  <td style={{ padding: '16px 12px' }}>
                    <span style={{ fontSize: '13px', color: 'var(--text-main)', fontWeight: '500' }}>{trip.company}</span>
                  </td>
                  <td style={{ padding: '16px 12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Truck size={14} color="var(--text-lighter)" />
                      <span style={{ fontSize: '13px', color: 'var(--text-main)' }}>{trip.transporter}</span>
                    </div>
                  </td>
                  <td style={{ padding: '16px 12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Clock size={14} color="var(--text-lighter)" />
                      <span style={{ fontSize: '13px', color: 'var(--text-main)' }}>{trip.startDate}</span>
                    </div>
                  </td>
                  <td style={{ padding: '16px 12px', textAlign: 'center' }}>
                    <button style={{
                      padding: '6px 12px', borderRadius: '6px', border: '1px solid var(--primary-blue)',
                      backgroundColor: 'transparent', color: 'var(--primary-blue)', fontSize: '12px', fontWeight: '600',
                      cursor: 'pointer', transition: 'all 0.15s'
                    }}
                    onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'var(--primary-light)'; }}
                    onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}
                    >
                      View Trip
                    </button>
                  </td>
                </tr>
              ))}
              {paginatedTrips.length === 0 && (
                <tr>
                  <td colSpan={7} style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
                    No trips found matching the current filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div style={{ 
          padding: '16px 24px', borderTop: '1px solid var(--border-medium)', 
          display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0
        }}>
          <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
            Showing {((currentPage - 1) * perPage) + 1} to {Math.min(currentPage * perPage, filteredTrips.length)} of {filteredTrips.length} entries
          </span>
          <div style={{ display: 'flex', gap: '4px' }}>
            <PaginationBtn disabled={currentPage === 1} onClick={() => setCurrentPage(p => p - 1)}>Prev</PaginationBtn>
            {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
               let pageNum = i + 1;
               if (totalPages > 5 && currentPage > 3) {
                 pageNum = currentPage - 2 + i;
                 if (pageNum > totalPages) pageNum = totalPages - 4 + i;
               }
               return (
                 <PaginationBtn key={pageNum} active={currentPage === pageNum} onClick={() => setCurrentPage(pageNum)}>
                   {pageNum}
                 </PaginationBtn>
               );
            })}
            <PaginationBtn disabled={currentPage >= totalPages} onClick={() => setCurrentPage(p => p + 1)}>Next</PaginationBtn>
          </div>
        </div>

      </div>
    </div>
  );
};

// Sub-components
const FilterDropdown = ({ label, options, value, onChange }) => {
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
          display: 'flex', alignItems: 'center', gap: '8px',
          padding: '8px 14px', borderRadius: '8px',
          border: value ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)',
          fontSize: 'var(--body-sm)', fontWeight: value ? '600' : '500',
          color: value ? 'var(--primary-blue)' : 'var(--text-muted)',
          backgroundColor: value ? 'var(--primary-light)' : 'var(--card-bg)',
          cursor: 'pointer', transition: 'all 0.2s'
        }}
      >
        {value ? `${label}: ${value}` : label} <ChevronDown size={14} />
      </button>
      {isOpen && (
        <div style={{
          position: 'absolute', top: '40px', left: 0, zIndex: 30,
          width: 'max-content', minWidth: '160px',
          backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)',
          borderRadius: '10px', boxShadow: 'var(--shadow-lg)', padding: '6px',
        }}>
          <button
            onClick={() => { onChange(''); setIsOpen(false); }}
            style={{
              width: '100%', textAlign: 'left', padding: '8px 12px', fontSize: 'var(--body-sm)',
              fontWeight: '400', color: 'var(--text-lighter)',
              borderRadius: '6px', cursor: 'pointer', transition: 'background-color 0.1s'
            }}
            onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'var(--bg-color)'; }}
            onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}
          >
            Clear Filter
          </button>
          {options.map(o => (
            <button
              key={o}
              onClick={() => { onChange(o); setIsOpen(false); }}
              style={{
                width: '100%', textAlign: 'left', padding: '8px 12px', fontSize: 'var(--body-sm)',
                fontWeight: o === value ? '600' : '400', color: o === value ? 'var(--primary-blue)' : 'var(--text-main)',
                backgroundColor: o === value ? 'var(--primary-light)' : 'transparent',
                borderRadius: '6px', cursor: 'pointer', transition: 'background-color 0.1s'
              }}
              onMouseOver={(e) => { if (o !== value) e.currentTarget.style.backgroundColor = 'var(--bg-color)'; }}
              onMouseOut={(e) => { if (o !== value) e.currentTarget.style.backgroundColor = 'transparent'; }}
            >
              {o}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const SortableHeader = ({ label, field, sortField, sortDir, onSort }) => (
  <button 
    onClick={() => onSort(field)}
    style={{ 
      display: 'flex', alignItems: 'center', gap: '4px', cursor: 'pointer', border: 'none', background: 'none', padding: 0,
      fontSize: 'var(--body-sm)', fontWeight: '600', color: sortField === field ? 'var(--primary-blue)' : 'var(--text-muted)',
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

const PaginationBtn = ({ children, active, disabled, onClick }) => (
  <button 
    onClick={onClick} disabled={disabled}
    style={{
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

export default TripsManagementView;
