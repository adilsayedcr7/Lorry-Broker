import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { 
  ClipboardList, Search, Filter, Calendar, Download, 
  MapPin, User, LogIn, DollarSign, ArrowRightLeft, ShieldAlert,
  ChevronDown, ArrowRight, X, Eye, Flag, FileText, Settings, Shield,
  RefreshCw, Clock, AlertTriangle, ExternalLink, MessageSquare
} from 'lucide-react';

// ── MOCK DATA ──────────────────────────────────────────────────

const MOCK_LOGS = [
  { id: 'AL-10042', timestamp: '2025-03-25 10:42:31.445', actor: 'sarah.k', actorName: 'Sarah Khan', actorRole: 'Admin', category: 'Profile Change', action: 'Updated KYC Status', actionFull: 'KYC Approved for entity', target: 'ABC Logistics PVT LTD', targetId: 'ENT-4420', targetType: 'Company', severity: 'Standard', prevValue: 'Pending Review', newValue: 'Verified', status: 'Success', ip: '192.168.1.45', device: 'Mac Chrome 122', location: 'Mumbai, IN', module: 'KYC Verification', sessionId: 'se_k8f2a1', requestId: 'req_9f2b31', reason: '', relatedLogs: ['AL-10040', 'AL-10041'], fields: ['kyc_status', 'verification_date'] },
  { id: 'AL-10041', timestamp: '2025-03-25 09:15:22.100', actor: 'system', actorName: 'System Auto-Rule', actorRole: 'System', category: 'Trip Override', action: 'Route Recalculation Triggered', actionFull: 'Trip Status Overridden – route recalculated', target: 'TRP-99021', targetId: 'TRP-99021', targetType: 'Driver', severity: 'Medium', prevValue: 'Distance: 245 km', newValue: 'Distance: 290 km (+45 km)', status: 'Success', ip: 'internal', device: 'System', location: 'Server', module: 'Operations', sessionId: '', requestId: 'req_auto_881', reason: 'Highway closure detected by GPS routing', relatedLogs: [], fields: ['route_distance', 'estimated_fare'] },
  { id: 'AL-10040', timestamp: '2025-03-25 08:30:15.890', actor: 'manoj_fin', actorName: 'Manoj Tiwari', actorRole: 'Finance', category: 'Financial', action: 'Manual Payout Authorized', actionFull: 'Admin User Password Changed by Super Admin', target: 'Singh Transport', targetId: 'TXN-4422', targetType: 'Transporter', severity: 'High Risk', prevValue: 'Hold', newValue: 'Released ₹12,400', status: 'Success', ip: '10.0.0.12', device: 'Win Firefox 115', location: 'Delhi, IN', module: 'Finance & Payments', sessionId: 'se_m9f1b2', requestId: 'req_f4a12c', reason: 'Verified goods receipt by client', relatedLogs: ['AL-10038'], fields: ['payout_status', 'amount'] },
  { id: 'AL-10039', timestamp: '2025-03-24 16:45:00.200', actor: 'adil_sayed', actorName: 'Adil Sayed', actorRole: 'Super Admin', category: 'Login', action: 'Successful Dashboard Login', actionFull: 'Secure Dashboard Login', target: 'Admin Panel', targetId: 'Platform', targetType: 'Admin User', severity: 'Standard', prevValue: '', newValue: '', status: 'Success', ip: '203.0.113.1', device: 'Mac Chrome 122', location: 'Mumbai, IN', module: 'Authentication', sessionId: 'se_88f9a2', requestId: 'req_l1n42', reason: '', relatedLogs: [], fields: [] },
  { id: 'AL-10038', timestamp: '2025-03-24 14:22:10.500', actor: 'adil_sayed', actorName: 'Adil Sayed', actorRole: 'Super Admin', category: 'Admin User', action: 'Password Force Reset', actionFull: 'Admin User Password Changed by Super Admin', target: 'vsingh.mgr', targetId: 'USR-M01', targetType: 'Admin User', severity: 'High Risk', prevValue: 'Active password', newValue: 'Force reset pending', status: 'Success', ip: '203.0.113.1', device: 'Mac Chrome 122', location: 'Mumbai, IN', module: 'User Management', sessionId: 'se_88f9a2', requestId: 'req_pw_reset_41', reason: 'User reported compromised credentials', relatedLogs: [], fields: ['password_hash', 'force_reset_flag'] },
  { id: 'AL-10037', timestamp: '2025-03-24 11:00:44.100', actor: 'priya_help', actorName: 'Priya Patel', actorRole: 'Help Desk', category: 'KYC & Compliance', action: 'Document Rejection', actionFull: 'KYC Document Rejected – ID Upload', target: 'Raju Transporters', targetId: 'DOC-8821', targetType: 'Transporter', severity: 'Medium', prevValue: 'Under Review', newValue: 'Rejected', status: 'Success', ip: '192.168.1.88', device: 'Win Chrome 121', location: 'Pune, IN', module: 'KYC Verification', sessionId: 'se_p4h1a9', requestId: 'req_kyc_88', reason: 'Blurred document, unreadable ID number', relatedLogs: ['AL-10035'], fields: ['doc_status', 'rejection_reason'] },
  { id: 'AL-10036', timestamp: '2025-03-24 09:30:00.000', actor: 'system', actorName: 'System Auto-Rule', actorRole: 'System', category: 'System & Config', action: 'RBAC Permission Updated', actionFull: 'Role permission matrix updated', target: 'Finance Role', targetId: 'ROLE-FIN', targetType: 'System', severity: 'High Risk', prevValue: 'Export: Disabled', newValue: 'Export: Enabled', status: 'Success', ip: 'internal', device: 'System', location: 'Server', module: 'Administration', sessionId: '', requestId: 'req_rbac_21', reason: 'Policy RBAC auto-sync', relatedLogs: [], fields: ['permission_export'] },
  { id: 'AL-10035', timestamp: '2025-03-23 17:15:22.300', actor: 'sarah.k', actorName: 'Sarah Khan', actorRole: 'Admin', category: 'Login', action: 'Failed Login Attempt', actionFull: 'Failed MFA verification', target: 'Admin Panel', targetId: 'Platform', targetType: 'Admin User', severity: 'High Risk', prevValue: '', newValue: '', status: 'Failed', ip: '192.168.1.14', device: 'iOS Safari', location: 'Mumbai, IN', module: 'Authentication', sessionId: '', requestId: 'req_l_fail_9', reason: 'Insufficient permissions', relatedLogs: [], fields: [] },
];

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

// ── KPI DATA ──────────────────────────────────────────────────

const TODAY_STATS = {
  totalActions: 142,
  failedLogins: 3,
  highRisk: 7,
  activeAdmins: 4,
};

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

  // Filters
  const [filterPerformedBy, setFilterPerformedBy] = useState('');
  const [filterRole, setFilterRole] = useState('');
  const [filterTargetType, setFilterTargetType] = useState('');
  const [filterSeverity, setFilterSeverity] = useState('');
  const [filterStatus, setFilterStatus] = useState('');
  const [filterIp, setFilterIp] = useState('');
  const [showFilters, setShowFilters] = useState(false);

  const filteredLogs = MOCK_LOGS.filter(log => {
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
            <span>Total entries in period: <strong style={{ color: 'var(--text-main)' }}>{filteredLogs.length}</strong></span>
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
          <div style={{ fontSize: '28px', fontWeight: '700', color: 'var(--text-main)', marginTop: '4px' }}>{TODAY_STATS.totalActions}</div>
        </div>
        <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)', padding: '16px 20px' }}>
          <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Failed Login Attempts</span>
          <div style={{ fontSize: '28px', fontWeight: '700', color: 'var(--semantic-error-text)', marginTop: '4px' }}>{TODAY_STATS.failedLogins}</div>
          <span style={{ fontSize: '11px', color: 'var(--semantic-error-text)' }}>Red badge if &gt; threshold</span>
        </div>
        <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)', padding: '16px 20px' }}>
          <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>High-Risk Actions Today</span>
          <div style={{ fontSize: '28px', fontWeight: '700', color: 'var(--semantic-warning-text)', marginTop: '4px' }}>{TODAY_STATS.highRisk}</div>
          <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Deletions, forced resets, permission changes</span>
        </div>
        <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)', padding: '16px 20px' }}>
          <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Unique Admins Active Today</span>
          <div style={{ fontSize: '28px', fontWeight: '700', color: 'var(--text-main)', marginTop: '4px' }}>{TODAY_STATS.activeAdmins}</div>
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
