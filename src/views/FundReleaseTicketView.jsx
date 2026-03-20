import React, { useState } from 'react';
import { FileText } from 'lucide-react';
import DocumentViewerModal from '../components/DocumentViewerModal';

const FundReleaseTicketView = () => {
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
        Fund Release Request
      </h2>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        {/* Trip & Financial Info */}
        <div style={{ display: 'flex', gap: '48px' }}>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <h3 style={{ fontSize: 'var(--body-md)', color: 'var(--text-lighter)', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '4px' }}>Trip Info</h3>
            <DetailRow label="Trip ID" value="TRP-100293" link />
            <DetailRow label="Driver Name" value="Ramesh Kumar (DRV-8492)" />
            <DetailRow label="Transporter Name" value="FastLogistics (TRN-921)" />
            <DetailRow label="Payment Stage" value="Final (POD based)" />
            <DetailRow label="Milestone Achieved?" value="Yes" badge badgeColor="#059669" badgeBg="#D1FAE5" />
          </div>

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <h3 style={{ fontSize: 'var(--body-md)', color: 'var(--text-lighter)', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '4px' }}>Financial Details</h3>
            <DetailRow label="Total Trip Amount" value="₹ 45,000" />
            <DetailRow label="Advance Paid" value="₹ 20,000" />
            <DetailRow label="Remaining Amount" value="₹ 25,000" />
            <div style={{ 
              padding: '10px 14px', 
              backgroundColor: '#F0F9FF', 
              borderRadius: '8px', 
              display: 'flex', 
              justifyContent: 'space-between',
              border: '1px solid #BAE6FD'
            }}>
              <span style={{ fontSize: 'var(--body-md)', color: 'var(--text-muted)', fontWeight: '500' }}>Requested Amount</span>
              <span style={{ fontSize: 'var(--heading-sm)', color: 'var(--primary-blue)', fontWeight: '700' }}>₹ 25,000</span>
            </div>
          </div>
        </div>

        {/* Approval & Description */}
        <div style={{ display: 'flex', gap: '48px' }}>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <h3 style={{ fontSize: 'var(--body-md)', color: 'var(--text-lighter)', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '4px' }}>Approval & Context</h3>
            <DetailRow label="POD Status" value="Verified" badge badgeColor="#059669" badgeBg="#D1FAE5" />
            <DetailRow label="Approval Required From" value="Company Admin" />
            <DetailRow label="Reason for Release" value="Trip Completed & POD Verified" />
            
            <div style={{ marginTop: '4px' }}>
              <span style={{ fontSize: 'var(--body-sm)', color: 'var(--text-lighter)', display: 'block', marginBottom: '6px' }}>Reason / Notes</span>
              <div style={{
                padding: '14px',
                backgroundColor: '#F9FAFB',
                borderRadius: '10px',
                border: '1px solid var(--border-light)',
                fontSize: 'var(--body-md)',
                color: 'var(--text-main)',
                lineHeight: '1.6'
              }}>
                Driver explicitly requested early release of funds. PODs are signed & stamped correctly by the receiver.
              </div>
            </div>
          </div>

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <h3 style={{ fontSize: 'var(--body-md)', color: 'var(--text-lighter)', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '4px' }}>Attachments</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <AttachmentCard name="POD_Document_Signed.pdf" size="1.2 MB" onClick={() => setViewingDoc({ name: 'POD_Document_Signed.pdf', size: '1.2 MB' })} />
              <AttachmentCard name="Delivery_Proof_Img.jpg" size="845 KB" onClick={() => setViewingDoc({ name: 'Delivery_Proof_Img.jpg', size: '845 KB' })} />
            </div>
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
      <span style={{ backgroundColor: badgeBg, color: badgeColor, padding: '3px 10px', borderRadius: '10px', fontSize: 'var(--body-sm)', fontWeight: '600' }}>{value}</span>
    ) : link ? (
      <span style={{ color: 'var(--primary-blue)', fontSize: 'var(--body-md)', fontWeight: '500', cursor: 'pointer', textDecoration: 'underline' }}>{value}</span>
    ) : (
      <span style={{ color: 'var(--text-main)', fontSize: 'var(--body-md)', fontWeight: '500' }}>{value}</span>
    )}
  </div>
);

const AttachmentCard = ({ name, size, onClick }) => (
  <div 
    onClick={onClick}
    style={{
      display: 'flex', alignItems: 'center',
      padding: '10px 14px', border: '1px solid var(--border-medium)',
      borderRadius: '10px', backgroundColor: 'white',
      justifyContent: 'space-between', transition: 'all 0.2s', cursor: 'pointer'
    }}
    onMouseOver={(e) => { e.currentTarget.style.borderColor = 'var(--primary-blue)'; e.currentTarget.style.backgroundColor = 'var(--primary-light)'; }}
    onMouseOut={(e) => { e.currentTarget.style.borderColor = 'var(--border-medium)'; e.currentTarget.style.backgroundColor = 'white'; }}
  >
    <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
      <div style={{ padding: '6px', backgroundColor: '#F9FAFB', borderRadius: '6px' }}>
        <FileText size={16} color="var(--primary-blue)" />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
        <span style={{ fontSize: 'var(--body-sm)', color: 'var(--text-main)', fontWeight: '500' }}>{name}</span>
        <span style={{ fontSize: 'var(--body-sm)', color: 'var(--text-lighter)' }}>{size}</span>
      </div>
    </div>
    <span style={{ color: 'var(--primary-blue)', fontSize: 'var(--body-sm)', fontWeight: '500' }}>View</span>
  </div>
);

export default FundReleaseTicketView;
