import React, { useState } from 'react';
import { Wallet, DollarSign, ArrowRightLeft, ShieldCheck, Download, CreditCard } from 'lucide-react';

const INITIAL_TRANSACTIONS = [
  { id: 'TXN-001', tripId: 'TRP-9021', type: 'Advance Payment', status: 'In Escrow', date: 'Oct 12, 2025', amount: 22500 },
  { id: 'TXN-002', tripId: 'TRP-8842', type: 'Final Settlement', status: 'Released', date: 'Sep 29, 2025', amount: 18000 },
  { id: 'TXN-003', tripId: 'TRP-8710', type: 'Advance Payment', status: 'Refunded', date: 'Sep 16, 2025', amount: 16000 }
];

const UserPayments = ({ userRole }) => {
  const isCompany = userRole === 'company';
  const [activeTab, setActiveTab] = useState('All Transactions');
  
  const filteredTransactions = INITIAL_TRANSACTIONS.filter(t => {
    if (activeTab === 'Escrow' && t.status !== 'In Escrow') return false;
    if (activeTab === 'Completed' && t.status !== 'Released') return false;
    return true;
  });

  const StatusBadge = ({ status }) => {
    let bg = 'var(--bg-color)', color = 'var(--text-muted)';
    if (status === 'In Escrow') { bg = 'var(--semantic-info-bg)'; color = 'var(--semantic-info-text)'; }
    if (status === 'Released') { bg = 'var(--semantic-success-bg)'; color = 'var(--semantic-success-text)'; }
    if (status === 'Refunded') { bg = 'var(--semantic-error-bg)'; color = 'var(--semantic-error-text)'; }
    
    return <span style={{ fontSize: '11px', fontWeight: '700', padding: '3px 10px', borderRadius: '20px', backgroundColor: bg, color: color }}>{status}</span>;
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: '24px' }}>
      
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '24px' }}>
        <div style={{ backgroundColor: 'var(--card-bg)', padding: '24px', borderRadius: '16px', border: '1px solid var(--border-medium)', boxShadow: 'var(--shadow-sm)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: 'var(--icon-bg-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <ShieldCheck size={24} color="var(--semantic-info-text)" />
            </div>
            <div>
              <div style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-muted)' }}>Total in Escrow</div>
              <div style={{ fontSize: '28px', fontWeight: '800', color: 'var(--text-main)' }}>₹22,500</div>
            </div>
          </div>
          <p style={{ fontSize: '12px', color: 'var(--text-lighter)', margin: 0 }}>Funds secured for ongoing trips.</p>
        </div>

        <div style={{ backgroundColor: 'var(--card-bg)', padding: '24px', borderRadius: '16px', border: '1px solid var(--border-medium)', boxShadow: 'var(--shadow-sm)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: 'var(--icon-bg-success)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Wallet size={24} color="var(--semantic-success-text)" />
            </div>
            <div>
              <div style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-muted)' }}>{isCompany ? 'Total Paid' : 'Total Earned'}</div>
              <div style={{ fontSize: '28px', fontWeight: '800', color: 'var(--text-main)' }}>₹1,45,000</div>
            </div>
          </div>
          <p style={{ fontSize: '12px', color: 'var(--text-lighter)', margin: 0 }}>Total successfully transferred.</p>
        </div>
      </div>

      <div style={{ flex: 1, backgroundColor: 'var(--card-bg)', borderRadius: '16px', border: '1px solid var(--border-medium)', display: 'flex', flexDirection: 'column', boxShadow: 'var(--shadow-sm)' }}>
        <div style={{ padding: '24px', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 4px 0' }}>Transactions & Escrow</h2>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: 0 }}>Manage advance and first settlements.</p>
          </div>
          <div style={{ display: 'flex', gap: '12px' }}>
            <button style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'transparent', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: '600', color: 'var(--text-main)', cursor: 'pointer' }}><Download size={14}/> Statement</button>
            {isCompany && <button style={{ padding: '8px 16px', borderRadius: '8px', border: 'none', backgroundColor: 'var(--primary-blue)', color: 'white', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}><CreditCard size={14}/> Add Funds</button>}
          </div>
        </div>

        <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border-medium)', display: 'flex', gap: '24px' }}>
          {['All Transactions', 'Escrow', 'Completed'].map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{ background: 'none', border: 'none', padding: '8px 0', fontSize: '14px', fontWeight: '600', color: activeTab === tab ? 'var(--primary-blue)' : 'var(--text-muted)', borderBottom: activeTab === tab ? '2px solid var(--primary-blue)' : '2px solid transparent', cursor: 'pointer' }}>{tab}</button>
          ))}
        </div>

        <div style={{ flex: 1, overflowY: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead style={{ backgroundColor: 'var(--bg-color)', position: 'sticky', top: 0 }}>
              <tr>
                <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)' }}>Transaction ID</th>
                <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)' }}>Trip Reference</th>
                <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)' }}>Type</th>
                <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)' }}>Amount</th>
                <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)' }}>Status</th>
                <th style={{ padding: '16px 24px', textAlign: 'right', fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map(txn => (
                <tr key={txn.id} style={{ borderBottom: '1px solid var(--border-light)' }}>
                  <td style={{ padding: '16px 24px', fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>{txn.id}<div style={{fontSize:'11px', color:'var(--text-lighter)', marginTop:'4px', fontWeight:'normal'}}>{txn.date}</div></td>
                  <td style={{ padding: '16px 24px', fontSize: '13px', color: 'var(--primary-blue)', fontWeight: '600', cursor: 'pointer' }}>{txn.tripId}</td>
                  <td style={{ padding: '16px 24px', fontSize: '13px', color: 'var(--text-main)' }}>{txn.type}</td>
                  <td style={{ padding: '16px 24px', fontSize: '14px', fontWeight: '700', color: 'var(--text-main)' }}>₹{txn.amount.toLocaleString('en-IN')}</td>
                  <td style={{ padding: '16px 24px' }}><StatusBadge status={txn.status} /></td>
                  <td style={{ padding: '16px 24px', textAlign: 'right' }}>
                    {isCompany && txn.status === 'In Escrow' && (
                      <button style={{ padding: '6px 12px', backgroundColor: 'var(--semantic-success-bg)', color: 'var(--semantic-success-text)', border: '1px solid var(--semantic-success-border)', borderRadius: '6px', fontSize: '12px', fontWeight: '600', cursor: 'pointer' }}>Release Payment</button>
                    )}
                    {txn.status !== 'In Escrow' && <span style={{ fontSize: '12px', color: 'var(--text-lighter)' }}>N/A</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default UserPayments;
