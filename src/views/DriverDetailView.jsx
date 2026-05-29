import React, { useState } from 'react';
import { CheckCircle2, Ban, Download, Bell, XCircle, ArrowLeft, Trash2 } from 'lucide-react';
import { renderDriverTabContent } from './DriverDetailTabs';

const DriverDetailView = ({ entityData, onBack, userRole = 'superadmin', onOpenTicket, onDeleteEntity, onOpenTransporter }) => {
  const [activeTab, setActiveTab] = useState('Trip History');
  const d = entityData || {};
  const isSuperAdmin = userRole === 'superadmin';
  const isAdminOrAbove = ['superadmin', 'admin'].includes(userRole);
  const isManagerOrAbove = ['superadmin', 'admin', 'manager'].includes(userRole);
  const isFinanceVisible = ['superadmin', 'admin', 'finance'].includes(userRole);
  const isHelpdeskOrAbove = ['superadmin', 'admin', 'helpdesk'].includes(userRole);
  const kycStatus = d.kycStatus || 'Approved';
  const accountStatus = d.status || 'Active';
  const bankVerification = 'Verified';
  const tabs = ['Trip History', 'Contact Details', 'KYC Documents', 'Vehicle Mapping', 'Bank Account', 'Rewards & Incentives', 'Ratings & Reviews', 'Tickets', 'Wallet'];
  const roles = { isSuperAdmin, isAdminOrAbove, isManagerOrAbove, isFinanceVisible, isHelpdeskOrAbove, userRole, onOpenTicket };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, overflowY: 'auto', paddingBottom: '24px' }}>
      {/* PROFILE HEADER */}
      <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '20px 28px', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '20px', flexWrap: 'wrap', position: 'sticky', top: 0, zIndex: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '18px' }}>
          <button 
            onClick={onBack}
            style={{ 
              display: 'flex', alignItems: 'center', justifyContent: 'center', width: '36px', height: '36px', 
              borderRadius: '10px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', 
              color: 'var(--text-main)', cursor: 'pointer', transition: 'all 0.2s', padding: 0
            }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--border-light)'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-color)'}
          >
            <ArrowLeft size={18} />
          </button>
          <div style={{ width: '1px', height: '32px', backgroundColor: 'var(--border-medium)', margin: '0 4px' }} />
          <div style={{ width: '52px', height: '52px', borderRadius: '14px', background: 'linear-gradient(135deg, #6366F1, #818CF8)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '20px', fontWeight: '700', color: 'white', flexShrink: 0, boxShadow: '0 4px 12px rgba(99,102,241,0.25)' }}>
            {(d.name || 'D')[0]}
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <h1 style={{ fontSize: '17px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>{d.name || 'Driver Name'}</h1>
              <KycBadge status={kycStatus} />
              {isFinanceVisible && <span style={{ fontSize: '10px', fontWeight: '600', padding: '3px 10px', borderRadius: '10px', backgroundColor: bankVerification === 'Verified' ? 'var(--semantic-success-bg)' : 'var(--semantic-warning-bg)', color: bankVerification === 'Verified' ? 'var(--semantic-success-text)' : 'var(--semantic-warning-text)', border: `1px solid ${bankVerification === 'Verified' ? 'var(--semantic-success-border)' : 'var(--semantic-warning-border)'}`, letterSpacing: '0.2px' }}>{bankVerification === 'Verified' ? '🏦 Bank Verified' : '🏦 Bank Pending'}</span>}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '3px' }}>
              <span style={{ fontSize: '12px', color: 'var(--text-lighter)' }}>{d.type || 'Heavy Vehicle Driver'}</span>
              <span style={{ fontSize: '11px', color: 'var(--text-lighter)', padding: '1px 8px', borderRadius: '6px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-light)' }}>ID: DRV-{String(d.id || 1).padStart(5, '0')}</span>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginLeft: '24px', padding: '8px 20px', borderRadius: '10px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-light)' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '10px', color: 'var(--text-lighter)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '2px' }}>Associated Transporter</div>
              {d.transporter ? (
                <button 
                  onClick={() => onOpenTransporter && onOpenTransporter({ id: d.transporter_id || 1, name: d.transporter, type: 'Logistics Partner' })}
                  style={{ background: 'none', border: 'none', padding: 0, color: 'var(--primary-blue)', fontWeight: '700', cursor: 'pointer', fontSize: '15px', textDecoration: 'underline' }}
                >
                  {d.transporter}
                </button>
              ) : (
                <div style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-main)', minHeight: '20px' }}>—</div>
              )}
            </div>
            <div style={{ width: '1px', height: '28px', backgroundColor: 'var(--border-medium)' }} />
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '10px', color: 'var(--text-lighter)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '2px' }}>Vehicle</div>
              <div style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-main)' }}>{d.vehicleNumber || 'KA-01-AB-1234'}</div>
            </div>
          </div>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
          {kycStatus === 'Pending' && isHelpdeskOrAbove && (
            <ActionBtn 
              icon={<CheckCircle2 size={14}/>} 
              label="Approve KYC" bg="var(--semantic-success-text)" color="white" border="none" 
              onClick={() => onOpenTicket({ id: `DDN-66${String(d.id || 1).padStart(2,'0')}`, name: d.name, type: 'KYC' })}
            />
          )}
          {kycStatus === 'Pending' && isManagerOrAbove && <ActionBtn icon={<XCircle size={14}/>} label="Reject KYC" bg="var(--semantic-error-bg)" color="var(--semantic-error-text)" border="1px solid var(--semantic-error-border)" />}
          {isManagerOrAbove && <ActionBtn icon={<Ban size={14}/>} label="Suspend" bg="transparent" color="var(--semantic-warning-text)" border="1px solid var(--semantic-warning-text)" />}
          {isSuperAdmin && <ActionBtn icon={<Trash2 size={14}/>} label="Delete" bg="var(--semantic-error-bg)" color="var(--semantic-error-text)" border="1px solid var(--semantic-error-border)" onClick={onDeleteEntity} />}
          <ActionBtn icon={<Download size={14}/>} label="Export Data" bg="var(--card-bg)" color="var(--text-main)" border="1px solid var(--border-medium)" />
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginLeft: '4px' }}>
            <span style={{ fontSize: '12px', color: accountStatus === 'Active' ? 'var(--semantic-success-text)' : 'var(--text-muted)', fontWeight: '600' }}>{accountStatus}</span>
            <div style={{ width: '42px', height: '22px', borderRadius: '11px', padding: '2px', cursor: 'pointer', backgroundColor: accountStatus === 'Active' ? 'var(--semantic-success-text)' : 'var(--border-medium)', transition: 'all 0.2s' }}>
              <div style={{ width: '18px', height: '18px', borderRadius: '50%', backgroundColor: 'white', transition: 'all 0.2s', transform: accountStatus === 'Active' ? 'translateX(20px)' : 'translateX(0)', boxShadow: '0 1px 3px rgba(0,0,0,0.15)' }} />
            </div>
          </div>
        </div>
      </div>

      {/* STATIC DETAILS ISLAND */}
      <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '24px 28px', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)', display: 'grid', gridTemplateColumns: '1fr 1px 1fr', gap: '0', marginTop: 'var(--island-gap)' }}>
        <div style={{ paddingRight: '28px' }}>
          <h3 style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)', margin: '0 0 14px 0', textTransform: 'uppercase', letterSpacing: '0.4px' }}>Personal Details</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <DetailRow label="Full Name" value={d.name || 'Rajesh Kumar'} />
            <DetailRow label="Mobile" value={d.phone || '+91 98450 12345'} />
            <DetailRow label="Aadhaar (last 4)" value="•••• 7890" />
            <DetailRow label="DL Number" value="KA50/2020/1234" />
            <DetailRow label="DL Expiry" value="15 Sep 2028" />
          </div>
        </div>
        <div style={{ backgroundColor: 'var(--border-light)' }} />
        <div style={{ paddingLeft: '28px' }}>
          <h3 style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)', margin: '0 0 14px 0', textTransform: 'uppercase', letterSpacing: '0.4px' }}>Assignment Details</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <DetailRow label="Transporter" value={d.transporter || '—'} />
            <DetailRow label="Vehicle Number" value="KA-01-AB-1234" />
            <DetailRow label="Vehicle Type" value="Open Body — 16T" />
            <DetailRow label="Rating" value={`${d.rating || '4.2'} ⭐`} />
          </div>
        </div>
      </div>

      {/* TAB BAR + CONTENT */}
      <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)', display: 'flex', flexDirection: 'column', marginTop: 'var(--island-gap)', flex: 1 }}>
        <div style={{ borderBottom: '1px solid var(--border-light)', display: 'flex', overflowX: 'auto', padding: '0 28px', flexShrink: 0, backgroundColor: 'var(--bg-color)', borderTopLeftRadius: 'var(--card-radius)', borderTopRightRadius: 'var(--card-radius)' }}>
          {tabs.map(tab => (<button key={tab} onClick={() => setActiveTab(tab)} style={{ padding: '13px 18px', fontSize: '12px', fontWeight: activeTab === tab ? '600' : '500', color: activeTab === tab ? 'var(--primary-blue)' : 'var(--text-muted)', backgroundColor: 'transparent', border: 'none', borderBottom: `2px solid ${activeTab === tab ? 'var(--primary-blue)' : 'transparent'}`, cursor: 'pointer', transition: 'all 0.15s', whiteSpace: 'nowrap', letterSpacing: '0.1px' }}>{tab}</button>))}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
          {renderDriverTabContent(activeTab, d, roles)}
        </div>
      </div>
    </div>
  );
};

export default DriverDetailView;

const ActionBtn = ({ icon, label, bg, color, border, onClick }) => (<button onClick={onClick} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '7px 14px', borderRadius: '8px', backgroundColor: bg, color, fontSize: '12px', fontWeight: '600', border: border || 'none', cursor: 'pointer', transition: 'all 0.15s', whiteSpace: 'nowrap' }}>{icon} {label}</button>);
const DetailRow = ({ label, value }) => (<div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '4px 0' }}><span style={{ fontSize: '13px', color: 'var(--primary-blue)', opacity: 0.85 }}>{label}</span><span style={{ fontSize: '13px', color: 'var(--text-main)', fontWeight: '500', textAlign: 'right', maxWidth: '60%' }}>{value}</span></div>);
const MetaItem = ({ label, value }) => (<div style={{ textAlign: 'center' }}><div style={{ fontSize: '10px', color: 'var(--text-lighter)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '2px' }}>{label}</div><div style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-main)' }}>{value}</div></div>);
const KycBadge = ({ status }) => { 
  const m = { 
    Approved: { bg: 'var(--semantic-success-bg)', color: 'var(--semantic-success-text)', border: 'var(--semantic-success-border)', label: '✓ KYC Verified' }, 
    Pending: { bg: 'var(--semantic-warning-bg)', color: 'var(--semantic-warning-text)', border: 'var(--semantic-warning-border)', label: 'KYC Pending' }, 
    Rejected: { bg: 'var(--semantic-error-bg)', color: 'var(--semantic-error-text)', border: 'var(--semantic-error-border)', label: 'KYC Rejected' } 
  }; 
  const s = m[status] || m.Pending; 
  return <span style={{ fontSize: '10px', fontWeight: '600', padding: '3px 10px', borderRadius: '10px', backgroundColor: s.bg, color: s.color, border: `1px solid ${s.border}`, letterSpacing: '0.3px' }}>{s.label}</span>; 
};
