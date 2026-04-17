import React, { useState, useMemo } from 'react';
import { Search, Building, CheckCircle2, AlertCircle, XCircle, RotateCcw, AlertTriangle, IndianRupee, ShieldAlert, ListChecks, Filter, Download, PlusCircle, Clock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const TABS = [
  { id: 'All', label: 'All', icon: ListChecks },
  { id: 'Verified', label: 'Verified', icon: CheckCircle2 },
  { id: 'Pending', label: 'Pending', icon: Clock },
  { id: 'Failed', label: 'Failed', icon: XCircle },
  { id: 'Verification Blocked', label: 'Blocked', icon: ShieldAlert },
  { id: 'Mismatch Cases', label: 'Mismatch', icon: AlertTriangle },
  { id: 'Not Operating', label: 'Not Operating', icon: AlertCircle },
  { id: 'Manual Validation', label: 'Manual Validation', icon: IndianRupee },
];

const mockBankData = (() => {
  const data = [];
  const entities = ['Alpha Logistics', 'Vijay Nair', 'Karan Transport', 'Suresh Kumar', 'Delhivery Hub', 'Amit Singh', 'BlueDart Express', 'Ramesh Patel'];
  const statuses = ['Verified', 'Mismatch Cases', 'Pending', 'Failed', 'Manual Validation', 'Verification Blocked', 'Not Operating'];
  const bankNames = ['HDFC Bank', 'State Bank of India', 'ICICI Bank', 'Axis Bank', 'Punjab National Bank'];
  
  for (let i = 0; i < 48; i++) {
    const status = statuses[i % statuses.length];
    const trueName = entities[i % entities.length];
    data.push({
      id: `BNK-${1000 + i}`,
      entityName: trueName,
      mobile: `+91 98765${String(43210 + i).slice(-5)}`,
      bankReturnedName: ['Mismatch Cases', 'Failed'].includes(status) ? `${trueName.split(' ')[0]} X.` : trueName,
      bankName: bankNames[i % bankNames.length],
      status: status,
      lastAttempt: `2${4 + (i % 5)} Mar 2026, 10:${String(10 + (i % 45)).padStart(2, '0')} AM`,
      retryCount: status === 'Verification Blocked' ? 5 : (i % 4),
      account: `XXXX${8800 + i}`,
    });
  }
  return data;
})();

const getBadgeStyle = (status) => {
  switch (status) {
    case 'Verified': return { bg: 'var(--semantic-success-bg)', color: 'var(--semantic-success-text)' };
    case 'Pending': return { bg: 'var(--semantic-warning-bg)', color: 'var(--semantic-warning-text)' };
    case 'Mismatch Cases': case 'Manual Validation': return { bg: 'var(--semantic-warning-bg)', color: 'var(--semantic-warning-text)' };
    case 'Failed': case 'Verification Blocked': case 'Not Operating': return { bg: 'var(--semantic-error-bg)', color: 'var(--semantic-error-text)' };
    default: return { bg: 'var(--bg-color)', color: 'var(--text-muted)' };
  }
};

const BankVerificationView = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Pending');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIds, setSelectedIds] = useState([]);

  const filteredData = useMemo(() => {
    return mockBankData.filter(item => {
      if (activeTab !== 'All' && item.status !== activeTab) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return item.entityName.toLowerCase().includes(q) || item.account.includes(q) || item.mobile.includes(q);
      }
      return true;
    });
  }, [activeTab, searchQuery]);

  const kpis = {
    verified: mockBankData.filter(d => d.status === 'Verified').length,
    pending: mockBankData.filter(d => d.status === 'Pending').length,
    failed: mockBankData.filter(d => d.status === 'Failed' || d.status === 'Not Operating').length,
    blocked: mockBankData.filter(d => d.status === 'Verification Blocked').length,
    notLinked: 12, // Arbitrary mock number for Entities with No Bank Details
    mismatch: mockBankData.filter(d => d.status === 'Mismatch Cases').length,
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) setSelectedIds(filteredData.map(d => d.id));
    else setSelectedIds([]);
  };

  const toggleSelect = (id) => {
    if (selectedIds.includes(id)) setSelectedIds(selectedIds.filter(i => i !== id));
    else setSelectedIds([...selectedIds, id]);
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)', minWidth: 0, height: '100%' }}>
      
      {/* Header & KPIs */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '24px',
        boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexShrink: 0, flexWrap: 'wrap', gap: '16px'
      }}>
        <div style={{ flex: '1 1 auto', minWidth: '200px' }}>
          <h1 style={{ fontSize: 'var(--heading-xl)', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 4px 0', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Building size={28} color="var(--primary-blue)" /> Bank Verification
          </h1>
          <p style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)', margin: 0 }}>
            Automated Penny Drop tracking, IFSC validations, and manual risk escalations.
          </p>
        </div>
        
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          {[
            { label: 'Verified Accounts', val: kpis.verified, color: 'var(--semantic-success-text)', bg: 'var(--semantic-success-bg)' },
            { label: 'Pending', val: kpis.pending, color: 'var(--semantic-warning-text)', bg: 'var(--semantic-warning-bg)' },
            { label: 'Failed', val: kpis.failed, color: 'var(--semantic-error-text)', bg: 'var(--semantic-error-bg)' },
            { label: 'Blocked', val: kpis.blocked, color: 'var(--semantic-error-text)', bg: 'var(--semantic-error-bg)' },
            { label: 'Not Linked', val: kpis.notLinked, color: 'var(--text-muted)', bg: 'var(--bg-color)' },
            { label: 'Mismatch', val: kpis.mismatch, color: 'var(--semantic-info-text)', bg: 'var(--semantic-info-bg)' },
          ].map((k) => (
             <div key={k.label} style={{ padding: '12px 16px', borderRadius: '12px', backgroundColor: k.bg, border: `1px solid ${k.bg}`, display: 'flex', flexDirection: 'column', gap: '4px', minWidth: '90px' }}>
                <span style={{ fontSize: '11px', fontWeight: '600', color: k.color, textTransform: 'uppercase' }}>{k.label}</span>
                <span style={{ fontSize: '20px', fontWeight: '700', color: k.color }}>{k.val}</span>
             </div>
          ))}
        </div>
      </div>

      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', 
        boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
        display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0
      }}>
        
        {/* Bulk Actions Bar */}
        <div style={{ padding: '12px 16px', backgroundColor: 'var(--bg-color)', borderBottom: '1px solid var(--border-medium)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
           <div style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>
              {selectedIds.length} Selected
           </div>
           <div style={{ display: 'flex', gap: '12px' }}>
              <button style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', fontSize: '12px', fontWeight: '600', color: 'var(--text-main)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
                 <RotateCcw size={14}/> Bulk Retry Verification
              </button>
              <button style={{ padding: '8px 16px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', fontSize: '12px', fontWeight: '600', color: 'var(--text-main)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
                 <Download size={14}/> Bulk Export CSV
              </button>
           </div>
        </div>

        {/* Tabs */}
        <div style={{ 
          display: 'flex', padding: '0 16px', borderBottom: '1px solid var(--border-medium)',
          overflowX: 'auto', flexShrink: 0
        }}>
          {TABS.map(tab => {
            const isActive = activeTab === tab.id;
            const Icon = tab.icon;
            const count = tab.id === 'All' ? mockBankData.length : mockBankData.filter(d => d.status === tab.id).length;
            
            return (
              <button
                key={tab.id} onClick={() => setActiveTab(tab.id)}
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
                <span style={{ 
                  padding: '2px 8px', borderRadius: '12px', fontSize: '11px', fontWeight: '700',
                  backgroundColor: isActive ? 'var(--primary-light)' : 'var(--border-light)', color: isActive ? 'var(--primary-blue)' : 'var(--text-muted)'
                }}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Filters & Search */}
        <div style={{ padding: '16px 24px', borderBottom: '1px solid var(--border-light)', display: 'flex', gap: '16px', alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ 
            position: 'relative', width: '260px', display: 'flex', alignItems: 'center',
            backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px', padding: '8px 12px'
          }}>
            <Search size={16} color="var(--text-lighter)" />
            <input 
              type="text" placeholder="Search Entity, Mobile, Account..."
              value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
              style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', marginLeft: '8px', fontSize: '13px' }}
            />
          </div>

          <div style={{ height: '24px', width: '1px', backgroundColor: 'var(--border-medium)' }} />

          <select style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '12px', outline: 'none', backgroundColor: 'var(--card-bg)' }}>
             <option>All Failure Reasons</option>
             <option>Name Mismatch</option>
             <option>Invalid Account</option>
             <option>Gateway Error</option>
          </select>

          <select style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '12px', outline: 'none', backgroundColor: 'var(--card-bg)' }}>
             <option>Date Range: All</option>
             <option>Last 7 Days</option>
          </select>

          <select style={{ padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '12px', outline: 'none', backgroundColor: 'var(--card-bg)' }}>
             <option>Retry Count: All</option>
             <option>≥ 3 Retries</option>
          </select>
          
          <button style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '6px', padding: '8px 12px', borderRadius: '8px', border: '1px solid var(--border-medium)', fontSize: '12px', backgroundColor: 'var(--bg-color)', cursor: 'pointer' }}>
             <Filter size={14}/> Reset
          </button>
        </div>

        {/* Table Container */}
        <div style={{ flex: 1, overflow: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '1200px' }}>
            <thead style={{ backgroundColor: 'var(--card-bg)', borderBottom: '1px solid var(--border-medium)', position: 'sticky', top: 0, zIndex: 10 }}>
              <tr>
                <th style={{ padding: '16px 20px', width: '40px' }}>
                   <input type="checkbox" checked={selectedIds.length > 0 && selectedIds.length === filteredData.length} onChange={handleSelectAll} />
                </th>
                <th style={{ padding: '16px 12px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>#</th>
                <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Entity Info</th>
                <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Bank Returned Name & Info</th>
                <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Status / Retries</th>
                <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Last Attempt Date</th>
                <th style={{ padding: '16px 24px', textAlign: 'center', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map((row, index) => {
                const badge = getBadgeStyle(row.status);
                return (
                  <tr key={row.id} style={{ borderBottom: '1px solid var(--border-light)', backgroundColor: selectedIds.includes(row.id) ? 'var(--primary-light)' : 'transparent' }}>
                    <td style={{ padding: '16px 20px' }}>
                       <input type="checkbox" checked={selectedIds.includes(row.id)} onChange={() => toggleSelect(row.id)} />
                    </td>
                    <td style={{ padding: '16px 12px', fontSize: '13px', color: 'var(--text-muted)' }}>{index + 1}</td>
                    
                    <td style={{ padding: '16px 24px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)', cursor: 'pointer' }} onClick={() => navigate('/admin/bank-verification/detail')}>{row.entityName}</span>
                        <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{row.mobile}</span>
                      </div>
                    </td>

                    <td style={{ padding: '16px 24px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        <span style={{ fontSize: '14px', fontWeight: '600', color: row.status === 'Mismatch Cases' ? 'var(--semantic-error-text)' : 'var(--text-main)' }}>
                          {row.bankReturnedName}
                        </span>
                        <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{row.bankName}</span>
                      </div>
                    </td>

                    <td style={{ padding: '16px 24px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', alignItems: 'flex-start' }}>
                        <span style={{ padding: '4px 8px', borderRadius: '6px', fontSize: '11px', fontWeight: '700', backgroundColor: badge.bg, color: badge.color }}>
                          {row.status}
                        </span>
                        {row.retryCount > 0 && <span style={{ fontSize: '11px', color: row.retryCount >= 5 ? 'var(--semantic-error-text)' : 'var(--text-muted)', fontWeight: '600' }}>Retries: {row.retryCount}</span>}
                      </div>
                    </td>

                    <td style={{ padding: '16px 24px', fontSize: '13px', color: 'var(--text-main)' }}>
                      {row.lastAttempt}
                    </td>

                    <td style={{ padding: '16px 24px', textAlign: 'center' }}>
                      <div style={{ display: 'flex', gap: '8px', justifyContent: 'center' }}>
                        {row.status !== 'Verified' && row.status !== 'Verification Blocked' && (
                           <button style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', fontSize: '12px', fontWeight: '600', color: 'var(--text-main)', cursor: 'pointer' }}>
                             Retry Drop
                           </button>
                        )}
                        {['Mismatch Cases', 'Verification Blocked', 'Manual Validation'].includes(row.status) && (
                           <button style={{ padding: '6px 12px', borderRadius: '6px', border: 'none', backgroundColor: 'var(--primary-light)', fontSize: '12px', fontWeight: '600', color: 'var(--primary-blue)', cursor: 'pointer' }}>
                             Mark Valid
                           </button>
                        )}
                        <button onClick={() => navigate('/admin/bank-verification/detail')} style={{ padding: '6px 12px', borderRadius: '6px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', fontSize: '12px', fontWeight: '600', color: 'var(--text-main)', cursor: 'pointer' }}>
                          View
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filteredData.length === 0 && (
                <tr>
                  <td colSpan={7} style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
                    No bank verification items in this queue.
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
