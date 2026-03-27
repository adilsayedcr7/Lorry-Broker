import React, { useState, useEffect } from 'react';
import { FileText, Phone, MapPin, AlertTriangle, User, Truck, Tag, Hash, Paperclip, MessageCircle } from 'lucide-react';
import DocumentViewerModal from '../components/DocumentViewerModal';
import { DetailCard } from '../components/TicketDetailCards';

const ATTACHMENTS = [
  { name: 'engine_pic.jpg', size: '1.8 MB' },
  { name: 'location.png', size: '920 KB' },
];

const SupportTicketView = ({ onDocsViewed }) => {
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
    <DetailCard icon={FileText} iconBg='var(--semantic-info-bg)' iconColor="var(--semantic-info-text)" title="Support Details">
      {/* Content Area */}
      <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '28px' }}>

        {/* Row 1: Basic Info & Issue Context */}
        <div style={{ display: 'flex', gap: '24px' }}>

          {/* Basic Info Card */}
          <div style={{
            flex: 1, backgroundColor: 'var(--bg-color)', borderRadius: '14px',
            padding: '20px', border: '1px solid var(--border-light)'
          }}>
            <h3 style={{
              fontSize: '11px', fontWeight: '600', color: 'var(--text-lighter)',
              textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '16px'
            }}>
              Basic Info
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <InfoRow icon={<Tag size={14} />} label="Ticket Type" value="INCIDENT" badge badgeColor="var(--semantic-info-text)" badgeBg='var(--semantic-info-bg)' />
              <InfoRow icon={<User size={14} />} label="User ID" value="USR-99827" />
              <InfoRow icon={<Truck size={14} />} label="Role" value="Transporter" />
              <InfoRow icon={<AlertTriangle size={14} />} label="Priority" value="High" badge badgeColor="var(--semantic-error-text)" badgeBg='var(--semantic-error-bg)' />
            </div>
          </div>

          {/* Issue Context Card */}
          <div style={{
            flex: 1, backgroundColor: 'var(--bg-color)', borderRadius: '14px',
            padding: '20px', border: '1px solid var(--border-light)'
          }}>
            <h3 style={{
              fontSize: '11px', fontWeight: '600', color: 'var(--text-lighter)',
              textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '16px'
            }}>
              Issue Context
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <InfoRow icon={<Tag size={14} />} label="Category" value="Trip Issue" />
              <InfoRow icon={<Hash size={14} />} label="Sub-category" value="Vehicle Breakdown" />
              <InfoRow icon={<MapPin size={14} />} label="Trip ID" value="TRP-100293" link />
              <InfoRow icon={<Truck size={14} />} label="Vehicle ID" value="MH-04-AB-1234" />
            </div>
          </div>
        </div>

        {/* Row 2: Issue Description & Contact Info */}
        <div style={{ display: 'flex', gap: '24px' }}>

          {/* Issue Description Card */}
          <div style={{
            flex: 1, backgroundColor: 'var(--bg-color)', borderRadius: '14px',
            padding: '20px', border: '1px solid var(--border-light)'
          }}>
            <h3 style={{
              fontSize: '11px', fontWeight: '600', color: 'var(--text-lighter)',
              textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '16px'
            }}>
              Issue Description
            </h3>
            <div style={{
              padding: '16px',
              backgroundColor: 'var(--card-bg)',
              borderRadius: '10px',
              border: '1px solid var(--border-light)',
              fontSize: '13px',
              color: 'var(--text-main)',
              lineHeight: '1.7',
              marginBottom: '18px'
            }}>
              The vehicle broke down near the highway due to an engine over-heating issue. Requested immediate roadside assistance.
            </div>

            {/* Attachments */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
                <Paperclip size={13} color="var(--text-lighter)" />
                <span style={{ fontSize: '11px', color: 'var(--text-lighter)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Attachments</span>
              </div>
              <div style={{ display: 'flex', gap: '10px' }}>
                {ATTACHMENTS.map(doc => (
                  <AttachmentChip
                    key={doc.name}
                    name={doc.name}
                    viewed={viewedDocs.has(doc.name)}
                    onClick={() => handleViewDoc(doc)}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Contact Info Card */}
          <div style={{
            flex: 1, backgroundColor: 'var(--bg-color)', borderRadius: '14px',
            padding: '20px', border: '1px solid var(--border-light)'
          }}>
            <h3 style={{
              fontSize: '11px', fontWeight: '600', color: 'var(--text-lighter)',
              textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '16px'
            }}>
              Contact Info
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <InfoRow icon={<MessageCircle size={14} />} label="Preferred Method" value="WhatsApp" />
              <InfoRow icon={<Phone size={14} />} label="Contact Number" value="+91 98765 43210" />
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

const AttachmentChip = ({ name, viewed, onClick }) => (
  <div
    onClick={onClick}
    style={{
      padding: '8px 14px',
      backgroundColor: viewed ? 'var(--semantic-success-bg)' : 'var(--card-bg)',
      border: viewed ? '1px solid var(--semantic-success-border)' : '1px solid var(--border-medium)',
      borderRadius: '10px',
      fontSize: '12px',
      color: viewed ? 'var(--semantic-success-text)' : 'var(--text-main)',
      fontWeight: '500',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      cursor: 'pointer',
      transition: 'all 0.2s'
    }}
    onMouseOver={(e) => { if (!viewed) { e.currentTarget.style.borderColor = 'var(--primary-blue)'; e.currentTarget.style.backgroundColor = 'var(--primary-light)'; e.currentTarget.style.color = 'var(--primary-blue)'; }}}
    onMouseOut={(e) => { if (!viewed) { e.currentTarget.style.borderColor = 'var(--border-medium)'; e.currentTarget.style.backgroundColor = 'var(--card-bg)'; e.currentTarget.style.color = 'var(--text-main)'; }}}
  >
    <Paperclip size={13} />
    {name}
    {viewed && <span style={{ fontSize: '10px' }}>✓</span>}
  </div>
);

export default SupportTicketView;
