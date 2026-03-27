import React, { useState, useMemo } from 'react';
import { Search, Building, CheckCircle2, AlertCircle, XCircle, RotateCcw, AlertTriangle, IndianRupee } from 'lucide-react';

const TABS = [
  { id: 'Penny Drop', label: 'Penny Drop Status', icon: IndianRupee },
  { id: 'Mismatch', label: 'Mismatch Cases', icon: AlertTriangle },
  { id: 'Re-Verification', label: 'Re-Verification required', icon: RotateCcw },
  { id: 'Not Operating', label: 'Not operating accounts', icon: XCircle },
  { id: 'Manual Validation', label: 'Manual Validation', icon: AlertCircle },
];

const mockBankData = [
  { id: 'BNK-1092', entity: 'Alpha Logistics', account: 'XXXX1122', ifsc: 'HDFC0001234', bankName: 'Alpha Logistics Pvt Ltd', matchName: 'Alpha Logistics', status: 'Success', tab: 'Penny Drop' },
  { id: 'BNK-1093', entity: 'Vijay Nair', account: 'XXXX3344', ifsc: 'SBIN0005678', bankName: 'V. Nair', matchName: 'Vijay Nair', status: 'Mismatch', tab: 'Mismatch' },
  { id: 'BNK-1094', entity: 'Karan Transport', account: 'XXXX5566', ifsc: 'ICIC0009012', bankName: 'Karan T.', matchName: 'Karan Transport', status: 'Re-Verify', tab: 'Re-Verification' },
  { id: 'BNK-1095', entity: 'Suresh Kumar', account: 'XXXX7788', ifsc: 'UTIB0003456', bankName: 'Account Closed', matchName: 'Suresh Kumar', status: 'Failed', tab: 'Not Operating' },
  { id: 'BNK-1096', entity: 'Delhivery Hub', account: 'XXXX9900', ifsc: 'PUNB0007890', bankName: 'Delhivery Ltd', matchName: 'Delhivery Hub', status: 'Flagged', tab: 'Manual Validation' },
  { id: 'BNK-1097', entity: 'Amit Singh', account: 'XXXX2211', ifsc: 'KKBK0002345', bankName: 'Amit S', matchName: 'Amit Singh', status: 'Mismatch', tab: 'Mismatch' },
];

const getStatusColor = (status) => {
  switch (status) {
    case 'Success': return { bg: 'var(--semantic-success-bg)', text: 'var(--semantic-success-text)' };
    case 'Mismatch': return { bg: 'var(--semantic-warning-bg)', text: 'var(--semantic-warning-text)' };
    case 'Re-Verify': return { bg: 'var(--semantic-info-bg)', text: 'var(--semantic-info-text)' };
    case 'Flagged': return { bg: 'var(--semantic-error-bg)', text: 'var(--semantic-error-text)' };
    case 'Failed': return { bg: 'var(--bg-color)', text: 'var(--text-muted)' };
    default: return { bg: 'var(--bg-color)', text: 'var(--text-muted)' };
  }
};

const BankVerificationView = () => {
  const [activeTab, setActiveTab] = useState('Penny Drop');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredData = useMemo(() => {
    return mockBankData.filter(item => {
      if (item.tab !== activeTab) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return item.entity.toLowerCase().includes(q) || item.account.includes(q) || item.id.toLowerCase().includes(q);
      }
      return true;
    });
  }, [activeTab, searchQuery]);

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)', minWidth: 0, height: '100%' }}>
      
      {/* Header */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '24px',
        boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexShrink: 0
      }}>
        <div>
          <h1 style={{ fontSize: 'var(--heading-xl)', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 4px 0', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Building size={28} color="var(--primary-blue)" /> Bank Verification
          </h1>
          <p style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)', margin: 0 }}>
            Automated Penny Drop tracking, IFSC validations, and manual risk escalations.
          </p>
        </div>
      </div>

      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', 
        boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
        display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0
      }}>
        
        {/* Tabs */}
        <div style={{ 
          display: 'flex', padding: '0 16px', borderBottom: '1px solid var(--border-medium)',
          overflowX: 'auto', flexShrink: 0
        }}>
          {TABS.map(tab => {
            const isActive = activeTab === tab.id;
            const Icon = tab.icon;
            
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '16px 16px', border: 'none', background: 'none', cursor: 'pointer',
                  fontSize: '14px', fontWeight: isActive ? '600' : '500',
                  color: isActive ? 'var(--primary-blue)' : 'var(--text-muted)',
                  borderBottom: isActive ? `2px solid var(--primary-blue)` : '2px solid transparent',
                  transition: 'all 0.2s', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: '8px'
                }}
              >
                <Icon size={16} color={isActive ? 'var(--primary-blue)' : 'var(--text-lighter)'} />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Search Bar */}
        <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border-light)' }}>
          <div style={{ 
            position: 'relative', width: '320px', display: 'flex', alignItems: 'center',
            backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px',
            padding: '8px 12px', transition: 'all 0.2s'
          }}>
            <Search size={16} color="var(--text-lighter)" />
            <input 
              type="text"
              placeholder="Search Entity Name, Account..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ 
                border: 'none', background: 'transparent', outline: 'none', width: '100%', 
                marginLeft: '8px', fontSize: '13px', color: 'var(--text-main)'
              }}
            />
          </div>
        </div>

        {/* Table Container */}
        <div style={{ flex: 1, overflow: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '900px' }}>
            <thead style={{ backgroundColor: 'var(--card-bg)', borderBottom: '1px solid var(--border-medium)', position: 'sticky', top: 0 }}>
              <tr>
                <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Req ID</th>
                <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Platform Entity</th>
                <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Account & IFSC</th>
                <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Bank Returned Name</th>
                <th style={{ padding: '16px 24px', textAlign: 'center', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>System Status</th>
                <th style={{ padding: '16px 24px', textAlign: 'center', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map(row => {
                const badgeStyle = getStatusColor(row.status);
                return (
                  <tr key={row.id} style={{ borderBottom: '1px solid var(--border-light)', transition: 'background-color 0.15s' }} onMouseOver={e => e.currentTarget.style.backgroundColor = 'var(--bg-color)'} onMouseOut={e => e.currentTarget.style.backgroundColor = 'transparent'}>
                    <td style={{ padding: '16px 24px', fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>{row.id}</td>
                    
                    <td style={{ padding: '16px 24px', fontSize: '14px', fontWeight: '500', color: 'var(--text-main)' }}>
                      {row.matchName}
                    </td>

                    <td style={{ padding: '16px 24px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)', letterSpacing: '1px' }}>{row.account}</span>
                        <span style={{ fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>{row.ifsc}</span>
                      </div>
                    </td>

                    <td style={{ padding: '16px 24px' }}>
                      {row.bankName === 'Account Closed' ? (
                         <span style={{ fontSize: '13px', color: 'var(--semantic-error-text)', fontWeight: '500' }}><XCircle size={12}/> Account Does Not Exist</span>
                      ) : (
                         <span style={{ fontSize: '14px', fontWeight: '500', color: row.status === 'Mismatch' ? 'var(--semantic-warning-text)' : 'var(--text-main)' }}>{row.bankName}</span>
                      )}
                    </td>

                    <td style={{ padding: '16px 24px', textAlign: 'center' }}>
                      <span style={{ padding: '4px 10px', borderRadius: '6px', fontSize: '11px', fontWeight: '700', backgroundColor: badgeStyle.bg, color: badgeStyle.text }}>
                        {row.status}
                      </span>
                    </td>

                    <td style={{ padding: '16px 24px', textAlign: 'center' }}>
                      {row.status === 'Success' ? (
                        <CheckCircle2 size={18} color="var(--semantic-success-text)" />
                      ) : row.status === 'Failed' ? (
                        <button style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid var(--semantic-error-bg)', backgroundColor: 'var(--semantic-error-bg)', fontSize: '12px', fontWeight: '600', color: 'var(--semantic-error-text)', cursor: 'pointer' }}>
                          Mark Invalid
                        </button>
                      ) : (
                        <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                           <button style={{ padding: '6px 12px', borderRadius: '6px', border: 'none', backgroundColor: 'var(--primary-blue)', fontSize: '12px', fontWeight: '600', color: 'white', cursor: 'pointer' }}>
                             Manual Approve
                           </button>
                           <button style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', fontSize: '12px', fontWeight: '600', color: 'var(--text-main)', cursor: 'pointer' }}>
                             Reject
                           </button>
                        </div>
                      )}
                    </td>

                  </tr>
                );
              })}
              {filteredData.length === 0 && (
                <tr>
                  <td colSpan={6} style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
                    No items in this queue.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
};

export default BankVerificationView;
