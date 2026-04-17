import React, { useState } from 'react';
import { ArrowLeft, CheckCircle2, XCircle, Clock, AlertTriangle, ShieldAlert, Edit, Repeat, Mail, FileText, Download, ShieldCheck } from 'lucide-react';

const TABS = [
  'Bank Account Details',
  'Verification Status & History',
  'Linked Transactions'
];

const mockEntity = {
  id: 'BNK-1092',
  type: 'Transporter',
  legalName: 'Vijay Nair Logistics',
  overallStatus: 'Mismatch Cases',
  isBlocked: true,
  nameMismatch: true,
  lastAttempt: '24 Mar 2026, 11:30 AM',
  retryCount: 'Max 5 of 5 attempts used (Blocked)',
  
  // Tab 1 details
  enteredName: 'Vijay Nair Logistics',
  bankNameAPI: 'Vijay Kumar Nair',
  nameMatchStatus: 'Mismatch',
  accNumber: 'XXXX XXXX 3344',
  ifsc: 'SBIN0005678',
  bankName: 'State Bank of India',
  branchName: 'Andheri West',
  accountType: 'Current',
  upiId: 'vijaynair@sbi',
  pennyDropAmount: '₹1.00',
  submittedDate: '20 Mar 2026',
};

const BankVerificationDetailView = ({ onBack }) => {
  const [activeTab, setActiveTab] = useState(TABS[0]);
  const [showOverrideModal, setShowOverrideModal] = useState(false);

  const renderBadge = (text, type = 'neutral') => {
    let bg = 'var(--bg-color)', color = 'var(--text-muted)';
    if (type === 'success' || text === 'Verified' || text === 'Match' || text === 'Success') { bg = 'var(--semantic-success-bg)'; color = 'var(--semantic-success-text)'; }
    if (type === 'warning' || text === 'Pending' || text === 'Mismatch Cases' || text === 'Mismatch') { bg = 'var(--semantic-warning-bg)'; color = 'var(--semantic-warning-text)'; }
    if (type === 'error' || text === 'Failed' || text === 'Verification Blocked' || text === 'Timeout') { bg = 'var(--semantic-error-bg)'; color = 'var(--semantic-error-text)'; }
    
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
        
        {/* Banner area */}
        {mockEntity.isBlocked && (
           <div style={{ padding: '12px 16px', backgroundColor: 'var(--semantic-error-bg)', borderRadius: '8px', border: '1px solid var(--semantic-error-border)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <ShieldAlert size={16} color="var(--semantic-error-text)" />
              <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--semantic-error-text)' }}>Verification Blocked: Maximum retry limit (5) exceeded. Manual intervention required.</span>
           </div>
        )}
        {mockEntity.nameMismatch && (
           <div style={{ padding: '12px 16px', backgroundColor: 'var(--semantic-warning-bg)', borderRadius: '8px', border: '1px solid var(--semantic-warning-border)', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <AlertTriangle size={16} color="var(--semantic-warning-text)" />
              <div style={{ display: 'flex', gap: '16px', fontSize: '13px', color: 'var(--text-main)', width: '100%' }}>
                 <strong style={{ color: 'var(--semantic-warning-text)' }}>Name Mismatch Warning</strong>
                 <div style={{ height: '16px', width: '1px', backgroundColor: 'var(--border-medium)' }} />
                 <span style={{ color: 'var(--text-muted)' }}>Entity Entered: <strong style={{ color: 'var(--text-main)'}}>{mockEntity.enteredName}</strong></span>
                 <span>vs</span>
                 <span style={{ color: 'var(--text-muted)' }}>Bank API Returned: <strong style={{ color: 'var(--semantic-error-text)'}}>{mockEntity.bankNameAPI}</strong></span>
              </div>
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
              {renderBadge(mockEntity.overallStatus)}
            </h1>
            <p style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)', margin: 0 }}>
               Verification ID: <strong style={{ color: 'var(--primary-blue)' }}>{mockEntity.id}</strong> • Last Attempt: {mockEntity.lastAttempt}
            </p>
          </div>
          <div style={{ textAlign: 'right', padding: '12px', backgroundColor: 'var(--bg-color)', borderRadius: '8px', border: '1px solid var(--border-medium)' }}>
             <p style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', margin: '0 0 4px' }}>Retry Count</p>
             <span style={{ fontSize: '14px', fontWeight: '700', color: 'var(--semantic-error-text)' }}>{mockEntity.retryCount}</span>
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
        
        {/* TAB 1: Bank Account Details */}
        {activeTab === TABS[0] && (
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(400px, 1fr) minmax(400px, 1fr)', gap: '24px', animation: 'fadeIn 0.3s ease-out' }}>
             <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: '12px', padding: '24px', border: '1px solid var(--border-medium)' }}>
                <h3 style={{ fontSize: '15px', fontWeight: '600', color: 'var(--text-main)', margin: '0 0 20px', paddingBottom: '12px', borderBottom: '1px solid var(--border-light)' }}>Account Identifiers</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                   {[
                     { label: 'Bank Account Number', val: mockEntity.accNumber },
                     { label: 'IFSC Code', val: mockEntity.ifsc },
                     { label: 'Bank Name', val: mockEntity.bankName },
                     { label: 'Branch Name', val: mockEntity.branchName },
                     { label: 'Account Type', val: mockEntity.accountType },
                     { label: 'UPI ID', val: mockEntity.upiId },
                   ].map(f => (
                     <div key={f.label}>
                       <span style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'block', marginBottom: '2px' }}>{f.label}</span>
                       <span style={{ fontSize: '14px', color: 'var(--text-main)', fontWeight: '500', fontFamily: f.label.includes('IFSC') ? 'monospace' : 'inherit' }}>{f.val}</span>
                     </div>
                   ))}
                </div>
             </div>
             
             <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: '12px', padding: '24px', border: '1px solid var(--border-medium)' }}>
                <h3 style={{ fontSize: '15px', fontWeight: '600', color: 'var(--text-main)', margin: '0 0 20px', paddingBottom: '12px', borderBottom: '1px solid var(--border-light)' }}>Penny Drop & Matching</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                   {[
                     { label: 'Account Holder (Entity Entered)', val: mockEntity.enteredName },
                     { label: 'Account Holder (Bank Returned)', val: mockEntity.bankNameAPI, highlight: true },
                     { label: 'Name Match Status', badge: mockEntity.nameMatchStatus },
                     { label: 'Penny Drop Amount', val: mockEntity.pennyDropAmount },
                     { label: 'Details Submitted Date', val: mockEntity.submittedDate },
                   ].map(f => (
                     <div key={f.label}>
                       <span style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'block', marginBottom: '4px' }}>{f.label}</span>
                       {f.badge ? renderBadge(f.badge) : <span style={{ fontSize: '14px', color: f.highlight ? 'var(--semantic-error-text)' : 'var(--text-main)', fontWeight: f.highlight ? '700' : '500' }}>{f.val}</span>}
                     </div>
                   ))}
                </div>
             </div>
          </div>
        )}

        {/* TAB 2: Verification Status & History */}
        {activeTab === TABS[1] && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', animation: 'fadeIn 0.3s ease-out' }}>
            <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: '12px', padding: '24px', border: '1px solid var(--border-medium)', display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
               {[
                 { label: 'Current Penny Drop Status', badge: 'Mismatch' },
                 { label: 'Technical Failure Code', val: 'ERR_NAME_MISMATCH_B50' },
                 { label: 'Attempts Remaining', val: '0 (Threshold Reached)' },
                 { label: 'Manual Override Applied', val: 'No' },
               ].map((i, idx) => (
                 <div key={idx} style={{ padding: '12px', backgroundColor: 'var(--bg-color)', borderRadius: '8px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                   <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{i.label}</span>
                   {i.badge ? renderBadge(i.badge) : <span style={{ fontSize: '13px', color: 'var(--text-main)', fontWeight: '600' }}>{i.val}</span>}
                 </div>
               ))}
            </div>

            <h3 style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text-main)', margin: '10px 0 0' }}>Verification Attempt Log</h3>
            <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: '12px', border: '1px solid var(--border-medium)', overflow: 'hidden' }}>
             <table style={{ width: '100%', borderCollapse: 'collapse' }}>
               <thead style={{ backgroundColor: 'var(--bg-color)', borderBottom: '1px solid var(--border-medium)' }}>
                 <tr>
                   <th style={{ padding: '16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Attempt #</th>
                   <th style={{ padding: '16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Initiated By</th>
                   <th style={{ padding: '16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Date & Time</th>
                   <th style={{ padding: '16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Status</th>
                   <th style={{ padding: '16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Gateway Ref ID</th>
                   <th style={{ padding: '16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>API Latency</th>
                 </tr>
               </thead>
               <tbody>
                 {[
                   { attempt: 'Attempt 5', by: 'Admin Auto-Retry', date: '24 Mar 2026, 11:30 AM', status: 'Mismatch', ref: 'pay_HjK239mNpQ', time: '1240 ms' },
                   { attempt: 'Attempt 4', by: 'System Schedule', date: '23 Mar 2026, 02:15 PM', status: 'Timeout', ref: 'pay_HjKxYpQ921', time: '15040 ms' },
                   { attempt: 'Attempt 3', by: 'Manager Priya (Manual)', date: '22 Mar 2026, 09:20 AM', status: 'Mismatch', ref: 'pay_HjL2MnpY1T', time: '850 ms' },
                 ].map((r, i) => (
                   <tr key={i} style={{ borderBottom: '1px solid var(--border-light)' }}>
                     <td style={{ padding: '16px', fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>{r.attempt}</td>
                     <td style={{ padding: '16px', fontSize: '13px', color: 'var(--text-main)' }}>{r.by}</td>
                     <td style={{ padding: '16px', fontSize: '13px', color: 'var(--text-main)' }}>{r.date}</td>
                     <td style={{ padding: '16px' }}>{renderBadge(r.status)}</td>
                     <td style={{ padding: '16px', fontSize: '12px', color: 'var(--text-muted)', fontFamily: 'monospace' }}>{r.ref}</td>
                     <td style={{ padding: '16px', fontSize: '12px', color: 'var(--text-lighter)' }}>{r.time}</td>
                   </tr>
                 ))}
               </tbody>
             </table>
            </div>
          </div>
        )}

        {/* TAB 3: Linked Transactions */}
        {activeTab === TABS[2] && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', animation: 'fadeIn 0.3s ease-out' }}>
            <div style={{ padding: '16px', backgroundColor: 'var(--semantic-error-bg)', borderRadius: '8px', border: `1px solid var(--border-light)`, display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                <AlertCircle size={16} color="var(--semantic-error-text)" />
                <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--semantic-error-text)' }}>Notice: No payouts can be processed until this bank account is successfully verified.</span>
            </div>
            <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: '12px', border: '1px solid var(--border-medium)', overflow: 'hidden' }}>
             <table style={{ width: '100%', borderCollapse: 'collapse' }}>
               <thead style={{ backgroundColor: 'var(--bg-color)', borderBottom: '1px solid var(--border-medium)' }}>
                 <tr>
                   <th style={{ padding: '16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Payout ID</th>
                   <th style={{ padding: '16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Linked Trip ID</th>
                   <th style={{ padding: '16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Amount</th>
                   <th style={{ padding: '16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Payout Status</th>
                   <th style={{ padding: '16px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Payout Date</th>
                 </tr>
               </thead>
               <tbody>
                 {[
                   { id: 'PAY-882190', trip: 'TRP-10452', amount: '₹14,500', status: 'Pending Verification', date: '24 Mar 2026' },
                   { id: 'PAY-881902', trip: 'TRP-10401', amount: '₹22,000', status: 'Pending Verification', date: '21 Mar 2026' },
                 ].map((r, i) => (
                   <tr key={i} style={{ borderBottom: '1px solid var(--border-light)' }}>
                     <td style={{ padding: '16px', fontSize: '13px', fontWeight: '600', color: 'var(--primary-blue)' }}>{r.id}</td>
                     <td style={{ padding: '16px', fontSize: '13px', color: 'var(--text-main)', cursor: 'pointer', textDecoration: 'underline' }}>{r.trip}</td>
                     <td style={{ padding: '16px', fontSize: '13px', color: 'var(--text-main)', fontWeight: '600' }}>{r.amount}</td>
                     <td style={{ padding: '16px' }}>{renderBadge('Pending')}</td>
                     <td style={{ padding: '16px', fontSize: '13px', color: 'var(--text-muted)' }}>{r.date}</td>
                   </tr>
                 ))}
               </tbody>
             </table>
           </div>
          </div>
        )}

      </div>

      {/* Admin Action Footer (Sticky) */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, backgroundColor: 'var(--card-bg)', borderTop: '1px solid var(--border-medium)', padding: '16px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxShadow: '0 -4px 12px rgba(0,0,0,0.05)', zIndex: 10 }}>
         
         <div style={{ display: 'flex', gap: '12px' }}>
            <button style={{ padding: '10px 16px', borderRadius: '8px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', color: 'var(--text-main)', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Download size={16}/> Export Report
            </button>
            <button style={{ padding: '10px 16px', borderRadius: '8px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', color: 'var(--text-main)', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Mail size={16}/> Contact Entity
            </button>
         </div>

         <div style={{ display: 'flex', gap: '12px' }}>
            <button style={{ padding: '10px 16px', borderRadius: '8px', backgroundColor: 'transparent', border: 'none', color: 'var(--text-muted)', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }} onMouseOver={e => e.currentTarget.style.color='var(--text-main)'} onMouseOut={e => e.currentTarget.style.color='var(--text-muted)'}>
              <Edit size={16}/> Update Details
            </button>
            <button style={{ padding: '10px 16px', borderRadius: '8px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', color: 'var(--text-main)', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <ShieldCheck size={16}/> Unblock Verification
            </button>
            <button style={{ padding: '10px 16px', borderRadius: '8px', backgroundColor: 'var(--card-bg)', border: '1px solid var(--primary-blue)', color: 'var(--primary-blue)', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Repeat size={16}/> Retry Penny Drop
            </button>
            <button style={{ padding: '10px 24px', borderRadius: '8px', backgroundColor: 'var(--primary-blue)', border: 'none', color: 'white', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px', boxShadow: '0 4px 6px rgba(59, 130, 246, 0.2)' }} onClick={() => setShowOverrideModal(true)}>
              <CheckCircle2 size={16}/> Mark Manually Verified
            </button>
         </div>
      </div>

    </div>
  );
};

export default BankVerificationDetailView;
