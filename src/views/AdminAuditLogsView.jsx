import React, { useState } from 'react';
import { 
  ClipboardList, Search, Filter, Calendar, Download, 
  MapPin, User, LogIn, DollarSign, ArrowRightLeft, ShieldAlert,
  ChevronDown, ArrowRight
} from 'lucide-react';

const MOCK_LOGS = [
  { id: 'AL-901', time: '10:42 AM, Today', actor: 'sarah.k@lorrydriver.in (Helpdesk)', category: 'Profile Changes', action: 'Updated KYC Status', target: 'ABC Logistics PVT LTD', details: 'Status: Pending -> Verified', severity: 'low', ip: '192.168.1.45' },
  { id: 'AL-902', time: '09:15 AM, Today', actor: 'System Auto-Rule', category: 'Trip Overrides', action: 'Route Recalculation Triggered', target: 'TRP-99021', details: 'Added +45km due to highway closure.', severity: 'medium', ip: 'internal' },
  { id: 'AL-903', time: '08:30 AM, Today', actor: 'manoj.t@lorrydriver.in (Finance)', category: 'Financial Actions', action: 'Manual Payout Authorized', target: 'Singh Transport', details: 'Amount: ₹12,400 | Ref: TXN-4422', severity: 'high', ip: '10.0.0.12' },
  { id: 'AL-904', time: 'Yesterday', actor: 'adil@lorrydriver.in (SuperAdmin)', category: 'Login History', action: 'Secure Dashboard Login', target: 'Platform Access', details: 'Session ID: se_88f9a2', severity: 'low', ip: '203.0.113.1' },
  { id: 'AL-905', time: 'Mar 24, 2026', actor: 'System Auto-Rule', category: 'Financial Actions', action: 'Penalty Assessed', target: 'TRP-98000', details: 'Late Delivery (-₹1,000)', severity: 'high', ip: 'internal' },
];

const CAT_COLORS = {
  'Profile Changes': { bg: 'rgba(59, 130, 246, 0.1)', text: 'var(--primary-blue)', icon: <User size={14} /> },
  'Trip Overrides': { bg: 'rgba(245, 158, 11, 0.1)', text: '#f59e0b', icon: <MapPin size={14} /> },
  'Financial Actions': { bg: 'rgba(239, 68, 68, 0.1)', text: 'var(--semantic-error-text)', icon: <DollarSign size={14} /> },
  'Login History': { bg: 'rgba(16, 185, 129, 0.1)', text: 'var(--semantic-success-text)', icon: <LogIn size={14} /> },
};

const AdminAuditLogsView = ({ userRole }) => {
  const [activeCategory, setActiveCategory] = useState('All Logs');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = ['All Logs', 'Profile Changes', 'Trip Overrides', 'Financial Actions', 'Login History'];

  const filteredLogs = MOCK_LOGS.filter(log => {
    const matchCat = activeCategory === 'All Logs' || log.category === activeCategory;
    const matchSearch = Object.values(log).some(val => String(val).toLowerCase().includes(searchQuery.toLowerCase()));
    return matchCat && matchSearch;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 'var(--island-gap)' }}>
      {/* Header */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '20px 24px',
        border: '1px solid var(--border-medium)', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        flexShrink: 0, flexWrap: 'wrap', gap: '16px'
      }}>
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>System Audit Logs</h1>
          <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: '4px 0 0 0' }}>Unalterable chronological record of platform activity.</p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button style={{
            display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '8px',
            backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', color: 'var(--text-main)',
            fontSize: '13px', fontWeight: '600', cursor: 'pointer'
          }}>
            <Calendar size={16} color="var(--text-muted)" /> Today <ChevronDown size={14} />
          </button>
          <button style={{
            display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '8px',
            backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', color: 'var(--text-main)',
            fontSize: '13px', fontWeight: '600', cursor: 'pointer'
          }}>
            <Download size={16} /> Export CSV
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)',
        display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, overflow: 'hidden'
      }}>
        
        {/* Toolbar */}
        <div style={{ display: 'flex', padding: '16px 24px', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-light)', flexWrap: 'wrap', gap: '16px' }}>
          <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', WebkitOverflowScrolling: 'touch', paddingBottom: '4px' }}>
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                style={{
                  padding: '6px 14px', borderRadius: '20px', fontSize: '13px', fontWeight: activeCategory === cat ? '600' : '500',
                  border: `1px solid ${activeCategory === cat ? 'var(--primary-blue)' : 'var(--border-medium)'}`,
                  backgroundColor: activeCategory === cat ? 'var(--primary-light)' : 'var(--bg-color)',
                  color: activeCategory === cat ? 'var(--primary-blue)' : 'var(--text-muted)',
                  cursor: 'pointer', transition: 'all 0.2s'
                }}
              >
                {cat}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px', padding: '6px 14px', width: '280px' }}>
              <Search size={14} color="var(--text-lighter)" />
              <input 
                type="text" placeholder="Search by user, IP, or action..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                style={{ border: 'none', backgroundColor: 'transparent', outline: 'none', color: 'var(--text-main)', fontSize: '13px', width: '100%' }}
              />
            </div>
            <button style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 14px', borderRadius: '8px', backgroundColor: 'transparent', border: '1px solid var(--border-medium)', color: 'var(--text-muted)', fontSize: '13px', fontWeight: '500', cursor: 'pointer' }}>
              <Filter size={16} /> Filters
            </button>
          </div>
        </div>

        {/* Audit Log Data Grid */}
        <div style={{ flex: 1, overflowY: 'auto', overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '1000px' }}>
            <thead style={{ position: 'sticky', top: 0, backgroundColor: 'var(--card-bg)', zIndex: 1, borderBottom: '1px solid var(--border-medium)' }}>
              <tr>
                <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Timestamp</th>
                <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Actor & IP</th>
                <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Category</th>
                <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Action Taken</th>
                <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Details</th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.map((log, idx) => (
                <tr key={idx} style={{ 
                  borderBottom: '1px solid var(--border-light)', transition: 'background-color 0.15s', cursor: 'pointer'
                }}
                onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-color)'}
                onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  <td style={{ padding: '16px 24px', fontSize: '13px', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      {log.severity === 'high' && <ShieldAlert size={14} color="var(--semantic-error-text)" />}
                      {log.time}
                    </div>
                  </td>
                  <td style={{ padding: '16px 24px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                      <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>{log.actor}</span>
                      <span style={{ fontSize: '11px', color: 'var(--semantic-info-text)', fontFamily: 'monospace' }}>IP: {log.ip}</span>
                    </div>
                  </td>
                  <td style={{ padding: '16px 24px' }}>
                    <div style={{ 
                      display: 'inline-flex', alignItems: 'center', gap: '6px',
                      backgroundColor: CAT_COLORS[log.category]?.bg, color: CAT_COLORS[log.category]?.text,
                      padding: '4px 10px', borderRadius: '6px', fontSize: '12px', fontWeight: '600' 
                    }}>
                      {CAT_COLORS[log.category]?.icon} {log.category}
                    </div>
                  </td>
                  <td style={{ padding: '16px 24px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                      <span style={{ fontSize: '13px', color: 'var(--text-main)', fontWeight: '500' }}>{log.action}</span>
                      <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Target: {log.target}</span>
                    </div>
                  </td>
                  <td style={{ padding: '16px 24px', fontSize: '13px', color: 'var(--text-muted)', maxWidth: '280px' }}>
                    <div style={{ display: 'flex', alignItems: 'flex-start', gap: '8px' }}>
                      <ArrowRightLeft size={14} style={{ flexShrink: 0, marginTop: '2px', color: 'var(--text-lighter)' }} />
                      <span style={{ lineHeight: '1.4' }}>{log.details}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          {filteredLogs.length === 0 && (
            <div style={{ padding: '48px', textAlign: 'center', color: 'var(--text-muted)' }}>
              <ClipboardList size={48} style={{ opacity: 0.2, marginBottom: '16px' }} />
              <p style={{ fontSize: '14px', fontWeight: '500' }}>No logs match the current filters.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminAuditLogsView;
