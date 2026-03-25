import React from 'react';
import { ArrowLeft, Clock, CheckCircle, XCircle, AlertCircle, Paperclip, MessageSquare, User, Calendar, Tag, ChevronRight } from 'lucide-react';

const STATUS_CONFIG = {
  pending: { label: 'Pending', color: '#f59e0b', bg: '#fffbeb', icon: Clock },
  in_progress: { label: 'In Progress', color: '#3b82f6', bg: '#eff6ff', icon: AlertCircle },
  completed: { label: 'Completed', color: '#10b981', bg: '#ecfdf5', icon: CheckCircle },
  rejected: { label: 'Rejected', color: '#ef4444', bg: '#fef2f2', icon: XCircle },
};

// Mock timeline
const MOCK_TIMELINE = [
  { type: 'created', message: 'Ticket created', date: 'Mar 24, 2026 · 9:15 AM', actor: 'You' },
  { type: 'assigned', message: 'Assigned to Support Team', date: 'Mar 24, 2026 · 9:20 AM', actor: 'System' },
  { type: 'note', message: 'We are looking into your issue. Please allow 24-48 hours for resolution.', date: 'Mar 24, 2026 · 11:30 AM', actor: 'Sarah R. (Admin)' },
  { type: 'update', message: 'Status changed to In Progress', date: 'Mar 24, 2026 · 11:32 AM', actor: 'Sarah R. (Admin)' },
];

const UserTicketDetailView = ({ ticket, onBack }) => {
  if (!ticket) return null;

  const sc = STATUS_CONFIG[ticket.status] || STATUS_CONFIG.pending;
  const StatusIcon = sc.icon;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)', flex: 1 }}>
      
      {/* Header */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)',
        padding: '20px 28px', boxShadow: 'var(--shadow-sm)',
        border: '1px solid var(--border-medium)',
        display: 'flex', justifyContent: 'space-between', alignItems: 'center'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button
            onClick={onBack}
            style={{
              width: '36px', height: '36px', borderRadius: '10px',
              border: '1px solid var(--border-medium)', backgroundColor: 'white',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', color: 'var(--text-muted)', transition: 'all 0.2s'
            }}
            onMouseOver={(e) => { e.currentTarget.style.backgroundColor = '#f8fafc'; }}
            onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'white'; }}
          >
            <ArrowLeft size={18} />
          </button>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '4px' }}>
              <h1 style={{ fontSize: '20px', fontWeight: '700', color: 'var(--text-main)' }}>
                {ticket.id}
              </h1>
              <div style={{
                display: 'flex', alignItems: 'center', gap: '6px',
                padding: '4px 12px', borderRadius: '20px',
                backgroundColor: sc.bg, border: `1px solid ${sc.color}30`
              }}>
                <StatusIcon size={14} color={sc.color} />
                <span style={{ fontSize: '12px', fontWeight: '600', color: sc.color }}>{sc.label}</span>
              </div>
            </div>
            <p style={{ fontSize: '13px', color: 'var(--text-muted)' }}>
              {ticket.type} · Raised on {ticket.date}
            </p>
          </div>
        </div>
      </div>

      {/* Content - Two Column */}
      <div style={{ display: 'flex', gap: 'var(--island-gap)', flex: 1, minHeight: 0 }}>
        
        {/* Left Column - Details */}
        <div style={{
          flex: 1.6, display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)', overflowY: 'auto'
        }}>
          
          {/* Ticket Details Card */}
          <div style={{
            backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)',
            boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
            padding: '24px 28px'
          }}>
            <h3 style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-main)', marginBottom: '20px',
              display: 'flex', alignItems: 'center', gap: '10px'
            }}>
              <MessageSquare size={18} color="#3b82f6" />
              Request Details
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <span style={{ fontSize: '11px', fontWeight: '600', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Subject</span>
                <p style={{ fontSize: '15px', fontWeight: '600', color: 'var(--text-main)', marginTop: '4px' }}>
                  {ticket.subject}
                </p>
              </div>

              <div>
                <span style={{ fontSize: '11px', fontWeight: '600', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Description</span>
                <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: '1.7', marginTop: '4px' }}>
                  I am facing an issue with {ticket.subject.toLowerCase()}. This has been affecting my operations 
                  and I need this resolved at the earliest. I have attached relevant documents for reference.
                  Please look into this matter and provide a resolution.
                </p>
              </div>

              {/* Info Grid */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px', marginTop: '8px' }}>
                <div style={{ padding: '12px 16px', backgroundColor: '#fafbfe', borderRadius: '10px', border: '1px solid var(--border-light)' }}>
                  <span style={{ fontSize: '11px', fontWeight: '600', color: '#94a3b8', textTransform: 'uppercase' }}>Priority</span>
                  <p style={{ fontSize: '14px', fontWeight: '600', color: ticket.priority === 'High' ? '#ef4444' : ticket.priority === 'Medium' ? '#f59e0b' : '#64748b', marginTop: '4px' }}>
                    {ticket.priority}
                  </p>
                </div>
                <div style={{ padding: '12px 16px', backgroundColor: '#fafbfe', borderRadius: '10px', border: '1px solid var(--border-light)' }}>
                  <span style={{ fontSize: '11px', fontWeight: '600', color: '#94a3b8', textTransform: 'uppercase' }}>Type</span>
                  <p style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)', marginTop: '4px' }}>
                    {ticket.type}
                  </p>
                </div>
                <div style={{ padding: '12px 16px', backgroundColor: '#fafbfe', borderRadius: '10px', border: '1px solid var(--border-light)' }}>
                  <span style={{ fontSize: '11px', fontWeight: '600', color: '#94a3b8', textTransform: 'uppercase' }}>Last Update</span>
                  <p style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)', marginTop: '4px' }}>
                    {ticket.lastUpdate || '—'}
                  </p>
                </div>
              </div>

              {/* Attachments */}
              <div style={{ marginTop: '8px' }}>
                <span style={{ fontSize: '11px', fontWeight: '600', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                  Attachments
                </span>
                <div style={{ display: 'flex', gap: '8px', marginTop: '8px', flexWrap: 'wrap' }}>
                  {['invoice.pdf', 'screenshot.png'].map(name => (
                    <div key={name} style={{
                      display: 'flex', alignItems: 'center', gap: '8px',
                      padding: '8px 14px', borderRadius: '8px',
                      backgroundColor: '#f1f5f9', border: '1px solid #e2e8f0',
                      cursor: 'pointer', transition: 'all 0.15s'
                    }}>
                      <Paperclip size={13} color="#64748b" />
                      <span style={{ fontSize: '12px', fontWeight: '500', color: '#475569' }}>{name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Timeline & Admin Notes */}
        <div style={{
          flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)', overflowY: 'auto'
        }}>
          
          {/* Activity Timeline */}
          <div style={{
            backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)',
            boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
            padding: '24px 28px', flex: 1
          }}>
            <h3 style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-main)', marginBottom: '24px',
              display: 'flex', alignItems: 'center', gap: '10px'
            }}>
              <Clock size={18} color="#f59e0b" />
              Activity Timeline
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0' }}>
              {MOCK_TIMELINE.map((event, idx) => (
                <div key={idx} style={{ display: 'flex', gap: '16px', position: 'relative' }}>
                  {/* Vertical line */}
                  {idx < MOCK_TIMELINE.length - 1 && (
                    <div style={{
                      position: 'absolute', left: '11px', top: '24px', bottom: '-4px',
                      width: '2px', backgroundColor: '#e2e8f0'
                    }} />
                  )}

                  {/* Dot */}
                  <div style={{
                    width: '24px', height: '24px', borderRadius: '50%', flexShrink: 0,
                    backgroundColor: event.type === 'note' ? '#dbeafe' : event.type === 'created' ? '#ecfdf5' : '#f1f5f9',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    border: '2px solid white', zIndex: 1
                  }}>
                    <div style={{
                      width: '8px', height: '8px', borderRadius: '50%',
                      backgroundColor: event.type === 'note' ? '#3b82f6' : event.type === 'created' ? '#10b981' : '#94a3b8'
                    }} />
                  </div>

                  {/* Content */}
                  <div style={{ flex: 1, paddingBottom: '24px' }}>
                    <p style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-main)', lineHeight: '1.5' }}>
                      {event.message}
                    </p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
                      <span style={{ fontSize: '11px', color: '#94a3b8' }}>{event.actor}</span>
                      <span style={{ fontSize: '11px', color: '#cbd5e1' }}>·</span>
                      <span style={{ fontSize: '11px', color: '#cbd5e1' }}>{event.date}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Info banner */}
            <div style={{
              marginTop: '16px', padding: '14px 16px', borderRadius: '10px',
              backgroundColor: '#fffbeb', border: '1px solid #fde68a',
              display: 'flex', alignItems: 'flex-start', gap: '10px'
            }}>
              <AlertCircle size={16} color="#f59e0b" style={{ flexShrink: 0, marginTop: '1px' }} />
              <p style={{ fontSize: '12px', color: '#92400e', lineHeight: '1.5' }}>
                You will receive notifications when there are updates to your request. Estimated response time is 24-48 hours.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserTicketDetailView;
