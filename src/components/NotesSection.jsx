import React, { useState, useEffect } from 'react';
import { StickyNote, ChevronLeft, ChevronRight, Send, Paperclip } from 'lucide-react';
import { DetailCard } from './TicketDetailCards';

const MOCK_NOTES = [
  {
    id: 1,
    author: 'John Doe',
    initials: 'JD',
    type: 'EXTERNAL',
    date: 'Apr 21 · 4:32 PM',
    content: 'GSTIN certificate is not readable — please upload a clearer scan with all corners visible.',
    initialsBg: '#dbeafe',
    initialsColor: '#3b82f6'
  },
  {
    id: 2,
    author: 'Sarah R',
    initials: 'SR',
    type: 'INTERNAL',
    date: 'Apr 22 · 4:30 PM',
    content: 'Known client from 2024 — previous tickets resolved cleanly. Likely uploaded the wrong file by mistake.',
    initialsBg: '#f1f5f9',
    initialsColor: '#64748b'
  },
  {
    id: 3,
    author: 'John Doe',
    initials: 'JD',
    type: 'EXTERNAL',
    date: 'Apr 22 · 5:10 PM',
    content: 'This company has previous deals with us. Expedite if possible.',
    initialsBg: '#dbeafe',
    initialsColor: '#3b82f6'
  },
  {
    id: 4,
    author: 'Admin',
    initials: 'AD',
    type: 'INTERNAL',
    date: 'Apr 23 · 9:00 AM',
    content: 'Escalated to compliance team for manual review of the GSTIN document.',
    initialsBg: '#fef3c7',
    initialsColor: '#d97706'
  },
  {
    id: 5,
    author: 'Sarah R',
    initials: 'SR',
    type: 'INTERNAL',
    date: 'Apr 23 · 10:15 AM',
    content: 'Compliance confirmed the document is valid but low resolution. Asking for re-upload.',
    initialsBg: '#f1f5f9',
    initialsColor: '#64748b'
  },
  {
    id: 6,
    author: 'John Doe',
    initials: 'JD',
    type: 'EXTERNAL',
    date: 'Apr 23 · 11:00 AM',
    content: 'Re-uploaded GSTIN certificate with higher resolution scan.',
    initialsBg: '#dbeafe',
    initialsColor: '#3b82f6'
  },
  {
    id: 7,
    author: 'Admin',
    initials: 'AD',
    type: 'INTERNAL',
    date: 'Apr 23 · 2:00 PM',
    content: 'All documents verified. Ready for final approval.',
    initialsBg: '#fef3c7',
    initialsColor: '#d97706'
  },
];

const NOTES_PER_PAGE = 3;

const ACTION_LABELS = {
  approved: 'APPROVED',
  rejected: 'REJECTED',
  resubmission: 'RESUBMISSION',
};
const ACTION_COLORS = {
  approved: { bg: '#ecfdf5', color: '#059669', border: '#86efac' },
  rejected: { bg: '#fef2f2', color: '#ef4444', border: '#fca5a5' },
  resubmission: { bg: '#eff6ff', color: '#2563eb', border: '#93c5fd' },
};

const NotesSection = () => {
  const [notes, setNotes] = useState(MOCK_NOTES);
  const [currentPage, setCurrentPage] = useState(1);

  // Listen for action notes from ActionPane
  useEffect(() => {
    const handleActionNote = (e) => {
      const { content, action, isExternal } = e.detail;
      const now = new Date();
      const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const hours = now.getHours();
      const minutes = now.getMinutes().toString().padStart(2, '0');
      const ampm = hours >= 12 ? 'PM' : 'AM';
      const h = hours % 12 || 12;
      const dateStr = `${monthNames[now.getMonth()]} ${now.getDate()} · ${h}:${minutes} ${ampm}`;

      const newNote = {
        id: Date.now(),
        author: 'Larry R.',
        initials: 'LR',
        type: isExternal ? 'EXTERNAL' : 'INTERNAL',
        date: dateStr,
        content,
        initialsBg: '#ede9fe',
        initialsColor: '#7c3aed',
        action, // 'approved', 'rejected', 'resubmission'
      };

      setNotes(prev => [...prev, newNote]);
      // Navigate to the last page to show the new note
      setCurrentPage(Math.ceil((notes.length + 1) / NOTES_PER_PAGE));
    };

    window.addEventListener('addActionNote', handleActionNote);
    return () => window.removeEventListener('addActionNote', handleActionNote);
  }, [notes.length]);

  // Listen for doc comments from DocumentViewerModal
  useEffect(() => {
    const handleDocComment = (e) => {
      const { content, docName, docSize } = e.detail;
      const now = new Date();
      const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const hours = now.getHours();
      const minutes = now.getMinutes().toString().padStart(2, '0');
      const ampm = hours >= 12 ? 'PM' : 'AM';
      const h = hours % 12 || 12;
      const dateStr = `${monthNames[now.getMonth()]} ${now.getDate()} · ${h}:${minutes} ${ampm}`;

      const newNote = {
        id: Date.now(),
        author: 'Larry R.',
        initials: 'LR',
        type: 'INTERNAL',
        date: dateStr,
        content,
        initialsBg: '#ede9fe',
        initialsColor: '#7c3aed',
        docRef: { name: docName, size: docSize },
      };

      setNotes(prev => [...prev, newNote]);
      setCurrentPage(Math.ceil((notes.length + 1) / NOTES_PER_PAGE));
    };

    window.addEventListener('addDocComment', handleDocComment);
    return () => window.removeEventListener('addDocComment', handleDocComment);
  }, [notes.length]);

  const totalPages = Math.ceil(notes.length / NOTES_PER_PAGE);
  const startIdx = (currentPage - 1) * NOTES_PER_PAGE;
  const visibleNotes = notes.slice(startIdx, startIdx + NOTES_PER_PAGE);

  return (
    <DetailCard icon={StickyNote} iconBg="#fef3c7" iconColor="#d97706" title="Notes">
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        
        {visibleNotes.map((note, idx) => (
          <div key={note.id} style={{ 
            padding: '20px', 
            borderBottom: idx < visibleNotes.length - 1 ? '1px solid var(--border-light)' : 'none' 
          }}>
            {/* Note Header */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ 
                  width: '32px', height: '32px', borderRadius: '50%', 
                  backgroundColor: note.initialsBg, color: note.initialsColor,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '12px', fontWeight: '700'
                }}>
                  {note.initials}
                </div>
                <span style={{ fontSize: '14px', fontWeight: '600', color: 'var(--text-main)' }}>{note.author}</span>
                <span style={{
                  padding: '2px 8px', borderRadius: '12px', fontSize: '11px', fontWeight: '600',
                  display: 'flex', alignItems: 'center', gap: '4px',
                  backgroundColor: note.type === 'EXTERNAL' ? '#dbeafe' : '#f1f5f9',
                  color: note.type === 'EXTERNAL' ? '#2563eb' : '#64748b',
                  border: `1px solid ${note.type === 'EXTERNAL' ? '#bfdbfe' : '#e2e8f0'}`
                }}>
                  {note.type === 'EXTERNAL' ? '↗' : '🔒'} {note.type}
                </span>
                {note.action && (
                  <span style={{
                    padding: '2px 8px', borderRadius: '12px', fontSize: '10px', fontWeight: '700',
                    letterSpacing: '0.5px',
                    backgroundColor: ACTION_COLORS[note.action]?.bg || '#f1f5f9',
                    color: ACTION_COLORS[note.action]?.color || '#64748b',
                    border: `1px solid ${ACTION_COLORS[note.action]?.border || '#e2e8f0'}`,
                  }}>
                    {ACTION_LABELS[note.action]}
                  </span>
                )}
              </div>
              <span style={{ fontSize: '12px', color: '#94a3b8' }}>{note.date}</span>
            </div>
            
            {/* Note Content */}
            <p style={{ fontSize: '14px', color: 'var(--text-main)', lineHeight: '1.6', margin: 0 }}>
              {note.content}
            </p>

            {/* Document Reference Link */}
            {note.docRef && (
              <button
                onClick={() => {
                  window.dispatchEvent(new CustomEvent('openDocFromNote', {
                    detail: { name: note.docRef.name, size: note.docRef.size }
                  }));
                }}
                style={{
                  marginTop: '10px', padding: '8px 12px', borderRadius: '8px',
                  backgroundColor: '#eff6ff', border: '1px solid #bfdbfe',
                  display: 'inline-flex', alignItems: 'center', gap: '8px',
                  cursor: 'pointer', transition: 'all 0.2s', fontSize: '12px',
                  color: '#2563eb', fontWeight: '600',
                }}
                onMouseOver={(e) => { e.currentTarget.style.backgroundColor = '#dbeafe'; }}
                onMouseOut={(e) => { e.currentTarget.style.backgroundColor = '#eff6ff'; }}
              >
                <Paperclip size={13} />
                {note.docRef.name}
                <span style={{ color: '#93c5fd', fontWeight: '400' }}>· Open Document</span>
              </button>
            )}
          </div>
        ))}
        
        {/* Pagination Footer */}
        <div style={{ 
          padding: '16px 20px', 
          borderTop: '1px solid var(--border-light)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between'
        }}>
          <span style={{ fontSize: '13px', color: '#94a3b8' }}>
            {startIdx + 1}–{Math.min(startIdx + NOTES_PER_PAGE, notes.length)} of {notes.length} notes
          </span>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <button 
              onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
              disabled={currentPage === 1}
              style={{
                width: '32px', height: '32px', borderRadius: '8px',
                border: '1px solid #e2e8f0', backgroundColor: 'white',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: currentPage === 1 ? 'not-allowed' : 'pointer',
                color: currentPage === 1 ? '#cbd5e1' : '#64748b',
                transition: 'all 0.2s'
              }}
            >
              <ChevronLeft size={16} />
            </button>
            
            {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
              <button key={page}
                onClick={() => setCurrentPage(page)}
                style={{
                  width: '32px', height: '32px', borderRadius: '8px',
                  border: page === currentPage ? '1px solid #3b82f6' : '1px solid transparent',
                  backgroundColor: page === currentPage ? '#3b82f6' : 'transparent',
                  color: page === currentPage ? 'white' : '#64748b',
                  fontSize: '13px', fontWeight: '600',
                  cursor: 'pointer', transition: 'all 0.2s',
                  display: 'flex', alignItems: 'center', justifyContent: 'center'
                }}
              >
                {page}
              </button>
            ))}
            
            <button 
              onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
              disabled={currentPage === totalPages}
              style={{
                width: '32px', height: '32px', borderRadius: '8px',
                border: '1px solid #e2e8f0', backgroundColor: 'white',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                cursor: currentPage === totalPages ? 'not-allowed' : 'pointer',
                color: currentPage === totalPages ? '#cbd5e1' : '#64748b',
                transition: 'all 0.2s'
              }}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </DetailCard>
  );
};

export default NotesSection;
