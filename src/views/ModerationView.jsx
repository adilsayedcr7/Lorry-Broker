import React, { useState } from 'react';
import { ShieldAlert, Flag, EyeOff, ShieldBan, FileText, Search, Download, AlertCircle, Clock, Filter, AlertTriangle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const KPI_CARDS = [
  { label: 'Pending Flagged Reviews', count: 12, icon: Flag, badge: 'var(--semantic-warning-text)' },
  { label: 'Hidden Reviews (Month)', count: 45, icon: EyeOff, badge: 'var(--text-main)' },
  { label: 'Blacklisted Entities', count: 8, icon: ShieldBan, badge: 'var(--semantic-error-text)' },
  { label: 'Avg Time to Moderate', count: '4.2h', icon: Clock, badge: 'var(--primary-blue)' }
];

const TABS = [
  { id: 'flagged', label: 'Flagged Reviews', icon: Flag, pending: 12 },
  { id: 'hidden', label: 'Hidden Reviews', icon: EyeOff, pending: 0 },
  { id: 'blacklist', label: 'Blacklist Controls', icon: ShieldBan, pending: 8 },
  { id: 'history', label: 'Moderation Audit Log', icon: FileText, pending: 0 }
];

// --- Mock Data ---
const flagged = [
  { id: 'REV-1002', reviewer: 'Alpha Logistics', reviewerType: 'Company', reviewed: 'Ramesh Patel', reviewedType: 'Driver', star: 1, text: 'Terrible driver. Demanded extra cash.', trip: 'TRP-8104', cat: 'Offensive Content', by: 'System Auto', date: '15 Mar 2026', pending: 2, sentiment: 'Negative', bias: 3.8 },
  { id: 'REV-1088', reviewer: 'Safe Express', reviewerType: 'Transporter', reviewed: 'Delhivery Hub', reviewedType: 'Company', star: 5, text: 'Great hub.', trip: 'TRP-8800', cat: 'Fake Review / Spam', by: 'Reporter (User)', date: '16 Mar 2026', pending: 1, sentiment: 'Positive', bias: 4.9 }
];

const hidden = [
  { id: 'REV-0941', reviewer: 'Vijay Nair', reviewerType: 'Driver', reviewed: 'Fast Movers', reviewedType: 'Transporter', star: 1, text: '[REDACTED]', hiddenCat: 'Policy Violation', hiddenBy: 'Admin Priya', date: '10 Mar 2026', trip: 'TRP-7111', origFlag: 'FLG-811' }
];

const blacklist = [
  { id: 'BLK-001', badEntity: 'Karan Transport', badType: 'Transporter', by: 'Alpha Logistics', byType: 'Company', reason: 'Fraud / Severe Misconduct', date: '01 Mar 2026', scope: 'Entity-Level', futureHidden: 'Yes', tripsPrior: 24 }
];

const history = [
  { id: 'LOG-9912', type: 'Hide', affectedRev: 'REV-0941', affectedEntity: 'Vijay Nair', oldStage: 'Active', newStage: 'Hidden', reason: 'Review violated our policies against doxing.', admin: 'Admin Priya', date: '10 Mar 2026, 14:22', ip: '192.168.1.44' },
  { id: 'LOG-9911', type: 'Flag', affectedRev: 'REV-1002', affectedEntity: 'Auto-Detect', oldStage: 'Active', newStage: 'Flagged', reason: 'Triggered by high negative sentiment threshold.', admin: 'System Engine', date: '15 Mar 2026, 09:12', ip: '10.0.0.1' },
];

const ModerationView = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('flagged');

  const goToFlagDetail = (id) => navigate(`/admin/moderation/detail?type=flag&id=${id}`);
  const goToBlacklistDetail = (id) => navigate(`/admin/moderation/detail?type=blacklist&id=${id}`);

  const renderBadge = (txt, t) => {
    const sets = {
      'err': { bg: 'var(--semantic-error-bg)', c: 'var(--semantic-error-text)' },
      'warn': { bg: 'var(--semantic-warning-bg)', c: 'var(--semantic-warning-text)' },
      'succ': { bg: 'var(--semantic-success-bg)', c: 'var(--semantic-success-text)' },
      'info': { bg: 'var(--semantic-info-bg)', c: 'var(--semantic-info-text)' }
    };
    const s = sets[t] || sets['info'];
    return <span style={{ padding: '4px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: '700', backgroundColor: s.bg, color: s.c, textTransform: 'uppercase' }}>{txt}</span>;
  };

  const renderFlagged = () => (
    <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '1300px' }}>
      <thead style={{ backgroundColor: 'var(--bg-color)', borderBottom: '1px solid var(--border-medium)' }}>
        <tr>
          <th style={{ padding: '16px 20px', width: '40px' }}><input type="checkbox" /></th>
          {['Review ID / Entities', 'Content Details', 'Flag Origin', 'Audit Metrics', 'Action'].map(h => <th key={h} style={{ padding: '16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>{h}</th>)}
        </tr>
      </thead>
      <tbody>
        {flagged.map((r, i) => (
          <tr key={r.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
            <td style={{ padding: '16px 20px' }}><input type="checkbox" /></td>
            <td style={{ padding: '16px' }}>
               <strong style={{ display: 'block', fontSize: '13px', color: 'var(--text-main)', marginBottom: '4px' }}>{r.id}</strong>
               <div style={{ display: 'flex', gap: '8px', fontSize: '12px' }}>
                  <span style={{ color: 'var(--primary-blue)', fontWeight:'600', cursor:'pointer' }}>{r.reviewer}</span>
                  <span style={{ color: 'var(--text-muted)'}}>→</span>
                  <span style={{ color: 'var(--text-main)', fontWeight:'500', cursor:'pointer'}}>{r.reviewed}</span>
               </div>
            </td>
            <td style={{ padding: '16px', fontSize: '12px', maxWidth: '280px' }}>
               <span style={{ display:'block', color: 'var(--semantic-warning-text)', fontWeight: '700', marginBottom: '4px'}}>⭐ {r.star}.0</span>
               <span style={{ color: 'var(--text-muted)' }}>"{r.text}"</span>
               <span style={{ display:'block', marginTop: '6px', color: 'var(--primary-blue)', cursor: 'pointer', fontWeight: '600' }}>{r.trip}</span>
            </td>
            <td style={{ padding: '16px' }}>
               {renderBadge(r.cat, 'err')}
               <span style={{ display: 'block', fontSize: '11px', color: 'var(--text-muted)', marginTop: '8px' }}>By: <strong>{r.by}</strong></span>
               <span style={{ display: 'block', fontSize: '11px', color: 'var(--text-lighter)' }}>{r.date}</span>
            </td>
            <td style={{ padding: '16px', fontSize: '12px' }}>
               <span style={{ display: 'block', color: r.pending >= 2 ? 'var(--semantic-error-text)' : 'var(--text-main)', fontWeight:'600'}}>{r.pending} Days Pending</span>
               <span style={{ display: 'block', color: 'var(--text-muted)', marginTop: '4px'}}>Sentiment: <strong style={{color: r.sentiment==='Negative'?'var(--semantic-error-text)':'var(--semantic-success-text)'}}>{r.sentiment}</strong></span>
               <span style={{ display: 'block', color: 'var(--text-muted)', marginTop: '4px'}}>Rvwr Bias: <strong>{r.bias}/5</strong></span>
            </td>
            <td style={{ padding: '16px' }}>
               <button onClick={() => goToFlagDetail(r.id)} style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid var(--semantic-error-border)', backgroundColor: 'var(--semantic-error-bg)', fontSize: '12px', fontWeight: '600', color: 'var(--semantic-error-text)', cursor: 'pointer' }}>Resolve Setup</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );

  const renderHidden = () => (
    <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '1000px' }}>
      <thead style={{ backgroundColor: 'var(--bg-color)', borderBottom: '1px solid var(--border-medium)' }}>
        <tr>{['Review ID / Target', 'Original Content Overview', 'Hiding Context', 'Action'].map(h => <th key={h} style={{ padding: '16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>{h}</th>)}</tr>
      </thead>
      <tbody>
        {hidden.map((r) => (
          <tr key={r.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
            <td style={{ padding: '16px' }}>
               <strong style={{ display: 'block', fontSize: '13px', color: 'var(--text-main)', marginBottom: '4px' }}>{r.id}</strong>
               <div style={{ display: 'flex', gap: '8px', fontSize: '12px' }}>
                  <span style={{ color: 'var(--primary-blue)', fontWeight:'600', cursor:'pointer' }}>{r.reviewer}</span>
                  <span style={{ color: 'var(--text-muted)'}}>→</span>
                  <span style={{ color: 'var(--text-main)', fontWeight:'500', cursor:'pointer'}}>{r.reviewed}</span>
               </div>
            </td>
            <td style={{ padding: '16px', fontSize: '12px', maxWidth: '280px' }}>
               <span style={{ display:'block', color: 'var(--semantic-warning-text)', fontWeight: '700', marginBottom: '4px'}}>⭐ {r.star}.0</span>
               <span style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>{r.text}</span>
            </td>
            <td style={{ padding: '16px' }}>
               {renderBadge(r.hiddenCat, 'err')}
               <span style={{ display: 'block', fontSize: '11px', color: 'var(--text-muted)', marginTop: '8px' }}>By: <strong>{r.hiddenBy}</strong></span>
               <span style={{ display: 'block', fontSize: '11px', color: 'var(--text-lighter)' }}>{r.date}</span>
            </td>
            <td style={{ padding: '16px', display: 'flex', gap: '8px' }}>
               <button onClick={() => goToFlagDetail(r.id)} style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', fontSize: '12px', fontWeight: '600', color: 'var(--text-main)', cursor: 'pointer' }}>View Detail</button>
               <button style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid var(--semantic-success-border)', backgroundColor: 'var(--semantic-success-bg)', fontSize: '12px', fontWeight: '600', color: 'var(--semantic-success-text)', cursor: 'pointer' }}>Restore</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );

  const renderBlacklist = () => (
    <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '1000px' }}>
      <thead style={{ backgroundColor: 'var(--bg-color)', borderBottom: '1px solid var(--border-medium)' }}>
        <tr>{['Ban ID', 'Target (Victim)', 'Initiator (Banned By)', 'Scope details', 'History Context', 'Action'].map(h => <th key={h} style={{ padding: '16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>{h}</th>)}</tr>
      </thead>
      <tbody>
        {blacklist.map((r) => (
          <tr key={r.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
            <td style={{ padding: '16px', fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>{r.id}</td>
            <td style={{ padding: '16px' }}>
               <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--semantic-error-text)', cursor: 'pointer', display: 'block' }}>{r.badEntity}</span>
               <span style={{ fontSize: '11px', backgroundColor: 'var(--bg-color)', padding: '2px 6px', borderRadius: '4px', textTransform: 'uppercase' }}>{r.badType}</span>
            </td>
            <td style={{ padding: '16px' }}>
               <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--primary-blue)', cursor: 'pointer', display: 'block' }}>{r.by}</span>
               <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{r.byType}</span>
            </td>
            <td style={{ padding: '16px' }}>
               {renderBadge(r.scope, 'info')}
               <span style={{ display: 'block', fontSize: '11px', color: 'var(--text-muted)', marginTop: '8px' }}>Reason: <strong>{r.reason}</strong></span>
               <span style={{ display: 'block', fontSize: '11px', color: 'var(--text-lighter)' }}>Since: {r.date}</span>
            </td>
            <td style={{ padding: '16px', fontSize: '12px', color: 'var(--text-muted)' }}>{r.tripsPrior} Shared Trips Before Ban</td>
            <td style={{ padding: '16px' }}>
               <button onClick={() => goToBlacklistDetail(r.id)} style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid var(--semantic-error-border)', backgroundColor: 'var(--semantic-error-bg)', fontSize: '12px', fontWeight: '600', color: 'var(--semantic-error-text)', cursor: 'pointer' }}>Manage Ban</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );

  const renderHistory = () => (
    <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '1000px' }}>
      <thead style={{ backgroundColor: 'var(--bg-color)', borderBottom: '1px solid var(--border-medium)' }}>
        <tr>{['Log Config', 'Mutation Details', 'Operational Reason', 'Actor / Signature'].map(h => <th key={h} style={{ padding: '16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>{h}</th>)}</tr>
      </thead>
      <tbody>
        {history.map((r) => (
          <tr key={r.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
            <td style={{ padding: '16px' }}>
               <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-main)', display: 'block', marginBottom: '4px' }}>{r.id}</span>
               {renderBadge(r.type, r.type === 'Hide' ? 'err' : 'warn')}
            </td>
            <td style={{ padding: '16px' }}>
               <span style={{ fontSize: '13px', color: 'var(--primary-blue)', display: 'block', fontWeight: '600', cursor: 'pointer' }}>{r.affectedRev} / {r.affectedEntity}</span>
               <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '11px', marginTop: '6px' }}>
                  <span style={{ padding: '2px 6px', backgroundColor: 'var(--bg-color)', color: 'var(--text-muted)', borderRadius: '4px' }}>{r.oldStage}</span>
                  <span style={{ color: 'var(--text-muted)'}}>→</span>
                  <span style={{ padding: '2px 6px', backgroundColor: 'var(--primary-light)', color: 'var(--primary-blue)', borderRadius: '4px', fontWeight: '700' }}>{r.newStage}</span>
               </div>
            </td>
            <td style={{ padding: '16px', fontSize: '12px', color: 'var(--text-muted)' }}>{r.reason}</td>
            <td style={{ padding: '16px', fontSize: '12px' }}>
               <span style={{ display: 'block', color: 'var(--text-main)', fontWeight: '600' }}>{r.admin}</span>
               <span style={{ display: 'block', color: 'var(--text-muted)' }}>{r.date}</span>
               <span style={{ display: 'block', color: 'var(--text-lighter)', fontFamily: 'monospace' }}>IP: {r.ip}</span>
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
               <ShieldAlert size={28} color="var(--semantic-error-text)" /> Platform Moderation
             </h1>
             <p style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)', margin: 0 }}>
               Review flagged content, enforce platform policies, and manage peer blacklists.
             </p>
           </div>
           <button style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', fontSize: '13px', fontWeight: '600', color: 'var(--text-main)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Download size={16}/> Export Full Compliance Log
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
        
        {/* Navigation Tabs */}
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
                {tab.pending > 0 && <span style={{ padding: '2px 6px', borderRadius: '12px', fontSize: '10px', fontWeight: '700', backgroundColor: 'var(--semantic-error-bg)', color: 'var(--semantic-error-text)' }}>{tab.pending}</span>}
              </button>
            );
          })}
        </div>

        {/* Unified Filter Bar header */}
        <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border-light)', display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap', backgroundColor: 'var(--bg-color)' }}>
          <div style={{ 
            position: 'relative', width: '260px', display: 'flex', alignItems: 'center',
            backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', borderRadius: '8px', padding: '8px 12px'
          }}>
            <Search size={16} color="var(--text-lighter)" />
            <input 
              type="text" placeholder={`Search ${activeTab}...`}
              style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', marginLeft: '8px', fontSize: '13px' }}
            />
          </div>

          <div style={{ height: '24px', width: '1px', backgroundColor: 'var(--border-medium)' }} />

          {activeTab === 'flagged' && (
              <>
                <select style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '12px', outline: 'none', backgroundColor: 'var(--card-bg)' }}><option>All Flag Source Types</option></select>
                <select style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '12px', outline: 'none', backgroundColor: 'var(--card-bg)' }}><option>All Flag Reason Categories</option></select>
                <button style={{ padding: '8px 16px', borderRadius: '8px', border: 'none', backgroundColor: 'var(--semantic-success-bg)', fontSize: '12px', fontWeight: '600', color: 'var(--semantic-success-text)', cursor: 'pointer' }}>Bulk Dismiss Selected</button>
              </>
          )}

          {activeTab === 'blacklist' && (
              <>
                <select style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '12px', outline: 'none', backgroundColor: 'var(--card-bg)' }}><option>Entity-Level Blacklists</option></select>
              </>
          )}

          <button style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '12px', backgroundColor: 'var(--card-bg)', cursor: 'pointer' }}>
             <Filter size={14}/> Reset
          </button>
        </div>

        {/* Dynamic Table Routing Container */}
        <div style={{ flex: 1, overflow: 'auto' }}>
           {activeTab === 'flagged' && renderFlagged()}
           {activeTab === 'hidden' && renderHidden()}
           {activeTab === 'blacklist' && renderBlacklist()}
           {activeTab === 'history' && renderHistory()}
        </div>

      </div>
    </div>
  );
};

export default ModerationView;
