import React, { useState } from 'react';
import { 
  ArrowLeft, Search, Filter, Download, MoreVertical, 
  MapPin, Clock, FileText, CheckCircle2, ChevronRight, User
} from 'lucide-react';

const MOCK_TEMPLATE_DATA = [
  { id: 'REC-001', title: 'Route Verification #884', entity: 'FastFreight Corp', date: 'Mar 24, 09:30 AM', status: 'Pending', type: 'Verification' },
  { id: 'REC-002', title: 'Payment Dispute (TRP-902)', entity: 'Singh Transport', date: 'Mar 24, 11:15 AM', status: 'Active', type: 'Dispute' },
  { id: 'REC-003', title: 'Driver KYC Upload', entity: 'Suresh Kumar', date: 'Mar 23, 14:00 PM', status: 'Review', type: 'KYC' },
  { id: 'REC-004', title: 'Insurance Claim #404', entity: 'ABC Logistics', date: 'Mar 23, 16:45 PM', status: 'Active', type: 'Claim' },
  { id: 'REC-005', title: 'Platform Fee Dispute', entity: 'Mohammed Ali', date: 'Mar 22, 10:20 AM', status: 'Pending', type: 'Dispute' }
];

const TemplateListingPage = ({ subsetLabel = 'Filtered Records', onBack }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState(null);

  const filteredData = MOCK_TEMPLATE_DATA.filter(item => 
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    item.entity.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.id.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
          <div style={{ flex: 1, overflowY: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
              <thead style={{ position: 'sticky', top: 0, backgroundColor: 'var(--card-bg)', zIndex: 1, borderBottom: '1px solid var(--border-medium)' }}>
                <tr>
                  <th style={{ padding: '12px 20px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Record Info</th>
                  <th style={{ padding: '12px 20px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Date & Type</th>
                  {!selectedItem && <th style={{ padding: '12px 20px', fontSize: '11px', fontWeight: '600', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Status</th>}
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
                        <span style={{ fontSize: '13px', fontWeight: '700', color: 'var(--text-main)' }}>{item.id}</span>
                        <span style={{ fontSize: '13px', color: 'var(--text-main)' }}>{item.title}</span>
                        <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{item.entity}</span>
                      </div>
                    </td>
                    <td style={{ padding: '16px 20px' }}>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                         <span style={{ fontSize: '13px', color: 'var(--text-main)' }}>{item.date}</span>
                         <span style={{ fontSize: '12px', display: 'inline-flex', padding: '2px 8px', backgroundColor: 'var(--bg-color)', color: 'var(--text-muted)', borderRadius: '4px', alignSelf: 'flex-start' }}>{item.type}</span>
                      </div>
                    </td>
                    {!selectedItem && (
                      <td style={{ padding: '16px 20px' }}>
                        <span style={{ fontSize: '12px', fontWeight: '600', color: item.status === 'Active' ? 'var(--semantic-success-text)' : '#f59e0b' }}>
                          {item.status}
                        </span>
                      </td>
                    )}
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
              
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <span style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: '600' }}>Involved Entity</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px', color: 'var(--text-main)', fontWeight: '500' }}>
                    <User size={14} /> {selectedItem.entity}
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
                  <span style={{ fontSize: '11px', textTransform: 'uppercase', color: 'var(--text-muted)', fontWeight: '600' }}>Current Status</span>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontSize: '14px', color: selectedItem.status === 'Active' ? 'var(--semantic-success-text)' : '#f59e0b', fontWeight: '600' }}>
                    <CheckCircle2 size={14} /> {selectedItem.status} Stage
                  </div>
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
                    { title: 'Status updated to ' + selectedItem.status, time: '2 hours ago' },
                    { title: 'System flagged record', time: selectedItem.date },
                    { title: 'Record initiated', time: 'Yesterday' }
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
