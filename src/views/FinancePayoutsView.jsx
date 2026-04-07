import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { 
  Landmark, RefreshCw, Send, CheckCircle2, History, AlertCircle, 
  Download, FileText, XCircle, ChevronDown, ListFilter, CreditCard,
  Building, User, ShieldAlert, CheckCircle, Search, ExternalLink, CornerRightUp, X, Activity, Server, Clock, HelpCircle, FileSpreadsheet, ArrowRight, CornerDownRight, Wallet, ArrowDownRight, ArrowUpRight
} from 'lucide-react';

const MOCK_PAYOUTS = [
  { 
    id: 'PAY-8001', tripId: 'TRP-99022', entityName: 'Singh Transport', entityType: 'Transporter', 
    account: '4422XXXXXX90', ifsc: 'HDFC0001234', bankName: 'HDFC Bank', 
    gross: 12916, fee: 516, net: 12400, 
    status: 'Pending', triggeredBy: 'System Auto', triggeredAt: '26 Mar 2026, 10:00',
    completedAt: null, failureReason: null, retryCount: 0, nextRetry: null, maxRetriesReached: false,
    selected: false,
    auditTrail: [
      { action: 'Payout calculation triggered upon Trip POD approval', by: 'System Engine', time: '26 Mar 2026, 09:59' },
      { action: 'Bank verification check passed', by: 'Penny Drop Service', time: '26 Mar 2026, 10:00' }
    ],
    gatewayPayload: null
  },
  { 
    id: 'PAY-8002', tripId: 'TRP-10444', entityName: 'Mohammed Ali', entityType: 'Driver', 
    account: '0011XXXXXX83', ifsc: 'SBIN0000300', bankName: 'State Bank of India', 
    gross: 2500, fee: 100, net: 2400, 
    status: 'Pending', triggeredBy: 'Admin - Rajesh', triggeredAt: '26 Mar 2026, 11:30',
    completedAt: null, failureReason: null, retryCount: 0, nextRetry: null, maxRetriesReached: false,
    selected: false,
    auditTrail: [
      { action: 'Advance payment requested by driver', by: 'Mohammed Ali', time: '26 Mar 2026, 08:15' },
      { action: 'Advance approved for processing', by: 'Admin - Rajesh', time: '26 Mar 2026, 11:30' }
    ],
    gatewayPayload: null
  },
  { 
    id: 'PAY-8003', tripId: 'WKY-SETTLE-41', entityName: 'ABC Logistics', entityType: 'Transporter', 
    account: '9999XXXXXX01', ifsc: 'ICIC0000001', bankName: 'ICICI Bank', 
    gross: 1510416, fee: 60416, net: 1450000, 
    status: 'Completed', triggeredBy: 'System Scheduler', triggeredAt: '24 Mar 2026, 02:00',
    completedAt: '24 Mar 2026, 06:15', failureReason: null, retryCount: 0, nextRetry: null, maxRetriesReached: false,
    selected: false,
    auditTrail: [
      { action: 'Weekly settlement job initiated', by: 'System Scheduler', time: '24 Mar 2026, 02:00' },
      { action: 'Gateway batch submitted successfully', by: 'System Engine', time: '24 Mar 2026, 02:05' },
      { action: 'Webhook received: Successful settlement', by: 'Payment Gateway', time: '24 Mar 2026, 06:15' }
    ],
    gatewayPayload: `{ "transaction_id": "tx_req_9921xx", "status": "processed", "utr": "UTRX91283741" }`
  },
  { 
    id: 'PAY-8004', tripId: 'TRP-10111', entityName: 'SK Transport', entityType: 'Transporter', 
    account: '1234XXXXXX55', ifsc: 'BARB0VJNXXX', bankName: 'Bank of Baroda', 
    gross: 15625, fee: 625, net: 15000, 
    status: 'Failed', triggeredBy: 'Admin - Priya', triggeredAt: '22 Mar 2026, 14:00',
    completedAt: null, failureReason: 'Invalid Account Mapping or Dormant Account', retryCount: 2, nextRetry: '27 Mar 2026, 10:00', maxRetriesReached: false,
    selected: false,
    auditTrail: [
      { action: 'Balance withdrawal initiated manually', by: 'Admin - Priya', time: '22 Mar 2026, 14:00' },
      { action: 'Gateway dispatch', by: 'System Engine', time: '22 Mar 2026, 14:05' },
      { action: 'Webhook received: Failed transaction', by: 'Payment Gateway', time: '22 Mar 2026, 14:06' },
      { action: 'Automated retry #1 initiated', by: 'System Scheduler', time: '23 Mar 2026, 10:00' },
      { action: 'Webhook received: Failed transaction', by: 'Payment Gateway', time: '23 Mar 2026, 10:01' }
    ],
    gatewayPayload: `{ "transaction_id": "tx_req_881xx", "status": "failed", "error_code": "E012", "error_msg": "Account dormant or restricted" }`
  },
  { 
    id: 'PAY-8005', tripId: 'TRP-98881', entityName: 'Vinod Tiwari', entityType: 'Driver', 
    account: '8888XXXXXX11', ifsc: 'PUNB0000222', bankName: 'Punjab National Bank', 
    gross: 4000, fee: 160, net: 3840, 
    status: 'In Retry', triggeredBy: 'System Auto', triggeredAt: '20 Mar 2026, 09:00',
    completedAt: null, failureReason: 'Network error at destination bank', retryCount: 3, nextRetry: null, maxRetriesReached: true,
    selected: false,
    auditTrail: [
      { action: 'Payout triggered on delivery', by: 'System Auto', time: '20 Mar 2026, 09:00' },
      { action: 'System exhausted maximum retries. Flagged for manual intervention.', by: 'System Scheduler', time: '23 Mar 2026, 14:00' }
    ],
    gatewayPayload: `{ "error": "timeout_destination_bank" }`
  }
];

// Helper Drawer component
const PayoutDetailDrawer = ({ payout, onClose }) => {
  const [activeTab, setActiveTab] = useState('Audit & Logs');

  if (!payout) return null;

  const drawerContent = (
    <>
      <style>{`
        @keyframes slideInRight { from { transform: translateX(100%); } to { transform: translateX(0); } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
      `}</style>
      <div 
        onClick={onClose}
        style={{ 
          position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, 
          backgroundColor: 'rgba(15, 23, 42, 0.4)', backdropFilter: 'blur(8px)', WebkitBackdropFilter: 'blur(8px)',
          zIndex: 9998, animation: 'fadeIn 0.2s ease-out forwards' 
        }} 
      />
      <div style={{
        position: 'fixed', top: 0, bottom: 0, right: 0, width: 'min(700px, 100vw)',
        backgroundColor: 'var(--card-bg)', boxShadow: '-12px 0 48px rgba(0,0,0,0.15)', 
        zIndex: 9999, display: 'flex', flexDirection: 'column', overflow: 'hidden',
        borderLeft: '1px solid var(--border-medium)',
        animation: 'slideInRight 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards'
      }}>
        
        {/* Header */}
        <div style={{ padding: '32px 24px 24px 24px', borderBottom: '1px solid var(--border-light)', backgroundColor: 'var(--bg-color)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '8px' }}>
              <h2 style={{ fontSize: '24px', fontWeight: '800', color: 'var(--text-main)', margin: 0, letterSpacing: '-0.5px' }}>{payout.id}</h2>
              <div style={{ 
                padding: '4px 10px', borderRadius: '8px', fontSize: '11px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.5px',
                backgroundColor: payout.status === 'Completed' ? 'var(--semantic-success-bg)' : payout.status === 'Pending' ? 'var(--semantic-warning-bg)' : 'var(--semantic-error-bg)',
                color: payout.status === 'Completed' ? 'var(--semantic-success-text)' : payout.status === 'Pending' ? '#a16207' : 'var(--semantic-error-text)'
              }}>
                {payout.status}
              </div>
            </div>
            <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: 0, display: 'flex', alignItems: 'center', gap: '6px' }}>
              Ref: <span style={{ fontWeight: '600', color: 'var(--primary-blue)', cursor: 'pointer' }}>{payout.tripId}</span>
            </p>
          </div>
          <button onClick={onClose} style={{ 
              width: '36px', height: '36px', borderRadius: '12px', backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s'
            }} onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-color)'} onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--card-bg)'}>
            <X size={18} color="var(--text-muted)" />
          </button>
        </div>

        {/* Content area */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '32px 24px', backgroundColor: 'var(--card-bg)' }}>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px', marginBottom: '32px' }}>
            <div style={{ backgroundColor: 'var(--bg-color)', padding: '20px', borderRadius: '16px', border: '1px solid var(--border-light)' }}>
              <h4 style={{ fontSize: '11px', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', margin: '0 0 12px 0' }}>Recipient Entity</h4>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
                <span style={{ fontSize: '16px', fontWeight: '700', color: 'var(--text-main)' }}>{payout.entityName}</span>
                <span style={{ padding: '2px 6px', fontSize: '10px', fontWeight: '700', backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', borderRadius: '4px', color: 'var(--text-muted)' }}>{payout.entityType}</span>
              </div>
              <p style={{ fontSize: '13px', color: 'var(--text-main)', margin: '12px 0 4px 0', fontFamily: 'monospace', fontWeight: '600' }}>{payout.account}</p>
              <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: 0 }}>{payout.bankName} • IFSC: {payout.ifsc}</p>
            </div>
            
            <div style={{ backgroundColor: 'var(--primary-light)', padding: '20px', borderRadius: '16px', border: '1px solid rgba(62, 99, 221, 0.2)' }}>
              <h4 style={{ fontSize: '11px', fontWeight: '700', color: 'var(--primary-blue)', textTransform: 'uppercase', letterSpacing: '0.5px', opacity: 0.8, margin: '0 0 12px 0' }}>Amount Details</h4>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px', fontSize: '13px', color: 'var(--text-main)' }}>
                <span>Gross Amount</span>
                <span>₹{new Intl.NumberFormat('en-IN').format(payout.gross)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', fontSize: '13px', color: 'var(--semantic-error-text)', borderBottom: '1px dashed rgba(62, 99, 221, 0.2)', paddingBottom: '12px' }}>
                <span>Platform Fee (4%)</span>
                <span>- ₹{new Intl.NumberFormat('en-IN').format(payout.fee)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '18px', fontWeight: '800', color: 'var(--primary-blue)' }}>
                <span>Net Payout</span>
                <span>₹{new Intl.NumberFormat('en-IN').format(payout.net)}</span>
              </div>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '32px', borderBottom: '1px solid var(--border-light)', marginBottom: '24px' }}>
            {['Audit & Logs', 'Admin Operations'].map(tab => (
              <button key={tab} onClick={() => setActiveTab(tab)} style={{
                padding: '0 0 16px 0', border: 'none', background: 'none', fontSize: '14px', fontWeight: activeTab === tab ? '700' : '500',
                color: activeTab === tab ? 'var(--primary-blue)' : 'var(--text-muted)', cursor: 'pointer', borderBottom: activeTab === tab ? '2px solid var(--primary-blue)' : '2px solid transparent',
                transition: 'all 0.2s', position: 'relative'
              }}>
                {tab}
              </button>
            ))}
          </div>

          {activeTab === 'Audit & Logs' && (
            <div>
               {payout.failureReason && (
                 <div style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: '12px', padding: '16px', marginBottom: '24px' }}>
                   <p style={{ margin: 0, display: 'flex', alignItems: 'center', gap: '8px', color: '#b91c1c', fontSize: '13px', fontWeight: '700' }}><ShieldAlert size={14} /> Failure Context</p>
                   <p style={{ margin: '8px 0 0 0', color: '#7f1d1d', fontSize: '13px' }}>{payout.failureReason}</p>
                   {payout.maxRetriesReached && <p style={{ margin: '8px 0 0 0', color: '#991b1b', fontSize: '12px', fontWeight: '600' }}>Maximum automated retries exhausted. Requires manual resolution.</p>}
                 </div>
               )}

               <h4 style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-main)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '16px' }}>Event Timeline</h4>
               <div style={{ borderLeft: '2px solid var(--border-light)', paddingLeft: '20px', marginLeft: '8px', display: 'flex', flexDirection: 'column', gap: '24px' }}>
                 {payout.auditTrail.map((log, idx) => (
                   <div key={idx} style={{ position: 'relative' }}>
                     <div style={{ position: 'absolute', left: '-27px', top: '2px', width: '12px', height: '12px', borderRadius: '50%', backgroundColor: 'var(--primary-blue)', border: '2px solid var(--card-bg)' }} />
                     <p style={{ margin: '0 0 4px 0', fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>{log.action}</p>
                     <p style={{ margin: 0, fontSize: '11px', color: 'var(--text-muted)' }}>{log.by} • {log.time}</p>
                   </div>
                 ))}
               </div>

               {payout.gatewayPayload && (
                 <div style={{ marginTop: '32px' }}>
                    <h4 style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-main)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '12px' }}>Latest Gateway Response</h4>
                    <pre style={{ backgroundColor: '#0f172a', color: '#e2e8f0', padding: '16px', borderRadius: '12px', fontSize: '12px', overflowX: 'auto', margin: 0, border: '1px solid #1e293b' }}>
                      {payout.gatewayPayload}
                    </pre>
                 </div>
               )}
            </div>
          )}

          {activeTab === 'Admin Operations' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <p style={{ fontSize: '13px', color: 'var(--text-muted)', lineHeight: '1.5', margin: '0 0 16px 0' }}>
                Operational interventions require explicit reasoning and are permanently logged in the audit trail. Proceed with caution.
              </p>

              <button style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderRadius: '12px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', cursor: 'pointer', transition: 'all 0.2s' }} onMouseOver={(e) => e.currentTarget.style.borderColor='var(--primary-blue)'} onMouseOut={(e) => e.currentTarget.style.borderColor='var(--border-medium)'}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ padding: '8px', backgroundColor: 'var(--primary-light)', color: 'var(--primary-blue)', borderRadius: '8px' }}><RefreshCw size={16} /></div>
                  <div style={{ textAlign: 'left' }}>
                    <h5 style={{ margin: '0 0 4px 0', fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>Force Retry Transfer</h5>
                    <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted)' }}>Immediately triggers a gateway retry ignoring schedule schedules.</p>
                  </div>
                </div>
                <ExternalLink size={16} color="var(--text-muted)" />
              </button>

              <button style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderRadius: '12px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', cursor: 'pointer', transition: 'all 0.2s' }} onMouseOver={(e) => e.currentTarget.style.borderColor='var(--primary-blue)'} onMouseOut={(e) => e.currentTarget.style.borderColor='var(--border-medium)'}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ padding: '8px', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', borderRadius: '8px', border: '1px solid var(--border-medium)' }}><Building size={16} /></div>
                  <div style={{ textAlign: 'left' }}>
                    <h5 style={{ margin: '0 0 4px 0', fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>Override Bank Details</h5>
                    <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted)' }}>Update IFSC/Account before performing a manual retry.</p>
                  </div>
                </div>
                <ExternalLink size={16} color="var(--text-muted)" />
              </button>

              <button style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderRadius: '12px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', cursor: 'pointer', transition: 'all 0.2s' }} onMouseOver={(e) => e.currentTarget.style.borderColor='var(--semantic-success-text)'} onMouseOut={(e) => e.currentTarget.style.borderColor='var(--border-medium)'}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ padding: '8px', backgroundColor: 'var(--semantic-success-bg)', color: 'var(--semantic-success-text)', borderRadius: '8px' }}><CheckCircle2 size={16} /></div>
                  <div style={{ textAlign: 'left' }}>
                    <h5 style={{ margin: '0 0 4px 0', fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>Mark as Manually Paid</h5>
                    <p style={{ margin: 0, fontSize: '12px', color: 'var(--text-muted)' }}>Resolve payout offline (e.g. via direct deposit or cash).</p>
                  </div>
                </div>
                <ExternalLink size={16} color="var(--text-muted)" />
              </button>

              <button style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px', borderRadius: '12px', border: '1px solid #fecaca', backgroundColor: '#fef2f2', cursor: 'pointer', transition: 'all 0.2s' }} onMouseOver={(e) => e.currentTarget.style.backgroundColor='#fee2e2'} onMouseOut={(e) => e.currentTarget.style.backgroundColor='#fef2f2'}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ padding: '8px', backgroundColor: 'var(--semantic-error-text)', color: 'white', borderRadius: '8px' }}><XCircle size={16} /></div>
                  <div style={{ textAlign: 'left' }}>
                    <h5 style={{ margin: '0 0 4px 0', fontSize: '14px', fontWeight: '600', color: 'var(--semantic-error-text)' }}>Cancel Payout Request</h5>
                    <p style={{ margin: 0, fontSize: '12px', color: '#991b1b' }}>Returns the amount back to the entity's virtual wallet ledger.</p>
                  </div>
                </div>
                <ExternalLink size={16} color="var(--text-muted)" />
              </button>
            </div>
          )}

        </div>
      </div>
    </>
  );

  return createPortal(drawerContent, document.body);
};


const FinancePayoutsView = () => {
  const [activeTab, setActiveTab] = useState('All');
  const [payouts, setPayouts] = useState(MOCK_PAYOUTS);
  const [selectedPayout, setSelectedPayout] = useState(null);

  const tabs = [
    { id: 'All', label: 'All Payouts', icon: <Server size={16} /> },
    { id: 'Pending', label: 'Pending Queue', icon: <Clock size={16} /> },
    { id: 'Completed', label: 'Completed Transfers', icon: <History size={16} /> },
    { id: 'Failed', label: 'Failed Transfers', icon: <AlertCircle size={16} /> },
    { id: 'In Retry', label: 'Retry Queue', count: 1, icon: <RefreshCw size={16} /> }
  ];

  const filteredPayouts = payouts.filter(p => {
    if (activeTab === 'All') return true;
    if (activeTab === 'Pending') return p.status === 'Pending';
    if (activeTab === 'Completed') return p.status === 'Completed';
    if (activeTab === 'Failed') return p.status === 'Failed';
    if (activeTab === 'In Retry') return p.status === 'In Retry';
    return true;
  });

  const toggleSelect = (id, e) => {
    e.stopPropagation();
    setPayouts(prev => prev.map(p => p.id === id ? { ...p, selected: !p.selected } : p));
  };
  
  const toggleSelectAll = () => {
    const anyUnselected = filteredPayouts.some(p => !p.selected);
    setPayouts(prev => prev.map(p => filteredPayouts.find(fp => fp.id === p.id) ? { ...p, selected: anyUnselected } : p));
  };

  const selectedCount = filteredPayouts.filter(p => p.selected).length;
  const totalSelectedAmount = filteredPayouts.filter(p => p.selected).reduce((sum, p) => sum + p.net, 0);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 'var(--island-gap)' }}>
      {/* Header */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '24px',
        border: '1px solid var(--border-medium)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start',
        flexShrink: 0, position: 'relative', overflow: 'hidden', flexWrap: 'wrap', gap: '16px'
      }}>
        {/* Decorative background blur */}
        <div style={{ position: 'absolute', top: -100, right: -50, width: '300px', height: '300px', backgroundColor: 'var(--primary-blue)', filter: 'blur(150px)', opacity: 0.05, borderRadius: '50%', pointerEvents: 'none' }} />

        <div>
          <h1 style={{ fontSize: '26px', fontWeight: '800', color: 'var(--text-main)', margin: '0 0 6px 0', letterSpacing: '-0.5px' }}>Payouts Engine</h1>
          <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: 0 }}>Automated bank transfers, periodic settlements, and failed transfer retry resolution.</p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button style={{
            display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px', borderRadius: '10px',
            backgroundColor: 'var(--primary-blue)', color: 'white', border: 'none',
            fontSize: '13px', fontWeight: '700', cursor: 'pointer', boxShadow: '0 4px 12px rgba(62, 99, 221, 0.2)'
          }}>
            <FileSpreadsheet size={16} /> Export Detailed Report
          </button>
        </div>
      </div>

      {/* KPI Stats Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--island-gap)', flexShrink: 0 }}>
        <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '24px', border: '1px solid var(--border-medium)', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', right: '20px', top: '24px', opacity: 0.1 }}><Clock size={40} /></div>
          <p style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-muted)', margin: '0 0 8px 0', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Pending Clearance</p>
          <div style={{ fontSize: '28px', fontWeight: '800', color: 'var(--text-main)', display: 'flex', alignItems: 'baseline', gap: '8px' }}>
            <span>₹14.8K</span> <span style={{ fontSize: '14px', color: 'var(--text-muted)', fontWeight: '500' }}>(2 Payouts)</span>
          </div>
        </div>
        <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '24px', border: '1px solid var(--border-medium)', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', right: '20px', top: '24px', opacity: 0.1 }}><CheckCircle2 size={40} /></div>
          <p style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-muted)', margin: '0 0 8px 0', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Processed (This Month)</p>
          <div style={{ fontSize: '28px', fontWeight: '800', color: 'var(--primary-blue)' }}>
            ₹14.5L
          </div>
        </div>
        <div style={{ backgroundColor: 'var(--semantic-error-bg)', borderRadius: 'var(--card-radius)', padding: '24px', border: '1px solid var(--semantic-error-bg)', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', right: '20px', top: '24px', opacity: 0.1 }}><AlertCircle size={40} /></div>
          <p style={{ fontSize: '13px', fontWeight: '700', color: 'var(--semantic-error-text)', margin: '0 0 8px 0', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Failed Transfers</p>
          <div style={{ fontSize: '28px', fontWeight: '800', color: 'var(--semantic-error-text)', display: 'flex', alignItems: 'baseline', gap: '8px' }}>
            <span>₹15.0K</span> <span style={{ fontSize: '14px', color: '#b91c1c', fontWeight: '600' }}>(1 Alert)</span>
          </div>
        </div>
        <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '24px', border: '1px solid var(--border-medium)', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', right: '20px', top: '24px', opacity: 0.1 }}><RefreshCw size={40} /></div>
          <p style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-muted)', margin: '0 0 8px 0', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Retry Queue Backlog</p>
          <div style={{ fontSize: '28px', fontWeight: '800', color: '#d97706' }}>
            1 <span style={{ fontSize: '14px', color: 'var(--text-muted)', fontWeight: '500' }}>In Queue</span>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div style={{ display: 'flex', gap: 'var(--island-gap)', flex: 1, minHeight: 0, flexWrap: 'wrap' }}>
        
        {/* Sidebar Nav */}
        <div style={{ width: '260px', backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)', padding: '20px 16px', display: 'flex', flexDirection: 'column', gap: '4px', flexShrink: 0, flexGrow: 1 }}>
          <h3 style={{ fontSize: '11px', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '16px', paddingLeft: '12px' }}>Operational Queues</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', flexWrap: 'wrap', width: '100%' }}>
            {tabs.map(tab => {
               const isErrorTab = tab.id === 'Failed' || tab.id === 'In Retry';
               const isSelected = activeTab === tab.id;
               return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  style={{
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '14px 12px', borderRadius: '10px', border: 'none',
                    backgroundColor: isSelected ? 'var(--primary-light)' : 'transparent',
                    color: isSelected ? 'var(--primary-blue)' : 'var(--text-muted)',
                    cursor: 'pointer', transition: 'all 0.2s', fontWeight: isSelected ? '700' : '500',
                    textAlign: 'left', width: '100%'
                  }}
                  onMouseOver={(e) => { if (!isSelected) { e.currentTarget.style.backgroundColor = 'var(--bg-color)'; e.currentTarget.style.color = 'var(--text-main)'; } }}
                  onMouseOut={(e) => { if (!isSelected) { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = 'var(--text-muted)'; } }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>{tab.icon} {tab.label}</div>
                  {(tab.count > 0 || (isErrorTab && isSelected)) && (
                    <span style={{ 
                      backgroundColor: isSelected ? 'var(--primary-blue)' : (isErrorTab ? 'var(--semantic-error-bg)' : 'var(--bg-color)'), 
                      color: isSelected ? 'white' : (isErrorTab ? 'var(--semantic-error-text)' : 'var(--text-main)'), 
                      padding: '2px 8px', borderRadius: '12px', fontSize: '11px', fontWeight: '800' 
                    }}>
                      {tab.count || 0}
                    </span>
                  )}
                </button>
               );
            })}
          </div>
        </div>

        {/* Content Area */}
        <div style={{ flex: '1 1 500px', backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          
          {/* Active Tab Toolbar */}
          <div style={{ display: 'flex', padding: '16px 24px', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-light)', minHeight: '68px', backgroundColor: (activeTab === 'Pending' && selectedCount > 0) ? 'var(--primary-light)' : 'transparent', transition: 'background-color 0.2s', flexWrap: 'wrap', gap: '16px' }}>
            {activeTab === 'Pending' && selectedCount > 0 ? (
              <>
                <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                  <span style={{ fontSize: '14px', fontWeight: '700', color: 'var(--primary-blue)' }}>
                    {selectedCount} Payout{selectedCount > 1 && 's'} Selected (Total: ₹{new Intl.NumberFormat('en-IN').format(totalSelectedAmount)})
                  </span>
                  <button style={{ backgroundColor: 'var(--bg-color)', border: '1px solid rgba(62, 99, 221, 0.2)', color: 'var(--primary-blue)', cursor: 'pointer', fontSize: '12px', fontWeight: '700', padding: '6px 12px', borderRadius: '8px' }} onClick={toggleSelectAll}>Deselect All</button>
                </div>
                <button style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: 'var(--semantic-success-text)', color: '#101010', border: 'none', padding: '10px 24px', borderRadius: '10px', fontSize: '13px', fontWeight: '700', cursor: 'pointer', boxShadow: '0 4px 12px rgba(16, 185, 129, 0.2)' }}>
                  <Send size={16} /> Bulk Process via Gateway
                </button>
              </>
            ) : (
              <>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '10px', padding: '8px 16px', width: '320px', flexWrap: 'wrap' }}>
                  <Search size={16} color="var(--text-lighter)" />
                  <input type="text" placeholder="Search by Payout ID, Entity or Reference..." style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', fontSize: '13px', color: 'var(--text-main)' }} />
                </div>
                <button style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '8px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', color: 'var(--text-muted)', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>
                   <ListFilter size={16} /> Filter
                </button>
              </>
            )}
          </div>

          <div style={{ flex: 1, overflowY: 'auto', overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '1000px' }}>
              <thead style={{ position: 'sticky', top: 0, backgroundColor: 'var(--card-bg)', zIndex: 1, borderBottom: '1px solid var(--border-medium)' }}>
                <tr>
                  {activeTab === 'Pending' && (
                    <th style={{ padding: '16px 16px 16px 24px', width: '24px' }}>
                      <input type="checkbox" onChange={toggleSelectAll} checked={filteredPayouts.length > 0 && filteredPayouts.every(p => p.selected)} style={{ cursor: 'pointer', accentColor: 'var(--primary-blue)' }} />
                    </th>
                  )}
                  <th style={{ padding: activeTab === 'Pending' ? '16px 24px 16px 8px' : '16px 24px', fontSize: '11px', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Payout ID & Trigger Context</th>
                  <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Recipient & Financial Info</th>
                  <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Amount Breakdown</th>
                  <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>{activeTab === 'Failed' || activeTab === 'In Retry' ? 'Failure & Retry Status' : 'Approval & Timing'}</th>
                </tr>
              </thead>
              <tbody>
                {filteredPayouts.map(payout => (
                  <tr key={payout.id} onClick={() => setSelectedPayout(payout)} style={{ borderBottom: '1px solid var(--border-light)', backgroundColor: payout.selected ? 'var(--primary-light)' : 'transparent', cursor: 'pointer', transition: 'background-color 0.15s' }} onMouseOver={(e) => { if (!payout.selected) e.currentTarget.style.backgroundColor = 'var(--bg-color)' }} onMouseOut={(e) => { if (!payout.selected) e.currentTarget.style.backgroundColor = 'transparent' }}>
                    {activeTab === 'Pending' && (
                      <td style={{ padding: '16px 16px 16px 24px' }} onClick={(e) => e.stopPropagation()}>
                        <input type="checkbox" checked={payout.selected} onChange={(e) => toggleSelect(payout.id, e)} style={{ cursor: 'pointer', accentColor: 'var(--primary-blue)' }} />
                      </td>
                    )}
                    <td style={{ padding: activeTab === 'Pending' ? '16px 24px 16px 8px' : '20px 24px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        <span style={{ fontSize: '14px', fontWeight: '800', color: 'var(--text-main)' }}>{payout.id}</span>
                        <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--primary-blue)' }}>{payout.tripId}</span>
                        <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px', marginTop: '2px' }}>
                           <FileText size={12} /> {payout.triggeredBy}
                        </span>
                      </div>
                    </td>
                    <td style={{ padding: '20px 24px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                           <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-main)' }}>{payout.entityName}</span>
                           <span style={{ padding: '2px 6px', borderRadius: '4px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-light)', fontSize: '9px', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase' }}>{payout.entityType}</span>
                        </div>
                        <span style={{ fontSize: '13px', color: 'var(--text-muted)', fontFamily: 'monospace', fontWeight: '600', letterSpacing: '0.5px' }}>{payout.account}</span>
                        <span style={{ fontSize: '11px', color: 'var(--text-lighter)' }}>{payout.bankName}</span>
                      </div>
                    </td>
                    <td style={{ padding: '20px 24px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--text-muted)' }}><span style={{ minWidth: '80px' }}>Gross</span> <span>₹{new Intl.NumberFormat('en-IN').format(payout.gross)}</span></div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: 'var(--semantic-error-text)', paddingBottom: '4px', borderBottom: '1px solid var(--border-light)' }}><span style={{ minWidth: '80px' }}>Platform</span> <span>- ₹{new Intl.NumberFormat('en-IN').format(payout.fee)}</span></div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px', fontWeight: '800', color: 'var(--text-main)', paddingTop: '4px' }}><span>Net</span> <span style={{ color: 'var(--primary-blue)' }}>₹{new Intl.NumberFormat('en-IN').format(payout.net)}</span></div>
                      </div>
                    </td>
                    <td style={{ padding: '20px 24px' }}>
                        {(activeTab === 'Failed' || activeTab === 'In Retry') ? (
                           <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', alignItems: 'flex-start' }}>
                              <span style={{ padding: '4px 8px', borderRadius: '6px', fontSize: '11px', fontWeight: '700', backgroundColor: payout.status === 'Failed' ? 'var(--semantic-error-bg)' : 'var(--semantic-warning-bg)', color: payout.status === 'Failed' ? 'var(--semantic-error-text)' : '#a16207', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                                <AlertCircle size={12} /> {payout.status}
                              </span>
                              <span style={{ fontSize: '11px', color: 'var(--semantic-error-text)', fontWeight: '500', maxWidth: '200px' }}>{payout.failureReason}</span>
                              {payout.maxRetriesReached ? (
                                <span style={{ fontSize: '10px', color: '#b91c1c', fontWeight: '700', padding: '2px 6px', backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: '4px' }}>Max Retries Blocked</span>
                              ) : (
                                <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Retry {payout.retryCount}/3 • Next: {payout.nextRetry}</span>
                              )}
                           </div>
                        ) : (
                          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', alignItems: 'flex-start' }}>
                             <span style={{ padding: '4px 8px', borderRadius: '6px', fontSize: '11px', fontWeight: '700', backgroundColor: payout.status === 'Completed' ? 'var(--semantic-success-bg)' : 'var(--semantic-warning-bg)', color: payout.status === 'Completed' ? 'var(--semantic-success-text)' : '#a16207' }}>
                               {payout.status}
                             </span>
                             <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Init: {payout.triggeredAt}</span>
                             {payout.completedAt && <span style={{ fontSize: '11px', color: 'var(--semantic-success-text)', fontWeight: '500' }}>Cleared: {payout.completedAt}</span>}
                          </div>
                        )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            
            {filteredPayouts.length === 0 && (
               <div style={{ padding: '64px', textAlign: 'center', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
                <Activity size={40} color="var(--border-medium)" />
                <p style={{ fontSize: '15px', fontWeight: '600', color: 'var(--text-main)', margin: 0 }}>Queue is clear</p>
                <p style={{ fontSize: '13px', margin: 0 }}>No records found corresponding to the active view.</p>
              </div>
            )}
          </div>
        </div>

      </div>

      <PayoutDetailDrawer payout={selectedPayout} onClose={() => setSelectedPayout(null)} />
    </div>
  );
};

export default FinancePayoutsView;
