import React, { useState } from 'react';
import { Ticket, Search, Filter, PlusCircle, Clock, CheckCircle, XCircle, AlertCircle, ChevronRight, Calendar } from 'lucide-react';

// Mock tickets raised by the user
const MOCK_USER_TICKETS = [
  { id: 'INC0000045', type: 'Support', subject: 'Unable to upload vehicle documents', status: 'pending', priority: 'High', date: 'Mar 24, 2026', lastUpdate: '2 hours ago' },
  { id: 'DIS0000012', type: 'Dispute', subject: 'Payment discrepancy for trip #TR-4521', status: 'in_progress', priority: 'High', date: 'Mar 22, 2026', lastUpdate: '1 day ago' },
  { id: 'REF0000008', type: 'Refund', subject: 'Overcharged for platform fee', status: 'completed', priority: 'Medium', date: 'Mar 18, 2026', lastUpdate: '5 days ago' },
  { id: 'INC0000031', type: 'Support', subject: 'GPS tracking not working on trip', status: 'pending', priority: 'Medium', date: 'Mar 20, 2026', lastUpdate: '3 days ago' },
  { id: 'INC0000022', type: 'Support', subject: 'Need to update company GSTIN details', status: 'completed', priority: 'Low', date: 'Mar 10, 2026', lastUpdate: '2 weeks ago' },
  { id: 'DIS0000005', type: 'Dispute', subject: 'Goods damaged during transit – claim filed', status: 'rejected', priority: 'High', date: 'Mar 5, 2026', lastUpdate: '3 weeks ago' },
  { id: 'REF0000003', type: 'Refund', subject: 'Duplicate payment for trip #TR-3812', status: 'completed', priority: 'Medium', date: 'Feb 28, 2026', lastUpdate: '3 weeks ago' },
  { id: 'INC0000015', type: 'Support', subject: 'Driver app crashing on Android', status: 'in_progress', priority: 'High', date: 'Mar 23, 2026', lastUpdate: '12 hours ago' },
];

const STATUS_CONFIG = {
  pending: { label: 'Pending', color: '#f59e0b', bg: '#fffbeb', icon: Clock },
  in_progress: { label: 'In Progress', color: '#3b82f6', bg: '#eff6ff', icon: AlertCircle },
  completed: { label: 'Completed', color: '#10b981', bg: '#ecfdf5', icon: CheckCircle },
  rejected: { label: 'Rejected', color: '#ef4444', bg: '#fef2f2', icon: XCircle },
};

const PRIORITY_CONFIG = {
  High: { color: '#ef4444', bg: '#fef2f2' },
  Medium: { color: '#f59e0b', bg: '#fffbeb' },
  Low: { color: '#64748b', bg: '#f1f5f9' },
};

const TABS = ['All', 'Pending', 'In Progress', 'Completed', 'Rejected'];

const UserTicketListingPage = ({ userRole, onOpenTicket, onRaiseTicket }) => {
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const tabKeyMap = { 'All': null, 'Pending': 'pending', 'In Progress': 'in_progress', 'Completed': 'completed', 'Rejected': 'rejected' };

  const filteredTickets = MOCK_USER_TICKETS.filter(t => {
    const matchesTab = !tabKeyMap[activeTab] || t.status === tabKeyMap[activeTab];
    const matchesSearch = !searchQuery || t.subject.toLowerCase().includes(searchQuery.toLowerCase()) || t.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const counts = {
    'All': MOCK_USER_TICKETS.length,
    'Pending': MOCK_USER_TICKETS.filter(t => t.status === 'pending').length,
    'In Progress': MOCK_USER_TICKETS.filter(t => t.status === 'in_progress').length,
    'Completed': MOCK_USER_TICKETS.filter(t => t.status === 'completed').length,
    'Rejected': MOCK_USER_TICKETS.filter(t => t.status === 'rejected').length,
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)', flex: 1 }}>
      
      {/* Header */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)',
        padding: '20px 28px', boxShadow: 'var(--shadow-sm)',
        border: '1px solid var(--border-medium)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center'
      }}>
        <div>
          <h1 style={{ fontSize: '22px', fontWeight: '700', color: 'var(--text-main)', marginBottom: '4px' }}>
            My Tickets
          </h1>
          <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
            Track the status of your requests and support tickets
          </p>
        </div>
        <button
          onClick={onRaiseTicket}
          style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            padding: '12px 20px', borderRadius: '10px',
            backgroundColor: '#3b82f6', color: 'white', border: 'none',
            fontSize: '14px', fontWeight: '600', cursor: 'pointer',
            boxShadow: '0 2px 8px rgba(59, 130, 246, 0.25)',
            transition: 'all 0.2s'
          }}
          onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#2563eb'}
          onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#3b82f6'}
        >
          <PlusCircle size={16} />
          Raise a Request
        </button>
      </div>

      {/* Stats Cards */}
      <div style={{ display: 'flex', gap: 'var(--island-gap)' }}>
        {[
          { label: 'Total Tickets', value: counts['All'], color: '#3b82f6', bg: '#eff6ff' },
          { label: 'Pending', value: counts['Pending'], color: '#f59e0b', bg: '#fffbeb' },
          { label: 'In Progress', value: counts['In Progress'], color: '#8b5cf6', bg: '#f5f3ff' },
          { label: 'Resolved', value: counts['Completed'], color: '#10b981', bg: '#ecfdf5' },
        ].map((stat, i) => (
          <div key={i} style={{
            flex: 1, padding: '20px 24px', borderRadius: 'var(--card-radius)',
            backgroundColor: 'var(--card-bg)', border: '1px solid var(--border-medium)',
            boxShadow: 'var(--shadow-sm)', display: 'flex', alignItems: 'center', gap: '16px'
          }}>
            <div style={{
              width: '44px', height: '44px', borderRadius: '12px',
              backgroundColor: stat.bg, display: 'flex', alignItems: 'center', justifyContent: 'center'
            }}>
              <Ticket size={20} color={stat.color} />
            </div>
            <div>
              <div style={{ fontSize: '24px', fontWeight: '700', color: 'var(--text-main)' }}>{stat.value}</div>
              <div style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: '500' }}>{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Main Content */}
      <div style={{
        flex: 1, backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)',
        boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
        display: 'flex', flexDirection: 'column', overflow: 'hidden'
      }}>
        
        {/* Tabs + Search */}
        <div style={{
          padding: '16px 24px', borderBottom: '1px solid var(--border-light)',
          display: 'flex', justifyContent: 'space-between', alignItems: 'center'
        }}>
          <div style={{ display: 'flex', gap: '4px' }}>
            {TABS.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                style={{
                  padding: '8px 16px', borderRadius: '8px', border: 'none',
                  fontSize: '13px', fontWeight: activeTab === tab ? '600' : '500',
                  backgroundColor: activeTab === tab ? '#eff6ff' : 'transparent',
                  color: activeTab === tab ? '#2563eb' : 'var(--text-muted)',
                  cursor: 'pointer', transition: 'all 0.15s',
                  display: 'flex', alignItems: 'center', gap: '6px'
                }}
              >
                {tab}
                <span style={{
                  fontSize: '11px', fontWeight: '700', padding: '1px 6px',
                  borderRadius: '6px',
                  backgroundColor: activeTab === tab ? '#dbeafe' : '#f1f5f9',
                  color: activeTab === tab ? '#2563eb' : '#94a3b8'
                }}>
                  {counts[tab]}
                </span>
              </button>
            ))}
          </div>

          <div style={{ position: 'relative' }}>
            <Search size={14} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: '#94a3b8' }} />
            <input
              type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search tickets..."
              style={{
                padding: '8px 12px 8px 34px', borderRadius: '8px',
                border: '1px solid var(--border-medium)', fontSize: '13px',
                outline: 'none', width: '220px', color: 'var(--text-main)',
                transition: 'border-color 0.2s'
              }}
              onFocus={(e) => e.currentTarget.style.borderColor = '#93c5fd'}
              onBlur={(e) => e.currentTarget.style.borderColor = 'var(--border-medium)'}
            />
          </div>
        </div>

        {/* Table */}
        <div style={{ flex: 1, overflowY: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border-light)' }}>
                {['Ticket ID', 'Type', 'Subject', 'Priority', 'Status', 'Date Raised', ''].map(h => (
                  <th key={h} style={{
                    padding: '12px 20px', fontSize: '11px', fontWeight: '600',
                    color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.5px',
                    textAlign: 'left', backgroundColor: '#fafbfe'
                  }}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filteredTickets.map(ticket => {
                const sc = STATUS_CONFIG[ticket.status];
                const pc = PRIORITY_CONFIG[ticket.priority];
                const StatusIcon = sc.icon;
                return (
                  <tr
                    key={ticket.id}
                    onClick={() => onOpenTicket(ticket)}
                    style={{ borderBottom: '1px solid var(--border-light)', cursor: 'pointer', transition: 'background-color 0.15s' }}
                    onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#fafbfe'}
                    onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                  >
                    <td style={{ padding: '16px 20px' }}>
                      <span style={{ fontSize: '13px', fontWeight: '600', color: '#2563eb', fontFamily: 'monospace' }}>
                        {ticket.id}
                      </span>
                    </td>
                    <td style={{ padding: '16px 20px' }}>
                      <span style={{
                        fontSize: '12px', fontWeight: '600', padding: '3px 10px',
                        borderRadius: '6px', backgroundColor: '#f1f5f9', color: '#475569'
                      }}>
                        {ticket.type}
                      </span>
                    </td>
                    <td style={{ padding: '16px 20px' }}>
                      <span style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-main)' }}>
                        {ticket.subject}
                      </span>
                    </td>
                    <td style={{ padding: '16px 20px' }}>
                      <span style={{
                        fontSize: '11px', fontWeight: '600', padding: '3px 10px',
                        borderRadius: '6px', backgroundColor: pc.bg, color: pc.color
                      }}>
                        {ticket.priority}
                      </span>
                    </td>
                    <td style={{ padding: '16px 20px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <StatusIcon size={14} color={sc.color} />
                        <span style={{ fontSize: '12px', fontWeight: '600', color: sc.color }}>
                          {sc.label}
                        </span>
                      </div>
                    </td>
                    <td style={{ padding: '16px 20px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                        <Calendar size={12} color="#94a3b8" />
                        <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{ticket.date}</span>
                      </div>
                    </td>
                    <td style={{ padding: '16px 20px' }}>
                      <ChevronRight size={16} color="#94a3b8" />
                    </td>
                  </tr>
                );
              })}

              {filteredTickets.length === 0 && (
                <tr>
                  <td colSpan={7} style={{ padding: '60px 20px', textAlign: 'center' }}>
                    <Ticket size={40} color="#cbd5e1" style={{ marginBottom: '12px' }} />
                    <p style={{ fontSize: '15px', fontWeight: '600', color: '#94a3b8', marginBottom: '4px' }}>No tickets found</p>
                    <p style={{ fontSize: '13px', color: '#cbd5e1' }}>Try adjusting your search or filter</p>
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

export default UserTicketListingPage;
