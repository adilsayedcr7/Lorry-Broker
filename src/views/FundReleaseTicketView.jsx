import React, { useState, useEffect } from 'react';
import { FileText, MapPin, User, Truck, CreditCard, CheckCircle, Shield, DollarSign, Paperclip, ClipboardCheck } from 'lucide-react';
import DocumentViewerModal from '../components/DocumentViewerModal';
import { DetailCard } from '../components/TicketDetailCards';

const ATTACHMENTS = [
  { name: 'POD_Document_Signed.pdf', size: '1.2 MB' },
  { name: 'Delivery_Proof_Img.jpg', size: '845 KB' },
];

const FundReleaseTicketView = ({ onDocsViewed }) => {
  const [viewingDoc, setViewingDoc] = useState(null);
  const [viewedDocs, setViewedDocs] = useState(new Set());

  const handleViewDoc = (doc) => {
    setViewingDoc(doc);
    setViewedDocs(prev => {
      const next = new Set(prev);
      next.add(doc.name);
      return next;
    });
  };

  useEffect(() => {
    if (onDocsViewed) {
      onDocsViewed(viewedDocs.size >= ATTACHMENTS.length);
    }
  }, [viewedDocs, onDocsViewed]);

  // Listen for doc open requests from notes
  useEffect(() => {
    const handleOpenFromNote = (e) => {
      const { name, size } = e.detail;
      setViewingDoc({ name, size });
    };
    window.addEventListener('openDocFromNote', handleOpenFromNote);
    return () => window.removeEventListener('openDocFromNote', handleOpenFromNote);
  }, []);

  return (
    <DetailCard icon={CreditCard} iconBg='var(--semantic-info-bg)' iconColor="var(--semantic-info-text)" title="Fund Release Request">
      {/* Content Area */}
      <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px' }}>

        {/* Row 1: Trip Info & Financial Details */}
        <div style={{ display: 'flex', gap: '24px' }}>

          {/* Trip Info Card */}
          <div style={{
            flex: 1, backgroundColor: 'var(--bg-color)', borderRadius: '14px',
            padding: '20px', border: '1px solid var(--border-light)'
          }}>
            <h3 style={{
              fontSize: '11px', fontWeight: '600', color: 'var(--text-lighter)',
              textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '16px'
            }}>
              Trip Info
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <InfoRow icon={<MapPin size={14} />} label="Trip ID" value="TRP-100293" link />
              <InfoRow icon={<User size={14} />} label="Driver Name" value="Ramesh Kumar (DRV-8492)" />
              <InfoRow icon={<Truck size={14} />} label="Transporter Name" value="FastLogistics (TRN-921)" />
              <InfoRow icon={<ClipboardCheck size={14} />} label="Payment Stage" value="Final (POD based)" />
              <InfoRow icon={<CheckCircle size={14} />} label="Milestone Achieved?" value="Yes" badge badgeColor="var(--semantic-success-text)" badgeBg='var(--semantic-success-bg)' />
            </div>
          </div>

          {/* Financial Details Card */}
          <div style={{
            flex: 1, backgroundColor: 'var(--bg-color)', borderRadius: '14px',
            padding: '20px', border: '1px solid var(--border-light)'
          }}>
            <h3 style={{
              fontSize: '11px', fontWeight: '600', color: 'var(--text-lighter)',
              textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '16px'
            }}>
              Financial Details
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <InfoRow icon={<DollarSign size={14} />} label="Total Trip Amount" value="₹ 45,000" />
              <InfoRow icon={<DollarSign size={14} />} label="Advance Paid" value="₹ 20,000" />
              <InfoRow icon={<DollarSign size={14} />} label="Remaining Amount" value="₹ 25,000" />
            </div>

            {/* Highlighted Requested Amount */}
            <div style={{
              marginTop: '18px', padding: '14px 16px',
              background: 'linear-gradient(135deg, var(--semantic-info-bg), var(--semantic-info-bg))',
              borderRadius: '12px', border: '1px solid var(--semantic-info-border)',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center'
            }}>
              <span style={{ fontSize: '13px', color: 'var(--primary-blue)', fontWeight: '500' }}>Requested Amount</span>
              <span style={{ fontSize: '18px', color: 'var(--primary-blue)', fontWeight: '800' }}>₹ 25,000</span>
            </div>
          </div>
        </div>

        {/* Row 2: Approval & Context + Attachments */}
        <div style={{ display: 'flex', gap: '24px' }}>

          {/* Approval & Context Card */}
          <div style={{
            flex: 1, backgroundColor: 'var(--bg-color)', borderRadius: '14px',
            padding: '20px', border: '1px solid var(--border-light)'
          }}>
            <h3 style={{
              fontSize: '11px', fontWeight: '600', color: 'var(--text-lighter)',
              textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '16px'
            }}>
              Approval & Context
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <InfoRow icon={<Shield size={14} />} label="POD Status" value="Verified" badge badgeColor="var(--semantic-success-text)" badgeBg='var(--semantic-success-bg)' />
              <InfoRow icon={<User size={14} />} label="Approval Required From" value="Company Admin" />
              <InfoRow icon={<ClipboardCheck size={14} />} label="Reason for Release" value="Trip Completed & POD Verified" />
            </div>

            {/* Notes */}
            <div style={{ marginTop: '18px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
                <FileText size={13} color="var(--text-lighter)" />
                <span style={{ fontSize: '11px', color: 'var(--text-lighter)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Reason / Notes</span>
              </div>
              <div style={{
                padding: '16px',
                backgroundColor: 'var(--card-bg)',
                borderRadius: '10px',
                border: '1px solid var(--border-light)',
                fontSize: '13px',
                color: 'var(--text-main)',
                lineHeight: '1.7'
              }}>
                Driver explicitly requested early release of funds. PODs are signed & stamped correctly by the receiver.
              </div>
            </div>
          </div>

          {/* Attachments Card */}
          <div style={{
            flex: 1, backgroundColor: 'var(--bg-color)', borderRadius: '14px',
            padding: '20px', border: '1px solid var(--border-light)'
          }}>
            <h3 style={{
              fontSize: '11px', fontWeight: '600', color: 'var(--text-lighter)',
              textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '16px'
            }}>
              Attachments
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {ATTACHMENTS.map(doc => (
                <AttachmentCard key={doc.name} name={doc.name} size={doc.size} viewed={viewedDocs.has(doc.name)} onClick={() => handleViewDoc(doc)} />
              ))}
            </div>
          </div>
        </div>

      </div>

      {viewingDoc && (
        <DocumentViewerModal document={viewingDoc} onClose={() => setViewingDoc(null)} />
      )}
    </DetailCard>
  );
};

/* -------- Sub Components -------- */

const InfoRow = ({ icon, label, value, badge, badgeColor = 'var(--primary-blue)', badgeBg = 'var(--primary-light)', link }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
      <span style={{ color: 'var(--text-lighter)' }}>{icon}</span>
      <span style={{ color: 'var(--text-muted)', fontSize: '13px', fontWeight: '400' }}>{label}</span>
    </div>
    {badge ? (
      <span style={{
        backgroundColor: badgeBg, color: badgeColor,
        padding: '3px 12px', borderRadius: '10px',
        fontSize: '12px', fontWeight: '600', letterSpacing: '0.3px'
      }}>
        {value}
      </span>
    ) : link ? (
      <span style={{
        color: 'var(--primary-blue)', fontSize: '13px', fontWeight: '600',
        cursor: 'pointer', textDecoration: 'underline'
      }}>
        {value}
      </span>
    ) : (
      <span style={{ color: 'var(--text-main)', fontSize: '13px', fontWeight: '600' }}>{value}</span>
    )}
  </div>
);

const AttachmentCard = ({ name, size, viewed, onClick }) => (
  <div
    onClick={onClick}
    style={{
      display: 'flex', alignItems: 'center',
      padding: '12px 16px',
      border: viewed ? '1px solid var(--semantic-success-border)' : '1px solid var(--border-medium)',
      borderRadius: '12px',
      backgroundColor: viewed ? 'var(--semantic-success-bg)' : 'var(--card-bg)',
      justifyContent: 'space-between', transition: 'all 0.2s', cursor: 'pointer'
    }}
    onMouseOver={(e) => { if (!viewed) { e.currentTarget.style.borderColor = 'var(--primary-blue)'; e.currentTarget.style.backgroundColor = 'var(--primary-light)'; }}}
    onMouseOut={(e) => { if (!viewed) { e.currentTarget.style.borderColor = 'var(--border-medium)'; e.currentTarget.style.backgroundColor = 'var(--card-bg)'; }}}
  >
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
      <div style={{
        padding: '8px', backgroundColor: viewed ? 'var(--semantic-success-bg)' : 'var(--semantic-info-bg)', borderRadius: '8px',
        display: 'flex', alignItems: 'center', justifyContent: 'center'
      }}>
        <Paperclip size={15} color={viewed ? 'var(--semantic-success-text)' : 'var(--primary-blue)'} />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ fontSize: '13px', color: viewed ? 'var(--semantic-success-text)' : 'var(--text-main)', fontWeight: '500' }}>{name}</span>
        <span style={{ fontSize: '11px', color: 'var(--text-lighter)' }}>{size}</span>
      </div>
    </div>
    <span style={{ color: viewed ? 'var(--semantic-success-text)' : 'var(--primary-blue)', fontSize: '12px', fontWeight: '600' }}>
      {viewed ? '✓ Viewed' : 'View'}
    </span>
  </div>
);

export default FundReleaseTicketView;
