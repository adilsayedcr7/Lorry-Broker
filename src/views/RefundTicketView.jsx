import React, { useState } from 'react';
import { FileText, MapPin, Hash, CreditCard, RotateCcw, DollarSign, AlertCircle, Paperclip } from 'lucide-react';
import DocumentViewerModal from '../components/DocumentViewerModal';

const RefundTicketView = () => {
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
          <RotateCcw size={16} color="white" />
        </div>
        <h2 style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>
          Refund Request
        </h2>
      </div>

      {/* Content Area */}
      <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px' }}>

        {/* Row 1: Trip & Consignment + Refund Amount */}
        <div style={{ display: 'flex', gap: '24px' }}>

          {/* Trip & Consignment Card */}
          <div style={{
            flex: 1, backgroundColor: '#f8fafc', borderRadius: '14px',
            padding: '20px', border: '1px solid var(--border-light)'
          }}>
            <h3 style={{
              fontSize: '11px', fontWeight: '600', color: 'var(--text-lighter)',
              textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '16px'
            }}>
              Trip & Consignment Details
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <InfoRow icon={<MapPin size={14} />} label="Trip ID" value="TRP-908123" link />
              <InfoRow icon={<Hash size={14} />} label="Consignment ID" value="CNS-881239" link />
              <InfoRow icon={<CreditCard size={14} />} label="Payment Trans ID" value="TXN-99882231" />
              <InfoRow icon={<RotateCcw size={14} />} label="Refund Mode" value="Original Payment Method" />
            </div>
          </div>

          {/* Refund Amount Card */}
          <div style={{
            flex: 1, backgroundColor: '#f8fafc', borderRadius: '14px',
            padding: '20px', border: '1px solid var(--border-light)'
          }}>
            <h3 style={{
              fontSize: '11px', fontWeight: '600', color: 'var(--text-lighter)',
              textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '16px'
            }}>
              Refund Amount
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <InfoRow icon={<DollarSign size={14} />} label="Total Trip Amount" value="₹ 60,000" />
              <InfoRow icon={<DollarSign size={14} />} label="Amount Paid" value="₹ 60,000" />
              <InfoRow icon={<AlertCircle size={14} />} label="Refund Type" value="Partial Refund" badge badgeColor="#D97706" badgeBg="#FEF3C7" />
            </div>

            {/* Highlighted Requested Amount */}
            <div style={{
              marginTop: '18px', padding: '14px 16px',
              background: 'linear-gradient(135deg, #FEF2F2, #FEE2E2)',
              borderRadius: '12px', border: '1px solid #FECACA',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center'
            }}>
              <span style={{ fontSize: '13px', color: 'var(--accent-red-text)', fontWeight: '500' }}>Requested Amount</span>
              <span style={{ fontSize: '18px', color: 'var(--accent-red-text)', fontWeight: '800' }}>₹ 10,000</span>
            </div>
          </div>
        </div>

        {/* Row 2: Reason & Description + Supporting Actions */}
        <div style={{ display: 'flex', gap: '24px' }}>

          {/* Reason & Description Card */}
          <div style={{
            flex: 1, backgroundColor: '#f8fafc', borderRadius: '14px',
            padding: '20px', border: '1px solid var(--border-light)'
          }}>
            <h3 style={{
              fontSize: '11px', fontWeight: '600', color: 'var(--text-lighter)',
              textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '16px'
            }}>
              Reason & Description
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', marginBottom: '18px' }}>
              <InfoRow icon={<AlertCircle size={14} />} label="Refund Reason" value="Service not fulfilled" />
            </div>

            {/* Description */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '10px' }}>
                <FileText size={13} color="var(--text-lighter)" />
                <span style={{ fontSize: '11px', color: 'var(--text-lighter)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Detailed Description</span>
              </div>
              <div style={{
                padding: '16px',
                backgroundColor: 'white',
                borderRadius: '10px',
                border: '1px solid var(--border-light)',
                fontSize: '13px',
                color: 'var(--text-main)',
                lineHeight: '1.7'
              }}>
                The transporter failed to pick up the load on time. Waited 8 hours, then we had to arrange another vehicle. Requesting partial refund of the advance paid.
              </div>
            </div>
          </div>

          {/* Supporting Actions Card */}
          <div style={{
            flex: 1, backgroundColor: '#f8fafc', borderRadius: '14px',
            padding: '20px', border: '1px solid var(--border-light)'
          }}>
            <h3 style={{
              fontSize: '11px', fontWeight: '600', color: 'var(--text-lighter)',
              textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '16px'
            }}>
              Supporting Actions
            </h3>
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

const AttachmentCard = ({ name, size, onClick }) => (
  <div
    onClick={onClick}
    style={{
      display: 'flex', alignItems: 'center',
      padding: '12px 16px', border: '1px solid var(--border-medium)',
      borderRadius: '12px', backgroundColor: 'white',
      justifyContent: 'space-between', transition: 'all 0.2s', cursor: 'pointer'
    }}
    onMouseOver={(e) => { e.currentTarget.style.borderColor = 'var(--primary-blue)'; e.currentTarget.style.backgroundColor = 'var(--primary-light)'; }}
    onMouseOut={(e) => { e.currentTarget.style.borderColor = 'var(--border-medium)'; e.currentTarget.style.backgroundColor = 'white'; }}
  >
    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
      <div style={{
        padding: '8px', backgroundColor: '#EFF6FF', borderRadius: '8px',
        display: 'flex', alignItems: 'center', justifyContent: 'center'
      }}>
        <Paperclip size={15} color="var(--primary-blue)" />
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
        <span style={{ fontSize: '13px', color: 'var(--text-main)', fontWeight: '500' }}>{name}</span>
        <span style={{ fontSize: '11px', color: 'var(--text-lighter)' }}>{size}</span>
      </div>
    </div>
    <span style={{ color: 'var(--primary-blue)', fontSize: '12px', fontWeight: '600' }}>View</span>
  </div>
);

export default RefundTicketView;
