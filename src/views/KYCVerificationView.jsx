import React, { useState, useMemo } from 'react';
import { Search, Filter, ShieldCheck, CheckCircle2, XCircle, Clock, RotateCcw, FileText, ChevronRight } from 'lucide-react';

const TABS = [
  { id: 'Pending Review', label: 'Pending Review (OCR Queue)', icon: Clock, color: 'var(--semantic-warning-text)', bg: 'var(--semantic-warning-bg)' },
  { id: 'Approved', label: 'Approved', icon: CheckCircle2, color: 'var(--semantic-success-text)', bg: 'var(--semantic-success-bg)' },
  { id: 'Rejected', label: 'Rejected', icon: XCircle, color: 'var(--semantic-error-text)', bg: 'var(--semantic-error-bg)' },
  { id: 'Re-submitted', label: 'Re-submitted', icon: RotateCcw, color: 'var(--semantic-info-text)', bg: 'var(--semantic-info-bg)' }
];

const ROLES = ['All', 'Company', 'Transporter', 'Driver'];

// Mock KYC Data
const generateMockKYC = () => {
  const data = [];
  const roles = ['Company', 'Transporter', 'Driver'];
  const names = ['Rahul Logistics', 'Karan Transport', 'Amit Singh', 'BlueDart Express', 'Vijay Nair', 'TCI Freight', 'Suresh Patel'];
  const statuses = ['Pending Review', 'Approved', 'Rejected', 'Re-submitted'];
  
  for (let i = 0; i < 48; i++) {
    const status = statuses[i % 4];
    data.push({
      id: `KYC-2026-${String(9001 + i).padStart(5, '0')}`,
      entityId: ['Company', 'Transporter'].includes(roles[i % 3]) ? `CMP-${1000 + i}` : `DRV-${8000 + i}`,
      name: names[i % names.length],
      role: roles[i % 3],
      dateApplied: `2${4 + (i % 5)} Mar 2026, 10:${String(10 + (i % 45)).padStart(2, '0')} AM`,
      status: status,
      ocrConfidence: status === 'Pending Review' ? 65 + (i * 7) % 35 : null,
      documents: ['Aadhaar', 'PAN', roles[i%3]==='Driver' ? 'Driving License' : 'GST Certificate']
    });
  }
  return data;
};

const mockData = generateMockKYC();

const KYCVerificationView = ({ onReviewKYC }) => {
  const [activeTab, setActiveTab] = useState('Pending Review');
  const [activeRole, setActiveRole] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredData = useMemo(() => {
    return mockData.filter(item => {
      if (item.status !== activeTab) return false;
      if (activeRole !== 'All' && item.role !== activeRole) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return item.name.toLowerCase().includes(q) || item.id.toLowerCase().includes(q);
      }
      return true;
    });
  }, [activeTab, activeRole, searchQuery]);

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)', minWidth: 0, height: '100%' }}>
      
      {/* Header */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '24px',
        boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexShrink: 0
      }}>
        <div>
          <h1 style={{ fontSize: 'var(--heading-xl)', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 4px 0', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <ShieldCheck size={28} color="var(--primary-blue)" /> KYC Verification
          </h1>
          <p style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)', margin: 0 }}>
            Manage identity verification queues and automated OCR processing results.
          </p>
        </div>
      </div>

      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', 
        boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
        display: 'flex', flexDirection: 'column', flex: 1, minHeight: 0
      }}>
        
        {/* Status Tabs */}
        <div style={{ 
          display: 'flex', padding: '0 16px', borderBottom: '1px solid var(--border-medium)',
          overflowX: 'auto', flexShrink: 0
        }}>
          {TABS.map(tab => {
            const isActive = activeTab === tab.id;
            const Icon = tab.icon;
            const count = mockData.filter(d => d.status === tab.id).length;
            
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: '16px 16px', border: 'none', background: 'none', cursor: 'pointer',
                  fontSize: '14px', fontWeight: isActive ? '600' : '500',
                  color: isActive ? tab.color : 'var(--text-muted)',
                  borderBottom: isActive ? `2px solid ${tab.color}` : '2px solid transparent',
                  transition: 'all 0.2s', whiteSpace: 'nowrap', display: 'flex', alignItems: 'center', gap: '8px'
                }}
              >
                <Icon size={16} color={isActive ? tab.color : 'var(--text-lighter)'} />
                {tab.label}
                <span style={{ 
                  padding: '2px 8px', borderRadius: '12px', fontSize: '11px', fontWeight: '700',
                  backgroundColor: isActive ? tab.bg : 'var(--bg-color)', color: isActive ? tab.color : 'var(--text-muted)'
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
            position: 'relative', width: '300px', display: 'flex', alignItems: 'center',
            backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px',
            padding: '8px 12px'
          }}>
            <Search size={16} color="var(--text-lighter)" />
            <input 
              type="text" placeholder="Search Request ID, Name..."
              value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
              style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', marginLeft: '8px', fontSize: '13px' }}
            />
          </div>

          <div style={{ height: '24px', width: '1px', backgroundColor: 'var(--border-medium)' }} />

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Filter Role:</span>
            {ROLES.map(role => (
              <button 
                key={role} onClick={() => setActiveRole(role)}
                style={{
                  padding: '6px 12px', borderRadius: '6px', fontSize: '12px', fontWeight: activeRole === role ? '600' : '500',
                  border: activeRole === role ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)',
                  backgroundColor: activeRole === role ? 'var(--primary-light)' : 'var(--card-bg)',
                  color: activeRole === role ? 'var(--primary-blue)' : 'var(--text-muted)',
                  cursor: 'pointer', transition: 'all 0.15s'
                }}
              >
                {role}
              </button>
            ))}
          </div>

        </div>

        {/* Table */}
        <div style={{ flex: 1, overflow: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '800px' }}>
            <thead style={{ backgroundColor: 'var(--card-bg)', borderBottom: '1px solid var(--border-medium)', position: 'sticky', top: 0, zIndex: 10 }}>
              <tr>
                <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Request Details</th>
                <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Entity Info</th>
                <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Date Applied</th>
                {activeTab === 'Pending Review' && (
                  <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>OCR Confidence</th>
                )}
                <th style={{ padding: '16px 24px', textAlign: 'center', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map(row => (
                <tr key={row.id} style={{ borderBottom: '1px solid var(--border-light)', transition: 'background-color 0.15s' }} onMouseOver={e => e.currentTarget.style.backgroundColor = 'var(--bg-color)'} onMouseOut={e => e.currentTarget.style.backgroundColor = 'transparent'}>
                  
                  <td style={{ padding: '16px 24px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>{row.id}</span>
                      <span style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        <FileText size={12}/> {row.documents.length} Docs Attached
                      </span>
                    </div>
                  </td>
                  
                  <td style={{ padding: '16px 24px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>{row.name}</span>
                      <span style={{ fontSize: '12px', color: 'var(--primary-blue)', fontWeight: '500' }}>{row.role} | {row.entityId}</span>
                    </div>
                  </td>

                  <td style={{ padding: '16px 24px', fontSize: '13px', color: 'var(--text-main)' }}>
                    {row.dateApplied}
                  </td>

                  {activeTab === 'Pending Review' && (
                    <td style={{ padding: '16px 24px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                        <div style={{ flex: 1, maxWidth: '100px', height: '6px', backgroundColor: 'var(--border-medium)', borderRadius: '3px', overflow: 'hidden' }}>
                          <div style={{ height: '100%', width: `${row.ocrConfidence}%`, backgroundColor: row.ocrConfidence > 80 ? 'var(--semantic-success-text)' : row.ocrConfidence > 60 ? 'var(--semantic-warning-text)' : 'var(--semantic-error-text)', borderRadius: '3px' }} />
                        </div>
                        <span style={{ fontSize: '13px', fontWeight: '600', color: row.ocrConfidence > 80 ? 'var(--semantic-success-text)' : row.ocrConfidence > 60 ? 'var(--semantic-warning-text)' : 'var(--semantic-error-text)' }}>
                          {row.ocrConfidence}%
                        </span>
                      </div>
                    </td>
                  )}

                  <td style={{ padding: '16px 24px', textAlign: 'center' }}>
                    <button 
                      onClick={() => onReviewKYC && onReviewKYC(row)}
                      style={{
                        padding: '8px 16px', borderRadius: '8px', border: '1px solid var(--border-medium)',
                        backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', fontSize: '13px', fontWeight: '600',
                        cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '6px',
                        boxShadow: 'var(--shadow-sm)', transition: 'all 0.2s'
                      }}
                      onMouseOver={e => { e.currentTarget.style.borderColor = 'var(--primary-blue)'; e.currentTarget.style.color = 'var(--primary-blue)'; }}
                      onMouseOut={e => { e.currentTarget.style.borderColor = 'var(--border-medium)'; e.currentTarget.style.color = 'var(--text-main)'; }}
                    >
                      {activeTab === 'Pending Review' ? 'Review Docs' : 'View Details'} <ChevronRight size={14} />
                    </button>
                  </td>

                </tr>
              ))}
              {filteredData.length === 0 && (
                <tr>
                  <td colSpan={5} style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
                    No KYC requests found matching the current filters.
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

export default KYCVerificationView;
