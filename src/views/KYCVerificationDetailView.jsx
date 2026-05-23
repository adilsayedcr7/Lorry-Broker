import React, { useState } from 'react';
import { ArrowLeft, ShieldCheck, CheckCircle2, XCircle, Clock, Save, FileText, Check, AlertTriangle, LogOut, History, Shield, Upload, Download, Search, Settings } from 'lucide-react';

const TABS = [
  'Entity Profile Summary',
  'Verification Status',
  'Uploaded Documents',
  'Resubmission History',
  'Audit Trail'
];

const mockEntity = {
  id: 'CMP-1025',
  type: 'Company',
  legalName: 'Rahul Logistics Pvt Ltd',
  mobile: '+91 9876543210',
  email: 'ops@rahullogistics.in',
  businessAddress: '123 Transport Hub, Mumbai, Maharashtra 400001',
  gstin: '22AAAAA0000A1Z5',
  pan: 'ABCDE1234F',
  cin: 'U12345MH2026PTC123456',
  tin: '1234567890',
  accountStatus: 'Pending',
  registeredDate: '20th Mar 2026',
  lastActive: '24th Mar 2026, 12:45 PM'
};

const KYCVerificationDetailView = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState(TABS[0]);
  const [showRejectModal, setShowRejectModal] = useState(false);

  // Status Colors Helper
  const getBadgeStyle = (status) => {
    switch (status) {
      case 'Verified': case 'Approved': case 'Success': case 'Active': case 'Match':
        return { bg: 'var(--semantic-success-bg)', color: 'var(--semantic-success-text)' };
      case 'Pending': case 'Pending Verification': case 'Not Attempted': case 'Offline Manual':
        return { bg: 'var(--semantic-warning-bg)', color: 'var(--semantic-warning-text)' };
      case 'Rejected': case 'Failed': case 'Mismatch': case 'Suspended': case 'Blocked':
        return { bg: 'var(--semantic-error-bg)', color: 'var(--semantic-error-text)' };
      default:
        return { bg: 'var(--border-light)', color: 'var(--text-muted)' };
    }
  };

  const renderBadge = (text) => {
    if (!text) return null;
    const { bg, color } = getBadgeStyle(text);
    return (
      <span style={{ padding: '4px 8px', borderRadius: '6px', fontSize: '11px', fontWeight: '700', backgroundColor: bg, color: color, display: 'inline-block' }}>
        {text}
      </span>
    );
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, height: '100%', position: 'relative' }}>
      
      {/* Detail Page Header */}
      <div style={{ backgroundColor: 'var(--card-bg)', borderBottom: '1px solid var(--border-medium)', padding: '24px 32px', display: 'flex', flexDirection: 'column', gap: '20px', flexShrink: 0, zIndex: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button onClick={onBack} style={{ background: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px', padding: '8px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ArrowLeft size={16} color="var(--text-main)" />
          </button>
          <div>
            <h1 style={{ fontSize: 'var(--heading-lg)', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 4px 0', display: 'flex', alignItems: 'center', gap: '12px' }}>
              {mockEntity.legalName}
              <span style={{ fontSize: '11px', padding: '2px 6px', backgroundColor: 'var(--primary-light)', color: 'var(--primary-blue)', borderRadius: '4px', textTransform: 'uppercase' }}>{mockEntity.type}</span>
              {renderBadge('Pending Review')}
            </h1>
            <p style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)', margin: 0 }}>
               Ticket ID: <strong style={{ color: 'var(--primary-blue)', cursor: 'pointer' }}>CON-26-104</strong> • Submitted: 24 Mar 2026, 10:15 AM
            </p>
          </div>
          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '16px' }}>
             <div style={{ textAlign: 'right' }}>
                <p style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', margin: '0 0 4px' }}>Days in Status</p>
                <span style={{ fontSize: '18px', fontWeight: '700', color: 'var(--semantic-error-text)' }}>4 Days</span>
             </div>
             <div style={{ height: '30px', width: '1px', backgroundColor: 'var(--border-medium)' }} />
             <div style={{ textAlign: 'right' }}>
                <p style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', margin: '0 0 4px' }}>Re-Submissions</p>
                <span style={{ fontSize: '18px', fontWeight: '700', color: 'var(--semantic-info-text)' }}>2</span>
             </div>
             <div style={{ height: '30px', width: '1px', backgroundColor: 'var(--border-medium)' }} />
             <div style={{ textAlign: 'right' }}>
                <p style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', margin: '0 0 4px' }}>Assigned Reviewer</p>
                <select style={{ color: 'var(--text-main)', padding: '6px 12px', border: '1px solid var(--border-medium)', borderRadius: '6px', fontSize: '12px', fontWeight: '600', color: 'var(--text-main)', background: 'var(--bg-color)', outline: 'none' }}>
                   <option>Admin - Priya</option>
                   <option>Unassigned</option>
                </select>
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
        
        {/* TAB 1: Entity Profile */}
        {activeTab === TABS[0] && (
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '24px', animation: 'fadeIn 0.3s ease-out' }}>
             <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: '12px', padding: '24px', border: '1px solid var(--border-medium)' }}>
                <h3 style={{ fontSize: '15px', fontWeight: '600', color: 'var(--text-main)', margin: '0 0 20px', paddingBottom: '12px', borderBottom: '1px solid var(--border-light)' }}>Core Information</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                   {[
                     { label: 'Legal Name', val: mockEntity.legalName },
                     { label: 'Entity Type', val: mockEntity.type },
                     { label: 'Mobile Number', val: mockEntity.mobile },
                     { label: 'Email Address', val: mockEntity.email },
                     { label: 'Business Address', val: mockEntity.businessAddress },
                   ].map(f => (
                     <div key={f.label}>
                       <span style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'block', marginBottom: '2px' }}>{f.label}</span>
                       <span style={{ fontSize: '14px', color: 'var(--text-main)', fontWeight: '500' }}>{f.val}</span>
                     </div>
                   ))}
                </div>
             </div>
             
             <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: '12px', padding: '24px', border: '1px solid var(--border-medium)' }}>
                <h3 style={{ fontSize: '15px', fontWeight: '600', color: 'var(--text-main)', margin: '0 0 20px', paddingBottom: '12px', borderBottom: '1px solid var(--border-light)' }}>Tax & Registration Identifiers</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                   {[
                     { label: 'GSTIN', val: mockEntity.gstin },
                     { label: 'PAN Number', val: mockEntity.pan },
                     { label: 'CIN', val: mockEntity.cin },
                     { label: 'TIN', val: mockEntity.tin },
                     { label: 'Account Status', badge: mockEntity.accountStatus },
                     { label: 'Registered Date', val: mockEntity.registeredDate },
                     { label: 'Last Active', val: mockEntity.lastActive },
                   ].map(f => (
                     <div key={f.label}>
                       <span style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'block', marginBottom: '2px' }}>{f.label}</span>
                       {f.badge ? renderBadge(f.badge) : <span style={{ fontSize: '14px', color: 'var(--text-main)', fontWeight: '500', fontFamily: f.label.includes('IN') || f.label.includes('PAN') ? 'monospace' : 'inherit' }}>{f.val}</span>}
                     </div>
                   ))}
                </div>
             </div>
          </div>
        )}

        {/* TAB 2: Verification Status */}
        {activeTab === TABS[1] && (
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 400px) 1fr', gap: '24px', animation: 'fadeIn 0.3s ease-out' }}>
            <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: '12px', padding: '24px', border: '1px solid var(--border-medium)' }}>
               <h3 style={{ fontSize: '15px', fontWeight: '600', color: 'var(--text-main)', margin: '0 0 16px' }}>Primary Verification Map</h3>
               <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                 {[
                   { label: 'Overall KYC Status', badge: 'Pending Review' },
                   { label: 'Verification Method Used', badge: 'Offline Manual' },
                   { label: 'DigiLocker Verification', badge: 'Not Attempted' },
                   { label: 'GST API Verification', badge: 'Verified' },
                   { label: 'PAN API Verification', badge: 'Failed' },
                 ].map(i => (
                   <div key={i.label} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px', backgroundColor: 'var(--bg-color)', borderRadius: '8px' }}>
                     <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{i.label}</span>
                     {renderBadge(i.badge)}
                   </div>
                 ))}
               </div>
            </div>
            {/* Extended Statuses normally for Drivers/Transporters go here. Left intentionally blank to simulate flexible UI grid */}
          </div>
        )}

        {/* TAB 3: Uploaded Documents */}
        {activeTab === TABS[2] && (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '24px', animation: 'fadeIn 0.3s ease-out' }}>
            {[
              { type: 'GST Certificate', issueDate: '12 Feb 2024', status: 'Verified', size: '2.4 MB', timestamp: '24 Mar 2026, 10:15 AM' },
              { type: 'PAN Document', issueDate: '01 Jan 2018', status: 'Pending Verification', size: '1.1 MB', timestamp: '24 Mar 2026, 10:15 AM' },
              { type: 'CIN Certificate', issueDate: '15 Aug 2020', status: 'Verified', size: '3.0 MB', timestamp: '24 Mar 2026, 10:15 AM' },
            ].map(doc => (
              <div key={doc.type} style={{ backgroundColor: 'var(--card-bg)', borderRadius: '12px', padding: '20px', border: '1px solid var(--border-medium)', display: 'flex', flexDirection: 'column' }}>
                 <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                   <div>
                     <h4 style={{ fontSize: '15px', fontWeight: '600', color: 'var(--text-main)', margin: '0 0 6px' }}>{doc.type}</h4>
                     <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: 0 }}>Uploaded: {doc.timestamp}</p>
                   </div>
                   {renderBadge(doc.status)}
                 </div>
                 
                 <div style={{ width: '100%', height: '140px', backgroundColor: 'var(--bg-color)', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden', border: '1px solid var(--border-light)', marginBottom: '16px' }}>
                    <FileText size={48} color="var(--border-medium)" />
                    <span style={{ position: 'absolute', bottom: '8px', right: '8px', fontSize: '10px', fontWeight: '600', backgroundColor: 'rgba(0,0,0,0.5)', color: 'white', padding: '2px 6px', borderRadius: '4px' }}>PDF • {doc.size}</span>
                 </div>
                 
                 <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
                    <button style={{ flex: 1, padding: '8px', borderRadius: '6px', backgroundColor: 'var(--primary-light)', border: 'none', color: 'var(--primary-blue)', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>View</button>
                    <button style={{ padding: '8px', borderRadius: '6px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', color: 'var(--text-main)', cursor: 'pointer' }}><Download size={16} /></button>
                 </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 4: Resubmission History */}
        {activeTab === TABS[3] && (
           <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: '12px', border: '1px solid var(--border-medium)', overflow: 'hidden' }}>
             <table style={{ width: '100%', borderCollapse: 'collapse' }}>
               <thead style={{ backgroundColor: 'var(--bg-color)', borderBottom: '1px solid var(--border-medium)' }}>
                 <tr>
                   <th style={{ padding: '16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Attempt</th>
                   <th style={{ padding: '16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Date & Time</th>
                   <th style={{ padding: '16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>What Changed</th>
                   <th style={{ padding: '16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Previous Rejection Reason</th>
                   <th style={{ padding: '16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Review Outcome</th>
                 </tr>
               </thead>
               <tbody>
                 {[
                   { attempt: 'Resubmission 2 of 2', date: '24 Mar 2026, 10:15 AM', changes: 'PAN Document re-uploaded', previousReason: 'PAN Document completely blurry', outcome: 'Pending' },
                   { attempt: 'Resubmission 1 of 2', date: '22 Mar 2026, 04:30 PM', changes: 'GST Certificate updated', previousReason: 'GSTIN number mismatch with doc', outcome: 'Rejected by System' }
                 ].map((r, i) => (
                   <tr key={i} style={{ borderBottom: '1px solid var(--border-light)' }}>
                     <td style={{ padding: '16px', fontSize: '13px', fontWeight: '600', color: 'var(--primary-blue)' }}>{r.attempt}</td>
                     <td style={{ padding: '16px', fontSize: '13px', color: 'var(--text-main)' }}>{r.date}</td>
                     <td style={{ padding: '16px', fontSize: '13px', color: 'var(--text-main)' }}>{r.changes}</td>
                     <td style={{ padding: '16px', fontSize: '13px', color: 'var(--text-muted)', maxWidth: '250px' }}>{r.previousReason}</td>
                     <td style={{ padding: '16px', fontSize: '13px' }}>{renderBadge(r.outcome.includes('Reject') ? 'Rejected' : r.outcome)}</td>
                   </tr>
                 ))}
               </tbody>
             </table>
           </div>
        )}

        {/* TAB 5: Audit Trail */}
        {activeTab === TABS[4] && (
           <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: '12px', border: '1px solid var(--border-medium)', overflow: 'hidden' }}>
             <table style={{ width: '100%', borderCollapse: 'collapse' }}>
               <thead style={{ backgroundColor: 'var(--bg-color)', borderBottom: '1px solid var(--border-medium)' }}>
                 <tr>
                   <th style={{ padding: '16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Timestamp</th>
                   <th style={{ padding: '16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Action Type</th>
                   <th style={{ padding: '16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Performed By</th>
                   <th style={{ padding: '16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Reason / Note</th>
                   <th style={{ padding: '16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>IP Address</th>
                 </tr>
               </thead>
               <tbody>
                 {[
                   { time: '24 Mar 2026, 12:45 PM', action: 'Assigned Reviewer', by: 'System Auto-Assign', note: 'Assigned to Manager Priya', ip: '10.0.0.1' },
                   { time: '24 Mar 2026, 10:15 AM', action: 'Re-submitted', by: 'Rahul Logistics', note: 'User updated PAN file', ip: '122.164.x.x' },
                   { time: '23 Mar 2026, 11:00 AM', action: 'Rejected', by: 'Admin - Sarah', note: 'PAN Document obscured by thumb', ip: '192.168.1.45' },
                 ].map((a, i) => (
                   <tr key={i} style={{ borderBottom: '1px solid var(--border-light)' }}>
                     <td style={{ padding: '16px', fontSize: '13px', color: 'var(--text-main)' }}>{a.time}</td>
                     <td style={{ padding: '16px' }}>{renderBadge(a.action)}</td>
                     <td style={{ padding: '16px', fontSize: '13px', fontWeight: '500', color: 'var(--text-main)' }}>{a.by}</td>
                     <td style={{ padding: '16px', fontSize: '13px', color: 'var(--text-muted)' }}>{a.note}</td>
                     <td style={{ padding: '16px', fontSize: '12px', color: 'var(--text-lighter)', fontFamily: 'monospace' }}>{a.ip}</td>
                   </tr>
                 ))}
               </tbody>
             </table>
           </div>
        )}

      </div>

      {/* Admin Action Footer (Sticky) */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: 'var(--card-bg)', borderTop: '1px solid var(--border-medium)', padding: '16px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxShadow: '0 -4px 12px rgba(0,0,0,0.05)', zIndex: 10 }}>
         
         <div style={{ display: 'flex', gap: '8px' }}>
            <button style={{ padding: '10px 16px', borderRadius: '8px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', color: 'var(--text-main)', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <ArrowLeft size={16}/> Previous Entity
            </button>
            <button style={{ padding: '10px 16px', borderRadius: '8px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', color: 'var(--text-main)', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
              Next Entity <ArrowLeft size={16} style={{ transform: 'rotate(180deg)' }}/>
            </button>
         </div>

         <div style={{ display: 'flex', gap: '12px' }}>
            <button style={{ padding: '10px 16px', borderRadius: '8px', backgroundColor: 'transparent', border: 'none', color: 'var(--text-muted)', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }} onMouseOver={e => e.currentTarget.style.color='var(--text-main)'} onMouseOut={e => e.currentTarget.style.color='var(--text-muted)'}>
              <LogOut size={16}/> Put On Hold
            </button>
            <button style={{ padding: '10px 16px', borderRadius: '8px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', color: 'var(--text-main)', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <FileText size={16}/> Request More Docs
            </button>
            <button style={{ padding: '10px 16px', borderRadius: '8px', backgroundColor: 'var(--semantic-error-bg)', border: 'none', color: 'var(--semantic-error-text)', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }} onClick={() => setShowRejectModal(true)}>
              <XCircle size={16}/> Reject KYC
            </button>
            <button style={{ padding: '10px 24px', borderRadius: '8px', backgroundColor: 'var(--primary-blue)', border: 'none', color: 'white', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', boxShadow: '0 4px 6px rgba(59, 130, 246, 0.2)' }}>
              <CheckCircle2 size={16}/> Approve KYC
            </button>
         </div>

      </div>

      {showRejectModal && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 9999, display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: 'rgba(17,24,39,0.4)' }}>
           <div style={{ width: '400px', backgroundColor: 'white', borderRadius: '16px', padding: '24px', boxShadow: '0 25px 50px -12px rgba(0,0,0,0.25)' }}>
              <h2 style={{ fontSize: '18px', fontWeight: 'bold', margin: '0 0 16px', color: 'var(--semantic-error-text)', display: 'flex', alignItems: 'center', gap: '8px' }}><AlertTriangle size={20}/> Reject KYC</h2>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: '0 0 20px' }}>Select specific documents to reject, forcing the entity to re-upload only the selected files.</p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '24px' }}>
                 <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-main)' }}>
                   <input type="checkbox"/> GST Certificate
                 </label>
                 <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-main)' }}>
                   <input type="checkbox"/> PAN Document
                 </label>
                 <label style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', color: 'var(--text-main)' }}>
                   <input type="checkbox"/> CIN Certificate
                 </label>
              </div>

              <textarea placeholder="Enter detailed rejection reason (visible to entity)..." style={{ width: '100%', height: '80px', padding: '12px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '13px', fontFamily: 'inherit', resize: 'none', marginBottom: '24px', outline: 'none' }}></textarea>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px' }}>
                 <button onClick={() => setShowRejectModal(false)} style={{ padding: '8px 16px', borderRadius: '6px', border: '1px solid var(--border-medium)', background: 'white', cursor: 'pointer', fontSize: '13px', fontWeight: '500' }}>Cancel</button>
                 <button onClick={() => setShowRejectModal(false)} style={{ padding: '8px 16px', borderRadius: '6px', border: 'none', background: 'var(--semantic-error-text)', color: 'white', cursor: 'pointer', fontSize: '13px', fontWeight: '600' }}>Confirm Rejection</button>
              </div>
           </div>
        </div>
      )}

    </div>
  );
};

export default KYCVerificationDetailView;
