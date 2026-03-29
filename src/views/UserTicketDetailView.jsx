import React, { useState, useEffect } from 'react';
import { ArrowLeft, Clock, CheckCircle, XCircle, AlertCircle, Paperclip, MessageSquare, User, Ticket, FileText, Eye, HelpCircle, X, Download, ZoomIn, ZoomOut, ChevronLeft, ChevronRight, Send, MessageCircle } from 'lucide-react';

const STATUS_CONFIG = {
  pending: { label: 'Pending', color: 'var(--semantic-warning-text)', bg: 'var(--semantic-warning-bg)', icon: Clock },
  in_progress: { label: 'In Progress', color: 'var(--semantic-info-text)', bg: 'var(--semantic-info-bg)', icon: AlertCircle },
  completed: { label: 'Completed', color: 'var(--semantic-success-text)', bg: 'var(--semantic-success-bg)', icon: CheckCircle },
  rejected: { label: 'Rejected', color: 'var(--semantic-error-text)', bg: 'var(--semantic-error-bg)', icon: XCircle },
};

const MOCK_TIMELINE = [
  { type: 'created', message: 'Ticket created and submitted for review', date: 'Mar 24, 2026 · 9:15 AM', actor: 'You' },
  { type: 'assigned', message: 'Assigned to Support Team', date: 'Mar 24, 2026 · 9:20 AM', actor: 'System' },
  { type: 'note', message: 'We are looking into your issue. Our team is reviewing the attached documents and will provide an update shortly. Please allow 24-48 hours for resolution.', date: 'Mar 24, 2026 · 11:30 AM', actor: 'Sarah R. (Admin)' },
  { type: 'update', message: 'Status changed to In Progress', date: 'Mar 24, 2026 · 11:32 AM', actor: 'Sarah R. (Admin)' },
  { type: 'note', message: 'We have identified the issue with your document upload. A fix is being deployed and should resolve within the next few hours.', date: 'Mar 24, 2026 · 2:15 PM', actor: 'Rajesh K. (Tech Support)' },
];

const MOCK_ATTACHMENTS = [
  { name: 'invoice.pdf', size: '1.2 MB', type: 'PDF', url: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=800' },
  { name: 'screenshot.png', size: '450 KB', type: 'Image', url: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=800' },
];

const UserTicketDetailView = ({ ticket, onBack }) => {
  const isKYCOnbording = ticket?.id === 'KYC-ONB-001';

  const [viewingDoc, setViewingDoc] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [commentText, setCommentText] = useState('');
  
  const initialNotes = isKYCOnbording ? [
    { id: 1, message: 'Welcome to Lorry Driver! Your onboarding ticket has been created. Please ensure all your KYC documents are uploaded in the profile section for verification.', actor: 'System', date: 'Mar 15, 2026 · 10:00 AM', from: 'admin' },
    { id: 2, message: 'Hi! I will be your onboarding specialist. I noticed your GSTIN certificate is a bit blurry. Could you please re-upload a clearer version?', actor: 'Sarah R. (Onboarding)', date: 'Mar 15, 2026 · 11:30 AM', from: 'admin' },
  ] : [
    { id: 1, message: 'We are looking into your issue. Our team is reviewing the attached documents and will provide an update shortly.', actor: 'Sarah R. (Admin)', date: 'Mar 24, 2026 · 11:30 AM', from: 'admin' },
    { id: 2, message: 'We have identified the issue with your document upload. A fix is being deployed.', actor: 'Rajesh K. (Tech Support)', date: 'Mar 24, 2026 · 2:15 PM', from: 'admin' },
  ];

  const [userNotes, setUserNotes] = useState(initialNotes);

  useEffect(() => {
    setUserNotes(initialNotes);
  }, [ticket?.id]);

  if (!ticket) return null;

  const sc = STATUS_CONFIG[ticket.status] || STATUS_CONFIG.pending;
  const StatusIcon = sc.icon;

  const openDoc = (file) => { setViewingDoc(file); setZoom(1); };
  const closeDoc = () => { setViewingDoc(null); setZoom(1); };
  const navDoc = (dir) => {
    const idx = MOCK_ATTACHMENTS.findIndex(f => f.name === viewingDoc.name);
    const next = idx + dir;
    if (next >= 0 && next < MOCK_ATTACHMENTS.length) {
      setViewingDoc(MOCK_ATTACHMENTS[next]);
      setZoom(1);
    }
  };

  const handlePostComment = () => {
    if (!commentText.trim()) return;
    const now = new Date();
    const h = now.getHours(), m = now.getMinutes();
    const ampm = h >= 12 ? 'PM' : 'AM';
    const h12 = h % 12 || 12;
    const months = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
    const dateStr = `${months[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()} · ${h12}:${m < 10 ? '0'+m : m} ${ampm}`;
    setUserNotes(prev => [...prev, {
      id: Date.now(), message: commentText.trim(), actor: 'You', date: dateStr, from: 'user'
    }]);
    setCommentText('');
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)', flex: 1, minHeight: 0, overflow: 'hidden' }}>
      
      {/* Admin-style Header Bar */}
      <div style={{
        backgroundColor: 'var(--card-bg)', borderRadius: '16px',
        padding: '16px 24px', display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', boxShadow: 'var(--shadow-sm)',
        border: '1px solid var(--border-medium)', gap: '16px', flexShrink: 0
      }}>
        {/* Left: Back + Ticket icon + ID */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <button 
            onClick={onBack}
            style={{
              width: '36px', height: '36px', borderRadius: '10px',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)',
              color: 'var(--text-muted)', cursor: 'pointer', transition: 'all 0.2s', flexShrink: 0
            }}
            onMouseOver={(e) => { e.currentTarget.style.backgroundColor = 'var(--border-medium)'; e.currentTarget.style.color = 'var(--text-main)'; }}
            onMouseOut={(e) => { e.currentTarget.style.backgroundColor = 'var(--bg-color)'; e.currentTarget.style.color = 'var(--text-muted)'; }}
          >
            <ArrowLeft size={18} />
          </button>
          <div style={{
            width: '44px', height: '44px', backgroundColor: 'var(--bg-color)', borderRadius: '12px',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            border: '1px solid var(--border-light)', flexShrink: 0
          }}>
            <Ticket size={20} color="var(--semantic-info-text)" />
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1px' }}>
            <span style={{ fontSize: '17px', fontWeight: '700', color: 'var(--text-main)', letterSpacing: '-0.2px' }}>
              Ticket #{ticket.id}
            </span>
            <span style={{ fontSize: '13px', color: 'var(--text-lighter)', fontWeight: '400' }}>
              {ticket.type} Request
            </span>
          </div>
        </div>

        {/* Right: Stats */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '28px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <span style={{ fontSize: '11px', color: 'var(--text-lighter)', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Status</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <div style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: sc.color }} />
              <span style={{ fontSize: '14px', color: sc.color, fontWeight: '600' }}>{sc.label}</span>
            </div>
          </div>

          <div style={{ width: '1px', height: '32px', backgroundColor: 'var(--bg-color)' }} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <span style={{ fontSize: '11px', color: 'var(--text-lighter)', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Raised On</span>
            <span style={{ fontSize: '14px', color: 'var(--text-main)', fontWeight: '600' }}>{ticket.date}</span>
          </div>

          <div style={{ width: '1px', height: '32px', backgroundColor: 'var(--bg-color)' }} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: '2px' }}>
            <span style={{ fontSize: '11px', color: 'var(--text-lighter)', fontWeight: '500', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Last Update</span>
            <span style={{ fontSize: '14px', color: 'var(--text-main)', fontWeight: '600' }}>{ticket.lastUpdate || '—'}</span>
          </div>
        </div>
      </div>

      {/* Scroll container for both columns */}
      <div style={{ flex: 1, overflowY: 'auto', minHeight: 0, paddingBottom: '8px' }}>
        <div style={{ display: 'flex', gap: 'var(--island-gap)', alignItems: 'stretch' }}>
          
          {/* Left Column — Details + Attachments */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)', minWidth: 0 }}>
            
            {/* Request Details */}
            <div style={{
              backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)',
              boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
              padding: '24px 28px'
            }}>
              <h3 style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-main)', marginBottom: '20px',
                display: 'flex', alignItems: 'center', gap: '10px'
              }}>
                <MessageSquare size={18} color="var(--semantic-info-text)" />
                Request Details
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div>
                  <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-lighter)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Subject</span>
                  <p style={{ fontSize: '16px', fontWeight: '600', color: 'var(--text-main)', marginTop: '6px' }}>
                    {ticket.subject}
                  </p>
                </div>

                <div>
                  <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-lighter)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Description</span>
                  <p style={{ fontSize: '14px', color: 'var(--text-muted)', lineHeight: '1.8', marginTop: '6px' }}>
                    {isKYCOnbording ? (
                      "This is your automated KYC Onboarding ticket. Use this space to communicate with our verification team, ask questions about document requirements, or get updates on your account activation status. Our team will guide you through the process here."
                    ) : (
                      `I am facing an issue with ${ticket.subject.toLowerCase()}. This has been affecting my operations and I need this resolved at the earliest. I have attached relevant documents for reference. Please look into this matter and provide a resolution as soon as possible.`
                    )}
                  </p>
                </div>
              </div>
            </div>


            {/* Notes & Comments Section */}
            <div style={{
              backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)',
              boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
              padding: '24px 28px'
            }}>
              <h3 style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-main)', marginBottom: '20px',
                display: 'flex', alignItems: 'center', gap: '10px'
              }}>
                <MessageCircle size={18} color="#8b5cf6" />
                Notes & Comments
                <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-lighter)', marginLeft: 'auto' }}>{userNotes.length}</span>
              </h3>

              {/* Notes List */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginBottom: '20px' }}>
                {userNotes.map(note => (
                  <div key={note.id} style={{
                    padding: '12px 16px', borderRadius: '10px',
                    backgroundColor: note.from === 'admin' ? 'var(--bg-color)' : 'var(--semantic-success-bg)',
                    border: `1px solid ${note.from === 'admin' ? 'var(--border-medium)' : 'var(--semantic-success-border)'}`,
                  }}>
                    <p style={{ fontSize: '13px', color: 'var(--text-main)', lineHeight: '1.6' }}>
                      {note.message}
                    </p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '8px' }}>
                      <div style={{
                        width: '20px', height: '20px', borderRadius: '50%',
                        backgroundColor: note.from === 'admin' ? 'var(--semantic-info-bg)' : 'var(--semantic-success-bg)',
                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                      }}>
                        <User size={11} color={note.from === 'admin' ? 'var(--semantic-info-text)' : 'var(--semantic-success-text)'} />
                      </div>
                      <span style={{ fontSize: '11px', fontWeight: '600', color: note.from === 'admin' ? 'var(--semantic-info-text)' : 'var(--semantic-success-text)' }}>{note.actor}</span>
                      <span style={{ fontSize: '11px', color: 'var(--border-dark)' }}>·</span>
                      <span style={{ fontSize: '11px', color: 'var(--text-lighter)' }}>{note.date}</span>
                      {note.from === 'admin' && (
                        <span style={{ fontSize: '10px', fontWeight: '500', color: 'var(--primary-blue)', backgroundColor: 'var(--primary-light)', padding: '1px 6px', borderRadius: '6px', marginLeft: 'auto' }}>Admin</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Comment Input — bottom, with inline send button */}
              <div style={{ position: 'relative' }}>
                <input
                  type="text"
                  value={commentText}
                  onChange={(e) => setCommentText(e.target.value)}
                  placeholder="Add a comment or question..."
                  style={{
                    width: '100%', padding: '12px 50px 12px 16px', borderRadius: '10px',
                    border: '1px solid var(--border-medium)', backgroundColor: 'var(--bg-color)',
                    fontSize: '13px', color: 'var(--text-main)',
                    outline: 'none', fontFamily: 'inherit', boxSizing: 'border-box',
                    transition: 'border-color 0.2s'
                  }}
                  onFocus={(e) => { e.currentTarget.style.borderColor = 'var(--semantic-info-border)'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(147,197,253,0.2)'; }}
                  onBlur={(e) => { e.currentTarget.style.borderColor = 'var(--border-medium)'; e.currentTarget.style.boxShadow = 'none'; }}
                  onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handlePostComment(); } }}
                />
                <button
                  onClick={handlePostComment}
                  disabled={!commentText.trim()}
                  style={{
                    position: 'absolute', right: '6px', top: '50%', transform: 'translateY(-50%)',
                    width: '32px', height: '32px', borderRadius: '8px', border: 'none',
                    backgroundColor: commentText.trim() ? 'var(--primary-blue)' : 'transparent',
                    color: commentText.trim() ? 'white' : 'var(--text-lighter)',
                    cursor: commentText.trim() ? 'pointer' : 'default',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    transition: 'all 0.2s'
                  }}
                >
                  <Send size={14} />
                </button>
              </div>
            </div>

            {/* Help Banner */}
            <div style={{
              backgroundColor: 'var(--semantic-info-bg)', borderRadius: 'var(--card-radius)',
              border: '1px solid var(--semantic-info-border)', padding: '16px 20px',
              display: 'flex', alignItems: 'flex-start', gap: '12px'
            }}>
              <HelpCircle size={18} color="var(--semantic-info-text)" style={{ flexShrink: 0, marginTop: '1px' }} />
              <div>
                <p style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)', marginBottom: '4px' }}>
                  Need to add more information?
                </p>
                <p style={{ fontSize: '12px', color: 'var(--semantic-info-text)', lineHeight: '1.5' }}>
                  Contact us at <strong>support@lorrydriver.in</strong> or call <strong>+91 12345 67890</strong> referencing ticket <strong>{ticket.id}</strong>.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column — Activity Timeline */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)', minWidth: 0 }}>
            
            {/* Attachments Card */}
            <div style={{
              backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)',
              boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
              padding: '24px 28px'
            }}>
              <h3 style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-main)', marginBottom: '16px',
                display: 'flex', alignItems: 'center', gap: '10px'
              }}>
                <Paperclip size={18} color="#8b5cf6" />
                Attachments
                <span style={{ fontSize: '12px', fontWeight: '600', color: 'var(--text-lighter)', marginLeft: 'auto' }}>2 files</span>
              </h3>
              <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                {MOCK_ATTACHMENTS.map(file => (
                  <div key={file.name} onClick={() => openDoc(file)} style={{
                    display: 'flex', alignItems: 'center', gap: '12px',
                    padding: '12px 16px', borderRadius: '10px',
                    backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)',
                    cursor: 'pointer', transition: 'all 0.15s', flex: '1', minWidth: '180px'
                  }}
                  onMouseOver={(e) => { e.currentTarget.style.borderColor = 'var(--semantic-info-border)'; e.currentTarget.style.backgroundColor = 'var(--semantic-info-bg)'; }}
                  onMouseOut={(e) => { e.currentTarget.style.borderColor = 'var(--border-medium)'; e.currentTarget.style.backgroundColor = 'var(--bg-color)'; }}
                  >
                    <div style={{
                      width: '40px', height: '40px', borderRadius: '10px',
                      backgroundColor: file.type === 'PDF' ? 'var(--semantic-error-bg)' : 'var(--semantic-success-bg)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0
                    }}>
                      <FileText size={18} color={file.type === 'PDF' ? 'var(--semantic-error-text)' : 'var(--semantic-success-text)'} />
                    </div>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <p style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)' }}>{file.name}</p>
                      <p style={{ fontSize: '11px', color: 'var(--text-lighter)', marginTop: '2px' }}>{file.size} · {file.type}</p>
                    </div>
                    <Eye size={16} color='var(--text-lighter)' />
                  </div>
                ))}
              </div>
            </div>

            {/* Activity Timeline */}
            <div style={{
              backgroundColor: 'var(--card-bg)', borderRadius: 'var(--card-radius)',
              boxShadow: 'var(--shadow-sm)', border: '1px solid var(--border-medium)',
              padding: '24px 28px'
            }}>
              <h3 style={{ fontSize: '15px', fontWeight: '700', color: 'var(--text-main)', marginBottom: '24px',
                display: 'flex', alignItems: 'center', gap: '10px'
              }}>
                <Clock size={18} color="var(--semantic-warning-text)" />
                Activity Timeline
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column' }}>
                {MOCK_TIMELINE.map((event, idx) => (
                  <div key={idx} style={{ display: 'flex', gap: '16px', position: 'relative' }}>
                    {idx < MOCK_TIMELINE.length - 1 && (
                      <div style={{
                        position: 'absolute', left: '11px', top: '24px', bottom: '-4px',
                        width: '2px', backgroundColor: 'var(--border-medium)'
                      }} />
                    )}
                    <div style={{
                      width: '24px', height: '24px', borderRadius: '50%', flexShrink: 0,
                      backgroundColor: event.type === 'note' ? 'var(--semantic-info-bg)' : event.type === 'created' ? 'var(--semantic-success-bg)' : 'var(--bg-color)',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      border: '2px solid var(--border-medium)', zIndex: 1
                    }}>
                      <div style={{
                        width: '8px', height: '8px', borderRadius: '50%',
                        backgroundColor: event.type === 'note' ? 'var(--semantic-info-text)' : event.type === 'created' ? 'var(--semantic-success-text)' : 'var(--text-lighter)'
                      }} />
                    </div>
                    <div style={{ flex: 1, paddingBottom: '24px' }}>
                      {event.type === 'note' ? (
                        <div style={{
                          padding: '12px 16px', borderRadius: '10px',
                          backgroundColor: 'var(--bg-color)', border: '1px solid var(--border-medium)',
                        }}>
                          <p style={{ fontSize: '13px', color: 'var(--text-main)', lineHeight: '1.6' }}>
                            {event.message}
                          </p>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '8px' }}>
                            <div style={{
                              width: '20px', height: '20px', borderRadius: '50%',
                              backgroundColor: 'var(--semantic-info-bg)', display: 'flex', alignItems: 'center', justifyContent: 'center'
                            }}>
                              <User size={11} color="var(--semantic-info-text)" />
                            </div>
                            <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--semantic-info-text)' }}>{event.actor}</span>
                            <span style={{ fontSize: '11px', color: 'var(--border-dark)' }}>·</span>
                            <span style={{ fontSize: '11px', color: 'var(--text-lighter)' }}>{event.date}</span>
                          </div>
                        </div>
                      ) : (
                        <>
                          <p style={{ fontSize: '13px', fontWeight: '500', color: 'var(--text-main)', lineHeight: '1.5' }}>
                            {event.message}
                          </p>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginTop: '4px' }}>
                            <span style={{ fontSize: '11px', color: 'var(--text-lighter)' }}>{event.actor}</span>
                            <span style={{ fontSize: '11px', color: 'var(--border-dark)' }}>·</span>
                            <span style={{ fontSize: '11px', color: 'var(--border-dark)' }}>{event.date}</span>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Notification Banner */}
            <div style={{
              padding: '14px 16px', borderRadius: 'var(--card-radius)',
              backgroundColor: 'var(--semantic-warning-bg)', border: '1px solid var(--semantic-warning-bg)',
              display: 'flex', alignItems: 'flex-start', gap: '10px'
            }}>
              <AlertCircle size={16} color="var(--semantic-warning-text)" style={{ flexShrink: 0, marginTop: '1px' }} />
              <p style={{ fontSize: '12px', color: 'var(--semantic-warning-text)', lineHeight: '1.5' }}>
                You will receive notifications when there are updates to your request. Estimated response time is 24-48 hours.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Document Viewer Modal */}
      {viewingDoc && (
        <div
          onClick={closeDoc}
          style={{
            position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.85)', zIndex: 9999,
            display: 'flex', flexDirection: 'column',
            animation: 'fadeIn 0.2s ease'
          }}
        >
          {/* Top Bar */}
          <div onClick={(e) => e.stopPropagation()} style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            padding: '16px 24px', borderBottom: '1px solid rgba(255,255,255,0.1)', flexShrink: 0
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{
                width: '36px', height: '36px', borderRadius: '10px',
                backgroundColor: viewingDoc.type === 'PDF' ? 'rgba(239,68,68,0.15)' : 'rgba(34,197,94,0.15)',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}>
                <FileText size={18} color={viewingDoc.type === 'PDF' ? 'var(--semantic-error-text)' : 'var(--semantic-success-text)'} />
              </div>
              <div>
                <p style={{ fontSize: '14px', fontWeight: '600', color: 'white' }}>{viewingDoc.name}</p>
                <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.5)', marginTop: '2px' }}>{viewingDoc.size} · {viewingDoc.type}</p>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <button onClick={() => setZoom(z => Math.max(0.5, z - 0.25))} style={{
                width: '36px', height: '36px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.2)',
                backgroundColor: 'rgba(255,255,255,0.1)', color: 'white', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}><ZoomOut size={16} /></button>
              <span style={{ fontSize: '13px', color: 'rgba(255,255,255,0.7)', fontWeight: '600', minWidth: '45px', textAlign: 'center' }}>{Math.round(zoom * 100)}%</span>
              <button onClick={() => setZoom(z => Math.min(3, z + 0.25))} style={{
                width: '36px', height: '36px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.2)',
                backgroundColor: 'rgba(255,255,255,0.1)', color: 'white', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}><ZoomIn size={16} /></button>
              <div style={{ width: '1px', height: '24px', backgroundColor: 'rgba(255,255,255,0.15)', margin: '0 4px' }} />
              <button style={{
                width: '36px', height: '36px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.2)',
                backgroundColor: 'rgba(255,255,255,0.1)', color: 'white', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}><Download size={16} /></button>
              <button onClick={closeDoc} style={{
                width: '36px', height: '36px', borderRadius: '8px', border: '1px solid rgba(255,255,255,0.2)',
                backgroundColor: 'rgba(239,68,68,0.15)', color: 'var(--semantic-error-text)', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center'
              }}><X size={18} /></button>
            </div>
          </div>

          {/* Document Content */}
          <div onClick={(e) => e.stopPropagation()} style={{
            flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
            overflow: 'auto', position: 'relative', padding: '24px'
          }}>
            {/* Nav arrows */}
            {MOCK_ATTACHMENTS.findIndex(f => f.name === viewingDoc.name) > 0 && (
              <button onClick={() => navDoc(-1)} style={{
                position: 'absolute', left: '24px', top: '50%', transform: 'translateY(-50%)',
                width: '44px', height: '44px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.2)',
                backgroundColor: 'rgba(0,0,0,0.5)', color: 'white', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2
              }}><ChevronLeft size={22} /></button>
            )}
            {MOCK_ATTACHMENTS.findIndex(f => f.name === viewingDoc.name) < MOCK_ATTACHMENTS.length - 1 && (
              <button onClick={() => navDoc(1)} style={{
                position: 'absolute', right: '24px', top: '50%', transform: 'translateY(-50%)',
                width: '44px', height: '44px', borderRadius: '50%', border: '1px solid rgba(255,255,255,0.2)',
                backgroundColor: 'rgba(0,0,0,0.5)', color: 'white', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2
              }}><ChevronRight size={22} /></button>
            )}

            <img
              src={viewingDoc.url}
              alt={viewingDoc.name}
              style={{
                maxWidth: '90%', maxHeight: '85vh',
                borderRadius: '12px', objectFit: 'contain',
                transform: `scale(${zoom})`, transition: 'transform 0.2s ease',
                boxShadow: '0 20px 60px rgba(0,0,0,0.5)'
              }}
            />
          </div>

          {/* Bottom file nav */}
          <div onClick={(e) => e.stopPropagation()} style={{
            display: 'flex', justifyContent: 'center', gap: '8px',
            padding: '12px 24px', borderTop: '1px solid rgba(255,255,255,0.1)', flexShrink: 0
          }}>
            {MOCK_ATTACHMENTS.map((f, i) => (
              <button key={f.name} onClick={() => { setViewingDoc(f); setZoom(1); }} style={{
                padding: '6px 14px', borderRadius: '8px', border: 'none',
                backgroundColor: viewingDoc.name === f.name ? 'rgba(59,130,246,0.3)' : 'rgba(255,255,255,0.08)',
                color: viewingDoc.name === f.name ? 'var(--semantic-info-border)' : 'rgba(255,255,255,0.5)',
                fontSize: '12px', fontWeight: '600', cursor: 'pointer', transition: 'all 0.15s'
              }}>
                {f.name}
              </button>
            ))}
          </div>
        </div>
      )}

      <style>{`@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }`}</style>
    </div>
  );
};

export default UserTicketDetailView;
