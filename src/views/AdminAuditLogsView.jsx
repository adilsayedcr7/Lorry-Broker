import React, { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { 
  ClipboardList, Search, Filter, Calendar, Download, 
  MapPin, User, LogIn, DollarSign, ArrowRightLeft, ShieldAlert,
  ChevronDown, ArrowRight, X, Eye, Flag, FileText, Settings, Shield,
  RefreshCw, Clock, AlertTriangle, ExternalLink, MessageSquare
} from 'lucide-react';
import { getAuditLogs, getAuditStats } from '../services/auditService';

function mapLog(l) {
  return {
    id: l.id,
    timestamp: l.created_at ? new Date(l.created_at).toISOString().replace('T', ' ').slice(0, 23) : '—',
    actor: l.performed_by_username || l.performed_by || 'system',
    actorName: l.performed_by_name || l.performed_by || 'System',
    actorRole: l.actor_role || 'System',
    category: l.category || 'System & Config',
    action: l.action || 'Unknown Action',
    actionFull: l.action_detail || l.action || 'Unknown Action',
    target: l.target_name || l.target_id || '—',
    targetId: l.target_id || '—',
    targetType: l.target_type || 'System',
    severity: l.severity || 'Standard',
    prevValue: l.prev_value || '',
    newValue: l.new_value || '',
    status: l.status || 'Success',
    ip: l.ip_address || 'internal',
    device: l.device || 'System',
    location: l.location || 'Server',
    module: l.module || '—',
    sessionId: l.session_id || '',
    requestId: l.request_id || '',
    reason: l.reason || '',
    relatedLogs: l.related_log_ids || [],
    fields: l.changed_fields || [],
  };
}



const CATEGORY_CONFIG = {
  'Profile Change': { bg: 'rgba(59, 130, 246, 0.1)', text: '#3b82f6', icon: <User size={13} /> },
  'Trip Override': { bg: 'rgba(245, 158, 11, 0.1)', text: '#f59e0b', icon: <MapPin size={13} /> },
  'Financial': { bg: 'rgba(239, 68, 68, 0.1)', text: '#ef4444', icon: <DollarSign size={13} /> },
  'Login': { bg: 'rgba(16, 185, 129, 0.1)', text: '#10b981', icon: <LogIn size={13} /> },
  'Admin User': { bg: 'rgba(139, 92, 246, 0.1)', text: '#8b5cf6', icon: <Shield size={13} /> },
  'KYC & Compliance': { bg: 'rgba(6, 182, 212, 0.1)', text: '#06b6d4', icon: <FileText size={13} /> },
  'System & Config': { bg: 'rgba(107, 114, 128, 0.1)', text: '#6b7280', icon: <Settings size={13} /> },
};

const CATEGORIES = [
  { id: 'all', label: 'All Actions', count: MOCK_LOGS.length },
  { id: 'Profile Change', label: 'Profile Changes', count: 1 },
  { id: 'Trip Override', label: 'Trip Overrides', count: 1 },
  { id: 'Financial', label: 'Financial Actions', count: 1 },
  { id: 'Login', label: 'Login History', count: 2 },
  { id: 'Admin User', label: 'Admin User Actions', count: 1 },
  { id: 'KYC & Compliance', label: 'KYC & Compliance', count: 1 },
  { id: 'System & Config', label: 'System & Config Changes', count: 1 },
];

const severityBadge = (severity) => {
  const map = {
    'High Risk': { bg: 'var(--semantic-error-bg)', color: 'var(--semantic-error-text)', dot: '🔴' },
    'Medium': { bg: 'var(--semantic-warning-bg)', color: 'var(--semantic-warning-text)', dot: '🟡' },
    'Standard': { bg: 'var(--bg-color)', color: 'var(--text-muted)', dot: '🟢' },
  };
  const s = map[severity] || map['Standard'];
  return <span style={{ fontSize: '11px', fontWeight: '600', padding: '2px 8px', borderRadius: '4px', backgroundColor: s.bg, color: s.color }}>{s.dot} {severity}</span>;
};

const statusBadge = (status) => {
  const isSuccess = status === 'Success';
  return (
    <span style={{ fontSize: '11px', fontWeight: '600', padding: '2px 8px', borderRadius: '4px', backgroundColor: isSuccess ? 'var(--semantic-success-bg)' : 'var(--semantic-error-bg)', color: isSuccess ? 'var(--semantic-success-text)' : 'var(--semantic-error-text)' }}>
      {status}
    </span>
  );
};

const thStyle = { padding: '12px 16px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' };

// ── STATIC CONFIG ──────────────────────────────────────────────

// ── DETAIL PANEL ──────────────────────────────────────────────

const AuditDetailPanel = ({ log, onClose }) => {
  if (!log) return null;

  const catConfig = CATEGORY_CONFIG[log.category] || { bg: 'var(--bg-color)', text: 'var(--text-muted)', icon: null };

  const portalContent = (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 9999, display: 'flex', justifyContent: 'flex-end' }}>
      <div style={{ position: 'absolute', inset: 0, backgroundColor: 'rgba(0, 0, 0, 0.4)', backdropFilter: 'blur(4px)', animation: 'fadeIn 0.2s ease-out' }} onClick={onClose} />
      
      <div style={{ width: '720px', backgroundColor: 'var(--bg-color)', height: '100%', position: 'relative', display: 'flex', flexDirection: 'column', boxShadow: '-8px 0 24px rgba(0,0,0,0.15)', animation: 'slideInRight 0.3s cubic-bezier(0.16, 1, 0.3, 1)' }}>
        
        {/* Header */}
        <div style={{ padding: '24px', borderBottom: '1px solid var(--border-medium)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', backgroundColor: 'var(--card-bg)' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
              <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-muted)', fontFamily: 'monospace' }}>{log.id}</span>
              {statusBadge(log.status)}
              {severityBadge(log.severity)}
            </div>
            <h2 style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>{log.actionFull || log.action}</h2>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: '4px 0 0 0' }}>{log.timestamp}</p>
          </div>
          <button onClick={onClose} style={{ background: 'var(--bg-color)', border: '1px solid var(--border-medium)', cursor: 'pointer', color: 'var(--text-muted)', padding: '8px', borderRadius: '8px', display: 'flex' }}><X size={18} /></button>
        </div>

        {/* Body */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          {/* Action Category & Severity */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
            <div style={{ padding: '16px', backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-light)', borderRadius: '8px' }}>
              <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Action Category</span>
              <div style={{ marginTop: '8px', display: 'inline-flex', alignItems: 'center', gap: '6px', backgroundColor: catConfig.bg, color: catConfig.text, padding: '4px 10px', borderRadius: '6px', fontSize: '13px', fontWeight: '600' }}>
                {catConfig.icon} {log.category}
              </div>
            </div>
            <div style={{ padding: '16px', backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-light)', borderRadius: '8px' }}>
              <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Action Severity</span>
              <div style={{ marginTop: '8px' }}>{severityBadge(log.severity)}</div>
            </div>
          </div>

          {/* Previous / New Value */}
          {(log.prevValue || log.newValue) && (
            <div style={{ padding: '16px', backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-light)', borderRadius: '8px' }}>
              <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '12px', display: 'block' }}>Value Change</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                {log.prevValue && <div style={{ flex: 1, padding: '10px', backgroundColor: 'var(--semantic-error-bg)', borderRadius: '6px', fontSize: '13px', color: 'var(--semantic-error-text)' }}><strong>Before:</strong> {log.prevValue}</div>}
                <ArrowRight size={16} color="var(--text-lighter)" />
                {log.newValue && <div style={{ flex: 1, padding: '10px', backgroundColor: 'var(--semantic-success-bg)', borderRadius: '6px', fontSize: '13px', color: 'var(--semantic-success-text)' }}><strong>After:</strong> {log.newValue}</div>}
              </div>
              {log.fields.length > 0 && (
                <div style={{ marginTop: '12px', fontSize: '12px', color: 'var(--text-muted)' }}>
                  <strong>Fields Changed:</strong> {log.fields.join(', ')}
                </div>
              )}
            </div>
          )}

          {/* Performer Details */}
          <div style={{ padding: '16px', backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-light)', borderRadius: '8px' }}>
            <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '12px', display: 'block' }}>Performed By</span>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', fontSize: '13px' }}>
              <div><span style={{ color: 'var(--text-muted)' }}>Full Name:</span> <strong style={{ color: 'var(--text-main)' }}>{log.actorName}</strong></div>
              <div><span style={{ color: 'var(--text-muted)' }}>Username:</span> <strong style={{ color: 'var(--text-main)' }}>@{log.actor}</strong></div>
              <div><span style={{ color: 'var(--text-muted)' }}>Role at time:</span> <strong style={{ color: 'var(--text-main)' }}>{log.actorRole}</strong></div>
              <div><span style={{ color: 'var(--text-muted)' }}>IP Address:</span> <span style={{ fontFamily: 'monospace', color: 'var(--text-main)' }}>{log.ip}</span></div>
              <div><span style={{ color: 'var(--text-muted)' }}>Device / Browser:</span> <span style={{ color: 'var(--text-main)' }}>{log.device}</span></div>
              <div><span style={{ color: 'var(--text-muted)' }}>Location (geo-IP):</span> <span style={{ color: 'var(--text-main)' }}>{log.location}</span></div>
            </div>
          </div>

          {/* Target Entity */}
          <div style={{ padding: '16px', backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-light)', borderRadius: '8px' }}>
            <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '12px', display: 'block' }}>Target Entity</span>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', fontSize: '13px' }}>
              <div><span style={{ color: 'var(--text-muted)' }}>Entity Name:</span> <strong style={{ color: 'var(--primary-blue)', cursor: 'pointer' }}>{log.target}</strong></div>
              <div><span style={{ color: 'var(--text-muted)' }}>Record ID:</span> <span style={{ fontFamily: 'monospace', color: 'var(--text-main)' }}>{log.targetId}</span></div>
              <div><span style={{ color: 'var(--text-muted)' }}>Entity Type:</span> <span style={{ fontSize: '11px', padding: '2px 6px', borderRadius: '4px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', color: 'var(--text-main)' }}>{log.targetType}</span></div>
              <div><span style={{ color: 'var(--text-muted)' }}>Module:</span> <span style={{ color: 'var(--text-main)' }}>{log.module}</span></div>
            </div>
          </div>

          {/* Technical / System */}
          <div style={{ padding: '16px', backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-light)', borderRadius: '8px' }}>
            <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '12px', display: 'block' }}>System Context</span>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', fontSize: '13px' }}>
              {log.sessionId && <div><span style={{ color: 'var(--text-muted)' }}>Session ID:</span> <span style={{ fontFamily: 'monospace', fontSize: '12px', color: 'var(--text-main)' }}>{log.sessionId}</span></div>}
              {log.requestId && <div><span style={{ color: 'var(--text-muted)' }}>Request ID:</span> <span style={{ fontFamily: 'monospace', fontSize: '12px', color: 'var(--text-main)' }}>{log.requestId}</span></div>}
              {log.reason && <div style={{ gridColumn: '1 / -1' }}><span style={{ color: 'var(--text-muted)' }}>Reason / Note:</span> <span style={{ color: 'var(--text-main)' }}>{log.reason}</span></div>}
              {log.relatedLogs.length > 0 && <div style={{ gridColumn: '1 / -1' }}><span style={{ color: 'var(--text-muted)' }}>Related Logs:</span> {log.relatedLogs.map(rl => <span key={rl} style={{ marginLeft: '6px', fontFamily: 'monospace', fontSize: '12px', color: 'var(--primary-blue)', cursor: 'pointer' }}>{rl}</span>)}</div>}
            </div>
          </div>

          {log.status === 'Failed' && log.reason && (
            <div style={{ padding: '16px', backgroundColor: 'var(--semantic-error-bg)', border: '1px solid var(--semantic-error-text)', borderRadius: '8px' }}>
              <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--semantic-error-text)', textTransform: 'uppercase' }}>Failure Reason</span>
              <p style={{ margin: '8px 0 0 0', fontSize: '13px', color: 'var(--semantic-error-text)' }}>{log.reason}</p>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div style={{ padding: '16px 24px', borderTop: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', display: 'flex', justifyContent: 'space-between', gap: '12px' }}>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button style={{ padding: '8px 14px', borderRadius: '6px', border: '1px solid var(--border-medium)', background: 'var(--card-bg)', color: 'var(--text-main)', fontSize: '12px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}><Download size={14} /> Export Entry</button>
            <button style={{ padding: '8px 14px', borderRadius: '6px', border: '1px solid var(--border-medium)', background: 'var(--card-bg)', color: 'var(--text-main)', fontSize: '12px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}><ExternalLink size={14} /> View Related</button>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button style={{ padding: '8px 14px', borderRadius: '6px', border: '1px solid var(--semantic-warning-text)', background: 'var(--semantic-warning-bg)', color: 'var(--semantic-warning-text)', fontSize: '12px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}><Flag size={14} /> Flag for Review</button>
            <button style={{ padding: '8px 14px', borderRadius: '6px', border: '1px solid var(--border-medium)', background: 'var(--card-bg)', color: 'var(--text-main)', fontSize: '12px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}><MessageSquare size={14} /> Add Note</button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideInRight { from { transform: translateX(100%); } to { transform: translateX(0); } }
      `}</style>
    </div>
  );

  return createPortal(portalContent, document.body);
};

// ── MAIN COMPONENT ────────────────────────────────────────────

const AdminAuditLogsView = ({ userRole = 'Super Admin' }) => {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLog, setSelectedLog] = useState(null);
  const [logs, setLogs] = useState([]);
  const [todayStats, setTodayStats] = useState({ totalActions: 0, failedLogins: 0, highRisk: 0, activeAdmins: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      setLoading(true);
      try {
        const [data, stats] = await Promise.all([getAuditLogs(), getAuditStats()]);
        setLogs((data || []).map(mapLog));
        setTodayStats(stats);
      } catch (err) {
        console.error('Audit logs fetch error:', err);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  // Dynamic category counts from live data
  const CATEGORIES = [
    { id: 'all', label: 'All Actions', count: logs.length },
    { id: 'Profile Change', label: 'Profile Changes', count: logs.filter(l => l.category === 'Profile Change').length },
    { id: 'Trip Override', label: 'Trip Overrides', count: logs.filter(l => l.category === 'Trip Override').length },
    { id: 'Financial', label: 'Financial Actions', count: logs.filter(l => l.category === 'Financial').length },
    { id: 'Login', label: 'Login History', count: logs.filter(l => l.category === 'Login').length },
    { id: 'Admin User', label: 'Admin User Actions', count: logs.filter(l => l.category === 'Admin User').length },
    { id: 'KYC & Compliance', label: 'KYC & Compliance', count: logs.filter(l => l.category === 'KYC & Compliance').length },
    { id: 'System & Config', label: 'System & Config Changes', count: logs.filter(l => l.category === 'System & Config').length },
  ];

  // Filters
  const [filterPerformedBy, setFilterPerformedBy] = useState('');
  const [filterRole, setFilterRole] = useState('');
  const [filterTargetType, setFilterTargetType] = useState('');
  const [filterSeverity, setFilterSeverity] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterIp, setFilterIp] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const filteredLogs = logs.filter(log => {
    const matchCat = activeCategory === 'all' || log.category === activeCategory;
    const matchSearch = searchQuery === '' || Object.values(log).some(val => String(val).toLowerCase().includes(searchQuery.toLowerCase()));
    const matchRole = filterRole === '' || log.actorRole === filterRole;
    const matchTargetType = filterTargetType === '' || log.targetType === filterTargetType;
    const matchSeverity = filterSeverity === '' || log.severity === filterSeverity;
    const matchStatus = filterStatus === '' || log.status === filterStatus;
    return matchCat && matchSearch && matchRole && matchTargetType && matchSeverity && matchStatus;
  });

  const resetFilters = () => {
    setFilterPerformedBy(''); setFilterRole(''); setFilterTargetType('');
    setFilterSeverity(''); setFilterStatus(''); setFilterIp('');
    setSearchQuery(''); setShowFilters(false);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 'var(--island-gap)' }}>
      {/* Header */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '20px 24px',
        border: '1px solid var(--border-medium)', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        flexShrink: 0, flexWrap: 'wrap', gap: '16px'
      }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <h1 style={{ fontSize: '22px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>Audit Logs</h1>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '12px', color: 'var(--semantic-success-text)', fontWeight: '600' }}>
              <RefreshCw size={12} /> Auto-Refresh
            </div>
          </div>
          <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: '4px 0 0 0' }}>Immutable record of all admin actions, login events, and system changes</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '6px', fontSize: '12px', color: 'var(--text-lighter)' }}>
            <span>Total entries in period: <strong style={{ color: 'var(--text-main)' }}>{loading ? '…' : logs.length}</strong></span>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '8px', backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', color: 'var(--text-main)', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>
            <Download size={16} /> Export Audit Log
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 'var(--island-gap)' }}>
        <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)', padding: '16px 20px' }}>
          <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Total Actions Today</span>
          <div style={{ fontSize: '28px', fontWeight: '700', color: 'var(--text-main)', marginTop: '4px' }}>{todayStats.totalActions}</div>
        </div>
        <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)', padding: '16px 20px' }}>
          <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Failed Login Attempts</span>
          <div style={{ fontSize: '28px', fontWeight: '700', color: 'var(--semantic-error-text)', marginTop: '4px' }}>{todayStats.failedLogins}</div>
          <span style={{ fontSize: '11px', color: 'var(--semantic-error-text)' }}>Red badge if &gt; threshold</span>
        </div>
        <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)', padding: '16px 20px' }}>
          <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>High-Risk Actions Today</span>
          <div style={{ fontSize: '28px', fontWeight: '700', color: 'var(--semantic-warning-text)', marginTop: '4px' }}>{todayStats.highRisk}</div>
          <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Deletions, forced resets, permission changes</span>
        </div>
        <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)', padding: '16px 20px' }}>
          <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Unique Admins Active Today</span>
          <div style={{ fontSize: '28px', fontWeight: '700', color: 'var(--text-main)', marginTop: '4px' }}>{todayStats.activeAdmins}</div>
        </div>
      </div>

      {/* Main Content */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)',
        display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, overflow: 'hidden'
      }}>
        
        {/* Category Tabs */}
        <div style={{ display: 'flex', padding: '0 24px', borderBottom: '1px solid var(--border-light)', overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              style={{
                padding: '14px 16px', fontSize: '13px', fontWeight: activeCategory === cat.id ? '600' : '500',
                border: 'none', borderBottom: activeCategory === cat.id ? '2px solid var(--primary-blue)' : '2px solid transparent',
                backgroundColor: 'transparent', color: activeCategory === cat.id ? 'var(--primary-blue)' : 'var(--text-muted)',
                cursor: 'pointer', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '-1px'
              }}
            >
              {cat.label}
              <span style={{ fontSize: '10px', fontWeight: '700', padding: '1px 6px', borderRadius: '10px', backgroundColor: activeCategory === cat.id ? 'var(--primary-light)' : 'var(--bg-color)', color: activeCategory === cat.id ? 'var(--primary-blue)' : 'var(--text-lighter)' }}>{cat.count}</span>
            </button>
          ))}
        </div>

        {/* Search & Filters */}
        <div style={{ display: 'flex', padding: '12px 24px', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-light)', flexWrap: 'wrap', gap: '12px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px', padding: '6px 14px', width: '360px' }}>
            <Search size={14} color="var(--text-lighter)" />
            <input 
              type="text" placeholder="Search by Log ID / Action Type / Admin Name / Target Entity ID" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
              style={{ border: 'none', backgroundColor: 'transparent', outline: 'none', color: 'var(--text-main)', fontSize: '13px', width: '100%' }}
            />
          </div>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <select value={filterSeverity} onChange={(e) => setFilterSeverity(e.target.value)} style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', fontSize: '12px' }}>
              <option value="">Severity (All)</option>
              <option>High Risk</option><option>Medium</option><option>Standard</option>
            </select>
            <select value={filterRole} onChange={(e) => setFilterRole(e.target.value)} style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', fontSize: '12px' }}>
              <option value="">Admin Role (All)</option>
              <option>Super Admin</option><option>Admin</option><option>Manager</option><option>Finance</option><option>Help Desk</option><option>System</option>
            </select>
            <select value={filterTargetType} onChange={(e) => setFilterTargetType(e.target.value)} style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', fontSize: '12px' }}>
              <option value="">Target Type (All)</option>
              <option>Company</option><option>Transporter</option><option>Driver</option><option>Admin User</option><option>System</option>
            </select>
            <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', fontSize: '12px' }}>
              <option value="">Status (All)</option>
              <option>Success</option><option>Failed</option>
            </select>
            <button onClick={resetFilters} style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid var(--border-medium)', background: 'transparent', color: 'var(--text-muted)', fontSize: '12px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <Filter size={12} /> Reset
            </button>
          </div>
        </div>

        {/* Audit Log Data Grid */}
        <div style={{ flex: 1, overflowY: 'auto', overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '1400px' }}>
            <thead style={{ position: 'sticky', top: 0, backgroundColor: 'var(--card-bg)', zIndex: 1, borderBottom: '1px solid var(--border-medium)' }}>
              <tr>
                <th style={thStyle}>Log ID</th>
                <th style={thStyle}>Timestamp</th>
                <th style={thStyle}>Category</th>
                <th style={thStyle}>Action Type</th>
                <th style={thStyle}>Severity</th>
                <th style={thStyle}>Performed By</th>
                <th style={thStyle}>Role</th>
                <th style={thStyle}>Target Entity</th>
                <th style={thStyle}>Entity Type</th>
                <th style={{ ...thStyle, minWidth: '120px' }}>Prev → New</th>
                <th style={thStyle}>Status</th>
                <th style={thStyle}>IP Address</th>
                <th style={thStyle}></th>
              </tr>
            </thead>
            <tbody>
              {filteredLogs.map(log => {
                const catConfig = CATEGORY_CONFIG[log.category] || { bg: 'var(--bg-color)', text: 'var(--text-muted)', icon: null };
                return (
                  <tr key={log.id} onClick={() => setSelectedLog(log)} style={{ borderBottom: '1px solid var(--border-light)', transition: 'background-color 0.15s', cursor: 'pointer' }}
                    onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-color)'}
                    onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                  >
                    <td style={{ padding: '12px 16px', fontSize: '12px', color: 'var(--text-muted)', fontFamily: 'monospace' }}>{log.id}</td>
                    <td style={{ padding: '12px 16px', fontSize: '12px', color: 'var(--text-main)', whiteSpace: 'nowrap' }}>{log.timestamp.split('.')[0]}</td>
                    <td style={{ padding: '12px 16px' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', backgroundColor: catConfig.bg, color: catConfig.text, padding: '3px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: '600' }}>
                        {catConfig.icon} {log.category}
                      </span>
                    </td>
                    <td style={{ padding: '12px 16px', fontSize: '13px', color: 'var(--text-main)', fontWeight: '500' }}>{log.action}</td>
                    <td style={{ padding: '12px 16px' }}>{severityBadge(log.severity)}</td>
                    <td style={{ padding: '12px 16px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
                        <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>{log.actorName}</span>
                      </div>
                    </td>
                    <td style={{ padding: '12px 16px', fontSize: '12px', color: 'var(--text-muted)' }}>{log.actorRole}</td>
                    <td style={{ padding: '12px 16px', fontSize: '13px', color: 'var(--text-main)' }}>{log.target}</td>
                    <td style={{ padding: '12px 16px' }}>
                      <span style={{ fontSize: '11px', padding: '2px 6px', borderRadius: '4px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', color: 'var(--text-muted)' }}>{log.targetType}</span>
                    </td>
                    <td style={{ padding: '12px 16px', fontSize: '12px', maxWidth: '180px' }}>
                      {(log.prevValue || log.newValue) ? (
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                          {log.prevValue && <span style={{ color: 'var(--semantic-error-text)', fontSize: '11px' }}>- {log.prevValue.substring(0, 25)}{log.prevValue.length > 25 ? '...' : ''}</span>}
                          {log.newValue && <span style={{ color: 'var(--semantic-success-text)', fontSize: '11px' }}>+ {log.newValue.substring(0, 25)}{log.newValue.length > 25 ? '...' : ''}</span>}
                        </div>
                      ) : <span style={{ color: 'var(--text-lighter)' }}>—</span>}
                    </td>
                    <td style={{ padding: '12px 16px' }}>{statusBadge(log.status)}</td>
                    <td style={{ padding: '12px 16px', fontSize: '12px', color: 'var(--text-muted)', fontFamily: 'monospace' }}>{log.ip}</td>
                    <td style={{ padding: '12px 16px' }}>
                      <button onClick={(e) => { e.stopPropagation(); setSelectedLog(log); }} style={{ background: 'none', border: '1px solid var(--border-medium)', borderRadius: '4px', padding: '4px 8px', cursor: 'pointer', color: 'var(--primary-blue)', fontSize: '11px', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <Eye size={12} /> Detail
                      </button>
                    </td>
                  </tr>
                );
              })}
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

      {/* Detail Panel */}
      {selectedLog && <AuditDetailPanel log={selectedLog} onClose={() => setSelectedLog(null)} />}
    </div>
  );
};

export default AdminAuditLogsView;
