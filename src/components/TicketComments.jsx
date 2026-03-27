import React, { useState } from 'react';
import { Send, User } from 'lucide-react';

const mockComments = [
  {
    id: 1,
    author: 'System',
    role: 'Automated',
    content: 'Ticket was created and assigned to the support queue.',
    timestamp: '2 hours ago',
    isSystem: true
  },
  {
    id: 2,
    author: 'Rahul Sharma',
    role: 'Support Agent',
    content: 'Checked the attached documents. Everything seems in order, but we are waiting on the final compliance check.',
    timestamp: '1 hour ago',
    isSystem: false
  }
];

const TicketComments = () => {
  const [comments, setComments] = useState(mockComments);
  const [newComment, setNewComment] = useState('');

  const handleAddComment = () => {
    if (!newComment.trim()) return;
    
    const newEntry = {
      id: Date.now(),
      author: 'Adil',
      role: 'Admin',
      content: newComment.trim(),
      timestamp: 'Just now',
      isSystem: false
    };

    setComments([newEntry, ...comments]);
    setNewComment('');
  };

  return (
    <div style={{
      backgroundColor: 'var(--card-bg)',
      borderRadius: 'var(--card-radius)',
      padding: 'var(--card-padding)',
      boxShadow: 'var(--shadow-sm)',
      border: '1px solid var(--border-medium)',
      display: 'flex',
      flexDirection: 'column',
      gap: '20px'
    }}>
      <h2 style={{ fontSize: 'var(--heading-sm)', fontWeight: '600', color: 'var(--text-main)' }}>
        Comments & Discussion
      </h2>

      {/* Input Area */}
      <div style={{ display: 'flex', gap: '12px' }}>
        <div style={{ 
          width: '36px', height: '36px', borderRadius: '50%', 
          backgroundColor: 'var(--primary-light)', color: 'var(--primary-blue)',
          display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 
        }}>
          <User size={18} />
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{
            display: 'flex',
            flexDirection: 'column',
            width: '100%',
            minHeight: '120px',
            borderRadius: '12px',
            border: '1px solid var(--border-medium)',
            backgroundColor: 'var(--bg-color)',
            transition: 'all 0.2s',
            overflow: 'hidden'
          }}
          onFocus={(e) => {
            e.currentTarget.style.border = '1px solid var(--primary-blue)';
            e.currentTarget.style.boxShadow = '0 0 0 3px var(--primary-light)';
            e.currentTarget.style.backgroundColor = 'var(--card-bg)';
          }}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget)) {
              e.currentTarget.style.border = '1px solid var(--border-medium)';
              e.currentTarget.style.boxShadow = 'none';
              e.currentTarget.style.backgroundColor = 'var(--bg-color)';
            }
          }}
          tabIndex={-1}
          >
            <textarea
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
              placeholder="Type your comment or note here..."
              style={{
                width: '100%',
                flex: 1,
                padding: '12px 16px',
                border: 'none',
                backgroundColor: 'transparent',
                fontSize: 'var(--body-md)',
                resize: 'none',
                outline: 'none',
                fontFamily: 'inherit',
                minHeight: '80px'
              }}
            />
            <div style={{ display: 'flex', justifyContent: 'flex-end', padding: '8px 12px 12px' }}>
              <button 
                onClick={handleAddComment}
                disabled={!newComment.trim()}
                style={{
                  display: 'flex', alignItems: 'center', gap: '8px',
                  padding: '8px 20px', borderRadius: '8px',
                  backgroundColor: newComment.trim() ? 'var(--primary-blue)' : 'var(--border-medium)',
                  color: newComment.trim() ? 'white' : 'var(--text-lighter)',
                  fontWeight: '600', fontSize: 'var(--body-sm)',
                  border: 'none', cursor: newComment.trim() ? 'pointer' : 'not-allowed',
                  transition: 'all 0.2s',
                  boxShadow: newComment.trim() ? '0 2px 4px rgba(37, 99, 235, 0.2)' : 'none'
                }}
              >
                <Send size={14} /> Send
              </button>
            </div>
          </div>
        </div>
      </div>

      <div style={{ height: '1px', backgroundColor: 'var(--border-light)' }} />

      {/* Timeline */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', paddingTop: '8px' }}>
        {comments.map((comment, i) => (
          <div key={comment.id} style={{ display: 'flex', gap: '16px', position: 'relative' }}>
            {/* Timeline Line */}
            {i !== comments.length - 1 && (
              <div style={{
                position: 'absolute', left: '17px', top: '36px', bottom: '-20px',
                width: '2px', backgroundColor: 'var(--border-light)'
              }} />
            )}

            {/* Avatar */}
            <div style={{ 
              width: '36px', height: '36px', borderRadius: '50%', 
              backgroundColor: comment.isSystem ? 'var(--bg-color)' : 'var(--primary-light)', 
              color: comment.isSystem ? 'var(--text-muted)' : 'var(--primary-blue)',
              display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              zIndex: 1, border: '2px solid var(--border-medium)'
            }}>
              <User size={16} />
            </div>

            {/* Content */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: 'var(--body-md)', fontWeight: '600', color: 'var(--text-main)' }}>
                  {comment.author}
                </span>
                <span style={{ fontSize: '11px', color: 'var(--text-muted)', backgroundColor: 'var(--border-light)', padding: '2px 8px', borderRadius: '10px', fontWeight: '500' }}>
                  {comment.role}
                </span>
                <span style={{ fontSize: '12px', color: 'var(--text-lighter)', marginLeft: 'auto' }}>
                  {comment.timestamp}
                </span>
              </div>
              <div style={{ 
                fontSize: 'var(--body-sm)', color: 'var(--text-main)', lineHeight: '1.5',
                backgroundColor: comment.isSystem ? 'var(--bg-color)' : 'var(--card-bg)',
                padding: comment.isSystem ? '12px' : '0',
                borderRadius: comment.isSystem ? '8px' : '0',
                border: comment.isSystem ? '1px solid var(--border-light)' : 'none'
              }}>
                {comment.content}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TicketComments;
