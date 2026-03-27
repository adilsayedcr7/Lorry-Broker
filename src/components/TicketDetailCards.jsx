import React, { useState } from 'react';
import { Building2, User, BarChart2, MapPin, Shield, FileText, Eye, Upload, XCircle, RefreshCcw, UserCircle2, Trash2, RotateCw } from 'lucide-react';
import CompanyProfileModal from './CompanyProfileModal';

/* 
 * Wrapper for all new detail cards to ensure consistency.
 */
export const DetailCard = ({ icon: Icon, iconBg = '#f1f5f9', iconColor = 'var(--text-main)', title, rightContent, children }) => (
  <div style={{
    backgroundColor: '#ffffff',
    borderRadius: '16px',
    border: '1px solid var(--border-medium)',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden'
  }}>
    {/* Header */}
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '16px 20px',
      borderBottom: '1px solid var(--border-light)'
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ 
          width: '32px', height: '32px', borderRadius: '8px', 
          backgroundColor: iconBg, color: iconColor, 
          display: 'flex', alignItems: 'center', justifyContent: 'center' 
        }}>
          <Icon size={18} />
        </div>
        <span style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-main)' }}>{title}</span>
      </div>
      {rightContent && <div>{rightContent}</div>}
    </div>
    
    {/* Body */}
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      {children}
    </div>
  </div>
);

/* 
 * 1. Company Details Card
 */
export const CompanyDetailsCard = ({ company }) => {
  const [showProfile, setShowProfile] = useState(false);
  const [internalNote, setInternalNote] = useState('previous tickets resolved cleanly. Likely uploaded the wrong file by mistake.');

  const data = company || {
    name: 'ABClog123 Pvt. Ltd.',
    type: 'Logistics & Transport • Private Limited',
    email: 'johndoe@gmail.com',
    phone: '+91 12345 67890',
    contactPerson: 'John Doe',
    activity: 'FTL, LTL, Cold Chain',
    address: 'Plot 14, MIDC Industrial Area, Andheri East, Mumbai – 400 093, Maharashtra'
  };

  const getInitials = (name) => name.substring(0, 2).toUpperCase();

  return (
    <>
    <DetailCard icon={Building2} iconBg="#eff6ff" iconColor="#3b82f6" title="Company Details">
      
      {/* Top Profile Section */}
      <div style={{ padding: '24px 20px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-light)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div style={{ 
            width: '64px', height: '64px', borderRadius: '16px', 
            backgroundColor: '#f8fafc', border: '1px solid var(--border-medium)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '20px', fontWeight: '700', color: '#3b82f6'
          }}>
            {getInitials(data.name)}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <span style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-main)' }}>{data.name}</span>
            <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{data.type}</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '4px' }}>
              <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{data.email}</span>
              <span style={{ 
                padding: '2px 8px', backgroundColor: '#dcfce7', color: '#16a34a', 
                borderRadius: '12px', fontSize: '12px', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '4px' 
              }}>
                ✓ OTP Verified
              </span>
            </div>
          </div>
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '4px' }}>
          <span style={{ fontSize: '12px', color: 'var(--text-muted)', fontWeight: '500' }}>Registered Mobile</span>
          <span style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-main)' }}>{data.phone}</span>
        </div>
      </div>

      {/* Grid section */}
      <div style={{ padding: '20px' }}>
        <span style={{ fontSize: '11px', fontWeight: '700', color: 'var(--text-muted)', letterSpacing: '0.5px', textTransform: 'uppercase', marginBottom: '16px', display: 'block' }}>
          BUSINESS DETAILS
        </span>
        
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px', marginBottom: '20px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)' }}>
              <Building2 size={14} />
              <span style={{ fontSize: '11px', fontWeight: '600', letterSpacing: '0.5px' }}>LEGAL NAME</span>
            </div>
            <span style={{ fontSize: '14px', fontWeight: '500', color: 'var(--text-main)' }}>{data.name}</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)' }}>
              <User size={14} />
              <span style={{ fontSize: '11px', fontWeight: '600', letterSpacing: '0.5px' }}>CONTACT PERSON</span>
            </div>
            <span style={{ fontSize: '14px', fontWeight: '500', color: 'var(--text-main)' }}>{data.contactPerson}</span>
          </div>
        </div>

        <div style={{ height: '1px', backgroundColor: 'var(--border-light)', margin: '0 -20px 20px -20px' }} />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '32px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)' }}>
              <BarChart2 size={14} />
              <span style={{ fontSize: '11px', fontWeight: '600', letterSpacing: '0.5px' }}>BUSINESS ACTIVITY</span>
            </div>
            <span style={{ fontSize: '14px', fontWeight: '500', color: 'var(--text-main)' }}>{data.activity}</span>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-muted)' }}>
              <MapPin size={14} />
              <span style={{ fontSize: '11px', fontWeight: '600', letterSpacing: '0.5px' }}>BUSINESS ADDRESS</span>
            </div>
            <span style={{ fontSize: '14px', fontWeight: '500', color: 'var(--text-main)' }}>{data.address}</span>
          </div>
        </div>
      </div>

      {/* Internal Note — Editable */}
      <div style={{ padding: '0 20px 20px 20px' }}>
        <div style={{ height: '1px', backgroundColor: 'var(--border-light)', margin: '0 -20px 16px -20px' }} />
        <span style={{ fontSize: '11px', fontWeight: '600', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.5px', marginBottom: '8px', display: 'block' }}>
          INTERNAL NOTE
        </span>
        <textarea
          value={internalNote}
          onChange={(e) => setInternalNote(e.target.value)}
          placeholder="Click to add an internal note..."
          style={{ 
            width: '100%', padding: '12px 16px', borderRadius: '8px', border: '1px solid #e2e8f0',
            backgroundColor: '#fafbfe', fontSize: '13px', color: 'var(--text-main)', lineHeight: '1.6',
            fontFamily: 'inherit', resize: 'none', outline: 'none', minHeight: '44px',
            transition: 'border-color 0.2s, box-shadow 0.2s', boxSizing: 'border-box',
          }}
          onFocus={(e) => { e.currentTarget.style.borderColor = '#93c5fd'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(147, 197, 253, 0.15)'; }}
          onBlur={(e) => { e.currentTarget.style.borderColor = '#e2e8f0'; e.currentTarget.style.boxShadow = 'none'; }}
          rows={2}
        />
      </div>

      {/* Action Footer */}
      <button 
        onClick={() => setShowProfile(true)}
        style={{
          width: '100%', padding: '16px', backgroundColor: '#f8fafc', border: 'none', borderTop: '1px solid var(--border-light)',
          color: '#3b82f6', fontSize: '14px', fontWeight: '600', cursor: 'pointer', transition: 'background-color 0.2s'
        }}
        onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#f1f5f9'}
        onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#f8fafc'}
      >
        View full profile
      </button>

    </DetailCard>

    {showProfile && <CompanyProfileModal onClose={() => setShowProfile(false)} />}
    </>
  );
};

/* 
 * 2. Verification Documents Card
 */
export const VerificationDocsCard = ({ documents, onStartVerification, onView, onResubmit }) => {
  const pendingCount = documents.filter(d => d.status === 'Pending').length;
  const verifiedCount = documents.filter(d => d.status === 'Verified' || d.status === 'Approved' || d.status === 'Rejected').length;
  const totalCount = documents.length;
  
  const rightContent = (
    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>Progress</span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{ width: '60px', height: '6px', backgroundColor: '#e2e8f0', borderRadius: '3px', overflow: 'hidden' }}>
            <div style={{ 
              width: `${(verifiedCount / totalCount) * 100}%`, height: '100%', 
              backgroundColor: pendingCount === 0 ? '#10b981' : '#10b981',
              borderRadius: '3px', transition: 'width 0.3s'
            }} />
          </div>
          <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>{verifiedCount} / {totalCount}</span>
        </div>
      </div>
      <button 
        disabled={pendingCount === 0}
        onClick={() => {
          onStartVerification && onStartVerification();
          window.dispatchEvent(new CustomEvent('addTicketAudit', { detail: { 
            type: 'verification_started',
            message: `Started SLA timer for complete document pack review.`, 
            tag: 'Timer Started',
            tagColor: '#3b82f6',
            color: '#3b82f6',
            bg: '#eff6ff',
            user: 'Adil' 
          } }));
        }}
        style={{
          padding: '8px 16px', backgroundColor: pendingCount === 0 ? '#e2e8f0' : '#2563eb',
          color: pendingCount === 0 ? '#94a3b8' : 'white', borderRadius: '8px', border: 'none',
          fontSize: '13px', fontWeight: '600', cursor: pendingCount === 0 ? 'not-allowed' : 'pointer',
          transition: 'all 0.2s'
        }}
        onMouseOver={(e) => { if(pendingCount > 0) e.currentTarget.style.backgroundColor = '#1d4ed8'; }}
        onMouseOut={(e) => { if(pendingCount > 0) e.currentTarget.style.backgroundColor = '#2563eb'; }}
      >
        Start Verification
      </button>
    </div>
  );

  return (
    <DetailCard icon={Shield} iconBg="#dcfce7" iconColor="#16a34a" title="Verification Documents" rightContent={rightContent}>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        {documents.map((doc, idx) => (
          <div key={idx} style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '16px 20px',
            borderBottom: idx < documents.length - 1 ? '1px solid #f8fafc' : 'none',
            backgroundColor: idx % 2 === 0 ? '#fffcfc' : 'white' // faint alternating tint like screenshot
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', width: '35%' }}>
              <div style={{ 
                padding: '4px 12px', borderRadius: '6px', fontSize: '12px', fontWeight: '700',
                backgroundColor: doc.type === 'GSTIN' ? '#fee2e2' : '#e0e7ff',
                color: doc.type === 'GSTIN' ? '#b91c1c' : '#4338ca',
                minWidth: '60px', textAlign: 'center'
              }}>
                {doc.type}
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '6px 12px', border: '1px solid #e2e8f0', borderRadius: '20px', backgroundColor: 'white' }}>
                <FileText size={14} color="#64748b" />
                <span style={{ fontSize: '13px', fontWeight: '500', color: '#334155' }}>{doc.filename}</span>
              </div>
            </div>

            <div style={{ width: '15%', color: '#94a3b8', fontSize: '13px', fontWeight: '500' }}>
              {doc.size}
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', width: '25%' }}>
              <span style={{ fontSize: '12px', color: '#94a3b8' }}>Uploaded</span>
              <span style={{ fontSize: '13px', color: '#64748b', fontWeight: '500' }}>{doc.uploaded}</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '25%' }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: '4px', padding: '4px 12px', borderRadius: '20px',
                border: doc.status === 'Rejected' ? '1px solid #fca5a5' : (doc.status === 'Pending' ? '1px solid #cbd5e1' : '1px solid #86efac'),
                backgroundColor: 'white',
                color: doc.status === 'Rejected' ? '#dc2626' : (doc.status === 'Pending' ? '#64748b' : '#16a34a'),
                fontSize: '12px', fontWeight: '600'
              }}>
                {doc.status === 'Rejected' && <XCircle size={12} />}
                {(doc.status === 'Approved' || doc.status === 'Verified') && '✓'}
                {doc.status}
              </div>
              <div style={{ display: 'flex', gap: '8px' }}>
                {doc.status === 'Rejected' && (
                  <button 
                    title="Mock User Resubmit"
                    onClick={() => onResubmit && onResubmit(doc)}
                    style={{ 
                      background: 'none', border: 'none', cursor: 'pointer', color: '#f59e0b', padding: '6px', borderRadius: '6px',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background-color 0.2s'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#fef3c7'}
                    onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                  >
                    <RotateCw size={16} />
                  </button>
                )}
                <button 
                  title="View Document"
                  onClick={() => {
                    onView && onView(doc, idx);
                    window.dispatchEvent(new CustomEvent('addTicketAudit', { detail: { 
                      type: 'docViewed',
                      message: `Individually viewed ${doc.type} document.`, 
                      tag: 'Viewed',
                      tagColor: '#6366f1',
                      color: '#6366f1',
                      bg: '#eef2ff',
                      user: 'Adil' 
                    } }));
                  }}
                  style={{ 
                    background: 'none', border: 'none', cursor: 'pointer', color: '#3b82f6', padding: '6px', borderRadius: '6px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'background-color 0.2s'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#eff6ff'}
                  onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                >
                  <Eye size={16} />
                </button>
              </div>
            </div>

          </div>
        ))}
      </div>
    </DetailCard>
  );
};

/* 
 * 3. Activity Log Card — Event-Driven
 *
 * EVENT TEMPLATES (saved for use when triggered):
 *   - created:    { type: 'created',    title: 'Ticket created',               tag: 'Created',   icon: FileText,    color: '#3b82f6', bg: '#eff6ff' }
 *   - viewed:     { type: 'viewed',     title: 'Ticket viewed',                                  icon: Eye,         color: '#64748b', bg: '#f1f5f9' }
 *   - uploaded:   { type: 'uploaded',   title: 'Documents uploaded',            tag: 'Uploaded',  icon: Upload,      color: '#10b981', bg: '#dcfce7', tagColor: '#16a34a' }
 *   - rejected:   { type: 'rejected',   title: 'GSTIN certificate rejected',   tag: 'Rejected',  icon: XCircle,     color: '#ef4444', bg: '#fee2e2', tagColor: '#dc2626' }
 *   - awaiting:   { type: 'awaiting',   title: 'Sent for resubmission',        tag: 'Awaiting',  icon: RefreshCcw,  color: '#f59e0b', bg: '#fef3c7', tagColor: '#64748b' }
 *   - reassigned: { type: 'reassigned', title: 'Ticket reassigned',                              icon: UserCircle2, color: '#8b5cf6', bg: '#ede9fe' }
 *   - docViewed:  { type: 'docViewed',  title: 'Document ID viewed',           tag: 'Viewed',    icon: Eye,         color: '#6366f1', bg: '#eef2ff', tagColor: '#6366f1' }
 */
export const ActivityLogCard = () => {
  const formatTime = () => {
    const now = new Date();
    let h = now.getHours(), m = now.getMinutes();
    const ampm = h >= 12 ? 'PM' : 'AM';
    h = h % 12 || 12;
    return `${h}:${m < 10 ? '0' + m : m} ${ampm}`;
  };

  const formatDate = () => {
    const months = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
    const d = new Date();
    return `${months[d.getMonth()]} ${d.getDate()}, ${d.getFullYear()}`;
  };

  const [events, setEvents] = React.useState([
    { type: 'created', title: 'Ticket created', time: '4:27 PM', date: formatDate(), tag: 'Created', user: 'System', icon: FileText, color: '#3b82f6', bg: '#eff6ff' }
  ]);

  React.useEffect(() => {
    const handler = (e) => {
      const detail = e.detail || {};
      const newEvent = {
        type: detail.type || 'docViewed',
        title: detail.message || 'Document ID viewed',
        time: formatTime(),
        date: formatDate(),
        tag: detail.tag || 'Viewed',
        tagColor: detail.tagColor || '#6366f1',
        user: detail.user || 'Adil Sayed (Admin)',
        icon: Eye,
        color: detail.color || '#6366f1',
        bg: detail.bg || '#eef2ff',
      };
      setEvents(prev => [newEvent, ...prev]);
    };
    window.addEventListener('addTicketAudit', handler);
    return () => window.removeEventListener('addTicketAudit', handler);
  }, []);

  // Group events by date
  const grouped = [];
  const dateMap = {};
  events.forEach(ev => {
    if (!dateMap[ev.date]) {
      dateMap[ev.date] = { date: ev.date, events: [] };
      grouped.push(dateMap[ev.date]);
    }
    dateMap[ev.date].events.push(ev);
  });

  // Flatten for "isLast" tracking
  const allEvents = grouped.flatMap(g => g.events);

  return (
    <div style={{
      backgroundColor: '#ffffff',
      borderRadius: '16px',
      border: '1px solid var(--border-medium)',
      display: 'flex',
      flexDirection: 'column',
      flex: 1,
      minHeight: 0,
      overflow: 'hidden'
    }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '16px 20px', borderBottom: '1px solid var(--border-light)', flexShrink: 0 }}>
        <div style={{ width: '32px', height: '32px', borderRadius: '8px', backgroundColor: '#fff7ed', color: '#ea580c', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <RefreshCcw size={16} />
        </div>
        <span style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-main)' }}>Activity Log</span>
      </div>

      {/* Scrollable Body */}
      <div style={{ padding: '0 20px', display: 'flex', flexDirection: 'column', overflowY: 'auto', flex: 1, minHeight: 0 }}>
        {grouped.length === 0 && (
          <div style={{ padding: '40px 0', textAlign: 'center', color: '#94a3b8', fontSize: '13px' }}>
            No activity yet
          </div>
        )}
        {grouped.map((dayGroup, gIdx) => (
          <div key={gIdx} style={{ display: 'flex', flexDirection: 'column' }}>
            {/* Date Separator */}
            <div style={{ display: 'flex', alignItems: 'center', margin: '20px 0 16px 0' }}>
              <span style={{ fontSize: '11px', fontWeight: '600', color: '#94a3b8', letterSpacing: '1px', marginRight: '16px', whiteSpace: 'nowrap' }}>{dayGroup.date}</span>
              <div style={{ flex: 1, height: '1px', backgroundColor: 'var(--border-light)' }} />
            </div>

            {/* Event Items */}
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              {dayGroup.events.map((ev, eIdx) => {
                const globalIdx = allEvents.indexOf(ev);
                const isLast = globalIdx === allEvents.length - 1;
                const IconComp = ev.icon;
                return (
                  <div key={eIdx} style={{ display: 'flex', position: 'relative', marginBottom: isLast ? '20px' : '0' }}>
                    {/* Vertical Line */}
                    {!isLast && (
                      <div style={{ position: 'absolute', left: '16px', top: '32px', bottom: '-16px', width: '2px', backgroundColor: '#e2e8f0' }} />
                    )}
                    
                    {/* Icon */}
                    <div style={{ 
                      width: '32px', height: '32px', borderRadius: '50%', backgroundColor: ev.bg, 
                      border: `1px solid ${ev.bg}`, color: ev.color, display: 'flex', alignItems: 'center', justifyContent: 'center',
                      zIndex: 1, marginRight: '16px', flexShrink: 0
                    }}>
                      <IconComp size={16} />
                    </div>

                    {/* Content */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', paddingBottom: '24px' }}>
                      <span style={{ fontSize: '15px', fontWeight: '500', color: 'var(--text-main)' }}>{ev.title}</span>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                        <span style={{ fontSize: '13px', color: '#94a3b8' }}>{ev.time}</span>
                        {ev.tag && (
                          <span style={{ 
                            padding: '2px 8px', borderRadius: '12px', border: `1px solid #e2e8f0`,
                            fontSize: '11px', fontWeight: '500', color: ev.tagColor || '#64748b' 
                          }}>
                            {ev.tag}
                          </span>
                        )}
                        <span style={{ fontSize: '13px', color: '#94a3b8' }}>· {ev.user}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
