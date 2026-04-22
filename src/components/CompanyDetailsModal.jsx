import React from 'react';
import { createPortal } from 'react-dom';
import { X, Building2, Phone, Mail, FileText, CheckCircle2, MapPin, Truck, AlertCircle } from 'lucide-react';

const CompanyDetailsModal = ({ onClose }) => {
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
        width: '100%',
        maxWidth: '700px',
        maxHeight: '90vh',
        backgroundColor: 'var(--card-bg)',
        borderRadius: '20px',
        boxShadow: 'var(--shadow-lg)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        border: '1px solid var(--border-medium)',
        animation: 'modalScaleUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
      }}>
        
        {/* Header */}
        <div style={{
          padding: '20px 24px',
          borderBottom: '1px solid var(--border-medium)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          backgroundColor: 'var(--bg-color)',
          flexShrink: 0
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '40px', height: '40px', borderRadius: '10px',
              backgroundColor: 'var(--primary-light)', color: 'var(--primary-blue)',
              display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <Building2 size={20} />
            </div>
            <div>
              <h2 style={{ fontSize: 'var(--heading-lg)', fontWeight: '700', color: 'var(--text-main)' }}>
                ABC Logistics Pvt Ltd
              </h2>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '4px' }}>
                <span style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)' }}>Company ID: ABClog123</span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px', backgroundColor: 'var(--semantic-success-bg)', color: '#166534', padding: '2px 8px', borderRadius: '12px', fontSize: '11px', fontWeight: '600' }}>
                  <CheckCircle2 size={12} /> Verified
                </span>
              </div>
            </div>
          </div>

          <button 
            onClick={onClose}
            style={{ 
              width: '36px', height: '36px', borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              backgroundColor: 'var(--border-medium)', color: 'var(--text-main)',
              border: 'none', cursor: 'pointer', transition: 'background-color 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--border-dark)'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--border-medium)'}
          >
            <X size={18} />
          </button>
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
          
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
            {/* Contact Details */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h3 style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Phone size={16} color="var(--primary-blue)" /> Contact Information
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', backgroundColor: 'var(--bg-color)', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
                <InfoItem label="Primary Mobile" value="+91 98765 43210" isMonospace />
                <InfoItem label="Alternate Mobile" value="+91 91234 56780" isMonospace />
                <InfoItem label="Email Address" value="contact@abclogistics.com" />
                <InfoItem label="Official Website" value="www.abclogistics.com" link />
              </div>
            </div>

            {/* Registration Details */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h3 style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <FileText size={16} color="var(--primary-blue)" /> Registration Details
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', backgroundColor: 'var(--bg-color)', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
                <InfoItem label="Company PAN" value="ABCDE1234F" isMonospace />
                <InfoItem label="GSTIN" value="22AAAAA0000A1Z5" isMonospace />
                <InfoItem label="CIN Number" value="U12345MH2026PTC123456" isMonospace />
                <InfoItem label="Date of Incorporation" value="15-Jan-2018" />
              </div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
            {/* Address */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h3 style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <MapPin size={16} color="var(--primary-blue)" /> Registered Address
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', backgroundColor: 'var(--bg-color)', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
                <p style={{ fontSize: '13px', color: 'var(--text-main)', lineHeight: '1.6', margin: 0 }}>
                  Unit 405, 4th Floor, Lodha Excelus,<br />
                  Apollo Mills Compound, NM Joshi Marg,<br />
                  Mahalaxmi, Mumbai, <br />
                  Maharashtra - 400011
                </p>
              </div>
            </div>

            {/* Operational Stats */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <h3 style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Truck size={16} color="var(--primary-blue)" /> Operational Overview
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', backgroundColor: 'var(--bg-color)', padding: '16px', borderRadius: '12px', border: '1px solid var(--border-light)' }}>
                <InfoItem label="Fleet Size" value="45 Trucks" />
                <InfoItem label="Active Drivers" value="62 Drivers" />
                <InfoItem label="Total Trips" value="1,240 Trips" />
                <InfoItem label="Operating States" value="12 States" />
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

const InfoItem = ({ label, value, isMonospace, link }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
    <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{label}</span>
    <span style={{ 
      fontSize: '13px', 
      fontWeight: '500', 
      color: link ? 'var(--primary-blue)' : 'var(--text-main)',
      fontFamily: isMonospace ? '"Space Mono", monospace' : 'inherit',
      textAlign: 'right',
      cursor: link ? 'pointer' : 'default',
      textDecoration: link ? 'underline' : 'none'
    }}>{value}</span>
  </div>
);

export default CompanyDetailsModal;
