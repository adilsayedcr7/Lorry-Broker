import React, { useState } from 'react';
import DocumentViewerModal from '../components/DocumentViewerModal';

const SupportTicketView = () => {
  const [viewingDoc, setViewingDoc] = useState(null);

  return (
    <div style={{
      backgroundColor: 'var(--card-bg)',
      borderRadius: 'var(--card-radius)',
      padding: 'var(--card-padding)',
      boxShadow: 'var(--shadow-sm)',
      border: '1px solid var(--border-medium)'
    }}>
      <h2 style={{ fontSize: 'var(--heading-sm)', fontWeight: '600', color: 'var(--text-main)', marginBottom: '20px' }}>
        Support Details
      </h2>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        {/* Basic Info & Issue Details Grid */}
        <div style={{ display: 'flex', gap: '48px' }}>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <h3 style={{ fontSize: 'var(--body-md)', color: 'var(--text-lighter)', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '4px' }}>Basic Info</h3>
            <DetailRow label="Ticket Type" value="INCIDENT" badge />
            <DetailRow label="User ID" value="USR-99827" />
            <DetailRow label="Role" value="Transporter" />
            <DetailRow label="Priority" value="High" badgeColor="#EF4444" badgeBg="#FEE2E2" />
          </div>

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <h3 style={{ fontSize: 'var(--body-md)', color: 'var(--text-lighter)', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '4px' }}>Issue Context</h3>
            <DetailRow label="Category" value="Trip Issue" />
            <DetailRow label="Sub-category" value="Vehicle Breakdown" />
            <DetailRow label="Trip ID" value="TRP-100293" link />
            <DetailRow label="Vehicle ID" value="MH-04-AB-1234" />
          </div>
        </div>

        {/* Description & Contact */}
        <div style={{ display: 'flex', gap: '48px' }}>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <h3 style={{ fontSize: 'var(--body-md)', color: 'var(--text-lighter)', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '4px' }}>Issue Description</h3>
            <div style={{
              padding: '14px',
              backgroundColor: '#F9FAFB',
              borderRadius: '10px',
              border: '1px solid var(--border-light)',
              fontSize: 'var(--body-md)',
              color: 'var(--text-main)',
              lineHeight: '1.6'
            }}>
              The vehicle broke down near the highway due to an engine over-heating issue. Requested immediate roadside assistance.
            </div>
            
            <div style={{ marginTop: '4px' }}>
              <span style={{ fontSize: 'var(--body-sm)', color: 'var(--text-lighter)', display: 'block', marginBottom: '8px' }}>Attachments</span>
              <div style={{ display: 'flex', gap: '10px' }}>
                <AttachmentThumb name="engine_pic.jpg" onClick={() => setViewingDoc({ name: 'engine_pic.jpg', size: '1.8 MB' })} />
                <AttachmentThumb name="location.png" onClick={() => setViewingDoc({ name: 'location.png', size: '920 KB' })} />
              </div>
            </div>
          </div>

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <h3 style={{ fontSize: 'var(--body-md)', color: 'var(--text-lighter)', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '4px' }}>Contact Info</h3>
            <DetailRow label="Preferred Method" value="WhatsApp" />
            <DetailRow label="Contact Number" value="+91 98765 43210" />
          </div>
        </div>

      </div>

      {viewingDoc && (
        <DocumentViewerModal document={viewingDoc} onClose={() => setViewingDoc(null)} />
      )}
    </div>
  );
};

const DetailRow = ({ label, value, badge, badgeColor = 'var(--primary-blue)', badgeBg = 'var(--primary-light)', link }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
    <span style={{ color: 'var(--text-muted)', fontSize: 'var(--body-sm)', fontWeight: '400' }}>{label}</span>
    {badge ? (
      <span style={{ backgroundColor: badgeBg, color: badgeColor, padding: '3px 10px', borderRadius: '10px', fontSize: 'var(--body-sm)', fontWeight: '600' }}>
        {value}
      </span>
    ) : link ? (
      <span style={{ color: 'var(--primary-blue)', fontSize: 'var(--body-md)', fontWeight: '500', cursor: 'pointer', textDecoration: 'underline' }}>{value}</span>
    ) : (
      <span style={{ color: 'var(--text-main)', fontSize: 'var(--body-md)', fontWeight: '500' }}>{value}</span>
    )}
  </div>
);

const AttachmentThumb = ({ name, onClick }) => (
  <div 
    onClick={onClick}
    style={{
      padding: '8px 14px',
      backgroundColor: 'white',
      border: '1px solid var(--border-medium)',
      borderRadius: '8px',
      fontSize: 'var(--body-sm)',
      color: 'var(--text-main)',
      fontWeight: '500',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      cursor: 'pointer',
      transition: 'all 0.2s'
    }}
    onMouseOver={(e) => { e.currentTarget.style.borderColor = 'var(--primary-blue)'; e.currentTarget.style.backgroundColor = 'var(--primary-light)'; }}
    onMouseOut={(e) => { e.currentTarget.style.borderColor = 'var(--border-medium)'; e.currentTarget.style.backgroundColor = 'white'; }}
  >
    <div style={{ width: '14px', height: '14px', backgroundColor: 'var(--primary-light)', borderRadius: '3px' }} />
    {name}
  </div>
);

export default SupportTicketView;
