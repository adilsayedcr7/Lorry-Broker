import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Search, ChevronDown, Download, MapPin, Truck, AlertCircle, Package, IndianRupee, Clock, ArrowUpDown, ArrowUp, ArrowDown } from 'lucide-react';

const LOAD_TYPES = ['Untouched', 'Private', 'Failed', 'Rejected', 'Expired', 'High-Value', 'Fragile'];

const STATUS_COLORS = {
  'Untouched': { dot: 'var(--text-muted)', bg: 'var(--bg-color)', text: 'var(--text-muted)' },
  'Private': { dot: 'var(--primary-blue)', bg: 'var(--primary-light)', text: 'var(--primary-blue)' },
  'Failed': { dot: 'var(--semantic-error-text)', bg: 'var(--semantic-error-bg)', text: 'var(--semantic-error-text)' },
  'Rejected': { dot: 'var(--semantic-warning-text)', bg: 'var(--semantic-warning-bg)', text: 'var(--semantic-warning-text)' },
  'Expired': { dot: 'var(--text-main)', bg: 'var(--bg-color)', text: 'var(--text-main)' },
  'High-Value': { dot: 'var(--semantic-success-text)', bg: 'var(--semantic-success-bg)', text: 'var(--semantic-success-text)' },
  'Fragile': { dot: 'var(--semantic-info-text)', bg: 'var(--semantic-info-bg)', text: 'var(--semantic-info-text)' },
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// Generate mock loads
const generateLoads = () => {
  const categories = ['Electronics', 'Pharmaceuticals', 'FMCG', 'Automotive Parts', 'Textiles', 'Machinery'];
  const cities = ['Mumbai', 'Delhi', 'Bangalore', 'Chennai', 'Kolkata', 'Pune', 'Hyderabad', 'Ahmedabad', 'Surat', 'Jaipur'];
  const vehicles = ['20ft Open', '32ft Container', '14ft Eicher', '40ft Trailer', 'Reefer Truck'];
  
  const loads = [];
  for (let i = 0; i < 94; i++) {
    const id = `LOD-${String(800001 + i).padStart(7, '0')}`;
    const status = LOAD_TYPES[i % LOAD_TYPES.length];
    const from = cities[i % cities.length];
    const to = cities[(i + 4) % cities.length];
    
    const day = ((i * 3 + 7) % 28) + 1;
    const monthIdx = (i % 6); 
    
    // Base price
    let basePrice = 15000 + (i * 2000) % 80000;
    if (status === 'High-Value') basePrice += 100000; // Artificially inflate high-value loads

    loads.push({
      id,
      route: `${from} → ${to}`,
      category: categories[i % categories.length],
      status: status,
      vehicleReq: vehicles[i % vehicles.length],
      price: basePrice,
      weight: `${1 + (i % 20)} Tons`,
      createdDate: `${day} ${MONTHS[monthIdx]} 2026, 10:00 AM`,
    });
  }
  return loads;
};

const allLoads = generateLoads();

// Precompute summary counts
const loadCounts = LOAD_TYPES.reduce((acc, type) => {
  acc[type] = allLoads.filter(l => l.status === type).length;
  return acc;
}, { 'All Loads': allLoads.length });

const LoadMonitoringView = () => {
  const [loadsList, setLoadsList] = useState(allLoads);
  const [activeTab, setActiveTab] = useState('All Loads');
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');
  const [hoveredRow, setHoveredRow] = useState(null);
  
  const [sortField, setSortField] = useState('price'); 
  const [sortDir, setSortDir] = useState('desc');

  const tabs = ['All Loads', ...LOAD_TYPES];
  const perPage = 10;

  const filteredLoads = useMemo(() => {
    let result = loadsList.filter(l => {
      if (activeTab !== 'All Loads' && l.status !== activeTab) return false;
      
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return l.id.toLowerCase().includes(q) || 
               l.route.toLowerCase().includes(q) || 
               l.category.toLowerCase().includes(q);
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
  }, [loadsList, activeTab, searchQuery, sortField, sortDir]);

  const totalPages = Math.ceil(filteredLoads.length / perPage);
  const paginatedLoads = filteredLoads.slice((currentPage - 1) * perPage, currentPage * perPage);

  useEffect(() => { setCurrentPage(1); }, [activeTab, searchQuery]);

  const handleSort = (field) => {
    if (sortField === field) {
      setSortDir(sortDir === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDir('asc');
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(amount);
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
            Load Monitoring
          </h1>
          <p style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)', margin: 0 }}>
            Track untouched, rejected, expired, and high-value pre-trip loads.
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
          <Download size={16} /> Export Data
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
                marginRight: '16px', transition: 'all 0.2s', whiteSpace: 'nowrap',
                display: 'flex', alignItems: 'center', gap: '8px'
              }}
            >
              {tab}
              <span style={{ 
                padding: '2px 8px', borderRadius: '12px', fontSize: '11px', fontWeight: '600',
                backgroundColor: activeTab === tab ? 'var(--primary-light)' : 'var(--bg-color)',
                color: activeTab === tab ? 'var(--primary-blue)' : 'var(--text-lighter)'
              }}>
                {loadCounts[tab]}
              </span>
            </button>
          ))}
        </div>

        {/* Filters & Search */}
        <div style={{ 
          padding: '16px 24px', display: 'flex', gap: '16px', alignItems: 'center', 
          borderBottom: '1px solid var(--border-light)', flexShrink: 0
        }}>
          {/* Search */}
          <div style={{ 
            position: 'relative', width: '320px', display: 'flex', alignItems: 'center',
            backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px',
            padding: '8px 12px', transition: 'all 0.2s'
          }}>
            <Search size={16} color="var(--text-lighter)" />
            <input 
              type="text"
              placeholder="Search Load ID, Route, Category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ 
                border: 'none', background: 'transparent', outline: 'none', width: '100%', 
                marginLeft: '8px', fontSize: '13px', color: 'var(--text-main)'
              }}
            />
          </div>

          <div style={{ flex: 1 }} />
          <span style={{ fontSize: '13px', color: 'var(--text-muted)', fontWeight: '500' }}>
            Showing <strong>{filteredLoads.length}</strong> matching loads
          </span>
        </div>

        {/* Data Table */}
        <div style={{ flex: 1, overflow: 'auto', padding: '0 24px' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '1000px' }}>
            <thead style={{ position: 'sticky', top: 0, backgroundColor: 'var(--card-bg)', zIndex: 10 }}>
              <tr>
                <th style={{ padding: '16px 12px', textAlign: 'left', borderBottom: '1px solid var(--border-medium)' }}>
                  <SortableHeader label="Load ID" field="id" sortField={sortField} sortDir={sortDir} onSort={handleSort} />
                </th>
                <th style={{ padding: '16px 12px', textAlign: 'left', borderBottom: '1px solid var(--border-medium)' }}>
                  <SortableHeader label="Route" field="route" sortField={sortField} sortDir={sortDir} onSort={handleSort} />
                </th>
                <th style={{ padding: '16px 12px', textAlign: 'left', borderBottom: '1px solid var(--border-medium)' }}>
                  <SortableHeader label="Budget" field="price" sortField={sortField} sortDir={sortDir} onSort={handleSort} />
                </th>
                <th style={{ padding: '16px 12px', textAlign: 'left', borderBottom: '1px solid var(--border-medium)' }}>
                  <SortableHeader label="Status" field="status" sortField={sortField} sortDir={sortDir} onSort={handleSort} />
                </th>
                <th style={{ padding: '16px 12px', textAlign: 'left', borderBottom: '1px solid var(--border-medium)' }}>
                  <SortableHeader label="Requirement" field="vehicleReq" sortField={sortField} sortDir={sortDir} onSort={handleSort} />
                </th>
                <th style={{ padding: '16px 12px', textAlign: 'left', borderBottom: '1px solid var(--border-medium)' }}>
                  <SortableHeader label="Creation Date" field="createdDate" sortField={sortField} sortDir={sortDir} onSort={handleSort} />
                </th>
                <th style={{ padding: '16px 12px', textAlign: 'center', borderBottom: '1px solid var(--border-medium)' }}>
                  <span style={{ fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.3px' }}>Actions</span>
                </th>
              </tr>
            </thead>
            <tbody>
              {paginatedLoads.map((load, idx) => (
                <tr 
                  key={load.id}
                  onMouseEnter={() => setHoveredRow(load.id)}
                  onMouseLeave={() => setHoveredRow(null)}
                  style={{ 
                    borderBottom: '1px solid var(--border-light)',
                    backgroundColor: hoveredRow === load.id ? 'var(--bg-color)' : 'transparent',
                    transition: 'background-color 0.15s'
                  }}
                >
                  <td style={{ padding: '16px 12px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>{load.id}</span>
                      <span style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Package size={12}/> {load.category} ({load.weight})
                      </span>
                    </div>
                  </td>
                  <td style={{ padding: '16px 12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <MapPin size={14} color="var(--text-lighter)" />
                      <span style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-main)' }}>{load.route}</span>
                    </div>
                  </td>
                  <td style={{ padding: '16px 12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                      <span style={{ fontSize: '14px', fontWeight: '700', color: load.status === 'High-Value' ? 'var(--semantic-success-text)' : 'var(--text-main)' }}>
                        {formatCurrency(load.price)}
                      </span>
                    </div>
                  </td>
                  <td style={{ padding: '16px 12px' }}>
                    <div style={{
                      display: 'inline-flex', alignItems: 'center', gap: '6px',
                      padding: '4px 8px', borderRadius: '6px',
                      backgroundColor: STATUS_COLORS[load.status].bg,
                      color: STATUS_COLORS[load.status].text,
                      fontSize: '12px', fontWeight: '600'
                    }}>
                      <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: STATUS_COLORS[load.status].dot }} />
                      {load.status}
                    </div>
                  </td>
                  <td style={{ padding: '16px 12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Truck size={14} color="var(--text-lighter)" />
                      <span style={{ fontSize: '13px', color: 'var(--text-main)' }}>{load.vehicleReq}</span>
                    </div>
                  </td>
                  <td style={{ padding: '16px 12px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Clock size={14} color="var(--text-lighter)" />
                      <span style={{ fontSize: '13px', color: 'var(--text-main)' }}>{load.createdDate}</span>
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
                      Assign Manually
                    </button>
                  </td>
                </tr>
              ))}
              {paginatedLoads.length === 0 && (
                <tr>
                  <td colSpan={7} style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
                    No loads found matching the current filters.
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
            Showing {((currentPage - 1) * perPage) + 1} to {Math.min(currentPage * perPage, filteredLoads.length)} of {filteredLoads.length} entries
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

export default LoadMonitoringView;
