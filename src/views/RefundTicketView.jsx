import React, { useState } from 'react';
import { FileText } from 'lucide-react';
import DocumentViewerModal from '../components/DocumentViewerModal';

const RefundTicketView = () => {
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
        Refund Request
      </h2>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
        
        {/* Trip & Payment Info */}
        <div style={{ display: 'flex', gap: '48px' }}>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <h3 style={{ fontSize: 'var(--body-md)', color: 'var(--text-lighter)', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '4px' }}>Trip & Consignment Details</h3>
            <DetailRow label="Trip ID" value="TRP-908123" link />
            <DetailRow label="Consignment ID" value="CNS-881239" link />
            <DetailRow label="Payment Trans ID" value="TXN-99882231" />
            <DetailRow label="Refund Mode" value="Original Payment Method" />
          </div>

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <h3 style={{ fontSize: 'var(--body-md)', color: 'var(--text-lighter)', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '4px' }}>Refund Amount</h3>
            <DetailRow label="Total Trip Amount" value="₹ 60,000" />
            <DetailRow label="Amount Paid" value="₹ 60,000" />
            <DetailRow label="Refund Type" value="Partial Refund" badge badgeColor="#D97706" badgeBg="#FEF3C7" />
            <div style={{ 
              padding: '10px 14px', 
              backgroundColor: '#FEF2F2', 
              borderRadius: '8px', 
              display: 'flex', 
              justifyContent: 'space-between',
              border: '1px solid #FECACA'
            }}>
              <span style={{ fontSize: 'var(--body-md)', color: 'var(--text-muted)', fontWeight: '500' }}>Requested Amount</span>
              <span style={{ fontSize: 'var(--heading-sm)', color: 'var(--accent-red-text)', fontWeight: '700' }}>₹ 10,000</span>
            </div>
          </div>
        </div>

        {/* Reason & Documentation */}
        <div style={{ display: 'flex', gap: '48px' }}>
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <h3 style={{ fontSize: 'var(--body-md)', color: 'var(--text-lighter)', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '4px' }}>Reason & Description</h3>
            <DetailRow label="Refund Reason" value="Service not fulfilled" />
            
            <div style={{ marginTop: '4px' }}>
              <span style={{ fontSize: 'var(--body-sm)', color: 'var(--text-lighter)', display: 'block', marginBottom: '6px' }}>Detailed Description</span>
              <div style={{
                padding: '14px',
                backgroundColor: '#F9FAFB',
                borderRadius: '10px',
                border: '1px solid var(--border-light)',
                fontSize: 'var(--body-md)',
                color: 'var(--text-main)',
                lineHeight: '1.6'
              }}>
                The transporter failed to pick up the load on time. Waited 8 hours, then we had to arrange another vehicle. Requesting partial refund of the advance paid.
              </div>
            </div>
          </div>

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <h3 style={{ fontSize: 'var(--body-md)', color: 'var(--text-lighter)', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '4px' }}>Supporting Actions</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <AttachmentCard name="WhatsApp_Chat_Proof.png" size="2.4 MB" onClick={() => setViewingDoc({ name: 'WhatsApp_Chat_Proof.png', size: '2.4 MB' })} />
              <AttachmentCard name="Bank_Statement.pdf" size="145 KB" onClick={() => setViewingDoc({ name: 'Bank_Statement.pdf', size: '145 KB' })} />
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

export default RefundTicketView;
