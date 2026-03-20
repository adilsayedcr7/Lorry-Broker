import React, { useState } from 'react';
import { FileText, Phone, MapPin, AlertTriangle, User, Truck, Tag, Hash, Paperclip, MessageCircle } from 'lucide-react';
import DocumentViewerModal from '../components/DocumentViewerModal';

const SupportTicketView = () => {
  const [viewingDoc, setViewingDoc] = useState(null);

  return (
    <div style={{
      backgroundColor: 'var(--card-bg)',
      borderRadius: 'var(--card-radius)',
      boxShadow: 'var(--shadow-sm)',
      border: '1px solid var(--border-medium)',
      display: 'flex',
      flexDirection: 'column'
    }}>
      {/* Section Header */}
      <div style={{
        padding: '20px 24px',
        borderBottom: '1px solid var(--border-light)',
        display: 'flex',
        alignItems: 'center',
        gap: '10px'
      }}>
        <div style={{
          width: '32px', height: '32px', borderRadius: '8px',
          background: 'linear-gradient(135deg, #3E63DD, #5E81F4)',
          display: 'flex', alignItems: 'center', justifyContent: 'center'
        }}>
          <FileText size={16} color="white" />
        </div>
        <h2 style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>
          Support Details
        </h2>
      </div>

      {/* Content Area */}
      <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '28px' }}>

        {/* Row 1: Basic Info & Issue Context */}
        <div style={{ display: 'flex', gap: '24px' }}>

          {/* Basic Info Card */}
          <div style={{
            flex: 1, backgroundColor: '#f8fafc', borderRadius: '14px',
            padding: '20px', border: '1px solid var(--border-light)'
          }}>
            <h3 style={{
              fontSize: '11px', fontWeight: '600', color: 'var(--text-lighter)',
              textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '16px'
            }}>
              Basic Info
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <InfoRow icon={<Tag size={14} />} label="Ticket Type" value="INCIDENT" badge badgeColor="#3E63DD" badgeBg="#EBF0FF" />
              <InfoRow icon={<User size={14} />} label="User ID" value="USR-99827" />
              <InfoRow icon={<Truck size={14} />} label="Role" value="Transporter" />
              <InfoRow icon={<AlertTriangle size={14} />} label="Priority" value="High" badge badgeColor="#EF4444" badgeBg="#FEE2E2" />
            </div>
          </div>

          {/* Issue Context Card */}
          <div style={{
            flex: 1, backgroundColor: '#f8fafc', borderRadius: '14px',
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
            flex: 1, backgroundColor: '#f8fafc', borderRadius: '14px',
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
              backgroundColor: 'white',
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
                <AttachmentChip name="engine_pic.jpg" onClick={() => setViewingDoc({ name: 'engine_pic.jpg', size: '1.8 MB' })} />
                <AttachmentChip name="location.png" onClick={() => setViewingDoc({ name: 'location.png', size: '920 KB' })} />
              </div>
            </div>
          </div>

          {/* Contact Info Card */}
          <div style={{
            flex: 1, backgroundColor: '#f8fafc', borderRadius: '14px',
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
    </div>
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

const AttachmentChip = ({ name, onClick }) => (
  <div
    onClick={onClick}
    style={{
      padding: '8px 14px',
      backgroundColor: 'white',
      border: '1px solid var(--border-medium)',
      borderRadius: '10px',
      fontSize: '12px',
      color: 'var(--text-main)',
      fontWeight: '500',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      cursor: 'pointer',
      transition: 'all 0.2s'
    }}
    onMouseOver={(e) => { e.currentTarget.style.borderColor = 'var(--primary-blue)'; e.currentTarget.style.backgroundColor = 'var(--primary-light)'; e.currentTarget.style.color = 'var(--primary-blue)'; }}
    onMouseOut={(e) => { e.currentTarget.style.borderColor = 'var(--border-medium)'; e.currentTarget.style.backgroundColor = 'white'; e.currentTarget.style.color = 'var(--text-main)'; }}
  >
    <Paperclip size={13} />
    {name}
  </div>
);

export default SupportTicketView;
