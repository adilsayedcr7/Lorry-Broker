import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { ListingTableLayout, StandardTable, StandardThead, StandardTh, StandardTr, StandardTd } from '../components/StandardTableLayout';
import { Ticket, Search, Filter, PlusCircle, Clock, CheckCircle, XCircle, AlertCircle, ChevronRight, Calendar } from 'lucide-react';

// Mock tickets raised by the user
const MOCK_USER_TICKETS = [
  { id: 'KYC-ONB-001', type: 'Account', subject: 'Company KYC Onboarding', status: 'in_progress', priority: 'High', date: 'Mar 15, 2026', lastUpdate: '1 hour ago' },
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
  pending: { label: 'Pending', color: 'var(--semantic-warning-text)', bg: 'var(--semantic-warning-bg)', icon: Clock },
  in_progress: { label: 'In Progress', color: 'var(--semantic-info-text)', bg: 'var(--semantic-info-bg)', icon: AlertCircle },
  completed: { label: 'Completed', color: 'var(--semantic-success-text)', bg: 'var(--semantic-success-bg)', icon: CheckCircle },
  rejected: { label: 'Rejected', color: 'var(--semantic-error-text)', bg: 'var(--semantic-error-bg)', icon: XCircle },
};

const TABS = ['All', 'Pending', 'In Progress', 'Completed', 'Rejected'];

const UserTicketListingPage = ({ userRole, onOpenTicket, onRaiseTicket, isKycPending }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  const tabKeyMap = { 'All': null, 'Pending': 'pending', 'In Progress': 'in_progress', 'Completed': 'completed', 'Rejected': 'rejected' };

  const filteredTickets = useMemo(() => MOCK_USER_TICKETS.filter(t => {
    const matchesTab = !tabKeyMap[activeTab] || t.status === tabKeyMap[activeTab];
    const matchesSearch = !searchQuery || t.subject.toLowerCase().includes(searchQuery.toLowerCase()) || t.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  }), [activeTab, searchQuery]);

  const counts = useMemo(() => ({
    'All': MOCK_USER_TICKETS.length,
    'Pending': MOCK_USER_TICKETS.filter(t => t.status === 'pending').length,
    'In Progress': MOCK_USER_TICKETS.filter(t => t.status === 'in_progress').length,
    'Completed': MOCK_USER_TICKETS.filter(t => t.status === 'completed').length,
    'Rejected': MOCK_USER_TICKETS.filter(t => t.status === 'rejected').length,
  }), []);

  if (isKycPending) {
    return (
      <div style={{ position: 'relative', height: '100%' }}>
        <div style={{
          backgroundColor: '#fffbeb', border: '1px solid #fef3c7', padding: '20px 32px',
          borderRadius: '16px', marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '20px',
          boxShadow: '0 10px 15px -3px rgba(251, 191, 36, 0.1), 0 4px 6px -2px rgba(251, 191, 36, 0.05)', 
          zIndex: 10, position: 'relative', animation: 'fadeIn 0.5s ease-out'
        }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: '#fef3c7', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <AlertCircle size={24} color="#d97706" />
          </div>
          <div style={{ flex: 1 }}>
            <h3 style={{ fontSize: '16px', fontWeight: '800', color: '#92400e', margin: '0 0 6px', letterSpacing: '-0.3px' }}>Action Required: Complete KYC Verification</h3>
            <p style={{ fontSize: '14px', color: '#b45309', margin: 0, lineHeight: '1.5', opacity: 0.9 }}>
              To unlock full platform features including load booking and payouts, please complete your mandatory identity verification. Your dashboard is currently in restricted view-only mode.
            </p>
          </div>
          <button onClick={() => navigate('/user/kyc')} style={{ padding: '12px 24px', backgroundColor: '#d97706', color: 'white', border: 'none', borderRadius: '10px', fontSize: '14px', fontWeight: '700', cursor: 'pointer', pointerEvents: 'auto', boxShadow: '0 4px 12px rgba(217, 119, 6, 0.25)', transition: 'transform 0.2s' }} onMouseOver={e=>e.currentTarget.style.transform='translateY(-1px)'} onMouseOut={e=>e.currentTarget.style.transform='translateY(0)'}>
            Verify Account
          </button>
        </div>
      </div>
    );
  }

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
            backgroundColor: 'var(--semantic-info-text)', color: 'white', border: 'none',
            fontSize: '14px', fontWeight: '600', cursor: 'pointer',
            boxShadow: '0 2px 8px rgba(59, 130, 246, 0.25)',
            transition: 'all 0.2s'
          }}
          onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--semantic-info-text)'}
          onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--semantic-info-text)'}
        >
          <PlusCircle size={16} />
          Raise a Request
        </button>
      </div>

      {/* Stats Cards */}
      <div style={{ display: 'flex', gap: 'var(--island-gap)' }}>
        {[
          { label: 'Total Tickets', value: counts['All'], color: 'var(--semantic-info-text)', bg: 'var(--semantic-info-bg)' },
          { label: 'Pending', value: counts['Pending'], color: 'var(--semantic-warning-text)', bg: 'var(--semantic-warning-bg)' },
          { label: 'In Progress', value: counts['In Progress'], color: 'var(--primary-blue)', bg: 'var(--primary-light)' },
          { label: 'Resolved', value: counts['Completed'], color: 'var(--semantic-success-text)', bg: 'var(--semantic-success-bg)' },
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
      <ListingTableLayout
        filters={
          <>
            <div style={{ display: 'flex', gap: '4px' }}>
              {TABS.map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  style={{
                    padding: '8px 16px', borderRadius: '8px', border: 'none',
                    fontSize: '13px', fontWeight: activeTab === tab ? '600' : '500',
                    backgroundColor: activeTab === tab ? 'var(--semantic-info-bg)' : 'transparent',
                    color: activeTab === tab ? 'var(--semantic-info-text)' : 'var(--text-muted)',
                    cursor: 'pointer', transition: 'all 0.15s',
                    display: 'flex', alignItems: 'center', gap: '6px'
                  }}
                >
                  {tab}
                  <span style={{
                    fontSize: '11px', fontWeight: '700', padding: '1px 6px',
                    borderRadius: '6px',
                    backgroundColor: activeTab === tab ? 'var(--semantic-info-bg)' : 'var(--bg-color)',
                    color: activeTab === tab ? 'var(--semantic-info-text)' : 'var(--text-lighter)'
                  }}>
                    {counts[tab]}
                  </span>
                </button>
              ))}
            </div>
            <div style={{ flex: 1 }} />
            <div style={{ position: 'relative' }}>
              <Search size={14} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-lighter)' }} />
              <input
                type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tickets..."
                style={{
                  padding: '8px 12px 8px 34px', borderRadius: '8px',
                  border: '1px solid var(--border-medium)', fontSize: '13px',
                  outline: 'none', width: '220px', color: 'var(--text-main)',
                  transition: 'border-color 0.2s', backgroundColor: 'transparent'
                }}
                onFocus={(e) => e.currentTarget.style.borderColor = 'var(--primary-blue)'}
                onBlur={(e) => e.currentTarget.style.borderColor = 'var(--border-medium)'}
              />
            </div>
          </>
        }
      >
        <StandardTable>
          <StandardThead>
            <tr>
              {['Ticket ID', 'Type', 'Subject', 'Status', 'Date Raised', ''].map((h, i) => (
                <StandardTh key={i} style={{ color: 'var(--text-lighter)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  {h}
                </StandardTh>
              ))}
            </tr>
          </StandardThead>
          <tbody>
            {filteredTickets.map(ticket => {
              const sc = STATUS_CONFIG[ticket.status];
              const StatusIcon = sc.icon;
              return (
                <StandardTr
                  key={ticket.id}
                  onClick={() => onOpenTicket(ticket)}
                  isHovered={false}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-color)'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  <StandardTd style={{ padding: '16px 20px' }}>
                    <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--semantic-info-text)', fontFamily: 'monospace' }}>
                      {ticket.id}
                    </span>
                  </StandardTd>
                  <StandardTd style={{ padding: '16px 20px' }}>
                    <span style={{
                      fontSize: '12px', fontWeight: '600', padding: '3px 10px',
                      borderRadius: '6px', backgroundColor: 'var(--bg-color)', color: 'var(--text-muted)'
                    }}>
                      {ticket.type}
                    </span>
                  </StandardTd>
                  <StandardTd style={{ padding: '16px 20px' }}>
                    <span style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-main)' }}>
                      {ticket.subject}
                    </span>
                  </StandardTd>
                  <StandardTd style={{ padding: '16px 20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <StatusIcon size={14} color={sc.color} />
                      <span style={{ fontSize: '12px', fontWeight: '600', color: sc.color }}>
                        {sc.label}
                      </span>
                    </div>
                  </StandardTd>
                  <StandardTd style={{ padding: '16px 20px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                      <Calendar size={12} color='var(--text-lighter)' />
                      <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>{ticket.date}</span>
                    </div>
                  </StandardTd>
                  <StandardTd style={{ padding: '16px 20px' }}>
                    <ChevronRight size={16} color='var(--text-lighter)' />
                  </StandardTd>
                </StandardTr>
              );
            })}

            {filteredTickets.length === 0 && (
              <tr>
                <td colSpan={6} style={{ padding: '60px 20px', textAlign: 'center' }}>
                  <Ticket size={40} color='var(--border-dark)' style={{ marginBottom: '12px' }} />
                  <p style={{ fontSize: '15px', fontWeight: '600', color: 'var(--text-lighter)', marginBottom: '4px' }}>No tickets found</p>
                  <p style={{ fontSize: '13px', color: 'var(--border-dark)' }}>Try adjusting your search or filter</p>
                </td>
              </tr>
            )}
          </tbody>
        </StandardTable>
      </ListingTableLayout>
    </div>
  );
};

export default UserTicketListingPage;
