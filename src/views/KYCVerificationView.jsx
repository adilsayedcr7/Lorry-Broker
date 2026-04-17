import React, { useState, useMemo } from 'react';
import { Search, ShieldCheck, CheckCircle2, XCircle, Clock, RotateCcw, FileText, ChevronRight, Filter, Download, ListChecks, CheckSquare } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const TABS = [
  { id: 'All', label: 'All', icon: ListChecks, color: 'var(--text-main)', bg: 'var(--bg-color)' },
  { id: 'Pending Review', label: 'Pending Review', icon: Clock, color: 'var(--semantic-warning-text)', bg: 'var(--semantic-warning-bg)' },
  { id: 'Approved', label: 'Approved', icon: CheckCircle2, color: 'var(--semantic-success-text)', bg: 'var(--semantic-success-bg)' },
  { id: 'Rejected', label: 'Rejected', icon: XCircle, color: 'var(--semantic-error-text)', bg: 'var(--semantic-error-bg)' },
  { id: 'Re-submitted', label: 'Re-submitted', icon: RotateCcw, color: 'var(--semantic-info-text)', bg: 'var(--semantic-info-bg)' }
];

const ROLES = ['All', 'Company', 'Transporter', 'Driver'];
const METHODS = ['All', 'DigiLocker', 'Offline', 'Not Started'];

const generateMockKYC = () => {
  const data = [];
  const roles = ['Company', 'Transporter', 'Driver'];
  const names = ['Rahul Logistics', 'Karan Transport', 'Amit Singh', 'BlueDart Express', 'Vijay Nair', 'TCI Freight', 'Suresh Patel'];
  const methods = ['DigiLocker', 'Offline', 'Not Started', 'DigiLocker'];
  const statuses = ['Pending Review', 'Approved', 'Rejected', 'Re-submitted'];
  const reviewers = ['admin', 'manager_priya', 'unassigned'];
  
  for (let i = 0; i < 48; i++) {
    const status = statuses[i % 4];
    const role = roles[i % 3];
    data.push({
      id: `KYC-2026-${String(9001 + i).padStart(5, '0')}`,
      ticketId: `CON-26-${String(100+i)}`,
      entityId: ['Company', 'Transporter'].includes(role) ? `CMP-${1000 + i}` : `DRV-${8000 + i}`,
      name: names[i % names.length],
      role: role,
      mobile: `+91 98765${String(43210 + i).slice(-5)}`,
      contactPerson: role !== 'Driver' ? names[(i+1) % names.length] : names[i % names.length],
      method: methods[i % 4],
      dateApplied: `2${4 + (i % 5)} Mar 2026, 10:${String(10 + (i % 45)).padStart(2, '0')} AM`,
      status: status,
      daysPending: status === 'Pending Review' ? (i % 5) + 1 : 0,
      resubmissionCount: status === 'Re-submitted' ? (i % 3) + 1 : 0,
      reviewer: reviewers[i % 3],
      docCompleteness: i % 2 === 0 ? 'Full' : 'Partial',
      documents: ['Aadhaar', 'PAN', role==='Driver' ? 'Driving License' : 'GST Certificate']
    });
  }
  return data;
};

const mockData = generateMockKYC();

const KYCVerificationView = ({ onReviewKYC }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('Pending Review');
  const [activeRole, setActiveRole] = useState('All');
  const [activeMethod, setActiveMethod] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedIds, setSelectedIds] = useState([]);

  const filteredData = useMemo(() => {
    return mockData.filter(item => {
      if (activeTab !== 'All' && item.status !== activeTab) return false;
      if (activeRole !== 'All' && item.role !== activeRole) return false;
      if (activeMethod !== 'All' && item.method !== activeMethod) return false;
      if (searchQuery) {
        const q = searchQuery.toLowerCase();
        return item.name.toLowerCase().includes(q) || item.id.toLowerCase().includes(q) || item.mobile.includes(q) || item.ticketId.toLowerCase().includes(q);
      }
      return true;
    });
  }, [activeTab, activeRole, activeMethod, searchQuery]);

  const kpis = {
    pending: mockData.filter(d => d.status === 'Pending Review').length,
    approved: mockData.filter(d => d.status === 'Approved').length,
    rejected: mockData.filter(d => d.status === 'Rejected').length,
    resubmitted: mockData.filter(d => d.status === 'Re-submitted').length,
    avgApproval: '1.2 Days'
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
      
      {/* Header & KPI Cards */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '24px',
        boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexShrink: 0, flexWrap: 'wrap', gap: '16px'
      }}>
        <div style={{ flex: '1 1 auto', minWidth: '200px' }}>
          <h1 style={{ fontSize: 'var(--heading-xl)', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 4px 0', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <ShieldCheck size={28} color="var(--primary-blue)" /> KYC Verification
          </h1>
          <p style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)', margin: 0 }}>
            Manage identity verification queues, manual reviews, and automated OCR results.
          </p>
        </div>
        
        <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
          {[
            { label: 'Pending Review', val: kpis.pending, color: 'var(--semantic-warning-text)', bg: 'var(--semantic-warning-bg)' },
            { label: 'Approved', val: kpis.approved, color: 'var(--semantic-success-text)', bg: 'var(--semantic-success-bg)' },
            { label: 'Rejected', val: kpis.rejected, color: 'var(--semantic-error-text)', bg: 'var(--semantic-error-bg)' },
            { label: 'Re-submitted', val: kpis.resubmitted, color: 'var(--semantic-info-text)', bg: 'var(--semantic-info-bg)' },
            { label: 'Avg Approval', val: kpis.avgApproval, color: 'var(--text-main)', bg: 'var(--bg-color)' }
          ].map((k) => (
             <div key={k.label} style={{ padding: '12px 16px', borderRadius: '12px', backgroundColor: k.bg, border: `1px solid ${k.bg}`, display: 'flex', flexDirection: 'column', gap: '4px', minWidth: '110px' }}>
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
        
        {/* Status Tabs */}
        <div style={{ 
          display: 'flex', padding: '0 16px', borderBottom: '1px solid var(--border-medium)',
          overflowX: 'auto', flexShrink: 0
        }}>
          {TABS.map(tab => {
            const isActive = activeTab === tab.id;
            const Icon = tab.icon;
            const count = tab.id === 'All' ? mockData.length : mockData.filter(d => d.status === tab.id).length;
            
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
                  backgroundColor: isActive ? tab.bg : 'var(--border-light)', color: isActive ? tab.color : 'var(--text-muted)'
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
            backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px',
            padding: '8px 12px'
          }}>
            <Search size={16} color="var(--text-lighter)" />
            <input 
              type="text" placeholder="Search Entity, Mobile, Ticket..."
              value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
              style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', marginLeft: '8px', fontSize: '13px' }}
            />
          </div>

          <div style={{ height: '24px', width: '1px', backgroundColor: 'var(--border-medium)' }} />

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Type:</span>
            {ROLES.map(role => (
              <button 
                key={role} onClick={() => setActiveRole(role)}
                style={{
                  padding: '6px 12px', borderRadius: '6px', fontSize: '12px', fontWeight: activeRole === role ? '600' : '500',
                  border: activeRole === role ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)',
                  backgroundColor: activeRole === role ? 'var(--primary-light)' : 'var(--card-bg)',
                  color: activeRole === role ? 'var(--primary-blue)' : 'var(--text-muted)', cursor: 'pointer'
                }}
              >
                {role}
              </button>
            ))}
          </div>

          <div style={{ height: '24px', width: '1px', backgroundColor: 'var(--border-medium)' }} />

          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Method:</span>
            <select value={activeMethod} onChange={e => setActiveMethod(e.target.value)} style={{ padding: '6px 12px', borderRadius: '6px', fontSize: '12px', border: '1px solid var(--border-medium)', outline: 'none', backgroundColor: 'var(--card-bg)' }}>
                {METHODS.map(m => <option key={m}>{m}</option>)}
            </select>
          </div>
          
          <button style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 12px', borderRadius: '6px', border: '1px solid var(--border-medium)', fontSize: '12px', backgroundColor: 'var(--bg-color)', cursor: 'pointer' }}>
             <Filter size={14}/> Reset
          </button>
        </div>

        {/* Table */}
        <div style={{ flex: 1, overflow: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '1200px' }}>
            <thead style={{ backgroundColor: 'var(--card-bg)', borderBottom: '1px solid var(--border-medium)', position: 'sticky', top: 0, zIndex: 10 }}>
              <tr>
                <th style={{ padding: '16px 20px', width: '40px' }}>
                   <input type="checkbox" checked={selectedIds.length > 0 && selectedIds.length === filteredData.length} onChange={handleSelectAll} />
                </th>
                <th style={{ padding: '16px 10px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>#Ticket / Status</th>
                <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Entity Info</th>
                <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Contact</th>
                <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Verification Details</th>
                <th style={{ padding: '16px 24px', textAlign: 'left', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Assigned To</th>
                <th style={{ padding: '16px 24px', textAlign: 'center', fontSize: '12px', color: 'var(--text-muted)', textTransform: 'uppercase' }}>Action</th>
              </tr>
            </thead>
            <tbody>
              {filteredData.map(row => (
                <tr key={row.id} style={{ borderBottom: '1px solid var(--border-light)', transition: 'background-color 0.15s', backgroundColor: selectedIds.includes(row.id) ? 'var(--primary-light)' : 'transparent' }} onMouseOver={e => e.currentTarget.style.backgroundColor = selectedIds.includes(row.id) ? 'var(--primary-light)' : 'var(--bg-color)'} onMouseOut={e => e.currentTarget.style.backgroundColor = selectedIds.includes(row.id) ? 'var(--primary-light)' : 'transparent'}>
                  
                  <td style={{ padding: '16px 20px' }}>
                     <input type="checkbox" checked={selectedIds.includes(row.id)} onChange={() => toggleSelect(row.id)} />
                  </td>

                  <td style={{ padding: '16px 10px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--primary-blue)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px' }}>
                        {row.ticketId}
                      </span>
                      <span style={{ 
                         padding: '4px 8px', borderRadius: '4px', fontSize: '11px', fontWeight: '600', width: 'fit-content',
                         backgroundColor: row.status === 'Approved' ? 'var(--semantic-success-bg)' : row.status === 'Rejected' ? 'var(--semantic-error-bg)' : row.status === 'Re-submitted' ? 'var(--semantic-info-bg)' : 'var(--semantic-warning-bg)',
                         color: row.status === 'Approved' ? 'var(--semantic-success-text)' : row.status === 'Rejected' ? 'var(--semantic-error-text)' : row.status === 'Re-submitted' ? 'var(--semantic-info-text)' : 'var(--semantic-warning-text)'
                      }}>
                         {row.status}
                      </span>
                      {row.resubmissionCount > 0 && <span style={{ fontSize: '11px', color: 'var(--semantic-info-text)', fontWeight: '600' }}>Re-submits: {row.resubmissionCount}</span>}
                    </div>
                  </td>
                  
                  <td style={{ padding: '16px 24px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>{row.name}</span>
                      <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{row.role} | {row.entityId}</span>
                    </div>
                  </td>

                  <td style={{ padding: '16px 24px' }}>
                     <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                      <span style={{ fontSize: '13px', color: 'var(--text-main)', fontWeight: '500' }}>{row.mobile}</span>
                      <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{row.contactPerson}</span>
                    </div>
                  </td>

                  <td style={{ padding: '16px 24px' }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                       <span style={{ fontSize: '12px', display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-main)' }}>
                          Method: <span style={{ padding: '2px 6px', backgroundColor: 'var(--bg-color)', borderRadius: '4px', fontWeight: '500' }}>{row.method}</span>
                       </span>
                       <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>Docs: <strong style={{color: row.docCompleteness === 'Full' ? 'var(--semantic-success-text)' : 'var(--semantic-warning-text)'}}>{row.docCompleteness}</strong></span>
                       <span style={{ fontSize: '11px', color: 'var(--text-lighter)' }}>Submitted: {row.dateApplied}</span>
                       {row.daysPending > 3 && <span style={{ fontSize: '11px', color: 'var(--semantic-error-text)', fontWeight: '600' }}>{row.daysPending} Days Pending</span>}
                    </div>
                  </td>

                  <td style={{ padding: '16px 24px' }}>
                     <select value={row.reviewer} onChange={()=>{}} style={{ padding: '6px', borderRadius: '4px', border: '1px solid var(--border-medium)', fontSize: '12px', outline: 'none' }}>
                        <option value="unassigned">Unassigned</option>
                        <option value="admin">Admin System</option>
                        <option value="manager_priya">Manager Priya</option>
                     </select>
                  </td>

                  <td style={{ padding: '16px 24px', textAlign: 'center' }}>
                    <button 
                      onClick={() => navigate('/admin/kyc-verification/detail')}
                      style={{
                        padding: '8px 16px', borderRadius: '8px', border: '1px solid var(--border-medium)',
                        backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', fontSize: '13px', fontWeight: '600',
                        cursor: 'pointer', display: 'inline-flex', alignItems: 'center', gap: '6px',
                        boxShadow: 'var(--shadow-sm)', transition: 'all 0.2s'
                      }}
                      onMouseOver={e => { e.currentTarget.style.borderColor = 'var(--primary-blue)'; e.currentTarget.style.color = 'var(--primary-blue)'; }}
                      onMouseOut={e => { e.currentTarget.style.borderColor = 'var(--border-medium)'; e.currentTarget.style.color = 'var(--text-main)'; }}
                    >
                      View Detail <ChevronRight size={14} />
                    </button>
                  </td>

                </tr>
              ))}
              {filteredData.length === 0 && (
                <tr>
                  <td colSpan={7} style={{ padding: '40px', textAlign: 'center', color: 'var(--text-muted)' }}>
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
