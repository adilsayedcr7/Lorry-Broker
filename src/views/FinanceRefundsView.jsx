import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { 
  Undo2, HandCoins, Search, CheckCircle, XCircle, ArrowRight, FileText, ArrowUpRight, 
  Settings2, Activity, Wallet, ShieldAlert, CreditCard, ChevronDown, ListFilter, CornerRightDown, Download, CheckCircle2, History, AlertCircle, Plus, FileSpreadsheet,
  CornerDownRight, AlertTriangle, FileQuestion, X, Edit3, ClipboardCheck
} from 'lucide-react';

const MOCK_REFUNDS = [
  { 
    id: 'REF-1001', tripId: 'TRP-98842', txnId: 'TXN-90981',
    entityName: 'FastFreight Corp', entityType: 'Transporter',
    category: 'Trip Cancellation', status: 'Pending Review',
    amountRequested: 15000, amountApproved: null,
    requestDate: '26 Mar 2026, 09:30', processedDate: null, processedBy: null,
    reason: 'Vehicle broke down en-route to pickup point. Requesting penalty waiver due to force majeure.',
    policyRule: 'Late Cancellation - Tier 2', deductionType: 'Dry Run/Platform Penalty', deductionAmt: 2500,
    refundMethod: 'To Original Payment Method', refundRef: null, isGst: true, creditNote: null,
    financeNotes: null,
    auditLog: [
      { time: '26 Mar 2026, 09:30', action: 'Refund Request Generated', by: 'System Engine', reason: 'Trip State Changed to Cancelled', amountDiff: 'Initial Request: ₹15,000' }
    ]
  },
  { 
    id: 'REF-1002', tripId: 'TRP-98801', txnId: 'TXN-90211',
    entityName: 'Ziptruck Support', entityType: 'Platform Engine',
    category: 'Service Fee Refund', status: 'Approved',
    amountRequested: 480, amountApproved: 480,
    requestDate: '25 Mar 2026, 11:20', processedDate: '26 Mar 2026, 10:00', processedBy: 'Admin - Rajesh',
    reason: 'Platform routing bug resulted in double charge on commission for multi-stop delivery.',
    policyRule: 'N/A', deductionType: 'N/A', deductionAmt: 0,
    refundMethod: 'To Wallet', refundRef: 'PENDING_GATEWAY', isGst: true, creditNote: 'CN-2026-0041',
    financeNotes: 'Bug verified by engineering. Valid overcharge.',
    auditLog: [
      { time: '25 Mar 2026, 11:20', action: 'Support Raised Issue', by: 'Tier 1 Support', reason: 'Ticket #8812', amountDiff: 'Requested: ₹480' },
      { time: '26 Mar 2026, 10:00', action: 'Approved', by: 'Admin - Rajesh', reason: 'Verified bug #991', amountDiff: 'Approved: ₹480' }
    ]
  },
  { 
    id: 'ADJ-1003', tripId: 'TRP-98711', txnId: null,
    entityName: 'Singh Transport', entityType: 'Transporter',
    category: 'Manual Adjustment', status: 'Completed',
    amountRequested: -5000, amountApproved: -5000,
    requestDate: '22 Mar 2026, 14:00', processedDate: '22 Mar 2026, 15:30', processedBy: 'Admin - Priya',
    reason: 'Deduction for unauthorized route deviation resulting in toll bypass fines charged to platform.',
    policyRule: 'TOC Violation - Sect 4.1', deductionType: 'Fine Passthrough', deductionAmt: 0,
    refundMethod: 'Wallet Deduction', refundRef: 'W_DED_881', isGst: false, creditNote: null,
    financeNotes: 'GPS logs confirm deviation. Fine invoice attached in trip details.',
    auditLog: [
      { time: '22 Mar 2026, 14:00', action: 'Manual Debit Formulated', by: 'Admin - Priya', reason: 'Toll Violations', amountDiff: 'Draft: -₹5,000' },
      { time: '22 Mar 2026, 15:30', action: 'Debit Posted to Ledger', by: 'System Engine', reason: 'Admin Authorized', amountDiff: 'Final: -₹5,000' }
    ]
  },
  { 
    id: 'REF-1004', tripId: 'TRP-99120', txnId: 'TXN-94112',
    entityName: 'Mohammed Ali', entityType: 'Driver',
    category: 'Duplicate Payment', status: 'Rejected',
    amountRequested: 2000, amountApproved: 0,
    requestDate: '20 Mar 2026, 08:00', processedDate: '21 Mar 2026, 09:15', processedBy: 'Admin - System',
    reason: 'Driver claimed cash wasn\'t received from consignee and paid via app instead.',
    policyRule: 'Cash/Digital Conflict', deductionType: 'N/A', deductionAmt: 0,
    refundMethod: 'N/A', refundRef: null, isGst: false, creditNote: null,
    financeNotes: 'Consignee provided signed POD with cash receipt marker. Driver claim invalid.',
    auditLog: [
      { time: '20 Mar 2026, 08:00', action: 'Refund Request Opened', by: 'App Automation', reason: 'Driver App Flag', amountDiff: 'Request: ₹2,000' },
      { time: '21 Mar 2026, 09:15', action: 'Rejected', by: 'Admin - System', reason: 'POD conflicts with claim', amountDiff: 'Approved: ₹0' }
    ]
  }
];

const ActionDropdown = ({ actions }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setIsOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div ref={dropdownRef} style={{ position: 'relative', display: 'inline-block' }}>
      <button onClick={(e) => { e.stopPropagation(); setIsOpen(!isOpen); }} style={{ background: 'transparent', border: '1px solid var(--border-medium)', borderRadius: '6px', width: '32px', height: '32px', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', transition: 'all 0.2s' }} onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-color)'} onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>
        <Settings2 size={16} color="var(--text-main)" />
      </button>
      
      {isOpen && (
        <div style={{ position: 'absolute', right: 0, top: '40px', width: '220px', backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', borderRadius: '12px', boxShadow: '0 8px 32px rgba(0,0,0,0.1)', zIndex: 10 }}>
          <div style={{ padding: '6px' }}>
            {actions.map((action, idx) => (
              <button key={idx} onClick={(e) => { e.stopPropagation(); setIsOpen(false); if(action.onClick) action.onClick(); }} style={{ display: 'flex', alignItems: 'center', gap: '10px', width: '100%', padding: '10px 12px', background: 'transparent', border: 'none', textAlign: 'left', borderRadius: '8px', cursor: 'pointer', fontSize: '13px', fontWeight: '500', color: action.danger ? 'var(--semantic-error-text)' : 'var(--text-main)' }} onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-color)'} onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>
                {action.icon} {action.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const RefundDetailDrawer = ({ item, onClose }) => {
  if (!item) return null;

  const drawerContent = (
    <>
      <style>{`
        @keyframes slideInRight { from { transform: translateX(100%); } to { transform: translateX(0); } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
      `}</style>
      <div onClick={onClose} style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(15, 23, 42, 0.4)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)', zIndex: 9998, animation: 'fadeIn 0.2s ease-out forwards' }} />
      <div style={{ position: 'fixed', top: 0, bottom: 0, right: 0, width: 'min(850px, 100vw)', backgroundColor: 'var(--card-bg)', boxShadow: '-12px 0 48px rgba(0,0,0,0.15)', zIndex: 9999, display: 'flex', flexDirection: 'column', overflow: 'hidden', borderLeft: '1px solid var(--border-medium)', animation: 'slideInRight 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards' }}>
        
        {/* Header */}
        <div style={{ padding: '24px', borderBottom: '1px solid var(--border-light)', backgroundColor: 'var(--card-bg)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
              <h2 style={{ fontSize: '24px', fontWeight: '800', color: 'var(--text-main)', margin: 0, letterSpacing: '-0.5px' }}>{item.id}</h2>
              <div style={{ padding: '4px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.5px', 
                backgroundColor: item.status === 'Completed' ? 'var(--semantic-success-bg)' : item.status === 'Rejected' ? 'var(--semantic-error-bg)' : item.status === 'Pending Review' ? '#fef3c7' : 'var(--primary-light)',
                color: item.status === 'Completed' ? 'var(--semantic-success-text)' : item.status === 'Rejected' ? 'var(--semantic-error-text)' : item.status === 'Pending Review' ? '#b45309' : 'var(--primary-blue)'
              }}>
                {item.status}
              </div>
            </div>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
               <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>{item.category}</span>
               <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>• Linked: <span style={{color:'var(--primary-blue)', cursor:'pointer'}}>{item.tripId}</span></span>
            </div>
          </div>
          <button onClick={onClose} style={{ width: '36px', height: '36px', borderRadius: '12px', backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><X size={18} color="var(--text-muted)" /></button>
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '24px', backgroundColor: 'var(--bg-color)' }}>
          {/* Numbers Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '16px', marginBottom: '24px' }}>
             <div style={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', borderRadius: '12px', padding: '16px' }}>
                <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Requested Ledger Amt</span>
                <div style={{ fontSize: '24px', fontWeight: '800', color: 'var(--text-main)', marginTop: '8px' }}>{item.amountRequested < 0 ? '-' : ''}₹{new Intl.NumberFormat('en-IN').format(Math.abs(item.amountRequested))}</div>
             </div>
             <div style={{ backgroundColor: item.amountApproved !== null ? 'var(--primary-light)' : 'var(--card-bg)', border: item.amountApproved !== null ? '1px solid var(--primary-blue)' : '1px dashed var(--border-medium)', borderRadius: '12px', padding: '16px' }}>
                <span style={{ fontSize: '12px', fontWeight: '600', color: item.amountApproved !== null ? 'var(--primary-blue)' : 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Approved Settlement</span>
                <div style={{ fontSize: '24px', fontWeight: '800', color: item.amountApproved !== null ? 'var(--primary-blue)' : 'var(--text-muted)', marginTop: '8px' }}>
                  {item.amountApproved !== null ? `${item.amountApproved < 0 ? '-' : ''}₹${new Intl.NumberFormat('en-IN').format(Math.abs(item.amountApproved))}` : 'Awaiting Decision'}
                </div>
             </div>
             <div style={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', borderRadius: '12px', padding: '16px' }}>
                <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Refund Target</span>
                <div style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-main)', marginTop: '8px' }}>{item.refundMethod}</div>
                {item.refundRef && <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '2px', fontFamily: 'monospace' }}>{item.refundRef}</div>}
             </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px', marginBottom: '24px' }}>
            <div style={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', borderRadius: '16px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
               <h4 style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-main)', textTransform: 'uppercase', letterSpacing: '0.5px', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}><FileQuestion size={16} color="var(--text-muted)"/> Context & Origins</h4>
               <div>
                 <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Requesting Entity (or Target)</span>
                 <p style={{ margin: '4px 0 0 0', fontSize: '14px', fontWeight: '700', color: 'var(--text-main)' }}>{item.entityName} <span style={{ fontSize: '11px', fontWeight: '600', backgroundColor: 'var(--bg-color)', padding: '2px 6px', borderRadius: '4px', border: '1px solid var(--border-light)', color: 'var(--text-muted)' }}>{item.entityType}</span></p>
               </div>
               <div>
                 <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Substantiation</span>
                 <p style={{ margin: '4px 0 0 0', fontSize: '13px', color: 'var(--text-main)', lineHeight: '1.5' }}>{item.reason}</p>
               </div>
               {item.isGst && (
                 <div style={{ backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', padding: '10px 16px', borderRadius: '8px', display: 'flex', alignItems: 'center', gap: '8px', color: '#166534', fontSize: '12px', fontWeight: '600' }}>
                   <FileText size={14} /> GST Applied. {item.creditNote ? `Credit Note Issue Pending (${item.creditNote})` : 'Tax credit note required upon approval.'}
                 </div>
               )}
            </div>

            <div style={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', borderRadius: '16px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
               <h4 style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-main)', textTransform: 'uppercase', letterSpacing: '0.5px', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}><AlertTriangle size={16} color="var(--text-muted)"/> Policy Calculation Matrix</h4>
               <div>
                 <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Cancellation Rule Applied (If Applicable)</span>
                 <p style={{ margin: '4px 0 0 0', fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>{item.policyRule}</p>
               </div>
               <div style={{ borderLeft: '3px solid var(--semantic-error-bg)', paddingLeft: '12px' }}>
                 <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Computed Deduction / Dry Run Assessed</span>
                 <p style={{ margin: '4px 0 0 0', fontSize: '15px', fontWeight: '800', color: 'var(--semantic-error-text)' }}>-₹{new Intl.NumberFormat('en-IN').format(item.deductionAmt)} <span style={{fontSize:'12px', fontWeight:'500'}}>({item.deductionType})</span></p>
               </div>
               {item.financeNotes && (
                 <div style={{ backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-light)', padding: '12px', borderRadius: '8px' }}>
                   <span style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: '700' }}>Finance Note</span>
                   <p style={{ margin: '4px 0 0 0', fontSize: '12px', color: 'var(--text-main)' }}>{item.financeNotes}</p>
                 </div>
               )}
            </div>
          </div>

          <h4 style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-main)', marginBottom: '16px' }}>Audit & Approval Log</h4>
          <div style={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', borderRadius: '12px', overflow: 'hidden' }}>
             <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
               <thead style={{ backgroundColor: 'var(--bg-color)', borderBottom: '1px solid var(--border-medium)' }}>
                 <tr>
                   <th style={{ padding: '12px 16px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Timestamp</th>
                   <th style={{ padding: '12px 16px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Action Taken</th>
                   <th style={{ padding: '12px 16px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Performed By</th>
                   <th style={{ padding: '12px 16px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Action Narrative</th>
                   <th style={{ padding: '12px 16px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Delta</th>
                 </tr>
               </thead>
               <tbody>
                  {item.auditLog.map((log, idx) => (
                    <tr key={idx} style={{ borderBottom: '1px solid var(--border-light)' }}>
                      <td style={{ padding: '12px 16px', fontSize: '12px', color: 'var(--text-muted)' }}>{log.time}</td>
                      <td style={{ padding: '12px 16px', fontSize: '12px', fontWeight: '600', color: 'var(--text-main)' }}>{log.action}</td>
                      <td style={{ padding: '12px 16px', fontSize: '12px', color: 'var(--text-muted)' }}>{log.by}</td>
                      <td style={{ padding: '12px 16px', fontSize: '12px', color: 'var(--text-main)' }}>{log.reason}</td>
                      <td style={{ padding: '12px 16px', fontSize: '12px', fontWeight: '700', color: 'var(--primary-blue)' }}>{log.amountDiff}</td>
                    </tr>
                  ))}
               </tbody>
             </table>
          </div>
        </div>
        
        {/* Admin Ops Footer */}
        {item.status === 'Pending Review' && (
          <div style={{ padding: '24px', backgroundColor: 'var(--card-bg)', borderTop: '1px solid var(--border-medium)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
            <div style={{ display: 'flex', gap: '12px' }}>
              <button style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 16px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'transparent', color: 'var(--text-main)', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}><Edit3 size={16} /> Override Approved Amount</button>
              <button style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 16px', borderRadius: '8px', border: '1px solid #fecaca', backgroundColor: '#fef2f2', color: 'var(--semantic-error-text)', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}><XCircle size={16} /> Reject Claim Fully</button>
            </div>
            <button style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 24px', borderRadius: '8px', border: 'none', backgroundColor: 'var(--semantic-success-text)', color: '#101010', fontSize: '13px', fontWeight: '700', cursor: 'pointer', boxShadow: '0 4px 12px rgba(16, 185, 129, 0.2)' }}>
               <CheckCircle2 size={16} /> Approve Requested Refund
            </button>
          </div>
        )}
      </div>
    </>
  );

  return createPortal(drawerContent, document.body);
};


const FinanceRefundsView = () => {
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRefund, setSelectedRefund] = useState(null);

  const tabs = [
    { id: 'All', label: 'All Requests' },
    { id: 'Pending Review', label: 'Pending Review' },
    { id: 'Approved', label: 'Approved / Processing' },
    { id: 'Completed', label: 'Completed' },
    { id: 'Rejected', label: 'Rejected' },
    { id: 'Service Fee Refund', label: 'Service Refunds' },
    { id: 'Manual Adjustment', label: 'Manual Adjustments' }
  ];

  const filteredRefunds = MOCK_REFUNDS.filter(r => {
    if (activeTab !== 'All' && r.status !== activeTab && r.category !== activeTab) return false;
    if (searchQuery) {
       return r.id.toLowerCase().includes(searchQuery.toLowerCase()) || 
              r.entityName.toLowerCase().includes(searchQuery.toLowerCase()) ||
              (r.tripId && r.tripId.toLowerCase().includes(searchQuery.toLowerCase()));
    }
    return true;
  });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 'var(--island-gap)' }}>
      
      {/* Top Header Panel */}
      <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)', padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0, flexWrap: 'wrap', gap: '16px' }}>
         <div>
            <h1 style={{ fontSize: '26px', fontWeight: '800', color: 'var(--text-main)', margin: '0 0 6px 0', letterSpacing: '-0.5px' }}>Refunds & Ledger Adjustments</h1>
            <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: 0 }}>Review financial claim requests and execute platform-wide ledger corrections.</p>
         </div>
         <button style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 24px', borderRadius: '10px', backgroundColor: 'var(--primary-blue)', color: 'white', border: 'none', fontSize: '14px', fontWeight: '700', cursor: 'pointer', boxShadow: '0 4px 16px rgba(62, 99, 221, 0.3)' }}>
            <Plus size={18} /> New Manual Adjustment
         </button>
      </div>

      {/* KPI Stats Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 'var(--island-gap)', flexShrink: 0 }}>
        <div style={{ backgroundColor: '#fff7ed', border: '1px solid #fed7aa', borderRadius: 'var(--card-radius)', padding: '24px', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', right: '20px', top: '24px', opacity: 0.1 }}><AlertCircle size={40} color="#ea580c" /></div>
          <p style={{ fontSize: '13px', fontWeight: '700', color: '#c2410c', margin: '0 0 8px 0', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Pending Request Backlog</p>
          <div style={{ fontSize: '28px', fontWeight: '800', color: '#9a3412', display: 'flex', alignItems: 'baseline', gap: '8px' }}>
            <span>₹15,000</span> <span style={{ fontSize: '14px', color: '#b45309', fontWeight: '600' }}>(1 Request)</span>
          </div>
        </div>
        <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)', padding: '24px', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', right: '20px', top: '24px', opacity: 0.1 }}><CheckCircle2 size={40} /></div>
          <p style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-muted)', margin: '0 0 8px 0', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Refunds Processed (Month)</p>
          <div style={{ fontSize: '28px', fontWeight: '800', color: 'var(--primary-blue)' }}>
            ₹480
          </div>
        </div>
        <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)', padding: '24px', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', right: '20px', top: '24px', opacity: 0.1 }}><Settings2 size={40} /></div>
          <p style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-muted)', margin: '0 0 8px 0', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Manual Ledger Adjustments</p>
          <div style={{ fontSize: '28px', fontWeight: '800', color: 'var(--text-main)' }}>
            -₹5,000
          </div>
        </div>
      </div>

      {/* Main Directory Area */}
      <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)', display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, overflow: 'hidden' }}>
        
        {/* Toolbar */}
        <div style={{ display: 'flex', padding: '16px 24px', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-light)', flexWrap: 'wrap', gap: '16px' }}>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '20px',
                  backgroundColor: activeTab === tab.id ? 'var(--primary-light)' : 'var(--bg-color)',
                  color: activeTab === tab.id ? 'var(--primary-blue)' : 'var(--text-muted)',
                  border: activeTab === tab.id ? '1px solid rgba(62, 99, 221, 0.2)' : '1px solid var(--border-light)', 
                  cursor: 'pointer', transition: 'all 0.2s', fontWeight: activeTab === tab.id ? '700' : '600',
                  fontSize: '12px'
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '12px', flexShrink: 0, flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px', padding: '8px 16px', width: '260px' }}>
              <Search size={14} color="var(--text-lighter)" />
              <input 
                type="text" placeholder="Search ID or Entity..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                style={{ border: 'none', backgroundColor: 'transparent', outline: 'none', color: 'var(--text-main)', fontSize: '13px', width: '100%' }}
              />
            </div>
            <button style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '8px', backgroundColor: 'transparent', border: '1px solid var(--border-medium)', color: 'var(--text-main)', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>
              <Download size={14} /> Export CSV
            </button>
          </div>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '1100px' }}>
            <thead style={{ position: 'sticky', top: 0, backgroundColor: 'var(--card-bg)', zIndex: 1, borderBottom: '1px solid var(--border-medium)' }}>
              <tr>
                <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Request Trace & Origins</th>
                <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Involved Entity</th>
                <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Financial Scope</th>
                <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Resolution Status</th>
                <th style={{ padding: '16px 24px', width: '40px' }}></th>
              </tr>
            </thead>
            <tbody>
              {filteredRefunds.map((refund, idx) => (
                <tr key={idx} onClick={() => setSelectedRefund(refund)} style={{ borderBottom: '1px solid var(--border-light)', cursor: 'pointer', transition: 'background-color 0.15s' }} onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-color)'} onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>
                  <td style={{ padding: '20px 24px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontSize: '14px', fontWeight: '800', color: 'var(--text-main)' }}>{refund.id}</span>
                        <span style={{ fontSize: '10px', fontWeight: '700', padding: '2px 6px', borderRadius: '4px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', color: 'var(--text-muted)', textTransform: 'uppercase' }}>{refund.category}</span>
                      </div>
                      <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)' }}>Trip Ref: <span style={{ color:'var(--primary-blue)' }}>{refund.tripId}</span></span>
                    </div>
                  </td>
                  <td style={{ padding: '20px 24px' }}>
                     <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                        <span style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-main)' }}>{refund.entityName}</span>
                        <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{refund.entityType}</span>
                     </div>
                  </td>
                  <td style={{ padding: '20px 24px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                       <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '180px' }}>
                          <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Requested:</span>
                          <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-main)' }}>{refund.amountRequested < 0 ? '-' : ''}₹{new Intl.NumberFormat('en-IN').format(Math.abs(refund.amountRequested))}</span>
                       </div>
                       <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '180px', paddingBottom: '4px', borderBottom: '1px solid var(--border-light)' }}>
                          <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Deductions:</span>
                          <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--semantic-error-text)' }}>- ₹{new Intl.NumberFormat('en-IN').format(refund.deductionAmt)}</span>
                       </div>
                       <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '180px' }}>
                          <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-main)' }}>Approved:</span>
                          <span style={{ fontSize: '14px', fontWeight: '800', color: refund.amountApproved !== null ? 'var(--primary-blue)' : 'var(--text-muted)' }}>
                            {refund.amountApproved !== null ? `${refund.amountApproved < 0 ? '-' : ''}₹${new Intl.NumberFormat('en-IN').format(Math.abs(refund.amountApproved))}` : 'TBD'}
                          </span>
                       </div>
                    </div>
                  </td>
                  <td style={{ padding: '20px 24px' }}>
                     <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', alignItems: 'flex-start' }}>
                        <span style={{ 
                          padding: '4px 10px', borderRadius: '12px', fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px',
                          backgroundColor: refund.status === 'Completed' || refund.status === 'Approved' ? 'var(--semantic-success-bg)' : refund.status === 'Rejected' ? 'var(--semantic-error-bg)' : refund.status === 'Pending Review' ? '#fffbeb' : 'var(--primary-light)',
                          color: refund.status === 'Completed' || refund.status === 'Approved' ? 'var(--semantic-success-text)' : refund.status === 'Rejected' ? 'var(--semantic-error-text)' : refund.status === 'Pending Review' ? '#d97706' : 'var(--primary-blue)'
                        }}>
                           {refund.status}
                        </span>
                        <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Request: {refund.requestDate}</span>
                        {refund.processedDate && <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>By: {refund.processedBy} ({refund.processedDate.split(',')[0]})</span>}
                     </div>
                  </td>
                  <td style={{ padding: '20px 24px', textAlign: 'right' }}>
                     <ActionDropdown actions={[
                       { label: 'View Deep Analytics', icon: <ArrowUpRight size={14} />, onClick: () => setSelectedRefund(refund) },
                       { label: 'Export PDF Report', icon: <Download size={14} /> }
                     ]} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredRefunds.length === 0 && (
            <div style={{ padding: '64px', textAlign: 'center', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
               <ClipboardCheck size={40} color="var(--border-medium)" />
               <p style={{ fontSize: '15px', fontWeight: '600', color: 'var(--text-main)', margin: 0 }}>No claim records found.</p>
               <p style={{ fontSize: '13px', margin: 0 }}>Try altering your search or active filter view.</p>
            </div>
          )}
        </div>
      </div>

      <RefundDetailDrawer item={selectedRefund} onClose={() => setSelectedRefund(null)} />
    </div>
  );
};

export default FinanceRefundsView;
