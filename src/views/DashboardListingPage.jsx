import React, { useState, useMemo } from 'react';
import { 
  ArrowLeft, Search, Filter, Download, MoreVertical, 
  MapPin, Clock, FileText, CheckCircle2, ChevronRight, User, AlertCircle, ChevronDown
} from 'lucide-react';
import FilterOverlay from '../components/FilterOverlay';

// DYNAMIC CONFIGURATIONS FOR DIFFERENT METRICS
const CONFIGS = {
  'Active Trips': {
    columns: ['Trip ID', 'Transporter', 'Origin', 'Destination', 'Status', 'Started At'],
    data: [
      { id: 'TRP-9021', col1: 'FastFreight Corp', col2: 'Mumbai', col3: 'Delhi', col4: 'In Transit', col5: '2 hrs ago', statusColor: 'var(--semantic-info-text)', statusBg: 'var(--semantic-info-bg)' },
      { id: 'TRP-8842', col1: 'Singh Logistics', col2: 'Bangalore', col3: 'Chennai', col4: 'Loading', col5: '5 hrs ago', statusColor: 'var(--semantic-warning-text)', statusBg: 'var(--semantic-warning-bg)' },
    ]
  },
  'Total Users': {
    columns: ['User ID', 'Name / Business', 'Role', 'Status', 'Onboarded On'],
    data: [
      { id: 'USR-1002', col1: 'Rajesh Kumar', col2: 'Driver', col3: 'Active', col4: 'Jan 15, 2026', statusColor: 'var(--semantic-success-text)', statusBg: 'var(--semantic-success-bg)' },
      { id: 'USR-8991', col1: 'ABC Transports', col2: 'Transporter', col3: 'Pending KYC', col4: 'Mar 28, 2026', statusColor: 'var(--semantic-warning-text)', statusBg: 'var(--semantic-warning-bg)' }
    ]
  },
  'Failed Transactions': {
    columns: ['Txn ID', 'User', 'Type', 'Amount', 'Reason', 'Time'],
    data: [
      { id: 'TXN-0091', col1: 'SafeWay Travels', col2: 'Wallet Top-up', col3: '₹15,000', col4: 'Gateway Timeout', col5: '12 mins ago', statusColor: 'var(--semantic-error-text)', statusBg: 'var(--semantic-error-bg)' },
      { id: 'TXN-0102', col1: 'Amit Singh', col2: 'Bank Transfer', col3: '₹4,500', col4: 'Invalid IFSC', col5: '2 hrs ago', statusColor: 'var(--semantic-error-text)', statusBg: 'var(--semantic-error-bg)' },
    ]
  },
  'Total Disputes': {
    columns: ['Ticket ID', 'Trip ID', 'Raised By', 'Dispute Reason', 'Status', 'Time'],
    data: [
      { id: 'DIS-9011', col1: 'TRP-7721', col2: 'FastFreight Corp', col3: 'Payment Delayed', col4: 'Open', col5: '1 hr ago', statusColor: 'var(--semantic-warning-text)', statusBg: 'var(--semantic-warning-bg)' },
      { id: 'DIS-8822', col1: 'TRP-4400', col2: 'Driver Mahesh', col3: 'Loading Wait Time', col4: 'Investigating', col5: '3 hrs ago', statusColor: 'var(--semantic-info-text)', statusBg: 'var(--semantic-info-bg)' },
    ]
  },
  'Platform Revenue': {
    columns: ['Ref ID', 'Trip / Source', 'User', 'Amount Collected', 'Date'],
    data: [
      { id: 'FEE-1092', col1: 'TRP-8821', col2: 'Rahul Transports', col3: '₹850', col4: 'Mar 30, 2026', statusColor: 'var(--semantic-success-text)', statusBg: 'var(--semantic-success-bg)' },
      { id: 'FEE-1093', col1: 'TRP-9002', col2: 'Express Logistics', col3: '₹1,200', col4: 'Mar 30, 2026', statusColor: 'var(--semantic-success-text)', statusBg: 'var(--semantic-success-bg)' },
    ]
  },
  'Escrow Fund Releases': {
    columns: ['Release ID', 'Trip ID', 'Transporter', 'Amount', 'Status', 'Date'],
    data: [
      { id: 'ESC-9921', col1: 'TRP-0021', col2: 'Singh Logistics', col3: '₹45,000', col4: 'Processing', col5: '10 mins ago', statusColor: 'var(--semantic-warning-text)', statusBg: 'var(--semantic-warning-bg)' },
      { id: 'ESC-9922', col1: 'TRP-1144', col2: 'Speedy Fleet', col3: '₹12,400', col4: 'Completed', col5: '2 hrs ago', statusColor: 'var(--semantic-success-text)', statusBg: 'var(--semantic-success-bg)' },
    ]
  },
  'Open Support Tickets': {
    columns: ['Ticket ID', 'Topic', 'Opened By', 'Assigned To', 'Priority', 'Age'],
    data: [
      { id: 'TKT-1102', col1: 'App Crash Issue', col2: 'Driver Amit', col3: 'Unassigned', col4: 'High', col5: '4 hrs', statusColor: 'var(--semantic-error-text)', statusBg: 'var(--semantic-error-bg)' },
      { id: 'TKT-1105', col1: 'Login Failed', col2: 'Delhi Corp', col3: 'HelpDesk Agent 2', col4: 'Medium', col5: '1 day', statusColor: 'var(--semantic-warning-text)', statusBg: 'var(--semantic-warning-bg)' },
    ]
  },
  // Default Fallback
  'Default': {
    columns: ['Reference ID', 'Category', 'Entity', 'Status', 'Timestamp'],
    data: [
      { id: 'REF-001', col1: 'Generic', col2: 'System', col3: 'Active', col4: 'Just now', statusColor: 'var(--text-muted)', statusBg: 'var(--border-medium)' },
      { id: 'REF-002', col1: 'Generic', col2: 'System', col3: 'Active', col4: '2 hrs ago', statusColor: 'var(--text-muted)', statusBg: 'var(--border-medium)' }
    ]
  }
};


const DashboardListingPage = ({ subsetLabel = 'System Data', onBack }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [sortField, setSortField] = useState('');
  const [sortDir, setSortDir] = useState('asc');
  const [activeFilters, setActiveFilters] = useState({});

  // Fallback to default if config doesn't exist
  const activeConfig = CONFIGS[subsetLabel] || CONFIGS['Default'];

  // Auto-detect filterable columns (<= 6 unique values)
  const filterableColumns = useMemo(() => {
    const cols = {};
    activeConfig.columns.forEach((colName, idx) => {
      const key = idx === 0 ? 'id' : `col${idx}`;
      const uniqueValues = new Set();
      activeConfig.data.forEach(row => {
        if (row[key]) uniqueValues.add(row[key]);
      });
      // Detect an enumerated field to turn into a dropdown
      if (uniqueValues.size > 0 && uniqueValues.size <= 6) {
        cols[key] = { label: colName, options: Array.from(uniqueValues) };
      }
    });
    return cols;
  }, [activeConfig]);

  // Search, filter, and sort pipeline
  const filteredData = useMemo(() => {
    let result = activeConfig.data.filter(item => {
      // 1. Search Query
      const searchString = `${item.id || ''} ${item.col1 || ''} ${item.col2 || ''} ${item.col3 || ''} ${item.col4 || ''} ${item.col5 || ''}`.toLowerCase();
      if (searchQuery && !searchString.includes(searchQuery.toLowerCase())) return false;
      
      // 2. Exact Match Field Filters
      for (const [key, val] of Object.entries(activeFilters)) {
        if (val && item[key] !== val) return false;
      }
      return true;
    });

    // 3. Sorting
    if (sortField) {
      result.sort((a, b) => {
        const valA = String(a[sortField] || '');
        const valB = String(b[sortField] || '');
        return sortDir === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
      });
    }

    return result;
  }, [activeConfig, searchQuery, activeFilters, sortField, sortDir]);

  const activeFiltersCount = Object.values(activeFilters).filter(Boolean).length + (sortField ? 1 : 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 'var(--island-gap)', overflow: 'hidden' }}>
      
      {/* Top Context Header */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '16px 24px',
        border: '1px solid var(--border-medium)', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        flexShrink: 0
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button 
            onClick={onBack}
            style={{ 
              display: 'flex', alignItems: 'center', justifyContent: 'center', width: '36px', height: '36px', 
              borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', 
              color: 'var(--text-main)', cursor: 'pointer', transition: 'background-color 0.2s' 
            }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--border-light)'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-color)'}
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <h1 style={{ fontSize: '20px', fontWeight: '700', color: 'var(--text-main)', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
              {subsetLabel} <span style={{ fontSize: '12px', padding: '2px 8px', backgroundColor: 'var(--primary-light)', color: 'var(--primary-blue)', borderRadius: '12px', fontWeight: '600' }}>{filteredData.length} Found</span>
            </h1>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: '2px 0 0 0' }}>Viewing drilled-down records from dashboard scorecard.</p>
          </div>
        </div>
        
        <div style={{ display: 'flex', gap: '12px' }}>
          <button style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '8px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', color: 'var(--text-main)', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>
            <Download size={16} /> Export CSV
          </button>
        </div>
      </div>

      {/* Main Full-Width Data Pane */}
      <div style={{ flex: 1, minHeight: 0, display: 'flex', flexDirection: 'column', backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)', overflow: 'hidden' }}>
        
        {/* List Toolbar */}
        <div style={{ padding: '16px', borderBottom: '1px solid var(--border-light)', display: 'flex', gap: '12px', alignItems: 'center' }}>
          <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px', padding: '8px 14px', maxWidth: '400px' }}>
            <Search size={14} color="var(--text-lighter)" />
            <input 
              type="text" placeholder={`Search ${subsetLabel.toLowerCase()}...`} value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
              style={{ border: 'none', backgroundColor: 'transparent', outline: 'none', color: 'var(--text-main)', fontSize: '13px', width: '100%' }} 
            />
          </div>
          <button 
            onClick={() => setIsFilterOpen(true)}
            style={{ 
              display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '8px', 
              backgroundColor: activeFiltersCount > 0 ? 'var(--primary-light)' : 'transparent', 
              border: activeFiltersCount > 0 ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)', 
              color: activeFiltersCount > 0 ? 'var(--primary-blue)' : 'var(--text-main)', 
              fontSize: '13px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s' 
            }}
          >
            <Filter size={16} /> {activeFiltersCount > 0 ? `Filters (${activeFiltersCount})` : 'Filter'}
          </button>
        </div>

        {/* List Table Content */}
        <div style={{ flex: 1, overflow: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '800px' }}>
            <thead style={{ position: 'sticky', top: 0, backgroundColor: 'var(--card-bg)', zIndex: 1, borderBottom: '1px solid var(--border-medium)' }}>
              <tr>
                {activeConfig.columns.map((colName, idx) => (
                  <th key={idx} style={{ padding: '16px 20px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    {colName}
                  </th>
                ))}
                <th style={{ padding: '16px 20px', width: '40px' }}></th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((item, rowIdx) => (
                <tr 
                  key={rowIdx} 
                  style={{ borderBottom: '1px solid var(--border-light)', transition: 'background-color 0.15s', cursor: 'pointer' }}
                  onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'var(--bg-color)'; }}
                  onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}
                >
                  <td style={{ padding: '16px 20px' }}>
                    <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--primary-blue)' }}>{item.id}</span>
                  </td>
                  <td style={{ padding: '16px 20px' }}>
                    <span style={{ fontSize: '13px', color: 'var(--text-main)', fontWeight: '500' }}>{item.col1}</span>
                  </td>
                  <td style={{ padding: '16px 20px' }}>
                    <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{item.col2}</span>
                  </td>
                  {item.col3 && (
                    <td style={{ padding: '16px 20px' }}>
                      <span style={{ fontSize: '13px', color: 'var(--text-main)' }}>{item.col3}</span>
                    </td>
                  )}
                  {item.col4 && (
                    <td style={{ padding: '16px 20px' }}>
                      {/* Determine if col4 is the "Status" column to render a badge */}
                      {item.statusBg && activeConfig.columns.length > 4 ? (
                        <span style={{ fontSize: '12px', display: 'inline-flex', padding: '4px 8px', backgroundColor: item.statusBg, color: item.statusColor, borderRadius: '6px', fontWeight: '600', border: '1px solid currentColor', opacity: 0.9 }}>
                          {item.col4}
                        </span>
                      ) : (
                        <span style={{ fontSize: '13px', color: 'var(--text-main)' }}>{item.col4}</span>
                      )}
                    </td>
                  )}
                  {item.col5 && (
                    <td style={{ padding: '16px 20px' }}>
                      <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{item.col5}</span>
                    </td>
                  )}
                  <td style={{ padding: '16px 20px', textAlign: 'right', color: 'var(--text-muted)' }}>
                    <ChevronRight size={18} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredData.length === 0 && (
            <div style={{ padding: '64px', textAlign: 'center' }}>
              <AlertCircle size={32} color="var(--border-medium)" style={{ marginBottom: '16px' }} />
              <p style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)', margin: '0 0 8px 0' }}>No viewable records found.</p>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0 }}>Try adjusting your search criteria.</p>
            </div>
          )}

        </div>
      </div>

      <FilterOverlay 
        isOpen={isFilterOpen} 
        onClose={() => setIsFilterOpen(false)}
        title="Filter Records"
        onApply={() => setIsFilterOpen(false)}
        onClear={() => {
          setActiveFilters({});
          setSortField('');
          setSortDir('asc');
        }}
      >
        <div style={{ marginBottom: '24px' }}>
          <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)', marginBottom: '8px', display: 'block' }}>Sort By Field</label>
          <div style={{ position: 'relative' }}>
            <select 
              value={sortField || ''} 
              onChange={e => setSortField(e.target.value)}
              style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', fontSize: '14px', appearance: 'none', outline: 'none', cursor: 'pointer' }}
            >
              <option value="">None</option>
              {activeConfig.columns.map((c, i) => (
                <option key={i} value={i === 0 ? 'id' : `col${i}`}>{c}</option>
              ))}
            </select>
            <ChevronDown size={16} color="var(--text-muted)" style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
          </div>
        </div>

        <div style={{ marginBottom: '24px' }}>
          <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)', marginBottom: '8px', display: 'block' }}>Sort Direction</label>
          <div style={{ position: 'relative' }}>
            <select 
              value={sortDir} 
              onChange={e => setSortDir(e.target.value)}
              disabled={!sortField}
              style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: sortField ? 'var(--bg-color)' : 'var(--card-bg)', color: sortField ? 'var(--text-main)' : 'var(--text-muted)', fontSize: '14px', appearance: 'none', outline: 'none', cursor: sortField ? 'pointer' : 'not-allowed', opacity: sortField ? 1 : 0.6 }}
            >
              <option value="asc">Ascending (A-Z / 0-9)</option>
              <option value="desc">Descending (Z-A / 9-0)</option>
            </select>
            <ChevronDown size={16} color="var(--text-muted)" style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', opacity: sortField ? 1 : 0.6 }} />
          </div>
        </div>

        {Object.entries(filterableColumns).length > 0 && (
          <div style={{ height: '1px', backgroundColor: 'var(--border-light)', margin: '16px 0 24px 0' }} />
        )}

        {Object.entries(filterableColumns).map(([key, config]) => (
          <div key={key} style={{ marginBottom: '20px' }}>
            <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)', marginBottom: '8px', display: 'block' }}>{config.label}</label>
            <div style={{ position: 'relative' }}>
              <select 
                value={activeFilters[key] || ''} 
                onChange={(e) => setActiveFilters(prev => ({ ...prev, [key]: e.target.value }))}
                style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', fontSize: '14px', appearance: 'none', outline: 'none', cursor: 'pointer' }}
              >
                <option value="">All {config.label}</option>
                {config.options.map(opt => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
              <ChevronDown size={16} color="var(--text-muted)" style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
            </div>
          </div>
        ))}
      </FilterOverlay>
    </div>
  );
};

export default DashboardListingPage;
