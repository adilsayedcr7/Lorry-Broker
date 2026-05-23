import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  UserX, Truck, Users, FileX, ShieldBan, AlertTriangle, 
  ShieldAlert, UserMinus, ShieldCheck, DownloadCloud, 
  Search, Filter, AlertCircle 
} from 'lucide-react';
import { getRiskSummary, getHighRiskEntities, getActiveExceptions } from '../services/riskService';

const KPI_CARDS = [
  { label: 'High Cancellation Users', count: 14, badge: 'var(--semantic-error-text)', icon: UserX },
  { label: 'Low-Rated Transporters', count: 8, badge: 'var(--semantic-warning-text)', icon: Truck },
  { label: 'Low-Rated Drivers', count: 22, badge: 'var(--semantic-warning-text)', icon: Users },
  { label: 'Repeated POD Rejections', count: 5, badge: '#7E22CE', icon: FileX },
  { label: 'Fraud Flags Active', count: 3, badge: 'var(--semantic-error-text)', icon: ShieldBan },
  { label: 'New Risk Flags Today', count: 12, badge: 'var(--semantic-info-text)', icon: AlertTriangle },
  { label: 'Escalated Risk Cases', count: 7, badge: 'var(--text-main)', icon: ShieldAlert },
];

const TABS = [
  { id: 'cancellations', label: 'High Cancellation Users', icon: UserMinus },
  { id: 'transporters', label: 'Low-Rated Transporters', icon: Truck },
  { id: 'drivers', label: 'Low-Rated Drivers', icon: Users },
  { id: 'pod', label: 'Repeated POD Rejections', icon: FileX },
  { id: 'fraud', label: 'Fraud Flags', icon: ShieldBan },
  { id: 'all', label: 'All Risk Flags', icon: ShieldCheck },
];

const renderRiskBadge = (level) => {
  if (!level) return null;
  const map = {
    'Critical': { bg: 'var(--semantic-error-bg)', col: 'var(--semantic-error-text)' },
    'High': { bg: 'var(--semantic-warning-bg)', col: 'var(--semantic-warning-text)' },
    'Medium': { bg: 'var(--semantic-info-bg)', col: 'var(--semantic-info-text)' },
    'Low': { bg: 'var(--semantic-success-bg)', col: 'var(--semantic-success-text)' }
  };
  const st = map[level] || map['Medium'];
  return (
    <span style={{ padding: '4px 8px', borderRadius: '6px', fontSize: '11px', fontWeight: '700', backgroundColor: st.bg, color: st.col, display: 'inline-block' }}>
      {level}
    </span>
  );
};

const RiskMonitoringView = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('cancellations');
  const [riskData, setRiskData] = useState({
    summary: {},
    highRisk: [],
    exceptions: [],
    loading: true
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [summary, highRisk, exceptions] = await Promise.all([
          getRiskSummary(),
          getHighRiskEntities(),
          getActiveExceptions()
        ]);
        setRiskData({ summary, highRisk, exceptions, loading: false });
      } catch (err) {
        console.error('Failed to fetch risk data:', err);
        setRiskData(prev => ({ ...prev, loading: false }));
      }
    };
    fetchData();
  }, []);

  const goToDetail = (type, id) => {
    navigate(`/admin/risk-monitoring/detail?type=${type}&id=${id}`);
  };

  const renderCancellations = () => (
    <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '1200px' }}>
      <thead style={{ backgroundColor: 'var(--card-bg)', borderBottom: '1px solid var(--border-medium)' }}>
        <tr>
          {['Entity Info', 'Trips/Cancels', 'Cancel Rate & Trend', 'Last Cancel Info', 'Risk & Status', 'Action'].map(h => <th key={h} style={{ padding: '16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>{h}</th>)}
        </tr>
      </thead>
      <tbody>
        {riskData.loading ? (
           <tr><td colSpan={6} style={{ padding: '40px', textAlign: 'center' }}>Loading high risk entities...</td></tr>
        ) : riskData.highRisk.length === 0 ? (
           <tr><td colSpan={6} style={{ padding: '40px', textAlign: 'center' }}>No high risk entities identified.</td></tr>
        ) : riskData.highRisk.map((r, i) => (
          <tr key={i} style={{ borderBottom: '1px solid var(--border-light)' }}>
            <td style={{ padding: '16px' }}>
               <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--primary-blue)', cursor: 'pointer', display: 'block' }} onClick={() => goToDetail('cancellation', r.id)}>{r.name}</span>
               <span style={{ fontSize: '11px', backgroundColor: 'var(--bg-color)', padding: '2px 6px', borderRadius: '4px', textTransform: 'uppercase' }}>{r.type}</span>
            </td>
            <td style={{ padding: '16px', fontSize: '13px', color: 'var(--text-main)' }}>Total: {r.trips} | Cancels: <strong style={{ color: 'var(--semantic-error-text)'}}>{r.cancelled}</strong></td>
            <td style={{ padding: '16px' }}>
               <span style={{ fontSize: '18px', fontWeight: '700', color: 'var(--semantic-error-text)', display: 'block' }}>{r.rate}</span>
               <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{r.trend}</span>
            </td>
            <td style={{ padding: '16px', fontSize: '12px', color: 'var(--text-muted)' }}>{r.lastCancel}<br/>Score: <strong style={{ color: 'var(--text-main)'}}>{r.score}</strong></td>
            <td style={{ padding: '16px' }}>{renderRiskBadge(r.risk)}</td>
            <td style={{ padding: '16px' }}>
               <button onClick={() => goToDetail('cancellation', r.id)} style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', fontSize: '12px', fontWeight: '600', color: 'var(--text-main)', cursor: 'pointer' }}>Flag / View</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );

  const renderTransporters = () => (
    <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '1200px' }}>
      <thead style={{ backgroundColor: 'var(--card-bg)', borderBottom: '1px solid var(--border-medium)' }}>
        <tr>
          {['Transporter Info', 'Rating & Trend', 'Review Counts', 'Fleet/Driver Density', 'Disputes', 'Action'].map(h => <th key={h} style={{ padding: '16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>{h}</th>)}
        </tr>
      </thead>
      <tbody>
        {riskData.highRisk.filter(r => r.type === 'Transporter').map((r, i) => (
          <tr key={i} style={{ borderBottom: '1px solid var(--border-light)' }}>
            <td style={{ padding: '16px' }}>
               <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--primary-blue)', cursor: 'pointer', display: 'block' }} onClick={() => goToDetail('transporter', r.id)}>{r.name}</span>
               <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{r.mobile}</span>
            </td>
            <td style={{ padding: '16px' }}>
               <span style={{ fontSize: '18px', fontWeight: '700', color: 'var(--semantic-error-text)', display: 'block' }}>⭐ {r.rating}</span>
               <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{r.trend} Trend</span>
            </td>
            <td style={{ padding: '16px', fontSize: '13px', color: 'var(--text-main)' }}>Total: {r.reviews} <br/><strong style={{color:'var(--semantic-error-text)'}}>{r.badReviews}</strong> (1-2 Stars)</td>
            <td style={{ padding: '16px', fontSize: '13px', color: 'var(--text-main)' }}>{r.fleet} Trucks | {r.drivers} Drivers</td>
            <td style={{ padding: '16px', fontSize: '13px', color: 'var(--semantic-warning-text)' }}>{r.disputes} Active</td>
            <td style={{ padding: '16px' }}>
               <button onClick={() => goToDetail('transporter', r.id)} style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', fontSize: '12px', fontWeight: '600', color: 'var(--text-main)', cursor: 'pointer' }}>View Analytics</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );

  const renderFraud = () => (
    <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '1200px' }}>
      <thead style={{ backgroundColor: 'var(--card-bg)', borderBottom: '1px solid var(--border-medium)' }}>
        <tr>
          {['Flag ID', 'Entity Name', 'Fraud Category/Source', 'Severity/Status', 'Details', 'Action'].map(h => <th key={h} style={{ padding: '16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>{h}</th>)}
        </tr>
      </thead>
      <tbody>
        {riskData.loading ? (
             <tr><td colSpan={6} style={{ padding: '40px', textAlign: 'center' }}>Loading exceptions...</td></tr>
        ) : riskData.exceptions.length === 0 ? (
             <tr><td colSpan={6} style={{ padding: '40px', textAlign: 'center' }}>No active fraud/exceptions.</td></tr>
        ) : riskData.exceptions.map((r, i) => (
          <tr key={i} style={{ borderBottom: '1px solid var(--border-light)' }}>
            <td style={{ padding: '16px', fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>{r.id}</td>
            <td style={{ padding: '16px' }}>
               <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--primary-blue)', cursor: 'pointer', display: 'block' }} onClick={() => goToDetail('fraud', r.id)}>{r.name}</span>
               <span style={{ fontSize: '11px', backgroundColor: 'var(--bg-color)', padding: '2px 6px', borderRadius: '4px', textTransform: 'uppercase' }}>{r.type}</span>
            </td>
            <td style={{ padding: '16px' }}>
               <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)', display: 'block' }}>{r.cat}</span>
               <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{r.subType}</span>
            </td>
            <td style={{ padding: '16px' }}>
               {renderRiskBadge(r.sev)}
               <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block', marginTop: '4px' }}>{r.status}</span>
            </td>
            <td style={{ padding: '16px', fontSize: '12px', color: 'var(--text-muted)' }}>{r.details}</td>
            <td style={{ padding: '16px' }}>
               <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <button onClick={() => goToDetail('fraud', r.id)} style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid var(--semantic-error-border)', backgroundColor: 'var(--semantic-error-bg)', fontSize: '12px', fontWeight: '600', color: 'var(--semantic-error-text)', cursor: 'pointer' }}>Investigate</button>
                {(r.cat === 'SOS' || r.type === 'SOS') && (
                  <button onClick={() => navigate('/admin/exceptions')} style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid var(--semantic-error-border)', backgroundColor: 'transparent', fontSize: '11px', fontWeight: '600', color: 'var(--semantic-error-text)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', whiteSpace: 'nowrap' }}>
                    <svg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='currentColor' strokeWidth='2'><path d='M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6'/><polyline points='15 3 21 3 21 9'/><line x1='10' y1='14' x2='21' y2='3'/></svg>
                    View in Exceptions
                  </button>
                )}
              </div>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );


  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)', minWidth: 0, height: '100%' }}>
      
      {/* Header & Global KPIs */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '24px',
        boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
        display: 'flex', flexDirection: 'column', gap: '20px', flexShrink: 0
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
           <div>
             <h1 style={{ fontSize: 'var(--heading-xl)', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 4px 0', display: 'flex', alignItems: 'center', gap: '10px' }}>
               <ShieldAlert size={28} color="var(--primary-blue)" /> Risk Monitoring
             </h1>
             <p style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)', margin: 0 }}>
               Identify high-risk users, behaviors, and platform threats.
             </p>
           </div>
           <button style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', fontSize: '13px', fontWeight: '600', color: 'var(--text-main)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <DownloadCloud size={16}/> Export Risk Report
           </button>
        </div>
        
        <div style={{ display: 'flex', gap: '12px', overflowX: 'auto', paddingBottom: '12px' }}>
          {KPI_CARDS.map((k) => (
             <div key={k.label} style={{ padding: '12px 16px', borderRadius: '12px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', gap: '16px', minWidth: '220px' }}>
                <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--card-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                   <k.icon size={20} color={k.badge} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                  <span style={{ fontSize: '20px', fontWeight: '700', color: 'var(--text-main)' }}>{k.count}</span>
                  <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>{k.label}</span>
                </div>
             </div>
          ))}
        </div>
      </div>

      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', 
        boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
        display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0
      }}>
        
        {/* Sub-Section Navigation Tabs */}
        <div style={{ 
          display: 'flex', padding: '0 16px', borderBottom: '1px solid var(--border-medium)',
          overflowX: 'auto', flexShrink: 0
        }}>
          {TABS.map(tab => {
            const isActive = activeTab === tab.id;
            const Icon = tab.icon;
            
            return (
              <button
                key={tab.id} onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '16px 16px', border: 'none', background: 'none', cursor: 'pointer',
                  fontSize: '14px', fontWeight: isActive ? '600' : '500',
                  color: isActive ? 'var(--primary-blue)' : 'var(--text-muted)',
                  borderBottom: isActive ? `2px solid var(--primary-blue)` : '2px solid transparent',
                  transition: 'all 0.2s', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: '8px'
                }}
              >
                <Icon size={16} color={isActive ? 'var(--primary-blue)' : 'var(--text-lighter)'} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Universal Filter Bar Header */}
        <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border-light)', display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap', backgroundColor: 'var(--bg-color)' }}>
          <div style={{ 
            position: 'relative', width: '260px', display: 'flex', alignItems: 'center',
            backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', borderRadius: '8px', padding: '8px 12px'
          }}>
            <Search size={16} color="var(--text-lighter)" />
            <input 
              type="text" placeholder={`Search ${activeTab} registry...`}
              style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', marginLeft: '8px', fontSize: '13px' }}
            />
          </div>

          <div style={{ height: '24px', width: '1px', backgroundColor: 'var(--border-medium)' }} />

          {activeTab === 'cancellations' && (
              <>
                <select style={{ color: 'var(--text-main)', padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '12px', outline: 'none', backgroundColor: 'var(--card-bg)' }}><option>All Entity Types</option></select>
                <select style={{ color: 'var(--text-main)', padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '12px', outline: 'none', backgroundColor: 'var(--card-bg)' }}><option>Cancel Rate &gt; 30%</option></select>
                <select style={{ color: 'var(--text-main)', padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '12px', outline: 'none', backgroundColor: 'var(--card-bg)' }}><option>Critical Risk Only</option></select>
              </>
          )}

          {activeTab === 'transporters' && (
              <>
                <select style={{ color: 'var(--text-main)', padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '12px', outline: 'none', backgroundColor: 'var(--card-bg)' }}><option>Rating &lt; 3.0</option></select>
                <select style={{ color: 'var(--text-main)', padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '12px', outline: 'none', backgroundColor: 'var(--card-bg)' }}><option>Min 10 Reviews</option></select>
              </>
          )}

          {activeTab === 'fraud' && (
              <>
                <select style={{ color: 'var(--text-main)', padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '12px', outline: 'none', backgroundColor: 'var(--card-bg)' }}><option>All Fraud Categories</option><option>Device ID Spoofing</option><option>Payment Fraud</option></select>
                <select style={{ color: 'var(--text-main)', padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '12px', outline: 'none', backgroundColor: 'var(--card-bg)' }}><option>Status: Active Flag</option></select>
              </>
          )}

          <button style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '12px', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', cursor: 'pointer' }}>
             <Filter size={14}/> Reset Filters
          </button>
        </div>

        {/* Dynamic Table Routing Container */}
        <div style={{ flex: 1, overflow: 'auto' }}>
           {activeTab === 'cancellations' && renderCancellations()}
           {activeTab === 'transporters' && renderTransporters()}
           {(activeTab === 'drivers' || activeTab === 'pod' || activeTab === 'all') && (
              <div style={{ padding: '60px', textAlign: 'center', color: 'var(--text-muted)', fontSize: '14px' }}>
                 <AlertCircle size={32} style={{ marginBottom: '16px', opacity: 0.5 }} />
                 <br/>
                 Select an active row from High Cancellations, Low-Rated Transporters, or Fraud Flags to access the forensic detail dashboards.
              </div>
           )}
           {activeTab === 'fraud' && renderFraud()}
        </div>

      </div>
    </div>
  );
};

export default RiskMonitoringView;
