import React, { useState } from 'react';
import { 
  CalendarRange, DownloadCloud, Settings2, RotateCw
} from 'lucide-react';

import { OperationsAnalytics } from '../components/analytics/OperationsAnalytics';
import { FinancialAnalytics } from '../components/analytics/FinancialAnalytics';
import { UserEntityAnalytics } from '../components/analytics/UserEntityAnalytics';
import { SystemPerformanceAnalytics } from '../components/analytics/SystemPerformanceAnalytics';

const AnalyticsDashboardView = ({ userRole }) => {
  const [activeTab, setActiveTab] = useState('operations');
  const [globalDateRange, setGlobalDateRange] = useState('This Month');
  const [compareEnabled, setCompareEnabled] = useState(false);
  const [refreshInterval, setRefreshInterval] = useState('Off');
  
  const lastRefreshed = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});

  const tabs = [
    { id: 'operations', label: 'Operations Analytics' },
    { id: 'financials', label: 'Financial Analytics' },
    { id: 'users', label: 'User & Entity Analytics' },
    { id: 'system', label: 'Performance Metrics' }
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)', paddingBottom: '24px', flex: 1, minHeight: 0, overflowY: 'auto' }}>
      
      {/* Global Header & Controls */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '20px 24px',
        border: '1px solid var(--border-medium)', display: 'flex', flexDirection: 'column', gap: '20px'
      }}>
        {/* Top Title Row */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px' }}>
          <div>
            <h1 style={{ fontSize: '22px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>Analytics Dashboard</h1>
            <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: '4px 0 0 0' }}>Platform-wide performance insights and operational metrics</p>
          </div>
          
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <RotateCw size={12} /> Last Refreshed: {lastRefreshed}
            </span>
            <button style={{
              display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '8px',
              backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', color: 'var(--text-main)',
              fontSize: '13px', fontWeight: '600', cursor: 'pointer'
            }}>
              <DownloadCloud size={16} /> Export PDF
            </button>
            <button style={{
              display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '8px',
              backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', color: 'var(--text-main)',
              fontSize: '13px', fontWeight: '600', cursor: 'pointer'
            }}>
              <Settings2 size={16} /> Customise Layout
            </button>
          </div>
        </div>

        {/* Global Controls Row */}
        <div style={{ display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap', paddingTop: '16px', borderTop: '1px solid var(--border-light)' }}>
          <div style={{ display: 'flex', alignItems: 'center' }}>
             <select 
                value={globalDateRange} 
                onChange={e => setGlobalDateRange(e.target.value)}
                style={{
                  padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)',
                  color: 'var(--text-main)', fontSize: '13px', fontWeight: '500', outline: 'none', cursor: 'pointer'
                }}
             >
                {['Today', 'Last 7 Days', 'Last 30 Days', 'This Month', 'Last Month', 'Last 3 Months', 'Last 6 Months', 'This Year', 'Custom Range'].map(opt => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
             </select>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', borderLeft: '1px solid var(--border-light)', paddingLeft: '16px' }}>
            <label style={{ fontSize: '13px', color: 'var(--text-main)', fontWeight: '500' }}>Compare to Previous:</label>
            <div 
              onClick={() => setCompareEnabled(!compareEnabled)}
              style={{
                width: '36px', height: '20px', borderRadius: '10px', backgroundColor: compareEnabled ? 'var(--primary-blue)' : 'var(--border-medium)',
                position: 'relative', cursor: 'pointer', transition: 'all 0.2s'
              }}
            >
              <div style={{
                position: 'absolute', top: '2px', left: compareEnabled ? '18px' : '2px', width: '16px', height: '16px',
                borderRadius: '50%', backgroundColor: 'white', transition: 'all 0.2s', boxShadow: 'var(--shadow-sm)'
              }} />
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', borderLeft: '1px solid var(--border-light)', paddingLeft: '16px' }}>
             <label style={{ fontSize: '13px', color: 'var(--text-main)', fontWeight: '500' }}>Auto-Refresh:</label>
             <select 
                value={refreshInterval} 
                onChange={e => setRefreshInterval(e.target.value)}
                style={{
                  padding: '6px 10px', borderRadius: '6px', border: '1px solid var(--border-medium)', backgroundColor: 'transparent',
                  color: 'var(--text-muted)', fontSize: '12px', outline: 'none', cursor: 'pointer'
                }}
             >
                {['Off', '5 min', '15 min', '30 min'].map(opt => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
             </select>
          </div>
        </div>
      </div>

      {/* Analytics Sub-navigation Tabs */}
      <div style={{
        display: 'flex', borderBottom: '1px solid var(--border-medium)', gap: '24px', padding: '0 8px', overflowX: 'auto', WebkitOverflowScrolling: 'touch'
      }}>
        {tabs.map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={{
              padding: '12px 4px', border: 'none', backgroundColor: 'transparent', cursor: 'pointer',
              fontSize: '14px', fontWeight: '600', color: activeTab === tab.id ? 'var(--primary-blue)' : 'var(--text-muted)',
              borderBottom: activeTab === tab.id ? '2px solid var(--primary-blue)' : '2px solid transparent',
              transition: 'all 0.2s', whiteSpace: 'nowrap', marginBottom: '-1px'
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Dynamic Module Rendering */}
      <div style={{ flex: 1, minHeight: 0 }}>
         {activeTab === 'operations' && <OperationsAnalytics dateRange={globalDateRange} compare={compareEnabled} />}
         {activeTab === 'financials' && <FinancialAnalytics dateRange={globalDateRange} compare={compareEnabled} />}
         {activeTab === 'users' && <UserEntityAnalytics dateRange={globalDateRange} compare={compareEnabled} />}
         {activeTab === 'system' && <SystemPerformanceAnalytics dateRange={globalDateRange} compare={compareEnabled} />}
      </div>

    </div>
  );
};

export default AnalyticsDashboardView;
