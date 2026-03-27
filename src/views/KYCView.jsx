import React, { useState } from 'react';
import { FileText, Trash2 } from 'lucide-react';
import VerificationModal from '../components/VerificationModal';
import { VerificationDocsCard } from '../components/TicketDetailCards';
const KYCView = ({ onVerificationChange }) => {
  const [documents, setDocuments] = useState([
    { type: 'PAN', filename: 'PAN.pdf', size: '547 KB', uploaded: '11:45 pm | 21st Feb 2026', status: 'Pending', number: 'ABCDE1234F' },
    { type: 'GSTIN', filename: 'GSTIN.pdf', size: '547 KB', uploaded: '11:45 pm | 21st Feb 2026', status: 'Pending', number: '22AAAAA0000A1Z5' },
    { type: 'TIN', filename: 'TIN.pdf', size: '547 KB', uploaded: '11:45 pm | 21st Feb 2026', status: 'Pending', number: '1234567890' },
    { type: 'CIN', filename: 'CIN.pdf', size: '547 KB', uploaded: '11:45 pm | 21st Feb 2026', status: 'Pending', number: 'U12345MH2026PTC123456' },
  ]);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [initialModalIndex, setInitialModalIndex] = useState(0);

  const pendingCount = documents.filter(d => d.status === 'Pending').length;
  const verifiedCount = documents.filter(d => d.status === 'Verified' || d.status === 'Rejected').length;
  const progressPercent = (verifiedCount / documents.length) * 100;
  const allVerified = pendingCount === 0 && verifiedCount > 0;

  const getStatusColor = (status) => {
    if (status === 'Verified') return { color: 'var(--semantic-success-text)', bg: 'var(--semantic-success-bg)' };
    if (status === 'Rejected') return { color: 'var(--semantic-error-text)', bg: 'var(--semantic-error-bg)' };
    return { color: 'var(--text-muted)', bg: 'var(--bg-color)' };
  };

  const handleVerificationComplete = (updatedDocs) => {
    setDocuments([...updatedDocs]);
    setIsModalOpen(false);
    // Notify parent about verification state
    if (onVerificationChange) {
      const allDone = updatedDocs.every(d => d.status !== 'Pending');
      const anyRejected = updatedDocs.some(d => d.status === 'Rejected');
      onVerificationChange(allDone, anyRejected);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--island-gap)' }}>
      <VerificationDocsCard 
        documents={documents} 
        onStartVerification={() => { setInitialModalIndex(0); setIsModalOpen(true); }} 
        onView={(doc, idx) => { setInitialModalIndex(idx); setIsModalOpen(true); }}
        onResubmit={(doc) => {
          setDocuments(documents.map(d => d.filename === doc.filename ? { ...d, status: 'Pending', rejectionReason: '' } : d));
        }}
      />

      {isModalOpen && (
        <VerificationModal 
          documents={[...documents]}
          initialIndex={initialModalIndex}
          onClose={() => setIsModalOpen(false)}
          onComplete={handleVerificationComplete}
        />
      )}
    </div>
  );
};

export default KYCView;
