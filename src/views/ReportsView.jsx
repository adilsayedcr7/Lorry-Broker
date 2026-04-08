import React, { useState } from 'react';
import { 
  FileText, Search, Filter, Download, ArrowRight, Wallet, ShieldAlert, FileWarning, Calendar, ChevronDown
} from 'lucide-react';

const mockReports = {
  trips: [
    { id: 'TRP-99021', date: 'Mar 24', entities: 'Ramesh Fleet - ABC Logi', route: 'Mumbai → Delhi', cost: '₹48,500', status: 'Completed', onTime: true },
    { id: 'TRP-99022', date: 'Mar 24', entities: 'SK Transport - Ziptruck', route: 'Chennai → Blr', cost: '₹12,400', status: 'In-Transit', onTime: true },
    { id: 'TRP-99023', date: 'Mar 23', entities: 'Kalyan Lines - Express', route: 'Pune → Surat', cost: '₹22,100', status: 'Delayed', onTime: false }
  ],
  revenue: [
    { id: 'REV-041', date: 'Mar 24', entities: 'Logistics Hub', type: 'Commission', amount: '₹2,450', status: 'Settled', method: 'Bank Transfer' },
    { id: 'REV-042', date: 'Mar 24', entities: 'Express Freight', type: 'Platform Fee', amount: '₹1,200', status: 'Pending', method: 'UPI' }
  ],
  insurance: [
    { id: 'CLM-089', date: 'Mar 18', entities: 'SK Transport', type: 'Cargo Damage', claimAmount: '₹85,000', status: 'Under Review', adjuster: 'Sarah K.' },
    { id: 'CLM-090', date: 'Mar 02', entities: 'Ramesh Fleet', type: 'Accident', claimAmount: '₹340,000', status: 'Approved', adjuster: 'Mike T.' }
  ],
  disputes: [
    { id: 'DSP-012', date: 'Mar 22', entities: 'ABC Logi vs Driver #981', reason: 'Late Delivery Penalty', amount: '₹5,000', status: 'Active', resolving: 'Admin' }
  ]
};

const ReportsView = ({ userRole }) => {
  const [activeTab, setActiveTab] = useState('trips');
  const [searchQuery, setSearchQuery] = useState('');

  const tabs = [
    { id: 'trips', label: 'Trips Report', icon: <FileText size={16} /> },
    { id: 'revenue', label: 'Revenue Report', icon: <Wallet size={16} />, roleReq: 'finance' },
    { id: 'insurance', label: 'Insurance Claims', icon: <ShieldAlert size={16} /> },
    { id: 'disputes', label: 'Dispute Report', icon: <FileWarning size={16} /> }
  ];

  // Filter tabs based on role if needed. Superadmin sees all. Finance sees Revenue.
  const visibleTabs = tabs.filter(t => !t.roleReq || userRole === 'superadmin' || userRole === t.roleReq);

  const getActiveData = () => {
    let data = mockReports[activeTab] || [];
    if (searchQuery) {
      data = data.filter(item => 
        Object.values(item).some(val => 
          String(val).toLowerCase().includes(searchQuery.toLowerCase())
        )
      );
    }
    return data;
  };

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case 'completed': case 'settled': case 'approved': return 'var(--semantic-success-text)';
      case 'in-transit': case 'pending': case 'under review': case 'active': return 'var(--semantic-info-text)';
      case 'delayed': return 'var(--semantic-error-text)';
      default: return 'var(--text-muted)';
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, gap: 'var(--island-gap)', minHeight: 0 }}>
      
      {/* Header */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '20px 24px',
        border: '1px solid var(--border-medium)', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        flexShrink: 0, flexWrap: 'wrap', gap: '16px'
      }}>
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>Reports</h1>
          <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: '4px 0 0 0' }}>Generate, view, and analyze historical data logs.</p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button style={{
            display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '8px',
            backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', color: 'var(--text-main)',
            fontSize: '13px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s'
          }}>
            <Calendar size={16} color="var(--text-muted)" /> Last 30 Days <ChevronDown size={14} />
          </button>
          <button style={{
            display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '8px',
            backgroundColor: 'var(--primary-blue)', border: 'none', color: 'white',
            fontSize: '13px', fontWeight: '600', cursor: 'pointer', boxShadow: '0 4px 12px rgba(59, 130, 246, 0.25)'
          }}>
            <Download size={16} /> Export Current View
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)',
        display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, overflow: 'hidden'
      }}>
        
        {/* Tab Navigation */}
        <div style={{
          display: 'flex', borderBottom: '1px solid var(--border-light)', padding: '0 16px', overflowX: 'auto', WebkitOverflowScrolling: 'touch'
        }}>
          {visibleTabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                display: 'flex', alignItems: 'center', gap: '8px', padding: '16px 20px', border: 'none',
                backgroundColor: 'transparent', cursor: 'pointer', fontSize: '14px', fontWeight: '600',
                color: activeTab === tab.id ? 'var(--primary-blue)' : 'var(--text-muted)',
                borderBottom: activeTab === tab.id ? '2px solid var(--primary-blue)' : '2px solid transparent',
                transition: 'all 0.2s', marginBottom: '-1px', flexShrink: 0, whiteSpace: 'nowrap'
              }}
              onMouseOver={(e) => {
                if (activeTab !== tab.id) e.currentTarget.style.color = 'var(--text-main)';
              }}
              onMouseOut={(e) => {
                if (activeTab !== tab.id) e.currentTarget.style.color = 'var(--text-muted)';
              }}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>

        {/* Toolbar */}
        <div style={{ display: 'flex', padding: '16px 24px', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-light)', flexWrap: 'wrap', gap: '16px' }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: 'var(--bg-color)',
            border: '1px solid var(--border-medium)', borderRadius: '8px', padding: '8px 16px',
            width: '320px'
          }}>
            <Search size={16} color="var(--text-lighter)" />
            <input 
              type="text"
              placeholder={`Search ${activeTab} records...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                border: 'none', backgroundColor: 'transparent', outline: 'none', color: 'var(--text-main)',
                fontSize: '13px', width: '100%'
              }}
            />
          </div>
          <button style={{
            display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '8px',
            backgroundColor: 'transparent', border: '1px solid var(--border-medium)', color: 'var(--text-muted)',
            fontSize: '13px', fontWeight: '500', cursor: 'pointer'
          }}>
            <Filter size={16} /> Advanced Filters
          </button>
        </div>

        {/* Dynamic Table */}
        <div style={{ flex: 1, overflowY: 'auto', overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '900px' }}>
            <thead style={{ position: 'sticky', top: 0, backgroundColor: 'var(--card-bg)', zIndex: 1, borderBottom: '1px solid var(--border-medium)' }}>
              <tr>
                {/* Dynamically generate headers based on the first item of active data */}
                {mockReports[activeTab][0] && Object.keys(mockReports[activeTab][0]).map((key) => {
                  if (key === 'onTime') return null; // hide raw bol value
                  return (
                    <th key={key} style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </th>
                  );
                })}
                <th style={{ padding: '16px 24px', width: '40px' }}></th>
              </tr>
            </thead>
            <tbody>
              {getActiveData().map((row, idx) => (
                <tr key={idx} style={{ 
                  borderBottom: '1px solid var(--border-light)', 
                  transition: 'background-color 0.15s',
                  cursor: 'pointer'
                }}
                onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-color)'}
                onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  {Object.entries(row).map(([key, value]) => {
                    if (key === 'onTime') return null;
                    if (key === 'status') {
                      return (
                        <td key={key} style={{ padding: '16px 24px', fontSize: '13px', fontWeight: '500', color: getStatusColor(value) }}>
                          <div style={{ display: 'inline-flex', alignItems: 'center', backgroundColor: `${getStatusColor(value)}15`, padding: '4px 10px', borderRadius: '12px' }}>
                            {value}
                          </div>
                        </td>
                      );
                    }
                    if (key === 'id') {
                      return <td key={key} style={{ padding: '16px 24px', fontSize: '13px', fontWeight: '600', color: 'var(--primary-blue)' }}>{value}</td>;
                    }
                    if (key === 'cost' || key === 'amount' || key === 'claimAmount') {
                      return <td key={key} style={{ padding: '16px 24px', fontSize: '13px', fontWeight: '600', color: 'var(--text-main)', fontVariantNumeric: 'tabular-nums' }}>{value}</td>;
                    }
                    return <td key={key} style={{ padding: '16px 24px', fontSize: '13px', color: 'var(--text-muted)' }}>{value}</td>;
                  })}
                  <td style={{ padding: '16px 24px', textAlign: 'right' }}>
                    <button style={{ backgroundColor: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--text-lighter)' }} title="View details">
                      <ArrowRight size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {getActiveData().length === 0 && (
            <div style={{ padding: '48px', textAlign: 'center', color: 'var(--text-muted)' }}>
              <FileText size={48} style={{ opacity: 0.2, marginBottom: '16px' }} />
              <p style={{ fontSize: '14px', fontWeight: '500' }}>No records found matching your search.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default ReportsView;
