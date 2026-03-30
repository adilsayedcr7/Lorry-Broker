import React, { useState } from 'react';
import { 
  ArrowLeft, Search, Filter, Download, MoreVertical, 
  MapPin, Clock, FileText, CheckCircle2, ChevronRight, User, ChevronDown
} from 'lucide-react';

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

const TemplateListingPage = ({ subsetLabel = 'Filtered Records', onBack }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);
  const [listData, setListData] = useState(MOCK_TEMPLATE_DATA);

  const filteredData = listData.filter(item => 
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    item.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.openedBy.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.openedUser.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDepartmentChange = (id, newDept) => {
    setListData(prev => prev.map(item => 
      item.id === id ? { ...item, department: newDept, assignedTo: 'Unassigned' } : item
    ));
    if (selectedItem?.id === id) {
      setSelectedItem(prev => ({ ...prev, department: newDept, assignedTo: 'Unassigned' }));
    }
  };

  const handleAssigneeChange = (id, newAssignee) => {
    setListData(prev => prev.map(item => 
      item.id === id ? { ...item, assignedTo: newAssignee } : item
    ));
    if (selectedItem?.id === id) {
      setSelectedItem(prev => ({ ...prev, assignedTo: newAssignee }));
    }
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
        
        {/* Left Pane: Listing List */}
        <div style={{ 
          flex: selectedItem ? '1 1 50%' : '1 1 100%', 
          backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)', 
          display: 'flex', flexDirection: 'column', overflow: 'hidden', transition: 'flex 0.3s ease'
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
            <button style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px', borderRadius: '8px', backgroundColor: 'transparent', border: '1px solid var(--border-medium)', color: 'var(--text-main)', fontSize: '13px', fontWeight: '500', cursor: 'pointer' }}>
              <Filter size={16} /> Filter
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
                    onClick={() => setSelectedItem(item)}
                    style={{ 
                      borderBottom: '1px solid var(--border-light)', cursor: 'pointer', transition: 'background-color 0.15s',
                      backgroundColor: selectedItem?.id === item.id ? 'var(--primary-light)' : 'transparent'
                    }}
                    onMouseOver={(e) => { if (selectedItem?.id !== item.id) e.currentTarget.style.backgroundColor = 'var(--bg-color)'; }}
                    onMouseOut={(e) => { if (selectedItem?.id !== item.id) e.currentTarget.style.backgroundColor = 'transparent'; }}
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

        {/* Right Pane: Info Pane */}
        {selectedItem && (
          <div style={{ 
            flex: '1 1 50%', 
            backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)', border: '1px solid var(--border-medium)', 
            display: 'flex', flexDirection: 'column', overflow: 'hidden', animation: 'slideIn 0.3s ease'
          }}>
            {/* Info Pane Header */}
            <div style={{ padding: '20px 24px', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px' }}>
                  <span style={{ fontSize: '12px', fontWeight: '700', color: 'var(--primary-blue)', backgroundColor: 'var(--primary-light)', padding: '2px 8px', borderRadius: '12px' }}>{selectedItem.id}</span>
                  <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>• {selectedItem.type}</span>
                </div>
                <h2 style={{ fontSize: '20px', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>{selectedItem.title}</h2>
              </div>
              <button onClick={() => setSelectedItem(null)} style={{ padding: '6px', borderRadius: '50%', backgroundColor: 'var(--bg-color)', border: 'none', color: 'var(--text-muted)', cursor: 'pointer' }}>
                <ChevronRight size={18} style={{ transform: 'rotate(180deg)' }} />
              </button>
            </div>

            {/* Info Pane Details */}
            <div style={{ flex: 1, padding: '24px', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '24px' }}>
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px 24px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <span style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: '600' }}>Department</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px', color: 'var(--text-main)', fontWeight: '600' }}>
                    <MapPin size={14} /> {selectedItem.department}
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <span style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: '600' }}>Assigned Owner</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px', color: selectedItem.assignedTo === 'Unassigned' ? '#f59e0b' : 'var(--text-main)', fontWeight: selectedItem.assignedTo === 'Unassigned' ? '700' : '500' }}>
                    <User size={14} /> {selectedItem.assignedTo}
                  </div>
                </div>
                
                {/* Reporter Details */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <span style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: '600' }}>Opened By</span>
                  <div style={{ fontSize: '14px', color: 'var(--text-main)', fontWeight: '500' }}>{selectedItem.openedBy}</div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <span style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: '600' }}>Opened User</span>
                  <div style={{ fontSize: '14px', color: 'var(--text-main)', fontWeight: '500' }}>{selectedItem.openedUser}</div>
                </div>

                {/* Timestamps */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <span style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: '600' }}>Created On</span>
                  <div style={{ fontSize: '13px', color: 'var(--text-main)' }}>{selectedItem.createdOn}</div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <span style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: '600' }}>Last Modified</span>
                  <div style={{ fontSize: '13px', color: 'var(--text-main)' }}>{selectedItem.modifiedOn}</div>
                </div>
              </div>

              <div style={{ backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', borderRadius: '12px', padding: '16px' }}>
                <h3 style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 12px 0', display: 'flex', alignItems: 'center', gap: '6px' }}><FileText size={14} /> Description Reference</h3>
                <p style={{ fontSize: '13px', color: 'var(--text-main)', lineHeight: '1.6', margin: 0 }}>
                  System logged trigger event. Manual review required by the Operations module before proceeding. All associated documentation has been bundled and is pending sign-off.
                </p>
              </div>

              {/* Mock Activity Timeline */}
              <div>
                <h3 style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 16px 0' }}>Activity Timeline</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', position: 'relative' }}>
                  <div style={{ position: 'absolute', top: '10px', bottom: '10px', left: '15px', width: '2px', backgroundColor: 'var(--border-medium)' }} />
                  
                  {[
                    { title: selectedItem.assignedTo === 'Unassigned' ? 'Ticket moved to Unassigned queue' : `Ticket assigned to ${selectedItem.assignedTo}`, time: '2 hours ago' },
                    { title: `Routed to ${selectedItem.department} department`, time: '3 hours ago' },
                    { title: 'Ticket originally submitted', time: selectedItem.date }
                  ].map((evt, i) => (
                    <div key={i} style={{ display: 'flex', gap: '16px', position: 'relative', zIndex: 1 }}>
                      <div style={{ width: '32px', height: '32px', borderRadius: '50%', backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <Clock size={14} color="var(--primary-blue)" />
                      </div>
                      <div style={{ paddingTop: '6px' }}>
                        <p style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)', margin: '0 0 2px 0' }}>{evt.title}</p>
                        <p style={{ fontSize: '12px', color: 'var(--text-muted)', margin: 0 }}>{evt.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {/* Info Pane Actions */}
            <div style={{ padding: '16px 24px', borderTop: '1px solid var(--border-light)', display: 'flex', gap: '12px' }}>
              <button style={{ flex: 1, padding: '10px', backgroundColor: 'transparent', border: '1px solid var(--border-medium)', borderRadius: '8px', color: 'var(--text-main)', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>
                Request External Input
              </button>
              <button style={{ flex: 1, padding: '10px', backgroundColor: 'var(--primary-blue)', border: 'none', borderRadius: '8px', color: 'white', fontSize: '13px', fontWeight: '600', cursor: 'pointer' }}>
                Take Action
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default TemplateListingPage;
