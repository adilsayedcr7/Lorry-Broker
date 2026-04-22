import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { Building2, X, Mail, Clock, Eye, EyeOff } from 'lucide-react';

const CompanyProfileModal = ({ company, onClose }) => {
  const data = company || {
    name: 'ABClog123 Pvt. Ltd.',
    type: 'Logistics & Transport · Private Limited',
    kycId: 'DIS0000000',
    email: 'johndoe@gmail.com',
    contactPerson: 'John Doe',
    activity: 'FTL, LTL, Cold Chain Logistics',
    address: 'Plot 14, MIDC Industrial Area, Andheri East\nMumbai – 400 093, Maharashtra, India',
    gstin: '27AABCA1234F1Z5',
    cin: 'U60300MH2019PTC123456',
    tin: '27123456789',
    pan: 'AABCA1234F',
    employees: '48',
    logoFile: 'ABClog_logo.png',
    logoSize: '42 KB',
    lastUpdated: '14 Mar 2026, 10:22 AM',
  };

  const modalContent = (
    <div style={{
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(15, 23, 42, 0.65)',
      zIndex: 10000,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      backdropFilter: 'blur(12px)',
      animation: 'modalFadeIn 0.2s ease-out'
    }}>
      <style>{`
        @keyframes modalFadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes modalScaleUp { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
      `}</style>
      <div style={{
        width: '100%', maxWidth: '700px', maxHeight: '85vh',
        backgroundColor: 'var(--card-bg)', borderRadius: '20px',
        boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)',
        display: 'flex', flexDirection: 'column', overflow: 'hidden',
        border: '1px solid var(--border-medium)',
        animation: 'modalScaleUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
      }}
      onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header */}
        <div style={{
          padding: '24px 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          borderBottom: '1px solid var(--border-light)', flexShrink: 0,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
            <div style={{
              width: '52px', height: '52px', borderRadius: '14px',
              backgroundColor: 'var(--semantic-info-bg)', border: '1px solid var(--semantic-info-bg)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'var(--semantic-info-text)',
            }}>
              <Building2 size={24} />
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '20px', fontWeight: '700', color: 'var(--text-main)' }}>{data.name}</span>
                <span style={{
                  padding: '3px 10px', backgroundColor: 'var(--semantic-success-bg)', color: 'var(--semantic-success-text)',
                  borderRadius: '12px', fontSize: '12px', fontWeight: '600',
                  display: 'flex', alignItems: 'center', gap: '4px',
                }}>✓ Verified</span>
              </div>
              <span style={{ fontSize: '13px', color: 'var(--text-lighter)' }}>{data.type} · KYC #{data.kycId}</span>
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              width: '36px', height: '36px', borderRadius: '50%', border: '1px solid var(--border-medium)',
              backgroundColor: 'var(--card-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', color: 'var(--text-muted)', transition: 'all 0.2s',
            }}
            onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'var(--bg-color)'; }}
            onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'var(--card-bg)'; }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Scrollable Body */}
        <div style={{ overflowY: 'auto', padding: '0 28px', flex: 1 }}>

          {/* Account Access */}
          <SectionLabel icon={<Mail size={14} />} label="ACCOUNT ACCESS" />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', marginBottom: '28px' }}>
            <FieldItem label="EMAIL ADDRESS" value={data.email} />
            <FieldItem label="EMAIL VERIFICATION (OTP)" value={
              <span style={{
                padding: '8px 18px', backgroundColor: 'var(--semantic-success-bg)', color: 'var(--semantic-success-text)',
                borderRadius: '10px', fontSize: '15px', fontWeight: '600',
                display: 'inline-flex', alignItems: 'center', gap: '8px',
                border: '1.5px solid var(--semantic-success-border)',
              }}>✓ Verified</span>
            } />
          </div>

          <div style={{ height: '1px', backgroundColor: 'var(--bg-color)', margin: '0 -28px 0 -28px' }} />

          {/* Business Details */}
          <SectionLabel icon={<Building2 size={14} />} label="BUSINESS DETAILS" />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '24px', marginBottom: '24px' }}>
            <FieldItem label="LEGAL NAME OF BUSINESS" value={data.name} />
            <FieldItem label="CONTACT PERSON NAME" value={data.contactPerson} />
            <FieldItem label="BUSINESS ACTIVITY, BIO" value={data.activity} />
          </div>

          {/* Business Address */}
          <div style={{ marginBottom: '24px' }}>
            <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--semantic-info-text)', letterSpacing: '0.5px', marginBottom: '10px', display: 'block' }}>BUSINESS ADDRESS</span>
            <div style={{
              padding: '16px 20px', backgroundColor: 'var(--bg-color)', borderRadius: '12px',
              border: '1px solid var(--border-light)',
            }}>
              <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--semantic-success-text)', letterSpacing: '0.5px', marginBottom: '8px', display: 'block' }}>PRIMARY</span>
              {data.address.split('\n').map((line, i) => (
                <p key={i} style={{ fontSize: '15px', fontWeight: '500', color: 'var(--text-main)', margin: 0, lineHeight: '1.6' }}>{line}</p>
              ))}
            </div>
          </div>

          <div style={{ height: '1px', backgroundColor: 'var(--bg-color)', margin: '0 -28px 0 -28px' }} />

          {/* Company Logo & Employee Count */}
          <div style={{ margin: '24px 0', display: 'flex', gap: '32px' }}>
            <div style={{ flex: 1 }}>
              <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--semantic-info-text)', letterSpacing: '0.5px', marginBottom: '12px', display: 'block' }}>COMPANY LOGO</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div style={{
                  width: '48px', height: '48px', borderRadius: '12px',
                  backgroundColor: 'var(--semantic-info-bg)', border: '1px solid var(--semantic-info-bg)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: 'var(--semantic-info-text)',
                }}>
                  <Building2 size={20} />
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                  <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>{data.logoFile}</span>
                  <span style={{ fontSize: '12px', color: 'var(--text-lighter)' }}>PNG · {data.logoSize}</span>
                </div>
              </div>
            </div>
            <div style={{ flex: 1 }}>
              <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--semantic-info-text)', letterSpacing: '0.5px', marginBottom: '12px', display: 'block' }}>NO. OF EMPLOYEES</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
                <div style={{
                  width: '48px', height: '48px', borderRadius: '12px',
                  backgroundColor: 'var(--semantic-warning-bg)', border: '1px solid var(--semantic-warning-bg)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '16px', fontWeight: '700', color: 'var(--semantic-warning-text)',
                }}>
                  {data.employees}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                  <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>{data.employees} Employees</span>
                  <span style={{ fontSize: '12px', color: 'var(--text-lighter)' }}>Total headcount</span>
                </div>
              </div>
            </div>
          </div>

          <div style={{ height: '1px', backgroundColor: 'var(--bg-color)', margin: '0 -28px 0 -28px' }} />

          {/* Legal & Compliance */}
          <SectionLabel label="LEGAL & COMPLIANCE" />
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0', marginBottom: '24px', border: '1px solid var(--border-light)', borderRadius: '12px', overflow: 'hidden' }}>
            <ComplianceCell label="GSTIN" value={data.gstin} sensitive />
            <ComplianceCell label="CIN" value={data.cin} borderLeft sensitive />
            <ComplianceCell label="TIN" value={data.tin} borderTop sensitive />
            <ComplianceCell label="PAN" value={data.pan} borderLeft borderTop sensitive />

          </div>
        </div>

        {/* Footer */}
        <div style={{
          padding: '16px 28px', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          borderTop: '1px solid var(--border-light)', backgroundColor: 'var(--bg-color)', flexShrink: 0,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-lighter)' }}>
            <Clock size={14} />
            <span style={{ fontSize: '13px' }}>Last updated {data.lastUpdated}</span>
          </div>
          <button
            onClick={onClose}
            style={{
              padding: '10px 28px', borderRadius: '10px', border: '1px solid var(--border-medium)',
              backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', fontSize: '14px', fontWeight: '600',
              cursor: 'pointer', transition: 'all 0.2s',
            }}
            onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'var(--bg-color)'; e.currentTarget.style.borderColor = 'var(--border-dark)'; }}
            onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'var(--card-bg)'; e.currentTarget.style.borderColor = 'var(--border-medium)'; }}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

const SectionLabel = ({ icon, label }) => (
  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', margin: '24px 0 16px 0' }}>
    {icon && <span style={{ color: 'var(--semantic-info-text)' }}>{icon}</span>}
    <span style={{ fontSize: '11px', fontWeight: '700', color: 'var(--semantic-info-text)', letterSpacing: '0.8px' }}>{label}</span>
  </div>
);

const FieldItem = ({ label, value }) => (
  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
    <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-lighter)', letterSpacing: '0.5px' }}>{label}</span>
    {typeof value === 'string' ? (
      <span style={{ fontSize: '15px', fontWeight: '500', color: 'var(--text-main)' }}>{value}</span>
    ) : value}
  </div>
);

const ComplianceCell = ({ label, value, borderLeft, borderTop, sensitive = false }) => {
  const [visible, setVisible] = useState(false);

  const maskValue = (val) => {
    if (!val || val.length <= 4) return val;
    return '*'.repeat(val.length - 4) + val.slice(-4);
  };

  const handleToggle = () => {
    if (!visible && sensitive) {
      window.dispatchEvent(new CustomEvent('addTicketAudit', {
        detail: { message: `Viewed ${label} number from company profile.`, user: 'Larry R.' }
      }));
    }
    setVisible(!visible);
  };

  return (
    <div style={{
      padding: '16px 20px', backgroundColor: 'var(--bg-color)',
      borderLeft: borderLeft ? '1px solid var(--border-light)' : 'none',
      borderTop: borderTop ? '1px solid var(--border-light)' : 'none',
      display: 'flex', flexDirection: 'column', gap: '6px',
    }}>
      <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--semantic-error-text)', letterSpacing: '0.5px' }}>{label}</span>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '8px' }}>
        <span style={{ fontSize: '15px', fontWeight: '600', color: 'var(--text-main)', fontFamily: '"Space Mono", monospace' }}>
          {sensitive ? (visible ? value : maskValue(value)) : value}
        </span>
        {sensitive && (
          <button
            onClick={handleToggle}
            style={{
              background: 'var(--semantic-info-bg)', border: 'none', cursor: 'pointer', borderRadius: '6px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'var(--semantic-info-text)', padding: '5px', transition: 'background-color 0.2s', flexShrink: 0,
            }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--semantic-info-bg)'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--semantic-info-bg)'}
            title={visible ? 'Hide' : 'Show'}
          >
            {visible ? <EyeOff size={14} /> : <Eye size={14} />}
          </button>
        )}
      </div>
    </div>
  );
};

export default CompanyProfileModal;
