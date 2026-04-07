import React, { useState, useMemo } from 'react';
import { 
  ArrowLeft, Search, Filter, Download, MoreVertical, 
  MapPin, Clock, FileText, CheckCircle2, ChevronRight, User, ChevronDown, RefreshCcw,
  ArrowUpDown, ArrowUp, ArrowDown
} from 'lucide-react';
import TableFilterPopover from '../components/TableFilterPopover';

const MOCK_TEMPLATE_DATA = [
  { id: 'TKT-8842', title: 'Route Verification Failed', type: 'Verification', department: 'Help Desk', assignedTo: 'Unassigned', date: 'Mar 24, 09:30 AM', openedBy: 'FastFreight Corp', openedUser: 'John Smith', createdOn: 'Mar 20, 2026', modifiedOn: 'Mar 24, 2026', status: 'Pending' },
  { id: 'TKT-9021', title: 'Payment Dispute (TRP-902)', type: 'Dispute', department: 'Unassigned', assignedTo: 'Unassigned', date: 'Mar 24, 11:15 AM', openedBy: 'Singh Transport', openedUser: 'Rajesh Singh', createdOn: 'Mar 21, 2026', modifiedOn: 'Mar 24, 2026', status: 'Hold' },
  { id: 'TKT-4412', title: 'Driver KYC Upload Issue', type: 'KYC', department: 'Help Desk', assignedTo: 'Helpdesk Agent 1', date: 'Mar 23, 14:00 PM', openedBy: 'Driver', openedUser: 'Suresh Kumar', createdOn: 'Mar 22, 2026', modifiedOn: 'Mar 23, 2026', status: 'Approved' },
  { id: 'TKT-4045', title: 'Insurance Claim Denied', type: 'Claim', department: 'Unassigned', assignedTo: 'Unassigned', date: 'Mar 23, 16:45 PM', openedBy: 'ABC Logistics', openedUser: 'Amit Kumar', createdOn: 'Mar 23, 2026', modifiedOn: 'Mar 23, 2026', status: 'Pending' },
  { id: 'TKT-0932', title: 'Platform Fee Refund Request', type: 'Refund', department: 'Help Desk', assignedTo: 'Unassigned', date: 'Mar 22, 10:20 AM', openedBy: 'Driver', openedUser: 'Mohammed Ali', createdOn: 'Mar 22, 2026', modifiedOn: 'Mar 22, 2026', status: 'Hold' },
  { id: 'TKT-1102', title: 'System Access Issue', type: 'Support', department: 'IT Support', assignedTo: 'Agent 1', date: 'Mar 24, 10:00 AM', openedBy: 'Admin', openedUser: 'Super Admin', createdOn: 'Mar 24, 2026', modifiedOn: 'Mar 24, 2026', status: 'Approved' },
  { id: 'TKT-1103', title: 'Duplicate Trip Entry', type: 'Operations', department: 'Operations', assignedTo: 'Unassigned', date: 'Mar 24, 11:00 AM', openedBy: 'Transporter', openedUser: 'Ramesh Patel', createdOn: 'Mar 24, 2026', modifiedOn: 'Mar 24, 2026', status: 'Pending' },
  { id: 'TKT-1104', title: 'Incorrect Payout Amount', type: 'Finance', department: 'Finance', assignedTo: 'Sarah Jenkins', date: 'Mar 24, 12:00 PM', openedBy: 'Driver', openedUser: 'Suresh Gupta', createdOn: 'Mar 24, 2026', modifiedOn: 'Mar 24, 2026', status: 'Approved' }
];

const DEPARTMENTS = ['Unassigned', 'Help Desk', 'Operations', 'Finance', 'Legal / Compliance', 'Admin', 'IT Support'];
const ASSIGNEES = {
  'Unassigned': ['Unassigned'],
  'Help Desk': ['Unassigned', 'Helpdesk Agent 1', 'Helpdesk Agent 2'],
  'Operations': ['Unassigned', 'Ramesh Patel', 'Suresh Gupta'],
  'Finance': ['Unassigned', 'Sarah Jenkins', 'Amit Kumar'],
  'Legal / Compliance': ['Unassigned', 'Compliance Officer 1'],
  'Admin': ['Unassigned', 'Super Admin'],
  'IT Support': ['Unassigned', 'Agent 1', 'Agent 2']
};

const TemplateListingPage = ({ subsetLabel = 'Filtered Records', onBack, onOpenTicket }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [listData, setListData] = useState(MOCK_TEMPLATE_DATA);
  const [sortField, setSortField] = useState(null);
  const [sortDir, setSortDir] = useState('none');
  const [filterType, setFilterType] = useState([]);
  const [filterDepartment, setFilterDepartment] = useState([]);
  const [openFilterPopover, setOpenFilterPopover] = useState(null);

  const TYPE_OPTIONS = ['Verification', 'Dispute', 'KYC', 'Claim', 'Refund', 'Support', 'Operations', 'Finance'];

  const filteredData = useMemo(() => {
    let result = listData.filter(item => {
      // Metric Specific Filtering
      if (subsetLabel === 'Open Tickets') {
        if (item.assignedTo !== 'Unassigned') return false;
      } else if (subsetLabel === 'Closed Tickets' || subsetLabel === 'Approved Tickets') {
        if (item.status !== 'Approved') return false;
      } else if (subsetLabel === 'On Hold') {
        if (item.status !== 'Hold') return false;
      } else if (subsetLabel === 'Pending Tickets') {
        if (item.status !== 'Pending') return false;
      } else if (subsetLabel === 'Rejected Tickets') {
        if (item.status !== 'Rejected') return false;
      } else if (subsetLabel.startsWith('Assigned to ')) {
        const group = subsetLabel.replace('Assigned to ', '');
        if (item.department !== group) return false;
      }

      const q = searchQuery.toLowerCase();
      if (q && !(
        item.title.toLowerCase().includes(q) || 
        item.department.toLowerCase().includes(q) ||
        item.id.toLowerCase().includes(q) ||
        item.openedBy.toLowerCase().includes(q) ||
        item.openedUser.toLowerCase().includes(q) ||
        item.status.toLowerCase().includes(q)
      )) return false;

      if (filterType.length > 0 && !filterType.includes(item.type)) return false;
      if (filterDepartment.length > 0 && !filterDepartment.includes(item.department)) return false;

      return true;
    });

    if (sortField && sortDir !== 'none') {
      result.sort((a, b) => {
        const valA = String(a[sortField] || '');
        const valB = String(b[sortField] || '');
        return sortDir === 'asc' ? valA.localeCompare(valB) : valB.localeCompare(valA);
      });
    }

    return result;
  }, [listData, searchQuery, filterType, filterDepartment, sortField, sortDir]);

  const toggleSort = (field) => {
    if (sortField === field) {
      if (sortDir === 'none') setSortDir('asc');
      else if (sortDir === 'asc') setSortDir('desc');
      else { setSortDir('none'); setSortField(null); }
    } else {
      setSortField(field);
      setSortDir('asc');
    }
  };

  const getSortIcon = (field) => {
    if (sortField !== field || sortDir === 'none') return <ArrowUpDown size={14} color="var(--text-lighter)" />;
    if (sortDir === 'asc') return <ArrowUp size={14} color="var(--primary-blue)" />;
    return <ArrowDown size={14} color="var(--primary-blue)" />;
  };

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
              {subsetLabel} <span style={{ fontSize: '12px', padding: '2px 8px', backgroundColor: 'var(--primary-light)', color: 'var(--primary-blue)', borderRadius: '12px', fontWeight: '600' }}>{filteredData.length} Total</span>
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
          </div>

          {/* List Content */}
          <div style={{ flex: 1, overflow: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', minWidth: '900px' }}>
              <thead style={{ position: 'sticky', top: 0, backgroundColor: 'var(--card-bg)', zIndex: 1, borderBottom: '1px solid var(--border-medium)' }}>
                <tr>
                  <th style={{ padding: '12px 20px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      Ticket ID
                      <button onClick={() => toggleSort('id')} style={{ background: 'transparent', border: 'none', padding: '2px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>{getSortIcon('id')}</button>
                    </div>
                  </th>
                  <th style={{ padding: '12px 20px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      Type
                      <button onClick={() => toggleSort('type')} style={{ background: 'transparent', border: 'none', padding: '2px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>{getSortIcon('type')}</button>
                    </div>
                  </th>
                  <th style={{ padding: '12px 20px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      Status
                      <button onClick={() => toggleSort('status')} style={{ background: 'transparent', border: 'none', padding: '2px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>{getSortIcon('status')}</button>
                    </div>
                  </th>
                  <th style={{ padding: '12px 20px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      Department
                      <button onClick={() => toggleSort('department')} style={{ background: 'transparent', border: 'none', padding: '2px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>{getSortIcon('department')}</button>
                      <div style={{ position: 'relative' }}>
                        <button onClick={(e) => { e.stopPropagation(); setOpenFilterPopover(openFilterPopover === 'department' ? null : 'department'); }} style={{ background: filterDepartment.length > 0 ? 'var(--primary-light)' : 'transparent', border: filterDepartment.length > 0 ? '1px solid var(--primary-blue)' : '1px solid transparent', padding: '2px 4px', cursor: 'pointer', display: 'flex', alignItems: 'center', borderRadius: '4px', color: filterDepartment.length > 0 ? 'var(--primary-blue)' : 'var(--text-lighter)' }}>
                          <Filter size={14} />
                        </button>
                        <TableFilterPopover isOpen={openFilterPopover === 'department'} onClose={() => setOpenFilterPopover(null)} options={DEPARTMENTS} selectedOptions={filterDepartment} onToggleOption={(opt) => setFilterDepartment(prev => prev.includes(opt) ? prev.filter(o => o !== opt) : [...prev, opt])} />
                      </div>
                    </div>
                  </th>
                  <th style={{ padding: '12px 20px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      Assigned To
                      <button onClick={() => toggleSort('assignedTo')} style={{ background: 'transparent', border: 'none', padding: '2px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>{getSortIcon('assignedTo')}</button>
                    </div>
                  </th>
                  <th style={{ padding: '12px 20px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      Opened By
                      <button onClick={() => toggleSort('openedBy')} style={{ background: 'transparent', border: 'none', padding: '2px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>{getSortIcon('openedBy')}</button>
                    </div>
                  </th>
                  <th style={{ padding: '12px 20px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      Opened User
                      <button onClick={() => toggleSort('openedUser')} style={{ background: 'transparent', border: 'none', padding: '2px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>{getSortIcon('openedUser')}</button>
                    </div>
                  </th>
                  <th style={{ padding: '12px 20px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      Created On
                      <button onClick={() => toggleSort('createdOn')} style={{ background: 'transparent', border: 'none', padding: '2px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>{getSortIcon('createdOn')}</button>
                    </div>
                  </th>
                  <th style={{ padding: '12px 20px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      Modified On
                      <button onClick={() => toggleSort('modifiedOn')} style={{ background: 'transparent', border: 'none', padding: '2px', cursor: 'pointer', display: 'flex', alignItems: 'center' }}>{getSortIcon('modifiedOn')}</button>
                    </div>
                  </th>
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
                    <td style={{ padding: '16px 20px' }}>
                      <span style={{ 
                        fontSize: '12px', display: 'inline-flex', padding: '4px 8px', 
                        backgroundColor: item.status === 'Approved' ? 'var(--semantic-success-bg)' : item.status === 'Hold' ? 'var(--semantic-warning-bg)' : 'var(--primary-light)', 
                        color: item.status === 'Approved' ? 'var(--semantic-success-text)' : item.status === 'Hold' ? 'var(--semantic-warning-text)' : 'var(--primary-blue)', 
                        borderRadius: '6px', fontWeight: '600', border: '1px solid currentColor'
                      }}>
                        {item.status}
                      </span>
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
    </div>
  );
};

export default TemplateListingPage;
