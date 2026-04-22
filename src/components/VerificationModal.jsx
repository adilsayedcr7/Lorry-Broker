import React, { useState } from 'react';
import { createPortal } from 'react-dom';
import { ArrowLeft, ArrowRight, Download, Check, ChevronLeft, ChevronRight, Eye, EyeOff } from 'lucide-react';

const VerificationModal = ({ documents, onClose, onComplete, initialIndex = 0 }) => {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [matchStatus, setMatchStatus] = useState(null);
  const [rejectionReason, setRejectionReason] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [isNumberVisible, setIsNumberVisible] = useState(false);
  const totalPages = 3; // Mock total pages per document

  const currentDoc = documents[currentIndex];
  const totalDocs = documents.length;

  React.useEffect(() => {
    setMatchStatus(currentDoc?.matchStatus || null);
    setRejectionReason(currentDoc?.rejectionReason || '');
    setCurrentPage(1);
    setIsNumberVisible(false);
  }, [currentIndex, currentDoc]);

  const handleNext = (status) => {
    currentDoc.status = status;
    currentDoc.matchStatus = matchStatus;
    currentDoc.rejectionReason = status === 'Rejected' ? rejectionReason : '';

    if (currentIndex < documents.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      onComplete(documents);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  const maskDocNumber = (num) => {
    if (!num) return '';
    if (num.length <= 4) return num;
    return '*'.repeat(num.length - 4) + num.slice(-4);
  };

  const handleToggleVisibility = () => {
    if (!isNumberVisible) {
      window.dispatchEvent(new CustomEvent('addTicketAudit', { detail: { message: `Reviewed sensitive ID Number for the ${currentDoc.type} document.`, user: 'Larry R.' } }));
    }
    setIsNumberVisible(!isNumberVisible);
  };

  if (!currentDoc) return null;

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
        maxWidth: '1100px',
        height: '100%',
        maxHeight: '780px',
        backgroundColor: 'var(--card-bg)',
        borderRadius: '20px',
        boxShadow: 'var(--shadow-lg)',
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        border: '1px solid var(--border-medium)',
        animation: 'modalScaleUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
      }}>
        
        {/* Modal Header */}
        <div style={{
          padding: '16px 28px',
          borderBottom: '1px solid var(--border-medium)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          backgroundColor: 'var(--bg-color)',
          flexShrink: 0
        }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              <button 
                onClick={handlePrevious} 
                disabled={currentIndex === 0}
                style={{ background: 'none', border: 'none', cursor: currentIndex === 0 ? 'not-allowed' : 'pointer', color: currentIndex === 0 ? 'var(--border-dark)' : 'var(--text-main)', padding: '4px', display: 'flex' }}
              >
                <ChevronLeft size={20} />
              </button>
              <h2 style={{ fontSize: 'var(--heading-lg)', fontWeight: '700', color: 'var(--text-main)', margin: 0 }}>
                Document Verification
              </h2>
              <button 
                onClick={() => {
                  if (currentIndex < totalDocs - 1) setCurrentIndex(currentIndex + 1);
                }} 
                disabled={currentIndex === totalDocs - 1}
                style={{ background: 'none', border: 'none', cursor: currentIndex === totalDocs - 1 ? 'not-allowed' : 'pointer', color: currentIndex === totalDocs - 1 ? 'var(--border-dark)' : 'var(--text-main)', padding: '4px', display: 'flex' }}
              >
                <ChevronRight size={20} />
              </button>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)' }}>
                Reviewing {currentIndex + 1} of {totalDocs} documents — <strong>{currentDoc.type}</strong>
              </span>
              

            </div>
          </div>
          <button 
            onClick={onClose}
            style={{ 
              width: '36px', height: '36px', borderRadius: '50%',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              backgroundColor: 'var(--border-medium)', color: 'var(--text-main)',
              fontSize: '18px', border: 'none', cursor: 'pointer',
              transition: 'background-color 0.2s'
            }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--border-dark)'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--border-medium)'}
          >
            ×
          </button>
        </div>

        {/* Progress Bar */}
        <div style={{ 
          height: '3px', 
          backgroundColor: 'var(--border-light)',
          flexShrink: 0
        }}>
          <div style={{ 
            height: '100%', 
            width: `${((currentIndex + 1) / totalDocs) * 100}%`, 
            backgroundColor: 'var(--primary-blue)',
            transition: 'width 0.4s ease',
            borderRadius: '0 2px 2px 0'
          }} />
        </div>

        {/* Modal Body */}
        <div style={{ display: 'flex', flex: 1, overflow: 'hidden' }}>
          
          {/* Left Side: Document Preview */}
          <div style={{
            flex: 1,
            borderRight: '1px solid var(--border-medium)',
            padding: '28px',
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: 'var(--bg-color)'
          }}>
            {/* Document viewer */}
            <div style={{
              flex: 1,
              backgroundColor: 'var(--card-bg)',
              border: '1px solid var(--border-medium)',
              borderRadius: '12px',
              boxShadow: 'var(--shadow-sm)',
              padding: '48px 56px',
              overflowY: 'auto',
            }}>
              <h3 style={{ textAlign: 'center', textDecoration: 'underline', marginBottom: '32px', fontWeight: '700', fontSize: 'var(--heading-sm)' }}>
                {currentDoc.type} — Document Preview
              </h3>
              <p style={{ fontSize: 'var(--body-sm)', lineHeight: '2', color: 'var(--text-muted)' }}>
                Viewing <strong>{currentDoc.filename}</strong>. In production, the actual PDF or image will render here.
                <br /><br />
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam in dui mauris. 
                Vivamus hendrerit arcu sed erat molestie vehicula. Sed auctor neque eu tellus rhoncus ut eleifend nibh porttitor. 
                Ut in nulla enim. Phasellus molestie magna non est bibendum non venenatis nisl tempor.
              </p>
            </div>

            {/* Page pagination (pages of current document, NOT doc navigation) */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '20px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                <button 
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage(p => p - 1)}
                  style={{
                    width: '34px', height: '34px', borderRadius: '8px', border: '1px solid var(--border-medium)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    backgroundColor: 'var(--card-bg)', color: currentPage === 1 ? 'var(--disabled-text)' : 'var(--text-main)',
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
                    width: '34px', height: '34px', borderRadius: '8px', border: '1px solid var(--border-medium)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    backgroundColor: 'var(--card-bg)', color: currentPage === totalPages ? 'var(--disabled-text)' : 'var(--text-main)',
                    cursor: currentPage === totalPages ? 'not-allowed' : 'pointer'
                  }}
                >
                  <ChevronRight size={16} />
                </button>
              </div>

              <button style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                padding: '8px 16px', borderRadius: '8px', border: '1px solid var(--border-medium)',
                color: 'var(--text-main)', fontSize: 'var(--body-sm)', fontWeight: '500', 
                backgroundColor: 'var(--card-bg)', transition: 'background-color 0.2s', cursor: 'pointer'
              }}
              onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--bg-color)'}
              onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--card-bg)'}
              >
                <Download size={14} /> Download
              </button>
            </div>
          </div>

          {/* Right Side: Verification Actions */}
          <div style={{
            width: '380px',
            padding: '28px',
            display: 'flex',
            flexDirection: 'column',
            backgroundColor: 'var(--card-bg)',
            flexShrink: 0
          }}>
            <h3 style={{ fontSize: 'var(--heading-md)', fontWeight: '700', color: 'var(--text-main)', marginBottom: '8px' }}>
              Review & Verify
            </h3>
            <p style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)', marginBottom: '24px', lineHeight: '1.5' }}>
              Compare the uploaded {currentDoc.type} document against the applicant's submitted details.
            </p>

            {currentDoc.number && (
               <div style={{ marginBottom: '20px', padding: '16px', backgroundColor: 'var(--bg-color)', borderRadius: '10px', border: '1px solid var(--border-medium)' }}>
                 <p style={{ fontSize: 'var(--body-sm)', fontWeight: '600', color: 'var(--text-muted)', marginBottom: '10px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Applicant Entered ID Number</p>
                 <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', backgroundColor: 'var(--card-bg)', padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border-medium)', boxShadow: 'var(--shadow-sm)' }}>
                    <span style={{ fontSize: '18px', fontWeight: '600', color: 'var(--text-main)', fontFamily: '"Space Mono", monospace', letterSpacing: '1px' }}>
                      {isNumberVisible ? currentDoc.number : maskDocNumber(currentDoc.number)}
                    </span>
                    <button 
                      onClick={handleToggleVisibility}
                      style={{
                        background: 'var(--primary-light)', border: 'none', cursor: 'pointer', borderRadius: '6px',
                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                        color: 'var(--primary-blue)', padding: '6px', transition: 'background-color 0.2s'
                      }}
                      onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--semantic-info-bg)'}
                      onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--primary-light)'}
                      title={isNumberVisible ? "Hide ID Number" : "Show ID Number"}
                    >
                      {isNumberVisible ? <EyeOff size={16} /> : <Eye size={16} />}
                    </button>
                 </div>
               </div>
            )}

            <div style={{ marginBottom: '20px' }}>
              <p style={{ fontSize: 'var(--body-lg)', fontWeight: '600', color: 'var(--text-main)', marginBottom: '16px' }}>
              Do the details in this document match the applicant's records?
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <CustomCheckbox 
                  label="Yes, details match" 
                  checked={matchStatus === 'yes'}
                  onChange={() => setMatchStatus('yes')}
                />
                <CustomCheckbox 
                  label="No, discrepancy found" 
                  checked={matchStatus === 'no'}
                  onChange={() => setMatchStatus('no')}
                />
              </div>
            </div>

            <textarea 
              placeholder="Describe the issue found (required for rejection)…"
              value={rejectionReason}
              onChange={(e) => setRejectionReason(e.target.value)}
              disabled={matchStatus !== 'no'}
              style={{
                width: '100%',
                minHeight: '100px',
                padding: '14px',
                borderRadius: '10px',
                border: matchStatus === 'no' ? '2px solid var(--primary-blue)' : '1px solid var(--border-medium)',
                backgroundColor: matchStatus === 'no' ? 'var(--card-bg)' : 'var(--bg-color)',
                fontSize: 'var(--body-md)',
                resize: 'none',
                outline: 'none',
                marginBottom: 'auto',
                opacity: matchStatus === 'no' ? 1 : 0.5,
                transition: 'all 0.2s'
              }}
            />

            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '24px' }}>
              <button 
                onClick={() => handleNext('Verified')}
                disabled={matchStatus !== 'yes'}
                style={{
                  width: '100%',
                  padding: '14px',
                  backgroundColor: matchStatus === 'yes' ? 'var(--primary-blue)' : 'var(--semantic-info-border)',
                  color: 'white',
                  borderRadius: '10px',
                  fontWeight: '600',
                  fontSize: 'var(--body-lg)',
                  cursor: matchStatus === 'yes' ? 'pointer' : 'not-allowed',
                  boxShadow: matchStatus === 'yes' ? '0 2px 8px rgba(37,99,235,0.25)' : 'none',
                  transition: 'all 0.2s'
                }}
              >
                ✓ Approve Document
              </button>

              <button 
                onClick={() => handleNext('Rejected')}
                disabled={matchStatus !== 'no' || !rejectionReason.trim()}
                style={{
                  width: '100%',
                  padding: '14px',
                  backgroundColor: (matchStatus === 'no' && rejectionReason.trim()) ? 'var(--semantic-error-text)' : 'var(--semantic-error-bg)',
                  color: 'white',
                  borderRadius: '10px',
                  fontWeight: '600',
                  fontSize: 'var(--body-lg)',
                  cursor: (matchStatus === 'no' && rejectionReason.trim()) ? 'pointer' : 'not-allowed',
                  boxShadow: (matchStatus === 'no' && rejectionReason.trim()) ? '0 2px 8px rgba(220,38,38,0.25)' : 'none',
                  transition: 'all 0.2s'
                }}
              >
                ✕ Reject Document
              </button>
            </div>
          </div>

        </div>
      </div>
    </div>
  );

  return createPortal(modalContent, document.body);
};

const CustomCheckbox = ({ label, checked, onChange }) => (
  <div 
    onClick={onChange}
    style={{ 
      display: 'flex', 
      alignItems: 'center', 
      gap: '12px', 
      cursor: 'pointer',
      padding: '10px 12px',
      borderRadius: '10px',
      border: checked ? '1px solid var(--primary-blue)' : '1px solid var(--border-medium)',
      backgroundColor: checked ? 'var(--primary-light)' : 'var(--card-bg)',
      transition: 'all 0.2s'
    }}
    onMouseOver={(e) => { if (!checked) e.currentTarget.style.borderColor = 'var(--text-lighter)'; }}
    onMouseOut={(e) => { if (!checked) e.currentTarget.style.borderColor = 'var(--border-medium)'; }}
  >
    <div style={{
      width: '20px',
      height: '20px',
      border: checked ? '2px solid var(--primary-blue)' : '2px solid var(--text-lighter)',
      borderRadius: '5px',
      backgroundColor: checked ? 'var(--primary-blue)' : 'var(--card-bg)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      transition: 'all 0.2s',
      flexShrink: 0
    }}>
      {checked && <Check size={13} color="white" strokeWidth={3} />}
    </div>
    <span style={{ fontSize: 'var(--body-lg)', color: checked ? 'var(--text-main)' : 'var(--text-muted)', fontWeight: checked ? '600' : '400' }}>
      {label}
    </span>
  </div>
);

export default VerificationModal;
