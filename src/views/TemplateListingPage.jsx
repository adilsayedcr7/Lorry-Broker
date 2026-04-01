import React, { useState, useMemo } from 'react';
import { 
  ArrowLeft, Search, Filter, Download, MoreVertical, 
  MapPin, Clock, FileText, CheckCircle2, ChevronRight, User, ChevronDown, RefreshCcw
} from 'lucide-react';
import FilterOverlay from '../components/FilterOverlay';

const MOCK_TEMPLATE_DATA = [
  { id: 'TKT-8842', title: 'Route Verification Failed', type: 'Verification', department: 'Help Desk', assignedTo: 'Unassigned', date: 'Mar 24, 09:30 AM', openedBy: 'FastFreight Corp', openedUser: 'John Smith', createdOn: 'Mar 20, 2026', modifiedOn: 'Mar 24, 2026' },
  { id: 'TKT-9021', title: 'Payment Dispute (TRP-902)', type: 'Dispute', department: 'Unassigned', assignedTo: 'Unassigned', date: 'Mar 24, 11:15 AM', openedBy: 'Singh Transport', openedUser: 'Rajesh Singh', createdOn: 'Mar 21, 2026', modifiedOn: 'Mar 24, 2026' },
  { id: 'TKT-4412', title: 'Driver KYC Upload Issue', type: 'KYC', department: 'Help Desk', assignedTo: 'Helpdesk Agent 1', date: 'Mar 23, 14:00 PM', openedBy: 'Driver', openedUser: 'Suresh Kumar', createdOn: 'Mar 22, 2026', modifiedOn: 'Mar 23, 2026' },
  { id: 'TKT-4045', title: 'Insurance Claim Denied', type: 'Claim', department: 'Unassigned', assignedTo: 'Unassigned', date: 'Mar 23, 16:45 PM', openedBy: 'ABC Logistics', openedUser: 'Amit Kumar', createdOn: 'Mar 23, 2026', modifiedOn: 'Mar 23, 2026' },
  { id: 'TKT-0932', title: 'Platform Fee Refund Request', type: 'Refund', department: 'Help Desk', assignedTo: 'Unassigned', date: 'Mar 22, 10:20 AM', openedBy: 'Driver', openedUser: 'Mohammed Ali', createdOn: 'Mar 22, 2026', modifiedOn: 'Mar 22, 2026' }
];

const DEPARTMENTS = ['Unassigned', 'Help Desk', 'Operations', 'Finance', 'Legal / Compliance', 'Admin'];
const ASSIGNEES = {
  'Unassigned': ['Unassigned'],
  'Help Desk': ['Unassigned', 'Helpdesk Agent 1', 'Helpdesk Agent 2'],
  'Operations': ['Unassigned', 'Ramesh Patel', 'Suresh Gupta'],
  'Finance': ['Unassigned', 'Sarah Jenkins', 'Amit Kumar'],
  'Legal / Compliance': ['Unassigned', 'Compliance Officer 1'],
  'Admin': ['Unassigned', 'Super Admin']
};

const TemplateListingPage = ({ subsetLabel = 'Filtered Records', onBack, onOpenTicket }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [listData, setListData] = useState(MOCK_TEMPLATE_DATA);
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [sortField, setSortField] = useState('');
  const [sortDir, setSortDir] = useState('asc');
  const [filterType, setFilterType] = useState('');
  const [filterDepartment, setFilterDepartment] = useState('');

  const filteredData = useMemo(() => {
    let result = listData.filter(item => {
      const q = searchQuery.toLowerCase();
      if (q && !(
        item.title.toLowerCase().includes(q) || 
        item.department.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q) ||
        item.openedBy.toLowerCase().includes(q) ||
        item.openedUser.toLowerCase().includes(q)
      )) return false;

      if (filterType && item.type !== filterType) return false;
      if (filterDepartment && item.department !== filterDepartment) return false;

      return true;
    });

    if (sortField) {
      result.sort((a, b) => {
        const valA = String(a[sortField] || '');
        const valB = String(b[sortField] || '');
        return sortDir === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
      });
    }

    return result;
  }, [listData, searchQuery, filterType, filterDepartment, sortField, sortDir]);

  const activeFiltersCount = (filterType ? 1 : 0) + (filterDepartment ? 1 : 0) + (sortField ? 1 : 0);

  const handleDepartmentChange = (id, newDept) => {
    setListData(prev => prev.map(item => 
      item.id === id ? { ...item, department: newDept, assignedTo: 'Unassigned' } : item
    ));
  };

  const handleAssigneeChange = (id, newAssignee) => {
    setListData(prev => prev.map(item => 
      item.id === id ? { ...item, assignedTo: newAssignee } : item
    ));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', gap: 'var(--island-gap)', overflow: 'hidden' }}>
      
      {/* Top Context Header */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', padding: '16px 24px',
        border: '1px solid var(--border-medium)', display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        flexShrink: 0
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button 
            onClick={onBack}
            style={{ 
              display: 'flex', alignItems: 'center', justifyContent: 'center', width: '36px', height: '36px', 
              borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', 
              color: 'var(--text-main)', cursor: 'pointer', transition: 'background-color 0.2s' 
            }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--border-light)'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-color)'}
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <h1 style={{ fontSize: '20px', fontWeight: '700', color: 'var(--text-main)', margin: 0, display: 'flex', alignItems: 'center', gap: '8px' }}>
              {subsetLabel} <span style={{ fontSize: '12px', padding: '2px 8px', backgroundColor: 'var(--primary-light)', color: 'var(--primary-blue)', borderRadius: '12px', fontWeight: '600' }}>{MOCK_TEMPLATE_DATA.length} Total</span>
            </h1>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)', margin: '2px 0 0 0' }}>Viewing drilled-down records from scorecard selection.</p>
          </div>
        </div>
        
        <div style={{ display: 'flex', gap: '12px' }}>
          <button style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '8px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', color: 'var(--text-main)', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>
            <Download size={16} /> Export View
          </button>
        </div>
      </div>

      {/* Split Pane Area */}
      <div style={{ display: 'flex', gap: 'var(--island-gap)', flex: 1, minHeight: 0 }}>
        
        {/* Single Full-Width Pane: Listing List */}
        <div style={{ 
          flex: '1 1 100%', 
          backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)', 
          display: 'flex', flexDirection: 'column', overflow: 'hidden'
        }}>
          {/* List Toolbar */}
          <div style={{ padding: '16px', borderBottom: '1px solid var(--border-light)', display: 'flex', gap: '12px', alignItems: 'center' }}>
            <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: '10px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '8px', padding: '8px 14px' }}>
              <Search size={14} color="var(--text-lighter)" />
              <input 
                type="text" placeholder="Search records..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                style={{ border: 'none', backgroundColor: 'transparent', outline: 'none', color: 'var(--text-main)', fontSize: '13px', width: '100%' }} 
              />
            </div>
            <button 
              onClick={() => setIsFilterOpen(true)}
              style={{ 
                display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '8px', backgroundColor: activeFiltersCount > 0 ? 'var(--primary-light)' : 'transparent', border: activeFiltersCount > 0 ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)', color: activeFiltersCount > 0 ? 'var(--primary-blue)' : 'var(--text-main)', fontSize: '13px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.2s' 
              }}
            >
              <Filter size={16} /> {activeFiltersCount > 0 ? `Filters (${activeFiltersCount})` : 'Filter'}
            </button>
          </div>

          {/* List Content */}
          <div style={{ flex: 1, overflow: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '900px' }}>
              <thead style={{ position: 'sticky', top: 0, backgroundColor: 'var(--card-bg)', zIndex: 1, borderBottom: '1px solid var(--border-medium)' }}>
                <tr>
                  <th style={{ padding: '12px 20px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Ticket ID</th>
                  <th style={{ padding: '12px 20px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Type</th>
                  <th style={{ padding: '12px 20px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Department</th>
                  <th style={{ padding: '12px 20px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Assigned To</th>
                  <th style={{ padding: '12px 20px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Opened By</th>
                  <th style={{ padding: '12px 20px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Opened User</th>
                  <th style={{ padding: '12px 20px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Created On</th>
                  <th style={{ padding: '12px 20px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Modified On</th>
                  <th style={{ padding: '12px 20px', width: '40px' }}></th>
                </tr>
              </thead>
              <tbody>
                {filteredData.map((item, idx) => (
                  <tr 
                    key={idx} 
                    onClick={() => onOpenTicket && onOpenTicket(item)}
                    style={{ 
                      borderBottom: '1px solid var(--border-light)', cursor: 'pointer', transition: 'background-color 0.15s'
                    }}
                    onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'var(--bg-color)'; }}
                    onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'transparent'; }}
                  >
                    <td style={{ padding: '16px 20px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                        <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--primary-blue)' }}>{item.id}</span>
                        <span style={{ fontSize: '13px', color: 'var(--text-main)', maxWidth: '180px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.title}</span>
                      </div>
                    </td>
                    <td style={{ padding: '16px 20px' }}>
                      <span style={{ fontSize: '12px', display: 'inline-flex', padding: '4px 8px', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', color: 'var(--text-main)', borderRadius: '6px', fontWeight: '500' }}>{item.type}</span>
                    </td>
                    <td style={{ padding: '16px 20px' }} onClick={e => e.stopPropagation()}>
                      <div style={{ position: 'relative', display: 'inline-block', width: '160px' }}>
                        <select 
                          value={item.department}
                          onChange={(e) => handleDepartmentChange(item.id, e.target.value)}
                          style={{ appearance: 'none', padding: '6px 32px 6px 12px', borderRadius: '6px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--card-bg)', color: 'var(--text-main)', fontSize: '13px', outline: 'none', cursor: 'pointer', width: '100%', fontWeight: '500', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}
                        >
                          {DEPARTMENTS.map(dept => <option key={dept} value={dept}>{dept}</option>)}
                        </select>
                        <ChevronDown size={14} style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: 'var(--text-muted)' }} />
                      </div>
                    </td>
                    <td style={{ padding: '16px 20px' }} onClick={e => e.stopPropagation()}>
                      <div style={{ position: 'relative', display: 'inline-block', width: '160px' }}>
                        <select 
                          value={item.assignedTo}
                          onChange={(e) => handleAssigneeChange(item.id, e.target.value)}
                          style={{ appearance: 'none', padding: '6px 32px 6px 12px', borderRadius: '6px', border: item.assignedTo === 'Unassigned' ? '1px dashed #f59e0b' : '1px solid var(--border-medium)', backgroundColor: item.assignedTo === 'Unassigned' ? 'var(--bg-color)' : 'var(--card-bg)', color: item.assignedTo === 'Unassigned' ? '#f59e0b' : 'var(--text-main)', fontSize: '13px', outline: 'none', cursor: 'pointer', width: '100%', fontWeight: item.assignedTo === 'Unassigned' ? '600' : '500', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }}
                        >
                          {(ASSIGNEES[item.department] || ['Unassigned']).map(person => <option key={person} value={person}>{person}</option>)}
                        </select>
                        <ChevronDown size={14} style={{ position: 'absolute', right: '10px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', color: item.assignedTo === 'Unassigned' ? '#f59e0b' : 'var(--text-muted)' }} />
                      </div>
                    </td>
                    <td style={{ padding: '16px 20px' }}>
                      <span style={{ fontSize: '13px', color: 'var(--text-main)', fontWeight: item.openedBy === 'Driver' ? '400' : '600' }}>{item.openedBy}</span>
                    </td>
                    <td style={{ padding: '16px 20px' }}>
                      <span style={{ fontSize: '13px', color: 'var(--text-main)' }}>{item.openedUser}</span>
                    </td>
                    <td style={{ padding: '16px 20px' }}>
                      <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{item.createdOn}</span>
                    </td>
                    <td style={{ padding: '16px 20px' }}>
                      <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{item.modifiedOn}</span>
                    </td>
                    <td style={{ padding: '16px 20px', textAlign: 'right', color: 'var(--text-muted)' }}>
                      <ChevronRight size={18} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filteredData.length === 0 && (
              <div style={{ padding: '48px', textAlign: 'center', color: 'var(--text-muted)' }}>
                <p style={{ fontSize: '14px', fontWeight: '500' }}>No records found.</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <FilterOverlay 
        isOpen={isFilterOpen} 
        onClose={() => setIsFilterOpen(false)}
        title="Filter Records"
        onApply={() => setIsFilterOpen(false)}
        onClear={() => {
          setFilterType('');
          setFilterDepartment('');
          setSortField('');
          setSortDir('asc');
        }}
      >
        <div style={{ marginBottom: '24px' }}>
          <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)', marginBottom: '8px', display: 'block' }}>Sort By Field</label>
          <div style={{ position: 'relative' }}>
            <select 
              value={sortField || ''} 
              onChange={e => setSortField(e.target.value)}
              style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', fontSize: '14px', appearance: 'none', outline: 'none', cursor: 'pointer' }}
            >
              <option value="">None</option>
              <option value="id">Ticket ID</option>
              <option value="type">Type</option>
              <option value="department">Department</option>
              <option value="openedBy">Opened By</option>
              <option value="createdOn">Created On</option>
              <option value="modifiedOn">Modified On</option>
            </select>
            <ChevronDown size={16} color="var(--text-muted)" style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
          </div>
        </div>

        <div style={{ marginBottom: '24px' }}>
          <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)', marginBottom: '8px', display: 'block' }}>Sort Direction</label>
          <div style={{ position: 'relative' }}>
            <select 
              value={sortDir} 
              onChange={e => setSortDir(e.target.value)}
              disabled={!sortField}
              style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: sortField ? 'var(--bg-color)' : 'var(--card-bg)', color: sortField ? 'var(--text-main)' : 'var(--text-muted)', fontSize: '14px', appearance: 'none', outline: 'none', cursor: sortField ? 'pointer' : 'not-allowed', opacity: sortField ? 1 : 0.6 }}
            >
              <option value="asc">Ascending (A-Z / 0-9)</option>
              <option value="desc">Descending (Z-A / 9-0)</option>
            </select>
            <ChevronDown size={16} color="var(--text-muted)" style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', opacity: sortField ? 1 : 0.6 }} />
          </div>
        </div>

        <div style={{ height: '1px', backgroundColor: 'var(--border-light)', margin: '16px 0 24px 0' }} />

        <div style={{ marginBottom: '20px' }}>
          <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)', marginBottom: '8px', display: 'block' }}>Type</label>
          <div style={{ position: 'relative' }}>
            <select 
              value={filterType} 
              onChange={(e) => setFilterType(e.target.value)}
              style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', fontSize: '14px', appearance: 'none', outline: 'none', cursor: 'pointer' }}
            >
              <option value="">All Types</option>
              <option value="Verification">Verification</option>
              <option value="Dispute">Dispute</option>
              <option value="KYC">KYC</option>
              <option value="Claim">Claim</option>
              <option value="Refund">Refund</option>
            </select>
            <ChevronDown size={16} color="var(--text-muted)" style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
          </div>
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)', marginBottom: '8px', display: 'block' }}>Department</label>
          <div style={{ position: 'relative' }}>
            <select 
              value={filterDepartment} 
              onChange={(e) => setFilterDepartment(e.target.value)}
              style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)', color: 'var(--text-main)', fontSize: '14px', appearance: 'none', outline: 'none', cursor: 'pointer' }}
            >
              <option value="">All Departments</option>
              {DEPARTMENTS.map(dept => (
                <option key={dept} value={dept}>{dept}</option>
              ))}
            </select>
            <ChevronDown size={16} color="var(--text-muted)" style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }} />
          </div>
        </div>

      </FilterOverlay>
    </div>
  );
};

export default TemplateListingPage;
