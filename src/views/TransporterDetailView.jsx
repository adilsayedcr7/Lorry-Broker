import React, { useState } from 'react';
import { CheckCircle2, Ban, Trash2, Download, Bell, XCircle, ArrowLeft, Lock, Mail, Eye, EyeOff } from 'lucide-react';
import { renderTransporterTabContent } from './TransporterDetailTabs';

const TransporterDetailView = ({ entityData, onBack, userRole = 'superadmin', onOpenTicket, onDeleteEntity }) => {
  const [activeTab, setActiveTab] = useState('Trip History');
  const [showPortalPass, setShowPortalPass] = useState(false);
  const d = entityData || {};

  const isSuperAdmin = userRole === 'superadmin';
  const isAdminOrAbove = ['superadmin', 'admin'].includes(userRole);
  const isManagerOrAbove = ['superadmin', 'admin', 'manager'].includes(userRole);
  const isFinanceVisible = ['superadmin', 'admin', 'finance'].includes(userRole);
  const isHelpdeskOrAbove = ['superadmin', 'admin', 'helpdesk'].includes(userRole);

  const kycStatus = d.kycStatus || 'Approved';
  const accountStatus = d.status || 'Active';
  const bankVerification = 'Verified';

  const tabs = ['Trip History', 'Account Users', 'KYC Details', 'Vehicles', 'Drivers', 'Earnings & Finance', 'Address Book', 'Disputes', 'Reviews', 'Network', 'Tickets', 'Rewards'];

  const roles = { isSuperAdmin, isAdminOrAbove, isManagerOrAbove, isFinanceVisible, isHelpdeskOrAbove, userRole, onOpenTicket };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, overflowY: 'auto', paddingBottom: '24px' }}>

      {/* ===== PROFILE HEADER ===== */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '20px 28px',
        boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '20px', flexWrap: 'wrap',
        position: 'sticky', top: 0, zIndex: 10
      }}>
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
          {/* Logo */}
          <div style={{
            width: '52px', height: '52px', borderRadius: '14px',
            background: 'linear-gradient(135deg, #3E63DD, #5B7CF7)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '20px', fontWeight: '700', color: 'white', flexShrink: 0,
            boxShadow: '0 4px 12px rgba(62,99,221,0.25)'
          }}>
            {(d.name || 'T')[0]}
          </div>
          {/* Name + badges */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
              <h1 style={{ fontSize: '17px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>
                {d.name || 'Transporter Name'}
              </h1>
              <KycBadge status={kycStatus} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '3px' }}>
              <span style={{ fontSize: '12px', color: 'var(--text-lighter)' }}>
                {d.type || 'Logistics Partner'}
              </span>
              <span style={{ fontSize: '11px', color: 'var(--text-lighter)', padding: '1px 8px', borderRadius: '6px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-light)' }}>
                ID: TRN-{String(d.id || 1).padStart(5, '0')}
              </span>
            </div>
          </div>
          {/* Meta info */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px', marginLeft: '24px', padding: '8px 20px', borderRadius: '10px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-light)' }}>
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '10px', color: 'var(--text-lighter)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '2px' }}>Fleet Size</div>
              <div style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-main)' }}>{d.fleetSize || 0}</div>
            </div>
            <div style={{ width: '1px', height: '28px', backgroundColor: 'var(--border-medium)' }} />
            <div style={{ textAlign: 'center' }}>
              <div style={{ fontSize: '10px', color: 'var(--text-lighter)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '2px' }}>Active Drivers</div>
              <div style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-main)' }}>{d.activeDrivers || 0}</div>
            </div>
          </div>
        </div>
        {/* Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexShrink: 0 }}>
          {kycStatus === 'Pending' && isHelpdeskOrAbove && (
            <ActionBtn 
              icon={<CheckCircle2 size={14}/>} 
              label="Approve KYC" bg="#16A34A" color="white" border="none" 
              onClick={() => onOpenTicket({ id: `TON-55${String(d.id || 1).padStart(2,'0')}`, name: d.name, type: 'KYC' })}
            />
          )}
          {kycStatus === 'Pending' && isManagerOrAbove && (
            <ActionBtn icon={<XCircle size={14}/>} label="Reject KYC" bg="#FEF2F2" color="#DC2626" border="1px solid #FECACA" />
          )}
          {isManagerOrAbove && <ActionBtn icon={<Ban size={14}/>} label="Suspend" bg="transparent" color="#EA580C" border="1px solid #EA580C" />}
          {isSuperAdmin && <ActionBtn icon={<Trash2 size={14}/>} label="Delete" bg="#FEF2F2" color="#DC2626" border="1px solid #FCA5A5" onClick={onDeleteEntity} />}
          {isHelpdeskOrAbove && <ActionBtn icon={<Bell size={14}/>} label="Notify" bg="var(--card-bg)" color="var(--text-main)" border="1px solid var(--border-medium)" />}
          <ActionBtn icon={<Download size={14}/>} label="Export" bg="var(--card-bg)" color="var(--text-main)" border="1px solid var(--border-medium)" />
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginLeft: '4px' }}>
            <span style={{ fontSize: '12px', color: accountStatus === 'Active' ? '#16A34A' : 'var(--text-muted)', fontWeight: '600' }}>{accountStatus}</span>
            <div style={{ width: '42px', height: '22px', borderRadius: '11px', padding: '2px', cursor: 'pointer', backgroundColor: accountStatus === 'Active' ? '#16A34A' : '#CBD5E1', transition: 'all 0.2s' }}>
              <div style={{ width: '18px', height: '18px', borderRadius: '50%', backgroundColor: 'white', transition: 'all 0.2s', transform: accountStatus === 'Active' ? 'translateX(20px)' : 'translateX(0)', boxShadow: '0 1px 3px rgba(0,0,0,0.15)' }} />
            </div>
          </div>
        </div>
      </div>

      {/* ===== PORTAL ACCESS & SECURITY (NEW) ===== */}
      {isAdminOrAbove && (
        <div style={{
          backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '24px 28px',
          boxShadow: '0 4px 20px rgba(0,0,0,0.04)', border: '1px solid var(--border-medium)',
          marginTop: 'var(--island-gap)', display: 'flex', flexDirection: 'column', gap: '16px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '8px', backgroundColor: 'var(--primary-light)', color: 'var(--primary-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Lock size={16} />
            </div>
            <div>
              <h3 style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>Portal Access & Security</h3>
              <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: '2px 0 0 0' }}>Manage unique login credentials for this transporter's partner portal</p>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', backgroundColor: 'var(--bg-color)', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Portal Login Email</span>
              <div style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Mail size={14} color="var(--primary-blue)" /> {d.portalEmail || d.email || '—'}
              </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Portal Password</span>
              <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)', letterSpacing: showPortalPass ? 'normal' : '3px' }}>
                  {showPortalPass ? (d.portalPassword || 'Ziptruck@2026') : '••••••••'}
                </div>
                <button 
                  onClick={() => setShowPortalPass(!showPortalPass)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--primary-blue)', display: 'flex', padding: 0 }}
                >
                  {showPortalPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ===== TAB BAR + TAB CONTENT ===== */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)',
        boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
        display: 'flex', flexDirection: 'column', marginTop: 'var(--island-gap)',
        flex: 1,
      }}>
        <div style={{ borderBottom: '1px solid var(--border-light)', display: 'flex', overflowX: 'auto', padding: '0 28px', flexShrink: 0, backgroundColor: 'var(--bg-color)', borderTopLeftRadius: 'var(--card-radius)', borderTopRightRadius: 'var(--card-radius)' }}>
          {tabs.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{
              padding: '13px 18px', fontSize: '12px', fontWeight: activeTab === tab ? '600' : '500',
              color: activeTab === tab ? 'var(--primary-blue)' : 'var(--text-muted)',
              backgroundColor: 'transparent', border: 'none',
              borderBottom: `2px solid ${activeTab === tab ? 'var(--primary-blue)' : 'transparent'}`,
              cursor: 'pointer', transition: 'all 0.15s', whiteSpace: 'nowrap', letterSpacing: '0.1px'
            }}>
              {tab}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
          {renderTransporterTabContent(activeTab, d, roles)}
        </div>
      </div>
    </div>
  );
};

export default TransporterDetailView;

/* ===== Helper Components ===== */
const ActionBtn = ({ icon, label, bg, color, border, onClick }) => (
  <button onClick={onClick} style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '7px 14px', borderRadius: '8px', backgroundColor: bg, color, fontSize: '12px', fontWeight: '600', border: border || 'none', cursor: 'pointer', transition: 'all 0.15s', whiteSpace: 'nowrap' }}>
    {icon} {label}
  </button>
);

const DetailRow = ({ label, value }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '4px 0' }}>
    <span style={{ fontSize: '13px', color: 'var(--primary-blue)', opacity: 0.85 }}>{label}</span>
    <span style={{ fontSize: '13px', color: 'var(--text-main)', fontWeight: '500', textAlign: 'right', maxWidth: '60%' }}>{value}</span>
  </div>
);

const MetaItem = ({ label, value }) => (
  <div style={{ textAlign: 'center' }}>
    <div style={{ fontSize: '10px', color: 'var(--text-lighter)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '2px' }}>{label}</div>
    <div style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-main)' }}>{value}</div>
  </div>
);

const KycBadge = ({ status }) => {
  const map = {
    Approved: { bg: '#DCFCE7', color: '#15803D', label: '✓ KYC Verified' },
    Pending: { bg: '#FEF3C7', color: '#D97706', label: 'KYC Pending' },
    Rejected: { bg: '#FEF2F2', color: '#DC2626', label: 'KYC Rejected' },
  };
  const s = map[status] || map.Pending;
  return <span style={{ fontSize: '10px', fontWeight: '600', padding: '3px 10px', borderRadius: '10px', backgroundColor: s.bg, color: s.color, letterSpacing: '0.3px' }}>{s.label}</span>;
};
