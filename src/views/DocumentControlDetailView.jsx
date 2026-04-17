import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, XCircle, AlertCircle, ShieldAlert, Edit3, Download, UploadCloud, FileText, Image as ImageIcon, FileCheck, Save, Search, Settings } from 'lucide-react';

const TABS = [
  'Entity Documents',
  'Vehicle Documents',
  'Override History'
];

const mockEntity = {
  id: 'DOC-1025',
  type: 'Transporter',
  legalName: 'Alpha Logistics Pvt Ltd',
  docHealth: 'Attention Required', // Overall Document Health
  expiredCount: 1,
  expiringSoonCount: 2,
  tripRestrictionActive: true,
  manualOverrideActive: false
};

const renderBadge = (status) => {
  let bg = 'var(--bg-color)', color = 'var(--text-muted)';
  if (status === 'Valid' || status === 'Verified') { bg = 'var(--semantic-success-bg)'; color = 'var(--semantic-success-text)'; }
  if (status === 'Expiring < 7 Days' || status === 'Expiring < 30 Days' || status === 'Attention Required') { bg = 'var(--semantic-warning-bg)'; color = 'var(--semantic-warning-text)'; }
  if (status === 'Expired' || status === 'Rejected') { bg = 'var(--semantic-error-bg)'; color = 'var(--semantic-error-text)'; }
  if (status === 'Manual Override') { bg = '#F3E8FF'; color = '#7E22CE'; }

  return (
    <span style={{ padding: '4px 8px', borderRadius: '6px', fontSize: '11px', fontWeight: '700', backgroundColor: bg, color: color, display: 'inline-block', flexShrink: 0 }}>
      {status}
    </span>
  );
};

const DocumentCard = ({ doc }) => {
  return (
    <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: '12px', padding: '20px', border: '1px solid var(--border-medium)', display: 'flex', flexDirection: 'column' }}>
       <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
         <div>
           <h4 style={{ fontSize: '15px', fontWeight: '600', color: 'var(--text-main)', margin: '0 0 4px' }}>{doc.docType}</h4>
           <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <span style={{ fontSize: '13px', color: 'var(--text-main)', fontFamily: 'monospace' }}>{doc.docNumber}</span>
              {doc.isOverride && <span style={{ fontSize: '10px', backgroundColor: '#F3E8FF', color: '#7E22CE', padding: '2px 6px', borderRadius: '4px', fontWeight: 'bold' }}>OVERRIDE ACTIVE</span>}
           </div>
         </div>
         {renderBadge(doc.status)}
       </div>

       {/* Dates & Validity */}
       <div style={{ display: 'flex', gap: '16px', marginBottom: '16px', backgroundColor: 'var(--bg-color)', padding: '12px', borderRadius: '8px' }}>
          <div style={{ flex: 1 }}>
             <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase', marginBottom: '2px' }}>Expiry Date</span>
             <span style={{ fontSize: '13px', fontWeight: '600', color: doc.daysRemaining < 0 ? 'var(--semantic-error-text)' : 'var(--text-main)' }}>{doc.expiryDate}</span>
             <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block' }}>({Math.abs(doc.daysRemaining)} Days {doc.daysRemaining < 0 ? 'Overdue' : 'Left'})</span>
          </div>
          <div style={{ flex: 1 }}>
             <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block', textTransform: 'uppercase', marginBottom: '2px' }}>Issue Date</span>
             <span style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-main)' }}>{doc.issueDate}</span>
          </div>
       </div>

       {/* Thumbnail Area */}
       <div style={{ width: '100%', height: '140px', backgroundColor: 'var(--bg-color)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', border: '1px solid var(--border-light)', marginBottom: '16px', cursor: 'pointer' }}>
          {doc.format === 'PDF' ? <FileText size={48} color="var(--border-medium)" /> : <ImageIcon size={48} color="var(--border-medium)" />}
          <span style={{ position: 'absolute', bottom: '8px', right: '8px', fontSize: '10px', fontWeight: '600', backgroundColor: 'rgba(0,0,0,0.5)', color: 'white', padding: '2px 6px', borderRadius: '4px' }}>{doc.format} • {doc.size}</span>
          <div style={{ position: 'absolute', top: '8px', left: '8px', display: 'flex', gap: '6px' }}>
             {renderBadge(doc.verificationStatus)}
          </div>
       </div>

       {/* Meta details */}
       <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '16px', fontSize: '11px', color: 'var(--text-lighter)' }}>
          <span>Uploaded {doc.uploadDate}</span>
          <span>By {doc.uploadedBy}</span>
       </div>
       
       {/* Actions */}
       <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
          <button style={{ flex: 1, padding: '8px', borderRadius: '6px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', color: 'var(--text-main)', fontSize: '12px', fontWeight: '600', cursor: 'pointer' }}>View / Download</button>
          <button style={{ flex: 1, padding: '8px', borderRadius: '6px', backgroundColor: 'var(--card-bg)', border: '1px solid var(--primary-blue)', color: 'var(--primary-blue)', fontSize: '12px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '4px' }}>
             <UploadCloud size={14}/> Replace
          </button>
       </div>
    </div>
  );
};

const DocumentControlDetailView = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState(TABS[0]);

  const mockDocs = [
    { docType: 'GST Certificate', docNumber: '22AAAAA0000A1Z5', expiryDate: '10 Mar 2026', daysRemaining: -14, status: 'Expired', issueDate: '12 Jan 2021', format: 'PDF', size: '2.4 MB', uploadDate: '01 Feb 2024', uploadedBy: 'Entity', verificationStatus: 'Verified', isOverride: false },
    { docType: 'PAN Document', docNumber: 'ABCDE1234F', expiryDate: 'Never', daysRemaining: 9999, status: 'Valid', issueDate: '05 May 2018', format: 'JPG', size: '1.1 MB', uploadDate: '01 Feb 2024', uploadedBy: 'Entity', verificationStatus: 'Verified', isOverride: false },
    { docType: 'CIN Certificate', docNumber: 'U12345MH2026PTC', expiryDate: '28 Mar 2026', daysRemaining: 4, status: 'Expiring < 7 Days', issueDate: '15 Aug 2020', format: 'PDF', size: '3.0 MB', uploadDate: '01 Feb 2024', uploadedBy: 'Entity', verificationStatus: 'Verified', isOverride: false },
  ];

  const mockVehicleDocs = [
    { docType: 'RC Book (Vehicle MH0211)', docNumber: 'MH02EQ1122', expiryDate: '15 Aug 2026', daysRemaining: 144, status: 'Valid', issueDate: '12 Jan 2021', format: 'JPG', size: '1.4 MB', uploadDate: '10 Mar 2025', uploadedBy: 'Transporter', verificationStatus: 'Verified', isOverride: false },
    { docType: 'Fitness Certificate', docNumber: 'FIT-2025-9988', expiryDate: '20 Mar 2026', daysRemaining: -4, status: 'Manual Override', issueDate: '20 Mar 2024', format: 'PDF', size: '800 KB', uploadDate: '20 Mar 2024', uploadedBy: 'Transporter', verificationStatus: 'Verified', isOverride: true, overrideExpiry: '01 Apr 2026' },
    { docType: 'Insurance Policy', docNumber: 'POL-ICICI-5544', expiryDate: '15 Apr 2026', daysRemaining: 22, status: 'Expiring < 30 Days', issueDate: '16 Apr 2025', format: 'PDF', size: '2.0 MB', uploadDate: '16 Apr 2025', uploadedBy: 'Manager', verificationStatus: 'Verified', isOverride: false },
  ];

  // Expiry Chart Visualizer
  const renderExpirySummary = () => {
    return (
      <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: '12px', padding: '24px', border: '1px solid var(--border-medium)', marginBottom: '24px' }}>
         <h3 style={{ fontSize: '15px', fontWeight: '600', color: 'var(--text-main)', margin: '0 0 16px' }}>Fleet Document Expiry Timeline</h3>
         
         <div style={{ display: 'flex', height: '24px', borderRadius: '12px', overflow: 'hidden', width: '100%', marginBottom: '12px' }}>
            <div style={{ width: '10%', backgroundColor: 'var(--semantic-error-bg)', borderRight: '2px solid white' }} title="10% Expired"></div>
            <div style={{ width: '20%', backgroundColor: 'var(--semantic-warning-bg)', borderRight: '2px solid white' }} title="20% Expiring < 7 Days"></div>
            <div style={{ width: '15%', backgroundColor: 'var(--semantic-info-bg)', borderRight: '2px solid white' }} title="15% Expiring < 30 Days"></div>
            <div style={{ width: '55%', backgroundColor: 'var(--semantic-success-bg)' }} title="55% Valid"></div>
         </div>
         
         <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--text-muted)' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><div style={{width:'8px',height:'8px',borderRadius:'50%',backgroundColor:'var(--semantic-error-text)'}}/> 1 Expired</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><div style={{width:'8px',height:'8px',borderRadius:'50%',backgroundColor:'var(--semantic-warning-text)'}}/> 2 Expiring Soon</span>
            <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}><div style={{width:'8px',height:'8px',borderRadius:'50%',backgroundColor:'var(--semantic-success-text)'}}/> All Others Valid</span>
         </div>
      </div>
    );
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, height: '100%', position: 'relative' }}>
      
      {/* Detail Page Header */}
      <div style={{ backgroundColor: 'var(--card-bg)', borderBottom: '1px solid var(--border-medium)', padding: '24px 32px', display: 'flex', flexDirection: 'column', gap: '20px', flexShrink: 0, zIndex: 10 }}>
        
        {/* Active Restriction Banner */}
        {mockEntity.tripRestrictionActive && (
           <div style={{ padding: '12px 16px', backgroundColor: 'var(--semantic-error-bg)', borderRadius: '8px', border: '1px solid var(--semantic-error-border)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ShieldAlert size={16} color="var(--semantic-error-text)" />
              <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--semantic-error-text)' }}>Trip Restriction Active: Entity is blocked from taking new loads due to expired critical documents.</span>
           </div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button onClick={onBack} style={{ background: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px', padding: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ArrowLeft size={16} color="var(--text-main)" />
          </button>
          
          <div style={{ flex: 1 }}>
            <h1 style={{ fontSize: 'var(--heading-lg)', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 4px 0', display: 'flex', alignItems: 'center', gap: '12px' }}>
              {mockEntity.legalName}
              <span style={{ fontSize: '11px', padding: '2px 6px', backgroundColor: 'var(--primary-light)', color: 'var(--primary-blue)', borderRadius: '4px', textTransform: 'uppercase' }}>{mockEntity.type}</span>
              {renderBadge(mockEntity.docHealth)}
            </h1>
            <p style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)', margin: 0 }}>
               Entity ID: <strong style={{ color: 'var(--primary-blue)' }}>{mockEntity.id}</strong>
            </p>
          </div>
          
          <div style={{ display: 'flex', gap: '16px' }}>
             <div style={{ textAlign: 'right', padding: '12px', backgroundColor: 'var(--semantic-error-bg)', borderRadius: '8px', border: '1px solid var(--semantic-error-border)' }}>
                <p style={{ fontSize: '11px', color: 'var(--semantic-error-text)', textTransform: 'uppercase', margin: '0 0 4px', fontWeight: '600' }}>Expired Docs</p>
                <span style={{ fontSize: '18px', fontWeight: '700', color: 'var(--semantic-error-text)' }}>{mockEntity.expiredCount}</span>
             </div>
             <div style={{ textAlign: 'right', padding: '12px', backgroundColor: 'var(--semantic-warning-bg)', borderRadius: '8px', border: '1px solid var(--semantic-warning-border)' }}>
                <p style={{ fontSize: '11px', color: 'var(--semantic-warning-text)', textTransform: 'uppercase', margin: '0 0 4px', fontWeight: '600' }}>Expiring Soon</p>
                <span style={{ fontSize: '18px', fontWeight: '700', color: 'var(--semantic-warning-text)' }}>{mockEntity.expiringSoonCount}</span>
             </div>
          </div>
        </div>

        {/* Header Tabs */}
        <div style={{ display: 'flex', gap: '16px', overflowX: 'auto' }}>
          {TABS.map(tab => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab} onClick={() => setActiveTab(tab)}
                style={{
                  padding: '10px 16px', border: 'none', background: isActive ? 'var(--primary-blue)' : 'transparent',
                  color: isActive ? '#fff' : 'var(--text-muted)', borderRadius: '8px', cursor: 'pointer',
                  fontSize: '13px', fontWeight: isActive ? '600' : '500', transition: 'all 0.2s', whiteSpace: 'nowrap'
                }}
              >
                {tab}
              </button>
            )
          })}
        </div>
      </div>

      {/* Main Content Area */}
      <div style={{ flex: 1, overflow: 'auto', padding: '24px 32px', paddingBottom: '100px' }}>
        
        {/* TAB 1: Entity Documents */}
        {activeTab === TABS[0] && (
          <div style={{ animation: 'fadeIn 0.3s ease-out' }}>
            {renderExpirySummary()}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
               {mockDocs.map((doc, idx) => <DocumentCard key={idx} doc={doc} />)}
            </div>
          </div>
        )}

        {/* TAB 2: Vehicle Documents */}
        {activeTab === TABS[1] && (
          <div style={{ animation: 'fadeIn 0.3s ease-out' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '24px' }}>
               {mockVehicleDocs.map((doc, idx) => <DocumentCard key={idx} doc={doc} />)}
            </div>
          </div>
        )}

        {/* TAB 3: Override History */}
        {activeTab === TABS[2] && (
          <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: '12px', border: '1px solid var(--border-medium)', overflow: 'hidden', animation: 'fadeIn 0.3s ease-out' }}>
             <table style={{ width: '100%', borderCollapse: 'collapse' }}>
               <thead style={{ backgroundColor: 'var(--bg-color)', borderBottom: '1px solid var(--border-medium)' }}>
                 <tr>
                   <th style={{ padding: '16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Override ID</th>
                   <th style={{ padding: '16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Document Target</th>
                   <th style={{ padding: '16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Reason</th>
                   <th style={{ padding: '16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Applied By / Date</th>
                   <th style={{ padding: '16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Allowed Until</th>
                   <th style={{ padding: '16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Status</th>
                 </tr>
               </thead>
               <tbody>
                 {[
                   { id: 'OVR-9001', target: 'Fitness Certificate (FIT-2025-9988)', reason: 'Transporter provided RTO appointment slip for actual renewal on March 29th', by: 'Admin Priya', date: '19 Mar 2026', until: '01 Apr 2026', status: 'Active' },
                   { id: 'OVR-8822', target: 'Insurance Policy (POL-112)', reason: 'Awaiting cover note from broker.', by: 'Super Admin', date: '01 Jan 2026', until: '15 Jan 2026', status: 'Revoked (Uploaded)' },
                 ].map((r, i) => (
                   <tr key={i} style={{ borderBottom: '1px solid var(--border-light)' }}>
                     <td style={{ padding: '16px', fontSize: '13px', fontWeight: '600', color: 'var(--primary-blue)' }}>{r.id}</td>
                     <td style={{ padding: '16px', fontSize: '13px', color: 'var(--text-main)', fontWeight: '500' }}>{r.target}</td>
                     <td style={{ padding: '16px', fontSize: '12px', color: 'var(--text-muted)', maxWidth: '280px' }}>{r.reason}</td>
                     <td style={{ padding: '16px' }}>
                        <span style={{ fontSize: '13px', color: 'var(--text-main)', display: 'block' }}>{r.by}</span>
                        <span style={{ fontSize: '11px', color: 'var(--text-lighter)' }}>{r.date}</span>
                     </td>
                     <td style={{ padding: '16px', fontSize: '13px', color: 'var(--text-main)' }}>{r.until}</td>
                     <td style={{ padding: '16px' }}>{renderBadge(r.status === 'Active' ? 'Manual Override' : 'Valid')}</td>
                   </tr>
                 ))}
               </tbody>
             </table>
          </div>
        )}

      </div>

      {/* Admin Action Footer (Sticky) */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: 'var(--card-bg)', borderTop: '1px solid var(--border-medium)', padding: '16px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxShadow: '0 -4px 12px rgba(0,0,0,0.05)', zIndex: 10 }}>
         
         <div style={{ display: 'flex', gap: '12px' }}>
            <button style={{ padding: '10px 16px', borderRadius: '8px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', color: 'var(--text-main)', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Download size={16}/> Download All Docs (ZIP)
            </button>
            <button style={{ padding: '10px 16px', borderRadius: '8px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', color: 'var(--text-main)', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <FileCheck size={16}/> Export Exception Report
            </button>
         </div>

         <div style={{ display: 'flex', gap: '12px' }}>
            <button style={{ padding: '10px 16px', borderRadius: '8px', backgroundColor: 'transparent', border: 'none', color: 'var(--text-muted)', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }} onMouseOver={e => e.currentTarget.style.color='var(--text-main)'} onMouseOut={e => e.currentTarget.style.color='var(--text-muted)'}>
              <Edit3 size={16}/> Add Note
            </button>
            <button style={{ padding: '10px 16px', borderRadius: '8px', backgroundColor: '#F3E8FF', border: '1px solid #7E22CE', color: '#7E22CE', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
              Apply Manual Override
            </button>
            <button style={{ padding: '10px 16px', borderRadius: '8px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', color: 'var(--text-main)', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
              Send Renewal Reminder
            </button>
            <button style={{ padding: '10px 24px', borderRadius: '8px', backgroundColor: mockEntity.tripRestrictionActive ? 'var(--card-bg)' : 'var(--semantic-error-text)', border: mockEntity.tripRestrictionActive ? '1px solid var(--semantic-error-text)' : 'none', color: mockEntity.tripRestrictionActive ? 'var(--semantic-error-text)' : 'white', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <ShieldAlert size={16}/> {mockEntity.tripRestrictionActive ? 'Remove Trip Restriction' : 'Restrict from Trips'}
            </button>
         </div>
      </div>

    </div>
  );
};

export default DocumentControlDetailView;
