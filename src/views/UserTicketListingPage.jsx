import React, { useState, useMemo, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ListingTableLayout, StandardTable, StandardThead, StandardTh, StandardTr, StandardTd } from '../components/StandardTableLayout';
import { Ticket, Search, Filter, PlusCircle, Clock, CheckCircle, XCircle, AlertCircle, ChevronRight, Calendar } from 'lucide-react';
import { supabase } from '../lib/supabaseClient';

const STATUS_CONFIG = {
  pending: { label: 'Pending', color: 'var(--semantic-warning-text)', bg: 'var(--semantic-warning-bg)', icon: Clock },
  in_progress: { label: 'In Progress', color: 'var(--semantic-info-text)', bg: 'var(--semantic-info-bg)', icon: AlertCircle },
  completed: { label: 'Completed', color: 'var(--semantic-success-text)', bg: 'var(--semantic-success-bg)', icon: CheckCircle },
  rejected: { label: 'Rejected', color: 'var(--semantic-error-text)', bg: 'var(--semantic-error-bg)', icon: XCircle },
};

const TABS = ['All', 'Pending', 'In Progress', 'Completed', 'Rejected'];

const FALLBACK_COMPANY_TICKETS = [
  {
    id: 'TCK-CON-001',
    type: 'Billing',
    subject: 'GST Invoice mismatch for April 2026',
    status: 'pending',
    date: 'May 19, 2026',
    priority: 'Medium',
    tripId: null,
    amount: null,
    assignedGroup: 'Finance',
    assignedTo: 'Unassigned',
  },
  {
    id: 'TCK-CON-002',
    type: 'Technical',
    subject: 'API Webhook latency during load posting',
    status: 'completed',
    date: 'May 14, 2026',
    priority: 'Low',
    tripId: null,
    amount: null,
    assignedGroup: 'Engineering',
    assignedTo: 'Alok Kumar',
  },
  {
    id: 'TCK-CON-003',
    type: 'Dispute',
    subject: 'Dispute regarding cargo damage on trip TRP-500004',
    status: 'pending',
    date: 'May 17, 2026',
    priority: 'High',
    tripId: 'TRP-500004',
    amount: null,
    assignedGroup: 'Operations',
    assignedTo: 'Ops Team Lead',
  },
  {
    id: 'TCK-CON-004',
    type: 'Billing',
    subject: 'Overcharge on trip TRP-500010 due to toll miscalculation',
    status: 'in_progress',
    date: 'May 12, 2026',
    priority: 'Low',
    tripId: 'TRP-500010',
    amount: 150.00,
    assignedGroup: 'Finance',
    assignedTo: 'Arjun Nair',
  }
];

const FALLBACK_TRANSPORTER_TICKETS = [
  {
    id: 'TCK-TON-001',
    type: 'General Support',
    subject: 'Requesting access credentials for sub-operator role',
    status: 'pending',
    date: 'May 20, 2026',
    priority: 'Low',
    tripId: null,
    amount: null,
    assignedGroup: 'Support',
    assignedTo: 'Unassigned',
  },
  {
    id: 'TCK-TON-002',
    type: 'Support',
    subject: 'Delay in toll reimbursement for trip TRP-500003',
    status: 'pending',
    date: 'May 18, 2026',
    priority: 'Medium',
    tripId: 'TRP-500003',
    amount: 1200.00,
    assignedGroup: 'Finance',
    assignedTo: 'Ravi Menon',
  },
  {
    id: 'TCK-TON-003',
    type: 'Technical',
    subject: 'Unable to upload DL document inside Driver Onboarding flow',
    status: 'completed',
    date: 'May 15, 2026',
    priority: 'Medium',
    tripId: null,
    amount: null,
    assignedGroup: 'Support',
    assignedTo: 'Neha S.',
  },
  {
    id: 'TCK-TON-004',
    type: 'Billing',
    subject: 'Commission charge discrepancy on trip TRP-500005',
    status: 'completed',
    date: 'May 8, 2026',
    priority: 'Low',
    tripId: 'TRP-500005',
    amount: 350.00,
    assignedGroup: 'Finance',
    assignedTo: 'Arjun Nair',
  }
];

const UserTicketListingPage = ({ userRole, onOpenTicket, onRaiseTicket, isKycPending }) => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [tickets, setTickets] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  // Determine entity info
  const entityType = userRole || 'company';
  const entityId = entityType === 'company' 
    ? '10000000-1000-1000-1000-100000000001' 
    : '11111111-1111-1111-1111-111111111111';

  useEffect(() => {
    const fetchTickets = async () => {
      setIsLoading(true);
      try {
        const { data, error } = await supabase
          .from('tickets')
          .select('*')
          .eq('entity_type', entityType)
          .eq('entity_id', entityId)
          .order('created_at', { ascending: false });

        if (error) throw error;
        
        // Map status and date format
        const mapped = (data || []).map(t => {
          const statusLower = (t.status || 'Open').toLowerCase();
          let frontendStatus = 'pending';
          if (statusLower === 'open' || statusLower === 'pending') frontendStatus = 'pending';
          else if (statusLower === 'hold') frontendStatus = 'in_progress';
          else if (statusLower === 'resolved' || statusLower === 'closed') frontendStatus = 'completed';
          else frontendStatus = 'rejected';

          return {
            id: t.id,
            type: t.type,
            subject: t.subject,
            status: frontendStatus,
            date: t.created_at ? new Date(t.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : '—',
            priority: t.priority,
            tripId: t.trip_id,
            amount: t.amount,
            assignedGroup: t.assigned_group,
            assignedTo: t.assigned_to,
            rawStatus: t.status,
            createdAt: t.created_at,
          };
        });

        if (mapped.length === 0) {
          setTickets(entityType === 'company' ? FALLBACK_COMPANY_TICKETS : FALLBACK_TRANSPORTER_TICKETS);
        } else {
          setTickets(mapped);
        }
      } catch (err) {
        console.error('Error loading tickets:', err);
        setTickets(entityType === 'company' ? FALLBACK_COMPANY_TICKETS : FALLBACK_TRANSPORTER_TICKETS);
      } finally {
        setIsLoading(false);
      }
    };

    fetchTickets();
  }, [entityType, entityId]);

  const tabKeyMap = { 'All': null, 'Pending': 'pending', 'In Progress': 'in_progress', 'Completed': 'completed', 'Rejected': 'rejected' };

  const filteredTickets = useMemo(() => tickets.filter(t => {
    const matchesTab = !tabKeyMap[activeTab] || t.status === tabKeyMap[activeTab];
    const matchesSearch = !searchQuery || t.subject.toLowerCase().includes(searchQuery.toLowerCase()) || t.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  }), [activeTab, searchQuery, tickets]);

  const counts = useMemo(() => ({
    'All': tickets.length,
    'Pending': tickets.filter(t => t.status === 'pending').length,
    'In Progress': tickets.filter(t => t.status === 'in_progress').length,
    'Completed': tickets.filter(t => t.status === 'completed').length,
    'Rejected': tickets.filter(t => t.status === 'rejected').length,
  }), [tickets]);

  if (isKycPending) {
    return (
      <div style={{ position: 'relative', height: '100%' }}>
        <div style={{
          backgroundColor: 'var(--semantic-warning-bg)', border: '1px solid var(--border-medium)', padding: '20px 32px',
          borderRadius: '16px', marginBottom: '32px', display: 'flex', alignItems: 'center', gap: '20px',
          boxShadow: 'var(--shadow-sm)', 
          zIndex: 10, position: 'relative', animation: 'fadeIn 0.5s ease-out'
        }}>
          <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: 'var(--icon-bg-warning)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <AlertCircle size={24} color="var(--semantic-warning-text)" />
          </div>
          <div style={{ flex: 1 }}>
            <h3 style={{ fontSize: '16px', fontWeight: '800', color: 'var(--semantic-warning-text)', margin: '0 0 6px', letterSpacing: '-0.3px' }}>Action Required: Complete KYC Verification</h3>
            <p style={{ fontSize: '14px', color: 'var(--text-muted)', margin: 0, lineHeight: '1.5', opacity: 0.9 }}>
              To unlock full platform features including load booking and payouts, please complete your mandatory identity verification. Your dashboard is currently in restricted view-only mode.
            </p>
          </div>
          <button onClick={() => navigate('/user/kyc')} style={{ padding: '12px 24px', backgroundColor: 'var(--semantic-warning-text)', color: 'white', border: 'none', borderRadius: '10px', fontSize: '14px', fontWeight: '700', cursor: 'pointer', pointerEvents: 'auto', boxShadow: 'var(--shadow-sm)', transition: 'transform 0.2s' }} onMouseOver={e=>e.currentTarget.style.transform='translateY(-1px)'} onMouseOut={e=>e.currentTarget.style.transform='translateY(0)'}>
            Verify Account
          </button>
        </div>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', minHeight: '300px', gap: '12px' }}>
        <Clock size={36} color="var(--primary-blue)" style={{ animation: 'spin 2s linear infinite' }} />
        <p style={{ color: 'var(--text-muted)', fontSize: '15px', fontWeight: '500' }}>Loading your support tickets...</p>
        <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)', flex: 1, minHeight: 0, height: '100%' }}>
      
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
            backgroundColor: 'var(--primary-blue)', 
            backgroundImage: 'linear-gradient(to bottom, rgba(255,255,255,0.15), transparent)',
            color: 'white', 
            border: '1px solid rgba(255,255,255,0.1)',
            fontSize: '14px', fontWeight: '600', cursor: 'pointer',
            boxShadow: '0 4px 12px rgba(37, 99, 235, 0.2), inset 0 1px 0 rgba(255,255,255,0.1)',
            transition: 'all 0.2s',
            position: 'relative',
            overflow: 'hidden'
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--primary-hover)';
            e.currentTarget.style.transform = 'translateY(-1px)';
            e.currentTarget.style.boxShadow = '0 6px 16px rgba(37, 99, 235, 0.3), inset 0 1px 0 rgba(255,255,255,0.2)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.backgroundColor = 'var(--primary-blue)';
            e.currentTarget.style.transform = 'translateY(0)';
            e.currentTarget.style.boxShadow = '0 4px 12px rgba(37, 99, 235, 0.2), inset 0 1px 0 rgba(255,255,255,0.1)';
          }}
        >
          <PlusCircle size={16} />
          Raise a Request
        </button>
      </div>

      {/* Stats Cards */}
      <div style={{ display: 'flex', gap: 'var(--island-gap)' }}>
        {[
          { label: 'Total Tickets', value: counts['All'], color: 'var(--semantic-info-text)', bg: 'var(--icon-bg-primary)' },
          { label: 'Pending', value: counts['Pending'], color: 'var(--semantic-warning-text)', bg: 'var(--icon-bg-warning)' },
          { label: 'In Progress', value: counts['In Progress'], color: 'var(--primary-blue)', bg: 'var(--icon-bg-primary)' },
          { label: 'Resolved', value: counts['Completed'], color: 'var(--semantic-success-text)', bg: 'var(--icon-bg-success)' },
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
              {['Ticket ID', 'Type', 'Subject', 'Status', 'Date Raised'].map((h, i) => (
                <StandardTh key={i} style={{ color: 'var(--text-lighter)', fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  {h}
                </StandardTh>
              ))}
              <StandardTh style={{ width: '48px', textAlign: 'right', paddingRight: '24px' }} />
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
                  <StandardTd style={{ padding: '16px 24px 16px 0', textAlign: 'right' }}>
                    <ChevronRight size={16} color='var(--text-lighter)' style={{ display: 'inline-block' }} />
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
