import React, { useState } from 'react';
import { 
  Undo2, RefreshCcw, HandCoins, ClipboardCheck, Search, Filter, 
  CheckCircle, XCircle, ArrowRight, FileText
} from 'lucide-react';

const MOCK_ITEMS = [
  { id: 'ADJ-1001', type: 'Refund Request', requestedBy: 'FastFreight Corp', amount: '₹1,500', reason: 'Driver arrived 4 hours late to pickup. Asking specific penalty refund.', status: 'Pending Review', date: '2h ago', relatedTrip: 'TRP-98842' },
  { id: 'ADJ-1002', type: 'Service Fee Refund', requestedBy: 'Lorry Support', amount: '₹480', reason: 'Platform bug resulted in double charge on commission.', status: 'Approved', date: 'Yesterday', relatedTrip: 'TRP-98801' },
  { id: 'ADJ-1003', type: 'Manual Adjustment', requestedBy: 'System Auto', amount: '-₹5,000', reason: 'Deduction for unauthorized route deviation by driver.', status: 'Applied', date: 'Mar 22', relatedTrip: 'TRP-98711' },
];

const CAT_COLORS = {
  'Refund Request': { bg: 'rgba(59, 130, 246, 0.1)', text: 'var(--primary-blue)' },
  'Service Fee Refund': { bg: 'rgba(245, 158, 11, 0.1)', text: '#f59e0b' },
  'Manual Adjustment': { bg: 'rgba(239, 68, 68, 0.1)', text: 'var(--semantic-error-text)' }
};

const FinanceRefundsView = ({ userRole }) => {
  const [activeTab, setActiveTab] = useState('pending');
  
  const tabs = [
    { id: 'pending', label: 'Action Queue', icon: <Undo2 size={16} /> },
    { id: 'history', label: 'Reason & Approval Log', icon: <ClipboardCheck size={16} /> }
  ];

  const pendingItems = MOCK_ITEMS.filter(i => i.status === 'Pending Review');
  const historyItems = MOCK_ITEMS.filter(i => i.status !== 'Pending Review');
  const displayItems = activeTab === 'pending' ? pendingItems : historyItems;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 'var(--island-gap)' }}>
      {/* Header */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '20px 24px',
        border: '1px solid var(--border-medium)', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        flexShrink: 0
      }}>
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>Refunds & Adjustments</h1>
          <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: '4px 0 0 0' }}>Supervisor queue for resolving financial disputes and manual ledger corrections.</p>
        </div>
        <button style={{
          display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '8px',
          backgroundColor: 'var(--primary-blue)', border: 'none', color: 'white',
          fontSize: '13px', fontWeight: '600', cursor: 'pointer', boxShadow: '0 4px 12px rgba(59, 130, 246, 0.25)'
        }}>
          + New Manual Adjustment
        </button>
      </div>

      {/* Main View Area */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)',
        display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0, overflow: 'hidden'
      }}>
        
        {/* Toolbar */}
        <div style={{ display: 'flex', padding: '16px 24px', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-light)' }}>
          <div style={{ display: 'flex', gap: '8px' }}>
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '8px',
                  backgroundColor: activeTab === tab.id ? 'var(--primary-light)' : 'transparent',
                  color: activeTab === tab.id ? 'var(--primary-blue)' : 'var(--text-muted)',
                  border: 'none', cursor: 'pointer', transition: 'all 0.2s', fontWeight: activeTab === tab.id ? '600' : '500'
                }}
              >
                {tab.icon} {tab.label}
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: '12px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px', padding: '8px 16px', width: '280px' }}>
              <Search size={14} color="var(--text-lighter)" />
              <input type="text" placeholder="Search by Entity or Trip ID..." style={{ border: 'none', backgroundColor: 'transparent', outline: 'none', color: 'var(--text-main)', fontSize: '13px', width: '100%' }} />
            </div>
            <button style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '8px', backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)', color: 'var(--text-main)', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>
              <Filter size={16} /> Filters
            </button>
          </div>
        </div>

        {/* Action Grid */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
          {displayItems.map((item, idx) => (
            <div key={idx} style={{ 
              backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '12px', padding: '20px',
              display: 'flex', flexDirection: 'column', gap: '16px'
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <div style={{ 
                    backgroundColor: CAT_COLORS[item.type].bg, color: CAT_COLORS[item.type].text,
                    padding: '6px 12px', borderRadius: '6px', fontSize: '12px', fontWeight: '700' 
                  }}>
                    {item.type}
                  </div>
                  <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{item.date}</span>
                  <span style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <FileText size={12} /> {item.id}
                  </span>
                </div>
                <div style={{ fontSize: '20px', fontWeight: '700', color: item.amount.includes('-') ? 'var(--semantic-error-text)' : 'var(--text-main)' }}>
                  {item.amount}
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '24px' }}>
                <div>
                  <h4 style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', margin: '0 0 6px 0' }}>Requested By</h4>
                  <p style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)', margin: 0 }}>{item.requestedBy}</p>
                  
                  <h4 style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', margin: '16px 0 6px 0' }}>Related Trip</h4>
                  <p style={{ fontSize: '14px', fontWeight: '600', color: 'var(--primary-blue)', margin: 0, cursor: 'pointer' }}>{item.relatedTrip}</p>
                </div>
                <div>
                  <h4 style={{ fontSize: '11px', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px', margin: '0 0 6px 0' }}>Reason for Adjustment</h4>
                  <p style={{ fontSize: '14px', color: 'var(--text-main)', margin: 0, lineHeight: '1.5' }}>{item.reason}</p>
                </div>
              </div>

              {activeTab === 'pending' ? (
                <div style={{ display: 'flex', gap: '12px', paddingTop: '16px', borderTop: '1px solid var(--border-light)' }}>
                  <input type="text" placeholder="Mandatory Reviewer Notes..." style={{ flex: 1, backgroundColor: 'transparent', border: '1px solid var(--border-medium)', borderRadius: '8px', padding: '10px 14px', color: 'var(--text-main)', fontSize: '13px', outline: 'none' }} />
                  <button style={{ backgroundColor: 'transparent', border: '1px solid var(--semantic-error-text)', color: 'var(--semantic-error-text)', padding: '10px 24px', borderRadius: '8px', fontSize: '13px', fontWeight: '600', cursor: 'pointer', display: 'flex', gap: '6px', alignItems: 'center' }}>
                    <XCircle size={14} /> Deny Match
                  </button>
                  <button style={{ backgroundColor: 'var(--semantic-success-text)', border: 'none', color: '#101010', padding: '10px 24px', borderRadius: '8px', fontSize: '13px', fontWeight: '700', cursor: 'pointer', display: 'flex', gap: '6px', alignItems: 'center' }}>
                    <CheckCircle size={14} /> Approve & Post
                  </button>
                </div>
              ) : (
                <div style={{ paddingTop: '16px', borderTop: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  <span style={{ fontSize: '13px', fontWeight: '600', color: item.status === 'Approved' ? 'var(--semantic-success-text)' : 'var(--text-muted)' }}>
                    Resolution: {item.status}
                  </span>
                  <button style={{ display: 'flex', alignItems: 'center', gap: '6px', backgroundColor: 'transparent', border: 'none', color: 'var(--text-muted)', fontSize: '13px', fontWeight: '500', cursor: 'pointer' }}>
                    View Ledger Entry <ArrowRight size={14} />
                  </button>
                </div>
              )}
            </div>
          ))}
          {displayItems.length === 0 && (
             <div style={{ padding: '48px', textAlign: 'center', color: 'var(--text-muted)' }}>
              <Undo2 size={48} style={{ opacity: 0.2, marginBottom: '16px' }} />
              <p style={{ fontSize: '14px', fontWeight: '500' }}>No items in this queue.</p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default FinanceRefundsView;
