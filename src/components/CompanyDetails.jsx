import React, { useState } from 'react';
import { Info } from 'lucide-react';
import CompanyDetailsModal from './CompanyDetailsModal';

const CompanyDetails = () => {
  const [showModal, setShowModal] = useState(false);
  return (
    <div style={{
      backgroundColor: 'var(--card-bg)',
      borderRadius: 'var(--card-radius)',
      padding: 'var(--card-padding)',
      boxShadow: 'var(--shadow-sm)',
      border: '1px solid var(--border-medium)'
    }}>
      <h2 style={{ 
        fontSize: 'var(--heading-sm)', 
        fontWeight: '600', 
        color: 'var(--text-main)', 
        marginBottom: '16px'
      }}>
        Applicant Information
      </h2>
      
      <div style={{ display: 'flex', gap: '48px' }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: 'var(--body-sm)', fontWeight: '400' }}>Company Name</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span style={{ color: 'var(--text-main)', fontSize: 'var(--body-md)', fontWeight: '500' }}>ABClog123</span>
              <button 
                onClick={() => setShowModal(true)}
                title="View full company details"
                style={{
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: 'none', border: 'none', cursor: 'pointer',
                  color: 'var(--primary-blue)', padding: '2px',
                  borderRadius: '50%', transition: 'background-color 0.2s'
                }}
                onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--primary-light)'}
                onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
              >
                <Info size={16} />
              </button>
            </div>
          </div>
          <DetailRow label="Mobile Number" value="+91 12345 67890" isMonospace />
          <DetailRow label="Email Address" value="johndoe@gmail.com" />
        </div>
        
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <DetailRow label="Account Type" value="Company" />
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <span style={{ color: 'var(--text-muted)', fontSize: 'var(--body-sm)', fontWeight: '400' }}>
              About
            </span>
            <span style={{ 
              color: 'var(--text-main)', 
              fontSize: 'var(--body-md)', 
              fontWeight: '500', 
              textAlign: 'right',
              maxWidth: '280px',
              lineHeight: '1.5'
            }}>
              ABC Logistics Pvt Ltd is a registered goods transporter operating across 12 states in India.
            </span>
          </div>
        </div>
      </div>
      
      {showModal && <CompanyDetailsModal onClose={() => setShowModal(false)} />}
    </div>
  );
};

const DetailRow = ({ label, value, isMonospace }) => (
  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
    <span style={{ color: 'var(--text-muted)', fontSize: 'var(--body-sm)', fontWeight: '400' }}>{label}</span>
    <span style={{ 
      color: 'var(--text-main)', 
      fontSize: 'var(--body-md)', 
      fontWeight: '500',
      fontFamily: isMonospace ? '"Space Mono", monospace' : 'inherit'
    }}>{value}</span>
  </div>
);

export default CompanyDetails;
