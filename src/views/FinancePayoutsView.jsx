import React, { useState } from 'react';
import { 
  Landmark, RefreshCw, Send, CheckCircle2, History, AlertCircle, 
  Download, FileText, XCircle
} from 'lucide-react';

const MOCK_PAYOUTS = [
  { id: 'PAY-8001', recipient: 'Singh Transport', account: 'HDFC Bank •••• 4422', amount: '₹12,400', status: 'Pending Approval', date: 'Ready', trigger: 'Trip Completion (TRP-99022)', selected: false },
  { id: 'PAY-8002', recipient: 'Mohammed Ali', account: 'SBI •••• 0011', amount: '₹2,400', status: 'Pending Approval', date: 'Ready', trigger: 'Advance Request', selected: false },
  { id: 'PAY-8003', recipient: 'ABC Logistics', account: 'ICICI •••• 9999', amount: '₹14,50,000', status: 'Completed', date: 'Mar 24', trigger: 'Weekly Settlement (Mar 17-23)' },
  { id: 'PAY-8004', recipient: 'SK Transport', account: 'Bank of Baroda •••• 1234', amount: '₹15,000', status: 'Failed Transfer', error: 'Invalid IFSC Code', date: 'Mar 22', trigger: 'Balance Withdrawal' },
];

const FinancePayoutsView = ({ userRole }) => {
  const [activeTab, setActiveTab] = useState('Pending');
  const [payouts, setPayouts] = useState(MOCK_PAYOUTS);

  const tabs = [
    { id: 'Pending', label: 'Pending Payouts', count: 2, icon: <Landmark size={16} /> },
    { id: 'Completed', label: 'Completed Transfers', icon: <History size={16} /> },
    { id: 'Failed', label: 'Retry Queue (Failed)', count: 1, icon: <RefreshCw size={16} /> }
  ];

  const toggleSelect = (id) => {
    setPayouts(prev => prev.map(p => p.id === id ? { ...p, selected: !p.selected } : p));
  };
  
  const toggleSelectAll = () => {
    const anyUnselected = filteredPayouts.some(p => !p.selected);
    setPayouts(prev => prev.map(p => filteredPayouts.find(fp => fp.id === p.id) ? { ...p, selected: anyUnselected } : p));
  };

  const filteredPayouts = payouts.filter(p => {
    if (activeTab === 'Pending') return p.status === 'Pending Approval';
    if (activeTab === 'Completed') return p.status === 'Completed';
    if (activeTab === 'Failed') return p.status === 'Failed Transfer';
    return true;
  });

  const selectedCount = filteredPayouts.filter(p => p.selected).length;
  const totalSelectedAmount = filteredPayouts.filter(p => p.selected)
    .reduce((sum, p) => sum + parseInt(p.amount.replace(/[^0-9]/g, '')), 0)
    .toLocaleString('en-IN'); // Basic mock formatting

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 'var(--island-gap)' }}>
      {/* Header */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '20px 24px',
        border: '1px solid var(--border-medium)', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        flexShrink: 0
      }}>
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>System Payouts</h1>
          <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: '4px 0 0 0' }}>Manage automated bank transfers, settlements, and failed route retries.</p>
        </div>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button style={{
            display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '8px',
            backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', color: 'var(--text-main)',
            fontSize: '13px', fontWeight: '600', cursor: 'pointer'
          }}>
            <Download size={16} /> Excel Report
          </button>
        </div>
      </div>

      {/* Main Container */}
      <div style={{ display: 'flex', gap: 'var(--island-gap)', flex: 1, minHeight: 0 }}>
        
        {/* Sidebar Nav */}
        <div style={{ width: '260px', backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)', padding: '16px', display: 'flex', flexDirection: 'column', gap: '4px', flexShrink: 0 }}>
          <h3 style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '16px', paddingLeft: '8px' }}>Queues</h3>
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 14px', borderRadius: '8px', border: 'none',
                backgroundColor: activeTab === tab.id ? 'var(--primary-light)' : 'transparent',
                color: activeTab === tab.id ? 'var(--primary-blue)' : 'var(--text-muted)',
                cursor: 'pointer', transition: 'all 0.2s', fontWeight: activeTab === tab.id ? '600' : '500',
                textAlign: 'left'
              }}
              onMouseOver={(e) => { if (activeTab !== tab.id) { e.currentTarget.style.backgroundColor = 'var(--bg-color)'; e.currentTarget.style.color = 'var(--text-main)'; } }}
              onMouseOut={(e) => { if (activeTab !== tab.id) { e.currentTarget.style.backgroundColor = 'transparent'; e.currentTarget.style.color = 'var(--text-muted)'; } }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>{tab.icon} {tab.label}</div>
              {tab.count > 0 && (
                <span style={{ 
                  backgroundColor: activeTab === tab.id ? 'var(--primary-blue)' : 'var(--bg-color)', 
                  color: activeTab === tab.id ? 'white' : 'var(--text-main)', 
                  padding: '2px 8px', borderRadius: '12px', fontSize: '11px', fontWeight: '700' 
                }}>
                  {tab.count}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Content Area */}
        <div style={{ flex: 1, backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
          
          {/* Active Tab Toolbar (Batch Actions) */}
          <div style={{ display: 'flex', padding: '16px 24px', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-light)', minHeight: '68px' }}>
            {activeTab === 'Pending' && selectedCount > 0 ? (
              <>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)', backgroundColor: 'var(--bg-color)', padding: '6px 12px', borderRadius: '20px' }}>
                    {selectedCount} Selected (₹{totalSelectedAmount})
                  </span>
                  <button style={{ backgroundColor: 'transparent', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', fontSize: '13px' }} onClick={toggleSelectAll}>Cancel</button>
                </div>
                <button style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: 'var(--semantic-success-text)', color: '#101010', border: 'none', padding: '8px 20px', borderRadius: '8px', fontSize: '13px', fontWeight: '700', cursor: 'pointer', boxShadow: '0 4px 12px rgba(16, 185, 129, 0.2)' }}>
                  <Send size={16} /> Push to Payment Gateway
                </button>
              </>
            ) : (
              <div style={{ display: 'flex', gap: '12px' }}>
                <span style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-main)' }}>{tabs.find(t => t.id === activeTab)?.label} Queue</span>
              </div>
            )}
          </div>

          <div style={{ flex: 1, overflowY: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead style={{ position: 'sticky', top: 0, backgroundColor: 'var(--card-bg)', zIndex: 1, borderBottom: '1px solid var(--border-medium)' }}>
                <tr>
                  {activeTab === 'Pending' && (
                    <th style={{ padding: '16px 16px 16px 24px', width: '24px' }}>
                      <input type="checkbox" onChange={toggleSelectAll} 
                             checked={filteredPayouts.length > 0 && filteredPayouts.every(p => p.selected)}
                             style={{ cursor: 'pointer', accentColor: 'var(--primary-blue)' }} />
                    </th>
                  )}
                  <th style={{ padding: activeTab === 'Pending' ? '16px 24px 16px 8px' : '16px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Payout ID & Trigger</th>
                  <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Recipient Entity</th>
                  <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Bank Details</th>
                  <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Transfer Amount</th>
                  {activeTab === 'Completed' && <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Date Cleared</th>}
                  {activeTab === 'Failed' && <th style={{ padding: '16px 24px', fontSize: '11px', fontWeight: '600', color: 'var(--semantic-error-text)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Failure Reason</th>}
                  {activeTab === 'Failed' && <th style={{ padding: '16px 24px', width: '40px' }}></th>}
                </tr>
              </thead>
              <tbody>
                {filteredPayouts.map(payout => (
                  <tr key={payout.id} style={{ borderBottom: '1px solid var(--border-light)', backgroundColor: payout.selected ? 'var(--primary-light)' : 'transparent', transition: 'background-color 0.15s' }}>
                    {activeTab === 'Pending' && (
                      <td style={{ padding: '16px 16px 16px 24px' }}>
                        <input type="checkbox" checked={payout.selected} onChange={() => toggleSelect(payout.id)} style={{ cursor: 'pointer', accentColor: 'var(--primary-blue)' }} />
                      </td>
                    )}
                    <td style={{ padding: activeTab === 'Pending' ? '16px 24px 16px 8px' : '16px 24px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
                        <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>{payout.id}</span>
                        <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                           <FileText size={10} /> {payout.trigger}
                        </span>
                      </div>
                    </td>
                    <td style={{ padding: '16px 24px', fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>{payout.recipient}</td>
                    <td style={{ padding: '16px 24px', fontSize: '13px', color: 'var(--text-muted)', fontFamily: 'monospace' }}>{payout.account}</td>
                    <td style={{ padding: '16px 24px', fontSize: '15px', fontWeight: '700', color: 'var(--text-main)' }}>{payout.amount}</td>
                    {activeTab === 'Completed' && <td style={{ padding: '16px 24px', fontSize: '13px', color: 'var(--text-muted)' }}><CheckCircle2 size={12} color="var(--semantic-success-text)" /> {payout.date}</td>}
                    {activeTab === 'Failed' && (
                      <td style={{ padding: '16px 24px' }}>
                        <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', backgroundColor: 'rgba(239, 68, 68, 0.1)', color: 'var(--semantic-error-text)', padding: '4px 8px', borderRadius: '4px', fontSize: '12px', fontWeight: '600' }}>
                          <AlertCircle size={12} /> {payout.error}
                        </div>
                      </td>
                    )}
                    {activeTab === 'Failed' && (
                      <td style={{ padding: '16px 24px', textAlign: 'right' }}>
                        <button style={{ display: 'flex', alignItems: 'center', gap: '6px', backgroundColor: 'transparent', border: '1px solid var(--border-medium)', padding: '6px 12px', borderRadius: '6px', color: 'var(--text-main)', fontSize: '12px', fontWeight: '500', cursor: 'pointer' }}>
                          <RefreshCw size={12} /> Retry Payout
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
            
            {filteredPayouts.length === 0 && (
               <div style={{ padding: '48px', textAlign: 'center', color: 'var(--text-muted)' }}>
                <p style={{ fontSize: '14px', fontWeight: '500' }}>No items in this queue.</p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default FinancePayoutsView;
