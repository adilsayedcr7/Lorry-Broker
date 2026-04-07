import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { 
  BarChart4, SlidersHorizontal, Map, Flame, CalendarRange, 
  Fuel, Search, Download, Filter, CheckCircle2, Clock, 
  AlertTriangle, XCircle, ShieldAlert, DollarSign, ArrowRight,
  ArrowUpRight, CornerDownRight, Settings2, Code, X, Activity, CreditCard
} from 'lucide-react';

const MOCK_TRANSACTIONS = [
  { 
    id: 'TXN-9092', ref: 'TRP-99021', type: 'Final Settlement', amount: 48500, feeDeducted: 1500,
    party: 'ABC Logistics', partyType: 'Company',
    date: '24 Mar 2026, 14:00', status: 'Cleared',
    method: 'Net Banking (NEFT)', gatewayRef: 'RZR_pay_4291x', errorCode: null, failReason: null,
    initiatedBy: 'System Engine', onHoldReason: null,
    payload: {
      "gateway": "Razorpay",
      "event": "transfer.processed",
      "settlement_id": "setl_F3P2G2424",
      "utr": "SBIN0221345991",
      "fees": 0,
      "tax": 0
    },
    auditLog: [
      { time: '24 Mar 2026, 10:00', action: 'Transfer Initiated', by: 'System Engine' },
      { time: '24 Mar 2026, 14:00', action: 'Bank Clearing Confirmed', by: 'Gateway Webhook' }
    ]
  },
  { 
    id: 'TXN-9093', ref: 'TRP-99022', type: 'Pending Settlement', amount: 12400, feeDeducted: 0,
    party: 'Singh Transport', partyType: 'Transporter',
    date: '24 Mar 2026, 09:15', status: 'Pending',
    method: 'Wallet Credit', gatewayRef: 'INT_WLT_99', errorCode: null, failReason: null,
    initiatedBy: 'Admin - Rajesh', onHoldReason: null, payload: null,
    auditLog: [
      { time: '24 Mar 2026, 09:15', action: 'Settlement Queued', by: 'Admin - Rajesh' }
    ]
  },
  { 
    id: 'TXN-9094', ref: 'TRP-99023', type: 'On-Hold Settlements', amount: 22100, feeDeducted: 0,
    party: 'FastFreight Corp', partyType: 'Company',
    date: '23 Mar 2026, 16:30', status: 'On-Hold',
    method: 'Bank Transfer', gatewayRef: null, errorCode: null, failReason: null,
    initiatedBy: 'System Risk Engine', onHoldReason: 'Fraud Flag: Irregular Invoice Signature', payload: null,
    auditLog: [
      { time: '23 Mar 2026, 16:30', action: 'Fraud Flag Raised (Risk Level: High)', by: 'System Risk Engine' },
      { time: '23 Mar 2026, 16:31', action: 'Transaction Suspended', by: 'System Risk Engine' }
    ]
  },
  { 
    id: 'TXN-9095', ref: 'TRP-99020', type: 'Failed / Reversed', amount: 15000, feeDeducted: 0,
    party: 'SK Transport', partyType: 'Transporter',
    date: '22 Mar 2026, 11:00', status: 'Failed',
    method: 'UPI Transfer', gatewayRef: 'PAYU_F8821A', errorCode: 'U69', failReason: 'Beneficiary Bank Offline',
    initiatedBy: 'System Engine', onHoldReason: null, 
    payload: {
      "gateway": "PayU",
      "error_code": "U69",
      "error_desc": "REMITTER_BANK_UNAVAILABLE",
      "retry_eligible": true
    },
    auditLog: [
      { time: '22 Mar 2026, 11:00', action: 'Transfer Initiated via UPI', by: 'System Engine' },
      { time: '22 Mar 2026, 11:02', action: 'Gateway Failure Response', by: 'PayU Hook' }
    ]
  },
  { 
    id: 'TXN-9096', ref: 'INS-404', type: 'Insurance Transactions', amount: 50000, feeDeducted: 0,
    party: 'Reliance General', partyType: 'Insurance Partner',
    date: '21 Mar 2026, 08:30', status: 'Cleared',
    method: 'NEFT', gatewayRef: 'RZR_RX22', errorCode: null, failReason: null,
    initiatedBy: 'Finance Admin', onHoldReason: null, payload: null,
    auditLog: [
      { time: '21 Mar 2026, 08:30', action: 'Claim Paid Out', by: 'Reliance General Gateway' }
    ]
  },
  { 
    id: 'TXN-9097', ref: 'TRP-99021', type: 'Our Income', amount: 4850, feeDeducted: 0,
    party: 'Internal Revenue', partyType: 'System Account',
    date: '24 Mar 2026, 14:01', status: 'Cleared',
    method: 'Internal Transfer', gatewayRef: 'SYS_LEDGER_FWD', errorCode: null, failReason: null,
    initiatedBy: 'System Engine', onHoldReason: null, payload: null,
    auditLog: [
      { time: '24 Mar 2026, 14:01', action: 'Commission Auto-Redirected', by: 'System Engine' }
    ]
  },
  { 
    id: 'TXN-9098', ref: 'TRP-99110', type: 'Escrow Holds', amount: 65000, feeDeducted: 0,
    party: 'XYZ Shippers', partyType: 'Company',
    date: '24 Mar 2026, 18:00', status: 'Pending',
    method: 'Locked (Escrow)', gatewayRef: 'ESC_ACT_1', errorCode: null, failReason: null,
    initiatedBy: 'System Engine', onHoldReason: 'Awaiting Advance Release Validation', payload: null,
    auditLog: [
      { time: '24 Mar 2026, 18:00', action: 'Fund Locked to Escrow Wallet', by: 'System Engine' }
    ]
  }
];

const STATUS_ICONS = {
  'Cleared': <CheckCircle2 size={14} color="var(--semantic-success-text)" />,
  'Pending': <Clock size={14} color="#f59e0b" />,
  'On-Hold': <AlertTriangle size={14} color="var(--secondary-purple)" />,
  'Failed': <XCircle size={14} color="var(--semantic-error-text)" />
};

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


const PricingEngineDrawer = ({ isOpen, onClose, state, setState }) => {
  if (!isOpen) return null;
  return createPortal(
    <>
      <div onClick={onClose} style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(15, 23, 42, 0.4)', backdropFilter: 'blur(8px)', zIndex: 9998 }} />
      <div style={{ position: 'fixed', top: 0, bottom: 0, right: 0, width: '450px', backgroundColor: 'var(--card-bg)', boxShadow: '-12px 0 48px rgba(0,0,0,0.15)', zIndex: 9999, display: 'flex', flexDirection: 'column', borderLeft: '1px solid var(--border-medium)' }}>
        <div style={{ padding: '24px', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
             <h2 style={{ fontSize: '20px', fontWeight: '800', margin: '0 0 4px 0', display: 'flex', alignItems: 'center', gap: '8px' }}><SlidersHorizontal size={20} color="var(--primary-blue)" /> Trip Pricing Rules</h2>
             <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: 0 }}>Global modifiers applied to all active ledgers.</p>
          </div>
          <button onClick={onClose} style={{ width: '36px', height: '36px', borderRadius: '12px', border: 'none', background: 'var(--bg-color)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><X size={18} /></button>
        </div>
        <div style={{ flex: 1, padding: '24px', display: 'flex', flexDirection: 'column', gap: '32px', overflowY: 'auto' }}>
           
           <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <label style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '6px' }}><Map size={16} color="var(--text-muted)" /> Regional Matrix</label>
              <select style={{ backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', color: 'var(--text-main)', padding: '12px', borderRadius: '8px', fontSize: '14px', outline: 'none' }} value={state.region} onChange={e => setState({...state, region: e.target.value})}>
                <option>North-South Corridor</option>
                <option>East-West Corridor</option>
                <option>Golden Quadrilateral</option>
                <option>Hilly Terrain Routes</option>
              </select>
           </div>
           
           <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <label style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '6px' }}><Flame size={16} color="#f59e0b" /> Sub-Region Demand Map (x{state.demandMultiplier})</label>
              <input type="range" min="0.8" max="3.0" step="0.1" value={state.demandMultiplier} onChange={e => setState({...state, demandMultiplier: parseFloat(e.target.value)})} style={{ width: '100%', accentColor: '#f59e0b', cursor: 'pointer' }} />
              <div style={{display:'flex', justifyContent:'space-between', fontSize:'11px', color:'var(--text-muted)'}}><span>Low (0.8x)</span><span>High (3.0x)</span></div>
           </div>

           <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <label style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '6px' }}><CalendarRange size={16} color="var(--secondary-purple)" /> Active Seasonal Override (x{state.seasonalMultiplier.toFixed(1)})</label>
              <input type="range" min="1.0" max="2.0" step="0.1" value={state.seasonalMultiplier} onChange={e => setState({...state, seasonalMultiplier: parseFloat(e.target.value)})} style={{ width: '100%', accentColor: 'var(--secondary-purple)', cursor: 'pointer' }} />
           </div>

           <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <label style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-main)', display: 'flex', alignItems: 'center', gap: '6px', justifyContent: 'space-between' }}>
                 <div style={{display:'flex', alignItems:'center', gap:'6px'}}><Fuel size={16} color="var(--primary-blue)" /> Market Fuel Correction</div>
                 <span style={{ fontSize:'14px', color: state.fuelIndex > 0 ? 'var(--semantic-success-text)' : 'var(--text-main)' }}>{state.fuelIndex > 0 ? '+' : ''}{state.fuelIndex}%</span>
              </label>
              <input type="range" min="-10" max="20" step="0.5" value={state.fuelIndex} onChange={e => setState({...state, fuelIndex: parseFloat(e.target.value)})} style={{ width: '100%', accentColor: 'var(--primary-blue)', cursor: 'pointer' }} />
           </div>
           
        </div>
        <div style={{ padding: '24px', borderTop: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)' }}>
          <button style={{ width: '100%', padding: '14px', borderRadius: '10px', backgroundColor: 'var(--primary-blue)', color: 'white', border: 'none', fontSize: '14px', fontWeight: '700', cursor: 'pointer', boxShadow: '0 4px 16px rgba(62, 99, 221, 0.3)' }} onClick={onClose}>Update Pricing Matrix Globally</button>
        </div>
      </div>
    </>, document.body
  );
};


const TransactionDetailDrawer = ({ txn, onClose }) => {
  if (!txn) return null;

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
              <h2 style={{ fontSize: '24px', fontWeight: '800', color: 'var(--text-main)', margin: 0, letterSpacing: '-0.5px' }}>{txn.id}</h2>
              <div style={{ padding: '4px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.5px', 
                backgroundColor: txn.status === 'Cleared' ? 'var(--semantic-success-bg)' : txn.status === 'Failed' ? 'var(--semantic-error-bg)' : txn.status === 'Pending' ? '#fef3c7' : 'var(--primary-light)',
                color: txn.status === 'Cleared' ? 'var(--semantic-success-text)' : txn.status === 'Failed' ? 'var(--semantic-error-text)' : txn.status === 'Pending' ? '#b45309' : 'var(--primary-blue)'
              }}>
                {txn.status}
              </div>
            </div>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
               <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>{txn.type}</span>
               <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>• Reference Linked: <span style={{color:'var(--primary-blue)', cursor:'pointer'}}>{txn.ref}</span></span>
            </div>
          </div>
          <button onClick={onClose} style={{ width: '36px', height: '36px', borderRadius: '12px', backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><X size={18} color="var(--text-muted)" /></button>
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '24px', backgroundColor: 'var(--bg-color)' }}>
          {/* Numbers Grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '24px' }}>
             <div style={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', borderRadius: '12px', padding: '16px' }}>
                <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Transaction Value</span>
                <div style={{ fontSize: '24px', fontWeight: '800', color: 'var(--text-main)', marginTop: '8px' }}>₹{new Intl.NumberFormat('en-IN').format(txn.amount)}</div>
             </div>
             <div style={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', borderRadius: '12px', padding: '16px' }}>
                <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Fee Deducted</span>
                <div style={{ fontSize: '24px', fontWeight: '800', color: 'var(--semantic-error-text)', marginTop: '8px' }}>-₹{new Intl.NumberFormat('en-IN').format(txn.feeDeducted)}</div>
             </div>
             <div style={{ backgroundColor: '#f0fdf4', border: '1px solid #bbf7d0', borderRadius: '12px', padding: '16px' }}>
                <span style={{ fontSize: '12px', fontWeight: '700', color: '#166534', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Net to Entity</span>
                <div style={{ fontSize: '24px', fontWeight: '800', color: '#14532d', marginTop: '8px' }}>₹{new Intl.NumberFormat('en-IN').format(txn.amount - txn.feeDeducted)}</div>
             </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px', marginBottom: '24px' }}>
             {/* Counterparty & Routing */}
             <div style={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', borderRadius: '16px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <h4 style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-main)', textTransform: 'uppercase', letterSpacing: '0.5px', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}><Activity size={16} color="var(--text-muted)"/> Counterparty & Routing</h4>
                <div>
                   <p style={{ margin: '0 0 4px 0', fontSize: '12px', color: 'var(--text-muted)' }}>Target Entity</p>
                   <p style={{ margin: 0, fontSize: '14px', fontWeight: '700', color: 'var(--text-main)' }}>{txn.party} <span style={{ fontSize: '11px', fontWeight: '600', backgroundColor: 'var(--bg-color)', padding: '2px 6px', borderRadius: '4px', border: '1px solid var(--border-light)', color: 'var(--text-muted)' }}>{txn.partyType}</span></p>
                </div>
                <div>
                   <p style={{ margin: '0 0 4px 0', fontSize: '12px', color: 'var(--text-muted)' }}>Payment Channel</p>
                   <p style={{ margin: 0, fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>{txn.method}</p>
                </div>
                <div>
                   <p style={{ margin: '0 0 4px 0', fontSize: '12px', color: 'var(--text-muted)' }}>Initiation Context</p>
                   <p style={{ margin: 0, fontSize: '13px', color: 'var(--text-main)' }}>Triggered by: {txn.initiatedBy}</p>
                </div>
             </div>

             {/* Diagnostics */}
             <div style={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', borderRadius: '16px', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <h4 style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-main)', textTransform: 'uppercase', letterSpacing: '0.5px', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}><Code size={16} color="var(--text-muted)"/> Gateway Diagnostics</h4>
                {txn.gatewayRef && (
                  <div>
                    <p style={{ margin: '0 0 4px 0', fontSize: '12px', color: 'var(--text-muted)' }}>Gateway Reference ID</p>
                    <p style={{ margin: 0, fontSize: '13px', fontFamily: 'monospace', color: 'var(--text-main)', backgroundColor: 'var(--bg-color)', padding: '6px', borderRadius: '6px' }}>{txn.gatewayRef}</p>
                  </div>
                )}
                {txn.failReason && (
                   <div style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca', padding: '12px', borderRadius: '8px' }}>
                     <span style={{ fontSize: '11px', color: '#b91c1c', textTransform: 'uppercase', fontWeight: '700' }}>Error Context ({txn.errorCode})</span>
                     <p style={{ margin: '4px 0 0 0', fontSize: '13px', fontWeight: '600', color: '#991b1b' }}>{txn.failReason}</p>
                   </div>
                )}
                {txn.onHoldReason && (
                   <div style={{ backgroundColor: 'var(--primary-light)', border: '1px solid rgba(62,99,221,0.3)', padding: '12px', borderRadius: '8px' }}>
                     <span style={{ fontSize: '11px', color: 'var(--primary-blue)', textTransform: 'uppercase', fontWeight: '700' }}>On-Hold Reason</span>
                     <p style={{ margin: '4px 0 0 0', fontSize: '13px', fontWeight: '600', color: 'var(--primary-blue)' }}>{txn.onHoldReason}</p>
                   </div>
                )}
                {txn.payload && (
                   <div>
                     <p style={{ margin: '0 0 4px 0', fontSize: '12px', color: 'var(--text-muted)' }}>Raw Webhook Payload JSON</p>
                     <pre style={{ margin: 0, padding: '12px', backgroundColor: '#1e293b', color: '#e2e8f0', borderRadius: '8px', fontSize: '11px', overflowX: 'auto' }}>
                       {JSON.stringify(txn.payload, null, 2)}
                     </pre>
                   </div>
                )}
             </div>
          </div>

          <h4 style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-main)', marginBottom: '16px' }}>Sequential Audit Log</h4>
          <div style={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', borderRadius: '12px', overflow: 'hidden' }}>
             <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
               <thead style={{ backgroundColor: 'var(--bg-color)', borderBottom: '1px solid var(--border-medium)' }}>
                 <tr>
                   <th style={{ padding: '12px 16px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Timestamp</th>
                   <th style={{ padding: '12px 16px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Action Logged</th>
                   <th style={{ padding: '12px 16px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Source Actor</th>
                 </tr>
               </thead>
               <tbody>
                  {txn.auditLog.map((log, idx) => (
                    <tr key={idx} style={{ borderBottom: '1px solid var(--border-light)' }}>
                      <td style={{ padding: '12px 16px', fontSize: '12px', color: 'var(--text-muted)' }}>{log.time}</td>
                      <td style={{ padding: '12px 16px', fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>{log.action}</td>
                      <td style={{ padding: '12px 16px', fontSize: '12px', color: 'var(--text-muted)' }}>{log.by}</td>
                    </tr>
                  ))}
               </tbody>
             </table>
          </div>

        </div>
        
        {/* Footer Admin Actions */}
        <div style={{ padding: '24px', backgroundColor: 'var(--card-bg)', borderTop: '1px solid var(--border-medium)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <div style={{ display: 'flex', gap: '12px' }}>
            {txn.status === 'Failed' && <button style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 16px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'transparent', color: 'var(--text-main)', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}><RefreshCw size={16} /> Force Retry API</button>}
            {txn.status === 'Cleared' && <button style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 16px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'transparent', color: 'var(--text-main)', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}><CornerDownRight size={16} /> Initiate Reversal</button>}
            {(txn.status === 'Cleared' || txn.status === 'Pending') && <button style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 16px', borderRadius: '8px', border: '1px solid #fecaca', backgroundColor: '#fef2f2', color: 'var(--semantic-error-text)', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}><ShieldAlert size={16} /> Mark On-Hold</button>}
          </div>
          <button style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 24px', borderRadius: '8px', border: 'none', backgroundColor: 'var(--primary-blue)', color: 'white', fontSize: '13px', fontWeight: '700', cursor: 'pointer', boxShadow: '0 4px 12px rgba(62,99,221,0.2)' }}>
            <Download size={16} /> Download Full Receipt
          </button>
        </div>
      </div>
    </>
  );

  return createPortal(drawerContent, document.body);
};



const FinanceTransactionsView = () => {
  const [activeTab, setActiveTab] = useState('All Transactions');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTxn, setSelectedTxn] = useState(null);
  
  const [isPricingDrawerOpen, setIsPricingDrawerOpen] = useState(false);
  const [pricingState, setPricingState] = useState({
    region: 'North-South Corridor',
    demandMultiplier: 1.2,
    seasonalMultiplier: 1.0,
    fuelIndex: 2.5
  });

  const categories = [
    'All Transactions', 'Escrow Holds', 'Advance Releases', 'Final Settlements', 
    'Pending Settlements', 'On-Hold Settlements', 'Failed / Reversed', 
    'Insurance Transactions', 'Our Income'
  ];

  const filteredTxns = MOCK_TRANSACTIONS.filter(txn => {
    let matchCat = activeTab === 'All Transactions';
    if (!matchCat) matchCat = txn.type === activeTab;
    const matchSearch = String(txn.id).includes(searchQuery) || String(txn.ref).includes(searchQuery) || String(txn.party).toLowerCase().includes(searchQuery.toLowerCase());
    return matchCat && matchSearch;
  });

  // Calculate dynamic Sub-KPIs based on Tab
  const renderSubKPIs = () => {
    if (activeTab === 'Failed / Reversed') {
       return (
         <div style={{ backgroundColor: '#fef2f2', borderRadius: 'var(--card-radius)', border: '1px solid #fecaca', padding: '24px' }}>
            <p style={{ fontSize: '13px', fontWeight: '700', color: '#b91c1c', margin: '0 0 8px 0', textTransform: 'uppercase' }}>Filtered: Failed Total</p>
            <div style={{ fontSize: '28px', fontWeight: '800', color: '#7f1d1d' }}>₹15,000</div>
         </div>
       );
    }
    if (activeTab === 'Escrow Holds') {
       return (
         <div style={{ backgroundColor: '#fffbeb', borderRadius: 'var(--card-radius)', border: '1px solid #fde68a', padding: '24px' }}>
            <p style={{ fontSize: '13px', fontWeight: '700', color: '#b45309', margin: '0 0 8px 0', textTransform: 'uppercase' }}>Filtered: Escrow Volume</p>
            <div style={{ fontSize: '28px', fontWeight: '800', color: '#92400e' }}>₹65,000</div>
         </div>
       );
    }
    return null;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 'var(--island-gap)' }}>
      
      {/* Top Header Panel */}
      <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)', padding: '24px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0, flexWrap: 'wrap', gap: '16px' }}>
         <div>
            <h1 style={{ fontSize: '26px', fontWeight: '800', color: 'var(--text-main)', margin: '0 0 6px 0', letterSpacing: '-0.5px' }}>Transactions</h1>
            <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: 0 }}>Master ledger reporting showing all inflow, outflow, and held funds.</p>
         </div>
         <div style={{ display: 'flex', gap: '12px' }}>
            <button onClick={() => setIsPricingDrawerOpen(true)} style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 20px', borderRadius: '10px', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', border: '1px solid var(--border-medium)', fontSize: '14px', fontWeight: '700', cursor: 'pointer', transition: 'all 0.2s' }}>
                <SlidersHorizontal size={18} color="var(--primary-blue)" /> Trip Cost Adjustments
            </button>
            <button style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '12px 24px', borderRadius: '10px', backgroundColor: 'var(--primary-blue)', color: 'white', border: 'none', fontSize: '14px', fontWeight: '700', cursor: 'pointer', boxShadow: '0 4px 16px rgba(62, 99, 221, 0.3)' }}>
                <Download size={18} /> Export Filtered List
            </button>
         </div>
      </div>

      {/* KPI Stats Row (Global & Contextual) */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 'var(--island-gap)', flexShrink: 0 }}>
        <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)', padding: '24px' }}>
          <p style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-muted)', margin: '0 0 8px 0', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Global Value (Today)</p>
          <div style={{ fontSize: '28px', fontWeight: '800', color: 'var(--text-main)' }}>₹1,24,000</div>
        </div>
        <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)', padding: '24px' }}>
          <p style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-muted)', margin: '0 0 8px 0', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Total Txn Count</p>
          <div style={{ fontSize: '28px', fontWeight: '800', color: 'var(--text-main)' }}>1,432</div>
        </div>
        <div style={{ backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: 'var(--card-radius)', padding: '24px', display: 'flex', gap: '16px', alignItems: 'center' }}>
          <div style={{ padding: '12px', backgroundColor: '#fee2e2', borderRadius: '12px' }}><AlertTriangle size={24} color="#b91c1c"/></div>
          <div>
            <p style={{ fontSize: '13px', fontWeight: '700', color: '#c2410c', margin: '0 0 4px 0', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Action Required</p>
            <div style={{ fontSize: '22px', fontWeight: '800', color: '#9a3412', display: 'flex', alignItems: 'baseline', gap: '8px' }}>
              4 Failed/On-Hold
            </div>
          </div>
        </div>
        
        {/* Dynamic Space: either Escrow Default or Sub-KPI */}
        {renderSubKPIs() || (
           <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)', padding: '24px' }}>
             <p style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-muted)', margin: '0 0 8px 0', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Escrow Total Held</p>
             <div style={{ fontSize: '28px', fontWeight: '800', color: '#d97706' }}>₹23,18,500</div>
           </div>
        )}
      </div>

      {/* Main Directory Area */}
      <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)', display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, overflow: 'hidden' }}>
        
        {/* Tabs Track */}
        <div style={{ display: 'flex', borderBottom: '1px solid var(--border-light)', overflowX: 'auto', padding: '0 12px' }}>
           {categories.map(cat => (
             <button
               key={cat}
               onClick={() => setActiveTab(cat)}
               style={{
                 padding: '16px 16px', border: 'none', borderBottom: activeTab === cat ? '3px solid var(--primary-blue)' : '3px solid transparent',
                 backgroundColor: 'transparent', color: activeTab === cat ? 'var(--primary-blue)' : 'var(--text-muted)', cursor: 'pointer', transition: 'all 0.2s', fontWeight: activeTab === cat ? '700' : '600',
                 fontSize: '13px', whiteSpace: 'nowrap'
               }}
             >
               {cat}
             </button>
           ))}
        </div>

        {/* Toolbar */}
        <div style={{ display: 'flex', padding: '16px 24px', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-light)', flexWrap: 'wrap', gap: '16px' }}>
          <div style={{ display: 'flex', gap: '12px', flexShrink: 0, flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px', padding: '8px 16px', width: '320px' }}>
              <Search size={14} color="var(--text-lighter)" />
              <input 
                type="text" placeholder="Search Txn ID, Entity, or Trip Reference..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                style={{ border: 'none', backgroundColor: 'transparent', outline: 'none', color: 'var(--text-main)', fontSize: '13px', width: '100%' }}
              />
            </div>
            <button style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '8px', backgroundColor: 'transparent', border: '1px solid var(--border-medium)', color: 'var(--text-main)', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>
              <Filter size={14} /> Advanced Filters
            </button>
          </div>
        </div>

        <div style={{ flex: 1, overflowY: 'auto', overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '1100px' }}>
            <thead style={{ position: 'sticky', top: 0, backgroundColor: 'var(--card-bg)', zIndex: 1, borderBottom: '1px solid var(--border-medium)' }}>
              <tr>
                <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Transaction Trace</th>
                <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Counterparty</th>
                <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Financials</th>
                <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>State Pipeline</th>
                <th style={{ padding: '16px 24px', width: '40px' }}></th>
              </tr>
            </thead>
            <tbody>
              {filteredTxns.map((txn, idx) => (
                <tr key={idx} onClick={() => setSelectedTxn(txn)} style={{ borderBottom: '1px solid var(--border-light)', cursor: 'pointer', transition: 'background-color 0.15s' }} onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-color)'} onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>
                  <td style={{ padding: '20px 24px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <span style={{ fontSize: '14px', fontWeight: '800', color: 'var(--text-main)' }}>{txn.id}</span>
                        <span style={{ fontSize: '10px', fontWeight: '700', padding: '2px 6px', borderRadius: '4px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', color: 'var(--text-muted)', textTransform: 'uppercase' }}>{txn.type}</span>
                      </div>
                      <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{txn.date} | Link: <span style={{ color:'var(--primary-blue)', fontWeight: '600' }}>{txn.ref}</span></span>
                    </div>
                  </td>
                  <td style={{ padding: '20px 24px' }}>
                     <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                        <span style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-main)' }}>{txn.party}</span>
                        <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{txn.partyType}</span>
                     </div>
                  </td>
                  <td style={{ padding: '20px 24px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                       <div style={{ fontSize: '16px', fontWeight: '800', color: txn.type.includes('Our Income') ? 'var(--semantic-success-text)' : 'var(--text-main)' }}>
                          {txn.type.includes('Our Income') ? `+₹${new Intl.NumberFormat('en-IN').format(txn.amount)}` : `₹${new Intl.NumberFormat('en-IN').format(txn.amount)}`}
                       </div>
                       {txn.feeDeducted > 0 && <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--semantic-error-text)' }}>Fee: -₹{new Intl.NumberFormat('en-IN').format(txn.feeDeducted)}</span>}
                    </div>
                  </td>
                  <td style={{ padding: '20px 24px' }}>
                     <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', alignItems: 'flex-start' }}>
                        <span style={{ 
                          padding: '4px 10px', borderRadius: '12px', fontSize: '11px', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '0.5px', display: 'flex', alignItems: 'center', gap: '4px',
                          backgroundColor: txn.status === 'Cleared' ? 'var(--semantic-success-bg)' : txn.status === 'Failed' ? 'var(--semantic-error-bg)' : txn.status === 'Pending' ? '#fffbeb' : 'var(--primary-light)',
                          color: txn.status === 'Cleared' ? 'var(--semantic-success-text)' : txn.status === 'Failed' ? 'var(--semantic-error-text)' : txn.status === 'Pending' ? '#d97706' : 'var(--primary-blue)'
                        }}>
                           {STATUS_ICONS[txn.status]} {txn.status}
                        </span>
                        <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>via {txn.method}</span>
                     </div>
                  </td>
                  <td style={{ padding: '20px 24px', textAlign: 'right' }}>
                     <ActionDropdown actions={[
                       { label: 'View Deep Log', icon: <ArrowUpRight size={14} />, onClick: () => setSelectedTxn(txn) },
                       { label: 'Export Receipt', icon: <Download size={14} /> }
                     ]} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredTxns.length === 0 && (
            <div style={{ padding: '64px', textAlign: 'center', color: 'var(--text-muted)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
               <Search size={40} color="var(--border-medium)" />
               <p style={{ fontSize: '15px', fontWeight: '600', color: 'var(--text-main)', margin: 0 }}>No transactions match your constraints.</p>
               <p style={{ fontSize: '13px', margin: 0 }}>Try clearing search or viewing All Transactions.</p>
            </div>
          )}
        </div>
      </div>

      <TransactionDetailDrawer txn={selectedTxn} onClose={() => setSelectedTxn(null)} />
      <PricingEngineDrawer isOpen={isPricingDrawerOpen} onClose={() => setIsPricingDrawerOpen(false)} state={pricingState} setState={setPricingState} />
    </div>
  );
};

export default FinanceTransactionsView;
