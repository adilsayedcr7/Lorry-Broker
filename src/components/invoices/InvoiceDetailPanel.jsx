import React from 'react';
import { createPortal } from 'react-dom';
import { 
  X, Download, FileText, Printer, Mail, RefreshCcw, 
  XCircle, CheckCircle, ExternalLink, Link as LinkIcon, History,
  Info
} from 'lucide-react';

const InvoiceDetailPanel = ({ isOpen, onClose, invoice }) => {
  if (!invoice) return null;

  const panelContent = (
    <>
      {/* Overlay */}
      <div 
        style={{
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: 'rgba(15, 23, 42, 0.65)', backdropFilter: 'blur(12px)',
          opacity: isOpen ? 1 : 0, visibility: isOpen ? 'visible' : 'hidden',
          transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)', zIndex: 10000
        }}
        onClick={onClose}
      />

      {/* Panel */}
      <div style={{
        position: 'fixed', top: 0, right: 0, bottom: 0,
        width: '640px', backgroundColor: 'var(--card-bg)',
        boxShadow: 'var(--shadow-lg)', borderLeft: '1px solid var(--border-medium)',
        transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
        transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        zIndex: 10001, display: 'flex', flexDirection: 'column'
      }}>
        {/* Header */}
        <div style={{
          padding: '20px 24px', borderBottom: '1px solid var(--border-medium)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          backgroundColor: 'var(--bg-color)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{
              width: '40px', height: '40px', borderRadius: '10px',
              backgroundColor: 'var(--primary-light)', display: 'flex',
              alignItems: 'center', justifyContent: 'center', color: 'var(--primary-blue)'
            }}>
              <FileText size={22} />
            </div>
            <div>
              <h2 style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>
                {invoice.id}
              </h2>
              <span style={{ fontSize: '12px', color: 'var(--text-lighter)', fontWeight: '600' }}>
                {invoice.type.toUpperCase()} · {invoice.date}
              </span>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <div style={{
              padding: '6px 12px', borderRadius: '20px', fontSize: '12px', fontWeight: '700',
              backgroundColor: invoice.status === 'Paid' ? 'var(--semantic-success-bg)' : 'var(--semantic-warning-bg)',
              color: invoice.status === 'Paid' ? 'var(--semantic-success-text)' : 'var(--semantic-warning-text)'
            }}>
              {invoice.status}
            </div>
            <button 
              onClick={onClose}
              style={{
                padding: '8px', borderRadius: '50%', border: 'none',
                backgroundColor: 'transparent', color: 'var(--text-lighter)',
                cursor: 'pointer', display: 'flex'
              }}
              onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--border-light)'}
              onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
            >
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '28px' }}>
          {/* Bill To Secton */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', marginBottom: '40px' }}>
            <div>
              <h4 style={sectionHeaderStyle}>Bill To</h4>
              <div style={{ marginTop: '12px' }}>
                <div style={{ fontWeight: '700', fontSize: '15px', color: 'var(--text-main)' }}>{invoice.party}</div>
                <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px', lineHeight: '1.6' }}>
                  A-402, Skyline Apartments,<br />
                  NH-66, Ernakulam, Kerala 682024<br />
                  GSTIN: <span style={{ fontWeight: '600', color: 'var(--text-main)' }}>32AAACY1234F1Z1</span>
                </div>
              </div>
            </div>
            <div>
              <h4 style={sectionHeaderStyle}>Billed From</h4>
              <div style={{ marginTop: '12px' }}>
                <div style={{ fontWeight: '700', fontSize: '15px', color: 'var(--text-main)' }}>Ziptruck Logistics (P) Ltd.</div>
                <div style={{ fontSize: '13px', color: 'var(--text-muted)', marginTop: '4px', lineHeight: '1.6' }}>
                  IV/23, Infopark Phase II,<br />
                  Kakkanad, Kerala 682030<br />
                  GSTIN: <span style={{ fontWeight: '600', color: 'var(--text-main)' }}>32BBBDX9876G2Y2</span>
                </div>
              </div>
            </div>
          </div>

          {/* Line Items Table */}
          <div style={{ marginBottom: '32px' }}>
            <h4 style={sectionHeaderStyle}>Invoice Particulars</h4>
            <div style={{ 
              marginTop: '12px', border: '1px solid var(--border-medium)', 
              borderRadius: '12px', overflow: 'hidden' 
            }}>
              <div style={{ 
                display: 'grid', gridTemplateColumns: '3fr 1fr 1.2fr 1.5fr', 
                padding: '12px 16px', backgroundColor: 'var(--bg-color)',
                borderBottom: '1px solid var(--border-medium)'
              }}>
                {['Description', 'Qty', 'Rate', 'Total'].map(h => (
                  <span key={h} style={{ fontSize: '11px', fontWeight: '700', color: 'var(--text-lighter)', textTransform: 'uppercase' }}>{h}</span>
                ))}
              </div>
              <div style={{ padding: '16px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'grid', gridTemplateColumns: '3fr 1fr 1.2fr 1.5fr', alignItems: 'flex-start' }}>
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>{invoice.serviceDescription || 'Trip Service Charges'}</span>
                    <span style={{ fontSize: '11px', color: 'var(--text-lighter)' }}>SAC: 996511 · TRP-500004 · Kochi to Palakkad</span>
                  </div>
                  <span style={{ fontSize: '13px', color: 'var(--text-main)' }}>1.0</span>
                  <span style={{ fontSize: '13px', color: 'var(--text-main)' }}>{invoice.displayAmount}</span>
                  <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-main)', textAlign: 'right' }}>{invoice.displayAmount}</span>
                </div>
              </div>
              
              {/* Summary Logic */}
              <div style={{ 
                borderTop: '1.5px solid var(--border-medium)', 
                backgroundColor: 'var(--bg-color)', padding: '16px',
                display: 'flex', flexDirection: 'column', gap: '8px'
              }}>
                <div style={summaryRowStyle}>
                  <span>Taxable Subtotal</span>
                  <span>{invoice.displayAmount}</span>
                </div>
                <div style={summaryRowStyle}>
                  <span>SGST (9%)</span>
                  <span>₹2,000.00</span>
                </div>
                <div style={summaryRowStyle}>
                  <span>CGST (9%)</span>
                  <span>₹2,000.00</span>
                </div>
                <div style={{ ...summaryRowStyle, marginTop: '8px', paddingTop: '12px', borderTop: '1px dashed var(--border-medium)' }}>
                  <span style={{ fontWeight: '800', color: 'var(--text-main)', fontSize: '16px' }}>Invoice Grand Total</span>
                  <span style={{ fontWeight: '800', color: 'var(--primary-blue)', fontSize: '18px' }}>₹84,000.00</span>
                </div>
              </div>
            </div>
          </div>

          {/* Meta Info */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px' }}>
            <div style={metaCardStyle}>
              <div style={metaHeaderStyle}><LinkIcon size={14} /> Linked Trip Record</div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '10px' }}>
                <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>{invoice.trip_id || 'TRP-500004'}</span>
                <button style={linkBtnStyle}>View Trip <ExternalLink size={12} /></button>
              </div>
            </div>
            <div style={metaCardStyle}>
              <div style={metaHeaderStyle}><History size={14} /> Audit Trail</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginTop: '10px' }}>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                  <CheckCircle size={10} style={{ color: 'var(--semantic-success-text)', marginRight: '4px' }} />
                  Generated by System Engine · 21 Apr, 10:15 AM
                </div>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                  <Info size={10} style={{ color: 'var(--primary-blue)', marginRight: '4px' }} />
                  PDF viewed by ZipAdmin · 22 Apr, 08:30 AM
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Footer */}
        <div style={{
          padding: '20px 28px', borderTop: '1px solid var(--border-medium)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          backgroundColor: 'var(--bg-color)', gap: '12px'
        }}>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button title="Print" style={actionBtnCircleStyle}><Printer size={18} /></button>
            <button title="Email" style={actionBtnCircleStyle}><Mail size={18} /></button>
          </div>
          <div style={{ display: 'flex', gap: '12px', flex: 1, justifyContent: 'flex-end' }}>
             <button style={{
              padding: '10px 20px', borderRadius: '10px', border: '1px solid var(--border-medium)',
              backgroundColor: 'var(--card-bg)', color: 'var(--text-main)',
              fontWeight: '700', fontSize: '14px', cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: '8px'
            }}>
              <RefreshCcw size={16} /> Regenerate
            </button>
            <button style={{
              padding: '10px 20px', borderRadius: '10px', border: 'none',
              backgroundColor: 'var(--primary-blue)', color: 'white',
              fontWeight: '700', fontSize: '15px', cursor: 'pointer',
              display: 'flex', alignItems: 'center', gap: '8px',
              boxShadow: '0 4px 12px rgba(37,99,235,0.25)'
            }}>
              <Download size={18} /> Download PDF
            </button>
          </div>
        </div>
      </div>
    </>
  );

  return createPortal(panelContent, document.body);
};

const sectionHeaderStyle = {
  fontSize: '12px', fontWeight: '800', color: 'var(--text-lighter)', textTransform: 'uppercase', letterSpacing: '0.05em', margin: 0
};

const summaryRowStyle = {
  display: 'flex', justifyContent: 'space-between', fontSize: '13px', color: 'var(--text-muted)', fontWeight: '500'
};

const metaCardStyle = {
  padding: '16px', borderRadius: '12px', border: '1px solid var(--border-light)', backgroundColor: 'var(--bg-color)'
};

const metaHeaderStyle = {
  display: 'flex', alignItems: 'center', gap: '6px', fontSize: '11px', fontWeight: '700', color: 'var(--text-lighter)', textTransform: 'uppercase'
};

const linkBtnStyle = {
  padding: '4px 10px', borderRadius: '6px', border: '1px solid var(--border-medium)',
  backgroundColor: 'var(--card-bg)', cursor: 'pointer', fontSize: '11px',
  fontWeight: '600', color: 'var(--primary-blue)', display: 'flex', alignItems: 'center', gap: '4px'
};

const actionBtnCircleStyle = {
  padding: '10px', borderRadius: '12px', border: '1px solid var(--border-medium)',
  backgroundColor: 'var(--card-bg)', cursor: 'pointer', color: 'var(--text-muted)',
  display: 'flex', alignItems: 'center', justifyContent: 'center',
  transition: 'all 0.2s'
};

export default InvoiceDetailPanel;
