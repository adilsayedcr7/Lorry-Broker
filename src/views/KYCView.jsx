import React, { useState } from 'react';
import { FileText, Trash2 } from 'lucide-react';
import VerificationModal from '../components/VerificationModal';

const KYCView = ({ onVerificationChange }) => {
  const [documents, setDocuments] = useState([
    { type: 'PAN', filename: 'PAN.pdf', size: '547 KB', uploaded: '11:45 pm | 21st Feb 2026', status: 'Pending', number: 'ABCDE1234F', onViewDocNumber: () => alert('Audit Log: User revealed PAN number') },
    { type: 'GSTIN', filename: 'GSTIN.pdf', size: '547 KB', uploaded: '11:45 pm | 21st Feb 2026', status: 'Pending', number: '22AAAAA0000A1Z5', onViewDocNumber: () => alert('Audit Log: User revealed GSTIN number') },
    { type: 'TIN', filename: 'TIN.pdf', size: '547 KB', uploaded: '11:45 pm | 21st Feb 2026', status: 'Pending', number: '1234567890', onViewDocNumber: () => alert('Audit Log: User revealed TIN number') },
    { type: 'CIN', filename: 'CIN.pdf', size: '547 KB', uploaded: '11:45 pm | 21st Feb 2026', status: 'Pending', number: 'U12345MH2026PTC123456', onViewDocNumber: () => alert('Audit Log: User revealed CIN number') },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);

  const pendingCount = documents.filter(d => d.status === 'Pending').length;
  const verifiedCount = documents.filter(d => d.status === 'Verified' || d.status === 'Rejected').length;
  const progressPercent = (verifiedCount / documents.length) * 100;
  const allVerified = pendingCount === 0 && verifiedCount > 0;

  const getStatusColor = (status) => {
    if (status === 'Verified') return { color: '#059669', bg: '#D1FAE5' };
    if (status === 'Rejected') return { color: '#DC2626', bg: '#FEE2E2' };
    return { color: 'var(--text-muted)', bg: '#F3F4F6' };
  };

  const handleVerificationComplete = (updatedDocs) => {
    setDocuments([...updatedDocs]);
    setIsModalOpen(false);
    // Notify parent about verification state
    if (onVerificationChange) {
      const allDone = updatedDocs.every(d => d.status !== 'Pending');
      onVerificationChange(allDone);
    }
  };

  return (
    <div style={{
      backgroundColor: 'var(--card-bg)',
      borderRadius: 'var(--card-radius)',
      padding: 'var(--card-padding)',
      boxShadow: 'var(--shadow-sm)',
      border: '1px solid var(--border-medium)'
    }}>
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between',  
        alignItems: 'center',
        marginBottom: '16px'
      }}>
        <h2 style={{ fontSize: 'var(--heading-sm)', fontWeight: '600', color: 'var(--text-main)' }}>
          Document Verification
        </h2>

        <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <span style={{ fontSize: 'var(--body-sm)', color: 'var(--text-muted)', fontWeight: '400' }}>
              Progress
            </span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ 
                width: '100px', height: '4px', 
                backgroundColor: 'var(--border-medium)', borderRadius: '2px' 
              }}>
                <div style={{ 
                  width: `${progressPercent}%`, height: '100%', 
                  backgroundColor: allVerified ? '#059669' : 'var(--primary-blue)', 
                  borderRadius: '2px', transition: 'width 0.3s ease-out'
                }} />
              </div>
              <span style={{ fontSize: 'var(--body-sm)', color: 'var(--text-main)', fontWeight: '500' }}>
                {verifiedCount}/{documents.length}
              </span>
            </div>
          </div>
          
          <button 
            disabled={pendingCount === 0}
            onClick={() => setIsModalOpen(true)}
            style={{
              padding: '8px 16px',
              backgroundColor: pendingCount === 0 ? 'var(--disabled-bg)' : 'var(--text-main)',
              color: pendingCount === 0 ? 'var(--disabled-text)' : 'white',
              borderRadius: '8px',
              fontWeight: '600',
              fontSize: 'var(--body-sm)',
              transition: 'opacity 0.2s',
              cursor: pendingCount === 0 ? 'not-allowed' : 'pointer'
            }}
            onMouseOver={(e) => { if (pendingCount > 0) e.currentTarget.style.opacity = '0.9'; }}
            onMouseOut={(e) => { if (pendingCount > 0) e.currentTarget.style.opacity = '1'; }}
          >
            {pendingCount === 0 ? '✓ All Verified' : 'Start Verification'}
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        {documents.map((doc, idx) => (
          <div key={idx} style={{
            display: 'flex',
            alignItems: 'center',
            padding: '12px 20px',
            border: '1px solid var(--border-medium)',
            borderRadius: '12px',
            backgroundColor: 'white',
            justifyContent: 'space-between',
            transition: 'all 0.2s ease',
            cursor: 'pointer',
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.borderColor = 'var(--primary-blue)';
            e.currentTarget.style.boxShadow = '0 2px 8px -2px rgba(37, 99, 235, 0.12)';
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.borderColor = 'var(--border-medium)';
            e.currentTarget.style.boxShadow = 'none';
          }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', width: '30%' }}>
              <span style={{ width: '56px', color: 'var(--text-muted)', fontSize: 'var(--body-sm)', fontWeight: '600', letterSpacing: '0.3px' }}>
                {doc.type}
              </span>
              <div style={{ 
                display: 'flex', alignItems: 'center', gap: '8px', 
                padding: '6px 14px',
                border: '1px solid var(--border-light)',
                borderRadius: '20px',
                backgroundColor: '#f8fafc'
              }}>
                <FileText size={14} color="var(--primary-blue)" />
                <span style={{ fontSize: 'var(--body-sm)', color: 'var(--text-main)', fontWeight: '500' }}>
                  {doc.filename}
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', width: '15%' }}>
              <span style={{ fontSize: 'var(--body-sm)', color: 'var(--text-lighter)', fontWeight: '400' }}>File Size</span>
              <span style={{ fontSize: 'var(--body-md)', color: 'var(--text-main)', fontWeight: '500' }}>{doc.size}</span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', width: '30%' }}>
              <span style={{ fontSize: 'var(--body-sm)', color: 'var(--text-lighter)', fontWeight: '400' }}>Date Uploaded</span>
              <span style={{ fontSize: 'var(--body-md)', color: 'var(--text-main)', fontWeight: '500' }}>{doc.uploaded}</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '16px', width: '20%', justifyContent: 'flex-end' }}>
              <div style={{
                padding: '4px 12px',
                backgroundColor: getStatusColor(doc.status).bg,
                color: getStatusColor(doc.status).color,
                borderRadius: '16px',
                fontSize: 'var(--body-sm)',
                fontWeight: '600',
                textTransform: 'uppercase',
                letterSpacing: '0.3px'
              }}>
                {doc.status === 'Pending' ? 'Pending' : doc.status}
              </div>
              
              <button style={{ 
                color: 'var(--accent-red-text)', 
                padding: '6px', 
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'background-color 0.2s',
                backgroundColor: 'transparent'
              }}
              onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--accent-red-bg)'}
              onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
              title="Remove document"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <VerificationModal 
          documents={[...documents]}
          onClose={() => setIsModalOpen(false)}
          onComplete={handleVerificationComplete}
        />
      )}
    </div>
  );
};

export default KYCView;
