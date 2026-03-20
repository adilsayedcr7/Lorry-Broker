import React from 'react';

const CompanyDetails = () => {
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
          <DetailRow label="Company Name" value="ABClog123" />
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
