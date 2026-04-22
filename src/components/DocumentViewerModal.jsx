import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { ChevronLeft, ChevronRight, Download, X, Eye, EyeOff, Send } from 'lucide-react';

const DocumentViewerModal = ({ document, onClose }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [isNumberVisible, setIsNumberVisible] = useState(false);
  const [comment, setComment] = useState('');
  const [commentSent, setCommentSent] = useState(false);
  const totalPages = 3; // Mock total pages

  if (!document) return null;

  const maskDocNumber = (num) => {
    if (!num) return '';
    if (num.length <= 4) return num;
    return '*'.repeat(num.length - 4) + num.slice(-4);
  };

  const handleToggleVisibility = () => {
    if (!isNumberVisible) {
      window.dispatchEvent(new CustomEvent('addTicketAudit', { detail: { message: `Reviewed sensitive ID Number for the ${document.name} document.` } }));
    }
    setIsNumberVisible(!isNumberVisible);
  };

  const handleSubmitComment = () => {
    if (!comment.trim()) return;
    
    window.dispatchEvent(new CustomEvent('addDocComment', {
      detail: {
        content: comment.trim(),
        docName: document.name,
        docSize: document.size || '',
      }
    }));

    window.dispatchEvent(new CustomEvent('addTicketAudit', {
      detail: { message: `Added comment on document "${document.name}"` }
    }));

    setComment('');
    setCommentSent(true);
    setTimeout(() => setCommentSent(false), 2000);
  };

  const modalContent = (
    <div style={{
      position: 'fixed',
      top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(15, 23, 42, 0.65)',
      zIndex: 10000,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px',
      backdropFilter: 'blur(12px)',
      animation: 'modalFadeIn 0.2s ease-out'
    }}>
      <style>{`
        @keyframes modalFadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes modalScaleUp { from { opacity: 0; transform: scale(0.95); } to { opacity: 1; transform: scale(1); } }
      `}</style>
      <div style={{
        width: '100%',
        maxWidth: '800px',
        height: '100%',
        maxHeight: '750px',
        backgroundColor: 'var(--card-bg)',
        borderRadius: '20px',
        boxShadow: 'var(--shadow-lg)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        border: '1px solid var(--border-medium)',
        animation: 'modalScaleUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
      }}>
        
        {/* Header */}
        <div style={{
          padding: '16px 24px',
          borderBottom: '1px solid var(--border-medium)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          backgroundColor: 'var(--bg-color)',
          flexShrink: 0
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <h2 style={{ fontSize: 'var(--heading-lg)', fontWeight: '700', color: 'var(--text-main)' }}>
              {document.name}
            </h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)' }}>
                {document.size || 'Document Preview'}
              </span>
              
              {document.number && (
                <div style={{ 
                  display: 'flex', alignItems: 'center', gap: '8px', 
                  backgroundColor: 'var(--card-bg)', padding: '4px 10px', 
                  borderRadius: '6px', border: '1px solid var(--border-medium)',
                  boxShadow: 'var(--shadow-sm)'
                }}>
                  <span style={{ fontSize: '11px', fontWeight: '600', color: 'var(--text-lighter)', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
                    DOC NO:
                  </span>
                  <span style={{ fontSize: '13px', fontWeight: '600', color: 'var(--text-main)', fontFamily: 'monospace', letterSpacing: '1px' }}>
                    {isNumberVisible ? document.number : maskDocNumber(document.number)}
                  </span>
                  <button 
                    onClick={handleToggleVisibility}
                    style={{
                      background: 'none', border: 'none', cursor: 'pointer',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: isNumberVisible ? 'var(--primary-blue)' : 'var(--text-lighter)',
                      padding: '2px', marginLeft: '4px', transition: 'color 0.2s'
                    }}
                    title={isNumberVisible ? "Hide Document Number" : "Show Document Number"}
                  >
                    {isNumberVisible ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
              )}
            </div>
          </div>

          <button 
            onClick={onClose}
            style={{ 
              width: '36px', height: '36px', borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              backgroundColor: 'var(--border-medium)', color: 'var(--text-main)',
              border: 'none', cursor: 'pointer', transition: 'background-color 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--border-dark)'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--border-medium)'}
          >
            <X size={18} />
          </button>
        </div>

        {/* Document Content */}
        <div style={{
          flex: 1,
          padding: '24px',
          backgroundColor: 'var(--bg-color)',
          overflowY: 'auto'
        }}>
          <div style={{
            height: '100%',
            backgroundColor: 'var(--card-bg)',
            border: '1px solid var(--border-medium)',
            borderRadius: '12px',
            boxShadow: 'var(--shadow-sm)',
            padding: '48px 56px',
            overflowY: 'auto',
          }}>
            <h3 style={{ textAlign: 'center', textDecoration: 'underline', marginBottom: '32px', fontWeight: '700', fontSize: 'var(--heading-sm)' }}>
              {document.name}
            </h3>
            <p style={{ fontSize: 'var(--body-sm)', lineHeight: '2', color: 'var(--text-muted)' }}>
              This is a mock placeholder for <strong>{document.name}</strong>. In production, a PDF viewer or image renderer would be embedded here.
              <br /><br />
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam in dui mauris.
              Vivamus hendrerit arcu sed erat molestie vehicula. Sed auctor neque eu tellus rhoncus ut eleifend nibh porttitor.
              Ut in nulla enim. Phasellus molestie magna non est bibendum non venenatis nisl tempor.
              <br /><br />
              Suspendisse dictum feugiat nisl ut dapibus. Mauris iaculis porttitor posuere. 
              Praesent id metus massa, ut blandit odio. Proin quis tortor orci. Etiam at risus et justo dignissim congue.
            </p>
          </div>
        </div>

        {/* Comment Input Bar */}
        <div style={{
          padding: '12px 24px',
          borderTop: '1px solid var(--border-light)',
          backgroundColor: 'var(--bg-color)',
          display: 'flex',
          gap: '10px',
          alignItems: 'center',
          flexShrink: 0,
        }}>
          <input
            type="text"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Enter') handleSubmitComment(); }}
            placeholder="Add a comment about this document..."
            style={{
              flex: 1, padding: '10px 14px', borderRadius: '10px',
              border: '1px solid var(--border-medium)', fontSize: '13px',
              outline: 'none', backgroundColor: 'var(--card-bg)',
              color: 'var(--text-main)', fontFamily: 'inherit',
              transition: 'border-color 0.2s',
            }}
            onFocus={(e) => { e.currentTarget.style.borderColor = 'var(--semantic-info-border)'; }}
            onBlur={(e) => { e.currentTarget.style.borderColor = 'var(--border-medium)'; }}
          />
          <button
            onClick={handleSubmitComment}
            disabled={!comment.trim()}
            style={{
              padding: '10px 16px', borderRadius: '10px',
              backgroundColor: comment.trim() ? 'var(--semantic-info-text)' : 'var(--border-medium)',
              color: comment.trim() ? 'white' : 'var(--text-lighter)',
              border: 'none', cursor: comment.trim() ? 'pointer' : 'not-allowed',
              display: 'flex', alignItems: 'center', gap: '6px',
              fontSize: '13px', fontWeight: '600',
              transition: 'all 0.2s',
            }}
            onMouseOver={(e) => { if (comment.trim()) e.currentTarget.style.backgroundColor = 'var(--semantic-info-text)'; }}
            onMouseOut={(e) => { if (comment.trim()) e.currentTarget.style.backgroundColor = 'var(--semantic-info-text)'; }}
          >
            <Send size={14} />
            {commentSent ? 'Sent!' : 'Send'}
          </button>
        </div>

        {/* Footer with page pagination */}
        <div style={{
          padding: '14px 24px',
          borderTop: '1px solid var(--border-medium)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          backgroundColor: 'var(--card-bg)',
          flexShrink: 0
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <button 
              disabled={currentPage === 1}
              onClick={() => setCurrentPage(p => p - 1)}
              style={{
                width: '34px', height: '34px', borderRadius: '8px',
                border: '1px solid var(--border-medium)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                backgroundColor: 'var(--card-bg)',
                color: currentPage === 1 ? 'var(--disabled-text)' : 'var(--text-main)',
                cursor: currentPage === 1 ? 'not-allowed' : 'pointer'
              }}
            >
              <ChevronLeft size={16} />
            </button>
            <span style={{ fontSize: 'var(--body-md)', color: 'var(--text-main)', fontWeight: '500' }}>
              Page {currentPage} of {totalPages}
            </span>
            <button 
              disabled={currentPage === totalPages}
              onClick={() => setCurrentPage(p => p + 1)}
              style={{
                width: '34px', height: '34px', borderRadius: '8px',
                border: '1px solid var(--border-medium)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                backgroundColor: 'var(--card-bg)',
                color: currentPage === totalPages ? 'var(--disabled-text)' : 'var(--text-main)',
                cursor: currentPage === totalPages ? 'not-allowed' : 'pointer'
              }}
            >
              <ChevronRight size={16} />
            </button>
          </div>

          <button style={{
            display: 'flex', alignItems: 'center', gap: '8px',
            padding: '8px 16px', borderRadius: '8px',
            border: '1px solid var(--border-medium)',
            color: 'var(--text-main)', fontSize: 'var(--body-sm)',
            fontWeight: '500', backgroundColor: 'var(--card-bg)',
            cursor: 'pointer', transition: 'background-color 0.2s'
          }}
          onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-color)'}
          onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--card-bg)'}
          >
            <Download size={14} /> Download
          </button>
        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

export default DocumentViewerModal;
