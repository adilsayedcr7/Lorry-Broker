import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { 
  Wallet, Building2, Truck, Users, Search, Download, 
  ArrowUpRight, ArrowDownRight, Activity, CreditCard,
  ShieldAlert, MoreVertical, ShieldCheck, Ban, CheckCircle2,
  X, History, Plus
} from 'lucide-react';

const MOCK_WALLETS = {
  companies: [
    { 
      id: 'C-1001', name: 'ABC Logistics PVT LTD', type: 'Company', kycStat: 'Verified', accStat: 'Active',
      bankStatus: 'Verified', bankAccount: '4422XXXXXX90', bankIfsc: 'HDFC0001234', bankUpi: null,
      balance: 1450000, escrow: 250000, pendingPayout: 12000,
      totalCredits: 9500000, totalDebits: 8050000, totalRefunds: 45000, totalFees: 180000,
      lastTxn: '2h ago',
      transactions: [
        { id: 'TXN-9011', time: '26 Mar 2026, 14:00', type: 'Load Deposit', amount: 50000, balance: 1450000, ref: 'PAY_REQ_9921', status: 'Success', by: 'System' },
        { id: 'TXN-9010', time: '25 Mar 2026, 18:30', type: 'Platform Fee Deduct', amount: -650, balance: 1400000, ref: 'SYS_FEE_TRP99', status: 'Success', by: 'System Engine' }
      ]
    },
    { 
      id: 'C-1002', name: 'FastFreight Corp', type: 'Company', kycStat: 'Pending', accStat: 'Restricted',
      bankStatus: 'Pending', bankAccount: '1111XXXXXX00', bankIfsc: 'SBIN0000300', bankUpi: null,
      balance: 820000, escrow: 0, pendingPayout: 0,
      totalCredits: 1200000, totalDebits: 380000, totalRefunds: 0, totalFees: 12000,
      lastTxn: '1d ago', transactions: []
    },
  ],
  transporters: [
    { 
      id: 'T-2041', name: 'Singh Transport', type: 'Transporter', kycStat: 'Verified', accStat: 'Active',
      bankStatus: 'Verified', bankAccount: '9988XXXXXX11', bankIfsc: 'ICIC0000123', bankUpi: 'singh@okicici',
      balance: 48500, escrow: 12400, pendingPayout: 8000,
      totalCredits: 345000, totalDebits: 296500, totalRefunds: 0, totalFees: 9000,
      lastTxn: '4h ago', transactions: []
    },
  ],
  drivers: [
    { 
      id: 'D-8001', name: 'Mohammed Ali', type: 'Driver', kycStat: 'Verified', accStat: 'Active',
      bankStatus: 'Failed', bankAccount: '3333XXXXXX22', bankIfsc: 'BARB0VJNXXX', bankUpi: null,
      balance: 2400, escrow: 0, pendingPayout: 0,
      totalCredits: 18000, totalDebits: 15600, totalRefunds: 0, totalFees: 800,
      lastTxn: '5d ago', transactions: []
    },
    { 
      id: 'D-8002', name: 'Surya K.', type: 'Driver', kycStat: 'Rejected', accStat: 'Suspended',
      bankStatus: 'Not Triggered', bankAccount: 'N/A', bankIfsc: 'N/A', bankUpi: null,
      balance: 400, escrow: 1000, pendingPayout: 0,
      totalCredits: 5000, totalDebits: 4600, totalRefunds: 0, totalFees: 100,
      lastTxn: '12d ago', transactions: []
    },
  ]
};

const MOCK_ESCROW = [
  { tripId: 'TRP-10144', company: 'ABC Logistics', transporter: 'Singh Transport', holdType: 'Advance Hold', amount: 12000, duration: '2 days', status: 'Pending POD' },
  { tripId: 'TRP-98821', company: 'FastFreight Corp', transporter: 'Rao Logistics', holdType: 'Final Settlement Hold', amount: 45000, duration: '1 day', status: 'Awaiting Bank Clear' },
  { tripId: 'TRP-99220', company: 'ABC Logistics', transporter: 'SK Trans', holdType: 'Dispute Frozen', amount: 8000, duration: '14 days', status: 'Dispute Active' },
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
        <MoreVertical size={16} color="var(--text-main)" />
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

const WalletDetailDrawer = ({ wallet, onClose }) => {
  if (!wallet) return null;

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
              <h2 style={{ fontSize: '24px', fontWeight: '800', color: 'var(--text-main)', margin: 0, letterSpacing: '-0.5px' }}>{wallet.name}</h2>
              <div style={{ padding: '4px 10px', border: '1px solid var(--border-medium)', borderRadius: '6px', fontSize: '11px', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '0.5px', color: 'var(--text-muted)' }}>{wallet.id}</div>
            </div>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
               <span style={{ fontSize: '11px', fontWeight: '700', padding: '2px 8px', borderRadius: '12px', backgroundColor: wallet.accStat === 'Active' ? 'var(--semantic-success-bg)' : 'var(--semantic-error-bg)', color: wallet.accStat === 'Active' ? 'var(--semantic-success-text)' : 'var(--semantic-error-text)' }}>{wallet.accStat} Account</span>
               <span style={{ fontSize: '11px', fontWeight: '700', padding: '2px 8px', borderRadius: '12px', backgroundColor: wallet.kycStat === 'Verified' ? 'rgba(52, 211, 153, 0.1)' : 'var(--bg-color)', color: wallet.kycStat === 'Verified' ? 'var(--semantic-success-text)' : 'var(--text-muted)' }}>{wallet.kycStat} KYC</span>
            </div>
          </div>
          <button onClick={onClose} style={{ width: '36px', height: '36px', borderRadius: '12px', backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><X size={18} color="var(--text-muted)" /></button>
        </div>

        {/* Content */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '24px', backgroundColor: 'var(--bg-color)' }}>
          {/* Summary KPIs */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: '16px', marginBottom: '32px' }}>
             <div style={{ backgroundColor: 'var(--primary-blue)', color: 'white', borderRadius: '16px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '8px', boxShadow: '0 4px 12px rgba(62, 99, 221, 0.2)' }}>
                <span style={{ fontSize: '12px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.5px', opacity: 0.8 }}>Available Balance</span>
                <span style={{ fontSize: '28px', fontWeight: '800' }}>₹{new Intl.NumberFormat('en-IN').format(wallet.balance)}</span>
             </div>
             <div style={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', borderRadius: '16px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Locked in Escrow</span>
                <span style={{ fontSize: '24px', fontWeight: '800', color: wallet.escrow > 0 ? '#d97706' : 'var(--text-main)' }}>₹{new Intl.NumberFormat('en-IN').format(wallet.escrow)}</span>
             </div>
             <div style={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', borderRadius: '16px', padding: '20px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Pending Payouts</span>
                <span style={{ fontSize: '24px', fontWeight: '800', color: 'var(--secondary-purple)' }}>₹{new Intl.NumberFormat('en-IN').format(wallet.pendingPayout)}</span>
             </div>
             <div style={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', borderRadius: '16px', padding: '20px', display: 'flex', flexDirection: 'column', justifyItems: 'center', alignItems: 'center' }}>
                 <p style={{ margin: '0 0 12px 0', fontSize: '11px', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Bank Verification</p>
                 {wallet.bankStatus === 'Verified' ? <ShieldCheck size={32} color="var(--semantic-success-text)" /> : wallet.bankStatus === 'Failed' ? <Ban size={32} color="var(--semantic-error-text)" /> : <Activity size={32} color="#f59e0b" />}
                 <span style={{ fontSize: '13px', fontWeight: '700', marginTop: '12px', color: wallet.bankStatus === 'Verified' ? 'var(--semantic-success-text)' : wallet.bankStatus === 'Failed' ? 'var(--semantic-error-text)' : '#d97706' }}>{wallet.bankStatus}</span>
             </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px', marginBottom: '32px' }}>
            <div style={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', borderRadius: '16px', padding: '24px' }}>
               <h4 style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-main)', textTransform: 'uppercase', letterSpacing: '0.5px', margin: '0 0 16px 0', display: 'flex', alignItems: 'center', gap: '8px' }}><History size={16} color="var(--text-muted)"/> Lifetime Summary</h4>
               <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                 <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}><span style={{ color: 'var(--text-muted)' }}>Total Credits (Loaded)</span> <span style={{ fontWeight: '600', color: 'var(--text-main)' }}>₹{new Intl.NumberFormat('en-IN').format(wallet.totalCredits)}</span></div>
                 <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}><span style={{ color: 'var(--text-muted)' }}>Total Debits (Spent/Withdrawn)</span> <span style={{ fontWeight: '600', color: 'var(--text-main)' }}>₹{new Intl.NumberFormat('en-IN').format(wallet.totalDebits)}</span></div>
                 <div style={{ borderTop: '1px dashed var(--border-medium)', margin: '4px 0' }} />
                 <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}><span style={{ color: 'var(--text-muted)' }}>Refunds Received</span> <span style={{ fontWeight: '600', color: 'var(--primary-blue)' }}>₹{new Intl.NumberFormat('en-IN').format(wallet.totalRefunds)}</span></div>
                 <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px' }}><span style={{ color: 'var(--text-muted)' }}>Platform Fees Assessed</span> <span style={{ fontWeight: '600', color: 'var(--semantic-error-text)' }}>₹{new Intl.NumberFormat('en-IN').format(wallet.totalFees)}</span></div>
               </div>
            </div>
            <div style={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', borderRadius: '16px', padding: '24px' }}>
               <h4 style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-main)', textTransform: 'uppercase', letterSpacing: '0.5px', margin: '0 0 16px 0', display: 'flex', alignItems: 'center', gap: '8px' }}><Building2 size={16} color="var(--text-muted)"/> Banking & Remittance</h4>
               <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                 <div>
                   <p style={{ margin: '0 0 4px 0', fontSize: '12px', color: 'var(--text-muted)' }}>Account Number</p>
                   <p style={{ margin: 0, fontSize: '14px', fontWeight: '600', fontFamily: 'monospace', letterSpacing: '0.5px', color: 'var(--text-main)' }}>{wallet.bankAccount}</p>
                 </div>
                 <div style={{ display: 'flex', gap: '32px' }}>
                   <div>
                     <p style={{ margin: '0 0 4px 0', fontSize: '12px', color: 'var(--text-muted)' }}>IFSC Route</p>
                     <p style={{ margin: 0, fontSize: '14px', fontWeight: '600', fontFamily: 'monospace', color: 'var(--text-main)' }}>{wallet.bankIfsc}</p>
                   </div>
                   {wallet.bankUpi && (
                     <div>
                       <p style={{ margin: '0 0 4px 0', fontSize: '12px', color: 'var(--text-muted)' }}>UPI Alias</p>
                       <p style={{ margin: 0, fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>{wallet.bankUpi}</p>
                     </div>
                   )}
                 </div>
               </div>
            </div>
          </div>

          <h4 style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-main)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
             Transaction History
             <button style={{ backgroundColor: 'transparent', border: '1px solid var(--border-medium)', padding: '6px 12px', borderRadius: '6px', fontSize: '12px', fontWeight: '600', color: 'var(--text-main)', cursor: 'pointer' }}>Export CSV</button>
          </h4>
          <div style={{ backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', borderRadius: '12px', overflow: 'hidden' }}>
             <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
               <thead style={{ backgroundColor: 'var(--bg-color)', borderBottom: '1px solid var(--border-medium)' }}>
                 <tr>
                   <th style={{ padding: '12px 16px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Time & ID</th>
                   <th style={{ padding: '12px 16px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Type</th>
                   <th style={{ padding: '12px 16px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Amount</th>
                   <th style={{ padding: '12px 16px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Balance After</th>
                   <th style={{ padding: '12px 16px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Reference</th>
                 </tr>
               </thead>
               <tbody>
                  {wallet.transactions && wallet.transactions.length > 0 ? wallet.transactions.map((t, idx) => (
                    <tr key={idx} style={{ borderBottom: '1px solid var(--border-light)' }}>
                      <td style={{ padding: '12px 16px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                          <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-main)' }}>{t.id}</span>
                          <span style={{ fontSize: '10px', color: 'var(--text-muted)' }}>{t.time}</span>
                        </div>
                      </td>
                      <td style={{ padding: '12px 16px', fontSize: '12px', fontWeight: '500', color: 'var(--text-main)' }}>{t.type}</td>
                      <td style={{ padding: '12px 16px', fontSize: '13px', fontWeight: '700', color: t.amount > 0 ? 'var(--semantic-success-text)' : 'var(--semantic-error-text)' }}>
                         {t.amount > 0 ? '+' : ''}₹{new Intl.NumberFormat('en-IN').format(t.amount)}
                      </td>
                      <td style={{ padding: '12px 16px', fontSize: '12px', fontFamily: 'monospace', color: 'var(--text-muted)' }}>₹{new Intl.NumberFormat('en-IN').format(t.balance)}</td>
                      <td style={{ padding: '12px 16px' }}>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                           <span style={{ fontSize: '11px', color: 'var(--primary-blue)', cursor: 'pointer' }}>{t.ref}</span>
                           <span style={{ fontSize: '10px', color: 'var(--text-lighter)' }}>{t.status}</span>
                        </div>
                      </td>
                    </tr>
                  )) : (
                    <tr>
                      <td colSpan={5} style={{ padding: '32px', textAlign: 'center', fontSize: '13px', color: 'var(--text-muted)' }}>No transactions found.</td>
                    </tr>
                  )}
               </tbody>
             </table>
          </div>

        </div>
        
        {/* Footer Admin Actions */}
        <div style={{ padding: '24px', backgroundColor: 'var(--card-bg)', borderTop: '1px solid var(--border-medium)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 16px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'transparent', color: 'var(--text-main)', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}><Plus size={16} /> Manual Credit Add</button>
            <button style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 16px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'transparent', color: 'var(--text-main)', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}><Ban size={16} /> Frame Debit (Deduct)</button>
          </div>
          <button style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 20px', borderRadius: '8px', border: 'none', backgroundColor: 'var(--semantic-error-bg)', color: 'var(--semantic-error-text)', fontSize: '13px', fontWeight: '700', cursor: 'pointer' }}>
             <ShieldAlert size={16} /> Freeze Master Wallet
          </button>
        </div>
      </div>
    </>
  );

  return createPortal(drawerContent, document.body);
};


const EscrowTable = () => (
  <div style={{ flex: 1, overflowY: 'auto', overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '800px' }}>
      <thead style={{ position: 'sticky', top: 0, backgroundColor: 'var(--card-bg)', zIndex: 1, borderBottom: '1px solid var(--border-medium)' }}>
        <tr>
          <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Linked Trip ID</th>
          <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Involved Entities</th>
          <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Escrow Context</th>
          <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Amount Held</th>
          <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Status</th>
        </tr>
      </thead>
      <tbody>
        {MOCK_ESCROW.map((escrow, idx) => (
          <tr key={idx} style={{ borderBottom: '1px solid var(--border-light)', cursor: 'pointer', transition: 'background-color 0.15s' }} onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-color)'} onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}>
            <td style={{ padding: '16px 24px', fontSize: '14px', fontWeight: '700', color: 'var(--primary-blue)' }}>{escrow.tripId}</td>
            <td style={{ padding: '16px 24px' }}>
               <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                 <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>{escrow.company}</span>
                 <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>via {escrow.transporter}</span>
               </div>
            </td>
            <td style={{ padding: '16px 24px' }}>
               <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                 <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>{escrow.holdType}</span>
                 <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Held for {escrow.duration}</span>
               </div>
            </td>
            <td style={{ padding: '16px 24px', fontSize: '15px', fontWeight: '800', color: '#d97706' }}>₹{new Intl.NumberFormat('en-IN').format(escrow.amount)}</td>
            <td style={{ padding: '16px 24px' }}>
               <span style={{ padding: '4px 10px', borderRadius: '12px', fontSize: '11px', fontWeight: '700', backgroundColor: escrow.status === 'Dispute Active' ? 'var(--semantic-error-bg)' : 'var(--bg-color)', color: escrow.status === 'Dispute Active' ? 'var(--semantic-error-text)' : 'var(--text-muted)' }}>
                 {escrow.status}
               </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const FinanceWalletsView = ({ userRole }) => {
  const [activeTab, setActiveTab] = useState('companies');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedWallet, setSelectedWallet] = useState(null);

  const tabs = [
    { id: 'companies', label: 'Company Wallets', icon: <Building2 size={16} /> },
    { id: 'transporters', label: 'Transporter Wallets', icon: <Truck size={16} /> },
    { id: 'drivers', label: 'Driver Wallets', icon: <Users size={16} /> },
    { id: 'escrow', label: 'Escrow Balance Overview', icon: <ShieldAlert size={16} /> }
  ];

  const handleAction = (label) => {
    // Stub
  }

  const renderTable = () => {
    if (activeTab === 'escrow') return <EscrowTable />;

    const data = MOCK_WALLETS[activeTab] || [];
    const filteredData = data.filter(w => 
      w.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      w.id.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
      <div style={{ flex: 1, overflowY: 'auto', overflowX: 'auto', WebkitOverflowScrolling: 'touch' }}>
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '1000px' }}>
          <thead style={{ position: 'sticky', top: 0, backgroundColor: 'var(--card-bg)', zIndex: 10, borderBottom: '1px solid var(--border-medium)' }}>
            <tr>
              <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Identity Overview</th>
              <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Liquidity Profile</th>
              <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Lifetime Activity Summary</th>
              <th style={{ padding: '16px 24px', width: '40px' }}></th>
            </tr>
          </thead>
          <tbody>
            {filteredData.map((wallet, idx) => (
              <tr key={idx} onClick={() => setSelectedWallet(wallet)} style={{ 
                borderBottom: '1px solid var(--border-light)', transition: 'background-color 0.15s', cursor: 'pointer'
              }}
              onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-color)'}
              onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                <td style={{ padding: '20px 24px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <span style={{ fontSize: '14px', fontWeight: '700', color: 'var(--text-main)' }}>{wallet.name}</span>
                      <span style={{ padding: '2px 6px', borderRadius: '4px', border: '1px solid var(--border-medium)', fontSize: '9px', fontWeight: '700', color: 'var(--text-muted)', textTransform: 'uppercase' }}>{wallet.type}</span>
                    </div>
                    <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--text-muted)' }}>{wallet.id}</span>
                    <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
                       <span style={{ fontSize: '10px', fontWeight: '700', padding: '2px 6px', borderRadius: '4px', backgroundColor: wallet.accStat === 'Active' ? 'var(--semantic-success-bg)' : 'var(--semantic-error-bg)', color: wallet.accStat === 'Active' ? 'var(--semantic-success-text)' : 'var(--semantic-error-text)' }}>{wallet.accStat} Acc</span>
                       <span style={{ fontSize: '10px', fontWeight: '700', padding: '2px 6px', borderRadius: '4px', backgroundColor: wallet.kycStat === 'Verified' ? 'var(--bg-color)' : 'var(--semantic-warning-bg)', color: wallet.kycStat === 'Verified' ? 'var(--text-muted)' : '#a16207' }}>KYC: {wallet.kycStat}</span>
                    </div>
                  </div>
                </td>
                <td style={{ padding: '20px 24px' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '6px', borderBottom: '1px solid var(--border-light)' }}>
                      <span style={{ fontSize: '12px', color: 'var(--text-muted)', minWidth: '90px' }}>Wallet Balance</span>
                      <span style={{ fontSize: '16px', fontWeight: '800', color: 'var(--text-main)' }}>₹{new Intl.NumberFormat('en-IN').format(wallet.balance)}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '11px', color: 'var(--text-muted)', minWidth: '90px' }}>Escrow Held</span>
                      <span style={{ fontSize: '13px', fontWeight: '700', color: wallet.escrow > 0 ? '#d97706' : 'var(--text-muted)' }}>₹{new Intl.NumberFormat('en-IN').format(wallet.escrow)}</span>
                    </div>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '11px', color: 'var(--text-muted)', minWidth: '90px' }}>Payout Q.</span>
                      <span style={{ fontSize: '13px', fontWeight: '700', color: wallet.pendingPayout > 0 ? 'var(--secondary-purple)' : 'var(--text-muted)' }}>₹{new Intl.NumberFormat('en-IN').format(wallet.pendingPayout)}</span>
                    </div>
                  </div>
                </td>
                <td style={{ padding: '20px 24px' }}>
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: '8px 16px', fontSize: '11px', color: 'var(--text-muted)' }}>
                    <span>Tot Loaded:</span><span style={{ fontWeight: '600', color: 'var(--text-main)' }}>₹{new Intl.NumberFormat('en-IN').format(wallet.totalCredits)}</span>
                    <span>Tot Spent:</span><span style={{ fontWeight: '600', color: 'var(--text-main)' }}>₹{new Intl.NumberFormat('en-IN').format(wallet.totalDebits)}</span>
                    <span>Fees Paid:</span><span style={{ fontWeight: '600', color: 'var(--semantic-error-text)' }}>₹{new Intl.NumberFormat('en-IN').format(wallet.totalFees)}</span>
                  </div>
                  <p style={{ margin: '8px 0 0 0', fontSize: '10px', color: 'var(--text-lighter)' }}>Last Active: {wallet.lastTxn}</p>
                </td>
                <td style={{ padding: '20px 24px', textAlign: 'right' }}>
                   <ActionDropdown actions={[
                     { label: 'View Deep Analytics', icon: <ArrowUpRight size={14} />, onClick: () => setSelectedWallet(wallet) },
                     { label: 'Export Transactions', icon: <Download size={14} /> },
                     { label: 'Manual Correction', icon: <ShieldAlert size={14} />, danger: true }
                   ]} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {filteredData.length === 0 && (
          <div style={{ padding: '48px', textAlign: 'center', color: 'var(--text-muted)' }}>
             <Wallet size={48} style={{ opacity: 0.2, marginBottom: '16px' }} />
             <p style={{ fontSize: '14px', fontWeight: '500' }}>No entities mapped to this ledger search query.</p>
          </div>
        )}
      </div>
    );
  };

  const isEscrowTab = activeTab === 'escrow';

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 'var(--island-gap)' }}>
      
      {/* Dynamic Top Cards based on Tab */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: 'var(--island-gap)', flexShrink: 0 }}>
        {isEscrowTab ? (
          <>
            <div style={{ backgroundColor: '#fffbeb', borderRadius: 'var(--card-radius)', border: '1px solid #fde68a', padding: '24px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '12px', fontWeight: '700', color: '#b45309', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Total Escrow Held</span>
                <Wallet size={18} color="#b45309" />
              </div>
              <div style={{ fontSize: '28px', fontWeight: '800', color: '#92400e' }}>₹23,18,500</div>
              <div style={{ fontSize: '12px', color: '#b45309', fontWeight: '500' }}>Aggregated across all global ledgers</div>
            </div>
            <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)', padding: '24px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Advance Holds</span>
              </div>
              <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--text-main)' }}>₹14,00,500</div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Load confirmation pending</div>
            </div>
            <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)', padding: '24px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Final Settlements</span>
              </div>
              <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--text-main)' }}>₹8,10,000</div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>POD verification pending</div>
            </div>
            <div style={{ backgroundColor: '#fef2f2', borderRadius: 'var(--card-radius)', border: '1px solid #fecaca', padding: '24px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '12px', fontWeight: '700', color: '#b91c1c', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Dispute Frozen</span>
                <ShieldAlert size={18} color="#b91c1c" />
              </div>
              <div style={{ fontSize: '24px', fontWeight: '800', color: '#991b1b' }}>₹1,08,000</div>
              <div style={{ fontSize: '12px', color: '#b91c1c', fontWeight: '600' }}>Locked until resolution</div>
            </div>
          </>
        ) : (
          <>
            <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)', padding: '24px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Total Escrow Balance</span>
                <div style={{ padding: '8px', backgroundColor: 'var(--bg-color)', borderRadius: '8px' }}><Wallet size={18} color="var(--primary-blue)" /></div>
              </div>
              <div style={{ fontSize: '28px', fontWeight: '800', color: 'var(--text-main)' }}>₹23,18,500</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: 'var(--semantic-success-text)' }}><ArrowUpRight size={14} /> +4.2% from last week</div>
            </div>

            <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)', padding: '24px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Currently In Transit</span>
                <div style={{ padding: '8px', backgroundColor: 'var(--bg-color)', borderRadius: '8px' }}><Truck size={18} color="#f59e0b" /></div>
              </div>
              <div style={{ fontSize: '28px', fontWeight: '800', color: 'var(--text-main)' }}>₹2,62,400</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: 'var(--text-muted)' }}>Locked against active trips</div>
            </div>

            <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)', padding: '24px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Pending Payouts</span>
                <div style={{ padding: '8px', backgroundColor: 'var(--bg-color)', borderRadius: '8px' }}><CreditCard size={18} color="var(--secondary-purple)" /></div>
              </div>
              <div style={{ fontSize: '28px', fontWeight: '800', color: 'var(--text-main)' }}>₹85,000</div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '4px', fontSize: '12px', color: 'var(--semantic-error-text)' }}>3 transfers failed processing</div>
            </div>
          </>
        )}
      </div>

      {/* Main Wallets Directory */}
      <div style={{ backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)', display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, overflow: 'hidden' }}>
        
        {/* Toolbar */}
        <div style={{ display: 'flex', padding: '16px 24px', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-light)', flexWrap: 'wrap', gap: '16px' }}>
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 16px', borderRadius: '10px',
                  backgroundColor: activeTab === tab.id ? 'var(--primary-light)' : 'transparent',
                  color: activeTab === tab.id ? 'var(--primary-blue)' : 'var(--text-muted)',
                  border: 'none', cursor: 'pointer', transition: 'all 0.2s', fontWeight: activeTab === tab.id ? '700' : '600',
                  fontSize: '13px'
                }}
                onMouseOver={(e) => { if (activeTab !== tab.id) { e.currentTarget.style.backgroundColor = 'var(--bg-color)'; e.currentTarget.style.color = 'var(--text-main)'; } }}
                onMouseOut={(e) => { if (activeTab !== tab.id) { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = 'var(--text-muted)'; } }}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px', padding: '8px 16px', width: '280px' }}>
              <Search size={14} color="var(--text-lighter)" />
              <input 
                type="text" placeholder={isEscrowTab ? "Search trip or company..." : "Search entity ID or name..."} value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                style={{ border: 'none', backgroundColor: 'transparent', outline: 'none', color: 'var(--text-main)', fontSize: '13px', width: '100%' }}
              />
            </div>
            <button style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '8px', backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', color: 'var(--text-main)', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>
              <Download size={16} /> Export
            </button>
          </div>
        </div>

        {renderTable()}

      </div>

      <WalletDetailDrawer wallet={selectedWallet} onClose={() => setSelectedWallet(null)} />
    </div>
  );
};

export default FinanceWalletsView;
