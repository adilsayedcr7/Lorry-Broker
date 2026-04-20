import React, { useState } from 'react';
import { ArrowLeft, Download, AlertTriangle, ShieldAlert, Edit3, Ban, RefreshCw, XCircle, CreditCard, Lock, FileText, Bell, MessageSquare } from 'lucide-react';
import { renderTripTabContent } from './TripDetailTabs';

const STATUS_COLORS = {
  'Active': { dot: '#2563EB', bg: '#EFF6FF', text: '#2563EB', border: '#BFDBFE' },
  'Completed': { dot: '#16A34A', bg: '#F0FDF4', text: '#16A34A', border: '#BBF7D0' },
  'Cancelled': { dot: '#DC2626', bg: '#FEF2F2', text: '#DC2626', border: '#FECACA' },
  'Stuck / Delayed': { dot: '#D97706', bg: '#FFFBEB', text: '#D97706', border: '#FDE68A' },
  'Payment Pending': { dot: '#EA580C', bg: '#FFF7ED', text: '#EA580C', border: '#FDBA74' },
  'Unassigned': { dot: '#7C3AED', bg: '#F5F3FF', text: '#7C3AED', border: '#DDD6FE' },
};

const TripDetailView = ({ tripData, onBack, userRole = 'superadmin' }) => {
  const [activeTab, setActiveTab] = useState('Trip Overview');
  const t = tripData || {};
  const status = t.status || 'Active';
  const sc = STATUS_COLORS[status] || STATUS_COLORS['Active'];

  const isSuperAdmin = userRole === 'superadmin';
  const isAdminOrAbove = ['superadmin', 'admin'].includes(userRole);
  const isManagerOrAbove = ['superadmin', 'admin', 'manager'].includes(userRole);
  const isFinanceVisible = ['superadmin', 'admin', 'finance'].includes(userRole);
  const isHelpdeskOrAbove = ['superadmin', 'admin', 'helpdesk'].includes(userRole);
  const roles = { isSuperAdmin, isAdminOrAbove, isManagerOrAbove, isFinanceVisible, isHelpdeskOrAbove, userRole };

  const tabs = ['Trip Overview', 'Cargo / Consignment', 'Driver & Vehicle', 'Payment & Escrow', 'Milestones & Proof', 'GPS & Tracking', 'Expenses', 'Disputes', 'SOS & Exceptions', 'Audit Log'];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, gap: 'var(--island-gap)' }}>
      {/* SOS BANNER */}
      {t.hasSOS && (
        <div style={{ backgroundColor: '#FEF2F2', border: '1px solid #FECACA', borderRadius: 'var(--card-radius)', padding: '12px 24px', display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
          <span style={{ fontSize: '18px' }}>🆘</span>
          <div>
            <div style={{ fontSize: '13px', fontWeight: '700', color: '#DC2626' }}>SOS Alert Active</div>
            <div style={{ fontSize: '12px', color: '#B91C1C' }}>Driver has raised an SOS alert on this trip. Immediate attention required.</div>
          </div>
          <div style={{ flex: 1 }} />
          <button style={{ padding: '6px 14px', borderRadius: '8px', backgroundColor: '#DC2626', color: 'white', fontSize: '12px', fontWeight: '600', border: 'none', cursor: 'pointer' }}>View SOS Details</button>
        </div>
      )}

      {/* HEADER */}
      <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)', display: 'flex', flexDirection: 'column', flexShrink: 0 }}>
        <div style={{ padding: '20px 28px', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '20px', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: '20px' }}>
            {/* Back + Trip ID */}
            <button onClick={onBack} style={{ padding: '8px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, marginTop: '2px' }}><ArrowLeft size={16} color="var(--text-main)" /></button>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                <h1 style={{ fontSize: '20px', fontWeight: '800', color: 'var(--text-main)', margin: 0, letterSpacing: '-0.3px' }}>{t.id || 'TRP-0500001'}</h1>
                {/* Status badge */}
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: '5px', padding: '4px 12px', borderRadius: '20px', backgroundColor: sc.bg, color: sc.text, fontSize: '12px', fontWeight: '600', border: `1px solid ${sc.border}` }}>
                  <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: sc.dot }} />{status}
                </span>
                {/* Warning badges */}
                {t.isBlacklisted && <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', padding: '3px 10px', borderRadius: '8px', backgroundColor: '#FEF2F2', color: '#DC2626', fontSize: '11px', fontWeight: '600', border: '1px solid #FECACA' }}><ShieldAlert size={12} /> Blacklisted Entity</span>}
                {t.isModified && <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', padding: '3px 10px', borderRadius: '8px', backgroundColor: '#FFFBEB', color: '#D97706', fontSize: '11px', fontWeight: '600', border: '1px solid #FDE68A' }}><Edit3 size={12} /> Admin Modified</span>}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginTop: '8px', flexWrap: 'wrap' }}>
                <MetaChip label="Route" value={t.route || 'Mumbai → Delhi'} />
                <MetaChip label="Company" value={t.company || 'Reliance Retail'} />
                <MetaChip label="Transporter" value={t.transporter || 'Ramesh Logistics'} />
                <MetaChip label="Created" value="10 Jan 2026, 09:30 AM" />
                <MetaChip label="Updated" value="12 Jan 2026, 04:15 PM" />
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: '8px', flexShrink: 0 }}>
            <HeaderBtn icon={<Download size={14} />} label="Export PDF" />
          </div>
        </div>
      </div>

      {/* ADMIN ACTIONS SECTION (Separate from header) */}
      {isManagerOrAbove && (
        <div style={{ 
          backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', 
          boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)', 
          padding: '14px 28px', display: 'flex', alignItems: 'center', gap: '10px', 
          flexShrink: 0, flexWrap: 'wrap' 
        }}>
          <span style={{ fontSize: '11px', fontWeight: '700', color: 'var(--text-lighter)', textTransform: 'uppercase', letterSpacing: '0.8px', marginRight: '8px' }}>Admin Actions</span>
          {isAdminOrAbove && <ActionBtn icon={<RefreshCw size={12} />} label="Override Status" color="#7C3AED" />}
          {isManagerOrAbove && <ActionBtn icon={<Edit3 size={12} />} label="Reassign Driver" color="var(--primary-blue)" />}
          {isAdminOrAbove && <ActionBtn icon={<XCircle size={12} />} label="Cancel Trip" color="#DC2626" danger />}
          {isFinanceVisible && <ActionBtn icon={<CreditCard size={12} />} label="Release Payment" color="#16A34A" />}
          {isFinanceVisible && <ActionBtn icon={<Lock size={12} />} label="Freeze Payment" color="#EA580C" />}
          {isManagerOrAbove && <ActionBtn icon={<FileText size={12} />} label="Resolve Dispute" color="var(--primary-blue)" />}
          {isManagerOrAbove && t.hasSOS && <ActionBtn icon={<AlertTriangle size={12} />} label="Close SOS" color="#DC2626" danger />}
          {isManagerOrAbove && <ActionBtn icon={<MessageSquare size={12} />} label="Add Note" color="var(--text-main)" />}
          {isFinanceVisible && <ActionBtn icon={<Download size={12} />} label="Export Report" color="var(--text-main)" />}
        </div>
      )}

      {/* TAB BAR + CONTENT */}
      <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)', display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0 }}>
        <div style={{ borderBottom: '1px solid var(--border-light)', display: 'flex', overflowX: 'auto', padding: '0 28px', flexShrink: 0, backgroundColor: 'var(--bg-color)', borderTopLeftRadius: 'var(--card-radius)', borderTopRightRadius: 'var(--card-radius)' }}>
          {tabs.map(tab => (<button key={tab} onClick={() => setActiveTab(tab)} style={{ padding: '13px 16px', fontSize: '12px', fontWeight: activeTab === tab ? '600' : '500', color: activeTab === tab ? 'var(--primary-blue)' : 'var(--text-muted)', backgroundColor: 'transparent', border: 'none', borderBottom: `2px solid ${activeTab === tab ? 'var(--primary-blue)' : 'transparent'}`, cursor: 'pointer', transition: 'all 0.15s', whiteSpace: 'nowrap', letterSpacing: '0.1px' }}>{tab}</button>))}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1, overflow: 'auto' }}>
          {renderTripTabContent(activeTab, t, roles)}
        </div>
      </div>

    </div>
  );
};

export default TripDetailView;

/* ===== Sub Components ===== */
const MetaChip = ({ label, value }) => (<div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><span style={{ fontSize: '10px', color: 'var(--text-lighter)', textTransform: 'uppercase', letterSpacing: '0.5px', fontWeight: '500' }}>{label}:</span><span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>{value}</span></div>);
const HeaderBtn = ({ icon, label }) => (<button style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 16px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', fontSize: '12px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.15s' }} onMouseOver={e => e.currentTarget.style.backgroundColor = 'var(--bg-color)'} onMouseOut={e => e.currentTarget.style.backgroundColor = 'var(--card-bg)'}>{icon} {label}</button>);
const ActionBtn = ({ icon, label, color, danger }) => (<button style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '7px 14px', borderRadius: '8px', border: `1px solid ${danger ? '#FECACA' : 'var(--border-medium)'}`, backgroundColor: danger ? '#FEF2F2' : 'var(--card-bg)', color: color || 'var(--text-main)', fontSize: '11px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.15s', whiteSpace: 'nowrap' }}>{icon} {label}</button>);
